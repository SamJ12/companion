import test from 'node:test'; import assert from 'node:assert/strict';
import { newGame, press, speed, gap, STAGES, BACK, emptyPose, HITS } from '../heartbeat.js';
test('three in a row lead on, a miss drops to the first speed of the same stage, nine win', () => {
  const g = newGame(); assert.equal(press(g, true), 'hit'); assert.ok(speed(g) > 1); assert.equal(press(g, false), 'miss'); assert.deepEqual([g.stage, g.hits, speed(g)], [0, 0, 1]);
  for (let s = 0; s < 4; s++) { for (let i = 1; i < HITS; i++) assert.equal(press(g, true), 'hit'); if (s) { press(g, false); assert.deepEqual([g.stage, g.hits], [s, 0]); for (let i = 1; i < HITS; i++) press(g, true); } assert.equal(press(g, true), s < 3 ? 'stage' : 'won'); }
  assert.ok(g.won); assert.equal(press(g, false), 'won');
});
test('from A1 to A3 every hit brings the waves closer together, never too close to tell apart', () => { let was = 9; for (let stage = 0; stage < 3; stage++) for (let hits = 0; hits < 3; hits++) { const t = gap({ stage, hits }); assert.ok(t < was && t > .6); was = t; } });
test('the animation picks up from A1 to A3, never wildly, and A4 is calm again', () => { let was = 0; for (let stage = 0; stage < 3; stage++) for (let hits = 0; hits < 3; hits++) { const v = speed({ stage, hits }); assert.ok(v > was && v <= 1.41); was = v; } assert.equal(speed({ stage: 0, hits: 0 }), 1); for (let hits = 0; hits < 3; hits++) { assert.equal(speed({ stage: 3, hits }), 1); assert.equal(gap({ stage: 3, hits }), gap({ stage: 0, hits })); } assert.equal(STAGES.length, 4); });
test('the loops close without a jump', () => { for (const s of [...STAGES, BACK]) { const a = emptyPose(), b = emptyPose(); for (let i = 0; i <= 720; i++) { s.pose(i / 720 % 1, a); s.pose((i + 1) / 720 % 1, b); for (const k in a) for (let j = 0; j < 3; j++) assert.ok(Math.abs(a[k][j] - b[k][j]) < 3, s.name + ' ' + k + ' ' + i); } } });
