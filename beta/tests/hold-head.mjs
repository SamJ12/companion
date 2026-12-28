// Her head: it follows, but never past what a neck can do, and comes back to rest
import test from 'node:test'; import assert from 'node:assert/strict';
const { pose, swing, LIMIT } = await import('../hold-head.js');
test('no pull turns her head too far', () => { for (const x of [-9, -1, .5, 3, 50]) { const [y, p, r] = pose(x, x, x); assert.ok(Math.abs(y) <= LIMIT.yaw && p <= LIMIT.down && p >= -LIMIT.up && Math.abs(r) <= LIMIT.roll); } assert.deepEqual(pose(0, 0, 0).map(Math.abs), [0, 0, 0]); });
test('a small pull is followed one to one', () => { for (const x of pose(.05, .05, .05)) assert.ok(Math.abs(x - .05) < .002); });
test('it springs back with one soft swing, also on a slow phone', () => { let x = .3, v = 0, low = 0; for (let i = 0; i < 300; i++) { [x, v] = swing(x, v, 0, 70, .5, .0083); low = Math.min(low, x); } assert.ok(Math.abs(x) < .001); assert.ok(low > -.08 && low < -.01); });
