// Run with node --test beta/tests/own-core.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { state, apply, advance, burst, top } from '../note-core-worker.js';
import { rename, again } from '../smooth-taps.js';
import { fours, compile } from '../../src/flesh-kernel.js';
const L = { W: 390, H: 844, dpr: 2, hw: 366, hitY: 742, farY: 397, cx: 195, SF: .33 }, song = { notes: [{ t: 1, lane: 0, len: 0 }, { t: 2, lane: 1, len: 1 }], lead: 1.6, st: .12, start: 0, longest: 1, mq: [{ t: .5, l: 2, k: 1 }] };
test('the song keeps its time: small jumps of the audio clock are smoothed, a real one is followed', () => {
  const G = state(); apply(G, { layout: L, song }); apply(G, { clock: [10000, 3] }); assert.equal(G.off, -7); apply(G, { clock: [10016, 3.026] }); assert.ok(Math.abs(G.off + 7) < .003); apply(G, { clock: [10032, 5] }); assert.ok(Math.abs(G.off - (5 - 10.032)) < 1e-9);
});
test('what the page reports arrives: hits, holds, bursts, Fever; a new song starts clean', () => {
  const G = state(); apply(G, { layout: L, song }); apply(G, { notes: [[0, 1], [1, 4]], held: [0, 1, 0, 0], heldAt: [0, 9, 0, 0], relAt: [0, 0, 0, 0], hold: [-1, 1, -1, -1], bursts: [[1, 1, 100]], fever: [1, 50] });
  assert.deepEqual([...G.hit], [1, 4]); assert.equal(G.hold[1], 1); assert.equal(G.bursts.length, 1); assert.equal(G.sparks.length, 6); assert.equal(G.fever, 1); apply(G, { song }); assert.deepEqual([...G.hit], [0, 0]); assert.equal(G.fever, 0); assert.equal(G.off, null); assert.equal(G.L, L);
});
test('the lanes answer to the music and to a finger, and calm down', () => {
  const G = state(); apply(G, { layout: L, song }); for (let i = 0; i < 12; i++) advance(G, .5 + i / 60, i * 16, 1 / 60, () => 1); assert.ok(G.lglow[2] > .3 && G.lglow[0] === 0); G.held[0] = 1; for (let i = 0; i < 20; i++) advance(G, 1, 200 + i * 16, 1 / 60, () => 1); assert.ok(G.prs[0] > .95); G.held[0] = 0; for (let i = 0; i < 120; i++) advance(G, 2, 600 + i * 16, 1 / 60, () => 1); assert.ok(G.prs[0] < .01 && G.lamp[0] < .1);
  burst(G, 3, 1, 0); assert.ok(G.lamp[3] > .6); assert.ok(top(L) >= 0 && top(L) < L.farY - 80);
});
test('restarting an animation switches between its two names', () => {
  const c = new Set(), el = { classList: { add: x => c.add(x), remove: x => c.delete(x) } }; again(el, 'hit'); assert.deepEqual([...c], ['hit-b']); again(el, 'hit'); assert.deepEqual([...c], ['hit']);
  assert.equal(rename('{ animation: 0.42s linear rarrive, 1.6s linear infinite rsheen; color: red }', new Set(['rarrive', 'rsheen'])), '{ animation: 0.42s linear rarrive-b, 1.6s linear infinite rsheen-b; color: red }');
});
test('four pieces of tissue in a row never share a corner, and none is lost', async () => {
  const T = []; for (let i = 0; i < 90; i++) T.push(i, i + 1, i + 2, i + 3); const o = fours(T, 90); assert.equal(o.length % 4, 0); assert.deepEqual(o.filter(x => x >= 0).sort((a, b) => a - b), [...Array(90).keys()]);
  for (let g = 0; g < o.length; g += 4) { const c = o.slice(g, g + 4).filter(x => x >= 0).flatMap(t => T.slice(t * 4, t * 4 + 4)); assert.equal(new Set(c).size, c.length); } assert.ok(await compile() instanceof WebAssembly.Module && await compile(true) instanceof WebAssembly.Module);
});
test('every place the engine is changed for this exists exactly once', () => {
  const base = readFileSync(new URL('../base.js', import.meta.url), 'utf8'), start = readFileSync(new URL('../start.js', import.meta.url), 'utf8'), i = start.indexOf('// V6.15.0 The notes on a core'), j = start.indexOf('__size(o)[1]', i); assert.ok(i > 0 && j > i);
  for (const m of start.slice(i, j).matchAll(/replace\('((?:[^'\\]|\\.)*)'/g)) assert.equal(base.split(m[1]).length, 2, m[1].slice(0, 60));
});
test('the combo on the second core: ranks, tiers, rings and the end of a combo', async () => {
  const { hud, count, at, bezier } = await import('../note-paint.js'), h = hud();
  for (let c = 1; c <= 2; c++) count(h, c, c * 100); assert.equal(h.on, false);
  for (let c = 3; c <= 120; c++) count(h, c, c * 100); assert.equal(h.on, true); assert.equal(h.tier, 4); assert.equal(h.words.at(-1).w, 'Unstoppable!'); assert.ok(h.words.length <= 2);
  assert.ok(h.waves.length <= 24, 'rings never pile up'); count(h, 0, 13000); assert.equal(h.on, false); assert.equal(h.shards.length, 3); assert.equal(h.tier, 0); assert.equal(h.waves.length, 0);
  assert.deepEqual(at([[0, 0], [1, 10]], .5), [.5, 5]); const e = bezier(0, 0, 1, 1); assert.ok(Math.abs(e(.3) - .3) < 1e-3); assert.equal(e(0), 0); assert.equal(e(1), 1);
});
