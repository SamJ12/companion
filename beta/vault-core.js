// V6.59.0 Full Backup, the part without a page: locking, unlocking, and turning anything the app saves into one file and back.
//
// Two keys. The recovery key (24 letters) is what the user writes down. It opens the `lock`, and in the lock lies the master key M, 32 random
// bytes that lock everything else. So a new recovery key only needs a new lock, not a new upload.
// The server never sees the recovery key or M: it gets `proof`, worked out one way from the recovery key, and files it can't read.
const enc = new TextEncoder(), dec = new TextDecoder(), ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const PIECE = 8 * 1024 * 1024, LETTERS = 24;
export const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
export const b64 = b => { let s = ''; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); }, un64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
export const random = n => crypto.getRandomValues(new Uint8Array(n));
export const newCode = () => [...random(LETTERS)].map(x => ABC[x % 32]).join(''), tidy = t => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), pretty = c => c.match(/.{1,4}/g).join(' ');

async function derive(code) {
  const base = await crypto.subtle.importKey('raw', enc.encode(tidy(code)), 'HKDF', false, ['deriveBits', 'deriveKey']), how = info => ({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('companion-vault-1'), info: enc.encode(info) });
  return { proof: hex(await crypto.subtle.deriveBits(how('proof'), base, 256)), key: await crypto.subtle.deriveKey(how('lock'), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']) };
}
export const proof = async code => (await derive(code)).proof;
export async function lock(code, master) { const { key, proof } = await derive(code), iv = random(12), c = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, master); return { proof, lock: b64(await new Blob([iv, c]).arrayBuffer()) }; }
export async function unlock(code, locked) { const { key } = await derive(code), b = un64(locked); return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12))); }
export const opener = master => crypto.subtle.importKey('raw', master, 'AES-GCM', false, ['encrypt', 'decrypt']);

// A file goes in pieces, so a big model never has to be in memory as a whole. Each piece knows which file and place it belongs to.
export const count = size => Math.max(1, Math.ceil(size / PIECE)), pieceName = (id, i) => `${id}-${i}`;
const label = (id, i, n) => enc.encode(`${id}:${i}:${n}`);
export async function seal(key, id, blob, i) { const n = count(blob.size), iv = random(12); return new Blob([iv, await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: label(id, i, n) }, key, await blob.slice(i * PIECE, (i + 1) * PIECE).arrayBuffer())]); }
export async function open(key, id, i, n, data) { const b = new Uint8Array(data); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: label(id, i, n) }, key, b.subarray(12)); }

