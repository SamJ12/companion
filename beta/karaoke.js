// Karaoke: a duet with her, on any song she has learned (singing.js). She sings a verse in her own voice, then it's yours:
// the music runs on, she holds the microphone out to you and the words fill as they should be sung. The chorus is for both.
//
// Two tracks play on one clock, so "your part" is simply her track turned down. Nothing listens yet: the phone's microphone
// stays off. When it is switched on one day, `turn` events (see `hooks`) say exactly when you sing and which line it is.
//
// karaoke-score.js: words -> lines -> verses -> turns.  karaoke-mic.js: the microphone in her hand.  Here: screen and show.
import { duet, partAt, lineAt, countIn, LEAST, space, toLeft } from './karaoke-score.js?v=61334';
import { correct } from './karaoke-lyrics.js?v=61334';
import { createMic } from './karaoke-mic.js?v=61326';
import { createLanding } from './karaoke-landing.js?v=61327';
import { createSign } from './karaoke-sign.js?v=61325';
import { createCamera, MODES } from './karaoke-camera.js?v=6160';
import { add as addDuet, listen, tally } from './karaoke-mind.js?v=61331';

const $ = (r, s) => r.querySelector(s), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mm = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') || { matches: false }, EASE = 'cubic-bezier(.2,.9,.25,1)', UI = '-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif';
const buzz = n => { try { navigator.vibrate?.(n); } catch { } }, mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const X_ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg>';
const CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.500" y="6.500" width="13" height="11" rx="3"/><path d="M15.500 11l4.700-2.900a.8.8 0 0 1 1.300.7v6.400a.8.8 0 0 1-1.300.7l-4.700-2.900"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>';

