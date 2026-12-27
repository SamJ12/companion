import assert from 'node:assert/strict';
const box = {}; globalThis.localStorage = { getItem: k => box[k] ?? null, setItem: (k, v) => { box[k] = v; } };
const { bestOf, cardsWon, songs, poolLog, cardsLog, arrange, addPlay } = await import('../game-hub.js');
// best grade per song: the better grade wins, and at the same grade the harder level
assert.equal(bestOf('glitter', {}), null);
assert.deepEqual(bestOf('glitter', { 'glitter:easy': { s: 10, g: 'S' }, 'glitter:hard': { s: 9, g: 'A' }, 'velvet:hard': { s: 9, g: 'S' } }), { g: 'S', d: 'Easy', s: 10 });
assert.equal(bestOf('glitter', { 'glitter:easy': { s: 10, g: 'A' }, 'glitter:hard': { s: 9, g: 'A' } }).d, 'Hard');
// Mind Cards: rounds won, counted from today's list until the first new round saves the total
assert.deepEqual(cardsWon({}), { you: 0, her: 0 });
assert.deepEqual(cardsWon({ events: [{ kind: 'cards', winner: 'you' }, { kind: 'cards', winner: 'draw' }, { kind: 'pool', winner: 'her' }, { kind: 'cards', winner: 'her' }] }), { you: 1, her: 1 });
assert.deepEqual(cardsWon({ cardsWon: { you: 7, her: 4 }, events: [{ kind: 'cards', winner: 'you' }] }), { you: 7, her: 4 });
// your own songs come after ours, under the id Dance Floor uses
box['cmp_rh_mine'] = JSON.stringify([{ id: 'ab', name: 'Mine' }]); assert.deepEqual(songs().at(-1), { id: 'u_ab', n: 'Mine' }); assert.equal(songs().length, 4);
// Pool: the last match only if the list knows it, and the longest run
const win = (w, n) => ({ w, l: 'Medium', n });
assert.deepEqual(poolLog({ poolLog: [win('you', 1), win('you', 2), win('her', 3)] }, 3), { last: win('her', 3), best: 2 });
assert.equal(poolLog({ poolLog: [win('you', 1)] }, 5).last, null); assert.equal(poolLog({ poolLog: [win('you', 9)], poolRun: 6 }, 9).best, 6);
assert.deepEqual(poolLog({ events: [{ kind: 'pool', winner: 'you', level: 'Hard', you: 2, her: 1 }, { kind: 'pool', winner: null, you: 2, her: 1 }] }, 3), { last: { w: 'you', l: 'Hard', n: 3 }, best: 1 }); assert.deepEqual(poolLog({}, 0), { last: null, best: 0 });
assert.deepEqual(cardsLog({}), { last: null, best: 0 }); assert.equal(cardsLog({ cardsBest: 12, events: [{ kind: 'cards', you: 9, her: 3 }] }).best, 12);
// The order: at the start one big game (a new one first), once you played the two latest share the big place
const now = Date.now(), H = 36e5, all = ['pool', 'dance', 'cards', 'karaoke'], L = (...x) => x.map(([id, h]) => ({ id, t: now - h * H }));
assert.deepEqual(arrange(all, [], ['karaoke']), ['karaoke', 'pool', 'dance', 'cards']);
assert.deepEqual(arrange(all, L(['dance', 1], ['pool', 30])), ['dance', 'pool', 'cards', 'karaoke']);
assert.deepEqual(arrange(all, L(['cards', 1], ['dance', 20]), [], true), ['cards', 'dance', 'pool', 'karaoke']);
assert.deepEqual(arrange(all, L(['cards', 1]), ['karaoke'], true), ['cards', 'karaoke', 'pool', 'dance']);
assert.deepEqual(arrange(['pool', 'dance', 'cards'], L(['karaoke', 1], ['cards', 40])), ['cards', 'pool', 'dance']);   // a game that isn't there doesn't count
// her secret: first until you opened it once, behind your latest game when two share the big place, and never changing the order without it
const six = [...all, 'secret'];
assert.equal(arrange(six, L(['dance', 1]), ['karaoke', 'secret'])[0], 'secret');
assert.deepEqual(arrange(six, L(['dance', 1]), []), ['dance', 'pool', 'cards', 'karaoke', 'secret']);
assert.deepEqual(arrange(six, L(['cards', 1], ['dance', 20]), ['secret'], true), ['cards', 'dance', 'pool', 'karaoke', 'secret']);
assert.deepEqual(arrange(six, L(['cards', 1]), ['secret'], true).slice(0, 2), ['cards', 'secret']);
assert.deepEqual(addPlay(L(['pool', 1], ['dance', 2]), 'dance', now).map(p => p.id), ['dance', 'pool']);
console.log('Game menu checks passed');
