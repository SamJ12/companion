// V6.7.1 Game Hub (V6.7.2: calmer motion, soft top edge): the games badge in the top corner (same glass and shape as the relationship badge)
// opens a full-screen hub of game cards. The current character breaks out of each card in a pose from her own
// animation library, rendered from her own model (window.__av.hubShot), so it works for every character.
// Starting a game goes through the original games menu (#gmenu [data-g]), so the games themselves are untouched.

const GAMES = [
  { id: 'dance', g: 'dance', cat: 'Rhythm', tag: 'Rhythm', name: 'Dance Floor',
    desc: "She dances, you hit the beat. Miss and she'll tease you.", stat: 'Modes', val: 'Easy to hard',
    poses: [['arms_hiphop', 4.5], ['hiphop', 1.6], ['northern_soul', 1], ['rumba', 1]],
    bg: 'linear-gradient(135deg,#e0306c,#e8525a 60%,#ec6c3e)', glow: 'rgba(232,64,111,.8)', shade: 'rgba(70,0,30,.5)', ic: '#e0306c' },
  { id: 'cards', g: 'cards', cat: 'Brain', tag: 'Brain', name: 'Mind Cards',
    desc: 'Ask yes-or-no questions and guess her secret card.', stat: 'Decks', val: '4 decks',
    poses: [['talk_pointing_fed_up', 2], ['talk_sassy', 1.5], ['talk_easygoing', 1]],
    bg: 'linear-gradient(135deg,#4b3cf0,#6f5cff 55%,#9b7bff)', glow: 'rgba(91,75,255,.85)', shade: 'rgba(10,0,60,.5)', ic: '#5444f5' },
  { id: 'pool', g: 'pool', cat: 'Table', tag: 'Table', name: 'Pool Night',
    desc: '8-ball in 3D. Aim, add spin, and take turns with her.', stat: 'Levels', val: 'Easy to hard',
    poses: [['talk_sassy', 1.5], ['idle_shift_weight', 1], ['talk_easygoing', 1]],
    bg: 'linear-gradient(135deg,#0b5a3a,#12804f 55%,#2aa869)', glow: 'rgba(24,150,95,.8)', shade: 'rgba(0,40,20,.55)', ic: '#0f7a4c' },
  { id: 'quest', cat: 'Daily', tag: 'Daily', name: "Today's challenge",
    desc: '', stat: 'Reward', val: '+6 bond',
    poses: [['gesture_blow_kiss', 1.6], ['talk_easygoing', 1], ['breathing_idle', 1]],
    bg: 'linear-gradient(135deg,#0a8f86,#14ad9a 55%,#3fc9b0)', glow: 'rgba(24,191,169,.8)', shade: 'rgba(0,45,40,.55)', ic: '#0a8f86' }
];
const CATS = ['All', 'Rhythm', 'Brain', 'Table', 'Daily'];

