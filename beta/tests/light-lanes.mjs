// The light track on Low. Run with node --test beta/tests/light-lanes.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { area, lit, isLow, count, fresh, summary } from '../light-lanes.js';
test('it draws only the part of the screen the track covers', () => {
  const a = area({ W: 390, H: 844, farY: 844 * .47 }); assert.ok(a.top > 0 && a.top < 844 * .47); assert.ok(a.top + a.height >= 844);
  assert.ok(390 * a.height * 1.5 ** 2 < 390 * 2 * 844 * 2 * .4, 'under 40% of the full track\'s pixels, at 1.5x');
});
test('the lanes answer to the music and to your finger, and are never fully lit on their own', () => {
  assert.ok(lit(0, 0, 0) < .1); assert.ok(lit(0, 1, 0) > lit(0, .3, 0)); assert.ok(lit(0, 0, 1) > .8); assert.equal(lit(1, 1, 1), 1.25);
});
test('only on Low', () => { assert.equal(isLow(), false); for (const [q, on] of [['low', true], ['medium', false], ['ultra', false], ['auto', false]]) { globalThis.window = { __av: { quality: q } }; assert.equal(isLow(), on); } delete globalThis.window; });
test('the places it hooks into are in the engine exactly once', () => {
  const base = readFileSync(new URL('../base.js', import.meta.url), 'utf8');
  for (const s of ['r.L={W:C,H:re,dpr:q,hw:$,hitY:J,farY:he,cx:C/2,SF:.33}}', 'function st(V){let q=r.L,']) assert.equal(base.split(s).length, 2);
});
test('the speed line: each tenth of the song on its own, pauses left out', () => {
  const l = fresh(); for (let i = 0; i < 60; i++) count(l, .05, 1000 / 60); for (let i = 0; i < 30; i++) count(l, .85, 1000 / 30); count(l, .85, 4000); count(l, 1.2, 20);
  assert.equal(summary(l), '60 – – – – – – – 30 50');
});
