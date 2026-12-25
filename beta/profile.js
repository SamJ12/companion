// V6.18.0 Cover Story: the relationship page. She is on the cover, everything else lies straight on the page, without boxes.
//
// How it is built:
// - The engine asks show() each time it would draw its own profile. If anything goes wrong here, show() returns false and the
//   engine draws the old page as before (its parts are still in the page, only hidden).
// - All numbers come from the engine's own data (window.__profileData in start.js). Nothing is kept twice.
// - Swiping to another character uses the engine's own way: only her data changes. Her model and her room load when you leave.
// - Built once. A new visit only changes what is different. While the page is closed nothing runs.
// - The page covers her completely, so she rests underneath (avatar.paused) as soon as she isn't talking or in the middle of something.
// - Her pictures: the cover is taken once a day in a quiet moment on the main screen, as before (hero-keep.js). The two further down are
//   taken once a week, here, while the page covers her and your finger is off the screen: taking one stops everything for a moment,
//   and here nothing moves that could stop. All are kept in the database and need no work while you look at them.
// - The objects are prepared pictures, filled by moving a window over them. A real 3D one exists only while you look at it up close.
import { POSES, solve, poseOfDay, nextPose } from './cover-poses.js?v=6180';

const HERE = new URL('./', import.meta.url).href, WEEK = 7 * 864e5;
const today = () => new Date().toISOString().slice(0, 10);   // the engine's day key
const $ = s => root.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let root = null, sheet = null, d = null, line = 0, drawn = {};

/* ---------- her pictures ---------- */
const SLOTS = { cover: 'cover1_', dare: 'cdare1_', feel: 'cfeel1_' };
const mem = () => window.__betaMem || (window.__betaMem = new Map()), parsed = new Map();
function kept(key) {
  const t = mem().get(key), p = parsed.get(key); if (typeof t !== 'string') return null; if (p?.t === t) return p.r;
  let r = null; try { r = JSON.parse(t); } catch { } parsed.set(key, { t, r }); return r?.img ? r : null;
}
// which picture of hers is missing or old? One name, or null
export function due(id, now = today(), get = kept) {
  if (get(SLOTS.cover + id)?.day !== now) return 'cover';
  return ['dare', 'feel'].find(s => { const r = get(SLOTS[s] + id); return !r || Date.parse(now) - Date.parse(r.day) >= WEEK; }) || null;
}
const frame = { top: .36, low: -.1, edges: (w, h) => [[0, 0, w * .035, 0], [w, 0, w * .965, 0], [0, 0, 0, h * .03], [0, h, 0, h * .9]] };
const here = x => { const a = window.__av; return x.loaded === x.id && !x.switching && a?.vrm && a.texOK && !a.ctxLost && !window.__redRoom?.on ? a : null; };   // no pictures in the red room: its light would be in them
function shoot(slot, pose) {
  const x = window.__profileData?.(), a = x && here(x); if (!a) return false;
  pose ||= slot === 'dare' ? 'point' : slot === 'feel' ? 'think' : poseOfDay(x.id, today());
  let img = null; a.shotFrame = frame;
  try { img = a.posedShot(solve(a, POSES[pose]), 900, 900, POSES[pose].face, x.color); } catch (e) { console.warn('her picture', e); } finally { a.shotFrame = null; }
  if (!img) return false;
  const k = SLOTS[slot] + x.id, t = JSON.stringify({ day: today(), pose, img }); mem().set(k, t); window.__heroKeep?.(k, t);
  if (root && open && d?.id === x.id) pictures(); return true;
}
const forget = id => { for (const p of [...Object.values(SLOTS), 'hero5_']) { const r = kept(p + id); if (r) mem().set(p + id, JSON.stringify({ ...r, day: '2000-01-01' })); } };   // she got a new model: every picture is out of date
// the newest there is: her cover, the picture from before this version, or her small one from Cast
function cover(id) { const c = kept(SLOTS.cover + id); if (c) return { img: c.img, at: POSES[c.pose]?.at ?? .5, kind: '' }; const h = kept('hero5_' + id); return h ? { img: h.img, at: .5, kind: 'old' } : d.thumb ? { img: d.thumb, at: .5, kind: 'small' } : null; }
function picture(el, src, then) {
  if (el.__src === src) return; el.__src = src; if (!src) { el.classList.remove('in'); el.removeAttribute('src'); return; }
  el.classList.remove('in'); const n = new Image(); n.src = src;
  (n.decode ? n.decode().catch(() => { }) : Promise.resolve()).then(() => { if (el.__src !== src) return; then?.(); el.src = src; el.classList.add('in'); });
}
function pictures() {
  const c = cover(d.id), her = $('#pf-her'); picture(her, c?.img || '', () => { her.className = 'pf-her ' + c.kind; her.style.setProperty('--at', c.at); });
  for (const s of ['dare', 'feel']) { const r = kept(SLOTS[s] + d.id); $('#pf-' + s).classList.toggle('solo', !r); picture($(`#pf-${s}>img`), r?.img || ''); }
}