const css = `
#gplay.ghb{right:14px;top:calc(var(--st) + 64px);width:auto;height:44px;border-radius:22px;padding:0 6px 0 16px;display:flex;align-items:center;gap:10px;flex-direction:row-reverse;text-align:right;color:var(--ink);transition:opacity .35s,transform .45s cubic-bezier(.16,1,.3,1)}
#gplay.ghb:active{transform:scale(.95)}
#gplay.ghb .gring{position:relative;width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center}
#gplay.ghb .gring::before{content:"";position:absolute;inset:-9px;border-radius:50%;background:radial-gradient(circle,rgba(255,79,139,.55),rgba(123,92,255,.32) 45%,rgba(47,224,192,0) 70%);filter:blur(6px);animation:ghglow 3.6s ease-in-out infinite;pointer-events:none}
#gplay.ghb .gic{position:relative;z-index:1;width:34px;height:34px;display:block}
#gplay.ghb .gdot{display:none!important}
@keyframes ghglow{0%,100%{opacity:.55;transform:scale(.88)}50%{opacity:1;transform:scale(1.08)}}
#gplay.ghb .gtx{display:grid;gap:1px;justify-items:end;line-height:1.1}#gplay.ghb .gtx .n{font-weight:600;font-size:15px;line-height:1.1}
#gplay.ghb .gtx .m{display:block;font-size:12px;line-height:1.25;color:var(--dim)}
@property --gha{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes ghspin{to{--gha:360deg}}
@keyframes ghwig{0%,82%,100%{transform:none}86%{transform:rotate(-12deg) scale(1.12)}90%{transform:rotate(10deg) scale(1.12)}94%{transform:rotate(-4deg)}}
@keyframes ghping{to{transform:scale(2.2);opacity:0}}
body.ghub #stage{filter:blur(10px) brightness(.55) saturate(1.15);transform:scale(.94)}
#stage{transition:filter .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
body.ghub :is(header,nav,#chips,#composer,#caption,#gplay,#wardbtn,#face-tools){opacity:0!important;pointer-events:none!important}

#ghub{position:fixed;inset:0;z-index:60;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:rgba(12,9,18,.5);clip-path:circle(0px at var(--ox,90%) var(--oy,40px));transition:clip-path .65s cubic-bezier(.7,0,.2,1);visibility:hidden;display:flex;flex-direction:column}
#ghub.on{clip-path:circle(150% at var(--ox,90%) var(--oy,40px));visibility:visible}
#ghub.closing{visibility:visible}
#ghub button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#ghub button:focus-visible{outline:3px solid #fff;outline-offset:3px}
#ghub .gtop{padding:calc(var(--st) + 10px) 14px 10px;position:absolute;left:0;right:0;top:0;z-index:3;background:linear-gradient(180deg,rgba(14,10,20,.55),rgba(14,10,20,0))}
#ghub .gbar{display:flex;align-items:center;justify-content:space-between;height:46px}
#ghub .gx{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);transition:transform .3s cubic-bezier(.16,1,.3,1)}
#ghub .gx:active{transform:scale(.9) rotate(90deg)}
#ghub h2{margin:0;font-size:21px;font-weight:700;letter-spacing:.01em}
#ghub .glv{height:34px;padding:0 12px;border-radius:17px;display:flex;align-items:center;gap:6px;font-weight:600;font-size:13px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16)}
#ghub .glv i{width:8px;height:8px;border-radius:50%;background:#ffd36b;box-shadow:0 0 10px #ffd36b}
#ghub.on .gbar>*{animation:ghdrop .6s cubic-bezier(.16,1,.3,1) backwards}
#ghub.on .gbar>:nth-child(1){animation-delay:.18s}#ghub.on .gbar>:nth-child(2){animation-delay:.24s}#ghub.on .gbar>:nth-child(3){animation-delay:.3s}
@keyframes ghdrop{from{opacity:0;transform:translateY(-14px)}}
#ghub .gchips{display:flex;gap:8px;margin-top:12px;overflow-x:auto;scrollbar-width:none;padding:2px}
#ghub .gchips::-webkit-scrollbar{display:none}
#ghub .gchips button{flex:none;height:36px;padding:0 16px;border-radius:18px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);font-weight:600;font-size:13.5px;transition:background .3s,color .3s,transform .2s;animation:ghdrop .5s cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(.3s + var(--i)*.05s)}
#ghub .gchips button:active{transform:scale(.94)}
#ghub .gchips button[aria-pressed=true]{background:#fff;color:#17121f;border-color:#fff}
#ghub .glist{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none;padding:calc(var(--st) + 232px) 20px calc(var(--sb,0px) + 60px);-webkit-mask-image:linear-gradient(180deg,transparent calc(var(--st) + 54px),#000 calc(var(--st) + 110px),#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent calc(var(--st) + 54px),#000 calc(var(--st) + 110px),#000 calc(100% - 40px),transparent);display:flex;flex-direction:column;gap:126px;perspective:900px;overscroll-behavior:contain}
#ghub .glist::-webkit-scrollbar{display:none}
#ghub .gcard{position:relative;flex:none;height:176px;max-width:520px;width:100%;margin:0 auto;animation:ghrise .9s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(.32s + var(--i)*.1s)}
@keyframes ghrise{from{opacity:0;transform:translateY(24px) scale(.985)}}
#ghub .gtilt{position:absolute;inset:0;border-radius:28px;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1));transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s,opacity .4s;border:1px solid rgba(255,255,255,.32);background:var(--bg);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 22px 40px -18px var(--glow),0 10px 24px rgba(0,0,0,.35)}
#ghub .gcard.live .gtilt{transition:transform .12s linear,box-shadow .4s,opacity .4s}
#ghub .gdeco{position:absolute;inset:0;border-radius:28px;overflow:hidden;pointer-events:none}
#ghub .gdeco .spot{position:absolute;left:-30px;top:10px;width:210px;height:210px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.32),rgba(255,255,255,0) 70%)}
#ghub .gdeco .sh{position:absolute;left:14px;bottom:-22px;width:150px;height:60px;border-radius:50%;background:var(--shade);filter:blur(12px)}
#ghub .gdeco .shine{position:absolute;inset:0;background:radial-gradient(240px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.22),rgba(255,255,255,0) 60%);opacity:0;transition:opacity .3s}
#ghub .gcard.live .shine{opacity:1}
#ghub .gdeco .grain{position:absolute;inset:0;opacity:.12;background:repeating-linear-gradient(115deg,rgba(255,255,255,.5) 0 1px,transparent 1px 9px)}
#ghub .gclip{position:absolute;inset:0;clip-path:inset(-170px -70px 0 -70px round 0 0 28px 28px);pointer-events:none}
#ghub .gclip img{position:absolute;bottom:-128px;height:420px;left:var(--x,10px);filter:drop-shadow(0 12px 14px var(--shade));translate:0 var(--py,0px);animation:ghpop 1.1s cubic-bezier(.22,1,.36,1) backwards;transition:transform .8s cubic-bezier(.22,1,.36,1),filter .8s cubic-bezier(.22,1,.36,1)}
#ghub .gclip img.fb{bottom:22px;height:120px;left:22px;filter:drop-shadow(0 10px 14px var(--shade))}
@keyframes ghpop{from{transform:translateY(18px);opacity:0}}
#ghub .gtxt{position:absolute;left:158px;right:16px;top:18px;bottom:16px;display:flex;flex-direction:column}
#ghub .gtag{font-weight:700;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.92}
#ghub .gname{font-weight:800;font-size:25px;line-height:1.05;margin-top:4px;letter-spacing:-.01em;text-shadow:0 2px 10px rgba(0,0,0,.15)}
#ghub .gdesc{font-weight:500;font-size:13px;line-height:1.35;margin-top:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#ghub .gfoot{margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:8px}
#ghub .gfoot small{display:block;font-weight:700;font-size:10px;letter-spacing:.12em;text-transform:uppercase;opacity:.88}
#ghub .gfoot b{display:block;font-weight:700;font-size:14px;line-height:1.2}
#ghub .gplay{position:relative;flex:none;width:48px;height:48px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 8px 18px var(--shade);transition:transform .25s cubic-bezier(.16,1,.3,1)}
#ghub .gplay:active{transform:scale(.9)}
#ghub .gplay::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #fff;opacity:0}
#ghub .gcard.go .gplay::after{animation:ghring 1s cubic-bezier(.22,1,.36,1)}
@keyframes ghring{from{opacity:.6;transform:scale(1)}to{opacity:0;transform:scale(1.8)}}
#ghub .gcard.go{--s:1.02}
#ghub .gcard.go .gtilt{box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 30px 70px -10px var(--glow),0 10px 24px rgba(0,0,0,.35)}
#ghub .gcard.go .gclip img{transform:translateY(-7px) scale(1.035);filter:drop-shadow(0 20px 22px var(--shade)) brightness(1.05)}
#ghub .gdeco .spot{transition:transform 1s cubic-bezier(.22,1,.36,1),opacity 1s}
#ghub .gcard.go .gdeco .spot{transform:scale(1.25);opacity:1;background:radial-gradient(circle,rgba(255,255,255,.5),rgba(255,255,255,0) 70%)}
#ghub .glist.focus .gcard:not(.go) .gtilt{opacity:.25;--s:.96}
#ghub .gcard.done .gtilt{filter:saturate(.6)}
@media (prefers-reduced-motion:reduce){#ghub,#ghub *,#gplay.ghb *,#gplay.ghb .gring::before{animation:none!important;transition:none!important}#stage{transition:none}}
`;

