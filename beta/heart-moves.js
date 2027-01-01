// V6.38.0 Own Moves: Sam's own animations for Heartbeat (heartbeat.js), without a programmer in between.
//   try    an FBX is read by the app's own reader (fbx-motion.js) and plays at once on whoever lies there, in A1, A2, A3 or A4. It stays on this phone
//   fit    where and how the body lies, because no two recordings lie the same way
//   save   one tap writes it into the app itself: beta/scenes/heart/a1.json (a2, a3, a4) and index.json, as one commit on `main`. The website has it a
//          minute or two later, for everyone, and no version has to change: index.json is asked for fresh, and names the file's stamp
// Which one plays: the one on trial on this phone, else the one in the app, else the placeholder in heartbeat.js.
// V6.39.0 Own Camera: for each stage also a view, a1v.json: where the character lies (cm and degrees, round the hips) and where the camera stands: what
// it looks at, from which side, how far, in hip heights, so the same picture fits a tall and a small character. No camera: the scripted one of the game.
// V6.40.0 Movie Hit: also the splashes, a4s.json (heart-splash.js). V6.40.3: only A4 has them, so the tab goes there by itself. In the tab Splash a tap on the body says where it hits, a finger on the
// ball where it is thrown from. It plays again and again meanwhile. "Send to code" asks once more, then commits only the splashes.
// V6.42.0 Her Lines: for each stage also what is said there, a1t.json (heart-lines.js), in the tab Speech.
// Saving needs a GitHub key with Contents "Read and write" for this one repository. It stays in the app's database on this phone and goes to
// api.github.com only. If somebody else saved meanwhile, main is read again and the commit is made anew; nothing is ever forced.
import { records } from './storage.js?v=535';
import { COLORS, MAX, TOOLS as SPLASH, clean as cleanSplash, movieHit, read as readS, write as writeS, shown } from './heart-splash.js?v=6405';
import { clean as cleanLines, LONG, MOST } from './heart-lines.js?v=6420';
import { clean as cleanFace, cleanOwn, controls, faceOf, FACES, LEAST, MANY, MOST as FULL, NAME, none, tidy } from './heart-faces.js?v=6660';
import { snapshot } from './performance.js?v=6450';   // V6.45.0 Face Maker: his own faces, faces.json   // V6.44.0: a1f.json, the tab Face, Heartbeat 3 only
import { readFbx, titleOf } from './fbx-motion.js?v=6290';
import * as scenes from './heart-scenes.js?v=6670';   // V6.67.0: which Heartbeats there are; remove() below takes a whole one out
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
export function ready(m, stand) {   // stand (V6.49.0, the NPC): recorded standing, he stays standing
  const T = (m.n - 1) / m.fps, e = (m.n - 1) * 4; let gap = 0; for (const a of Object.values(m.q)) { let d = 0; for (let k = 0; k < 4; k++) d += a[k] * a[e + k]; gap = Math.max(gap, 2 * Math.acos(Math.min(1, Math.abs(d) / 1e8))); }
  gap = Math.max(gap, 3 * Math.hypot(...[0, 1, 2].map(k => (m.p[k] - m.p[(m.n - 1) * 3 + k]) / 1e4))); const seam = gap < .06 ? 0 : Math.min(.5, T * .25);
  let x = 0, y = 0, z = 0, mx = 0, mz = 0; const h = m.q.hips; for (let i = 0; i < m.n; i++) { const [a, b, c, w] = [0, 1, 2, 3].map(k => h[i * 4 + k] / 1e4); x += 2 * (a * b - c * w); y += 1 - 2 * (a * a + c * c); z += 2 * (b * c + a * w); mx += m.p[i * 3] / 1e4; mz += m.p[i * 3 + 2] / 1e4; }
  const upright = y / m.n > .6; if (upright && stand) return { ...m, len: T - seam, seam, upright: false, yaw: 0, mx: mx / m.n, mz: mz / m.n }; if (upright) { z = -1; x = 0; }   // recorded standing: she is laid down first
  return { ...m, len: T - seam, seam, upright, yaw: Math.atan2(x, z) + PI, mx: mx / m.n, mz: mz / m.n };   // yaw: the turn (backwards) that brings her head to the pillow side, -z
}

// ---------- A view
const PLACE = { up: 60, side: 80, along: 100, turn: 180, tilt: 180, roll: 180 }, WIDE = { ...PLACE, up: 150, side: 250, along: 250 },   // WIDE: the NPC, who may also stand beside the bed
  RAD = PI / 180, lim = (x, a, b) => Math.min(b, Math.max(a, +x || 0));