const CSS = `
body.kara-on :is(#caption,#chips){opacity:0!important;pointer-events:none!important}
#kara{position:fixed;inset:0;z-index:7;overflow:hidden;visibility:hidden;opacity:0;pointer-events:none;color:#fff;font:400 15px/1.35 ${UI};letter-spacing:-.011em;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity .45s ease,visibility 0s .45s;--her:#ffd7e6;--deep:#c2407a}
#kara.on{visibility:visible;opacity:1;pointer-events:auto;transition:opacity .45s ease}
#kara button{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;margin:0;touch-action:manipulation;cursor:pointer}#kara button:focus-visible,#kara input:focus-visible{outline:2px solid #fff;outline-offset:3px}
#kara .k-floor{position:absolute;inset:auto 0 0;height:66%;pointer-events:none;background:linear-gradient(180deg,rgba(7,6,12,0),rgba(7,6,12,.5) 26%,rgba(7,6,12,.88) 52%,rgba(7,6,12,.97))}
#kara .k-light{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .9s ease}#kara[data-w=her] .k-light.h,#kara[data-w=you] .k-light.y,#kara[data-w=both] .k-light{opacity:1}
#kara .k-light.h{background:radial-gradient(80% 46% at 24% 24%,color-mix(in srgb,var(--deep) 20%,transparent),transparent 74%)}#kara .k-light.y{background:radial-gradient(90% 34% at 78% 100%,rgba(255,255,255,.2),transparent 72%)}
#kara .k-bar{position:absolute;left:16px;right:16px;top:calc(var(--st,0px) + 10px);height:44px;display:grid;grid-template-columns:44px 1fr 44px;gap:14px;align-items:center;z-index:4}
#kara .k-c{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.13);display:grid;place-items:center;transition:scale .4s cubic-bezier(.3,1.4,.4,1),opacity .3s}#kara .k-c:active{scale:.9}#kara .k-c svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
#kara .k-way{display:flex;gap:4px;height:6px;opacity:0;transition:opacity .4s}#kara[data-m=play] .k-way{opacity:1}#kara .k-way i{position:relative;flex:1 1 0;min-width:5px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden}#kara .k-way b{position:absolute;inset:0;border-radius:3px;transform:scaleX(var(--p,0));transform-origin:0 50%;background:#fff}#kara .k-way .her b{background:var(--her)}#kara .k-way .both b{background:linear-gradient(90deg,var(--her),#fff)}
#kara:not([data-m=play]) .k-hold{opacity:0;pointer-events:none}
/* the words */
#kara .k-ly{position:absolute;left:0;right:0;bottom:0;height:47%;overflow:hidden;opacity:0;transition:opacity .4s;pointer-events:none;-webkit-mask:linear-gradient(180deg,transparent 0,#000 15%,#000 72%,transparent 97%);mask:linear-gradient(180deg,transparent 0,#000 15%,#000 72%,transparent 97%)}#kara[data-m=play] .k-ly{opacity:1}
#kara .k-in{position:absolute;left:24px;right:24px;top:0;max-width:600px;margin:0 auto;will-change:transform}
#kara .k-l{font-size:var(--fs,29px);line-height:1.16;font-weight:700;letter-spacing:-.028em;padding:7px 0;text-wrap:balance;overflow-wrap:anywhere;color:#fff;opacity:.36;transform:scale(.86);transition:opacity .45s ease,transform .6s ${EASE}}
#kara .her{text-align:left;transform-origin:0 50%}#kara .you{text-align:right;transform-origin:100% 50%}#kara .both{text-align:center;transform-origin:50% 50%}
#kara .k-l.her{padding-right:12%}#kara .k-l.you{padding-left:12%}#kara .k-l.was{opacity:.16}#kara .k-l.now{opacity:1;transform:none}
#kara .k-l span{display:inline-block;transition:transform .35s ${EASE}}#kara .k-l.her{color:var(--her)}
#kara .k-l.now span{--a:#fff;color:transparent;background:linear-gradient(90deg,var(--a) calc(var(--p,0)*112% - 12%),color-mix(in srgb,var(--a) 38%,transparent) calc(var(--p,0)*112%));-webkit-background-clip:text;background-clip:text;padding:.08em .02em .12em;margin:-.08em -.02em -.12em}#kara .k-l.now.her span{--a:var(--her)}
#kara .k-l.rtl{letter-spacing:0}#kara .k-l.rtl.her{text-align:left}#kara .k-l.rtl.you{text-align:right}#kara .k-l.now.rtl span{background-image:linear-gradient(270deg,var(--a) calc(var(--p,0)*112% - 12%),color-mix(in srgb,var(--a) 38%,transparent) calc(var(--p,0)*112%))}
#kara .k-l.now span.up{transform:translateY(-2.5px) scale(1.035)}
#kara .k-who{display:block;margin:20px 0 1px;font-size:13.5px;line-height:18px;font-weight:600;letter-spacing:-.01em;color:#b9b6c4;transition:opacity .4s}#kara .k-in>.k-who:first-child{margin-top:0}#kara .k-who.was{opacity:.25}
/* only the music: before the first word and after the last */
#kara .k-floor{transition:opacity .9s ease}#kara[data-m=play]:not([data-s=sing]) :is(.k-ly,.k-turn,.k-way){opacity:0}#kara[data-m=play][data-s=in] .k-floor{opacity:.3}
/* the closing credits */
#kara .k-cred{position:absolute;left:24px;right:24px;bottom:calc(env(safe-area-inset-bottom,0px) + 15%);height:32%;pointer-events:none;text-align:center;z-index:2;opacity:0;transition:opacity .5s}#kara[data-m=play][data-s=out] .k-cred{opacity:1}
#kara .k-cred div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px}#kara .k-cred p{margin:0;font-size:17px;line-height:1.3;font-weight:500;color:#d6d1e0;letter-spacing:-.01em}
#kara .k-cred b{display:block;max-width:12.5em;font:italic 900 clamp(34px,10.6vw,48px)/.98 Cover-bodo,"Bodoni 72",Didot,serif;letter-spacing:-.03em;text-wrap:balance;overflow-wrap:anywhere;padding:.04em .1em .14em;background:linear-gradient(100deg,#fff 30%,var(--her));-webkit-background-clip:text;background-clip:text;color:transparent}#kara .k-cred b.long{font-size:clamp(25px,7.4vw,34px)}
#kara .k-cred div>*{opacity:0;transform:translateY(18px);filter:blur(9px);transition:opacity .55s ease,transform .7s ease,filter .55s ease}#kara .k-cred .on>*{opacity:1;transform:none;filter:none;transition:opacity 1.1s ease,transform 1.5s cubic-bezier(.16,.8,.2,1),filter 1.1s ease;transition-delay:calc(var(--i)*.17s)}#kara .k-cred .off>*{transform:translateY(-12px)}
/* whose turn it is */
#kara .k-turn{position:absolute;left:50%;bottom:calc(47% + 2px);transform:translateX(-50%);height:40px;padding:0 17px 0 13px;border-radius:20px;display:flex;align-items:center;gap:8px;white-space:nowrap;font-size:16px;font-weight:600;letter-spacing:-.015em;background:rgba(20,17,28,.78);box-shadow:inset 0 0 0 .75px rgba(255,255,255,.16);opacity:0;transition:opacity .35s,background .3s;z-index:3}#kara[data-m=play] .k-turn.on{opacity:1}
#kara .k-turn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}#kara .k-turn.you{background:#fff;color:#0c0a12;box-shadow:none}#kara .k-turn.both{background:linear-gradient(90deg,var(--her),#fff);color:#0c0a12;box-shadow:none}
#kara .k-turn span{display:block}#kara .k-dots{display:none;gap:6px;margin-left:3px}#kara .k-turn.soon .k-dots{display:flex}#kara .k-dots i{width:9px;height:9px;border-radius:50%;background:currentColor;opacity:.25;transition:opacity .12s,scale .3s cubic-bezier(.3,1.8,.4,1)}#kara .k-dots i.on{opacity:1;scale:1.18}
/* panels: before, paused, after */
#kara .k-pan{position:absolute;left:20px;right:20px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);max-width:440px;margin:0 auto;opacity:0;visibility:hidden;transform:translateY(22px);transition:opacity .3s,transform .55s ${EASE},visibility 0s .3s;z-index:3}
#kara[data-m=lobby] .k-lobby,#kara[data-m=pause] .k-paused,#kara[data-m=end] .k-end{opacity:1;visibility:visible;transform:none;transition:opacity .4s .08s,transform .65s ${EASE} .08s}
#kara .k-pan h2{margin:0;font-size:31px;line-height:1.1;font-weight:600;letter-spacing:-.035em;text-wrap:balance;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;padding-bottom:2px}#kara .k-pan>p{margin:7px 0 18px;font-size:15px;line-height:1.4;color:#c4c1cf;text-wrap:pretty}
#kara .k-set{border-radius:24px;background:rgba(255,255,255,.1);padding:2px 16px;margin-bottom:14px}#kara .k-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px;font-size:15.5px;width:100%;text-align:left}#kara .k-row+.k-row{box-shadow:0 -.5px rgba(255,255,255,.18)}#kara .k-row em{font-style:normal;color:#c4c1cf}
#kara .k-seg{position:relative;display:grid;grid-template-columns:1fr 1fr;height:38px;border-radius:19px;background:rgba(255,255,255,.12);flex:none;width:178px}#kara .k-seg::before{content:"";position:absolute;left:3px;top:3px;bottom:3px;width:calc(50% - 3px);border-radius:16px;background:rgba(255,255,255,.2);transition:transform .45s cubic-bezier(.3,1.25,.4,1)}#kara .k-seg[data-v="1"]::before{transform:translateX(100%)}#kara .k-seg button{position:relative;font-size:14.5px;font-weight:500;color:#bfbcc9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 8px}#kara .k-seg [aria-pressed=true]{color:#fff}
#kara .k-cta{display:block;width:100%;height:56px;border-radius:28px;background:#fff;color:#0c0a12;font-size:17px;font-weight:600;transition:scale .45s cubic-bezier(.3,1.4,.4,1),opacity .3s}#kara .k-cta:active{scale:.97}#kara .k-cta:disabled{opacity:.35}
#kara .k-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}#kara .k-two button{height:52px;border-radius:26px;background:rgba(255,255,255,.14);font-size:16px;font-weight:600;transition:scale .4s cubic-bezier(.3,1.4,.4,1)}#kara .k-two button:active{scale:.96}
#kara .k-say{min-height:22px;font-size:16.5px!important;color:#fff!important}
#kara .k-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:20px;background:rgba(255,255,255,.1);padding:11px 0 12px;margin:0 0 14px;text-align:center;font-size:13.5px;color:#b9b6c4}#kara .k-sum div+div{box-shadow:-.5px 0 rgba(255,255,255,.18)}#kara .k-sum b{display:block;font-size:22px;line-height:1.2;font-weight:600;color:#fff;font-variant-numeric:tabular-nums}
/* too shy: the whole song is hers, so nothing says whose turn it is */
#kara .k-seg[data-k=first]{grid-template-columns:repeat(3,minmax(0,1fr));width:auto;flex:0 1 226px;min-width:0}#kara .k-seg[data-k=first]::before{width:calc((100% - 6px)/3)}#kara .k-seg[data-k=first][data-v="2"]::before{transform:translateX(200%)}#kara .k-seg[data-k=first] button{padding:0 5px}#kara .k-row>span:first-child{white-space:nowrap}
#kara.shy :is(.k-turn,.k-sum,.k-help,.k-vs>button){display:none}#kara.shy .k-who{height:0;margin:18px 0 0;visibility:hidden}#kara.shy .k-in>.k-who:first-child{margin:0}#kara.shy .k-l.her{text-align:center;transform-origin:50% 50%;padding-right:0}
/* too shy: the button for the cameras, under pause, and the name of the one you're on */
#kara .k-cam{position:absolute;right:16px;top:calc(var(--st,0px) + 64px);z-index:4;opacity:0;visibility:hidden;scale:.6;transition:opacity .35s,scale .55s cubic-bezier(.3,1.4,.4,1),visibility 0s .35s}#kara .k-cam svg{width:22px;height:22px;transition:rotate .6s cubic-bezier(.3,1.5,.4,1)}
#kara.shy[data-m=play]:is([data-s=sing],[data-s=out]) .k-cam{opacity:1;visibility:visible;scale:1;transition:opacity .45s,scale .55s cubic-bezier(.3,1.4,.4,1)}#kara.shy[data-m=play] .k-cam:active{scale:.88}
#kara .k-camname{position:absolute;right:70px;top:calc(var(--st,0px) + 64px);height:44px;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:5px;z-index:4;pointer-events:none;font-size:15px;line-height:18px;font-weight:600;letter-spacing:-.015em;text-shadow:0 1px 10px rgba(0,0,0,.45);opacity:0;transform:translateX(10px);transition:opacity .4s,transform .5s ${EASE}}#kara.shy[data-m=play] .k-camname.on{opacity:1;transform:none;transition:opacity .2s,transform .5s ${EASE}}
#kara .k-camname div{display:flex;gap:4px}#kara .k-camname i{width:5px;height:5px;border-radius:3px;background:#fff;opacity:.32;transition:opacity .25s,width .4s ${EASE}}#kara .k-camname i.on{opacity:1;width:14px}
/* the words, to look at and to correct */
#kara .k-book{position:absolute;inset:0;background:#0f0d16;opacity:0;visibility:hidden;transform:translateY(30px);transition:opacity .25s,transform .5s ${EASE},visibility 0s .3s;z-index:6;display:flex;flex-direction:column}#kara.book .k-book{opacity:1;visibility:visible;transform:none;transition:opacity .25s,transform .5s ${EASE}}
#kara .k-book .k-top{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;padding:calc(var(--st,0px) + 10px) 16px 10px;font-size:17px;font-weight:600}#kara .k-page{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 20px calc(env(safe-area-inset-bottom,0px) + 28px);max-width:480px;width:100%;box-sizing:border-box;margin:0 auto}#kara .k-page>p{margin:0 0 6px;font-size:14.5px;line-height:1.45;color:#b9b6c4}
#kara .k-vs{margin-top:18px}#kara .k-vs>button{height:44px;padding:0 15px;border-radius:22px;background:rgba(255,255,255,.12);font-size:14.5px;font-weight:600;transition:background .3s,color .3s}#kara .k-vs[data-w=you]>button{background:#fff;color:#0c0a12}#kara .k-vs[data-w=her]>button{background:var(--her);color:#0c0a12}#kara .k-vs[data-w=both]>button{background:linear-gradient(90deg,var(--her),#fff);color:#0c0a12}
#kara .k-vs input{display:block;width:100%;box-sizing:border-box;height:46px;margin-top:6px;padding:0 14px;border:0;border-radius:14px;background:rgba(255,255,255,.07);color:#fff;font:500 16.5px ${UI};letter-spacing:-.015em;-webkit-user-select:text;user-select:text;outline-offset:-2px!important}
/* one button that puts the lyrics right */
#kara .k-fix{flex:none;padding:10px 20px calc(env(safe-area-inset-bottom,0px) + 14px);background:#0f0d16;box-shadow:0 -.5px rgba(255,255,255,.18)}#kara .k-fix>*{max-width:440px;margin:0 auto}#kara .k-fix p{margin-bottom:9px;text-align:center;font-size:14.5px;line-height:1.4;color:#c4c1cf;text-wrap:balance}#kara .k-fix p:empty{display:none}#kara .k-fix .k-cta{height:52px;border-radius:26px}#kara .k-fix .k-cta.back{background:rgba(255,255,255,.14);color:#fff}#kara .k-fix .k-cta.busy{opacity:.55}
#kara .k-page:focus-within+.k-fix{display:none}#kara .k-vs input.new{background:color-mix(in srgb,var(--her) 20%,transparent)}
#kara .k-load{position:absolute;left:50%;bottom:24%;width:34px;height:34px;margin-left:-17px;border-radius:50%;border:2.5px solid rgba(255,255,255,.22);border-top-color:#fff;opacity:0;pointer-events:none;animation:kspin .9s linear infinite}#kara[data-m=load] .k-load{opacity:1}@keyframes kspin{to{rotate:1turn}}
@media(max-height:660px){#kara .k-ly{height:45%}#kara .k-turn{bottom:calc(45% + 1px);height:36px;font-size:15px}#kara .k-pan h2{font-size:26px}#kara .k-pan>p{margin:5px 0 12px}#kara .k-row{min-height:50px}#kara .k-cta{height:50px}#kara .k-two button{height:46px}}
@media(prefers-reduced-motion:reduce){#kara *{transition-duration:.01s!important}#kara .k-load{animation-duration:2.4s}}
`;
const AFTER = {
  first: ['[happy] Wow, we sound good together. One more?', '[excited] That was so much fun! Again, again!', '[playful] Okay, you were made for this. Another one?'],
  more: ['[happy] Even better this time.', '[playful] I could do this all night with you.', '[excited] That chorus! I got goosebumps.'],
  ever: ['[excited] Our very first duet! I am going to remember this one.', '[happy] So that is what we sound like together. I love it.'],
  fav: ['[affectionate] This one is really ours by now.', '[happy] Our song. It never gets old.'],
  shy: ['[affectionate] That one was just for you.', '[playful] You can hide all you want. Next time you sing with me.', '[happy] I like having you as my audience.', '[playful] Too shy to sing, but I saw you enjoying it.'],
  worn: ['[playful] I will be singing this one in my sleep. Something else next time?', '[amused] That song again! I think it follows us around.'],
};
// "Artist - Song (Official Video)" -> who and what
export const credit = t => { const c = String(t).replace(/\.(mp3|m4a|wav|flac|aac|ogg)$/i, '').replace(/\s*[([][^)\]]*\b(official|lyrics?|video|audio|visuali[sz]er|remaster(ed)?|hd|hq|4k|mv)\b[^)\]]*[)\]]/gi, '').replace(/\s+/g, ' ').trim() || String(t), m = c.match(/^(.{2,60}?)\s[-–—]\s(.{2,})$/); return m ? { by: m[1], name: m[2] } : { by: '', name: c }; };
const nameOf = () => (document.querySelector('#cname')?.textContent || '').trim() || 'Her';
const pace = (name, bpm) => { let v = (bpm || 100) / ({ rumba: 104, hiphop: 97, arms_hiphop: 86 }[name]); while (v > 1.4) v /= 2; while (v < .7) v *= 2; return clamp(v, .82, 1.18); };

