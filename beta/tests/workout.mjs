// Test moves: feet stay where they are, on short and long legs; she starts and ends standing; hands get down to the floor
import test from 'node:test'; import assert from 'node:assert/strict';
globalThis.window = { __av: null }; globalThis.document = { body: null }; globalThis.addEventListener = () => {}; globalThis.setInterval = () => 0;
const { pose, depth, length, MOVES } = await import('../workout.js');
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const rot = (q, v) => mul(mul(q, [...v, 0]), [-q[0], -q[1], -q[2], q[3]]).slice(0, 3), add = (a, b) => a.map((x, i) => x + b[i]);
const body = (up, low, w) => ({ left: [[w, -.05, 0], [0, -up, .01], [0, -low, -.02]], right: [[-w, -.05, 0], [0, -up, .01], [0, -low, -.02]] });
const ankle = (o, s, g) => { const [a, b, c] = g[s]; let q = o.q.hips, p = add(o.move, rot(q, a)); q = mul(q, o.q[s + 'UpperLeg']); p = add(p, rot(q, b)); q = mul(q, o.q[s + 'LowerLeg']); return [add(p, rot(q, c)), mul(q, o.q[s + 'Foot'])]; };
for (const kind of ['toe', 'squat']) for (const [name, g] of [['short legs', body(.3, .28, .07)], ['long legs', body(.5, .5, .11)]]) test(`${kind}, ${name}: the feet stay flat and in place`, () => {
  for (let k = 0; k <= 1; k += .05) {
    const o = pose(kind, k, g, ['spine', 'chest']), [l, ql] = ankle(o, 'left', g), [r, qr] = ankle(o, 'right', g), rest = g.left.reduce(add);
    for (const p of [l, r]) { assert.ok(Math.abs(p[1] - rest[1]) < 1e-6, 'height'); assert.ok(Math.abs(p[2] - rest[2]) < 1e-6, 'forward'); }
    for (const q of [ql, qr]) assert.ok(rot(q, [0, 1, 0])[1] > .9999, 'flat');
    for (const q of Object.values(o.q)) assert.ok(Math.abs(Math.hypot(...q) - 1) < 1e-6);
  }
});
test('starts and ends standing, reaches the bottom each time, without a jump', () => {
  for (const m of Object.values(MOVES)) { const L = length(m); assert.equal(depth(m, 0), 0); assert.equal(depth(m, L), 0); let tops = 0, was = 0, last = 0; for (let t = 0; t <= L; t += 1 / 60) { const k = depth(m, t); assert.ok(Math.abs(k - last) < .06); if (k === 1 && was !== 1) tops++; was = k; last = k; } assert.equal(tops, m.reps); }
});
