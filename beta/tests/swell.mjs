import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { makeTide, level, OK } from '../swell.js';
const run = (t, s, d = 1 / 60) => { let gone = 0; for (let x = 0; x < s; x += d) if (t.step(d)) gone++; return gone; };
test('a tap counts while a wave is at the heart, once, and nowhere else', () => {
  const t = makeTide(); t.start(1); assert.equal(t.tap(), null); while (t.off > .005) t.step(1 / 240); assert.ok(t.tap() > .95); assert.equal(t.tap(), null);   // the next one is still a second away
  while (t.off > OK - .01) t.step(1 / 240); const p = t.tap(); assert.ok(p !== null && p < .2); while (t.off > OK + .03) t.step(1 / 240); assert.equal(t.tap(), null); assert.ok(t.tap(.05) !== null);   // the picture was 50 ms old
});
test('waves that go by are told one by one, and a rest brings none', () => { const t = makeTide(); t.start(.8); const n = run(t, 8); assert.ok(n >= 7 && n <= 9, n); t.rest(1.05); assert.equal(run(t, 1), 0); assert.equal(t.tap(), null); assert.equal(run(t, 1.3), 0); assert.ok(t.off > 0); assert.equal(run(t, .6), 1); });
test('faster waves keep their order and their distance', () => { const t = makeTide(); t.start(1.1); run(t, .7); const a = t.ahead(); t.gap = .66; assert.deepEqual(t.ahead(), a); for (let i = 1; i < a.length; i++) assert.ok(Math.abs(a[i] - a[i - 1] - 1) < 1e-9); });
test('the water rises evenly, and the baked heart is whole', () => { let was = -9; for (let v = 0; v <= 1; v += .05) { assert.ok(level(v) > was); was = level(v); } const h = new Int16Array(new Uint8Array(readFileSync(new URL('../swell/heart.bin', import.meta.url))).buffer); assert.equal(h.length, 65536); assert.ok(h[128 * 256 + 128] > 3000 && h[0] < 0); });