// V6.9.2: the icon is a rendered 3D liquid-chrome blob that slowly turns and morphs (a 6 s loop of 180 frames),
// with a soft glow breathing behind it. Under Reduce Motion it holds still.
const BLOB = new URL('./game-blob.webp?v=692', import.meta.url).href, BLOB_STILL = new URL('./game-blob-still.webp?v=692', import.meta.url).href;
const ICON = `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${BLOB_STILL}"><img class="gic" src="${BLOB}" alt="" width="34" height="34" decoding="async"></picture>`;
const DISC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#1b1024"/><circle cx="60" cy="60" r="44" fill="none" stroke="#ffffff" stroke-opacity=".16"/><circle cx="60" cy="60" r="32" fill="none" stroke="#ffffff" stroke-opacity=".16"/><circle cx="60" cy="60" r="16" fill="#ffd1ea"/><circle cx="60" cy="60" r="3" fill="#1b1024"/></svg>');
const BALL = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#17151a"/><circle cx="60" cy="54" r="25" fill="#f7efdf"/><text x="60" y="67" font-family="Arial" font-weight="700" font-size="36" text-anchor="middle" fill="#17151a">8</text></svg>');
const FALLBACK = { pool: BALL, dance: DISC, cards: 'img/decks/animals.webp', quest: 'img/kissmark.webp' };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const shots = new Map(); // `${modelKey}|${gameId}` -> data URL
let cur = 'All', hub, list, chips, btn, shotRun = 0, tt;

