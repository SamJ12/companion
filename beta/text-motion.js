// V6.9.0 Text to Animation: type what she should do (and, if you like, what she should say) and watch her do it.
//
// The motion is made by NVIDIA's Kimodo on GitHub's free machines (.github/workflows/text-to-motion.yml). The app asks
// for one, waits a few minutes, picks up the finished clip from the `motions` branch and plays it on whoever is on stage:
// clips are stored per standard human bone, so every character can use every motion.
// Two ways to ask: with a GitHub key (one tap, stays in the app), or without (opens a ready-made GitHub issue to confirm).
// V6.9.1 Pose to Pose: the card's second side. Set a first and a last position (pose-editor.js) and the same machines
// make the movement between them; it starts and ends exactly in those positions. Text is optional there.
// Finished motions, the key and anything still being made live in the beta's database on this device.
import { records } from './storage.js?v=535';
import { editPose, BONES } from './pose-editor.js?v=62822';
import { readFbx, titleOf } from './fbx-motion.js?v=6290';
import { free } from './free-cam.js?v=6362';

const REPO = 'SamJ12/companion', API = 'https://api.github.com/repos/' + REPO;
const FILE = 'text-to-motion.yml', DB = 'settings/motions', MAX = 24, LIMIT = 25 * 60e3;
const STARTERS = [
  ['mstarter1wave', 'Big wave'], ['mstarter1dance', 'Happy dance'], ['mstarter1jump', 'Jump and cheer'], ['mstarter1bow', 'Bow'],
].map(([id, label]) => ({ id, prompt: label, starter: true }));
// V6.28.22 Advanced animations: whole moves from the first person scenes (scenes.js), to choose like any other motion.
// at: the moment the pose editor opens it on (1 = its last keyframe).
STARTERS.unshift({ id: 'advgrabthrow', prompt: 'Advanced: Grab throw', starter: true, scene: 'toss', at: 1 });

let data = { key: '', list: [], wait: null, sec: 4, loop: true, tab: 'text', psec: 2, first: null, last: null, made: 0, mine: [] }, busy = false, timer = 0, playing = null, note = '';
const cache = new Map();   // clip json by id
const loaded = records('readonly', s => s.get(DB)).then(d => { if (d && typeof d === 'object') data = { ...data, ...d }; }).catch(() => { });
const save = () => records('readwrite', s => s.put(data, DB)).catch(() => { });
const saveClip = (id, clip) => records('readwrite', s => s.put(clip, 'motion/' + id));

export const newId = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6).padEnd(4, '0');
// Only what a clip may contain, so a broken file can't freeze her in a broken pose
export function validClip(c) {
  return !!c && Array.isArray(c.tracks) && c.tracks.length > 5 && c.duration > 0 && c.duration < 60 && c.tracks.every(t =>
    typeof t.b === 'string' && (t.p === 'q' || t.p === 'p') && Array.isArray(t.t) && Array.isArray(t.v) &&
    t.v.length === t.t.length * (t.p === 'q' ? 4 : 3) && t.v.every(Number.isFinite));
}
export const issueUrl = r => {
  const u = new URL('https://github.com/' + REPO + '/issues/new');
  u.searchParams.set('title', '[Motion] ' + (r.prompt || 'Pose to pose').slice(0, 60)); u.searchParams.set('body', JSON.stringify(r));
  return u.href;
};

// V6.20.0 My poses: positions Sam keeps for Claude, each with the camera's angle. They go to GitHub as a ready-made "[Pose]" issue
// (no key needed, nothing runs there). q: the bones in the order of BONES in pose-editor.js, four numbers each.
const r3 = x => Math.round(x * 1e3) / 1e3, BATCH = 4;   // more would not fit into a link
export const poseUrl = list => {
  const u = new URL('https://github.com/' + REPO + '/issues/new');
  u.searchParams.set('title', '[Pose] ' + list.map(m => m.name).join(', ').slice(0, 80));
  u.searchParams.set('body', JSON.stringify({ v: 1, poses: list.map(m => ({ id: m.id, name: m.name, p: m.pose.p.map(r3), q: BONES.map(b => m.pose.q[b].map(r3)), view: m.view, look: m.look, face: m.face || 'neutral' })) }));
  return u.href;
};

