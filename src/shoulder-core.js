// The skeleton side of Scan Shoulder (scanshoulder.js): MHR's own arm, from the collarbone to the elbow, and the small network that says
// how strong each learned correction is. Used by the page in every picture and by the worker that does the fitting.
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const D = Math.PI / 180, bytes = (s, A) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return new A(u.buffer); };
export { bytes };
export function makeCore(T, json) {   // T: { Vector3, Quaternion, Matrix4, Euler }
  const V = T.Vector3, Q = T.Quaternion, M4 = T.Matrix4, q4 = a => new Q(...a), v3 = a => new V(...a), K = json.k;
  const R = { A: bytes(json.A, Float32Array), C: bytes(json.C, Float32Array), chest: q4(json.chest), preClav: q4(json.preClav), preArm: q4(json.preArm), GT: q4(json.GT), clav: v3(json.clav), arm: v3(json.arm), elbow: v3(json.elbow), hip: v3(json.hip) };
  const e0 = new T.Euler(), eul = (x, y, z) => new Q().setFromEuler(e0.set(x, y, z, 'ZYX')), GC0 = R.chest.clone().multiply(R.preClav), GC0i = GC0.clone().invert(), GA0 = GC0.clone().multiply(R.preArm), GA0i = GA0.clone().invert(), dir0 = R.elbow.clone().sub(R.arm).normalize(), Lm = R.arm.distanceTo(R.elbow);
  // the shoulder's known rhythm: after the first 30 degrees about a third of an arm's lift comes from the shoulder girdle
  function rhythm(d) { const h = Math.acos(clamp(-d.y, -1, 1)) / D; return [clamp((h - 30) / 4, 0, 28) * D, clamp(d.z, -.3, 1) * clamp((h - 20) / 70, 0, 1) * 15 * D * (h < 120 ? 1 : Math.max(0, (180 - h) / 60))]; }
  const feat = new Float32Array(42), m0 = new M4();
  // G: how the upper arm is turned (her left, looking to +z). cr, cz: the collarbone's two angles
  function solve(G, cr, cz) {
    const Gc = GC0.clone().multiply(eul(0, cr, cz)), e = new T.Euler().setFromQuaternion(Gc.clone().multiply(R.preArm).invert().multiply(G), 'ZYX'), tw = e.x, rot = [Gc.multiply(GC0i)], coef = new Float32Array(K);
    for (let k = 0; k < 5; k++) rot.push(G.clone().multiply(eul(-(1 - .25 * k) * tw, 0, 0)).multiply(GA0i)); rot.push(G.clone().multiply(GA0i));
    const es = [[0, cr, cz], [tw, e.y, e.z]]; for (let k = 0; k < 5; k++) es.push([-(1 - .25 * k) * tw, 0, 0]);
    es.forEach(([x, y, z], j) => { const m = m0.makeRotationFromQuaternion(eul(x, y, z)).elements, o = j * 6; feat[o] = m[0] - 1; feat[o + 1] = m[1]; feat[o + 2] = m[2]; feat[o + 3] = m[4]; feat[o + 4] = m[5] - 1; feat[o + 5] = m[6]; });
    for (let n = 0; n < json.neurons; n++) { let a = 0; for (let j = 0; j < 42; j++) a += R.A[n * 42 + j] * feat[j]; if (a > 0) for (let k = 0; k < K; k++) coef[k] += a * R.C[n * K + k]; }
    return { rot, coef };
  }
  const joint = (s, c, j) => j.clone().sub(c).applyQuaternion(s.rot[0]).add(c);   // where the shoulder joint goes when the collarbone moves
  // the seven bones as matrices from MHR's zero pose, on her joints c (collarbone) and j (shoulder), upper arm of length L
  function bones(s, c, j, L, at) {   // at: where the shoulder joint is now, if known
    const J = at || joint(s, c, j), out = [], mk = (q, a, b) => new M4().makeRotationFromQuaternion(q).setPosition(b.clone().sub(a.clone().applyQuaternion(q))).elements, dir = dir0.clone().applyQuaternion(s.rot[6]); out.push(mk(s.rot[0], c, c));
    for (let k = 0; k < 6; k++) { const f = Math.min(1, k / 4) * L; out.push(mk(s.rot[k + 1], j.clone().addScaledVector(dir0, f), J.clone().addScaledVector(dir, f))); } return out;
  }
  return { R, K, Lm, rhythm, solve, bones, joint, eul, GC0, GC0i, GA0i, dir0 };
}
