// V6.53.0 Bright Idea: the light bulb at the top right, and the Tips page behind it.
//
// - The bulb took the place of the mood clue. It is the same pill, with the same movement: the engine still builds, sizes and opens
//   it (`ta`, `$i`, smart-circles.js), only its words come from here (html(), key()). What she needs today still counts exactly as
//   before; its clue has moved to the first page of Tips (mood() receives it).
// - It suggests one thing a day (tips-list.js, ORDER): never something you have seen or already set up.
// - The page itself is made at the first visit. Closed it costs nothing: no loop, no timer, no observer. She rests while it covers her.
// - The photos (beta/tips) are taken with tools/tips/shoot.py. What floats in front of her (ART) moves with transform and opacity only,
//   and only on the page you are looking at.
import { read, write } from './keep.js?v=61205';
import { ALL, ORDER, SETS } from './tips-list.js?v=6530';

const door = () => window.__castDoor, esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), $ = (s, r = root) => r.querySelector(s), day = () => new Date().toDateString();
const I = { x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 5l-7 7 7 7"/>', go: '<path d="M9 5l7 7-7 7"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' }, ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const BULB = '<path d="M12 2a7 7 0 0 1 4.200 12.600c-.7.5-1.200 1.300-1.200 2.200V18H9v-1.200c0-.9-.5-1.700-1.200-2.200A7 7 0 0 1 12 2zM9 19.500h6V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>';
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

/* ---------- what floats in front of her ---------- */
const box = (x, c = '') => `<div class="fl ${c}">${x}</div>`, pills = l => box(l.map((t, i) => `<span style="--i:${i}">${t}</span>`).join(''), 'pl'), rows = l => box(l.map(([a, b], i) => `<div style="--i:${i}"><span>${a}</span><b>${b}</b></div>`).join(''), 'rw'), bars = n => Array.from({ length: n }, (_, i) => `<i style="--i:${i};--h:${[30, 62, 90, 54, 100, 70, 42, 84, 58, 96, 48, 76, 36, 66, 28][i % 15]}%"></i>`).join('');
const say = (a, b) => `<div class="fl ch">${a ? `<p class="you" style="--i:0">${a}</p>` : ''}${b ? `<p style="--i:1">${b}</p>` : ''}</div>`;
const ART = {
  key: () => box('<small>API key</small><span class="dt">' + '<i></i>'.repeat(14) + `</span><em>${ic('ok')}</em>`, 'ky'), wave: () => box(bars(15), 'wv'), eq: () => box(bars(15), 'wv'),
  chat: () => say('Rough day. Tell me something nice.', 'You\'re still here. That\'s my favourite part of today.'), recall: () => say('', 'Hey, your exam was today. How did it go?'), hand: () => '<div class="tch"><i></i><i></i></div>',
  levels: () => rows([['Level 2', 'A nickname for you'], ['Level 4', 'She greets you with memories'], ['Level 7', 'Secrets nobody knows'], ['Level 12', 'Fully herself']]), paths: () => pills(['Best friend', 'Partner in crime', 'Ride or die', 'Legend']),
  clue: () => box('<b>Her answers are short today</b><small>What does she need?</small>', 'nt'), tasks: () => box(['Make her laugh', 'Dance one song', 'Change the place'].map((t, i) => `<div style="--i:${i}"><em>${ic('ok')}</em><span>${t}</span></div>`).join(''), 'tk'),
  diary: () => box('<p>We talked about the lake again.<br>Somebody really listens to me.</p>', 'dy'), games: () => pills(['Pool Night', 'Dance Floor', 'Mind Cards', 'Karaoke']), dance: () => box('<i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i><b>Perfect</b>', 'dn'),
  cover: () => box(`<div class="cv">${bars(9)}</div><span><b>Your song</b><small>Making the dance</small></span>`, 'sg'), sing: () => box('<p style="--i:0">and we never said goodnight</p><small>Your turn</small>', 'ly'), pool: () => box('<i></i><i></i><i></i>', 'po'), cards: () => box('<i>?</i><i>?</i><i>?</i>', 'cd'),
  type: () => box('<p>She spins and waves</p>', 'ty'), plus: () => pills(['VRM', 'GLB', 'FBX', 'PMX', 'ZIP']), traits: () => pills(['Playful', 'Stubborn', 'Night owl', 'Loves storms']), dress: () => box(['Jacket', 'Hat', 'Boots'].map((t, i) => `<div style="--i:${i}"><span>${t}</span><u></u></div>`).join(''), 'sw'),
  dials: () => box(['Hips', 'Muscle', 'Softness'].map((t, i) => `<div style="--i:${i}"><span>${t}</span><u><i></i></u></div>`).join(''), 'dl'), mode: () => pills(['Family', 'Normal', '18+']), vis: () => pills(['Auto', 'Low', 'Medium', 'Ultra']), frames: () => box('<i></i><i></i><i></i>', 'fr'), light: () => '<div class="lt"></div>' + pills(['Spotlight', 'Key art']),
  lang: () => pills(['Hello', 'Hallo', 'Ciao', 'Hola', 'مرحبا', 'こんにちは']), rain: () => say('', 'It\'s going to rain. Take an umbrella, okay?'), wall: () => box('<i></i><i></i><i></i><i></i>', 'wl'), online: () => box(`<em>${ic('ok')}</em><span><b>She is online</b><small>by you</small></span>`, 'on'), coin: () => box('<b>+0.05 SOL</b><small>Somebody loves your work</small>', 'nt'),
  maker: () => rows([['Characters', '5'], ['Downloads', '1.2k'], ['Rating', '4.8']]), lock: () => pills(['Chats', 'Memories', 'Characters', 'Keys']), spare: () => box('<p translate="no">5NP8 VMPL 6DPL ····</p>', 'sp'), forget: () => rows([['You two', 'Strangers'], ['Level', '1']])
};

/* ---------- where "Show me" goes ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
async function setting(sel, open) {   // Settings, at the right place, and it lights up for a moment
  door().sheet('set'); await wait(420); const e = document.querySelector(sel), g = e?.closest('.grp') || e; if (!g) return; if (open && !g.classList.contains('open')) g.querySelector('h3')?.click(); await wait(open ? 260 : 0);
  (open || g.offsetHeight < 420 ? g : e.closest('label') || e).scrollIntoView({ block: open ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); g.animate?.([{ boxShadow: '0 0 0 0 rgba(255,196,46,0)' }, { boxShadow: '0 0 0 2px rgba(255,196,46,.9)', offset: .3 }, { boxShadow: '0 0 0 2px rgba(255,196,46,.9)', offset: .7 }, { boxShadow: '0 0 0 0 rgba(255,196,46,0)' }], { duration: 2600, delay: 350 });
}
const press = s => { const b = document.querySelector(s); if (!b || b.hidden) return false; b.click(); return true; };
const GO = {
  brain: () => setting('#provider', true), person: () => setting('#ppersona', true), voice: () => door().sheet('voice'), scene: () => setting('#scenes'), visuals: () => setting('#vis'), music: () => setting('#mufile'), lang: () => setting('#langgrp'), mode: () => setting('#modes'), city: () => setting('#locchk'),
  type: () => { door().sheet('home'); press('nav button[data-t=type]'); }, her: () => door().sheet('home'), thoughts: async () => { door().sheet('bond'); await wait(500); press('#bthoughts'); }, bond: () => door().sheet('bond'), chars: () => door().sheet('chars'),
  games: () => { door().sheet('home'); window.__hub?.open ? window.__hub.open() : press('#gplay'); }, moves: async () => { door().sheet('home'); press('nav button[data-t=type]'); await wait(450); press('#tmgo'); }, dress: () => { door().sheet('home'); if (!press('#wardbtn')) door().say(`${name()} has nothing to change into.`); },
  browse: () => window.__browse?.show(), you: () => window.__browse?.account?.(null), recover: () => setting('#spareget')
};

/* ---------- the page ---------- */
const CSS = `#tps{position:fixed;inset:0;z-index:61;background:#0b0b0c;color:#fff;color-scheme:dark;opacity:0;visibility:hidden;transform:translateY(16px);transition:opacity .28s ease,transform .45s cubic-bezier(.2,.9,.2,1),visibility 0s .45s;--d:#a3a2a8;--l:rgba(255,255,255,.1);--y:#ffc42e;--s:radial-gradient(75% 60% at 50% 30%,#4a3a1c,#1f1a12 58%,#121110)}#tps.on{opacity:1;visibility:visible;transform:none;transition:opacity .28s ease,transform .45s cubic-bezier(.2,.9,.2,1)}
#tps *{box-sizing:border-box}#tps p,#tps h2,#tps h3,#tps ol{margin:0;padding:0}#tps button{text-align:left}#tps :focus-visible{outline:2px solid #fff;outline-offset:2px}#tps svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
#tps .v{position:absolute;inset:0;max-width:560px;margin:0 auto;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:calc(var(--sb) + 48px)}#tps .v::-webkit-scrollbar,#tps .pg::-webkit-scrollbar,#tps .pr::-webkit-scrollbar{display:none}
#tps .i{position:absolute;z-index:4;top:calc(var(--st) + 10px);width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(20,18,14,.5)}#tps .d{color:var(--d)}
#tps .hd{position:relative;height:min(56vh,480px);overflow:hidden;background:var(--s)}#tps .hd img,#tps .st>img,#tps .ph img{position:absolute;left:50%;top:0;height:100%;aspect-ratio:1;max-width:none;transform:translateX(-46%);object-fit:contain}#tps .hd img{top:9%}#tps .hd::after,#tps .st::after{content:"";position:absolute;inset:auto 0 0;height:52%;background:linear-gradient(transparent,#0b0b0c 92%);pointer-events:none}
#tps .hd>div{position:absolute;z-index:1;left:20px;right:20px;bottom:0}#tps h2{font-size:44px;line-height:1.05;font-weight:700;letter-spacing:-.035em}#tps .hd p{font-size:17px;color:#d9d7d2;margin-top:8px}#tps .bar{height:4px;border-radius:2px;background:rgba(255,255,255,.16);margin:18px 0 8px;overflow:hidden}#tps .bar i{display:block;height:100%;border-radius:2px;background:var(--y);transform-origin:0 0}#tps .cnt{font-size:13px;color:var(--d)}
#tps .p{padding:0 20px}#tps h3{font-size:22px;letter-spacing:-.02em;margin:36px 0 14px}
#tps .ro{display:flex;align-items:center;gap:14px;width:100%;padding:14px 0;border-top:1px solid var(--l)}#tps .ro>span{flex:1;min-width:0}#tps .ro b{display:block;font-weight:600}#tps .ro small{display:block;font-size:14px;color:var(--d)}#tps .ro em{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;flex:none;font-style:normal;font-size:14px;font-weight:600;box-shadow:inset 0 0 0 1.500px rgba(255,255,255,.3)}#tps .ro em.ok{background:var(--y);color:#191200;box-shadow:none}#tps .ro em svg{width:16px;height:16px;stroke-width:2.800}#tps .ro>svg{width:18px;height:18px;color:var(--d)}
#tps .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 14px}#tps .ph{position:relative;display:block;aspect-ratio:1;border-radius:20px;overflow:hidden;background:var(--s);margin-bottom:10px}#tps .ph img{height:118%;top:7%}#tps .gr b{display:block;font-weight:600}#tps .gr small{font-size:14px;color:var(--d)}#tps .gr>button:first-child{grid-column:1/-1}#tps .gr>button:first-child .ph{aspect-ratio:16/9}#tps .gr>button:first-child img{height:170%;top:9%}
#tps .cl{border-radius:22px;padding:18px;background:#1a1916;display:flex;gap:14px;align-items:flex-start}#tps .cl .mr{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--c)}#tps .cl .mr svg{width:20px;height:20px;fill:#fff;stroke:#fff;stroke-width:0}#tps .cl b{display:block}#tps .cl p{font-size:15px;line-height:1.45;color:var(--d);margin-top:4px}
#tps .pr{position:absolute;inset:0;max-width:560px;margin:0 auto;display:flex;overflow:auto hidden;scroll-snap-type:x mandatory;overscroll-behavior:contain;scrollbar-width:none}#tps .pg{flex:0 0 100%;height:100%;overflow:hidden auto;scroll-snap-align:start;scroll-snap-stop:always;scrollbar-width:none;padding-bottom:calc(var(--sb) + 136px)}
#tps .st{position:relative;height:min(46vh,410px);overflow:hidden;background:var(--s)}#tps .st>img{top:8%;height:112%}#tps .pg h2{font-size:33px;line-height:1.1}#tps .tx{padding:6px 24px 0}#tps .tx>p{font-size:18px;line-height:1.5;margin-top:12px;color:#e9e7e2}#tps ol{list-style:none;counter-reset:n;margin-top:22px!important}#tps ol li{counter-increment:n;display:flex;gap:14px;padding:11px 0;border-top:1px solid var(--l);line-height:1.45}#tps ol li::before{content:counter(n);color:var(--y);font-weight:600;width:12px;flex:none}#tps .tx .no{font-size:15px;color:var(--d);margin-top:18px}
#tps .go{display:block;width:100%;height:54px;border-radius:27px;background:#fff;color:#0b0b0c;font-size:17px;font-weight:600;text-align:center!important;pointer-events:auto}#tps .go[hidden]{display:none}#tps .ft{position:absolute;z-index:3;left:0;right:0;bottom:0;max-width:560px;margin:0 auto;padding:34px 24px calc(var(--sb) + 14px);background:linear-gradient(transparent,#0b0b0c 30px);pointer-events:none}#tps .ft span{display:flex;justify-content:center;gap:7px;margin-top:14px}#tps .ft i{width:7px;height:7px;border-radius:4px;background:#fff;opacity:.28;transition:opacity .25s}#tps .ft i.on{opacity:1}
#tps .fl{position:absolute;z-index:2;left:50%;bottom:26px;width:min(82%,320px);margin-left:calc(min(82%,320px)/-2);border-radius:22px;padding:14px 16px;background:rgba(38,34,27,.82);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 18px 40px -16px rgba(0,0,0,.7);font-size:15px;line-height:1.4}#tps .fl small{display:block;font-size:13px;color:#b9b5ab}#tps .fl b{font-weight:600}
#tps .now .fl>*,#tps .now .fl.wv i,#tps .now .fl.wl i{animation:tpin .55s cubic-bezier(.2,.9,.2,1) backwards;animation-delay:calc(var(--i,0)*110ms + 120ms)}@keyframes tpin{from{opacity:0;transform:translateY(14px)}}
#tps .pl{background:none!important;box-shadow:none!important;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:0}#tps .pl span{padding:9px 15px;border-radius:20px;background:rgba(44,39,30,.92);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-weight:500}
#tps .rw>div{display:flex;justify-content:space-between;gap:12px;padding:6px 0}#tps .rw span{color:#b9b5ab}#tps .rw b{text-align:right}#tps .ky{display:flex;align-items:center;gap:12px}#tps .ky small{flex:none}#tps .dt{display:flex;gap:5px;flex:1;overflow:hidden}#tps .dt i{width:6px;height:6px;border-radius:50%;background:#fff;flex:none}#tps .fl em{width:26px;height:26px;border-radius:50%;background:var(--y);color:#191200;display:grid;place-items:center;flex:none}#tps .fl em svg{width:15px;height:15px;stroke-width:3}
#tps .wv{height:76px;display:flex;align-items:center;justify-content:center;gap:6px}#tps .wv i{width:6px;height:var(--h);border-radius:3px;background:var(--y)}#tps .now .wv i{animation:tpwv 1.100s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-170ms)}@keyframes tpwv{from{transform:scaleY(.25)}}
#tps .ch{background:none!important;box-shadow:none!important;padding:0;display:grid;gap:8px}#tps .ch p{justify-self:start;max-width:88%;padding:10px 14px;border-radius:19px 19px 19px 6px;background:rgba(52,46,36,.95)}#tps .ch .you{justify-self:end;background:#fff;color:#0b0b0c;border-radius:19px 19px 6px 19px}#tps .now .ch p{animation-delay:calc(var(--i)*700ms + 200ms)}
#tps .nt b,#tps .nt small{display:block}#tps .tk>div,#tps .sw>div,#tps .dl>div{display:flex;align-items:center;gap:12px;padding:6px 0}#tps .tk em{width:22px;height:22px}#tps .tk em svg{width:13px;height:13px}#tps .sw span,#tps .dl span{flex:1}#tps .sw u{width:42px;height:26px;border-radius:13px;background:#fff;position:relative}#tps .sw u::after{content:"";position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#26221b}#tps .sw>div:nth-child(2) u{background:rgba(255,255,255,.24)}#tps .sw>div:nth-child(2) u::after{right:19px;background:#fff}
#tps .dl u{width:130px;height:4px;border-radius:2px;background:rgba(255,255,255,.22);position:relative}#tps .dl u i{position:absolute;top:-7px;left:calc(20% + var(--i)*28%);width:18px;height:18px;border-radius:50%;background:#fff}#tps .dl>div:nth-child(1){--i:0}#tps .dy{background:#f3e8cf!important;color:#3a2f1c;font:500 23px/1.2 "Tips Hand","Bradley Hand",cursive;transform:rotate(-2deg);text-align:center}#tps .sp{text-align:center;font-weight:600;letter-spacing:.1em;font-size:17px}
#tps .dn{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;height:96px;padding:12px;align-items:end;overflow:hidden}#tps .dn i{height:16px;border-radius:8px;background:var(--y)}#tps .now .dn i{animation:tpdn 1.600s linear infinite;animation-delay:calc(var(--i)*-430ms)}@keyframes tpdn{from{transform:translateY(-92px)}85%{opacity:1}to{transform:none;opacity:0}}#tps .dn b{position:absolute;left:0;right:0;top:34px;text-align:center;font-size:21px}
#tps .sg,#tps .on{display:flex;align-items:center;gap:14px}#tps .cv{width:58px;height:58px;border-radius:12px;background:#0f0d0a;display:flex;align-items:center;justify-content:center;gap:3px;flex:none}#tps .cv i{width:3px;height:calc(var(--h)*.6);background:var(--y);border-radius:2px}#tps .sg b,#tps .sg small,#tps .on b,#tps .on small{display:block}#tps .on em{width:36px;height:36px}
#tps .ly{text-align:center}#tps .ly p{font-size:18px;font-weight:600;position:relative}#tps .ly small{margin-top:6px;color:var(--y)}#tps .ty p{display:inline-block;overflow:hidden;white-space:nowrap;border-right:2px solid var(--y);padding-right:4px;font-size:17px}
#tps .po{height:92px;background:radial-gradient(circle at 50% 30%,#1f6b52,#0d3b2d)!important;box-shadow:inset 0 0 0 7px #4b2f1b,0 18px 40px -16px rgba(0,0,0,.7)}#tps .po i{position:absolute;top:36px;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#e9e4d6 40%,#a59d88)}#tps .po i:nth-child(1){left:18%}#tps .po i:nth-child(2){left:62%;background:radial-gradient(circle at 34% 28%,#ffdc85,#f2a900 45%,#8a5b00)}#tps .po i:nth-child(3){left:74%;top:26px;background:radial-gradient(circle at 34% 28%,#ff9d8a,#d8342a 45%,#7a120c)}#tps .now .po i:nth-child(1){animation:tppo 3s cubic-bezier(.2,.7,.3,1) infinite}@keyframes tppo{0%,20%{transform:none}55%,100%{transform:translateX(104px)}}
#tps .cd,#tps .fr,#tps .wl{background:none!important;box-shadow:none!important;display:flex;justify-content:center;gap:0;height:112px;padding:0}#tps .cd i{width:72px;height:102px;border-radius:12px;background:#f7f3ea;color:#2a2418;font:700 34px/102px inherit;font-size:34px;line-height:102px;text-align:center;font-style:normal;margin:0 -8px;box-shadow:0 10px 24px -10px #000}#tps .cd i:nth-child(1){rotate:-10deg}#tps .cd i:nth-child(2){translate:0 -10px}#tps .cd i:nth-child(3){rotate:10deg}
#tps .fr i,#tps .wl i{width:80px;height:104px;border-radius:14px;margin:0 5px;box-shadow:0 0 0 2px rgba(255,255,255,.16)}#tps .fr i:nth-child(1){background:linear-gradient(#f7b267,#f4845f 45%,#355070 46%,#1b2c47)}#tps .fr i:nth-child(2){background:linear-gradient(#0d1b3e,#28407a 60%,#0a0f1f 61%);box-shadow:0 0 0 2px var(--y)}#tps .fr i:nth-child(3){background:linear-gradient(#bfe3f5,#e9f6fb 48%,#7fae5f 49%,#3f6f37)}#tps .wl i{width:62px;height:92px;background:radial-gradient(circle at 50% 34%,#fff 0 15%,transparent 16%),radial-gradient(60% 46% at 50% 104%,#fff 0 98%,transparent),var(--k)}#tps .wl i{opacity:.92}#tps .wl i:nth-child(1){--k:#8b6b3a}#tps .wl i:nth-child(2){--k:#5c4a31;--i:1}#tps .wl i:nth-child(3){--k:#a4793a;--i:2}#tps .wl i:nth-child(4){--k:#463a29;--i:3}
#tps .tch{position:absolute;z-index:2;left:57%;top:20%;width:0;height:0}#tps .tch i{position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;border:2px solid #fff;opacity:.5}#tps .now .tch i{animation:tpch 2.200s ease-out infinite}#tps .now .tch i+i{animation-delay:1.100s}@keyframes tpch{from{transform:scale(.2);opacity:.9}to{transform:scale(1.200);opacity:0}}#tps .lt{position:absolute;inset:0;background:conic-gradient(from 160deg at 72% -12%,transparent,rgba(255,226,160,.34) 20deg,transparent 40deg);transform-origin:72% 0}#tps .now .lt{animation:tplt 6s ease-in-out infinite alternate}@keyframes tplt{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}
#moodq .fill{display:none}#moodq .tpb{display:flex;gap:8px;margin-top:14px}#moodq .tpb span{padding:0 16px;height:40px;line-height:40px;border-radius:20px;font-size:14px;font-weight:600;background:rgba(127,127,127,.26)}#moodq .tpb .on{background:#ffc42e;color:#191200}#moodq .mt small{display:none}
@media (prefers-reduced-motion:reduce){#tps,#tps *{transition:none!important;animation:none!important}}`;
{ const st = document.createElement('style'); st.textContent = `@font-face{font-family:"Tips Hand";src:url(${new URL('./fonts/caveat-500.woff2', import.meta.url).href}) format('woff2');font-display:swap}` + CSS; document.head.append(st); }
let root = null, open = false, rests = false, restT = 0, set = null, at = 0, home = 0;
const photo = p => `<img src="${new URL('./tips/' + p + '.webp?v=6530', import.meta.url).href}" alt="" decoding="async" draggable="false">`;
function build() {
  root = document.createElement('section'); root.id = 'tps'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Tips'); document.body.append(root); root.addEventListener('click', tap); addEventListener('resize', () => { if (!open) return; wide = Math.min(560, innerWidth); if (set) $('.pr').scrollLeft = at * wide; });
  for (const t of ['click', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown']) root.addEventListener(t, e => e.stopPropagation(), { passive: true });
  addEventListener('keydown', e => { if (!open) return; if (e.key === 'Escape') { e.stopPropagation(); back(); } else if (set && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const p = $('.pr'); p.scrollTo({ left: (at + (e.key === 'ArrowRight' ? 1 : -1)) * wide, behavior: 'smooth' }); } }, true);
}
function front(y = 0) {
  set = null; const s = store(), n = ALL.filter(t => s.seen[t.id]).length, first = [['brain', 'Give her a brain', 'So she can really talk with you'], ['voice', 'Give her a voice', 'So you can hear her'], ['talk', 'Say something', 'She is waiting']], c = clue;
  root.innerHTML = `<button type="button" class="i" data-x aria-label="Close" style="right:max(12px,calc(50% - 268px))">${ic('x')}</button><div class="v"><div class="hd">${photo('wave')}<div><h2>Tips</h2><p>Everything we can do together, one small thing at a time.</p><div class="bar"><i style="transform:scaleX(${n / ALL.length})"></i></div><span class="cnt">${n ? `${n} of ${ALL.length} seen` : `${ALL.length} tips`}</span></div></div>
    <div class="p"><h3>Start here</h3>${first.map(([id, a, b], i) => { const ok = !!ready[id]?.(); return `<button type="button" class="ro" data-tip="${id}"><em class="${ok ? 'ok' : ''}">${ok ? ic('ok') : i + 1}</em><span><b>${a}</b><small>${ok ? 'Done' : b}</small></span>${ic('go')}</button>`; }).join('')}
    ${c ? `<h3 id="tps-clue">Today's clue</h3><div class="cl"><span class="mr" style="--c:${esc(c.color)}"><svg viewBox="0 0 24 24">${c.icon}</svg></span><div><b>${esc(c.l)}</b><p>${esc(c.h)}</p></div></div>` : ''}
    <h3>Look around</h3><div class="gr">${SETS.map(x => { const k = x.tips.filter(t => !s.seen[t.id]).length; return `<button type="button" data-set="${x.id}"><span class="ph">${photo(x.pose)}</span><b>${x.name}</b><small>${k ? `${x.tips.length} tips` : 'All seen'}</small></button>`; }).join('')}</div>
    <h3>Coming later</h3><p class="d" style="line-height:1.5">Games will unlock as the two of you grow closer. Right now everything is open, so try it all.</p></div></div>`; $('.v').scrollTop = y;
}
let wide = 390;
function pages(id, tip) {
  home = $('.v')?.scrollTop ?? home; set = SETS.find(s => s.id === id); at = Math.max(0, set.tips.findIndex(t => t.id === tip));
  root.innerHTML = `<button type="button" class="i" data-back aria-label="Back" style="left:max(12px,calc(50% - 268px))">${ic('back')}</button><div class="pr">${set.tips.map(t => `<article class="pg"><div class="st">${photo(t.pose)}${ART[t.art]?.() || ''}</div><div class="tx"><h2>${esc(t.t)}</h2><p>${esc(t.p)}</p>${t.s.length ? `<ol>${t.s.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol>` : ''}${t.n ? `<p class="no">${esc(t.n)}</p>` : ''}</div></article>`).join('')}</div><div class="ft"><button type="button" class="go"></button><span>${set.tips.map(() => '<i></i>').join('')}</span></div>`;   // the button stands still under your thumb, whatever the length of the text
  const p = $('.pr'); p.scrollLeft = at * wide; mark(); p.addEventListener('scroll', () => { const n = Math.min(set.tips.length - 1, Math.max(0, Math.round(p.scrollLeft / Math.max(1, wide)))); if (n !== at) { at = n; mark(); } }, { passive: true });
}
function mark() { root.querySelectorAll('.pg').forEach((e, i) => { e.classList.toggle('now', i === at); e.inert = i !== at; }); root.querySelectorAll('.ft i').forEach((e, i) => e.classList.toggle('on', i === at)); const t = set.tips[at], b = $('.go'); b.hidden = !t.go; b.dataset.go = t.go; b.textContent = t.say; saw(t.id); }
function back() { set ? front(home) : hide(); }
function rest() {   // as on her page and in Browse: she lives on until she is done with a word or a movement, then she holds still, unseen
  clearTimeout(restT); if (!open) return; const a = window.__av; window.__covered = true;
  if (a && !rests && !a.paused && !a.performing && !(a.talking > .05) && !(a.talkTarget > 0)) { a.paused = true; rests = true; } if (!rests) restT = setTimeout(rest, 500);
}
export function show(id = '') {
  if (!door()) return; if (!root) build(); wide = Math.min(560, innerWidth); const s = store(); if (!s.met) write('cmp_tips', { ...s, met: 1 });
  home = 0; const t = by(id); t ? pages(t.set, id) : front(); if (open) return; open = true; root.classList.add('on'); setTimeout(rest, 440);
}
export function hide() { if (!open) return; open = false; clearTimeout(restT); window.__covered = false; if (rests) { rests = false; if (window.__av) window.__av.paused = false; } root.classList.remove('on'); again(); setTimeout(() => { if (!open) root.textContent = ''; }, 460); }
function tap(e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('x' in d) hide(); else if ('back' in d) back(); else if (d.set) pages(d.set); else if (d.tip) pages(by(d.tip).set, d.tip);
  else if (d.go === 'clue') { front(); $('#tps-clue')?.scrollIntoView({ block: 'center' }); } else if (d.go) { hide(); setTimeout(() => { try { GO[d.go]?.(); } catch (x) { console.warn('tip', x); } }, 260); }
}
window.__tips = { show, hide, key, html, mood, get open() { return open; } };
