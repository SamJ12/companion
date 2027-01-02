// The tail finds its own root, direction and size; her hips are measured on her surface (tail-fit.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readTail, measureHips, sizeFor, frames, ARCH, JOINTS } from '../tail-fit.js';
// a tube along a curve, its thickness by place
function tube(curve, thick, { move = [0, 0, 0], scale = 1, rings = 30 } = {}) {
  const P = [], I = [], K = 12;
  for (let i = 0; i <= rings; i++) { const u = i / rings, c = curve(u), d = curve(Math.min(1, u + .01)).map((v, k) => v - curve(Math.max(0, u - .01))[k]), l = Math.hypot(...d), t = d.map(v => v / l), up = Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0], a = [up[1] * t[2] - up[2] * t[1], up[2] * t[0] - up[0] * t[2], up[0] * t[1] - up[1] * t[0]], al = Math.hypot(...a), e = a.map(v => v / al), b = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
    for (let j = 0; j < K; j++) { const w = j / K * 2 * Math.PI, r = thick(u); for (let k = 0; k < 3; k++) P.push((c[k] + (e[k] * Math.cos(w) + b[k] * Math.sin(w)) * r + move[k]) * scale); if (i < rings) { const q = i * K + j, n = i * K + (j + 1) % K; I.push(q, n, q + K, n, n + K, q + K); } } }
  return [new Float32Array(P), new Uint32Array(I)];
}
const fox = u => .02 + .1 * Math.sin(Math.PI * Math.min(1, u ** 1.5)) , cone = u => .07 * (1 - u) + .004;
const straight = (x, y, z) => u => [x * u, y * u, z * u], curl = u => [0, .9 * u, -.5 * Math.sin(u * 2.4)];
const near = (a, b, e) => assert(Math.hypot(...a.map((v, i) => v - b[i])) < e, `${a.map(v => v.toFixed(2))} is not ${b}`);
const good = (f, name) => { const tip = f.line.at(-1); assert(tip[2] < -.3, name + ': the tip is behind her'); assert(f.line[2][2] < 0, name + ': it leaves her backwards'); assert(Math.abs(tip[0]) < .45, name + ': not to the side'); const [a, b, c] = f.turn, det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); assert(Math.abs(det - 1) < 1e-6, name + ': turned, never mirrored'); };
test('whichever way it lies in its file, it points backwards from its root', () => {
  for (const [name, c] of Object.entries({ x: straight(1, 0, 0), minusX: straight(-1, 0, 0), up: straight(0, 1, 0), down: straight(0, -1, 0), forward: straight(0, 0, 1), backward: straight(0, 0, -1), curl })) for (const t of [fox, cone]) { const f = readTail(...tube(c, t)); near(f.root, [0, 0, 0], .07); good(f, name); }
});
test('size in the file does not matter', () => { for (const scale of [.01, 1, 100]) { const f = readTail(...tube(curl, fox, { scale })); good(f, scale); assert(Math.abs(f.scale * scale - readTail(...tube(curl, fox)).scale) < .02); } });
test('the turning point in the middle: shape decides, a cone starts thick, a fox tail thin', () => { for (const t of [fox, cone]) { const f = readTail(...tube(straight(1, 0, 0), t, { move: [-.5, 0, 0] })); near(f.root, [-.5, 0, 0], .07); } });
test('the first bone says where the root is, even against the shape', () => { const f = readTail(...tube(straight(1, 0, 0), cone, { move: [-.5, 0, 0] }), [.5, 0, 0]); near(f.root, [.5, 0, 0], .07); });
test('a tail curled up is followed along its curl, and each point knows its place', () => { const ring = u => [0, .4 - .4 * Math.cos(u * 4.6), -.4 * Math.sin(u * 4.6)], [P, I] = tube(ring, () => .04), f = readTail(P, I); let worst = 0; for (let i = 0; i < 31; i++) worst = Math.max(worst, Math.abs(f.along[i * 12] - i / 30)); assert(worst < .12, worst); assert.equal(f.line.length, JOINTS + 1); });
// a body: an oval cylinder round the middle, with its own width and depth
function body(w, d, y0, y1) { const T = [], K = 40, R = 10, p = (i, j) => { const a = i / K * 2 * Math.PI; return [w / 2 * Math.cos(a), y0 + (y1 - y0) * j / R, d / 2 * Math.sin(a)]; }; for (let i = 0; i < K; i++) for (let j = 0; j < R; j++) T.push(...p(i, j), ...p(i + 1, j), ...p(i, j + 1), ...p(i + 1, j), ...p(i + 1, j + 1), ...p(i, j + 1)); return T; }
test('same bones, other bodies: width and back are measured, not guessed', () => {
  for (const [w, d] of [[.28, .18], [.36, .25], [.5, .42]]) { const m = measureHips(body(w, d, -.3, .3), [[.09, -.04, 0], [-.09, -.04, 0]], [0, .07, 0]); assert(Math.abs(m.width - w) < .03 * w + .005, `${m.width} ${w}`); assert(Math.abs(m.at[2] + d / 2) < .01, `${m.at[2]} ${d}`); assert(Math.abs(m.at[0]) < .001); assert(m.at[1] > -.04 && m.at[1] < .12); }
});
test('no surface found: a careful guess instead of nothing', () => { const m = measureHips([], [[.09, 0, 0], [-.09, 0, 0]], [0, .1, 0]); assert(!m.found); assert(m.at[2] < -.05 && m.at[2] > -.3); });
test('size follows her hips, and her legs limit it', () => { assert(sizeFor(.4, .9, .2) > sizeFor(.3, .9, .2)); assert(sizeFor(.4, .3, .2) <= .32); assert(sizeFor(.3, .9, .9) * .9 <= .241); });
test('it hangs: up first, then down, and no piece ever twists or stretches', () => {
  const up = [0, 0, 0], down = [0, 0, 0]; let uy = 0, uz = 0, dy = 0, dz = 0, top = 0; for (const a of ARCH) { dy += Math.sin(a); dz -= Math.cos(a); down.push(0, dy, dz); top = Math.max(top, dy); uy += Math.sin(-a); uz -= Math.cos(a); up.push(0, uy, uz); }
  assert(top > .6, 'it rises first'); assert(dy < -2, 'the tip ends well below the root'); assert(dz < -1.5, 'away from her');
  for (const l of [up, down]) { const f = frames(l, new Float64Array(JOINTS * 9)); for (let j = 0; j < JOINTS; j++) { near([...f.slice(j * 9, j * 9 + 3)], [1, 0, 0], 1e-6); const t = f.slice(j * 9 + 6, j * 9 + 9); assert(Math.abs(Math.hypot(...t) - 1) < 1e-9); } }
});
// a back with two round buttocks and a crease between them: how high they sit, how deep the crease is, how far she stands beside her bones
function rear({ high = -.02, deep = .05, shift = 0, flip = false, first = .1, w = .36 } = {}) {
  const T = [], N = 60, x = i => -.2 + .4 * i / N, y = j => -.2 + .4 * j / N, z = (x, y) => { const b = Math.exp(-(((y - high) / .07) ** 2)), side = Math.exp(-(((Math.abs(x) - .07) / .05) ** 2)); return -.1 * Math.sqrt(Math.max(0, 1 - (x / .2) ** 2)) - .06 * b * side + deep * b * Math.exp(-((x / .012) ** 2)) + .008 * Math.exp(-(((y - first) / .02) ** 2)) * Math.exp(-((x / .012) ** 2)); };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const p = (a, b) => [x(a) + shift, y(b), z(x(a), y(b))], A = p(i, j), B = p(i + 1, j), C = p(i, j + 1), D = p(i + 1, j + 1); for (const t of [[A, C, B], [B, C, D]]) T.push(...(flip ? [t[0], t[2], t[1]] : t).flat()); }
  return T;
}
const legs2 = [[.09, -.04, 0], [-.09, -.04, 0]], spine2 = [0, .07, 0];
test('the deepest place of the valley, not its first dip, on bodies with the same bones', () => { for (const high of [-.06, -.02, .02]) for (const deep of [.02, .05]) { const m = measureHips(rear({ high, deep }), legs2, spine2); assert(m.seen, `${high} ${deep}`); assert(Math.abs(m.at[1] - high) < .012, `${m.at[1]} instead of ${high}`); } });
test('triangles the wrong way round and a body beside its bones are understood', () => { const m = measureHips(rear({ flip: true, shift: .008 }), legs2, spine2); assert(m.seen); assert(Math.abs(m.at[1] + .02) < .012); assert(Math.abs(m.at[0] - .008) < .003, m.at[0]); });
test('no valley to trust: a fixed share of the pelvis', () => { for (const T of [body(.36, .25, -.3, .3), []]) { const m = measureHips(T, legs2, spine2); assert(!m.seen); assert(Math.abs(m.share - .1) < 1e-6, m.share); } });
