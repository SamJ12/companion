// Whole moves, made with the app's own text-to-motion engine (NVIDIA Kimodo, tools/text-to-motion): walking into a shot, and coming up
// from it. They start and end exactly in poses she really has at the table, so they join on without a seam. Her feet are not the
// recording's feet: where one stands on the floor it is held there, and the steps in between make up the difference.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), clamp = THREE.MathUtils.clamp, ease = x => { x = clamp(x, 0, 1); return x * x * x * (10 + x * (6 * x - 15)); };
const q1 = Q(), q2 = Q(), SIDES = ['left', 'right'];
export const FPS = 30;

// the pose at a time (seconds) laid over the body with weight w; gives where her hips are, seen from the spot of the shot
export function wear(h, c, t, w, nodes) {
  const S = h.S, W = spline(t * FPS, c.n, false);
  for (const b in c.q) { const n = nodes[b] ??= h.vrm.humanoid.getNormalizedBoneNode(b) || 0; if (!n) continue; curve(c.q[b], W, q1); q1.set(q1.x * S, q1.y, q1.z * S, q1.w); w >= 1 ? n.quaternion.copy(q1) : n.quaternion.slerp(q1, w); }
  const p = c.p, m = x => (p[W.i[0] * 3 + x] * W.w[0] + p[W.i[1] * 3 + x] * W.w[1] + p[W.i[2] * 3 + x] * W.w[2] + p[W.i[3] * 3 + x] * W.w[3]) * h.hipH; return V(m(0), m(1), m(2));
}
// Recordings hold 30 pictures a second with rounded numbers. Going straight from one to the next makes every joint tremble a little. A smooth
// curve through the neighbours (a B-spline) has no corners and takes the rounding out.
export function spline(f, n, loop) {
  if (!loop) f = clamp(f, 0, n - 1); const a = Math.floor(f), x = f - a, y = 1 - x, at = loop ? k => ((k % loop) + loop) % loop : k => clamp(k, 0, n - 1);
  return { i: [at(a - 1), at(a), at(a + 1), at(a + 2)], w: [y * y * y / 6, (3 * x * x * x - 6 * x * x + 4) / 6, (3 * y * y * y - 6 * y * y + 4) / 6, x * x * x / 6] };
}
export function curve(a, W, out) {
  let x = 0, y = 0, z = 0, w = 0; const r = W.i[1] * 4; for (let k = 0; k < 4; k++) { const j = W.i[k] * 4, s = (a[j] * a[r] + a[j + 1] * a[r + 1] + a[j + 2] * a[r + 2] + a[j + 3] * a[r + 3] < 0 ? -1 : 1) * W.w[k]; x += a[j] * s; y += a[j + 1] * s; z += a[j + 2] * s; w += a[j + 3] * s; } return out.set(x, y, z, w).normalize();
}
// Once per character: play it through, see where her feet go, find when each stands, and keep it in one place for that long.
// end: where the feet have to be at the end ({left:[x,z], right:[x,z]}), start: the same for the beginning.
export function prepare(h, c, start, end) {
  const nodes = h.takeNodes ??= {}, bones = Object.values(h.vrm.humanoid.normalizedHumanBones).map(b => b.node), keep = bones.map(b => [b, b.quaternion.clone(), b.position.clone()]), pos = h.root.position.clone(), yaw = h.root.rotation.y, S = h.S, raw = { left: [], right: [] };
  h.root.position.set(0, 0, 0); h.root.rotation.y = 0;
  for (let i = 0; i < c.n; i++) { const p = wear(h, c, i / FPS, 1, nodes); h.n.hips.position.set(p.x * S, p.y, p.z * S); h.root.updateWorldMatrix(true, true); for (const s of SIDES) raw[s].push(h.n[s + 'Foot'].getWorldPosition(V())); }
  h.root.position.copy(pos); h.root.rotation.y = yaw; for (const [b, q, p] of keep) { b.quaternion.copy(q); b.position.copy(p); } h.root.updateWorldMatrix(true, true);
  const out = {};
  for (const s of SIDES) {
    const a = raw[s], low = Math.min(...a.map(p => p.y)), still = a.map((p, i) => { const b = a[Math.max(0, i - 2)], e = a[Math.min(c.n - 1, i + 2)], v = Math.hypot(e.x - b.x, e.z - b.z) / ((Math.min(c.n - 1, i + 2) - Math.max(0, i - 2)) / FPS); return v < .34 * h.k && p.y < low + .075 * h.k; });
    for (let i = 1; i < c.n - 1; i++) if (still[i - 1] && still[i + 1]) still[i] = true;
    const on = []; for (let i = 0; i < c.n; i++) if (still[i]) { let j = i; while (j + 1 < c.n && still[j + 1]) j++; if (j - i >= 3 || i === 0 || j === c.n - 1) on.push([i, j]); i = j; }
    if (!on.length || on[0][0] > 0) on.unshift([0, 0]); if (on.at(-1)[1] < c.n - 1) on.push([c.n - 1, c.n - 1]);
    const spots = on.map(([i, j], n) => { const g = n === 0 && start?.[s] || n === on.length - 1 && end?.[s]; if (g) return V(g[0], 0, g[1]); const m = V(); for (let k = i; k <= j; k++) m.add(a[k]); return m.divideScalar(j - i + 1).setY(0); });
    const T = a.map((p, i) => { let n = on.findIndex(([x, y]) => i >= x && i <= y); if (n >= 0) return [spots[n].x, p.y, spots[n].z]; n = on.findIndex(([x]) => i < x); const [, x] = on[n - 1], [y] = on[n], k = ease((i - x) / (y - x)), o0 = spots[n - 1].clone().sub(a[x]), o1 = spots[n].clone().sub(a[y]); return [p.x + o0.x + (o1.x - o0.x) * k, p.y, p.z + o0.z + (o1.z - o0.z) * k]; });
    // a held foot does not start or stop dead: a very short smoothing over the edges
    out[s] = T.map((p, i) => { let x = 0, z = 0, w = 0; for (let d = -2; d <= 2; d++) { const q = T[clamp(i + d, 0, c.n - 1)], g = [.4, .24, .06][Math.abs(d)]; x += q[0] * g; z += q[2] * g; w += g; } return [x / w, p[1], z / w]; }); out[s].on = on; out[s].slip = Math.max(...a.map((p, i) => Math.hypot(p.x - T[i][0], p.z - T[i][2])));
  }
  return out;
}
// move a foot to where it should be, the knee keeps pointing the way it did and the foot keeps its angle
export function foot(h, s, target) {
  const u = h.n[s + 'UpperLeg'], l = h.n[s + 'LowerLeg'], f = h.n[s + 'Foot'], A = u.getWorldPosition(V()), K = l.getWorldPosition(V()), E = f.getWorldPosition(V()), q = f.getWorldQuaternion(Q()), a = A.distanceTo(K), b = K.distanceTo(E);
  const d = target.clone().sub(A), L = clamp(d.length(), .2, (a + b) * .9985); d.normalize(); const e0 = E.clone().sub(A).normalize(), bend = K.clone().sub(A); bend.addScaledVector(e0, -bend.dot(e0)); if (bend.length() < 1e-4) bend.set(0, 0, 1).applyQuaternion(q); bend.applyQuaternion(q1.setFromUnitVectors(e0, d)); bend.addScaledVector(d, -bend.dot(d)).normalize();
  const c = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), K1 = A.clone().addScaledVector(d, c * a).addScaledVector(bend, Math.sqrt(1 - c * c) * a), E1 = A.clone().addScaledVector(d, L);
  const spin = (n, from, to) => { const w = n.getWorldQuaternion(Q()).premultiply(q1.setFromUnitVectors(from.normalize(), to.normalize())); n.parent.getWorldQuaternion(q2).invert(); n.quaternion.copy(q2.multiply(w)); n.updateWorldMatrix(false, true); };
  spin(u, K.clone().sub(A), K1.clone().sub(A)); spin(l, f.getWorldPosition(V()).sub(l.getWorldPosition(V())), E1.sub(K1)); f.parent.getWorldQuaternion(q2).invert(); f.quaternion.copy(q2.multiply(q)); f.updateWorldMatrix(false, true);
}
export { ease };
