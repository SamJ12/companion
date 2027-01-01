// Soft Touch: tap and drag offsets are capped — never a large deformation
import test from 'node:test'; import assert from 'node:assert/strict';
const { capLength, tapSpeed, TAP_MAX } = await import('../../src/softjiggle.js');
const { isTap, flick } = await import('../touch-soft.js');

test('a drag offset is scaled down to its cap, never up, direction kept', () => {
  assert.deepEqual(capLength(0.01, 0, 0, 0.03), [0.01, 0, 0]);
  const [x, y, z] = capLength(3, 4, 0, 0.03);
  assert.ok(Math.abs(Math.hypot(x, y, z) - 0.03) < 1e-9);
  assert.ok(Math.abs(x / y - 3 / 4) < 1e-9);
  assert.deepEqual(capLength(0, 0, 0, 0.03), [0, 0, 0]);
});
test('a tap speed is capped and never negative or NaN', () => {
  assert.equal(tapSpeed(99), TAP_MAX);
  assert.equal(tapSpeed(-1), 0);
  assert.equal(tapSpeed(NaN), 0);
  assert.equal(tapSpeed(0.3), 0.3);
});
test('repeated capped taps cannot build past the velocity wall', () => {
  // the same cap nudge() applies to the mass velocity
  let v = [0, 0, 0];
  for (let i = 0; i < 50; i++) { v = capLength(v[0] + tapSpeed(99), v[1], v[2], 0.9); assert.ok(Math.hypot(...v) <= 0.9 + 1e-9); }
});
test('a tap is short and still; a drag is not a tap', () => {
  assert.ok(isTap(120, 3)); assert.ok(!isTap(900, 3)); assert.ok(!isTap(120, 80));
});
test('a flick is capped so release cannot move faster than a tap', () => {
  const [vx, vy] = flick(500, 0, 16);
  assert.ok(Math.hypot(vx, vy) <= 1400 + 1e-9);
  assert.deepEqual(flick(0, 0, 100), [0, 0]);
});
