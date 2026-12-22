// V6.12.2 Glass Games (was the Game Hub, V6.7.1): the games badge in the top corner opens this menu over her blurred room.
// Light: white glass cards with your scores. Dark: one game at a time, up close. Both share the same 3D objects
// (src/hub/objects.js, loaded the first time you open it) and glide into each other. It follows the light of the scene;
// the button at the top right switches it, and that is remembered.
// Games start the way they always did: the original games menu (#gmenu [data-g]) and window.__pool.

const T_ = { Q: null, V: null, C: null };   // three's small math classes, once the objects are loaded
const $ = (s, r = hub) => r.querySelector(s), $$ = (s, r = hub) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') || { matches: false };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
let hub, btn;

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
body.ghub #stage{filter:blur(10px) brightness(.55) saturate(1.15);transform:scale(.94)}
body.ghub.ghlight #stage{filter:blur(10px) saturate(1.2)}
#stage{transition:filter .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
body.ghub :is(header,nav,#chips,#composer,#caption,#gplay,#wardbtn,#face-tools){opacity:0!important;pointer-events:none!important}

#ghub{position:fixed;inset:0;z-index:60;visibility:hidden;overflow:hidden;touch-action:none;font:400 15px/1.35 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;letter-spacing:-.011em;-webkit-user-select:none;user-select:none;color:var(--gi);--gi:#151517;--gs:#4e4e58;--gf:rgba(30,24,60,.07);--gt:#fff;--gc:#151517;--gci:#fff;--gr:rgba(255,255,255,.75)}
#ghub.on{visibility:visible}#ghub:not(.on){display:none}
#ghub.night{--gi:#fff;--gs:#b4b4bd;--gf:rgba(255,255,255,.09);--gt:rgba(255,255,255,.17);--gc:#fff;--gci:#0a0a0b;--gr:rgba(255,255,255,.1)}
#ghub *{box-sizing:border-box}
#ghub :is(h2,h3,p,b){margin:0;font-family:inherit;text-transform:none;text-shadow:none}
#ghub button{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent}
#ghub button:focus-visible{outline:2px solid #6d5df0;outline-offset:3px}
#ghroom{position:fixed;inset:0;opacity:0;pointer-events:none;background:linear-gradient(180deg,#fdfdff 60%,#e2e2e9)}
.gh-veil{position:absolute;inset:0;opacity:0;will-change:opacity}
.gh-veil.l{background:rgba(246,246,250,var(--white,.42))}.gh-veil.d{background:rgba(12,9,18,.5)}
.gh-in{position:absolute;left:50%;top:50%;width:min(100vw,460px);height:min(100%,960px);transform:translate(-50%,-50%)}
.gh-lay{position:absolute;inset:0}
.gh-card,.gh-lip{position:absolute;will-change:transform,opacity;transform-origin:50% 50%}
#ghub .gh-card{border-radius:30px;background:linear-gradient(150deg,rgba(255,255,255,.93),rgba(255,255,255,.52) 62%,rgba(255,255,255,.7));-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);box-shadow:inset 0 1px 0 #fff,inset 0 0 0 .75px rgba(255,255,255,.75),0 1px 2px rgba(50,40,90,.05),0 22px 44px -20px rgba(58,44,120,.28);overflow:hidden}
.gh-card::after{content:"";position:absolute;inset:-40%;background:linear-gradient(112deg,transparent 42%,rgba(255,255,255,.85) 50%,transparent 58%);transform:translateX(var(--sheen,-60%));opacity:var(--shine,0)}
.gh-card h3{position:absolute;left:20px;top:17px;font-size:17px;line-height:1.35;font-weight:600;letter-spacing:-.02em;z-index:1}
.gh-lip{pointer-events:none}
.gh-lip>div{position:absolute;left:8px;right:8px;bottom:8px;border-radius:23px;padding:11px 14px 12px;background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.72));-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 .75px rgba(255,255,255,.6),0 8px 20px -10px rgba(40,30,90,.25);display:flex;align-items:center;justify-content:space-between;gap:8px}
.gh-lip span{min-width:0}
.gh-lip b{display:block;font-size:26px;line-height:1.1;font-weight:500;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.gh-lip p{font-size:13.5px;line-height:1.35;color:var(--gs);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-lip .gh-go{width:44px;height:44px;border-radius:50%;background:#151517;display:grid;place-items:center;flex:none}
.gh-row>span{position:absolute;left:94px;right:18px;top:50%;transform:translateY(-50%)}
.gh-row b{font-size:16px;font-weight:600;letter-spacing:-.015em;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.gh-pane{background:linear-gradient(170deg,rgba(255,255,255,.88),rgba(255,255,255,.5));will-change:clip-path,opacity;pointer-events:none}
#ghub canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.gh-edge{position:absolute;top:0;bottom:45%;width:96px;-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);pointer-events:none;opacity:0}
.gh-edge.l{left:0;-webkit-mask:linear-gradient(90deg,#000 25%,transparent);mask:linear-gradient(90deg,#000 25%,transparent)}
.gh-edge.r{right:0;-webkit-mask:linear-gradient(270deg,#000 25%,transparent);mask:linear-gradient(270deg,#000 25%,transparent)}
.gh-foc{pointer-events:none}
.gh-panel{position:absolute;left:20px;right:20px;bottom:calc(var(--sb,0px) + 46px);text-align:center;visibility:hidden}
.gh-panel.on{pointer-events:auto}
.gh-panel>*{will-change:transform,opacity}
.gh-panel h2{font-size:33px;line-height:1.1;font-weight:600;letter-spacing:-.035em}
.gh-stats{display:flex;justify-content:center;margin:13px 0 17px}
.gh-stats div{flex:0 1 124px;min-width:0;font-size:14px;color:var(--gs);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-stats b{display:block;height:32px;overflow:hidden;font-size:27px;line-height:32px;font-weight:500;letter-spacing:-.035em;color:var(--gi);font-variant-numeric:tabular-nums}
.gh-stats b span{display:block}
.gh-seg{position:relative;height:44px;border-radius:22px;background:var(--gf);margin-bottom:12px;overflow:hidden;transition:background .5s}
.gh-seg>div{position:relative;display:flex;height:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x;border-radius:22px;overscroll-behavior:contain}
.gh-seg>div::-webkit-scrollbar{display:none}
.gh-seg i{position:absolute;left:0;top:4px;height:36px;width:40px;border-radius:18px;background:var(--gt);box-shadow:0 2px 8px rgba(30,20,70,.12);transition:transform .5s cubic-bezier(.3,1.25,.4,1),width .5s cubic-bezier(.3,1,.4,1),background .5s,opacity .3s}
#ghub .gh-seg button{position:relative;flex:1 0 auto;max-width:180px;padding:0 13px;text-align:center;font-size:14px;font-weight:500;color:var(--gs);transition:color .3s;border-radius:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ghub .gh-seg [aria-pressed=true]{color:var(--gi)}
.gh-note{min-height:44px;margin-bottom:12px!important;display:grid;place-items:center;font-size:16px;line-height:1.35;color:var(--gs);text-wrap:balance}
#ghub .gh-cta{display:block;width:100%;height:56px;border-radius:28px;background:var(--gc);color:var(--gci);text-align:center;font-size:17px;font-weight:600;transition:background .5s,color .5s,scale .45s cubic-bezier(.3,1.4,.4,1)}
#ghub .gh-cta:active{scale:.97;transition-duration:.5s,.5s,.12s}
.gh-dots{position:absolute;left:50%;bottom:calc(var(--sb,0px) + 6px);transform:translateX(-50%);display:flex;height:36px}
#ghub .gh-dots button{width:26px;height:36px;display:grid;place-items:center;pointer-events:auto}
.gh-dots i{width:6px;height:6px;border-radius:3px;background:var(--gi);opacity:.22}
.gh-bar{position:absolute;left:16px;right:16px;top:calc(var(--st,0px) + 12px);height:46px;display:flex;align-items:center;justify-content:space-between;text-align:center;pointer-events:none;will-change:opacity}
.gh-bar button{pointer-events:auto}
.gh-bar p{font-size:17px;font-weight:600;line-height:1.2}.gh-bar p span{display:block;font-size:13px;font-weight:400;color:var(--gs)}
#ghub .gh-c{width:44px;height:44px;border-radius:50%;background:var(--gr);display:grid;place-items:center;transition:background .5s,scale .45s cubic-bezier(.3,1.4,.4,1);box-shadow:inset 0 0 0 .75px rgba(255,255,255,.25)}
#ghub .gh-c:active{scale:.9}
.gh-c svg{stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gh-sun *{transform-origin:12px 12px;transition:transform .7s cubic-bezier(.3,1.2,.4,1),opacity .4s}
.gh-sun .m{transform:rotate(-70deg) scale(.3);opacity:0}.night .gh-sun .m{transform:none;opacity:1}.night .gh-sun .s{transform:rotate(80deg) scale(.3);opacity:0}
.gh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (prefers-reduced-motion:reduce){#ghub *,#gplay.ghb *,#gplay.ghb .gring::before{animation:none!important;transition:none!important}#stage{transition:none}}
`;

// V6.9.2: the icon is a rendered 3D liquid-chrome blob that slowly turns and morphs (a 6 s loop of 180 frames),
// with a soft glow breathing behind it. Under Reduce Motion it holds still.
const BLOB = new URL('./game-blob.webp?v=692', import.meta.url).href, BLOB_STILL = new URL('./game-blob-still.webp?v=692', import.meta.url).href;
const ICON = `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${BLOB_STILL}"><img class="gic" src="${BLOB}" alt="" width="34" height="34" decoding="async"></picture>`;

/* ---------- what you two have played (everything here is saved by the games themselves) ---------- */
const LEVELS = ['Easy', 'Medium', 'Hard'], DECKS = ['Animals', 'Food', 'Places', 'Things'], RANK = 'DCBAS';
const OURS = [{ id: 'glitter', n: 'Glitter Rush' }, { id: 'velvet', n: 'Velvet Groove' }, { id: 'starlight', n: 'Starlight Run' }];
const charId = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const charName = () => (document.querySelector('#cname')?.textContent || '').trim() || 'Her';
const quest = () => { try { const q = window.__betaQuest?.(); return q?.text ? q : null; } catch { return null; } };
const poolKey = () => 'pool:v1:' + charId();
export function songs() { return [...OURS, ...read('cmp_rh_mine', []).map(m => ({ id: 'u_' + m.id, n: String(m.name || 'My song') }))]; }
// your best grade for a song, and on which difficulty (the harder one if you have it twice)
export function bestOf(id, B = read('cmp_rh_best', {})) {
  let r = null;
  for (const [k, d] of [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]) { const b = B?.[id + ':' + k]; if (b?.g && (!r || RANK.indexOf(b.g) >= RANK.indexOf(r.g))) r = { g: b.g, d, s: b.s || 0 }; }
  return r;
}
export function cardsWon(s = read('cmp_beta_together_' + charId(), {})) {
  return s.cardsWon || (s.events || []).reduce((o, e) => { if (e.kind === 'cards' && e.winner in o) o[e.winner]++; return o; }, { you: 0, her: 0 });
}
const lead = (you, her, who) => you === her ? 'All even' : you > her ? `You're ahead of ${who}` : `${who} is ahead`;
const pick = read('cmp_beta_hub', {});   // { song, deck, mode }: what you chose last in this menu
const keepPick = () => write('cmp_beta_hub', pick);

function games() {
  const who = charName(), P = read(poolKey(), {}), f = { you: 0, her: 0, ...P.frames }, lv = clamp(P.level ?? 1, 0, 2) | 0, L = songs(), B = read('cmp_rh_best', {}), c = cardsWon(), q = quest();
  const on = Math.max(0, L.findIndex(s => s.id === pick.song)), b = bestOf(L[on].id, B), top = L.map(s => ({ ...s, b: bestOf(s.id, B) })).filter(s => s.b).sort((x, y) => RANK.indexOf(y.b.g) - RANK.indexOf(x.b.g) || y.b.s - x.b.s)[0];
  return [
    { id: 'pool', kind: 0, name: 'Pool Night', opts: LEVELS, on: lv, cta: f.you + f.her ? 'Rematch' : 'Play', stats: [[f.you, 'You'], [f.her, who]], lip: f.you + f.her ? [`${f.you} to ${f.her}`, lead(f.you, f.her, who)] : ['New', 'Your first match'] },
    { id: 'dance', kind: 1, name: 'Dance Floor', opts: L.map(s => s.n), on, cta: 'Dance', stats: b ? [[b.g, 'Your best'], [b.d, 'Level']] : [['New', 'Not danced yet']], lip: top ? [top.b.g, top.n] : ['New', 'Your first dance'] },
    { id: 'cards', kind: 2, name: 'Mind Cards', opts: DECKS, on: DECKS.indexOf(pick.deck), cta: 'Play', stats: [[c.you, 'You'], [c.her, who]], lip: c.you + c.her ? [`${c.you} to ${c.her}`, c.you === c.her ? 'All even' : c.you > c.her ? "You're ahead" : `${who} is ahead`] : ['New', 'Your first round'] },
    q && { id: 'quest', kind: 3, name: "Today's challenge", note: q.text, cta: q.done ? 'Back to her' : 'Go for it', stats: [[q.done ? 'Done' : 'Open', 'Today'], ['+6', 'Bond']], row: [q.text, q.done ? 'Done today, +6 bond' : "Today's challenge, +6 bond"] }
  ].filter(Boolean);
}

/* ---------- the badge ---------- */
function upgradeButton() {
  btn = document.querySelector('#gplay');
  if (!btn || btn.classList.contains('ghb')) return;
  btn.classList.add('ghb');
  btn.setAttribute('aria-label', 'Game on: open the games');
  btn.innerHTML = `<span class="gring">${ICON}<span class="gdot" hidden></span></span><span class="gtx"><span class="n" style="display:block">Game on</span><span class="m"></span></span>`;
  refreshDot();
}
function refreshDot() {
  const q = quest(), dot = btn?.querySelector('.gdot');
  if (dot) dot.hidden = !(q && !q.done);
  const m = btn?.querySelector('.gtx .m'), t = (q ? 4 : 3) + ' to choose'; if (m && m.textContent !== t) m.textContent = t;
}

/* ---------- springs: everything that moves, moves on one of these ---------- */
const springs = [];
class Spring {
  constructor(v, k = 170, z = 1) { this.v = this.to = v; this.d = 0; this.k = k; this.c = 2 * z * Math.sqrt(k); this.held = false; springs.push(this); }
  step(h) { if (this.held) return; this.d += ((this.to - this.v) * this.k - this.d * this.c) * h; this.v += this.d * h; if (Math.abs(this.to - this.v) < 1e-4 && Math.abs(this.d) < 1e-3) { this.v = this.to; this.d = 0; } }
  set(v) { this.v = this.to = v; this.d = 0; this.held = false; }
}
const open = new Spring(0, 92, .9);     // 0 cards, 1 one game up close
const dark = new Spring(0, 60, 1);      // 0 light, 1 dark
const pos = new Spring(0, 130, .92);    // which game is in front
const show = new Spring(0, 62, 1);      // 0 closed, 1 open
const lookX = new Spring(0, 40, 1), lookY = new Spring(0, 40, 1); // the whole menu leans a little toward your finger
const fan = new Spring(1, 120, .55), flip = new Spring(0, 62, .82), glint = new Spring(0, 14, 1);
const O = [0, 1, 2, 3].map(i => ({
  i, enter: new Spring(0, 62 - i * 4, .88), press: new Spring(0, 260, .8), tx: new Spring(0, 170, .72), ty: new Spring(0, 170, .72), up: new Spring(0, 80, .86), z: new Spring(0, 150, .55), pulse: new Spring(1, 210, .38),
  it: null, q: null, w: null, free: 9, hold: false, R: 60
}));

/* ---------- build ---------- */
let G = [], backs = [], lips = [], panels = [], dots = [], pane, edges, bar, veilL, veilD, room, dotBox, canvas, inner;
const PLAY = '<span class="gh-go"><svg width="16" height="16" viewBox="0 0 16 16" fill="#fff" aria-hidden="true"><path d="M4.2 2v12l10-6z"/></svg></span>';
function build() {
  const st = document.createElement('style'); st.id = 'ghub-css'; st.textContent = css; document.head.append(st);
  hub = document.createElement('section');
  hub.id = 'ghub'; hub.setAttribute('role', 'dialog'); hub.setAttribute('aria-modal', 'true'); hub.setAttribute('aria-label', 'Games'); hub.setAttribute('aria-hidden', 'true');
  hub.innerHTML = `<div class="gh-veil l"></div><div class="gh-veil d"></div><div class="gh-in"><div class="gh-lay" id="ghbacks"></div><div class="gh-lay gh-pane"></div><canvas aria-hidden="true"></canvas><div class="gh-lay" id="ghlips" style="pointer-events:none"></div><div class="gh-edge l"></div><div class="gh-edge r"></div>
<div class="gh-lay gh-foc"><div id="ghpanels"></div><div class="gh-dots"></div></div>
<div class="gh-bar"><button class="gh-c" data-x aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><p>Games<span class="gh-lv"></span></p><button class="gh-c" data-mode aria-label="Light or dark menu"><svg class="gh-sun" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g class="s"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M18.5 5.5l-1.3 1.3M6.8 17.2l-1.3 1.3"/></g><path class="m" d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"/></svg></button></div><p class="gh-sr" aria-live="polite"></p></div>`;
  document.body.append(hub);
  room = document.createElement('div'); room.id = 'ghroom'; document.querySelector('#stage')?.before(room);   // a white room behind her for the light menu, whatever the scene
  pane = $('.gh-pane'); edges = $$('.gh-edge'); bar = $('.gh-bar'); veilL = $('.gh-veil.l'); veilD = $('.gh-veil.d'); dotBox = $('.gh-dots'); canvas = $('canvas'); inner = $('.gh-in');
  touch(); new ResizeObserver(() => { if (hub.classList.contains('on')) layout(); }).observe(hub);
}
function fill() {
  G = games();
  $('#ghbacks').innerHTML = G.map((g, i) => `<button class="gh-card" data-i="${i}" aria-label="${esc(g.name)}">${g.row ? '' : `<h3>${esc(g.name)}</h3>`}</button>`).join('');
  $('#ghlips').innerHTML = G.map((g, i) => g.row ? `<div class="gh-lip gh-row"><span><b>${esc(g.row[0])}</b><p>${esc(g.row[1])}</p></span></div>` : `<div class="gh-lip"><div><span><b>${esc(g.lip[0])}</b><p>${esc(g.lip[1])}</p></span>${i ? '' : PLAY}</div></div>`).join('');
  $('#ghpanels').innerHTML = G.map((g, i) => `<section class="gh-panel" data-i="${i}" aria-label="${esc(g.name)}"><h2>${esc(g.name)}</h2><div class="gh-stats">${stats(g)}</div>${g.opts ? `<div class="gh-seg"><div><i></i>${g.opts.map((o, k) => `<button data-k="${k}" aria-pressed="${k === g.on}">${esc(o)}</button>`).join('')}</div></div>` : `<p class="gh-note">${esc(g.note)}</p>`}<button class="gh-cta">${esc(g.cta)}</button></section>`).join('');
  dotBox.innerHTML = G.map((g, i) => `<button data-i="${i}" aria-label="${esc(g.name)}"><i></i></button>`).join('');
  backs = $$('.gh-card'); lips = $$('.gh-lip'); panels = $$('.gh-panel'); dots = $$('.gh-dots i');
  const lv = (document.querySelector('#lv')?.textContent || '').trim(); $('.gh-lv').textContent = lv ? 'Level ' + lv : charName();
}
const stats = g => g.stats.map(([v, l]) => `<div><b><span>${esc(v)}</span></b>${esc(l)}</div>`).join('');
function thumb(i) {
  const t = panels[i]?.querySelector('.gh-seg i'), b = panels[i]?.querySelector('[aria-pressed=true]'); if (!t) return; if (!b) { t.style.opacity = 0; return; }
  t.style.opacity = 1; t.style.width = b.offsetWidth - 8 + 'px'; t.style.transform = `translateX(${b.offsetLeft + 4}px)`;
  const s = t.parentNode; s.scrollTo({ left: b.offsetLeft - (s.clientWidth - b.offsetWidth) / 2, behavior: calm.matches || !hub.classList.contains('on') ? 'auto' : 'smooth' });
}
// text slides up to its new value
function roll(el, v) {
  v = String(v); if (!el || el.textContent === v) return; if (calm.matches || !el.animate) { el.textContent = v; return; }
  el.animate([{ transform: 'none', opacity: 1, filter: 'blur(0)' }, { transform: 'translateY(-70%)', opacity: 0, filter: 'blur(4px)' }], { duration: 190, easing: 'cubic-bezier(.5,0,.9,.6)' }).onfinish = () => {
    el.textContent = v; el.animate([{ transform: 'translateY(80%)', opacity: 0, filter: 'blur(5px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
}

/* ---------- layout ---------- */
let W = 1, H = 1, slots = [], F = { x: 0, y: 0, R: 1 };
function layout() {
  W = inner.clientWidth; H = inner.clientHeight; if (!W || !H || !G.length) return; world?.size(W, H);
  const cs = getComputedStyle(bar), st = parseFloat(cs.top) - 12 || 0, sb = parseFloat(getComputedStyle(dotBox).bottom) - 6 || 0;
  const m = 14, g = 10, q = G.length > 3, top = st + 72, bottom = Math.max(14, sb + 6, Math.min(26, H * .03)), row = q ? clamp(H * .115, 74, 92) : 0, rest = H - top - bottom - (q ? row + g : 0) - g, big = rest * .53, small = rest - big, half = (W - 2 * m - g) / 2;
  slots = [{ x: m, y: top, w: W - 2 * m, h: big }, { x: m, y: top + big + g, w: half, h: small }, { x: m + half + g, y: top + big + g, w: half, h: small }];
  if (q) slots.push({ x: m, y: top + rest + 2 * g, w: W - 2 * m, h: row });
  slots.forEach((s, i) => { for (const e of [backs[i], lips[i]]) Object.assign(e.style, { left: s.x + 'px', top: s.y + 'px', width: s.w + 'px', height: s.h + 'px' }); });
  const R0 = Math.min(big * .41, W * .27), R1 = Math.min(half * .36, (small - 118) * .5 + 16);
  slots[0].o = [W - m - R0 * 1.02 - 10, top + big * .43, R0];
  slots[1].o = [m + half / 2, top + big + g + 46 + R1, R1]; slots[2].o = [m + half * 1.5 + g, top + big + g + 46 + R1, R1 * 1.13];
  if (q) slots[3].o = [m + 48, slots[3].y + row / 2, row * .33];
  const ph = Math.max(...panels.map(p => p.offsetHeight)) + 46 + sb, a = H - ph - 66 - st;
  F = { x: W / 2, y: st + 62 + a * .5, R: Math.max(40, Math.min(a * .4, W * .345)) };
  panels.forEach((p, i) => thumb(i));
}

/* ---------- the 3D objects: loaded once, their graphics memory given back when a game starts ---------- */
let lib = null, world = null, drop = 0;
const load = () => lib ||= import('./hub/objects.js?v=61202').catch(e => { lib = null; console.warn('game menu objects', e); return null; });
async function wake() {
  clearTimeout(drop); const m = await load(); if (!m) return;
  if (!T_.Q) { T_.Q = m.Quaternion; T_.V = m.Vector3; T_.C = m.Color; tools(); }
  if (world && world.lost()) sleep();
  if (!world) {
    try { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); canvas.replaceWith(c); canvas = c; world = m.createWorld(c); } catch (e) { console.warn('game menu 3D', e); world = null; return; }
    O.forEach((o, i) => { o.it = world.items[i]; o.q ||= o.it.rest.clone(); o.w ||= new T_.V(); }); flip.set(0); fan.set(1);
    if (pick.deck && DECKS.includes(pick.deck)) flip.set(world.items[2].show(DECKS.indexOf(pick.deck)));
  }
  layout();
}
function sleep() { clearTimeout(drop); if (!world) return; try { world.dispose(); } catch { } world = null; O.forEach(o => { o.it = null; }); }

/* ---------- opening and closing ---------- */
let isDark = false, raf = 0, last = 0, after = null, tick = 0, wasPaused = false, was = null;
const sceneDark = () => document.documentElement.dataset.tone !== 'light';
const say = t => { $('.gh-sr').textContent = t; };
async function openMenu(byKey) {
  if (hub.classList.contains('on') || document.body.matches('.game,.dance,.dancepick,.paged,.carded,.poolgo')) return;
  after = null; const prev = was; fill(); was = G;
  isDark = pick.mode ? pick.mode === 'dark' : sceneDark();
  hub.style.setProperty('--white', sceneDark() && document.querySelector('#scene')?.dataset.s === 'custom' ? .84 : .42);
  hub.classList.toggle('night', isDark); hub.classList.add('on'); hub.setAttribute('aria-hidden', 'false'); btn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('ghub'); document.body.classList.toggle('ghlight', !isDark);
  dark.set(isDark ? 1 : 0); pos.set(0); open.set(isDark ? 1 : 0); show.set(0); show.to = 1; lookX.set(0); lookY.set(0);
  O.forEach(o => { o.enter.set(0); o.up.set(0); o.z.set(0); o.press.set(0); o.tx.set(0); o.ty.set(0); o.hold = false; o.w?.set(0, 0, 0); if (o.it) o.q.copy(o.it.rest); });
  backs.forEach(b => b.tabIndex = isDark ? -1 : 0); P = null; busy = false; layout();
  wasPaused = !!window.__av?.paused; last = 0; tick = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  if (byKey) setTimeout(() => $('[data-x]').focus({ preventScroll: true }), 300);
  await Promise.race([wake(), new Promise(r => setTimeout(r, 1200))]);   // the cards never wait long for the objects
  if (!hub.classList.contains('on') || !show.to) return;
  O.forEach((o, k) => setTimeout(() => { if (show.to) o.enter.to = 1; }, calm.matches ? 0 : k * 75));
  // what changed since you last looked rolls to its new value in front of you
  if (prev && prev.map(g => g.id).join() === G.map(g => g.id).join()) G.forEach((g, i) => {
    const o = prev[i]; if (o.name !== g.name || o.stats.length !== g.stats.length || g.id === 'quest' && o.note !== g.note || o.stats.some((x, k) => x[1] !== g.stats[k][1])) return;
    const els = [...panels[i].querySelectorAll('.gh-stats span')]; g.stats.forEach(([v], k) => { if (o.stats[k][0] !== v) { els[k].textContent = o.stats[k][0]; setTimeout(() => roll(els[k], v), 1100); } });
    if (g.lip && o.lip[0] !== g.lip[0]) { const b = lips[i].querySelector('b'); b.textContent = o.lip[0]; setTimeout(() => roll(b, g.lip[0]), 1100); }
  });
}
function closeMenu(then) {
  if (!hub.classList.contains('on')) { then?.(); return; }
  after = then || null; show.to = 0; hub.setAttribute('aria-hidden', 'true'); btn.setAttribute('aria-expanded', 'false');
  O.forEach((o, k) => setTimeout(() => { if (!show.to) o.enter.to = 0; }, calm.matches ? 0 : k * 40));
  document.body.classList.remove('ghub', 'ghlight'); const av = window.__av; if (av) av.paused = wasPaused;
  setTimeout(closed, calm.matches ? 30 : 460);
}
function closed() {
  if (show.to || !hub.classList.contains('on')) return;
  hub.classList.remove('on'); room.style.opacity = 0; cancelAnimationFrame(raf); raf = 0; refreshDot(); const f = after; after = null;
  if (f) { sleep(); f(); } else { if (hub.contains(document.activeElement)) btn.focus({ preventScroll: true }); clearTimeout(drop); drop = setTimeout(sleep, 45e3); }
}
function openGame(i) { pos.set(i); open.to = 1; O[G[i].kind].z.d += 260; backs.forEach(b => b.tabIndex = -1); say(G[i].name); }
function closeGame() { open.to = 0; pos.to = Math.round(clamp(pos.to, 0, G.length - 1)); backs.forEach(b => b.tabIndex = 0); }
function setDark(d) {
  isDark = d; dark.to = d ? 1 : 0; hub.classList.toggle('night', d); document.body.classList.toggle('ghlight', !d);
  if (d === sceneDark()) delete pick.mode; else pick.mode = d ? 'dark' : 'light'; keepPick();
  if (d) { if (open.to < .5) openGame(Math.round(clamp(pos.v, 0, G.length - 1))); } else closeGame();
}
const go = i => { pos.to = clamp(i, 0, G.length - 1); say(G[pos.to].name); };

// each object answers a touch in its own way; hx, hy say where it was hit
function poke(i, hx = .3, hy = .1, f = 1) {
  const o = O[G[i].kind]; if (!o.w) return; o.free = 0;
  if (o.i === 0) { o.z.d -= 900 * f; o.w.x += -hy * 9 * f; o.w.y += hx * 9 * f + 2.4; }
  if (o.i === 1) { o.w.y += 9 * f; o.z.d -= 260 * f; glint.d += 6; }
  if (o.i === 2) { fan.d += 9 * f; o.w.y += hx * 5; o.w.x += -hy * 5; o.z.d += 300 * f; }
  if (o.i === 3) { o.pulse.d += 4.2 * f; setTimeout(() => o.pulse.d += 3 * f, 170); o.w.y += hx * 3; }
}
function choose(i, k) {
  const g = G[i]; if (g.on === k) return; g.on = k; panels[i].querySelectorAll('[data-k]').forEach((b, n) => b.setAttribute('aria-pressed', n === k)); thumb(i); const o = O[g.kind];
  if (g.id === 'pool') { write(poolKey(), { ...read(poolKey(), {}), level: k }); if (o.w) { o.free = 0; o.w.y += [5, 9, 15][k]; o.z.d -= 250; } }
  if (g.id === 'dance') {
    pick.song = songs()[k]?.id; keepPick(); const n = games()[i], box = panels[i].querySelector('.gh-stats'), els = box.querySelectorAll('span');
    if (n.stats.length === g.stats.length) n.stats.forEach(([v], x) => roll(els[x], v)); else { box.innerHTML = stats(n); box.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); }
    g.stats = n.stats; if (o.w) o.w.y += 8; glint.d += 5;
  }
  if (g.id === 'cards') { pick.deck = DECKS[k]; keepPick(); if (o.it) flip.to = o.it.show(k); fan.d += 4; }
}

/* ---------- starting a game: its object takes off, the menu clears, and you're in ---------- */
let busy = false;
function start(i) {
  if (busy) return; busy = true; const g = G[i], o = O[g.kind];
  try { window.__voice?.unlock?.(); } catch { }   // inside your tap: iPhones only let sound start from one
  if (g.id !== 'quest') { o.up.to = -H * 1.1; if (o.w) o.w.x -= o.i === 2 ? 2 : 9; o.free = 0; if (o.i === 1) glint.d += 8; } else poke(i, 0, 0, 1);
  setTimeout(() => closeMenu(() => launch(g)), calm.matches ? 0 : 420);
}
function launch(g) {
  if (g.id === 'quest') { document.querySelector('#msg')?.focus(); return; }
  if (g.id === 'pool') { window.__pool?.open(); return; }
  document.querySelector(`#gmenu [data-g="${g.id}"]`)?.click();
  if (g.id === 'cards' && g.on >= 0) take(12e3, () => {   // the deck you picked here is dealt as soon as she asks
    if (!document.body.classList.contains('game')) return null; const p = document.querySelector('#gpick.on'), b = p?.querySelector(`[data-deck="${DECKS[g.on]}"]`); if (!b) return false; b.click(); return b.classList.contains('on');
  }, 700);
  if (g.id === 'dance') take(3e3, () => {   // the covers glide to the song you picked here
    const f = document.querySelector('#rhpick.on #rflow'); if (!f?.children.length) return false; const key = k => f.dispatchEvent(new KeyboardEvent('keydown', { key: k })); for (let k = 0; k < 40; k++) key('ArrowLeft'); for (let k = 0; k < g.on; k++) key('ArrowRight'); return true;
  });
}
// try every so often until it works; null stops it
function take(ms, f, first = 0) { const t0 = Date.now(), go = () => { const r = f(); if (r || (r === null && Date.now() - t0 > 2e3) || Date.now() - t0 > ms) return; setTimeout(go, 160); }; setTimeout(go, first); }

/* ---------- touch ---------- */
let P = null;
const at = e => { const r = inner.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function aim(i, x, y) { const s = slots[i], o = O[G[i].kind]; o.tx.to = clamp((x - s.x) / s.w * 2 - 1, -1, 1); o.ty.to = clamp((y - s.y) / s.h * 2 - 1, -1, 1); }
let qd, ax;
function turn(o, dx, dy) { if (!o.q) return; ax.set(dy, dx, 0); const a = ax.length(); if (a > 1e-5) o.q.premultiply(qd.setFromAxisAngle(ax.divideScalar(a), a)); }
function touch() {
  hub.addEventListener('pointerdown', e => {
    if (P || busy || !show.to || e.button > 0) return; const [x, y] = at(e); lookX.to = clamp(x / W * 2 - 1, -1, 1); lookY.to = clamp(y / H * 2 - 1, -1, 1);
    if (e.target.closest('.gh-bar button,.gh-seg,.gh-cta,.gh-dots')) return;
    P = { id: e.pointerId, x, y, lx: x, ly: y, t: performance.now(), vx: 0, vy: 0, moved: false, mode: '', p0: pos.v };
    if (open.to < .5) { const c = e.target.closest('.gh-card'); if (!c) { P.mode = 'none'; return; } P.i = +c.dataset.i; P.mode = 'card'; O[G[P.i].kind].press.to = 1; aim(P.i, x, y); }
    else { P.mode = 'focus'; P.i = Math.round(clamp(pos.v, 0, G.length - 1)); if (Math.hypot(x - F.x, y - F.y) < F.R * 1.1) { P.hit = [(x - F.x) / F.R, (F.y - y) / F.R]; O[G[P.i].kind].press.to = .5; } }
  });
  addEventListener('pointermove', e => {
    if (!hub.classList.contains('on')) return; const [x, y] = at(e); if (!P) { if (e.pointerType === 'mouse') { lookX.to = clamp(x / W * 2 - 1, -1, 1); lookY.to = clamp(y / H * 2 - 1, -1, 1); } return; }
    if (e.pointerId !== P.id) return; const now = performance.now(), dt = Math.max(4, now - P.t), dx = x - P.lx, dy = y - P.ly;
    P.vx = mix(P.vx, dx / dt * 1000, .5); P.vy = mix(P.vy, dy / dt * 1000, .5); P.lx = x; P.ly = y; P.t = now; lookX.to = clamp(x / W * 2 - 1, -1, 1); lookY.to = clamp(y / H * 2 - 1, -1, 1);
    const tx = x - P.x, ty = y - P.y; if (!P.moved && Math.hypot(tx, ty) > 7) { P.moved = true; if (P.mode === 'focus') { P.mode = Math.abs(tx) > Math.abs(ty) ? 'swipe' : isDark || ty < 0 ? 'spin' : 'pull'; P.p0 = pos.v; if (P.mode !== 'spin') O[G[P.i].kind].press.to = 0; } }
    if (!P.moved) return; const end = G.length - 1;
    if (P.mode === 'card' || P.mode === 'spin') { const o = O[G[P.i].kind]; o.hold = true; o.free = 0; turn(o, dx / o.R, dy / o.R); if (P.mode === 'card') aim(P.i, x, y); }
    if (P.mode === 'swipe') { let v = P.p0 - tx / (W * .7); if (v < 0) v *= .32; if (v > end) v = end + (v - end) * .32; pos.held = true; pos.v = v; }
    if (P.mode === 'pull') { open.held = true; open.v = clamp(1 - ty / (H * .62), 0, 1.04); }
  });
  const lift = e => {
    if (!P || e.pointerId !== P.id) return; const p = P; P = null; if (performance.now() - p.t > 90) p.vx = p.vy = 0;
    if (e.pointerType !== 'mouse') { lookX.to = 0; lookY.to = 0; }
    if (p.mode === 'none' || !G[p.i]) return; const o = O[G[p.i].kind]; o.press.to = 0; o.tx.to = o.ty.to = 0;
    if (o.hold) { o.hold = false; o.free = 0; o.w?.set(clamp(p.vy / o.R, -22, 22), clamp(p.vx / o.R, -22, 22), 0); if (o.i === 1) glint.d += Math.min(7, Math.abs(p.vx) / 160); if (o.i === 2) fan.d += Math.min(7, Math.abs(p.vx) / 200); }
    if (e.type === 'pointercancel') { pos.held = open.held = false; return; }
    if (p.mode === 'card' && !p.moved) { openGame(p.i); if (o.i === 2) fan.d += 5; if (o.i === 1) glint.d += 5; }
    if (p.mode === 'focus' && p.hit) poke(p.i, ...p.hit);
    if (p.mode === 'focus' && !p.hit && p.y < F.y + F.R) go(p.i + (p.x < W * .2 ? -1 : p.x > W * .8 ? 1 : 0));
    if (p.mode === 'swipe') { pos.held = false; pos.d = clamp(-p.vx / (W * .7), -7, 7); go(Math.round(clamp(pos.v + pos.d * .16, p.i - 1, p.i + 1))); }
    if (p.mode === 'pull') { open.held = false; open.d = -p.vy / (H * .62); if (open.v < .72 || p.vy > 650) closeGame(); else open.to = 1; }
  };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
  hub.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || busy) return;
    if ('x' in b.dataset) return open.to > .5 && !isDark ? closeGame() : closeMenu();
    if ('mode' in b.dataset) return setDark(!isDark);
    if (b.classList.contains('gh-card')) { if (e.detail === 0) openGame(+b.dataset.i); return; }
    if (b.closest('.gh-dots')) return go(+b.dataset.i);
    const p = b.closest('.gh-panel'); if (!p) return; if (b.classList.contains('gh-cta')) start(+p.dataset.i); else choose(+p.dataset.i, +b.dataset.k);
  });
  addEventListener('keydown', e => {
    if (!hub.classList.contains('on') || !show.to) return; if (e.key === 'Escape') { e.stopPropagation(); return open.to > .5 && !isDark ? closeGame() : closeMenu(); }
    if (open.to < .5) return; if (e.key === 'ArrowRight') go(pos.to + 1); if (e.key === 'ArrowLeft') go(pos.to - 1);
  });
}

/* ---------- every frame ---------- */
let err, qa, qb, X, Y, Z, axisY, axisR, shL, shD, hue, tint;
function tools() { const { Q, V, C } = T_; [err, qa, qb, qd] = [0, 0, 0, 0].map(() => new Q()); [ax, axisY, axisR] = [0, 0, 0].map(() => new V()); X = new V(1, 0, 0); Y = new V(0, 1, 0); Z = new V(0, 0, 1); shL = new C(0x1d1640); shD = new C(0); hue = [0xf3f1fb, 0xffe4ec, 0xd9e8ff].map(c => new C(c)); tint = hue[0].clone(); }
function physics(h) {
  for (const s of springs) s.step(h);
  for (const o of O) {
    if (o.hold || !o.it) continue; o.free += h;
    if (o.it.spin) { // the mirror ball keeps turning on its own axis
      o.w.multiplyScalar(Math.exp(-h * 1.15)); axisY.copy(Y).applyQuaternion(o.q); qa.setFromAxisAngle(axisY, o.it.spin * h); o.q.premultiply(qa); axisR.copy(Y).applyQuaternion(o.it.rest); o.w.addScaledVector(ax.copy(axisY).cross(axisR), h * 7);
    } else { // the others roll on, then settle facing you
      const e = ease(clamp((o.free - .35) / 1.5)), k = o.it.stiff ? 26 : 15 * e, c = o.it.stiff ? 5.2 : 1.1 + 5 * e;
      err.copy(o.it.rest).multiply(qb.copy(o.q).invert()); if (err.w < 0) err.set(-err.x, -err.y, -err.z, -err.w); const s = Math.hypot(err.x, err.y, err.z), a = 2 * Math.atan2(s, err.w); if (s > 1e-6) o.w.addScaledVector(ax.set(err.x, err.y, err.z), a / s * k * h); o.w.multiplyScalar(Math.exp(-c * h));
    }
    const a = o.w.length() * h; if (a > 1e-7) { qa.setFromAxisAngle(ax.copy(o.w).normalize(), a); o.q.premultiply(qa).normalize(); }
  }
}
const vis = (e, on) => { const v = on ? 'visible' : 'hidden'; if (e.style.visibility !== v) e.style.visibility = v; };
function paint(t) {
  const p = open.v, p1 = clamp(p), d = clamp(dark.v), still = calm.matches ? 0 : 1, lx = lookX.v + Math.sin(t * .31) * .16 * still, ly = lookY.v + Math.cos(t * .24) * .16 * still, front = Math.round(clamp(pos.v, 0, G.length - 1)), sv = clamp(show.v), first = O[G[0].kind];
  veilL.style.opacity = room.style.opacity = (sv * (1 - d)).toFixed(3); veilD.style.opacity = (sv * d).toFixed(3);
  // glass cards
  const away = clamp(p * 1.7);
  slots.forEach((s, i) => {
    const o = O[G[i].kind], en = o.enter.v, pr = o.press.v, me = i === front, op = clamp(en * 1.6) * (1 - away) * (1 - clamp(d * 1.8)), sc = (1 - pr * .018) * mix(1, me ? 1.03 : .93, p1) * mix(.94, 1, en), on = op > .004;
    vis(backs[i], on); vis(lips[i], on); if (!on) return;
    const tf = `perspective(900px) translate3d(${(lx * 2.5).toFixed(2)}px,${((1 - en) * 70 + ly * 2.5).toFixed(2)}px,0) rotateX(${(-o.ty.v * 5.5).toFixed(2)}deg) rotateY(${(o.tx.v * 6.5).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    for (const e of [backs[i], lips[i]]) { e.style.transform = tf; e.style.opacity = op.toFixed(3); }
    backs[i].style.setProperty('--sheen', (o.tx.v * 34 + (1 - en) * 60).toFixed(1) + '%'); backs[i].style.setProperty('--shine', clamp(pr * .9 + (1 - en)).toFixed(2));
  });
  // the pressed card grows into the whole screen
  const s = slots[front], pv = clamp(p * 5) * (1 - clamp(d * 1.6)) * clamp(O[G[front].kind].enter.v); vis(pane, pv > .004);
  if (pv > .004) { pane.style.clipPath = `inset(${mix(s.y, 0, p1).toFixed(1)}px ${mix(W - s.x - s.w, 0, p1).toFixed(1)}px ${mix(H - s.y - s.h, 0, p1).toFixed(1)}px ${mix(s.x, 0, p1).toFixed(1)}px round ${mix(30, 0, p1).toFixed(1)}px)`; pane.style.opacity = pv.toFixed(3); }
  const ev = clamp(p * 2 - 1) * sv; edges.forEach(e => { vis(e, ev > .01); e.style.opacity = ev.toFixed(3); });
  if (world) objects(t, p, p1, d, lx, ly, still, front);
  // words
  panels.forEach((e, i) => {
    const k = i - pos.v, on = p1 > .2 && Math.abs(k) < .95 && sv > .02; vis(e, on); e.classList.toggle('on', i === front && open.to > .5); if (!on) return;
    const en = clamp(O[G[i].kind].enter.v * 1.3 - .3); [...e.children].forEach((c, n) => { const a = ease(clamp((p1 - .38 - n * .07) / .34)) * en; c.style.opacity = (a * clamp(1 - Math.abs(k) * 2.1)).toFixed(3); c.style.transform = `translate3d(${(k * (70 + n * 26)).toFixed(1)}px,${((1 - a) * 26).toFixed(1)}px,0)`; });
  });
  const da = clamp(p1 * 2 - 1) * clamp(first.enter.v); vis(dotBox, da > .02); dotBox.style.opacity = da.toFixed(3);
  dots.forEach((e, i) => { const n = 1 - clamp(Math.abs(i - pos.v)); e.style.opacity = (.22 + n * .7).toFixed(2); e.style.transform = `scaleX(${(1 + n * 1.6).toFixed(2)})`; });
  bar.style.opacity = clamp(sv * 1.4 - .3).toFixed(3);
}
function objects(t, p, p1, d, lx, ly, still, front) {
  O[2].it.pose(fan.v + O[2].press.v * .3 + p1 * .12, flip.v);
  const dg = G.findIndex(g => g.id === 'dance'); tint.lerp(hue[Math.max(0, G[dg].on) % 3], .05); O[1].it.mirror.color.copy(tint);
  O.forEach(o => {
    const i = G.findIndex(g => g.kind === o.i), sh = o.it.shadow; if (i < 0) { o.it.g.visible = sh.visible = false; return; }
    const [gx, gy, gR] = slots[i].o, k = i - pos.v, ak = Math.abs(k), near = 1 - clamp(ak), me = i === front, en = o.enter.v;
    const fx = F.x + Math.sign(k) * (1 - Math.exp(-ak * 1.5)) * W * .66, fR = F.R * mix(.5, o.i === 2 ? 1.1 : 1, ease(near)), arc = me ? Math.sin(p1 * Math.PI) : 0, bob = Math.sin(t * .9 + i * 1.7) * still;
    const R = Math.max(1, mix(gR, fR, p) * (1 + o.press.v * .045) * o.pulse.v * mix(.6, 1, clamp(en, 0, 1.1)) * (me ? 1 : 1 - Math.sin(p1 * Math.PI) * .6));
    const x = mix(gx, fx, p) + lx * mix(5, 9, p1) + o.tx.v * 5, y = mix(gy, F.y + (1 - near) * F.R * .1, p) + ly * mix(5, 7, p1) + o.ty.v * 5 + bob * mix(1.3, 3.2, p1) - arc * 12 + (1 - en) * mix(150, H * .8, p1) + o.up.v;
    const z = R + o.press.v * 34 + arc * 70 + o.z.v - (1 - near) * 160 * p1; o.R = R;
    world.put(o.it, x, y, z, R); o.it.g.visible = en > .02 && (p1 < .5 || ak < 1.7);
    // rolls as it travels sideways, and makes one full turn on its way up
    const q = o.it.g.quaternion; q.copy(o.q); if (me && p1 > 0 && p1 < 1) q.premultiply(qa.setFromAxisAngle(Y, ease(p1) * 6.2832));
    if (p1 > .01) q.premultiply(o.i === 0 ? qa.setFromAxisAngle(Z, -k * p1 * 2.4) : qa.setFromAxisAngle(Y, k * p1 * 1.1));
    q.premultiply(qa.setFromAxisAngle(X, ly * .07)).premultiply(qa.setFromAxisAngle(Y, lx * .1));
    world.dim(o.it, +mix(1, mix(.16, .92, ease(near)), d * p1).toFixed(3));
    const high = clamp((z - R) / 120, -.4, 1), gone = clamp(1 - Math.abs(o.up.v) / (H * .4)); sh.visible = o.it.g.visible;
    sh.position.set(x - W / 2 + mix(R * .06, 0, p1), H / 2 - y - mix(R * (.34 + high * .3), R * 1.2 + bob * 3, p1), mix(-4, -40, p1)); sh.scale.set(R * mix(1.28 + high * .3, 1.05 - high * .2, p1), R * mix(1.22 + high * .3, .15, p1), 1);
    sh.material.opacity = clamp(en) * gone * mix(.42 - high * .16, mix(.34, .95, d) * near, p1); sh.material.color.copy(shL).lerp(shD, d);
  });
  glint.v = Math.min(glint.v, 2.2); world.throwLight(O[1].it, O[1].R, clamp(glint.v * .8 + (1 - clamp(Math.abs(dg - pos.v) * 1.6)) * p1 * .75) * clamp(O[1].enter.v), d > .5);
  world.draw();
}
function step(dt, t) { if (calm.matches) for (const s of springs) if (!s.held) s.set(s.to); const n = Math.max(1, Math.ceil(dt / .004)); for (let k = 0; k < n; k++) physics(dt / n); if (slots.length) paint(t); }
function frame(ms) {
  raf = requestAnimationFrame(frame); const t = ms / 1000, dt = Math.min(.05, last ? t - last : .016); last = t;
  // behind the glass she needs only a third of the pictures: the phone's power goes to what you touch
  const av = window.__av; if (av && !wasPaused && show.to) av.paused = t && ++tick > 60 ? tick % 3 !== 0 : false;
  if (world?.lost()) { sleep(); wake(); }
  step(dt, t);
}

function install() {
  if (!document.querySelector('#gplay')) return setTimeout(install, 300);
  build(); upgradeButton();
  // The badge opens this menu instead of the small one; the small one stays as the way games are started.
  document.addEventListener('click', e => {
    if (!e.target.closest?.('#gplay')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    hub.classList.contains('on') ? closeMenu() : openMenu(e.detail === 0);
  }, true);
  btn.addEventListener('pointerdown', () => { load(); }, { passive: true });
  setInterval(refreshDot, 4000);
  // fetched ahead once the app has been quiet for a while, so the first opening is instant
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 500)))(() => { load(); }), 15e3);
  window.__hub = { open: openMenu, close: closeMenu, step, get state() { return { open: open.v, pos: pos.v, dark: dark.v, world: !!world, games: G }; }, stop() { cancelAnimationFrame(raf); } };
}
if (typeof document !== 'undefined') document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', install) : install();
