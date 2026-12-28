import test from 'node:test'; import assert from 'node:assert/strict';
import { newGame, press, speed, sweep, zone, inZone, STAGES, BACK, emptyPose, HITS } from '../heartbeat.js';
test('three in a row lead on, a miss drops to the first speed of the same stage, nine win', () => {
  const g = newGame(); assert.equal(press(g, true), 'hit'); assert.ok(speed(g) > 1); assert.equal(press(g, false), 'miss'); assert.deepEqual([g.stage, g.hits, speed(g)], [0, 0, 1]);
  for (let s = 0; s < 3; s++) { for (let i = 1; i < HITS; i++) assert.equal(press(g, true), 'hit'); if (s) { press(g, false); assert.deepEqual([g.stage, g.hits], [s, 0]); for (let i = 1; i < HITS; i++) press(g, true); } assert.equal(press(g, true), s < 2 ? 'stage' : 'won'); }
  assert.ok(g.won); assert.equal(press(g, false), 'won');
});
test('it gets harder, and the zone counts where it is drawn', () => { const a = { stage: 0, hits: 0 }, b = { stage: 2, hits: 2 }; assert.ok(sweep(b) < sweep(a) && zone(b) < zone(a)); assert.ok(inZone(.5, .4, .2) && !inZone(.3, .4, .2) && !inZone(.7, .4, .2)); });
test('the loops close without a jump', () => { for (const s of [...STAGES, BACK]) { const a = emptyPose(), b = emptyPose(); for (let i = 0; i <= 720; i++) { s.pose(i / 720 % 1, a); s.pose((i + 1) / 720 % 1, b); for (const k in a) for (let j = 0; j < 3; j++) assert.ok(Math.abs(a[k][j] - b[k][j]) < 3, s.name + ' ' + k + ' ' + i); } } });
