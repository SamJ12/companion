import assert from 'node:assert/strict';
import { TASKS, choose, tick, judge, XP } from '../daily.js';
const by = id => TASKS.find(t => t.id === id), day = (...ids) => ({ tasks: ids.map(id => ({ id, p: 0, done: false })) }), ids = l => l.map(x => x.id);
assert(TASKS.length >= 110); assert.equal(new Set(TASKS.map(t => t.id)).size, TASKS.length); assert.equal(new Set(TASKS.map(t => t.t)).size, TASKS.length);
for (const t of TASKS) { assert(XP[t.x], t.id); assert(t.on || t.ai, t.id + ' can never be done'); assert(t.t.length <= 58, t.id + ' too long'); }
// picking: always four, all different, never something you can't do, no repeats for days
const base = { ai: true, adult: false, hour: 14, dow: 2, poolWon: 0, poolLost: 0, cardsWon: 0, ownSongs: 0, bestGrade: -1, graded: 0, undanced: 3, wardrobe: true };
for (const c of [base, { ...base, ai: false }, { ...base, adult: true, bestGrade: 4, graded: 5, poolWon: 9, cardsWon: 4, ownSongs: 2, hour: 7 }, { ...base, ai: false, wardrobe: false, undanced: 0, hour: 22 }]) {
  let used = [], repeats = 0, seen = new Set();
  for (let d = 0; d < 400; d++) {
    const l = ids(choose(c, used)); assert.equal(l.length, 4); assert.equal(new Set(l).size, 4);
    assert.equal(l.filter(id => by(id).x === 'hard').length <= 2, true); assert(by(l[0]).slot === 'game'); assert(by(l[1]).slot === 'talk');
    for (const id of l) { const t = by(id); if (t.path === 'romance') assert(c.adult, id); if (!c.ai) assert(t.go !== 'cards' && (t.slot !== 'talk' || t.re || t.on), id); if (t.when) assert(t.when(c), id); if (used.slice(-12).includes(id)) repeats++; seen.add(id); }
    used = [...used, ...l].slice(-44);
  }
  assert(seen.size > 45, 'variety ' + seen.size); assert.equal(repeats, 0, 'the same task again within three days');
}
// games
let s = day('pool_win_medium', 'pool_two', 'mix_two'); assert.deepEqual(ids(tick(s, { kind: 'pool', winner: 'you', level: 'Easy' })), []); assert.deepEqual(ids(tick(s, { kind: 'pool', winner: 'you', level: 'Hard' })), ['pool_win_medium', 'pool_two']);
assert.equal(s.tasks[2].p, 1); assert.deepEqual(ids(tick(s, { kind: 'dance', title: 'Glitter Rush', grade: 'C', diff: 'easy' })), ['mix_two']);
s = day('pool_one'); tick(s, { kind: 'pool', winner: null, level: 'Hard' }); assert.equal(s.tasks[0].done, false);   // left in the middle
s = day('dance_two'); tick(s, { kind: 'dance', title: 'A' }); tick(s, { kind: 'dance', title: 'A' }); assert.equal(s.tasks[0].p, 1); assert.equal(tick(s, { kind: 'dance', title: 'B' }).length, 1);
s = day('dance_a', 'dance_s'); assert.deepEqual(ids(tick(s, { kind: 'dance', title: 'A', grade: 'S', diff: 'easy' })), ['dance_a', 'dance_s']);
s = day('cards_far'); assert.equal(tick(s, { kind: 'cards', winner: 'you', you: 9, her: 6 }).length, 0); assert.equal(tick(s, { kind: 'cards', winner: 'you', you: 12, her: 6 }).length, 1);
// talking: her note, plain words, and neither
s = day('pool_one', 'c_joke', 't_proud'); assert.deepEqual(ids(judge(s, 'hm', ['b'])), ['t_proud']); assert.deepEqual(ids(judge(s, 'okay what is up with you today', [])), []); assert.deepEqual(ids(judge(s, 'Why did the chicken cross the road? To get to you', [])), ['c_joke']);
s = day('t_fear'); assert.equal(judge(s, "I'm scared you are stupid and I hate this", [], true).length, 0);
s = day('c_laugh', 'h_kind'); for (const fun of [2, 0, 1, 1]) tick(s, { kind: 'msg', fun, trust: 1, affection: 1, support: 0 }); assert(s.tasks.every(t => t.done));
console.log('Daily task checks passed:', TASKS.length, 'tasks');
