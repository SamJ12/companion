// Your opponent: loads a character (VRM, or any rigged GLB through the app's own rig reader), walks her around the
// table, bends her over the shot with both hands on the cue, and lets her react.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { scene, makeCue, BED, OX, OZ, PHONE, SAFE, TIER } from './scene.js';
import { R } from './physics.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), PI = Math.PI, clamp = THREE.MathUtils.clamp;
const PX = OX + .36, PZ = OZ + .36, LOOP = 4 * (PX + PZ);
// the walkway around the table, as one loop measured in metres
const at = s => { s = ((s % LOOP) + LOOP) % LOOP; if (s < 2 * PX) return [-PX + s, PZ]; s -= 2 * PX; if (s < 2 * PZ) return [PX, PZ - s]; s -= 2 * PZ; if (s < 2 * PX) return [PX - s, -PZ]; s -= 2 * PX; return [-PX, -PZ + s]; };
const near = (x, z) => { let b = 0, d = 1e9; for (let s = 0; s < LOOP; s += .06) { const p = at(s), q = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (q < d) { d = q; b = s; } } return b; };
const angTo = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };

export class Her {
  constructor() { this.root = new THREE.Group(); scene.add(this.root); this.cue = makeCue(); scene.add(this.cue); this.cue.visible = false; this.s = near(-PX, -.4); this.yaw = PI / 2; this.lean = 0; this.t = 0; this.walk = 0; this.gaze = new THREE.Object3D(); scene.add(this.gaze); this.gaze.position.set(1.6, 1.4, 0); this.gazeTo = V(1.6, 1.4, 0); this.mood = null; this.moodK = 0; this.talkT = 0; this.off = V(); this.hold = 1; this.place(); }
  place() { const [x, z] = at(this.s); this.root.position.set(x, 0, z); }
  // tools: the app's own model reader and rig reader (only inside the app); look: which pieces of her outfit are on
  async load(src, tools, wear) {
    const lite = PHONE || SAFE, big = [512, 1024, 2048][TIER], maker = m => { const l = new GLTFLoader(m); l.register(p => new VRMLoaderPlugin(p)); if (lite) l.register(p => ({ name: 'lite', beforeRoot: () => { p.textureLoader = onePicture(big); } })); return l; }, L = maker();
    let gltf; if (typeof src === 'string') gltf = await L.loadAsync(src);
    else if (tools) { const u = URL.createObjectURL(src); try { gltf = (await tools.open(u, maker)).gltf; } finally { URL.revokeObjectURL(u); } }
    else gltf = await L.parseAsync(await src.arrayBuffer(), '');
    let vrm = gltf.userData.vrm; if (!vrm?.humanoid) { if (!tools) throw Error('no skeleton'); vrm = tools.rig(gltf).vrm; }
    if (wear) dress(vrm.scene, wear);
    VRMUtils.rotateVRM0(vrm); this.vrm = vrm; this.S = vrm.meta?.metaVersion === '0' ? -1 : 1; let mtoon = false;
    vrm.scene.traverse(o => {
      o.frustumCulled = false; if (o.isMesh) o.castShadow = true;
      for (const m of [o.material].flat()) if (m?.isMToonMaterial) { mtoon = true; m.parametricRimColorFactor?.multiplyScalar(.12); m.matcapFactor?.multiplyScalar(.12); } else if (m?.isMeshStandardMaterial) { m.metalness = Math.min(m.metalness, .1); m.envMapIntensity = .9; }
    });
    if (!mtoon) vrm.scene.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
    if (lite) shrink(vrm.scene, big);
    this.root.add(vrm.scene); vrm.scene.updateMatrixWorld(true);
    const n = this.n = {}; for (const k of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot']) n[k] = vrm.humanoid.getNormalizedBoneNode(k);
    this.hips0 = n.hips.position.clone(); this.hipH = n.hips.getWorldPosition(V()).y; this.headH = n.head.getWorldPosition(V()).y; this.k = this.headH / 1.35;
    this.arm = {}; for (const s of ['left', 'right']) { const u = n[s + 'LowerArm'].position, l = n[s + 'Hand'].position; const sc = n[s + 'LowerArm'].getWorldPosition(V()).distanceTo(n[s + 'UpperArm'].getWorldPosition(V())) / u.length(); this.arm[s] = { u: u.length() * sc, l: l.length() * sc, ud: u.clone().normalize(), ld: l.clone().normalize() }; }
    if (vrm.lookAt) { vrm.lookAt.target = this.gaze; }
    this.names = new Set((vrm.expressionManager?.expressions || []).map(e => e.expressionName));
    this.mixer = new THREE.AnimationMixer(vrm.scene); this.clips = {}; this.cue.visible = true;
    this.update(.016); vrm.springBoneManager?.reset(); for (let i = 0; i < 40; i++) vrm.update(1 / 60);
  }
  async loadClips(base, names) {
    for (const name of names) try {
      const d = await (await fetch(base + name + '.json')).json(), tracks = [], v0 = this.S === -1;
      for (const tr of d.tracks) { const node = this.vrm.humanoid.getNormalizedBoneNode(tr.b); if (!node) continue;
        if (tr.p === 'q') tracks.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', tr.t, tr.v.map((x, i) => v0 && i % 2 === 0 ? -x : x)));
        else tracks.push(new THREE.VectorKeyframeTrack(node.name + '.position', tr.t, tr.v.map((x, i) => (v0 && i % 3 !== 1 ? -x : x) * this.hipH))); }
      const a = this.mixer.clipAction(new THREE.AnimationClip(name, d.duration, tracks)); this.clips[name] = a; if (!this.cur) this.play(name, true);
    } catch (e) { console.warn('clip', name, e); }
  }
  play(name, loop = false) { const a = this.clips?.[name]; if (!a || a === this.cur) return; a.reset(); a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce); a.clampWhenFinished = true; a.fadeIn(.45).play(); this.cur?.fadeOut(.45); this.cur = a; }
  setMood(m, sec = 3) { this.mood = m; this.moodT = sec; }
  talk(sec) { this.talkT = sec; }

