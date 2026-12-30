// V6.12.2 Glass Games (was the Game Hub, V6.7.1): the games badge in the top corner opens this menu over her blurred room.
// Glass cards with your scores; tap one and that game comes up close, swipe for the others, X or a pull down goes back.
// V6.13.6: the dark menu works exactly like the light one, in smoked glass. Both share the same 3D objects
// (src/hub/objects.js, loaded the first time you open it). V6.12.3: it always has the look
// of the app's own menus, which comes from Settings › Scene (black: dark, white: light). Level, song and deck are picked in
// the games themselves; here you see how the two of you are doing.
// V6.13.18: every time the app starts (or is refreshed), all games are on one screen, with a game you never tried (or your
// last one) big. Once you played in this session, your two latest games share the big place, the latest in front: swipe it for the other.
// Games start the way they always did: the original games menu (#gmenu [data-g]) and window.__pool.
//
// KARAOKE plugs in here. Its card (with the 3D microphone) is always in the menu and says Soon. It starts for real as soon as this exists, in any loading order:
//   window.__hubKaraoke = { open(), card() }
//     open(uid)  starts it. It runs after the menu has closed. With a song's uid it goes straight to that song.
//     card()  optional, what the card says: { lip: ['12', 'Last sung: My song'], stats: [['12', 'Duets with Shibu']], facts: [['My song', '3 times']], note, cta }
//             Every part is optional. Before the first duet leave `lip` out, then it says New.
// While you sing, keep the class "karaoke" on <body>: that is how the menu knows you played (10 seconds count).

