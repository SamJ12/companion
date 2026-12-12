// Eyes that look into the lens, on any model.
// Game models rarely say where their eyes are, and their eye bones often don't sit at the centre of the eyeball (or the
// eyeballs aren't on eye bones at all), so turning them aims from the wrong spot: she always looks a bit past you.
// This reads the model itself once, at load (rest pose, facing +Z):
//   1. finds the eyeball geometry (eye / iris / pupil / cornea parts near the head, or what the eye bones move),
//   2. splits it into left and right and finds each eyeball's real centre,
//   3. gives each eyeball a turning point exactly at that centre: a new bone in the skeleton for skinned eyes,
//      a pivot for loose eye pieces,
// and then every frame turns each one about its centre so its front points at the camera.
import * as THREE from 'three';

const EYE = /eye|iris|pupil|cornea|sclera|眼|目/i, NOT = /lash|lid|brow|shadow|occlu|tear|mask|line|wet|spec|socket|bag|lens_?flare/i;
const v = new THREE.Vector3(), w = new THREE.Vector3();

export function fitEyes(vrm) {
  fitEyes.last = '';
  const head = vrm.humanoid.getRawBoneNode('head'); if (!head) return null;
  vrm.scene.updateMatrixWorld(true);
  const hp = head.getWorldPosition(new THREE.Vector3());
  const eyeBones = ['leftEye', 'rightEye'].map(n => vrm.humanoid.getRawBoneNode(n)).filter(Boolean);
  // 1. eyeball vertices, per mesh: [mesh, vertex indices, world positions]
  const parts = [];
  vrm.scene.traverse(o => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const g = o.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    const mats = [].concat(o.material), isEye = t => EYE.test(t) && !NOT.test(t);
    // One piece can hold the face AND the eyes as different materials: then only the eye materials' vertices count
    let named = false, inGroup = null;
    if (Array.isArray(o.material) && g.groups.length > 1) {
      const sel = g.groups.filter(gr => isEye(mats[gr.materialIndex]?.name || ''));
      if (sel.length) { inGroup = new Set(); const ix = g.index; for (const gr of sel) for (let i = gr.start; i < gr.start + gr.count; i++) inGroup.add(ix ? ix.getX(i) : i); named = true; }
    } else named = isEye(o.name + ' ' + (mats[0]?.name || ''));
    const eyeIdx = o.isSkinnedMesh ? eyeBones.map(b => o.skeleton.bones.indexOf(b)).filter(i => i >= 0) : [];
    if (!named && !eyeIdx.length) return;
    const irisPart = /iris|pupil|cornea/i.test(o.name + ' ' + mats.map(m => m?.name || '').join(' ')) && !(inGroup && !g.groups.some(gr => /iris|pupil|cornea/i.test(mats[gr.materialIndex]?.name || '')));
    let irisIdx = null; if (inGroup) { irisIdx = new Set(); const ix = g.index; for (const gr of g.groups) if (/iris|pupil|cornea/i.test(mats[gr.materialIndex]?.name || '')) for (let i = gr.start; i < gr.start + gr.count; i++) irisIdx.add(ix ? ix.getX(i) : i); }
    const idx = [], pts = [], iris = [];
    for (let i = 0; i < pos.count; i++) {
      let take = named && (!inGroup || inGroup.has(i));
      if (!take && eyeIdx.length) for (let k = 0; k < 4; k++) if (eyeIdx.includes(si.getComponent(i, k)) && sw.getComponent(i, k) > 0.5) take = true;
      if (!take) continue;
      v.fromBufferAttribute(pos, i); if (o.isSkinnedMesh) o.applyBoneTransform(i, v);
      o.localToWorld(v);
      if (v.distanceTo(hp) > 0.35) continue;   // eyes live in the head
      idx.push(i); pts.push(v.clone()); iris.push(irisIdx ? irisIdx.has(i) : irisPart);
    }
    if (idx.length >= 8) parts.push({ o, idx, pts, iris });
  });
  if (!parts.length) { fitEyes.last = 'no eye parts found'; return null; }
  // 2. left/right in her own frame (she faces +Z at load), centre of each eyeball
  const sides = { L: [], R: [] };
  const all = parts.flatMap(p => p.pts), cx = all.reduce((a, p) => a + p.x, 0) / all.length;
  for (const p of parts) p.side = p.pts.map(q => q.x > cx ? 'L' : 'R');   // +X is her left
  const irisPts = { L: [], R: [] };
  for (const p of parts) p.pts.forEach((q, i) => { sides[p.side[i]].push(q); if (p.iris[i]) irisPts[p.side[i]].push(q); });
  const eyes = [];
  for (const s of ['L', 'R']) {
    const P = sides[s]; if (P.length < 8) continue;
    const box = new THREE.Box3().setFromPoints(P), c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
    if (Math.max(size.x, size.y, size.z) > 0.09) { fitEyes.last = `eye area too big (${(Math.max(size.x, size.y, size.z) * 100).toFixed(0)} cm)`; continue; }   // not an eyeball
    // which way this eye really looks: from the eyeball's centre to its iris/pupil (model files can load turned a bit)
    let front = null;
    if (irisPts[s].length >= 4) { const ic = irisPts[s].reduce((a, q) => a.add(q), new THREE.Vector3()).multiplyScalar(1 / irisPts[s].length); const d = ic.sub(c); if (d.length() > 0.002) front = d.normalize(); }
    eyes.push({ side: s, c, front });
  }
  if (eyes.length !== 2) { fitEyes.last = fitEyes.last || 'found ' + eyes.length + ' eye(s)'; return null; }
  // 3. a turning point at each centre
  const ctl = [];
  for (const e of eyes) {
    const bone = new THREE.Bone(); bone.name = 'eyeAim_' + e.side;
    head.add(bone); bone.position.copy(head.worldToLocal(e.c.clone())); bone.updateMatrixWorld(true);
    const q = bone.getWorldQuaternion(new THREE.Quaternion());
    e.bone = bone; e.rest = bone.quaternion.clone(); e.fwd = (e.front || new THREE.Vector3(0, 0, 1)).clone().applyQuaternion(q.invert());
    ctl.push(e);
  }
  // move the eyeball vertices onto the new bones (skinned) or under them (loose pieces)
  for (const p of parts) {
    const o = p.o;
    if (o.isSkinnedMesh) {
      const sk = o.skeleton, g = o.geometry, sw = g.attributes.skinWeight;
      // bone numbers past 255 don't fit in 8-bit skin indices: widen them first (else the eyes would jump to another bone)
      if (g.attributes.skinIndex.array.BYTES_PER_ELEMENT < 2 && sk.bones.length + 2 > 255) { const o8 = g.attributes.skinIndex; g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(Uint16Array.from(o8.array), 4)); }
      const si = g.attributes.skinIndex;
      const bi = {};
      sk.update();
      for (const e of ctl) {
        const have = sk.bones.indexOf(e.bone); if (have >= 0) { bi[e.side] = have; continue; }
        // the bone that moved these vertices until now (by total weight): the new bone takes over exactly where it left them
        const tot = {}; p.idx.forEach((vi, k) => { if (p.side[k] !== e.side) return; for (let j = 0; j < 4; j++) { const b = si.getComponent(vi, j); tot[b] = (tot[b] || 0) + sw.getComponent(vi, j); } });
        const dom = +Object.keys(tot).sort((a, b) => tot[b] - tot[a])[0]; if (Number.isNaN(dom)) continue;
        const keep = new THREE.Matrix4().multiplyMatrices(sk.bones[dom].matrixWorld, sk.boneInverses[dom]);   // what that bone did
        sk.bones.push(e.bone); sk.boneInverses.push(new THREE.Matrix4().copy(e.bone.matrixWorld).invert().multiply(keep)); bi[e.side] = sk.bones.length - 1;
      }
      p.idx.forEach((vi, k) => { const b = bi[p.side[k]]; if (b != null) { si.setXYZW(vi, b, 0, 0, 0); sw.setXYZW(vi, 1, 0, 0, 0); } });
      si.needsUpdate = sw.needsUpdate = true;
      sk.boneMatrices = new Float32Array(sk.bones.length * 16); if (sk.boneTexture) { sk.boneTexture.dispose(); sk.boneTexture = null; }
    } else {
      const side = p.side.filter(s => s === 'L').length >= p.side.length / 2 ? 'L' : 'R';
      const e = ctl.find(x => x.side === side); if (e) e.bone.attach(o);
    }
  }
  fitEyes.last = (ctl.every(e => e.front) ? 'aim from iris · ' : 'aim from face · ') + 'eyes rebuilt: ' + parts.map(p => (p.o.name || 'mesh') + ' (' + p.idx.length + ')').join(', ');
  return ctl;
}

// every frame, after the body and face: turn each eyeball (about its centre) so it looks at the target
const q = new THREE.Quaternion(), d = new THREE.Quaternion(), pq = new THREE.Quaternion(), p = new THREE.Vector3(), cur = new THREE.Vector3(), want = new THREE.Vector3(), I = new THREE.Quaternion();
export function aimEyes(ctl, target, maxRad) {
  if (!ctl) return;
  for (const e of ctl) {
    const b = e.bone; b.quaternion.copy(e.rest); b.updateMatrixWorld(true);
    if (!target) continue;
    b.getWorldPosition(p); b.getWorldQuaternion(q);
    cur.copy(e.fwd).applyQuaternion(q); want.copy(target).sub(p).normalize();
    const ang = cur.angleTo(want); if (ang < 1e-4) continue;
    d.setFromUnitVectors(cur, want); if (ang > maxRad) d.slerp(I, 1 - maxRad / ang);
    b.parent.getWorldQuaternion(pq);
    b.quaternion.copy(pq.invert().multiply(d.multiply(q))); b.updateMatrixWorld(true);
  }
}
