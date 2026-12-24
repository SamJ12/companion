// V6.13.15 Singing: the pieces that must be exact. The song job itself is tested by .github/workflows/learn-song-test.yml.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pose } from '../articulation.js';
globalThis.window = { localStorage: { getItem: () => null, setItem() { } } };
const { wav, mouth, levels, hash, steps } = await import('../singing.js');
test('the cut song has exactly the right length and sound', () => {
  const l = Float32Array.from({ length: 1000 }, (_, i) => i / 1000), r = l.map(x => -x * 2), b = wav([l, r], 100, 900), v = new DataView(b);
  assert.equal(b.byteLength, 44 + 800 * 4); assert.equal(v.getUint32(24, true), 44100); assert.equal(v.getUint16(22, true), 2);
  assert.equal(v.getInt16(44, true), Math.trunc(l[100] * 32767)); assert.equal(v.getInt16(44 + 799 * 4 + 2, true), -32767);   // too loud is cut off, never wrapped round
});
test('every word is mouthed inside its own time, held notes on the vowel', () => {
  const f = mouth([['Night', 1, 3], ['más', 3, 3.4], ['夜', 4, 5], ['time', 5, 5.5]]); let t = 0; for (const q of f) { assert.ok(q.t >= t - 1e-6 && q.d > 0); t = q.t + q.d - 1e-6; }
  assert.ok(f.filter(q => q.i === 0).every(q => q.t + q.d <= 3.001)); assert.ok(f.some(q => q.i === 1)); assert.ok(!f.some(q => q.i === 2)); assert.ok(f.find(q => q.i === 0 && q.p === 'aa').d > .7);
  assert.deepEqual(pose(f, .5), {}); assert.ok(pose(f, 1.8).aa > .5); assert.deepEqual(pose(f, 4.5), {});
});
test('words that overlap do not fight over her mouth', () => { const f = mouth([['hold', 0, 2], ['on', 1, 2]]); assert.ok(f.filter(q => q.i === 0).every(q => q.t + q.d <= 1.001)); });
test('loudness and voice names', () => { const d = new Float32Array(44100); d.fill(.5, 22050); const l = levels(d, 44100); assert.ok(l[10] < .01 && l[80] > .99); assert.notEqual(hash('fish|a'), hash('fish|b')); });
test('progress follows the machines and never goes back', () => {
  const J = (name, ok) => ({ name: 'sing / ' + name, status: ok ? 'completed' : 'in_progress', conclusion: ok ? 'success' : null }); let last = -1;
  const seen = [[J('Split')], [J('Split', 1)], [J('Split', 1), J('Piece 0'), J('Piece 1'), J('Lyrics')], [J('Split', 1), J('Piece 0', 1), J('Piece 1'), J('Lyrics')], [J('Split', 1), J('Piece 0', 1), J('Piece 1', 1), J('Lyrics')], [J('Split', 1), J('Piece 0', 1), J('Piece 1', 1), J('Lyrics', 1), J('Finish')]].map(steps);
  for (const g of seen) { assert.ok(g.p >= last && g.to > g.p && g.to < 1 && g.secs > 0); last = g.p; } assert.equal(last, .9); assert.equal(steps([]).p, 0);
});
