// V6.59.0 Full Backup: the recovery key brings back everything. Her, the chats, memories, progress, characters, songs, clothes, settings, API keys.
//
// - Off until the user turns it on. Off it costs nothing: no loop, no observer.
// - V6.60.0: a backup is a screen of its own (full()). It is black, she and every sound stop, the phone's screen stays on, and it says what is being
//   saved. Cancel keeps what has arrived; the next one goes on from there. An iPhone freezes a page that isn't in front: then it waits and goes on.
//   On its own (silent()) only small things go: chats, progress, settings, a few KB in a quiet moment. A new model or song never goes in secret:
//   Settings says that it isn't backed up yet.
// - A model that is in Browse isn't uploaded again: the list then says "that file" by its fingerprint. The server keeps it as long as a backup
//   needs it, also when its maker takes the character down.
// - It copies the phone's storage as it is, key by key and record by record. So a new feature that saves something is in the backup by itself.
//   What stays out is decided in `wanted` and `wantedRecord` (vault-core.js): things the app makes again, and this phone's own secret.
// - Coming back happens BEFORE the app starts (boot(), called first in launch()): a running app would write its empty state over the old one.
//   First everything small and the character you were with, then the rest, one by one. Who doesn't want to wait starts the app before that.
//   Nothing on the phone is touched until all of the first part is here. While something is still on its way, no backup is made.
// - Locking: see vault-core.js. The server (cloud/browse/worker.js, "vault") only ever sees files it can't read.
import * as K from './vault-core.js?v=6600';
import { ask, server, bearer } from './browse-net.js?v=6590';
import { read } from './keep.js?v=61205';

const STATE = 'companion-beta:vault', REST = 'companion-beta:vault-rest', BACK = 'companion-beta:vault-back', BETA = 'companion-beta', MAIN = 'companion', LOCAL = 'local', SCREEN = 'companion-beta:vault-screen', PRINTS = 'companion-beta:vault-prints';
const LS = () => window.localStorage, load = k => { try { return JSON.parse(LS().getItem(k)); } catch { return null; } }, keep = (k, v) => { if (v == null) LS().removeItem(k); else LS().setItem(k, JSON.stringify(v)); };
const wait = ms => new Promise(r => setTimeout(r, ms)), state = () => load(STATE), set = x => { const s = state(); if (s) keep(STATE, { ...s, ...x }); };
const door = () => window.__castDoor, mb = b => b >= 1e9 ? (b / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(b / 1e6)) + ' MB';

/* ---------- the phone's database ---------- */
function db(name, mode, act) {
  return new Promise((ok, no) => {
    const r = indexedDB.open(name, 1); r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('models')) r.result.createObjectStore('models'); }; r.onerror = () => no(r.error);
    r.onsuccess = () => { const d = r.result; try { const t = d.transaction('models', mode), q = act(t.objectStore('models')); t.oncomplete = () => { d.close(); ok(q?.result); }; t.onabort = t.onerror = () => { d.close(); no(t.error); }; } catch (e) { d.close(); no(e); } };
  });
}
// One piece, up or down, with how far it is. `patient`: somebody is watching the screen, so it waits for the app to be in front and for a connection
let patient = false, stopped = false, live = null, news = () => { };
const seenAgain = async () => { if (!patient || !document.hidden) return; while (document.hidden && !stopped) await wait(400); };
function once(method, name, data, step) {
  return new Promise(ok => {
    const x = live = new XMLHttpRequest(); x.open(method, `${server()}/vault/${name}`); x.setRequestHeader('authorization', bearer()); if (method === 'GET') x.responseType = 'arraybuffer';
    let quietT = 0; const alive = () => { clearTimeout(quietT); quietT = setTimeout(() => x.abort(), 45000); }; alive();   // 45 s without a byte: this connection is dead
    (method === 'GET' ? x : x.upload).onprogress = e => { alive(); if (e.lengthComputable) step(e.loaded / e.total); };
    x.onloadend = () => { clearTimeout(quietT); if (live === x) live = null; let error = null; if (x.status >= 400) try { error = JSON.parse(method === 'GET' ? new TextDecoder().decode(x.response) : x.responseText).error; } catch { } ok({ status: x.status, body: x.response, error }); }; x.send(data || null);
  });
}
async function net(method, name, data, step = () => { }) {
  for (let i = 0; ; i++) {
    await seenAgain(); if (stopped) throw Object.assign(Error('stopped'), { stopped: true }); const r = await once(method, name, data, step); if (r.status === 200) { news(''); return r.body; } if (stopped) continue;
    if (patient && document.hidden) { i--; news('Paused. It goes on when you are back.'); continue; }
    if (r.status && r.status < 500 && r.status !== 429 || r.status === 507 || i >= (patient ? 7 : 2)) throw Object.assign(Error(r.error || 'No connection. Try again in a moment.'), { status: r.status }); news('No connection. Trying again…'); await wait(Math.min(8000, 900 * (i + 1) ** 2));
  }
}

