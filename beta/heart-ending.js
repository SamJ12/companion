// V6.64.2 To the Window: the camera at the end of Heartbeat. No chance and no circling any more (Sam): each of the three hearts has its own one, and all are
// the same shot. At the burst of petals the camera sets off at once, slowly, straight on: past her, while its look lifts from her face to the window behind her.
// It is still gliding when the lids close. 1: over her, it rises to the light. 2: a long way in from further off. 3: closest to her face, and closest to the window.
// The way is one curve through a place beside her. It is told from the body, so the camera can't go through her, wherever it stood before.
const PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const WAYS = [   // time: seconds until it would stand. look: the part of it in which the eyes go from her to the window. shut: when the lids begin. soft: how gently it sets off. near: how far beside her. on: how far past her, towards the window
  { name: 'over', time: 10, look: [.05, .56], shut: 5.5, near: .60, up: .42, on: .7, lens: 46, soft: .10 },
  { name: 'in', time: 10.5, look: [.10, .58], shut: 5.9, near: .58, up: .20, on: 1.0, lens: 44, soft: .08 },
  { name: 'close', time: 11, look: [.20, .62], shut: 6.3, near: .52, up: .14, on: 1.9, lens: 42, soft: .20 },
];
// it sets off at once, gently, and comes to a long, soft stop
const DOWN = .36;
export function ease(t, up = .1) { const all = 1 - (up + DOWN) / 2; t = clamp(t); return (t < up ? t * t / 2 / up : t < 1 - DOWN ? t - up / 2 : all - (1 - t) ** 2 / 2 / DOWN) / all; }
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), angles = v => [Math.atan2(v[0], -v[2]), Math.atan2(v[1], Math.hypot(v[0], v[2]))];   // turn (0: to the window) and tilt
// heart: 1, 2, 3. from: { eye, look, lens, tip } as the camera stands. body: [head, chest, hips]. size: hip height. bed: height of the mattress. win: the window
export function way(heart, from, body, size, bed, win) {
  const W = WAYS[clamp(heart, 1, 3) - 1], hub = [0, 1, 2].map(i => (body[0][i] + body[1][i] + body[2][i]) / 3), wide = Math.max(...body.map(p => Math.abs(p[0] - hub[0])));
  const A = from.eye, side = A[0] < hub[0] ? -1 : 1, past = hub[0] + side * (wide + W.near * size + .12), deep = Math.min(...body.map(p => p[2])), end = Math.max(win[2] + 2.2, deep - W.on);
  const Y = Math.max(body[0][1] + W.up * size, bed + .42), Z = [mix(past, win[0], .30), mix(Y, Math.max(Y, win[1] - .75), .55), Math.min(end, A[2] - .5 > win[2] + 1.6 ? end : win[2] + 2.2)];
  // the curve goes through M, beside her head. If it already stands on the window's side of her, it just goes on from there
  const front = A[2] > hub[2], M = front ? [past, mix(A[1], Y, .75), hub[2]] : [mix(A[0], Z[0], .5), mix(A[1], Z[1], .5), mix(A[2], Z[2], .5)], k0 = front ? clamp((A[2] - M[2]) / Math.max(.2, A[2] - Z[2]), .28, .6) : .5;
  const C = [0, 1, 2].map(i => (M[i] - (1 - k0) ** 2 * A[i] - k0 * k0 * Z[i]) / (2 * k0 * (1 - k0))), at = k => [0, 1, 2].map(i => (1 - k) ** 2 * A[i] + 2 * k * (1 - k) * C[i] + k * k * Z[i]);
  const L = [0]; let was = A; for (let i = 1; i <= 64; i++) { const p = at(i / 64); L.push(L[i - 1] + Math.hypot(...p.map((c, j) => c - was[j]))); was = p; }   // even speed along it, not along its formula
  const along = s => { const d = s * L[64]; let i = 1; while (i < 64 && L[i] < d) i++; return (i - 1 + (L[i] > L[i - 1] ? clamp((d - L[i - 1]) / (L[i] - L[i - 1])) : 0)) / 64; };
  const [t0, e0] = angles(from.look.map((c, i) => c - A[i])), last = at(1), [t1, e1] = angles(win.map((c, i) => c - last[i])), turn = wrap(t1 - t0);
  return { ...W, at(t) {
    const q = t / W.time, eye = at(along(ease(q, W.soft))), w = sm(W.look[0], W.look[1], q), a = t0 + turn * w, e = mix(e0, e1, w);
    return { eye, look: [eye[0] + Math.sin(a) * Math.cos(e) * 3, eye[1] + Math.sin(e) * 3, eye[2] - Math.cos(a) * Math.cos(e) * 3], lens: mix(from.lens, W.lens, sm(0, .8, q)), tip: from.tip * (1 - sm(0, .5, q)) };
  } };
}
