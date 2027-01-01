// V6.65.0 Her News: one slim bar for everything that happens between you two. It comes out from behind the circle with her name and goes back there.
// - Two kinds: a daily task is done (daily.js hands it over), and a relationship went up a step: friendship, partner in crime, romance. The steps
//   aren't reported by anybody: the bar itself compares where each path stands with what you have already been shown (kept per character). So no step
//   is ever lost: not in the middle of a game, not if the app is closed, and it doesn't matter what caused it. A step down is noted silently.
// - It lives with the rest: it only comes when nothing covers the circle and its own place (games, pages, sheets, level up, a message, the games button
//   while it is unfolded); until then it waits. If something opens over it before you could read it, it goes and comes again afterwards.
//   Somebody else's news waits until they are on stage again. A message that comes while it is there moves down a row.
// - A step has a soft light in its colour at the top of the screen, and a tap on the bar opens her page. A task has neither.
// - Nothing is measured or asked while it moves; without news there is one small comparison every two seconds.
import { read, write } from './keep.js?v=61205';
const HEART = 'M15 26.2S3.6 19.7 3.6 11.6A6.4 6.4 0 0 1 15 7.7a6.4 6.4 0 0 1 11.4 3.9c0 8.1-11.4 14.6-11.4 14.6z';
export const WAYS = {   // top, low: between which heights of the icon its colour stands
  romance: { c: '#e0203f', top: 5.2, low: 26.2, d: HEART },
  friend: { c: '#4ba3ff', top: 4.6, low: 25.6, d: 'M10.6 4.6a4.6 4.6 0 1 1 0 9.2a4.6 4.6 0 0 1 0-9.2zM10.6 15c5 0 7.8 3.4 7.8 8c0 1.8-1.1 2.6-2.8 2.6H5.6c-1.7 0-2.8-.8-2.8-2.6c0-4.6 2.8-8 7.8-8zM21.3 8.4a3.7 3.7 0 1 1 0 7.4a3.7 3.7 0 0 1 0-7.4zM21.4 17c3.800 0 6 2.600 6 6.200c0 1.600-1 2.400-2.500 2.400h-5.400c.4-.7.6-1.600.6-2.600c0-2.200-.6-4.100-1.700-5.600c.9-.3 1.900-.4 3-.4z' },
  crew: { c: '#ffb01f', top: 8.4, low: 22, d: 'M2.3 9.2c4-1.300 8.400-1 12.700 1.300c4.300-2.300 8.700-2.600 12.700-1.300c.7 7.300-2 12.600-6.700 12.600c-2.900 0-4.300-1.700-6-4c-1.700 2.300-3.100 4-6 4c-4.700 0-7.400-5.300-6.700-12.600zM6.200 13.500c1 2.300 4 3 6 1.300c-1-2.300-4-3-6-1.300zM23.800 13.500c-1 2.300-4 3-6 1.300c1-2.300 4-3 6-1.300z' },
};
export const level = (k, tier) => tier >= 5 ? WAYS[k].top : WAYS[k].low - (WAYS[k].low - WAYS[k].top) * tier / 5;
// what has changed since you were last shown it. -> { up: [{ k, from, to }], known } : known has the steps down in it already, the steps up only once they were shown
export function compare(known, tier) {
  const now = { friend: 1, crew: 1, romance: 1, ...tier }; if (!known) return { up: [], known: now };
  const next = { ...known }, up = []; for (const k of Object.keys(WAYS)) { const a = known[k] || 1, b = now[k]; if (b > a) up.push({ k, from: a, to: b }); else next[k] = b; } return { up, known: next };
}

