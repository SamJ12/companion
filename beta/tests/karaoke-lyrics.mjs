// Karaoke: putting misheard lyrics right (karaoke-lyrics.js). The song is invented.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compare, believe, page, correct } from '../karaoke-lyrics.js';
import { duet, reword } from '../karaoke-score.js';
const PAGE = `[Verse 1]
Paper boats are drifting slowly
Down the river to the sea
I have written you a letter
Maybe it comes back to me

[Chorus]
Oh carry me over the water (over the water)
Carry me all the way home
Tell every star on the harbour
I won't be there alone

[Verse 2]
Morning paints the city yellow
Coffee cooling on the sill
There is sand inside my pockets
I can hear the river still`;
const HEARD = ['Paper votes are drifting slowly', 'Down the river to the sea', 'I have rid in you a letter', 'Maybe comes back to me',
  'Oh carry me over the water', 'Carry me all the way home', 'Tell every star on the harbour', 'I want be there alone',
  'Morning pains the city yellow', 'Coffee cooling on the sill', 'There is sand in sight my pockets', 'I can hear the river still',
  'Oh carry me over the daughter', 'Carry me all the way home', 'Tell every scar on the harbour', 'I won\'t be there alone'];
const rec = { words: HEARD.flatMap((t, i) => { const w = t.split(' '), a = 2 + i * 4 + (i >> 2) * 2, d = 3.2 / w.length; return w.map((x, k) => [x, a + k * d, a + (k + 1) * d - .02]); }), phrases: [], dur: 90 };
const D = duet(rec), OTHER = PAGE.split('\n').reverse().map(l => l.split(' ').reverse().join(' ')).join('\n'), reply = l => async () => ({ ok: true, json: async () => l });
const FIXED = { 0: 'Paper boats are drifting slowly', 2: 'I have written you a letter', 3: 'Maybe it comes back to me', 7: "I won't be there alone", 8: 'Morning paints the city yellow', 10: 'There is sand inside my pockets', 12: 'Oh carry me over the water', 14: 'Tell every star on the harbour' };
test('misheard words are put right, also in a chorus the page writes only once', () => { assert.deepEqual(D.lines.map(l => l.text), HEARD); const c = compare(D.lines, PAGE); assert.deepEqual(c.lines, FIXED); assert.ok(c.share > .6); });
test('nothing but the words changes', () => {
  const E = duet(rec, { own: { lines: FIXED, who: { 1: 'you' } } }); assert.equal(E.lines.length, D.lines.length); E.lines.forEach((l, i) => { assert.equal(l.a, D.lines[i].a); assert.equal(l.b, D.lines[i].b); l.words.forEach((w, k) => { assert.ok(w.b > w.a); if (k) assert.ok(w.a >= l.words[k - 1].b - 1e-9); }); });
  assert.deepEqual(E.parts.map(p => [p.from, p.to, p.a, p.b, p.on, p.off]), D.parts.map(p => [p.from, p.to, p.a, p.b, p.on, p.off])); assert.equal(E.parts[1].who, 'you');
  for (const first of ['her', 'you']) assert.deepEqual(duet(rec, { first, own: { lines: FIXED, auto: FIXED } }).parts.map(p => p.who), duet(rec, { first }).parts.map(p => p.who), 'nobody loses a verse');
});
test('another song does not get in, and a right one stays', () => { assert.ok(compare(D.lines, OTHER).share < .2); assert.ok(compare(D.lines, '').share === 0); const E = duet(rec, { own: { lines: FIXED } }); assert.deepEqual(compare(E.lines, PAGE).lines, {}); });
test('a line you typed yourself is left alone', () => { const c = compare(D.lines, PAGE, i => i === 0); assert.ok(!(0 in c.lines)); assert.ok(2 in c.lines); });
test('what is sung but not on the page stays', () => { const x = duet({ ...rec, words: [...rec.words.slice(0, 11), ['hey', 9.3, 9.5], ['hey', 9.5, 9.7], ['now', 9.7, 9.9], ...rec.words.slice(11)] }); const c = compare(x.lines, PAGE), all = x.lines.map((l, i) => c.lines[i] || l.text).join(' '); assert.match(all, /hey hey now/); });
test('headings, times and backing vocals are understood', () => { const p = page('[00:12.50] One two (ooh)\nChorus:\nthree x2'); assert.deepEqual(p.map(x => [x.t, x.line, x.soft]), [['One', 0, false], ['two', 0, false], ['ooh', 0, true], ['three', 1, false]]); });
test('Japanese is compared sign by sign', () => { const say = ['紙の舟が', 'ゆっくり', '流れて', '行く', '川を', '下って', '海まで', '行くよ', '君に', '手紙を', '買いた'], d = duet({ words: say.map((t, i) => [t, i, i + .8]), phrases: [] }), c = compare(d.lines, '紙の舟がゆっくり流れて行く\n川を下って海まで行くよ\n君に手紙を書いた'); assert.ok(c.share > .8); assert.match(d.lines.map((l, i) => c.lines[i] || l.text).join(''), /手紙を書いた/); });
test('a corrected line: words that stayed keep their time', () => {
  const l = D.lines[3], r = reword(l, 'Maybe it comes back to me'); assert.equal(r.words.length, 6); assert.deepEqual([r.words[3].a, r.words[5].b], [l.words[2].a, l.words[4].b]); r.words.forEach((w, i) => { assert.ok(w.b - w.a > .1); if (i) assert.ok(w.a >= r.words[i - 1].b - 1e-9); });
  for (const t of ['it Maybe comes back to me too', 'a b c d e f g h i j k l m n', 'me', 'Maybe']) { const q = reword(l, t); assert.equal(q.text, t); q.words.forEach((w, i) => { assert.ok(w.b > w.a); assert.ok(w.a >= (i ? q.words[i - 1].b : l.a) - 1e-9 && w.b <= l.b + 1e-9); }); }
});
test('found by name, without asking the brain', async () => { const r = await correct({ ls: D.lines, name: 'River', by: 'Nobody', ask: () => assert.fail(), get: reply([{ plainLyrics: OTHER }, { plainLyrics: null }, { plainLyrics: PAGE }]) }); assert.equal(r.how, 'found'); assert.deepEqual(r.lines, FIXED); });
test('a bad file name: the brain says which song it is', async () => {
  const urls = [], r = await correct({ ls: D.lines, name: 'audio_final', by: '', ask: async () => 'Sure: [{"artist":"Nobody","title":"River"}]', get: async u => { urls.push(u); return { ok: true, json: async () => /River/.test(u) ? [{ plainLyrics: PAGE }] : [{ plainLyrics: OTHER }] }; } }); assert.equal(r.how, 'found'); assert.deepEqual(r.lines, FIXED); assert.ok(urls.every(u => !/drifting/.test(u)), 'the words stay here');
});
test('not to be found: only small corrections by ear are believed', async () => {
  let n = 0; const r = await correct({ ls: D.lines, name: 'x', by: '', get: reply([]), ask: async () => n++ ? '{"1":"Paper boats are drifting slowly","2":"Something else entirely was sung","99":"no","5":7}' : '[]' }); assert.equal(r.how, 'ear'); assert.deepEqual(r.lines, { 0: 'Paper boats are drifting slowly' }); assert.deepEqual(believe(D.lines, ['a']), {});
});
test('no connection, no brain, nonsense: nothing changes', async () => { const off = async () => { throw Error('off'); }; console.warn = () => { }; const go = (get, ask) => correct({ ls: D.lines, name: 'x', by: 'y', get, ask }); assert.deepEqual(await go(off, off), { how: 'offline', lines: {} }); assert.deepEqual(await go(off), { how: 'offline', lines: {} }); assert.deepEqual(await go(reply({ no: 1 }), async () => 'I can\'t do that'), { how: 'none', lines: {} }); });