export const plain = () => ({ place: { up: 0, side: 0, along: 0, turn: 0, tilt: 0, roll: 0 }, cam: null, jolt: 100 });   // V6.46.0 jolt: how much of the bounce a good tap gives, percent
export const tame = c => { c.t = [0, 1, 2].map(i => lim(c.t[i], -3, 3)); c.yaw = ((+c.yaw || 0) + 540) % 360 - 180; c.pitch = lim(c.pitch, 6, 88); c.dist = lim(c.dist, .3, 6); c.fov = lim(c.fov, 18, 90); c.roll = lim(c.roll, -180, 180); return c; };
export function cleanView(o, far = PLACE) { const v = plain(); for (const k in far) v.place[k] = lim(o?.place?.[k], -far[k], far[k]); if (Number.isFinite(o?.jolt)) v.jolt = lim(o.jolt, 0, 100); if (Array.isArray(o?.cam?.t) && o.cam.dist > 0) v.cam = tame({ ...o.cam, t: [...o.cam.t] }); return v; }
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
// V6.49.0 NPC: b1.json and b1v.json are his, as a1 and a1v are the main character's. Who he is (`npc`) stays on this phone, because the models do
const SIDE = ['b1', 'b2', 'b3', 'b4'], beside = () => { const v = plain(); v.place.side = 55; return v; }; let him = { list: [], seen: [], id: '' }, cast = 'main'; const npcOn = () => cast === 'npc', L = () => npcOn() ? him.list : list, E = () => npcOn() ? him.seen : seen, slot = i => (npcOn() ? SIDE : SLOTS)[i];
export const npc = () => ({ id: him.id, list: him.list, places: him.seen.map(x => x.m.place) });
let list = null, seen = null, drops = null, talk = null, looks = null, album = null, index = {}, loading = null, home = 'heart';
// V6.39.12: every level of Heartbeat has its own four animations, places and cameras, in its own folder: beta/scenes/heart, heart2, ...
export function level(n) { const h = scenes.folder(n); if (h === home) return; home = h; list = seen = drops = talk = looks = album = loading = null; index = {}; him = { list: [], seen: [], id: '' }; }
async function one(name, ok) {   // the one on this phone, unless what was saved from here has arrived in the app
  const own = await get(home + '/' + name); if (own && !(own.saved && index[name] >= own.saved) && ok(own.m)) return { m: own.m, trial: true, saved: own.saved || 0 };
  if (own) put(home + '/' + name).catch(() => { }); if (!index[name]) return null;
  try { const r = await fetch(new URL('./scenes/' + home + '/' + name + '.json?v=' + index[name], import.meta.url)), m = r.ok && await r.json(); return ok(m) ? { m, trial: false, saved: index[name] } : null; } catch { return null; }
}
export function load() {   // -> for every slot { m, trial, saved } or null
  const h = home; return loading ||= (async () => {
    let ix = {}; try { const r = await fetch(new URL('./scenes/' + h + '/index.json', import.meta.url), { cache: 'no-cache' }); if (r.ok) ix = await r.json(); } catch { }
    if (h !== home) return load(); index = ix; const [l, e, d, k, g, o, hl, he, hi] = await Promise.all([Promise.all(SLOTS.map(s => one(s, sound))), Promise.all(SLOTS.map(s => one(s + 'v', m => !!m?.place))), Promise.all(SLOTS.map(s => one(s + 's', Array.isArray))), Promise.all(SLOTS.map(s => one(s + 't', Array.isArray))), Promise.all(SLOTS.map(s => faced() ? one(s + 'f', m => typeof m?.key === 'string') : null)), faced() ? one('faces', Array.isArray) : null, Promise.all(SIDE.map(s => one(s, sound))), Promise.all(SIDE.map(s => one(s + 'v', m => !!m?.place))), get(h + '/npc')]);
    if (h !== home) return load(); him = { list: hl, seen: he.map(x => x ? { ...x, m: cleanView(x.m, WIDE) } : { m: beside(), trial: false, saved: 0 }), id: typeof hi === 'string' ? hi : '' }; list = l; seen = e; album = o ? { ...o, m: cleanOwn(o.m) } : { m: [], trial: false, saved: 0 }; looks = g.map(x => x ? { ...x, m: cleanFace(x.m, album.m) } : { m: none(), trial: false, saved: 0 }); talk = k.map(x => x ? { ...x, m: cleanLines(x.m) } : { m: [], trial: false, saved: 0 }); drops = d.map(x => x ? { ...x, m: cleanSplash(x.m) } : { m: [], trial: false, saved: 0 }); seen = seen.map((x, i) => x ? { ...x, m: cleanView(x.m) } : { m: cleanView({ place: list[i]?.m.place }), trial: false, saved: 0 }); return list;
  })();
}
const faced = () => scenes.number(home) > 2, holdFace = i => put(home + '/' + SLOTS[i] + 'f', { m: looks[i].m, saved: looks[i].saved }), keepFace = i => { looks[i].trial = true; looks[i].saved = 0; return holdFace(i); };
const holdAlbum = () => put(home + '/faces', { m: album.m, saved: album.saved }), keepAlbum = () => { album.trial = true; album.saved = 0; return holdAlbum(); };
export const faces = () => looks.map(x => faceOf(x.m, album.m)), views = () => seen.map(x => x.m), splashes = () => drops.map(x => x.m), lines = () => talk.map(x => cleanLines(x.m));
const holdTalk = i => put(home + '/' + SLOTS[i] + 't', { m: cleanLines(talk[i].m), saved: talk[i].saved }), keepTalk = i => { talk[i].trial = true; talk[i].saved = 0; return holdTalk(i); };
const holdDrops = i => put(home + '/' + SLOTS[i] + 's', { m: drops[i].m, saved: drops[i].saved }), keepDrops = i => { drops[i].trial = true; drops[i].saved = 0; return holdDrops(i); };
export async function add(i, file) {
  const { clip, cut } = await readFbx(file, 'heart'), m = pack(clip, titleOf(file.name)); if (!sound(m)) throw oops('The movement in this file could not be read.');
  L()[i] = { m, trial: true, saved: 0 }; if (!link.body) Object.assign(E()[i].m.place, (npcOn() ? beside : plain)().place); let kept = true; try { await keep(i); await keepView(i); } catch { kept = false; } return !kept ? 'No space left to keep it on this phone.' : cut ? 'It is long: the first 59 seconds are used.' : '';
}
const keep = (i, l = L(), s = slot(i)) => put(home + '/' + s, { m: l[i].m, saved: l[i].saved }), holdView = (i, l = E(), s = slot(i)) => put(home + '/' + s + 'v', { m: l[i].m, saved: l[i].saved });
export const keepView = i => { E()[i].trial = true; E()[i].saved = 0; return holdView(i); };
export async function drop(i) { const l = L(), s = slot(i); await put(home + '/' + s); l[i] = await one(s, sound); }
const fresh = a => a.map((x, i) => x?.trial && !x.saved ? i : -1).filter(i => i >= 0);

