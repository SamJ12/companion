// V6.53.0 Bright Idea: the light bulb at the top right, and the Tips page behind it.
//
// - The bulb and her mood share one place, the pill at the top right. The engine builds, sizes and opens it (`ta`, `$i`, smart-circles.js);
//   while it is the bulb its words come from here (html(), key()), otherwise these give nothing and the engine shows her mood as ever.
// - V6.57.0 Welcome: when it is the bulb (phase()).
//     setup   she has no brain or no voice yet: always. "Text only", saved on purpose, counts as a voice.
//     new     the first week, or until you know most things: up to five minutes each time you open the app, with one idea you haven't tried.
//     news    later, once after an update that brought something: the same five minutes, for one day.
//     ''      her mood. The guide itself is always in Settings.
//   It turns into her mood in a quiet moment only (still()), and as soon as you have been in the guide.
// - You know a thing when you have used it (did(), HOW) or read about it. It suggests one a day (tips-list.js, ORDER).
// - V6.56.0 The Guide: the page is beta/tips/index.html (words: beta/tips/guide.js), opened inside #tps and thrown away when it closes. Closed it costs
//   nothing. She rests while it covers her. Its films are the real app, filmed with the scripts in tools/tips.
import { read, write } from './keep.js?v=61205';
import { ALL, ORDER } from './tips-list.js?v=6570';

