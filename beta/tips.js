// V6.53.0 Bright Idea: the light bulb at the top right, and the Tips page behind it.
//
// - The bulb took the place of the mood clue. It is the same pill, with the same movement: the engine still builds, sizes and opens
//   it (`ta`, `$i`, smart-circles.js), only its words come from here (html(), key()). What she needs today still counts exactly as
//   before; its clue has moved to the first page of Tips (mood() receives it).
// - It suggests one thing a day (tips-list.js, ORDER): never something you have seen or already set up.
// - V6.56.0 The Guide: the page is beta/tips/index.html (words: beta/tips/guide.js), opened inside #tps and thrown away when it closes. Closed it costs
//   nothing. She rests while it covers her. Its films are the real app, filmed with the scripts in tools/tips.
import { read, write } from './keep.js?v=61205';
import { ALL, ORDER } from './tips-list.js?v=6551';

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
let now = null;
function current() {
  const s = store(); if (!s.met) return 'hello'; const id = pick(s, day(), i => !!ready[i]?.()); if (id && (s.now !== id || s.day !== day())) write('cmp_tips', { ...s, now: id, day: day() }); return id || 'all';
}
const saw = id => { const s = store(); if (s.seen[id]) return; s.seen[id] = 1; s.met = 1; if (!s.now) { s.now = id; s.day = day(); } write('cmp_tips', s); };

/* ---------- the bulb ---------- */
export const key = () => 'tip-' + (now ??= current());
export function html() {
  now ??= current(); const t = by(now), [a, b, p] = now === 'hello' ? ['New here?', `What ${name()} can do`, `She can do more than you'd think. Here is everything, in small tips you can try right away.`] : t ? ['Did you know?', t.t, t.p] : ['Tips', `Everything ${name()} can do`, 'All of it, in small tips you can try right away.'];
  const btn = (k, w, on) => `<span role="button" tabindex="0" data-tips="${k}" class="${on ? 'on' : ''}">${w}</span>`;
  return `<span class="fill"></span><span class="row"><span class="tx"><b>${a}</b><small>${esc(b)}</small></span><span class="mr"><svg viewBox="0 0 24 24" class="ic">${BULB}</svg></span></span><span class="more"><span class="mt"><b>${esc(t ? t.t : a)}</b></span><span class="mx">${esc(p)}</span><span class="tpb">${t ? btn('one', 'Read more', 1) + btn('all', 'All tips') : btn('all', 'Show me', 1)}</span></span>`;
}
let clue = null; export const mood = x => { clue = x; };
const again = () => { now = null; try { door()?.pill(); } catch { } };
document.addEventListener('click', e => {
  const pill = e.target.closest?.('#moodq'); if (!pill) return; const b = e.target.closest('[data-tips]');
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
{ const st = document.createElement('style'); st.textContent = `#tps{--at:calc(100% - 36px) calc(env(safe-area-inset-top) + 32px);position:fixed;inset:0;z-index:61;background:#0c0b0f;visibility:hidden;clip-path:circle(0 at var(--at));padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);transition:clip-path .42s cubic-bezier(.5,0,.75,.3),visibility 0s .42s}#tps.on{visibility:visible;clip-path:circle(150% at var(--at));transition:clip-path .62s cubic-bezier(.32,.72,0,1)}#tps iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#0c0b0f;color-scheme:dark;opacity:0;transform:translateY(22px);transition:opacity .36s ease,transform .6s cubic-bezier(.32,.72,0,1)}#tps.up iframe{opacity:1;transform:none}
#moodq .fill{display:none}#moodq .mr .ic{transform:scale(1.25)}#moodq .tpb{display:flex;gap:8px;margin-top:14px}#moodq .tpb span{padding:0 16px;height:40px;line-height:40px;border-radius:20px;font-size:14px;font-weight:600;background:rgba(127,127,127,.26)}#moodq .tpb .on{background:#ffc42e;color:#191200}#moodq .mt small{display:none}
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
export function show(id = '') {
  if (!door() || open) return; if (!root) build(); const s = store(); if (!s.met) write('cmp_tips', { ...s, met: 1 });
  const f = document.createElement('iframe'), to = poster(id); f.title = 'Tips'; f.setAttribute('allow', 'autoplay'); f.onload = () => { const d = f.contentDocument?.documentElement; d?.style.setProperty('--st', edge[0]); d?.style.setProperty('--sb', edge[1]); };
  // An empty page inside a page is white on the iPhone. So it stays unseen on black until it says that it is drawn (ready), or after 2.5 seconds at the latest.
  root.classList.remove('up'); clearTimeout(upT); upT = setTimeout(drawn, 2500);
  if (id) saw(id); f.src = new URL('./tips/index.html?v=6561', import.meta.url).href + (to ? '#' + to : ''); root.replaceChildren(f); open = true; root.classList.add('on'); setTimeout(rest, 440);
}
let upT = 0; const drawn = () => { clearTimeout(upT); if (open) root.classList.add('up'); };
export function hide() { if (!open) return; open = false; clearTimeout(upT); clearTimeout(restT); window.__covered = false; if (rests) { rests = false; if (window.__av) window.__av.paused = false; } root.classList.remove('on'); again(); setTimeout(() => { if (!open) root.textContent = ''; }, 460); }
function leave(k) { const go = PAGE[k]?.[0]; hide(); if (go) setTimeout(() => { try { GO[go]?.(); } catch (x) { console.warn('tip', x); } }, 260); }
window.__tips = { show, hide, leave, ready: drawn, saw: k => (PAGE[k] || []).slice(1).forEach(saw), clue: () => clue && { l: clue.l, h: clue.h }, key, html, mood, get open() { return open; } };