/* ---------- what she says on the cover: from how things stand between you, no AI needed ---------- */
export function lines(x) {
  const r = x.bond.rel, L = [];
  if (r.trust < 30) L.push("I'm still a little mad at you.");
  if (x.ready) L.push("Something's in the air today.");
  if (x.quest && !x.quest.done) L.push('Did you see my challenge?'); if (x.quest?.done) L.push('You actually did it!');
  if (r.streak > 2) L.push(`${r.streak} days in a row. I noticed.`);
  if (r.nickname) L.push(`Hey, ${r.nickname}.`);
  return L.concat(x.bond.stage < 3 ? ['Oh, hi.', 'We should talk more.'] : ['Took you long enough!', 'So, what did I miss?', 'I have an idea.', 'Tell me everything.']);
}

/* ---------- the page ---------- */
const CSS = `
@font-face{font-family:Caveat;src:url(${HERE}fonts/caveat-500.woff2) format('woff2');font-weight:500;font-display:swap}
#sh-bond.pf{--pbg:#08070b;--pline:rgba(255,255,255,.17);background:var(--pbg)!important}
[data-tone=light] #sh-bond.pf{--pbg:#f6f4f8;--pline:rgba(20,14,30,.13)}
#sh-bond.pf .sbody{padding:0 0 calc(var(--sb) + 112px);gap:0;-webkit-mask-image:none;mask-image:none}
#sh-bond.pf .sbody>:not(#pf){display:none!important}
#sh-bond.pf .x{top:calc(var(--st) + 12px);right:14px;width:40px;height:40px;background:rgba(10,6,14,.42);color:#fff}
#pf{--friend:#4ba3ff;--crew:#ffb01f;--romance:#ff4d6d;color:var(--ink);letter-spacing:-.01em;overflow:clip;flex:none}
#pf button{color:inherit;text-align:inherit}#pf .pf-says{color:#17151c;text-align:left}#pf :is(h1,h2,h3,p,dl,dd){margin:0;padding:0}#pf h2{font-size:32px;line-height:1.06;font-weight:700;letter-spacing:-.05em;text-wrap:balance}
[data-tone=light] #pf{--friend:#1677e6;--crew:#d97a00;--romance:#e02249}
.pf-top{position:relative;height:calc(var(--st) + 612px)}
.pf-glow{position:absolute;inset:0;background:radial-gradient(95% 62% at 50% 36%,color-mix(in srgb,var(--her) 88%,#fff 4%),color-mix(in srgb,var(--her) 46%,#1a0c1c) 52%,transparent 100%)}
[data-tone=light] .pf-glow{background:radial-gradient(95% 62% at 50% 36%,color-mix(in srgb,var(--her) 82%,#fff),color-mix(in srgb,var(--her) 48%,#fff) 56%,transparent 100%)}
.pf-num{position:absolute;right:-6px;top:calc(var(--st) + 2px);line-height:.78;font-weight:700;font-size:clamp(350px,102vw,430px);letter-spacing:-.07em;padding:24px 22px 24px 0;color:transparent;background:linear-gradient(#fff 22%,color-mix(in srgb,var(--her) 60%,#fff) 92%);-webkit-background-clip:text;background-clip:text}
.pf-num.two{font-size:clamp(250px,72vw,310px)}
.pf-her{position:absolute;left:calc(50% - 24px - var(--at,.5)*524px);top:calc(var(--st) + 42px);width:524px;height:524px;max-width:none;opacity:0;-webkit-mask-image:linear-gradient(#000 70%,transparent 94%);mask-image:linear-gradient(#000 70%,transparent 94%);transition:opacity .45s ease;-webkit-touch-callout:none}
.pf-her.old{left:-46px;width:430px;height:auto}.pf-her.small{left:-30px;width:400px;height:520px;object-fit:cover;-webkit-mask-image:radial-gradient(48% 50% at 48% 48%,#000 40%,transparent 98%);mask-image:radial-gradient(48% 50% at 48% 48%,#000 40%,transparent 98%)}
.pf-her.in{opacity:1}
.pf-fade{position:absolute;inset:auto 0 0;height:300px;background:linear-gradient(transparent,var(--pbg) 74%);pointer-events:none}
.pf-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.pf-says{position:absolute;right:16px;top:calc(var(--st) + 342px);max-width:156px;padding:12px 16px;border-radius:22px 22px 22px 5px;background:#fff;color:#17151c;font-size:16px;font-weight:600;line-height:1.25;letter-spacing:-.02em;box-shadow:0 14px 30px -8px rgba(0,0,0,.45)}
.pf-plate{position:absolute;inset:auto 24px 6px}.pf-who{display:flex;align-items:center}.pf-who p{flex:1;font-size:17px;opacity:.88}
.pf-who button{width:44px;height:48px;display:grid;place-items:center;margin-right:-6px}.pf-who svg{width:26px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#pf h1{font-size:clamp(38px,12.4vw,56px);line-height:1;font-weight:700;letter-spacing:-.06em;text-wrap:balance}#pf h1.long{font-size:clamp(30px,9.4vw,42px)}
.pf-xp{display:block;width:100%;padding:16px 0 8px}.pf-xp i{display:block;height:4px;border-radius:2px;background:var(--pline);overflow:hidden}.pf-xp i::after{content:"";display:block;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--her),color-mix(in srgb,var(--her) 25%,#fff));transform-origin:0 0;transform:scaleX(var(--v,0));transition:transform .9s cubic-bezier(.2,.9,.2,1)}
[data-tone=light] .pf-xp i::after{background:var(--her)}.pf-xp span{display:block;margin-top:9px;font-size:14px;color:var(--dim)}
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
#pf-dare{--x:78%;--g:var(--her);margin-top:96px}#pf-dare>img{right:-190px}#pf-dare>div{width:min(43%,230px)}#pf-dare h2{font-size:28px;overflow-wrap:anywhere}#pf-dare p{margin-bottom:8px;opacity:.85}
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
#sh-bond.pf .sbody>#pf{transition:opacity .24s ease,transform .45s cubic-bezier(.22,1,.36,1)}
#sh-bond.pf .sbody.swapout>#pf{opacity:0!important;transform:translateX(calc(var(--dir,1)*-34px))!important}#sh-bond.pf .sbody.swapin>#pf{opacity:0!important;transform:translateX(calc(var(--dir,1)*34px))!important;transition:none!important}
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
@media(prefers-reduced-motion:reduce){#pf *,#pfo *{transition:none!important}}`;