// ---------- Into the app
export const key = { get: () => get(KEYDB), set: k => put(KEYDB, k || undefined), looks: k => /^(github_pat_|gh[a-z]_)\w{20,}$/.test(k), url: 'https://github.com/settings/personal-access-tokens/new?name=Companion+animations&description=Lets+Companion+save+animations&contents=write' };
export async function push(files, token, message, call = fetch) {   // files: { path: text }. One commit
  const api = async (path, body, method = body ? 'POST' : 'GET') => {
    const r = await call(API + path, { method, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, ...(body ? { body: JSON.stringify(body) } : {}) }); if (r.ok) return r.json();
    if (r.status === 401) throw Object.assign(oops('GitHub says this key is wrong or expired.'), { key: true }); if (r.status === 403 || r.status === 404) throw Object.assign(oops('This key may not write. It needs the companion repository, with Contents on "Read and write".'), { key: true });
    throw Object.assign(oops('GitHub did not accept it (' + r.status + '). Try again.'), { status: r.status });
  };
  const blobs = []; for (const [path, text] of Object.entries(files)) blobs.push(text === null ? { path, mode: '100644', type: 'blob', sha: null } : { path, mode: '100644', type: 'blob', sha: (await api('/git/blobs', { content: text, encoding: 'utf-8' })).sha });
  for (let go = 0; ; go++) {
    const parent = (await api('/git/ref/heads/' + BRANCH)).object.sha, base = (await api('/git/commits/' + parent)).tree.sha, tree = (await api('/git/trees', { base_tree: base, tree: blobs })).sha, commit = (await api('/git/commits', { message, tree, parents: [parent] })).sha;
    try { await api('/git/refs/heads/' + BRANCH, { sha: commit, force: false }, 'PATCH'); return commit; } catch (e) { if (go > 2 || ![409, 422].includes(e.status)) throw e; }   // main has moved on: once more, on top of it
  }
}
const fromHub = async (path, token) => { const r = await fetch(`${API}/contents/beta/scenes/${path}?ref=${BRANCH}`, { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw+json', Authorization: 'Bearer ' + token } }); if (r.status === 401) throw Object.assign(oops('GitHub says this key is wrong or expired.'), { key: true }); if (!r.ok && r.status !== 404) throw oops('GitHub could not be read. Try again.'); return r.ok ? r.json() : null; };
const BOOK = 'beta/scenes/hearts.json';
const NAMES = [...[...SLOTS, ...SIDE].flatMap(s => ['', 'v', 's', 't', 'f'].map(e => s + e)), 'faces'];
const wipe = n => records('readwrite', s => [...NAMES, 'npc'].map(k => s.delete(scenes.folder(n) + '/' + k)).at(-1)).catch(() => { });
// The whole scene as it is saved in the app, for both characters. What was changed on this phone and not saved is gone; who the NPC is stays. Everything is fetched first: without
// a connection nothing is lost. What was saved a moment ago, and the website doesn't have yet, is the app's version too, so it stays
export async function revert() {
  const h = home, at = f => new URL('./scenes/' + h + '/' + f, import.meta.url); let ix = {}; try { const r = await fetch(at('index.json'), { cache: 'no-cache' }); if (r.ok) ix = await r.json(); else if (r.status !== 404 || scenes.number(h) <= scenes.FIXED) throw 0; for (const ok of await Promise.all(Object.keys(ix).filter(n => NAMES.includes(n)).map(async n => { const r = await fetch(at(n + '.json?v=' + ix[n])); if (r.ok) await r.json(); return r.ok; }))) if (!ok) throw 0; } catch { throw oops('No connection to the app. Nothing was changed.'); }
  for (const n of NAMES) { const own = await get(h + '/' + n); if (own && !(own.saved && !(ix[n] >= own.saved))) await put(h + '/' + n); } if (h === home) loading = null;
}
const calm = () => { const b = $('.old'); delete b.dataset.sure; b.textContent = "Bring back the app's version"; };   // not asked yet
const changed = () => [list, seen, drops, talk, looks, [album], him.list, him.seen].some(a => fresh(a).length);
// Out of the app, for everyone, as one commit (the old files stay in GitHub's history). One that was never saved is only forgotten
export async function remove(n, token) {
  if (n <= scenes.FIXED) throw oops('This one stays.');
  if (!scenes.only(n)) {
    const h = scenes.folder(n), book = await fromHub('hearts.json', token); if (!book) throw oops('GitHub could not be read. Try again.'); const next = scenes.without(book, n);
    const old = await fromHub(h, token), files = { [BOOK]: JSON.stringify(next) + '\n' }; for (const f of old || []) if (f.type === 'file') files[f.path] = null; await push(files, token, scenes.title(n) + ' taken out from the app');
  }
  scenes.forget(n); await wipe(n); if (home === scenes.folder(n)) loading = null;
}
export async function save(token, only = '') {   // only: 'splash' or 'talk', else the animations and views
  const num = scenes.number(home), book0 = await fromHub('hearts.json', token), made = num > scenes.FIXED && !scenes.clean(book0).list.some(x => x.n === num); if (made) only = 'new';   // V6.67.0: a new scene goes into the app whole, and into the list
  const all_ = only === 'new', h = home, DIR = 'beta/scenes/' + h + '/', list_ = list, seen_ = seen, drops_ = drops, talk_ = talk, looks_ = looks, stamp = Date.now(), files = {}, some = !only || all_, mine = some ? fresh(list) : [], eyes = some ? fresh(seen) : [], blood = all_ || only === 'splash' ? fresh(drops) : [], said = all_ || only === 'talk' ? fresh(talk) : [], mimic = some ? fresh(looks) : [], book = album, mask = some && fresh([album]).length > 0, him_ = him, mineB = some ? fresh(him.list) : [], eyesB = some ? fresh(him.seen) : []; if (!mineB.length && !eyesB.length && !mine.length && !eyes.length && !mimic.length && !mask && !blood.length && !said.length) throw oops('Everything is saved already.');
  const now = await fromHub(h + '/index.json', token) || (made ? {} : null); if (!now) throw oops('GitHub could not be read. Try again.'); for (const [which, a, end, names = SLOTS] of [[mine, list_, ''], [eyes, seen_, 'v'], [blood, drops_, 's'], [said, talk_, 't'], [mimic, looks_, 'f'], [mineB, him_.list, '', SIDE], [eyesB, him_.seen, 'v', SIDE]]) for (const i of which) { now[names[i] + end] = stamp; files[DIR + names[i] + end + '.json'] = JSON.stringify(end === 't' ? cleanLines(a[i].m) : a[i].m); } if (mask) { now.faces = stamp; files[DIR + 'faces.json'] = JSON.stringify(book.m); } files[DIR + 'index.json'] = JSON.stringify(now) + '\n';
  const own = num > scenes.FIXED, was = own && book0 && scenes.clean(book0).list.find(x => x.n === num), entry = own && { n: num, like: (was || scenes.find(num))?.like || 1, done: SLOTS.every(s => now[s]) }; if (own && (made || was?.done !== entry.done)) files[BOOK] = JSON.stringify(scenes.withOne(book0, entry)) + '\n';
  await push(files, token, scenes.title(num) + (made ? ', new, from the app: ' : ' from the app: ') + [...mine.map(i => SLOTS[i].toUpperCase() + ' ' + list_[i].m.name), ...eyes.map(i => SLOTS[i].toUpperCase() + ' place and camera'), ...mineB.map(i => 'NPC ' + SLOTS[i].toUpperCase() + ' ' + him_.list[i].m.name), ...eyesB.map(i => 'NPC ' + SLOTS[i].toUpperCase() + ' place'), ...mimic.map(i => SLOTS[i].toUpperCase() + ' face'), ...(mask ? ['own faces'] : []), ...blood.map(i => SLOTS[i].toUpperCase() + ' splash'), ...said.map(i => SLOTS[i].toUpperCase() + ' lines')].join(', '));
  if (own) scenes.saved(entry); if (h !== home) return entry; if (mask) { album.saved = stamp; holdAlbum().catch(() => { }); } for (const [a, l, names, hold] of [[mine, list, SLOTS, keep], [eyes, seen, SLOTS, holdView], [mineB, him.list, SIDE, keep], [eyesB, him.seen, SIDE, holdView]]) for (const i of a) { l[i].saved = stamp; hold(i, l, names[i]).catch(() => { }); } for (const i of blood) { drops[i].saved = stamp; holdDrops(i).catch(() => { }); } for (const i of mimic) { looks[i].saved = stamp; holdFace(i).catch(() => { }); } for (const i of said) { talk[i].saved = stamp; holdTalk(i).catch(() => { }); }
  return entry;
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
#hm input[type=password]{width:100%;min-height:46px;border-radius:14px;border:0;padding:0 14px;font-size:16px;background:rgba(255,255,255,.14);color:#fff}#hm .s{font-size:13px;line-height:1.4;padding:0 16px;text-shadow:0 1px 6px #000}#hm .s:empty{display:none}#hm .num{position:absolute;left:12px;right:12px;top:calc(var(--st) + 66px);display:flex;gap:6px;pointer-events:none}#hm .num button{pointer-events:auto;flex:0 1 44px;min-width:0;padding:0}#hm .num .gap{flex:1}#hm .num i{width:22px;height:22px;border-radius:50%;display:block}#hm .parts{display:flex;padding:0 12px;gap:6px}#hm .parts button{flex:1;min-height:40px}#hm .go{display:flex;gap:6px;padding:0 12px}#hm .go button{flex:1}
#hm .act{flex-wrap:wrap}#hm .act [data-tab]{flex:1 1 22.5%}#hm:not(.wet):not(.talk) :is(.go),#hm.talk :is(.mo,.save,.tools,.one,.link){display:none}
#hm .talkbox{position:absolute;left:12px;right:12px;top:calc(var(--st) + 66px);max-height:min(44%,360px);max-width:480px;margin:0 auto;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;display:grid;gap:6px;padding:8px;border-radius:24px;background:rgba(20,8,11,.8)}#hm:not(.talk) .talkbox{display:none}#hm .talkbox div{display:grid;grid-template-columns:minmax(0,1fr) 44px 44px;gap:6px}#hm .talkbox button{padding:0;background:rgba(255,255,255,.13)}#hm .talkbox input{width:100%;min-height:44px;border:0;border-radius:14px;padding:0 14px;font:inherit;font-size:16px;background:rgba(255,255,255,.14);color:#fff;-webkit-user-select:text;user-select:text}#hm .talkbox input::placeholder{color:rgba(255,255,255,.6)}
#hm .sets{display:flex;gap:6px;overflow-x:auto;padding:0 12px;scrollbar-width:none;touch-action:pan-x}#hm .sets::-webkit-scrollbar{display:none}#hm .sets button{flex:1 0 auto;min-height:40px}#hm .mine,#hm .mk{display:flex;gap:6px;padding:0 12px}#hm :is(.mine,.mk) button{flex:1}#hm:not(.own) .mine,#hm:not(.make) :is(.mk,.sets,.fname),#hm.make :is(.t,.act,.more){display:none!important}
#hm .fname{position:absolute;left:12px;width:calc(100% - 100px);top:calc(var(--st) + 12px);min-height:44px;border:0;border-radius:22px;padding:0 16px;font:inherit;font-size:16px;background:rgba(20,8,11,.7);color:#fff;-webkit-user-select:text;user-select:text}#hm .fname::placeholder{color:rgba(255,255,255,.7)}#hm .tools .used::after{content:'';width:6px;height:6px;border-radius:50%;background:#ff5c77;margin-left:6px}#hm.make .tools button{grid-auto-flow:column}
#hm .hm-cast{display:flex;gap:0;margin:0 12px;border-radius:22px;background:rgba(20,8,11,.55)}#hm .hm-cast button{flex:1;background:none;min-height:40px}#hm .hm-cast [data-cast][aria-pressed=true]{background:#fff}#hm.hm-npc [aria-pressed=true],#hm.hm-npc .w,#hm.hm-npc .hm-cast [data-cast][aria-pressed=true]{background:#8fd3ff;color:#04202f}#hm.make .hm-cast{display:none}#hm.hm-who :is(.one,.link,.mo){display:none}
#hm.plain .one,#hm.face :is(.up,.rm,.n){display:none}#hm.face .tools button{min-height:44px;grid-auto-flow:column;gap:6px}
#hm.wet .t :is([data-i]:not([data-i="3"]),.link){display:none}#hm.wet .one{grid-template-columns:44px minmax(0,1fr) 44px 62px}#hm.wet .one output{white-space:nowrap}#hm.wet :is(.mo,.save),#hm:not(.wet) :is(.num,.parts),#hm.none :is(.parts,.tools,.one){display:none}#hmpad{position:absolute;inset:0;pointer-events:auto;touch-action:none}#hmpad[hidden]{display:none}`;
const TOOLS = { body: [['up', 'Up, down', 60, ' cm'], ['side', 'Left, right', 80, ' cm'], ['along', 'Along the bed', 100, ' cm'], ['turn', 'Turn', 180, '°'], ['tilt', 'Tilt', 180, '°'], ['roll', 'Roll', 180, '°'], ['jolt', 'Bounce', 100, ' %', 0]], npc: [['up', 'Up, down', 150, ' cm'], ['side', 'Left, right', 250, ' cm'], ['along', 'Along the bed', 250, ' cm'], ['turn', 'Turn', 180, '°'], ['tilt', 'Tilt', 180, '°'], ['roll', 'Roll', 180, '°']], cam: [['fov', 'Lens', 90, '°', 18], ['roll', 'Tilt', 180, '°']], face: [['power', 'Strength', FULL, ' %', LEAST]] }, tool = { body: 'up', cam: 'fov', face: 'power', make: '', from: 'f1', hit: 'p1', look: 'amount' };
let make = null;   // the face being made: { key, name, values, sets: controls(), set: the open group }
let part = 'from', sel = 0, asked = false; const wetNow = () => tab === 'splash', talking = () => tab === 'talk', facing = () => tab === 'face' && !make, group = () => make ? 'make' : wetNow() ? part : tab, one1 = () => drops?.[at].m[sel] || null;   // which splash of this stage, and which part of it the slider changes
export const demo = Object.assign(() => drops?.[at].m || [], { cur: one1 });
let box = null, pad = null, tab = 'body', at = 0, host = null, busy = false; const $ = s => box.querySelector(s);
function build(ui) {
  document.head.appendChild(document.createElement('style')).textContent = CSS; box = document.createElement('div'); box.id = 'hm'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Animations');
  box.innerHTML = `<div class="t">${SLOTS.map((s, i) => `<button type="button" data-i="${i}">${s.toUpperCase()}</button>`).join('')}<button type="button" class="link" aria-label="Change all four together"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.500a4.500 4.500 0 0 0 6.600.4l2.600-2.600a4.500 4.500 0 0 0-6.400-6.400L11.500 6.200"/><path d="M14 10.500a4.500 4.500 0 0 0-6.600-.4l-2.600 2.600a4.500 4.500 0 0 0 6.400 6.400l1.300-1.300"/></svg></button></div><div class="num"></div><div class="talkbox" role="group" aria-label="Lines"></div><input type="text" class="fname" placeholder="Name of this face" aria-label="Name of this face" autocomplete="off" enterkeyhint="done" data-noi18n><input type="file" hidden><div class="low">
<div class="more" hidden><div class="r"><span class="n" data-noi18n></span><button type="button" class="rm" aria-label="Take it out">×</button><button type="button" class="up">Upload FBX</button></div><div class="r"><button type="button" class="re2">Reset</button><button type="button" class="all">Use for all four</button></div><div class="r"><button type="button" class="old">Bring back the app's version</button></div>
<div class="k" hidden><div class="s" style="padding:4px">To save into the app, GitHub needs a key. Make one, choose only the companion repository, and paste it here. It stays on this phone.</div><div class="r" style="margin:8px 0"><a class="b" href="${key.url}" target="_blank" rel="noopener">Make a key</a><button type="button" class="ks">Use key</button></div><input type="password" placeholder="Paste the key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"></div></div>
<div class="s st" role="status"></div><div class="parts"><button type="button" data-part="from">Thrown from</button><button type="button" data-part="hit">Hits</button><button type="button" data-part="look">Splash</button></div><div class="sets"></div><div class="tools"></div><div class="one"><button type="button" data-by="-1" aria-label="Less">−</button><input type="range" step="1"><button type="button" data-by="1" aria-label="More">+</button><output></output></div>
<div class="mine"><button type="button" class="ed">Edit this face</button><button type="button" class="del">Delete</button></div><div class="mk"><button type="button" class="mx">Cancel</button><button type="button" class="m0">Start over</button><button type="button" class="w ms">Save face</button></div><div class="go"><button type="button" class="test">Test</button><button type="button" class="w code">Send to code</button></div><div class="hm-cast" role="group" aria-label="Who you are changing"><button type="button" data-cast="main">Main character</button><button type="button" data-cast="npc">NPC</button></div><div class="act"><button type="button" data-tab="who">Who</button><button type="button" data-tab="body">Character</button><button type="button" data-tab="cam">Camera</button><button type="button" data-tab="splash">Splash</button><button type="button" data-tab="talk">Speech</button><button type="button" data-tab="face">Face</button><button type="button" class="mo" aria-expanded="false" aria-label="More">…</button><button type="button" class="play">Play</button><button type="button" class="w save">Save</button></div></div>`;
  pad = document.createElement('div'); pad.id = 'hmpad'; ui.append(pad, box); fingers(); box.addEventListener('pointerdown', e => e.stopPropagation()); const file = $('input[type=file]');
  for (const b of box.querySelectorAll('[data-i]')) b.onclick = () => pick(+b.dataset.i); $('.up').onclick = () => file.click();   // no `accept`: iPhones grey out .fbx with it
  file.onchange = async () => { const f = file.files[0]; file.value = ''; if (!f || busy) return; busy = true; draw(); say('Reading ' + f.name + '…'); const i = at; try { const n = await add(i, f); busy = false; pick(i); say(n); } catch (e) { busy = false; draw(); say(e?.friendly ? e.message : 'The movement in this file could not be read.'); } };
  $('.old').onclick = async () => {   // V6.67.0: two taps, because it throws away what isn't saved
    const b = $('.old'); if (busy) return; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yes, bring it back'; return say('All changes in this scene that you have not saved will be gone.'); }
    busy = true; draw(); say('Bringing it back…'); let t = 'This is the version in the app.'; try { await revert(); await host.reload(); } catch (e) { console.warn('Back to the app', e); t = e?.friendly ? e.message : 'That did not work. Try again.'; } busy = false; more(false); $('.tools').textContent = ''; pick(at); brief(t);
  };
  $('.rm').onclick = async () => { if (busy) return; await drop(at); pick(at); };
  for (const b of box.querySelectorAll('[data-tab]')) b.onclick = () => { if (tab === b.dataset.tab) return; tab = b.dataset.tab; more(false); ask(false); if (wetNow() && at !== 3) { at = 3; host.slot(3); } host.mode(npcOn() ? 'npc' : tab); $('.tools').textContent = ''; draw(); if (talking()) rows(); else host.speech()?.stop(); brief(tab === 'cam' ? 'One finger turns the camera, two move it and zoom.' : ''); };
  for (const b of box.querySelectorAll('[data-cast]')) b.onclick = () => { if (busy || cast === b.dataset.cast) return; turnTo(b.dataset.cast); };
  for (const b of box.querySelectorAll('[data-part]')) b.onclick = () => { part = b.dataset.part; $('.tools').textContent = ''; draw(); };
  $('.test').onclick = () => { if (asked) ask(false); else if (talking()) { const x = host.speech()?.any(at); x ? speak(x) : brief('Write a line first.'); } else host.splash()?.again(); }; $('.code').onclick = () => { if (busy) return; if (!asked) ask(true); else { ask(false); send(tab); } };
  for (const k in link) get('settings/heartlink_' + k).then(x => { if (typeof x === 'boolean') { link[k] = x; draw(); } });
  $('.link').onclick = () => { link[tab] = !link[tab]; put('settings/heartlink_' + tab, link[tab]).catch(() => { }); draw(); if (wetNow() && link.splash) kept(); brief(link[tab] ? 'All four change together.' : 'Only ' + SLOTS[at].toUpperCase() + ' changes.'); };
  const range = $('.one input'), set = x => { const t = now(); x = Math.min(+range.max, Math.max(+range.min, x)); if (make) { x = Math.round(x); if (x) make.values[t[0]] = x / 100; else delete make.values[t[0]]; } else if (wetNow()) { const s = one1(); if (s) writeS(s, t[0], x); } else if (tab === 'cam') mine()[t[0]] = x; else if (facing()) { for (const i of all()) looks[i].m.power = x; host.faces(faces()); } else if (jolting()) seen[at].m.jolt = x; else for (const i of all()) E()[i].m.place[t[0]] = x; show(); };
  range.oninput = () => { box.classList.add('slide'); set(+range.value); }; range.onchange = () => { box.classList.remove('slide'); kept(); }; for (const n of ['pointerup', 'pointercancel', 'touchend', 'blur']) range.addEventListener(n, () => box.classList.remove('slide'));
  for (const b of box.querySelectorAll('[data-by]')) b.onclick = () => { set(Math.round(+range.value) + +b.dataset.by); kept(); };
  $('.ed').onclick = () => making(album.m.find(f => f.key === looks[at].m.key)); $('.mx').onclick = () => made(); $('.m0').onclick = () => { for (const k in make.values) delete make.values[k]; draw(); }; $('.ms').onclick = () => saveFace();
  $('.del').onclick = () => { const k = looks[at].m.key, f = album.m.find(f => f.key === k), b = $('.del'); if (!f) return; if (b.dataset.sure !== k) { b.dataset.sure = k; b.textContent = 'Really delete?'; return; } album.m = album.m.filter(x => x !== f); keepAlbum().catch(() => { }); looks.forEach((x, i) => { if (x.m.key === k) { x.m = none(); keepFace(i).catch(() => { }); } }); $('.tools').textContent = ''; host.faces(faces()); draw(); };
  const nm = $('.fname'); nm.maxLength = NAME; nm.oninput = () => { if (make) make.name = nm.value; }; nm.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') nm.blur(); };
  $('.mo').onclick = () => { calm(); more($('.more').hidden); };
  $('.re2').onclick = () => { if (facing()) { for (const i of all()) looks[i].m = none(); return faceKept(); } if (jolting()) { seen[at].m.jolt = 100; return kept(); } host.swing(); for (const i of all()) if (tab === 'cam') seen[i].m.cam = null; else Object.assign(E()[i].m.place, (npcOn() ? beside : plain)().place); kept(); };
  $('.all').onclick = () => { if (facing()) { SLOTS.forEach((s, i) => { looks[i].m = { ...looks[at].m }; keepFace(i).catch(() => { }); }); faceKept(); return say('All four have this face now.'); } const v = E()[at].m, J = jolting(); SLOTS.forEach((s, i) => { if (i === at) return; if (J) seen[i].m.jolt = v.jolt; else if (tab === 'cam') seen[i].m.cam = v.cam && { ...v.cam, t: [...v.cam.t] }; else Object.assign(E()[i].m.place, v.place); keepView(i).catch(() => { }); }); kept(); say(J ? 'All four bounce like this now.' : tab === 'cam' ? 'All four have this camera now.' : 'All four lie like this now.'); };
  $('.play').onclick = () => { if (!busy && !make) { more(false); box.hidden = pad.hidden = true; host.done(); } }; $('.save').onclick = () => send();
  $('.ks').onclick = async () => { const i = $('input[type=password]'), k = i.value.trim(); if (!key.looks(k)) return say('That does not look like a GitHub key. It starts with github_pat_.'); await key.set(k); i.value = ''; $('.k').hidden = true; more(false); send(wetNow() || talking() ? tab : ''); };
}
let hush = 0; const link = { body: true, cam: false, splash: true, face: false }, jolting = () => !npcOn() && tab === 'body' && tool.body === 'jolt', all = () => link[tab] && !jolting() && !wetNow() && !talking() ? SLOTS.map((s, i) => i) : [at];   // which stages a change goes to
const brief = t => { say(t); clearTimeout(hush); hush = setTimeout(() => say(''), 3500); };
const tools = () => make ? make.sets[make.set].map(([k, n]) => [k, n, 100, ' %', /^look/.test(k) ? -100 : 0]) : wetNow() ? SPLASH[part] : npcOn() && tab === 'body' ? TOOLS.npc : TOOLS[tab] || [], now = () => tools().find(t => t[0] === tool[group()]), more = on => { $('.more').hidden = !on; $('.mo').setAttribute('aria-expanded', String(on)); if (!on) $('.k').hidden = true; };
function show() { if (choosing() || talking() || wetNow() && !one1()) return; const [k, n, big, unit, small = -big] = now(), v = E()[at].m, x = make ? Math.round((make.values[k] || 0) * 100) : wetNow() ? readS(one1(), k) : facing() ? looks[at].m.power : Math.round(k === 'jolt' ? v.jolt : tab === 'body' ? v.place[k] : v.cam ? v.cam[k] : k === 'fov' ? 47 : 0), r = $('.one input'); r.min = small; r.max = big; r.value = x; r.setAttribute('aria-label', n); $('.one output').textContent = shown(k, x) + unit; }
// what was changed is kept on this phone; a linked camera goes to the others now, as a copy
function kept() {
  if (make) return draw();
  if (jolting()) host.jolt();   // so you see it at once
  if (facing()) return faceKept();
  if (wetNow()) { for (const i of all()) { if (i !== at) drops[i].m = cleanSplash(drops[at].m); keepDrops(i).catch(() => say('No space left to keep it on this phone.')); } host.splash()?.again(); draw(); return; }
  const c = E()[at].m.cam; for (const i of all()) { if (tab === 'cam' && i !== at) seen[i].m.cam = c && { ...c, t: [...c.t] }; keepView(i).catch(() => say('No space left to keep it on this phone.')); } draw(); }
// V6.44.0: the faces. The scene reads looks[i].m itself, so a choice shows at once; heartbeat.js gets the list anew because Reset puts in a new object
function faceKept() { for (const i of all()) keepFace(i).catch(() => say('No space left to keep it on this phone.')); host.faces(faces()); draw(); }
function choose(k) { const mine = album.m.some(f => f.key === k); for (const i of all()) { const m = looks[i].m; if (mine !== album.m.some(f => f.key === m.key)) m.power = mine ? 100 : none().power; m.key = k; } faceKept(); }
// V6.45.0 Face Maker. A new face begins with the one that is chosen; what you see is what is kept
function making(f) {
  if (busy || !f && album.m.length >= MANY) return; const now = faceOf(looks[at].m, album.m), sets = controls(host.avatar); more(false); say('');
  make = { key: f?.key || 'my' + Date.now().toString(36), name: f?.name || '', values: tidy(f ? f.values : now ? snapshot(host.avatar, now) : {}), sets, set: Object.keys(sets)[0] }; tool.make = sets[make.set][0][0]; $('.fname').value = make.name; $('.tools').textContent = '';
  const face = { key: make.key, values: make.values, exact: true, power: 1 }; host.make(true); host.faces(SLOTS.map(() => face)); draw(); brief('One finger turns the camera, two move it and zoom.');
}
function made() { if (!make) return; make = null; $('.fname').blur(); $('.tools').textContent = ''; host.make(false); host.faces(faces()); draw(); }
function saveFace() {
  const [f] = cleanOwn([make]), i = album.m.findIndex(x => x.key === f.key); if (!make.name.trim()) { let n = 1; while (album.m.some(x => x.name === 'Face ' + n)) n++; f.name = 'Face ' + n; } i < 0 ? album.m.push(f) : album.m[i] = f;
  let ok = true; keepAlbum().catch(() => { ok = false; say('No space left to keep it on this phone.'); }); made(); choose(f.key); if (ok) say(f.name + ' is saved. "Save" puts it into the app.');
}
function sets() { const row = $('.sets'); row.textContent = ''; if (make) for (const g in make.sets) { const b = document.createElement('button'); b.type = 'button'; b.textContent = g; b.setAttribute('aria-pressed', String(g === make.set)); b.onclick = () => { make.set = g; tool.make = make.sets[g][0][0]; $('.tools').textContent = ''; draw(); $('.tools').scrollLeft = 0; }; row.append(b); } }
// V6.49.0 NPC: everything in the card goes to the one the switch says. The NPC has Who and Position; the picture of the game belongs to the main character
const choosing = () => tab === 'who';
function turnTo(c) { cast = c; tab = npcOn() ? him.id ? 'body' : 'who' : 'body'; if (tool.body === 'jolt') tool.body = 'up'; more(false); ask(false); host.speech()?.stop(); $('.tools').textContent = ''; host.mode(npcOn() ? 'npc' : 'body'); draw(); brief(npcOn() ? him.id ? 'You are changing the NPC.' : 'Choose who the NPC is.' : 'You are changing the main character.'); }
async function appoint(id) {
  if (busy) return; him.id = id; put(home + '/npc', id || undefined).catch(() => { }); busy = !!id; draw(); say(id ? 'Loading the NPC…' : ''); const ok = await host.npc(id); busy = false; draw(); say(ok === false ? 'This character could not be loaded as NPC.' : '');
}
const mine = () => tab !== 'cam' ? host.work() : seen[at].m.cam ||= host.here();   // the first touch takes the picture that is there
// one finger turns the camera round the character, two move it and zoom. The tools are gone meanwhile
function fingers() {
  const f = new Map(); let high = 800, moved = false, grip = '', x0 = 0, y0 = 0, last = null, raf = 0; const mid = () => { const p = [...f.values()].slice(0, 2); return p.length < 2 ? null : { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2, d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1 }; };
  pad.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); more(false); try { pad.setPointerCapture(e.pointerId); } catch { } if (!f.size) { high = innerHeight; moved = false; x0 = e.clientX; y0 = e.clientY; grip = wetNow() ? near(x0, y0) : ''; } f.set(e.pointerId, { x: e.clientX, y: e.clientY }); });
  pad.addEventListener('pointermove', e => {
    const p = f.get(e.pointerId); if (!p || !host || talking()) return; if (!moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 4) return; if (!moved) { moved = true; box.classList.add('away'); if (grip) host.splash()?.rest(true); }
    if (grip) { if (f.keys().next().value !== e.pointerId) return; const s = one1(), h = host.splash(); if (!s || !h) return; if (grip === 'from') h.pull(s, e.clientX - p.x, e.clientY - p.y); else { last = [e.clientX, e.clientY]; raf ||= requestAnimationFrame(() => { raf = 0; const g = last && one1() && h.pick(...last); if (g) Object.assign(one1(), { bone: g.bone, p: g.p }); }); } p.x = e.clientX; p.y = e.clientY; return; } const c = mine(), a = mid(), dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (!a) turnCam(c, dx, dy); else { const b = mid(); c.dist *= a.d / b.d; moveCam(c, b.x - a.x, b.y - a.y, high); }
  });
  const up = e => { if (!f.delete(e.pointerId) || f.size) return; box.classList.remove('away'); if (moved && tab === 'cam') kept(); if (!wetNow()) return; if (moved) { if (grip) { host.splash()?.rest(false); kept(); } } else if (e.type === 'pointerup') hitAt(x0, y0); }; pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
}
// which end of the pointer is under the finger
function near(x, y) { const e = host?.splash()?.ends(); if (!e) return ''; const d = k => Math.hypot(e[k][0] - x, e[k][1] - y), a = d('from'), b = d('hit'); return Math.min(a, b) > 34 ? '' : a <= b ? 'from' : 'hit'; }
// a tap on the body: the splash hits there. The first one is made by it
function hitAt(x, y) { const g = host.splash()?.pick(x, y), s = one1(); if (!g) return brief('Tap on the body.'); if (s) Object.assign(s, { bone: g.bone, p: g.p }); else { drops[at].m.push({ ...movieHit(), ...g }); sel = drops[at].m.length - 1; host.splash().bring(one1()); brief('Pull the white ball to where it is thrown from.'); } $('.tools').textContent = ''; kept(); }
function ask(on) { asked = on; $('.test').textContent = on ? 'Not yet' : 'Test'; $('.code').textContent = on ? 'Yes, send it' : 'Send to code'; say(on ? talking() ? 'Put these lines into the game, for everyone?' : 'Put this splash into the game, for everyone?' : ''); }
// ---------- Speech: a row for every line of this stage: the words, hear it, take it out
const wrote = i => { keepTalk(i).catch(() => say('No space left to keep it on this phone.')); host.speech()?.lines(lines()); $('.code').disabled = busy || !fresh(talk).length; };
async function speak(x) { clearTimeout(hush); say('Recording…'); try { window.__voice?.unlock?.(); const s = host.speech(); s?.stop(); setTimeout(() => say(''), 1200); await s?.say(x); } catch (e) { console.warn('Line', e); say('The voice did not answer. Try again.'); } }
function rows(focus) {
  const b = $('.talkbox'), l = talk[at].m, i0 = at; b.textContent = ''; l.forEach((x, i) => { const r = document.createElement('div'), t = document.createElement('input'), go = document.createElement('button'), no = document.createElement('button'); t.type = 'text'; t.maxLength = LONG; t.value = x; t.placeholder = 'Line ' + (i + 1); t.setAttribute('aria-label', 'Line ' + (i + 1)); t.autocomplete = 'off'; t.enterKeyHint = 'done'; t.oninput = () => { l[i] = t.value; }; t.onchange = () => wrote(i0); t.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') t.blur(); };
    go.type = no.type = 'button'; go.textContent = '▶'; go.setAttribute('aria-label', 'Hear line ' + (i + 1)); go.onclick = () => { const [y] = cleanLines([l[i]]); if (y) speak(y); }; no.textContent = '×'; no.setAttribute('aria-label', 'Take line ' + (i + 1) + ' out'); no.onclick = () => { l.splice(i, 1); wrote(i0); rows(); }; r.append(t, go, no); b.append(r); });
  if (l.length < MOST) { const add = document.createElement('button'); add.type = 'button'; add.textContent = '+ Add a line'; add.onclick = () => { l.push(''); rows(true); }; b.append(add); } if (focus) { const t = b.querySelectorAll('input'); t[t.length - 1]?.focus(); b.scrollTop = b.scrollHeight; }
}
function chips() {
  const l = drops[at].m, row = $('.num'), b = (text, name, run, on) => { const n = document.createElement('button'); n.type = 'button'; n.innerHTML = text; n.setAttribute('aria-label', name); if (on !== undefined) n.setAttribute('aria-pressed', String(on)); n.onclick = run; row.append(n); }; row.textContent = ''; if (!l.length) return;
  l.forEach((s, i) => b(i + 1, 'Splash ' + (i + 1), () => { sel = i; draw(); }, i === sel)); if (l.length < MAX) b('+', 'One more splash', () => { const s = cleanSplash([one1() || movieHit()])[0]; s.from[0] = -s.from[0]; l.push(s); sel = l.length - 1; kept(); brief('Tap on the body where it hits.'); });
  row.append(Object.assign(document.createElement('span'), { className: 'gap' })); for (const c in COLORS) b(`<i style="background:${COLORS[c][1]}"></i>`, COLORS[c][0], () => { one1().color = c; kept(); }, one1()?.color === c); b('×', 'Take this splash out', () => { l.splice(sel, 1); sel = Math.max(0, sel - 1); kept(); });
}
const say = t => { clearTimeout(hush); $('.st').textContent = t || ''; };
function draw() {
  const wet = wetNow(); if (wet) { sel = Math.min(sel, Math.max(0, drops[at].m.length - 1)); chips(); } box.classList.toggle('wet', wet); box.classList.toggle('talk', talking()); box.classList.toggle('none', wet && !one1()); box.classList.toggle('plain', facing() && !looks[at].m.key); box.classList.toggle('face', facing()); box.classList.toggle('make', !!make); box.classList.toggle('own', facing() && album.m.some(f => f.key === looks[at].m.key)); if ($('.del').dataset.sure !== looks[at].m.key) { delete $('.del').dataset.sure; $('.del').textContent = 'Delete'; } sets(); const N = npcOn(); box.classList.toggle('hm-npc', N); box.classList.toggle('hm-who', choosing()); $('[data-tab=who]').hidden = !N; for (const t of ['cam', 'splash', 'talk']) $(`[data-tab=${t}]`).hidden = N; $('[data-tab=body]').textContent = N ? 'Position' : 'Character'; for (const b of box.querySelectorAll('[data-cast]')) b.setAttribute('aria-pressed', String(b.dataset.cast === cast)); $('[data-tab=face]').hidden = N || !faced(); for (const b of box.querySelectorAll('[data-part]')) b.setAttribute('aria-pressed', String(b.dataset.part === part)); $('.code').disabled = busy || !fresh(talking() ? talk : drops).length; for (const n of box.querySelectorAll('.more>.r')) n.hidden = wet || talking();
  const l = L()[at]; for (const b of box.querySelectorAll('[data-i]')) b.setAttribute('aria-pressed', String(+b.dataset.i === at)); for (const b of box.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', String(b.dataset.tab === tab));
  $('.t').classList.toggle('all', link[tab]); $('.link').setAttribute('aria-pressed', String(link[tab])); $('.n').textContent = (N ? 'NPC: ' : '') + (l ? l.m.name : 'Placeholder'); $('.rm').hidden = !l?.trial;
  const row = $('.tools'); if (!row.childElementCount && choosing()) { const c = window.__betaCast?.() || []; for (const [id, n] of [['', 'Nobody'], ...c.map(x => [x.id, x.name])]) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = id; b.textContent = n; b.onclick = () => appoint(id); row.append(b); } if (!c.length) say('Mark a character as 18+ in the Cast first.'); } if (!row.childElementCount && facing()) for (const [e, n, f] of [['＋', 'New face', null], ['', 'None', { key: '' }], ...album.m.map(f => ['✨', f.name, f, 1]), ...FACES]) { const b = document.createElement('button'), t = document.createElement('span'); b.type = 'button'; b.dataset.k = f ? f.key : 'new'; if (e) { t.textContent = e; t.setAttribute('aria-hidden', 'true'); b.append(t); } b.append(n); b.onclick = () => f ? choose(f.key) : making(); row.append(b); } if (!row.childElementCount) for (const [k, n] of tools()) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = n; b.onclick = () => { tool[group()] = k; draw(); if (jolting()) { host.jolt(); brief('Only for ' + SLOTS[at].toUpperCase() + '. Every phase has its own.'); } }; row.append(b); } for (const b of row.children) b.setAttribute('aria-pressed', String(b.dataset.k === (choosing() ? him.id : facing() ? looks[at].m.key : tool[group()]))); if (make) for (const b of row.children) b.classList.toggle('used', !!make.values[b.dataset.k]); show();
  $('.old').disabled = busy || !changed(); if ($('.more').hidden) calm(); $('.save').disabled = busy || !(fresh(list).length || fresh(seen).length || fresh(him.list).length || fresh(him.seen).length || fresh(looks).length || fresh([album]).length); $('.up').disabled = busy;
}
function pick(i) { at = i; host.slot(i); if (asked) ask(false); draw(); say(''); if (talking()) rows(); if (wetNow()) { host.splash()?.again(); if (!one1()) say('Tap on the body where the splash hits.'); } }
async function send(only = '') {
  if (busy) return; const k = await key.get(); if (!k) { more(true); $('.k').hidden = false; return say(''); } busy = true; draw(); say('Saving…');
  try { const x = await save(k, only); busy = false; draw(); say(x && !x.done ? 'Saved. It joins the game once A1 to A4 each have an animation.' : only ? 'Sent. It is in the game in one or two minutes.' : 'Saved. It is in the app in one or two minutes.'); } catch (e) { busy = false; draw(); if (e?.key) { await key.set(''); more(true); $('.k').hidden = false; } say(e?.friendly ? e.message : 'No connection to GitHub. Try again.'); }
}
export function open(h) { host = h; if (!box) build(h.ui); else if (box.parentNode !== h.ui) h.ui.append(pad, box); box.hidden = pad.hidden = false; box.classList.remove('away', 'slide'); make = null; cast = 'main'; if (choosing()) tab = 'body'; $('.tools').textContent = ''; more(false); if (wetNow()) at = 3; if (facing() && !faced()) { tab = 'body'; $('.tools').textContent = ''; } host.mode(tab); pick(at); }
export function close() { make = null; if (box) box.hidden = pad.hidden = true; }
