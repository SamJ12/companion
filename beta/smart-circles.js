// V6.10.4 Smart Circles: the three buttons on the right (her mood, Game on, the wardrobe) rest as matching circles
// and only open up when there is something to read.
//   Launch    both pills open with their words, stay long enough to read, then roll up into their icons.
//             Starting to talk rolls them up early.
//   Her mood  circle -> tap: one line -> tap: everything (the engine's own panel). Left alone it goes back step by step.
//             New words (her need changes, you read her right, you made her day) open the line by themselves.
//   Game on   one tap always opens the games. Coming back from them it is open for a moment, then rolls up.
//   Together  opening one rolls up the other; while the full mood panel is open the two below slide out of its way.
// The icon never moves: a pill only grows to the left of it. The engine keeps measuring the mood pill's open width as
// before (inline width); the circle is a class on top of it (.mini), so the two never fight.
const css = `
#moodq,#gplay.ghb{contain:layout style}
#moodq.mini:not(.open){width:44px!important;height:44px!important;transition:width .58s cubic-bezier(.32,.72,0,1),height .4s cubic-bezier(.32,.72,0,1),transform .3s ease}
#moodq{min-width:44px;transition:width .62s cubic-bezier(.3,1.12,.4,1),height .55s cubic-bezier(.22,1.15,.36,1),border-radius .5s ease,transform .3s ease}
#moodq .tx{-webkit-mask-image:none}
#moodq.mini:not(.open) .tx{opacity:0;transform:translateX(16px) scale(.94);transform-origin:100% 50%;transition:opacity .22s ease,transform .5s cubic-bezier(.32,.72,0,1)}
#moodq:active{transform:scale(.95)}
#moodq.open:active{transform:none}
#gplay.ghb{box-sizing:border-box;min-width:44px;gap:0;padding:0 4px 0 16px;
  transition:opacity .35s ease,transform .45s cubic-bezier(.16,1,.3,1),translate .55s cubic-bezier(.32,.72,0,1),padding .58s cubic-bezier(.32,.72,0,1)!important}
#gplay.ghb .gtx{flex:none;box-sizing:border-box;width:var(--w,92px);padding-right:10px;white-space:nowrap;overflow:hidden;transition:width .62s cubic-bezier(.3,1.12,.4,1),padding .5s ease,opacity .35s ease .14s,transform .55s cubic-bezier(.3,1.1,.4,1)}
#gplay.ghb.mini{padding-left:4px}
#gplay.ghb.mini .gtx{width:0;padding-right:0;opacity:0;transform:translateX(10px) scale(.94);transform-origin:100% 50%;transition:width .58s cubic-bezier(.32,.72,0,1),padding .5s ease,opacity .22s ease,transform .5s cubic-bezier(.32,.72,0,1)}
#wardbtn{right:14px;width:44px;height:44px;transition:opacity .35s ease,transform .45s cubic-bezier(.16,1,.3,1),translate .55s cubic-bezier(.32,.72,0,1) .03s,background .3s,color .3s!important}
#wardbtn:active{transform:scale(.95)}
body.mqopen :is(#gplay.ghb,#wardbtn){translate:0 var(--mqpush,0px)}
#moodq.now,#moodq.now *,#gplay.ghb.now,#gplay.ghb.now *{transition:none!important}
@media (prefers-reduced-motion:reduce){#moodq,#moodq *,#gplay.ghb,#gplay.ghb *,#wardbtn{transition-duration:.01s!important;transition-delay:0s!important}}
`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const LAUNCH = 5200, AFTER_GAME = 2600, AFTER_PANEL = 1500;
let mood, game, ward;
const timer = new Map();
const busy = () => document.body.matches('.poolgo,.paged,.carded,.typing,.game,.dance,.dancepick,.ghub,.wardopen,.gmenu,.pe-on,.tm-on,.jstudio-on') || !!document.getElementById('poolframe');
// long enough to read the line once, without hurry
const readTime = () => Math.max(3800, Math.min(6800, 2400 + 48 * (mood.querySelector('.tx')?.textContent.trim().length || 40)));

function pop(el, k = 1.12, delay = 0) {   // the icon answers as its pill closes on it
  if (!el || calm.matches || !el.animate) return;
  el.animate([{ scale: 1 }, { scale: k, offset: .35 }, { scale: .97, offset: .7 }, { scale: 1 }], { duration: 520, delay, easing: 'ease-out' });
}
const icon = el => el === mood ? mood.querySelector('.mr') : el === game ? game.querySelector('.gring') : ward?.querySelector('svg');
function fitGame() {   // the words' own width, so the pill opens to exactly fit them
  const t = game.querySelector('.gtx'); if (!t) return;
  const w = Math.max(...[...t.children].map(c => { const r = document.createRange(); r.selectNodeContents(c); return r.getBoundingClientRect().width / (game.classList.contains('mini') ? .94 : 1); }), 0);
  if (w > 0) game.style.setProperty('--w', Math.ceil(w) + 11 + 'px');
}
function roll(el, quiet) {   // up into the circle
  clearTimeout(timer.get(el)); if (!el || el.classList.contains('mini')) return;
  if (el === mood && el.classList.contains('open')) return;
  el.classList.add('mini'); if (el === mood) label(); if (!quiet) pop(icon(el), 1.12, 330);
}
function unroll(el, ms) {   // out to its words, and back by itself after ms
  if (el === game) fitGame();
  el.classList.remove('mini'); if (el === mood) { window.__mqSize?.(); label(); }
  clearTimeout(timer.get(el)); timer.set(el, setTimeout(function back() {
    if (document.hidden) return timer.set(el, setTimeout(back, 1200));
    roll(el);
  }, ms));
}
const label = () => mood.setAttribute('aria-expanded', String(mood.classList.contains('open')));

