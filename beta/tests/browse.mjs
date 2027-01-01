import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; globalThis.document = { addEventListener() { } };
const { sorted, pack, score } = await import('../browse.js'), { clean } = await import('../../cloud/browse/worker.js');
const c = (id, rating, ratings, downloads, at, more = {}) => ({ id, name: id, about: '', maker: { name: 'Sam' }, topics: [], has: [], rating, ratings, downloads, at, ...more });

test('one single vote does not beat many good ones', () => {
  const l = [c('one', 5, 1, 1, 3), c('many', 4.8, 60, 400, 1), c('none', 0, 0, 0, 9)];
  assert.equal(sorted(l, 'top')[0].id, 'many'); assert.equal(sorted(l, 'new')[0].id, 'none'); assert.equal(sorted(l, 'popular')[0].id, 'many'); assert(score(l[1]) > score(l[0]));
});
test('search finds names, makers and topics, every word must fit', () => {
  const l = [c('Bolt', 0, 0, 0, 1, { topics: ['Sci-fi'] }), c('Wren', 0, 0, 0, 2, { topics: ['Fantasy'] })];
  assert.deepEqual(sorted(l, 'top', 'sci').map(x => x.id), ['Bolt']); assert.equal(sorted(l, 'top', 'sam').length, 2); assert.equal(sorted(l, 'top', 'sam wren').length, 1);
});
const kept = { charvoice2: { u1: { engine: 'eleven', elevenVoice: 'abc', elevenKey: 'SECRET' } }, jiggle_u1: .7, ward_u1: { hat: true }, brain: { key: 'SECRET' }, u1_mem: ['SECRET'] }, get = (k, d) => k in kept ? kept[k] : d;
const her = { id: 'u1', name: 'Lu', persona: 'Warm', backstory: 'Sea', hello: ['Hi'], adult: false, spice: ['Bold'], key: 'SECRET' };
test('her words, voice, clothes and jiggle go along; keys, chats and memories never', () => {
  const p = pack(her, { get, pieces: 3, jiggles: true }); assert(!JSON.stringify(p).includes('SECRET')); assert.equal(p.voice.elevenVoice, 'abc'); assert.equal(p.jiggle.jiggle, .7); assert.deepEqual(p.off, { hat: true }); assert.deepEqual(p.spice, []);
  assert.deepEqual(p.has, ['3 pieces of clothing', 'Own story', 'Own voice', 'Jiggle physics']);
});
test('the server drops everything it does not know', () => {
  const p = clean({ ...pack(her, { get }), key: 'SECRET', voice: { elevenVoice: 'v', elevenKey: 'SECRET' }, jiggle: { jiggle: 1, other: 'SECRET' }, body: { hips: .5, x: 'SECRET' }, hello: [1, 'Hi'] });
  assert(!JSON.stringify(p).includes('SECRET')); assert.deepEqual(p.body, { hips: .5 }); assert.deepEqual(p.hello, ['Hi']);
});
test('a tip link for Phantom: right amounts only', async () => {
  const { sol } = await import('../browse.js'), { solana } = await import('../../cloud/browse/worker.js'), w = 'mvines9iiHiQTysrwkJjGf2gb9Ex9jXJX8ns3qwf2kN';
  assert.equal(sol(w, '0,05', 'Browse'), `solana:${w}?amount=0.05&label=Browse&message=Tip%20from%20Browse`); for (const bad of ['', '0', '-1', '1e3', '.5', 'abc', '1.0000000001']) assert.equal(sol(w, bad, 'x'), '');
  assert.equal(solana(w), true); for (const bad of ['', 'abc', w + 'x1y2z', '0x52908400098527886E0F7030069857D2E4169EE7', w.replace('m', '0')]) assert.equal(solana(bad), false);
});

test('the wall: everybody once before anybody twice; too few characters or pictures: none', async () => {
  const { wall } = await import('../browse.js'), a = { id: 'a', shots: ['1', '2', '3'] }, b = { id: 'b', shots: ['1'] };
  assert.deepEqual(wall([a, b]).map(([c, s]) => c.id + s), ['a1', 'b1', 'a2', 'a3']); assert.deepEqual(wall([a]), []); assert.deepEqual(wall([b, { id: 'c', shots: ['1'] }]), []); assert.equal(wall(Array.from({ length: 20 }, (_, i) => ({ id: i, shots: ['1'] }))).length, 9); });