const READ = 2600, STEP = 4900, TASK = 3600, KEY = id => 'cmp_steps_' + id, tasks = [];
const CSS = `#hernews{position:fixed;z-index:2;left:14px;top:calc(var(--st,0px) + 64px);height:44px;width:max-content;max-width:calc(100vw - 28px);box-sizing:border-box;display:flex;align-items:center;gap:9px;margin:0;padding:0 15px 0 7px;border-radius:22px;color:var(--ink,#fff);font:500 14.5px/1.3 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap;text-align:left;overflow:hidden;opacity:0;transform:translateY(-44px) scale(.9);transform-origin:36px 0;transition:opacity .28s,transform .62s cubic-bezier(.2,1.15,.3,1);pointer-events:none}
#hernews.on{opacity:1;transform:none}#hernews.on.go{pointer-events:auto;cursor:pointer}#hernews.now{transition:none}#hernews svg.i{flex:none;width:28px;height:28px;overflow:visible}#hernews b{font-weight:600;font-variant-numeric:tabular-nums}#hernews .tx{overflow:hidden;text-overflow:ellipsis}
#hernews .k{stroke-dasharray:20;stroke-dashoffset:20}#hernews.on .k{stroke-dashoffset:0;transition:stroke-dashoffset .5s .35s cubic-bezier(.3,0,.2,1)}
#hernews .lv{transform:translateY(var(--from))}#hernews.on .lv{transform:translateY(var(--to));transition:transform .9s .55s cubic-bezier(.5,0,.15,1)}
#hernews .way{display:flex;align-items:center;gap:6px;min-width:0}#hernews .was{opacity:.6}#hernews .way svg{flex:none;width:13px;height:13px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round;opacity:.6}#hernews .roll{overflow:hidden}#hernews .roll b{display:block;transform:translateY(105%)}#hernews.on .roll b{transform:none;transition:transform .55s .5s cubic-bezier(.3,0,.1,1)}
#hernews .pips{display:flex;gap:3px;margin-left:3px}#hernews .pips i{width:9px;height:4px;border-radius:2px;background:color-mix(in srgb,currentColor 24%,transparent);overflow:hidden}#hernews .pips i::after{content:"";display:block;height:100%;border-radius:2px;background:var(--c);transform:translateX(-101%)}#hernews .pips .full::after{transform:none}#hernews.on .pips .new::after{transform:none;transition:transform .45s .95s cubic-bezier(.3,0,.1,1)}
@keyframes hnbeat{0%,100%{transform:none}20%{transform:scale(1.2)}40%{transform:scale(.97)}60%{transform:scale(1.13)}}@keyframes hnhop{0%,100%{transform:none}25%{transform:translateY(-4px) rotate(-6deg)}55%{transform:rotate(4deg)}75%{transform:translateY(-2px)}}@keyframes hnsly{0%,100%{transform:none}28%{transform:rotate(-15deg) scale(1.1)}60%{transform:rotate(9deg) scale(1.06)}}
#hernews.on .romance{animation:hnbeat .9s 1.15s ease-in-out}#hernews.on .friend{animation:hnhop .9s 1.15s ease-out}#hernews.on .crew{animation:hnsly .95s 1.15s ease-in-out}
#hernews.last::after{content:"";position:absolute;inset:0 auto 0 0;width:38%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.34),transparent);transform:translateX(-110%)}#hernews.last.on::after{transform:translateX(290%);transition:transform 1.1s 1.2s cubic-bezier(.4,0,.3,1)}
#hernewslight{position:fixed;z-index:1;left:0;right:0;top:0;height:44vh;pointer-events:none;opacity:0;background:radial-gradient(90% 100% at 50% 0,var(--c),transparent 74%);transition:opacity .9s}#hernewslight.on{opacity:.38}[data-tone=light] #hernewslight.on{opacity:.6}
body.hernews #toast{top:calc(var(--st,0px) + 118px)}
@media (prefers-reduced-motion:reduce){#hernews{transform:none;transition:opacity .2s}#hernews *,#hernews::after{animation:none!important;transition:none!important}#hernews.last::after{display:none}}`;

