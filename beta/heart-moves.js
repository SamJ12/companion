// V6.38.0 Own Moves: Sam's own animations for Heartbeat (heartbeat.js), without a programmer in between.
//   try    an FBX is read by the app's own reader (fbx-motion.js) and plays at once on whoever lies there, in A1, A2, A3 or A4. It stays on this phone
//   fit    where and how the body lies, because no two recordings lie the same way
//   save   one tap writes it into the app itself: beta/scenes/heart/a1.json (a2, a3, a4) and index.json, as one commit on `main`. The website has it a
//          minute or two later, for everyone, and no version has to change: index.json is asked for fresh, and names the file's stamp
// Which one plays: the one on trial on this phone, else the one in the app, else the placeholder in heartbeat.js.
// V6.39.0 Own Camera: for each stage also a view, a1v.json: where the character lies (cm and degrees, round the hips) and where the camera stands: what
// it looks at, from which side, how far, in hip heights, so the same picture fits a tall and a small character. No camera: the scripted one of the game.
// Saving needs a GitHub key with Contents "Read and write" for this one repository. It stays in the app's database on this phone and goes to
// api.github.com only. If somebody else saved meanwhile, main is read again and the commit is made anew; nothing is ever forced.
import { records } from './storage.js?v=535';
import { readFbx, titleOf } from './fbx-motion.js?v=6290';
export const SLOTS = ['a1', 'a2', 'a3', 'a4'];
const API = 'https://api.github.com/repos/SamJ12/companion', BRANCH = 'main', KEYDB = 'settings/heartkey', PI = Math.PI;
const oops = m => Object.assign(Error(m), { friendly: true }), i4 = x => Math.round(x * 1e4);