/* ---------- making a backup ---------- */
let busy = null, known = null, items = null, seen = '', deep = 0;
const quiet = () => { const b = window.__betaBub, c = document.body.classList; return !document.hidden && !c.contains('songon') && !c.contains('dancepick') && !c.contains('dance') && !window.__poolOn && !window.__av?.performing && !(b && b.busy()); };
const calm = async () => { for (let i = 0; i < 1200 && !document.hidden && !quiet(); i++) await wait(500); };
// The settings, a few milliseconds at a time so nothing on screen waits for it. A big one (her card's picture) counts as a file of its own, `n: LOCAL`,
// so it isn't sent again each time some small thing changed.
async function gather(master, leaving) {
  const lines = [], big = []; let t = performance.now();
  for (const k of Object.keys(LS()).sort()) { if (!K.wanted(k)) continue; const v = LS().getItem(k); if (v?.length > 20000) { const f = K.freeze(v); big.push({ n: LOCAL, k, id: await K.nameOf(master, LOCAL, k, f), size: f.blob.size }); } else if (v !== null) lines.push(JSON.stringify(['s', k, v]) + '\n'); if (!leaving && performance.now() - t > 4) { await wait(12); t = performance.now(); } }
  return { lines, big };
}
// The room for settings that didn't fit (storage-room.js) may hold this phone's secret: that one never goes along
const value = async (n, k) => { if (n === LOCAL) return LS().getItem(k) ?? undefined; const v = await db(n, 'readonly', s => s.get(k)); if (k !== 'settings/room' || !v || typeof v !== 'object') return v; const { cmp_browse_key, ...rest } = v; return rest; };
async function files(master) {   // songs and models are only looked at again when there are other ones, and once an hour
  const all = []; for (const n of [BETA, MAIN]) for (const k of await db(n, 'readonly', s => s.getAllKeys()).catch(() => [])) if (K.wantedRecord(k) && !(n === MAIN && all.some(x => x.k === k))) all.push({ n, k });
  const now = all.map(x => x.n + x.k).join('\n'), fresh = !items || now !== seen || Date.now() - deep > 36e5, out = [];
  for (const { n, k } of all) {
    const old = !fresh && K.heavy(k) && items.find(x => x.n === n && x.k === k); if (old) { out.push(old); continue; }
    const v = await value(n, k); if (v === undefined || v?.betaDeleted) continue;   // a note that something was deleted: nothing to keep
    const f = K.freeze(v), line = f.blob.size < 65536 && K.text(f) || undefined; out.push({ n, k, id: await K.nameOf(master, n, k, f), size: f.blob.size, line }); await wait(0);
  }
  if (fresh) deep = Date.now(); seen = now; return items = out;
}
const names = x => Array.from({ length: K.count(x.size) }, (_, i) => K.pieceName(x.id, i)), model = x => x.k.startsWith('m:');
// Which models does the server have already, in Browse? `look`: also work out the fingerprint of a new one, which means reading all of it.
async function shared(list, look, step = () => { }) {
  const old = load(PRINTS) || {}, now = {}, models = list.filter(model); let i = 0;
  for (const x of models) { step(++i, models.length); let p = old[x.id]; if (!p && look) { const v = await value(x.n, x.k); if (v?.blob instanceof Blob) { const r = K.sole(K.freeze(v)); if (r) p = { b: await K.print(v.blob), r }; } } if (p) now[x.id] = p; }
  if (look) keep(PRINTS, now); const all = Object.values(now); if (!all.length) return;
  const have = new Set((await ask('POST', '/vault/have', { me: true, data: { prints: all.map(p => p.b) } })).have); for (const x of models) { const p = now[x.id]; x.b = p && have.has(p.b) ? p : undefined; }
}
const there = x => !!x.line || !!x.b || names(x).every(n => known.has(n));
async function commit(key, lines, all, sig) {
  const list = all.filter(there), about = { v: 2, at: Date.now(), now: door()?.now?.() || null }, blob = await K.pack([JSON.stringify(['a', about]) + '\n', ...lines, ...list.map(x => JSON.stringify(x.line ? ['r', x.n, x.k, x.line] : ['f', x.n, x.k, x.id, x.size, ...(x.b ? [x.b] : [])]) + '\n')]);
  const id = 's' + K.hex(K.random(16)), n = K.count(blob.size); for (let i = 0; i < n; i++) await net('PUT', K.pieceName(id, i), await K.seal(key, id, blob, i));
  const mine = names({ id, size: blob.size }), r = await ask('POST', '/vault/commit', { me: true, data: { head: `${id}.${n}`, keep: [...mine, ...list.flatMap(x => x.line ? [] : x.b ? ['b' + x.b.b] : names(x))] } }); for (const x of mine) known.add(x); for (const x of r.gone || []) known.delete(x);
  const open = all.filter(x => !there(x)); set({ at: Date.now(), sig, miss: open.length ? { c: open.filter(model).length, o: open.filter(x => !model(x)).length } : undefined, other: undefined });
}
async function begin() {
  const s = state(), master = K.un64(s.m), v = await ask('GET', '/vault', { me: true }); if (!v.lock) { set({ m: null }); throw Error('This account has no backup. Turn it on again.'); } if (!v.mine) throw Object.assign(Error('Another phone keeps the backup now'), { status: 409 });
  known = new Set(v.files); return { master, key: await K.opener(master) };
}
async function send(key, x, step = () => { }) {
  const v = await value(x.n, x.k), { blob } = v === undefined ? {} : K.freeze(v); if (!blob || blob.size !== x.size) { items = null; return false; } const n = K.count(x.size);
  for (let i = 0; i < n; i++) { const name = K.pieceName(x.id, i); if (!known.has(name)) { await net('PUT', name, await K.seal(key, x.id, blob, i), p => step((i + p) / n)); known.add(name); } step((i + 1) / n); } return true;
}
const signature = async (lines, list) => K.hex(await crypto.subtle.digest('SHA-256', await new Blob([...lines, ...list.map(x => x.id)]).arrayBuffer()));
async function silent(leaving) {
  const { master, key } = await begin(), { lines, big } = await gather(master, leaving), list = [...big, ...(leaving && items ? items : await files(master))], sig = await signature(lines, list);
  if (sig === state().sig) return true; await shared(list, false); let room = 3e6; for (const x of list.filter(x => !there(x) && !model(x) && x.size < 1e6)) if ((room -= x.size) > 0) await send(key, x); await commit(key, lines, list, sig); return true;
}
const able = () => state()?.m && !load(REST) && !load(BACK);
export function backup({ leaving = false } = {}) {
  if (busy || !able()) return busy; return busy = silent(leaving).catch(e => { if (e.status === 409) set({ other: 1 }); console.warn('Backup', e); return false; }).finally(() => { busy = null; paint(); });
}
// The big one, on its screen. `tell` gets what is happening.
async function everything(tell) {
  tell({ now: 'Looking at what is on this phone' }); const { master, key } = await begin(); items = null; const { lines, big } = await gather(master, true), list = [...big, ...await files(master)], sig = await signature(lines, list);
  await shared(list, true, (i, n) => tell({ now: `Checking character ${i} of ${n}` }));
  const chars = list.filter(model), other = list.filter(x => !model(x) && x.n !== LOCAL && !x.line), left = [], todo = list.filter(x => !there(x)), small = todo.filter(x => !model(x) && x.size < 1e6), large = todo.filter(x => !small.includes(x)).sort((a, b) => model(b) - model(a) || a.size - b.size), sum = todo.reduce((n, x) => n + x.size, 0); let done = 0;
  const count = () => tell({ chars: [chars.filter(there).length, chars.length], other: [other.filter(there).length, other.length] }), one = async x => { try { await send(key, x, p => tell({ done: done + p * x.size, sum })); } catch (e) { if (e.status !== 507) throw e; left.push(x); } done += x.size; tell({ done, sum }); count(); };
  tell({ now: 'Your chats, progress, settings and API keys', done, sum }); count(); for (const x of small) await one(x); await commit(key, lines, list, ''); tell({ safe: true });
  for (const x of large) { tell({ now: model(x) ? door()?.one(x.k.slice(2))?.name || 'Character' : 'Songs and pictures', name: model(x) }); await one(x); await commit(key, lines, list, ''); }
  const miss = list.filter(x => !there(x)).length; await commit(key, lines, list, sig); return { chars: chars.filter(there).length, other: other.filter(there).length, miss, full: left.length };
}
let clock = 0;
function watch() {
  if (clock || !state()?.m) return; const due = () => state()?.m && !state().other && !busy && navigator.onLine !== false;
  clock = setInterval(() => { if (due() && quiet() && Date.now() - (state().at || 0) > 10 * 6e4) backup(); }, 6e4);
  document.addEventListener('visibilitychange', () => { if (document.hidden && due() && Date.now() - (state().at || 0) > 6e4) backup({ leaving: true }); });
}