function quest() { try { return window.__betaQuest?.() || null; } catch { return null; } }
function charName() { return (document.querySelector('#cname')?.textContent || '').trim() || 'her'; }
function modelKey() { const v = window.__av?.vrm; return v ? (v.scene?.uuid || 'm') : ''; }
function games() {
  const q = quest();
  return GAMES.filter(g => g.id !== 'quest' || (q && q.text)).map(g => g.id === 'quest'
    ? { ...g, desc: q.text, done: !!q.done, val: q.done ? 'Completed ✓' : g.val }
    : g);
}

function upgradeButton() {
  btn = document.querySelector('#gplay');
  if (!btn || btn.classList.contains('ghb')) return;
  btn.classList.add('ghb');
  btn.setAttribute('aria-label', 'Game on: open the games');
  btn.innerHTML = `<span class="gring">${ICON}<span class="gdot" hidden></span></span><span class="gtx"><span class="n" style="display:block">Game on</span><span class="m">${games().length} to choose</span></span>`;
  refreshDot();
}
function refreshDot() {
  const q = quest(), dot = btn?.querySelector('.gdot');
  if (dot) dot.hidden = !(q && q.text && !q.done);
  const m = btn?.querySelector('.gtx .m'); if (m) m.textContent = games().length + ' to choose';
}

function build() {
  const st = document.createElement('style'); st.id = 'ghub-css'; st.textContent = css; document.head.append(st);
  hub = document.createElement('section');
  hub.id = 'ghub'; hub.setAttribute('role', 'dialog'); hub.setAttribute('aria-modal', 'true'); hub.setAttribute('aria-label', 'Game on'); hub.setAttribute('aria-hidden', 'true');
  hub.innerHTML = `<div class="gtop"><div class="gbar"><button class="gx" aria-label="Close games"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h2>Game on</h2><div class="glv"><i></i><span></span></div></div><div class="gchips"></div></div><main class="glist"></main>`;
  document.body.append(hub);
  list = hub.querySelector('.glist'); chips = hub.querySelector('.gchips');
  hub.querySelector('.gx').addEventListener('click', () => close());
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.c === cur) return; cur = b.dataset.c; drawChips(); drawList(); });
  list.addEventListener('click', onPlay);
  list.addEventListener('pointermove', onTilt);
  list.addEventListener('pointerleave', () => list.querySelectorAll('.gcard.live').forEach(untilt));
  let raf = 0; list.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; parallax(); }); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && hub.classList.contains('on')) close(); });
}

