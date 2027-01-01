// V6.51.0 Browse: characters other people share, and the place to share your own. Characters > Browse more.
//
// How it is built:
// - A page of its own over everything. Made at the first visit; closed it costs nothing: no loop, no timer, no observer.
// - While it is open she rests (avatar.paused, `__covered`), the way the relationship page does it, and she is woken when it closes.
// - The engine is only touched through `window.__castDoor` (start.js): which characters there are, their words, adding one.
// - Everything about a character goes along except what is between her and you: no chats, memories, bond, keys, background or music.
//   What may go along is decided twice: in pack() here and in clean() on the server.
// - Her three pictures are taken by her photographer (cover-shot.js), always the same poses and light. Card and profile pictures on the
//   phone that downloads her are made there, as for every character.
// - Words that come from the server were written by somebody else: they only reach the page through esc().
import { role } from './dev.js?v=6660';
import { read, write } from './keep.js?v=61205';
import { records } from './storage.js?v=535';
import { ask, download, file, send, server } from './browse-net.js?v=6590';

const door = () => window.__castDoor, esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const I = { back: '<path d="M15 5l-7 7 7 7"/>', go: '<path d="M9 5l7 7-7 7"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.500 4.500"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-7 15-7 16 0"/>', plus: '<path d="M12 5v14M5 12h14"/>', down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', star: '<path d="M12 2.500l2.900 6.200 6.800.8-5 4.600 1.300 6.700L12 17.500l-6 3.300 1.300-6.700-5-4.600 6.800-.8z"/>' };
const ic = (n, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const TOPICS = ['Lifelike', 'Anime', 'Fantasy', 'Sci-fi', 'Games', 'Cute', 'Funny'], POSES = [['easy', 'shoulder', 'laugh'], ['talk', 'back', 'easy'], ['laugh', 'offer', 'wave']], TONE = '#6a6a72', JIG = ['jiggle', 'jigx', 'jigsoft', 'jigsmart', 'jigplain', 'jigon', 'jigengine', 'jigbx', 'jigbsoft', 'jigbody'];
const nf = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : n, mb = b => { const m = b / 1048576; return (m < 10 ? m.toFixed(1) : Math.round(m)) + ' MB'; };
export const score = c => (c.rating * c.ratings + 3.5 * 5) / (c.ratings + 5);   // one single vote must not decide who is on top
export function sorted(list, how, q = '') {
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), hit = c => { const t = [c.name, c.about, c.maker?.name, c.from, ...(c.topics || []), ...(c.has || [])].join(' ').toLowerCase(); return w.every(x => t.includes(x)); };
  return list.filter(hit).sort((a, b) => how === 'new' ? b.at - a.at : how === 'popular' ? b.downloads - a.downloads || b.at - a.at : score(b) - score(a) || b.downloads - a.downloads || b.at - a.at);
}

/* ---------- what goes along with her ---------- */
export function pack(x, { get, body, pieces = 0, jiggles = false } = {}) {
  const id = x.id, voice = get('charvoice2', {})[id] || {}, v = {}, j = {}, off = get('ward_' + id, {}), has = [];
  for (const k of ['elevenVoice', 'openaiVoice', 'deepgramVoice', 'googleVoice', 'fishVoice', 'rate', 'pitch', 'engine']) if (voice[k] !== undefined && voice[k] !== '') v[k] = voice[k];
  for (const k of JIG) { const t = get(k + '_' + id, undefined); if (t !== undefined && t !== null) j[k] = t; }
  const shaped = body && Object.values(body).some(n => typeof n === 'number' && n);
  if (pieces > 1) has.push(`${pieces} pieces of clothing`); if (x.backstory) has.push('Own story'); if (v.engine && !['none', 'device'].includes(v.engine)) has.push('Own voice'); if (jiggles) has.push('Jiggle physics'); if (shaped) has.push('Own body shape');
  return { tagline: x.tagline || '', persona: x.persona || '', style: x.style || '', backstory: x.backstory || '', hello: (x.hello || []).slice(0, 6), spice: x.adult ? x.spice || [] : [], voice: v, jiggle: j, ...(shaped ? { body } : {}), off, has };
}
// V6.52.2: her card in Characters is her first photo from Browse. Before, the phone made one itself the moment she appeared, and
// while a big model was still getting its textures that one came out blank. No photo (no connection): the phone makes one, as before.
async function card(c, id) {
  const s = c.shots?.[0]; if (!s) return false; let bmp = null;
  try {
    const f = await fetch(file(c, s)); if (!f.ok) return false; const url = URL.createObjectURL(await f.blob()); bmp = new Image(); bmp.src = url; try { await bmp.decode(); } finally { URL.revokeObjectURL(url); }
    const W = 450, H = 600, v = document.createElement('canvas'), g = v.getContext('2d'); v.width = W; v.height = H; g.fillStyle = door().color(id); g.fillRect(0, 0, W, H);
    const l = g.createRadialGradient(W / 2, H * .36, 0, W / 2, H * .36, H * .75); l.addColorStop(0, 'rgba(255,255,255,.16)'); l.addColorStop(1, 'rgba(0,0,0,.34)'); g.fillStyle = l; g.fillRect(0, 0, W, H);
    const k = Math.max(W / bmp.naturalWidth, H / bmp.naturalHeight), w = bmp.naturalWidth * k, h = bmp.naturalHeight * k; g.drawImage(bmp, (W - w) / 2, 0, w, h);
    const t = v.toDataURL('image/jpeg', .86); v.width = v.height = 1; if (!t.startsWith('data:image/jpeg')) return false; door().set('thumb5_' + id, t); return true;
  } catch (e) { console.warn('her card', e); return false; }
}
// V6.63.1: her big picture on the relationship page is her first photo from the store too, as it is, until the day's own one is taken
async function face(c, id) { const s = c.shots?.[0]; if (!s || !window.__profile?.adopt) return; try { const f = await fetch(file(c, s)); if (f.ok) window.__profile.adopt(id, await f.blob()); } catch (e) { console.warn('her picture', e); } }
// Those that are already here and never got a picture: once, some time after the start
async function faces() {
  const P = window.__profile; if (!P?.has) return; const miss = Object.entries(got()).filter(([, id]) => door()?.has(id) && !P.has(id)); if (!miss.length) return;
  try { const l = list || await ask('GET', '/list'); list ||= l; for (const [cid, id] of miss) { const c = l.find(x => x.id === cid); if (c && !P.has(id)) await face(c, id); } } catch { }
}
if (typeof window !== 'undefined' && window.document?.body) setTimeout(faces, 15e3);
// Characters that were downloaded before V6.52.2 get theirs once
async function cards_() {
  const done = read('cmp_browse_cards', {}), g = got(); let n = 0; for (const c of list || []) { const id = g[c.id]; if (id && !done[id] && door().has(id) && await card(c, id)) { done[id] = 1; n++; } } if (n) { write('cmp_browse_cards', done); door().redraw(); }
}
async function unpack(c, blob) {   // a downloaded character becomes one of yours
  const D = door(), p = c.profile || {}, id = 'u' + Date.now();
  D.set('charprof_' + id, { name: c.name, tagline: p.tagline || c.about || 'From Browse', persona: p.persona || 'Warm, curious and expressive.', style: p.style || 'Natural, friendly, short sentences.', backstory: p.backstory || '', adult: !!c.adult, spice: p.spice || [], hello: p.hello?.length ? p.hello : [`[happy] Hey, I'm ${c.name}. Talk to me.`] });
  const { engine, ...v } = p.voice || {}, all = D.get('charvoice2', {}), can = SERVICE[engine] && D.voiceKey(engine); all[id] = { ...D.voice(), ...v, ...(can ? { engine } : {}) }; D.set('charvoice2', all);   // her own voice, if this phone has a key for that service
  if (SERVICE[engine] && !can) { const w = read('cmp_browse_voice', {}); w[id] = engine; write('cmp_browse_voice', w); }   // otherwise as soon as there is one: see voiced()
  for (const [k, t] of Object.entries(p.jiggle || {})) if (JIG.includes(k)) D.set(k + '_' + id, t);
  if (p.off) D.set('ward_' + id, p.off); if (p.body) write('bodyshape_' + id, p.body);
  try { await D.add(id, c.name, `${c.name}.${c.model.split('.').pop()}`, blob); } catch (e) { D.set('charprof_' + id, null); throw Error('There isn\'t enough space on this phone.'); }
  face(c, id); if (await card(c, id)) { const d = read('cmp_browse_cards', {}); d[id] = 1; write('cmp_browse_cards', d); D.redraw(); }   // after add(): her colour comes from her name
  return id;
}

/* ---------- the page ---------- */
const CSS = `#brw{position:fixed;inset:0;z-index:60;background:#0a0a0b;color:#fff;color-scheme:dark;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .28s ease,transform .4s cubic-bezier(.2,.9,.2,1),visibility 0s .4s;--d:#a1a1a8;--l:rgba(255,255,255,.1);--s:radial-gradient(70% 55% at 50% 38%,#36363b,#1b1b1e 62%,#111113)}#brw.on{opacity:1;visibility:visible;transform:none;transition:opacity .28s ease,transform .4s cubic-bezier(.2,.9,.2,1)}
#brw *{box-sizing:border-box}#brw .v{position:absolute;inset:0;max-width:560px;margin:0 auto;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:calc(var(--sb) + 44px)}#brw .v::-webkit-scrollbar{display:none}#brw button{text-align:left}#brw :focus-visible{outline:2px solid #fff;outline-offset:2px}#brw [hidden]{display:none!important}
#brw svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}#brw svg.f{fill:currentColor;stroke:none}#brw svg.t{width:13px;height:13px;stroke-width:2.2}
#brw .d{color:var(--d)}#brw .s{font-size:14px}#brw p,#brw h2,#brw h3{margin:0}#brw .p{padding:0 20px}
#brw .h{display:flex;align-items:center;justify-content:space-between;padding:calc(var(--st) + 8px) 10px 8px}#brw .h b{font-size:17px;font-weight:600}#brw .i{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;flex:none}
#brw .g{position:relative;display:block;width:100%;overflow:hidden;background:var(--s)}#brw .g img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s}#brw .g img.in{opacity:1}
#brw .big{height:min(62vh,520px)}#brw .big::after{content:"";position:absolute;inset:auto 0 0;height:46%;background:linear-gradient(transparent,#0a0a0b 94%);pointer-events:none}#brw .big>.o{position:absolute;z-index:1;left:20px;right:20px;bottom:12px;pointer-events:none}#brw .n{display:block;font-size:38px;line-height:1.12;font-weight:600;letter-spacing:-.03em;overflow-wrap:anywhere}
#brw .roll{position:absolute;inset:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}#brw .roll::-webkit-scrollbar{display:none}#brw .roll>span{position:relative;flex:0 0 100%;scroll-snap-align:center;scroll-snap-stop:always}#brw .dots{display:flex;gap:6px;margin-top:12px}#brw .dots i{width:6px;height:6px;border-radius:3px;background:#fff;opacity:.3;transition:opacity .2s}#brw .dots i.on{opacity:1}
#brw .m{display:flex;align-items:center;gap:5px;font-size:13px;color:var(--d);margin-top:3px}#brw .m span{margin-right:7px}
#brw .tabs{display:flex;align-items:center;gap:20px;padding:20px 8px 10px 20px;font-size:15px}#brw .tabs button:not(.i){color:var(--d);min-height:44px}#brw .tabs [aria-pressed=true]{color:#fff!important;font-weight:600}#brw .tabs .i{margin-left:auto}
#brw .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 14px;padding:0 20px}#brw .it .g{aspect-ratio:4/5;border-radius:16px;margin-bottom:9px}#brw .it b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#brw .it{min-width:0}
#brw .e{display:block;width:100%;min-height:48px;padding:0;border:0;border-bottom:1px solid rgba(255,255,255,.22);border-radius:0;background:none;color:#fff;font:inherit;font-size:17px}#brw label.t,#brw .t0{display:block;color:var(--d);font-size:14px;margin-top:24px}
#brw .r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-top:1px solid var(--l)}#brw .r>:first-child{color:var(--d);flex:none}#brw .r>:last-child{text-align:right;overflow-wrap:anywhere;min-width:0}
#brw .b{display:block;position:relative;overflow:hidden;width:100%;height:54px;border-radius:27px;background:#fff;color:#0a0a0b;font-weight:600;font-size:17px;text-align:center}#brw .b i{position:absolute;inset:0;background:#c4c4cb;transform-origin:0 0;transform:scaleX(var(--p,0))}#brw .b span{position:relative}#brw .b.q{background:#26262a;color:#fff}#brw .b:disabled{opacity:.6}#brw .w{min-height:48px;color:var(--d)}
#brw .st{display:flex;margin:-10px -9px -10px 0}#brw .st button{width:40px;height:44px;display:grid;place-items:center;color:#4a4a50}#brw .st .on{color:#fff}
#brw .li{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid var(--l)}#brw .li .g{width:56px;height:70px;border-radius:12px;flex:none}#brw .li>span.x{flex:1;min-width:0}
#brw .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#brw .ch button{min-height:44px;padding:0 16px;border-radius:22px;background:#1f1f23;font-size:15px}#brw .ch [aria-pressed=true]{background:#fff;color:#0a0a0b;font-weight:600}#brw .ck{display:flex;gap:12px;align-items:center;min-height:52px;margin:16px 0}#brw .ck input{width:22px;height:22px;accent-color:#fff;flex:none}
#brw .by{display:inline-flex;align-items:center;min-height:36px;color:var(--d);pointer-events:auto}#brw .by svg{width:16px;height:16px;margin-left:2px}#brw .nums{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:22px 0}#brw .nums b{display:block;font-size:24px;font-weight:600}#brw .ask .ch button{background:#2b2b30}#brw .ask .ch [aria-pressed=true]{background:#fff}
#brw .three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#brw .three .g{aspect-ratio:4/5;border-radius:14px}
#brw .ask{position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}#brw .ask>div{width:100%;max-width:560px;padding:28px 20px calc(var(--sb) + 24px);border-radius:26px 26px 0 0;background:#19191b}#brw .ask h3{font-size:21px}#brw .two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}
#brw .say{position:absolute;z-index:6;left:50%;bottom:calc(var(--sb) + 28px);transform:translateX(-50%);padding:12px 18px;border-radius:22px;background:#303035;font-size:14px;width:max-content;max-width:88%}
@media (prefers-reduced-motion:reduce){#brw,#brw *{transition:none!important}}`;
const SERVICE = { eleven: 'ElevenLabs', openai: 'OpenAI', deepgram: 'Deepgram', google: 'Google', fish: 'Fish Audio' };
let root = null, view = null, open = false, rests = false, restT = 0, sayT = 0, list = null, wrong = '', how = 'top', q = null, now = { v: 'home' }, past = [], cur = null, load = null, me = null, known = false, him = null, draft = null, turn = 0;
const $ = s => root.querySelector(s), got = () => read('cmp_browse_got', {}), sent = () => read('cmp_browse_sent', {}), here = id => { const s = sent(), l = [got()[id], ...Object.keys(s).filter(k => s[k] === id)].find(k => k && door().has(k)); return l || null; };   // on this phone: downloaded, or shared from here
const clock = () => { const t = ++turn; return () => t === turn && open; };   // an answer that comes after you have moved on is ignored
function build() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  root = document.createElement('section'); root.id = 'brw'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Browse'); root.innerHTML = '<div class="v"></div><div class="ask" hidden></div><div class="say" role="status" hidden></div>'; document.body.append(root); view = $('.v');
  root.addEventListener('click', tap); root.addEventListener('input', typed); for (const t of ['click', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown']) root.addEventListener(t, e => e.stopPropagation(), { passive: true });   // the app under it must not take these for its own: it would close the page you came from
  root.addEventListener('load', e => e.target.tagName === 'IMG' && e.target.classList.add('in'), true);
  addEventListener('keydown', e => { if (!open || e.key !== 'Escape') return; e.stopPropagation(); if (!$('.ask').hidden) $('.ask').hidden = true; else back(); }, true);
}
const say = t => { const e = $('.say'); e.textContent = t; e.hidden = false; clearTimeout(sayT); sayT = setTimeout(() => { e.hidden = true; }, Math.max(3200, t.length * 75)); }, tell = t => open ? say(t) : door().say(t);
const pic = (c, n = 0) => { const s = c.shots?.[n] || c.shots?.[0]; return s ? `<img src="${esc(file(c, s))}" alt="" decoding="async">` : ''; };
const facts = c => `<span class="m">${ic('star', 't f')}<span>${c.ratings ? c.rating.toFixed(1) : 'New'}</span>${ic('down', 't')}<span>${nf(c.downloads)}</span></span>`;
const head = (t, right = '<span class="i"></span>') => `<div class="h"><button type="button" class="i" data-back aria-label="Back">${ic('back')}</button><b>${t}</b>${right}</div>`;
const tile = c => `<button type="button" class="it" data-c="${esc(c.id)}"><span class="g">${pic(c)}</span><b data-noi18n>${esc(c.name)}</b><span class="s d" data-noi18n>by ${esc(c.maker.name)}</span>${facts(c)}</button>`;
const cards = () => { const l = sorted(list || [], how, q || ''); return l.map(tile).join('') || (list?.length ? '<p class="d">Nothing found.</p>' : ''); };
const button = c => { const l = load?.id === c.id; return `<button type="button" class="b" data-get style="--p:${l ? load.p : 0}"><i></i><span>${l ? Math.round(load.p * 100) + '%' : here(c.id) ? 'Talk to ' + esc(c.name) : 'Download'}</span></button>`; };
const V = {
  home() {
    const f = list && sorted(list, 'top')[0];
    return head('Browse', `<button type="button" class="i" data-you aria-label="Your account">${ic('me')}</button>`) + (!list ? `<div class="p" style="padding-top:30vh;text-align:center"><p class="d">${wrong ? esc(wrong) : 'One moment…'}</p>${wrong && server() ? '<button type="button" class="w" data-again style="text-align:center;color:#fff">Try again</button>' : ''}</div>`
      : !f ? `<div class="p" style="padding-top:26vh;text-align:center"><h2>Nobody here yet</h2><p class="d" style="margin-top:6px">Be the first to share a character.</p><button type="button" class="b" data-you style="margin-top:26px">Share a character</button></div>`
      : `<button type="button" class="g big" data-c="${esc(f.id)}">${pic(f)}<span class="o"><span class="n" data-noi18n>${esc(f.name)}</span><span class="d" data-noi18n>by ${esc(f.maker.name)}</span>${facts(f)}</span></button><div class="tabs">${[['top', 'Top rated'], ['new', 'New'], ['popular', 'Popular']].map(([k, t]) => `<button type="button" data-how="${k}" aria-pressed="${how === k}">${t}</button>`).join('')}<button type="button" class="i" data-find aria-label="Search">${ic('find')}</button></div>${q !== null ? `<div class="p" style="padding-bottom:20px"><input class="e" id="brw-q" type="search" placeholder="Name, maker or topic" aria-label="Search" autocomplete="off" value="${esc(q)}"></div>` : ''}<div class="grid">${cards()}</div>`);
  },
  one() {
    const c = cur, own = me && c.maker.id === me.id, judge = me?.dev && c.waiting && !own, tips = c.maker.tip || c.maker.wallet, local = here(c.id), mine = read('cmp_browse_stars', {})[c.id] || 0, row = (a, b, x = '') => b ? `<div class="r"><span>${a}</span><span ${x}>${b}</span></div>` : '';
    return `<div class="g big"><div class="roll">${(c.shots || []).map((_, n) => `<span>${pic(c, n)}</span>`).join('')}</div><button type="button" class="i" data-back aria-label="Back" style="position:absolute;z-index:2;left:10px;top:calc(var(--st) + 8px);background:rgba(10,10,11,.4)">${ic('back')}</button><span class="o"><span class="n" data-noi18n>${esc(c.name)}</span><button type="button" class="by" data-who="${esc(c.maker.id)}" data-noi18n>by ${esc(c.maker.name)}${ic('go')}</button>${c.shots?.length > 1 ? `<span class="dots">${c.shots.map((_, n) => `<i class="${n ? '' : 'on'}"></i>`).join('')}</span>` : ''}</span></div>
      <div class="p"><p data-noi18n style="margin:12px 0 20px;overflow-wrap:anywhere">${esc(c.about)}</p>${judge ? `<div class="two" style="margin:0"><button type="button" class="b q" data-off="${esc(c.id)}">Decline</button><button type="button" class="b" data-ok="${esc(c.id)}">Put online</button></div>` : c.waiting ? '<p class="d s">Your first character gets a quick check before everybody sees her.</p>' : button(c)}<div style="margin-top:22px">${row('Rating', c.ratings ? `${c.rating.toFixed(1)} of 5 · ${nf(c.ratings)}` : 'None yet')}${row('Downloads', String(nf(c.downloads)))}${row('Size', mb(c.bytes))}${row('Comes with', esc((c.has || []).join(', ')))}${row('Voice', SERVICE[c.profile?.voice?.engine] || '')}${row('Topics', esc((c.topics || []).join(', ')))}${row('Model from', esc(c.from), 'data-noi18n')}${c.adult ? row('For adults', '18+') : ''}${local && !own ? `<div class="r" style="align-items:center"><span>Your rating</span><span class="st">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" class="${mine >= n ? 'on' : ''}" aria-label="${n} of 5">${ic('star', 'f')}</button>`).join('')}</span></div>` : ''}</div>
      <div class="r" style="padding:2px 0">${own || me?.dev && !judge ? `<button type="button" class="w" data-off="${esc(c.id)}">Take down</button>` : judge ? '<span></span>' : '<button type="button" class="w" data-report>Report</button>'}${own || c.waiting ? '<span></span>' : `<button type="button" class="w" ${tips ? 'data-tip' : 'data-notip'} style="color:#fff">Tip ${esc(c.maker.name)}</button>`}</div></div>`;
  },
  who() {   // somebody's page: only what they put online themselves
    const m = him, l = m.characters, n = l ? l.reduce((a, c) => a + c.ratings, 0) : 0, st = (a, b) => `<div><b>${a}</b><span class="d s">${b}</span></div>`;
    return head('') + `<div class="p" style="padding-bottom:26px"><h2 class="n" data-noi18n>${esc(m.name)}</h2><p class="d">${m.since ? 'In Browse since ' + esc(new Date(m.since * 1000).toLocaleDateString(document.documentElement.lang || undefined, { month: 'long', year: 'numeric' })) : '&nbsp;'}</p>
      ${l ? `<div class="nums">${st(l.length, l.length === 1 ? 'character' : 'characters')}${st(nf(l.reduce((a, c) => a + c.downloads, 0)), 'downloads')}${st(n ? (l.reduce((a, c) => a + c.rating * c.ratings, 0) / n).toFixed(1) : '–', 'rating')}</div>${m.id !== me?.id && (m.tip || m.wallet) ? `<button type="button" class="b q" data-tip>Tip ${esc(m.name)}</button>` : ''}` : ''}</div><div class="grid">${(l || []).map(tile).join('')}</div>`;
  },
  you() {
    if (!me) return head('You') + (known ? `<div class="p" style="padding-top:9vh"><h2 class="n" style="font-size:32px">Share your characters</h2><p class="d" style="margin:8px 0 26px">Pick a name. That's all: no email, no password. This phone is your account.</p><label class="t" for="brw-j">Your name</label><input class="e" id="brw-j" maxlength="24" autocomplete="off"><button type="button" class="b" data-join style="margin-top:26px">Start</button><button type="button" class="w" data-rec style="display:block;margin:14px auto 0;color:#fff">I have a recovery key</button></div>` : `<div class="p" style="padding-top:30vh;text-align:center"><p class="d">${esc(wrong || 'One moment…')}</p></div>`);
    const s = sent(), mine = new Set(Object.values(got())), free = door().all().filter(c => !mine.has(c.id) && !me.characters.some(x => x.id === s[c.id])), h = t => `<h3 style="margin:34px 0 12px">${t}</h3>`;
    const li = (c, right, under = facts(c)) => `<div class="li"><button type="button" class="g" data-c="${esc(c.id)}" aria-label="Open ${esc(c.name)}">${pic(c)}</button><span class="x"><b data-noi18n>${esc(c.name)}</b>${under}</span>${right}</div>`;
    return head('You') + `<div class="p">${me.waiting?.length ? h('Waiting for your OK') + me.waiting.map(c => li(c, `<button type="button" class="w s" data-c="${esc(c.id)}" style="color:#fff;font-weight:600">Look</button>`, `<span class="m" data-noi18n>by ${esc(c.maker.name)}</span>`)).join('') : ''}${me.reports?.length ? h('Reported') + me.reports.map(x => `<div class="li"><span class="x"><b data-noi18n>${esc(x.name)}</b><span class="m">${x.n}× ${esc(x.why)}</span></span><button type="button" class="w s" data-c="${esc(x.id)}" style="color:#fff">Look</button><button type="button" class="w s" data-fine="${esc(x.id)}">It's fine</button></div>`).join('') : ''}
      <label class="t" for="brw-n">Your name</label><input class="e" id="brw-n" maxlength="24" value="${esc(me.name)}"><label class="t" for="brw-t">Tips: your page</label><input class="e" id="brw-t" maxlength="200" inputmode="url" autocapitalize="off" autocorrect="off" placeholder="buymeacoffee.com/you" value="${esc(me.tip)}"><label class="t" for="brw-w">Tips: your Solana address from Phantom</label><input class="e" id="brw-w" maxlength="60" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Phantom, Receive, Solana, Copy" value="${esc(me.wallet)}" style="font-size:15px"><button type="button" class="w" data-keep hidden style="color:#fff;font-weight:600">Save</button>
      <div class="r" style="align-items:center;margin-top:26px;border-bottom:1px solid var(--l)"><span style="flex:1!important;color:#fff">Backup and recovery key<span class="d s" style="display:block">${keyed() ? 'On. Your key brings back everything.' : 'Without it, a lost phone means everything is lost.'}</span></span><button type="button" class="w" data-spare style="color:#fff;font-weight:600">${keyed() ? 'Open' : 'Turn on'}</button></div>
      ${h('Online')}${me.characters.map(c => li(c, `<button type="button" class="w s" data-off="${esc(c.id)}">Take down</button>`, c.waiting ? '<span class="m">Waiting for a first check</span>' : facts(c))).join('') || '<p class="d s">Nothing online yet.</p>'}
      ${h('On this phone')}${free.map(c => `<div class="li"><span class="g">${c.thumb ? `<img src="${esc(c.thumb)}" alt="">` : ''}</span><span class="x"><b data-noi18n>${esc(c.name)}</b></span><button type="button" class="w" data-share="${esc(c.id)}" style="color:#fff;font-weight:600">Share</button></div>`).join('') || '<p class="d s">Nothing else to share yet.</p>'}
      <button type="button" class="b q" data-new style="margin-top:26px">New character</button><button type="button" class="w" data-who="${esc(me.id)}" style="display:block;margin:12px auto 0;color:#fff">See my page</button>${me.dev ? `<p class="d s" style="text-align:center;margin-top:10px">${mb(me.used)} of ${Math.round(me.room / 1073741824)} GB used</p>` : ''}</div>`;
  },
  share() {
    const d = draft, full = d.shots.length === 3;
    return head('Share') + `<div class="p"><h2 class="n" data-noi18n style="margin:6px 0 16px">${esc(d.name)}</h2><div class="three">${[0, 1, 2].map(n => `<span class="g">${d.shots[n] ? `<img src="${esc(d.shots[n].url)}" alt="Picture ${n + 1}">` : ''}</span>`).join('')}</div><button type="button" class="w" data-pose ${full && !d.busy ? '' : 'disabled'}>${full ? 'Try other poses' : d.bad ? esc(d.bad) : 'Taking her pictures…'}</button>
      <label class="t" for="brw-a" style="margin-top:10px">About her, in one line</label><input class="e" id="brw-a" maxlength="160" value="${esc(d.about)}"><span class="t0">Topics</span><div class="ch">${TOPICS.map(t => `<button type="button" data-topic="${t}" aria-pressed="${d.topics.includes(t)}">${t}</button>`).join('')}</div>
      <label class="t" for="brw-f">Where is this model from?</label><input class="e" id="brw-f" maxlength="160" placeholder="I built it, AI, a website…" value="${esc(d.from)}"><div style="margin-top:26px"><div class="r"><span>Comes with</span><span>${esc(d.pack.has.join(', ') || 'Her personality')}</span></div><div class="r"><span>Size</span><span>${mb(d.blob.size)}</span></div>${d.adult ? '<div class="r"><span>For adults</span><span>18+</span></div>' : ''}</div><p class="d s">Your chats, memories and keys stay on your phone.</p>
      <label class="ck"><input type="checkbox" id="brw-ok" ${d.ok ? 'checked' : ''}><span>I'm allowed to share this model</span></label><button type="button" class="b" data-put ${full && !d.busy ? '' : 'disabled'} style="--p:0"><i></i><span>${d.busy ? 'Uploading…' : 'Put online'}</span></button></div>`;
  }
};
function draw(y = 0) { view.innerHTML = V[now.v](); view.scrollTop = y; for (const i of view.querySelectorAll('img')) if (i.complete && i.naturalWidth) i.classList.add('in');
  const r = view.querySelector('.roll'); if (r) { let was = 0; r.addEventListener('scroll', () => { const n = Math.round(r.scrollLeft / Math.max(1, wide)); if (n !== was) { was = n; view.querySelectorAll('.dots i').forEach((e, i) => e.classList.toggle('on', i === n)); } }, { passive: true }); } }
let wide = 390;
const stay = () => draw(view.scrollTop), go = v => { now.y = view.scrollTop; past.push({ ...now, cur, him }); now = { v }; draw(); };
function back() {
  if (draft?.busy) return say('Let the upload finish first.'); if (now.v === 'share') drop();
  const p = past.pop(); if (!p) return hide(); turn++; now = { v: p.v }; cur = p.cur; him = p.him; draw(p.y || 0);
}
const drop = () => { for (const s of draft?.shots || []) URL.revokeObjectURL(s.url); draft = null; };

/* ---------- she rests while you look around ---------- */
function rest() {
  clearTimeout(restT); if (!open || draft?.moving) return; const a = window.__av; window.__covered = true;
  if (a && !rests && !a.paused && !a.performing && !(a.talking > .05) && !(a.talkTarget > 0)) { a.paused = true; rests = true; } if (!rests) restT = setTimeout(rest, 500);
}
function wake() { clearTimeout(restT); window.__covered = false; if (rests) { rests = false; if (window.__av) window.__av.paused = false; } }
export function show() {
  if (open || !door()) return; if (!root) build(); wide = Math.min(560, innerWidth); open = true; past = []; now = { v: 'home' }; draw(); root.classList.add('on'); try { window.__voice?.stop?.(); } catch { } setTimeout(rest, 420); refresh(); who();
}
export function hide() {
  if (!open) return; if (draft?.busy) return say('Let the upload finish first.'); drop(); open = false; turn++; $('.ask').hidden = true; root.classList.remove('on'); wake(); setTimeout(() => { if (!open) view.textContent = ''; }, 420);   // her pictures are let go
}

/* ---------- from and to the server ---------- */
async function refresh() { try { const l = await ask('GET', '/list'); list = l; wrong = ''; cards_(); } catch (e) { if (!list) wrong = e.message; } if (open && now.v === 'home' && !(q && document.activeElement?.id === 'brw-q')) stay(); }
async function who() {
  if (!server()) return; try { me = await ask('GET', '/me', { me: true }); known = true; write('cmp_browse_me', me.id); role(me.dev); }
  catch (e) { if (e.status === 403) { me = null; known = true; write('cmp_browse_me', null); role(false); } else if (!me) wrong = e.message; }
  if (open && (now.v === 'you' && document.activeElement?.tagName !== 'INPUT' || now.v === 'home' && list && !list.length)) stay();
}
async function look(id) {
  const c = list?.find(x => x.id === id) || me?.characters.find(x => x.id === id) || me?.waiting?.find(x => x.id === id) || him?.characters?.find(x => x.id === id); if (!c) return; go_(c); if (c.waiting) return; const t = clock();
  try { const f = await ask('GET', '/c/' + id); if (t() && now.v === 'one' && cur?.id === id) { cur = f; const y = view.scrollTop, s = view.querySelector('.roll')?.scrollLeft || 0; if (!s) draw(y); } } catch (e) { if (t()) { say(e.message); if (e.status === 404) { list = list?.filter(x => x.id !== id) || null; back(); } } }
}
const go_ = c => { now.y = view.scrollTop; past.push({ ...now, cur, him }); cur = c; now = { v: 'one' }; draw(); };
async function fetchHer() {
  const c = cur, local = here(c.id);
  if (local) {   // V6.51.3: a big model takes a while on a phone, so the app's own loading screen stands there meanwhile
    const D = door(); let ok = true; voiced(local); if (D.now() !== local || D.loaded() !== local) { D.veil(local, true); hide(); D.sheet('home'); try { ok = await D.go(local); } catch (e) { console.warn('Browse, loading her', e); ok = false; } finally { setTimeout(() => D.veil(local, false), 250); } } else { hide(); D.sheet('home'); }
    if (ok) D.greet(); else D.say(`${c.name} didn't load. Close other apps and tap her in Characters.`); return;
  }
  if (load) return say('One download at a time.'); load = { id: c.id, p: 0 }; let last = 0; const paint = () => { const b = open && now.v === 'one' && cur?.id === c.id && view.querySelector('[data-get]'); if (b) { b.style.setProperty('--p', load.p); b.lastElementChild.textContent = Math.round(load.p * 100) + '%'; } }; paint();
  try {
    const f = c.profile ? c : await ask('GET', '/c/' + c.id), blob = await download(f, f.model, f.bytes, p => { load.p = p; const t = performance.now(); if (t - last > 90) { last = t; paint(); } });
    const id = await unpack(f, blob), g = got(); g[c.id] = id; write('cmp_browse_got', g); load = null; const e = read('cmp_browse_voice', {})[id]; tell(e ? `${c.name} is in your characters. Her real voice needs a ${SERVICE[e]} key: Settings, Voice.` : `${c.name} is in your characters.`);
    try { await ask('POST', `/c/${c.id}/got`, { me: true }); for (const x of [c, list?.find(x => x.id === c.id)]) if (x) x.downloads++; } catch { }
  } catch (e) { load = null; tell(e.message); }
  if (open && now.v === 'one' && cur?.id === c.id) stay();
}
// She was made with a voice service this phone had no key for. If it has one now, she gets her voice.
function voiced(id) { const w = read('cmp_browse_voice', {}), e = w[id], D = door(); if (!e || !D.voiceKey(e)) return; const all = D.get('charvoice2', {}); all[id] = { ...all[id], engine: e }; D.set('charvoice2', all); delete w[id]; write('cmp_browse_voice', w); if (D.now() === id) D.revoice(); }
async function star(n) {
  const c = cur; try { const send_ = () => ask('POST', `/c/${c.id}/rate`, { data: { stars: n }, me: true }); let r; try { r = await send_(); } catch (e) { if (e.status !== 403) throw e; await ask('POST', `/c/${c.id}/got`, { me: true }); r = await send_(); }
    const s = read('cmp_browse_stars', {}); s[c.id] = n; write('cmp_browse_stars', s); for (const x of [c, cur?.id === c.id && cur, list?.find(x => x.id === c.id)]) if (x) Object.assign(x, r); if (open && now.v === 'one' && cur?.id === c.id) stay(); } catch (e) { say(e.message); }
}
function takeDown(id) {
  const c = [...me.characters, ...(me.waiting || []), ...(list || [])].find(x => x.id === id); if (!c) return; const a = $('.ask');
  a.innerHTML = `<div><h3 data-noi18n>Take ${esc(c.name)} down?</h3><p class="d" style="margin-top:4px">She is gone from Browse. People who already have her keep her, also in their backup, and she stays on your phone.</p><div class="two"><button type="button" class="b q" data-no>Cancel</button><button type="button" class="b" data-yes="${esc(id)}">Take down</button></div></div>`; a.hidden = false;
}
async function gone(id) {
  $('.ask').hidden = true; try { await ask('DELETE', '/c/' + id, { me: true }); } catch (e) { return say(e.message); }
  const s = sent(); for (const k in s) if (s[k] === id) delete s[k]; write('cmp_browse_sent', s); me.characters = me.characters.filter(x => x.id !== id); if (me.waiting) me.waiting = me.waiting.filter(x => x.id !== id); if (me.reports) me.reports = me.reports.filter(x => x.id !== id); list = list?.filter(x => x.id !== id) || null; past = past.filter(p => p.cur?.id !== id || p.v !== 'one'); if (now.v === 'one') back(); else stay(); say('She is offline.');
}

/* ---------- people ---------- */
async function person(id) {
  const c = cur?.maker?.id === id ? cur.maker : { id, name: me?.id === id ? me.name : '' }; now.y = view.scrollTop; past.push({ ...now, cur, him }); him = { ...c, characters: null }; now = { v: 'who' }; draw(); const t = clock();
  try { const m = await ask('GET', '/m/' + encodeURIComponent(id)); if (t() && now.v === 'who') { him = m; draw(); } } catch (e) { if (t()) say(e.message); }
}
const panel = h => { $('.say').hidden = true; const a = $('.ask'); a.innerHTML = `<div>${h}</div>`; a.hidden = false; }, shut = () => { $('.ask').hidden = true; };
// Tips go straight from one person to the other: the maker's own page, or Phantom with everything filled in (Solana Pay). The app never touches money.
export const sol = (wallet, amount, name) => { const n = String(amount).replace(',', '.').trim(); return /^\d{1,4}(\.\d{1,9})?$/.test(n) && +n > 0 ? `solana:${wallet}?amount=${n.replace(/^0+(?=\d)/, '')}&label=${encodeURIComponent(name)}&message=${encodeURIComponent('Tip from Browse')}` : ''; };
let coins = '0.05';
function tip() {
  const m = now.v === 'who' ? him : cur.maker; panel(`<h3 data-noi18n>Tip ${esc(m.name)}</h3><p class="d" style="margin-top:4px">It goes straight to them.</p>${m.wallet ? `<div class="ch" style="margin-top:18px">${['0.01', '0.05', '0.1'].map(n => `<button type="button" data-sol="${n}" aria-pressed="${n === coins}">${n} SOL</button>`).join('')}</div><label class="t" for="brw-s" style="margin-top:14px">Or your own amount in SOL</label><input class="e" id="brw-s" inputmode="decimal" maxlength="12" value="${esc(coins)}"><button type="button" class="b" data-phantom style="margin-top:20px">Open Phantom</button><button type="button" class="w" data-copy style="display:block;margin:6px auto 0">Copy the address</button>` : ''}${m.tip ? `<a class="b ${m.wallet ? 'q' : ''}" href="${esc(m.tip)}" target="_blank" rel="noopener noreferrer" style="margin-top:${m.wallet ? 6 : 20}px;line-height:54px;text-decoration:none" data-noi18n>${esc(m.tip.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '').slice(0, 34))}</a>` : ''}`);
}
const copy = async (t, done) => { try { await navigator.clipboard.writeText(t); say(done); } catch { say('Copying didn\'t work. Hold your finger on it instead.'); } };
async function join() { const n = $('#brw-j').value; try { await ask('POST', '/join', { me: true, data: { name: n } }); await who(); stay(); if (!keyed()) window.__vault?.show(); } catch (e) { say(e.message); } }
// V6.59.0: the recovery key brings back everything, not only this page. It is made, shown and typed in vault.js
const keyed = () => window.__vault?.on;

/* ---------- sharing ---------- */
const print = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()))].map(x => x.toString(16).padStart(2, '0')).join('');   // the fingerprint of her model: the same file goes online only once
const wait = ms => new Promise(r => setTimeout(r, ms));
async function photos() {   // her photographer needs her on stage, with all her textures
  const d = draft, a = window.__av, D = door(), still = () => open && draft === d; d.shots.forEach(s => URL.revokeObjectURL(s.url)); d.shots = []; d.bad = ''; stay(); let back_ = null;
  try {
    if (D.now() !== d.id || D.loaded() !== d.id) { d.moving = true; wake(); const ok = await D.go(d.id); d.moving = false; if (!still()) return; if (!ok) throw 0; await wait(900); }
    rest(); for (let i = 0; i < 40 && still() && !(rests && a.texOK); i++) await wait(250); if (!still()) return;
    const S = await import('./cover-shot.js?v=6660'); back_ = await S.sharp(a, d.id, still);
    for (const name of POSES[d.set % POSES.length]) { if (!still()) break; const blob = await S.take(a, name, TONE, null, still); if (!blob) throw 0; if (!still()) break; keepWords(); d.shots.push({ blob, url: URL.createObjectURL(blob) }); stay(); await wait(80); } S.done();
    d.pack = pack(D.one(d.id), { get: D.get, body: read('bodyshape_' + d.id, null), pieces: D.pieces(), jiggles: !!a.jig?.length }); if (still()) { keepWords(); stay(); }
  } catch (e) { console.warn('pictures for Browse', e); if (still()) { d.bad = 'Her pictures didn\'t work. Go back and try again.'; stay(); } } finally { d.moving = false; back_?.(); }
}
const keepWords = () => { if (now.v !== 'share' || !draft) return; for (const [k, i] of [['about', '#brw-a'], ['from', '#brw-f']]) if ($(i)) draft[k] = $(i).value; if ($('#brw-ok')) draft.ok = $('#brw-ok').checked; };
export async function share(id) {
  const D = door(), c = D.one(id), f = await D.file(id); if (!f?.blob) return tell('Her model isn\'t on this phone.'); let ext = /\.(vrm|glb|gltf|fbx|pmx|pmd|zip|7z|rar)$/i.exec(f.name || '')?.[1]?.toLowerCase() || /\.(vrm|glb|gltf|fbx|pmx|pmd|zip|7z|rar)$/i.exec(f.blob.name || '')?.[1]?.toLowerCase();
  if (!ext) ext = await f.blob.slice(0, 4).text() === 'glTF' ? 'glb' : 'vrm';
  draft = { id, name: c.name, about: c.tagline && c.tagline !== 'Your character' ? c.tagline : '', topics: [], from: '', ok: false, adult: !!c.adult, blob: f.blob, ext, shots: [], set: 0, pack: pack(c, { get: D.get, body: read('bodyshape_' + id, null) }) };
  if (!open) show(); go('share'); photos();
}
async function put() {
  keepWords(); const d = draft; if (d.busy) return; if (!d.from.trim()) return say('Say where the model is from.'); if (!d.ok) return say('Confirm that you may share this model.'); d.busy = true; stay(); let id = null;
  const at = p => { const b = open && now.v === 'share' && view.querySelector('[data-put]'); if (b) { b.style.setProperty('--p', p); b.lastElementChild.textContent = Math.round(p * 100) + '%'; } };
  try {
    ({ id } = await ask('POST', '/up', { me: true, data: { name: d.name, about: d.about, topics: d.topics, from: d.from, adult: d.adult, allowed: true, print: await print(d.blob), bytes: d.blob.size, ext: d.ext, profile: d.pack } }));
    await send(`/up/${id}/model`, d.blob, p => at(p * .94)); for (let n = 0; n < d.shots.length; n++) { await send(`/up/${id}/shot/${n}`, d.shots[n].blob); at(.95 + n * .02); }
    const c = await ask('POST', `/up/${id}/online`, { me: true }), s = sent(); s[d.id] = id; write('cmp_browse_sent', s); if (!c.waiting) (list ||= []).unshift(c); me?.characters.unshift(c); if (me?.dev) me.used += c.bytes;
    d.busy = false; drop(); past = [{ v: 'home', y: 0 }]; cur = c; now = { v: 'one' }; draw(); say(c.waiting ? `${c.name} is uploaded. She goes online after a quick check.` : `${c.name} is online.`);
  } catch (e) { d.busy = false; if (id) ask('DELETE', '/c/' + id, { me: true }).catch(() => { }); if (open && draft === d) { stay(); say(e.message); } }
}

