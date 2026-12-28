import test from 'node:test'; import assert from 'node:assert/strict';
import { newGame, press, speed, STAGES, BACK, emptyPose, GOOD, BAD } from '../heartbeat.js';
test('a good tap gives 10, a mistake takes 5, never below empty and never a stage', () => {
  const g = newGame(); assert.equal(press(g, false), 'miss'); assert.equal(g.full, 0); assert.equal(press(g, true), 'hit'); assert.equal(g.full, GOOD); press(g, false); assert.deepEqual([g.stage, g.full], [0, GOOD - BAD]); g.full = 0;
  for (let s = 0; s < 4; s++) { for (let i = 1; i < (s < 3 ? 10 : 5); i++) assert.equal(press(g, true), 'hit'); assert.equal(press(g, true), s < 3 ? 'stage' : 'won'); if (s < 3) { press(g, false); assert.deepEqual([g.stage, g.full], [s + 1, 0]); } }
  assert.ok(g.won); assert.equal(press(g, false), 'won');
});
test('the animation picks up from A1 to A3, never wildly, and A4 is calm again', () => { let was = 0; for (let stage = 0; stage < 3; stage++) for (let full = 0; full < 100; full += 10) { const v = speed({ stage, full }); assert.ok(v > was && v <= 1.41); was = v; } assert.equal(speed({ stage: 0, full: 0 }), 1); assert.equal(speed({ stage: 3, full: 90 }), 1); });
test('the loops close without a jump', () => { for (const s of [...STAGES, BACK]) { const a = emptyPose(), b = emptyPose(); for (let i = 0; i <= 720; i++) { s.pose(i / 720 % 1, a); s.pose((i + 1) / 720 % 1, b); for (const k in a) for (let j = 0; j < 3; j++) assert.ok(Math.abs(a[k][j] - b[k][j]) < 3, s.name + ' ' + k + ' ' + i); } } });
