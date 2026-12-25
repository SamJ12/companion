import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.matchMedia ??= () => ({ matches: false });
const { due, lines, reach } = await import('../profile.js'), { POSES, poseOfDay, nextPose } = await import('../cover-poses.js');
const GATES = [0, 14, 38, 75, 125, 190];

test('how far a way is filled follows the engine: whole steps, then the part of the next', () => {
  assert.equal(reach(0, 1, GATES), 0); assert.equal(reach(14, 1, GATES), 1); assert.equal(reach(34, 1, GATES), 1);   // full, but her moment hasn't happened: it waits
  assert.equal(reach(26, 2, GATES), 1.5); assert.equal(reach(200, 5, GATES), 4); assert.equal(reach(5, 3, GATES), 2);   // points lost to rudeness never take a step back
});
test('one picture at a time: the cover every day, the other two every week', () => {
  const has = {}, get = k => has[k] || null;
  assert.equal(due('a', '2026-12-25', get), 'cover'); has.cover1_a = { day: '2026-12-25' }; assert.equal(due('a', '2026-12-25', get), 'dare'); has.cdare1_a = { day: '2026-12-25' }; assert.equal(due('a', '2026-12-25', get), 'feel'); has.cfeel1_a = { day: '2026-12-25' };
  assert.equal(due('a', '2026-12-25', get), null); has.cover1_a = { day: '2026-12-31' }; assert.equal(due('a', '2026-12-31', get), null); has.cover1_a = { day: '2027-01-01' }; assert.equal(due('a', '2027-01-01', get), 'dare');
});
test('a pose stays all day, and a tap goes through every one', () => {
  assert.equal(poseOfDay('eve', '2026-12-25'), poseOfDay('eve', '2026-12-25')); let p = 'veye'; const seen = new Set(); for (let i = 0; i < Object.keys(POSES).length; i++) seen.add(p = nextPose(p)); assert.equal(seen.size, Object.keys(POSES).length); assert.ok(POSES[nextPose(undefined)]);
});
test('what she says fits how things stand', () => {
  const x = (rel, more = {}) => ({ bond: { rel: { trust: 50, streak: 1, nickname: '', ...rel }, stage: 5 }, ...more });
  assert.match(lines(x({ trust: 10 }))[0], /mad/); assert.match(lines(x({}, { quest: { done: false } }))[0], /challenge/); assert.ok(lines(x({ nickname: 'Sam' })).includes('Hey, Sam.')); assert.ok(lines({ bond: { rel: { trust: 50 }, stage: 1 } }).length > 1);
});