function drawChips() { chips.innerHTML = CATS.map((c, i) => `<button style="--i:${i}" aria-pressed="${c === cur}" data-c="${c}">${c}</button>`).join(''); }
function drawList() {
  list.classList.remove('focus');
  const key = modelKey();
  list.innerHTML = games().filter(g => cur === 'All' || g.cat === cur).map((g, i) => {
    const shot = shots.get(key + '|' + g.id);
    const img = shot ? `<img src="${shot}" alt="${esc(charName())}" style="--x:${xFor(g.id)}">` : '';
    return `<article class="gcard${g.done ? ' done' : ''}" style="--i:${i};--bg:${g.bg};--glow:${g.glow};--shade:${g.shade}" data-id="${g.id}">
  <div class="gtilt">
   <div class="gdeco"><span class="spot"></span><span class="grain"></span><span class="sh"></span><span class="shine"></span></div>
   <div class="gclip">${img}</div>
   <div class="gtxt"><span class="gtag">${esc(g.tag)}</span><span class="gname">${esc(g.name)}</span><span class="gdesc">${esc(g.desc)}</span>
    <div class="gfoot"><span><small>${esc(g.stat)}</small><b>${esc(g.val)}</b></span>
     <button class="gplay" data-id="${g.id}" aria-label="${g.id === 'quest' ? 'Start' : 'Play'} ${esc(g.name)}"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="${g.ic}"><path d="M8 5v14l11-7z"/></svg></button></div></div>
  </div></article>`;
  }).join('');
  list.querySelectorAll('.gclip img').forEach((im, i) => im.style.animationDelay = (0.5 + i * 0.1) + 's');
  parallax();
}
function xFor(id) { return id === 'dance' ? '-24px' : '14px'; }

// Cut-outs: render the current character in a pose from her own clips, trim the empty space, cache per model.
function trim(canvas) {
  const w = canvas.width, h = canvas.height, d = canvas.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 10) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return null;
  const out = document.createElement('canvas'); out.width = x1 - x0 + 2; out.height = h - y0;
  out.getContext('2d').drawImage(canvas, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return out.toDataURL('image/webp', .9);
}
function shoot(g) {
  const av = window.__av; if (!av?.hubShot || !av.vrm) return null;
  // her preferred poses first, then any calm clip she already has loaded, so she is always in her card
  const have = Object.keys(av.clips || {}).filter(n => !/^stance|pushup|test_|defeated|praying|dozing/.test(n));
  const extra = have.filter(n => /talk|gesture|idle|breathing/.test(n)).map(n => [n, Math.min(1.2, (av.clips[n].duration || 2) * .4)]);
  const tries = [...g.poses, ...extra, ...have.map(n => [n, 1])];
  const seen = new Set();
  for (const [clip, at] of tries) {
    if (seen.has(clip) || !av.clips?.[clip]) continue;
    seen.add(clip);
    try { const c = av.hubShot(clip, at, 300, 470); const url = c && trim(c); if (url) return url; }
    catch (e) { console.warn('game hub shot', clip, e); }
    if (seen.size >= 6) break;
  }
  return null;
}
function fillShots() {
  const run = ++shotRun, key = modelKey(), todo = games().filter(g => !shots.has(key + '|' + g.id));
  if (!key || !todo.length) return;
  const next = () => {
    if (run !== shotRun || !hub.classList.contains('on')) return;
    const g = todo.shift(); if (!g) return;
    const url = shoot(g);
    if (url) shots.set(key + '|' + g.id, url);
    const slot = list.querySelector(`.gcard[data-id="${g.id}"] .gclip`);
    if (slot && !slot.firstChild) {
      const im = new Image();
      if (url) { im.src = url; im.alt = charName(); im.style.setProperty('--x', xFor(g.id)); }
      else { im.src = FALLBACK[g.id]; im.alt = ''; im.className = 'fb'; }
      slot.append(im); parallax();
    }
    setTimeout(() => requestAnimationFrame(next), 60);
  };
  setTimeout(() => requestAnimationFrame(next), calm.matches ? 0 : 520);
}