const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function build() {
  sheet = document.querySelector('#sh-bond'); const body = sheet.querySelector('.sbody');
  const st = document.createElement('style'); st.id = 'pf-css'; st.textContent = CSS; document.head.append(st);
  root = document.createElement('div'); root.id = 'pf';
  root.innerHTML = `<div class="pf-top"><div class="pf-glow"></div><div class="pf-num" aria-hidden="true"></div><img class="pf-her" id="pf-her" alt="" draggable="false"><div class="pf-fade"></div>
<button class="pf-says" type="button"></button><div class="pf-plate"><div class="pf-who"><p></p><button type="button" data-go="-1" aria-label="Previous character">${ARROW('M15 6l-6 6 6 6')}</button><button type="button" data-go="1" aria-label="Next character">${ARROW('M9 6l6 6-6 6')}</button></div><h1></h1><button type="button" class="pf-xp" data-page="road"><i></i><span></span></button></div><div class="pf-flash"></div></div>
<div class="pf-ways"></div>
<section class="pf-scene" id="pf-dare"><img alt="" draggable="false"><div><p></p><h2></h2><button type="button" class="pf-go" data-talk>Tell her</button><div class="pf-won">+6</div></div></section>
<button type="button" class="pf-shots"><span><h2>Moments</h2><em></em></span><span class="pf-fan"></span><span class="pf-none">Your first moment is still ahead. The big ones get kept here, with a picture of her and what she said.</span></button>
<section class="pf-scene" id="pf-feel"><img alt="" draggable="false"><div><h2>How she feels</h2><dl></dl></div></section>
<section class="pf-text"><p></p><ul></ul></section>
<button type="button" class="pf-diary" data-page="thoughts"><b data-noi18n></b><span></span></button>
<section class="pf-end"><b></b><p></p><span></span></section>
<div class="pf-foot"><button type="button" data-page="thoughts">Her diary and what she remembers</button><button type="button" data-page="road">Your road</button></div>`;
  body.prepend(root); $('.pf-foot').append(document.querySelector('#resetbrain'));   // the same button as before, with everything it does
  root.addEventListener('click', tap); for (const n of ['scroll', 'touchstart', 'touchmove', 'touchend']) body.addEventListener(n, () => { moved = Date.now(); }, { passive: true }); touch($('.pf-top'));
  new MutationObserver(() => opened(sheet.classList.contains('open'))).observe(sheet, { attributes: true, attributeFilter: ['class'] });
}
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
  const b = d.bond, r = b.rel, l = b.level, top = l >= d.levels, pr = b.progress, W = d.ways.map(way), title = d.titles[b.stage - 1] || '';
  root.style.setProperty('--her', d.color); d.ready = W.some(w => w.ready);
  put('.pf-num', String(l)); $('.pf-num').classList.toggle('two', l > 9); put('.pf-who p', `You & ${d.name}`); put('#pf h1', title); $('h1').classList.toggle('long', title.length > 13);
  put('.pf-xp span', top ? 'Max level' : `Level ${l}, ${Math.max(0, Math.ceil(pr.need - pr.cur))} XP to the next one`);
  const L = lines(d); put('.pf-says', L[line % L.length]); for (const a of root.querySelectorAll('[data-go]')) a.style.visibility = d.others > 1 ? '' : 'hidden';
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
  pictures();
  // fills up in front of you, each time
  const fill = on => { $('.pf-xp i').style.setProperty('--v', on ? (top ? 1 : pr.frac) : 0); W.forEach((x, i) => $('.pf-ways').children[i].firstChild.style.setProperty('--f', on ? height(x.k, x.v) : 1 - SPAN[x.k][1])); };
  if (calm.matches) return fill(true); root.classList.add('still'); fill(false); requestAnimationFrame(() => requestAnimationFrame(() => { root.classList.remove('still'); fill(true); }));
}