/* ---------- turning it on, and coming back ---------- */
const me = () => ask('GET', '/me', { me: true }).catch(e => { if (e.status === 403) return null; throw e; });
async function on() {   // also makes a new recovery key when it is on already
  const s = state(), code = K.newCode(), master = s?.m ? K.un64(s.m) : K.random(32), x = await K.lock(code, master);
  await ask('POST', '/spare', { me: true, data: { ...x, fresh: !s?.m } }); keep(STATE, { ...(s?.m ? s : {}), m: K.b64(master), code, other: undefined }); navigator.storage?.persist?.().catch(() => { }); watch(); return code;
}
// The right key links this phone to the account. Is there a backup, then the next start brings it back.
async function enter(code) {
  const c = K.tidy(code); if (c.length !== 20 && c.length !== K.LETTERS) throw Error('That key isn\'t right');
  const m = await ask('POST', '/recover', { me: true, data: c.length === 20 ? { code: c } : { proof: await K.proof(c) } }); window.__browse?.account_?.(); if (c.length === 20) return { name: m.name };
  const v = await ask('GET', '/vault', { me: true }); if (!v.lock || !v.head) return { name: m.name }; const master = await K.unlock(c, v.lock); return { name: m.name, at: v.at * 1000, bytes: v.bytes, go() { keep(BACK, { m: K.b64(master), code: c, at: v.at * 1000 }); location.reload(); } };
}
async function fetchFile(key, id, n, step = () => { }) { const all = []; for (let i = 0; i < n; i++) all.push(new Blob([await K.open(key, id, i, n, await net('GET', K.pieceName(id, i), null, p => step((i + p) / n)))])); step(1); return new Blob(all); }
async function fetchItem(key, x, step) {   // undefined: it isn't there anymore, the others still are
  try {
    if (!x.b) return await K.thaw(await fetchFile(key, x.id, K.count(x.size), step));
    const blob = new Blob([await net('GET', 'b' + x.b.b, null, step)]); if (await K.print(blob) !== x.b.b) throw Error('Something in between went wrong.'); return await K.thawText(x.b.r, blob);
  } catch (e) { if (e.status !== 404) throw e; }
}
async function latest(key) {   // the newest list, or the one from an earlier day if that one can't be read
  const v = await ask('GET', '/vault', { me: true }); let bad = null; for (const h of [v.head, v.prev]) if (h) { const [id, n] = h.split('.'); try { return await K.unpack(await fetchFile(key, id, +n)); } catch (e) { if (!e.status && e.message?.startsWith('No connection')) throw e; bad = e; } } throw bad || Error('There is no backup for this key.');
}
async function put(name, all, clean) { await db(name, 'readwrite', s => { if (clean) s.clear(); for (const [k, v] of all) s.put(v, k); }); }
async function bring(tell) {
  const b = load(BACK), key = await K.opener(K.un64(b.m)), lines = await latest(key), about = lines.find(l => l[0] === 'a')?.[1] || {}, settings = lines.filter(l => l[0] === 's'), all = lines.filter(l => l[0] === 'f').map(([, n, k, id, size, b]) => ({ n, k, id, size, b })), texts = lines.filter(l => l[0] === 'r');
  const front = all.filter(x => x.n === LOCAL || x.size < 1e6 && !/^(sing|kara)\//.test(x.k) || x.k === 'm:' + about.now).sort((p, q) => p.size - q.size), rest = all.filter(x => !front.includes(x)).sort((p, q) => /^m:/.test(q.k) - /^m:/.test(p.k) || p.size - q.size);
  const got = { [BETA]: [], [MAIN]: [], [LOCAL]: [] }; let done = 0, at = 0; tell({ now: 'Your chats, progress, settings and API keys', done, sum: all.reduce((n, x) => n + x.size, 0) || 1 });
  for (const [, n, k, v] of texts) got[n].push([k, await K.thawText(v)]);
  await Promise.all([0, 1, 2, 3].map(async () => { while (at < front.length) { const x = front[at++]; let last = 0; const v = await fetchItem(key, x, p => { done += (p - last) * x.size; last = p; tell({ done }); }); if (v !== undefined) got[x.n].push([x.k, v]); } }));
  // Everything of the first part is here: now, and not earlier, it takes the place of what is on this phone
  const secret = read('cmp_browse_key', null); for (const [k, v] of got[LOCAL]) settings.push(['s', k, v]);
  await put(BETA, got[BETA], true); if (got[MAIN].length) await put(MAIN, got[MAIN]);
  const own = LS(), stay = new Map(); for (const k of [...Object.keys(own)]) if (/^(cmp_|companion-beta:|pool:)/.test(k)) { if (/cmp_browse_key$|^companion-beta:vault/.test(k)) stay.set(k, own.getItem(k)); else own.removeItem(k); }
  const over = {}; for (const [, k, v] of settings) { if (stay.has(k) || !K.wanted(k)) continue; try { own.setItem(k, v); } catch { const beta = k.startsWith('companion-beta:'), n = beta ? k.slice(15) : k; if (beta || !(n in over)) over[n] = beta ? JSON.parse(v) : v; } }
  if (Object.keys(over).length) { const r = await db(BETA, 'readonly', s => s.get('settings/room')).catch(() => null) || {}; for (const [k, v] of Object.entries(over)) if (typeof v === 'string' && !(k in r)) r[k] = v; await put(BETA, [['settings/room', r]]); }   // the small storage is full: see storage-room.js
  if (secret) own.setItem('companion-beta:cmp_browse_key', JSON.stringify(JSON.stringify(secret)));
  await ask('POST', '/vault/claim', { me: true }); keep(REST, rest.length ? rest : null); keep(SCREEN, rest.length ? { done, sum: all.reduce((n, x) => n + x.size, 0) || 1, chars: all.filter(model).length } : null); keep(STATE, { m: b.m, code: b.code, at: about.at }); keep(PRINTS, Object.fromEntries(all.filter(x => x.b).map(x => [x.id, x.b]))); keep(BACK, null); keep(STATE + '-hello', 1);
}
// Called first thing in launch(), with the settings connected. True: the app waits, because her things are on their way and the page starts again after that.
export const waiting = () => !!load(BACK) || !!load(SCREEN);
const nameHere = id => { const l = read('cmp_imports', []); return (Array.isArray(l) && l.find(x => x.id === id)?.name) || 'Character'; };
async function place(x, key, step) { const old = await db(x.n, 'readonly', s => s.get(x.k)); if (old !== undefined && !old?.betaDeleted) return; const v = await fetchItem(key, x, step); if (v !== undefined) await put(x.n, [[x.k, v]]); }
async function screenRest(tell) {   // the other characters and songs, one by one straight into the phone, before the app starts: then there is room for them
  const c = load(SCREEN), key = await K.opener(K.un64(state().m)); let list = load(REST) || [], { done } = c;
  while (list.length) {
    const x = list[0], n = list.filter(model).length; tell({ now: model(x) ? nameHere(x.k.slice(2)) : 'Songs and pictures', name: model(x), chars: [c.chars - n, c.chars], safe: true, done, sum: c.sum }); await place(x, key, p => tell({ done: done + p * x.size }));
    done += x.size; list = list.slice(1); keep(REST, list.length ? list : null); keep(SCREEN, { ...c, done });
  }
  keep(SCREEN, null);
}
export async function boot() {
  if (!waiting()) return false;
  const go = async () => {
    const rest = !load(BACK), s = screen('Bringing everything back', rest ? 'Start now, the rest comes later' : ''); s.stop = () => { keep(SCREEN, null); location.reload(); };
    try { await (rest ? screenRest : bring)(s.tell); location.reload(); }
    catch (e) { if (e.stopped) return; console.warn('Bringing back', e); s.end('That didn\'t work yet', `${/QuotaExceeded/.test(e.name) ? 'There isn\'t enough space on this phone.' : e.status || e.message?.startsWith('No') ? e.message : 'Something in between went wrong.'} Nothing is lost.`, 'Try again', go, 'Not now', () => { keep(BACK, null); keep(SCREEN, null); location.reload(); }); }
  }; go(); return true;
}
let coming = false;
async function theRest() {   // models and songs, one after the other, while the app is already running
  if (coming || !load(REST) || !state()?.m) return; coming = true;
  try {
    const key = await K.opener(K.un64(state().m)); let list = load(REST) || [];
    while (list.length) {
      const x = list[0]; await calm(); if (document.hidden) { await wait(2000); continue; }
      await place(x, key);
      list = list.slice(1); keep(REST, list.length ? list : null); if (x.k.startsWith('m:')) door()?.arrived?.(x.k.slice(2)); paint();
    }
    door()?.say('Everything is back.'); items = null;
  } catch (e) { console.warn('The rest', e); setTimeout(theRest, 6e4); } finally { coming = false; paint(); }
}

/* ---------- what you see ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'); let box = null;
const CSS = `#vlt{position:fixed;inset:0;z-index:70;display:grid;align-items:end;justify-items:center;background:rgba(0,0,0,.5);opacity:0;visibility:hidden;transition:opacity .28s,visibility 0s .28s;color:#fff;color-scheme:dark}#vlt.on{opacity:1;visibility:visible;transition:opacity .28s}#vlt.solo{background:#0a0a0b;align-items:center}
#vlt>div{width:min(100% - 20px,440px);margin-bottom:calc(env(safe-area-inset-bottom) + 10px);padding:26px 22px 18px;border-radius:30px;background:#1b1b1e;transform:translateY(40px);transition:transform .5s cubic-bezier(.2,.9,.2,1)}#vlt.on>div{transform:none}#vlt.solo>div{background:none;text-align:center}#vlt *{box-sizing:border-box}
#vlt h3{margin:0 0 6px;font-size:23px;font-weight:600;letter-spacing:-.02em}#vlt p{margin:0;color:#a1a1a8;font-size:15px;line-height:1.45}#vlt label{display:block;margin-top:20px;color:#a1a1a8;font-size:14px}#vlt input{display:block;width:100%;min-height:48px;padding:0;border:0;border-bottom:1px solid rgba(255,255,255,.22);border-radius:0;background:none;color:#fff;font:inherit;font-size:17px}#vlt input:focus{outline:0;border-color:#fff}
#vlt button{display:block;width:100%;min-height:52px;border:0;border-radius:26px;font:inherit;font-weight:600;text-align:center;cursor:pointer}#vlt .b{margin-top:22px;background:#fff;color:#000}#vlt .w{margin-top:4px;background:none;color:#a1a1a8;font-weight:500}#vlt button:disabled{opacity:.5}#vlt :focus-visible{outline:2px solid #fff;outline-offset:2px}#vlt .key{margin:20px 0 0;color:#fff;font-size:21px;font-weight:600;letter-spacing:.06em;line-height:1.5;user-select:text;-webkit-user-select:text}#vlt .bad{color:#ff9d92;margin-top:12px}
#vlt .bar{display:block;height:4px;margin:26px 0 10px;border-radius:2px;overflow:hidden;background:rgba(255,255,255,.16)}#vlt .bar b{display:block;height:100%;background:#fff;transform:scaleX(0);transform-origin:0 0;transition:transform .3s}
#vlt .pc{font-size:64px;font-weight:600;letter-spacing:-.04em;line-height:1.1;margin:22px 0 0;color:#fff;font-variant-numeric:tabular-nums}#vlt .what{color:#fff;min-height:22px;overflow-wrap:anywhere}#vlt ul{list-style:none;margin:20px 0 0;padding:0;text-align:left;color:#a1a1a8;font-size:15px;line-height:1.3}#vlt li{display:flex;justify-content:space-between;gap:14px;padding:12px 2px;border-top:1px solid rgba(255,255,255,.1)}#vlt li.ok{color:#fff}#vlt li[hidden]{display:none}#vlt .mb{min-height:21px;font-variant-numeric:tabular-nums}#vlt .note{min-height:21px;margin-top:14px}
#vltp{position:fixed;z-index:20;left:50%;width:max-content;bottom:calc(env(safe-area-inset-bottom) + 178px);display:flex;align-items:center;max-width:calc(100% - 32px);border-radius:24px;background:rgba(28,28,31,.94);color:#fff;transform:translate(-50%,16px);opacity:0;transition:transform .5s cubic-bezier(.2,.9,.2,1),opacity .3s}#vltp.on{transform:translate(-50%,0);opacity:1}#vltp button{border:0;background:none;color:inherit;font:inherit;font-size:15px;min-height:48px;cursor:pointer}#vltp .g{padding:0 4px 0 20px;text-align:left}@media (min-width:340px){#vltp .g{white-space:nowrap}}#vltp .g b{font-weight:600}#vltp .x{width:44px;color:#a1a1a8;font-size:19px}
@media (prefers-reduced-motion:reduce){#vlt>div,#vltp{transition:none}}`;
const styles = () => { if (!document.getElementById('vltcss')) { const s = document.createElement('style'); s.id = 'vltcss'; s.textContent = CSS; document.head.append(s); } };
function sheet(solo) {
  styles(); if (!box) { box = document.createElement('section'); box.id = 'vlt'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Backup'); box.innerHTML = '<div></div>'; document.body.append(box); box.addEventListener('click', e => { if (!box.classList.contains('solo') && e.target === box) shut(); }); }
  box.classList.toggle('solo', !!solo); box.hidden = false; if (!box.classList.contains('on')) setTimeout(() => box.classList.add('on'), 20); const s = box.firstChild; s.onclick = null; return s;
}
const shut = () => { box?.classList.remove('on'); setTimeout(() => { if (box && !box.classList.contains('on')) box.firstChild.textContent = ''; }, 320); };
const say = (s, e) => { let p = s.querySelector('.bad'); if (!p) { p = document.createElement('p'); p.className = 'bad'; p.setAttribute('role', 'alert'); s.querySelector('.b').before(p); } p.textContent = e.message; };
function act(s, on_) { s.onclick = async e => { const b = e.target.closest('button'); if (!b || b.disabled) return; b.disabled = true; try { await on_(b.dataset); } catch (x) { say(s, x); } b.disabled = false; }; }

// The black screen, for both ways. Nothing else goes on while it is there. It says what is happening, in words and in numbers.
function screen(title, cancel) {
  const b = sheet(true); b.innerHTML = `<h3>${title}</h3><p>Keep the app open. Everything else waits.</p><p class="pc" data-noi18n>0%</p><i class="bar"><b></b></i><p class="what"><span></span></p><p class="mb" data-noi18n></p><ul><li data-s><span>Chats, progress, settings, API keys</span><span></span></li><li data-c hidden><span>Characters</span><span data-noi18n></span></li><li data-o hidden><span>Songs and pictures</span><span data-noi18n></span></li></ul><p class="note" role="status"></p>${cancel ? `<button type="button" class="w" data-stop>${cancel}</button>` : ''}`;
  const $ = q => b.querySelector(q), put_ = (e, t) => { if (e && e.textContent !== t) e.textContent = t; }, x = {}, me_ = { stop() { }, end }; let lock = null, over = false;
  const awake = () => { if (!over && !document.hidden) navigator.wakeLock?.request('screen').then(l => { if (over) l.release(); else lock = l; }).catch(() => { }); }; awake(); document.addEventListener('visibilitychange', awake); patient = true; stopped = false; news = t => put_($('.note'), t);
  me_.tell = y => {
    if (over) return; Object.assign(x, y); if ('now' in y) { const w = $('.what span'); if (y.name) w.dataset.noi18n = ''; else delete w.dataset.noi18n; put_(w, x.now); x.name = false; }
    if (x.sum !== undefined && x.done !== undefined) { const p = x.sum ? Math.min(1, x.done / x.sum) : 1; put_($('.pc'), Math.floor(p * 100) + '%'); $('.bar b').style.transform = `scaleX(${p})`; put_($('.mb'), x.sum > 1e6 ? `${Math.round(x.done / 1e6)} / ${Math.round(x.sum / 1e6)} MB` : ''); }
    if (x.safe) { $('[data-s]').className = 'ok'; put_($('[data-s] span:last-child'), '✓'); }
    for (const [k, q] of [['chars', '[data-c]'], ['other', '[data-o]']]) if (x[k]?.[1]) { const li = $(q); li.hidden = false; li.className = x[k][0] === x[k][1] ? 'ok' : ''; put_(li.lastChild, `${x[k][0]} / ${x[k][1]}`); }
  };
  b.onclick = e => { if (e.target.closest('[data-stop]')) { e.target.disabled = true; stopped = true; live?.abort(); me_.stop(); } };
  function end(head, words, yes, onYes, no, onNo) { over = true; patient = false; news = () => { }; document.removeEventListener('visibilitychange', awake); lock?.release().catch(() => { }); b.innerHTML = `<h3>${head}</h3><p>${esc(words)}</p><button type="button" class="b" data-yes>${yes}</button>${no ? `<button type="button" class="w" data-no>${no}</button>` : ''}`; b.onclick = e => { if (e.target.closest('[data-yes]')) onYes(); else if (e.target.closest('[data-no]')) onNo(); }; }
  return me_;
}
let running = false;
export async function full() {
  if (running || !able()) return; running = true; const av = window.__av, was = av?.paused, cover = window.__covered, hush = () => { try { window.__voice?.stop?.(); } catch { } for (const m of document.querySelectorAll('audio,video')) if (!m.paused) m.pause(); };
  const s = screen('Backing up', 'Cancel'); hush(); const still = setInterval(hush, 1000); window.__covered = true; if (av) av.paused = true;
  const home = () => { clearInterval(still); running = false; window.__covered = cover; if (av) av.paused = was; shut(); paint(); }, plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const list = r => [r.chars && plural(r.chars, 'character', 'characters'), r.other && plural(r.other, 'song or picture', 'songs and pictures'), 'your chats, progress, settings and API keys'].filter(Boolean).join(', ');
  let at = {}; const tell = y => { Object.assign(at, y); s.tell(y); };
  try {
    if (busy) await busy; const r = await (busy = everything(tell)); s.end(r.full ? 'Almost everything is backed up' : 'Everything is backed up', `Saved: ${list(r)}.${r.full ? ` ${plural(r.full, 'file', 'files')} didn't fit, the online storage is full.` : r.miss ? ' Something changed in between. Back up again to add it.' : ''}`, 'Done', home);
  } catch (e) {
    if (e.status === 409) set({ other: 1 }); if (!e.stopped) console.warn('Backup', e); const c = at.chars; s.end(e.stopped ? 'Backup canceled' : 'The backup stopped', `${e.stopped ? '' : (e.status || e.message?.startsWith('No') ? e.message : 'Something went wrong.') + ' '}${at.safe ? `Already saved: your chats, progress, settings and API keys${c?.[1] ? `, and ${c[0]} of ${plural(c[1], 'character', 'characters')}` : ''}.` : 'Nothing new was saved.'} Next time it goes on from there.`, 'Go on with the backup', () => { clearInterval(still); running = false; window.__covered = cover; if (av) av.paused = was; full(); }, 'Close', home);
  } finally { busy = null; }
}

export async function show() {
  const s = state(); if (!s?.m) return start(); const b = sheet(), rest = load(REST)?.length;
  b.innerHTML = `<h3>${s.other ? 'Another phone has the backup' : s.miss || !s.at ? 'Not everything is backed up yet' : 'Everything is kept'}</h3><p>${s.other ? 'The backup belongs to the phone you used last. Use this one from now on? Then the backup becomes what is on this phone, and this phone\'s key opens it.' : `Her, your chats, your progress, your characters and your API keys. ${rest ? 'The last files are still on their way.' : ''}`}</p>${s.other ? '<button type="button" class="b" data-claim>Use this phone</button>' : '<button type="button" class="b" data-now>Back up now</button><button type="button" class="w" data-key>Show my key</button><button type="button" class="w" data-fresh>Make a new key</button>'}<button type="button" class="w" data-no>Close</button>`;
  act(b, async x => { if ('no' in x) shut(); else if ('key' in x) reveal(state().code); else if ('fresh' in x) reveal(await on(), 'The old one stops working.'); else if ('claim' in x) { const s = state(); await ask('POST', '/spare', { me: true, data: { ...await K.lock(s.code, K.un64(s.m)), fresh: true } }); set({ other: undefined, sig: '' }); reveal(s.code, 'It belongs to this phone now.', true); } else { if (load(REST)) throw Error('The last files are still on their way.'); full(); } });
}
async function start() {
  const b = sheet(); let m = null; try { m = await me(); } catch { }
  b.innerHTML = `<h3>Never lose her</h3><p>New phone, lost phone: one key brings back everything. Her, your chats, your progress, your characters and your API keys. It is locked on this phone before it leaves, and only your key opens it.</p>${m ? '' : '<label for="vltn">Your name</label><input id="vltn" maxlength="24" autocomplete="off">'}<button type="button" class="b" data-on>Turn on backup</button><button type="button" class="w" data-have>I already have a key</button>`;
  act(b, async x => {
    if ('have' in x) return typing(); if (!m) { try { await ask('POST', '/join', { me: true, data: { name: b.querySelector('input').value } }); m = await me(); } catch (e) { if (e.status !== 409 || !(m = await me())) throw e; } window.__browse?.account_?.(); }
    if (!('sure' in x)) { const v = await ask('GET', '/vault', { me: true }); if (v.head) { b.innerHTML = '<h3>You have a backup already</h3><p>It comes from another phone. With your key you get it back here. If you start a new one, the old one is deleted.</p><button type="button" class="b" data-have>Use my key</button><button type="button" class="w" data-sure>Start a new one</button>'; return; } }
    reveal(await on(), '', true);
  });
}
function reveal(code, more = '', next) {   // `next`: after it, the backup begins
  const b = sheet(); b.innerHTML = `<h3>Your recovery key</h3><p>Keep it somewhere safe, not only on this phone, and show it to nobody: it opens everything. ${more}</p><p class="key" translate="no" data-noi18n>${esc(K.pretty(code))}</p><button type="button" class="b" data-copy>Copy</button><button type="button" class="w" data-no>${next ? 'I saved it, back up now' : 'Done'}</button>`;
  act(b, async x => { if ('no' in x) return next ? full() : shut(); try { await navigator.clipboard.writeText(K.pretty(code)); b.querySelector('.b').textContent = 'Copied'; } catch { throw Error('Copying didn\'t work. Hold your finger on it instead.'); } });
}
export function typing() {
  const b = sheet(); b.innerHTML = '<h3>Welcome back</h3><label for="vltk">Your recovery key</label><input id="vltk" maxlength="60" autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false"><button type="button" class="b" data-go>Bring everything back</button><button type="button" class="w" data-no>Cancel</button>';
  act(b, async x => {
    if ('no' in x) return shut(); const r = await enter(b.querySelector('input').value);
    if (!r.go) { b.innerHTML = `<h3>Welcome back, <span data-noi18n>${esc(r.name)}</span></h3><p>Your page in Browse is back. There was no full backup with this key yet. Turn it on, and next time everything comes along.</p><button type="button" class="b" data-on>Turn on backup</button><button type="button" class="w" data-no>Later</button>`; act(b, async y => { if ('no' in y) shut(); else await start(); }); return; }
    b.innerHTML = `<h3>Welcome back, <span data-noi18n>${esc(r.name)}</span></h3><p>Your backup is from <span data-noi18n>${esc(new Date(r.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }))}</span>, <span data-noi18n>${mb(r.bytes)}</span>. It takes the place of what is on this phone now.</p><button type="button" class="b" data-yes>Bring everything back</button><button type="button" class="w" data-no>Not now</button>`; act(b, async y => { if ('no' in y) shut(); else r.go(); });
  });
}
function paint() {   // the line in Settings
  const n = document.getElementById('vaultnote'), b = document.getElementById('spareget'); if (!n) return; const s = state(), rest = load(REST)?.length, on_ = !!s?.m;
  const m = s?.miss, open = on_ && !s.other && !rest && (m || !s.at), last = s?.at && new Date(s.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const t = !on_ ? n.dataset.off ??= n.textContent : s.other ? 'Another phone keeps the backup now.' : rest ? 'Your characters and songs are still on their way back.' : !s.at ? 'Nothing is backed up yet.' : m?.c ? `${m.c === 1 ? '1 character isn\'t' : m.c + ' characters aren\'t'} backed up yet. Chats, progress and keys are.` : m ? 'Some songs or pictures aren\'t backed up yet.' : 'Everything is kept. Last backup: ' + last;
  if (n.textContent !== t) n.textContent = t; const w = !on_ ? 'Turn on' : open ? 'Back up' : 'Open'; if (b && b.textContent !== w) b.textContent = w;
}
// One quiet line over the menu, and only when it's worth something: on a fresh phone (are you coming back?), and once she has a brain and you two
// have talked (keep her). Twice at most, a week apart. A touch on the cross and it is gone.
function pill(words, button, go) {
  styles(); const p = document.createElement('div'); p.id = 'vltp'; p.innerHTML = `<button type="button" class="g">${words} <b>${button}</b></button><button type="button" class="x" aria-label="Close">×</button>`; document.body.append(p); const off = () => { p.classList.remove('on'); setTimeout(() => p.remove(), 500); clearInterval(c); };
  const c = setInterval(() => { if (!window.__betaBub?.home() || window.__covered) off(); }, 700); setTimeout(() => p.classList.add('on'), 30); setTimeout(off, 14000); p.onclick = e => { const b = e.target.closest('button'); if (b) { off(); if (b.className === 'g') go(); } };
}
async function offer() {
  if (state()?.m || !server()) return; const K1 = 'companion-beta:vault-asked', a = load(K1) || { n: 0, at: 0 }, B = () => window.__betaBub; if (a.n >= 2 || Date.now() - a.at < 6048e5) return;
  const fresh = B()?.demo() && !B().history().length; for (let i = 0; ; i++) { if (i > 400 || state()?.m) return; await wait(i ? 3000 : fresh ? 4000 : 60000); if (B()?.home() && quiet() && !window.__covered && !document.querySelector('#moodq.open') && (fresh || !B().demo() && B().history().length >= 8)) break; }
  if (fresh) { keep(K1, { n: 0, at: Date.now() - 6048e5 + 864e5 }); pill('Been here before?', 'Bring her back', typing); } else { keep(K1, { n: a.n + 1, at: Date.now() }); pill('Lost phone, lost her?', 'Back her up', start); }
}
export function mount() {
  paint(); watch(); const hello = load(STATE + '-hello'); if (hello) { keep(STATE + '-hello', null); setTimeout(() => door()?.say(load(REST) ? 'Welcome back. Your other characters and songs are on their way.' : 'Welcome back. Everything is here.'), 2500); }
  if (load(REST)) setTimeout(theRest, 6000); else setTimeout(() => state()?.m && !state().other && quiet() && backup(), 25000); offer();
  document.addEventListener('click', e => {
    if (e.target.closest?.('#spareget')) show(); else if (e.target.closest?.('#sparehave')) typing(); else if (e.target.closest?.('nav')) paint();
    const c = load(REST) && e.target.closest?.('#cards .card')?.dataset.id; if (c && !e.target.closest('[data-del],[data-ask]') && load(REST).some(x => x.k === 'm:' + c)) { e.stopImmediatePropagation(); e.preventDefault(); door()?.say('She is still on her way back. A moment.'); }
  }, true);
}
window.__vault = { show, typing, backup, full, get on() { return !!state()?.m; } };
