// What the two of you know about singing. Run with node --test beta/tests/karaoke-mind.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { add, listen, tally, suggest, news, find, brief } from '../karaoke-mind.js';
import { TASKS, tick, choose, addSong, heal, label } from '../daily.js';
import { reply, invitation, starters } from '../smart-bubbles.js';
const H = 36e5, now = new Date(2026, 11, 24, 20).getTime(), S = (uid, name, by = '', learned = 0) => ({ uid, name, by, learned }), songs = [S('a', 'Golden Harbor', 'The Lanterns'), S('b', 'Stay'), S('c', 'Paper Moons', 'Ida Vale', now - H)];
const sing = (l, at0 = now - 90 * H, step = 10 * H) => l.reduce((g, u, i) => add(g, u, u.toUpperCase(), at0 + i * step), { n: 0, songs: {}, last: '' });
const credit = t => ({ name: t, by: '' });

test('duets are counted, old logs still work', () => {
  const T = tally(sing(['a', 'b', 'a']), now); assert.equal(T.n, 3); assert.equal(T.favourite.uid, 'a'); assert.equal(T.last.uid, 'a');
  const old = { n: 4, last: 'b', at: now - H, songs: { a: { t: 'A', n: 2 }, b: { t: 'B', n: 2 } } }, O = tally(old, now); assert.equal(O.favourite, null, 'a tie is no favourite'); assert.equal(O.today, 1); assert.equal(tally(add(old, 'b', 'B', now), now).favourite.uid, 'b');
  assert.equal(tally({}, now).n, 0); assert.deepEqual(old.songs.b.n, 2, 'the old log is not changed');
});
test('a song you sing too often', () => {
  assert.equal(tally(sing(['a', 'a', 'a'], now - 3 * H, H), now).worn.uid, 'a'); assert.equal(tally(sing(['a', 'a', 'a']), now).worn, null, 'three times in days is fine'); assert.equal(tally(sing(['a', 'a', 'a', 'b', 'a', 'a', 'a'], now - 900 * H, 100 * H), now).worn.uid, 'a');
});
test('suggestions: something new, the favourite, then the longest unsung; never the one just sung', () => {
  const l = (g, n) => suggest(songs, tally(g, now), n, now).map(s => s.uid); assert.equal(l({}, 3)[0], 'c'); assert.deepEqual(l(sing(['b', 'a', 'a']), 3), ['c', 'a', 'b']);
  assert.equal(l(sing(['b', 'a'], now - 2 * H, 2 * H), 3).at(-1), 'a'); assert.deepEqual(suggest([songs[0]], tally(sing(['a'], now), now), 3, now).map(s => s.uid), ['a'], 'with one song there is no other');
  assert.equal(news(songs, tally({}, now), now).uid, 'c'); assert.equal(news(songs, tally(sing(['c']), now), now), null);
});
test('which song is meant', () => {
  const f = (t, how) => find(t, songs, how)?.uid; assert.equal(f('Want to sing "Golden Harbor" with me?'), 'a'); assert.equal(f('[happy] Stay with me and sing something?'), undefined); assert.equal(f('Want to sing Stay with me?'), 'b'); assert.equal(f('I would love to stay and sing with you'), undefined);
  assert.equal(f('golden harbour', 'note'), undefined); assert.equal(f('Harbor', 'note'), 'a'); assert.equal(f('Ida Vale', 'note'), 'c'); assert.equal(f("let's do paper moons", 'answer'), 'c'); assert.equal(f('stay', 'answer'), 'b'); assert.equal(f("I'd rather just stay here and talk", 'answer'), undefined); assert.equal(f('something by The Lanterns', 'answer'), 'a');
});
test('what her brain hears', () => {
  const T = tally(sing(['a', 'a', 'b'], now - 5 * H, 2 * H), now), t = brief({ ready: songs, learning: [{ ...S('d', 'New One'), p: .4 }], rest: [], T, credit, now });
  for (const x of ['"Golden Harbor" by The Lanterns', '40% there', '3 in all', '"A" twice', '"A" is your favourite', '[invite:karaoke: song name]', 'Paper Moons', '3 duets today']) assert.ok(t.includes(x), x + ' in ' + t);
  assert.equal(brief({ ready: [], learning: [], rest: [], T: tally({}, now), credit }), ''); assert.ok(!brief({ ready: [], learning: [], rest: [songs[0]], T: tally({}, now), credit }).includes('[invite'));
});
test('bubbles: one per song, straight to it', () => {
  const can = { karaoke: true, pool: true }, r = reply({ line: 'Want to sing something together?', can, songs }); assert.equal(r.game, 'karaoke'); assert.deepEqual(r.list.map(x => x.act), ['bb:karaoke/a', 'bb:karaoke/b', 'bb:karaoke/c', 'bb:karaoke', 'bb:no']); assert.equal(r.list[0].t, 'Sing Golden Harbor');
  const one = reply({ line: 'Okay!', invite: 'karaoke', song: songs[1], songs, can }); assert.deepEqual(one.list.map(x => x.act), ['bb:karaoke/b', 'bb:karaoke', 'bb:no']); assert.notEqual(reply({ line: 'Up for some karaoke?', can: { pool: true } })?.kind, 'game', 'not before she knows a song');
  for (const t of ['Up for karaoke?', 'Do you want to sing Golden Harbor with me?', 'How about another duet?', 'Lust auf Karaoke mit mir?']) assert.equal(invitation(t), 'karaoke', t); for (const t of ['Want me to sing for you?', 'Do you sing in the shower?', 'Did you like our duet?', 'We sang so well. How was it for you?']) assert.notEqual(invitation(t), 'karaoke', t);
  assert.equal(invitation('Another one?', 'karaoke'), 'karaoke'); assert.ok(starters({ pool: [], game: 'karaoke', song: songs[2] }).some(x => x.act === 'bb:karaoke/c' && x.t === 'Sing Paper Moons with me'));
});
test("today's tasks: singing, only when she can", () => {
  const c = { ai: true, adult: false, hour: 14, dow: 2, poolWon: 0, poolLost: 0, cardsWon: 0, ownSongs: 3, bestGrade: -1, graded: 0, undanced: 3, wardrobe: true, songs: 3, song: { u: 'a', n: 'Golden Harbor' }, fav: { u: 'b', n: 'Stay' }, unsung: 1, duets: 5, teach: 1 }, E = (uid, o) => ({ kind: 'karaoke', done: true, uid, lead: 'her', ...o }), day = (...l) => ({ tasks: l.map(x => ({ id: x, p: 0, done: false })) });
  const seen = new Set(); let used = []; for (let i = 0; i < 600; i++) { const l = choose(c, used); for (const s of l) { seen.add(s.id); if (s.song) assert.ok(label(s).includes(s.song.n) && label(s).length <= 62); } used = [...used, ...l.map(s => s.id)].slice(-44); const n = choose({ ...c, songs: 0, song: null, fav: null, unsung: 0, duets: 0, teach: 0 }); assert.ok(!n.some(s => s.id.startsWith('sing_'))); }
  for (const t of TASKS.filter(t => t.id.startsWith('sing_'))) assert.ok(seen.has(t.id), t.id);
  let d = day('sing_one', 'sing_two', 'sing_diff', 'sing_lead', 'mix_two'); assert.equal(tick(d, E('a', { done: false })).length, 0, 'left in the middle'); assert.equal(tick(d, { kind: 'learned', uid: 'x' }).length, 0); assert.deepEqual(tick(d, E('a')).map(x => x.id), ['sing_one']); assert.deepEqual(tick(d, E('a', { lead: 'you' })).map(x => x.id), ['sing_two', 'sing_lead']); assert.deepEqual(tick(d, E('b')).map(x => x.id), ['sing_diff']); assert.deepEqual(tick(d, { kind: 'dance', title: 'A', grade: 'C' }).map(x => x.id), ['mix_two']);
  d = { tasks: [{ id: 'sing_this', p: 0, done: false, song: c.song }] }; assert.equal(tick(d, E('b')).length, 0); assert.ok(!heal(d, ['a'])); assert.ok(heal(d, ['b'])); assert.equal(label(d.tasks[0]), 'Sing a duet with her'); assert.equal(tick(d, E('b')).length, 1);
  d = day('pool_one', 't_proud', 'h_ten', 'dance_one'); d.tasks[3].p = 1; assert.ok(addSong(d, c)); assert.deepEqual(d.tasks.map(t => t.id), ['sing_this', 't_proud', 'h_ten', 'dance_one'], 'nothing you started is lost'); assert.ok(!addSong(d, c)); d = day('pool_one', 't_proud'); d.tasks.forEach(t => { t.done = true; }); assert.ok(!addSong(d, c));
  assert.equal(tick(day('sing_teach'), { kind: 'learned', uid: 'x' }).length, 1);
});
test('too shy: she sings alone, and it is no duet', () => {
  const l = listen(listen(sing(['a']), 'b', 'B', now - H), 'b', 'B', now), T = tally(l, now); assert.equal(T.n, 1); assert.equal(T.heard[0].n, 2); assert.equal(T.songs.b, undefined); assert.equal(tally(add(l, 'b', 'B', now), now).heard[0].n, 2, 'a later duet keeps it');
  const t = brief({ ready: songs, learning: [], rest: [], T, credit, now }); assert.ok(t.includes('"B" twice') && t.includes('no duets'), t);
  const d = { tasks: ['sing_one', 'mix_two'].map(id => ({ id, p: 0, done: false })) }; tick(d, { kind: 'karaoke', done: true, shy: true, uid: 'a' }); assert.ok(d.tasks.every(t => !t.p));
});