// ---------- Playing: same retargeting as the engine's own clips (avatar.js loadAnims)
function build(a, c) {
  const some = Object.values(a.clips || {})[0]; if (!some) return null;
  const Clip = some.constructor, q = some.tracks.find(t => t.name.endsWith('.quaternion')), p = Object.values(a.clips).flatMap(x => x.tracks).find(t => t.name.endsWith('.position'));
  const flip = a.S === -1, tracks = [];
  for (const t of c.tracks) {
    const node = a.vrm.humanoid.getNormalizedBoneNode(t.b); if (!node) continue;
    if (t.p === 'q') {
      const v = t.v.map((x, i) => flip && i % 2 === 0 ? -x : x);
      for (let i = 0; i < v.length; i += 4) { const n = Math.hypot(v[i], v[i + 1], v[i + 2], v[i + 3]) || 1; for (let j = i; j < i + 4; j++) v[j] /= n; }
      tracks.push(new q.constructor(node.name + '.quaternion', t.t, v));
    } else if (p) tracks.push(new p.constructor(node.name + '.position', t.t, t.v.map((x, i) => (flip && i % 3 !== 1 ? -x : x) * a.hipsWorldH)));
  }
  const clip = new Clip('tm_' + c.name, c.duration, tracks); clip.userData = { once: true };
  return clip;
}
// A scene's take as a clip. Same rule as in the scene (`pins` in scenes.js): with the part on the bed, or ending
// where she stands at the bed. She stays on her spot, and there is no bed here, so what happens on it is brought down to the floor.
export function sceneClip(film, name, adult) {
  const K = film.takes.walk, fps = film.fps, n = K.stay && !adult ? K.stay : K.n, times = Array.from({ length: n }, (_, i) => i / fps), tracks = [];
  const soft = (a, size, i, k) => (a[Math.max(0, i - 1) * size + k] + 4 * a[i * size + k] + a[Math.min(K.n - 1, i + 1) * size + k]) / 6e4;   // smoothed as the scene plays it
  for (const b of film.bones) tracks.push({ b, p: 'q', t: times, v: times.flatMap((_, i) => [0, 1, 2, 3].map(k => soft(K.q[b], 4, i, k))) });
  const BED = .646, down = t => { const x = Math.min(1, Math.max(0, (t - (K.stay - 1) / fps - 1.1) / .9)); return BED * x * x * (3 - 2 * x); };   // the mattress, in hip heights
  tracks.push({ b: 'hips', p: 'p', t: times, v: times.flatMap((t, i) => [0, soft(K.p, 3, i, 1) - (K.stay ? down(t) : 0), 0]) });
  return { name, duration: (n - 1) / fps + .001, once: true, tracks };
}
async function clipOf(m) {
  if (m.scene) {
    const adult = window.__betaAdult?.() === true, id = m.id + (adult ? '_full' : ''); if (cache.has(id)) return cache.get(id);
    const r = await fetch(new URL('./scenes/' + m.scene + '.json?v=62823', import.meta.url)); if (!r.ok) throw Error('Motion missing');
    const c = sceneClip(await r.json(), id, adult); if (!validClip(c)) throw Error('Motion missing'); cache.set(id, c); return c;
  }
  if (cache.has(m.id)) return cache.get(m.id);
  let c = m.starter ? null : await records('readonly', s => s.get('motion/' + m.id)).catch(() => null);
  if (!c) { const r = await fetch(new URL('./motions/' + m.id + '.json', import.meta.url)); if (r.ok) c = await r.json(); }
  if (!validClip(c)) throw Error('Motion missing');
  cache.set(m.id, c); return c;
}
// V6.29.1 On Repeat: a clip that can go round and round. Where its end isn't its beginning, a short way back is added (longer when it is
// further), so she never jumps. The movement itself stays as it is.
export function loopClip(c) {
  const T = Math.max(...c.tracks.map(t => t.t[t.t.length - 1])); let gap = 0;
  const pair = t => { const n = t.p === 'q' ? 4 : 3, a = t.v.slice(-n), b = t.v.slice(0, n); if (n === 4 && a.reduce((s, x, i) => s + x * b[i], 0) < 0) for (let i = 0; i < 4; i++) b[i] = -b[i]; return [a, b]; };
  for (const t of c.tracks) { const [a, b] = pair(t); gap = Math.max(gap, t.p === 'q' ? 2 * Math.acos(Math.min(1, a.reduce((s, x, i) => s + x * b[i], 0))) : 3 * Math.hypot(...a.map((x, i) => x - b[i]))); }
  const way = gap < .1 ? 0 : Math.min(.7, .2 + gap * .35), steps = Math.ceil(way * 30);
  return { ...c, name: c.name + '_loop', once: false, duration: T + way, tracks: !way ? c.tracks : c.tracks.map(t => {
    const [a, b] = pair(t), time = [...t.t], v = [...t.v]; if (time[time.length - 1] < T - 1e-3) { time.push(T); v.push(...a); }
    for (let i = 1; i <= steps; i++) { const x = i / steps, k = x * x * (3 - 2 * x), q = a.map((y, j) => y + (b[j] - y) * k), l = t.p === 'q' ? Math.hypot(...q) || 1 : 1; time.push(T + way * x); v.push(...q.map(y => y / l)); }
    return { ...t, t: time, v };
  }) };
}
let round = '';   // the clip that goes round right now
function repeat(a, c, at = 0) {
  const name = 'tm_' + c.name + '_loop'; if (!a.clips[name]) { const k = build(a, loopClip(c)); if (!k) return false; a.clips[name] = k; }
  if (!a.danceTo(name, 1, at ? .15 : .6)) return false;
  a.perfStay = document.body.classList.contains('tm-on'); if (at) a.action.time = at; else a.setFraming('full'); round = name; return true;
}
const lastRound = () => { const a = window.__av; if (round && a?.performing === round) a.perfLoops = 1; };   // she finishes the round she is in
function setLoop(on) {
  data.loop = on; save(); const a = window.__av, c = playing && cache.get(playing);
  if (!on) lastRound();
  else if (round && a?.performing === round) a.perfLoops = Infinity;
  else if (c && a?.performing === 'tm_' + c.name) { clearTimeout(play.t); repeat(a, c, a.action.time); }
  draw();
}
export async function play(m, line) {
  const a = window.__av; if (!a?.vrm || !a.mixer) { say('She is still loading. Try again in a moment.'); return false; }
  if (document.body.matches('.dance,.dancepick')) return false;
  let c; try { c = await clipOf(m); } catch { say('That motion could not be opened.'); return false; }
  const name = 'tm_' + c.name;
  if (a.performing === name || (round && a.performing === round)) a.stopPerform();
  clearTimeout(play.t); round = '';
  if (data.loop && document.body.classList.contains('tm-on')) { if (!repeat(a, c)) return false; playing = m.id; draw(); }   // until she is stopped; the card's clock notices
  else {
    if (!a.clips[name]) { const k = build(a, c); if (!k) return false; a.clips[name] = k; }
    if (!a.perform(name, 1)) return false;
    a.perfStay = document.body.classList.contains('tm-on');   // the picture stays whole between two motions
    playing = m.id; draw(); play.t = setTimeout(() => { playing = null; draw(); }, c.duration * 1000);
  }
  cur = m.id; if (document.body.classList.contains('tm-on')) fold(true); draw();
  const text = (line ?? m.say ?? '').trim();
  if (text) { try { Promise.resolve(window.__perform?.(text)).catch(() => { }); } catch { } }
  return true;
}