function tapMood(e) {
  if (!e.target.closest?.('#moodq')) return;
  if (!mood.classList.contains('mini')) return;   // already showing its line: the engine opens the full panel
  e.stopImmediatePropagation(); e.preventDefault();
  roll(game, true); unroll(mood, readTime()); pop(icon(mood), 1.08);
}

// ---------- the launch
let launched = false, shownAt = 0;
function launch() {
  if (launched) return;
  const ready = document.querySelector('#loading')?.classList.contains('done') && mood.offsetParent && mood.querySelector('.tx b')?.textContent.trim() && !busy();
  if (!ready) return setTimeout(launch, 250);
  launched = true; shownAt = performance.now();
  setTimeout(() => { if (busy()) return; unroll(mood, Math.max(LAUNCH, readTime())); }, 500);
  setTimeout(() => { if (busy()) return; unroll(game, Math.max(LAUNCH, readTime()) + 60); }, 680);
  setTimeout(() => { if (!ward?.hidden && mood.classList.contains('mini')) pop(icon(ward), 1.1); }, Math.max(LAUNCH, readTime()) + 1050);   // the wardrobe nods along
}
function talkStarted() {   // you or she started talking: make room, but never cut the words off in the first moment
  if (!launched) return; const wait = Math.max(0, 1800 - (performance.now() - shownAt));
  setTimeout(() => { if (!mood.classList.contains('open')) roll(mood); setTimeout(() => roll(game), 90); }, wait);
}

function install() {
  mood = document.querySelector('#moodq'); game = document.querySelector('#gplay.ghb'); ward = document.querySelector('#wardbtn');
  if (!mood || !game) return setTimeout(install, 120);
  document.head.insertAdjacentHTML('beforeend', `<style id="smart-circles">${css}</style>`);
  for (const el of [mood, game]) { el.classList.add('now', 'mini'); void el.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('now'))); }
  document.addEventListener('click', tapMood, true); fitGame(); document.fonts?.ready?.then(fitGame); label();

  // the full panel: the ones below slide down by exactly as much as it grows; when it closes, back step by step
  let open = false, key = mood.dataset.key;
  new MutationObserver(() => {
    const o = mood.classList.contains('open');
    if (o) document.body.style.setProperty('--mqpush', Math.max(0, (parseFloat(mood.style.height) || 44) - 44) + 'px');
    if (o !== open) { open = o; label(); if (o) { clearTimeout(timer.get(mood)); roll(game, true); } else { mood.classList.remove('mini'); timer.set(mood, setTimeout(() => roll(mood), AFTER_PANEL)); } }
    if (mood.dataset.key !== key) { const first = !key; key = mood.dataset.key; if (!first && launched && !open && !busy()) unroll(mood, readTime()); }   // new words
  }).observe(mood, { attributes: true, attributeFilter: ['class', 'style', 'data-key'] });

  // games: open and waiting while you're away, so it's there when you come back; then it rolls up
  const away = () => document.body.matches('.ghub,.game,.dance,.dancepick,.poolgo') || !!document.getElementById('poolframe');
  let gone = false, typing = false;
  const check = () => {
    const g = away(), t = document.body.classList.contains('typing');
    if (g && !gone) { gone = true; clearTimeout(timer.get(game)); setTimeout(() => { if (gone) { fitGame(); game.classList.remove('mini'); roll(mood, true); } }, 420); }
    else if (!g && gone) { gone = false; setTimeout(() => { if (!away()) unroll(game, AFTER_GAME); }, 60); }
    if (t !== typing) { typing = t; if (t) talkStarted(); }
  };
  new MutationObserver(check).observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true });
  const mic = document.querySelector('#mic'); if (mic) new MutationObserver(() => mic.classList.contains('live') && talkStarted()).observe(mic, { attributes: true, attributeFilter: ['class'] });
  window.__circles = { roll: () => { roll(mood); roll(game); }, get state() { return { mood: mood.classList.contains('open') ? 'open' : mood.classList.contains('mini') ? 'circle' : 'line', game: game.classList.contains('mini') ? 'circle' : 'line' }; } };
  launch();
}
install();
