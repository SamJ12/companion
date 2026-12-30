// V6.49.4: the camera at the end of Heartbeat. At the burst of petals it stands still at once, and from that very moment it takes one slow, unbroken way to the
// window. Three ways, never the same twice in a row: `beside` goes past her at the height of her head, `circle` goes once round her, `rise` goes up and back.
// Every way is told round the body: angle (0: the window is behind her), distance, height. Angle and distance change evenly, so the camera can't go through her.
const PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const WAYS = [   // time: seconds for the way. look: the part of it in which the eyes leave her for the window. shut: when the lids begin to close
  { name: 'beside', time: 8.5, look: [.10, .62], shut: 6.6 },
  { name: 'circle', time: 10, look: [.52, .92], shut: 8.4 },
  { name: 'rise', time: 8.5, look: [.12, .70], shut: 6.8 },
];
// even speed: there within a third of a second, and a long, soft stop
const UP = .05, DOWN = .45, ALL = 1 - (UP + DOWN) / 2;
export function ease(t) { t = clamp(t); return (t < UP ? t * t / 2 / UP : t < 1 - DOWN ? t - UP / 2 : ALL - (1 - t) ** 2 / 2 / DOWN) / ALL; }
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
// from: { eye, look, lens, tip } as the camera stands. body: [head, chest, hips]. size: hip height. bed: height of the mattress. win: the window
export function way(which, from, body, size, bed, win) {
  const W = WAYS[which], hub = [0, 1, 2].map(i => (body[0][i] + body[1][i] + body[2][i]) / 3), wide = Math.max(...body.map(p => Math.hypot(p[0] - hub[0], p[2] - hub[2])));
  const x = from.eye[0] - hub[0], z = from.eye[2] - hub[2], a0 = Math.atan2(x, z), r0 = Math.hypot(x, z), y0 = from.eye[1], side = a0 < 0 ? -1 : 1, near = wide + .62 * size, home = wrap(-a0);
  const [a1, r1, y1] = W.name === 'beside' ? [wrap(side * 1.25 - a0), near, Math.max(body[0][1] + .10 * size, bed + .42)]
    : W.name === 'circle' ? [home > 0 ? home - 2 * PI : home + 2 * PI, Math.max(near + .55, 1.9), Math.max(body[0][1] + .45, bed + .95)]
      : [home, near + 1.5, Math.max(body[0][1] + 1.2, bed + 2.2)];
  const face = [0, 1, 2].map(i => mix(body[1][i], body[0][i], .7)), d0 = from.look.map((v, i) => v - from.eye[i]), l0 = Math.hypot(...d0) || 1;
  return { ...W, at(t) {
    const k = ease(t / W.time), g = ease(Math.min(1, t / W.time * (W.name === 'circle' ? 2.2 : 1))), a = a0 + a1 * k, y = mix(y0, y1, g); let r = mix(r0, r1, g);
    const eye = [hub[0] + Math.sin(a) * r, y, hub[2] + Math.cos(a) * r], q = t / W.time, unit = v => { const l = Math.hypot(...v) || 1; return v.map(c => c / l); };
    // first where the eyes already look, then her face, then the window: directions are mixed, so the picture turns evenly
    const her = unit(face.map((c, i) => c - eye[i])), out = unit(win.map((c, i) => c - eye[i])), e = sm(0, .22, q), w = sm(W.look[0], W.look[1], q), first = d0.map(c => c / l0);
    const d = unit(first.map((c, i) => mix(mix(c, her[i], e), out[i], w))); return { eye, look: eye.map((c, i) => c + d[i] * 3), lens: mix(from.lens, 44, sm(0, .8, q)), tip: from.tip * (1 - sm(0, .5, q)) };
  } };
}
let last = -1; export function choose(random = Math.random) { const l = WAYS.map((_, i) => i).filter(i => i !== last); return last = l[Math.floor(random() * l.length)]; }