// ---------- Asking GitHub
async function dispatch(r) {
  const res = await fetch(`${API}/actions/workflows/${FILE}/dispatches`, {
    method: 'POST', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + data.key }, body: JSON.stringify({ ref: 'main', inputs: { request: JSON.stringify(r) } }),
  });
  if (res.ok) return;
  if (res.status === 401) throw Error('GitHub says this key is wrong or expired.');
  if (res.status === 403 || res.status === 404) throw Error('This key needs the companion repository, with Actions set to "Read and write".');
  throw Error('GitHub did not accept it (' + res.status + '). Try again.');
}
async function create(prompt, line, poses) {
  if (busy || data.wait) return;
  const r = { id: newId(), prompt, seconds: poses ? data.psec : data.sec, seed: Math.floor(Math.random() * 1e6), ...(poses ? { poses } : {}) };
  const wait = { id: r.id, seconds: r.seconds, prompt: prompt || 'My move ' + ++data.made, say: line, at: Date.now() };
  if (!data.key) {   // no key: a ready-made issue; she starts waiting as soon as you go there
    data.wait = { ...wait, issue: true }; save(); window.open(issueUrl(r), '_blank', 'noopener'); say(''); poll(45e3); return;
  }
  busy = true; say(''); draw();
  try { await dispatch(r); data.wait = wait; save(); poll(60e3); }
  catch (e) { say(e instanceof TypeError ? 'No connection to GitHub. Try again.' : e.message); }
  busy = false; draw();
}
// Without a key GitHub allows 60 looks an hour, so look rarely: first when it could be ready, then every 15 s
function poll(ms) { clearTimeout(timer); timer = setTimeout(look, ms); draw(); }
async function look() {
  const w = data.wait; if (!w) return;
  if (document.hidden) return;   // picked up again when you come back (see below)
  try {
    const r = await fetch(`${API}/contents/${w.id}.json?ref=motions`, { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw+json', ...(data.key ? { Authorization: 'Bearer ' + data.key } : {}) } });
    if (data.wait?.id !== w.id) return;   // cancelled meanwhile
    if (r.ok) {
      const c = await r.json();
      if (validClip(c)) return done(w, c);
      return stop(c?.error || 'The motion came back broken. Try again.');
    }
    if (r.status === 401) { data.key = ''; save(); say('Your GitHub key expired. Add a new one below.'); }
    if (r.status === 403 || r.status === 429) return poll(120e3);
  } catch { }
  if (Date.now() - w.at > LIMIT) return stop(w.issue ? 'Nothing arrived. Did you tap Create on GitHub?' : 'This took too long. Try again.');
  poll(15e3);
}
async function done(w, c) {
  const m = { id: w.id, prompt: w.prompt, say: w.say || '' };
  cache.set(m.id, c); data.wait = null; data.list = [m, ...data.list.filter(x => x.id !== m.id)];
  for (const old of data.list.splice(MAX)) records('readwrite', s => s.delete('motion/' + old.id)).catch(() => { });
  try { await saveClip(m.id, c); say(''); } catch { say('No space left to keep it, but you can watch it now.'); }
  save(); draw(); if (card) $('.tmlist').scrollLeft = 0;
  if (card?.classList.contains('open')) play(m); else openCard().then(() => play(m));
}
// V6.29.0 A movement from an FBX file: read, kept like any other motion (so the pose editor has it too) and played at once.
let reading = false;
async function upload(file) {
  if (!file || reading) return;
  if (data.list.length >= MAX) return say('Your list is full. Remove a motion first (×).');   // a file never pushes out something she made
  reading = true; shown = ''; say('Reading ' + file.name + '…');
  try {
    const m = { id: newId(), prompt: titleOf(file.name), say: '', fbx: true }, { clip, takes, cut } = await readFbx(file, m.id);
    if (!validClip(clip)) throw 0;
    cache.set(m.id, clip); data.list = [m, ...data.list]; let kept = true; try { await saveClip(m.id, clip); } catch { kept = false; }
    save(); reading = false; shown = '';
    say(!kept ? 'No space left to keep it, but you can watch it now.' : cut ? 'It is long: she shows the first 59 seconds.' : takes > 1 ? `The file holds ${takes} movements. This is the main one.` : '');
    $('.tmlist').scrollLeft = 0; if (card.classList.contains('open')) play(m);
  } catch (e) { reading = false; shown = ''; say(e?.friendly ? e.message : 'The movement in this file could not be read.'); }
}
function stop(msg) { clearTimeout(timer); data.wait = null; save(); say(msg); }

// ---------- The card
const ICON = '<svg viewBox="0 0 24 24"><path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/></svg>';   // Lucide clapperboard (ISC)
const LOOP = '<svg viewBox="0 0 24 24"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>';   // Lucide repeat (ISC)
const CSS = `
#tmgo{flex:none;width:38px;height:38px;margin-left:-10px;border-radius:50%;display:grid;place-items:center;color:var(--ink);opacity:.75}
#tmgo svg,#tmcard .tmmake svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#tmcard{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;justify-content:center;padding:0 10px calc(10px + var(--sb));pointer-events:none}
#tmcard[hidden]{display:none}
#tmcard .tmc{pointer-events:auto;width:100%;max-width:440px;max-height:68dvh;overflow-y:auto;overscroll-behavior:contain;border-radius:24px;padding:12px 16px 14px;display:grid;gap:10px;transform:translateY(calc(100% + 30px));opacity:0;transition:transform .45s cubic-bezier(.2,1.1,.3,1),opacity .3s;box-shadow:0 10px 40px rgba(0,0,0,.35)}
#tmcard .tmc.glass{--frost:rgba(30,30,34,.62)}[data-tone=light] #tmcard .tmc.glass{--frost:rgba(255,255,255,.7)}
#tmcard.open:not(.mini) .tmc{transform:none;opacity:1}#tmcard.mini .tmc{pointer-events:none}
#tmcard .tmh{touch-action:none;position:relative}#tmcard .tmh::before{content:'';position:absolute;left:50%;top:-6px;width:36px;height:4px;margin-left:-18px;border-radius:4px;background:var(--ink);opacity:.25}
#tmcard .tmbar{position:absolute;left:0;right:0;bottom:calc(10px + var(--sb));width:min(calc(100% - 20px),380px);margin:0 auto;height:56px;border-radius:28px;padding:0 6px;display:flex;align-items:center;touch-action:none;pointer-events:none;transform:translateY(90px);opacity:0;transition:transform .45s cubic-bezier(.2,1.1,.3,1),opacity .25s;box-shadow:0 8px 30px rgba(0,0,0,.3)}
#tmcard.open.mini .tmbar{transform:none;opacity:1;pointer-events:auto}
#tmcard .tmbar button{flex:none;width:44px;height:44px;display:grid;place-items:center;color:var(--ink)}#tmcard .tmbar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#tmcard .tmbar .tmnm{flex:1 1 0;width:0;min-width:0;display:flex;flex-direction:column;justify-content:center;align-items:stretch;overflow:hidden;padding:0 6px;text-align:left}#tmcard .tmbar .tmnm b,#tmcard .tmbar .tmnm small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#tmcard .tmbar .tmnm b{font-size:15px;font-weight:600}#tmcard .tmbar .tmnm small{font-size:12px;color:var(--dim)}#tmcard .tmbar .tmnm small:empty{display:none}
@media (prefers-reduced-motion:reduce){#tmcard .tmc,#tmcard .tmbar{transition:opacity .2s}}
#tmcard .tmh{display:flex;align-items:center;justify-content:space-between}#tmcard .tmh b{font-size:16px;font-weight:600}
#tmcard .tmh button,#tmcard .lnk{min-height:36px;font-size:15px;font-weight:600;color:var(--ink)}
#tmcard .tmh span{display:flex;align-items:center;gap:14px}#tmcard .tmh .tmloop{width:44px;border-radius:18px;display:grid;place-items:center;color:var(--dim)}#tmcard .tmloop svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#tmcard .tmh .tmloop[aria-pressed=true]{background:rgba(127,127,127,.3);color:var(--ink)}
#tmcard .lnk{justify-self:start;font-size:13px;font-weight:500;color:var(--dim);text-decoration:underline;text-underline-offset:3px}
#tmcard .tmrow{display:flex;gap:8px}#tmcard .seg{flex:1}
#tmcard .tmmake{flex:1.2;min-height:48px;border-radius:14px;background:#fff;color:#111;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px}
[data-tone=light] #tmcard .tmmake{background:#0d0d10;color:#fff}#tmcard .tmmake:disabled{opacity:.4}
#tmcard .tmlist{min-height:42px;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}
#tmcard .tmm{flex:none;display:flex;align-items:center;border-radius:14px;background:rgba(127,127,127,.2)}
#tmcard .tmm .p{min-height:42px;max-width:190px;padding:0 13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}
#tmcard .tmm.on{background:#fff;color:#111}[data-tone=light] #tmcard .tmm.on{background:#0d0d10;color:#fff}
#tmcard .tmm .x{width:34px;height:42px;opacity:.6;font-size:17px}
#tmcard .tmtabs{grid-template-columns:1fr 1fr 1fr}#tmcard [hidden]{display:none!important}
#tmcard .tmmine{display:grid;gap:10px}#tmcard .tmgrid{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}
#tmcard .tmq{flex:none;width:112px;position:relative;display:grid;gap:4px}#tmcard .tmq>button:first-child{height:137px;border-radius:14px;background:rgba(127,127,127,.2) center/cover;font-size:14px;font-weight:600}
#tmcard .tmq input{width:100%;min-height:36px;padding:0 4px;border:0;background:none;color:var(--ink);font-size:16px;text-align:center}#tmcard .tmq .x{position:absolute;right:0;top:0;width:40px;height:40px;font-size:19px;color:#fff;text-shadow:0 0 5px #000}
#tmcard .tmsend{display:grid;place-items:center;text-decoration:none}
#tmcard .tmposes{display:grid;grid-template-columns:1fr 1fr;gap:8px}#tmcard .tmposes[hidden]{display:none}
#tmcard .tmp{display:flex;align-items:center;gap:10px;padding:6px;border-radius:14px;background:rgba(127,127,127,.2);text-align:left;font-size:14px;line-height:1.25}
#tmcard .tmp i{flex:none;width:56px;height:68px;border-radius:10px;background:rgba(127,127,127,.25) center/cover}#tmcard .tmp b{font-weight:600;display:block}#tmcard .tmp small{font-size:12px;color:var(--dim)}
#tmcard .tmst{display:grid;gap:7px;font-size:13px;color:var(--dim)}#tmcard .tmst:empty{display:none}
#tmcard .tmb{height:4px;border-radius:4px;background:rgba(127,127,127,.3);overflow:hidden}#tmcard .tmb i{display:block;height:100%;background:var(--ink);border-radius:4px;transition:width 1s linear}
#tmcard .tmk{display:grid;gap:8px}#tmcard .tmk[hidden]{display:none}#tmcard .tmk a{color:var(--ink)}
body.tm-on :is(#caption){bottom:calc(var(--sb) + 68dvh)}body.tm-on.tm-mini #caption{bottom:calc(var(--sb) + 84px)}body.tm-on>:is(header,#redbtn,#chips){transition:opacity .3s}body.tm-mini #stage{touch-action:none}body.tm-mini>:is(header,#redbtn,#chips){opacity:0!important;pointer-events:none!important}body.tm-on :is(nav,#composer,#wardbtn,#gplay,#gmenu){opacity:0!important;pointer-events:none!important}`;
// V6.30.0 Clear View: as soon as a motion plays, the card folds into one slim bar and she has the whole screen: stop or play, one back, one
// on, and the way back to the card. A swipe down on the card's top folds it by hand, a swipe up on the bar (or a tap on its name) opens it.
const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>', STOP = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>', way = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
let cur = '', mini = false, high = 0;   // the motion the bar speaks of; folded; height of the open card
const everything = () => [...data.list, ...STARTERS], current = () => { const l = everything(); return l.find(m => m.id === (playing || cur)) || l[0]; };
function halt() { clearTimeout(play.t); const a = window.__av; if (playing && a?.performing) a.stopPerform(); playing = null; round = ''; draw(); }
function step(d) { const l = everything(), i = l.indexOf(current()); play(l[(i + d + l.length) % l.length]); }
function fold(on) {
  if (!card || mini === on) return; mini = on; document.activeElement?.blur?.();
  card.classList.toggle('mini', on); document.body.classList.toggle('tm-mini', on); $('.tmc').inert = on; $('.tmbar').inert = !on; $('.tmc').style.transform = ''; draw(); aim(); free(on);   // folded: the camera is yours (free-cam.js)
}
// follow the finger from `el`; dir 1: down, -1: up; `move` is what comes along
function swipe(el, dir, move, go) {
  let y0 = 0, t0 = 0, on = false, id = null, d = 0;
  el.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button) return; id = e.pointerId; y0 = e.clientY; t0 = e.timeStamp; on = false; d = 0; });
  el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; d = (e.clientY - y0) * dir; if (!on) { if (d < 8) return; on = true; try { el.setPointerCapture(id); } catch { } if (move) move.style.transition = 'none'; } if (move) move.style.transform = `translateY(${Math.max(0, d)}px)`; });
  const end = e => { if (e.pointerId !== id) return; id = null; if (!on) return; if (move) { move.style.transition = ''; move.style.transform = ''; } if (e.type === 'pointerup' && (d > 70 || (d > 20 && d / (e.timeStamp - t0) > .4))) go(); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  el.addEventListener('click', e => { if (on) { on = false; e.stopPropagation(); e.preventDefault(); } }, true);   // a swipe that ends on a button isn't a tap
}
let card = null, tick = 0;
const $ = s => card.querySelector(s);
function say(t) { note = t || ''; draw(); }
function make() {
  if (card) return;
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  card = document.createElement('div'); card.id = 'tmcard'; card.hidden = true;
  const keyUrl = 'https://github.com/settings/personal-access-tokens/new?name=Companion+motions&description=Lets+Companion+start+Text+to+Animation&actions=write';
  card.innerHTML = `<div class="tmc glass" role="dialog" aria-label="Text to Animation">
<div class="tmh"><b>Text to Animation</b><span><button type="button" class="tmloop" aria-label="Play on repeat">${LOOP}</button><button type="button" class="tmx">Done</button></span></div>
<div class="tmlist" role="group" aria-label="Motions"></div><input type="file" class="tmfile" hidden>
<div class="seg tmtabs" role="group" aria-label="How to make a motion"><button type="button" data-tab="text">Text</button><button type="button" data-tab="pose">Poses</button><button type="button" data-tab="mine">My poses</button></div>
<div class="tmmine" hidden><div class="tmgrid"></div><a class="tmmake tmsend" target="_blank" rel="noopener"></a></div>
<div class="tmposes"><button type="button" class="tmp" data-p="first"><i></i><span><b>First position</b><small></small></span></button><button type="button" class="tmp" data-p="last"><i></i><span><b>Last position</b><small></small></span></button></div>
<input class="tmdo" maxlength="300" placeholder="What should she do?" aria-label="What should she do?" autocomplete="off">
<input class="tmsay" maxlength="300" placeholder="What should she say? (optional)" aria-label="What should she say?" autocomplete="off">
<div class="tmrow"><div class="seg" role="group" aria-label="Length"></div><button type="button" class="tmmake">${ICON}<span>Create</span></button></div>
<div class="tmst" role="status"></div>
<button type="button" class="lnk tmkey"></button>
<div class="tmk" hidden><p class="note">With a GitHub key, one tap makes a motion without leaving the app. <a href="${keyUrl}" target="_blank" rel="noopener">Make a key</a>: choose only the companion repository, with Actions on "Read and write". It stays on this phone and goes only to GitHub.</p>
<div class="tmrow"><input class="tmkin" type="password" placeholder="Paste the key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"><button type="button" class="tmmake tmksave" style="flex:none;padding:0 18px">Save</button></div></div></div>
<div class="tmbar glass" role="group" aria-label="Now playing" inert><button type="button" class="go"></button><button type="button" class="tmnm" aria-label="Open the options"><b data-noi18n></b><small></small></button><button type="button" class="pv" aria-label="Previous motion">${way('m15 18-6-6 6-6')}</button><button type="button" class="nx" aria-label="Next motion">${way('m9 18 6-6-6-6')}</button><button type="button" class="up" aria-label="Open the options">${way('m18 15-6-6-6 6')}</button></div>`;
  document.body.append(card); new ResizeObserver(e => { high = e[0].borderBoxSize?.[0]?.blockSize || $('.tmc').offsetHeight; aim(); }).observe($('.tmc'));
  $('.tmbar .go').onclick = () => playing ? halt() : play(current()); $('.tmbar .pv').onclick = () => step(-1); $('.tmbar .nx').onclick = () => step(1); $('.tmbar .tmnm').onclick = $('.tmbar .up').onclick = () => fold(false);
  swipe($('.tmh'), 1, $('.tmc'), () => fold(true)); swipe($('.tmbar'), -1, null, () => fold(false));
  $('.tmx').onclick = closeCard; $('.tmloop').onclick = () => setLoop(!data.loop);
  $('.tmfile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; upload(f); };   // no `accept`: iPhones grey out .fbx with it
  $('.tmrow .tmmake').onclick = () => {
    const t = $('.tmdo').value.trim(); document.activeElement?.blur?.();
    if (data.tab === 'pose') { if (data.first && data.last) create(t, $('.tmsay').value.trim(), [data.first.pose, data.last.pose]); return; }
    if (t.length > 2) create(t, $('.tmsay').value.trim()); else { say('Describe the move first, like "She stretches and yawns".'); $('.tmdo').focus(); }
  };
  for (const b of card.querySelectorAll('.tmtabs button')) b.onclick = () => { data.tab = b.dataset.tab; note = ''; save(); draw(); };
  $('.tmsend').onclick = () => { const l = batch(); setTimeout(() => { for (const m of l) m.sent = true; save(); say('Tap Create on GitHub, then tell Claude: take my poses.'); }, 400); };
  for (const b of card.querySelectorAll('.tmp')) b.onclick = () => pose(b.dataset.p);
  $('.tmkey').onclick = () => { if (data.key) { data.key = ''; save(); draw(); } else $('.tmk').hidden = !$('.tmk').hidden; };
  $('.tmksave').onclick = () => { const k = $('.tmkin').value.trim(); if (!/^(github_pat_|gh[a-z]_)\w+$/.test(k)) return say('That does not look like a GitHub key. It starts with github_pat_.'); data.key = k; $('.tmkin').value = ''; $('.tmk').hidden = true; save(); say(''); };
}
// Open the editor for one position. After the first one is saved, it goes straight on to the last one.
async function pose(which) {
  const a = window.__av; if (!a?.vrm || !a.mixer) return say('She is still loading. Try again in a moment.');
  if (a.performing) a.stopPerform();
  const isFirst = which === 'first';
  const got = await editPose({ title: isFirst ? 'First position' : 'Last position', save: isFirst ? 'Save first position' : 'Save last position',
    pose: data[which]?.pose, cue: data[which]?.cue ?? (!isFirst && data.first?.cue), cueFirst: data.first?.cue, first: isFirst ? null : data.first?.pose, motions: sources(a) });
  if (!got) return draw();
  data[which] = got; save(); draw();
  if (isFirst && !data.last) return pose('last');
}
function sources(a) {   // the motions a position can be taken from
  const own = [...data.list, ...STARTERS].map(m => ({ label: m.prompt, at: m.at, clip: async () => build(a, await clipOf(m)) }));
  const app = [['Idle', 'idle_default'], ['Hip hop', 'hiphop'], ['Rumba', 'rumba'], ['Northern soul', 'northern_soul'], ['Praying', 'praying'], ['Push-up', 'pushup_down'], ['Yawn', 'idle_yawn'], ['Blow a kiss', 'gesture_blow_kiss']]
    .filter(([, k]) => a.clips?.[k]).map(([label, k]) => ({ label, clip: async () => a.clips[k] }));
  return [...own, ...app];
}
// ---------- My poses
const batch = () => { const n = data.mine.filter(m => !m.sent); return (n.length ? n : data.mine).slice(0, BATCH); };   // new ones first; if all are sent, the newest again
async function keepPose(m) {
  const a = window.__av; if (!a?.vrm || !a.mixer) return say('She is still loading. Try again in a moment.');
  if (a.performing) a.stopPerform();
  const got = await editPose({ title: m ? m.name : 'New pose', save: 'Save pose', keep: true, pose: m?.pose, view: m?.view, look: m?.look, face: m ? m.face || 'neutral' : undefined, motions: sources(a) });
  if (!got) return draw();
  if (m) Object.assign(m, got, { sent: false }); else data.mine.unshift({ id: newId(), name: 'Pose ' + (data.count = (data.count || 0) + 1), ...got });
  mine = ''; save(); say('Saved. Tap the name to change it.');
}
let mine = '';
function drawMine() {
  const sig = data.mine.map(m => m.id).join() + '.';
  if (sig !== mine) {
    mine = sig; const add = document.createElement('div'); add.className = 'tmq'; add.innerHTML = '<button type="button">New pose</button>'; add.firstChild.onclick = () => keepPose();
    $('.tmgrid').replaceChildren(add, ...data.mine.map(m => {
      const d = document.createElement('div'); d.className = 'tmq'; d.innerHTML = '<button type="button"></button><input maxlength="24" aria-label="Name" autocomplete="off"><button type="button" class="x">×</button>';
      const [b, n, x] = d.children; b.style.backgroundImage = `url(${m.thumb})`; b.setAttribute('aria-label', 'Change ' + m.name); b.onclick = () => keepPose(m);
      n.value = m.name; n.onchange = () => { m.name = n.value.trim() || m.name; n.value = m.name; m.sent = false; save(); draw(); }; n.onkeydown = e => { if (e.key === 'Enter') n.blur(); };
      x.setAttribute('aria-label', 'Remove ' + m.name); let sure = 0; x.onclick = () => { if (!sure) { sure = 1; x.textContent = '✓'; say('Tap ✓ to remove ' + m.name + '.'); setTimeout(() => { sure = 0; x.textContent = '×'; }, 3500); return; } data.mine = data.mine.filter(y => y !== m); save(); say(''); };
      return d;
    }));
  }
  const l = data.mine.length ? batch() : [], fresh = data.mine.filter(m => !m.sent).length, s = $('.tmsend'); s.hidden = !l.length; if (!l.length) return;
  s.href = poseUrl(l); s.textContent = fresh ? (l.length === 1 ? 'Send 1 pose to Claude' : `Send ${l.length} poses to Claude`) : 'Send again';
}
let shown = '', segs = '';
function draw() {
  if (!card || card.hidden) return;
  const all = [...data.list, ...STARTERS], sig = all.map(m => m.id).join();
  if (sig !== shown) {   // the list is rebuilt only when it changes
    shown = sig;
    const add = document.createElement('div'), pick = document.createElement('button'); add.className = 'tmm'; pick.type = 'button'; pick.className = 'p'; pick.textContent = reading ? 'Reading…' : '+ Upload FBX'; pick.disabled = reading; pick.onclick = () => $('.tmfile').click(); add.append(pick);
    $('.tmlist').replaceChildren(add, ...all.map(m => {
      const d = document.createElement('div'); d.className = 'tmm'; d.dataset.id = m.id;
      const p = document.createElement('button'); p.type = 'button'; p.className = 'p'; p.textContent = m.prompt; p.title = m.prompt;
      p.onclick = () => playing === m.id && round && window.__av?.performing === round ? halt() : play(m, $('.tmsay').value.trim() || m.say || ''); d.append(p);
      if (!m.starter) { const x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove ' + m.prompt);
        x.onclick = () => { data.list = data.list.filter(y => y.id !== m.id); cache.delete(m.id); records('readwrite', s => s.delete('motion/' + m.id)).catch(() => { }); save(); draw(); }; d.append(x); }
      return d;
    }));
  }
  for (const d of $('.tmlist').children) d.classList.toggle('on', d.dataset.id === playing);
  $('.tmloop').setAttribute('aria-pressed', String(!!data.loop));
  if (mini) { const g = $('.tmbar .go'), s = playing ? 'Stop' : 'Play'; if (g.title !== s) { g.title = s; g.setAttribute('aria-label', s); g.innerHTML = playing ? STOP : PLAY; } $('.tmbar b').textContent = current().prompt; $('.tmbar small').textContent = note; }
  const own = data.tab === 'mine', posing = data.tab === 'pose', key = posing ? 'psec' : 'sec', lens = posing ? [2, 4, 6] : [4, 6, 10];
  if (segs !== key) {
    segs = key; $('.tmrow .seg').replaceChildren(...lens.map(n => { const b = document.createElement('button'); b.type = 'button'; b.dataset.s = n; b.textContent = n + ' s'; b.onclick = () => { data[key] = n; save(); draw(); }; return b; }));
  }
  for (const b of card.querySelectorAll('.tmrow .seg button')) b.setAttribute('aria-pressed', String(+b.dataset.s === data[key]));
  for (const b of card.querySelectorAll('.tmtabs button')) b.setAttribute('aria-pressed', String(b.dataset.tab === data.tab));
  for (const s of ['.tmlist', '.tmdo', '.tmsay', '.tmrow', '.tmkey']) $(s).hidden = own; if (own) $('.tmk').hidden = true; $('.tmmine').hidden = !own; if (own) drawMine();
  $('.tmposes').hidden = !posing; $('.tmdo').placeholder = posing ? 'How does she get there? (optional)' : 'What should she do?';
  if (posing) for (const b of card.querySelectorAll('.tmp')) {
    const d = data[b.dataset.p]; b.querySelector('i').style.backgroundImage = d?.thumb ? `url(${d.thumb})` : ''; b.querySelector('small').textContent = d ? 'Tap to change' : 'Tap to set'; b.classList.toggle('set', !!d);
  }
  $('.tmrow .tmmake').disabled = busy || !!data.wait || (posing && !(data.first && data.last));
  $('.tmkey').textContent = data.key ? 'GitHub connected. Disconnect' : 'Connect GitHub to skip the GitHub page';
  const w = data.wait, st = $('.tmst');
  if (w) {
    const s = (Date.now() - w.at) / 1000, need = NEED(w);
    if (!st.querySelector('.tmb')) { st.innerHTML = '<span></span><div class="tmb"><i></i></div><button type="button" class="lnk">Cancel</button>'; st.querySelector('button').onclick = () => stop(''); }
    st.querySelector('span').textContent = (note ? note + ' ' : '') + (w.issue && s < 90 ? 'Tap Create on GitHub, then come back. ' : 'Making "' + w.prompt + '". ') + (s < need ? 'About ' + Math.max(1, Math.ceil((need - s) / 60)) + ' min left.' : 'Almost there.');
    st.querySelector('i').style.width = Math.min(95, s / need * 95) + '%';
  } else st.textContent = note;
}
const NEED = w => 110 + w.seconds * 14;   // measured on GitHub: about 3 min for 4-6 s of motion
export async function openCard() {
  await loaded; make();
  if (document.body.classList.contains('typing')) document.querySelector('nav button[data-t=type]')?.click();
  fold(false); card.hidden = false; shown = segs = mine = ''; draw(); document.body.classList.add('tm-on');
  requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('open')));
  try { window.__av?.setFraming('full'); } catch { }
  aim();
  clearInterval(tick); tick = setInterval(() => { const a = window.__av; if (round && a?.performing === round && a.action?.getClip().name !== round) a.stopPerform();   // something else moves her now: let go
    if (round && a?.performing !== round) { round = ''; playing = null; draw(); } else if (data.wait) draw(); }, 500);
}
// she always fits in the space above the card, however tall it is
function aim() {
  if (!card?.classList.contains('open') && !document.body.classList.contains('tm-on')) return;
  const c = (mini ? 76 : high + 10) / innerHeight; try { window.__av?.setLift(c / 2, Math.max(.36, 1 - c)); } catch { }
}
export function closeCard() {
  if (!card) return; free(false); if (window.__av?.performing) window.__av.perfStay = false; lastRound(); if (round) { round = ''; playing = null; } card.classList.remove('open'); document.body.classList.remove('tm-on', 'tm-mini'); clearInterval(tick); document.activeElement?.blur?.();
  try { window.__av?.setLift(0, 1); if (!window.__av?.performing) window.__av?.setFraming('upper'); } catch { }
  setTimeout(() => { if (!card.classList.contains('open')) card.hidden = true; }, 420);
}
if (typeof document !== 'undefined') {
  const field = document.querySelector('#field');
  if (field) {
    const b = document.createElement('button'); b.type = 'button'; b.id = 'tmgo'; b.setAttribute('aria-label', 'Text to Animation'); b.innerHTML = ICON; b.onclick = openCard;
    make(); field.prepend(b);
  }
  loaded.then(() => { if (data.wait) poll(3e3); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && data.wait) poll(1500); });
  window.__textMotion = { open: openCard, close: closeCard, play, get state() { return { ...data, key: !!data.key }; } };
}
