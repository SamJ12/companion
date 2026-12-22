// V6.9.0 Text to Animation: type what she should do (and, if you like, what she should say) and watch her do it.
//
// The motion is made by NVIDIA's Kimodo on GitHub's free machines (.github/workflows/text-to-motion.yml). The app asks
// for one, waits a few minutes, picks up the finished clip from the `motions` branch and plays it on whoever is on stage:
// clips are stored per standard human bone, so every character can use every motion.
// Two ways to ask: with a GitHub key (one tap, stays in the app), or without (opens a ready-made GitHub issue to confirm).
// Finished motions, the key and anything still being made live in the beta's database on this device.
import { records } from './storage.js?v=535';

const REPO = 'SamJ12/companion', API = 'https://api.github.com/repos/' + REPO;
const FILE = 'text-to-motion.yml', DB = 'settings/motions', MAX = 24, LIMIT = 25 * 60e3;
const STARTERS = [
  ['mstarter1wave', 'Big wave'], ['mstarter1dance', 'Happy dance'], ['mstarter1jump', 'Jump and cheer'], ['mstarter1bow', 'Bow'],
].map(([id, label]) => ({ id, prompt: label, starter: true }));

let data = { key: '', list: [], wait: null, sec: 4 }, busy = false, timer = 0, playing = null, note = '';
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
  u.searchParams.set('title', '[Motion] ' + r.prompt.slice(0, 60)); u.searchParams.set('body', JSON.stringify(r));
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
async function clipOf(m) {
  if (cache.has(m.id)) return cache.get(m.id);
  let c = m.starter ? null : await records('readonly', s => s.get('motion/' + m.id)).catch(() => null);
  if (!c) { const r = await fetch(new URL('./motions/' + m.id + '.json', import.meta.url)); if (r.ok) c = await r.json(); }
  if (!validClip(c)) throw Error('Motion missing');
  cache.set(m.id, c); return c;
}
export async function play(m, line) {
  const a = window.__av; if (!a?.vrm || !a.mixer) { say('She is still loading. Try again in a moment.'); return false; }
  if (document.body.matches('.dance,.dancepick')) return false;
  let c; try { c = await clipOf(m); } catch { say('That motion could not be opened.'); return false; }
  const name = 'tm_' + c.name;
  if (!a.clips[name]) { const k = build(a, c); if (!k) return false; a.clips[name] = k; }
  if (a.performing === name) a.stopPerform();
  if (!a.perform(name, 1)) return false;
  playing = m.id; draw(); clearTimeout(play.t); play.t = setTimeout(() => { playing = null; draw(); }, c.duration * 1000);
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
async function create(prompt, line) {
  if (busy || data.wait) return;
  const r = { id: newId(), prompt, seconds: data.sec, seed: Math.floor(Math.random() * 1e6) };
  const wait = { ...r, say: line, at: Date.now() };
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
function stop(msg) { clearTimeout(timer); data.wait = null; save(); say(msg); }

// ---------- The card
const ICON = '<svg viewBox="0 0 24 24"><path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/></svg>';   // Lucide clapperboard (ISC)
const CSS = `
#tmgo{flex:none;width:38px;height:38px;margin-left:-10px;border-radius:50%;display:grid;place-items:center;color:var(--ink);opacity:.75}
#tmgo svg,#tmcard .tmmake svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#tmcard{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;justify-content:center;padding:0 10px calc(10px + var(--sb));pointer-events:none}
#tmcard[hidden]{display:none}
#tmcard .tmc{pointer-events:auto;width:100%;max-width:440px;max-height:62dvh;overflow-y:auto;overscroll-behavior:contain;border-radius:24px;padding:12px 16px 14px;display:grid;gap:10px;transform:translateY(calc(100% + 30px));opacity:0;transition:transform .45s cubic-bezier(.2,1.1,.3,1),opacity .3s;box-shadow:0 10px 40px rgba(0,0,0,.35)}
#tmcard .tmc.glass{--frost:rgba(30,30,34,.62)}[data-tone=light] #tmcard .tmc.glass{--frost:rgba(255,255,255,.7)}
#tmcard.open .tmc{transform:none;opacity:1}
#tmcard .tmh{display:flex;align-items:center;justify-content:space-between}#tmcard .tmh b{font-size:16px;font-weight:600}
#tmcard .tmh button,#tmcard .lnk{min-height:36px;font-size:15px;font-weight:600;color:var(--ink)}
#tmcard .lnk{justify-self:start;font-size:13px;font-weight:500;color:var(--dim);text-decoration:underline;text-underline-offset:3px}
#tmcard .tmrow{display:flex;gap:8px}#tmcard .seg{flex:1}
#tmcard .tmmake{flex:1.2;min-height:48px;border-radius:14px;background:#fff;color:#111;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px}
[data-tone=light] #tmcard .tmmake{background:#0d0d10;color:#fff}#tmcard .tmmake:disabled{opacity:.4}
#tmcard .tmlist{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}
#tmcard .tmm{flex:none;display:flex;align-items:center;border-radius:14px;background:rgba(127,127,127,.2)}
#tmcard .tmm .p{min-height:42px;max-width:190px;padding:0 13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}
#tmcard .tmm.on{background:#fff;color:#111}[data-tone=light] #tmcard .tmm.on{background:#0d0d10;color:#fff}
#tmcard .tmm .x{width:34px;height:42px;opacity:.6;font-size:17px}
#tmcard .tmst{display:grid;gap:7px;font-size:13px;color:var(--dim)}#tmcard .tmst:empty{display:none}
#tmcard .tmb{height:4px;border-radius:4px;background:rgba(127,127,127,.3);overflow:hidden}#tmcard .tmb i{display:block;height:100%;background:var(--ink);border-radius:4px;transition:width 1s linear}
#tmcard .tmk{display:grid;gap:8px}#tmcard .tmk[hidden]{display:none}#tmcard .tmk a{color:var(--ink)}
body.tm-on :is(#caption){bottom:calc(var(--sb) + 60dvh)}body.tm-on :is(nav,#composer,#wardbtn,#gplay,#gmenu){opacity:0!important;pointer-events:none!important}`;
let card = null, tick = 0;
const $ = s => card.querySelector(s);
function say(t) { note = t || ''; draw(); }
function make() {
  if (card) return;
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  card = document.createElement('div'); card.id = 'tmcard'; card.hidden = true;
  const keyUrl = 'https://github.com/settings/personal-access-tokens/new?name=Companion+motions&description=Lets+Companion+start+Text+to+Animation&actions=write';
  card.innerHTML = `<div class="tmc glass" role="dialog" aria-label="Text to Animation">
<div class="tmh"><b>Text to Animation</b><button type="button" class="tmx">Done</button></div>
<div class="tmlist" role="group" aria-label="Motions"></div>
<input class="tmdo" maxlength="300" placeholder="What should she do?" aria-label="What should she do?" autocomplete="off">
<input class="tmsay" maxlength="300" placeholder="What should she say? (optional)" aria-label="What should she say?" autocomplete="off">
<div class="tmrow"><div class="seg" role="group" aria-label="Length">${[4, 6, 10].map(n => `<button type="button" data-s="${n}">${n} s</button>`).join('')}</div><button type="button" class="tmmake">${ICON}<span>Create</span></button></div>
<div class="tmst" role="status"></div>
<button type="button" class="lnk tmkey"></button>
<div class="tmk" hidden><p class="note">With a GitHub key, one tap makes a motion without leaving the app. <a href="${keyUrl}" target="_blank" rel="noopener">Make a key</a>: choose only the companion repository, with Actions on "Read and write". It stays on this phone and goes only to GitHub.</p>
<div class="tmrow"><input class="tmkin" type="password" placeholder="Paste the key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"><button type="button" class="tmmake tmksave" style="flex:none;padding:0 18px">Save</button></div></div></div>`;
  document.body.append(card);
  $('.tmx').onclick = closeCard;
  $('.tmmake').onclick = () => { const t = $('.tmdo').value.trim(); document.activeElement?.blur?.(); if (t.length > 2) create(t, $('.tmsay').value.trim()); else { say('Describe the move first, like "She stretches and yawns".'); $('.tmdo').focus(); } };
  for (const b of card.querySelectorAll('.seg button')) b.onclick = () => { data.sec = +b.dataset.s; save(); draw(); };
  $('.tmkey').onclick = () => { if (data.key) { data.key = ''; save(); draw(); } else $('.tmk').hidden = !$('.tmk').hidden; };
  $('.tmksave').onclick = () => { const k = $('.tmkin').value.trim(); if (!/^(github_pat_|gh[a-z]_)\w+$/.test(k)) return say('That does not look like a GitHub key. It starts with github_pat_.'); data.key = k; $('.tmkin').value = ''; $('.tmk').hidden = true; save(); say(''); };
}
let shown = '';
function draw() {
  if (!card || card.hidden) return;
  const all = [...data.list, ...STARTERS], sig = all.map(m => m.id).join();
  if (sig !== shown) {   // the list is rebuilt only when it changes
    shown = sig;
    $('.tmlist').replaceChildren(...all.map(m => {
      const d = document.createElement('div'); d.className = 'tmm'; d.dataset.id = m.id;
      const p = document.createElement('button'); p.type = 'button'; p.className = 'p'; p.textContent = m.prompt; p.title = m.prompt;
      p.onclick = () => play(m, $('.tmsay').value.trim() || m.say || ''); d.append(p);
      if (!m.starter) { const x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove ' + m.prompt);
        x.onclick = () => { data.list = data.list.filter(y => y.id !== m.id); cache.delete(m.id); records('readwrite', s => s.delete('motion/' + m.id)).catch(() => { }); save(); draw(); }; d.append(x); }
      return d;
    }));
  }
  for (const d of $('.tmlist').children) d.classList.toggle('on', d.dataset.id === playing);
  for (const b of card.querySelectorAll('.seg button')) b.setAttribute('aria-pressed', String(+b.dataset.s === data.sec));
  $('.tmmake').disabled = busy || !!data.wait;
  $('.tmkey').textContent = data.key ? 'GitHub connected. Disconnect' : 'Connect GitHub to skip the GitHub page';
  const w = data.wait, st = $('.tmst');
  if (w) {
    const s = (Date.now() - w.at) / 1000, need = NEED(w);
    if (!st.querySelector('.tmb')) { st.innerHTML = '<span></span><div class="tmb"><i></i></div><button type="button" class="lnk">Cancel</button>'; st.querySelector('button').onclick = () => stop(''); }
    st.querySelector('span').textContent = (w.issue && s < 90 ? 'Tap Create on GitHub, then come back. ' : 'Making "' + w.prompt + '". ') + (s < need ? 'About ' + Math.max(1, Math.ceil((need - s) / 60)) + ' min left.' : 'Almost there.');
    st.querySelector('i').style.width = Math.min(95, s / need * 95) + '%';
  } else st.textContent = note;
}
const NEED = w => 110 + w.seconds * 14;   // measured on GitHub: about 3 min for 4-6 s of motion
export async function openCard() {
  await loaded; make();
  if (document.body.classList.contains('typing')) document.querySelector('nav button[data-t=type]')?.click();
  card.hidden = false; shown = ''; draw(); document.body.classList.add('tm-on');
  requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('open')));
  try { window.__av?.setLift(.2, .62); window.__av?.setFraming('full'); } catch { }
  clearInterval(tick); tick = setInterval(() => data.wait && draw(), 1000);
}
export function closeCard() {
  if (!card) return; card.classList.remove('open'); document.body.classList.remove('tm-on'); clearInterval(tick); document.activeElement?.blur?.();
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