/* ---------- opening, closing, resting ---------- */
let open = false, rests = false, timer = 0, moved = 0, missing = 0, tries = 0;
function complete() {   // the pictures that are missing or old, one by one, only while nothing is moving
  clearTimeout(missing); if (!open || tries > 5) return; const x = window.__profileData(), s = here(x) && due(x.id); if (!s) return;
  if (Date.now() - moved > 900 && !raf && !document.hidden && !busy) { tries++; shoot(s); } missing = setTimeout(complete, 450);
}
function rest() {   // she can't be seen: she holds still, but never in the middle of a word or a movement
  clearTimeout(timer); if (!open) return; const a = window.__av;
  if (a && !rests && !a.paused && !a.performing && !(a.talking > .05) && !(a.talkTarget > 0)) { a.paused = true; rests = true; }
  if (!rests) timer = setTimeout(rest, 700);
}
function opened(on) {
  on &&= sheet.classList.contains('pf'); if (on === open) return; open = on; clearTimeout(timer);
  if (on) { sheet.querySelector('.sbody').scrollTop = 0; timer = setTimeout(rest, 700); tries = 0; clearTimeout(missing); missing = setTimeout(complete, 1500); }
  else { clearTimeout(missing); close(); if (rests) { rests = false; if (window.__av) window.__av.paused = false; } }
}
export function show() {
  try { if (!root) build(); d = window.__profileData(); render(); sheet.classList.add('pf'); if (sheet.classList.contains('open')) opened(true); return true; }
  catch (e) { console.warn('new profile, the old one takes over', e); try { drawn = {}; sheet?.classList.remove('pf'); document.querySelector('#sh-bond .sbody').append(document.querySelector('#resetbrain')); if (rests) { rests = false; window.__av.paused = false; } } catch { } return false; }
}

