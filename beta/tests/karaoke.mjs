// Karaoke: reading the song (karaoke-score.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { clean, lines, verses, turns, alike, duet, reword, toLeft, partAt, lineAt, countIn } from '../karaoke-score.js';
// an invented song: each line gets a time, words are spread over it
const SONG = [['Paper boats are drifting slowly', 2, 5], ['Down the river to the sea', 5.4, 8.2], ['I have written you a letter', 8.8, 11.6], ['Maybe it comes back to me', 12, 14.8],
  ['Lanterns hanging in the window', 17, 20], ['Someone hums a broken tune', 20.3, 23], ['I was never good at waiting', 23.5, 26.4], ['But I waited for the moon', 26.8, 29.6],
  ['Oh carry me over the water', 32, 35.2], ['Carry me all the way home', 35.6, 39], ['Tell every star on the harbour', 39.4, 42.4], ['I will not be there alone', 42.8, 46],
  ['Morning paints the city yellow', 49, 52], ['Coffee cooling on the sill', 52.4, 55], ['There is sand inside my pockets', 55.5, 58.4], ['I can hear the river still', 58.8, 61.6],
  ['Oh carry me over the water', 64, 67.2], ['Carry me all the way home', 67.6, 71], ['Tell every star on the harbour', 71.4, 74.4], ['I will not be there alone', 74.8, 78]];
const words = SONG.flatMap(([t, a, b]) => { const w = t.split(' '), d = (b - a) / w.length; return w.map((x, i) => [x, a + i * d, a + (i + 1) * d - .02]); });
const rec = { words, phrases: SONG.map(([, a, b]) => [a - .1, b + .1]), dur: 82 };
test('lines are the lines of the song', () => { const l = lines(clean(words)); assert.deepEqual(l.map(x => x.text), SONG.map(x => x[0])); });
test('without gaps or capitals lines still fit the screen', () => {
  const w = words.map(([t], i) => [t.toLowerCase(), i * .3, i * .3 + .3]), l = lines(clean(w)); assert.ok(l.every(x => x.text.length <= 40), l.map(x => x.text).join('|')); assert.ok(l.filter(x => x.words.length < 2).length === 0); assert.equal(l.flatMap(x => x.words).length, w.length);
});
test('verses alternate, the chorus is sung together, both get a turn', () => {
  const D = duet(rec); assert.equal(D.parts.length, 5); assert.deepEqual(D.parts.map(p => p.who), ['her', 'you', 'both', 'her', 'both']);
  const E = duet(rec, { first: 'you' }); assert.equal(E.parts[0].who, 'you'); assert.ok(E.parts.some(p => p.who === 'her')); assert.ok(alike(D.parts[2].text, D.parts[4].text) > .9);
});
test('every length of song gives everybody something to sing', () => { for (let n = 1; n < 12; n++) for (const first of ['her', 'you']) { const vs = Array.from({ length: n }, (_, i) => ({ text: i % 3 === 2 ? 'we sing this again and again' : 'verse number ' + 'abcdefghijkl'[i] + ' goes like that' })), t = turns(vs, first); assert.equal(t.length, n); assert.ok(t.every(Boolean)); if (n > 1) for (const w of ['her', 'you']) assert.ok(t.includes(w) , n + first + t); assert.ok(n < 2 || t[0] === first, t.join()); } });
test('her voice changes only between words', () => { const D = duet(rec); for (let i = 1; i < D.parts.length; i++) { assert.ok(D.parts[i].on > D.parts[i - 1].b && D.parts[i].on < D.parts[i].a); assert.equal(D.parts[i - 1].off, D.parts[i].on); } assert.equal(partAt(D, 0), 0); assert.equal(partAt(D, 18), 1); assert.equal(partAt(D, 999), 4); });
test('the next line shows before it is sung, never while the last one still is', () => { const D = duet(rec); D.lines.forEach((l, i) => { assert.equal(lineAt(D, l.a), i); assert.equal(lineAt(D, l.b - .01), i); }); });
test('you are counted in, she is not', () => { const D = duet(rec); assert.equal(countIn(D, 0), null); const c = countIn(D, 1, 100); assert.equal(c.at.length, 3); assert.ok(c.at[0] > D.parts[0].a && c.at[2] < c.end); assert.equal(countIn(D, 2), null, 'you already sing'); assert.ok(countIn(D, 4)); assert.equal(countIn(D, 3), null); });
test('nonsense from the machine does not get in', () => {
  const w = clean([['Hi', 1, 1.4], ['there', 1.2, 1.9], ['', 2, 3], ['♪', 2, 3], ['Thanks', 50, 51], ['bad', NaN, 3], ['long', 5, 40]], [[.9, 2.2], [4.9, 12]]); assert.deepEqual(w.map(x => x.t), ['Hi', 'there', 'long']); for (let i = 1; i < w.length; i++) assert.ok(w[i].a >= w[i - 1].b - 1e-9); assert.ok(w[2].b - w[2].a <= 6);
  assert.equal(duet({ words: [['la', 1, 2]], phrases: [] }), null); assert.equal(duet({ words: [], phrases: [] }), null); assert.equal(duet({ phrases: [] }), null);
});
test('a corrected line keeps its place', () => { const D = duet(rec), a = reword(D.lines[0], 'Paper goats are drifting slowly'); assert.equal(a.words[1].t, 'goats'); assert.equal(a.words[1].a, D.lines[0].words[1].a); const b = reword(D.lines[0], 'Paper  boats go'); assert.equal(b.words.length, 3); assert.equal(b.words[0].a, D.lines[0].a); assert.ok(Math.abs(b.words[2].b - D.lines[0].b) < 1e-9); const E = duet(rec, { own: { lines: { 0: 'New words here' }, who: { 1: 'both' } } }); assert.equal(E.lines[0].text, 'New words here'); assert.equal(E.lines.length, D.lines.length); assert.equal(E.parts[1].who, 'both'); });
test('lyrics stay the way their own language is written', () => {
  const say = l => l.map((t, i) => ({ t, a: i * .5, b: i * .5 + .4 })), text = l => lines(say(l)).map(x => x.text).join('|');
  assert.equal(text(['君', 'の', '名', 'は']), '君の名は'); assert.equal(text(['君', 'と', 'dance', 'tonight']), '君と dance tonight'); assert.equal(text(['Tu', 'me', 'manques']), 'Tu me manques');
  assert.ok(toLeft('يا حبيبي')); assert.ok(!toLeft('Hold me closer')); const l = reword(lines(say(['君', 'の', '名', 'は']))[0], '君の夢は'); assert.equal(l.words.length, 4); assert.equal(l.text, '君の夢は');
});
test('the song keeps room for its ending, and no crumbs are left', () => {
  const line = (a, n) => Array.from({ length: n }, (_, i) => ['word', a + i * .5, a + i * .5 + .4]), words = Array.from({ length: 14 }, (_, i) => line(i * 4, 6)).flat();
  const D = duet({ words: [...words, ...line(60, 2)], dur: 90 }); assert.ok(D.b < 58, 'two words after a pause are no verse'); const E = duet({ words, dur: 57 }); assert.ok(57 - E.b >= 8 && E.lines.length > 6);
});
