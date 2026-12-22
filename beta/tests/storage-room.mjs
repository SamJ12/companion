import assert from 'node:assert/strict';
globalThis.addEventListener = () => { }; globalThis.document = { addEventListener() { } };
const { roomy } = await import('../storage-room.js');
let full = false; const disk = new Map([['cmp_life', '{"line":"old"}']]), db = new Map();
const base = new Proxy({ getItem: k => disk.has(k) ? disk.get(k) : null, setItem(k, v) { if (full) throw Error('QuotaExceededError'); disk.set(k, v); }, removeItem: k => disk.delete(k), clear: () => disk.clear() }, { ownKeys: () => [...disk.keys()], getOwnPropertyDescriptor: () => ({ configurable: true, enumerable: true }) });
const records = async (m, f) => structuredClone(f({ get: k => db.get(k), put: (v, k) => { db.set(k, structuredClone(v)); } })), wait = () => new Promise(r => setTimeout(r, 60));
let s = await roomy(base, records); s.setItem('cmp_a', '1'); assert.equal(disk.get('cmp_a'), '1');
full = true; s.setItem('cmp_life', '{"line":"new"}'); s.setItem('cmp_hist', '[1]'); assert.equal(s.getItem('cmp_life'), '{"line":"new"}'); await wait();
s = await roomy(base, records); assert.equal(s.getItem('cmp_life'), '{"line":"new"}'); assert.equal(s.getItem('cmp_hist'), '[1]'); assert(Object.keys(s).includes('cmp_hist')); assert.equal(s.getItem('nope'), null);   // restart
full = false; s.setItem('cmp_life', '{"line":"newer"}'); await wait(); assert.equal(disk.get('cmp_life'), '{"line":"newer"}'); assert(!('cmp_life' in db.get('settings/room')));   // room again: moves back
s = await roomy(base, records); assert.equal(s.getItem('cmp_life'), '{"line":"newer"}'); s.removeItem('cmp_hist'); assert.equal(s.getItem('cmp_hist'), null); s.clear(); await wait(); assert.deepEqual(db.get('settings/room'), {});
console.log('Storage room checks passed');