export const task = n => { tasks.push({ ...n, id: window.__betaChar?.() }); if (tasks.length > 12) tasks.shift(); };
if (typeof document !== 'undefined' && document.head) {
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  let bar = null, light = null, showing = null, waiting = 0, rest = 0, n = 0;
  // somewhere else, or something big is open. Only looks at names, never at sizes, so it may be asked while the bar moves
  const elsewhere = () => document.hidden || !$('#loading.done') || document.body.matches('.fp-on,.game,.dance,.dancepick,.poolgo,.ghub,.karaoke,.kara-on,.paged,.carded,.wardopen,.jstudio-on,.gmenu,.tm-on,.pe-on,.editFace') || !!$('.sheet.open,#charveil.on,#lvx.on,#poolframe');
  // is the circle in the open, and the place under it free, as far as the bar reaches? Asked only before it comes
  function room(w) {
    const c = $('#who')?.getBoundingClientRect(); if (!c || !c.height) return 'no'; const at = (x, y) => document.elementFromPoint(x, y); if (!at(c.left + 22, c.top + c.height / 2)?.closest('#who')) return 'no';
    const y = c.bottom + 32; return [36, 14 + w / 2, 14 + w + 4].every(x => { const e = at(Math.min(x, innerWidth - 2), y); return !e || e.id === 'stage' || e === document.body || e === document.documentElement || e === bar; }) ? 'free' : 'busy';
  }
  function make() {
    document.head.append(Object.assign(document.createElement('style'), { textContent: CSS })); light = document.createElement('div'); light.id = 'hernewslight'; bar = document.createElement('div'); bar.id = 'hernews'; bar.setAttribute('role', 'status'); document.body.append(light, bar);
    bar.addEventListener('click', () => { if (!showing?.k) return; seen(); hide(); $('#who')?.click(); });
  }
  function draw(x) {
    bar.className = 'glass now' + (x.k ? ' go' + (x.to >= 5 ? ' last' : '') : '');
    if (!x.k) bar.innerHTML = `<svg class="i" viewBox="0 0 30 30" aria-hidden="true"><path fill="#e0203f" d="${HEART}"/><path class="k" d="M10.2 14.6l3.4 3.4 6.4-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="tx">${esc(x.t)}</span><b>+${x.xp} XP</b>`;
    else {
      const W = WAYS[x.k], id = 'hn' + ++n, T = x.names; bar.style.setProperty('--c', W.c); light.style.setProperty('--c', W.c);
      bar.innerHTML = `<svg class="i ${x.k}" viewBox="0 0 30 30" aria-hidden="true"><clipPath id="${id}"><path clip-rule="evenodd" d="${W.d}"/></clipPath><g clip-path="url(#${id})"><rect width="30" height="30" fill="currentColor" fill-opacity=".28"/><rect class="lv" width="30" height="32" fill="${W.c}" style="--from:${level(x.k, x.from)}px;--to:${level(x.k, x.to)}px"/></g></svg><span class="way"><span class="was">${esc(T[x.from - 1])}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span class="roll"><b>${esc(T[x.to - 1])}</b></span></span><span class="pips" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= x.from ? 'full' : i <= x.to ? 'new' : ''}"></i>`).join('')}</span>`;
    }
  }
  function seen() { const x = showing; if (!x || x.seen) return; x.seen = true; if (x.k) write(KEY(x.id), { ...read(KEY(x.id), {}), [x.k]: x.to }); else { const i = tasks.indexOf(x.from_); if (i >= 0) tasks.splice(i, 1); } }
  function hide() { if (!showing) return; clearInterval(showing.watch); showing = null; rest = performance.now() + 900; bar.classList.remove('on'); light.classList.remove('on'); setTimeout(() => { if (!showing) document.body.classList.remove('hernews'); }, 450); }
  function next() {
    const s = window.__castDoor?.steps?.(); if (!s?.id) return null; const k = KEY(s.id), was = read(k, null), c = compare(was, s.tier); if (JSON.stringify(c.known) !== JSON.stringify(was)) write(k, c.known);
    const up = c.up.find(u => u.k !== 'romance' || s.adult); if (up) return { ...up, id: s.id, names: s.P[up.k].tiers }; const t = tasks.find(t => t.id === s.id); return t ? { ...t, k: null, from_: t, id: s.id } : null;
  }
  function look() {
    if (showing || performance.now() < rest) return; const x = next(); if (!x) { waiting = 0; return; } if (elsewhere() || $('#toast:not(.off)')) return;
    if (!bar) make(); draw(x); const r = room(bar.offsetWidth); if (r === 'no') return; waiting ||= performance.now(); if (r === 'busy' && performance.now() - waiting < 15e3) return;   // whatever lies there usually goes by itself; if not, the bar comes all the same
    waiting = 0; showing = x; const t0 = performance.now(), all = x.k ? STEP : x.all ? TASK + 1200 : TASK; document.body.classList.add('hernews');
    requestAnimationFrame(() => requestAnimationFrame(() => { if (showing !== x) return; bar.classList.remove('now'); bar.classList.add('on'); if (x.k) light.classList.add('on'); }));
    x.watch = setInterval(() => { const t = performance.now() - t0; if (elsewhere() || window.__betaChar?.() !== x.id) return hide(); if (t > READ) seen(); if (t > all) hide(); }, 200);
  }
  setInterval(() => { try { look(); } catch (e) { console.warn('her news', e); } }, 1000);
  window.__herNews = { get state() { return showing; }, look };
}