function origin() {
  const r = (btn.querySelector('.gring') || btn).getBoundingClientRect();
  hub.style.setProperty('--ox', (r.left + r.width / 2) + 'px'); hub.style.setProperty('--oy', (r.top + r.height / 2) + 'px');
}
function open(byKey) {
  if (document.body.matches('.game,.dance,.dancepick,.paged,.carded')) return;
  origin(); cur = 'All';
  hub.querySelector('.glv span').textContent = (document.querySelector('#lv')?.textContent || '').trim() ? 'Lv ' + document.querySelector('#lv').textContent.trim() : charName();
  drawChips(); drawList(); list.scrollTop = 0;
  hub.classList.remove('closing'); hub.classList.add('on'); hub.setAttribute('aria-hidden', 'false');
  document.body.classList.add('ghub'); btn.setAttribute('aria-expanded', 'true');
  if (byKey) setTimeout(() => hub.querySelector('.gx').focus({ preventScroll: true }), 300);
  fillShots();
}
function close(then) {
  if (!hub.classList.contains('on')) { then?.(); return; }
  shotRun++; origin();
  hub.classList.add('closing'); hub.classList.remove('on'); hub.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('ghub'); btn.setAttribute('aria-expanded', 'false');
  clearTimeout(tt);
  setTimeout(() => { hub.classList.remove('closing'); refreshDot(); if (then) then(); else if (hub.contains(document.activeElement)) btn.focus({ preventScroll: true }); }, calm.matches ? 0 : 520);
}

function onPlay(e) {
  const b = e.target.closest('.gplay'); if (!b) return;
  const g = GAMES.find(x => x.id === b.dataset.id), card = b.closest('.gcard');
  list.querySelectorAll('.gcard.go').forEach(x => x.classList.remove('go'));
  void card.offsetWidth; card.classList.add('go'); list.classList.add('focus');
  clearTimeout(tt);
  tt = setTimeout(() => close(() => {
    if (g.id === 'quest') { const m = document.querySelector('#msg'); m?.focus(); return; }
    if (g.id === 'pool') { window.__pool?.open(); return; }
    document.querySelector(`#gmenu [data-g="${g.g}"]`)?.click();
  }), calm.matches ? 0 : 850);
}
function onTilt(e) {
  if (calm.matches || e.pointerType === 'touch') return;
  const c = e.target.closest('.gcard');
  list.querySelectorAll('.gcard.live').forEach(x => { if (x !== c) untilt(x); });
  if (!c) return;
  const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height, t = c.querySelector('.gtilt');
  c.classList.add('live');
  t.style.setProperty('--ry', ((px - .5) * 10).toFixed(2) + 'deg'); t.style.setProperty('--rx', ((.5 - py) * 8).toFixed(2) + 'deg');
  t.style.setProperty('--mx', (px * 100) + '%'); t.style.setProperty('--my', (py * 100) + '%');
}
function untilt(c) { c.classList.remove('live'); const t = c.querySelector('.gtilt'); t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); }
function parallax() {
  if (calm.matches) return;
  const h = list.clientHeight, top = list.getBoundingClientRect().top;
  list.querySelectorAll('.gcard').forEach(c => {
    const r = c.getBoundingClientRect(), d = (r.top - top + r.height / 2) / h - .5, im = c.querySelector('.gclip img');
    if (im) im.style.setProperty('--py', (d * -26).toFixed(1) + 'px');
  });
}

function install() {
  if (!document.querySelector('#gplay')) return setTimeout(install, 300);
  build(); upgradeButton();
  // The badge opens the hub instead of the small menu; the menu stays as the way games are started.
  document.addEventListener('click', e => {
    if (!e.target.closest?.('#gplay')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    hub.classList.contains('on') ? close() : open(e.detail === 0);
  }, true);
  // a new character: new cut-outs next time
  let lastKey = '';
  setInterval(() => { const k = modelKey(); if (k !== lastKey) { lastKey = k; } refreshDot(); }, 4000);
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', install) : install();