  // ---------- where to be
  goTo(x, z) { this.goal = near(x, z); }
  get arrived() { return this.goal == null; }
  // stand behind the cue ball for this aim, as close as the table lets her
  shotSpot(bx, bz, aim) {
    const f = V(Math.cos(aim), 0, Math.sin(aim)), r = V(-f.z, 0, f.x), grip = 1.02 * this.k, p = V(bx, 0, bz).addScaledVector(f, -grip - .1).addScaledVector(r, -.15 * this.k);
    const ex = OX + .13, ez = OZ + .13; if (Math.abs(p.x) < ex && Math.abs(p.z) < ez) { const cx = [[ex, p.z], [-ex, p.z], [p.x, ez], [p.x, -ez]].sort((a, b) => Math.hypot(a[0] - p.x, a[1] - p.z) - Math.hypot(b[0] - p.x, b[1] - p.z))[0]; p.x = cx[0]; p.z = cx[1]; }
    const ideal = V(bx, 0, bz).addScaledVector(f, -grip - .1).addScaledVector(r, -.15 * this.k); return { p, f, r, far: ideal.distanceTo(p) > .3 };
  }
  aimAt(bx, bz, aim) { this.shot = { bx, bz, aim, ...this.shotSpot(bx, bz, aim), pull: .05 }; this.goTo(this.shot.p.x, this.shot.p.z); }
  relax() { this.shot = null; }

