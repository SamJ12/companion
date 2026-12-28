// Pushing her: never past the limit, and one soft swing back
import test from 'node:test'; import assert from 'node:assert/strict';
const { soft, swing } = await import('../hold-sway.js');
test('however hard the push, it ends at the limit', () => { for (const [x, y] of [[0, 0], [.1, 0], [5, 5], [-80, 3]]) assert.ok(Math.hypot(...soft(x, y)) <= 1); assert.ok(Math.abs(soft(.05, 0)[0] - .05) < .001); });
test('she swings back past the middle once, then stands', () => { let x = 1, v = 0, low = 0; for (let i = 0; i < 400; i++) { [x, v] = swing(x, v, 0, 42, .36, .008); low = Math.min(low, x); } assert.ok(Math.abs(x) < .003); assert.ok(low < -.15 && low > -.4); });
const { shoulder } = await import('../hold-sway.js');
test('a pushed shoulder goes back, a pulled one comes forward, both sides mirrored', () => { for (const s of [1, -1]) { assert.ok(shoulder(0, 1, s) * s > .7); assert.ok(shoulder(-s, 0, s) * s > .7); assert.ok(shoulder(s, 0, s) * s < -.7); assert.ok(Math.abs(shoulder(99, 99 * s, s)) <= 1); } });