// What the app keeps in its database are objects with files and number arrays inside. freeze() writes one into a single file: how long the
// description is, the description, then the files one after the other. thaw() makes the same object again.
export function freeze(value) {
  const parts = [], about = [], add = (data, x) => { parts.push(data); about.push(x); return { $: 'p', i: about.length - 1 }; };
  const walk = v => {
    if (v === undefined) return { $: 'u' }; if (typeof v === 'number' && !Number.isFinite(v)) return { $: 'n', v: String(v) }; if (v === null || typeof v !== 'object') return typeof v === 'function' ? { $: 'u' } : v;
    if (v instanceof Blob) return add(v, { k: 'Blob', n: v.size, type: v.type, ...(typeof v.name === 'string' ? { name: v.name, at: v.lastModified } : {}) });
    if (v instanceof ArrayBuffer) return add(v, { k: 'ArrayBuffer', n: v.byteLength }); if (ArrayBuffer.isView(v)) return add(v, { k: v.constructor.name, n: v.byteLength });
    if (v instanceof Date) return { $: 'd', v: v.getTime() }; if (Array.isArray(v)) return v.map(walk);
    if (v instanceof Map) return { $: 'm', v: [...v].map(x => x.map(walk)) }; if (v instanceof Set) return { $: 's', v: [...v].map(walk) };
    const o = Object.entries(v).map(([k, x]) => [k, walk(x)]); return '$' in v ? { $: 'o', v: o } : Object.fromEntries(o);
  };
  const head = enc.encode(JSON.stringify({ v: walk(value), about })), n = new Uint8Array(4); new DataView(n.buffer).setUint32(0, head.length, true);
  return { blob: new Blob([n, head, ...parts]), head, parts };
}
export async function thaw(blob) {
  const n = new DataView(await blob.slice(0, 4).arrayBuffer()).getUint32(0, true), { v, about } = JSON.parse(await blob.slice(4, 4 + n).text()); let at = 4 + n; const got = [];
  for (const x of about) {
    const b = blob.slice(at, at + x.n, x.type || ''); at += x.n;
    if (x.k === 'Blob') got.push(x.name !== undefined ? new File([b], x.name, { type: x.type, lastModified: x.at }) : b); else { const a = await b.arrayBuffer(); if (x.k === 'ArrayBuffer') got.push(a); else if (x.k === 'DataView' || /^(Big)?(Ui|I)nt\d+(Clamped)?Array$|^Float\d+Array$/.test(x.k)) got.push(new globalThis[x.k](a)); else throw Error('Unknown kind of data'); }
  }
  const walk = x => {
    if (x === null || typeof x !== 'object') return x; if (Array.isArray(x)) return x.map(walk);
    switch (x.$) { case 'p': return got[x.i]; case 'u': return undefined; case 'n': return Number(x.v); case 'd': return new Date(x.v); case 'm': return new Map(x.v.map(walk)); case 's': return new Set(x.v.map(walk)); case 'o': return Object.fromEntries(x.v.map(([k, y]) => [k, walk(y)])); }
    return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, walk(y)]));
  };
  return walk(v);
}
// A small thing without files in it travels as text, inside the list. `sole`: the description of something with exactly one file in it, like a model:
// together with that file, from wherever it comes, it is the same thing again, to the last letter.
const headed = s => { const h = enc.encode(s), n = new Uint8Array(4); new DataView(n.buffer).setUint32(0, h.length, true); return [n, h]; };
export const text = f => f.parts.length ? null : dec.decode(f.head), sole = f => f.parts.length === 1 ? dec.decode(f.head) : null;
export const thawText = (s, file) => thaw(new Blob([...headed(s), ...(file ? [file] : [])]));
export const print = async blob => hex(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()));   // the fingerprint of a model, the same one Browse uses
// The name of a file on the server says nothing about it, but the same content always gets the same name, so nothing is uploaded twice.
// Reading 80 MB each time to find out is too much: of a big part only the size, the beginning, the middle and the end count.
export async function nameOf(master, db, key, { head, parts }) {
  const S = 65536, bits = [master, enc.encode(`${db}|${key}|`), head];
  for (const p of parts) { const b = p instanceof Blob ? p : new Blob([p]); bits.push(enc.encode(`|${b.size}|`)); if (b.size <= S * 4) bits.push(b); else for (const at of [0, (b.size >> 1) - (S >> 1), b.size - S]) bits.push(b.slice(at, at + S)); }
  return hex(await crypto.subtle.digest('SHA-256', await new Blob(bits).arrayBuffer())).slice(0, 40);
}

// The list of everything: one line of facts, a line for each setting, a line for each file. Packed small where the phone can.
const through = (blob, s) => new Response(blob.stream().pipeThrough(s)).blob();
export async function pack(lines) { const b = new Blob(lines); return typeof CompressionStream === 'undefined' ? new Blob(['0', b]) : new Blob(['1', await through(b, new CompressionStream('gzip'))]); }
export async function unpack(blob) { const zip = await blob.slice(0, 1).text() === '1', b = blob.slice(1), all = zip ? await through(b, new DecompressionStream('gzip')) : b; return (await all.text()).split('\n').filter(Boolean).map(l => JSON.parse(l)); }

// Which settings go along. Not this phone's own secret, not what the app makes again by itself.
export const wanted = k => /^(cmp_|companion-beta:|pool:)/.test(k) && !/^companion-beta:(vault|boot)/.test(k) && !/^(companion-beta:)?cmp_(browse_key|loadingModel$|hero\d*_|thumb[234]_)/.test(k);
export const wantedRecord = k => typeof k === 'string' && !/^(dance|dance-next|hero|wall|shape)\//.test(k);
export const heavy = k => /^(m:|acc:|mu:|rh:|bg:|sing\/|kara\/)/.test(k);
