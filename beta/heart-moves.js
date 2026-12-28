// V6.38.0 Own Moves: Sam's own animations for Heartbeat (heartbeat.js), without a programmer in between.
//   try    an FBX is read by the app's own reader (fbx-motion.js) and plays at once on whoever lies there, in A1, A2, A3 or A4. It stays on this phone
//   fit    height, turn and place on the bed, because no two recordings lie the same way
//   save   one tap writes it into the app itself: beta/scenes/heart/a1.json (a2, a3, a4) and index.json, as one commit on `main`. The website has it a
//          minute or two later, for everyone, and no version has to change: index.json is asked for fresh, and names the file's stamp
// Which one plays: the one on trial on this phone, else the one in the app, else the placeholder in heartbeat.js.
// Saving needs a GitHub key with Contents "Read and write" for this one repository. It stays in the app's database on this phone and goes to
// api.github.com only. If somebody else saved meanwhile, main is read again and the commit is made anew; nothing is ever forced.
import { records } from './storage.js?v=535';
import { readFbx, titleOf } from './fbx-motion.js?v=6290';
export const SLOTS = ['a1', 'a2', 'a3', 'a4'];
const API = 'https://api.github.com/repos/SamJ12/companion', BRANCH = 'main', DIR = 'beta/scenes/heart/', KEYDB = 'settings/heartkey', PI = Math.PI;
const oops = m => Object.assign(Error(m), { friendly: true }), i4 = x => Math.round(x * 1e4);

// ---------- One movement: frames of whole numbers (/ 1e4), as in the other scenes. q: four per bone and frame, p: her hips in hip heights
export function pack(clip, name) {
  const t = clip.tracks[0].t, n = t.length, q = {}; let p = null; for (const k of clip.tracks) { if (k.t.length !== n) throw oops('The movement in this file could not be read.'); if (k.p === 'q') q[k.b] = k.v.map(i4); else if (k.b === 'hips') p = k.v.map(i4); }
  return { v: 1, name, fps: Math.round((n - 1) / t[n - 1] * 1e3) / 1e3, n, place: { up: 0, turn: 0, along: 0 }, p, q };
}
export const sound = m => !!m && m.n > 1 && m.fps > 0 && m.p?.length === m.n * 3 && m.q?.hips?.length === m.n * 4 && Object.values(m.q).every(a => a.length === m.n * 4 && a.every(Number.isFinite)) && m.p.every(Number.isFinite);
// What heartbeat.js needs to play it: how long a round is, how its end goes over into its beginning, and how she comes to lie with her head on the pillow
export function ready(m) {
  const T = (m.n - 1) / m.fps, e = (m.n - 1) * 4; let gap = 0; for (const a of Object.values(m.q)) { let d = 0; for (let k = 0; k < 4; k++) d += a[k] * a[e + k]; gap = Math.max(gap, 2 * Math.acos(Math.min(1, Math.abs(d) / 1e8))); }
  gap = Math.max(gap, 3 * Math.hypot(...[0, 1, 2].map(k => (m.p[k] - m.p[(m.n - 1) * 3 + k]) / 1e4))); const seam = gap < .06 ? 0 : Math.min(.5, T * .25);
  let x = 0, y = 0, z = 0, mx = 0, mz = 0; const h = m.q.hips; for (let i = 0; i < m.n; i++) { const [a, b, c, w] = [0, 1, 2, 3].map(k => h[i * 4 + k] / 1e4); x += 2 * (a * b - c * w); y += 1 - 2 * (a * a + c * c); z += 2 * (b * c + a * w); mx += m.p[i * 3] / 1e4; mz += m.p[i * 3 + 2] / 1e4; }
  const upright = y / m.n > .6; if (upright) { z = -1; x = 0; }   // recorded standing: she is laid down first
  return { ...m, len: T - seam, seam, upright, yaw: Math.atan2(x, z) + PI, mx: mx / m.n, mz: mz / m.n };   // yaw: the turn (backwards) that brings her head to the pillow side, -z
}

// ---------- What there is
const put = (k, v) => records('readwrite', s => v === undefined ? s.delete(k) : s.put(v, k)), get = k => records('readonly', s => s.get(k)).catch(() => null);
let list = null;
export async function load() {   // -> for every slot { m, trial } or null
  if (list) return list; let index = {}; try { const r = await fetch(new URL('./scenes/heart/index.json', import.meta.url), { cache: 'no-cache' }); if (r.ok) index = await r.json(); } catch { }
  return list = await Promise.all(SLOTS.map(async s => {
    const own = await get('heart/' + s); if (own && !(own.saved && index[s] >= own.saved) && sound(own.m)) return { m: own.m, trial: true, saved: own.saved || 0 };
    if (own) put('heart/' + s).catch(() => { });   // what was saved from here is in the app now
    if (!index[s]) return null; try { const r = await fetch(new URL('./scenes/heart/' + s + '.json?v=' + index[s], import.meta.url)), m = r.ok && await r.json(); return sound(m) ? { m, trial: false, saved: index[s] } : null; } catch { return null; }
  }));
}
export async function add(i, file) {
  const { clip, cut } = await readFbx(file, 'heart'), m = pack(clip, titleOf(file.name)); if (!sound(m)) throw oops('The movement in this file could not be read.');
  list[i] = { m, trial: true, saved: 0 }; let kept = true; try { await keep(i); } catch { kept = false; } return !kept ? 'No space left to keep it on this phone.' : cut ? 'It is long: the first 59 seconds are used.' : '';
}
export const keep = i => put('heart/' + SLOTS[i], { m: list[i].m, saved: list[i].saved });
export async function drop(i) { await put('heart/' + SLOTS[i]); list = null; return load(); }

