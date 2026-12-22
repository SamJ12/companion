// V6.12.4: Sam's own blown kiss (made with Text to Animation) in place of the old one. Same clip name, so everything that
// asks for a kiss plays it: replies, the end of a level-up, the dance thank-you.
// The recording was made on one body; faces and hands differ. Once per character the hands are held against her own face
// and moved straight forward where they would sink into it, as one calm curve over the whole move, so nothing trembles.
const NAME = 'gesture_blow_kiss', GAP = .004, CELL = .008, W = 14, H = 24;   // face map: 8 mm squares, 11 cm to each side, 19 cm tall and up

// The recording has no fingers. Curl per finger [base, middle, tip] in degrees: softly cupped at her lips, opening as the kiss flies off.
const CUP = [[9, 14, 9], [12, 17, 11], [16, 21, 13], [20, 25, 15]], OPEN = [[2, 6, 4], [5, 9, 6], [9, 14, 8], [13, 18, 10]], LOOSE = [[9, 15, 9], [13, 20, 12], [18, 26, 15], [23, 31, 18]];
const KEYS = [[0, CUP], [.8, CUP], [1.3, OPEN], [2.4, OPEN], [3.9, LOOSE]], FAN = [1.5, 0, -1.5, -3], THUMB = 24;   // fan: degrees toward the thumb
const D = Math.PI / 180, FINGERS = ['Index', 'Middle', 'Ring', 'Little'], JOINTS = ['Proximal', 'Intermediate', 'Distal'];
const curl = (t, f, j) => { let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++; const [a, A] = KEYS[i], [b, B] = KEYS[i + 1], u = Math.max(0, Math.min(1, (t - a) / (b - a))), k = u * u * (3 - 2 * u); return A[f][j] * (1 - k) + B[f][j] * k; };
function fingers(clip, n, F, T, Track, Q, Euler) {   // every model spreads its fingers differently at rest: here they lie together on all of them
  const put = (b, f) => { const v = new Float32Array(T.length * 4), q = Q(); for (let i = 0; i < T.length; i++) { const [y, z] = f(T[i]); q.setFromEuler(new Euler(0, y * D, z * F * D, 'YXZ')).toArray(v, i * 4); } clip.tracks.push(new Track(b.name + '.quaternion', T, v)); };
  for (const [s, g] of [['left', 1], ['right', -1]]) {
    const angle = (b, c) => c ? Math.atan2(c.position.z * F, c.position.x * F * g) / D : null;
    FINGERS.forEach((f, k) => { const b = JOINTS.map(j => n(s + f + j)); b.forEach((x, j) => { if (!x || clip.tracks.some(t => t.name === x.name + '.quaternion')) return; const a = j ? null : angle(x, b[1] || b[2]), y = a == null ? 0 : g * Math.max(-25, Math.min(25, a - FAN[k])); put(x, t => [y, -g * curl(t, k, j)]); }); });
    const th = ['Metacarpal', 'Proximal', 'Distal'].map(j => n(s + 'Thumb' + j)), a = angle(th[1], th[2]) ?? angle(th[0], th[1]); if (a == null) continue;
    const y = g * Math.max(0, Math.min(45, a - THUMB)); th.forEach((x, j) => { if (x && !clip.tracks.some(t => t.name === x.name + '.quaternion')) put(x, () => [y * [.45, .4, .15][j], -g * [4, 5, 6][j]]); });
  }
}