  // ---------- body
  e(n, x, y, z, k = 1) { const b = this.n[n] || this.vrm.humanoid.getNormalizedBoneNode(n); if (!b) return; tE.set(x * this.S, y, z * this.S); tQ.setFromEuler(tE); k >= 1 ? b.quaternion.copy(tQ) : b.quaternion.slerp(tQ, k); }
  dirTo(node, rest, dir) { tQ.setFromUnitVectors(tV.copy(rest).applyQuaternion(this.q0), dir).multiply(this.q0); node.parent.getWorldQuaternion(tQ2).invert(); node.quaternion.copy(tQ2.multiply(tQ)); node.updateWorldMatrix(false, true); }
  // two-bone reach: puts the palm on a point, elbow toward `pole`; blends in with k
  reach(side, goal, pole, k = 1) {
    const u = this.n[side + 'UpperArm'], l = this.n[side + 'LowerArm'], h = this.n[side + 'Hand'], A = this.arm[side], palm = .075 * this.k, b = A.l + palm; if (k <= 0) return;
    const q1 = u.quaternion.clone(), q2 = l.quaternion.clone(), q3 = h.quaternion.clone();
    const o = u.getWorldPosition(V()), d = goal.clone().sub(o), L = clamp(d.length(), Math.abs(A.u - b) + .02, (A.u + b) * .995); d.normalize();
    const ca = clamp((A.u * A.u + L * L - b * b) / (2 * A.u * L), -1, 1), pp = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
    const elbow = o.clone().addScaledVector(d, ca * A.u).addScaledVector(pp, Math.sqrt(1 - ca * ca) * A.u);
    this.dirTo(u, A.ud, elbow.clone().sub(o).normalize()); this.dirTo(l, A.ld, o.clone().addScaledVector(d, L).sub(elbow).normalize()); h.quaternion.identity();
    if (k < 1) { u.quaternion.copy(q1.slerp(u.quaternion, k)); l.quaternion.copy(q2.slerp(l.quaternion, k)); h.quaternion.copy(q3.slerp(h.quaternion, k)); } u.updateWorldMatrix(false, true);
  }
  shoulder(side) { return this.n[side + 'UpperArm'].getWorldPosition(V()); }
  update(dt) {
    if (!this.vrm) return; const n = this.n; this.t += dt; const t = this.t;
    // walking the loop, the short way round
    let speed = 0; const p = this.root.position;
    if (this.lean < .06 && this.goal != null) {
      this.off.multiplyScalar(Math.max(0, 1 - dt * 5));
      let d = ((this.goal - this.s) % LOOP + LOOP) % LOOP; if (d > LOOP / 2) d -= LOOP; const st = Math.sign(d) * Math.min(Math.abs(d), 1.75 * dt);
      if (Math.abs(d) < .015) { this.goal = null; } else { const a = at(this.s); this.s += st; const b = at(this.s); speed = 1; this.head = Math.atan2(b[0] - a[0], b[1] - a[1]); }
    }
    this.walk += ((speed ? 1 : 0) - this.walk) * Math.min(1, dt * 9); if (speed) this.phase = (this.phase || 0) + dt * 8.6 / this.k;
    const down = this.shot && this.goal == null ? 1 : 0; this.lean = clamp(this.lean + (down ? dt * 1.6 : -dt * 2.2), 0, 1); const L = this.lean * this.lean * (3 - 2 * this.lean);
    const base = at(this.s); p.set(base[0], 0, base[1]);
    if (this.shot) this.off.copy(this.shot.p).sub(p).setY(0).multiplyScalar(L); else if (L > 0) this.off.multiplyScalar(Math.max(0, 1 - dt * 6)); if (this.off.lengthSq() > 1e-6) p.add(this.off);
    let face = speed ? this.head : Math.atan2(this.look?.x - p.x || -p.x, this.look?.z - p.z || -p.z);
    if (down) { const s = this.shot, c = V(s.bx, 0, s.bz).addScaledVector(s.f, s.far ? -.8 * this.k : .35).sub(p); face = Math.atan2(c.x, c.z); }
    this.yaw = angTo(this.yaw, face, Math.min(1, dt * 7)); this.root.rotation.y = this.yaw;

    // base pose: motion-captured idle, or a simple standing pose until it has loaded
    if (this.cur) this.mixer.update(dt);
    else { this.e('spine', Math.sin(t * 1.5) * .012, .05, .05); this.e('leftUpperArm', -.3, .1, -1.15); this.e('leftLowerArm', -.1, .4, 0); this.e('leftUpperLeg', 0, 0, .05); this.e('rightUpperLeg', 0, 0, -.05); }
    if (this.walk > .01) {
      const a = this.phase || 0, w = this.walk, up = (s, ph) => { const c = Math.sin(a + ph); this.e(s + 'UpperLeg', -c * .46 - .06, 0, 0, w); this.e(s + 'LowerLeg', .1 + Math.max(0, Math.cos(a + ph)) * .85, 0, 0, w); this.e(s + 'Foot', c * .15, 0, 0, w); };
      up('left', 0); up('right', PI); this.e('hips', .03, Math.sin(a) * .1, 0, w); this.e('spine', .02, -Math.sin(a) * .12, 0, w); this.e('leftUpperArm', Math.sin(a) * .5, 0, -1.25, w); this.e('leftLowerArm', 0, .35, 0, w);
      n.hips.position.lerp(tV2.copy(this.hips0).setY(this.hips0.y - .012 - Math.abs(Math.sin(a)) * .02), w);
    }
    if (L > 0) {                                           // bent over the shot
      const parts = ['spine', 'chest', 'upperChest'].filter(k => n[k]), b = (this.shot?.far ? 1.35 : 1.02) / parts.length;
      this.e('hips', .3, 0, 0, L); n.hips.position.lerp(tV2.copy(this.hips0).add(V(0, -.02, -.05 * this.S)), L);
      for (const k of parts) this.e(k, b, 0, 0, L); this.e('neck', -.5, 0, 0, L); this.e('head', -.52, 0, 0, L);
      this.e('leftUpperLeg', -.52, 0, .06, L); this.e('leftLowerLeg', .32, 0, 0, L); this.e('rightUpperLeg', .02, 0, -.1, L); this.e('rightLowerLeg', .08, 0, 0, L); this.e('leftFoot', -.1, 0, 0, L); this.e('rightFoot', -.3, 0, 0, L);
    }
    this.root.updateWorldMatrix(true, true); this.q0 = (this.nr ||= this.vrm.humanoid.normalizedHumanBonesRoot).getWorldQuaternion(this.q0 || Q());
    const f = V(Math.sin(this.yaw), 0, Math.cos(this.yaw)), r = V(-f.z, 0, f.x), k = this.k, hold = this.hold;
    // upright: the cue stands beside her in her right hand
    const cx = p.clone().addScaledVector(r, .27 * k).addScaledVector(f, .2 * k), lift = .05 * this.walk; cueP.set(cx.x, 1.475 + lift, cx.z); cueQ.setFromAxisAngle(tV.set(1, 0, 0), PI / 2);
    let gR = V(cx.x, 1.0 * k + lift, cx.z), gL = null;
    if (this.shot && L > 0) {
      const s = this.shot, tilt = s.tilt || .1, back = R + s.pull, ax = V(-s.f.x * Math.cos(tilt), Math.sin(tilt), -s.f.z * Math.cos(tilt)), tip = V(s.bx, BED + R, s.bz).addScaledVector(ax, back);
      cueP.lerp(tip, L); mat.lookAt(tV.set(0, 0, 0), tV2.copy(ax).negate(), up); cueQ.slerp(tQ.setFromRotationMatrix(mat), L);
      const pt = (side, want, lo, hi, pref) => { const o = this.shoulder(side), len = (this.arm[side].u + this.arm[side].l + .075 * k) * .97; let best = null, bd = 1e9; for (let q = lo; q <= hi; q += .03) { const w = V(s.bx, BED + R, s.bz).addScaledVector(ax, q), d = w.distanceTo(o), c = (d > len ? (d - len) * 20 : 0) + Math.abs(q - want) * pref; if (c < bd) { bd = c; best = w; } } return best; };
      const rest = R + .05; gR.lerp(pt('right', 1.12 * k, .55, 1.4, 1).addScaledVector(ax, back - rest), L); gL = pt('left', .24, .2, .95, 1).add(V(0, -.012, 0));
    }
    this.cue.position.copy(cueP); this.cue.quaternion.copy(cueQ); this.cue.visible = hold > .5;
    if (hold > .01) this.reach('right', gR, L > .5 ? V(0, .75, 0).addScaledVector(r, .25).addScaledVector(f, -1) : V(0, -.6, 0).addScaledVector(r, 1).addScaledVector(f, -.6), hold);
    if (gL) this.reach('left', gL, V(0, -.5, 0).addScaledVector(r, -1), L);
    const g = Math.max(L, .0); for (const F of ['Index', 'Middle', 'Ring', 'Little']) for (const [j, q] of [['Proximal', 1.05], ['Intermediate', 1.3], ['Distal', .8]]) { this.e('right' + F + j, 0, 0, q * hold); if (g) this.e('left' + F + j, 0, 0, -q * .25, g); }

    // face
    const em = this.vrm.expressionManager; if (em) {
      const bl = t % 4.1, has = x => this.names.has(x) || em.getExpression(x);
      this.moodT = (this.moodT || 0) - dt; const on = this.moodT > 0 ? 1 : 0; this.moodK += (on - this.moodK) * Math.min(1, dt * 6);
      for (const m of ['happy', 'sad', 'surprised', 'angry', 'relaxed']) if (has(m)) em.setValue(m, m === this.mood ? this.moodK * .85 : m === 'relaxed' ? .3 * (1 - this.moodK) : 0);
      if (has('blink')) em.setValue('blink', bl < .16 && !(this.mood === 'happy' && this.moodK > .4) ? Math.sin(bl / .16 * PI) : 0);
      this.talkT -= dt; if (has('aa')) em.setValue('aa', this.talkT > 0 ? .25 + .3 * Math.sin(t * 17) * Math.sin(t * 7.3) : 0);
    }
    this.gaze.position.lerp(this.gazeTo, Math.min(1, dt * 5)); this.vrm.update(dt);
  }
}
const tE = new THREE.Euler(), tQ = Q(), tQ2 = Q(), tV = V(), tV2 = V(), mat = new THREE.Matrix4(), up = V(0, 1, 0), cueP = V(), cueQ = Q();
// phones: her pictures are unpacked one at a time and scaled down straight away, so they're never all in memory full size
function onePicture(cap) {
  let chain = Promise.resolve(); const o = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  return { isImageBitmapLoader: true, setCrossOrigin() { return this; }, setRequestHeader() { return this; }, setPath() { return this; }, setOptions() { return this; },
    load(url, done, _p, fail) { chain = chain.then(async () => { for (let i = 0; i < 3; i++) try { const b = await createImageBitmap(await (await fetch(url)).blob(), o); done(await scaled(b, cap)); return; } catch (e) { if (i === 2) fail?.(e); else await new Promise(r => setTimeout(r, 250 * (i + 1))); } }); } };
}
async function scaled(im, cap) {
  const q = cap / Math.max(im.width, im.height); if (q >= 1) return im; const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * q)); c.height = Math.max(1, Math.round(im.height * q)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); im.close?.();
  const out = await createImageBitmap(c, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); c.width = c.height = 0; return out;
}
// then the subtle maps (bumps, shine, shadows) get half or a quarter of that, and face shapes keep only their shape
function shrink(root, base) {
  const need = new Map(), small = new Map(), cap = k => k === 'map' ? base : /normal|emissive|alpha|shadeMultiply/i.test(k) ? base / 2 : base / 4, each = fn => root.traverse(o => { for (const m of [o.material].flat()) for (const k in m || {}) { const t = m[k]; if (t?.isTexture && t.image?.width) fn(t, k); } });
  root.traverse(o => { if (o.isMesh && o.geometry?.morphAttributes?.normal) delete o.geometry.morphAttributes.normal; });
  each((t, k) => need.set(t.image, Math.max(need.get(t.image) || 0, cap(k))));
  each(t => { const im = t.image, q = need.get(im) / Math.max(im.width, im.height); if (!(q < 1)) return; let c = small.get(im); if (!c) { c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * q)); c.height = Math.max(1, Math.round(im.height * q)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); small.set(im, c); } t.image = c; t.needsUpdate = true; });
  for (const im of small.keys()) im.close?.();
}
// wear the same as in the app right now: the same pieces hidden, matched in order, or by name if the order differs
function dress(root, wear) {
  const mine = []; root.traverse(o => { if (o.isMesh) mine.push(o); }); const same = mine.length === wear.length && mine.every((o, i) => o.name === wear[i].n), by = new Map(wear.map(w => [w.n, w]));
  mine.forEach((o, i) => { const w = same ? wear[i] : by.get(o.name); if (!w) return; if (!w.v) o.visible = false; [o.material].flat().forEach((m, k) => { if (m && w.m[k] === false) m.visible = false; }); });
}
