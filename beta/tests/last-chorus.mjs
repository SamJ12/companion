import assert from 'node:assert/strict'; import test from 'node:test'; import fs from 'node:fs';
import { entry, skip, hit, miss } from '../song-press.js'; import { half, outline } from '../party-light.js';
test('the record comes in at the start or on a beat far enough away', () => {
  assert.equal(entry(-.4, .5, true), 0); assert.equal(entry(-.4, .5, false) >= .05, true);
  for (const t of [0, .2, 3.31, 40.02]) { const f = entry(t, .5085, false); assert.ok(f >= t + .45 - 1e-9 && f < t + .45 + .5085 + 1e-9); assert.ok(Math.abs(f / .5085 - Math.round(f / .5085)) < 1e-9); }
});
test('the live synthesizer stops where the record starts', () => { assert.equal(skip({}, { t: 9 }), false); const s = { _press: { from: 4 } }; assert.equal(skip(s, { t: 3.99 }), false); assert.equal(skip(s, { t: 4 }), true); });
test('the melody only moves when something changed', () => { const calls = [], g = { cancelScheduledValues() { }, setTargetAtTime: v => calls.push(v) }, s = { _press: { line: g } }; assert.equal(hit(s, 1), false); miss(s, 2); assert.equal(hit(s, 3), true); assert.equal(hit(s, 4), false); assert.deepEqual(calls, [.12, 1]); });
test('nothing visible of a beam is cut off', () => { for (const sp of [.06, .07, .09, .14]) { const rows = outline(sp); for (let i = 0; i <= 200; i++) { const y = i / 200, k = Math.min(rows.length - 2, Math.floor(y * (rows.length - 1))), f = y * (rows.length - 1) - k, edge = rows[k][0] * (1 - f) + rows[k + 1][0] * f, w = sp + (.03 - sp) * y ** 1.25; assert.ok(edge >= .5 || Math.exp(-2 * edge * edge / (w * w)) * 1.1 < 1 / 255 / 2, `${sp} ${y}`); } assert.ok(half(sp, 0) <= .5); } });
test('every built-in song has its two tracks', () => { for (const s of ['glitter', 'velvet', 'starlight']) for (const k of ['all', 'line']) assert.equal(fs.readFileSync(new URL(`../songs/${s}-${k}.flac`, import.meta.url)).subarray(0, 4).toString(), 'fLaC'); });
