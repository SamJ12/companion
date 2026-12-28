// Holding her hand: what she makes of a pull, and that the springs stay calm on a slow phone
import test from 'node:test'; import assert from 'node:assert/strict';
const { feel, fresh, spring, muscle } = await import('../hold-hands.js');
const run = (secs, o, m = fresh()) => { for (let t = 0; t < secs; t += 1 / 60) feel(m, { held: true, pull: 0, speed: 0, close: 0, ...o }, 1 / 60); return m; };
test('a stranger holds back sooner than someone close', () => { const far = run(2, { pull: .5, speed: .3 }), near = run(2, { pull: .5, speed: .3, close: 1 }); assert.ok(far.resist > .6); assert.ok(near.resist < .1); assert.ok(near.trust > far.trust); });
test('a hand held still is never a fight', () => { for (const close of [0, .5, 1]) assert.ok(run(5, { pull: .05, close }).resist < .02); });
test('a yank startles, and it passes', () => { const m = run(.2, { pull: .4, speed: 7, close: 1 }); assert.ok(m.startle > .8); run(4, { pull: .1, close: 1 }, m); assert.ok(m.startle < .02); assert.ok(m.resist < .05); });
test('anger makes her hold back sooner', () => assert.ok(run(2, { pull: .3, close: .5, angry: 1 }).resist > run(2, { pull: .3, close: .5 }).resist + .2));
test('pulling much too far for too long lets go, holding does not', () => { assert.ok(run(1, { pull: 1.4 }).strain > .55); assert.equal(run(3, { pull: .4 }).strain, 0); });
test('letting go brings her back to nothing', () => { const m = run(3, { pull: .6 }); run(5, { held: false }, m); for (const k in m) assert.ok(m[k] < .01, k); });
test('the hand comes to rest between finger and muscles, without shaking', () => {
  for (const [r, st] of [[0, 0], [1, 0], [1, 1]]) { let h = 0, v = 0; const kh = muscle(r, st); for (let i = 0; i < 400; i++) { [h, v] = spring(h, v, 1, 0, 240, kh, .0083); assert.ok(h > -.05 && h < 1.3); } assert.ok(Math.abs(h - 240 / (240 + kh)) < .01); assert.ok(Math.abs(v) < .01); }
});
const { path, STOP, LIFT } = await import('../hold-hands.js');
test('toward her body the hand lifts, stops at her middle, and never jumps', () => { let last = null; for (let x = 1; x > -2; x -= .01) { const p = path(x); assert.ok(p.out >= STOP); if (last) { assert.ok(Math.abs(p.out - last.out) < .011); assert.ok(Math.abs(p.lift - last.lift) < .025); } last = p; } assert.ok(last.out < STOP + .01); assert.ok(last.lift > LIFT * .99); assert.ok(path(.6).lift < 1e-9); assert.ok(Math.abs(path(.6).out - .6) < .01); });
const { under, TOP } = await import('../hold-hands.js');
test('her hand never goes above her shoulder', () => { for (let u = -1; u < 3; u += .05) assert.ok(under(u) < TOP); assert.ok(Math.abs(under(-.9) + .9) < .01); });