const door = () => window.__castDoor, esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), $ = (s, r = root) => r.querySelector(s), day = () => new Date().toDateString();
const I = { x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 5l-7 7 7 7"/>', go: '<path d="M9 5l7 7-7 7"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' }, ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const BULB = '<g style="fill:#fff;stroke:none"><path d="M12 6.6a5.4 5.4 0 0 0-3.3 9.7c.7.5 1 1.1 1.1 1.8h4.4c.1-.7.4-1.3 1.1-1.8A5.4 5.4 0 0 0 12 6.6z"/><rect x="9.8" y="19" width="4.4" height="1.5" rx=".75"/><rect x="10.6" y="21.3" width="2.8" height="1.4" rx=".7"/></g><path style="fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round" d="M12 1.5v2.1M4.6 4.6l1.5 1.5M19.4 4.6l-1.5 1.5M1.9 11.8H4M22.1 11.8H20"/>';
const by = id => ALL.find(t => t.id === id), store = () => ({ seen: {}, ...read('cmp_tips', {}) }), name = () => { try { return window.__betaName?.() || 'Shibu'; } catch { return 'Shibu'; } };
const brain = () => { try { return (window.__poolApp?.brain?.() || 'demo') !== 'demo'; } catch { return false; } }, voiced = () => { const c = window.__voice?.cfg; return !!c && c.engine !== 'none' && (c.engine !== 'device' || !!c.deviceChosen); };
const ready = { brain, voice: voiced, talk: () => (window.__bond?.rel?.msgs || 0) > 0 };

/* ---------- which one today ---------- */
export function pick(s, today, set = () => false) {   // -> an id, or '' when there is nothing left
  if (s.day === today && s.now && !s.seen[s.now] && !set(s.now)) return s.now; if (s.day === today && s.now) return '';   // one a day: seen today, the next one comes tomorrow
  return ORDER.find(i => !s.seen[i] && !set(i)) || '';
}
const ver = v => (v || '0').split('.').reduce((n, x) => n * 1000 + +x, 0), NEWEST = ALL.reduce((a, t) => ver(t.since) > ver(a) ? t.since : a, '0');
export const WEEK = 7 * 864e5, STAY = 5 * 6e4, AWAY = 30 * 6e4;
export function phase({ brain, voice, start, at, known, total, ver: had, fresh }) {   // which bulb it is, or '' for her mood
  if (!brain || !voice) return 'setup'; if (!had) return at - start < WEEK && known < total * .8 ? 'new' : ''; return fresh ? 'news' : '';
}
const news = s => s.ver && ALL.filter(t => ver(t.since) > ver(s.ver) && !s.seen[t.id])[0]?.id || '';
const voiceSet = () => voiced() || !!store().quiet;
let now = null, mode = null, spent = 0, over = false, turning = false;   // spent: how long this visit has shown the bulb. over: enough for this visit
function decide() {
  let s = store(); if (!s.start) { s.start = Date.now(); write('cmp_tips', s); } const known = ORDER.filter(i => s.seen[i] || ready[i]?.()).length;
  let p = phase({ brain: brain(), voice: voiceSet(), start: s.start, at: Date.now(), known, total: ORDER.length, ver: s.ver, fresh: news(s) });
  if (!p && !s.ver) write('cmp_tips', { ...s, ver: NEWEST });   // the welcome is over; from now on only what comes after this
  if (p === 'news') { if (!s.from) write('cmp_tips', s = { ...s, from: Date.now() }); if (Date.now() - s.from > 864e5) { const { from, ...x } = s; write('cmp_tips', { ...x, ver: NEWEST }); p = ''; } }
  if (p !== 'setup' && over) p = ''; if (p === 'new' && current(p) === 'all') p = '';   // today's idea is used up
  return p;
}
function current(p = mode) {
  const s = store(); if (p === 'news') return news(s) || 'all'; if (!s.met && Date.now() - (s.start || 0) < 864e5) return 'hello'; if (p === 'setup') return !brain() ? 'brain' : 'voice';
  const id = pick(s, day(), i => !!ready[i]?.()); if (id && (s.now !== id || s.day !== day())) write('cmp_tips', { ...s, now: id, day: day() }); return id || 'all';
}
const saw = id => { const s = store(); if (s.seen[id]) return; s.seen[id] = 1; if (!s.now) { s.now = id; s.day = day(); } write('cmp_tips', s); };
export const bulb = () => { if (mode === null) mode = decide(); return !!mode; };

/* ---------- used is as good as read ---------- */
const HOW = { '#wardbtn': 'dress', '#browsemore': 'find', '#bthoughts': 'memory', '#who': 'level', '#newchar': 'new', '#spareget': 'recover', '#scenes': 'scene', '#vis': 'quality', '#modes': 'mode', '#langgrp .lang': 'lang', '#checkout': 'keys', '#stage': 'touch', '#gplay': 'games' }, SET = { '#mufile': 'music', '#locchk': 'city', '#capt': 'subs', '#idle-glances': 'eyes', '#live-face': 'face', '#body-contact': 'contact', '#dance-ahead': 'ahead', '#ppersona': 'person' };
const PLAY = { pool: 'pool', dance: 'dance', cards: 'cards', karaoke: 'sing' }, did = kind => PLAY[kind] && saw(PLAY[kind]);
document.addEventListener('click', e => { if (!e.isTrusted) return; for (const q in HOW) if (e.target.closest?.(q)) return saw(HOW[q]); if (e.target.closest?.('#vsave') && window.__voice) setTimeout(() => { const n = window.__voice.cfg?.engine === 'none', s = store(); if (n !== !!s.quiet) write('cmp_tips', { ...s, quiet: n ? 1 : 0 }); }, 600); }, true);
document.addEventListener('change', e => { for (const q in SET) if (e.target.matches?.(q)) saw(SET[q]); }, true);

/* ---------- from the bulb to her mood, and back ---------- */
const pillEl = () => document.querySelector('#moodq');
const still = () => { const p = pillEl(), a = window.__av; return !!p?.offsetParent && !document.hidden && !open && !turning && !p.classList.contains('open') && !document.body.matches('.typing,.holding,.paged,.carded,.game,.dance,.dancepick,.ghub,.poolgo,.wardopen') && !document.querySelector('nav.hf,nav.listening,nav.thinking,#poolframe') && !(a?.talking > .05) && !(a?.talkTarget > 0); };
async function turn(to) {   // one circle, two faces: the icon shrinks away, the yellow melts into the colour of her mood, the new icon grows in
  const p = pillEl(); turning = true; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, ic = p.querySelector('.ic');
  if (!calm && ic?.animate) await ic.animate([{ scale: 1, rotate: '0deg', opacity: 1 }, { scale: 1.16, rotate: '-8deg', opacity: 1, offset: .35 }, { scale: 0, rotate: '70deg', opacity: 0 }], { duration: 420, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => { });
  if (!calm) { p.classList.add('turning'); void getComputedStyle(p).color; } mode = to; now = null; try { door()?.pill(); } catch { }
  if (!calm) p.querySelector('.ic')?.animate([{ scale: 0, rotate: '-70deg', opacity: 0 }, { scale: 1.2, rotate: '6deg', opacity: 1, offset: .62 }, { scale: 1, rotate: '0deg', opacity: 1 }], { duration: 640, delay: 120, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
  setTimeout(() => { p.classList.remove('turning'); turning = false; }, calm ? 0 : 1100);
}
const TICK = 4000; let hid = 0; const beat = setInterval(() => {   // every four seconds, a few comparisons
  if (mode === null || document.hidden || turning) return; if (mode && !open && pillEl()?.offsetParent) spent += TICK; if (mode && mode !== 'setup' && spent >= STAY) over = true;
  const to = decide(); if (to === mode) { if (to && now && current() !== now && still()) again(); return; } if (!still()) return; if (!!to === !!mode) { mode = to; again(); } else turn(to);
}, TICK); beat.unref?.();   // unref: so the tests can end
document.addEventListener('visibilitychange', () => { if (document.hidden) hid = Date.now(); else if (hid && Date.now() - hid > AWAY) { over = false; spent = 0; } });   // half an hour away is a new visit

/* ---------- the bulb ---------- */
export const key = () => { const b = bulb(); pillEl()?.classList.toggle('bulb', b); return b ? 'tip-' + (now ??= current()) : ''; };
export function html() {   // '' : the engine shows her mood
  if (!bulb()) return '';
  now ??= current(); const t = by(now), [a, b, p] = mode === 'news' && t ? ['New', t.t, t.p] : mode === 'setup' && t ? [t.t, now === 'brain' ? 'So she can really talk' : 'So you can hear her', t.p] : now === 'hello' ? ['New here?', `What ${name()} can do`, `She can do more than you'd think. Here is everything, in small tips you can try right away.`] : t ? ['Did you know?', t.t, t.p] : ['Tips', `Everything ${name()} can do`, 'All of it, in small tips you can try right away.'];
  const btn = (k, w, on) => `<span role="button" tabindex="0" data-tips="${k}" class="${on ? 'on' : ''}">${w}</span>`;
  return `<span class="fill"></span><span class="row"><span class="tx"><b>${a}</b><small>${esc(b)}</small></span><span class="mr"><svg viewBox="0 0 24 24" class="ic">${BULB}</svg></span></span><span class="more"><span class="mt"><b>${esc(t ? t.t : a)}</b></span><span class="mx">${esc(p)}</span><span class="tpb">${t ? btn('one', 'Read more', 1) + btn('all', 'The guide') : btn('all', 'Show me', 1)}</span></span>`;
}
let clue = null; export const mood = x => { clue = x; };
const again = () => { now = null; try { door()?.pill(); } catch { } };
document.addEventListener('click', e => {
  const pill = e.target.closest?.('#moodq'); if (!pill || !bulb()) return; const b = e.target.closest('[data-tips]');
  if (b && pill.classList.contains('open')) { e.stopImmediatePropagation(); e.preventDefault(); const id = by(now) ? now : ''; pill.click(); show(b.dataset.tips === 'one' ? id : ''); return; }
  setTimeout(() => { if (!pill.classList.contains('open')) return; clearTimeout(pill.t); pill.t = setTimeout(() => pill.classList.contains('open') && pill.click(), 15000); }, 0);   // the engine closes it after 6 seconds, too soon to read and choose
}, true);
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-tips]')) { e.preventDefault(); e.target.click(); } }, true);

/* ---------- where "Show me" goes ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
async function setting(sel, open) {   // Settings, at the right place, and it lights up for a moment
  door().sheet('set'); await wait(420); const e = document.querySelector(sel), g = e?.closest('.grp') || e; if (!g) return; if (open && !g.classList.contains('open')) g.querySelector('h3')?.click(); await wait(open ? 260 : 0);
  (open || g.offsetHeight < 420 ? g : e.closest('label') || e).scrollIntoView({ block: open ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); g.animate?.([{ boxShadow: '0 0 0 0 rgba(255,196,46,0)' }, { boxShadow: '0 0 0 2px rgba(255,196,46,.9)', offset: .3 }, { boxShadow: '0 0 0 2px rgba(255,196,46,.9)', offset: .7 }, { boxShadow: '0 0 0 0 rgba(255,196,46,0)' }], { duration: 2600, delay: 350 });
}
const press = s => { const b = document.querySelector(s); if (!b || b.hidden) return false; b.click(); return true; };
const GO = {
  brain: () => setting('#provider', true), person: () => setting('#ppersona', true), voice: () => door().sheet('voice'), scene: () => setting('#scenes'), visuals: () => setting('#vis'), music: () => setting('#mufile'), lang: () => setting('#langgrp'), mode: () => setting('#modes'), city: () => setting('#locchk'), eyes: () => setting('#idle-glances'), face: () => setting('#live-face'), contact: () => setting('#body-contact'), subs: () => setting('#capt'), ahead: () => setting('#dance-ahead'), story: () => setting('#storyscenes'), keys: () => setting('#checkout'), wipe: () => setting('#hardreset'),
  type: () => { door().sheet('home'); press('nav button[data-t=type]'); }, her: () => door().sheet('home'), thoughts: async () => { door().sheet('bond'); await wait(500); press('#bthoughts'); }, bond: () => door().sheet('bond'), chars: () => door().sheet('chars'),
  games: () => { door().sheet('home'); window.__hub?.open ? window.__hub.open() : press('#gplay'); }, dress: () => { door().sheet('home'); if (!press('#wardbtn')) door().say(`${name()} has nothing to change into.`); },
  browse: () => window.__browse?.show(), you: () => window.__browse?.account?.(null), recover: () => setting('#spareget')
};

/* ---------- the page: posters, in a page of their own (beta/tips/index.html), so its films and pictures are gone again when it closes ---------- */
const PAGE = {
  screen: ['her'], brain: ['brain', 'brain'], voice: ['voice', 'voice'], talk: ['type', 'talk'], pool: ['games', 'pool'],
  dance: ['games', 'dance', 'song', 'games'], sing: ['games', 'sing'], mind: ['games', 'cards'], today: ['games', 'today', 'more'], touch: ['her', 'touch'],
  mood: ['bond', 'mood'], close: ['bond', 'level', 'paths'], night: ['thoughts', 'memory', 'diary'], dress: ['dress', 'dress'], fit: ['chars', 'body', 'jiggle'],
  person: ['person', 'person'], place: ['scene', 'scene', 'light', 'story'], own: ['chars', 'new'], faces: ['browse', 'find', 'maker'], share: ['you', 'share', 'earn'],
  eyes: ['eyes', 'eyes'], face: ['face', 'face'], contact: ['contact', 'contact'], subs: ['subs', 'subs'], music: ['music', 'music'],
  city: ['city', 'city'], quality: ['visuals', 'quality'], ahead: ['ahead', 'ahead'], lang: ['lang', 'lang'], mode: ['mode', 'mode'],
  swap: ['chars', 'swap'], private: ['', 'private'], recover: ['recover', 'recover'], forget: ['bond', 'forget'], wipe: ['wipe', 'wipe'],
  keys: ['keys', 'keys']
};   // chapter or setting of the guide: where its button leads, then the tips it covers
export const poster = id => Object.keys(PAGE).find(k => PAGE[k].slice(1).includes(id)) || '';
try { CSS.registerProperty({ name: '--mq', syntax: '<color>', inherits: true, initialValue: '#ffb91f' }); } catch { }   // so the colour itself can move
{ const st = document.createElement('style'); st.textContent = `#tps{--at:calc(100% - 36px) calc(env(safe-area-inset-top) + 32px);position:fixed;inset:0;z-index:61;background:#0c0b0f;visibility:hidden;clip-path:circle(0 at var(--at));padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);transition:clip-path .42s cubic-bezier(.5,0,.75,.3),visibility 0s .42s}#tps.on{visibility:visible;clip-path:circle(150% at var(--at));transition:clip-path .62s cubic-bezier(.32,.72,0,1)}#tps iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#0c0b0f;color-scheme:dark;opacity:0;transform:translateY(22px);transition:opacity .36s ease,transform .6s cubic-bezier(.32,.72,0,1)}#tps.up iframe{opacity:1;transform:none}
#openguide{display:flex;align-items:center;gap:12px;width:100%;font:inherit;color:var(--ink);text-align:left;cursor:pointer}#openguide span{flex:1}#openguide b{display:block;font-weight:600;font-size:16px;line-height:1.25}#openguide small{display:block;font-size:13px;color:var(--dim)}#openguide .go{width:18px;height:18px;fill:none;stroke:var(--dim);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#moodq.bulb .fill{display:none}#moodq.bulb .mr .ic{transform:scale(1.25)}#moodq.turning{transition:--mq .9s ease,width .62s cubic-bezier(.3,1.12,.4,1),height .55s cubic-bezier(.22,1.15,.36,1)!important}#moodq .tpb{display:flex;gap:8px;margin-top:14px}#moodq .tpb span{padding:0 16px;height:40px;line-height:40px;border-radius:20px;font-size:14px;font-weight:600;background:rgba(127,127,127,.26)}#moodq .tpb .on{background:#ffc42e;color:#191200}#moodq.bulb .mt small{display:none}
@media (prefers-reduced-motion:reduce){#tps,#tps iframe{transition:none!important}}`; document.head.append(st); }
let root = null, open = false, rests = false, restT = 0, edge = null;
function build() {
  root = document.createElement('section'); root.id = 'tps'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Tips'); document.body.append(root);
  const c = getComputedStyle(root); edge = [c.paddingTop, c.paddingBottom];   // the notch, asked once: a page inside a page can't see it
  addEventListener('keydown', e => { if (open && e.key === 'Escape') { e.stopPropagation(); hide(); } }, true);
}
function rest() {   // as on her page and in Browse: she lives on until she is done with a word or a movement, then she holds still, unseen
  clearTimeout(restT); if (!open) return; const a = window.__av; window.__covered = true;
  if (a && !rests && !a.paused && !a.performing && !(a.talking > .05) && !(a.talkTarget > 0)) { a.paused = true; rests = true; } if (!rests) restT = setTimeout(rest, 500);
}
export function show(id = '', at = null) {
  if (!door() || open) return; if (!root) build(); root.style.setProperty('--at', at ? `${at[0]}px ${at[1]}px` : ''); if (!at) root.style.removeProperty('--at'); const s = store(); if (!s.met) write('cmp_tips', { ...s, met: 1 });
  const f = document.createElement('iframe'), to = poster(id); f.title = 'Tips'; f.setAttribute('allow', 'autoplay'); f.onload = () => { const d = f.contentDocument?.documentElement; d?.style.setProperty('--st', edge[0]); d?.style.setProperty('--sb', edge[1]); };
  // An empty page inside a page is white on the iPhone. So it stays unseen on black until it says that it is drawn (ready), or after 2.5 seconds at the latest.
  root.classList.remove('up'); clearTimeout(upT); upT = setTimeout(drawn, 2500);
  if (id) saw(id); f.src = new URL('./tips/index.html?v=6570', import.meta.url).href + (to ? '#' + to : ''); root.replaceChildren(f); open = true; root.classList.add('on'); setTimeout(rest, 440);
}
let upT = 0; const drawn = () => { clearTimeout(upT); if (open) root.classList.add('up'); };
export function hide() { if (!open) return; open = false; if (mode && mode !== 'setup') over = true; clearTimeout(upT); clearTimeout(restT); window.__covered = false; if (rests) { rests = false; if (window.__av) window.__av.paused = false; } root.classList.remove('on'); setTimeout(() => { if (!open) root.textContent = ''; }, 460); }
function leave(k) { const go = PAGE[k]?.[0]; hide(); if (go) setTimeout(() => { try { GO[go]?.(); } catch (x) { console.warn('tip', x); } }, 260); }
window.__tips = { show, hide, leave, ready: drawn, saw: k => (PAGE[k] || []).slice(1).forEach(saw), did, bulb, knows: k => { const l = (PAGE[k] || []).slice(1), s = store().seen; return !!l.length && !!(s[l[0]] || ready[l[0]]?.()); }, clue: () => clue && { l: clue.l, h: clue.h }, key, html, mood, get open() { return open; } };

/* ---------- always in Settings ---------- */
document.addEventListener('click', e => { const b = e.target.closest?.('#openguide'); if (b) { const t = e.clientX || e.clientY ? [e.clientX, e.clientY] : null; show('', t); } });
