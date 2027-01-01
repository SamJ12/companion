// V6.18.0 Cover Story: the relationship page. She is on the cover, everything else lies straight on the page, without boxes.
//
// How it is built:
// - The engine asks show() each time it would draw its own profile. If anything goes wrong here, show() returns false and the
//   engine draws the old page as before (its parts are still in the page, only hidden).
// - All numbers come from the engine's own data (window.__profileData in start.js). Nothing is kept twice.
// - Swiping to another character uses the engine's own way: only her data changes. Her model and her room load when you leave.
// - V6.19.0 Painted Words: the page has two halves. The top stays where it is and turns into the next character: the color travels, the
//   level changes, one glides out while the other glides in, under your finger or by itself. The lower half leaves and comes back as
//   the engine does it. Everything at the top moves by transform and opacity only, handed over in one go (element.animate), so the
//   work of changing characters can't make it stutter.
// - What she says is written on the picture, the word that matters on a stroke of paint. Written once, then it stays still.
// - Built once. A new visit only changes what is different. While the page is closed nothing runs.
// - The page covers her completely, so she rests underneath (avatar.paused) as soon as she isn't talking or in the middle of something.
// - Her pictures (cover-shot.js): a new cover every day, the two further down every week. Taken here, while the page covers her and your
//   finger is off the screen, and developed on another core. Kept as files in the database; no work while you look at them.
// - V6.63.1 Kept Pictures: from the first time she is there, she has a sharp picture, and it stays until the next one is finished.
//   Uploaded: a quick one is taken by itself as soon as she stands there (hero-keep.js), with the textures she wears. From the store: her own
//   picture from there, at once (adopt). The page replaces a quick one by a full one the first time it has the time. Her small card from
//   Characters is never blown up any more: until she was loaded once it is shown as what it is, a small card.
// - The objects are prepared pictures, filled by moving a window over them. A real 3D one exists only while you look at it up close.
import { GROWN, poseFor, poseOfDay, RETIRED } from './cover-poses.js?v=6324';
import { said as herOwn, refresh } from './her-lines.js?v=6240';

const HERE = new URL('./', import.meta.url).href, WEEK = 7 * 864e5;
const today = () => new Date().toISOString().slice(0, 10);   // the engine's day key
const $ = s => root.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let root = null, sheet = null, d = null, line = 0, drawn = {};

/* ---------- her pictures ---------- */
const FADE = { cover: [.68, .92], dare: [.7, .96], feel: [.7, .96] };   // where she melts into the page: part of the picture since V6.23.0, so moving it costs less
const SLOTS = { cover: 'cover4_', dare: 'cdare4_', feel: 'cfeel4_' };
const mem = () => window.__betaMem || (window.__betaMem = new Map()), parsed = new Map();
const grown = id => { try { return window.__betaAdult?.(id) === true; } catch { return false; } };
export function kept(key) {
  const t = mem().get(key), p = parsed.get(key); if (p && p.t === t) return p.r; if (p?.url) setTimeout(() => URL.revokeObjectURL(p.url), 4000);
  if (RETIRED.includes(t?.pose) || (GROWN.includes(t?.pose) && !grown(key.slice(key.indexOf('_') + 1)))) { parsed.delete(key); return null; }   // V6.32.1: a new one is taken as soon as she is here
  if (t?.blob) { const url = URL.createObjectURL(t.blob), r = { day: !t.quick && (t.size === 2 || !key.startsWith(SLOTS.cover)) ? t.day : '2000-01-01', cut: t.cut, img: url }; parsed.set(key, { t, r, url }); return r; }   // V6.23.0: a file, not a long text
  if (typeof t !== 'string') { parsed.delete(key); return null; }
  let r = null; try { r = JSON.parse(t); } catch { } parsed.set(key, { t, r }); return r?.img ? r : null;
}
// which picture of hers is missing or old? One name, or null
export function due(id, now = today(), get = kept) {
  if (get(SLOTS.cover + id)?.day !== now) return 'cover';
  return ['dare', 'feel'].find(s => { const r = get(SLOTS[s] + id); return !r || Date.parse(now) - Date.parse(r.day) >= WEEK; }) || null;
}
const here = x => { const a = window.__av; return x.loaded === x.id && !x.switching && a?.vrm && a.texOK && !a.ctxLost && !window.__redRoom?.on ? a : null; };   // no pictures in the red room: its light would be in them
const studio = () => import('./cover-shot.js?v=6631');
// The pictures that are due, in one go: her full textures are borrowed once for all of them. She rests underneath, and the page covers her.
let shooting = false;
const has = id => !!kept(SLOTS.cover + id) && !mem().get(SLOTS.cover + id).stale;
function adopt(id, blob) { const k = SLOTS.cover + id, t = { day: today(), pose: 'store', cut: false, size: 2, blob }; mem().set(k, t); window.__heroKeep?.(k, t); if (root && open && d?.ids.includes(id)) { if (d.id === id) pictures(true); else neighbours(); } }
async function shoot(slots, { pose, full = true, still = () => open && !moving && !P } = {}) {
  const x = window.__profileData?.(), a = x && here(x); if (!a || shooting) return false; shooting = true; let back = null, ok = false;
  try {
    const S = await studio(), same = () => { const n = window.__profileData(); return n.id === x.id && here(n) === a; }; if (full) back = await S.sharp(a, x.id, () => still() && same());
    for (const slot of [].concat(slots)) {
      if (!still() || !same()) break; const name = pose || poseFor(slot) || poseOfDay(x.id, today(), grown(x.id)); let blob = null; try { blob = await S.take(a, name, x.color, FADE[slot], () => still() && same()); } catch (e) { console.warn('her picture', e); }
      if (!blob) continue; ok = true; const k = SLOTS[slot] + x.id, t = { day: today(), pose: name, cut: true, size: 2, blob, ...(full ? {} : { quick: true }) };   // size 2: V6.32.2, every cover equally big; an older one is shown until then, but counts as out of date
      mem().set(k, t); window.__heroKeep?.(k, t);
      if (root && open && d?.id === x.id) pictures(true); await new Promise(r => setTimeout(r, 120));
    }
    S.done();
  } catch (e) { console.warn('her pictures', e); } finally { back?.(); shooting = false; }
  return ok;
}
const forget = id => { for (const p of [...Object.values(SLOTS), 'hero5_']) { const t = mem().get(p + id), r = kept(p + id); if (r) mem().set(p + id, t.blob ? { ...t, day: '2000-01-01', stale: true } : JSON.stringify({ ...r, day: '2000-01-01' })); } };   // she got a new model: every picture is out of date
// the newest there is: her cover, the picture from before this version, or her small one from Cast
function cover(id, thumb) { const c = kept(SLOTS.cover + id); if (c) return { img: c.img, at: .5, kind: c.cut ? 'cut' : '' }; const h = kept('hero5_' + id); return h ? { img: h.img, at: .5, kind: 'old' } : thumb ? { img: thumb, at: .5, kind: 'small' } : null; }
function picture(el, src, then) {
  if (el.__src === src) return; el.__src = src; if (!src) { el.classList.remove('in'); el.removeAttribute('src'); return; }
  el.classList.remove('in'); const n = new Image(); n.src = src;
  (n.decode ? n.decode().catch(() => { }) : Promise.resolve()).then(() => { if (el.__src !== src) return; then?.(); el.src = src; el.classList.add('in'); });
}
function pictures(all) {
  if (all) dress(layer(d.id), here_());
  for (const s of ['dare', 'feel']) { const r = kept(SLOTS[s] + d.id); $('#pf-' + s).classList.toggle('solo', !r); const el = $(`#pf-${s}>img`); picture(el, r?.img || '', () => el.classList.toggle('cut', !!r.cut)); }
}