export function fit(a) {
  const clip = a?.clips?.[NAME], hum = a?.vrm?.humanoid; if (!clip || !hum || clip.userData.fitted) return null;
  clip.userData.fitted = true;
  const V3 = a.camera.position.constructor, Q4 = a.camera.quaternion.constructor, V = () => new V3(), Q = () => new Q4(), n = k => hum.getNormalizedBoneNode(k), raw = k => hum.getRawBoneNode(k);
  const head = n('head'), SIDES = ['left', 'right'].filter(s => ['UpperArm', 'LowerArm', 'Hand'].every(k => n(s + k))); if (!head || !raw('head') || !SIDES.length) return null;
  const nodes = [...new Set(Object.values(hum.normalizedHumanBones).map(b => b.node))], keep = nodes.map(b => [b, b.quaternion.clone(), b.position.clone()]), root = a.vrm.scene;
  const done = () => { for (const [b, q, p] of keep) { b.quaternion.copy(q); b.position.copy(p); } hum.update(); root.updateMatrixWorld(true); };
  try {
    hum.resetNormalizedPose(); hum.update(); root.updateMatrixWorld(true);
    fingers(clip, n, a.S === -1 ? -1 : 1, clip.tracks.find(t => t.name === n(SIDES[0] + 'UpperArm').name + '.quaternion').times, clip.tracks[0].constructor, Q, head.rotation.constructor);
    const own = k => { const s = new Set(); raw(k)?.traverse(b => s.add(b)); return s; }, headB = own('head'), handB = SIDES.map(s => { const all = own(s + 'Hand'); for (const k of ['ThumbMetacarpal', 'ThumbProximal', 'ThumbDistal']) raw(s + k)?.traverse(b => all.delete(b)); return all; });   // the thumb rests beside her cheek: only palm and fingers count
    const F = a.S === -1 ? -1 : 1, map = new Float32Array((2 * W + 1) * (2 * H + 1)).fill(-1), at = (x, y) => { const i = Math.round(x / CELL) + W, j = Math.round(y / CELL) + H; return i < 0 || j < 0 || i > 2 * W || j > 2 * H ? -1 : j * (2 * W + 1) + i; };
    const pts = SIDES.map(() => []), of = new Map(), headI = head.matrixWorld.clone().invert(), p = V();
    SIDES.forEach(s => { for (const k of ['Hand', ...FINGERS.flatMap(f => JOINTS.map(j => f + j))]) { const r = raw(s + k), b = n(s + k); if (r && b) of.set(r, { b, inv: b.matrixWorld.clone().invert() }); } });
    const joint = b => { while (b && !of.has(b)) b = b.parent; return of.get(b); };
    root.traverse(m => {
      if (!m.isSkinnedMesh || !m.visible) return; const g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; if (!si || !sw) return;
      const mats = [].concat(m.material), hairy = x => /hair|bang|ponytail|lash|glass|hat\b|earring|outline/i.test(x || ''), set = m.skeleton.bones.map(b => headB.has(b) && !hairy(b.name) ? 0 : 1 + handB.findIndex(h => h.has(b)) || -1);
      const seen = new Uint8Array(g.attributes.position.count), one = i => {
        if (seen[i]) return; seen[i] = 1; let b = 0, w = 0; for (let k = 0; k < 4; k++) { const x = sw.getComponent(i, k); if (x > w) { w = x; b = si.getComponent(i, k); } }
        const k = set[b]; if (k === -1 || k === undefined) return; m.getVertexPosition(i, p).applyMatrix4(m.matrixWorld);
        if (k) { const o = joint(m.skeleton.bones[b]); if (o) pts[k - 1].push([o.b, p.clone().applyMatrix4(o.inv)]); } else { p.applyMatrix4(headI); const c = at(p.x, p.y); if (c >= 0) map[c] = Math.max(map[c], p.z * F); }
      };
      for (const r of g.groups.length ? g.groups : [{ start: 0, count: Infinity, materialIndex: 0 }]) {
        if (hairy(mats[r.materialIndex]?.name) || hairy(m.name)) continue;
        const end = Math.min(r.start + r.count, g.index ? g.index.count : g.attributes.position.count); for (let j = r.start; j < end; j++) one(g.index ? g.index.getX(j) : j);
      }
    });
    if (!map.some(x => x > 0)) return null;
    const wide = map.slice(); for (let j = 0; j <= 2 * H; j++) for (let i = 0; i <= 2 * W; i++) for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const I = i + x, J = j + y; if (I >= 0 && J >= 0 && I <= 2 * W && J <= 2 * H) wide[j * (2 * W + 1) + i] = Math.max(wide[j * (2 * W + 1) + i], map[J * (2 * W + 1) + I]); }   // close the gaps between points
    const few = pts.map(l => l.filter((_, i) => i % Math.max(1, Math.floor(l.length / 260)) === 0));

    const tr = nodes.map(b => [b, clip.tracks.find(t => t.name === b.name + '.quaternion'), clip.tracks.find(t => t.name === b.name + '.position')]).filter(x => x[1] || x[2]);
    const T = clip.tracks.find(t => t.name === n(SIDES[0] + 'UpperArm').name + '.quaternion').times, N = T.length, its = tr.map(([b, q, x]) => [b, q?.createInterpolant(), x?.createInterpolant()]);
    const pose = i => { for (const [b, q, x] of its) { if (q) b.quaternion.fromArray(q.evaluate(T[i])); if (x) b.position.fromArray(x.evaluate(T[i])); } root.updateMatrixWorld(true); };
    const deep = (s, k) => { const M = head.matrixWorld.clone().invert(); let d = 0; for (const [b, v] of few[k]) { p.copy(v).applyMatrix4(b.matrixWorld).applyMatrix4(M); const c = at(p.x, p.y); if (c < 0 || wide[c] < 0 || p.z * F < 0) continue; d = Math.max(d, wide[c] + GAP - p.z * F); } return d; };
    // the wrist goes to its place, the elbow stays in its own plane, the hand keeps its angle
    const move = (s, d) => {
      const U = n(s + 'UpperArm'), L = n(s + 'LowerArm'), h = n(s + 'Hand'), qh = h.getWorldQuaternion(Q()), A = U.getWorldPosition(V()), E = L.getWorldPosition(V()), C = h.getWorldPosition(V());
      const to = V().set(0, 0, F).applyQuaternion(head.getWorldQuaternion(Q())).multiplyScalar(d).add(C), l1 = A.distanceTo(E), l2 = E.distanceTo(C), dir = to.clone().sub(A), D = Math.min(dir.length(), (l1 + l2) * .999); dir.normalize();
      const side = E.clone().sub(A); side.addScaledVector(dir, -side.dot(dir)); if (side.lengthSq() < 1e-8) return; side.normalize();
      const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), e = A.clone().addScaledVector(dir, x).addScaledVector(side, Math.sqrt(Math.max(0, l1 * l1 - x * x)));
      const turn = (b, from, want) => { const w = b.getWorldQuaternion(Q()).premultiply(Q().setFromUnitVectors(from.normalize(), want.normalize())); b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(w)); b.updateWorldMatrix(false, true); };
      turn(U, E.clone().sub(A), e.clone().sub(A)); const E2 = L.getWorldPosition(V()); turn(L, h.getWorldPosition(V()).sub(E2), A.clone().addScaledVector(dir, D).sub(E2));
      h.quaternion.copy(h.parent.getWorldQuaternion(Q()).invert().multiply(qh)); h.updateWorldMatrix(false, true);
    };
    const need = SIDES.map(() => new Float32Array(N)), info = { sank: 0, left: 0 };
    for (let i = 0; i < N; i++) { pose(i); SIDES.forEach((s, k) => { need[k][i] = deep(s, k); info.sank = Math.max(info.sank, need[k][i]); }); }
    const calm = need.map(d => { const R = 6, big = d.map((_, i) => { let m = 0; for (let j = Math.max(0, i - R); j <= Math.min(N - 1, i + R); j++) m = Math.max(m, d[j]); return m; }); return big.map((_, i) => { let s = 0, g = 0; for (let j = -9; j <= 9; j++) { const y = Math.exp(-j * j / 18); s += y * big[Math.max(0, Math.min(N - 1, i + j))]; g += y; } return s / g; }); });
    for (let i = 0; i < N; i++) {
      pose(i); SIDES.forEach((s, k) => {
        if (calm[k][i] > .0005) { move(s, calm[k][i]); for (const b of ['UpperArm', 'LowerArm', 'Hand']) { const t = clip.tracks.find(t => t.name === n(s + b).name + '.quaternion'); if (t && t.times.length === N) n(s + b).quaternion.toArray(t.values, i * 4); } }
        info.left = Math.max(info.left, deep(s, k));
      });
    }
    return (fit.last = Object.assign(info, { points: few.map(l => l.length) }));
  } catch (e) { console.warn('blow kiss fit', e); return null; } finally { done(); }
}
if (typeof window !== 'undefined') window.__blowKiss = { fit };
