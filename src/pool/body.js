// Her own shape, so that her arms stay outside of it. Measured once from her model: how wide and deep her head, chest, waist, hips and thighs
// are, slice by slice. The recorded moves come from other bodies; wherever a forearm or hand would go into hers, it is led around it. That is
// worked out ahead for a whole move, so the arm swings wide a little earlier and comes back a little later instead of being pushed away.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), clamp = THREE.MathUtils.clamp, q1 = Q(), q2 = Q();
const PARTS = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftUpperLeg', 'rightUpperLeg'], CUTS = 7, SIDES = ['left', 'right'];

export function measure(h) {
  const H = h.vrm.humanoid, name = new Map(); for (const k in H.humanBones) if (H.humanBones[k]?.node) name.set(H.humanBones[k].node, k).set(H.humanBones[k].node.name, k);   // (game models hang the skin on copies of the bones, with the same names)
  const own = b => { let o = b, far = 0; while (o && !name.has(o) && !(o.name && name.has(o.name))) { o = o.parent; far++; } return o ? [name.get(o) ?? name.get(o.name), far] : [null, 0]; };
  // standing in her T-pose for a moment
  const bones = Object.values(H.normalizedHumanBones).map(b => b.node), keep = bones.map(b => [b, b.quaternion.clone(), b.position.clone()]); for (const b of bones) b.quaternion.identity(); h.n.hips.position.copy(h.hips0); H.update(); h.root.updateMatrixWorld(true);   // (this one also tells the skin where it is: without it her shape is measured beside her)
  const at = Object.fromEntries(PARTS.map(p => [p, H.getNormalizedBoneNode(p)]).filter(([, n]) => n)), inv = {}, pts = {}; for (const p in at) { inv[p] = at[p].matrixWorld.clone().invert(); pts[p] = []; } const v = V();
  h.vrm.scene.traverse(m => {
    if (!m.isSkinnedMesh || !m.visible) return; m.skeleton.update(); const J = m.geometry.attributes.skinIndex, W = m.geometry.attributes.skinWeight, n = m.geometry.attributes.position.count, who = m.skeleton.bones.map(own); const step = Math.max(1, Math.floor(n / 2600));
    for (let i = 0; i < n; i += step) { let b = 0, w = 0; for (let k = 0; k < 4; k++) if (W.getComponent(i, k) > w) { w = W.getComponent(i, k); b = J.getComponent(i, k); } const [p, far] = who[b] || []; if (!pts[p] || far > 0) continue; m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld).applyMatrix4(inv[p]); pts[p].push([v.x, v.y, v.z]); }
  });
  for (const [b, q, p] of keep) { b.quaternion.copy(q); b.position.copy(p); } H.update(); h.root.updateWorldMatrix(true, true);
  const shape = []; const mid = (a, f) => a[clamp(Math.floor(a.length * f), 0, a.length - 1)];
  for (const p in pts) { const a = pts[p]; if (a.length < 24) continue; const ys = a.map(q => q[1]).sort((x, y) => x - y), y0 = mid(ys, .01), y1 = mid(ys, .99), cuts = []; for (let c = 0; c < CUTS; c++) { const y = y0 + (y1 - y0) * (c + .5) / CUTS, near = a.filter(q => Math.abs(q[1] - y) < (y1 - y0) / CUTS * .75); if (near.length < 6) { cuts.push(cuts.at(-1) || null); continue; } const xs = near.map(q => q[0]).sort((x, y) => x - y), zs = near.map(q => q[2]).sort((x, y) => x - y), xa = mid(xs, .03), xb = mid(xs, .97), za = mid(zs, .03), zb = mid(zs, .97); cuts.push([(xa + xb) / 2, (za + zb) / 2, (xb - xa) / 2, (zb - za) / 2]); }
    if (!cuts.some(Boolean)) continue; const first = cuts.find(Boolean); shape.push({ p, node: at[p], y0, y1, cuts: cuts.map(c => c || first) }); }
  return shape;
}
// A ball of radius r at a point: which way, and how far, it has to move to be outside of her. It starts softly a little before it touches, and
// all parts count together, so the answer never jumps from one moment to the next.
const L = V(), SOFT = .022;
export function push(shape, at, r, out) {
  out.set(0, 0, 0); let sum = 0, deep = 0; for (const s of shape) {
    L.copy(at).applyMatrix4(s.m); const over = Math.max(s.y0 - L.y, L.y - s.y1, 0) / (r + .02); if (over >= 1) continue; const f = clamp((L.y - s.y0) / (s.y1 - s.y0) * CUTS - .5, 0, CUTS - 1), i = Math.min(CUTS - 2, Math.floor(f)), k = f - i, a = s.cuts[i], c = s.cuts[i + 1], g = j => a[j] + (c[j] - a[j]) * k;
    const fade = Math.sqrt(1 - over * over), x = L.x - g(0), z = L.z - g(1), rx = Math.max(.01, g(2) + r) * fade, rz = Math.max(.01, g(3) + r) * fade, d = Math.max(.06, Math.sqrt((x / rx) ** 2 + (z / rz) ** 2)), nx = x / d - x, nz = z / d - z, len = Math.hypot(nx, nz), gone = d >= 1 ? -len : len;   // gone: how deep (below 0: how far away)
    if (gone > 0) deep = Math.max(deep, gone); if (gone <= -SOFT) continue; const want = gone >= SOFT ? gone : (gone + SOFT) ** 2 / (4 * SOFT), dir = V(x / (rx * rx), 0, z / (rz * rz)).normalize().applyQuaternion(s.node.getWorldQuaternion(q1)); out.addScaledVector(dir, want * want); sum += want;
  }
  if (sum > 0) out.multiplyScalar(1 / sum); return deep;
}
export const inside = (shape, at, r, out) => push(shape, at, r, out);
export const ready = shape => { for (const s of shape) (s.m ??= new THREE.Matrix4()).copy(s.node.matrixWorld).invert(); };
// the points along an arm that must stay outside: [how far along, how thick]
const bone = (h, b) => h.vrm.humanoid.getNormalizedBoneNode(b);
export function armPoints(h, s) { const w = b => bone(h, s + b)?.getWorldPosition(V()), E = w('LowerArm'), W = w('Hand'), K = w('MiddleProximal') || W.clone().add(W.clone().sub(E).setLength(.07)), T = w('MiddleDistal') || K, k = h.k; return [[E.clone().lerp(W, .1), .034 * k, .1, 'elbow'], [E.clone().lerp(W, .4), .03 * k, .4], [E.clone().lerp(W, .7), .026 * k, .7], [W, .024 * k, 1], [K, .022 * k, 1], [T, .014 * k, 1]]; }
// moves a wrist, keeps the way the elbow points, how the arm is turned and how the hand is held
export function lead(h, s, target, side) {
  const u = h.n[s + 'UpperArm'], l = h.n[s + 'LowerArm'], f = h.n[s + 'Hand'], A = u.getWorldPosition(V()), K = l.getWorldPosition(V()), E = f.getWorldPosition(V()), q = f.getWorldQuaternion(Q()), a = A.distanceTo(K), b = K.distanceTo(E), d = target.clone().sub(A), D = clamp(d.length(), .08, (a + b) * .998); d.normalize();
  const e0 = E.clone().sub(A).normalize(), bend = K.clone().sub(A); bend.addScaledVector(e0, -bend.dot(e0)); if (bend.length() < 1e-4) bend.set(0, 0, -1); bend.applyQuaternion(q1.setFromUnitVectors(e0, d)); if (side) bend.normalize().add(side); bend.addScaledVector(d, -bend.dot(d)).normalize();
  const c = clamp((a * a + D * D - b * b) / (2 * a * D), -1, 1), K1 = A.clone().addScaledVector(d, c * a).addScaledVector(bend, Math.sqrt(1 - c * c) * a), E1 = A.clone().addScaledVector(d, D);
  const spin = (n, from, to) => { const w = n.getWorldQuaternion(Q()).premultiply(q1.setFromUnitVectors(from.normalize(), to.normalize())); n.parent.getWorldQuaternion(q2).invert(); n.quaternion.copy(q2.multiply(w)); n.updateWorldMatrix(false, true); };
  spin(u, K.clone().sub(A), K1.clone().sub(A)); spin(l, f.getWorldPosition(V()).sub(l.getWorldPosition(V())), E1.sub(K1)); f.parent.getWorldQuaternion(q2).invert(); f.quaternion.copy(q2.multiply(q)); f.updateWorldMatrix(false, true);
}
// A recorded move, fitted to her body once and for all: where an arm would go into her, its way is moved outwards, calmly, starting a little
// before and ending a little after. Then it is only a recording again. pose(i) lays frame i on her, write(i, bone, quaternion) stores an arm.
// Works in small bites (rest() lets the screen draw in between) and leaves her standing exactly as she was.
export async function fitMove(h, shape, n, pose, write, rest = async () => {}) {
  const nodes = Object.values(h.vrm.humanoid.normalizedHumanBones).map(b => b.node), out = V(), off = SIDES.map(() => Array.from({ length: n }, () => ({ w: V(), e: V() })));
  const bites = async f => { for (let i = 0; i < n;) { const keep = nodes.map(b => [b, b.quaternion.clone(), b.position.clone()]); for (let k = 0; k < 10 && i < n; k++, i++) { pose(i); h.root.updateWorldMatrix(true, true); ready(shape); f(i); } for (const [b, q, p] of keep) { b.quaternion.copy(q); b.position.copy(p); } h.root.updateWorldMatrix(true, true); await rest(); } };
  const turn = () => h.root.getWorldQuaternion(Q()), move = (s, o) => { const q = turn(); if (o.w.lengthSq() + o.e.lengthSq() < 1e-8) return; lead(h, s, h.n[s + 'Hand'].getWorldPosition(V()).add(o.w.clone().applyQuaternion(q)), o.e.lengthSq() > 1e-8 ? o.e.clone().applyQuaternion(q) : null); };
  for (let round = 0; round < 3; round++) {
    const need = SIDES.map(() => Array.from({ length: n }, () => V())), side = SIDES.map(() => Array.from({ length: n }, () => V()));
    await bites(i => SIDES.forEach((s, k) => { move(s, off[k][i]); const back = turn().invert(); let sum = 0; const w = need[k][i]; for (const [p, r, a, e] of armPoints(h, s)) { push(shape, p, r + .004, out); const l = out.length(); if (l < 1e-4) continue; if (e) side[k][i].copy(out).multiplyScalar(5).applyQuaternion(back); w.addScaledVector(out, l * l / Math.max(.45, a)); sum += l * l; } if (sum) w.multiplyScalar(1 / sum).applyQuaternion(back); }));
    SIDES.forEach((s, k) => { for (const [from, to] of [[need[k], 'w'], [side[k], 'e']]) {
      const big = from.map((_, i) => { let m = 0; for (let j = Math.max(0, i - 5); j <= Math.min(n - 1, i + 5); j++) m = Math.max(m, from[j].length()); return m; });
      for (let i = 0; i < n; i++) { let m = 0, g = 0; const d = V(); for (let j = -9; j <= 9; j++) { const x = clamp(i + j, 0, n - 1), y = Math.exp(-j * j / 24); m += big[x] * y; g += y; d.addScaledVector(from[x], y); } if (d.lengthSq() > 1e-12) off[k][i][to].addScaledVector(d.normalize(), m / g); }
    } });
  }
  // what is written is the recording plus a calm difference: nothing in it is quicker than what was recorded
  const diff = {}, was = {}; await bites(i => SIDES.forEach((s, k) => { const names = ['UpperArm', 'LowerArm', 'Hand'].map(b => s + b); for (const b of names) (was[b] ??= [])[i] = h.n[b].quaternion.clone(); move(s, off[k][i]); for (const b of names) { const d = h.n[b].quaternion.clone().multiply(was[b][i].clone().invert()), p = (diff[b] ??= [])[i - 1]; if (p ? p.dot(d) < 0 : d.w < 0) d.set(-d.x, -d.y, -d.z, -d.w); diff[b][i] = d; } }));
  for (const b in diff) for (let i = 0; i < n; i++) { let x = 0, y = 0, z = 0, w = 0; for (let j = -7; j <= 7; j++) { const d = diff[b][clamp(i + j, 0, n - 1)], g = Math.exp(-j * j / 14); x += d.x * g; y += d.y * g; z += d.z * g; w += d.w * g; } write(i, b, Q().set(x, y, z, w).normalize().multiply(was[b][i])); }
}
