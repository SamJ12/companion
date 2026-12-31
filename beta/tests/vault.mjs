import test from 'node:test';
import assert from 'node:assert/strict';
const K = await import('../vault-core.js');
const same = async (a, b) => assert.deepEqual(new Uint8Array(await a.arrayBuffer()), new Uint8Array(await b.arrayBuffer()));

test('the recovery key opens the lock, any other one does not, and the proof gives nothing away', async () => {
  const code = K.newCode(), m = K.random(32), { proof, lock } = await K.lock(code, m); assert.equal(code.length, K.LETTERS); assert.match(lock, /^[A-Za-z0-9+/=]{60,120}$/); assert.match(proof, /^[0-9a-f]{64}$/);
  assert.deepEqual(await K.unlock(K.pretty(code).toLowerCase(), lock), m); await assert.rejects(K.unlock(K.newCode(), lock)); assert.equal(await K.proof(code), proof); assert(!proof.toUpperCase().includes(code));
});
test('a new recovery key opens the same backup', async () => { const m = K.random(32), a = await K.lock(K.newCode(), m), c = K.newCode(), b = await K.lock(c, m); assert.notEqual(a.lock, b.lock); assert.deepEqual(await K.unlock(c, b.lock), m); });
test('big files go in pieces and come back the same; pieces cannot be swapped or changed', async () => {
  const key = await K.opener(K.random(32)), big = new Uint8Array(K.PIECE * 2 + 77).map((_, i) => i * 31), blob = new Blob([big]), n = K.count(blob.size), all = []; assert.equal(n, 3);
  for (let i = 0; i < n; i++) all.push(await (await K.seal(key, 'abcdefgh', blob, i)).arrayBuffer()); await same(new Blob(await Promise.all(all.map((d, i) => K.open(key, 'abcdefgh', i, n, d)))), blob);
  await assert.rejects(K.open(key, 'abcdefgh', 1, n, all[0])); await assert.rejects(K.open(key, 'other123', 0, n, all[0])); new Uint8Array(all[2])[40] ^= 1; await assert.rejects(K.open(key, 'abcdefgh', 2, n, all[2]));
});
test('whatever the app saves comes back as it was', async () => {
  const v = { name: 'Lu.vrm', blob: new Blob(['model'], { type: 'x/y' }), at: 5, none: null, un: undefined, an: { beats: new Float32Array([1, .5]), raw: new Uint8Array([1, 2, 3]).buffer }, list: [1, NaN, new Date(9)], m: new Map([['a', { b: 1 }]]), odd: { $: 'p', i: 0 } };
  const w = await K.thaw(K.freeze(v).blob); await same(w.blob, v.blob); assert.equal(w.blob.type, 'x/y'); assert.deepEqual(w.an.beats, v.an.beats); assert.deepEqual(new Uint8Array(w.an.raw), new Uint8Array([1, 2, 3])); assert.deepEqual(w.list, v.list); assert.deepEqual(w.m, v.m); assert.deepEqual(w.odd, v.odd); assert('un' in w); assert.equal(w.none, null);
  assert.equal(await K.thaw(K.freeze('text').blob), 'text');
});
test('the same content has the same name, other content another one', async () => {
  const m = K.random(32), name = (k, v, n = 'b') => K.nameOf(m, n, k, K.freeze(v)), big = new Uint8Array(9e5), other = big.slice(); other[4.5e5] = 1;
  assert.equal(await name('a', { x: 1 }), await name('a', { x: 1 })); assert.notEqual(await name('a', { x: 1 }), await name('a', { x: 2 })); assert.notEqual(await name('a', new Blob([big])), await name('a', new Blob([other]))); assert.match(await name('a', 1), /^[0-9a-f]{40}$/);
});
test('the list survives packing', async () => { const l = [['a', { at: 1 }], ['s', 'cmp_x', '{"t":"zwei\\nZeilen ü"}']]; assert.deepEqual(await K.unpack(await K.pack(l.map(x => JSON.stringify(x) + '\n'))), l); });
test('keys, chats and progress go along; this phone\'s secret and what is made again do not', () => {
  for (const k of ['companion-beta:cmp_brain', 'cmp_voice', 'companion-beta:cmp_u1_mem', 'companion-beta:idleGlances', 'cmp_thumb5_u1', 'companion-beta:reset']) assert(K.wanted(k), k);
  for (const k of ['companion-beta:cmp_browse_key', 'cmp_browse_key', 'companion-beta:vault', 'companion-beta:vault-back', 'cmp_hero5_u1', 'cmp_loadingModel', 'other-site']) assert(!K.wanted(k), k);
  for (const k of ['m:u1', 'rh:3', 'settings/heartkey', 'bodyshape_u1', 'bg:custom']) assert(K.wantedRecord(k), k); for (const k of ['dance/u1', 'hero/cover']) assert(!K.wantedRecord(k), k);
});
test('a small thing goes as text, and a model from Browse makes the same record with the same name', async () => {
  assert.deepEqual(await K.thawText(K.text(K.freeze({ a: [1, 'ü'] }))), { a: [1, 'ü'] }); assert.equal(K.text(K.freeze({ b: new Blob(['x']) })), null);
  const m = K.random(32), v = { name: 'Lu.vrm', blob: new Blob(['model'], { type: 'x/y' }), at: 5 }, f = K.freeze(v), w = await K.thawText(K.sole(f), new Blob(['model'])); assert.equal(w.blob.type, 'x/y'); assert.equal(await K.nameOf(m, 'b', 'm:1', K.freeze(w)), await K.nameOf(m, 'b', 'm:1', f));
});