// ---------- One movement: frames of whole numbers (/ 1e4), as in the other scenes. q: four per bone and frame, p: her hips in hip heights
export function pack(clip, name) {
  const t = clip.tracks[0].t, n = t.length, q = {}; let p = null; for (const k of clip.tracks) { if (k.t.length !== n) throw oops('The movement in this file could not be read.'); if (k.p === 'q') q[k.b] = k.v.map(i4); else if (k.b === 'hips') p = k.v.map(i4); }
  return { v: 1, name, fps: Math.round((n - 1) / t[n - 1] * 1e3) / 1e3, n, p, q };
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

// ---------- A view
const PLACE = { up: 60, side: 80, along: 100, turn: 180, tilt: 180, roll: 180 }, RAD = PI / 180, lim = (x, a, b) => Math.min(b, Math.max(a, +x || 0));
export const plain = () => ({ place: { up: 0, side: 0, along: 0, turn: 0, tilt: 0, roll: 0 }, cam: null });
export const tame = c => { c.t = [0, 1, 2].map(i => lim(c.t[i], -3, 3)); c.yaw = ((+c.yaw || 0) + 540) % 360 - 180; c.pitch = lim(c.pitch, 6, 88); c.dist = lim(c.dist, .3, 6); c.fov = lim(c.fov, 18, 90); c.roll = lim(c.roll, -180, 180); return c; };
export function cleanView(o) { const v = plain(); for (const k in PLACE) v.place[k] = lim(o?.place?.[k], -PLACE[k], PLACE[k]); if (Array.isArray(o?.cam?.t) && o.cam.dist > 0) v.cam = tame({ ...o.cam, t: [...o.cam.t] }); return v; }
// o: the point on the mattress everything is measured from; u: her hip height
export function eyeOf(c, o, u) { const y = c.yaw * RAD, p = c.pitch * RAD, look = c.t.map((x, i) => o[i] + x * u), d = c.dist * u; return { look, eye: [look[0] + Math.sin(y) * Math.cos(p) * d, look[1] + Math.sin(p) * d, look[2] + Math.cos(y) * Math.cos(p) * d] }; }
export function camOf(eye, look, fov, roll, o, u) { const d = eye.map((x, i) => x - look[i]), n = Math.hypot(...d); return tame({ t: look.map((x, i) => (x - o[i]) / u), yaw: Math.atan2(d[0], d[2]) / RAD, pitch: Math.asin(d[1] / n) / RAD, dist: n / u, fov, roll }); }
export const turnCam = (c, dx, dy) => { c.yaw -= dx * .35; c.pitch += dy * .3; return tame(c); };
export function moveCam(c, dx, dy, high) {   // what you touch stays under your fingers
  const y = c.yaw * RAD, p = c.pitch * RAD, r = c.roll * RAD, k = 2 * c.dist * Math.tan(c.fov * RAD / 2) / high, a = dx * Math.cos(r) + dy * Math.sin(r), b = -dx * Math.sin(r) + dy * Math.cos(r);
  c.t[0] += (-Math.cos(y) * a - Math.sin(y) * Math.sin(p) * b) * k; c.t[1] += Math.cos(p) * b * k; c.t[2] += (Math.sin(y) * a - Math.cos(y) * Math.sin(p) * b) * k; return tame(c);
}

// ---------- What there is
const put = (k, v) => records('readwrite', s => v === undefined ? s.delete(k) : s.put(v, k)), get = k => records('readonly', s => s.get(k)).catch(() => null);
let list = null, seen = null, index = {}, loading = null, home = 'heart';
// V6.39.12: every level of Heartbeat has its own four animations, places and cameras, in its own folder: beta/scenes/heart, heart2, ...
export function level(n) { const h = n > 1 ? 'heart' + n : 'heart'; if (h === home) return; home = h; list = seen = loading = null; index = {}; }
async function one(name, ok) {   // the one on this phone, unless what was saved from here has arrived in the app
  const own = await get(home + '/' + name); if (own && !(own.saved && index[name] >= own.saved) && ok(own.m)) return { m: own.m, trial: true, saved: own.saved || 0 };
  if (own) put(home + '/' + name).catch(() => { }); if (!index[name]) return null;
  try { const r = await fetch(new URL('./scenes/' + home + '/' + name + '.json?v=' + index[name], import.meta.url)), m = r.ok && await r.json(); return ok(m) ? { m, trial: false, saved: index[name] } : null; } catch { return null; }
}
export function load() {   // -> for every slot { m, trial, saved } or null
  const h = home; return loading ||= (async () => {
    let ix = {}; try { const r = await fetch(new URL('./scenes/' + h + '/index.json', import.meta.url), { cache: 'no-cache' }); if (r.ok) ix = await r.json(); } catch { }
    if (h !== home) return load(); index = ix; const [l, e] = await Promise.all([Promise.all(SLOTS.map(s => one(s, sound))), Promise.all(SLOTS.map(s => one(s + 'v', m => !!m?.place)))]);
    if (h !== home) return load(); list = l; seen = e; seen = seen.map((x, i) => x ? { ...x, m: cleanView(x.m) } : { m: cleanView({ place: list[i]?.m.place }), trial: false, saved: 0 }); return list;
  })();
}
export const views = () => seen.map(x => x.m);
export async function add(i, file) {
  const { clip, cut } = await readFbx(file, 'heart'), m = pack(clip, titleOf(file.name)); if (!sound(m)) throw oops('The movement in this file could not be read.');
  list[i] = { m, trial: true, saved: 0 }; if (!link.body) Object.assign(seen[i].m.place, plain().place); let kept = true; try { await keep(i); await keepView(i); } catch { kept = false; } return !kept ? 'No space left to keep it on this phone.' : cut ? 'It is long: the first 59 seconds are used.' : '';
}
const keep = i => put(home + '/' + SLOTS[i], { m: list[i].m, saved: list[i].saved }), holdView = i => put(home + '/' + SLOTS[i] + 'v', { m: seen[i].m, saved: seen[i].saved });
export const keepView = i => { seen[i].trial = true; seen[i].saved = 0; return holdView(i); };
export async function drop(i) { await put(home + '/' + SLOTS[i]); list[i] = await one(SLOTS[i], sound); }
const fresh = a => a.map((x, i) => x?.trial && !x.saved ? i : -1).filter(i => i >= 0);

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
  const h = home, DIR = 'beta/scenes/' + h + '/', list_ = list, seen_ = seen, stamp = Date.now(), files = {}, mine = fresh(list), eyes = fresh(seen); if (!mine.length && !eyes.length) throw oops('Everything is saved already.');
  const r = await fetch(`${API}/contents/${DIR}index.json?ref=${BRANCH}`, { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw+json', Authorization: 'Bearer ' + token } }); if (r.status === 401) throw Object.assign(oops('GitHub says this key is wrong or expired.'), { key: true }); if (!r.ok) throw oops('GitHub could not be read. Try again.');
  const now = await r.json(); for (const [which, a, end] of [[mine, list_, ''], [eyes, seen_, 'v']]) for (const i of which) { now[SLOTS[i] + end] = stamp; files[DIR + SLOTS[i] + end + '.json'] = JSON.stringify(a[i].m); } files[DIR + 'index.json'] = JSON.stringify(now) + '\n';
  await push(files, token, 'Heartbeat' + h.replace('heart', h === 'heart' ? '' : ' ') + ' from the app: ' + [...mine.map(i => SLOTS[i].toUpperCase() + ' ' + list_[i].m.name), ...eyes.map(i => SLOTS[i].toUpperCase() + ' place and camera')].join(', '));
  if (h !== home) return; for (const i of mine) { list[i].saved = stamp; keep(i).catch(() => { }); } for (const i of eyes) { seen[i].saved = stamp; holdView(i).catch(() => { }); }
}

// ---------- The tools. V6.39.1 Clear View: they lie round the picture, not over it: the stages on top, below one slider for the one thing you are
// changing, and a thin bar. The chain beside the stages: linked, what you change in one is changed in all four, only that one thing, so what
// already differs stays different. It is remembered, for the character (linked at first) and for the camera (not) apart. While a finger moves something, all the rest is gone. What is rarely needed waits behind "More". host, from heartbeat.js: { ui, slot(i), mode(m), swing(), work(): the camera of 'body', here(): the picture as a camera, done() }
const CSS = `#hm{position:absolute;inset:0;pointer-events:none;color:#fff;font-size:14px}#hm[hidden],#hm [hidden]{display:none!important}#hm>*{pointer-events:auto;transition:opacity .16s}#hm.away>*,#hm.slide>:not(.low),#hm.slide .low>:not(.one){opacity:0}#hm .low>*{transition:opacity .16s}
#hm button,#hm a.b{border:0;box-shadow:none;min-height:44px;border-radius:22px;background:rgba(20,8,11,.55);color:#fff;font-size:14px;font-weight:600;padding:0 13px;display:grid;place-items:center;text-decoration:none;white-space:nowrap}#hm [aria-pressed=true],#hm .w{background:#fff;color:#1a0a0d}#hm :disabled{opacity:.45}
#hm .t{position:absolute;left:12px;top:calc(var(--st) + 12px);display:flex;gap:6px}#hm .t button{width:46px;padding:0}#hm .t.all [data-i][aria-pressed=false]{background:rgba(255,255,255,.34)}#hm .t svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#hm .low{position:absolute;left:0;right:0;bottom:calc(var(--sb) + 8px);max-width:480px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr);gap:6px;pointer-events:none}#hm .low>*{pointer-events:auto}
#hm .tools{display:flex;gap:6px;overflow-x:auto;padding:0 12px;scrollbar-width:none;touch-action:pan-x}#hm .tools::-webkit-scrollbar{display:none}#hm .tools button{flex:none;min-height:40px}
#hm .one{display:grid;grid-template-columns:44px minmax(0,1fr) 44px 52px;align-items:center;gap:6px;padding:0 12px}#hm .one button{padding:0;font-size:22px;font-weight:400}#hm .one output{font-size:15px;font-weight:600;text-align:right;font-variant-numeric:tabular-nums;text-shadow:0 1px 6px #000}#hm .one input{width:100%;height:44px;margin:0;accent-color:#fff}
#hm .act{display:flex;gap:6px;padding:0 12px}#hm .act button{flex:1 1 auto;padding:0 8px}
#hm .more{margin:0 12px;padding:12px;border-radius:24px;background:rgba(20,8,11,.88);display:grid;gap:8px}#hm .more button,#hm .more a.b{background:rgba(255,255,255,.13)}#hm .r{display:flex;gap:8px;align-items:center}#hm .r>*{flex:1;min-width:0}#hm .n{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:4px}#hm .r .rm{flex:0 0 44px;font-size:20px;padding:0}
#hm input[type=password]{width:100%;min-height:46px;border-radius:14px;border:0;padding:0 14px;font-size:16px;background:rgba(255,255,255,.14);color:#fff}#hm .s{font-size:13px;line-height:1.4;padding:0 16px;text-shadow:0 1px 6px #000}#hm .s:empty{display:none}#hmpad{position:absolute;inset:0;pointer-events:auto;touch-action:none}#hmpad[hidden]{display:none}`;
const TOOLS = { body: [['up', 'Up, down', 60, ' cm'], ['side', 'Left, right', 80, ' cm'], ['along', 'Along the bed', 100, ' cm'], ['turn', 'Turn', 180, '°'], ['tilt', 'Tilt', 180, '°'], ['roll', 'Roll', 180, '°']], cam: [['fov', 'Lens', 90, '°', 18], ['roll', 'Tilt', 180, '°']] }, tool = { body: 'up', cam: 'fov' };
let box = null, pad = null, tab = 'body', at = 0, host = null, busy = false; const $ = s => box.querySelector(s);
function build(ui) {
  document.head.appendChild(document.createElement('style')).textContent = CSS; box = document.createElement('div'); box.id = 'hm'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Animations');
  box.innerHTML = `<div class="t">${SLOTS.map((s, i) => `<button type="button" data-i="${i}">${s.toUpperCase()}</button>`).join('')}<button type="button" class="link" aria-label="Change all four together"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.500a4.500 4.500 0 0 0 6.600.4l2.600-2.600a4.500 4.500 0 0 0-6.400-6.400L11.500 6.200"/><path d="M14 10.500a4.500 4.500 0 0 0-6.600-.4l-2.600 2.600a4.500 4.500 0 0 0 6.400 6.400l1.300-1.300"/></svg></button></div><input type="file" hidden><div class="low">
<div class="more" hidden><div class="r"><span class="n" data-noi18n></span><button type="button" class="rm" aria-label="Take it out">×</button><button type="button" class="up">Upload FBX</button></div><div class="r"><button type="button" class="re2">Reset</button><button type="button" class="all">Use for all four</button></div>
<div class="k" hidden><div class="s" style="padding:4px">To save into the app, GitHub needs a key. Make one, choose only the companion repository, and paste it here. It stays on this phone.</div><div class="r" style="margin:8px 0"><a class="b" href="${key.url}" target="_blank" rel="noopener">Make a key</a><button type="button" class="ks">Use key</button></div><input type="password" placeholder="Paste the key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"></div></div>
<div class="s st" role="status"></div><div class="tools"></div><div class="one"><button type="button" data-by="-1" aria-label="Less">−</button><input type="range" step="1"><button type="button" data-by="1" aria-label="More">+</button><output></output></div>
<div class="act"><button type="button" data-tab="body">Character</button><button type="button" data-tab="cam">Camera</button><button type="button" class="mo" aria-expanded="false">More</button><button type="button" class="play">Play</button><button type="button" class="w save">Save</button></div></div>`;
  pad = document.createElement('div'); pad.id = 'hmpad'; ui.append(pad, box); fingers(); box.addEventListener('pointerdown', e => e.stopPropagation()); const file = $('input[type=file]');
  for (const b of box.querySelectorAll('[data-i]')) b.onclick = () => pick(+b.dataset.i); $('.up').onclick = () => file.click();   // no `accept`: iPhones grey out .fbx with it
  file.onchange = async () => { const f = file.files[0]; file.value = ''; if (!f || busy) return; busy = true; draw(); say('Reading ' + f.name + '…'); const i = at; try { const n = await add(i, f); busy = false; pick(i); say(n); } catch (e) { busy = false; draw(); say(e?.friendly ? e.message : 'The movement in this file could not be read.'); } };
  $('.rm').onclick = async () => { if (busy) return; await drop(at); pick(at); };
  for (const b of box.querySelectorAll('[data-tab]')) b.onclick = () => { if (tab === b.dataset.tab) return; tab = b.dataset.tab; host.mode(tab); $('.tools').textContent = ''; draw(); brief(tab === 'cam' ? 'One finger turns the camera, two move it and zoom.' : ''); };
  for (const k in link) get('settings/heartlink_' + k).then(x => { if (typeof x === 'boolean') { link[k] = x; draw(); } });
  $('.link').onclick = () => { link[tab] = !link[tab]; put('settings/heartlink_' + tab, link[tab]).catch(() => { }); draw(); brief(link[tab] ? 'All four change together.' : 'Only ' + SLOTS[at].toUpperCase() + ' changes.'); };
  const range = $('.one input'), set = x => { const t = now(); x = Math.min(+range.max, Math.max(+range.min, x)); if (tab === 'cam') mine()[t[0]] = x; else for (const i of all()) seen[i].m.place[t[0]] = x; show(); };
  range.oninput = () => { box.classList.add('slide'); set(+range.value); }; range.onchange = () => { box.classList.remove('slide'); kept(); }; for (const n of ['pointerup', 'pointercancel', 'touchend', 'blur']) range.addEventListener(n, () => box.classList.remove('slide'));
  for (const b of box.querySelectorAll('[data-by]')) b.onclick = () => { set(Math.round(+range.value) + +b.dataset.by); kept(); };
  $('.mo').onclick = () => more($('.more').hidden);
  $('.re2').onclick = () => { host.swing(); for (const i of all()) if (tab === 'cam') seen[i].m.cam = null; else Object.assign(seen[i].m.place, plain().place); kept(); };
  $('.all').onclick = () => { const v = seen[at].m; SLOTS.forEach((s, i) => { if (i === at) return; if (tab === 'cam') seen[i].m.cam = v.cam && { ...v.cam, t: [...v.cam.t] }; else Object.assign(seen[i].m.place, v.place); keepView(i).catch(() => { }); }); kept(); say(tab === 'cam' ? 'All four have this camera now.' : 'All four lie like this now.'); };
  $('.play').onclick = () => { if (!busy) { more(false); box.hidden = pad.hidden = true; host.done(); } }; $('.save').onclick = send;
  $('.ks').onclick = async () => { const i = $('input[type=password]'), k = i.value.trim(); if (!key.looks(k)) return say('That does not look like a GitHub key. It starts with github_pat_.'); await key.set(k); i.value = ''; $('.k').hidden = true; more(false); send(); };
}
let hush = 0; const link = { body: true, cam: false }, all = () => link[tab] ? SLOTS.map((s, i) => i) : [at];   // which stages a change goes to
const brief = t => { say(t); clearTimeout(hush); hush = setTimeout(() => say(''), 3500); };
const now = () => TOOLS[tab].find(t => t[0] === tool[tab]), more = on => { $('.more').hidden = !on; $('.mo').setAttribute('aria-expanded', String(on)); if (!on) $('.k').hidden = true; };
function show() { const [k, n, big, unit, small = -big] = now(), v = seen[at].m, x = Math.round(tab === 'body' ? v.place[k] : v.cam ? v.cam[k] : k === 'fov' ? 47 : 0), r = $('.one input'); r.min = small; r.max = big; r.value = x; r.setAttribute('aria-label', n); $('.one output').textContent = x + unit; }
// what was changed is kept on this phone; a linked camera goes to the others now, as a copy
function kept() { const c = seen[at].m.cam; for (const i of all()) { if (tab === 'cam' && i !== at) seen[i].m.cam = c && { ...c, t: [...c.t] }; keepView(i).catch(() => say('No space left to keep it on this phone.')); } draw(); }
const mine = () => tab === 'body' ? host.work() : seen[at].m.cam ||= host.here();   // the first touch takes the picture that is there
// one finger turns the camera round the character, two move it and zoom. The tools are gone meanwhile
function fingers() {
  const f = new Map(); let high = 800, moved = false; const mid = () => { const p = [...f.values()].slice(0, 2); return p.length < 2 ? null : { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2, d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1 }; };
  pad.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); more(false); try { pad.setPointerCapture(e.pointerId); } catch { } if (!f.size) { high = innerHeight; moved = false; } f.set(e.pointerId, { x: e.clientX, y: e.clientY }); });
  pad.addEventListener('pointermove', e => {
    const p = f.get(e.pointerId); if (!p || !host) return; if (!moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 4) return; if (!moved) { moved = true; box.classList.add('away'); } const c = mine(), a = mid(), dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (!a) turnCam(c, dx, dy); else { const b = mid(); c.dist *= a.d / b.d; moveCam(c, b.x - a.x, b.y - a.y, high); }
  });
  const up = e => { if (!f.delete(e.pointerId) || f.size) return; box.classList.remove('away'); if (moved && tab === 'cam') kept(); }; pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
}
const say = t => { $('.st').textContent = t || ''; };
function draw() {
  const l = list[at]; for (const b of box.querySelectorAll('[data-i]')) b.setAttribute('aria-pressed', String(+b.dataset.i === at)); for (const b of box.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', String(b.dataset.tab === tab));
  $('.t').classList.toggle('all', link[tab]); $('.link').setAttribute('aria-pressed', String(link[tab])); $('.n').textContent = l ? l.m.name : 'Placeholder'; $('.rm').hidden = !l?.trial;
  const row = $('.tools'); if (!row.childElementCount) for (const [k, n] of TOOLS[tab]) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = n; b.onclick = () => { tool[tab] = k; draw(); }; row.append(b); } for (const b of row.children) b.setAttribute('aria-pressed', String(b.dataset.k === tool[tab])); show();
  $('.save').disabled = busy || !(fresh(list).length || fresh(seen).length); $('.up').disabled = busy;
}
function pick(i) { at = i; host.slot(i); draw(); say(''); }
async function send() {
  if (busy) return; const k = await key.get(); if (!k) { more(true); $('.k').hidden = false; return say(''); } busy = true; draw(); say('Saving…');
  try { await save(k); busy = false; draw(); say('Saved. It is in the app in one or two minutes.'); } catch (e) { busy = false; draw(); if (e?.key) { await key.set(''); more(true); $('.k').hidden = false; } say(e?.friendly ? e.message : 'No connection to GitHub. Try again.'); }
}
export function open(h) { host = h; if (!box) build(h.ui); else if (box.parentNode !== h.ui) h.ui.append(pad, box); box.hidden = pad.hidden = false; box.classList.remove('away', 'slide'); more(false); host.mode(tab); pick(at); }
export function close() { if (box) box.hidden = pad.hidden = true; }