// ---------- Into the app
export const key = { get: () => get(KEYDB), set: k => put(KEYDB, k || undefined), looks: k => /^(github_pat_|gh[a-z]_)\w{20,}$/.test(k), url: 'https://github.com/settings/personal-access-tokens/new?name=Companion+animations&description=Lets+Companion+save+animations&contents=write' };
export async function push(files, token, message, call = fetch) {   // files: { path: text }. One commit
  const api = async (path, body, method = body ? 'POST' : 'GET') => {
    const r = await call(API + path, { method, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, ...(body ? { body: JSON.stringify(body) } : {}) }); if (r.ok) return r.json();
    if (r.status === 401) throw Object.assign(oops('GitHub says this key is wrong or expired.'), { key: true }); if (r.status === 403 || r.status === 404) throw Object.assign(oops('This key may not write. It needs the companion repository, with Contents on "Read and write".'), { key: true });
    throw Object.assign(oops('GitHub did not accept it (' + r.status + '). Try again.'), { status: r.status });
  };
  const blobs = []; for (const [path, text] of Object.entries(files)) blobs.push({ path, mode: '100644', type: 'blob', sha: (await api('/git/blobs', { content: text, encoding: 'utf-8' })).sha });
  for (let go = 0; ; go++) {
    const parent = (await api('/git/ref/heads/' + BRANCH)).object.sha, base = (await api('/git/commits/' + parent)).tree.sha, tree = (await api('/git/trees', { base_tree: base, tree: blobs })).sha, commit = (await api('/git/commits', { message, tree, parents: [parent] })).sha;
    try { await api('/git/refs/heads/' + BRANCH, { sha: commit, force: false }, 'PATCH'); return commit; } catch (e) { if (go > 2 || ![409, 422].includes(e.status)) throw e; }   // main has moved on: once more, on top of it
  }
}
export async function save(token) {
  const stamp = Date.now(), files = {}, mine = SLOTS.map((s, i) => list[i]?.trial && !list[i].saved ? i : -1).filter(i => i >= 0); if (!mine.length) throw oops('Everything is saved already.');
  const r = await fetch(`${API}/contents/${DIR}index.json?ref=${BRANCH}`, { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw+json', Authorization: 'Bearer ' + token } }); if (r.status === 401) throw Object.assign(oops('GitHub says this key is wrong or expired.'), { key: true }); if (!r.ok) throw oops('GitHub could not be read. Try again.');
  const index = await r.json(); for (const i of mine) { index[SLOTS[i]] = stamp; files[DIR + SLOTS[i] + '.json'] = JSON.stringify(list[i].m); } files[DIR + 'index.json'] = JSON.stringify(index) + '\n';
  await push(files, token, 'Heartbeat animations from the app: ' + mine.map(i => SLOTS[i].toUpperCase() + ' ' + list[i].m.name).join(', ')); for (const i of mine) { list[i].saved = stamp; keep(i).catch(() => { }); } return mine.length;
}

// ---------- The card. host: { ui, slot(i), refresh(), done() } from heartbeat.js
const CSS = `#hm{position:absolute;left:10px;right:10px;bottom:calc(var(--sb) + 10px);max-width:440px;margin:0 auto;padding:14px;border-radius:24px;background:rgba(22,12,15,.9);display:grid;gap:12px;pointer-events:auto;touch-action:manipulation;color:#fff}#hm[hidden],#hm [hidden]{display:none!important}
#hm .t{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#hm button,#hm a.b{min-height:46px;border-radius:14px;background:rgba(255,255,255,.12);color:#fff;font-size:15px;font-weight:600;padding:0 12px;display:grid;place-items:center;text-decoration:none}#hm .t [aria-pressed=true],#hm .w{background:#fff;color:#1a0a0d}
#hm .r{display:flex;gap:8px;align-items:center}#hm .r>*{flex:1;min-width:0}#hm .n{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:4px}#hm .r .rm{flex:0 0 46px;font-size:20px;padding:0}
#hm label{display:grid;grid-template-columns:62px 1fr;align-items:center;gap:10px;font-size:14px}#hm input[type=range]{width:100%;height:34px;accent-color:#fff}#hm input[type=password]{width:100%;min-height:46px;border-radius:14px;border:0;padding:0 14px;font-size:16px;background:rgba(255,255,255,.14);color:#fff}
#hm .s{font-size:13px;line-height:1.4;color:rgba(255,255,255,.75);padding:0 4px}#hm .s:empty{display:none}#hm :disabled{opacity:.45}`;
let box = null, at = 0, host = null, busy = false; const $ = s => box.querySelector(s), tell = t => { $('.s').textContent = t || ''; };
function build(ui) {
  document.head.appendChild(document.createElement('style')).textContent = CSS; box = document.createElement('div'); box.id = 'hm'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Animations');
  box.innerHTML = `<div class="t">${SLOTS.map((s, i) => `<button type="button" data-i="${i}">${s.toUpperCase()}</button>`).join('')}</div><div class="r"><span class="n" data-noi18n></span><button type="button" class="rm" aria-label="Take it out">×</button><button type="button" class="up">Upload FBX</button></div><input type="file" hidden>
<div class="fit">${[['up', 'Height', -40, 40], ['turn', 'Turn', -180, 180], ['along', 'Place', -60, 60]].map(([k, n, a, b]) => `<label>${n}<input type="range" data-k="${k}" min="${a}" max="${b}" step="1"></label>`).join('')}</div>
<div class="k" hidden><div class="s2 s">To save into the app, GitHub needs a key. Make one, choose only the companion repository, and paste it here. It stays on this phone.</div><div class="r" style="margin-top:10px"><a class="b" href="${key.url}" target="_blank" rel="noopener">Make a key</a><button type="button" class="ks">Use key</button></div><input type="password" style="margin-top:8px" placeholder="Paste the key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"></div>
<div class="r"><button type="button" class="play">Play</button><button type="button" class="w save">Save to app</button></div><div class="s st" role="status"></div>`;
  ui.append(box); box.addEventListener('pointerdown', e => e.stopPropagation()); const file = $('input[type=file]');
  for (const b of box.querySelectorAll('[data-i]')) b.onclick = () => pick(+b.dataset.i); $('.up').onclick = () => file.click();   // no `accept`: iPhones grey out .fbx with it
  file.onchange = async () => { const f = file.files[0]; file.value = ''; if (!f || busy) return; busy = true; draw(); say('Reading ' + f.name + '…'); const i = at; try { const n = await add(i, f); busy = false; pick(i); say(n); } catch (e) { busy = false; draw(); say(e?.friendly ? e.message : 'The movement in this file could not be read.'); } };
  $('.rm').onclick = async () => { if (busy) return; await drop(at); pick(at); };
  for (const r of box.querySelectorAll('[data-k]')) { r.oninput = () => { const m = list[at]?.m; if (!m) return; m.place[r.dataset.k] = +r.value; host.refresh(at); }; r.onchange = () => { const l = list[at]; if (!l) return; l.trial = true; l.saved = 0; keep(at).catch(() => { }); draw(); }; }
  $('.play').onclick = () => { if (!busy) { box.hidden = true; host.done(); } }; $('.save').onclick = send;
  $('.ks').onclick = async () => { const i = $('input[type=password]'), k = i.value.trim(); if (!key.looks(k)) return say('That does not look like a GitHub key. It starts with github_pat_.'); await key.set(k); i.value = ''; $('.k').hidden = true; send(); };
}
const say = t => { $('.st').textContent = t || ''; };
function draw() {
  const l = list[at]; for (const b of box.querySelectorAll('[data-i]')) b.setAttribute('aria-pressed', String(+b.dataset.i === at)); $('.n').textContent = l ? l.m.name : 'Placeholder'; $('.rm').hidden = !l?.trial; $('.fit').hidden = !l; if (l) for (const r of box.querySelectorAll('[data-k]')) r.value = l.m.place[r.dataset.k] || 0;
  $('.save').disabled = busy || !list.some(x => x?.trial && !x.saved); $('.up').disabled = busy;
}
function pick(i) { at = i; host.slot(i); draw(); say(''); }
async function send() {
  if (busy) return; const k = await key.get(); if (!k) { $('.k').hidden = false; return say(''); } busy = true; draw(); say('Saving…');
  try { await save(k); busy = false; draw(); say('Saved. It is in the app in one or two minutes.'); } catch (e) { busy = false; draw(); if (e?.key) { await key.set(''); $('.k').hidden = false; } say(e?.friendly ? e.message : 'No connection to GitHub. Try again.'); }
}
export function open(h) { host = h; if (!box) build(h.ui); else if (box.parentNode !== h.ui) h.ui.append(box); box.hidden = false; $('.k').hidden = true; pick(at); }
export function close() { if (box) box.hidden = true; }