/* ---------- touch ---------- */
let swiped = 0;
const flip = dir => { sheet.style.setProperty('--dir', dir); line = 0; document.querySelector(dir < 0 ? '#hprev' : '#hnext').click(); };   // the engine's own flip
function touch(el) {
  let x = null, y = 0;
  el.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (x == null) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = Date.now(); if (d.others > 1) flip(dx < 0 ? 1 : -1); } }, { passive: true });
}
let busy = false;
function again() {   // tap her: a new picture in the next pose. Only the character who is really here can pose
  line++; const L = lines(d); put('.pf-says', L[line % L.length]); if (busy || !here(d)) return; busy = true;
  if (!calm.matches) $('.pf-flash').animate([{ opacity: 0 }, { opacity: .85, offset: .3 }, { opacity: 0 }], { duration: 620, easing: 'ease-out' });
  setTimeout(() => { try { shoot('cover', nextPose(kept(SLOTS.cover + d.id)?.pose)); } finally { busy = false; } }, 140);
}
function talk(hint) {   // back to her, with the keyboard open and the words in the message field
  close(); document.querySelector('nav [data-t="type"]')?.click(); const m = document.querySelector('#msg'); if (!m || !hint) return;
  const was = m.placeholder; m.placeholder = hint; m.addEventListener('blur', () => { if (m.placeholder === hint) m.placeholder = was; }, { once: true });
}
function tap(e) {
  if (Date.now() - swiped < 400) return; if (e.target.closest('.pf-top') && !e.target.closest('.pf-plate')) return again();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) flip(+b.dataset.go); else if (b.dataset.page) document.querySelector(b.dataset.page === 'road' ? '#broadgo' : '#bthoughts').click();
  else if (b.dataset.way) look(b.dataset.way); else if ('talk' in b.dataset) talk(d.quest?.text); else if (b.classList.contains('pf-shots') && shots().length) album();
}

/* ---------- up close: one way with its real 3D object, or your moments ---------- */
let over = null, world = null, raf = 0, visit = 0; const spin = { rx: 0, ry: 0, vx: 0, vy: 0, fill: 0, to: 0, t: 0, last: 0, hold: null };
const CROSS = '<button type="button" class="pfo-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
function layer(inner, color) {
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
  layer(`<span class="pfo-still pf-obj" style="--f:${height(k, w.v)}">${object(k)}</span><p>${esc(P.name)}</p><h2>${esc(P.tiers[w.t - 1])}</h2><div class="pfo-steps">${P.tiers.slice(1).map((n, i) => `<div class="${i < w.t - 1 ? 'on' : ''}"><i style="--w:${Math.round(Math.max(0, Math.min(1, w.v - i)) * 100)}%"></i>${esc(n)}</div>`).join('')}</div><div class="pfo-next"><div><strong>${w.next ? esc(w.next.name) : 'All the way'}</strong><span>${!w.next ? 'As close as it gets.' : w.ready ? 'She is ready. It happens when the moment is right.' : `${esc(w.next.hint)}. ${w.left} points left.`}</span></div><button type="button" class="pf-go" data-talk>Talk to her</button></div>`, HEX[k]);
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
  layer(`<div class="pfo-roll">${shots().map(m => print(m, '', `<span class="pfo-cap"><b${said(m) === m.quote ? ' data-noi18n' : ''}>${esc(said(m))}</b><small>${esc(m.name)} · ${when(m.t)}</small></span>`)).join('')}</div>`, '#7b62d8');
}

if (typeof window !== 'undefined') window.__profile = { show, due, shoot, forget };