// ctx: avatar, voice, db, singer, toast, say, confetti, unlock, quiet, music
export function create(ctx) {
  const A = ctx.avatar, S = ctx.singer, hooks = new Set(); let E = null, mic = null, sign = null, carried = false, land = null, G = null, seq = 0, rounds = 0, prefs = { first: 'her', help: 0, shy: false, cam: 'front' };
  const tellAll = (type, d) => hooks.forEach(f => { try { f({ type, ...d }); } catch (e) { console.warn('Karaoke', e); } });

  function mount() {
    if (E) return; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st); const r = document.createElement('section'); r.id = 'kara'; r.setAttribute('role', 'dialog'); r.setAttribute('aria-label', 'Karaoke'); r.dataset.m = 'load';
    r.innerHTML = `<div class="k-light h"></div><div class="k-light y"></div><div class="k-floor"></div><div class="k-bar"><button class="k-c k-x" aria-label="Back to the songs">${X_}</button><div class="k-way" aria-hidden="true"></div><button class="k-c k-hold" aria-label="Pause">${PAUSE}</button></div>
<button class="k-c k-cam" aria-label="Camera">${CAM}</button><div class="k-camname" role="status"><span></span><div aria-hidden="true">${MODES.map(() => '<i></i>').join('')}</div></div>
<div class="k-cred" aria-hidden="true"><div></div><div></div></div>
<div class="k-load" role="status" aria-label="Loading"></div><div class="k-turn"></div><div class="k-ly" aria-hidden="true"><div class="k-in"></div></div><p class="k-live" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0"></p>
<section class="k-pan k-lobby"><h2></h2><p></p><div class="k-set"><div class="k-row"><span>Who starts</span><div class="k-seg" data-k="first"><button data-v="0"></button><button data-v="1">You</button><button data-v="2">Too shy</button></div></div><div class="k-row k-help"><span>Voice on your parts</span><div class="k-seg" data-k="help" style="width:132px"><button data-v="0">Off</button><button data-v="1">Quiet</button></div></div><button class="k-row" data-a="book"><span>Lyrics and parts</span><em></em></button></div><button class="k-cta" data-a="go">Start singing</button></section>
<section class="k-pan k-paused"><h2>Paused</h2><p></p><button class="k-cta" data-a="on">Keep singing</button><div class="k-two"><button data-a="again">Start over</button><button data-a="songs">Songs</button></div></section>
<section class="k-pan k-end"><h2></h2><p class="k-say"></p><div class="k-sum"></div><button class="k-cta" data-a="again">Sing it again</button><div class="k-two"><button data-a="swap">Swap parts</button><button data-a="songs">Songs</button></div></section>
<section class="k-book" aria-label="Lyrics and parts"><div class="k-top"><button class="k-c" data-a="shut" aria-label="Done">${BACK}</button><span>Lyrics and parts</span><i></i></div><div class="k-page"></div><div class="k-fix"><p role="status"></p><button class="k-cta" data-a="fix">Correct lyrics</button></div></section>`;
    document.body.append(r); E = { r, way: $(r, '.k-way'), box: $(r, '.k-ly'), inn: $(r, '.k-in'), turn: $(r, '.k-turn'), live: $(r, '.k-live'), page: $(r, '.k-page') };
    r.addEventListener('click', e => {
      if (G && mode() === 'play' && G.stage === 'out' && !e.target.closest('button')) return finish();
      const b = e.target.closest('button'); if (!b || !G) return; if (b.classList.contains('k-x')) return void close(); if (b.classList.contains('k-hold')) return pause(); if (b.classList.contains('k-cam')) return nextCam();
      const seg = b.closest('.k-seg'); if (seg) { const v = +b.dataset.v; if (seg.dataset.k === 'first') { prefs.shy = v === 2; if (v < 2) prefs.first = v ? 'you' : 'her'; title(); } else prefs.help = v; keepPrefs(); build(); return; }
      const v = b.closest('.k-vs'); if (v) { const i = +v.dataset.i, now = G.D.parts[i].who, next = { her: 'you', you: 'both', both: 'her' }[now]; (G.o.own.who ||= {})[i] = next; S.change(G.o.k, G.o.own); build(); v.dataset.w = next; b.textContent = label(next); return; }
      ({ go: () => begin(), on: () => resume(), again: () => begin(), swap: () => { if (prefs.shy) { prefs.shy = false; keepPrefs(); title(); build(); return begin(); } prefs.first = prefs.first === 'her' ? 'you' : 'her'; keepPrefs(); if (G.o.own.who) for (const i in G.o.own.who) G.o.own.who[i] = { her: 'you', you: 'her', both: 'both' }[G.o.own.who[i]]; S.change(G.o.k, G.o.own); build(); begin(); }, songs: close, book, shut, fix })[b.dataset.a]?.();
    });
    E.page.addEventListener('change', e => { const i = e.target.dataset?.l; if (i === undefined || !G) return; const text = e.target.value.trim(), was = G.D.lines[i].text; if (!text) { e.target.value = was; return; } if (text === was) return; (G.o.own.lines ||= {})[i] = text; S.change(G.o.k, G.o.own); build(); e.target.classList.remove('new'); fixer(); });
    addEventListener('keydown', e => { if (!G || !E.r.classList.contains('on')) return; if (e.key === 'Escape') { if (E.r.classList.contains('book')) shut(); else if (mode() === 'play') pause(); } if (e.key === 'c' && prefs.shy && mode() === 'play' && ['sing', 'out'].includes(G.stage)) nextCam(); if (e.key === ' ' && !/INPUT|BUTTON/.test(document.activeElement?.tagName)) { e.preventDefault(); mode() === 'play' ? pause() : mode() === 'pause' && resume(); } });
    addEventListener('resize', () => { if (G?.D) measure(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode() === 'play') pause(); });
    try { prefs = { ...prefs, ...JSON.parse(ctx.store?.get('kara_prefs') || '{}') }; } catch { }
  }
  const keepPrefs = () => { try { ctx.store?.set('kara_prefs', JSON.stringify(prefs)); } catch { } };
  const mode = () => E?.r.dataset.m, go = m => { E.r.dataset.m = m; }, label = w => w === 'her' ? `${nameOf()} sings` : w === 'you' ? 'You sing' : 'Together';

  /* ---------- opening a song ---------- */
  async function open(song, look, back) {
    mount(); const me = ++seq; ctx.unlock(); G = { song, look, back, D: null, o: null, beat: 60 / (song.bpm || 100), off: 0 }; E.r.style.setProperty('--her', tint(look[2])); E.r.style.setProperty('--deep', look[0]); go('load'); E.r.dataset.w = ''; E.r.classList.remove('book'); E.r.classList.add('on'); document.body.classList.add('kara-on'); E.turn.className = 'k-turn';
    carried = false; A.setFraming('upper'); A.setLift?.(0, 1); try { mic ||= createMic(A); window.__karaoke = mic; mic.show(look[0]); } catch (e) { console.warn('Karaoke microphone', e); }
    let o; try { const [a, rec] = await Promise.all([S.open(song), ctx.db.get('rh:' + song.uid).catch(() => null)]); if (seq !== me) return; o = a; const an = rec?.an, c = an?.clip; if (an?.bpm) { const bar = 240 / an.bpm; G.beat = 60 / an.bpm; G.off = c?.s > 0 ? ((an.off - c.s) % bar + bar) % bar : an.off || 0; } }
    catch (e) { console.warn('Karaoke', e); if (seq === me) { S.lost(song); close(); } return; }
    if (seq !== me) return; G.o = o; if (!build()) { ctx.toast('I can\'t make out the words of this song, so there is nothing to sing along to.', 5000); return close(); }
    G.P = S.player(o); idle(); go('lobby');
    title();
  }
  // the name of the song behind her, made again when it changes from a duet to her alone
  async function title() { const me = seq, shy = prefs.shy; try { const c = await ctx.plate?.(G.song, `${shy ? 'Sung by' : 'Duet with'} ${nameOf()}`); if (seq === me && c && shy === prefs.shy) { sign ||= createSign(A); await sign.ready(c); } } catch (e) { console.warn('Karaoke title', e); } }
  function tint(c) { return c || '#ffd7e6'; }
  function build() {   // the duet as it is now: who starts, corrected words, changed parts
    const D = duet({ ...G.o.rec, dur: G.o.m.duration }, { first: prefs.first, own: G.o.own }); if (!D) return false; G.D = D; const n = nameOf(), shy = prefs.shy; E.r.classList.toggle('shy', shy);
    D.parts.forEach(p => { p.feel = p.who; if (shy) p.who = 'her'; }); if (shy) D.lines.forEach(l => { l.who = 'her'; });   // she takes every verse; `feel` keeps her dance and the lights changing with the song
    $(E.r, '.k-lobby h2').textContent = G.song.title; const yours = D.parts.filter(p => p.who !== 'her').length; $(E.r, '.k-lobby>p').textContent = shy ? `${n} sings the whole song for you, ${mmss(D.b - D.a + 6)}. Just enjoy it. It doesn't count as a duet.` : `${D.parts.length} verses in ${mmss(D.b - D.a + 6)}, ${yours} with you. Your mic stays off, just sing.`;
    for (const [k, v] of [['first', shy ? 2 : prefs.first === 'you' ? 1 : 0], ['help', prefs.help ? 1 : 0]]) { const s = $(E.r, `[data-k=${k}]`); s.dataset.v = v; [...s.children].forEach((b, i) => b.setAttribute('aria-pressed', i === v)); } $(E.r, '[data-k=first] button').textContent = n; $(E.r, '[data-a=book] span').textContent = shy ? 'Lyrics' : 'Lyrics and parts'; $(E.r, '.k-book .k-top span').textContent = shy ? 'Lyrics' : 'Lyrics and parts'; $(E.r, '[data-a=go]').textContent = shy ? 'Start the song' : 'Start singing'; $(E.r, '.k-end [data-a=again]').textContent = shy ? 'Hear it again' : 'Sing it again'; $(E.r, '[data-a=swap]').textContent = shy ? 'Sing together' : 'Swap parts'; $(E.r, '[data-a=book] em').textContent = `${D.lines.length} lines`;
    E.way.innerHTML = D.parts.map(p => `<i class="${p.who}" style="flex-grow:${(p.b - p.a).toFixed(1)}"><b></b></i>`).join(''); G.bars = [...E.way.querySelectorAll('b')]; draw(); G.P?.words(D.lines.flatMap(l => l.words.map(w => [w.t, w.a, w.b]))); G.gain = gains(D); return true;
  }
  const gains = D => [...D.parts.map((p, i) => [i ? p.on : 0, p.who === 'you' ? (prefs.help ? .2 : 0) : 1]), [D.b + .4, 0]];

  /* ---------- the words on screen ---------- */
  function draw() {
    let h = '', was = -1; G.D.lines.forEach((l, i) => { if (l.v !== was) { was = l.v; h += `<span class="k-who ${l.who}" data-v="${l.v}">${esc(l.who === 'her' ? nameOf() : l.who === 'you' ? 'You' : 'Together')}</span>`; } h += `<div class="k-l ${l.who}${toLeft(l.text) ? ' rtl" dir="rtl' : ''}">${l.words.map((w, k) => space(l.words[k - 1]?.t, w.t) + `<span>${esc(w.t)}</span>`).join('')}</div>`; });
    E.inn.innerHTML = h; G.ls = [...E.inn.querySelectorAll('.k-l')]; G.hs = [...E.inn.querySelectorAll('.k-who')]; G.at = -1; G.part = -1; measure();
  }
  function measure() {
    const W = E.box.clientWidth, H = E.box.clientHeight; if (!W) return; E.box.style.setProperty('--fs', clamp(W * .076, 25, 36).toFixed(1) + 'px'); G.tops = G.ls.map(e => e.offsetTop); G.half = G.ls.map(e => e.offsetHeight / 2); G.mid = H * .33; if (G.y === undefined || mode() !== 'play') { G.y = goal(Math.max(0, G.at)); G.v = 0; place(); }
  }
  const goal = i => G.mid - G.tops[i] - G.half[i], place = () => { E.inn.style.transform = `translate3d(0,${G.y.toFixed(1)}px,0)`; };
  function lineTo(i) {
    G.at = i; G.ls.forEach((e, k) => { e.classList.toggle('now', k === i); e.classList.toggle('was', k < i); if (k !== i) for (const s of e.children) { s.style.removeProperty('--p'); s.classList.remove('up'); } }); const v = G.D.lines[i].v; G.hs.forEach((e, k) => e.classList.toggle('was', k < v)); G.now = [...G.ls[i].children]; E.live.textContent = G.D.lines[i].text;
  }

  /* ---------- too shy: you hold the camera (karaoke-camera.js) ---------- */
  let cam = null, camT = 0, camTurn = 0;
  const camSong = () => G?.P && G.D && mode() === 'play' ? { t: G.P.t, beat: G.beat, off: G.off, wild: G.stage === 'sing' && G.D.parts[Math.max(0, G.part)]?.feel === 'both' } : camSong.last, camAt = () => Math.max(0, MODES.findIndex(m => m[0] === prefs.cam));
  function camera(on) { if (on && prefs.shy) { cam ||= createCamera(A, () => (camSong.last = camSong() || camSong.last || { t: 0, beat: .5, off: 0 }), () => mm.matches); cam.set(MODES[camAt()][0]); if (mic) mic.look = camAt() ? .85 : .65; } else if (cam) { cam.set('front'); if (mic) mic.look = .65; } }
  function camName(ms = 1700) { const e = $(E.r, '.k-camname'), i = camAt(), n = MODES[i][1]; $(e, 'span').textContent = n; [...$(e, 'div').children].forEach((d, k) => d.classList.toggle('on', k === i)); $(E.r, '.k-cam').setAttribute('aria-label', `Camera: ${n}. Tap for the next one`); e.classList.add('on'); clearTimeout(camT); camT = setTimeout(() => e.classList.remove('on'), ms); }
  function nextCam() { prefs.cam = MODES[(camAt() + 1) % MODES.length][0]; keepPrefs(); buzz(8); camera(true); camName(); $(E.r, '.k-cam svg').style.rotate = `${camTurn = camTurn ? 0 : -8}deg`; }

  /* ---------- the show ---------- */
  function idle() { A.setEmotion('happy', .7); still(false); mic?.offer(false); mic?.rest(); }
  function groove(name) { if (G.dance === name) return; G.dance = name; A.danceTo?.(name, pace(name, 60 / G.beat), 1); }
  function turnTo(i) {
    mic?.rest(false); const p = G.D.parts[i], was = G.part < 0 ? null : G.D.parts[G.part].who; G.part = i; E.r.dataset.w = p.who; pill(p.who); mic?.offer(p.who === 'you'); mic?.color(p.who === 'you' ? '#ffffff' : G.look[0]);
    groove(p.feel === 'you' ? 'rumba' : p.feel === 'both' ? 'hiphop' : 'arms_hiphop'); A.setEmotion('happy', p.who === 'you' ? .8 : .7); A.setParty?.(p.feel === 'both', [G.look[0], G.look[1], '#ffffff']); if (was && was !== p.who && p.who !== 'her') buzz(12); tellAll('turn', { part: i, who: p.who, from: p.a, to: p.b });
  }
  function pill(who, soon = false) {
    const key = who + soon; if (G.pill === key) return; const first = !G.pill; G.pill = key; const t = who === 'her' ? `${nameOf()} sings` : soon ? (who === 'you' ? 'Your turn' : 'Together') : who === 'you' ? 'You sing' : 'Together'; E.turn.className = `k-turn on ${who}${soon ? ' soon' : ''}`; E.turn.innerHTML = `${MIC}<span>${esc(t)}</span><div class="k-dots"><i></i><i></i><i></i></div>`;
    if (!mm.matches && !first) $(E.turn, 'span').animate([{ transform: 'translateY(9px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: EASE });
  }
  let raf = 0, last = 0, lock = null;
  async function awake(on) { try { if (on) lock = await navigator.wakeLock?.request('screen'); else { await lock?.release(); lock = null; } } catch { } }
  async function start(from) {
    const me = seq, P = G.P; ctx.voice.stop(); ctx.quiet(); ctx.unlock(); await ctx.voice.ctx.resume?.(); if (seq !== me || !G) return; go('play'); mic?.show(G.look[0]); document.body.classList.add('karaoke'); G.pill = ''; G.part = -1; G.gain = gains(G.D); G.b = -1; awake(true); stage(''); const w = G.when;
    P.play(from, G.gain, () => { if (seq === me && mode() === 'play') finish(); }, { lead: w.lead, tail: w.tail, fade: w.fade }); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  // When everything happens. The music has the stage first: the name of the song, then the camera comes close and it counts 3, 2, 1
  // to the first word. After the last word the music plays on for a while. `lead` and `tail`: music the song itself doesn't have.
  function plan() {
    const D = G.D, bar = 4 * G.beat, dur = G.P.dur; let step = G.beat; while (step < .55) step *= 2; while (step > 1.1) step /= 2;
    const need = 5.7 + 3 * step, bars = s => Math.min(Math.ceil(s / bar) * bar, dur / 2), lead = D.a < need ? bars(need - D.a) : 0, from = lead ? -lead : D.a - Math.min(D.a, need + 1.2), room = dur - .1 - D.b, out = D.b + (room < 6 ? 7.5 : Math.min(room, 13)), tail = out > dur ? bars(out - dur) : 0, count = D.a - 3 * step;
    G.when = { lead, tail, start: from, from: from + .6, to: count - 1, near: count - 1.3, count, step, sing: D.a - Math.max(.9, step), done: D.b + .7, out, fade: [D.b + (out - D.b) * .22, out - .15], cards: [D.b + 1.2, D.b + 1.2 + (out - D.b - 1.6) * .5] };
  }
  function stage(s) {   // '' before anything, 'in' music alone, 'sing', 'out' music alone again
    if (G.stage === s) return; G.stage = s; E.r.dataset.s = s; if (s === 'sing' && prefs.shy) { camera(true); camName(2600); } if (s !== 'in' && s !== 'out') return;
    mic?.offer(false); mic?.rest(); mic?.color(G.look[0]); E.turn.className = 'k-turn'; G.pill = ''; E.r.dataset.w = ''; A.setParty?.(false); A.setEmotion('happy', .75); if (s === 'in') return groove('rumba');
    credits(); land ||= createLanding(A); G.landed = false; land.aim(1.3, Math.max(1.4, Math.min(5.2, G.when.out - G.P.t - 2.8))); G.t = G.P.t;   // her dance runs on to a place where she can stop
  }
  function begin() { clearTimeout(ending); G.at = -1; G.y = undefined; G.bars.forEach(b => b.style.setProperty('--p', 0)); lineTo(0); G.at = -1; measure(); E.r.classList.remove('book'); plan(); G.cam = null; G.over = false; start(G.when.start); }
  const near = () => { camera(false); land?.end(); G.cam = null; sign?.clear(); A.setFraming('upper'); };
  function pause() { if (mode() !== 'play') return; G.held = G.P.hold(); near(); go('pause'); document.body.classList.remove('karaoke'); awake(false); $(E.r, '.k-paused>p').textContent = G.song.title; A.setParty?.(false); mic?.offer(false); mic?.rest(); still(false); ctx.music(); }
  function resume() { if (G.held < G.D.a) return begin(); if (G.held > G.D.b) { go('play'); return finish(); } const l = G.D.lines[lineAt(G.D, G.held)]; start(Math.max(0, Math.min(G.held, l.a) - 2 * G.beat)); }   // back to the start of the line, with a breath before it
  // The end of the song, while the music gets quieter: who sang it, like in the cinema. Her dance comes to rest by itself, then
  // what you two did comes up and she says what she thought of it. The screen stays as dark as it was for the words. A tap goes straight on.
  const TH = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'), FIRST = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
  function credits() {
    const { name, by } = credit(G.song.title), n = log().n + 1, card = (e, l) => { e.className = ''; e.innerHTML = l.filter(Boolean).map((x, i) => x.replace(/^<(\w)/, `<$1 style="--i:${i}"`)).join(''); }, big = t => `<b${t.length > 20 ? ' class="long"' : ''}>${esc(t)}</b>`, [a, b] = E.r.querySelectorAll('.k-cred>div');
    card(a, [big(name), by && `<p>by ${esc(by)}</p>`]); card(b, prefs.shy ? ['<p>Performed by</p>', big(nameOf()), '<p>Just for you</p>'] : ['<p>Performed by</p>', big(`You and ${nameOf()}`), `<p>Your ${FIRST[n] || TH(n)} duet together</p>`]); G.card = -1;
    const T = tally(addDuet(log(), G.song.uid, G.song.title)), k = G.song.uid, say = AFTER[prefs.shy ? 'shy' : T.n === 1 ? 'ever' : T.worn?.uid === k ? 'worn' : T.favourite?.uid === k && T.favourite.n > 3 ? 'fav' : rounds ? 'more' : 'first']; if (!prefs.shy) rounds++; G.line = say[Math.floor(Math.random() * say.length)];
  }
  function outro(t, w) {
    const k = t > w.out - .55 ? 2 : t >= w.cards[1] ? 1 : t >= w.cards[0] ? 0 : -1; if (k !== G.card) { G.card = k; E.r.querySelectorAll('.k-cred>div').forEach((e, i) => { e.className = i === k ? 'on' : i < k ? 'off' : ''; }); }
    land?.frame(clamp(t - G.t, 0, .5)); G.t = t; if (land?.landed && !G.landed) { G.landed = true; G.dance = ''; }
  }
  let ending = 0;
  function still(fade = true) { G.dance = ''; const a = A.action; if (fade && a?.setEffectiveTimeScale && A.performing) a.setEffectiveTimeScale(.45); A.perfStay = true; A.stopPerform?.(); }
  function finish() {
    if (!G.line) credits(); G.P.hold(1.4); G.P.free(); awake(false); const me = seq, n = w => G.D.lines.filter(l => l.who === w).length; done(); near(); if (A.performing) still(false); G.dance = ''; document.body.classList.remove('karaoke'); mic?.offer(false); mic?.rest(); A.setParty?.(false);
    $(E.r, '.k-end h2').textContent = credit(G.song.title).name; $(E.r, '.k-sum').innerHTML = [[n('you'), 'You'], [n('both'), 'Together'], [n('her'), nameOf()]].map(([v, l]) => `<div><b>${v}</b>${esc(l)}</div>`).join(''); $(E.r, '.k-say').textContent = G.line.replace(/\[[a-z]+\]\s*/g, '');
    const line = G.line; G.line = ''; go('end'); clearTimeout(ending); ending = setTimeout(() => { if (seq === me && mode() === 'end') { ctx.music(); ctx.say?.(line); } }, 700);
  }
  // the duets you two have sung, for the card in the games menu
  const LOG = () => 'kara_log_' + (window.__betaChar?.() || 'shibu'), log = () => { try { return { n: 0, songs: {}, last: '', ...JSON.parse(ctx.store?.get(LOG()) || '{}') }; } catch { return { n: 0, songs: {}, last: '' }; } };
  function done() {   // a whole duet: counted, and everyone who wants to know hears what happened
    if (prefs.shy) { const l = listen(log(), G.song.uid, G.song.title); try { ctx.store?.set(LOG(), JSON.stringify(l)); } catch { } G.over = true; return tellAll('end', { song: G.song, shy: true, n: l.h[G.song.uid].n }); }
    const was = tally(log()), l = addDuet(log(), G.song.uid, G.song.title), n = w => G.D.lines.filter(x => x.who === w).length; try { ctx.store?.set(LOG(), JSON.stringify(l)); } catch { }
    G.over = true; tellAll('end', { song: G.song, n: l.songs[G.song.uid].n, total: l.n, lead: prefs.first, you: n('you'), both: n('both'), her: n('her'), favourite: was.favourite?.uid || null });
  }
  function left() {   // you went away in the middle of it
    if (!G?.D || G.over || !['play', 'pause'].includes(mode())) return; const t = mode() === 'pause' ? G.held : G.P.t, p = (t - G.D.a) / (G.D.b - G.D.a); if (t >= G.D.b) done(); else if (p > .08) tellAll('left', { song: G.song, part: p, shy: prefs.shy });
  }
  const sung = () => log();
  function card() { const l = log(); if (!l.n) return {}; const top = Object.values(l.songs).sort((a, b) => b.n - a.n).slice(0, 3); return { cta: 'Sing', lip: [String(l.n), 'Last sung: ' + credit(l.songs[l.last]?.t || '').name], stats: [[l.n, 'Duets with ' + nameOf()]], facts: top.map(s => [credit(s.t).name, s.n === 1 ? 'Once' : s.n + ' times']) }; }
  function tick(ts) {
    raf = 0; if (!G || !E.r.classList.contains('on')) return; const dt = Math.min(.05, (ts - last) / 1000); last = ts; if (mode() === 'play') { const t = G.P.t, D = G.D, i = partAt(D, t), l = lineAt(D, t), w = G.when, on = t >= w.sing && t < w.done; if (!on) stage(t < D.a ? 'in' : 'out');
      if (t < w.count + 3 * w.step) { sign?.show(t, w); if (sign && t < w.near) { if (!G.cam || A.camTarget !== G.cam) A.camTarget = G.cam ||= sign.wide(); } else if (G.cam) { G.cam = null; A.setFraming('upper'); } } else if (G.stage === 'sing' && !G.clear) { G.clear = true; sign?.clear(); }
      if (on && G.stage !== 'sing') { stage('sing'); G.part = -1; G.clear = false; } if (on && i !== G.part) turnTo(i); if (l !== G.at) lineTo(l);
      // a long stretch without words in the middle of the song: she just dances, the microphone in her hand
      if (on) { const k = D.lines.findIndex(x => x.b > t), n = D.lines[k], q = D.lines[k - 1], rest = !!(n && q && n.a - q.b > 4 && t > q.b + .7 && t < n.a - 1.5); if (rest !== !!G.rest) { G.rest = rest; mic?.rest(rest); } }
      const p = D.parts[i], L = D.lines[l]; if (G.stage === 'out') outro(t, w);
      G.P.lips(p.who !== 'you' && t < w.done);
      // the words fill as they are sung; a long note lifts its word
      L.words.forEach((w, k) => { const e = G.now[k], v = clamp((t - w.a) / Math.max(.08, w.b - w.a)); if (e.v !== v) { e.v = v; e.style.setProperty('--p', v.toFixed(3)); } e.classList.toggle('up', v > 0 && v < 1 && w.b - w.a > .34); });
      G.v += (-88 * (G.y - goal(l)) - 18.500 * G.v) * dt; G.y += G.v * dt; if (mm.matches) G.y = goal(l); place();
      G.bars.forEach((b, k) => { const q = D.parts[k], v = clamp((t - q.a) / (q.b - q.a)); if (b.v !== v) { b.v = v; b.style.setProperty('--p', v.toFixed(3)); } });
      // your turn is coming: three dots in the song's beat, and the microphone comes over
      const c = on && t >= D.a && i + 1 < D.parts.length ? countIn(D, i + 1, 60 / G.beat) : null, nxt = D.parts[i + 1];
      if (c && t >= c.at[0] - .25 && t < c.end) { pill(nxt.who, true); const n = c.at.filter(x => t >= x).length; [...E.turn.querySelectorAll('.k-dots i')].forEach((d, k) => d.classList.toggle('on', k < n)); if (nxt.who === 'you' && t > c.at[1]) mic?.offer(true); } else if (on) pill(p.who);
      const b = Math.floor((t - G.off) / G.beat); if (b !== G.b) { G.b = b; mic?.pulse(b % 4 === 0 ? 1 : .5); if (on && p.feel === 'both') A.partyBeat?.(b % 4 === 0, b % 4); }
      if (t > w.out) finish(); }
    if (['play'].includes(mode())) raf = requestAnimationFrame(tick);
  }

  /* ---------- the book: read the words, correct them, share out the verses ---------- */
  function book() { const D = G.D; E.page.innerHTML = `<p>Tap a line to correct it.${prefs.shy ? '' : ' Tap a name to change who sings that verse.'}</p>` + D.parts.map((p, i) => `<div class="k-vs" data-i="${i}" data-w="${p.who}"><button aria-label="Change who sings this verse">${esc(label(p.who))}</button>${D.lines.slice(p.from, p.to).map((l, k) => `<input dir="auto"${ours(p.from + k) ? ' class="new"' : ''} data-l="${p.from + k}" value="${esc(l.text)}" aria-label="Line ${p.from + k + 1}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">`).join('')}</div>`).join(''); E.page.scrollTop = 0; fixer(); E.r.classList.add('book'); }
  // Correct lyrics: looks the song up and changes only the words (karaoke-lyrics.js). own.auto remembers what came from here, so a
  // line you typed yourself is never touched and one tap brings back what was heard.
  const ours = i => { const o = G.o.own; return !!o.auto?.[i] && o.auto[i] === o.lines?.[i]; }, some = () => Object.keys(G.o.own.auto || {}).some(ours);
  function fixer(text = '') { const b = $(E.r, '[data-a=fix]'), on = some(); $(E.r, '.k-fix p').textContent = text; b.textContent = G.fixing ? 'Correcting' : on ? 'Undo corrections' : 'Correct lyrics'; b.classList.toggle('back', on); b.classList.toggle('busy', !!G.fixing); b.setAttribute('aria-disabled', !!G.fixing); }
  function reread(text) { build(); const y = E.page.scrollTop, open = E.r.classList.contains('book'); book(); if (!open) E.r.classList.remove('book'); E.page.scrollTop = y; fixer(text); }
  async function fix() {
    const g = G, o = g.o, own = o.own; if (g.fixing) return;
    if (some()) { for (const i of Object.keys(own.auto)) if (ours(i)) delete own.lines[i]; delete own.auto; S.change(o.k, own); return reread('Back to what was heard.'); }
    g.fixing = true; const { name, by } = credit(g.song.title), mine = () => G === g, ls = g.D.lines, typed = i => !!own.lines?.[i]; fixer('Looking for the song'); let r;
    try { r = await correct({ ls, name, by, keep: typed, ask: window.__betaAsk, step: t => { if (mine()) fixer(t); } }); } catch (e) { console.warn('Lyrics', e); r = { how: 'none', lines: {} }; }
    g.fixing = false; if (!mine()) return; const got = Object.entries(r.lines).filter(([i]) => !typed(i)), n = got.length, l = n === 1 ? '1 line' : n + ' lines';   // you may have typed one meanwhile
    if (!n) return fixer({ found: 'Found the song. The lyrics are already right.', ear: 'I couldn\'t find this song. Nothing looks clearly wrong.', none: 'I couldn\'t find this song. Tap a line to correct it yourself.', offline: 'No connection to the lyrics. Try again.' }[r.how]);
    own.auto = {}; own.lines ||= {}; for (const [i, t] of got) own.lines[i] = own.auto[i] = t; S.change(o.k, own); buzz(12); reread(r.how === 'found' ? `Found the song. ${l} corrected.` : `I couldn't find this song, so ${nameOf()} corrected ${l} by ear.`);
    $(E.r, 'input.new')?.scrollIntoView({ block: 'center', behavior: mm.matches ? 'auto' : 'smooth' });
  }
  function shut() { document.activeElement?.blur?.(); E.r.classList.remove('book'); }

  function close() {
    if (!G) return; left(); const g = G; seq++; clearTimeout(ending); g.P?.hold(); g.P?.free(); near(); G = null; if (raf) cancelAnimationFrame(raf); raf = 0; awake(false); document.activeElement?.blur?.(); E.r.classList.remove('on', 'book'); document.body.classList.remove('kara-on', 'karaoke'); mic?.offer(false); mic?.hide(); A.setParty?.(false); A.stopPerform?.(); A.setEmotion('neutral'); ctx.music(); g.back?.();
    drop();
  }
  const drop = () => setTimeout(() => { if (G) return; sign?.dispose(); sign = null; if (mic && !carried) { mic.dispose(); mic = null; window.__karaoke = null; } }, 900);
  // while you choose a song she already has the microphone in her hand
  function carry(on, color) { if (G) return; if (!on) { if (carried) { carried = false; mic?.hide(); drop(); } return; } carried = true; try { mic ||= createMic(A); window.__karaoke = mic; mic.show(color); mic.rest(); } catch (e) { console.warn('Karaoke microphone', e); } }
  return window.__kara = { open, close, carry, card, sung, hooks, LEAST, get on() { return !!G; }, _: { get G() { return G; }, mode, pause, resume, finish, get mic() { return mic; } } };
}