/* ---------- touch ---------- */
function typed(e) { if (e.target.id === 'brw-q') { q = e.target.value; view.querySelector('.grid').innerHTML = cards(); } else if (e.target.id === 'brw-s') { coins = e.target.value; for (const b of root.querySelectorAll('[data-sol]')) b.setAttribute('aria-pressed', b.dataset.sol === coins); } else if (['brw-n', 'brw-t', 'brw-w'].includes(e.target.id)) view.querySelector('[data-keep]').hidden = false; }
function tap(e) {
  if (e.target === $('.ask')) return void ($('.ask').hidden = true); const b = e.target.closest('button'); if (!b || b.disabled) return; const x = b.dataset, h = k => k in x;
  if (h('back')) back(); else if (h('c')) look(x.c); else if (h('get')) fetchHer(); else if (h('how')) { how = x.how; stay(); } else if (h('find')) { q = q === null ? '' : null; stay(); if (q !== null) $('#brw-q').focus(); }
  else if (h('again')) { wrong = ''; stay(); refresh(); who(); } else if (h('you')) { go('you'); who(); } else if (h('who')) person(x.who); else if (h('tip')) tip(); else if (h('sol')) { coins = x.sol; tip(); } else if (h('phantom')) { const u = sol((now.v === 'who' ? him : cur.maker).wallet, $('#brw-s').value, 'Browse'); if (!u) say('That amount doesn\'t work.'); else location.href = u; }
  else if (h('copy')) copy((now.v === 'who' ? him : cur.maker).wallet, 'Address copied.'); else if (h('join')) join(); else if (h('spare')) window.__vault?.show(); else if (h('rec')) window.__vault?.typing();
  else if (h('ok')) ask('POST', `/c/${x.ok}/ok`, { me: true }).then(async () => { await Promise.all([refresh(), who()]); back(); say('She is online.'); }).catch(r => say(r.message)); else if (h('fine')) ask('POST', `/c/${x.fine}/fine`, { me: true }).then(() => { me.reports = me.reports.filter(k => k.id !== x.fine); stay(); }).catch(r => say(r.message));
  else if (h('report')) panel(`<h3>What's wrong with this character?</h3><div class="ch" style="margin-top:16px">${['Somebody else\'s model', 'Looks like a child', 'A real person', 'Hateful', 'Spam'].map(t => `<button type="button" data-why="${esc(t)}">${esc(t)}</button>`).join('')}</div>`); else if (h('why')) { shut(); ask('POST', `/c/${cur.id}/report`, { me: true, data: { why: x.why } }).then(() => say('Thank you. We look at it.')).catch(r => say(r.message)); }
  else if (h('star')) star(+x.star); else if (h('notip')) say('This maker has no tip page yet.');
  else if (h('off')) takeDown(x.off); else if (h('no')) $('.ask').hidden = true; else if (h('yes')) gone(x.yes);
  else if (h('keep')) ask('PUT', '/me', { me: true, data: { name: $('#brw-n').value, tip: $('#brw-t').value, wallet: $('#brw-w').value } }).then(r => { Object.assign(me, r); for (const c of [...me.characters, ...(list || [])]) if (c.maker.id === me.id) c.maker = { ...c.maker, ...r }; stay(); say('Saved.'); }).catch(r => say(r.message));
  else if (h('share')) share(x.share); else if (h('new')) { hide(); document.querySelector('#newchar')?.click(); }
  else if (h('topic')) { keepWords(); const t = draft.topics; draft.topics = t.includes(x.topic) ? t.filter(k => k !== x.topic) : [...t, x.topic]; stay(); } else if (h('pose')) { keepWords(); draft.set++; photos(); } else if (h('put')) put();
}
export async function account() { show(); go('you'); await who(); }   // from Tips: just the page
/* ---------- the two ways in ---------- */
// At the end of "New character": keep her private, or share her. Only on a phone that may upload.
const choice = () => server() && read('cmp_browse_me', null) ? '<div class="grp"><h3>Who can have this character?</h3><div class="seg" id="crwho" style="grid-template-columns:1fr 1fr"><button type="button" data-w="me" aria-pressed="true">Only me</button><button type="button" data-w="all" aria-pressed="false">Share in Browse</button></div></div>' : '';
document.addEventListener('click', e => { const b = e.target.closest?.('#crwho button'); if (b) for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); else if (e.target.closest?.('#browsemore')) show(); });
// V6.62.1 Store Wall: the card on the Characters page shows who is really in the store.
// - Without pictures it is a medium bar with the words and the button. That is a finished look of its own: no empty frames, no spinner.
// - The pictures come in the background, small (they are 92 points wide), and only once ALL of them are ready they appear together.
// - Then they are kept on the phone: from the next time on they are there at once, also without a connection. The store is asked again at most
//   once a day, and a new set is shown the next time the page opens, never swapped under your eyes.
// - Fewer than two characters or four pictures in the store: it stays the bar.
// Nine places: first everybody's first picture, the best rated first, then their second and third.
export const wall = (chars, n = 9) => { const all = [0, 1, 2].flatMap(k => chars.filter(c => c.shots?.[k]).map(c => [c, c.shots[k]])); return all.length < 4 || new Set(all.map(x => x[0].id)).size < 2 ? [] : all.slice(0, n); };
const WALL = 'wall/store', DAY = 864e5; let hung = false, asked = false;
async function small(url) {   // one picture, cut to the frame and made small
  const r = await fetch(url); if (!r.ok) throw Error('picture ' + r.status); const src = URL.createObjectURL(await r.blob()), i = new Image();
  try { i.src = src; await i.decode(); const c = document.createElement('canvas'), W = c.width = 230, H = c.height = 295, k = Math.max(W / i.naturalWidth, H / i.naturalHeight), w = i.naturalWidth * k, h = i.naturalHeight * k, x = c.getContext('2d'); x.fillStyle = '#6d3a53'; x.fillRect(0, 0, W, H); x.drawImage(i, (W - w) / 2, (H - h) * .2, w, h); return c.toDataURL('image/jpeg', .84); } finally { URL.revokeObjectURL(src); }
}
async function hang(pics, grow) {   // grow: they have just arrived while you look, so the bar opens up; kept ones are simply there
  if (hung) return; hung = true; const card = document.querySelector('#browsemore');
  await Promise.all(pics.map(p => { const i = new Image(); i.src = p; return i.decode().catch(() => { }); }));
  [...card.querySelectorAll('.wl>i')].forEach((col, x) => [...col.children].forEach((b, y) => { const i = new Image(); i.alt = ''; i.src = pics[(x + (y % 3) * 3) % pics.length]; b.replaceChildren(i); }));
  if (!grow) card.style.transition = 'none'; card.classList.toggle('grow', !!grow); card.classList.add('full'); if (!grow) setTimeout(() => { card.style.transition = ''; }, 100);
}
async function front() {
  if (asked) return; asked = true; const was = await records('readonly', s => s.get(WALL)).catch(() => null);
  if (was?.pics?.length) { hang(was.pics); if (Date.now() - was.at < DAY) return; }
  try {
    const l = list || await ask('GET', '/list'), w = wall(sorted(l, 'top')), sig = w.map(([c, s]) => c.id + '/' + s).join(); list ||= l;
    if (!w.length) { if (was) await records('readwrite', s => s.delete(WALL)); return; }
    let pics = was?.pics; if (was?.sig !== sig) { pics = []; for (const [c, s] of w) pics.push(await small(file(c, s))); }   // one after the other: the phone has other things to do
    await records('readwrite', s => s.put({ at: Date.now(), sig, pics }, WALL)).catch(() => { }); hang(pics, true);
  } catch { asked = false; }   // no connection: again the next time the page opens
}
{ const page = document.querySelector?.('#sh-chars'); if (page) new MutationObserver(() => { if (page.classList.contains('open')) front(); }).observe(page, { attributes: true, attributeFilter: ['class'] }); }
const created = id => { if (document.querySelector('#crwho [data-w=all]')?.getAttribute('aria-pressed') !== 'true') return false; share(id); return true; };
window.__browse = { show, hide, share, choice, created, account, account_: who, get open() { return open; } };
