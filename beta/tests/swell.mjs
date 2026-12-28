import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { makeTide, level, PLAN } from '../swell.js';
import { kick } from '../heart-song.js';
const to = (t, off, d = 1 / 240) => { while (t.off > off) t.step(d); }, near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' ' + b);
test('every wave is on a real kick of the song, in every stage, all the way round', () => {
  for (let s = 0; s < 4; s++) for (const full of [0, .6]) { const t = makeTide(kick); t.start(s); t.set(s, full); let was = -1, n = 0, close = 9; for (let i = 0; i < 380 * 60; i++) { if (t.off < 1 / 90) { const r = t.tap(); near(r.t * 3, Math.round(r.t * 3)); assert.ok(kick(Math.round(r.t * 3))); if (was > 0) close = Math.min(close, r.t - was); was = r.t; n++; } t.step(1 / 60); } assert.ok(n > 200, s + ' ' + n); assert.ok(close > PLAN[s].ok * 2 - .001 && close > .33, s + ' ' + close); }
});
test('right, wrong, and nobody\'s fault', () => {
  const t = makeTide(); t.start(0); assert.equal(t.tap(), null);   // before the first wave can be seen
  to(t, .004); assert.ok(t.tap().p > .95); assert.deepEqual(t.tap(), { p: null });   // at once again: wrong
  to(t, .25); assert.deepEqual(t.tap(), { p: null }); assert.ok(t.off > .3);   // a wave spoiled by a hasty tap is gone, and costs once
  let gone = 0; while (!gone) gone += t.step(1 / 240); assert.equal(t.tap(), null);   // just too late: that wave has already cost
});
test('the waves follow the song when it is somewhere else, and a rest brings none', () => { const t = makeTide(); t.start(2, 0); t.step(.016, 50); near(t.now, 50); assert.ok(t.off > 0 && t.off < 4); t.rest(1.05); assert.ok(t.resting && t.tap() === null); for (let i = 0; i < 60; i++) assert.equal(t.step(1 / 60, t.now + 1 / 60), false); assert.ok(t.off > .5); });
test('the water rises evenly, and the baked heart is whole', () => { let was = -9; for (let v = 0; v <= 1; v += .05) { assert.ok(level(v) > was); was = level(v); } const h = new Int16Array(new Uint8Array(readFileSync(new URL('../swell/heart.bin', import.meta.url))).buffer); assert.equal(h.length, 65536); assert.ok(h[128 * 256 + 128] > 3000 && h[0] < 0); });