import { read, record, write } from './keep.js?v=61205';
const T_ = { Q: null, V: null, C: null };   // three's small math classes, once the objects are loaded
// V6.31.0 HER SECRET: one more card, a heart-shaped lock you have the key to. It is only there with a character whose own 18+ switch
// (Cast) is on; with everyone else the menu is exactly what it was, and the lock isn't even made. When it opens is decided in secretOn()
// alone: a level or a relationship step goes there. What comes after "Go to her" plugs in here, until then the menu closes and you're with her:
//   window.__hubSecret = { open() }
const $ = (s, r = hub) => r.querySelector(s), $$ = (s, r = hub) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') || { matches: false };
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
/* V6.12.6: behind the menu there is one blurred picture of her, taken as it opens; she herself holds still meanwhile, and nothing is blurred live */
#stage{transition:opacity .45s ease,transform .6s cubic-bezier(.3,.7,.3,1)}body.ghub #stage{opacity:0}
#ghsnap{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;visibility:hidden;transform:scale(1.03);transition:opacity .45s ease,visibility 0s .45s}
body.ghub #ghsnap{opacity:1;visibility:visible;transition:opacity .45s ease}
body.ghub :is(header,nav,#chips,#composer,#caption,#gplay,#wardbtn,#face-tools){opacity:0!important;pointer-events:none!important;visibility:hidden;transition:opacity .3s,visibility 0s .3s!important}
body.ghub :is(header,nav,#chips,#caption,#gplay,#wardbtn) *{animation-play-state:paused!important}

#ghub{position:fixed;inset:0;z-index:60;visibility:hidden;overflow:hidden;touch-action:none;font:400 15px/1.35 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;letter-spacing:-.011em;-webkit-user-select:none;user-select:none;color:var(--gi);--gi:#151517;--gs:#4e4e58;--gf:rgba(30,24,60,.07);--gt:#fff;--gc:#151517;--gci:#fff;--gr:rgba(255,255,255,.75);--gl:rgba(30,24,60,.13)}
#ghub.on{visibility:visible}#ghub:not(.on){display:none}
#ghub.night{--gi:#fff;--gs:#b4b4bd;--gf:rgba(255,255,255,.09);--gt:rgba(255,255,255,.17);--gc:#fff;--gci:#0a0a0b;--gr:rgba(255,255,255,.1);--gl:rgba(255,255,255,.13)}
#ghub *{box-sizing:border-box}
#ghub :is(h2,h3,p,b){margin:0;font-family:inherit;text-transform:none;text-shadow:none}
#ghub button{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent}
#ghub button:focus-visible{outline:2px solid #6d5df0;outline-offset:3px}
#ghroom{position:fixed;inset:0;opacity:0;pointer-events:none;background:linear-gradient(180deg,#fdfdff 60%,#e2e2e9)}
.gh-veil{position:absolute;inset:0;opacity:0;transition:opacity .5s ease}#ghroom{transition:opacity .5s ease}
.gh-veil.l{background:rgba(246,246,250,var(--white,.42))}.gh-veil.d{background:rgba(8,6,12,.725)}
.gh-in{position:absolute;left:50%;top:50%;width:min(100vw,460px);height:min(100%,960px);transform:translate(-50%,-50%)}
.gh-lay{position:absolute;inset:0}
.gh-card,.gh-lip{position:absolute;will-change:transform,opacity;transform-origin:50% 50%}
#ghub .gh-card{border-radius:30px;background:linear-gradient(150deg,rgba(255,255,255,.93),rgba(255,255,255,.52) 62%,rgba(255,255,255,.7));box-shadow:inset 0 1px 0 #fff,inset 0 0 0 .75px rgba(255,255,255,.75),0 1px 2px rgba(50,40,90,.05),0 22px 44px -20px rgba(58,44,120,.28);overflow:hidden}
.gh-card::after{content:"";position:absolute;inset:-40%;background:linear-gradient(112deg,transparent 42%,rgba(255,255,255,.85) 50%,transparent 58%);transform:translateX(var(--sheen,-60%));opacity:var(--shine,0)}
.gh-card h3{position:absolute;left:20px;top:17px;font-size:17px;line-height:1.35;font-weight:600;letter-spacing:-.02em;z-index:1}
.gh-lip{pointer-events:none}
.gh-lip>div{position:absolute;left:8px;right:8px;bottom:8px;border-radius:23px;padding:11px 14px 12px;background:linear-gradient(180deg,rgba(255,255,255,.74),rgba(255,255,255,.88));box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 .75px rgba(255,255,255,.6),0 8px 20px -10px rgba(40,30,90,.25);display:flex;align-items:center;justify-content:space-between;gap:8px}
#ghub.rich .gh-lip>div{background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.72));-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}   /* real frosted glass only where the phone has power to spare */
.gh-lip span{min-width:0}.gh-lip>div b{white-space:nowrap}
.gh-lip b{display:block;font-size:26px;line-height:1.1;font-weight:500;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.gh-lip p{font-size:13.5px;line-height:1.35;color:var(--gs);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-lip .gh-go{width:44px;height:44px;border-radius:50%;background:#151517;display:grid;place-items:center;flex:none}
.gh-row>span{position:absolute;left:94px;right:84px;top:50%;transform:translateY(-50%)}
.gh-row b{font-size:16px;font-weight:600;letter-spacing:-.015em;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.gh-pane{background:linear-gradient(170deg,rgba(255,255,255,.88),rgba(255,255,255,.5));will-change:transform,opacity;transform-origin:0 0;border-radius:30px;pointer-events:none}
#ghub canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
/* dark: the same cards in smoked glass, each with a soft light behind its object */
#ghub.night .gh-card{background:radial-gradient(circle var(--or,160px) at var(--ox,50%) var(--oy,45%),rgba(190,184,222,.23),rgba(150,144,190,.08) 55%,transparent),linear-gradient(150deg,rgba(74,72,88,.62),rgba(32,31,40,.6) 58%,rgba(46,44,57,.62));box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 0 0 .75px rgba(255,255,255,.13),0 1px 2px rgba(0,0,0,.25),0 24px 44px -18px rgba(0,0,0,.7)}
#ghub.night .gh-card::after{background:linear-gradient(112deg,transparent 42%,rgba(255,255,255,.2) 50%,transparent 58%)}
#ghub.night .gh-lip>div{background:linear-gradient(180deg,rgba(58,56,69,.86),rgba(43,41,52,.93));box-shadow:inset 0 1px 0 rgba(255,255,255,.17),inset 0 0 0 .75px rgba(255,255,255,.1),0 10px 22px -10px rgba(0,0,0,.6)}
#ghub.night.rich .gh-lip>div{background:linear-gradient(180deg,rgba(66,64,78,.5),rgba(40,38,49,.68))}
#ghub.night .gh-lip .gh-go{background:#fff}#ghub.night .gh-go svg{fill:#0a0a0b}
#ghub.night .gh-row em i:not(.on){box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.32)}
#ghub.night .gh-pane{background:linear-gradient(170deg,rgba(66,64,79,.66),rgba(26,25,33,.5))}
.gh-edge{position:absolute;top:0;bottom:45%;width:96px;pointer-events:none;opacity:0;display:none}#ghub.rich .gh-edge{display:block;-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px)}
.gh-edge.l{left:0;-webkit-mask:linear-gradient(90deg,#000 25%,transparent);mask:linear-gradient(90deg,#000 25%,transparent)}
.gh-edge.r{right:0;-webkit-mask:linear-gradient(270deg,#000 25%,transparent);mask:linear-gradient(270deg,#000 25%,transparent)}
.gh-foc{pointer-events:none}
.gh-panel{position:absolute;left:20px;right:20px;bottom:calc(var(--sb,0px) + 46px);text-align:center;visibility:hidden}
.gh-panel.on{pointer-events:auto}
.gh-panel>*{will-change:transform,opacity}
.gh-panel h2{font-size:33px;line-height:1.1;font-weight:600;letter-spacing:-.035em}
.gh-stats{display:flex;justify-content:center;margin:13px 0 17px}
.gh-stats div{flex:0 1 146px;min-width:0;font-size:14px;color:var(--gs);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-stats b{display:block;height:32px;overflow:hidden;font-size:27px;line-height:32px;font-weight:500;letter-spacing:-.035em;color:var(--gi);font-variant-numeric:tabular-nums}
.gh-stats b span{display:block}
.gh-facts{margin:0 0 14px!important;padding:3px 16px!important;border-radius:20px;background:var(--gf);list-style:none;transition:background .5s}
.gh-facts li{display:flex;align-items:center;justify-content:space-between;gap:14px;height:37px;margin:0;font-size:14.5px;color:var(--gs);white-space:nowrap}
.gh-facts li+li{box-shadow:0 -.5px var(--gl)}
.gh-facts span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.gh-facts em{font-style:normal;font-weight:500;color:var(--gi);font-variant-numeric:tabular-nums;min-width:0;overflow:hidden;text-overflow:ellipsis}
.gh-facts em small{font-size:14.5px;font-weight:400;color:var(--gs);margin-right:9px}
.gh-row em{position:absolute;right:18px;top:50%;transform:translateY(-50%);display:flex;gap:5px}.gh-row em i{width:9px;height:9px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(30,24,60,.28)}.gh-row em i.on{background:#d80f2c;box-shadow:none}
#ghub .gh-secret{background:radial-gradient(circle var(--or,160px) at var(--ox,50%) var(--oy,45%),rgba(255,92,146,.34),rgba(255,120,160,.1) 58%,transparent),linear-gradient(150deg,rgba(255,250,251,.95),rgba(255,232,239,.62) 62%,rgba(255,243,246,.8))}
#ghub.night .gh-secret{background:radial-gradient(circle var(--or,160px) at var(--ox,50%) var(--oy,45%),rgba(255,70,130,.36),rgba(200,40,95,.12) 58%,transparent),linear-gradient(150deg,rgba(96,52,70,.66),rgba(40,24,33,.66) 58%,rgba(66,36,49,.66))}
#ghub .gh-secret h3{right:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-sub{margin:5px 0 14px!important;font-size:15px;color:var(--gs)}
.gh-tasks{margin:0!important;padding:3px 14px!important;border-radius:24px;background:var(--gf);list-style:none;transition:background .5s;text-align:left}
.gh-tasks li{margin:0;padding:0}.gh-tasks li+li{box-shadow:0 -.5px var(--gl)}
#ghub .gh-tasks button{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:7px 0;transition:opacity .2s}
#ghub .gh-tasks button:active{opacity:.55}
.gh-tasks i{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1.6px var(--gl);transition:background .35s,box-shadow .35s,transform .6s cubic-bezier(.3,1.6,.4,1)}
.gh-tasks i path{stroke:#fff;stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset .45s .12s cubic-bezier(.3,0,.2,1)}
.gh-tasks .done i{background:#d80f2c;box-shadow:none}.gh-tasks .done i path{stroke-dashoffset:0}.gh-tasks .pop i{transform:scale(1.16)}
.gh-tasks span{flex:1;min-width:0;font-size:15.5px;font-weight:500;line-height:1.28;text-wrap:balance;color:var(--gi);transition:color .5s}.gh-tasks .done span{color:var(--gs)}
.gh-tasks small{display:block;height:3px;margin-top:6px;border-radius:2px;background:var(--gl);overflow:hidden}.gh-tasks u{display:block;height:100%;border-radius:2px;background:#d80f2c}
.gh-tasks em{flex:none;font-style:normal;font-size:14px;color:var(--gs);font-variant-numeric:tabular-nums}
.gh-all{display:flex;align-items:center;justify-content:space-between;padding:13px 16px 0;font-size:15px;color:var(--gs);text-align:left}.gh-all b{font-weight:600;color:var(--gi)}.gh-all small{font-size:15px;margin-left:8px;color:var(--gi)}
.gh-note{min-height:44px;margin-bottom:12px!important;display:grid;place-items:center;font-size:16px;line-height:1.35;color:var(--gs);text-wrap:balance}
#ghub .gh-cta{display:block;width:100%;height:56px;border-radius:28px;background:var(--gc);color:var(--gci);text-align:center;font-size:17px;font-weight:600;transition:background .5s,color .5s,scale .45s cubic-bezier(.3,1.4,.4,1)}
#ghub .gh-cta[data-soon]{background:var(--gf);color:var(--gi)}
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
.gh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.gh-lip em{display:flex;gap:4px;flex:none;align-self:flex-end;padding-bottom:7px}.gh-lip em i{width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(30,24,60,.28)}.gh-lip em i.on{background:#d80f2c;box-shadow:none}#ghub.night .gh-lip em i:not(.on){box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.32)}
.gh-two{position:absolute;left:20px;top:48px;display:flex;gap:5px}.gh-two i{width:6px;height:6px;border-radius:3px;background:var(--gi);opacity:.22;transition:width .45s cubic-bezier(.3,1.3,.4,1),opacity .3s}.gh-two i.on{width:18px;opacity:.85}
@media (prefers-reduced-motion:reduce){#ghub *,#gplay.ghb *,#gplay.ghb .gring::before{animation:none!important;transition:none!important}#stage{transition:none}}
`;

// V6.9.2: the icon is a rendered 3D liquid-chrome blob that slowly turns and morphs (a 6 s loop of 180 frames),
// with a soft glow breathing behind it. Under Reduce Motion it holds still.
const BLOB = new URL('./game-blob.webp?v=692', import.meta.url).href, BLOB_STILL = new URL('./game-blob-still.webp?v=692', import.meta.url).href;
const ICON = `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${BLOB_STILL}"><img class="gic" src="${BLOB}" alt="" width="34" height="34" decoding="async"></picture>`;

/* ---------- what you two have played (everything here is saved by the games themselves) ---------- */
const RANK = 'DCBAS';
const OURS = [{ id: 'glitter', n: 'Glitter Rush' }, { id: 'velvet', n: 'Velvet Groove' }, { id: 'starlight', n: 'Starlight Run' }];
const charId = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const charName = () => (document.querySelector('#cname')?.textContent || '').trim() || 'Her';
const today = () => { try { window.__betaQuest?.(); return window.__daily?.view() || null; } catch { return null; } };   // today's tasks (beta/daily.js)
export function songs() { return [...OURS, ...read('cmp_rh_mine', []).map(m => ({ id: 'u_' + m.id, n: String(m.name || 'My song') }))]; }
// your best grade for a song, and on which difficulty (the harder one if you have it twice)
export function bestOf(id, B = read('cmp_rh_best', {})) {
  let r = null;
  for (const [k, d] of [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]) { const b = B?.[id + ':' + k]; if (b?.g && (!r || RANK.indexOf(b.g) >= RANK.indexOf(r.g))) r = { g: b.g, d, s: b.s || 0 }; }
  return r;
}
export function cardsWon(s = {}) {
  return s.cardsWon || (s.events || []).reduce((o, e) => { if (e.kind === 'cards' && e.winner in o) o[e.winner]++; return o; }, { you: 0, her: 0 });
}
// Pool: the last match and your longest run. The table keeps the totals; the list of matches comes from beta/together.js.
export function poolLog(s, total) {
  const log = s.poolLog || (s.events || []).filter(e => e.kind === 'pool' && e.winner).map(e => ({ w: e.winner, l: e.level, n: e.you + e.her }));
  let run = 0, best = s.poolRun || 0; for (const m of log) { run = m.w === 'you' ? run + 1 : 0; best = Math.max(best, run); }
  const last = log.at(-1); return { last: last && last.n === total ? last : null, best };   // a match the list doesn't know: say nothing rather than something old
}
export function cardsLog(s) {
  const all = (s.events || []).filter(e => e.kind === 'cards');
  return { last: s.cardsLast || all.at(-1) || null, best: Math.max(s.cardsBest || 0, ...all.map(e => e.you || 0)) };
}
const lead = (you, her, who) => you === her ? 'All even' : you > her ? `You're ahead of ${who}` : `${who} is ahead`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

function karaoke(K, who) {
  if (!K?.open) return { id: 'karaoke', kind: 4, name: 'Karaoke', soon: true, cta: 'Coming soon', lip: ['Soon', 'Duets with ' + who], stats: [['Soon', 'Duets with ' + who]], facts: null, note: `Take turns with ${who}, then sing together.` };
  let c = {}; try { c = K.card?.() || {}; } catch (e) { console.warn('game menu karaoke', e); }
  return { id: 'karaoke', kind: 4, name: 'Karaoke', cta: c.cta || 'Sing', lip: c.lip || ['New', 'Your first duet'], stats: c.stats || [['New', 'Not sung yet']], facts: c.facts || null, note: c.note || `Take turns with ${who}, then sing together.` };
}
// Which games you played, the latest first: [{ id, t }]. Until this list exists, what the two of you did today fills in (together.js).
const plays = (events = []) => { const log = read('cmp_hub_plays', null); return Array.isArray(log) && log.length ? log : [...events].reverse().map(e => ({ id: e.kind, t: e.t })); };
export function addPlay(log, id, t = Date.now()) { return [{ id, t }, ...log.filter(p => p.id !== id)].slice(0, 8); }
let session = false;   // have you played since the app started? Kept nowhere on purpose: a refresh brings everything back on one screen
// The order of the games. two: your two latest share the big place
export function arrange(ids, log, never = [], two = false) {
  const past = [...new Set(log.map(p => p.id))].filter(id => ids.includes(id)); if (never.includes('secret')) never = ['secret'];   // her secret comes first, once
  const fresh = never.filter(id => !past.includes(id)), big = two ? [...new Set([...past, ...fresh, ...ids])].slice(0, 2) : [fresh[0] || past[0] || ids[0]];
  return [...big, ...ids.filter(id => !big.includes(id))];
}

const secretOn = () => { try { return window.__betaAdult?.() === true && window.__us?.known() === true; } catch { return false; } };   // never with Shibu, see start.js. V6.50.0: and only once she has told you (her-secret.js)
const peeked = () => !!read('cmp_hub_secret_' + charId(), 0);   // have you opened hers before?
const secretCard = who => ({ id: 'secret', kind: 5, name: who + (/s$/i.test(who) ? "'" : "'s") + ' Secret', cta: 'Unlock it', stats: [], lip: peeked() ? ['Yours', 'Only for you'] : ['New', 'She gave you the key'], facts: null, note: `You're the only one ${who} gave a key to.` });
function games() {
  const who = charName(), mem = read('cmp_beta_together_' + charId(), {}), f = { you: 0, her: 0, ...JSON.parse(record('pool:v1:' + charId()) || '{}').frames }, n = f.you + f.her, p = poolLog(mem, n), B = read('cmp_rh_best', {}), c = cardsWon(mem), cl = cardsLog(mem), q = today();
  const L = songs().map(s => ({ ...s, b: bestOf(s.id, B) })), did = L.filter(s => s.b).sort((x, y) => RANK.indexOf(y.b.g) - RANK.indexOf(x.b.g) || y.b.s - x.b.s), top = did[0];
  const won = w => (w === 'you' ? 'You' : who) + ' won';
  const K = window.__hubKaraoke, all = [
    { id: 'pool', kind: 0, name: 'Pool Night', cta: n ? 'Rematch' : 'Play', stats: [[f.you, 'You'], [f.her, who]], lip: n ? [`${f.you} to ${f.her}`, lead(f.you, f.her, who)] : ['New', 'Your first match'],
      facts: n ? [p.last ? ['Last match', won(p.last.w), p.last.l && 'on ' + p.last.l] : ['Matches played', n], p.best > 1 ? ['Your longest run', plural(p.best, 'win')] : ['You win', Math.round(f.you / n * 100) + '% of the time']] : null, note: `Sink the 8 ball before ${who} does.` },
    { id: 'dance', kind: 1, name: 'Dance Floor', cta: 'Dance', stats: top ? [[top.b.g, 'Best grade'], [mem.danceEver || 0, 'Dances with ' + who]] : [['New', 'Not danced yet']], lip: top ? [top.b.g, top.n] : ['New', 'Your first dance'],
      facts: top ? [...did, ...L.filter(s => !s.b)].slice(0, 3).map(s => s.b ? [s.n, s.b.g, s.b.d] : [s.n, 'Not yet']) : null, note: 'Hit the beat with her. An S is the best you can get.' },
    { id: 'cards', kind: 2, name: 'Mind Cards', cta: 'Play', stats: [[c.you, 'You'], [c.her, who]], lip: c.you + c.her ? [`${c.you} to ${c.her}`, c.you === c.her ? 'All even' : c.you > c.her ? "You're ahead" : `${who} is ahead`] : ['New', 'Your first game'],
      facts: cl.last ? [['Last game', cl.last.winner === 'you' || cl.last.winner === 'her' ? won(cl.last.winner) : 'A draw', `${cl.last.you} to ${cl.last.her}`], cl.best ? ['Your best score', plural(cl.best, 'point')] : ['Games played', mem.cardsEver || 1]] : mem.cardsEver ? [['Games played', mem.cardsEver]] : null, note: 'Guess her card with yes-or-no questions.' },
    karaoke(K, who),
    secretOn() && secretCard(who),
    q && { id: 'quest', kind: 3, name: 'Today', today: q, stats: [], lip: [`${q.done} of ${q.tasks.length}`, 'Tasks done'], row: ["Today's tasks", q.all ? 'All done. See you tomorrow' : `${q.done} of ${q.tasks.length} done`] }
  ].filter(Boolean), by = id => all.find(g => g.id === id), ids = all.filter(g => g.id !== 'quest').map(g => g.id), log = plays(mem.events);
  swipes = session; const order = arrange(ids, log, ids.filter(id => by(id).lip[0] === 'New'), swipes);
  const out = [...order.map(by), by('quest')].filter(Boolean), small = out.length - bigs(), t = by('quest'), p2 = by('pool');
  if (t && small % 2 === 0) t.row = null;   // an even number of small cards: today is one of them. Otherwise it is the row at the bottom
  if (order.indexOf('pool') >= bigs() && n && f.you > f.her) p2.lip[1] = "You're ahead";   // a small card has no room for her name
  return out;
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
  const q = today(), dot = btn?.querySelector('.gdot');
  if (dot) dot.hidden = !(q && !q.all);
  const m = btn?.querySelector('.gtx .m'), t = 4 + !!q + secretOn() + ' to choose'; if (m && m.textContent !== t) m.textContent = t;
}

/* ---------- springs: everything that moves, moves on one of these ---------- */
const springs = [];
class Spring {
  constructor(v, k = 170, z = 1) { this.v = this.to = v; this.d = 0; this.k = k; this.c = 2 * z * Math.sqrt(k); this.held = false; springs.push(this); }
  step(h) { if (this.held || !this.d && this.v === this.to) return; this.d += ((this.to - this.v) * this.k - this.d * this.c) * h; this.v += this.d * h; if (Math.abs(this.to - this.v) < 1e-4 && Math.abs(this.d) < 1e-3) { this.v = this.to; this.d = 0; } }
  set(v) { this.v = this.to = v; this.d = 0; this.held = false; }
}
const open = new Spring(0, 92, .9);     // 0 cards, 1 one game up close
const dark = new Spring(0, 60, 1);      // 0 light, 1 dark
const pos = new Spring(0, 130, .92);    // which game is in front
const show = new Spring(0, 62, 1);      // 0 closed, 1 open
const lookX = new Spring(0, 40, 1), lookY = new Spring(0, 40, 1); // the whole menu leans a little toward your finger
const heart = new Spring(0, 26, .8);   // how full it is
const fan = new Spring(1, 120, .55), flip = new Spring(0, 62, .82), glint = new Spring(0, 14, 1);
const hero = new Spring(0, 130, .9), voice = new Spring(0, 30, 1);   // the big place's page, how loud the microphone is
const sway = new Spring(0, 34, .16), rattle = new Spring(0, 420, .14), key = { v: 0, to: 0 };   // the lock: its key swings, its bow rattles, and how far it is open
const O = [0, 1, 2, 3, 4, 5].map(i => ({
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
<div class="gh-bar"><button class="gh-c" data-x aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><p>Games<span class="gh-lv"></span></p><span style="width:44px"></span></div><p class="gh-sr" aria-live="polite"></p></div>`;
  document.body.append(hub);
  room = document.createElement('div'); room.id = 'ghroom'; document.querySelector('#stage')?.before(room);   // a white room behind her for the light menu, whatever the scene
  pane = $('.gh-pane'); edges = $$('.gh-edge'); bar = $('.gh-bar'); veilL = $('.gh-veil.l'); veilD = $('.gh-veil.d'); dotBox = $('.gh-dots'); canvas = $('canvas'); inner = $('.gh-in');
  snap = document.createElement('canvas'); snap.id = 'ghsnap'; snap.setAttribute('aria-hidden', 'true'); document.querySelector('#stage')?.after(snap);
  touch(); new ResizeObserver(() => { if (hub.classList.contains('on')) layout(); }).observe(hub);
}
let swipes = false;   // two games share the big place. Decided as the menu opens, it never changes while you look at it
const bigs = () => swipes ? 2 : 1;
function fill() {
  G = games();
  $('#ghbacks').innerHTML = G.map((g, i) => `<button class="gh-card${g.id === 'secret' ? ' gh-secret' : ''}" data-i="${i}" aria-label="${esc(g.name)}">${g.row ? '' : `<h3>${esc(g.name)}</h3>`}${swipes && i < 2 ? `<span class="gh-two"><i${i ? '' : ' class="on"'}></i><i${i ? ' class="on"' : ''}></i></span>` : ''}</button>`).join('');
  $('#ghlips').innerHTML = G.map((g, i) => g.row ? `<div class="gh-lip gh-row"><span><b>${esc(g.row[0])}</b><p>${esc(g.row[1])}</p></span><em>${g.today.tasks.map(t => `<i${t.done ? ' class="on"' : ''}></i>`).join('')}</em></div>` : `<div class="gh-lip"><div><span><b>${esc(g.lip[0])}</b><p>${esc(g.lip[1])}</p></span>${g.today ? `<em>${g.today.tasks.map(t => `<i${t.done ? ' class="on"' : ''}></i>`).join('')}</em>` : i < bigs() ? PLAY : ''}</div></div>`).join('');
  $('#ghpanels').innerHTML = G.map((g, i) => g.today ? tasks(g, i) : `<section class="gh-panel" data-i="${i}" aria-label="${esc(g.name)}"><h2>${esc(g.name)}</h2>${g.stats.length ? `<div class="gh-stats">${stats(g)}</div>` : '<div style="height:8px"></div>'}${g.facts ? `<ul class="gh-facts">${g.facts.map(([a, b, small]) => `<li><span>${esc(a)}</span><em>${small ? `<small>${esc(small)}</small>` : ''}${esc(b)}</em></li>`).join('')}</ul>` : `<p class="gh-note">${esc(g.note)}</p>`}<button class="gh-cta"${g.soon ? ' data-soon' : ''}>${esc(g.cta)}</button></section>`).join('');
  dotBox.innerHTML = G.map((g, i) => `<button data-i="${i}" aria-label="${esc(g.name)}"><i></i></button>`).join('');
  backs = $$('.gh-card'); lips = $$('.gh-lip'); panels = $$('.gh-panel'); dots = $$('.gh-dots i');
  const lv = (document.querySelector('#lv')?.textContent || '').trim(); $('.gh-lv').textContent = lv ? 'Level ' + lv : charName();
}
// the heart's window: today's four tasks, ticked off by the app. Tap one to start it
const tasks = (g, i) => { const q = g.today, tick = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.4 8.6l3 3 6.2-7" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return `<section class="gh-panel" data-i="${i}" aria-label="Today's tasks"><h2>Today with ${esc(charName())}</h2><p class="gh-sub">${q.all ? 'Her heart is full. New ones tomorrow.' : 'Every task fills her heart a little more.'}</p><ul class="gh-tasks">${q.tasks.map((t, k) => `<li><button data-t="${k}"${t.done && t.shown ? ' class="done"' : ''} aria-label="${esc(t.t)}${t.done ? ', done' : ''}"><i>${tick}</i><span>${esc(t.t)}${t.n > 1 && !t.done ? `<small><u style="width:${Math.round(t.p / t.n * 100)}%"></u></small>` : ''}</span><em>${t.n > 1 && !t.done ? `${t.p} of ${t.n}` : `+${t.xp} XP`}</em></button></li>`).join('')}</ul><div class="gh-all"><span>${q.all ? 'All four done' : 'Do all four'}${q.all && q.streak > 1 ? `<small>${q.streak} days in a row</small>` : !q.all && q.streak ? `<small>for day ${q.streak + 1} in a row</small>` : ''}</span><b>+${q.bonus} XP</b></div></section>`; };
const stats = g => g.stats.map(([v, l]) => `<div><b><span>${esc(v)}</span></b>${esc(l)}</div>`).join('');
// text slides up to its new value
function roll(el, v) {
  v = String(v); if (!el || el.textContent === v) return; if (calm.matches || !el.animate) { el.textContent = v; return; }
  el.animate([{ transform: 'none', opacity: 1, filter: 'blur(0)' }, { transform: 'translateY(-70%)', opacity: 0, filter: 'blur(4px)' }], { duration: 190, easing: 'cubic-bezier(.5,0,.9,.6)' }).onfinish = () => {
    el.textContent = v; el.animate([{ transform: 'translateY(80%)', opacity: 0, filter: 'blur(5px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
}

/* ---------- layout ---------- */
let near = 0;   // how far the big place travels to its second page
const offX = i => near && i < 2 ? -hero.v * near : 0;
let W = 1, H = 1, slots = [], Fs = [], F = { x: 0, y: 0, R: 1 };
function layout() {
  W = inner.clientWidth; H = inner.clientHeight; if (!W || !H || !G.length) return; world?.size(W, H);
  const cs = getComputedStyle(bar), st = parseFloat(cs.top) - 12 || 0, sb = parseFloat(getComputedStyle(dotBox).bottom) - 6 || 0;
  const m = 14, g = 10, top = st + 72, bottom = Math.max(14, sb + 6, Math.min(26, H * .03)), full = W - 2 * m, half = (full - g) / 2, n = bigs(), rest = G.length - n, pairs = rest >> 1, odd = rest % 2;
  const row = clamp(H * .115, 74, 92), all = H - top - bottom - (odd ? row + g : 0) - pairs * g, big = pairs ? all * (pairs > 1 ? .345 : .53) : all, small = pairs ? (all - big) / pairs : 0;
  const w = n > 1 ? full - 16 : full; near = n > 1 ? w + g - 16 : 0;   // the second page rests against the right edge, so the first one still peeks in
  slots = Array.from({ length: n }, (_, i) => ({ x: m + i * (w + g), y: top, w, h: big }));
  for (let i = 0; i < pairs * 2; i++) slots.push({ x: m + (i % 2) * (half + g), y: top + big + g + (i >> 1) * (small + g), w: half, h: small });
  if (odd) slots.push({ x: m, y: H - bottom - row, w: full, h: row });
  slots.forEach((s, i) => { for (const e of [backs[i], lips[i]]) Object.assign(e.style, { left: s.x + 'px', top: s.y + 'px', width: s.w + 'px', height: s.h + 'px' }); });
  const glow = (i, o) => { backs[i].style.setProperty('--ox', (o[0] - slots[i].x).toFixed(0) + 'px'); backs[i].style.setProperty('--oy', (o[1] - slots[i].y).toFixed(0) + 'px'); backs[i].style.setProperty('--or', (o[2] * 2.1).toFixed(0) + 'px'); };
  const R0 = Math.min(big * .41, W * .27), R1 = Math.min(half * .36, (small - 118) * .5 + 16);
  slots.forEach((s, i) => {
    const k = G[i].kind;
    s.o = i >= n + pairs * 2 ? [s.x + 48, s.y + s.h / 2, row * .33] : i < n ? k === 5 ? [s.x + s.w - Math.min(big * .54, W * .3) - 4, s.y + big * .44, Math.min(big * .54, W * .3)] : k === 4 ? [s.x + s.w - Math.min(s.w * .34, R0 * 1.3), s.y + big * .48, Math.min(big * .52, W * .33)] : [s.x + s.w - R0 * 1.02 - 10, s.y + big * .43, R0]
      : [s.x + half / 2, s.y + (pairs > 1 ? 42 : 46) + R1 + (k === 5 ? 5 : 0), R1 * [1, 1, 1.13, .92, 1.16, 1.1][k]];
  });
  slots.forEach((s, i) => glow(i, s.o));
  // each object gets the room its own words leave
  Fs = panels.map(p => { const a = H - p.offsetHeight - 46 - sb - 66 - st; return { x: W / 2, y: st + 62 + a * .5, R: Math.max(34, Math.min(a * .4, W * .345)) }; }); F = Fs[0];
}

/* ---------- the 3D objects: loaded once, their graphics memory given back when a game starts ---------- */
let lib = null, world = null, drop = 0;
const load = () => lib ||= import('./hub/objects.js?v=6480').catch(e => { lib = null; console.warn('game menu objects', e); return null; });
if (typeof window !== 'undefined') window.__hubObjects = load;   // the relationship page shows one of them up close (profile.js)
let making = null, round = 0;
async function make(m, want) {
  const mine = round; let w = null;
  try { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); canvas.replaceWith(c); canvas = c; w = m.createWorld(c, [2, 1.5, 1][power.tier], want); await w.ready(); if (mine !== round) { w.dispose(); return; } w.warm(); } catch (e) { console.warn('game menu 3D', e); try { w?.dispose(); } catch { } return; }
  world = w; O.forEach((o, i) => { o.it = world.items[i] || null; if (!o.it) return; o.q ||= o.it.rest.clone(); o.w ||= new T_.V(); }); flip.set(0); fan.set(1);
}
async function wake(ahead) {
  clearTimeout(drop); const m = await load(); if (!m) return;
  if (!T_.Q) { T_.Q = m.Quaternion; T_.V = m.Vector3; T_.C = m.Color; tools(); }
  const want = ahead ? secretOn() : G.some(g => g.kind === 5); if (world && (world.lost() || want && !world.items[5])) sleep();   // the lock is only made for those who have it
  if (!world) {
    making ||= make(m, want).finally(() => { making = null; }); await making; if (!world) return;
  }
  if (!ahead) layout(); else if (world && !hub.classList.contains('on')) world.size(8, 8);
}
// V6.48.0: the first opening waited nearly a second for the objects, and so did every one after a game. Now they are made ahead, while you are at home, nothing has
// been touched for some seconds and she isn't speaking. Until the menu opens their picture is 8 by 8 pixels, so they cost next to nothing. A game still gets the memory back
let touched = 0, calmSince = 0;
function ahead() {
  const home = !document.hidden && !hub.classList.contains('on') && !fly.on && !making && !document.body.matches('.game,.dance,.dancepick,.karaoke,.kara-on,.paged,.carded,.poolgo,.fp-on') && performance.now() - touched > 5000 && !window.__voice?.speaking && !document.querySelector('#mic.live');
  if (!home || world && !world.lost() && (!secretOn() || world.items[5])) { calmSince = 0; return; }
  if (++calmSince < 2) return; calmSince = 0; (window.requestIdleCallback || (f => setTimeout(f, 50)))(() => { if (!hub.classList.contains('on') && !making) wake(true).catch(() => { }); }, { timeout: 2000 });
}
function sleep() { clearTimeout(drop); round++; if (!world) return; try { world.dispose(); } catch { } world = null; O.forEach(o => { o.it = null; }); }

/* ---------- one blurred picture of her instead of a live blur ---------- */
let snap = null;
function blur(d, w, h, r) {   // three quick box blurs over a tiny copy
  const a = new Float32Array(d.length), b = new Float32Array(d.length); for (let i = 0; i < d.length; i += 4) { const k = d[i + 3] / 255; a[i] = d[i] * k; a[i + 1] = d[i + 1] * k; a[i + 2] = d[i + 2] * k; a[i + 3] = d[i + 3]; }
  const pass = (s, t, n, m, step, line) => { const q = 1 / (2 * r + 1); for (let l = 0; l < m; l++) for (let c = 0; c < 4; c++) { const o = l * line + c; let v = 0; for (let x = -r; x <= r; x++) v += s[o + Math.min(n - 1, Math.max(0, x)) * step]; for (let x = 0; x < n; x++) { t[o + x * step] = v * q; v += s[o + Math.min(n - 1, x + r + 1) * step] - s[o + Math.max(0, x - r) * step]; } } };
  for (let k = 0; k < 3; k++) { pass(a, b, w, h, 4, w * 4); pass(b, a, h, w, w * 4, 4); }
  for (let i = 0; i < d.length; i += 4) { const k = a[i + 3] > 0 ? 255 / a[i + 3] : 0, R = a[i] * k, G = a[i + 1] * k, B = a[i + 2] * k, g = R * .3 + G * .59 + B * .11; d[i] = g + (R - g) * 1.18; d[i + 1] = g + (G - g) * 1.18; d[i + 2] = g + (B - g) * 1.18; d[i + 3] = a[i + 3]; }
}
// runs in the same moment the app has just drawn her: only then can her picture be read
function shoot() {
  const st = document.querySelector('#stage'); if (!st?.width) return false; const w = 120, h = Math.round(w * innerHeight / innerWidth), x = snap.getContext('2d', { willReadFrequently: true });
  snap.width = w; snap.height = h; try { x.drawImage(st, 0, 0, w, h); const p = x.getImageData(0, 0, w, h); blur(p.data, w, h, Math.max(1, Math.round(w / innerWidth * 9))); x.putImageData(p, 0, 0); return true; } catch (e) { console.warn('game menu picture', e); return false; }
}

/* ---------- how much this phone can do: measured while the menu is open, remembered until the app restarts ---------- */
const power = { rich: false, tier: 0, sum: 0, n: 0, slow: 0, tried: false };
function pace(ms) {
  if (ms > 1500) return; power.sum += ms; if (++power.n < 40) return; const avg = power.sum / power.n; power.sum = power.n = 0;
  if (avg > 20 && power.rich) { power.rich = false; hub.classList.remove('rich'); }          // the real glass was too much
  else if (avg > 40 && power.tier < 2) { if (++power.slow >= 2) { power.slow = 0; power.tier++; /* 33 ms is Low Power Mode's own limit, not a slow phone */ world?.sharp([2, 1.5, 1][power.tier]); layout(); } }
  else if (avg < 18 && !power.rich && !power.tried && !power.tier) { power.rich = power.tried = true; hub.classList.add('rich'); }
}

/* ---------- opening and closing ---------- */
let isDark = false, raf = 0, last = 0, after = null, lostOnce = false, drawn = 0, calmFor = 0, wasPaused = false, was = null;
const sceneDark = () => document.documentElement.dataset.tone !== 'light';
const veil = () => { const on = show.to > 0; veilL.style.opacity = room.style.opacity = on && !isDark ? 1 : 0; veilD.style.opacity = on && isDark ? 1 : 0; };   // the browser fades these by itself, however busy the page is
const say = t => { $('.gh-sr').textContent = t; };
async function openMenu(byKey) {
  if (hub.classList.contains('on') || document.body.matches('.game,.dance,.dancepick,.karaoke,.paged,.carded,.poolgo')) return;
  key.v = key.to = 0; after = null; const prev = was; fill(); was = G;
  isDark = sceneDark();
  hub.style.setProperty('--white', sceneDark() && document.querySelector('#scene')?.dataset.s === 'custom' ? .84 : .42);
  hub.classList.toggle('night', isDark); hub.classList.add('on'); hub.setAttribute('aria-hidden', 'false'); btn.setAttribute('aria-expanded', 'true');
  document.body.classList.toggle('ghlight', !isDark);
  dark.set(isDark ? 1 : 0); hero.set(0); voice.set(0); pos.set(0); open.set(0); show.set(0); show.to = 1; lookX.set(0); lookY.set(0);
  O.forEach(o => { o.gone = false; o.enter.set(0); o.up.set(0); o.z.set(0); o.press.set(0); o.tx.set(0); o.ty.set(0); o.hold = false; o.w?.set(0, 0, 0); if (o.it) o.q.copy(o.it.rest); });
  backs.forEach(b => b.tabIndex = 0); P = null; busy = false; layout();
  paint(0); canvas.style.visibility = 'hidden';   // nothing of the menu shows before its first frame: no cards standing there while the objects load, no old picture of them
  const av = window.__av; wasPaused = !!av?.paused; last = 0; lostOnce = false; hub.classList.toggle('rich', power.rich); power.sum = power.n = 0; cancelAnimationFrame(raf);
  // the picture first, then she holds still, then everything else: the fades below run on their own while the objects load
  await new Promise(ok => requestAnimationFrame(() => { shoot(); if (av) av.paused = true; ok(); })); if (!hub.classList.contains('on') || !show.to) return;
  document.body.classList.add('ghub'); veil(); await new Promise(ok => setTimeout(ok, calm.matches ? 0 : 60));
  if (byKey) setTimeout(() => $('[data-x]').focus({ preventScroll: true }), 300);
  await Promise.race([wake(), new Promise(r => setTimeout(r, 1200))]); if (hub.classList.contains('on') && show.to) { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); }   // the cards never wait long for the objects
  if (!hub.classList.contains('on') || !show.to) return;
  O.forEach((o, k) => setTimeout(() => { if (show.to) o.enter.to = 1; }, calm.matches ? 0 : k * 75));
  const q = G.find(g => g.today)?.today, qi = G.findIndex(g => g.today), full = n => q ? n / q.tasks.length : 0;
  if (q) {   // tasks done since you last looked are ticked off in front of you, and the heart fills up to them
    const fresh = q.tasks.map((t, k) => t.done && !t.shown ? k : -1).filter(k => k >= 0), before = q.done - fresh.length; heart.set(level(full(before)));
    let told = false; const tell = () => { if (told) return; told = true; fresh.forEach((k, n) => setTimeout(() => { const b = panels[qi]?.querySelector(`[data-t="${k}"]`); if (!b) return; b.classList.add('done', 'pop'); setTimeout(() => b.classList.remove('pop'), 260); heart.to = level(full(before + n + 1)); O[3].pulse.d += 2.6; }, 350 + n * 420)); window.__daily?.seen(); };
    if (fresh.length) { heart.wait = setInterval(() => { if (!hub.classList.contains('on')) return clearInterval(heart.wait); if (told || !show.to) return clearInterval(heart.wait); if (open.v > .8 && Math.abs(pos.v - qi) < .1) { clearInterval(heart.wait); tell(); } }, 120); setTimeout(() => { if (open.to < .5 && !told) heart.to = level(full(q.done)); }, 1300); }
  }
  // what changed since you last looked rolls to its new value in front of you
  if (prev) G.forEach((g, i) => {
    const o = prev.find(x => x.id === g.id); if (!o || o.name !== g.name || o.stats.length !== g.stats.length || g.today || o.stats.some((x, k) => x[1] !== g.stats[k][1])) return;
    const els = [...panels[i].querySelectorAll('.gh-stats span')]; g.stats.forEach(([v], k) => { if (o.stats[k][0] !== v) { els[k].textContent = o.stats[k][0]; setTimeout(() => roll(els[k], v), 1100); } });
    if (g.lip && o.lip[0] !== g.lip[0]) { const b = lips[i].querySelector('b'); b.textContent = o.lip[0]; setTimeout(() => roll(b, g.lip[0]), 1100); }
  });
}
/* ---------- closing: the objects glide home into the games badge ---------- */
const fly = { on: false, t: 0, x: 0, y: 0, n: 0, end: 0 };
function flyHome() {
  const b = btn.querySelector('.gring')?.getBoundingClientRect(), c = inner.getBoundingClientRect(); if (!b?.width || b.right > c.right + 12) return false;   // on a wide screen the badge is outside the menu: close the plain way
  fly.x = b.left + b.width / 2 - c.left; fly.y = b.top + b.height / 2 - c.top; fly.t = fly.n = 0; fly.on = true;
  // the nearest leaves first, the others right behind it
  const L = G.map((g, i) => { const s = slots[i].o; return { o: O[g.kind], r: Math.hypot(s[0] + offX(i) - fly.x, s[1] - fly.y) }; }).sort((a, b) => a.r - b.r);
  L.forEach(({ o, r }, k) => { o.wait = k * .055; o.dur = .56 + Math.min(.14, r / 4000); o.hit = false; });
  fly.end = Math.max(...L.map(({ o }) => o.wait + o.dur)) + .06; return true;
}
// the badge takes them in with one soft breath
function gulp() { btn.querySelector('.gring')?.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.12)', offset: .4 }, { transform: 'scale(1)' }], { duration: 460, easing: 'ease-in-out' }); }
function closeMenu(then) {
  if (fly.on) return;
  if (!then && show.to && world && !calm.matches && open.v < .3 && hub.classList.contains('on') && O[G[0].kind].enter.v > .6 && flyHome()) {
    after = null; show.to = 0; P = null; calmFor = 0; hub.setAttribute('aria-hidden', 'true'); btn.setAttribute('aria-expanded', 'false'); hub.style.pointerEvents = 'none';   // the app is yours again at once
    document.body.classList.remove('ghub', 'ghlight'); veil(); const av = window.__av; if (av) av.paused = wasPaused;
    setTimeout(() => { if (fly.on) closed(); }, 2500);   // should the pictures ever stop coming
    return;
  }
  if (!hub.classList.contains('on')) { then?.(); return; }
  after = then || null; show.to = 0; hub.setAttribute('aria-hidden', 'true'); btn.setAttribute('aria-expanded', 'false');
  O.forEach((o, k) => setTimeout(() => { if (!show.to) o.enter.to = 0; }, calm.matches ? 0 : k * 40));
  document.body.classList.remove('ghub', 'ghlight'); veil(); const av = window.__av; if (av) { av.paused = wasPaused; }
  setTimeout(closed, calm.matches ? 30 : 460);
}
function closed() {
  if (show.to || !hub.classList.contains('on')) return;
  fly.on = false; hub.style.pointerEvents = '';
  hub.classList.remove('on'); room.style.opacity = 0; cancelAnimationFrame(raf); raf = 0; refreshDot(); const f = after; after = null;
  if (f) { sleep(); f(); } else { if (hub.contains(document.activeElement)) btn.focus({ preventScroll: true }); clearTimeout(drop); drop = setTimeout(() => { if (!hub.classList.contains('on')) world?.size(8, 8); }, 8000); }
}
function openGame(i) { pos.set(i); open.to = 1; O[G[i].kind].z.d += 260; backs.forEach(b => b.tabIndex = -1); say(G[i].name); }
// which of the two games in the big place is in front
function page(i) { hero.to = i; backs.slice(0, 2).forEach(b => b.querySelectorAll('.gh-two i').forEach((d, k) => d.classList.toggle('on', k === i))); }
function closeGame() { open.to = 0; pos.to = Math.round(clamp(pos.to, 0, G.length - 1)); if (near && pos.to < 2) page(pos.to); backs.forEach(b => b.tabIndex = 0); }
function setDark(d) { isDark = d; veil(); dark.to = d ? 1 : 0; hub.classList.toggle('night', d); document.body.classList.toggle('ghlight', !d); }
const level = f => f <= 0 ? 0 : f >= 1 ? 1 : .1 + .8 * f;   // a little up from the tip, a little below the top until it's full
const go = i => { pos.to = clamp(i, 0, G.length - 1); say(G[pos.to].name); };

let deck = -1;
// each object answers a touch in its own way; hx, hy say where it was hit
function poke(i, hx = .3, hy = .1, f = 1) {
  const o = O[G[i].kind]; if (!o.w) return; o.free = 0;
  if (o.i === 0) { o.z.d -= 900 * f; o.w.x += -hy * 9 * f; o.w.y += hx * 9 * f + 2.4; }
  if (o.i === 1) { o.w.y += 9 * f; o.z.d -= 260 * f; glint.d += 6; }
  if (o.i === 2) { if (o.it) flip.to = o.it.show(deck = (deck + 1) % 4); fan.d += 9 * f; o.w.y += hx * 5; o.w.x += -hy * 5; o.z.d += 300 * f; }
  if (o.i === 4) { voice.d += 9 * f; o.pulse.d += 1.6 * f; o.w.x += -hy * 6 * f; o.w.y += hx * 7 * f; o.w.z += (hx > 0 ? -2.4 : 2.4) * f; }
  if (o.i === 5) { sway.d += (hx > 0 ? -3.4 : 3.4) * f; rattle.d += 26 * f; o.pulse.d += 1.7 * f; o.w.y += hx * 5 * f; o.w.x += -hy * 4 * f; }
  if (o.i === 3) { o.pulse.d += 4.2 * f; setTimeout(() => o.pulse.d += 3 * f, 170); o.w.y += hx * 3; }
}
/* ---------- starting a game: its object takes off, the menu clears, and you're in ---------- */
let busy = false;
// the key goes in, turns, the bow springs up and the heart opens. The second tap goes to her
function words(i, name, note, cta) { const p = panels[i]; [[p.querySelector('h2'), name], [p.querySelector('.gh-note'), note], [p.querySelector('.gh-cta'), cta]].forEach(([e, v], k) => setTimeout(() => roll(e, v), k * 70)); }
let turnOf = 0;
function unlock(i) {
  const o = O[5]; key.to = 1; o.free = 1.2; o.w?.set(0, 0, 0); write('cmp_hub_secret_' + charId(), 1); say('It opens'); const mine = ++turnOf; panels[i].querySelector('.gh-cta').dataset.soon = '';
  [[620, () => { rattle.d += 9; }], [1130, () => { rattle.d += 14; o.pulse.d += .7; }], [1420, () => { rattle.d += 34; o.pulse.d += 2.2; o.z.d += 260; try { navigator.vibrate?.(12); } catch { } }], [1900, () => { if (!key.to) return; delete panels[i]?.querySelector('.gh-cta').dataset.soon; words(i, 'Only for you', '“I kept this for you. Don’t tell anyone.”', 'Go to her'); }]].forEach(([ms, f]) => setTimeout(() => { if (mine === turnOf && key.to && show.to) f(); }, calm.matches ? 0 : ms));
}
function lockUp(i) { if (!key.to) return; key.to = 0; turnOf++; const g = G[i], b = panels[i]?.querySelector('.gh-cta'); if (b) { delete b.dataset.soon; words(i, g.name, g.note, g.cta); const l = lips[i].querySelector('b'), p = lips[i].querySelector('p'); l.textContent = 'Yours'; p.textContent = 'Only for you'; } }
function start(i) {
  if (G[i].id === 'secret' && !busy) { if (!key.to) return unlock(i); if (key.v < .98) return; }
  if (busy) return; if (G[i].soon) { poke(i, .2, .1, 1); say('Karaoke is coming soon'); return; }   // the microphone answers, nothing opens
  busy = true; const g = G[i], o = O[g.kind];
  try { window.__voice?.unlock?.(); } catch { }   // inside your tap: iPhones only let sound start from one
  o.up.to = -H * 1.1; o.gone = true; if (o.w) o.w.x -= o.i === 2 ? 2 : 9; o.free = 0; if (o.i === 1) glint.d += 8; if (o.i === 4) voice.d += 12;
  setTimeout(() => closeMenu(() => launch(g)), calm.matches ? 0 : 420);
}
// a task: straight to its game, or back to her with the words in the message field
function doTask(i, k) {
  const t = G[i].today.tasks[k]; if (!t || busy) return; if (t.done) { poke(i, 0, 0, .8); return; }
  if (t.go === 'any') { const n = G.findIndex(g => g.id !== 'quest' && (g.id !== 'cards' || !t.id.startsWith('mix_win'))); go(n < 0 ? 0 : n); return; }
  busy = true; try { window.__voice?.unlock?.(); } catch { } poke(i, 0, 0, .6); setTimeout(() => closeMenu(() => launch({ id: t.go, hint: t.t, song: t.song })), calm.matches ? 0 : 260);
}
function launch(g) {
  if (g.id === 'secret') { window.__hubSecret?.open?.(); return; }
  if (g.id === 'karaoke') { window.__hubKaraoke?.open?.(g.song); return; }
  if (g.id === 'talk') { const m = document.querySelector('#msg'); if (!m) return; const was = m.placeholder; if (g.hint) { m.placeholder = g.hint; m.addEventListener('blur', () => { if (m.placeholder === g.hint) m.placeholder = was; }, { once: true }); } m.focus(); return; }
  if (g.id === 'wardrobe') { document.querySelector('#wardbtn')?.click(); return; }
  if (g.id === 'pool') { window.__pool?.open(); return; }
  document.querySelector(`#gmenu [data-g="${g.id}"]`)?.click();
}

/* ---------- touch ---------- */
let P = null, dragged = 0;
const at = e => { const r = inner.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function aim(i, x, y) { const s = slots[i], o = O[G[i].kind]; o.tx.to = clamp((x - s.x - offX(i)) / s.w * 2 - 1, -1, 1); o.ty.to = clamp((y - s.y) / s.h * 2 - 1, -1, 1); }
let qd, ax;
function turn(o, dx, dy) { if (!o.q) return; ax.set(dy, dx, 0); const a = ax.length(); if (a > 1e-5) o.q.premultiply(qd.setFromAxisAngle(ax.divideScalar(a), a)); }
function touch() {
  hub.addEventListener('pointerdown', e => {
    if (P || busy || !show.to || e.button > 0) return; const [x, y] = at(e); lookX.to = clamp(x / W * 2 - 1, -1, 1); lookY.to = clamp(y / H * 2 - 1, -1, 1);
    if (e.target.closest('.gh-bar button,.gh-cta,.gh-dots')) return;
    P = { id: e.pointerId, x, y, lx: x, ly: y, t: performance.now(), vx: 0, vy: 0, moved: false, mode: '', p0: pos.v, h0: hero.v };
    if (open.to < .5) { const c = e.target.closest('.gh-card'); if (!c) { P.mode = 'none'; return; } P.i = +c.dataset.i; P.mode = 'card'; O[G[P.i].kind].press.to = 1; aim(P.i, x, y); }
    else { P.mode = 'focus'; P.i = Math.round(clamp(pos.v, 0, G.length - 1)); if (Math.hypot(x - F.x, y - F.y) < F.R * 1.1) { P.hit = [(x - F.x) / F.R, (F.y - y) / F.R]; O[G[P.i].kind].press.to = .5; } }
  });
  addEventListener('pointermove', e => {
    if (!hub.classList.contains('on')) return; const [x, y] = at(e); if (!P) { if (e.pointerType === 'mouse') { lookX.to = clamp(x / W * 2 - 1, -1, 1); lookY.to = clamp(y / H * 2 - 1, -1, 1); } return; }
    if (e.pointerId !== P.id) return; const now = performance.now(), dt = Math.max(4, now - P.t), dx = x - P.lx, dy = y - P.ly;
    P.vx = mix(P.vx, dx / dt * 1000, .5); P.vy = mix(P.vy, dy / dt * 1000, .5); P.lx = x; P.ly = y; P.t = now; lookX.to = clamp(x / W * 2 - 1, -1, 1); lookY.to = clamp(y / H * 2 - 1, -1, 1);
    const tx = x - P.x, ty = y - P.y; if (!P.moved && Math.hypot(tx, ty) > 7) { P.moved = true; if (P.mode === 'focus') { P.mode = Math.abs(tx) > Math.abs(ty) ? 'swipe' : ty < 0 ? 'spin' : 'pull'; P.p0 = pos.v; if (P.mode !== 'spin') O[G[P.i].kind].press.to = 0; } }
    if (!P.moved) return; const end = G.length - 1;
    // sideways on the big place turns its page; any other way you spin what's under your finger
    if (P.mode === 'card' && !P.way) { P.way = Math.abs(tx) > Math.abs(ty) ? 'x' : 'y'; if (near && P.i < 2 && P.way === 'x') { const o = O[G[P.i].kind]; o.press.to = 0; o.tx.to = o.ty.to = 0; P.mode = 'page'; } }
    if (P.mode === 'page') { let v = P.h0 - tx / near; if (v < 0) v *= .3; if (v > 1) v = 1 + (v - 1) * .3; hero.held = true; hero.v = v; }
    if (P.mode === 'card' || P.mode === 'spin') { const o = O[G[P.i].kind]; o.hold = true; o.free = 0; turn(o, dx / o.R, dy / o.R); if (P.mode === 'card') aim(P.i, x, y); }
    if (P.mode === 'swipe') { let v = P.p0 - tx / (W * .7); if (v < 0) v *= .32; if (v > end) v = end + (v - end) * .32; pos.held = true; pos.v = v; }
    if (P.mode === 'pull') { open.held = true; open.v = clamp(1 - ty / (H * .62), 0, 1.04); }
  });
  const lift = e => {
    if (!P || e.pointerId !== P.id) return; const p = P; P = null; if (p.moved) dragged = performance.now(); if (performance.now() - p.t > 90) p.vx = p.vy = 0;
    if (e.pointerType !== 'mouse') { lookX.to = 0; lookY.to = 0; }
    if (p.mode === 'page') { hero.held = false; hero.d = clamp(-p.vx / near, -7, 7); page(Math.round(clamp(hero.v + hero.d * .16, 0, 1))); return; }
    if (p.mode === 'none' || !G[p.i]) return; const o = O[G[p.i].kind]; o.press.to = 0; o.tx.to = o.ty.to = 0;
    if (o.hold) { o.hold = false; o.free = 0; o.w?.set(clamp(p.vy / o.R, -22, 22), clamp(p.vx / o.R, -22, 22), 0); if (o.i === 1) glint.d += Math.min(7, Math.abs(p.vx) / 160); if (o.i === 2) fan.d += Math.min(7, Math.abs(p.vx) / 200); }
    if (e.type === 'pointercancel') { pos.held = open.held = false; return; }
    if (p.mode === 'card' && !p.moved) { openGame(p.i); if (o.i === 4) voice.d += 7; if (o.i === 2) fan.d += 5; if (o.i === 1) glint.d += 5; }
    if (p.mode === 'focus' && p.hit) poke(p.i, ...p.hit);
    if (p.mode === 'focus' && !p.hit && p.y < F.y + F.R) go(p.i + (p.x < W * .2 ? -1 : p.x > W * .8 ? 1 : 0));
    if (p.mode === 'swipe') { pos.held = false; pos.d = clamp(-p.vx / (W * .7), -7, 7); go(Math.round(clamp(pos.v + pos.d * .16, p.i - 1, p.i + 1))); }
    if (p.mode === 'pull') { open.held = false; open.d = -p.vy / (H * .62); if (open.v < .72 || p.vy > 650) closeGame(); else open.to = 1; }
  };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
  hub.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || busy) return;
    if ('x' in b.dataset) return open.to > .5 ? closeGame() : closeMenu();
    if (b.classList.contains('gh-card')) { if (e.detail === 0) openGame(+b.dataset.i); return; }
    if (b.closest('.gh-dots')) return go(+b.dataset.i);
    if (performance.now() - dragged < 120) return;   // that was a swipe
    if (b.dataset.t != null) return doTask(+b.closest('.gh-panel').dataset.i, +b.dataset.t);
    const p = b.closest('.gh-panel'); if (!p) return; start(+p.dataset.i);
  });
  hub.addEventListener('focusin', e => { const c = e.target.closest('.gh-card'); if (c && c.matches(':focus-visible') && near && open.to < .5 && +c.dataset.i < 2) page(+c.dataset.i); });
  addEventListener('keydown', e => {
    if (!hub.classList.contains('on') || !show.to) return; if (e.key === 'Escape') { e.stopPropagation(); return open.to > .5 ? closeGame() : closeMenu(); }
    if (open.to < .5) return; if (e.key === 'ArrowRight') go(pos.to + 1); if (e.key === 'ArrowLeft') go(pos.to - 1);
  });
}

/* ---------- every frame ---------- */
let err, qa, qb, X, Y, Z, axisY, axisR, shL, shD;
function tools() { const { Q, V, C } = T_; [err, qa, qb, qd] = [0, 0, 0, 0].map(() => new Q()); [ax, axisY, axisR] = [0, 0, 0].map(() => new V()); X = new V(1, 0, 0); Y = new V(0, 1, 0); Z = new V(0, 0, 1); shL = new C(0x1d1640); shD = new C(0); }
function physics(h) {
  for (const s of springs) s.step(h); key.v = key.to > key.v ? Math.min(1, key.v + h / 2.6) : Math.max(0, key.v - h / 1.1);
  for (const o of O) {
    if (o.hold || !o.it) continue; o.free += h; if (o.rested) { if (o.w.x || o.w.y || o.w.z || o.free < 2 || !o.q.equals(o.it.rest)) o.rested = false; else continue; }
    if (o.it.spin) { // the mirror ball keeps turning on its own axis
      o.w.multiplyScalar(Math.exp(-h * 1.15)); axisY.copy(Y).applyQuaternion(o.q); qa.setFromAxisAngle(axisY, o.it.spin * h); o.q.premultiply(qa); axisR.copy(Y).applyQuaternion(o.it.rest); o.w.addScaledVector(ax.copy(axisY).cross(axisR), h * 7);
    } else { // the others roll on, then settle facing you
      const e = ease(clamp((o.free - .35) / 1.5)), k = o.it.stiff ? 26 : 15 * e, c = o.it.stiff ? 5.2 : 1.1 + 5 * e;
      if (o.free > 2 && o.w.lengthSq() < 1e-8 && Math.abs(o.q.dot(o.it.rest)) > 1 - 1e-10) { o.q.copy(o.it.rest); o.w.set(0, 0, 0); o.rested = true; continue; }   // it has arrived: nothing to work out until it is touched
      err.copy(o.it.rest).multiply(qb.copy(o.q).invert()); if (err.w < 0) err.set(-err.x, -err.y, -err.z, -err.w); const s = Math.hypot(err.x, err.y, err.z), a = 2 * Math.atan2(s, err.w); if (s > 1e-6) o.w.addScaledVector(ax.set(err.x, err.y, err.z), a / s * k * h); o.w.multiplyScalar(Math.exp(-c * h));
    }
    const a = o.w.length() * h; if (a > 1e-7) { qa.setFromAxisAngle(ax.copy(o.w).normalize(), a); o.q.premultiply(qa).normalize(); }
  }
}
// V6.31.1: the page is only told what changed. `put` remembers the last value, so a resting menu writes nothing
const put = (e, k, v) => { const c = e.was ||= {}; if (c[k] !== v) { c[k] = v; e.style[k] = v; } };
const vis = (e, on) => { const v = on ? 'visible' : 'hidden'; if (e.style.visibility !== v) e.style.visibility = v; };
function paint(t) {
  const p = open.v, p1 = clamp(p), d = clamp(dark.v), still = calm.matches ? 0 : 1, lx = lookX.v + Math.sin(t * .31) * .16 * still, ly = lookY.v + Math.cos(t * .24) * .16 * still, front = Math.round(clamp(pos.v, 0, G.length - 1)), sv = clamp(show.v), first = O[G[0].kind];
  F = Fs[front] || F;
  // glass cards
  const away = clamp(p * 1.7);
  slots.forEach((s, i) => {
    const o = O[G[i].kind], en = o.enter.v, pr = o.press.v, me = i === front, gl = fly.on ? ease(clamp((fly.t - i * .025) / .3)) : 0, dx = offX(i) + (fly.x - s.x - s.w / 2) * gl * .1, op = clamp(en * 1.6) * (1 - away) * (1 - gl), sc = (1 - gl * .16) * (1 - pr * .018) * mix(1, me ? 1.03 : .93, p1) * mix(.94, 1, en), on = op > .004;
    vis(backs[i], on); vis(lips[i], on); if (!on) return;
    const tf = `perspective(900px) translate3d(${(dx + lx * 2.5).toFixed(2)}px,${((1 - en) * 70 + ly * 2.5 + (fly.y - s.y - s.h / 2) * gl * .1).toFixed(2)}px,0) rotateX(${(-o.ty.v * 5.5).toFixed(2)}deg) rotateY(${(o.tx.v * 6.5).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    const opt = op.toFixed(3);
    for (const e of [backs[i], lips[i]]) { put(e, 'transform', tf); put(e, 'opacity', opt); }
    const shine = clamp(pr * .9 + (1 - en)).toFixed(2); if (shine !== '0.00' || backs[i].shone) { backs[i].style.setProperty('--sheen', (o.tx.v * 34 + (1 - en) * 60).toFixed(0) + '%'); backs[i].style.setProperty('--shine', shine); backs[i].shone = shine !== '0.00'; }
  });
  // the pressed card grows into the whole screen
  const s = slots[front], pv = clamp(p * 5) * (1 - d * ease(clamp(p1 * 1.6 - .6))) * clamp(O[G[front].kind].enter.v); vis(pane, pv > .004);
  if (pv > .004) { const x0 = mix(s.x + offX(front), -14, p1), y0 = mix(s.y, -14, p1), w = mix(s.w, W + 28, p1), h = mix(s.h, H + 28, p1); pane.style.transform = `translate3d(${x0.toFixed(1)}px,${y0.toFixed(1)}px,0) scale(${(w / W).toFixed(4)},${(h / H).toFixed(4)})`; put(pane, 'opacity', pv.toFixed(3)); }
  const ev = clamp(p * 2 - 1) * sv; edges.forEach(e => { vis(e, ev > .01); put(e, 'opacity', ev.toFixed(3)); });
  if (world) objects(t, p, p1, d, lx, ly, still, front);
  // words
  panels.forEach((e, i) => {
    const k = i - pos.v, on = p1 > .2 && Math.abs(k) < .95 && sv > .02; vis(e, on); const live = i === front && open.to > .5; if (e.live !== live) { e.live = live; e.classList.toggle('on', live); } if (!on) return;
    const en = clamp(O[G[i].kind].enter.v * 1.3 - .3); (e.kids ||= [...e.children]).forEach((c, n) => { const a = ease(clamp((p1 - .38 - n * .07) / .34)) * en; put(c, 'opacity', (a * clamp(1 - Math.abs(k) * 2.1)).toFixed(3)); put(c, 'transform', `translate3d(${(k * (70 + n * 26)).toFixed(1)}px,${((1 - a) * 26).toFixed(1)}px,0)`); });
  });
  const da = clamp(p1 * 2 - 1) * clamp(first.enter.v); vis(dotBox, da > .02); put(dotBox, 'opacity', da.toFixed(3));
  if (da > .02) dots.forEach((e, i) => { const n = 1 - clamp(Math.abs(i - pos.v)); put(e, 'opacity', (.22 + n * .7).toFixed(2)); put(e, 'transform', `scaleX(${(1 + n * 1.6).toFixed(2)})`); });
  put(bar, 'opacity', clamp(sv * 1.4 - .3).toFixed(3));
}
function objects(t, p, p1, d, lx, ly, still, front) {
  O[3].it.fill.value = clamp(heart.v); O[3].it.wave.value = t * 1.3 * still + heart.d * 2;
  O[2].it.pose(fan.v + O[2].press.v * .3 + p1 * .12, flip.v);
  const si = G.findIndex(g => g.kind === 5);
  if (si >= 0 && O[5].it) {   // it beats, like a heart: two soft thumps, and the light behind the keyhole with them
    const me = clamp(1 - Math.abs(si - pos.v) * 1.6) * p1, b = t % 2.3, th = (Math.exp(-(((b - .2) / .09) ** 2)) + .65 * Math.exp(-(((b - .5) / .1) ** 2))) * still * (1 - key.v); if (key.to && (open.to < .5 || Math.round(pos.to) !== si)) lockUp(si);
    O[5].beat = 1 + th * .022; O[5].it.pose(key.v, clamp(sway.v + O[5].w.y * -.03 + Math.sin(t * 1.25) * .035 * still, -.5, .5), rattle.v, .16 + th * .7 + clamp(Math.abs(rattle.v) * 2), t);
    world.whisper(O[5].it, O[5].R, clamp(key.v * 3 - 2) * me, t * (still || .0001));
  }
  const dg = G.findIndex(g => g.id === 'dance');
  O.forEach(o => {
    if (!o.it) return; const i = G.findIndex(g => g.kind === o.i), sh = o.it.shadow; if (i < 0) { o.it.g.visible = sh.visible = false; return; }
    const F = Fs[i], [sx, gy, gR] = slots[i].o, gx = sx + offX(i), k = i - pos.v, ak = Math.abs(k), near = 1 - clamp(ak), me = i === front, en = o.gone ? 1 : o.enter.v;   // the one that flew off for its game stays away: closing must not pull it back down
    const fx = F.x + Math.sign(k) * (1 - Math.exp(-ak * 1.5)) * W * (.66 + (si >= 0 && k ? ease(key.v) * .3 : 0)), fR = F.R * mix(.5, o.i === 2 ? 1.1 : o.i === 4 ? 1.2 : o.i === 5 ? 1.14 : 1, ease(near)), arc = me ? Math.sin(p1 * Math.PI) : 0, bob = Math.sin(t * .9 + i * 1.7) * still;
    let R = Math.max(1, mix(gR, fR, p) * (1 + o.press.v * .045) * o.pulse.v * (o.beat || 1) * mix(.6, 1, clamp(en, 0, 1.1)) * (me ? 1 : 1 - Math.sin(p1 * Math.PI) * .6));
    let x = mix(gx, fx, p) + lx * mix(5, 9, p1) + o.tx.v * 5, y = mix(gy, F.y + (1 - near) * F.R * .1, p) + ly * mix(5, 7, p1) + o.ty.v * 5 + bob * mix(1.3, 3.2, p1) - arc * 12 + (1 - en) * mix(150, H * .8, p1) + o.up.v;
    let f = 0;
    if (fly.on) {   // a gentle curve to the badge; the object keeps its shape and only gets smaller, as if it moved away from you
      f = clamp((fly.t - o.wait) / o.dur); const vx = x - fly.x, vy = y - fly.y, r = Math.hypot(vx, vy), a = Math.atan2(vy, vx), e = ease(f), left = 1 - e, turn = Math.max(0, Math.min(.5, 3.2 - a)) * e;
      x = fly.x + Math.cos(a + turn) * r * left; y = fly.y + Math.sin(a + turn) * r * left; R = Math.max(.5, R * left ** .85);
      if (f >= .9 && !o.hit) { o.hit = true; if (++fly.n === G.length) gulp(); }
    }
    const z = R + o.press.v * 34 + arc * 70 + o.z.v - (1 - near) * 160 * p1; o.R = R;
    world.put(o.it, x, y, z, R); o.it.g.visible = !(o.gone && o.up.v < -H * .85) && en > .02 && (p1 < .5 || ak < 1.7);
    // rolls as it travels sideways, and makes one full turn on its way up
    const q = o.it.g.quaternion; q.copy(o.q); if (me && p1 > 0 && p1 < 1) q.premultiply(qa.setFromAxisAngle(Y, ease(p1) * 6.2832));
    if (p1 > .01) q.premultiply(o.i === 0 ? qa.setFromAxisAngle(Z, -k * p1 * 2.4) : qa.setFromAxisAngle(Y, k * p1 * 1.1));
    q.premultiply(qa.setFromAxisAngle(X, ly * .07)).premultiply(qa.setFromAxisAngle(Y, lx * .1));
    if (f > 0) q.premultiply(qa.setFromAxisAngle(Y, ease(f) * 1.5)); if (fly.on && o.hit) o.it.g.visible = false;   // a slow turn on the way
    world.dim(o.it, +mix(1, mix(.16, .92, ease(near)), d * p1).toFixed(3));
    const high = clamp((z - R) / 120, -.4, 1), gone = clamp(1 - Math.abs(o.up.v) / (H * .4)); sh.visible = o.it.g.visible;
    sh.position.set(x - W / 2 + mix(R * .06, 0, p1), H / 2 - y - mix(R * (.34 + high * .3), R * 1.2 + bob * 3, p1), mix(-4, -40, p1)); sh.scale.set(R * mix(1.28 + high * .3, 1.05 - high * .2, p1), R * mix(1.22 + high * .3, .15, p1), 1);
    sh.material.opacity = clamp(en) * gone * (1 - clamp(f * 3)) * mix(mix(.42, .8, d) - high * .16, mix(.34, .95, d) * near, p1); sh.material.color.copy(shL).lerp(shD, d);
  });
  glint.v = Math.min(glint.v, 2.2); world.throwLight(O[1].it, O[1].R, clamp(glint.v * .8 + (1 - clamp(Math.abs(dg - pos.v) * 1.6)) * p1 * .75) * clamp(O[1].enter.v) * (fly.on ? 1 - clamp(fly.t * 3) : 1), d > .5);
  const kg = G.findIndex(g => g.id === 'karaoke'), vo = clamp(voice.v * .9 + (1 - clamp(Math.abs(kg - pos.v) * 1.6)) * p1 * (.42 + .16 * Math.sin(t * 5.2) * still)); voice.v = Math.min(voice.v, 1.6);
  O[4].it.loud(clamp(vo + .08)); world.hum(O[4].it, O[4].R, vo * clamp(O[4].enter.v) * (fly.on ? 1 - clamp(fly.t * 3) : 1), t * (still || .0001) + .4, d > .5);
  world.draw();
}
function step(dt, t) {
  if (fly.on && (fly.t += dt) > fly.end) return closed();
  if (calm.matches) for (const s of springs) if (!s.held) s.set(s.to); const n = Math.max(1, Math.ceil(dt / .004)); for (let k = 0; k < n; k++) physics(dt / n); if (slots.length) paint(t); }
const still = () => !P && key.v === key.to && !fly.on && springs.every(s => !s.held && Math.abs(s.to - s.v) < .002 && Math.abs(s.d) < .01) && O.every(o => !o.w || o.w.lengthSq() < .02);
function frame(ms) {
  raf = requestAnimationFrame(frame); const t = ms / 1000;
  // nothing is moving but the slow floating: 30 pictures a second are plenty, and the phone stays cool
  if (calmFor > 20 && ms - drawn < 30) { if (!still()) calmFor = 0; else return; }
  const gap = last ? t - last : .016; if (!calmFor && last) pace(gap * 1000); drawn = ms; last = t; calmFor = still() ? calmFor + 1 : 0;
  if (world?.lost()) { sleep(); if (!lostOnce) { lostOnce = true; wake(); } }   // once: a phone that is out of memory must not be asked again and again
  step(Math.min(.05, gap), t); if (canvas.style.visibility) canvas.style.visibility = '';
}

// a game counts as played after 10 seconds in it, however it was started, so a wrong tap doesn't move your cards
const IN = [['karaoke', 'karaoke'], ['dance', 'dance'], ['game', 'cards'], ['poolgo', 'pool']];
function watch() {
  let id = null, from = 0, t = 0; const count = () => { session = true; write('cmp_hub_plays', addPlay(plays(read('cmp_beta_together_' + charId(), {}).events), id)); };
  new MutationObserver(() => { const now = IN.find(([c]) => document.body.classList.contains(c))?.[1] || null; if (now === id) return; clearTimeout(t); if (id && Date.now() - from > 1e4) count(); id = now; from = Date.now(); if (id) t = setTimeout(count, 1e4); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

function install() {
  if (!document.querySelector('#gplay')) return setTimeout(install, 300);
  build(); upgradeButton(); watch();
  // The badge opens this menu instead of the small one; the small one stays as the way games are started.
  document.addEventListener('click', e => {
    if (!e.target.closest?.('#gplay')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (fly.on) closed();   // tapped again while they were still on their way: straight back in
    hub.classList.contains('on') ? closeMenu() : openMenu(e.detail === 0);
  }, true);
  btn.addEventListener('pointerdown', () => { load(); }, { passive: true });
  addEventListener('pointerdown', () => { touched = performance.now(); }, { capture: true, passive: true }); setInterval(ahead, 2500);
  setInterval(refreshDot, 4000);
  // the scene changed while the menu is open: it changes with it
  new MutationObserver(() => { if (hub.classList.contains('on') && show.to && sceneDark() !== isDark) setDark(sceneDark()); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tone'] });
  try { localStorage.removeItem('cmp_beta_hub'); } catch { }   // V6.12.2 kept picks and a look of its own here
  // fetched ahead once the app has been quiet for a while, so the first opening is instant
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 500)))(() => { load(); }), 15e3);
  window.__hub = { open: openMenu, close: closeMenu, step, get power() { return power; }, get state() { return { open: open.v, pos: pos.v, dark: dark.v, world: !!world, games: G }; }, stop() { cancelAnimationFrame(raf); } };
}
if (typeof document !== 'undefined') document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', install) : install();