/* ---------- what she says on the cover. Her own words come from her AI once a day (her-lines.js); these are the app's, for when there
   are none: from how things stand between you, no AI needed. *word* is the one that gets the paint ---------- */
export function lines(x) {
  const r = x.bond.rel, L = [];
  if (r.trust < 30) L.push("I'm still a little *mad*");
  if (x.ready) L.push('Something is in the *air* today');
  if (x.quest && !x.quest.done) L.push('Did you see my *challenge?*'); if (x.quest?.done) L.push('You actually *did* it!');
  if (r.streak > 2) L.push(`${r.streak} days in a *row!*`);
  if (r.nickname) L.push(`Hey, *${r.nickname.replace(/[*\s]+/g, ' ').trim()}!*`);
  return L.concat(x.bond.stage < 3 ? ['Oh, *hi*', 'We should *talk* more'] : ['Took you *long* enough!', 'So, what did I *miss?*', 'I have an *idea*', 'Tell me *everything!*']);
}
// -> rows of words, balanced over at most two lines (three for very long ones, as some languages have)
export function setRows(text) {
  let hot = false; const W = text.trim().split(/\s+/).map(t => { const starts = t.startsWith('*'), ends = t.endsWith('*') && t.length > 1; if (starts) hot = true; const w = { t: t.replace(/\*/g, ''), hot }; if (ends) hot = false; return w; });
  if (!W.some(w => w.hot)) W[W.reduce((b, w, i) => w.t.length >= W[b].t.length ? i : b, 0)].hot = true;   // a translation: its longest word
  const all = W.reduce((n, w) => n + w.t.length + 1, 0), n = Math.min(W.length, all < 14 ? 1 : all > 42 ? 3 : 2);
  // every way to break it: short lines win, and a line doesn't end on a little word like "a" or "in"
  let best = null, least = Infinity; const size = r => r.reduce((s, w) => s + w.t.length + 1, 0);
  const cut = (rows, rest, left) => {
    if (left === 1) { const all = [...rows, rest], cost = Math.max(...all.map(size)) + all.slice(0, -1).reduce((s, r) => s + (r[r.length - 1].t.length < 4 && !/[,.!?…]$/.test(r[r.length - 1].t) ? 3.5 : 0), 0); if (cost < least) { least = cost; best = all; } return; }
    for (let k = 1; k <= rest.length - left + 1; k++) cut([...rows, rest.slice(0, k)], rest.slice(k), left - 1);
  }; cut([], W, n);
  return best;
}
// hers if there are any, with the two facts of the app that can come true during the day. own: already in your language
export function sayings(x, own = herOwn(x)) {
  const app = lines(x); if (own.length < 3) return app.map(t => ({ t }));
  const news = []; if (x.ready) news.push({ t: 'Something is in the *air* today' }); if (x.quest?.done) news.push({ t: 'You actually *did* it!' }); return [...own.slice(0, 1).map(t => ({ t, own: true })), ...news, ...own.slice(1).map(t => ({ t, own: true }))];
}
const turn_ = new Map();   // each visit goes on where the last one stopped
let words = 0; const freshWords = () => { clearTimeout(words); const id = d.id, still = () => open && !moving && d.id === id; words = setTimeout(() => { if (still() && !document.hidden) refresh(window.__profileData(), still); }, 2600); };   // only if you stay: swiping past costs nothing
function write(wait = 0) {
  const el = $('#pf-say'), L = sayings(d), now = L[line % L.length], raw = now.t, plain = raw.replace(/\*/g, ''), said = now.own ? plain : d.tr(plain), rows = setRows(said === plain ? raw : said);
  turn_.set(d.id, line + 1); let t = 0; el.getAnimations?.().forEach(a => a.cancel()); el.style.setProperty('--her', d.color); el.style.setProperty('--wait', wait + 'ms'); el.setAttribute('aria-label', said);
  el.innerHTML = rows.map(r => { const z = Math.min(36, 250 / ((r.reduce((s, w) => s + w.t.length + .7, 0)) * .47)); return `<span class="pf-row" aria-hidden="true" style="--z:${z.toFixed(1)}">${r.map(w => { const time = Math.max(170, w.t.length * 58), lead = w.hot ? 200 : 0, h = `<span class="pf-w${w.hot ? ' hot' : ''}" style="--t:${t + lead}ms;--d:${time + 150}ms">${w.hot ? `<i style="--m:url(${HERE}profile/paint-${(line + plain.length) % 3}.webp);--pt:${t}ms"></i>` : ''}<span>${esc(w.t)}</span></span>`; t += time + lead; return h; }).join(' ')}</span>`; }).join('');
}
const first = () => { if (!turn_.has(d.id)) turn_.set(d.id, d.bond.rel.trust < 30 ? 0 : Math.floor(Math.random() * 12)); return turn_.get(d.id); };   // not the same one every morning
const hush = ms => { const el = $('#pf-say'); if (!calm.matches) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease-in', fill: 'forwards' }); };

/* ---------- the top: two of everything, one leaves and one arrives ---------- */
const stage = new Map(); let mid = null, cur = null, moving = false, T = 0;
const NAMES = ['glow', 'num', 'her', 'who'];
function layer(id) {
  let L = stage.get(id); if (L) return L; L = {};
  const add = (box, tag, cls, more = {}) => { const e = Object.assign(document.createElement(tag), more); e.className = 'pf-lay ' + cls; $(box).append(e); return e; };
  L.glow = add('#pf-glows', 'div', 'pf-glow'); L.num = add('#pf-nums', 'div', 'pf-num'); L.her = add('#pf-hers', 'div', 'pf-her'); L.img = document.createElement('img'); L.img.alt = ''; L.img.draggable = false; L.her.append(L.img);
  L.who = add('#pf-whos', 'div', 'pf-who'); L.who.innerHTML = '<p></p><h1></h1>'; for (const n of NAMES) { L[n].style.opacity = 0; L[n].style.visibility = 'hidden'; } stage.set(id, L); return L;
}
function dress(L, x) {
  const set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  if (L.color !== x.color) { L.color = x.color; L.glow.style.setProperty('--her', x.color); L.num.style.setProperty('--her', x.color); }
  set(L.num, String(x.level)); L.num.classList.toggle('two', x.level > 9); set(L.who.firstChild, `You & ${x.name}`); set(L.who.lastChild, x.title); L.who.lastChild.classList.toggle('long', x.title.length > 13);
  const c = cover(x.id, x.thumb); picture(L.img, c?.img || '', () => { L.her.className = 'pf-lay pf-her ' + c.kind; L.her.style.setProperty('--at', c.at); });
}
const here_ = () => ({ id: d.id, name: d.name, color: d.color, level: d.bond.level, title: d.titles[d.bond.stage - 1] || '', thumb: d.thumb });
const beside = dir => d.ids[(d.ids.indexOf(d.id) + dir + d.ids.length) % d.ids.length];
function neighbours() {   // the ones to the left and right are ready before you swipe; the others are let go
  if (!open || moving || d.ids.length < 2) return; const want = new Set([d.id, beside(1), beside(-1)]);
  for (const id of want) if (id !== d.id) dress(layer(id), d.peek(id)); for (const [id, L] of stage) if (!want.has(id)) { for (const n of NAMES) L[n].remove(); stage.delete(id); }
}
const ease = x => x * x * (3 - 2 * x), lim = x => x < 0 ? 0 : x > 1 ? 1 : x;
// how everything stands at t: 0 is she, 1 the one on the right, -1 the one on the left
export function scene(t, w = 390) {
  const s = Math.sign(t) || 1, k = Math.abs(t), px = x => `translateX(${x.toFixed(1)}px)`;
  return { mid: [k ? ease(lim(k * 2)) : 0, 'none'],   // the color travels through the shades between the two, never through grey
    out: { glow: [1, 'none'], num: [1 - ease(lim(k * 1.7)), `translateY(${(-k * 46).toFixed(1)}px)`], her: [1 - ease(lim(k * 2 - .9)), `${px(-s * k * w * .9)} scale(${(1 - k * .06).toFixed(4)})`], who: [1 - ease(lim(k * 2.2)), px(-s * k * 44)] },
    in: { glow: [ease(lim(k * 2 - 1)), 'none'], num: [ease(lim(k * 1.7 - .7)), `translateY(${((1 - k) * 46).toFixed(1)}px)`], her: [ease(lim(k * 5)), `${px(s * (1 - k) * w * 1.12)} scale(${(.94 + k * .06).toFixed(4)})`], who: [ease(lim(k * 2 - 1)), px(s * (1 - k) * 44)] } };
}
const wide = () => Math.min(innerWidth, 560);
const put1 = (e, [o, tr]) => { e.style.visibility = o > .004 ? 'visible' : 'hidden'; e.style.opacity = o; e.style.transform = tr; };
let pair = '';
function ready(from, to) {   // who lies over whom, and the shade in between
  if (pair === from + '>' + to) return; pair = from + '>' + to; const A = stage.get(from), B = stage.get(to);
  mid.style.setProperty('--her', `color-mix(in oklch, ${A.color}, ${B.color})`); A.glow.style.zIndex = A.her.style.zIndex = 0; mid.style.zIndex = 1; B.glow.style.zIndex = 2; B.her.style.zIndex = 1;
}
function place(t) {
  T = t; const A = stage.get(cur), to = t ? beside(Math.sign(t)) : null, B = to && stage.get(to), S = scene(t, wide()); if (B) ready(cur, to);
  for (const [id, L] of stage) if (L !== A && L !== B) for (const n of NAMES) L[n].style.visibility = 'hidden';
  for (const n of NAMES) { put1(A[n], S.out[n]); if (B) put1(B[n], S.in[n]); } put1(mid, S.mid);
}
// hands the whole movement over at once
function glide(to, ms, soft) {
  const from = T, dir = Math.sign(to || from) || 1, next = beside(dir), A = stage.get(cur), B = stage.get(next), N = 26, w = wide(), steps = []; ready(cur, next);
  for (let i = 0; i <= N; i++) { const x = i / N, e = soft ? (x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2) : 1 - (1 - x) ** 3; steps.push(scene(from + (to - from) * e, w)); }
  const run = [], go = (e, f) => { e.style.visibility = 'visible'; run.push(e.animate(steps.map(s => { const [o, tr] = f(s); return { opacity: o, transform: tr === 'none' ? 'translateX(0px)' : tr }; }), { duration: ms, fill: 'both' })); };
  if (calm.matches) { place(0); return Promise.resolve(); }
  for (const n of NAMES) { go(A[n], s => s.out[n]); go(B[n], s => s.in[n]); } go(mid, s => s.mid);
  return Promise.all(run.map(a => a.finished.catch(() => { }))).then(() => () => run.forEach(a => a.cancel()));
}

/* ---------- the page ---------- */
const CSS = `
@font-face{font-family:Caveat;src:url(${HERE}fonts/caveat-500.woff2) format('woff2');font-weight:500;font-display:swap}
#sh-bond.pf{--pbg:#08070b;--pline:rgba(255,255,255,.17);background:var(--pbg)!important}
[data-tone=light] #sh-bond.pf{--pbg:#f6f4f8;--pline:rgba(20,14,30,.13)}
#sh-bond.pf .sbody{padding:0 0 calc(var(--sb) + 112px);gap:0;-webkit-mask-image:none;mask-image:none}
#sh-bond.pf .sbody>:not(#pf){display:none!important}
#sh-bond.pf .x{top:calc(var(--st) + 12px);right:14px;width:40px;height:40px;background:rgba(10,6,14,.42);color:#fff}
#pf{--friend:#4ba3ff;--crew:#ffb01f;--romance:#ff4d6d;color:var(--ink);letter-spacing:-.01em;overflow-x:clip;overflow-y:visible;flex:none}
#pf button{color:inherit;text-align:inherit}#pf :is(h1,h2,h3,p,dl,dd){margin:0;padding:0}#pf h2{font-size:32px;line-height:1.06;font-weight:700;letter-spacing:-.05em;text-wrap:balance}
[data-tone=light] #pf{--friend:#1677e6;--crew:#d97a00;--romance:#e02249}
.pf-top{position:relative;height:calc(var(--st) + 612px);overflow-x:clip;overflow-y:visible;touch-action:pan-y;-webkit-user-select:none;user-select:none}
#pf-glows,#pf-nums,#pf-hers,#pf-whos{position:absolute;inset:0;isolation:isolate}#pf-hers{overflow:hidden}#pf-whos,#pf-nums{pointer-events:none}.pf-lay{position:absolute;inset:0}.pf-top.go .pf-lay{will-change:transform,opacity}
/* the glow keeps a graphics layer of its own, always: Safari paints nothing above the start of a scrolling page that has none, and the
   color was cut off when the page was pulled down (V6.23.0 to V6.24.1) */
.pf-glow,.pf-glow::before{will-change:transform,opacity}
.pf-glow{background:radial-gradient(95% 62% at 50% 36%,color-mix(in srgb,var(--her) 88%,#fff 4%),color-mix(in srgb,var(--her) 46%,#1a0c1c) 52%,transparent 100%)}
[data-tone=light] .pf-glow{background:radial-gradient(95% 62% at 50% 36%,color-mix(in srgb,var(--her) 82%,#fff),color-mix(in srgb,var(--her) 48%,#fff) 56%,transparent 100%)}
/* pulled down: the same color goes on above the top edge (same shape, stretched) and fades into the page */
/* black mode: the colors of the top edge itself, carried on upwards and faded out slowly; stretched like in white mode they were black at once */
.pf-glow::before{content:"";position:absolute;inset:-480px 0 auto;height:480px;background:linear-gradient(90deg,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 45.1%,transparent) 0%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 58.9%,transparent) 10%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 70.6%,transparent) 20%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 79.7%,transparent) 30%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 85.4%,transparent) 40%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 87.4%,transparent) 50%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 85.4%,transparent) 60%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 79.7%,transparent) 70%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 70.6%,transparent) 80%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 58.9%,transparent) 90%,color-mix(in srgb,color-mix(in srgb,var(--her) 46%,#1a0c1c) 45.1%,transparent) 100%);-webkit-mask-image:linear-gradient(to top,#000,rgba(0,0,0,.93) 18%,rgba(0,0,0,.72) 38%,rgba(0,0,0,.42) 60%,rgba(0,0,0,.15) 82%,transparent);mask-image:linear-gradient(to top,#000,rgba(0,0,0,.93) 18%,rgba(0,0,0,.72) 38%,rgba(0,0,0,.42) 60%,rgba(0,0,0,.15) 82%,transparent)}
[data-tone=light] .pf-glow::before{inset:-160px 0 auto;height:160px;transform:scaleY(2.4);transform-origin:50% 100%;-webkit-mask-image:none;mask-image:none;background:radial-gradient(95% calc((var(--st) + 612px)*.62) at 50% calc(100% + (var(--st) + 612px)*.36),color-mix(in srgb,var(--her) 82%,#fff),color-mix(in srgb,var(--her) 48%,#fff) 56%,transparent 100%)}
.pf-num{inset:calc(var(--st) + 2px) -6px auto auto;line-height:.78;font-weight:700;font-size:clamp(350px,102vw,430px);letter-spacing:-.07em;padding:24px 22px 24px 0;color:transparent;background:linear-gradient(#fff 22%,color-mix(in srgb,var(--her) 60%,#fff) 92%);-webkit-background-clip:text;background-clip:text}
.pf-num.two{font-size:clamp(250px,72vw,310px)}
.pf-her{inset:calc(var(--st) + 26px) auto auto calc(50% - 24px - var(--at,.5)*536px);width:536px;height:536px;-webkit-mask-image:linear-gradient(#000 68%,transparent 92%);mask-image:linear-gradient(#000 68%,transparent 92%)}.pf-her img{display:block;width:100%;height:100%;opacity:0;transition:opacity .45s ease;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;pointer-events:none}.pf-her img.in{opacity:1}
.pf-her.cut,.pf-scene>img.cut{-webkit-mask-image:none!important;mask-image:none!important}
.pf-her.old{left:-46px;width:430px;height:538px;-webkit-mask-image:linear-gradient(#000 70%,transparent 94%);mask-image:linear-gradient(#000 70%,transparent 94%)}.pf-her.small{top:calc(var(--st) + 84px);left:calc(50% - 99px);width:198px;height:264px;border-radius:26px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.22),0 24px 50px -18px rgba(0,0,0,.6);-webkit-mask-image:none;mask-image:none}.pf-her.small img{object-fit:cover}
.pf-fade{position:absolute;inset:auto 0 0;height:300px;background:linear-gradient(transparent,var(--pbg) 74%);pointer-events:none}
/* her words */
@font-face{font-family:Chewy;src:url(${HERE}fonts/chewy.woff2) format('woff2');font-display:block}
#pf-say{position:absolute;right:26px;bottom:178px;text-align:right;pointer-events:none;color:#fff;transform:rotate(-6deg);transform-origin:100% 100%;font-family:Chewy,Fredoka,system-ui,sans-serif;line-height:1.06;letter-spacing:0;--light:color-mix(in oklch,var(--her) 26%,#fff);--deep:color-mix(in srgb,var(--her) 26%,#0a0610);--soft:0 1px 14px color-mix(in srgb,var(--her) 28%,rgba(8,4,12,.8))}
[data-tone=light] #pf-say{color:var(--deep);--light:color-mix(in oklch,var(--her) 52%,#fff);--soft:0 0 14px rgba(255,255,255,.95),0 0 5px rgba(255,255,255,.8)}
.pf-row{display:block;position:relative;width:max-content;margin-left:auto;white-space:nowrap;font-size:calc(var(--z)*1px)}.pf-w{display:inline-block;position:relative}.pf-w:not(.hot){text-shadow:var(--soft)}.pf-w.hot{color:var(--deep);margin-inline:.34em .3em}.pf-w.hot:first-child{margin-left:0}.pf-w.hot+.pf-w.hot{margin-left:0}
.pf-w>span{position:relative;display:inline-block;padding:.2em .14em;margin:-.2em -.14em;-webkit-mask:linear-gradient(98deg,#000 46%,transparent 54%) 100% 0/220% 100% no-repeat;mask:linear-gradient(98deg,#000 46%,transparent 54%) 100% 0/220% 100% no-repeat;animation:pf-pen var(--d) calc(var(--t) + var(--wait)) cubic-bezier(.45,.05,.5,1) both}@keyframes pf-pen{to{-webkit-mask-position:0 0;mask-position:0 0}}
.pf-w>i{position:absolute;inset:-.07em -.52em -.12em -.32em;background:var(--light);-webkit-mask:var(--m) 0 0/100% 100% no-repeat;mask:var(--m) 0 0/100% 100% no-repeat;animation:pf-pull .46s calc(var(--pt) + var(--wait)) cubic-bezier(.5,.05,.2,1) both}@keyframes pf-pull{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.pf-who{display:flex;flex-direction:column;justify-content:flex-end;inset:0 24px 62px}.pf-who p{font-size:17px;line-height:48px;opacity:.88}
.pf-turn{position:absolute;right:14px;bottom:calc(62px + clamp(38px,12.4vw,56px));z-index:2;display:flex}.pf-turn button{width:44px;height:48px;display:grid;place-items:center}.pf-turn svg{width:26px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#pf h1{font-size:clamp(38px,12.4vw,56px);line-height:1;font-weight:700;letter-spacing:-.06em;text-wrap:balance}#pf h1.long{font-size:clamp(30px,9.4vw,42px)}
.pf-xp{position:absolute;inset:auto 24px 6px;width:auto;padding:0 0 8px}.pf-xp i{display:block;height:4px;border-radius:2px;background:var(--pline);overflow:hidden}.pf-xp i::after{content:"";display:block;height:4px;border-radius:2px;background:#fff;transform-origin:0 0;transform:scaleX(var(--v,0));transition:transform .9s cubic-bezier(.2,.9,.2,1)}
[data-tone=light] .pf-xp i::after{background:var(--ink)}.pf-xp span{display:block;margin-top:9px;font-size:14px;color:var(--dim)}
.pf-ways{display:flex;justify-content:center;gap:6px;padding:20px 16px 0}.pf-ways>button{flex:1;min-width:0;text-align:center!important;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}.pf-ways>button:active{transform:scale(.95)}
.pf-obj{position:relative;display:block;width:100%;max-width:178px;aspect-ratio:1;margin:auto}.pf-obj img{position:absolute;inset:0;width:100%;height:100%}
.pf-obj>span{position:absolute;inset:0;overflow:hidden;transform:translateY(calc((1 - var(--f,0))*100%))}.pf-obj>span img{transform:translateY(calc((var(--f,0) - 1)*100%))}
.pf-obj>span,.pf-obj>span img{transition:transform 1.1s cubic-bezier(.25,.8,.25,1)}#pf.still :is(.pf-obj>span,.pf-obj>span img,.pf-xp i::after){transition:none}
.pf-ways b{display:block;font-size:21px;line-height:1.2;font-weight:600;letter-spacing:-.04em;margin-top:2px}.pf-ways em{display:block;font-style:normal;font-size:14px;color:var(--dim)}.pf-ways u{display:block;text-decoration:none;font-size:13px;font-weight:600;color:var(--c);margin-top:7px}
.pf-ways.three b{font-size:17px}.pf-ways.three em{font-size:13px}
.pf-pips{display:flex;gap:4px;width:92px;margin:10px auto 0}.pf-pips i{flex:1;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--c) var(--w),var(--pline) 0)}
.pf-scene{position:relative;display:grid;align-content:center;height:430px;padding:0 24px}.pf-scene::before{content:"";position:absolute;inset:-60px 0;background:radial-gradient(74% 50% at var(--x) 52%,color-mix(in srgb,var(--g) 62%,#120b18),transparent)}
[data-tone=light] .pf-scene::before{background:radial-gradient(74% 50% at var(--x) 52%,color-mix(in srgb,var(--g) 46%,#fff),transparent)}
.pf-scene>*{position:relative}.pf-scene>img{position:absolute;bottom:0;width:468px;height:468px;max-width:none;opacity:0;transition:opacity .45s;-webkit-mask-image:linear-gradient(#000 70%,transparent 96%);mask-image:linear-gradient(#000 70%,transparent 96%);pointer-events:none}.pf-scene>img.in{opacity:1}
#pf-dare{--x:78%;--g:var(--her);margin-top:96px}#pf-dare>img{right:-190px}#pf-dare>div{width:min(47%,230px)}#pf-dare h2{font-size:28px;overflow-wrap:anywhere}#pf-dare p{margin-bottom:8px;opacity:.85}
#pf-dare.solo{height:auto;padding-block:40px;margin-top:30px}#pf-dare.solo>div{width:auto}
.pf-go{display:inline-flex;align-items:center;height:46px;padding:0 20px;margin-top:20px;border-radius:23px;background:var(--ink);color:var(--pbg)!important;font-weight:600;transition:transform .15s}.pf-go:active{transform:scale(.95)}.pf-won{margin-top:18px;font-size:20px;font-weight:600}
.pf-shots{display:block;width:100%;padding:34px 0 0}.pf-shots>span:first-child{display:flex;align-items:baseline;justify-content:space-between;padding:0 24px}.pf-shots>span:first-child em{font-style:normal;color:var(--dim)}
.pf-fan{display:block;position:relative;height:330px;pointer-events:none}.pf-none{display:block;padding:14px 24px 30px;font-size:17px;line-height:1.4;color:var(--dim)}
.pf-print{position:absolute;display:block;overflow:hidden;background:#fff;border-radius:14px;padding:8px 8px 0;box-shadow:0 24px 36px -12px rgba(0,0,0,.75);color:#1b1820}[data-tone=light] .pf-print{box-shadow:0 18px 32px -10px rgba(40,24,60,.4)}
.pf-print>i{display:block;position:relative;height:calc(100% - 8px);border-radius:8px;overflow:hidden;background:linear-gradient(160deg,var(--a),var(--b))}.pf-print img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pf-print em{position:absolute;inset:0;display:grid;place-content:center;padding:12px;text-align:center;font:500 25px/1.05 Caveat,cursive;color:#fff;overflow-wrap:anywhere}
.pf-fan .pf-print{left:50%;top:32px;width:174px;height:236px;margin-left:-87px;transition:transform .5s cubic-bezier(.3,1.3,.5,1)}.pf-print.l{transform:translate(-112px,34px) rotate(-11deg)}.pf-print.r{transform:translate(114px,26px) rotate(9deg)}.pf-print.m{transform:rotate(-2deg)}
.pf-shots:active .l{transform:translate(-124px,28px) rotate(-15deg)}.pf-shots:active .r{transform:translate(126px,20px) rotate(13deg)}
#pf-feel{--x:22%;--g:#4f6fd8;margin-top:22px;height:500px}#pf-feel>img{left:-190px}#pf-feel>div{margin-left:auto;width:38%}#pf-feel h2{font-size:26px;margin-bottom:14px}#pf-feel dl>div{margin-bottom:11px}#pf-feel dd{font-size:46px;line-height:.95;font-weight:700;letter-spacing:-.06em}#pf-feel dt{font-size:14px;color:var(--dim)}
#pf-feel.solo{height:auto;padding-block:34px 10px}#pf-feel.solo>div{width:auto;margin:0}#pf-feel.solo dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px}
.pf-text{padding:22px 24px 0;font-size:21px;line-height:1.36;letter-spacing:-.018em;text-wrap:pretty}.pf-text span{color:var(--dim)}.pf-text ul{list-style:none;margin:18px 0 0;padding:0;font-size:16px;line-height:1.45}.pf-text li{padding:3px 0}
.pf-diary{display:block;width:100%;padding:56px 28px 0}.pf-diary b{display:block;font:500 33px/1.14 Caveat,cursive;letter-spacing:0}.pf-diary span{display:block;margin-top:14px;font-size:14px;color:var(--dim)}
.pf-end{padding:70px 24px 0;text-align:center}.pf-end b{display:block;font-size:clamp(160px,50vw,230px);line-height:.8;font-weight:700;letter-spacing:-.08em;padding:.06em .08em .06em 0;color:transparent;background:linear-gradient(#fff 14%,var(--her) 96%);-webkit-background-clip:text;background-clip:text}[data-tone=light] .pf-end b{background-image:linear-gradient(color-mix(in srgb,var(--her) 60%,#fff),var(--her) 96%)}
.pf-end p{margin-top:14px!important;font-size:22px;font-weight:600;letter-spacing:-.03em}.pf-end span{display:block;margin-top:8px;color:var(--dim)}
.pf-foot{display:grid;justify-items:center;gap:6px;padding:46px 24px 0}.pf-foot button{min-height:44px;font-weight:500}.pf-foot #resetbrain{width:auto;font-size:14px;color:var(--dim)!important;background:none;border:0;box-shadow:none}
#sh-bond.pf .sbody>#pf{opacity:1!important;transform:none!important;transition:none!important}
#pf-low{transition:opacity .42s ease,transform .55s cubic-bezier(.22,1,.36,1)}.sbody.swapout #pf-low{opacity:0!important;transform:translateY(16px);transition:opacity .2s ease,transform .24s ease-in}.sbody.swapin #pf-low{opacity:0!important;transform:translateY(16px);transition:none}
#pfo{position:fixed;inset:0;z-index:30;display:none;overflow:hidden auto;overscroll-behavior:contain;color:#fff;background:radial-gradient(90% 50% at 50% 32%,color-mix(in srgb,var(--c) 44%,#15131c),#0b0a10 78%);letter-spacing:-.01em}#pfo.on{display:block}
#pfo>div{max-width:480px;min-height:100%;margin:auto;padding:calc(var(--st) + 10px) 22px calc(var(--sb) + 24px);display:flex;flex-direction:column}#pfo button{color:inherit}#pfo :is(h2,p){margin:0;padding:0}
.pfo-x{align-self:flex-start;width:46px;height:46px;margin-left:-10px;display:grid;place-items:center;flex:none}.pfo-x svg{width:26px;stroke:#fff;stroke-width:2.4;stroke-linecap:round}
#pfo canvas,.pfo-still{width:min(330px,84vw,44vh);aspect-ratio:1;margin:auto;touch-action:none;cursor:grab}.pfo-still{position:relative;display:block}
#pfo h2{font-size:42px;line-height:1.08;font-weight:600;letter-spacing:-.05em;margin-top:2px}
.pfo-steps{display:flex;gap:5px;margin:20px 0 18px}.pfo-steps div{flex:1;min-width:0;font-size:12px;line-height:1.25;color:#bdb9c8}.pfo-steps i{display:block;height:7px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,var(--c) var(--w),rgba(255,255,255,.17) 0)}.pfo-steps .on{color:#fff;font-weight:600}
.pfo-next{display:flex;align-items:center;gap:14px;justify-content:space-between;padding-top:16px;border-top:1px solid rgba(255,255,255,.14)}.pfo-next strong{display:block;font-size:17px;font-weight:600;letter-spacing:-.02em}.pfo-next span{font-size:14px;line-height:1.4;color:#d2cfdb}#pfo .pf-go{margin:0;flex:none;background:#fff;color:#111015!important;white-space:nowrap}
.pfo-roll{flex:1;display:flex;align-items:center;gap:16px;margin:0 -22px;padding:18px 44px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.pfo-roll::-webkit-scrollbar{display:none}
.pfo-roll .pf-print{position:relative;flex:0 0 100%;height:min(500px,64vh);scroll-snap-align:center;border-radius:26px;padding:12px 12px 0}.pfo-roll .pf-print>i{height:calc(100% - 104px);border-radius:16px}.pfo-roll .pf-print em{font-size:44px;padding:26px}
.pfo-cap{position:absolute;inset:auto 24px 0;height:100px;display:grid;align-content:center;font:500 24px/1.05 Caveat,cursive}.pfo-cap b{font-weight:500;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.pfo-cap small{font:400 13px/1.7 Inter,system-ui,sans-serif;color:#66616f}
[data-tone=light] #pfo{color:#17131d;background:radial-gradient(90% 50% at 50% 32%,color-mix(in srgb,var(--c) 34%,#fff),#f6f4f8 78%)}[data-tone=light] .pfo-x svg{stroke:#17131d}
[data-tone=light] .pfo-steps div{color:#6b6575}[data-tone=light] .pfo-steps .on{color:#17131d}[data-tone=light] .pfo-steps i{background:linear-gradient(90deg,var(--c) var(--w),rgba(20,14,30,.13) 0)}
[data-tone=light] .pfo-next{border-color:rgba(20,14,30,.13)}[data-tone=light] .pfo-next span{color:#5c5666}[data-tone=light] #pfo .pf-go{background:#17131d;color:#fff!important}
@media(prefers-reduced-motion:reduce){#pf *,#pfo *{transition:none!important}}`;

const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function build() {
  sheet = document.querySelector('#sh-bond'); const body = sheet.querySelector('.sbody');
  const st = document.createElement('style'); st.id = 'pf-css'; st.textContent = CSS; document.head.append(st);
  root = document.createElement('div'); root.id = 'pf';
  root.innerHTML = `<div class="pf-top"><div id="pf-glows"><div class="pf-lay pf-glow" style="visibility:hidden"></div></div><div id="pf-nums" aria-hidden="true"></div><div id="pf-hers"></div><div class="pf-fade"></div><div id="pf-whos"></div><div id="pf-say" role="status" data-noi18n></div>
<div class="pf-turn"><button type="button" data-go="-1" aria-label="Previous character">${ARROW('M15 6l-6 6 6 6')}</button><button type="button" data-go="1" aria-label="Next character">${ARROW('M9 6l6 6-6 6')}</button></div><button type="button" class="pf-xp" data-page="road"><i></i><span></span></button></div>
<div id="pf-low"><div class="pf-ways"></div>
<section class="pf-scene" id="pf-dare"><img alt="" draggable="false"><div><p></p><h2></h2><button type="button" class="pf-go" data-talk>Tell her</button><div class="pf-won">+6</div></div></section>
<button type="button" class="pf-shots"><span><h2>Moments</h2><em></em></span><span class="pf-fan"></span><span class="pf-none">Your first moment is still ahead. The big ones get kept here, with a picture of her and what she said.</span></button>
<section class="pf-scene" id="pf-feel"><img alt="" draggable="false"><div><h2>How she feels</h2><dl></dl></div></section>
<section class="pf-text"><p></p><ul></ul></section>
<button type="button" class="pf-diary" data-page="thoughts"><b data-noi18n></b><span></span></button>
<section class="pf-end"><b></b><p></p><span></span></section>
<div class="pf-foot"><button type="button" data-page="thoughts">Her diary and what she remembers</button><button type="button" data-page="road">Your road</button></div></div>`;
  body.prepend(root); mid = $('#pf-glows').firstChild; document.fonts?.load?.('36px Chewy').catch(() => { }); for (let i = 0; i < 3; i++) new Image().src = `${HERE}profile/paint-${i}.webp`; $('.pf-foot').append(document.querySelector('#resetbrain'));   // the same button as before, with everything it does
  root.addEventListener('click', tap); for (const n of ['scroll', 'touchstart', 'touchmove', 'touchend']) body.addEventListener(n, () => { moved = Date.now(); }, { passive: true }); touch($('.pf-top'));
  new MutationObserver(() => opened(sheet.classList.contains('open'))).observe(sheet, { attributes: true, attributeFilter: ['class'] });
}
let besides = 0;
const put = (sel, t) => { if (drawn[sel] !== t) { drawn[sel] = t; $(sel).textContent = t; } };
const html = (sel, t) => { if (drawn[sel] !== t) { drawn[sel] = t; $(sel).innerHTML = t; } };
export const reach = (pts, tier, gates) => tier >= 5 ? 4 : tier - 1 + Math.max(0, Math.min(1, (pts - (gates[tier - 1] || 0)) / (gates[tier] - (gates[tier - 1] || 0))));   // 0 to 4: whole steps, and how far into the next
const way = k => { const s = d.paths.s, t = s.tier[k], P = d.PATHS[k]; return { k, P, t, v: reach(s.pts[k], t, d.gates), left: t < 5 ? Math.max(0, Math.ceil(d.gates[t] - s.pts[k])) : 0, ready: !!d.paths.ready(k), next: t < 5 ? P.moments[t] : null }; };
const TINT = { friend: ['#8fd0ff', '#2c6fe0'], crew: ['#ffd36b', '#f07a12'], romance: ['#ff9db0', '#d41f48'] };
const object = k => `<img src="${HERE}profile/${k}-empty.webp" alt="" decoding="async"><span><img src="${HERE}profile/${k}-full.webp" alt="" decoding="async"></span>`;
const SPAN = { friend: [.163, .867], crew: [.263, .731], romance: [.119, .854] };   // where each object ends in its picture, top and bottom
const height = (k, v) => { const [a, b] = SPAN[k], f = v <= 0 ? 0 : v >= 4 ? 1 : .06 + .88 * v / 4; return (1 - b + (b - a) * f).toFixed(3); };
const shots = () => d.paths.s.moments.filter(m => d.ways.includes(m.path)).slice().reverse();
const shot = m => d.pic(`mo_${d.id}_${m.id}`) || d.pic(`selfie_${d.id}_${m.id}`);
const print = (m, cls, cap = '') => { const p = shot(m); return `<span class="pf-print ${cls}" style="--a:${TINT[m.path][0]};--b:${TINT[m.path][1]}"><i>${p ? `<img src="${p}" alt="" decoding="async">` : `<em data-noi18n>${esc(m.quote || m.name)}</em>`}</i>${cap}</span>`; };

function render() {
  const b = d.bond, r = b.rel, l = b.level, top = l >= d.levels, pr = b.progress, W = d.ways.map(way), first = cur === null;
  root.style.setProperty('--her', d.color); d.ready = W.some(w => w.ready);
  dress(layer(d.id), here_()); if (!moving) { cur = d.id; pair = ''; place(0); }
  put('.pf-xp span', top ? 'Max level' : `Level ${l}, ${Math.max(0, Math.ceil(pr.need - pr.cur))} XP to the next one`);
  $('.pf-turn').style.visibility = d.ids.length > 1 ? '' : 'hidden';
  // the ways it can go
  $('.pf-ways').classList.toggle('three', W.length > 2);
  html('.pf-ways', W.map(w => `<button type="button" data-way="${w.k}" style="--c:var(--${w.k})"><span class="pf-obj">${object(w.k)}</span><b>${esc(w.P.tiers[w.t - 1])}</b><em>${esc(w.P.name)}</em><span class="pf-pips">${[0, 1, 2, 3].map(i => `<i style="--w:${Math.round(Math.max(0, Math.min(1, w.v - i)) * 100)}%"></i>`).join('')}</span>${w.ready ? '<u>Something in the air</u>' : ''}</button>`).join(''));
  // her challenge
  const q = d.quest; $('#pf-dare').style.display = q ? '' : 'none';
  if (q) { put('#pf-dare p', q.done ? 'You did it' : `${d.name} dares you`); put('#pf-dare h2', q.text); $('#pf-dare .pf-go').style.display = q.done ? 'none' : ''; $('.pf-won').style.display = q.done ? '' : 'none'; }
  // moments
  const M = shots(); put('.pf-shots em', `${M.length} of ${W.length * 4}`); $('.pf-fan').style.display = M.length ? '' : 'none'; $('.pf-none').style.display = M.length ? 'none' : '';
  const key = d.id + M.slice(0, 3).map(m => m.id + !!shot(m)).join(); if (drawn.fan !== key) { drawn.fan = key; $('.pf-fan').innerHTML = [2, 1, 0].filter(i => M[i]).map(i => print(M[i], 'mrl'[i])).join(''); }
  // how she feels
  const word = v => v >= 85 ? 'Unshakable' : v >= 70 ? 'Strong' : v >= 50 ? 'Solid' : v >= 30 ? 'Growing' : 'Fragile', e = d.energy;
  html('#pf-feel dl', [['Trust', r.trust, word(r.trust)], ['Affection', r.affection, word(r.affection)], ['Fun', r.fun, r.fun >= 70 ? 'Hilarious' : r.fun >= 45 ? 'Good vibes' : 'Quiet'], ['Energy', e, e >= 70 ? 'Full of life' : e >= 35 ? 'Okay' : 'Worn out']].map(([n, v, w]) => `<div><dd>${Math.round(v)}</dd><dt><span>${n}</span> · <span>${w}</span></dt></div>`).join(''));
  const w = d.life.world, day = d.life.day, h = new Date().getHours(), now = day?.[h < 5 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 22 ? 'evening' : 'night'], told = w?.secrets?.filter(x => x.told).length;
  html('.pf-text p', `${esc(d.feeling)}${r.nickname ? ` She calls you “${esc(r.nickname)}”.` : ''}${w && day ? ` <span>Today she feels ${esc(day.mood)}.${now ? ` Right now: ${esc(now)}.` : ''}</span>` : ''}`);
  html('.pf-text ul', w ? w.threads.map(t => `<li>${esc(t.title)} <span>· ${esc(t.state)}</span></li>`).join('') + `<li><span>${w.cast.map(c => esc(c.name)).join(', ')}${told ? ` · She told you ${told} of her secrets` : ''}</span></li>` : '');
  const p = d.diary; $('.pf-diary').style.display = p ? '' : 'none'; if (p) { put('.pf-diary b', p.text.length > 190 ? p.text.slice(0, 180).replace(/\s+\S*$/, '') + '…' : p.text); put('.pf-diary span', `From her diary · ${p.when}`); }
  put('.pf-end b', String(r.streak)); put('.pf-end p', r.streak === 1 ? 'day streak' : 'days in a row'); put('.pf-end span', `${r.msgs} messages, ${b.mem.length} memories`);
  pictures(); if (!moving) { clearTimeout(besides); besides = setTimeout(neighbours, first ? 900 : 300); }
  // fills up in front of you, each time
  $('.pf-xp i').style.setProperty('--v', top ? 1 : pr.frac); const fill = on => { W.forEach((x, i) => $('.pf-ways').children[i].firstChild.style.setProperty('--f', on ? height(x.k, x.v) : 1 - SPAN[x.k][1])); };
  if (calm.matches) return fill(true); root.classList.add('still'); fill(false); requestAnimationFrame(() => requestAnimationFrame(() => { root.classList.remove('still'); fill(true); }));
}

/* ---------- opening, closing, resting ---------- */
let open = false, rests = false, timer = 0, moved = 0, missing = 0, tries = 0;
function complete() {   // the pictures that are missing or old, one by one, only while nothing is moving
  clearTimeout(missing); if (!open || tries > 5) return; const x = window.__profileData(), s = here(x) && due(x.id); if (!s) return;
  if (!has(x.id) && !shooting && !moving && !P && !document.hidden) { tries++; shoot('cover', { full: false, still: () => open && !moving }).then(() => { if (open) missing = setTimeout(complete, 900); }); return; }   // nothing yet: a quick one first, the full one after it
  if (Date.now() - moved > 900 && !raf && !document.hidden && !moving && !P) { tries++; const all = ['cover', 'dare', 'feel'].filter(k => { const r = kept(SLOTS[k] + x.id); return !r || (k === 'cover' ? r.day !== today() : Date.parse(today()) - Date.parse(r.day) >= WEEK); }); const m = moved; shoot(all).then(() => { if (moved !== m) tries--; if (open) missing = setTimeout(complete, 450); }); return; } missing = setTimeout(complete, 450);
}
function rest() {   // she can't be seen: she holds still, but never in the middle of a word or a movement
  clearTimeout(timer); if (!open) return; const a = window.__av;
  if (a && !rests && !a.paused && !a.performing && !(a.talking > .05) && !(a.talkTarget > 0)) { a.paused = true; rests = true; }
  window.__covered = true;   // V6.23.0: until then she lives on, but nobody has to draw her
  if (!rests) timer = setTimeout(rest, 700);
}
function opened(on) {
  on &&= sheet.classList.contains('pf'); if (on === open) return; open = on; clearTimeout(timer);
  if (on) { sheet.querySelector('.sbody').scrollTop = 0; line = first(); write(420); freshWords(); clearTimeout(besides); besides = setTimeout(neighbours, 900); timer = setTimeout(rest, 700); tries = 0; clearTimeout(missing); missing = setTimeout(complete, has(d.id) ? 1500 : 450); }
  else { window.__covered = false; clearTimeout(words); clearTimeout(missing); close(); if (rests) { rests = false; if (window.__av) window.__av.paused = false; } }
}
export function show() {
  try { if (!root) build(); d = window.__profileData(); render(); sheet.classList.add('pf'); if (sheet.classList.contains('open')) opened(true); return true; }
  catch (e) { console.warn('new profile, the old one takes over', e); try { drawn = {}; sheet?.classList.remove('pf'); document.querySelector('#sh-bond .sbody').append(document.querySelector('#resetbrain')); window.__covered = false; if (rests) { rests = false; window.__av.paused = false; } } catch { } return false; }
}

/* ---------- touch ---------- */
let P = null;
// the engine changes the character (and the lower half with her), the top does its own movement
async function flip(dir, ms = 920) {
  if (moving || d.ids.length < 2) return; const to = beside(dir), low = $('#pf-low'); dress(layer(to), d.peek(to)); moving = true; float(true); hush(150); low.style.opacity = low.style.transition = '';
  if (T && Math.sign(T) !== dir) place(0); const end = glide(dir, ms, !T); document.querySelector(dir < 0 ? '#hprev' : '#hnext').click();
  const free = await Promise.race([end, new Promise(ok => setTimeout(ok, ms + 400))]); await new Promise(ok => setTimeout(ok, Math.max(0, 760 - ms)));   // the engine takes the next one after .71 s
  moving = false; cur = d.id; pair = ''; T = 0; line = first(); dress(layer(cur), here_()); place(0); free?.(); float(false); if (open) { write(30); freshWords(); clearTimeout(besides); besides = setTimeout(neighbours, 350); }
}
const float = on => root.firstChild.classList.toggle('go', on);   // graphics memory of their own only while they move
async function backHome() { const low = $('#pf-low'); low.style.opacity = low.style.transition = ''; moving = true; const free = await glide(0, 340); moving = false; place(0); free?.(); float(false); write(60); }
function touch(el) {
  el.addEventListener('pointerdown', e => { if (moving || P || e.button > 0 || e.target.closest('button')) return; P = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false, v: 0, lx: e.clientX, lt: e.timeStamp }; });
  el.addEventListener('pointermove', e => {
    if (!P || e.pointerId !== P.id) return; const dx = e.clientX - P.x, dy = e.clientY - P.y;
    if (!P.on) { if (Math.hypot(dx, dy) < 8) return; if (Math.abs(dy) > Math.abs(dx) || d.ids.length < 2) { P = null; return; } P.on = true; float(true); hush(120); try { el.setPointerCapture(P.id); } catch { } $('#pf-low').style.transition = 'none'; for (const s of [1, -1]) dress(layer(beside(s)), d.peek(beside(s))); }
    P.v = (e.clientX - P.lx) / Math.max(4, e.timeStamp - P.lt); P.lx = e.clientX; P.lt = e.timeStamp; const t = Math.max(-.96, Math.min(.96, -dx / (wide() * .85))); place(t); $('#pf-low').style.opacity = 1 - Math.min(1, Math.abs(t) * 1.7);
  });
  const up = e => {
    if (!P || e.pointerId !== P.id) return; const q = P; P = null; moved = Date.now();
    if (!q.on) { if (e.type === 'pointerup') { line++; hush(110); setTimeout(() => open && !moving && write(0), calm.matches ? 0 : 110); } return; }
    if (!T) return backHome(); if (e.type === 'pointerup' && (Math.abs(T) > .3 || Math.abs(q.v) > .45 && Math.sign(-q.v) === Math.sign(T))) flip(Math.sign(T), 560); else backHome();
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
function talk(hint) {   // back to her, with the keyboard open and the words in the message field
  close(); document.querySelector('nav [data-t="type"]')?.click(); const m = document.querySelector('#msg'); if (!m || !hint) return;
  const was = m.placeholder; m.placeholder = hint; m.addEventListener('blur', () => { if (m.placeholder === hint) m.placeholder = was; }, { once: true });
}
function tap(e) {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) flip(+b.dataset.go); else if (b.dataset.page) document.querySelector(b.dataset.page === 'road' ? '#broadgo' : '#bthoughts').click();
  else if (b.dataset.way) look(b.dataset.way); else if ('talk' in b.dataset) talk(d.quest?.text); else if (b.classList.contains('pf-shots') && shots().length) album();
}

/* ---------- up close: one way with its real 3D object, or your moments ---------- */
let over = null, world = null, raf = 0, visit = 0; const spin = { rx: 0, ry: 0, vx: 0, vy: 0, fill: 0, to: 0, t: 0, last: 0, hold: null };
const CROSS = '<button type="button" class="pfo-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
function upClose(inner, color) {
  if (!over) { over = document.createElement('section'); over.id = 'pfo'; over.setAttribute('role', 'dialog'); over.setAttribute('aria-modal', 'true'); document.body.append(over);
    over.addEventListener('click', e => { if (e.target.closest('.pfo-x')) close(true); else if (e.target.closest('[data-talk]')) talk(); }); addEventListener('keydown', e => { if (e.key === 'Escape' && over.classList.contains('on')) close(true); }); }
  over.innerHTML = `<div>${CROSS}${inner}</div>`; over.style.setProperty('--c', color); over.classList.add('on'); over.scrollTop = 0; visit++;
  if (!calm.matches) over.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.2,1)' }); over.querySelector('.pfo-x').focus({ preventScroll: true });
}
function close(soft) {
  if (!over?.classList.contains('on')) return; visit++; cancelAnimationFrame(raf); raf = 0; const n = visit;
  const end = () => { if (n !== visit) return; over.classList.remove('on'); world?.dispose(); world = null; over.innerHTML = ''; };
  if (soft && !calm.matches) over.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished.then(a => { end(); a.cancel(); }, end); else end();
}
const HEX = { friend: '#4ba3ff', crew: '#ffb01f', romance: '#ff4d6d' };
async function look(k) {
  const w = way(k), P = w.P; world?.dispose(); world = null;
  upClose(`<span class="pfo-still pf-obj" style="--f:${height(k, w.v)}">${object(k)}</span><p>${esc(P.name)}</p><h2>${esc(P.tiers[w.t - 1])}</h2><div class="pfo-steps">${P.tiers.slice(1).map((n, i) => `<div class="${i < w.t - 1 ? 'on' : ''}"><i style="--w:${Math.round(Math.max(0, Math.min(1, w.v - i)) * 100)}%"></i>${esc(n)}</div>`).join('')}</div><div class="pfo-next"><div><strong>${w.next ? esc(w.next.name) : 'All the way'}</strong><span>${!w.next ? 'As close as it gets.' : w.ready ? 'She is ready. It happens when the moment is right.' : `${esc(w.next.hint)}. ${w.left} points left.`}</span></div><button type="button" class="pf-go" data-talk>Talk to her</button></div>`, HEX[k]);
  const n = visit, lib = await window.__hubObjects?.(); if (n !== visit || !lib?.createOne) return;   // without 3D the picture stays
  try {
    const cv = document.createElement('canvas'); world = lib.createOne(cv, k); world.size(Math.round(Math.min(330, innerWidth * .84, innerHeight * .44) * Math.min(2, devicePixelRatio || 1)));
    Object.assign(spin, { rx: 0, ry: 0, vx: 0, vy: calm.matches ? 0 : 7, fill: calm.matches ? w.v / 4 : 0, to: Math.max(.04, w.v / 4), t: 1, last: 0, hold: null }); world.draw(0, 0, 0, spin.fill, 1);
    over.querySelector('.pfo-still').replaceWith(cv); turn(cv); raf = requestAnimationFrame(step);
  } catch (e) { console.warn('3D object', e); world?.dispose(); world = null; }
}
// runs only while something moves
function step(t) {
  raf = 0; if (!world) return; const s = spin, dt = s.last ? Math.min(.05, (t - s.last) / 1000) : .016; s.last = t; s.t += dt;
  if (!s.hold) { s.ry += s.vy * dt; s.rx += s.vx * dt; s.vy *= Math.exp(-dt * 1.6); s.vx *= Math.exp(-dt * 3); if (Math.abs(s.vy) < 1.2) s.ry += (Math.round(s.ry / 6.28319) * 6.28319 - s.ry) * (1 - Math.exp(-dt * 3)); s.rx -= s.rx * (1 - Math.exp(-dt * 3)); }
  s.fill += (s.to - s.fill) * (1 - Math.exp(-dt * 2.4)); world.draw(s.rx, s.ry, 0, s.fill, s.t); if (world.lost()) return;
  if (s.hold || Math.abs(s.vy) > .02 || Math.abs(s.rx) > .002 || Math.abs(s.ry - Math.round(s.ry / 6.28319) * 6.28319) > .002 || Math.abs(s.to - s.fill) > .001) raf = requestAnimationFrame(step); else s.last = 0;
}
function turn(cv) {
  const s = spin, go = () => { if (!raf) { s.last = 0; raf = requestAnimationFrame(step); } };
  cv.addEventListener('pointerdown', e => { s.hold = [e.clientX, e.clientY, e.timeStamp]; s.vx = s.vy = 0; try { cv.setPointerCapture(e.pointerId); } catch { } go(); });
  cv.addEventListener('pointermove', e => { if (!s.hold) return; const dx = e.clientX - s.hold[0], dy = e.clientY - s.hold[1], dt = Math.max(8, e.timeStamp - s.hold[2]) / 1000; s.ry += dx * .011; s.rx = Math.max(-.9, Math.min(.9, s.rx + dy * .009)); s.vy = Math.max(-14, Math.min(14, dx * .011 / dt)); s.hold[0] = e.clientX; s.hold[1] = e.clientY; s.hold[2] = e.timeStamp; go(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { s.hold = null; go(); });
}
function album() {
  const when = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'long' }), said = m => shot(m) ? m.quote || m.name : m.name;
  upClose(`<div class="pfo-roll">${shots().map(m => print(m, '', `<span class="pfo-cap"><b${said(m) === m.quote ? ' data-noi18n' : ''}>${esc(said(m))}</b><small>${esc(m.name)} · ${when(m.t)}</small></span>`)).join('')}</div>`, '#7b62d8');
}

if (typeof window !== 'undefined') window.__profile = { show, due, shoot, forget, has, adopt, get shooting() { return shooting; }, get ready() { const x = window.__profileData?.(); return !!(x && here(x)); } };
