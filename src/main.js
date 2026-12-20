const BUILD = '1797109191';
import { scanWardrobe, applyWardrobe } from './wardrobe.js';
import { initI18n, missing as langMissing, speakIn, quips as langQuips, activate as useLang, download as getLang, downloadState, removeLang, isReady, MAX_LANGS, lang as curLang, myLangs, SUGGEST, speechLang, jsonRule, isEnglish } from './i18n.js';
import { Manpu, MANPU } from './manpu.js';
import { MicWave } from './micwave.js';
import { Avatar } from './avatar.js';
import { Voice } from './voice.js';
import { think, suggestMoves, parseReply, PROVIDERS, greet, ask, explicitOK, serviceName, SPICE } from './brain.js';
import { Paths, PATHS, TIER_PTS } from './paths.js';
import { Bond, UNLOCKS, LEVEL_XP, extractBond, guessBond, guessFacts } from './bond.js';
import { ROSTER, GENERIC } from './characters.js';
import { Life, getPlace, nowContext } from './life.js';
import { MoodDay, NEEDS, tasteOf, MULT, fitOf } from './mood.js';
import { createGame } from './game.js';
import { createDance } from './rhythm.js';
let game = null, gameTalk = false, dance = null;   // dance: Dance Floor (rhythm.js)
const playing = () => !!game?.on || !!dance?.on;   // Mind Cards (game.js): while it runs, only the game makes her speak

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const store = {
  get(k, d) { try { const v = localStorage.getItem('cmp_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cmp_' + k, JSON.stringify(v)); } catch { } },
};

// ---------- characters: built-in packs + models imported on this phone
const imports = store.get('imports', []);              // [{ id, name }]  (model files live in IndexedDB)
const hiddenChars = () => store.get('hiddenChars', []);
const chars = () => [...ROSTER.filter(c => !hiddenChars().includes(c.id)), ...imports.map(i => ({ ...GENERIC(i.name), id: i.id, model: 'private', imported: true }))];
// Older saved profiles told her to talk "over a holo-link from the Badlands" and stay in character: drop that so she lives in the present.
const fixOld = o => { if (o && typeof o.backstory === 'string') o.backstory = o.backstory.replace(/\s*You talk to the user over a holo-link from the Badlands\./, '').replace(/Stay fully in character as Panam; never/, 'You are Panam; never'); return o; };
const overrides = id => fixOld(store.get('charprof_' + id, id === 'shibu' ? store.get('profile', {}) : {}));
const packOf = id => { const c = chars().find(x => x.id === id) || ROSTER[0]; return { ...c, ...overrides(id) }; };
let current = store.get('current', 'shibu');
if (!chars().some(c => c.id === current)) current = 'shibu';
const profile = {};
const loadProfile = () => { const c = packOf(current); for (const k of Object.keys(profile)) delete profile[k]; Object.assign(profile, { name: c.name, persona: c.persona, style: c.style, backstory: c.backstory || '' }); };
loadProfile();
const brainCfg = store.get('brain', { provider: 'demo', key: '', base: '', model: '' });
initI18n(brainCfg);   // the app in your language (translated once by your AI, kept on this phone)
if (brainCfg.provider === 'sambanova') Object.assign(brainCfg, { provider: 'openrouter', key: brainCfg.saved?.openrouter?.key || '', base: '', model: '' });   // removed service
const prefs = store.get('prefs5', { scene: 'black', captions: true, xp: 0 });
const avatar = new Avatar($('#stage'));
const voice = new Voice(avatar);
Object.assign(voice.cfg, store.get('voice', {}));
// the robot device voice is never on unless picked on purpose
if (voice.cfg.engine === 'device' && !store.get('voice', {}).deviceChosen) voice.cfg.engine = 'none';
let bond = new Bond(current);
let life = new Life(current);
let mday = new MoodDay(current);
let pendingQ = null, pendingChoices = null, pendingMoves = null, lastQAt = 0, turnNote = '', chipScored = false;   // her question waiting for your answer / answers she suggested
let place = null;   // their city + weather, only if they switched it on
const refreshPlace = (ask = false) => prefs.locate ? getPlace(ask).then(p => (place = p)).catch(() => null) : Promise.resolve(null);
const paths = () => new Paths(bond);
const romanceOn = () => !!packOf(current).adult && (prefs.mode || 'normal') !== 'family';
const mind = () => bond.prompt() + '\n' + paths().prompt({ adult: romanceOn(), level: bond.stage }) + '\n' + stageText() + life.prompt(bond.stage, place) + '\n' + herself() + awareText();
// Who she is right now: today's mood and what it wants, her own taste, and the freedom to say no.
const adultOK = () => romanceOn() && (prefs.mode === 'adult' || prefs.mode === 'ultra') && explicitOK(brainCfg);
// Ultra only runs with an adult character on a brain that allows it; otherwise she stays at Normal
const effMode = () => { const m = prefs.mode || 'normal'; if ((m === 'adult' || m === 'ultra') && !explicitOK(brainCfg)) return 'normal'; if (m === 'ultra' && !packOf(current).adult) return 'normal'; return m; };
const ultraOn = () => effMode() === 'ultra';
const moodOpts = () => ({ level: bond.level, adult: adultOK(), ultra: ultraOn() });
function herself() {
  mday.sync(life.s.day?.mood || '', moodOpts());
  const L = [mday.prompt()];
  if (turnNote) { L.push(turnNote); turnNote = ''; }
  if (pendingQ) L.push(`You just asked them: "${pendingQ.q}" Your own honest answer would be: "${tasteOf(current, pendingQ)}". React to what they answer like a real person: delighted if you agree, playfully argue or tease if you don't, maybe say why. Keep it short.`);
  L.push(`You are a person, not a puppet. If they ask you to dance, do push-ups or show off and you are tired (energy now ${Math.round((avatar.energy ?? 1) * 100)}%), annoyed, or it doesn't fit your mood, you can say no, bargain ("only if you...") or suggest something else instead. Usually you're happy to, though.`);
  L.push('After your reply, always add ONE hidden line for the app: [moves: kind: text | kind: text | kind: text] = three short, genuinely different things THEY could say next to carry on this exact conversation (their voice, 2-6 words each; kind is one of play, comfort, chill, talk, curious, share, flirt). But if you just asked them a direct question, add [choices: answer | answer | answer] with their likely answers instead.');
  return L.join('\n');
}
// characters like Panam change as they get to know you (stage = closeness 1-10)
function stageText() { const st = packOf(current).stages; if (!st) return ''; const k = Object.keys(st).map(Number).filter(n => n <= bond.stage).sort((a, b) => b - a)[0]; return k ? 'How you are with them right now: ' + st[k] + '\n' : ''; }
let history = bond.history(), busy = false, runId = 0;

// ---------- small UI helpers
// Short plain-language version of any service error (the full text stays in the console for debugging).
function shortErr(e) {
  if (e instanceof TypeError) return 'no connection';
  const m = String(e?.message || e || '').toLowerCase(); console.warn(e);
  if (/invalid.*key|api key|unauthor|401|403|permission|forbidden|incorrect/.test(m)) return 'key not accepted';
  if (/quota|rate|429|limit|exhaust|credit|billing|payment|402/.test(m)) return 'limit reached';
  if (/model|404|not found|decommission|no longer/.test(m)) return 'model unavailable';
  if (/timeout|timed out|5\d\d|overload|unavailable/.test(m)) return 'service busy';
  return 'something went wrong';
}
// Small pill: sized to its text, short by default, a bit longer for longer messages.
const toast = (msg, ms) => { const t = $('#toast'); msg = String(msg).replace(/\s+/g, ' ').trim(); const lim = ms >= 5000 ? 200 : 90; if (msg.length > lim) msg = msg.slice(0, lim - 2).replace(/\s\S*$/, '') + '…';
  t.textContent = msg; t.classList.remove('off'); void t.offsetWidth; t.classList.add('pop'); clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.classList.add('off'); t.classList.remove('pop'); }, Math.min(ms || 9e9, 1800 + msg.length * 35)); };
const MOOD = { neutral: 'calm', happy: 'happy', angry: 'annoyed', sad: 'sad', surprised: 'surprised', relaxed: 'relaxed', shy: 'flustered', tired: 'exhausted' };
let moodNow = 'neutral';
const setMood = e => { moodNow = e; $('#mood').textContent = MOOD[e] || e; avatar.setMoodLight(e); };
const who = () => { if (!profile?.name) return ''; const c = packOf(current) || {}; const col = c.accent || c.portrait || ''; return `<b class="spk"${col ? ` style="--acc:${esc(col)}"` : ''}>${esc(profile.name)}</b>`; };
const says = (t) => caption(who() + esc(t));   // her own words: name on top
const caption = (html) => { const c = $('#caption'); if (!prefs.captions || !html) { c.classList.add('off'); return; } c.innerHTML = html; c.classList.remove('off'); };
// Progress rings: always show a little arc + a glowing tip so you can see where you are.
const ringFrac = f => Math.max(0.04, Math.min(1, f));
function tipAt(el, cx, r, f) { const a = 2 * Math.PI * f; el.setAttribute('cx', cx + r * Math.cos(a)); el.setAttribute('cy', cx + r * Math.sin(a)); }
// One clock drives arc + dot together (same easing, every display frame), so the dot rides the arc's end exactly.
const ease = k => 1 - Math.pow(1 - k, 4);
function ringAnim(arc, tip, c, r, from, to, ms, delay = 0) {
  const len = 2 * Math.PI * r; const tok = arc._tok = (arc._tok || 0) + 1;
  const set = f => { arc.style.strokeDashoffset = len * (1 - f); tipAt(tip, c, r, f); };
  set(from); const t0 = performance.now() + delay;
  (function step(t) { if (arc._tok !== tok) return; const k = Math.max(0, Math.min(1, (t - t0) / ms)); set(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(step); })(performance.now());
}
let miniF = null;
function renderLevel() {
  const pr = bond.progress, f = ringFrac(pr.frac);
  $('#lv').textContent = bond.level;
  ringAnim($('#lvarc'), $('#lvtip'), 17, 15, miniF ?? f, f, miniF == null ? 1 : 1100); miniF = f;
}
function xpPop(n) {
  if (!n) return; const w = $('#who'); w.classList.remove('gain'); void w.offsetWidth; w.classList.add('gain');
  const t = Object.assign(document.createElement('span'), { className: 'xpf', textContent: '+' + n + ' XP' }); w.appendChild(t); setTimeout(() => t.remove(), 1400);
}
// ---------- Spark and Anger meters (per character). Sweet, romantic messages charge her Spark; rudeness, crossing
// lines and pestering charge her Anger. Each charge flashes in the top-left pill for a moment (its own colour and
// icon, the percentage climbing), then the pill goes back to normal. A full Spark ends in a kiss (a blown one early
// on, a real one once unlocked); a full Anger ends in the kick. Both cool down slowly on their own.
const METER = {
  spark: { name: 'Spark', words: ['A flicker', 'Warming up', 'Heating up', 'Almost there…', 'Full!'], color: '#ff7fa8', icon: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" fill="currentColor" stroke="none"/></svg>', perMin: 0.06 },
  anger: { name: 'Anger', words: ['Annoyed', 'Irritated', 'Fuming', 'About to snap', 'That\'s it!'], color: '#ff5a5f', icon: '<svg viewBox="0 0 24 24"><path d="M9 4c0 3-2 4-5 4M15 4c0 3 2 4 5 4M9 20c0-3-2-4-5-4M15 20c0-3 2-4 5-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>', perMin: 1 },
};
function meterGet(kind) {
  const m = (bond.rel.meters = bond.rel.meters || {})[kind] || (bond.rel.meters[kind] = { v: 0, t: Date.now() });
  const mins = (Date.now() - m.t) / 60000; m.v = Math.max(0, m.v - mins * METER[kind].perMin); m.t = Date.now();   // cools down on its own
  return m;
}
let meterQ = Promise.resolve();
function meterAdd(kind, amt, { delay = 0 } = {}) {
  amt = Math.round(amt); if (amt <= 0) return false;
  const m = meterGet(kind), from = m.v; m.v = Math.min(100, m.v + amt); bond.persist();
  const to = m.v; meterQ = meterQ.then(() => meterFlash(kind, from, to, delay));
  return to >= 100;
}
function meterFlash(kind, from, to, delay) {
  return new Promise(res => setTimeout(() => {
    const w = $('#who'), M = METER[kind], arc = $('#lvarc');
    if (!w) return res();
    let mt = w.querySelector('.mt'); if (!mt) { mt = document.createElement('div'); mt.className = 'mt'; mt.innerHTML = '<div class="n"></div><div class="m"></div>'; w.prepend(mt); }
    let mi = w.querySelector('.ring i.mi'); if (!mi) { mi = document.createElement('i'); mi.className = 'mi'; w.querySelector('.ring').appendChild(mi); }
    mi.innerHTML = M.icon; mt.children[0].textContent = M.name; mt.children[1].textContent = M.words[Math.min(4, Math.floor(to / 25))];   // no numbers: the ring shows how full, a word says how it feels
    // the pill grows smoothly to fit the meter's words (and the card on the right makes room), then shrinks back
    const folded = document.body.classList.contains('mqopen');   // name pill folded to its ring: the ring alone shows it
    const cur = w.offsetWidth;
    w.style.setProperty('--mc', M.color); w.classList.add('meter'); w.classList.toggle('full', to >= 100);
    if (!folded) {
      const need = Math.ceil(6 + 30 + 8 + mt.scrollWidth + 14);
      if (need > cur) { w.style.width = cur + 'px'; void w.offsetWidth; w.style.width = need + 'px'; setTimeout(mqSize, 20); }
    }
    ringAnim(arc, $('#lvtip'), 17, 15, from / 100, to / 100, 900, 120);
    setTimeout(() => {
      w.classList.remove('meter', 'full');
      if (w.style.width) { w.style.width = cur + 'px'; setTimeout(() => { w.style.width = ''; mqSize(); }, 520); setTimeout(mqSize, 20); }
      miniF = null; renderLevel(); setTimeout(res, 560);
    }, 2600);
  }, delay));
}
const TITLES = ['Strangers', 'Acquaintances', 'Getting along', 'Friends', 'Good friends', 'Close friends', 'Best friends', 'Inseparable', 'Kindred spirits', 'Legendary bond'];
function feeling(r, name) {
  const top = [['trust', r.trust, 'trusts you'], ['affection', r.affection, 'really likes you'], ['fun', r.fun, 'has a blast with you']].sort((a, b) => b[1] - a[1]);
  const low = top[2];
  if (top[0][1] < 45) return `${name} is still figuring you out.`;
  let s = `${name} ${top[0][1] >= 80 ? '' : 'mostly '}${top[0][2]}`;
  if (top[1][1] >= 60) s += ` and ${top[1][2]}`;
  if (low[1] < 35) s += `, but ${low[0] === 'trust' ? 'trust is shaky' : low[0] === 'fun' ? 'things feel a bit serious' : 'she keeps some distance'}`;
  return s + '.';
}
// Level-up celebration: confetti, light pulse, banner, a cheer and a random dance.
function confetti(ms = 4200) {
  const c = $('#confetti'), x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
  c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#ffffff', '#ffd166', '#ff6b9a', '#7cd4ff', '#b69cff', '#9ff0c4'];
  const P = [], R = (a, b) => a + Math.random() * (b - a);
  // Two cannons from the bottom corners shooting up over the whole screen, plus a soft rain from the top.
  for (let i = 0; i < 220; i++) {
    const kind = i % 3, left = kind === 0;
    const p = kind === 2
      ? { x: R(0, W), y: R(-H * 0.6, -10), vx: R(-1, 1), vy: R(1, 3) }
      : { x: left ? R(-10, 20) : R(W - 20, W + 10), y: H * R(0.85, 0.95), vx: (left ? 1 : -1) * R(2.5, 8), vy: -R(14, 24) * (H / 844) };
    Object.assign(p, { w: R(6, 12), h: R(3, 7), r: R(0, 6), vr: R(-0.3, 0.3), f: R(0, 6), c: cols[i % cols.length] });
    P.push(p);
  }
  const t0 = performance.now(); let tp = t0;
  (function step(t) {
    const el = t - t0, k = Math.min(4, (t - tp) / 16.7); tp = t; x.clearRect(0, 0, W, H); // time-based: same speed at any frame rate
    const fade = Math.max(0, Math.min(1, (ms - el) / 1000));
    for (const p of P) {
      p.vy = Math.min(p.vy + 0.35 * k, 2.6 + Math.sin(p.f) * 0.8); p.vx *= Math.pow(0.99, k); p.f += 0.12 * k;
      p.x += (p.vx + Math.sin(p.f) * 0.9) * k; p.y += p.vy * k; p.r += p.vr * k;
      x.save(); x.globalAlpha = fade; x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.cos(p.f));
      x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore();
    }
    if (el < ms) requestAnimationFrame(step); else x.clearRect(0, 0, W, H);
  })(t0);
}
// Level up: the screen slowly washes into her color, the old number rolls away and the new one rises in.
// Her lines are pre-recorded in her voice (see prepLevelLines), so they follow each other with no waiting:
// "Wait, we just hit level 7!" → "This calls for a dance!" → the dance → a blown kiss with "Mwah!" right on the kiss.
// test = just a preview: nothing is saved, no progress changes.
const LV_LINES = l => [`Wait, we just hit level ${l}!`, 'This calls for a dance!', 'Mwah!'];
// Arrows of light rising behind her: different sizes and depths (far ones softer), in her colour and white.
function levelArrows(color) {
  const box = $('#lvarrows'); box.innerHTML = '';
  const n = 16, out = [];
  for (let k = 0; k < n; k++) {
    const far = Math.random(), s = Math.round(34 + (1 - far) * 120), x = 50 + (Math.random() - 0.5) * (k % 3 ? 70 : 105);
    const c = Math.random() < 0.3 ? '#ffffff' : color, id = 'la' + k;
    const shape = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".35" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>
         <path d="M50 4 L94 50 Q100 57 91 57 L68 57 L68 196 L32 196 L32 57 L9 57 Q0 57 6 50 Z" fill="url(#${id})"/>`;
    out.push(`<i style="--x:${x.toFixed(1)}%;--s:${s}px;--b:${(far * far * 5).toFixed(1)}px;--o:${(0.35 + (1 - far) * 0.55).toFixed(2)};--dur:${(2.2 + far * 1.2).toFixed(2)}s;--dl:${Math.round(k * 95 + Math.random() * 120)}ms;--rise:${Math.round(70 + (1 - far) * 50)}vh;--dx:${Math.round((Math.random() - 0.5) * 30)}px"><svg viewBox="0 0 100 200">${shape}</svg></i>`);
  }
  box.innerHTML = out.join('');
  clearTimeout(box.t); box.t = setTimeout(() => { box.innerHTML = ''; }, 5200);
}
async function levelUp(l, test = false) {
  const u = UNLOCKS.filter(x => x[0] === l).map(x => x[1]).join(' · ');
  const x = $('#lvx'); x.classList.remove('on'); void x.offsetWidth;
  x.style.setProperty('--lc', portraitColor(current));
  x.querySelector('.old').textContent = Math.max(1, l - 1); x.querySelector('.new').textContent = l;
  x.querySelector('p').textContent = u ? 'Unlocked: ' + u : `You and ${profile.name} are getting closer`;
  x.classList.add('on'); clearTimeout(x.t); x.t = setTimeout(() => x.classList.remove('on'), 6200);
  levelArrows(portraitColor(current));
  try { navigator.vibrate && navigator.vibrate([30, 60, 30, 60, 140]); } catch { }
  voice.stop(); const my = ++runId;
  const [l1, l2, l3] = LV_LINES(l);
  // level up: the Northern Soul spin, then the blown kiss (another dance only if the spin isn't loaded)
  const all = Object.keys(DANCE_INFO).filter(d => avatar.clips?.[d] && d !== lastDance);
  const d = avatar.clips?.northern_soul_spin ? 'northern_soul_spin' : all[Math.floor(Math.random() * all.length)];
  // the dance starts right away; her lines play over it, and the blown kiss at the end gets its "Mwah!"
  avatar.setEmotion('happy', 1); setMood('happy');
  if (d) { lastDance = d; avatar.perform(d, 1, 'gesture_blow_kiss'); }
  const dd = d ? avatar.clips[d].duration || 4 : 0, kd = avatar.clips.gesture_blow_kiss?.duration || 3;
  feel('sparkles', { force: true, delay: 2600 });
  if (d) setTimeout(() => { if (my !== runId) return; feel(romanceOn() ? 'hearts' : 'sparkles', { force: true }); says(l3); voice.speak(l3).then(() => { if (my === runId) caption(''); }); }, (dd + kd * 0.42) * 1000);
  setTimeout(() => { if (my === runId) { avatar.setEmotion('neutral'); setMood('neutral'); } prepLevelLines(); }, (dd + kd) * 1000 + 500);
  await new Promise(r => setTimeout(r, 500)); if (my !== runId) return;
  says(l1); await voice.speak(l1); if (my !== runId) return;
  says(l2); await voice.speak(l2); if (my !== runId) return;
  caption('');
}
// Record the next level's lines ahead of time, quietly, when she isn't talking (Fish / OpenAI voices).
let prepping = false;
async function prepLevelLines() {
  if (prepping || !voice.canKeep()) return; prepping = true;
  try { for (const t of LV_LINES(Math.min(19, bond.level + 1))) { while (busy) await new Promise(r => setTimeout(r, 3000)); await voice.prerecord(t); } } catch { } finally { prepping = false; }
}
setTimeout(prepLevelLines, 15000);
// Talk button: a soft wave of light in her colour that follows your voice while the mic is on
const micWave = new MicWave($('#mic')); window.__mw = micWave;
new MutationObserver(() => { if ($('#mic').classList.contains('live')) { micWave.setColor(portraitColor(current)); micWave.start(micWave.an); } else micWave.stop(); }).observe($('#mic'), { attributes: true, attributeFilter: ['class'] });

// Comic symbols in her behaviour. They show up only for real moments (she's annoyed after being poked, lit up by a
// compliment, dozing off), at most every ~25 s, never the same one twice in a row soon after, and never while a
// page or card covers her. Big moments (level up, you made her day, a blown kiss) always get theirs.
const fxGate = { last: 0, kind: '' };
// Staged moments (kiss cam, kiss close, kick): a strict sequence. Starting one clears every effect and stops any
// other one; nothing else may appear while it runs or for a few seconds after its own last effect.
let stage = null, stageQuietUntil = 0;
const stageQuiet = () => !!stage || playing() || Date.now() < stageQuietUntil;
function startStage(name) {
  avatar.stopStage(); stopStamp(); manpu.clear(); voice.stop(); voice.unlock?.();
  stage = name; stageQuietUntil = 0;
}
let stageDone = null;
avatar.onStageEnd = () => { stage = null; stageQuietUntil = Date.now() + 8000; const d = stageDone; stageDone = null; d && d(); };
// play a staged moment from the story and wait for it to finish (she speaks her line after)
function runStage(kind, pickKiss) {
  return new Promise(res => {
    let ok = false;
    if (kind === 'kick') { startStage('kick'); ok = avatar.kickCamera('test_kick_cam'); if (ok) { bond.rel.lastKick = Date.now(); kickLog().push(Date.now()); bond.rel.angerLog = []; touch.n = 0; } }
    else {
      const close = pickKiss ? pickKiss === 'close' : kissCloseOk() && Math.random() < 0.6;
      startStage(close ? 'kiss close' : 'kiss cam'); kissMode = close ? 'close' : 'grab'; if (!close) readyKissSound();
      ok = close ? avatar.kissClose('test_kiss_cam') : avatar.grabKiss('test_kiss_cam');
      if (ok) { bond.rel.lastKiss = Date.now(); bond.rel.kisses = (bond.rel.kisses || 0) + 1; }
    }
    bond.persist();
    if (!ok) { stage = null; return res(); }
    stageDone = res; setTimeout(() => { if (stageDone === res) { stageDone = null; res(); } }, 12000);   // never hang
  });
}
function feel(kind, { p = 1, force = false, delay = 0, scripted = false } = {}) {
  if (!kind || Math.random() > p) return false;
  if (!scripted && stageQuiet()) return false;   // a staged moment plays only its own effects, in its own order
  const now = Date.now();
  if (!scripted && kind === fxGate.kind && now - fxGate.last < 4000) return false;   // never the same one stacked on itself
  if (!force && (now - fxGate.last < 25000 || (kind === fxGate.kind && now - fxGate.last < 90000))) return false;
  fxGate.last = now + delay; fxGate.kind = kind;
  setTimeout(() => { if (!scripted && stageQuiet()) return; if (mode === 'home' && !document.body.classList.contains('paged')) manpu.play(kind); }, delay);
  return true;
}
// what her reply feels like, from her emotions in it and what you just said
const SWEET = /\b(love you|cute|adorable|beautiful|gorgeous|pretty|kiss|miss(ed)? you|sweet ?heart|babe|baby|darling|handsome|hot)\b/i;
function fxForReply(parts, userText) {
  const emos = parts.map(p => p.emotion), has = e => emos.includes(e);
  const sweet = SWEET.test(userText || '');
  if (has('angry')) return ['anger', 0.55];
  if (has('shy')) return [sweet && romanceOn() && Math.random() < 0.5 ? 'hearts' : 'blush', 0.65];
  if (sweet && has('happy')) return [romanceOn() ? 'hearts' : 'blush', 0.5];
  if (has('surprised')) return [['excl', 'surprise', 'startled'][Math.floor(Math.random() * 3)], 0.45];
  if (has('sad')) return ['sigh', 0.4];
  if (has('tired')) return ['sleepy', 0.4];
  if (has('happy')) return [Math.random() < 0.65 ? 'sparkles' : 'notes', 0.22];
  if (has('relaxed')) return ['notes', 0.12];
  return [null, 0];
}

// Comic symbols: a test tray to preview every one of them on her
const manpu = new Manpu($('#mpfx'), avatar); window.__mp = manpu;

// ---------- model loading
let defaultUrl;
async function packedModel() {
  const inline = document.getElementById('model-data');
  if (!inline) return 'shibu.vrm'; // hosted build: model is a normal file next to the page
  const bin = Uint8Array.from(atob(inline.textContent.trim()), c => c.charCodeAt(0));
  return URL.createObjectURL(new Blob([bin], { type: 'model/gltf-binary' }));
}
async function loadModel(url, label, { fresh = false } = {}) {
  try {
    if (url === 'default') url = defaultUrl || (defaultUrl = await packedModel());
    let rep = await avatar.load(url, p => $('#loadbar').style.width = (p * 100).toFixed(0) + '%');
    // a picture failed even after its retries: give the phone a moment to free memory, then load her once more
    if (avatar.texFail) { await new Promise(r => setTimeout(r, 700)); rep = await avatar.load(url); if (avatar.texFail) toast(avatar.texTier() === 'low' ? 'Some of her textures didn\'t load. Close other apps and reopen.' : 'Some of her textures didn\'t load. Graphics: Low fixes this.', 7000); }
    // Shibu's red hair clip: hidden
    if (url === defaultUrl || /shibu\.vrm/.test(url)) avatar.vrm?.scene.traverse(o => { if (o.isMesh && [].concat(o.material).some(m => /HAIR_02/.test(m?.name || ''))) o.visible = false; });
    await avatar.loadAnims(['idle_default', 'breathing_idle', 'idle_shift_weight', 'idle_bored_nails', 'idle_swat_fly', 'idle_dozing_off', 'idle_yawn', 'idle_tired_wobbly', 'rumba', 'hiphop', 'arms_hiphop', 'northern_soul', 'northern_soul_spin', 'angry', 'defeated', 'praying', 'pushup_down', 'pushup_up', 'gesture_blow_kiss', 'talk_casual_attitude', 'talk_easygoing', 'talk_passionate', 'talk_sassy', 'talk_frustrated', 'talk_pointing_fed_up', 'talk_secret', 'test_kiss_cam', 'test_kick_cam'].map(n => 'anims/' + n + '.json').map(u => u + '?v=' + BUILD));
    $('#rig').innerHTML = Object.entries(rep).map(([k, v]) => `<li class="${v ? '' : 'fill'}">${esc(k)}${v ? '' : ' · auto'}</li>`).join('');
    if (avatar.importNote && fresh) toast(avatar.importNote, 6000); else if (label) toast(`${label} is ready.`);   // the model report only right after you add it
    wardList = null; queueMicrotask(refreshWardrobe);
    return true;
  } catch (e) { toast(e.friendly ? e.message : 'Could not load that model', e.friendly ? 7000 : undefined); return false; }
}

// ---------- conversation
// Dance choice: named style > the AI's pick > her mood. Within a style, never the same dance twice in a row.
const DANCE_STYLES = {
  hiphop: { clips: ['hiphop', 'arms_hiphop'], words: /hip ?hop|rap|hype|party|crazy|wild|club|arms/i, moods: ['happy', 'surprised', 'angry'] },
  soul: { clips: ['northern_soul', 'northern_soul_spin'], words: /soul|retro|funk|disco|old ?school|70s|80s|groove|footwork|energ|upbeat/i, moods: ['happy', 'surprised'] },
  rumba: { clips: ['rumba'], words: /rumba|latin|salsa|slow|smooth|romantic|sexy|sensual|elegant|calm/i, moods: ['relaxed', 'shy', 'sad', 'neutral'] },
};
let lastDance = null;
// What she can do right now, told to the AI every turn.
const DANCE_INFO = {
  hiphop: ['Hip hop', 'energetic step hip hop (hype, party, fun)'],
  arms_hiphop: ['Arms hip hop', 'hip hop with big arm moves (hype, showy)'],
  northern_soul: ['Northern soul', 'retro funky soul footwork (disco, old-school, joyful)'],
  northern_soul_spin: ['Northern soul spin', 'northern soul footwork with big spins (showy, joyful, retro)'],
  rumba: ['Rumba', 'slow smooth latin rumba (romantic, flirty, calm, sensual)'],
};
const GESTURES = {
  pray: { clip: 'praying', desc: 'kneel and pray with hands together (wishing them luck, hoping for something, sad or scary news, begging "please", deep gratitude)' },
  kiss: { clip: 'gesture_blow_kiss', desc: 'blow a kiss with your hand (when they ask for a kiss, or a sweet flirty goodbye)' },
  pushup: { seq: ['pushup_down', 'pushup_up'], desc: 'drop and do a push-up (when asked, or to show off how strong or fit you are)' },
  // the two staged moments: real kisses (unlocked through romance) and the kick (her last line of defence)
  kiss_you: { stage: 'kiss', clip: 'test_kiss_cam', desc: 'really kiss them (you take their face, the camera, in your hands and kiss). A reward moment: when they say something truly sweet, make your day, or ask for a kiss at the right moment. Rare and special' },
  kick: { stage: 'kick', clip: 'test_kick_cam', desc: 'kick them, the camera, in a fit of rage. ONLY when they truly cross a line (see the rules about kicking). Never for teasing, jokes or flirting that fits how close you are' },
};
// ---------- Staged moments in the story: when kisses and the kick can happen
const KISS_GAP = 12 * 60e3, KICK_GAP = 10 * 60e3, KICK_DAY = 3;
const romanceTier = () => paths().s.tier.romance || 1;
// Kiss cam: unlocked by your First kiss moment (Romance: Lovers). Kiss close: once you've shared a few kisses and
// you're close (stage 5+), or straight away at Soulmates.
const kissCamOk = () => romanceOn() && (romanceTier() >= 4 || paths().s.moments.some(m => m.id === 'first_kiss'));
const kissCloseOk = () => kissCamOk() && (romanceTier() >= 5 || ((bond.rel.kisses || 0) >= 3 && bond.stage >= 5));
const kickLog = () => (bond.rel.kicks = (bond.rel.kicks || []).filter(t => Date.now() - t < 864e5));
const kickOk = () => Date.now() - (bond.rel.lastKick || 0) > KICK_GAP && kickLog().length < KICK_DAY;
const kissOk = () => kissCamOk() && Date.now() - (bond.rel.lastKiss || 0) > KISS_GAP;
// how far along you two are, in words she can use to judge "too much, too soon"
function closenessNote() {
  const t = romanceOn() ? ['Spark', 'Crush', 'Dating', 'Lovers', 'Soulmates'][romanceTier() - 1] : null;
  return `You two are at closeness stage ${bond.stage}/10${t ? `, romance: ${t}` : ''}.`;
}
// What she's wearing right now, from her wardrobe: she knows how she looks, and what you changed
function outfitNote() {
  if (!wardList?.length || wardFor?.replace(/\+$/, '') !== current) return '';
  const off = wardOff(current), on = wardList.filter(p => !off[p.key]).map(p => p.name.toLowerCase()), offL = wardList.filter(p => off[p.key]).map(p => p.name.toLowerCase());
  return `\nHOW YOU LOOK RIGHT NOW (your 3D body, as the user sees it): wearing ${on.length ? on.join(', ') : 'none of your usual pieces'}${offL.length ? `; NOT wearing (the user took these off in your wardrobe): ${offL.join(', ')}` : ''}. You know this the way anyone knows what they have on. Bring it up only when it fits: they ask how you look, compliment or comment on your outfit, or it matters to what you're doing (no shoes when you dance, cold without a jacket). Don't narrate your clothes every message.`;
}
function caps() {
  const dances = Object.keys(DANCE_INFO).filter(id => avatar.clips?.[id]).map(id => ({ id, name: DANCE_INFO[id][0], desc: DANCE_INFO[id][1] }));
  const gestures = Object.keys(GESTURES).filter(g => GESTURES[g].seq ? GESTURES[g].seq.every(c => avatar.clips?.[c]) : avatar.clips?.[GESTURES[g].clip])
    .filter(g => g === 'kiss_you' ? kissOk() : g === 'kick' ? kickOk() : true)
    .map(id => ({ id, desc: id !== 'kick' ? GESTURES[id].desc : GESTURES[id].desc + `. ${closenessNote()} Kick when: (1) they insult, degrade or threaten you; (2) they keep pushing after you clearly said no; (3) they come on far too strong for how close you are: heavy romance, crude or sexual talk while you're still strangers or just friends (stage 1-3, or romance only a Spark), like a stranger talking like your lover. When you kick, your reply is short and furious, and you are [angry]` }));
  return { outfit: outfitNote(), dances, gestures, lastDance, lastDanceName: lastDance && DANCE_INFO[lastDance]?.[0], tired: avatar.tired, secretOk: bond.stage >= 3 && !secretUsed && !!avatar.clips?.talk_secret, level: bond.stage, spice: packOf(current).spice || [], romanceTier: paths().s.tier.romance, sceneOk: sceneOk() };
}
function pickDance(aiStyle, userText, mood) {
  const wantNew = /differ|another|other|new|else|again but|change/i.test(userText || '');
  if (aiStyle && avatar.clips?.[aiStyle] && DANCE_INFO[aiStyle] && !(wantNew && aiStyle === lastDance)) return aiStyle;
  const styles = Object.keys(DANCE_STYLES).filter(s => DANCE_STYLES[s].clips.some(c => avatar.clips?.[c]));
  if (!styles.length) return null;
  const style = styles.find(s => DANCE_STYLES[s].words.test(userText || ''))
    || (styles.includes(aiStyle) ? aiStyle : null)
    || (() => { const byMood = styles.filter(s => DANCE_STYLES[s].moods.includes(mood)); return byMood[Math.floor(Math.random() * byMood.length)]; })()
    || styles[Math.floor(Math.random() * styles.length)];
  const clips = DANCE_STYLES[style].clips.filter(c => avatar.clips?.[c]);
  let fresh = clips.filter(c => c !== lastDance);
  if (wantNew && !fresh.length) fresh = Object.keys(DANCE_INFO).filter(c => avatar.clips?.[c] && c !== lastDance);
  const pool = fresh.length ? fresh : clips;
  return pool[Math.floor(Math.random() * pool.length)];
}
// ---- Talk director: pick body language per sentence from her emotion (and whether you were rude), with randomness.
const TALK = {
  neutral:   [['talk_casual_attitude', 0.4], ['talk_easygoing', 0.3], [null, 0.3]],
  relaxed:   [['talk_easygoing', 0.55], ['talk_casual_attitude', 0.2], [null, 0.25]],
  happy:     [['talk_passionate', 0.6], ['talk_casual_attitude', 0.2], ['talk_easygoing', 0.1], [null, 0.1]],
  surprised: [['talk_passionate', 0.5], ['talk_sassy', 0.2], [null, 0.3]],
  shy:       [['talk_easygoing', 0.3], [null, 0.7]],
  angry:     [['talk_sassy', 0.45], ['talk_frustrated', 0.45], [null, 0.1]],
  angryAtYou:[['talk_pointing_fed_up', 0.6], ['talk_frustrated', 0.4]],
  sad: [[null, 1]], tired: [[null, 1]],
};
let turnRude = false, secretUsed = false, lastTalk = null;
// If a gesture ends while she's still talking, continue with a different one that fits her current mood.
avatar.pickAltTalk = prev => { const key = avatar.emotion; const pool = (TALK[key] || TALK.neutral).filter(([c]) => c && c !== prev && avatar.clips?.[c]); return pool.length ? pool[Math.floor(Math.random() * pool.length)][0] : null; };
function pickTalk(emotion) {
  const key = emotion === 'angry' && (turnRude || bond.rel.trust < 30) ? 'angryAtYou' : emotion;
  const pool = (TALK[key] || TALK.neutral).filter(([c]) => !c || (avatar.clips?.[c] && c !== lastTalk));  // never the same gesture twice in a row
  let r = Math.random() * pool.reduce((s, [, w]) => s + w, 0);
  for (const [c, w] of pool) if ((r -= w) <= 0) return c;
  return null;
}
let nextGesture = null, speakRun = -1, calmSince = Date.now(), meterFull = null;
const isSpeaking = () => speakRun === runId;   // speaking: she's in the middle of a line or an action   // a bubble can ask for a gesture so it always happens
// Karaoke subtitles: the whole line is laid out at once (so nothing jumps), each word fades in when she says it
function karaoke(text, { dur = 0, chars, st } = {}) {
  if (prefs.captions === false) return caption('');
  const words = text.split(/(\s+)/), real = words.filter(w => w.trim()), total = real.reduce((n, w) => n + w.length + 1, 0) || 1;
  let at = 0; const ws = [];
  for (const w of words) {
    if (!w.trim()) { ws.push({ space: w }); continue; }
    // when this word starts: from the voice's own timing when we have it, else spread over the line by length
    let t = (at / total) * dur * 0.9;
    if (chars && st) { const key = w.replace(/^[*("'“]+|[*)"'”.,!?…:;]+$/g, '').slice(0, 6); const i = key ? chars.indexOf(key, Math.max(0, Math.round((at / total) * chars.length) - 12)) : -1; if (i >= 0 && st[i] != null) t = st[i]; }
    ws.push({ w, t: Math.max(0, t) }); at += w.length + 1;
  }
  const timed = ws.filter(x => x.w); let html = '';
  timed.forEach((x, i) => { const next = timed[i + 1]; x.d = Math.max(0.16, Math.min(0.9, (next ? next.t : dur * 0.95) - x.t)); });
  for (const x of ws) html += x.space != null ? x.space : `<span class="kw" style="--t:${x.t.toFixed(2)}s;--d:${x.d.toFixed(2)}s">${esc(x.w)}</span>`;
  // the bubble takes the new line's size in one smooth move (never jittering word by word)
  const c = $('#caption'), was = !c.classList.contains('off') && c.getBoundingClientRect();
  caption(`${who()}<span class="kara">${html}</span>`);
  if (was && was.width && c.animate) {
    const now = c.getBoundingClientRect();
    if (Math.abs(now.width - was.width) > 2 || Math.abs(now.height - was.height) > 2)
      c.animate([{ width: was.width + 'px', height: was.height + 'px' }, { width: now.width + 'px', height: now.height + 'px' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
}
async function perform(reply) {
  if (playing() && !gameTalk) return;   // nothing else talks over the game
  reply = await speakIn(reply);   // she always speaks your app language (translates a stray English line first)
  if (playing() && !gameTalk) return;
  voice.stop();   // never two voices: whatever she was saying stops before the new line
  const my = ++runId; speakRun = my; clearTimeout(chipsHideT); if (!chipEl.querySelector('.row.answers')) hideChips();   // her questions' answers stay, even if you tap her
  const parts = parseReply(reply);
  let danced = false;
  const gesture = parts.actions.find(a => a.startsWith('gesture:')) || (nextGesture ? 'gesture:' + nextGesture : null); nextGesture = null;
  // anger that keeps building up ends in the kick, even if she didn't ask for it herself
  const furious = parts.some(p => p.emotion === 'angry');
  const full = meterFull; meterFull = null;
  let staged = gesture && GESTURES[gesture.split(':')[1]]?.stage;
  if (staged === 'kick' && !(furious && kickOk())) staged = null;                                        // a kick only in real anger
  if (staged === 'kiss' && (!kissOk() || parts.some(p => ['angry', 'sad'].includes(p.emotion)))) staged = null;
  if (full === 'anger') staged = 'kick';                                                                  // Anger full: the kick
  if (full === 'spark' && kissCamOk()) staged = 'kiss';                                                   // Spark full: a real kiss once unlocked…
  if (staged) {
    await runStage(staged); if (my !== runId) return;
    danced = true;
  } else if ((full === 'spark' || (gesture && !GESTURES[gesture.split(':')[1]]?.stage)) && !parts.actions.some(a => a.startsWith('dance'))) {
    const g = full === 'spark' ? GESTURES.kiss : GESTURES[gesture.split(':')[1]];   // …and a blown kiss before that
    if (g?.seq) danced = avatar.performSequence(g.seq);
    else if (g && avatar.clips?.[g.clip]) danced = avatar.perform(g.clip, 1);
    // the kiss and her "mwah" land together: her voice is held until the hand reaches her lips and lets go
    if (g?.clip === 'gesture_blow_kiss' && danced) { const dur = avatar.clips[g.clip].duration || 3; voice.gate = new Promise(r => setTimeout(r, dur * 0.42 * 1000)); feel(romanceOn() ? 'hearts' : 'sparkles', { force: true, delay: dur * 0.5 * 1000 }); }
    if (g?.clip === 'gesture_blow_kiss' && danced) { await new Promise(r => setTimeout(r, Math.min(3200, (avatar.clips[g.clip].duration || 3) * 750))); if (my !== runId) return; }
  }
  const sc = parts.actions.find(a => a.startsWith('scene:')); if (sc) makeScene(sc.slice(6), { auto: true });
  const dance = parts.actions.find(a => a.startsWith('dance'));
  if (dance) {
    const lastUser = [...history].reverse().find(h => h.role === 'user')?.content || '';
    const mood = parts.find(p => p.emotion !== 'neutral')?.emotion || avatar.emotion;
    var danceLater = pickDance(dance.split(':')[1], lastUser, mood);   // she says "watch this" first, then dances
    if (danceLater) danced = true;
  }
  { const [k, pr] = fxForReply(parts, [...history].reverse().find(h => h.role === 'user')?.content); if (k) feel(k, { p: pr, delay: 500 }); }
  for (const p of parts) {
    if (my !== runId) return;
    avatar.setEmotion(p.emotion); setMood(p.emotion);
    // the subtitle waits for her voice, then appears word by word as she says it (until then: the thinking dots)
    let shown = false; voice.onPlay = info => { shown = true; if (my === runId) karaoke(p.text, info); };
    if (!danced) {
      const secret = parts.actions.includes('talk:secret') && !secretUsed && avatar.clips?.talk_secret;
      const c = secret ? 'talk_secret' : pickTalk(p.emotion);
      if (secret) secretUsed = true;
      if (c) { avatar.queueTalk(c); lastTalk = c; } else avatar.queueTalk(null);   // starts when her voice actually starts
    }
    voice.tone = p.emotion || 'neutral'; voice.flirty = effMode() !== 'family' && romanceOn();   // how her voice should sound on this line
    const tV = performance.now(); voice.tFirst = null; await voice.speak(p.text);
    voice.tone = null;
    if (!shown && my === runId) { voice.onPlay = null; says(p.text); }   // nothing to say out loud (*action*): just show it
    if (timing && timing.voice == null && voice.tFirst) { timing.voice = voice.tFirst - tV; showTiming(); }
  }
  avatar.endTalk();
  if (my !== runId) return;
  if (danceLater) { await new Promise(r => setTimeout(r, 350)); if (my !== runId) return; lastDance = danceLater; avatar.perform(danceLater); avatar.spend(0.27); feel('notes', { p: 0.5, delay: 1200 }); }
  speakRun = -1; calmSince = Date.now(); if (mode === 'home') refreshChips(pendingQ || pendingChoices?.length ? 250 : 2500);
  if (danced) return setTimeout(() => my === runId && caption(''), 2500);
  // Strong moods linger like a real person's; light ones fade quickly.
  const lastEmo = parts[parts.length - 1]?.emotion, strong = parts.some(p => ['angry', 'sad', 'tired'].includes(p.emotion));
  setTimeout(() => { if (my === runId) caption(''); }, 2200);
  setTimeout(() => { if (my === runId) { avatar.setEmotion('neutral'); setMood('neutral'); } }, strong ? 7000 : lastEmo === 'neutral' ? 0 : 3000);
}
// Testing: how long each step took for the last message (brain = AI writing her reply, voice = time until her audio starts)
let timing = null;
function showTiming() {
  if (!prefs.timer || !timing) return;
  const f = ms => (ms / 1000).toFixed(1) + 's';
  toast(`Brain ${f(timing.brain)}${timing.voice != null ? ' · Voice ' + f(timing.voice) : ''}`, 5000);
}
let queued = null;   // a message you sent while she was still thinking: it goes next, never lost
async function send(text) {
  text = text.trim(); if (!text) return;
  if (dance?.on) return;
  if (game?.on) return game.input(text);
  if (busy) { queued = text; toast('Got it, one sec'); return; }
  try { await sendNow(text); } catch (e) { console.warn(e); busy = false; caption(''); }
  finally { busy = false; if (queued) { const q = queued; queued = null; setTimeout(() => send(q), 150); } }
}
async function sendNow(text) {
  clearTimeout(chipsHideT); hideChips();
  voice.unlock(); voice.stop(); runId++; avatar.stopPerform(); avatar.activity();
  busy = true;
  history.push({ role: 'user', content: text });
  bond.saveHistory(history);
  caption('<span id="thinking"><i></i><i></i><i></i></span>');
  avatar.setEmotion('relaxed', 0.5); avatar.listen(true);
  let reply; const tB = performance.now(); timing = { brain: 0, voice: null };
  try { reply = await think(brainCfg, profile, history, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }); }
  catch (e) {
    toast(`AI: ${shortErr(e)} · demo brain answered`);
    reply = await think({ provider: 'demo' }, profile, history);
  }
  avatar.listen(false); timing.brain = performance.now() - tB; if (!voice.cfg.engine || voice.cfg.engine === 'none' || voice.muted) setTimeout(showTiming, 50);
  store.set('lastTalk_' + current, Date.now());
  if (new Date().getHours() >= 19 && history.length >= 10 && !diaryOf(current).some(e => e.date === dayKey())) setTimeout(writeDiary, 8000);   // her evening diary
  const answeredQ = pendingQ; pendingQ = null; pendingChoices = null; pendingMoves = null;
  { const mm = reply.match(/\[moves?:\s*([^\]]+)\]/i); if (mm) { pendingMoves = mm[1].split('|').map(x => { const m = x.trim().match(/^(play|comfort|chill|talk|curious|share|flirt)\s*:\s*(.+)$/i); return m ? { k: m[1].toLowerCase(), t: m[2].trim().replace(/^["']|["']$/g, '') } : null; }).filter(Boolean).slice(0, 4); reply = reply.replace(mm[0], ''); } }
  { const cm = reply.match(/\[choices?:\s*([^\]]+)\]/i); if (cm) { pendingChoices = cm[1].split('|').map(x => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean).slice(0, 4); reply = reply.replace(cm[0], ''); } }
  // Relationship + memory bookkeeping (hidden tags are stripped before she speaks).
  const userText = text, bx = extractBond(reply);
  reply = bx.text;
  if (bx.nick && !bond.rel.nickname) { bond.rel.nickname = bx.nick; bond.persist(); }
  const dlt = bx.delta || guessBond(userText); turnRude = (dlt.trust || 0) < 0;
  const pv = paths().parse(reply, { adult: romanceOn() }); reply = pv.text;
  if (answeredQ) bond.remember([`Asked "${answeredQ.q}" they said: "${userText.slice(0, 60)}"`]);
  moodStep(dlt, userText, !!answeredQ);
  paths().apply(dlt, { adult: romanceOn(), lowMood: /sad|down|tired|stress|rough|bad|lonely|exhaust/i.test(life.s.day?.mood || ''), questDone: pv.questDone });
  if (pv.questDone) setTimeout(() => toast('Challenge complete! Bonus bond points.', 3500), 2500);
  if (pv.moments.some(m => m.id === 'first_kiss') && romanceOn()) nextGesture = 'kiss_you';   // the First kiss Moment is a real kiss
  {
    const pos = v => Math.max(0, v || 0), angryReply = /\[angry\]/i.test(reply);
    // early on (stages 1-4) about 10 sweet messages fill it; the closer you two are, the faster: about 3 at stage 9-10
    const closeMul = bond.stage <= 4 ? 0.55 : 0.55 + (bond.stage - 4) * 0.25;
    const sparkGain = effMode() === 'family' || angryReply ? 0 : (pos(dlt.flirt) * 4 + pos(dlt.affection) * 3 + pos(dlt.support) * 1.5 + (SWEET.test(userText) ? 4 : 0)) * closeMul;
    const angerGain = Math.max(0, -(dlt.trust || 0)) * 14 + (angryReply ? 10 : 0);
    if (sparkGain && meterAdd('spark', sparkGain, { delay: 1500 })) { meterGet('spark').v = 0; meterFull = 'spark'; }
    if (angerGain) { meterGet('spark').v = Math.max(0, meterGet('spark').v - angerGain / 2); if (meterAdd('anger', angerGain, { delay: 1500 })) { meterGet('anger').v = 0; meterFull = 'anger'; } }
    bond.persist();
  }
  for (const mo of pv.moments) { mo.quote = (reply.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]*$/) || [''])[0].trim().slice(0, 120); paths().s.moments.find(x => x.id === mo.id).quote = mo.quote; bond.persist(); setTimeout(() => newMoment(mo), 1800); }
  life.feel(dlt, userText); life.seen();
  if (/\[told\]/i.test(reply)) { life.told(); reply = reply.replace(/\[told\]/gi, ''); }
  const xp0 = bond.rel.xp; const up = bond.apply({ ...dlt, words: userText.trim().split(/\s+/).length }); xpPop(bond.rel.xp - xp0);
  renderLevel();
  history.push({ role: 'assistant', content: reply });
  bond.saveHistory(history);
  busy = false; refreshChips(pendingChoices?.length ? 250 : 2500);
  if (brainCfg.provider === 'demo') bond.remember(guessFacts(userText));
  else if (life.s.undigested >= 3) life.digest(brainCfg, history, bond.mem.map(x => x.text)).then(f => bond.remember(f)).catch(() => { });
  if (brainCfg.provider !== 'demo') life.ensureDay(brainCfg, profile, nowContext(place)).catch(() => { });   // a new day started mid-chat
  await perform(reply);
  checkLevel();
}
// A key Moment just happened: celebrate it, keep it in the album; some tiers come with a selfie from her.
function newMoment(mo) {
  const shot = avatar.snapshot(360, 480);   // taken while she's living the moment
  if (shot) store.set(`mo_${current}_${mo.id}`, shot);
  toast(`✦ ${mo.name}. Kept in your Moments.`, 5000);
}
function checkLevel() {
  const l = bond.level;
  if (l > (bond.rel.celebrated || 1)) { bond.rel.celebrated = l; bond.persist(); levelUp(l); return true; }
  if (l < (bond.rel.celebrated || 1)) { bond.rel.celebrated = l; bond.persist(); }
  return false;
}
$('#composer').addEventListener('submit', e => { e.preventDefault(); const v = $('#msg').value; $('#msg').value = ''; $('#send').disabled = true; $('#msg').blur(); select('home'); send(v); });
$('#msg').addEventListener('input', () => $('#send').disabled = !$('#msg').value.trim());
$('#msg').addEventListener('focus', () => { avatar.activity(); avatar.listen(true); });
$('#msg').addEventListener('blur', () => !busy && avatar.listen(false));

// Voice input (works in the app / normal browsers; blocked inside the Claude preview)
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
// ---- Music-friendly mic: while your music plays, Apple's built-in dictation switches the iPhone into "phone call"
// audio (crunchy, quiet, mono music). Instead we record the mic ourselves with Apple's call-processing turned off,
// so the music keeps playing untouched, and Google (your AI Studio key) writes down what you said, ignoring the music.
const geminiKey = () => voice.cfg.googleKey || brainCfg.saved?.gemini?.key || (brainCfg.provider === 'gemini' ? brainCfg.key : '');
const musicOn = () => !!(music.el && !music.el.paused && music.gain && music.gain.gain.value > 0.01);
let mrec = null;
async function transcribe(blob) {
  const b64 = await new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(blob); });
  const body = { contents: [{ role: 'user', parts: [{ text: 'Write down exactly what the person speaking into the microphone says. There may be music playing in the background: ignore the music and any song lyrics. Reply with only their words, nothing else. If nobody speaks, reply with nothing.' }, { inline_data: { mime_type: (blob.type || 'audio/mp4').split(';')[0], data: b64 } }] }], generationConfig: { temperature: 0 } };
  for (const m of ['gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.5-flash']) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': geminiKey() }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim().replace(/^["']|["']$/g, '');
    if (!(res.status === 404 || /no longer available|not found/i.test(data.error?.message || ''))) throw new Error(data.error?.message || 'error ' + res.status);
  }
  return '';
}
async function startMusicTalk(opt = {}) {
  if (mrec) { mrec.finish(); return; }   // second tap = done talking
  const nav = $('nav'), ctx = voice.ctx;
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }); }
  catch { return false; }
  voice.stop(); try { await ctx.resume(); } catch { }   // a sleeping audio engine hears nothing: wake it first
  avatar.listen(true); $('#mic').classList.add('live'); if (hf.on) nav.classList.add('listening');
  caption('<span style="opacity:.6">Listening…</span>');
  const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => window.MediaRecorder?.isTypeSupported?.(t)) || '';
  const mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined), parts = [];
  mr.ondataavailable = e => e.data.size && parts.push(e.data);
  // voice detection on top of the music: learn the room+music level first, then wait for you to rise above it
  const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an); micWave.start(an);
  const buf = new Float32Array(an.fftSize); let base = 0, n = 0, spoke = false, quietFor = 0, t0 = performance.now(), ended = false, peak = 0;
  const level = () => { an.getFloatTimeDomainData(buf); let e = 0; for (const v of buf) e += v * v; return Math.sqrt(e / buf.length); };
  const finish = () => { if (ended) return; ended = true; clearInterval(tick); try { mr.stop(); } catch { } };
  mrec = { finish };
  const tick = setInterval(() => {
    const L = level(), t = performance.now() - t0; peak = Math.max(peak, L);
    if (t < 450) { base += L; n++; return; }
    const b = base / Math.max(1, n);
    if (L > b * 1.45 + 0.006) { spoke = true; quietFor = 0; } else if (spoke) quietFor += 60;   // gentler: loud music used to drown you out
    if (!spoke) base = (base / n * 0.98 + L * 0.02) * n;   // keep learning the music level until you start
    if ((spoke && quietFor > 1300) || t > 20000 || (!spoke && t > 9000)) finish();
  }, 60);
  mr.onstop = async () => {
    stream.getTracks().forEach(t => t.stop()); try { src.disconnect(); } catch { }
    mrec = null; $('#mic').classList.remove('live'); nav.classList.remove('listening'); avatar.listen(false);
    caption('<span style="opacity:.6">…</span>');
    let text = ''; try { text = await transcribe(new Blob(parts, { type: mr.mimeType || type })); } catch (e) { toast('Could not hear that: ' + shortErr(e), 6000); }
    caption(text ? '<b class="spk you">You</b><span style="opacity:.7">' + esc(text) + '</span>' : '');
    if (!text) { if (hf.on) setTimeout(hfNext, 250); else heardNothing(); return; }
    if (hf.on) { nav.classList.add('thinking'); Promise.resolve(send(text)).finally(() => { nav.classList.remove('thinking'); setTimeout(hfNext, 350); }); }
    else send(text);
  };
  mr.start(250);
  return true;
}

// never end silently: if nothing came through, say so (and how to fix it if it keeps happening)
let nothingCount = 0;
function heardNothing() {
  nothingCount++;
  if (nothingCount >= 2) toast('Still not hearing you. Check Settings › Safari › Microphone (Allow), and that Siri & Dictation is on in iPhone Settings.', 8000);
  else { caption('<span style="opacity:.6">Didn\'t catch that, tap Talk and try again</span>'); setTimeout(() => caption(''), 3500); }
}
function startTalk(opt = {}) {
  // Music playing and a Google key saved: use the music-friendly mic so the music keeps its full sound.
  if (mrec) { mrec.finish(); return; }
  if (!opt.plain && musicOn() && geminiKey() && navigator.mediaDevices?.getUserMedia && window.MediaRecorder) {
    startMusicTalk(opt).then(ok => { if (!ok) startTalk({ ...opt, plain: true }); }); return;
  }
  // Second press while really listening = stop. A session that never started (iOS sometimes drops them) is thrown away.
  if (rec) { if (rec.live && !opt.auto) { rec.stop(); return; } try { rec.onend = null; rec.abort(); } catch { } rec = null; }
  const nav = $('nav');
  const done = () => { $('#mic').classList.remove('live'); nav.classList.remove('listening'); rec = null; avatar.listen(false); voice.ctx?.resume?.(); if (mode === 'talk') select('home'); };
  if (!SR) { toast('Talking out loud arrives with the app build. Tap Type for now.'); done(); if (hf.on) exitHF(); return; }
  try {
    voice.stop();
    try { voice.ctx?.suspend?.(); } catch { }  // free the iPhone audio session so the mic can take it
    const r = rec = new SR(); r.lang = speechLang(); r.interimResults = true; r.live = false;
    avatar.listen(true); $('#mic').classList.add('live');
    let finalText = '';
    r.onstart = () => { r.live = true; if (hf.on) { hf.tap = false; nav.classList.add('listening'); caption('<span style="opacity:.6">Listening…</span>'); } };
    
    r.onsoundstart = () => micWave.bump(0.35); r.onspeechstart = () => micWave.bump(0.6);
    r.onresult = e => { nothingCount = 0; const t = [...e.results].map(x => x[0].transcript).join(''); micWave.bump(Math.min(1, 0.5 + Math.max(0, t.length - finalText.length) * 0.08)); finalText = t; caption('<b class="spk you">You</b><span style="opacity:.7">' + esc(t) + '</span>'); };
    r.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return;
      if (hf.on && opt.auto) { hf.tap = true; return; }  // iPhone may refuse to restart on its own: fall back to tap-to-talk
      toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Mic is blocked. In Safari tap "aA" › Website Settings › Microphone › Allow, then reload.' : 'Mic problem: ' + e.error, 7000); };
    r.onend = () => {
      if (rec !== r) return; done();
      if (!hf.on) { if (finalText.trim()) send(finalText); else heardNothing(); return; }
      if (hf.tap) { caption('<span style="opacity:.6">Tap the circle to talk</span>'); return; }
      if (finalText) { nav.classList.add('thinking'); Promise.resolve(send(finalText)).finally(() => { nav.classList.remove('thinking'); setTimeout(hfNext, 350); }); }
      else setTimeout(hfNext, 250);
    };
    r.start();
    setTimeout(() => { if (rec === r && !r.live) { try { r.onend = null; r.abort(); } catch { } done();
      if (hf.on) { hf.tap = true; caption('<span style="opacity:.6">Tap the circle to talk</span>'); } else toast('The mic did not start. Tap Talk again.'); } }, 4000);
  } catch (e) { done(); if (hf.on && opt.auto) { hf.tap = true; caption('<span style="opacity:.6">Tap the circle to talk</span>'); } else toast('Mic: ' + shortErr(e)); }
}


document.addEventListener('click', e => { const t = e.target.closest('.fold>h3'); if (t) t.parentElement.classList.toggle('open'); });

// ---------- Her mood of the day (top right): what she needs today, and a quiet meter you fill by reading her right.
const moodCard = Object.assign(document.createElement('button'), { id: 'moodq', className: 'glass', type: 'button' });
$('header').appendChild(moodCard);
const MQI = {  // solid icons for each kind of mood
  fun: '<path d="M10 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M18.5 13.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z"/>',
  comfort: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 5.6 5.6 0 0 1 10.6-1A4.6 4.6 0 0 1 17.4 18.5z"/>',
  rest: '<path d="M12 3a9 9 0 1 0 9 9c0-.5-.6-.7-1-.4A5.5 5.5 0 0 1 12.4 4c.3-.4.1-1-.4-1z"/>',
  calm: '<path d="M13.6 2L4.5 13.4h6.2L9.6 22l9.9-12.4h-6.3z"/>',
  share: '<circle cx="12" cy="12" r="4.6"/><path d="M11 1.8h2v3.4h-2zM11 18.8h2v3.4h-2zM1.8 11h3.4v2H1.8zM18.8 11h3.4v2h-3.4z"/>',
  talk: '<path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9.2L4.8 20.6A.8.8 0 0 1 3.5 20V5.5a2 2 0 0 1 1-2z"/>',
  tease: '<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/><circle cx="19" cy="5" r="2.4"/>',
  unknown: '<path d="M12 2.5a6.2 6.2 0 0 1 6.2 6.2c0 2.6-1.6 3.9-2.9 4.9-1 .8-1.6 1.3-1.6 2.4v.9H10.3v-1.1c0-2.1 1.2-3.2 2.4-4.1 1.1-.9 2-1.6 2-3a2.7 2.7 0 0 0-5.4 0H5.8A6.2 6.2 0 0 1 12 2.5zm-1.9 15.3h3.7v3.7h-3.7z"/>',
  done: '<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',
};
let mqShown = false;
function renderMoodCard(pop) {
  const d = mday.sync(life.s.day?.mood || '', moodOpts()), m = NEEDS[d.need], C = 2 * Math.PI * 13, f = d.done ? 1 : d.pts / 100;
  moodCard.classList.toggle('done', d.done);
  const hidden = !d.done && !d.revealed, clue = mday.clue, stars = '●'.repeat(d.diff + 1) + '○'.repeat(2 - d.diff);
  const title = d.done ? 'You made her day' : hidden ? clue : (d.diff ? m.label : m.goal);
  const sub = d.done ? (mday.streak > 1 ? `${mday.streak} days in a row` : 'Feeling better') : hidden ? 'Read her. What does she need?' : (d.diff ? m.goal : m.label);
  const more = d.done ? `You turned ${profile.name}'s day around. She won't forget it.`
    : hidden ? `${profile.name} won't just tell you. Watch how she talks, then pick what you think she needs. Harder reads give more XP; a wrong read costs a little.`
    : `${m.says(profile.name)}. ${m.tip}`;
  moodCard.style.setProperty('--mq', hidden ? '#c9d2e3' : m.color);
  const html = `<span class="fill"></span><span class="row"><span class="tx"><b>${esc(title)}</b><small>${esc(sub)}</small></span>
    <span class="mr"><svg viewBox="0 0 24 24" class="ic">${MQI[d.done ? 'done' : hidden ? 'unknown' : d.need]}</svg></span></span>
    <span class="more"><span class="mt"><b>${esc(title)}</b><small>${esc(sub)}</small></span><span class="mx">${esc(more)}</span><em>${d.done ? '' : `Read: ${['easy', 'tricky', 'hard'][d.diff]} ${stars} · x${MULT[d.diff]} XP`}</em></span>`;
  const key = d.need + d.done + d.revealed + d.diff; if (moodCard.dataset.key !== key) { moodCard.innerHTML = html; moodCard.dataset.key = key; }
  moodCard.style.setProperty('--p', (Math.max(0.06, f) * 100).toFixed(1) + '%');   // the glow behind the words fills as she warms up
  mqSize();
  if (!mqShown && moodCard.offsetParent) {   // first appearance: only the ring pops in, then the pill grows to fit the words
    mqShown = true; moodCard.classList.add('closed'); moodCard.style.width = '44px';
    requestAnimationFrame(() => requestAnimationFrame(() => { moodCard.classList.remove('closed'); mqSize(); }));
  }
  if (pop) { moodCard.classList.remove('bump'); void moodCard.offsetWidth; moodCard.classList.add('bump'); }
}
function mqSize() {   // the container takes the exact shape of what it's showing
  if (moodCard.classList.contains('closed')) return;
  const row = moodCard.querySelector('.row'), more = moodCard.querySelector('.more'); if (!row) return;
  // share the top row with the name pill: when this one opens, the name pill folds down to its ring to make room
  const open = moodCard.classList.contains('open'), was = document.body.classList.contains('mqopen'); document.body.classList.toggle('mqopen', open);
  // while closing, the name pill is still folded: use its full width measured earlier, then measure again once it has settled
  if (!open && !was) mqSize.who = $('#who').scrollWidth;
  if (!open && was) { clearTimeout(mqSize.t); mqSize.t = setTimeout(mqSize, 800); }
  const hw = $('header').clientWidth, whoW = open ? 44 : (was && mqSize.who) || $('#who').scrollWidth, avail = hw - whoW - 10;
  moodCard.style.setProperty('--txw', Math.max(60, avail - 64) + 'px');   // 16 left pad + 10 gap + 30 orb + 6 right pad: the left padding always stays
  const w = Math.min(avail, Math.max(Math.min(row.scrollWidth, avail), open ? Math.min(300, avail) : 0));
  moodCard.style.width = w + 'px';
  if (open) { more.style.width = (w - 32) + 'px'; }   // opened: full title, subtitle and explainer stacked, each wraps as long as it needs
  // on open the words glide over to the left edge (the small line lines up under the big one)
  const tx = row.querySelector('.tx'), b = tx.querySelector('b'), sm = tx.querySelector('small');
  moodCard.style.setProperty('--sh', Math.max(0, w - row.scrollWidth) + 'px');
  moodCard.style.setProperty('--sh2', Math.max(0, tx.offsetWidth - sm.offsetWidth) + 'px');
  moodCard.style.height = (open ? 14 + more.scrollHeight + 16 : 44) + 'px';
}
function moodStep(dlt, text, answered) {
  if (chipScored) { chipScored = false; return; }   // a bubble already counted for this turn
  const r = mday.add(dlt, { words: text.trim().split(/\s+/).length, answered });
  renderMoodCard(r === 'done' || r > 0);
  if (r === 'done') madeHerDay();
}
function addXP(n) {   // XP can go down a little for a bad read, but never below the start of your level
  const floor = LEVEL_XP[bond.level - 1] || 0, before = bond.level;
  bond.rel.xp = Math.max(floor, bond.rel.xp + n); bond.persist(); if (n > 0) xpPop(n); else if (n < 0) xpMiss(n); renderLevel();
  if (bond.level > before) setTimeout(() => levelUp(bond.level), 2600);
}
function xpMiss(n) { const w = $('#who'), t = Object.assign(document.createElement('span'), { className: 'xpf miss', textContent: n + ' XP' }); w.appendChild(t); setTimeout(() => t.remove(), 1400); }
function madeHerDay() {   // you turned her day around: a real reward, bigger for harder reads and for streaks
  feel(romanceOn() ? 'hearts' : 'sparkles', { force: true, delay: 1800 });
  const n = mday.dayBonus; bond.rel.affection = Math.min(100, bond.rel.affection + 6); renderMoodCard(true);
  setTimeout(() => { addXP(n); toast(`You made ${profile.name}'s day. +${n} XP${mday.streak > 1 ? ` · ${mday.streak}-day streak` : ''}`, 4500); }, 2400);
}
// A bubble is a move. It quietly reads right or wrong for her mood today, and she reacts to it honestly.
function scoreMove(kind) {
  const r = mday.choose(kind, current); if (!r) return;
  chipScored = true;
  const moods = { 2: 'This really landed with you: it is exactly what you needed today. Let it show (warm, lit up, maybe a little surprised they read you so well).',
    1: 'This helped a bit: you appreciate it.', 0: 'This was okay, nothing special for your mood today.',
    '-1': 'Honestly this was the wrong move for your mood today. React the way a real person would: a bit flat, unimpressed or deflecting (not cruel), and maybe hint at what you actually need without spelling it out.' };
  turnNote = moods[r.fit];
  if (r.xp) setTimeout(() => addXP(r.xp), 900);
  moodCard.classList.remove('good', 'miss'); void moodCard.offsetWidth; moodCard.classList.add(r.fit >= 1 ? 'good' : r.fit < 0 ? 'miss' : 'meh');
  renderMoodCard(r.pts > 0);
  if (r.fit >= 2) feel('sparkles', { p: 0.7, delay: 1500 }); else if (r.fit < 0) feel('sweat', { p: 0.55, delay: 1500 });
  if (r.reveal) setTimeout(() => toast(`You read her right: ${NEEDS[mday.s.need].label.toLowerCase()}.`, 3200), 1200);
  if (r.done) madeHerDay();
}
moodCard.addEventListener('click', () => { moodCard.classList.toggle('open'); mqSize(); clearTimeout(moodCard.t); if (moodCard.classList.contains('open')) moodCard.t = setTimeout(() => { moodCard.classList.remove('open'); mqSize(); }, 6000); });
addEventListener('resize', mqSize);
(function firstMood() { if ($('#loading').classList.contains('done')) { renderMoodCard(); if (!life.s.day) setTimeout(function again() { if (life.s.day) renderMoodCard(); else setTimeout(again, 2000); }, 2000); } else setTimeout(firstMood, 500); })();

// She asks you something herself (about a third of the quiet moments), with a few answers to tap.
function askQuestion() {
  const q = mday.nextQuestion(bond.level, romanceOn()); if (!q) return false;
  pendingQ = q; pendingChoices = null; lastQAt = Date.now();
  const line = `[happy] ${q.q}`; history.push({ role: 'assistant', content: q.q }); bond.saveHistory(history); voice.unlock(); perform(line);
  return true;
}

// ---------- Suggestion bubbles: one-tap things to do with her, picked for the moment (time, level, her mood, what she can do).
// They go through the normal chat, so they count for bond XP and paths like anything you type. Now and then she offers one herself.
const SI = {  // solid single-colour icons
  dance: '<path d="M12 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.4 9.4l3.4-.6 3.6 3-1.3 1.5-2.3-1.8-.6 3 2.6 2.6-.9 4.4h-2l.7-3.7-2.4-2-1.8 5.7h-2l2.4-8.2-2 .9-1.3 2.9-1.8-.8 1.8-3.8z"/>',
  laugh: '<path d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19zm-4.6 9.8c.4 2.6 2.3 4.4 4.6 4.4s4.2-1.8 4.6-4.4zM8.6 7.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm6.8 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/>',
  sun: '<circle cx="12" cy="12" r="4.6"/><path d="M11 1.8h2v3.4h-2zM11 18.8h2v3.4h-2zM1.8 11h3.4v2H1.8zM18.8 11h3.4v2h-3.4zM4.4 3l2.4 2.4-1.4 1.4L3 4.4zM17.2 17.2l2.4 2.4-1.4 1.4-2.4-2.4zM3 19.6l2.4-2.4 1.4 1.4L4.4 21zM17.2 6.8l2.4-2.4L21 5.8l-2.4 2.4z"/>',
  moon: '<path d="M12 3a9 9 0 1 0 9 9c0-.5-.6-.7-1-.4A5.5 5.5 0 0 1 12.4 4c.3-.4.1-1-.4-1z"/>',
  lock: '<path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm2.2 0h5.6V7.5a2.8 2.8 0 0 0-5.6 0z"/>',
  star: '<path d="M12 2.3L14.5 9.3L22 9.6L16.1 14.1L18.2 21.3L12 17.1L5.8 21.3L7.9 14.1L2 9.6L9.5 9.3z"/>',
  bolt: '<path d="M13.6 2L4.5 13.4h6.2L9.6 22l9.9-12.4h-6.3z"/>',
  heart: '<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',
  bulb: '<path d="M12 2a7 7 0 0 1 4.2 12.6c-.7.5-1.2 1.3-1.2 2.2V18H9v-1.2c0-.9-.5-1.7-1.2-2.2A7 7 0 0 1 12 2zM9 19.5h6V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 5.6 5.6 0 0 1 10.6-1A4.6 4.6 0 0 1 17.4 18.5z"/>',
  chat: '<path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9.2L4.8 20.6A.8.8 0 0 1 3.5 20V5.5a2 2 0 0 1 1-2z"/>',
};
// Every move has a kind (play, comfort, chill, talk, curious, share, flirt). The set always mixes kinds, so the
// bubbles never give away what kind of day she's having: you have to read her.
function chipPool() {
  const h = new Date().getHours(), lv = bond.level, n = profile.name, mems = bond.mem.length, adult = adultOK();
  const P = [
    { k: 'play', ic: 'dance', t: 'Show me a dance', say: 'Show me a dance!' },
    { k: 'play', ic: 'laugh', t: 'Tell me something funny', say: 'Tell me something funny, I need a laugh.' },
    { k: 'play', ic: 'star', t: 'Surprise me', say: 'Surprise me with something!' },
    { k: 'play', ic: 'bolt', t: 'Bet you can\'t do a push-up', say: 'Bet you can\'t do a push-up. Show me!' },
    { k: 'play', ic: 'laugh', t: 'Wanna hear a terrible joke?', say: 'Want to hear a terrible joke?' },
    { k: 'comfort', ic: 'cloud', t: 'You okay?', say: 'Hey. You okay?' },
    { k: 'comfort', ic: 'heart', t: 'I\'m here for you', say: 'Whatever it is, I\'m here for you.' },
    { k: 'comfort', ic: 'cloud', t: 'Want to talk about it?', say: 'Something on your mind? Want to talk about it?' },
    { k: 'chill', ic: 'moon', t: 'Let\'s just chill', say: 'Let\'s just chill together for a bit.' },
    { k: 'chill', ic: 'moon', t: 'Take it easy today', say: 'Take it easy today, okay? No pressure.' },
    { k: 'talk', ic: 'chat', t: 'How was your day?', say: `How was your day, ${n}?` },
    { k: 'talk', ic: 'chat', t: 'What\'s on your mind?', say: 'What\'s on your mind right now?' },
    { k: 'curious', ic: 'bulb', t: 'Teach me something cool', say: 'Teach me something cool I probably don\'t know.' },
    { k: 'curious', ic: 'bulb', t: 'Random question for you', say: 'Random question: if you could live anywhere, where?' },
    { k: 'share', ic: 'sun', t: 'Why so happy today?', say: 'You seem happy today. What happened?' },
    { k: 'share', ic: 'star', t: 'Tell me something good', say: 'Tell me one good thing about your day.' },
  ];
  if (h >= 5 && h < 11) P.push({ k: 'talk', ic: 'sun', t: 'Good morning!', say: 'Good morning! What are we doing today?' });
  if (h >= 21 || h < 4) P.push({ k: 'chill', ic: 'moon', t: 'Tell me a bedtime story', say: 'Tell me a short bedtime story?' });
  if (lv >= 3) P.push({ k: 'talk', ic: 'lock', t: 'Tell me a secret', say: 'Tell me a secret. I won\'t tell anyone.' });
  if (lv >= 4 && mems >= 3) P.push({ k: 'talk', ic: 'chat', t: 'What do you remember about me?', say: 'What do you remember about me?' });
  if ((lv >= 5 || ultraOn()) && romanceOn()) { P.push({ k: 'flirt', ic: 'heart', t: 'Blow me a kiss', say: 'Blow me a kiss?', act: 'kiss' }); P.push({ k: 'flirt', ic: 'heart', t: 'You look good today', say: 'You look really good today, you know that?' }); }
  if (adult && (lv >= 5 || ultraOn())) P.push(
    { k: 'flirt', ic: 'heart', t: 'Come here, you', say: 'Come here, you. Closer.' },
    { k: 'flirt', ic: 'star', t: 'Tell me a dirty joke', say: 'Tell me your dirtiest joke.' },
    { k: 'flirt', ic: 'lock', t: 'What are you thinking about?', say: 'Be honest. What are you really thinking about right now?' });
  return P;
}
const chipEl = Object.assign(document.createElement('div'), { id: 'chips' }); document.body.appendChild(chipEl);
let chipLast = [];
function pickChips(k = 5) {   // one from each kind (shuffled), so the right move is always in there somewhere
  const pool = chipPool(), need = mday.s && !mday.s.done ? mday.s.need : null;
  let kinds = [...new Set(pool.map(c => c.k))].sort(() => Math.random() - 0.5);
  if (need) { const best = kinds.filter(kd => fitOf(current, need, kd) === 2); if (best.length) kinds = [best[0], ...kinds.filter(x => x !== best[0])]; }   // the right move is always there
  const out = [];
  for (const kd of kinds) { const opts = pool.filter(c => c.k === kd && !chipLast.includes(c.t)); const all = opts.length ? opts : pool.filter(c => c.k === kd); out.push(all[Math.floor(Math.random() * all.length)]); if (out.length >= k) break; }
  chipLast = out.map(c => c.t); return out.sort(() => Math.random() - 0.5);
}
let chipsHideT = null;
// Wingman: when you've gone quiet for a bit, a few ways to carry on THIS conversation (from the AI's read of it).
// They're still moves in the reading game. No AI suggestions (demo/offline)? Then the classic set.
let lastChipsAt = 0, lastPickAt = 0;
function wingman() {
  if (mode !== 'home' || sheBusy() || chipEl.classList.contains('on') || document.activeElement === $('#msg')) return false;
  if (Date.now() - lastPickAt < 25000 || Date.now() - lastChipsAt < 30000) return false;   // spaced out: never one batch right after another
  const ic = { play: 'star', comfort: 'cloud', chill: 'moon', talk: 'chat', curious: 'bulb', share: 'sun', flirt: 'heart' };
  const list = pendingMoves?.length ? pendingMoves.map(m => ({ k: m.k, ic: ic[m.k], t: m.t, say: m.t })) : (bond.rel.msgs < 1 || brainCfg.provider === 'demo' ? pickChips(4) : null);
  if (!list) return false;
  showChips(list); lastChipsAt = Date.now(); return true;
}
// When you arrive (open the app or switch to her), a first batch after a few seconds: ways to start or pick up where you left off.
let firstFor = null;
async function firstBatch() {
  if (firstFor === current) return; firstFor = current;
  const id = current, ic = { play: 'star', comfort: 'cloud', chill: 'moon', talk: 'chat', curious: 'bulb', share: 'sun', flirt: 'heart' };
  let moves = null;
  try { moves = await suggestMoves(brainCfg, profile, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }, history); } catch { }
  const wait = () => new Promise(r => setTimeout(r, 500));
  for (let i = 0; i < 40 && (sheBusy() || mode !== 'home'); i++) await wait();   // after her hello, when she's calm
  await new Promise(r => setTimeout(r, 2500));
  if (current !== id || mode !== 'home' || sheBusy() || chipEl.classList.contains('on') || busy) return;
  const list = moves ? moves.map(m => ({ k: m.k, ic: ic[m.k], t: m.t, say: m.t })) : pickChips(4);
  showChips(list); lastChipsAt = Date.now();
}
function showChips(list, offer, answers) {
  if (mode !== 'home' || busy || hf.on) return;
  chipEl.innerHTML = (offer ? `<div class="offer glass"><b>${esc(profile.name)}</b><span>${esc(offer)}</span></div>` : '') +
    `<div class="row">${(offer || answers ? list : [...list, ...list, ...list]).map((c, i) => `<button type="button" class="chip glass" style="--i:${i % list.length}" data-say="${esc(c.say)}"${c.act ? ` data-act="${c.act}"` : ''}${c.k && !answers ? ` data-k="${c.k}"` : ''}${c.ic || answers ? '' : ' data-plain="1"'}>${c.ic ? `<svg viewBox="0 0 24 24">${SI[c.ic]}</svg>` : ''}<span>${esc(c.t)}</span></button>`).join('')}</div>`;
  chipEl.classList.remove('on'); void chipEl.offsetWidth; chipEl.classList.add('on'); document.body.classList.add('chipping');
  const row = chipEl.querySelector('.row');
  if (answers) row.classList.add('answers');
  if (!offer && !answers) { const set = row.scrollWidth / 3; if (set + 36 > row.clientWidth) { row.dataset.loop = '1'; row.scrollLeft = set; } else { [...row.children].slice(list.length).forEach(c => c.remove()); } }
  ribbon();
}
function ribbon() {
  const row = chipEl.querySelector('.row'); if (!row) return;
  const W = innerWidth, mid = W / 2;
  row.querySelectorAll('.chip').forEach(c => { const r = c.getBoundingClientRect(), x = r.left + r.width / 2, d = Math.min(1, Math.max(0, (Math.abs(x - mid) - W * .28) / (W * .32)));
    c.style.scale = (1 - d * .1).toFixed(3); c.style.setProperty('--edge', (1 - d * .55).toFixed(3)); });
}
chipEl.addEventListener('scroll', e => {   // endless: past the last bubble you're back at the first
  const row = e.target; if (row.dataset?.loop) { const set = row.scrollWidth / 3; if (row.scrollLeft < set * 0.5) row.scrollLeft += set; else if (row.scrollLeft > set * 1.5) row.scrollLeft -= set; }
  ribbon();
}, { capture: true, passive: true });
function hideChips() { chipEl.classList.remove('on'); document.body.classList.remove('chipping'); }
const sheBusy = () => busy || isSpeaking() || !!avatar.performing || avatar.talkTarget > 0 || !!rec || !!mrec;
function refreshChips(delay = 1400) {
  clearTimeout(chipsHideT); hideChips();
  if (playing()) return;
  chipsHideT = setTimeout(function wait() { if (mode !== 'home') return; const waitingOnYou = !!(pendingQ || pendingChoices?.length), bz = waitingOnYou ? (busy || isSpeaking() || !!avatar.performing || !!rec || !!mrec) : sheBusy(); if (bz) calmSince = Date.now(); if (bz || Date.now() - calmSince < (waitingOnYou ? 300 : 1800) || document.activeElement === $('#msg')) { chipsHideT = setTimeout(wait, 400); return; }
    // after she talks, bubbles only appear when she asked you something; otherwise you just talk (see wingman below)
    if (pendingQ) return showChips(pendingQ.a.map(a => ({ t: a, say: a, ic: '' })), null, true);
    if (pendingChoices?.length) return showChips(pendingChoices.map(a => ({ t: a, say: a, ic: '' })), null, true);
  }, delay);
}
$('#msg').addEventListener('focus', () => { clearTimeout(chipsHideT); hideChips(); });
$('#msg').addEventListener('blur', () => refreshChips(900));
(function firstChips() { if ($('#loading').classList.contains('done')) firstBatch(); else setTimeout(firstChips, 600); })();
// Tapping a bubble: a soft press, then it rises toward her and fades, while the others drop away.
chipEl.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b || chipEl.classList.contains('leaving') || !chipEl.classList.contains('on') || mode !== 'home') return;   // only visible bubbles count
  try { navigator.vibrate && navigator.vibrate([8, 30, 14]); } catch { }
  if (b.dataset.no) { chipEl.classList.add('leaving'); setTimeout(() => { chipEl.classList.remove('leaving'); hideChips(); refreshChips(600); }, 450); return; }
  // The feel, not the look: a soft jelly squish where it is (like a water drop under your finger), then it settles
  // and melts away in place. Nothing moves across the screen.
  b.animate([
    { transform: 'scale(1)', opacity: 1, filter: 'blur(0)' },
    { transform: 'scale(.9,.86)', offset: .16 },
    { transform: 'scale(1.06,.97)', offset: .38 },
    { transform: 'scale(.98,1.03)', offset: .55, opacity: 1 },
    { transform: 'scale(1)', offset: .68, opacity: .9, filter: 'blur(0)' },
    { transform: 'scale(.9)', opacity: 0, filter: 'blur(4px)' },
  ], { duration: 620, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' });
  b.classList.add('chosen');
  if (b.dataset.act) nextGesture = b.dataset.act;
  if (b.dataset.k) scoreMove(b.dataset.k);
  lastPickAt = Date.now();
  chipEl.classList.add('leaving');
  setTimeout(() => { chipEl.classList.remove('leaving'); hideChips(); avatar.activity(); send(b.dataset.say); }, 600);
});
let lastAct = Date.now();
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));

// ---------- Hands-free: hold the mic (or hold and slide left), let go, and just talk back and forth.
const hf = { on: false, armed: false, tap: false, timer: null, x0: 0 };
const micBtn = $('#mic'), navEl = $('nav');
const hfHint = Object.assign(document.createElement('div'), { id: 'hfhint', className: 'glass' }); document.body.appendChild(hfHint);
let suppressMicClick = false, holdK = 0, holdDx = 0;
micBtn.addEventListener('contextmenu', e => e.preventDefault());
// Holding = the bar itself folds toward the circle (direct feedback). Let go early: it springs back.
function setFold(k) { holdK = k; navEl.style.setProperty('--fold', k); }
function clearFold() { navEl.style.width = ''; navEl.style.gridTemplateColumns = ''; navEl.style.removeProperty('--fold'); holdK = 0; }
micBtn.addEventListener('pointerdown', e => {
  if (hf.on) return;
  hf.x0 = e.clientX; hf.armed = false; suppressMicClick = false; holdDx = 0;
  try { micBtn.setPointerCapture(e.pointerId); } catch { }
  hf.timer = setTimeout(() => {
    suppressMicClick = true; document.body.classList.add('holding'); navEl.classList.add('holding');
    hfHint.textContent = 'Hands-free';
    const t0 = performance.now();
    (function step(t) {
      if (!navEl.classList.contains('holding')) return;
      const k = Math.min(1, Math.max((t - t0) / 750, holdDx / 110)); setFold(1 - Math.pow(1 - k, 2));
      if (k >= 1) hfArm(); else requestAnimationFrame(step);
    })(t0);
  }, 380);   // long enough that a normal (even slow) tap never starts the hold
});
function hfArm() { if (hf.armed) return; hf.armed = true; navEl.classList.add('armed'); hfHint.textContent = 'Let go to talk hands-free'; try { navigator.vibrate && navigator.vibrate(15); } catch { } }
micBtn.addEventListener('pointermove', e => { holdDx = Math.max(0, hf.x0 - e.clientX); });
function hfEndHold(e) {
  clearTimeout(hf.timer); document.body.classList.remove('holding'); navEl.classList.remove('holding', 'armed');
  const go = hf.armed && e.type === 'pointerup'; hf.armed = false;
  const shortHold = !go && suppressMicClick && e.type === 'pointerup' && holdK < 0.45;
  if (go) { navEl.classList.add('hf'); clearFold(); enterHF(); }  // inside the finger-up event, so the iPhone lets the mic start
  else clearFold();  // springs back
  if (shortHold) micTap();  // barely started holding: that was a tap, so do the tap (the click that follows is ignored)
}
micBtn.addEventListener('pointerup', hfEndHold); micBtn.addEventListener('pointercancel', hfEndHold);
function enterHF() {
  voice.unlock(); hf.on = true; hf.tap = false; select('home');
  $('nav').classList.add('hf'); startTalk({ hands: true });
}
function exitHF() {
  hf.on = false; hf.tap = false;
  if (rec) { try { rec.onend = null; rec.abort(); } catch { } rec = null; }
  $('nav').classList.remove('hf', 'listening', 'thinking'); $('#mic').classList.remove('live'); avatar.listen(false); voice.ctx?.resume?.(); caption('');
}
function micTap() {
  if (hf.on) { if (hf.tap && !busy) { hf.tap = false; startTalk({ hands: true }); } else exitHF(); return; }  // tap the circle: talk again (if needed) or leave hands-free
  if (mode !== 'talk') select('talk'); startTalk();
}
function hfNext() { if (!hf.on || hf.tap) return; if (busy) return setTimeout(hfNext, 300); startTalk({ hands: true, auto: true }); }

// Tap = touch her (only when you actually hit her body), double tap = zoom.
// Like a person: the first touch is just "hm?", annoyance builds only if you keep going, and it calms down again.
// How patient she is depends on how close you two are.
let lastTap = 0, menuClosedAt = 0, stageDown = false;   // a tap only counts if it started on her while no menu was open
const touch = { n: 0, last: 0, said: '' };
// Drag on her = swing the camera around her (elastic). A drag never counts as a tap.
{
  const st = $('#stage'); let p0 = null, dragging = false, last = null, ignoreClick = false;
  st.style.touchAction = 'none';
  st.addEventListener('pointerdown', e => { if (!e.isPrimary) return; stageDown = mode === 'home' && Date.now() - menuClosedAt > 600; p0 = { x: e.clientX, y: e.clientY }; last = { x: e.clientX, y: e.clientY, t: performance.now() }; dragging = false; });
  st.addEventListener('pointermove', e => {
    if (!p0 || !e.isPrimary) return;
    if (!dragging && Math.hypot(e.clientX - p0.x, e.clientY - p0.y) > 9) { dragging = true; try { st.setPointerCapture(e.pointerId); } catch { } }
    if (!dragging) return;
    const now = performance.now(); avatar.orbitDrag(e.clientX - last.x, e.clientY - last.y, now - last.t); last = { x: e.clientX, y: e.clientY, t: now };
  });
  const end = () => { if (dragging) { avatar.orbitRelease(); ignoreClick = true; setTimeout(() => ignoreClick = false, 60); } p0 = null; dragging = false; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  st.addEventListener('click', e => { if (ignoreClick) { e.stopImmediatePropagation(); ignoreClick = false; } }, true);
}
$('#stage').addEventListener('click', e => {
  voice.unlock(); avatar.activity();
  if (closeSheets()) return;
  if (!stageDown) return;   // the finger came down on a menu (or right as one closed): never poke her through it
  stageDown = false;
  const now = Date.now(), x = e.clientX, y = e.clientY;
  if (now - lastTap < 320) { avatar.toggleFraming(); lastTap = 0; return; }
  lastTap = now;
  setTimeout(() => { if (lastTap === now && !busy && mode === 'home') onTouch(avatar.hitTest(x, y)); }, 330);
});
function onTouch(part) {
  if (playing()) return;   // no poke reactions mid-game: they'd bury her question
  if (!part) return;  // tapped the background: nothing
  if (isSpeaking() || busy || avatar.performing || avatar.talkTarget > 0) return;   // she's talking (or dancing): a touch does nothing, she finishes what she's saying
  const now = Date.now();
  if (now - touch.last > 25000) touch.n = 0;  // she calms down after a while
  if (now - touch.last < 1500 && touch.n > 0) { avatar.doPoke(); return; }  // rapid taps: a flinch, no new line
  touch.n++; touch.last = now;
  avatar.doPoke(); voice.stop();
  const c = packOf(current), lv = bond.stage, T = c.touch || ROSTER[0].touch;
  const band = lv >= 5 ? 'close' : lv >= 3 ? 'friend' : 'stranger';
  const patience = band === 'close' ? 2 : band === 'friend' ? 1 : 0;   // closer = more patience
  const n = touch.n - patience;
  if (part === 'head' && band !== 'stranger' && touch.n <= 2 && T.head) { feel(band === 'close' && romanceOn() ? 'hearts' : 'blush', { p: 0.6, delay: 300 }); return say(T.head); }
  // she gets more and more fed up: a startle, a sweat drop, grumpy thoughts, then the anger vein
  if (n <= 1 && band === 'stranger') feel('surprise', { p: 0.35, delay: 150 });
  if (n === 2) feel('sweat', { p: 0.6, delay: 250 });
  if (n === 3) feel('grumpy', { force: true, delay: 250 });
  // each poke past her patience charges her Anger; full: the kick
  if (n >= 2 && meterAdd('anger', n === 2 ? 10 : n === 3 ? 16 : 24)) { meterGet('anger').v = 0; bond.persist(); meterFull = 'anger'; touch.n = 0; const L = ['[angry] I SAID STOP!', '[angry] That\'s IT!', '[angry] Enough!!']; return perform('[gesture:kick] ' + L[Math.floor(Math.random() * L.length)]); }   // way past her limit
  if (n >= 4) feel('anger', { force: true, delay: 200 });
  if (n <= 1) { if (Math.random() < 0.5) { const e = band === 'stranger' ? 'surprised' : 'happy'; avatar.setEmotion(e, 0.8); setMood(e); setTimeout(() => { avatar.setEmotion('neutral'); setMood('neutral'); }, 2200); return; } return say(T[band].first); }
  if (n === 2) return say(T[band].again);
  if (n === 3) return say(T[band].what);
  if (n >= 4) { if (n >= 5) { bond.rel.trust = Math.max(0, bond.rel.trust - 1); bond.persist(); } return say(T[band].annoyed); }
}
function say(pool) {
  const opts = pool.filter(l => l !== touch.said); const l = (opts.length ? opts : pool)[Math.floor(Math.random() * (opts.length || pool.length))];
  touch.said = l; perform(l);
}

// ---------- tab bar: Cast / Talk / Type / Settings. Only one thing open at a time.
const tabs = $$('nav button');
let mode = 'home';
// iOS large titles on Characters and Settings, like iPhone Settings: the big title is part of the page and simply
// scrolls up with it; once it's gone, a small centred title fades in on a frosted bar that the content slides under.
// Let go halfway and it settles open or closed.
for (const id of ['sh-chars', 'sh-set']) {
  const sh = document.getElementById(id), h2 = sh?.querySelector(':scope > h2'), sub = sh?.querySelector(':scope > .sub'), body = sh?.querySelector('.sbody');
  if (!h2 || !body) continue;
  const head = document.createElement('div'); head.className = 'lt-head'; head.append(h2, ...(sub ? [sub] : [])); body.prepend(head);
  const bar = document.createElement('div'); bar.className = 'lt-bar'; bar.innerHTML = `<i></i><span>${h2.textContent}</span>`; sh.appendChild(bar);
  const t = bar.querySelector('span'), frost = bar.querySelector('i');
  let raf = 0, touching = false, idle = 0;
  const apply = () => {
    raf = 0; const y = body.scrollTop, th = h2.offsetHeight;
    bar.classList.toggle('on', y > th * 0.85);                                     // small title: fades in, gliding up and slowing down
    frost.style.opacity = String(Math.max(0, Math.min(1, (y - th * 0.4) / 30)));     // the frosted bar once content runs under it
  };
  const settle = () => {   // halfway: finish the move, like iOS
    if (touching) return; const y = body.scrollTop, th = h2.offsetHeight;
    if (y > 2 && y < th - 2) body.scrollTo({ top: y < th / 2 ? 0 : th, behavior: 'smooth' });
  };
  body.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(apply); clearTimeout(idle); idle = setTimeout(settle, 140); }, { passive: true });
  body.addEventListener('touchstart', () => { touching = true; clearTimeout(idle); }, { passive: true });
  body.addEventListener('touchend', () => { touching = false; clearTimeout(idle); idle = setTimeout(settle, 140); }, { passive: true });
  new MutationObserver(apply).observe(sh, { attributes: true, attributeFilter: ['class'] });
}
const PAGES = ['chars', 'set', 'bond', 'thoughts', 'road'], CARDS = ['voice', 'create', 'keyhelp'];
for (const id of [...PAGES, ...CARDS]) { const sh = $('#sh-' + id); if (sh) sh.insertAdjacentHTML('afterbegin', '<button type="button" class="x" aria-label="Close">✕</button>'); }
$$('.sheet .x').forEach(b => b.addEventListener('click', () => { const id = b.parentElement.id.slice(3); if (id === 'keyhelp' && khFrom) return select(khFrom); select(CARDS.includes(id) ? (page || 'home') : 'home'); }));
let page = null;  // the full-screen page underneath (Cast / Settings / Profile)
function select(t) {
  const prevMode = mode; if (prevMode !== 'home' && t === 'home') menuClosedAt = Date.now();
  if (mode === 'create' && t !== 'create') creatorClosed();
  if (mode === 'talk' && t !== 'talk' && rec) rec.stop();
  const card = CARDS.includes(t);
  if (!card) page = PAGES.includes(t) ? t : null;
  mode = t; if (t === 'home') refreshChips(700); else { clearTimeout(chipsHideT); hideChips(); }
  const navT = card ? page : t;
  tabs.forEach((b, i) => { const on = b.dataset.t === navT; b.setAttribute('aria-selected', on); if (on) $('#blob').style.transform = `translateX(${i * 100}%)`; });
  $('nav').classList.toggle('has-sel', tabs.some(b => b.dataset.t === navT));
  $$('.sheet').forEach(s => { const id = s.id.slice(3); s.classList.toggle('open', id === t || (card && id === page)); s.classList.toggle('behind', card && id === page); });
  document.body.classList.toggle('paged', !!page);
  document.body.classList.toggle('carded', card);
  document.body.classList.toggle('typing', t === 'type');
  if (t === 'type') setTimeout(() => $('#msg').focus(), 50);
  if (['bond', 'thoughts', 'road'].includes(prevMode) && !['bond', 'thoughts', 'road'].includes(t) && loadedId && loadedId !== current) loadChosen();
  if (t === 'thoughts' && prevMode !== 'thoughts') noticed('they opened your private thoughts page and read your diary', { react: 0.35 });
  if (t === 'bond' && prevMode === 'home') noticed('they looked at your profile and your bond level', { react: 0.12 });
  if (t === 'set') { fillSettings(); syncKeyHints(); } if (t === 'voice') { fillVoice(); syncKeyHints(); } if (t === 'chars') renderCards(); if (t === 'bond') renderBond(); if (t === 'road') renderRoad(); if (t === 'thoughts') { renderThoughts(); writeDiary().then(() => { if (mode === 'thoughts') renderThoughts(); }); }
}
$('#dim').addEventListener('click', () => select(mode === 'keyhelp' && khFrom ? khFrom : (page || 'home')));
function closeSheets() { const open = mode !== 'home'; if (open) { $('#msg').blur(); select('home'); } return open; }
tabs.forEach(b => b.addEventListener('click', () => {
  const t = b.dataset.t;
  if (t === 'talk') {
    if (suppressMicClick) { suppressMicClick = false; return; }
    return micTap();
  }
  select(mode === t ? 'home' : t);
}));
$('#openvoice').addEventListener('click', () => select('voice'));
$('#who').addEventListener('click', () => select(mode === 'bond' ? 'home' : 'bond'));
const IC = {
  trust: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>', affection: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  fun: '<circle cx="12" cy="12" r="8"/><path d="M8.5 14a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>', energy: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
  streak: '<path d="M12 21c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/>', msgs: '<path d="M5 18l-2 3V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7z"/>',
  mem: '<path d="M12 4a5 5 0 0 0-5 5v1a4 4 0 0 0 0 8h2v-6"/><path d="M12 4a5 5 0 0 1 5 5v1a4 4 0 0 1 0 8h-2v-6"/><path d="M12 4v16"/>',
  friend: '<path d="M8 11l3 3 5-5"/><circle cx="12" cy="12" r="9"/>', crew: '<path d="M4 9c3-4 13-4 16 0l-2 5c-1 3-3 4-6 4s-5-1-6-4z"/><path d="M9 11h.01M15 11h.01"/>',
  romance: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', quest: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
  lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>', check: '<path d="M6 12l4 4 8-8"/>',
};
const FI = {  // solid single-colour silhouettes, no cut-outs
  trust: '<path d="M12 2.5l7.5 3.2v5.6c0 5.3-3.6 9.1-7.5 10.7-3.9-1.6-7.5-5.4-7.5-10.7V5.7z"/>',
  affection: '<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',
  fun: '<path d="M10 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M18.5 13.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z"/>',
  energy: '<path d="M13.6 2L4.5 13.4h6.2L9.6 22l9.9-12.4h-6.3z"/>',
  streak: '<path d="M12 22c4.6 0 8-3.3 8-7.6 0-4.2-2.6-6.4-4.2-10.4-.4 2.6-1.8 4-3 4.6.3-2.6-.6-5-3.2-6.6.2 3.4-1.9 5.4-3.5 7.6A8.4 8.4 0 0 0 4 14.4C4 18.7 7.4 22 12 22z"/>',
  msgs: '<path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9.2L4.8 20.6A.8.8 0 0 1 3.5 20V5.5a2 2 0 0 1 1-2z"/>',
  mem: '<path d="M7 15.5a4.5 4.5 0 0 1-.6-9 5.6 5.6 0 0 1 10.6-1A4.6 4.6 0 0 1 17.4 15.5z"/>',
  friend: '<circle cx="8.5" cy="8" r="3.6"/><circle cx="16" cy="9" r="3"/><path d="M2 19.5c.6-3.6 3.3-5.7 6.5-5.7s5.9 2.1 6.5 5.7z"/><path d="M15.6 19.5c-.3-1.9-1-3.4-2.1-4.5a6 6 0 0 1 2.6-.6c2.8 0 5 1.8 5.4 5.1z"/>',
  crew: '<path d="M12 2.3L14.5 9.3L22 9.6L16.1 14.1L18.2 21.3L12 17.1L5.8 21.3L7.9 14.1L2 9.6L9.5 9.3z"/>',
  romance: '<path transform="translate(-1.2 1.6) scale(.86)" d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/><path transform="translate(13.2 .6) scale(.42)" d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',
  quest: '<path d="M5 3h1.9v18.5H5zM8 4h11.5l-2.8 4.2 2.8 4.3H8z"/>',
  two: '<circle cx="8" cy="7.5" r="3.4"/><circle cx="16" cy="7.5" r="3.4"/><path d="M1.8 20c.5-4 3-6.4 6.2-6.4 1.7 0 3.1.6 4 1.7.9-1.1 2.3-1.7 4-1.7 3.2 0 5.7 2.4 6.2 6.4z"/>',
  life: '<path d="M12 3a9 9 0 1 0 9 9c0-.5-.6-.7-1-.4A5.5 5.5 0 0 1 12.4 4c.3-.4.1-1-.4-1z"/>',
};
const ico = (k, cls = '') => FI[k] ? `<svg class="fi ${cls}" viewBox="0 0 24 24">${FI[k]}</svg>` : `<svg class="i ${cls}" viewBox="0 0 24 24">${IC[k]}</svg>`;
const ringSvg = (f, size = 44) => { const r = size / 2 - 4, c = 2 * Math.PI * r; return `<svg class="mring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="t"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="a" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-off="${(c * (1 - f)).toFixed(1)}"/></svg>`; };
function renderBond() {
  const r = bond.rel, pr = bond.progress, l = bond.level, c = packOf(current);
  const g = c.grad || ['rgba(255,255,255,.45)', '#ffffff', '#dfe6ff'], sb = $('#sh-bond').style;  // pearl white
  sb.setProperty('--acc', g[1]); sb.setProperty('--g1', g[0]); sb.setProperty('--g2', g[1]); sb.setProperty('--g3', g[2]);
  $('#bname').textContent = 'You & ' + profile.name;
  $('#btitle').textContent = (c.titles || TITLES)[bond.stage - 1];
  const t = thumbOf(c); $('#bface').innerHTML = t ? `<img src="${t}" alt="">` : esc(profile.name[0] || '?');
  $('#blv').textContent = l;
  const f = l >= LEVEL_XP.length ? 1 : ringFrac(pr.frac);
  renderHero(c, l, pr.frac); renderSwapDots();
  ringAnim($('#barc'), $('#btip'), 60, 54, 0, f, 1700, 220);  // fills from empty every time the sheet opens
  $('#bfeel').textContent = feeling(r, profile.name) + (r.nickname ? ` She calls you "${r.nickname}".` : '');
  const nextU = UNLOCKS.find(([lv]) => lv > l);
  $('#bnext').innerHTML = l >= LEVEL_XP.length ? 'Max level reached' : `${pr.need - pr.cur} XP to Lv ${l + 1} · <b>a surprise</b>`;
  const word = v => v >= 85 ? 'Unshakable' : v >= 70 ? 'Strong' : v >= 50 ? 'Solid' : v >= 30 ? 'Growing' : 'Fragile';
  const energy = Math.round((avatar.energy ?? 1) * 100);
  $('#bstats').innerHTML = [['trust', 'Trust', r.trust, word(r.trust)], ['affection', 'Affection', r.affection, word(r.affection)], ['fun', 'Fun', r.fun, r.fun >= 70 ? 'Hilarious' : r.fun >= 45 ? 'Good vibes' : 'Quiet'], ['energy', 'Energy', energy, energy >= 70 ? 'Full of life' : energy >= 35 ? 'Okay' : 'Worn out']]
    .map(([k, n, v, w]) => `<div class="stat2"><div class="sring">${ringSvg(v / 100, 52)}${ico(k)}</div><div><b>${n}</b><span class="v">${v}</span><em>${w}</em></div></div>`).join('');
  $('#bfacts').innerHTML = [['streak', r.streak, r.streak === 1 ? 'day streak' : 'day streak'], ['msgs', r.msgs, 'messages'], ['mem', bond.mem.length, 'memories']].map(([k, v, l]) => `<div class="fact f-${k}"><b>${v}</b><span>${l}</span></div>`).join('');
  requestAnimationFrame(() => setTimeout(() => $$('#sh-bond .mring .a').forEach(c => c.style.strokeDashoffset = c.dataset.off), 60));
  // only what you've already earned; what's next stays a surprise until you get there
  $('#bunl').innerHTML = UNLOCKS.filter(([lv]) => lv <= l).map(([lv, txt]) => `<li><i class="node">${ico('check')}</i><em>LV ${lv}</em><span>${esc(txt)}</span></li>`).join('')
    + (l < LEVEL_XP.length ? `<li class="next"><i class="node">${ico('lock')}</i><em>LV ${l + 1}</em><span></span></li>` : '');
  requestAnimationFrame(() => { const t = $('#bunl'); t.scrollLeft = t.scrollWidth; });
  renderThoughtsEntry();
  renderPaths();
  renderLife();
}
// ---------- Profile hero: a posed picture of her (a new pose each day), on her colour, with the level big over it.
const HERO_POSES = {
  peace: { spine: [0, -6, 2], rightUpperArm: [0, -15, -75], leftUpperArm: [0, 0, 40], leftLowerArm: [0, 0, 100], rightLowerArm: [0, 150, 0], rightIndexProximal: [0, 8, 0], rightMiddleProximal: [0, -6, 0], rightRingProximal: [0, 0, -85], rightRingIntermediate: [0, 0, -90], rightRingDistal: [0, 0, -60], rightLittleProximal: [0, 0, -85], rightLittleIntermediate: [0, 0, -90], rightLittleDistal: [0, 0, -60], rightThumbProximal: [0, -40, -20], rightThumbIntermediate: [0, -50, 0], rightThumbDistal: [0, -40, 0], head: [0, 0, -12] },
  wave: { spine: [0, 6, 0], rightUpperArm: [0, -40, -70], rightLowerArm: [0, 140, 0], rightIndexProximal: [0, 10, 0], rightLittleProximal: [0, -12, 0], leftUpperArm: [0, 0, 40], leftLowerArm: [0, 0, 100], head: [0, 0, 8] },
  confident: { spine: [0, 10, 0], rightUpperArm: [0, 0, -40], rightLowerArm: [0, 0, -100], leftUpperArm: [0, 0, 40], leftLowerArm: [0, 0, 100], head: [0, 0, 10] },
  cheek: { rightUpperArm: [0, 0, -72], rightLowerArm: [0, 152, 0], leftUpperArm: [0, 0, 70], head: [0, 0, -14], neck: [0, 0, -4] },
};
function heroShot(id) {   // today's pose for her, made once and kept for the day
  const k = 'hero5_' + id, day = dayKey(), cached = store.get(k, null);   // v5: soft edges (v4 could show a hard cut)
  if (cached && cached.day === day && cached.img) return cached.img;
  if (id !== current || id !== loadedId || !avatar.vrm || switching) return cached?.img || thumbOf(packOf(id)) || null;
  const names = Object.keys(HERO_POSES), pose = names[(Math.abs([...day + id].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7))) % names.length];
  let img = null; try { img = avatar.posedShot(HERO_POSES[pose], 720, 900, { happy: 0.42, relaxed: 0.25 }, portraitColor(id)); /* eyes open, warm smile, looking at you */ } catch { }
  if (img) { try { localStorage.removeItem('cmp_' + k); localStorage.removeItem('cmp_hero4_' + id); localStorage.removeItem('cmp_hero_' + id); localStorage.removeItem('cmp_hero2_' + id); localStorage.removeItem('cmp_hero3_' + id); } catch { } store.set(k, { day, img }); }
  return img || cached?.img || null;
}
function renderHero(c, l, f) {
  const hero = $('#hero2'), img = $('#hpose'), src = heroShot(current);
  hero.style.setProperty('--pc2', portraitColor(current));
  $('#hlvn').textContent = l; $('#hname').textContent = 'You & ' + profile.name; $('#htitle').textContent = (c.titles || TITLES)[bond.stage - 1];
  const pr = bond.progress; $('#hxp').textContent = l >= LEVEL_XP.length ? 'Max level' : `${Math.max(0, Math.ceil(pr.need - pr.cur))} XP to level ${l + 1}`;
  $('#hbar').style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { $('#hbar').style.width = Math.round((l >= LEVEL_XP.length ? 1 : f) * 100) + '%'; }));
  if (src && img.src === src && img.classList.contains('in')) { }
  else { img.classList.remove('in'); if (src) { const show = () => requestAnimationFrame(() => setTimeout(() => img.classList.add('in'), 40)); if (img.src !== src) { img.onload = show; img.src = src; } else show(); } }
  if (!src && (renderHero.tries = (renderHero.tries || 0) + 1) < 12) setTimeout(() => { if (mode === 'bond') renderHero(c, l, f); }, 1500);   // her model is still loading
  else if (!src) renderHero.tries = 0;
}

// ---------- Browse profiles: swipe (or tap the arrows) to flip to another character's profile. Only her data changes;
// her 3D model is NOT loaded until you leave the profile, so flipping is instant and smooth.
const swapList = () => chars().filter(c => !(c.model === 'private' && !c.imported && !linked[c.id]));
function flipNumbers(before) {   // numbers count from the old character's value to the new one
  for (const [el, from] of before) {
    const to = parseFloat(el.textContent); if (isNaN(to) || isNaN(from) || to === from) continue;
    const t0 = performance.now(), D = 700, suffix = el.textContent.replace(/^[\d.]+/, '');
    (function step(t) { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e) + suffix; if (k < 1) requestAnimationFrame(step); })(t0);
  }
}
function renderSwapDots() {
  const L = swapList(), i = L.findIndex(c => c.id === current);
  $('#hswap').hidden = L.length < 2;
  $('#hdots').innerHTML = L.map((c, j) => `<i class="${j === i ? 'on' : ''}" style="--dc:${portraitColor(c.id)}"></i>`).join('');
}
let swapping = false;
function swapProfile(dir) {
  const L = swapList(); if (L.length < 2 || swapping) return;
  const i = L.findIndex(c => c.id === current), next = L[(i + dir + L.length) % L.length]; if (!next || next.id === current) return;
  swapping = true; voice.stop(); runId++;
  const body = $('#sh-bond .sbody'), hero = $('#hero2');
  hero.style.setProperty('--dir', dir); body.classList.add('swapout');
  setTimeout(() => {
    activate(next.id, true);
    renderBond(); renderSwapDots();
    body.classList.remove('swapout'); body.classList.add('swapin');
    requestAnimationFrame(() => requestAnimationFrame(() => body.classList.remove('swapin')));
    setTimeout(() => { swapping = false; }, 450);
  }, 260);
}
$('#hprev').addEventListener('click', () => swapProfile(-1));
$('#hnext').addEventListener('click', () => swapProfile(1));
{ let x0 = null, y0 = 0; const hz = $('#hero2');
  hz.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hz.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) swapProfile(dx < 0 ? 1 : -1); }, { passive: true }); }
// Leaving the profile with a different character chosen: now (and only now) her model loads, behind a calm loading veil.
async function loadChosen() {
  if (!current || loadedId === current || switching) return;
  const id = current, c = chars().find(x => x.id === id); if (!c) return;
  const url = await modelUrl(c); if (!url) return;
  const veil = $('#charveil'); $('#charveil b').textContent = `${packOf(id).name}`; veil.style.setProperty('--vc', portraitColor(id)); veil.classList.add('on');
  switching = true; store.set('loadingModel', id);
  const ok = await loadModel(url, null); switching = false; store.set('loadingModel', null);
  if (ok) { loadedId = id; activate(id); hello(); }
  setTimeout(() => veil.classList.remove('on'), 250);
}

function renderPaths() {
  const P = paths(), s = P.s, open = P.open(romanceOn());
  const PI = { friend: 'friend', crew: 'crew', romance: 'romance' };
  $('#bpaths').innerHTML = open.map(k => {
    const d = PATHS[k], t = s.tier[k], lo = TIER_PTS[t - 1] ?? 0, hi = TIER_PTS[t], m = P.ready(k);
    const f = t >= 5 ? 1 : Math.max(0, Math.min(1, (s.pts[k] - lo) / (hi - lo)));
    return `<div class="ptile ${m ? 'ready' : ''} p-${k}"><div class="sring">${ringSvg(f, 64)}${ico(PI[k])}</div><b>${d.tiers[t - 1]}</b><span>${d.name}</span><div class="pips">${d.tiers.map((_, i) => `<i class="${i < t ? 'on' : ''}"></i>`).join('')}</div>${m ? '<em>✦ something in the air</em>' : ''}</div>`;
  }).join('');
  requestAnimationFrame(() => setTimeout(() => $$('#bpaths .mring .a').forEach(c => c.style.strokeDashoffset = c.dataset.off), 80));
  const got = s.moments.filter(m => open.includes(m.path)).slice().reverse();
  $('#bmoments').innerHTML = got.length ? got.map(m => { const pic = store.get(`mo_${current}_${m.id}`, null) || store.get(`selfie_${current}_${m.id}`, null);
    return `<figure class="mo">${pic ? `<img src="${pic}" alt="">` : '<div class="mo-ph"></div>'}<figcaption><b>${esc(m.name)}</b>${m.quote ? `<q>${esc(m.quote)}</q>` : ''}<span>${PATHS[m.path].name} · ${new Date(m.t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></figcaption></figure>`; }).join('')
    : `<div class="moempty"><b>Your first moment is still ahead</b><span>The big ones get kept here, with a picture of her and what she said.</span></div>`;
  const q = P.quest(bond.stage, romanceOn());
  $('#bquestg').hidden = !q; if (q) $('#bquest').innerHTML = `<div class="qtx"><em>${q.done ? 'Completed' : "Today's challenge"}</em><b>${esc(q.text)}</b></div><span class="qbonus">${q.done ? '✓' : '+6'}</span>`;
}
function renderLife() {
  const w = life.s.world, d = life.s.day, pod = ['morning', 'afternoon', 'evening', 'night'];
  const now = d && d[(h => h < 5 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 22 ? 'evening' : 'night')(new Date().getHours())];
  $('#blifeg').hidden = !w;
  const pic = thumbOf(packOf(current)); $('#blifeg').style.setProperty('--lifepic', pic ? `url(${pic})` : 'none');
  if (w) $('#blife').innerHTML = (d ? `<p>Today she feels <b>${esc(d.mood)}</b>.${now ? ` Right now: ${esc(now)}.` : ''}</p>` : '')
    + w.threads.map(t => `<p><b>${esc(t.title)}</b> <span class="dim">· ${esc(t.state)}</span></p>`).join('')
    + `<p class="dim">${w.cast.map(c => esc(c.name)).join(', ')}${w.secrets?.some(x => x.told) ? ` · She told you ${w.secrets.filter(x => x.told).length} of her secrets` : ''}</p>`;
}

// ---------- Her thoughts: diary pages she writes about your days, your little world together, and what she remembers.
const diaryOf = id => store.get('diary_' + id, []);
const dayKey = (d = new Date()) => d.toISOString().slice(0, 10);
function dayLabel(k) { const t = dayKey(), y = dayKey(new Date(Date.now() - 864e5)); return k === t ? 'Today' : k === y ? 'Yesterday' : new Date(k).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); }
async function writeDiary() {   // once a day, after you two actually talked: she writes a page about it
  const id = current, all = diaryOf(id), today = dayKey();
  if (brainCfg.provider === 'demo' || all.some(e => e.date === today)) return;
  if (store.get('lastTalk_' + id, 0) < new Date().setHours(0, 0, 0, 0) || history.length < 4) return;
  const convo = history.slice(-24).map(m => (m.role === 'user' ? 'Them: ' : 'Me: ') + (typeof m.content === 'string' ? m.content : m.content.text || '').replace(/\[[^\]]*\]/g, '').trim()).filter(x => x.length > 6).join('\n');
  const sys = `You are ${profile.name}. Personality: ${profile.persona}\nWrite a private diary entry about today with the person you talk to (call them "he" or "she" naturally, or by their name/nickname if you know it). Your own voice, honest, a little raw, lowercase like a real diary, 2-4 sentences: how it felt, something they said, something you didn't say out loud. Also a 2-4 word title. Output ONLY JSON: {"title":"","text":""}`;
  try {
    const txt = await ask(brainCfg, sys, [{ role: 'user', content: `Today you feel: ${life.s.day?.mood || 'okay'}.\nToday's conversation:\n${convo}` }], 260);
    const j = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
    if (j.text) { const list = diaryOf(id).filter(e => e.date !== today); list.push({ date: today, title: String(j.title || '').slice(0, 60), text: String(j.text).slice(0, 700), mood: life.s.day?.mood || '' }); store.set('diary_' + id, list.slice(-60)); }
  } catch { }
}
function diaryPages() {   // her pages, plus her days you weren't around for (from her own life)
  const pages = diaryOf(current).map(e => ({ ...e }));
  for (const p of (life.s.past || []).slice(-10)) if (p.date && !pages.some(e => e.date === p.date) && p.gist) pages.push({ date: p.date, title: (p.mood || 'a day') + '.', text: p.gist, mood: p.mood, own: true });
  return pages.sort((a, b) => b.date.localeCompare(a.date));
}
function renderThoughtsEntry() {
  const te = $('#bthoughts'); te.classList.remove('seen'); void te.offsetWidth; te.classList.add('seen');
  const d = diaryPages()[0], us = life.s.jokes.length + life.s.picked.length + (life.s.world?.secrets?.filter(x => x.told).length || 0);
  $('#bte-t').textContent = d ? `"${d.title || d.text.slice(0, 40)}"` : 'Her diary, your little world, what she remembers';
  $('#bte-s').textContent = [d ? `Diary · ${dayLabel(d.date)}` : 'Diary', `${us} between you two`, `${bond.mem.length} memories`].join('  ·  ');
}
let thView = 'diary';
function renderThoughts() {
  $('#thwho').textContent = profile.name;
  const pages = diaryPages();
  $('#thdeck').innerHTML = pages.length ? pages.map(e => `<article class="dcard"><div class="dh"><b>${esc(dayLabel(e.date))}</b><span>${esc(profile.name)}'s diary</span></div><h4>${esc(e.title || 'untitled')}</h4><p>${esc(e.text)}</p>${e.mood ? `<span class="mood">felt ${esc(e.mood)}</span>` : ''}</article>`).join('')
    : `<article class="dcard empty"><h4>Nothing written yet</h4><p>Talk with ${esc(profile.name)} today. Tonight she'll write about it here.</p></article>`;
  $('#thdots').innerHTML = pages.length > 1 ? pages.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('') : '';
  const NC = ['#ffb547', '#7fb2ff', '#ff8fb1', '#5fd3b8', '#b49cff'];
  const notes = [...life.s.jokes.map(j => ['Inside joke', j.text]), ...life.s.picked.map(p => ['You got her into', p.text]), ...(life.s.world?.secrets || []).filter(x => x.told).map(x => ['She told you', x.text || x.secret || ''])].filter(n => n[1]);
  $('#thus').innerHTML = notes.length ? notes.map(([k, t], i) => `<div class="note2${t.length > 70 ? ' wide' : ''}" style="--nc:${NC[i % NC.length]}"><em>${esc(k)}</em>${esc(t)}</div>`).join('')
    : `<p class="thempty" style="grid-column:1/3">Inside jokes, secrets she trusted you with and things you got her into will collect here.</p>`;
  $('#thmem').innerHTML = bond.mem.length ? bond.mem.map((x, i) => `<li><span>${esc(x.text)}</span><button type="button" data-i="${i}" aria-label="Forget">✕</button></li>`).join('') : `<li><span>Nothing yet. Tell ${esc(profile.name)} about yourself.</span></li>`;
  $('#thmemsub').textContent = `Together since ${new Date(bond.rel.first).toLocaleDateString()}. Stored only on this phone. Tap ✕ to make her forget something.`;
  showThView(thView, true);
}
function showThView(v, instant) {
  thView = v; const i = ['diary', 'us', 'mem'].indexOf(v), box = $('#thviews');
  $$('#thtabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  $('#thtabs .th-ink').style.transform = `translateX(${i * 100}%)`;
  box.style.scrollBehavior = instant ? 'auto' : 'smooth'; box.scrollLeft = i * box.clientWidth;
}
$('#thtabs').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) showThView(b.dataset.v); });
$('#thdeck').addEventListener('scroll', e => { const d = e.target, i = Math.round(d.scrollLeft / (d.firstElementChild?.offsetWidth + 14 || 1)); $$('#thdots i').forEach((x, j) => x.classList.toggle('on', j === i)); }, { passive: true });
$('#thmem').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { bond.forget(+b.dataset.i); renderThoughts(); } });
$('#bthoughts').addEventListener('click', () => select('thoughts'));
$('#thback').addEventListener('click', () => select('bond'));
document.addEventListener('click', e => { const b = e.target.closest('[data-back]'); if (b) select(b.dataset.back); });
$('#broadgo').addEventListener('click', () => select('road'));
$('#bunl').addEventListener('click', () => select('road'));
// ---------- Your road: the whole journey with her. What you've unlocked, where you are, how to grow.
// Future levels stay a surprise: you only see that something is waiting.
function renderRoad() {
  const l = bond.level, pr = bond.progress, last = LEVEL_XP.length, un = Object.fromEntries(UNLOCKS);
  $('#rdwho').textContent = `You & ${profile.name}`;
  const lock = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const rows = []; for (let i = 1; i <= last; i++) {
    const done = i < l, now = i === l, show = i <= l;
    rows.push(`<li class="${done ? 'done' : now ? 'now' : 'locked'}"><i class="n">${show ? i : lock}</i><div class="t"><b>${show ? `Level ${i}${un[i] ? ' · ' + esc(un[i]) : ''}` : `Level ${i}`}</b><span>${now ? (l >= last ? "You reached the top." : `${Math.max(0, Math.ceil(pr.need - pr.cur))} XP to the next one`) : done ? (un[i] ? 'Unlocked' : 'Reached') : ''}</span></div></li>`);
  }
  const pct = l >= last ? 100 : Math.round(pr.frac * 100);
  $('#rdbody').innerHTML = `<div class="rdhead"><div class="big"><small>LEVEL</small>${l}</div><div><b>${esc(TITLES[Math.min(TITLES.length - 1, bond.stage - 1)] || '')}</b><p>${esc(feeling(bond.rel, profile.name))}</p></div><div class="rdbar"><i style="width:${pct}%"></i></div></div>
    <ol class="rdlist" style="--doneh:${Math.round((l - 0.5) / last * 100)}%">${rows.join('')}</ol>
    <div class="rdhow"><h5>How you grow closer</h5>
      <div><span>Read her mood right (hard days pay most)</span><em>up to +6</em></div>
      <div><span>Make her day</span><em>+6 to +18</em></div>
      <div><span>Days in a row you make her day</span><em>streak bonus</em></div>
      <div><span>Real conversations, kindness, laughs</span><em>+XP</em></div>
      <div><span>Paths: friendship, partner in crime${romanceOn() ? ', romance' : ''}</span><em>moments</em></div>
    </div>`;
  requestAnimationFrame(() => { const n = $('#rdbody .now'); n && n.scrollIntoView({ block: 'center' }); });
}
let resetArm = 0;
$('#resetbrain').addEventListener('click', () => {
  if (Date.now() - resetArm > 4000) { resetArm = Date.now(); $('#resetbrain').textContent = 'Tap again to erase everything'; setTimeout(() => $('#resetbrain').textContent = 'Reset her memory & relationship', 4000); return; }
  bond.resetAll(); life.reset(); history = []; secretUsed = false; resetArm = 0; renderLevel(); renderBond(); $('#resetbrain').textContent = 'Reset her memory & relationship'; toast('Fresh start. She doesn\'t remember you anymore.');
});
// Content mode
const MODE_NOTES = { family: 'Safe for work: polite, no swearing, nothing rude.', normal: 'Relaxed: a curse word here and there, light teasing.', adult: 'Swearing, dirty talk and explicit chat that opens up as your bond grows. Only with characters marked as adults.', ultra: 'Ultra Goon: fully explicit from the start, no slow burn, she takes the lead. Only with characters marked as adults.' };
let adultArm = 0;
// 18+ is only open when the chosen AI service allows explicit chat under its own rules
const shownBrain = () => ({ provider: $('#provider').value || brainCfg.provider, base: $('#base').value.trim() || (PROVIDERS[$('#provider').value] || {}).base || '' });
function renderModes() {
  const ok = explicitOK(shownBrain()); let m = prefs.mode || 'normal';
  $$('#modes button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.m === m); b.classList.toggle('off', (b.dataset.m === 'adult' || b.dataset.m === 'ultra') && !ok); });
  document.body.classList.toggle('ultra', ultraOn());
  let note = MODE_NOTES[m];
  if ((m === 'adult' || m === 'ultra') && !ok) note = `${serviceName(shownBrain())}'s rules don't allow 18+ chat, so she stays at Normal. Switch Brain to OpenRouter or Grok to unlock it.`;
  else if (m === 'ultra' && !packOf(current).adult) note = `${profile.name} isn't marked as an adult, so Ultra Goon is off with her and she stays at Normal.`;
  else if (m === 'adult' && !packOf(current).adult) note += ` ${profile.name} isn't marked as an adult, so she'll keep it to jokes and swearing.`;
  $('#modenote').textContent = note;
}
$('#modes').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  const x = b.dataset.m === 'adult' || b.dataset.m === 'ultra';
  if (x && !explicitOK(shownBrain())) { $('#modenote').textContent = `18+ isn't available with ${serviceName(shownBrain())}: its rules don't allow explicit chat. Choose OpenRouter (free models) or Grok (OpenAI-compatible, server https://api.x.ai/v1) under Brain, then pick 18+ or Ultra Goon.`; return; }
  if (x && prefs.mode !== 'adult' && prefs.mode !== 'ultra' && (Date.now() - adultArm > 5000 || adultArm.m !== b.dataset.m)) { adultArm = Object.assign(new Number(Date.now()), { m: b.dataset.m }); $('#modenote').textContent = `${b.dataset.m === 'ultra' ? 'Ultra Goon is' : '18+ mode is'} for adults only. Tap "${b.textContent}" again to confirm you are 18 or older.`; return; }
  if (prefs.mode !== b.dataset.m) noticed({ family: 'they switched your chat to Family mode (keep it clean)', normal: 'they switched your chat back to Normal mode', adult: 'they switched your chat to 18+ mode', ultra: 'they switched your chat to the most explicit mode there is' }[b.dataset.m], { react: 0.6 });
  prefs.mode = b.dataset.m; store.set('prefs5', prefs); renderModes();
});
const VIS_NOTES = { auto: 'Adjusts itself to keep things smooth on your phone.', low: 'Smoothest, saves battery, lightest on memory: never fails to load. Still looks good.', medium: 'Soft shadows, sharp. Runs well on most phones.', ultra: 'Everything maxed: full sharpness, sharper skin and clothes, big soft shadows, extra-smooth hair. For newer phones.' };
// ---------- Showcase light per character: what her light turns into when she's in the spotlight (the card game,
// and any showcase moment later). Talking to her always uses the normal light. Auto = GTA VI key art for GTA VI characters, spotlight for the rest.
const GTA_RX = /\b(lucia(\s+caminos)?|jason(\s+duval)?|gta\s*(6|vi)|grand\s+theft\s+auto\s*(6|vi))\b/i;
const showcaseOf = id => { const v = store.get('showcase_' + id, 'auto'); return ['auto', 'spotlight', 'keyart'].includes(v) ? v : 'auto'; };
const isGtaChar = id => { const p = packOf(id); return GTA_RX.test([p.name, p.persona, p.backstory, p.style, p.desc].filter(x => typeof x === 'string').join(' ')); };
const showcaseStyle = id => { const m = showcaseOf(id); return m === 'auto' ? (isGtaChar(id) ? 'keyart' : 'spotlight') : m; };
function applyLightMode() { avatar.showcaseStyle = showcaseStyle(current); renderLightMode(); }
const LM_NOTES = { auto: g => g ? 'Key art, because she\'s a GTA VI character. Used when she\'s in the spotlight, like the card game.' : 'Spotlight. GTA VI characters get key art. Used when she\'s in the spotlight, like the card game.', spotlight: () => 'The room dims and a soft spotlight lights her up, in the card game and other showcase moments.', keyart: () => 'GTA VI poster light in the card game and other showcase moments: warm front light, magenta and amber rim lines, purple backdrop.' };
function renderLightMode() {
  const m = showcaseOf(current); $$('#lmode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lm === m));
  $('#lmname').textContent = packOf(current).name || 'her'; $('#lmnote').textContent = LM_NOTES[m](isGtaChar(current));
}
$('#lmode').addEventListener('click', e => { const b = e.target.closest('[data-lm]'); if (!b) return; store.set('showcase_' + current, b.dataset.lm); applyLightMode(); });
// ---------- Language: English plus up to 4 you add. Adding one downloads it beside you (you stay in Settings);
// once it's ready, tap it and the whole app switches at once, no restart.
const langQ = {};   // the funny line each download is showing
function renderLangs() {
  const cur = curLang(), mine = myLangs();
  const row = (l, extra) => { const dl = downloadState(l), on = l.toLowerCase() === cur.toLowerCase();
    return `<div class="lrow${on ? ' on' : ''}${dl != null ? ' dl' : ''}" data-lang="${esc(l)}" role="button" tabindex="0" aria-pressed="${on}"><span class="lt"><b>${esc(l)}</b><small>${dl != null ? esc(langQ[l] || 'Downloading…') : on ? 'In use' : l === 'English' || isReady(l) ? 'Tap to use' : 'Not finished: tap to continue'}</small>${dl != null ? `<i class="lpb"><i style="width:${Math.round(dl * 100)}%"></i></i>` : ''}</span>${on ? '<i class="lck"></i>' : ''}${extra || ''}</div>`; };
  $('#langs').innerHTML = row('English') + mine.map(l => row(l, `<button type="button" class="lrm" data-rm="${esc(l)}" aria-label="Remove ${esc(l)}">×</button>`)).join('');
  const full = mine.length >= MAX_LANGS; $('#langadd').hidden = full; $('#langfull').hidden = !full;
}
function renderLangResults() {
  const q = $('#langin').value.trim().toLowerCase(), mine = myLangs().map(x => x.toLowerCase());
  const list = SUGGEST.filter(l => !mine.includes(l.toLowerCase()) && (!q || l.toLowerCase().includes(q))).slice(0, 6);
  const typed = q && !SUGGEST.some(l => l.toLowerCase() === q) && !mine.includes(q) ? $('#langin').value.trim() : null;   // any language, even one not on the list
  $('#langres').innerHTML = (typed ? `<button type="button" data-add="${esc(typed)}">Add “${esc(typed)}”</button>` : '') + list.map(l => `<button type="button" data-add="${esc(l)}">${esc(l)}</button>`).join('');
}
async function addLang(l) {
  l = l.trim(); if (!l) return;
  $('#langin').value = ''; $('#langres').innerHTML = ''; $('#langsearch').hidden = true;
  let qt = 0; langQuips(l).then(q => { if (!q) return; let i = 0; const tick = () => { if (downloadState(l) == null) return clearInterval(qt); langQ[l] = q[i++ % q.length]; renderLangs(); }; tick(); qt = setInterval(tick, 3200); });
  try { const p = getLang(l, () => renderLangs()); renderLangs(); await p; clearInterval(qt); delete langQ[l]; renderLangs(); toast(`${l} is ready. Tap it to switch.`, 3500); }
  catch (e) { clearInterval(qt); delete langQ[l]; renderLangs(); toast(e.message || 'Download failed. Try again.', 6000); }
}
$('#langs').addEventListener('click', e => {
  const rm = e.target.closest('[data-rm]'); if (rm) { removeLang(rm.dataset.rm); renderLangs(); return; }
  const r = e.target.closest('[data-lang]'); if (!r || r.classList.contains('dl')) return; const l = r.dataset.lang;
  if (l !== 'English' && !isReady(l)) return addLang(l);   // half-finished: carry on downloading
  switchLang(l);
});
// Switching (or opening the app in) a language that's missing newer texts: finish it first, behind a short loading
// card, so everything appears in that language at once instead of trickling in.
async function switchLang(l) {
  if (l !== 'English' && langMissing(l) > 0) await prepLang(l);
  if (useLang(l)) { renderLangs(); toast(l === 'English' ? 'English' : l, 1600); }
}
async function prepLang(l) {
  if (brainCfg.provider === 'demo' || downloadState(l) != null) return;
  const ov = document.createElement('div'); ov.id = 'langprep'; ov.setAttribute('data-noi18n', '');
  ov.innerHTML = `<div class="lp glass"><b>${esc(l)}</b><p>…</p><i><s></s></i></div>`; document.body.appendChild(ov);
  requestAnimationFrame(() => ov.classList.add('on'));
  const bar = ov.querySelector('s'), q = ov.querySelector('p'); let qt = 0;
  langQuips(l).then(Q => { if (!Q) return; let i = 0; const t = () => { q.textContent = Q[i++ % Q.length]; }; t(); qt = setInterval(t, 3200); });
  try { await getLang(l, () => { bar.style.width = Math.round((downloadState(l) ?? 1) * 100) + '%'; }); }
  catch (e) { toast(e.message || 'Some texts stay in English for now.', 4000); }
  clearInterval(qt); bar.style.width = '100%'; ov.classList.remove('on'); setTimeout(() => ov.remove(), 400);
}
if (!isEnglish() && langMissing(curLang()) > 0) setTimeout(() => prepLang(curLang()).then(() => useLang(curLang())), 1200);   // an app update brought new texts
$('#langnew').addEventListener('click', () => { $('#langsearch').hidden = false; renderLangResults(); $('#langin').focus(); });
$('#langin').addEventListener('input', renderLangResults);
$('#langin').addEventListener('keydown', e => { if (e.key === 'Enter') { const f = $('#langres [data-add]'); if (f) addLang(f.dataset.add); } });
$('#langres').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) addLang(b.dataset.add); });
renderLangs();
// ---------- Wardrobe: switch her clothes on and off, piece by piece (remembered per character)
let wardList = null, wardFor = null;
const wardOff = id => store.get('ward_' + id, {});
function refreshWardrobe() {
  if (!avatar.vrm || loadedId !== current) { $('#wardbtn').hidden = true; return; }
  const adultOK = !!packOf(current).adult, tag = current + (adultOK ? '+' : '');   // her own 18+ switch (Cast) decides
  if (!wardList || wardFor !== tag) { if (wardList) applyWardrobe(wardList, {}); wardList = scanWardrobe(avatar.vrm.scene, adultOK); wardFor = tag; }   // leaving 18+ mode: everything back on first
  applyWardrobe(wardList, wardOff(current)); avatar.setJiggle(jigOf(current)); applyEngine();
  for (const [kind] of Object.entries(avatar.motionPhysics || {})) {
    const p = store.get('motionphysics_' + current + '_' + kind, { softness: 0.5, enabled: true });
    avatar.setMotionPhysics(kind, p.softness, p.enabled !== false);
  }
  $('#wardbtn').hidden = !wardList.length; $('#wardbtn').classList.toggle('some', wardList.some(p => wardOff(current)[p.key]));
  renderWardSheet();
}
const AREA_ORDER = ['Head', 'Top', 'Bottom', 'Underwear', 'Legs', 'Feet', 'Accessories', 'Other'];
function renderWardSheet() {
  const sh = document.getElementById('wardsheet'); if (!sh || !wardList) return;
  const off = wardOff(current), by = {}; let i = 0;
  for (const p of wardList) (by[p.area] || (by[p.area] = [])).push(p);
  sh.querySelector('.wlist').innerHTML = AREA_ORDER.filter(a => by[a]).map(a => `<h5 style="--i:${i++}">${a}</h5>` + by[a].map(p => `<label class="wrow${off[p.key] ? ' off' : ''}" style="--i:${i++}"><span>${esc(p.name)}</span><span class="wsw"><input type="checkbox" class="wsi" data-k="${esc(p.key)}" ${off[p.key] ? '' : 'checked'} aria-label="${esc(p.name)}"><i class="tr"></i><b class="kn"></b></span></label>`).join('')).join('') + '<p class="wnote">Hair and body always stay.</p>';
  const on = wardList.filter(p => !off[p.key]).length;
  sh.querySelector('.wsub').textContent = `${packOf(current).name || 'Her'} · ${on} of ${wardList.length} on`;
  sh.querySelector('.wall').hidden = on === wardList.length;
  syncJiggle();
}
let wardFrame = null, wardAtOpen = null;
function openWardrobe() {
  let sh = document.getElementById('wardsheet');
  if (!sh) {
    sh = document.createElement('div'); sh.id = 'wardsheet';
    sh.innerHTML = `<div class="wp glass"><div class="whead"><i class="grab"></i><h4>Wardrobe<button type="button" class="wall" aria-label="Put everything back on"><svg viewBox="0 0 24 24"><path d="M12 8.4V7.6c0-.6.4-1 .9-1.3A2.1 2.1 0 1 0 9.9 4.4"/><path d="M12 8.4 2.9 15.1a1.3 1.3 0 0 0 .8 2.4h16.6a1.3 1.3 0 0 0 .8-2.4z"/></svg>Dress up</button></h4><p class="wsub"></p></div><div class="wlist"></div><div class="wjig"><button type="button" class="jh" aria-expanded="false"><span class="jt"><b>Jiggle physics</b><small>How softly her body moves and settles.</small></span><span class="jv"></span><svg class="jc" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button><div class="jb"><div class="jbi"><div class="jeng"><div class="jseg" role="radiogroup" aria-label="Physics engine"><i class="jhl"></i><button type="button" role="radio" data-e="classic">Classic</button><button type="button" role="radio" data-e="smart">Smart</button><button type="button" role="radio" data-e="both">Both</button></div><button type="button" class="jshake" aria-label="Shake her to see it"><svg viewBox="0 0 24 24"><path d="m2 8 2 2-2 2 2 2-2 2"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect x="8" y="5" width="8" height="14" rx="2"/></svg></button></div><p class="jcap jcc">Classic springs</p><div class="jin"><div class="jball"><i></i></div><div class="jsl" role="slider" aria-label="Jiggle physics" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div></div><div class="jends"><span>Firm</span><span>Soft</span></div><div class="jsm"><p class="jcap">Smart physics</p><div class="jin"><span class="jsp"></span><div class="jsl jsf" role="slider" aria-label="Smart physics firmness" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div></div><div class="jends"><span>Firm</span><span>Soft</span></div><div class="jin"><span class="jsp"></span><div class="jsl jxl" role="slider" aria-label="Exaggerate" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div></div><div class="jends"><span>Real</span><span>Max</span></div></div></div></div><div class="wcloth"></div></div>`;
    document.body.appendChild(sh); wireJiggle(sh);
    sh.addEventListener('click', e => { if (e.target.closest('.wall')) { store.set('ward_' + current, {}); refreshWardrobe(); return; } if (!e.target.closest('.wp')) closeWardrobe(); });
    sh.addEventListener('change', e => {
      const mp = e.target.closest('.mpenable');
      if (mp) { const row = mp.closest('.mprow'), kind = row.dataset.kind, p = store.get('motionphysics_' + current + '_' + kind, { softness: 0.5, enabled: true }); p.enabled = mp.checked; store.set('motionphysics_' + current + '_' + kind, p); avatar.setMotionPhysics(kind, p.softness, p.enabled); row.querySelector('.mpsoft').disabled = !p.enabled; return; }
      const c = e.target.closest('.wsi'); if (!c) return; const off = wardOff(current); if (c.checked) delete off[c.dataset.k]; else off[c.dataset.k] = true; store.set('ward_' + current, off);
      try { navigator.vibrate && navigator.vibrate(8); } catch { }
      const row = c.closest('.wrow'); applyWardrobe(wardList, off); row.classList.toggle('off', !c.checked);
      const on = wardList.filter(p => !off[p.key]).length; sh.querySelector('.wsub').textContent = `${packOf(current).name || 'Her'} · ${on} of ${wardList.length} on`; sh.querySelector('.wall').hidden = on === wardList.length;
    });
    sh.addEventListener('input', e => {
      const range = e.target.closest('.mpsoft'); if (!range) return;
      const row = range.closest('.mprow'), kind = row.dataset.kind, p = store.get('motionphysics_' + current + '_' + kind, { softness: 0.5, enabled: true });
      p.softness = Number(range.value); store.set('motionphysics_' + current + '_' + kind, p); avatar.setMotionPhysics(kind, p.softness, p.enabled);
    });
    // pull the panel down to close it
    const wp = sh.querySelector('.wp'), hd = sh.querySelector('.whead'); let y0 = null, dy = 0;
    hd.addEventListener('pointerdown', e => { if (e.target.closest('.wall')) return; y0 = e.clientY; dy = 0; hd.setPointerCapture?.(e.pointerId); });
    hd.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); if (dy > 6) { sh.classList.add('drag'); sh.style.setProperty('--drag', dy + 'px'); } });
    const up = () => { if (y0 == null) return; y0 = null; sh.classList.remove('drag'); sh.style.setProperty('--drag', '0px'); if (dy > 90) closeWardrobe(); };
    hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
  }
  sh.style.setProperty('--fc', portraitColor(current)); sh.querySelector('.wjig').classList.remove('open'); sh.querySelector('.jh').setAttribute('aria-expanded', 'false'); renderWardSheet(); sh.hidden = false;
  // she steps back so you see her whole outfit, the UI makes room, then the panel springs up
  wardAtOpen = { id: current, off: { ...wardOff(current) } };
  wardFrame = avatar.framing; if (avatar.framing !== 'full') avatar.setFraming('full');
  avatar.setLift(0.15, 0.8); document.body.classList.add('wardopen');
  requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('open')));
}
// ---------- Jiggle physics: one knob per character (stiffness and drag together), folded away until you open it
const JIG_WORDS = ['Still', 'Subtle', 'Natural', 'Soft', 'Bouncy'];
const jigOf = id => store.get('jiggle_' + id, 0.5);
const JIG_ENGINES = ['classic', 'smart', 'both'];   // Classic: the springs she came with · Smart: weighted physics · Both: smart base, classic tips
const engineOf = id => { const e = store.get('jigengine_' + id, null); if (JIG_ENGINES.includes(e)) return e;
  const sm = !!store.get('jigsmart_' + id, false), pl = store.get('jigplain_' + id, true) !== false; return sm ? (pl ? 'both' : 'smart') : 'classic'; };
const exOf = id => store.get('jigx_' + id, 0), smartSoftOf = id => store.get('jigsoft_' + id, 0.5);   // the smart engine's own sliders
const EX_WORDS = ['Real', 'Lively', 'Bouncy', 'Bold', 'Max'];
function applyEngine() { const e = engineOf(current); avatar.setSmartSoft(smartSoftOf(current)); avatar.setPlainJiggle(e !== 'smart'); avatar.setSmartJiggle(e !== 'classic', exOf(current)); }
let jigBall = null;
function syncJiggle() {
  const sh = document.getElementById('wardsheet'); if (!sh) return;
  const v = jigOf(current), has = !!avatar.jig?.length, w = sh.querySelector('.wjig');
  w.classList.toggle('none', !has);
  w.querySelector('.jv').textContent = has ? JIG_WORDS[Math.round(v * 4)] : 'None';
  w.querySelector('small').textContent = has ? 'How softly her body moves and settles.' : `${packOf(current).name || 'She'} wasn't made with jiggle physics.`;
  w.style.setProperty('--v', v);
  w.querySelector('.jsl').setAttribute('aria-valuenow', Math.round(v * 100));
  // the engine picker and the smart engine's own sliders (nothing is hidden or locked: every control works for every character)
  const e = engineOf(current), x = exOf(current), sv = smartSoftOf(current);
  w.classList.remove('none'); w.dataset.engine = e; w.style.setProperty('--x', x); w.style.setProperty('--s', sv); w.style.setProperty('--ei', JIG_ENGINES.indexOf(e));
  w.querySelectorAll('.jseg button').forEach(b => b.setAttribute('aria-checked', b.dataset.e === e));
  w.querySelector('.jv').textContent = e === 'smart' ? 'Smart · ' + EX_WORDS[Math.round(x * 4)] : e === 'both' ? 'Both' : 'Classic · ' + JIG_WORDS[Math.round(v * 4)];
  const xl = w.querySelector('.jxl'); xl.setAttribute('aria-valuenow', Math.round(x * 100)); xl.setAttribute('aria-valuetext', EX_WORDS[Math.round(x * 4)]);
  const sf = w.querySelector('.jsf'); sf.setAttribute('aria-valuenow', Math.round(sv * 100)); sf.setAttribute('aria-valuetext', JIG_WORDS[Math.round(sv * 4)]);
  // Hair and clothing are a separate set of controls: each character only shows groups its rig can move.
  const panel = sh.querySelector('.wcloth'), groups = avatar.motionPhysicsSummary || {};
  const labels = { hair: 'Hair', clothing: 'Skirts & loose clothing', details: 'Ribbons & loose details', accessories: 'Accessories' };
  const entries = Object.entries(groups).filter(([k, v]) => v.count && labels[k]);
  const signature = entries.map(([k, v]) => k + ':' + v.count).join('|') || 'none';
  if (panel.dataset.signature !== signature) {
    panel.dataset.signature = signature;
    panel.innerHTML = '<button type="button" class="mphead" aria-expanded="false"><span><b>Hair & clothing physics</b><small class="mpsummary"></small></span><span class="mpchev">⌄</span></button><div class="mpbody"><div class="mprows"></div></div>';
    panel.classList.remove('open');
    panel.querySelector('.mphead').addEventListener('click', () => { const open = !panel.classList.contains('open'); panel.classList.toggle('open', open); panel.querySelector('.mphead').setAttribute('aria-expanded', open); });
    panel.querySelector('.mprows').innerHTML = entries.length ? entries.map(([kind, info]) => {
      const p = store.get('motionphysics_' + current + '_' + kind, { softness: 0.5, enabled: true });
      const name = labels[kind];
      return `<div class="mprow" data-kind="${kind}"><div class="mptxt"><b>${name}</b><small>${info.count} movable bones</small></div><div class="wsw"><input type="checkbox" class="mpenable" ${p.enabled === false ? '' : 'checked'} aria-label="Enable ${name}"><i class="tr"></i><b class="kn"></b></div><input class="mpsoft" type="range" min="0" max="1" step="0.01" value="${p.softness ?? 0.5}" aria-label="${name} softness"></div>`;
    }).join('') : '<p class="mpempty">No separate hair or loose-clothing rig was detected. Tight, body-weighted clothing stays with the body.</p>';
  }
  panel.querySelector('.mpsummary').textContent = entries.length ? entries.map(([k, v]) => labels[k] + ' · ' + v.count).join('  /  ') : 'No movable hair or clothing chains found';
  for (const [kind] of entries) {
    const row = panel.querySelector(`.mprow[data-kind="${kind}"]`); if (!row) continue;
    const p = store.get('motionphysics_' + current + '_' + kind, { softness: 0.5, enabled: true });
    const check = row.querySelector('.mpenable'), range = row.querySelector('.mpsoft');
    if (document.activeElement !== check) check.checked = p.enabled !== false;
    if (document.activeElement !== range) range.value = p.softness ?? 0.5;
    range.disabled = p.enabled === false;
  }
}
function wireJiggle(sh) {
  const w = sh.querySelector('.wjig'), hd = w.querySelector('.jh'), sl = w.querySelector('.jsl'), ball = w.querySelector('.jball i');
  hd.addEventListener('click', () => { const o = !w.classList.contains('open'); w.classList.toggle('open', o); hd.setAttribute('aria-expanded', o); if (o) { runBall(); jigBall.kick(); } });
  // the little ball: same spring as her, dropped now and then so you feel the setting
  const B = { y: 0, vy: 0, last: 0, raf: 0, kick() { B.vy = -260; } };
  function runBall() { if (B.raf) return; B.last = performance.now(); let idle = 0;
    const tick = t => { const dt = Math.min(0.033, (t - B.last) / 1000); B.last = t; const v = jigOf(current), k = 90 - 60 * v, d = 2 * Math.sqrt(k) * (1 - 0.82 * v);
      for (let i = 0; i < 4; i++) { const h = dt / 4; B.vy += (-k * B.y - d * B.vy) * h; B.y += B.vy * h; }
      if (Math.abs(B.vy) < 1 && Math.abs(B.y) < 0.2) { if ((idle += dt) > 1.4) { idle = 0; B.kick(); } } else idle = 0;
      ball.style.transform = `translateY(${Math.max(-15, Math.min(15, B.y * 0.9)).toFixed(2)}px)`;
      B.raf = (w.classList.contains('open') && !sh.hidden) ? requestAnimationFrame(tick) : 0; };
    B.raf = requestAnimationFrame(tick); }
  jigBall = B;
  let step = -1;
  const set = (e, final) => { const r = sl.getBoundingClientRect(); const v = Math.round(Math.max(0, Math.min(1, (e.clientX - r.left - 14) / (r.width - 28))) * 100) / 100;
    store.set('jiggle_' + current, v); avatar.setJiggle(v); syncJiggle(); const s = Math.round(v * 4); if (s !== step) { if (step >= 0) try { navigator.vibrate && navigator.vibrate(6); } catch { } step = s; } };
  sl.addEventListener('pointerdown', e => { sl.setPointerCapture?.(e.pointerId); sl.classList.add('on'); step = Math.round(jigOf(current) * 4); set(e); });
  sl.addEventListener('pointermove', e => { if (sl.classList.contains('on')) set(e); });
  const up = () => { if (!sl.classList.contains('on')) return; sl.classList.remove('on'); B.kick(); avatar.shake(); };
  sl.addEventListener('pointerup', up); sl.addEventListener('pointercancel', up);
  sl.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 0.05 : e.key === 'ArrowLeft' ? -0.05 : 0; if (!d) return; e.preventDefault(); const v = Math.round(Math.max(0, Math.min(1, jigOf(current) + d)) * 100) / 100; store.set('jiggle_' + current, v); avatar.setJiggle(v); syncJiggle(); B.kick(); avatar.nudge(); });
  // Engine picker (Classic | Smart | Both), a Shake button, and the smart engine's own sliders
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch { } };
  w.querySelectorAll('.jseg button').forEach(b => b.addEventListener('click', () => { if (engineOf(current) === b.dataset.e) return; store.set('jigengine_' + current, b.dataset.e); applyEngine(); syncJiggle(); buzz(8); avatar.shake(); }));
  w.querySelector('.jshake').addEventListener('click', () => { avatar.shake(); B.kick(); });
  const wireSlider = (el, get, put) => { let st = -1;   // follows the finger exactly (the knob stays 14 px inside each end)
    const at = ev => { const r = el.getBoundingClientRect(); return (ev.clientX - r.left - 14) / (r.width - 28); };
    const set = v => { v = Math.round(Math.max(0, Math.min(1, v)) * 100) / 100; put(v); syncJiggle(); const s = Math.round(v * 4); if (s !== st) { if (st >= 0) buzz(6); st = s; } };
    el.addEventListener('pointerdown', ev => { el.setPointerCapture?.(ev.pointerId); el.classList.add('on'); st = Math.round(get() * 4); set(at(ev)); });
    el.addEventListener('pointermove', ev => { if (el.classList.contains('on')) set(at(ev)); });
    const up = () => { if (!el.classList.contains('on')) return; el.classList.remove('on'); avatar.shake(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', ev => { const d = ev.key === 'ArrowRight' ? 0.05 : ev.key === 'ArrowLeft' ? -0.05 : 0; if (!d) return; ev.preventDefault(); set(get() + d); avatar.shake(); }); };
  wireSlider(w.querySelector('.jxl'), () => exOf(current), v => { store.set('jigx_' + current, v); avatar.setSmartJiggle(engineOf(current) !== 'classic', v); });
  wireSlider(w.querySelector('.jsf'), () => smartSoftOf(current), v => { store.set('jigsoft_' + current, v); avatar.setSmartSoft(v); });
}
function closeWardrobe() {
  const sh = document.getElementById('wardsheet'); if (!sh || sh.hidden) return;
  sh.classList.remove('open'); document.body.classList.remove('wardopen'); avatar.setLift(0, 1);
  if (wardFrame && wardFrame !== avatar.framing) avatar.setFraming(wardFrame); wardFrame = null;
  setTimeout(() => { if (!sh.classList.contains('open')) sh.hidden = true; }, 450);
  // what changed while you had her wardrobe open: she notices, once, when you're done
  const was = wardAtOpen; wardAtOpen = null;
  if (was && was.id === current && wardList) {
    const now = wardOff(current), name = k => wardList.find(p => p.key === k)?.name.toLowerCase();
    const tookOff = Object.keys(now).filter(k => !was.off[k]).map(name).filter(Boolean), putOn = Object.keys(was.off).filter(k => !now[k]).map(name).filter(Boolean);
    if (tookOff.length || putOn.length) setTimeout(() => outfitReaction(tookOff, putOn), 900);
  }
}
async function outfitReaction(tookOff, putOn) {
  if (busy || isSpeaking() || avatar.performing || playing() || mode !== 'home' || brainCfg.provider === 'demo') return;
  const what = [tookOff.length ? `took off your ${tookOff.join(', ')}` : '', putOn.length ? `put your ${putOn.join(', ')} back on` : ''].filter(Boolean).join(' and ');
  const note = `The user just changed your outfit in your wardrobe: they ${what}. You feel it and see it. React in one short, natural line, fully in character and true to your mood and how close you two are: amused, flattered, shy, teasing, unimpressed, cold, whatever fits you. You can ask why, or say how it feels. Stay within the relationship and the rules you already follow.`;
  try {
    const my = runId;
    const g = await greet(brainCfg, profile, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }, note, '(changes your outfit)', history);
    if (!g || my !== runId || busy || isSpeaking()) return;
    const clean = extractBond(g).text.replace(/\[told\]/gi, '');
    history.push({ role: 'assistant', content: clean }); bond.saveHistory(history); perform(clean);
  } catch { }
}
$('#wardbtn').addEventListener('click', openWardrobe);
function renderVis() { $$('#vis button').forEach(b => b.setAttribute('aria-pressed', b.dataset.q === (prefs.quality || 'auto'))); $('#visnote').textContent = VIS_NOTES[prefs.quality || 'auto']; }
$('#vis').addEventListener('click', async e => {
  const b = e.target.closest('[data-q]'); if (!b) return;
  const was = avatar.texTier(); prefs.quality = b.dataset.q; store.set('prefs5', prefs); avatar.setQuality(prefs.quality); renderVis();
  // picture detail changed (phones): reload her so the new sizes take effect
  if (avatar.texTier() !== was && loadedId && !switching) { const c = chars().find(x => x.id === loadedId), url = c && await modelUrl(c); if (url) { switching = true; await loadModel(url, null); switching = false; } }
});
avatar.setQuality(prefs.quality || 'auto');
avatar.setEyeLock(true);   // her eyes always look into the lens
$('#locchk').addEventListener('change', async e => {
  prefs.locate = e.target.checked; store.set('prefs5', prefs);
  if (!prefs.locate) { place = null; try { localStorage.removeItem('cmp_place'); } catch { } return; }
  toast('Finding your city…');
  // say exactly what went wrong: blocked by the phone, no signal, or found but the city lookup failed
  let err = null; const p = await getPlace(true).then(x => (place = x)).catch(x => { err = x; return null; });
  if (p?.city) toast(`Got it: ${p.city}${p.weather ? ', ' + p.weather : ''}.`);
  else if (p) toast('Found you, but couldn\'t look up the city name right now. She\'ll know it next time.', 6000);
  else {
    prefs.locate = false; store.set('prefs5', prefs); e.target.checked = false;
    toast(err?.code === 1 ? 'Your iPhone is blocking it. Settings › Privacy & Security › Location Services: turn it on, and set "Safari Websites" to "While Using the App". Then try again.'
      : err?.code === 3 ? 'Couldn\'t find your location in time. Try again near a window or with Wi-Fi on.' : 'Couldn\'t get your location: ' + (err?.message || 'unknown error'), 9000);
  }
});
$('#timerchk').addEventListener('change', e => { prefs.timer = e.target.checked; store.set('prefs5', prefs); });
$('#setchk').checked = prefs.livingSet !== false; avatar.livingSet = prefs.livingSet !== false;
$('#setchk').addEventListener('change', e => { prefs.livingSet = avatar.livingSet = e.target.checked; store.set('prefs5', prefs); avatar.bdUrl = null; applyScene(); });
$('#capt').addEventListener('change', e => { prefs.captions = e.target.checked; store.set('prefs5', prefs); if (!prefs.captions) caption(''); });

// Characters
// Models stay on this phone only (IndexedDB), never uploaded. Built-in Panam's model is linked once from your files.
const idb = (mode, fn) => new Promise((ok, bad) => {
  try {
    const r = indexedDB.open('companion', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('models');
    r.onsuccess = () => { const tx = r.result.transaction('models', mode); const st = tx.objectStore('models'); const q = fn(st); tx.oncomplete = () => ok(q && q.result); tx.onerror = () => bad(tx.error); };
    r.onerror = () => bad(r.error);
  } catch (e) { bad(e); }
});
// pre-recorded voice lines live next to the models on the device
voice.store = { get: k => idb('readonly', st => st.get(k)), put: (k, v) => idb('readwrite', st => st.put(v, k)) };
const putModel = (id, name, blob) => idb('readwrite', st => st.put({ name, blob, at: Date.now() }, 'm:' + id)).catch(() => { });
const getModel = id => idb('readonly', st => st.get('m:' + id)).catch(() => null);
const linked = {};  /* which private models are on this phone */
async function migrate() {  // older versions kept one model under 'last'
  const old = await idb('readonly', st => st.get('last')).catch(() => null);
  if (old?.blob) {
    const p = ROSTER.find(c => c.match && c.match.test(old.name));
    if (p) { await putModel(p.id, old.name, old.blob); current = p.id; }
    else { const id = 'u' + Date.now(); imports.push({ id, name: old.name }); store.set('imports', imports); await putModel(id, old.name, old.blob); current = id; }
    await idb('readwrite', st => st.delete('last')).catch(() => { });
  }
  for (const c of chars()) if (c.model === 'private') linked[c.id] = !!(await getModel(c.id));
}
const TK = 'thumb5_';  // v5: only ever taken once every picture of her is loaded (v4 ones could be dark)
// every character gets her own portrait colour; new ones pick from the palette by name
const PORTRAIT = ['#2fc7a9', '#ffc145', '#4aa8ff', '#ff5c7a', '#9ad85c', '#c77dff', '#ff7ac8', '#45d0e6'];
function portraitColor(id) {
  const p = packOf(id); if (p.portrait) return p.portrait;
  const same = ROSTER.find(r => r.portrait && r.name.toLowerCase() === (p.name || '').trim().toLowerCase()); if (same) return same.portrait;
  let h = 0; for (const ch of (p.name || id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return PORTRAIT[h % PORTRAIT.length];
}
const thumbOf = c => store.get(TK + c.id, null) || store.get('thumb4_' + c.id, null) || store.get('thumb3_' + c.id, null) || store.get('thumb2_' + c.id, null) || c.thumb || null;
function renderCards() {
  renderDelZone();
  queueMicrotask(renderOffers);
  const cur = packOf(current);
  $('#adultrow').hidden = current === 'shibu'; $('#adultchk').checked = !!cur.adult; renderSpice();
  // Built-in characters whose model isn't on this phone yet don't take a whole empty card: they're offered as small
  // "Add Eve" chips instead, and not at all if you already made your own character with that name.
  const waiting = chars().filter(c => c.model === 'private' && !c.imported && !linked[c.id] && c.id !== current);
  $('#cards').innerHTML = chars().filter(c => !waiting.includes(c)).map(c => {
    const t = thumbOf(c), need = c.model === 'private' && !linked[c.id];
    const bg = '';
    return `<button class="card" data-id="${esc(c.id)}" aria-current="${c.id === current}" ${bg}>${t ? `<img src="${t}" alt="">` : `<div class="ph">${esc(c.name[0])}</div>`}<div class="cap"><b>${esc(packOf(c.id).name)}</b><span>${need ? 'Tap to add her model' : esc(packOf(c.id).tagline || '')}</span></div>${c.id !== 'shibu' ? `<span class="cdel" role="button" aria-label="Delete ${esc(packOf(c.id).name)}" data-del="${esc(c.id)}">−</span>` : ''}</button>`;
  }).join('') +
    `<button class="card add" id="newchar" type="button"><div><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b style="color:#fff">New character</b><br><span class="note">Model, personality, voice</span></div></button>`;
}
async function modelUrl(c) {
  if (c.model === 'builtin') return 'default';
  const rec = await getModel(c.id);
  return rec?.blob ? URL.createObjectURL(rec.blob) : null;
}
// Switch everything that belongs to a character: model, personality, memory, relationship, voice.
let switching = false;
async function switchTo(id, { quiet = false } = {}) {
  const c = chars().find(x => x.id === id); if (!c) return false;
  const url = await modelUrl(c);
  if (!url) { askForModel(c); return false; }
  if (switching) return false; switching = true;
  voice.stop(); runId++;
  if (music.id && music.id !== id) fadeOutMusic();   // her song starts leaving as soon as you go; the next one comes in once the new character is there
  if (!quiet) toast(`Loading ${packOf(id).name}…`, 60000);
  store.set('loadingModel', id);   // if the phone closes the app while loading her, next start skips her
  const ok = await loadModel(url, quiet ? null : packOf(id).name); switching = false; store.set('loadingModel', null);
  if (!ok || !chars().some(x => x.id === id)) return false;   // deleted while loading: never bring her back
  loadedId = id; activate(id); visitStart(id); return true;
}
let loadedId = null;   // whose 3D model is on stage right now (can differ from `current` while browsing profiles)
function activate(id, browse = false) {
  const c = chars().find(x => x.id === id); if (!c) return;
  current = id; store.set('current', id);
  // her background (and the UI's light/dark that follows it) only changes once you actually go to her, never while flicking through cards
  if (!browse && placesOwner !== id) scenesFor(id, placesOwner);
  loadProfile(); if (!browse) setMusicFor(id); avatar.recipes = store.get('faces_' + id, null);
  firstFor = null; setTimeout(() => { if ($('#loading').classList.contains('done')) firstBatch(); }, 1500);
  bond = new Bond(id); life = new Life(id); mday = new MoodDay(id); pendingQ = null; pendingChoices = null; history = bond.history(); secretUsed = false; lastDance = null; renderMoodCard();
  applyCharVoice(id); applyLightMode(); refreshWardrobe();
  $('#cname').textContent = profile.name; renderLevel(); renderCards();
  if (!browse && !store.get(TK + id, null)) setTimeout(() => { if (current !== id || loadedId !== id) return; const t = avatar.snapshot(300, 400, portraitColor(id), true); if (t) { try { for (const v of [2, 3, 4]) localStorage.removeItem('cmp_thumb' + v + '_' + id); } catch { } store.set(TK + id, t); renderCards(); } }, 1600);
}
let wantModelFor = null;
// No file-type filter: iOS doesn't know what a .vrm is and greys it out, so any file can be picked and we check the name ourselves.
const linkInput = Object.assign(document.createElement('input'), { type: 'file', hidden: true });
const isModel = f => /\.(vrm|glb|gltf|fbx|pmx|pmd|zip|7z|rar)$/i.test(f?.name || '');
// an archive with several models in it: show them and let you tap the one you want
avatar.chooseModel = list => new Promise(done => {
  const mb = n => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
  const w = document.createElement('div'); w.id = 'mpickm';
  w.innerHTML = `<div class="glass mpk"><b>This file has ${list.length} models</b><p>Pick the one to use. The biggest is usually the full character.</p><div class="mpl">${list.map((m, i) => `<button type="button" data-i="${i}"><span>${esc(m.name.split('/').pop())}</span><small>${esc(m.name.includes('/') ? m.name.slice(0, m.name.lastIndexOf('/')) + ' · ' : '')}${mb(m.size)}</small></button>`).join('')}</div><button type="button" class="btn ghost" data-x>Cancel</button></div>`;
  document.body.appendChild(w);
  w.onclick = e => { const b = e.target.closest('[data-i],[data-x]'); if (!b && e.target !== w) return; const i = b?.dataset.i; w.remove(); done(i != null ? list[+i].name : null); };
});
document.body.appendChild(linkInput);
function askForModel(c) { wantModelFor = c.id; toast(`Pick ${c.name}'s model file (.vrm, .glb, .fbx, .pmx, .zip, .7z or .rar). It stays on this phone.`); linkInput.value = ''; linkInput.click(); }
linkInput.addEventListener('change', async () => {
  const f = linkInput.files[0], id = wantModelFor; if (!f || !id) return;
  if (!isModel(f)) return toast('That isn\'t a 3D model. Use .vrm, .glb, .fbx, .pmx, or a .zip / .7z / .rar with one inside.');
  const prev = await getModel(id), swap = !!prev?.blob;   // she already had a model: this is a swap, everything else stays
  const ui = swap && id === current ? swapUI(f) : null;
  await putModel(id, f.name, f); linked[id] = true;
  if (swap) { try { for (const k of [TK, 'thumb4_', 'thumb3_', 'thumb2_', 'hero5_', 'hero4_', 'hero3_']) localStorage.removeItem('cmp_' + k + id); } catch { } }   // her pictures get retaken with the new model
  const ok = await switchTo(id, { quiet: swap }); avatar.onStage = null;
  if (ok) { if (swap) { ui ? ui.done() : renderModelRow(id); toast(`${packOf(id).name} has her new model. Everything else stayed.`); renderCards(); } else hello(); }
  else if (swap) { ui?.fail(); await idb('readwrite', st => st.put(prev, 'm:' + id)).catch(() => { }); toast('That model didn\'t load, so she kept her old one.', 6000); await switchTo(id, { quiet: true }); renderModelRow(id); }
  else { linked[id] = false; renderCards(); }
});
// TEMPORARY: a quick − on each card to wipe a character (and her model) without opening her first
$('#cards').addEventListener('click', async e => {
  const del = e.target.closest('[data-del]'), ask = e.target.closest('[data-ask]');
  if (ask) {
    e.stopPropagation(); e.preventDefault();
    const card = ask.closest('.card'), id = card.dataset.id;
    if (ask.dataset.ask === 'yes') { const n = packOf(id).name; await eraseCharacter(id); renderCards(); toast(`${n} was deleted. Everything is erased.`, 5000); }
    else card.querySelector('.cask')?.remove();
    return;
  }
  if (del) {
    e.stopPropagation(); e.preventDefault();
    const card = del.closest('.card'); if (card.querySelector('.cask')) return;
    card.insertAdjacentHTML('beforeend', `<span class="cask"><b>Delete ${esc(packOf(del.dataset.del).name)}?</b><small>Her model and everything you two have</small><span><i data-ask="no" role="button">No</i><i data-ask="yes" role="button">Yes</i></span></span>`);
    return;
  }
});
$('#cards').addEventListener('click', async e => {
  if (e.target.closest('[data-del],[data-ask],.cask')) return;
  if (e.target.closest('#newchar')) return openCreator();
  const c = e.target.closest('.card[data-id]'); if (!c || c.dataset.id === current) return;
  const ch = chars().find(x => x.id === c.dataset.id);
  if (ch && ch.model === 'private' && !linked[ch.id]) return askForModel(ch);   // open the picker inside the tap (iPhone blocks it after a wait)
  if (await switchTo(c.dataset.id)) { select('home'); hello(); }
});
// ---------- Delete a character: press and hold. Erases everything she has on this phone.
// Shibu is the built-in default, so she can only be reset. Built-in packs (Panam, Eve) are erased and hidden, and can be brought back.
// Character packs: ready-made characters you can download in one tap (models live in the Cloudflare R2 bucket).
const PACKS = 'https://pub-6a65aa34572c4cfeb022ee46852181f7.r2.dev';
const PACK_FILES = { panam: 'panam_v4.vrm', eve: 'eve v4.vrm' };   // always offered, even before packs.json exists
let packList = null, packBusy = {};
async function loadPacks() {
  if (packList) return packList;
  try { const r = await fetch(PACKS + '/packs.json', { cache: 'no-store' }); packList = { ...PACK_FILES, ...(r.ok ? await r.json() : {}) }; } catch { packList = { ...PACK_FILES }; }
  return packList;
}
async function renderOffers() {
  const own = new Set(imports.map(i => (packOf(i.id).name || i.name || '').trim().toLowerCase()));
  const packs = await loadPacks();
  const offers = chars().filter(c => c.model === 'private' && !c.imported && !linked[c.id] && packs[c.id] && !own.has(c.name.toLowerCase()));
  let row = $('#offerrow'); if (!row) { row = Object.assign(document.createElement('div'), { id: 'offerrow', className: 'hiddenrow' }); $('#cards').after(row); }
  row.innerHTML = offers.map(c => `<button type="button" data-pack="${esc(c.id)}">${packBusy[c.id] || '+ Add ' + esc(c.name)}</button>`).join('');
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-pack]'); if (!b || packBusy[b.dataset.pack]) return;
  const c = chars().find(x => x.id === b.dataset.pack), packs = await loadPacks(); if (!c || !packs[c.id]) return;
  const file = typeof packs[c.id] === 'string' ? packs[c.id] : packs[c.id].file;
  const show = t => { packBusy[c.id] = t; const el = document.querySelector(`[data-pack="${c.id}"]`); if (el) el.textContent = t; };
  try {
    show('Downloading ' + c.name + '…');
    const res = await fetch(PACKS + '/' + encodeURIComponent(file)); if (!res.ok) throw new Error(res.status === 404 ? 'not uploaded yet' : 'error ' + res.status);
    const total = +res.headers.get('content-length') || 0, reader = res.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; if (total) show(`${c.name} ${Math.round(got / total * 100)}%`); }
    await putModel(c.id, file, new Blob(parts, { type: 'model/gltf-binary' })); linked[c.id] = true;
    delete packBusy[c.id]; renderCards(); toast(`${c.name} is here. Tap her card to meet her.`);
  } catch (err) { delete packBusy[c.id]; renderOffers(); toast(`Couldn't get ${c.name}: ${shortErr(err)}`); }
});
$('#replmodel').addEventListener('click', () => { const c = chars().find(x => x.id === current); if (c) askForModel(c); });   // straight from the tap (iPhone)
// Swap progress, right in the row: the bar fills and one line says what's happening (option A)
function swapUI(f) {
  const btn = $('#replmodel'), bar = $('#mbar'), fill = bar.firstElementChild, sub = $('#msub'), mb = f.size / 1048576, size = `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
  swapBusy = true; $('#mname').textContent = f.name; btn.className = 'mswap busy'; btn.textContent = 'Swapping'; bar.hidden = false; bar.className = 'mbar'; fill.style.width = '2%';
  let top = 0;
  avatar.onStage = (p, t) => { if (p < top) return; top = p; fill.style.width = Math.min(97, p) + '%'; sub.textContent = /Reading/.test(t) ? `${t.replace('…', '')} · ${size}` : t; };
  return {
    done() {
      const info = avatar.loadInfo || {}, rep = Object.values(avatar.report?.() || {}).filter(Boolean).length;
      fill.style.width = '100%'; btn.className = 'mswap ok'; btn.textContent = 'Done';
      sub.textContent = ['✓ Ready', info.textures ? `${info.textures} textures` : null, info.physics ? 'physics' : rep ? 'face' : null].filter(Boolean).join(' · ');
      setTimeout(() => { swapBusy = false; bar.hidden = true; fill.style.width = '0'; btn.className = 'mswap'; btn.textContent = 'Swap'; renderModelRow(current); }, 3200);
    },
    fail() { bar.className = 'mbar fail'; fill.style.width = '100%'; btn.className = 'mswap'; btn.textContent = 'Swap'; sub.textContent = 'Didn\'t load · kept her old model'; setTimeout(() => { swapBusy = false; bar.hidden = true; renderModelRow(current); }, 3000); },
  };
}
// the "3D model" row: which file she is, its size and when it came in
let swapBusy = false;   // while the swap bar is showing, the row is the bar's
async function renderModelRow(id) {
  if (swapBusy) return;
  $('#mgrp').style.setProperty('--mc', portraitColor(id));
  const rec = await getModel(id); if (id !== current) return;
  const mb = rec?.blob ? rec.blob.size / 1048576 : 0;
  $('#mname').textContent = rec?.name || 'No model file';
  $('#msub').textContent = rec?.blob ? `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB${rec.at ? ' · added ' + new Date(rec.at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : ''}` : 'Tap Swap to add one';
}
function renderDelZone() {
  const c = packOf(current), shibu = current === 'shibu', t = thumbOf(c);
  $('#mgrp').hidden = shibu; if (!shibu) renderModelRow(current);
  $('#delface').innerHTML = t ? `<img src="${t}" alt="">` : esc(c.name[0] || '?');
  $('#deltitle').textContent = shibu ? `Start over with ${c.name}` : `Delete ${c.name}`;
  $('#delsub').textContent = shibu ? `${c.name} is built in, so she stays. This erases everything you two have.` : `Gone from this phone for good. This can't be undone.`;
  const parts = [shibu ? null : 'Model', 'Memories of you', 'Bond & level', 'Chats', 'Life story', shibu ? null : 'Profile', 'Voice', 'Music', shibu ? null : 'Picture'].filter(Boolean);
  $('#dellist').innerHTML = parts.map(x => `<li>${x}</li>`).join('');
  $('#dellb').textContent = shibu ? `Hold to start over` : `Hold to delete ${c.name}`;
  const hid = hiddenChars().map(id => ROSTER.find(r => r.id === id)).filter(Boolean);
  $('#hiddenrow').innerHTML = hid.map(r => `<button type="button" data-back="${esc(r.id)}">Bring back ${esc(r.name)}</button>`).join('');
}
$('#hiddenrow').addEventListener('click', e => {
  const b = e.target.closest('[data-back]'); if (!b) return;
  store.set('hiddenChars', hiddenChars().filter(x => x !== b.dataset.back)); renderCards(); toast(`${ROSTER.find(r => r.id === b.dataset.back).name} is back in your cast.`);
});
async function eraseCharacter(id) {
  const shibu = id === 'shibu', p = shibu ? 'cmp_' : `cmp_${id}_`;
  // Leave her first, so nothing of hers is still running (and saving) while we erase.
  if (!shibu && current === id) { if (!(await switchTo('shibu', { quiet: true }))) { current = 'shibu'; store.set('current', 'shibu'); bond = new Bond('shibu'); life = new Life('shibu'); history = bond.history(); } }
  for (const k of ['mem', 'rel', 'hist', 'life']) localStorage.removeItem(p + k);
  for (const k of ['charprof_' + id, TK + id]) localStorage.removeItem('cmp_' + k);
  if (shibu) localStorage.removeItem('cmp_profile');
  const cv = store.get('charvoice', {}); delete cv[id]; store.set('charvoice', cv); const cv2 = store.get('charvoice2', {}); delete cv2[id]; store.set('charvoice2', cv2);
  await idb('readwrite', st => { st.delete('mu:' + id); if (!shibu) st.delete('m:' + id); }).catch(() => { });
  // Sweep everything else stored under her id: diary, faces, last talk, mood, calendar, portraits, story places…
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('cmp_') && (k.endsWith('_' + id) || (!shibu && k.startsWith(`cmp_${id}_`)) || k.endsWith(':' + id))) localStorage.removeItem(k); } catch { }
  const ks = await idb('readonly', st => st.getAllKeys()).catch(() => []);
  const mine = (ks || []).filter(k => typeof k === 'string' && (k.endsWith(':' + id) || k.endsWith('_' + id)) && !(shibu && k === 'm:shibu'));
  if (mine.length) await idb('readwrite', st => { mine.forEach(k => st.delete(k)); }).catch(() => { });
  if (prefs.sceneBy && prefs.sceneBy[id]) { delete prefs.sceneBy[id]; store.set('prefs5', prefs); }
  if (music.id === id) stopMusic();
  if (shibu) {
    if (current === 'shibu') { bond = new Bond('shibu'); life = new Life('shibu'); history = []; loadProfile(); $('#cname').textContent = profile.name; renderLevel(); setMusicFor('shibu'); }
    return;
  }
  linked[id] = false;
  const i = imports.findIndex(x => x.id === id);
  if (i >= 0) { imports.splice(i, 1); store.set('imports', imports); }
  else store.set('hiddenChars', [...new Set([...hiddenChars(), id])]);
}
{ // press-and-hold: the bar fills while you hold (1.6 s); let go early and it drains back
  const btn = $('#delbtn'), HOLD = 1600; let t0 = 0, raf = 0, firing = false;
  const setP = v => btn.style.setProperty('--p', v.toFixed(3));
  const reset = () => { cancelAnimationFrame(raf); btn.classList.remove('holding', 'hot'); setP(0); if (!firing) renderDelZone(); };
  btn.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('pointerdown', e => {
    if (firing) return; try { btn.setPointerCapture(e.pointerId); } catch { }
    t0 = performance.now(); btn.classList.add('holding'); try { navigator.vibrate && navigator.vibrate(8); } catch { }
    $('#dellb').textContent = 'Keep holding…';
    const step = now => {
      const k = Math.min(1, (now - t0) / HOLD); setP(1 - Math.pow(1 - k, 1.6)); btn.classList.toggle('hot', k > 0.45);
      if (k < 1) { raf = requestAnimationFrame(step); return; }
      firing = true; btn.classList.add('done'); try { navigator.vibrate && navigator.vibrate([20, 40, 30]); } catch { }
      const id = current, name = packOf(id).name, card = $(`.card[data-id="${CSS.escape(id)}"]`);
      $('#dellb').textContent = id === 'shibu' ? 'Starting over…' : `Deleting ${name}…`;
      if (card && id !== 'shibu') card.classList.add('leaving');
      setTimeout(async () => {
        await eraseCharacter(id);
        firing = false; btn.classList.remove('holding', 'hot', 'done'); setP(0); renderCards();
        toast(id === 'shibu' ? `Fresh start. ${name} doesn't remember you anymore.` : `${name} was deleted. Everything is erased.`, 5000);
      }, id === 'shibu' ? 350 : 650);
    };
    raf = requestAnimationFrame(step);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, () => { if (!firing) reset(); }));
}
async function importModel(e) {
  const f = e.target.files[0]; if (!f) return;
  const name = f.name.replace(/\.(vrm|glb|gltf|fbx|pmx|pmd|zip)$/i, '');
  const pack = ROSTER.find(c => c.match && c.match.test(name));   // a known character's model goes to that character
  const id = pack ? pack.id : 'u' + Date.now();
  await putModel(id, name, f); linked[id] = true;
  if (!pack) { imports.push({ id, name }); store.set('imports', imports); }
  if (await switchTo(id)) { select('home'); hello(); }
  else if (!pack) { imports.pop(); store.set('imports', imports); }
}
$('#adultchk').addEventListener('change', e => { const o = overrides(current); o.adult = e.target.checked; store.set('charprof_' + current, o); renderSpice(); refreshWardrobe(); });
const spiceChips = (picked, key) => `<div class="chips" data-k="${key}">${Object.keys(SPICE).map(k => `<button type="button" class="chip" data-c="${esc(k)}" aria-pressed="${picked.includes(k)}">${esc(k)}</button>`).join('')}</div>`;
function renderSpice() {
  const c = packOf(current); $('#spicerow').hidden = current === 'shibu' || !c.adult;
  $('#spice').innerHTML = Object.keys(SPICE).map(k => `<button type="button" class="chip" data-c="${esc(k)}" aria-pressed="${(c.spice || []).includes(k)}">${esc(k)}</button>`).join('');
}
$('#spice').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  const o = overrides(current), list = [...(o.spice || packOf(current).spice || [])], k = b.dataset.c, i = list.indexOf(k);
  if (i >= 0) list.splice(i, 1); else if (list.length < 4) list.push(k); else return toast('Up to 4. Tap one to remove it.');
  o.spice = list; store.set('charprof_' + current, o); renderSpice();
});
// She starts the conversation like a friend would: time, day, weather, her own day, your open threads.
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function opener(minGap = 20 * 60 * 1000) {
  const gap = life.noteOpen();
  if (brainCfg.provider === 'demo') return false;
  await Promise.race([refreshPlace(), sleep(4000)]);
  const day = life.ensureDay(brainCfg, profile, nowContext(place)).catch(() => null);
  if (!bond.rel.msgs || gap < minGap || busy) return false;
  await Promise.race([day, sleep(8000)]);
  if (busy) return false;
  try {
    const g = await greet(brainCfg, profile, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }, life.openerPrompt(gap, bond.stage, bond.rel, place));
    if (!g || busy) return false;
    const clean = extractBond(g).text.replace(/\[told\]/gi, '');
    history.push({ role: 'assistant', content: clean }); bond.saveHistory(history); voice.unlock(); perform(clean); return true;
  } catch { return false; }
}
// Coming back to the app after a few hours counts as seeing each other again.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (life.s.undigested && brainCfg.provider !== 'demo') life.digest(brainCfg, history, bond.mem.map(x => x.text)).then(f => bond.remember(f)).catch(() => { }); return; }  // leaving: save where you left off
  if ($('#loading').classList.contains('done') && !busy) opener(30 * 60 * 1000);
});
// ---------- Presence: when you just sit there looking at her, she doesn't stay still like an object.
// Silence escalates: a look -> "what's up?" -> she starts a real topic -> she settles in (or dozes off at night).
// Any touch, typing or talking resets it. She only does this on the main screen, when nothing else is going on.
const presence = { q: 0, stage: 0, at: [], lastMoment: 0 };
const rnd = (a, b) => a + Math.random() * (b - a);
function presenceReset() { presence.q = 0; presence.stage = 0; presence.at = [rnd(8, 12), rnd(18, 26), rnd(70, 100), rnd(180, 240)]; }
presenceReset();
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, presenceReset, { passive: true, capture: true }));
const bandNow = () => bond.stage >= 5 ? 'close' : bond.stage >= 3 ? 'friend' : 'stranger';
const presenceReady = () => $('#loading').classList.contains('done') && !document.hidden && mode === 'home' && !busy && !rec && !hf.on && !isSpeaking() && !avatar.performing;
setInterval(() => {
  if (!presenceReady()) return presenceReset();
  if (avatar.talkTarget) { presence.q = Math.min(presence.q, presence.at[presence.stage - 1] || 0); return; }   // silence counts from when she stops talking
  if (avatar.performing) return;
  const quiet = ++presence.q, st = presence.stage;
  if (st >= presence.at.length || quiet < presence.at[st]) return;
  presence.stage++;
  const c = packOf(current), S = c.stare || ROSTER[0].stare, band = bandNow(), h = new Date().getHours();
  if (st === 0) {   // a look: she notices you're there
    const e = band === 'stranger' ? 'surprised' : band === 'close' ? 'shy' : 'happy';
    avatar.activity(); avatar.setEmotion(e, 0.4); setMood(e); setTimeout(() => { if (!busy && !avatar.talkTarget) { avatar.setEmotion('neutral'); setMood('neutral'); } }, 2600);
  } else if (st === 1) { if (!wingman() && brainCfg.provider === 'demo') { avatar.activity(); stareSay(S[band]); } }   // you're stuck? a few ways to carry on
  else if (st === 2) { avatar.activity(); breakSilence(); }                                                               // she picks the thread back up
  else if (st === 3) { avatar.activity(); breakSilence(true); }
  else if (brainCfg.provider === 'demo') stareSay(h >= 23 || h < 5 ? (S.sleepy || S.settle) : S.settle);
}, 1000);
// Her idle moments (yawn, bored, a fly, dozing off, push-ups) can turn into a conversation starter, like people do.
// Rare on purpose: most of the time she just yawns and moves on, like a person. She only comments when there's a reason
// (late at night or a tired day for yawns, a long silence for boredom), at most a few times a day, never the same one twice a day.
const MOMENT_P = { idle_yawn: 0.12, idle_bored_nails: 0.1, idle_swat_fly: 0.25, idle_dozing_off: 0.2, pushup: 0.3 };
function momentChance(clip) {
  const h = new Date().getHours(), late = h >= 22 || h < 6, tiredDay = /tired|sleep|exhaust|drain/i.test(life.s.day?.mood || '') || (avatar.energy ?? 1) < 0.4;
  let p = MOMENT_P[clip] || 0;
  if (clip === 'idle_yawn' || clip === 'idle_dozing_off') p *= late || tiredDay ? 3 : 1;   // a yawn means something at 1am, not at noon
  if (clip === 'idle_bored_nails' && presence.q < 70) p = 0;                               // bored only after a real silence
  const log = store.get('momlog', {}), today = new Date().toDateString();
  if (log.day === today && (log.n >= 3 || (log.clips || []).includes(clip))) p = 0;          // a few a day, each kind once
  return p;
}
const MOMENT_NOTE = { idle_yawn: 'You just yawned', idle_bored_nails: 'You were just looking at your nails, bored', idle_swat_fly: 'You just swatted away an annoying fly', idle_dozing_off: 'You just nodded off for a second and woke up', pushup: 'You just did a few push-ups to show off' };
avatar.onMoment = (clip, dur) => {
  // little visible feelings for what she's doing on her own
  ({ idle_dozing_off: () => feel('sleepy', { p: 0.75, delay: 1500 }), idle_yawn: () => feel('sleepy', { p: 0.35, delay: 900 }),
     idle_swat_fly: () => feel('anger', { p: 0.3, delay: 600 }), idle_bored_nails: () => feel('sigh', { p: 0.3, delay: 1200 }),
     idle_tired_wobbly: () => feel('sweat', { p: 0.35, delay: 800 }) })[clip]?.();
  if (!MOMENT_P[clip] || !presenceReady() || presence.q < 12 || presence.stage >= 4 || Date.now() - presence.lastMoment < 15 * 60000 || Math.random() > momentChance(clip)) return;
  presence.lastMoment = Date.now();
  { const log = store.get('momlog', {}), today = new Date().toDateString(); const l = log.day === today ? log : { day: today, n: 0, clips: [] }; l.n++; l.clips.push(clip); store.set('momlog', l); }
  const wait = Math.max(1200, (clip === 'idle_yawn' ? 0.75 : clip === 'pushup' ? 1 : 0.55) * dur * 1000);
  setTimeout(async () => {
    if (!presenceReady() || avatar.talkTarget) return;
    presence.stage = Math.max(presence.stage, 2); presence.q = Math.max(presence.q, presence.at[1] || 0);   // counts as her breaking the silence
    const pool = (packOf(current).moments || ROSTER[0].moments)[clip];
    if (brainCfg.provider === 'demo' || Math.random() < 0.4) return stareSay(pool);
    const note = `${MOMENT_NOTE[clip]} (your body really did this, the user saw it). Only if it feels natural, use it to say something, the way a real person would: a small honest remark about yourself (didn't sleep well, long day, that fly), and maybe a question for them. Vary it: do NOT ask them to entertain you or say "tell me something", and don't announce that you're bored. One or two short spoken sentences. Emotion tags as usual.`;
    try {
      const g = await greet(brainCfg, profile, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }, note, '(sits there quietly)', history);
      if (!g || !presenceReady()) return;
      const clean = extractBond(g).text.replace(/\[told\]/gi, '');
      history.push({ role: 'assistant', content: clean }); bond.saveHistory(history); perform(clean);
    } catch { stareSay(pool); }
  }, wait);
};
// ---------- Scenes she takes you to: FLUX.2 (Cloudflare Workers AI, through the user's own relay) paints a 360° panorama
// of the place, it goes on the sphere around her and comes up like a room lighting up. Rare by design.
const sceneOk = () => !!(voice.cfg.fishRelay || '').trim();   // part of every background: on whenever the relay is set
let sceneBusy = false, sceneLast = 0;
async function makeScene(desc, { auto = false } = {}) {
  if (!desc || sceneBusy || !sceneOk()) { if (!auto && !sceneOk()) toast('AI scenes need your Cloudflare relay (Voice settings › Fish relay).', 6000); return; }
  // testing: no time cap; she changes the place whenever the conversation goes somewhere (was: max every 6 min, not within 1 min of your own pick)
  sceneBusy = true; sceneLast = Date.now(); const forId = current;
  const prompt = await scenePrompt(desc);
  try {
    let base = voice.cfg.fishRelay.trim().replace(/\/+$/, ''); if (!/^https?:/.test(base)) base = 'https://' + base;
    const r = await fetch(base + '/img', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt, width: 1152, height: 1536 }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.image) throw new Error(j.error || 'HTTP ' + r.status);
    if (current !== forId) return;
    const bin = atob(j.image), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    const type = u8[0] === 0x89 ? 'image/png' : u8[0] === 0x52 ? 'image/webp' : 'image/jpeg';
    const f = new File([u8], 'scene-' + desc.slice(0, 40).replace(/[^\w ]+/g, '') + (type === 'image/png' ? '.png' : '.jpg'), { type });
    await useAiScene(f, desc);
    noticed(`the two of you are now at: ${desc}`);
  } catch (e) { if (!auto) toast('Couldn\'t paint the scene: ' + String(e.message || e).slice(0, 80), 6000); console.warn('scene', e); }
  finally { sceneBusy = false; }
}

// A few words ("campfire") become a rich panorama prompt that fits her world (Panam's badlands are not Shibu's Tokyo):
// her brain writes the place, then the fixed 360° frame keeps it usable as a sky around her.
async function scenePrompt(desc) {
  let place = desc;
  if (brainCfg.provider !== 'demo') {
    try {
      const world = [profile.name, profile.persona, profile.backstory].filter(Boolean).join('. ').slice(0, 700);
      const sys = `You write prompts for a photorealistic image model. The image is the place where a character is standing right now, seen behind her. Character (for the style of the world only, never draw her): ${world}\nDescribe the place in 70-110 words: the setting and era that fits this character's world, what stands where (the main thing centred in front of the viewer), what the ground is made of, what is overhead, time of day, weather, light sources and colours, atmosphere. Concrete visual nouns, no story, no people, no text. Reply with the description only.`;
      const r = await ask(brainCfg, sys, [{ role: 'user', content: 'Place: ' + desc }], 260);
      if (r && r.length > 40) place = r.replace(/^["'\s]+|["'\s]+$/g, '');
    } catch { }
  }
  // one tall, sharp photo of what's behind her (the app wraps it around her seamlessly), not a blurry 360° spread
  return `Photorealistic background plate, shot at standing eye height looking straight ahead, 35mm lens, everything in focus, horizon slightly below the middle of the frame, flat even ground in the lower third with clear texture, the sky or ceiling in the upper part. ${place} Symmetrical, balanced composition with the main feature in the centre, no foreground objects in the middle of the frame, natural cinematic lighting, high detail, sharp, no people, no text, no watermark.`;
}

// ---------- She lives in their phone: she notices what happens in the app (other characters, backgrounds, settings,
// her diary being read…). Everything goes into what she knows; now and then (never often) she says something about it.
const AW_KEY = id => 'aware_' + id;
function noticed(text, { react = 0, id = current } = {}) {
  const log = store.get(AW_KEY(id), []).filter(x => Date.now() - x.t < 3 * 86400e3);
  log.push({ t: Date.now(), s: text }); store.set(AW_KEY(id), log.slice(-14));
  if (id === current && react && Math.random() < react) awPending = text;   // said once she's on screen again
}
let awPending = null, awLast = 0;
function awareText() {
  const log = store.get(AW_KEY(current), []).filter(x => Date.now() - x.t < 2 * 86400e3).slice(-8);
  if (!log.length) return '';
  const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 2 ? 'just now' : m < 60 ? m + ' min ago' : Math.round(m / 60) + ' h ago'; };
  return '\nWHAT YOU NOTICED IN THEIR APP (you live in their phone and see what they do in it; bring these up only rarely and naturally, never list them): ' + log.map(x => `${x.s} (${ago(x.t)})`).join('; ') + '.';
}
// say it, but only at a calm moment on the main screen, and at most every few minutes
async function awReact() {
  const what = awPending; if (!what || mode !== 'home' || busy || isSpeaking() || switching || Date.now() - awLast < 4 * 60e3 || brainCfg.provider === 'demo') return;
  awPending = null; awLast = Date.now();
  const note = `Something just happened in the app, and you noticed: ${what}. React to it in ONE short spoken sentence (two at most), true to your personality and your mood right now: playful, curious, flattered, unimpressed, a little jealous, whatever fits you and your bond. Don't explain the app or how you know. Emotion tags as usual.`;
  try {
    const g = await greet(brainCfg, profile, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }, note, '(…)', history);
    if (!g || mode !== 'home' || busy || isSpeaking()) return;
    const clean = extractBond(g).text.replace(/\[told\]/gi, '').replace(/\[(moves?|choices?):[^\]]*\]/gi, '');
    history.push({ role: 'assistant', content: clean }); bond.saveHistory(history); perform(clean);
  } catch { }
}
setInterval(() => { if (awPending) awReact(); }, 2500);
// time spent with each character: when you come back to her, she knows who you were with (and how close you are with them)
function visitStart(id) {
  const v = store.get('visit', null), now = Date.now();
  if (v && v.id !== id && now - v.at > 60e3) {
    const log = store.get('visits', []).filter(x => now - x.end < 7 * 86400e3); log.push({ id: v.id, start: v.at, end: now }); store.set('visits', log.slice(-40));
  }
  if (!v || v.id !== id) {
    const lastEnd = Math.max(0, ...store.get('visits', []).filter(x => x.id === id).map(x => x.end));
    const others = {}; for (const x of store.get('visits', [])) if (x.id !== id && x.end > lastEnd && lastEnd) others[x.id] = (others[x.id] || 0) + (x.end - x.start);
    const say = Object.entries(others).filter(([, ms]) => ms > 90e3).map(([o, ms]) => { const r = (() => { try { return JSON.parse(localStorage.getItem(o === 'shibu' ? 'cmp_rel' : `cmp_${o}_rel`)) || {}; } catch { return {}; } })();
      return `they spent ${Math.round(ms / 60000)} min with ${packOf(o).name}${r.celebrated ? ` (their bond with ${packOf(o).name} is level ${r.celebrated}, yours is level ${bond.level})` : ''} while they were away from you`; });
    if (say.length) noticed(say.join(', and '), { react: 0.55, id });
    store.set('visit', { id, at: now });
  }
}

function stareSay(pool) { if (!pool?.length) return; const l = pool[Math.floor(Math.random() * pool.length)]; history.push({ role: 'assistant', content: l }); bond.saveHistory(history); perform(l); }
async function breakSilence(again) {
  const S = (packOf(current).stare || ROSTER[0].stare);
  if (brainCfg.provider === 'demo') return stareSay(['[relaxed] Okay, I\'ll start. [happy] What was the best part of your day so far?', '[happy] Tell me something random about you. [relaxed] Anything.', '[relaxed] So... [happy] what are you up to today?']);
  const lastAt = store.get('lastTalk_' + current, 0), fresh = history.length >= 2 && Date.now() - lastAt < 3 * 3600e3;
  const pick = fresh ? null : life.pickOpeners(NaN, bond.rel, place)[0];
  const note = fresh
    ? `They've gone quiet for a bit, still here with you. Pick the conversation back up the way a friend would: go back to what you two were just talking about and take it one step further (a thought you had about it, a question about them, a little confession). ${again ? 'You already nudged once; this time keep it light and easy, or just share a small thought, no pressure.' : ''} Don't comment on the silence itself. It's about them.`
    : `They're back with you after a while. Start like a friend who remembers them: pick up something from your last conversation or something you know about them${pick ? ' (or, if nothing fits, this: ' + pick.text + ')' : ''}. Short and warm, about them.`;
  try {
    const g = await greet(brainCfg, profile, { ...caps(), bond: mind(), mode: effMode(), adultChar: !!packOf(current).adult }, note, '(quiet, looking at you)', history);
    if (!g || !presenceReady()) return;
    let clean = extractBond(g).text.replace(/\[told\]/gi, '');
    { const cm = clean.match(/\[choices?:\s*([^\]]+)\]/i); if (cm) { pendingChoices = cm[1].split('|').map(x => x.trim()).filter(Boolean).slice(0, 4); clean = clean.replace(cm[0], ''); } }
    { const mm = clean.match(/\[moves?:\s*([^\]]+)\]/i); if (mm) { pendingMoves = mm[1].split('|').map(x => { const m = x.trim().match(/^(\w+)\s*:\s*(.+)$/); return m ? { k: m[1].toLowerCase(), t: m[2].trim() } : null; }).filter(Boolean).slice(0, 4); clean = clean.replace(mm[0], ''); } }
    history.push({ role: 'assistant', content: clean }); bond.saveHistory(history); perform(clean);
  } catch { }
}
function hello() {
  const c = packOf(current);
  if (!bond.rel.msgs) { voice.unlock(); perform((c.hello || [])[0] || `[happy] Hi, I'm ${c.name}.`); return; }
  avatar.setEmotion('happy', 0.8); setMood('happy');
  says(`Hey${bond.rel.nickname ? ' ' + bond.rel.nickname : ''}, you're back!`);
  setTimeout(() => { caption(''); avatar.setEmotion('neutral'); setMood('neutral'); }, 3500);
}


// ---------- Character creator: model → name → personality → way of talking → story → voice → review
const TRAITS = { Playful: 'playful and fun', Sweet: 'sweet and kind', Sarcastic: 'sarcastic', Confident: 'confident', Shy: 'a bit shy', 'Hot-headed': 'hot-headed and quick to anger', Chill: 'laid-back and chill', Nerdy: 'nerdy and curious', Bubbly: 'bubbly and energetic', Mysterious: 'mysterious', Blunt: 'blunt and honest', Caring: 'caring and protective', Dramatic: 'dramatic', Wise: 'wise and calm', Chaotic: 'chaotic and impulsive', Loyal: 'fiercely loyal', Competitive: 'competitive', Stubborn: 'stubborn' };
const TALKS = { 'Short & punchy': 'short, punchy sentences', Chatty: 'chatty, long-winded', Slang: 'lots of casual slang', Formal: 'formal and polite', Poetic: 'poetic and dreamy', 'Dry humor': 'dry, deadpan humor', Teasing: 'teases a lot', Soft: 'soft and gentle', Swears: 'swears casually (when the content mode allows)', 'Pop-culture': 'drops pop-culture references' };
const CSTEPS = ['Model', 'Name', 'Personality', 'Way of talking', 'Story', 'Voice', 'Done'];
let cr = null;
function openCreator() {
  cr = { step: 0, id: 'u' + Date.now(), prev: current, model: null, name: '', tagline: '', traits: [], extra: '', talks: [], spice: [], style: '', backstory: '', hello: '', voice: voice.cfg.elevenVoice, adult: false, saved: false };
  select('create'); renderCreator();
}
async function creatorClosed() {
  if (!cr || cr.saved) return;
  const d = cr; cr = null;
  if (d.model) { await idb('readwrite', st => st.delete('m:' + d.id)).catch(() => { }); switchTo(d.prev, { quiet: true }); }
}
const chipRow = (map, picked, key) => `<div class="chips" data-k="${key}">${Object.keys(map).map(k => `<button type="button" class="chip" data-c="${esc(k)}" aria-pressed="${picked.includes(k)}">${esc(k)}</button>`).join('')}</div>`;
function renderCreator() {
  const st = cr.step, b = $('#crbody');
  $('#crt').textContent = st === 6 ? (cr.name || 'New character') : CSTEPS[st];
  $('#crs').textContent = `Step ${st + 1} of ${CSTEPS.length}`;
  $('#crdots').innerHTML = CSTEPS.map((_, i) => `<i class="${i <= st ? 'on' : ''}"></i>`).join('');
  $('#crback').textContent = st ? 'Back' : 'Cancel';
  $('#crnext').textContent = st === 6 ? 'Create ' + (cr.name || 'character') : 'Next';
  $('#crnext').disabled = st === 0 && !cr.model;
  if (st === 0) b.innerHTML = `<label class="pick"><input type="file" id="crfile"><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b>${cr.model ? 'Change model' : 'Choose a 3D model'}</b><span class="note">${cr.model ? '✓ ' + esc(cr.model) + ' is on stage' : 'Any rigged human model: .vrm, .glb, .fbx, .pmx (MMD), or a .zip / .7z / .rar with the model and its textures. Stays on this phone.'}</span></label>
    <p class="note">The background is removed automatically for the character card.</p>`;
  if (st === 1) b.innerHTML = `<div class="grp"><label>Name<input id="crname" maxlength="24" value="${esc(cr.name)}" placeholder="What should we call them?"></label><label>One-line vibe<input id="crtag" maxlength="40" value="${esc(cr.tagline)}" placeholder="e.g. Space pirate with a soft heart"></label></div>` + autofillCard() +
    `<button type="button" class="skiplink" id="crskip">Skip to the end</button>`;
  if (st === 2) b.innerHTML = `<div class="grp"><h3>Pick up to 5</h3>${chipRow(TRAITS, cr.traits, 'traits')}</div><div class="grp"><label>Anything else about them<textarea id="crextra" placeholder="Loves cats, hates mornings, secretly a genius…">${esc(cr.extra)}</textarea></label>
    <label class="btn ghost" style="display:grid;place-items:center;color:#fff">Import traits (.json or .txt)<input type="file" id="crimport" accept=".json,.txt,application/json,text/plain" hidden></label><p class="note">Character cards from other apps work too.</p></div>`;
  if (st === 3) b.innerHTML = `<div class="grp"><h3>How they talk</h3>${chipRow(TALKS, cr.talks, 'talks')}</div><div class="grp"><label>Catchphrases or speech habits<textarea id="crstyle" placeholder="Calls you 'captain', ends sentences with 'yeah?'">${esc(cr.style)}</textarea></label></div>`;
  if (st === 4) b.innerHTML = `<div class="grp"><label>Backstory (optional)<textarea id="crback2" style="min-height:120px" placeholder="Where they come from, people in their life, what they love and hate">${esc(cr.backstory)}</textarea></label><label>First thing they say<input id="crhello" value="${esc(cr.hello)}" placeholder="Hey, I'm ${esc(cr.name || '…')}. Talk to me."></label></div>`;
  if (st === 5) b.innerHTML = `<div class="grp"><h3>${voice.cfg.engine === 'eleven' ? 'Tap to hear it' : 'Voices use ElevenLabs. Set it up in Settings › Voice to hear them.'}</h3><div class="vlist" id="crvoices">${EVOICES.map(([id, n, d]) => `<button type="button" class="vopt" data-v="${id}" aria-pressed="${id === cr.voice}"><span><b>${n}</b><span>${d}</span></span></button>`).join('')}</div><label>Or paste any voice ID (incl. cloned)<input id="crvid" value="${esc(EVOICES.some(v => v[0] === cr.voice) ? '' : cr.voice || '')}"></label></div>`;
  if (st === 6) {
    const shot = avatar.snapshot(300, 400, PORTRAIT[(cr.name || '').length % PORTRAIT.length], true); if (shot) cr.thumb = shot;
    b.innerHTML = `<div class="grp"><div class="crport"><img src="${cr.thumb || ''}" alt=""><div><b>${esc(cr.name)}</b><span>${esc(cr.tagline || 'Your character')}</span></div></div>
      <p class="note">${esc(personaText())}</p></div>
      <label class="grp" style="display:flex;align-items:center;justify-content:space-between;color:var(--ink)">This character is an adult (18+)<input type="checkbox" id="cradult" ${cr.adult ? 'checked' : ''} style="width:22px;min-height:22px"></label>
      <div class="grp" id="crspice" ${cr.adult ? '' : 'hidden'}><h3>Intimacy (18+) · pick up to 4</h3>${spiceChips(cr.spice, 'spice')}<p class="note">Used only in 18+ mode. She opens up as your bond grows, never all at once.</p></div>`;
  }
}
// ---------- Autofill: from just a name, the AI fills in who they are (known characters from games, anime, film...).
const SPARK = '<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
function autofillCard() {
  const demo = brainCfg.provider === 'demo', n = esc(cr.name || 'them');
  if (cr.auto === 'busy') return `<div class="grp autofill busy"><div class="afhead">${SPARK}<div><b>Looking up ${n}…</b><span>Personality, way of talking, story, first words, voice.</span></div></div><div class="afbar"><i></i></div></div>`;
  if (cr.auto && cr.auto.done) return `<div class="grp autofill done"><div class="afhead">${SPARK}<div><b>${cr.auto.source ? 'Filled in from ' + esc(cr.auto.source) : demo ? 'Starter personality filled in' : 'Filled in with an original personality'}</b><span>${esc(cr.traits.join(' · ') || '')}</span></div></div>
    <p class="note">${esc((cr.extra || '').slice(0, 220))}${(cr.extra || '').length > 220 ? '…' : ''}</p>
    <div class="row"><button type="button" class="btn ghost" id="crreview">Review each step</button><button type="button" class="btn" id="crfinish">Finish now</button></div>
    ${demo ? '<p class="note">Add an AI key in Settings to fill in known characters automatically.</p>' : ''}</div>`;
  return `<div class="grp autofill"><div class="afhead">${SPARK}<div><b>Autofill <span id="afname" style="display:inline;font-size:inherit;color:inherit;margin:0">${n}</span></b><span>${demo ? 'Fills in a friendly starter personality you can change.' : 'Known character? Their personality, way of talking, story, first words and voice get filled in from who they are.'}</span></div></div>
    <button type="button" class="btn" id="crauto">${SPARK} Autofill</button></div>`;
}
async function portraitForAI() {   // the model as a small JPEG on neutral grey (transparent pictures confuse some AIs)
  try {
    const shot = avatar.snapshot(330, 440); if (!shot) return null;
    const img = new Image(); img.src = shot; await img.decode();
    const c = document.createElement('canvas'); c.width = 330; c.height = 440; const g = c.getContext('2d');
    g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0); return c.toDataURL('image/jpeg', 0.85);
  } catch { return null; }
}
async function autofill() {
  readCreator(); if (!cr.name) return toast('Type a name first.');
  const me = cr; cr.auto = 'busy'; renderCreator();
  const apply = d => {
    if (d.tagline && !me.tagline) me.tagline = String(d.tagline).slice(0, 40);
    me.traits = (d.traits || []).filter(t => TRAITS[t]).slice(0, 5); me.talks = (d.talks || []).filter(t => TALKS[t]).slice(0, 3);
    me.extra = String(d.personality || '').slice(0, 1500); me.style = String(d.style || '').slice(0, 600); me.backstory = String(d.backstory || '').slice(0, 2000);
    me.hello = String(d.hello || '').replace(/\[[^\]]*\]/g, '').trim().slice(0, 200); me.adult = d.adult === true;
    if (EVOICES.some(v => v[0] === d.voice)) me.voice = d.voice;
    me.auto = { done: true, source: d.known && d.source ? String(d.source).slice(0, 60) : '' };
  };
  if (brainCfg.provider === 'demo') {
    await new Promise(r => setTimeout(r, 700));
    apply({ traits: ['Sweet', 'Playful', 'Caring'], talks: ['Soft', 'Teasing'], personality: `${me.name} is warm and curious, quick to laugh and genuinely interested in people. Gentle when you're down, a little teasing when you're not.`, style: 'Casual, warm, short sentences.', hello: `Hey, I'm ${me.name}. Tell me about you.` });
  } else {
    const sys = 'You help create a companion character from a name. If the name (with the hints) is a known character from games, anime, film, TV, comics or books, describe that character faithfully from what you know. If it is not a known character, invent a fitting original personality. Output ONLY JSON, no other text.';
    const user = `Name: ${me.name}${me.tagline ? '\nHint: ' + me.tagline : ''}${me.model ? '\nModel file name: ' + me.model : ''}
Return JSON: {"known":true,"source":"","tagline":"","traits":[],"personality":"","talks":[],"style":"","backstory":"","hello":"","adult":false,"voice":""}
- known: true only if you recognize this exact character; source: where they are from, e.g. "Stellar Blade (game)".
- tagline: max 40 characters, their vibe.
- traits: up to 5, ONLY from: ${Object.keys(TRAITS).join(', ')}.
- personality: 2-4 sentences: temperament, values, quirks, how they treat people they care about.
- talks: up to 3, ONLY from: ${Object.keys(TALKS).join(', ')}.
- style: 1-2 sentences on how they speak (words, rhythm, catchphrases).
- backstory: 4-7 sentences about their PAST, written to them ("You grew up..."): origin, key people, defining events. History only, not what they are doing right now.
- hello: the first thing they say to someone new; one short spoken line, curious about the person, no lore dump.
- adult: true only if the character is clearly an adult.
- voice: the best fit, ONLY one of these ids: ${EVOICES.map(([id, n, d]) => id + ' (' + n + ': ' + d + ')').join('; ')}.`;
    // A picture of the model helps tell characters with the same name apart (Eve from Stellar Blade vs. EVE the robot).
    const image = await portraitForAI();
    const text = user + (image ? '\n\nA picture of their 3D model is attached. Use how they look (face, hair, outfit, style) to identify exactly which character this is; if several characters share the name, pick the one that matches the picture.' : '');
    try {
      let txt;
      try { txt = await ask(brainCfg, sys, [{ role: 'user', content: image ? { text, image } : user }], 1200); }
      catch (e) { if (!image) throw e; txt = await ask(brainCfg, sys, [{ role: 'user', content: user }], 1200); }   // this AI can't see pictures: name only
      const d = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); apply(d);
    } catch (e) { me.auto = null; if (cr === me) renderCreator(); return toast('Autofill: ' + shortErr(e)); }
  }
  if (cr === me && cr.step === 1) renderCreator();
}
const personaText = () => [cr.traits.map(t => TRAITS[t]).join(', '), cr.extra].filter(Boolean).join('. ') || 'Warm, curious and expressive.';
const styleText = () => [cr.talks.map(t => TALKS[t]).join(', '), cr.style].filter(Boolean).join('. ') || 'Natural, friendly, short sentences.';
function readCreator() {
  const v = id => $(id)?.value?.trim();
  if (cr.step === 1 && $('#crname')) { cr.name = v('#crname') || ''; cr.tagline = v('#crtag') || ''; }
  if (cr.step === 2) cr.extra = v('#crextra') || '';
  if (cr.step === 3) cr.style = v('#crstyle') || '';
  if (cr.step === 4) { cr.backstory = v('#crback2') || ''; cr.hello = v('#crhello') || ''; }
  if (cr.step === 5 && v('#crvid')) cr.voice = v('#crvid');
  if (cr.step === 6) cr.adult = !!$('#cradult')?.checked;
}
$('#crbody').addEventListener('click', e => {
  if (e.target.closest('#crauto')) return autofill();
  if (e.target.closest('#crreview')) { readCreator(); cr.step = 2; return renderCreator(); }
  if (e.target.closest('#crfinish') || e.target.closest('#crskip')) { readCreator(); if (!cr.name) return toast('Give them a name first.'); cr.step = 6; return renderCreator(); }
  const c = e.target.closest('.chip');
  if (c) {
    const list = cr[c.parentElement.dataset.k], k = c.dataset.c, i = list.indexOf(k);
    const max = c.parentElement.dataset.k === 'spice' ? 4 : 5;
    if (i >= 0) list.splice(i, 1); else if (list.length < max) list.push(k); else return toast(`Up to ${max}. Tap one to remove it.`);
    c.setAttribute('aria-pressed', list.includes(k)); return;
  }
  const vb = e.target.closest('[data-v]');
  if (vb) { cr.voice = vb.dataset.v; $$('#crvoices .vopt').forEach(x => x.setAttribute('aria-pressed', x === vb)); voice.unlock(); voice.stop();
    const keep = voice.cfg.elevenVoice; voice.cfg.elevenVoice = cr.voice; perform(`[happy] Hi, I'm ${cr.name || 'your new character'}. How do I sound?`).finally(() => { voice.cfg.elevenVoice = keep; }); }
});
$('#crbody').addEventListener('input', e => { if (e.target.id === 'crname' && $('#afname')) $('#afname').textContent = e.target.value.trim() || 'them'; });
$('#crbody').addEventListener('change', async e => {
  if (e.target.id === 'cradult') { cr.adult = e.target.checked; const g = $('#crspice'); if (g) g.hidden = !cr.adult; return; }
  if (e.target.id === 'crfile') {
    const f = e.target.files[0]; if (!f) return;
    if (!isModel(f)) return toast('That isn\'t a 3D model. Use .vrm, .glb, .fbx, .pmx, or a .zip / .7z / .rar with one inside.');
    const name = f.name.replace(/\.(vrm|glb|gltf|fbx|pmx|pmd|zip)$/i, '');
    toast('Loading model…', 60000);
    if (await loadModel(URL.createObjectURL(f), name, { fresh: true })) { await putModel(cr.id, name, f); cr.model = name; if (!cr.name) cr.name = name.replace(/[_-]+/g, ' ').replace(/\b\w/g, m => m.toUpperCase()).slice(0, 24); renderCreator(); }
  }
  if (e.target.id === 'crimport') {
    const f = e.target.files[0]; if (!f) return;
    const txt = await f.text(); let d = null;
    try { d = JSON.parse(txt); d = d.data || d; } catch { }
    if (d && typeof d === 'object') {
      if (d.name && !cr.name) cr.name = String(d.name).slice(0, 24);
      cr.extra = [d.personality, d.description].filter(Boolean).join('. ').slice(0, 1500) || cr.extra;
      cr.backstory = String(d.scenario || d.backstory || cr.backstory).slice(0, 2000);
      if (d.first_mes) cr.hello = String(d.first_mes).replace(/\s+/g, ' ').slice(0, 200);
      if (d.mes_example || d.style) cr.style = String(d.style || d.mes_example).slice(0, 600);
    } else cr.extra = txt.slice(0, 1500);
    renderCreator(); toast('Traits imported. Check and tweak them.');
  }
});
$('#crback').addEventListener('click', () => { if (!cr) return; readCreator(); if (cr.step === 0) return select('chars'); cr.step--; renderCreator(); });
$('#crnext').addEventListener('click', async () => {
  if (!cr) return; readCreator();
  if (cr.step === 1 && !cr.name) return toast('Give them a name first.');
  if (cr.step < 6) { cr.step++; return renderCreator(); }
  // Save: a new character pack with its own memory, voice and portrait
  const id = cr.id;
  imports.push({ id, name: cr.name }); store.set('imports', imports);
  store.set('charprof_' + id, { name: cr.name, tagline: cr.tagline || 'Your character', persona: personaText(), style: styleText(), backstory: cr.backstory, adult: cr.adult, spice: cr.adult ? cr.spice : [], hello: ['[happy] ' + (cr.hello || `Hey, I'm ${cr.name}. Talk to me.`)] });
  if (cr.voice) { const cv = store.get('charvoice2', {}); cv[id] = { ...pickVoice(voice.cfg), elevenVoice: cr.voice }; store.set('charvoice2', cv); }
  if (cr.thumb) store.set(TK + id, cr.thumb);
  linked[id] = true; cr.saved = true; cr = null;
  activate(id); select('home'); toast('Created! Say hi.'); hello();
});


// ---------- Background music per character (file stays on this phone). Quiet, loops, dips while she talks.
const music = { el: null, gain: null, id: null };
const musicVol = () => store.get('muvol', 0.12);
function stopMusic() { if (music.el) { music.el.pause(); URL.revokeObjectURL(music.el.src); } music.el = null; music.gain = null; music.id = null; music.name = ''; }
// Like a DJ: the song that's playing gets quieter and quieter and leaves on its own, while the app moves on.
function fadeOutMusic(sec = 2.6) {
  const el = music.el, g = music.gain; if (!el) return;
  music.el = null; music.gain = null; music.id = null; music.name = '';
  if (g && voice.ctx) { g.gain.cancelScheduledValues(voice.ctx.currentTime); g.gain.setValueAtTime(g.gain.value, voice.ctx.currentTime); g.gain.linearRampToValueAtTime(0, voice.ctx.currentTime + sec); }
  else { el.pause(); URL.revokeObjectURL(el.src); return; }
  setTimeout(() => { try { el.pause(); g.disconnect(); } catch { } URL.revokeObjectURL(el.src); }, sec * 1000 + 300);
}
async function setMusicFor(id) {
  if (music.id === id && music.el) return;
  fadeOutMusic();   // the old song leaves smoothly; the new one (if she has one) comes in slowly underneath
  const rec = await idb('readonly', st => st.get('mu:' + id)).catch(() => null);
  if (!rec?.blob || current !== id) return;
  music.el = Object.assign(new Audio(URL.createObjectURL(rec.blob)), { loop: true, preload: 'auto' }); music.id = id; music.name = rec.name || ''; music.startAt = 0;
  musicKick();
}
function musicKick() {  // needs a tap first on iPhone; volume works only through Web Audio there
  const m = music; if (!m.el || !voice.ctx) return;
  try {
    if (!m.gain) { const ctx = voice.ctx; m.gain = ctx.createGain(); m.gain.gain.value = 0; ctx.createMediaElementSource(m.el).connect(m.gain).connect(ctx.destination); }
    if (m.el.paused) m.el.play().then(() => { if (!m.startAt) m.startAt = performance.now(); }).catch(() => { });
  } catch { }
}
const _unlock = voice.unlock.bind(voice);
voice.unlock = () => { _unlock(); musicKick(); };
setInterval(() => {  // fade in, and duck under her voice
  if (!music.gain || !voice.ctx) return;
  const rise = music.startAt ? Math.min(1, (performance.now() - music.startAt) / 3500) : 0;   // a new song rises from nothing over ~3.5 s
  const target = musicVol() * (avatar.talkTarget ? 0.4 : 1) * (mrec ? 0.35 : 1) * rise * rise;
  music.gain.gain.setTargetAtTime(target, voice.ctx.currentTime, 0.35);
}, 150);
function fillMusic() {
  $('#munote').textContent = `Plays quietly while ${profile.name} is on screen. Stays on this phone.`;
  $('#muvol').value = musicVol(); $('#muoff').hidden = music.id !== current;
  // Song title from the file name: "Cyberpunk_2077_OST_-_The_Star.mp3" -> "Cyberpunk 2077 OST - The Star"
  const mq = $('#muname'), title = music.id === current ? (music.name || '').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/^[0-9a-f]{6,}-/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim() : '';
  mq.hidden = !title; if (!title) return;
  const inner = mq.querySelector('.mqi'); mq.classList.remove('run'); inner.innerHTML = `<span>${esc(title)}</span>`;
  requestAnimationFrame(() => { if (inner.scrollWidth > mq.clientWidth - 4) {  // too long to fit: scroll slowly, seamless loop
    inner.innerHTML = `<span>${esc(title)}</span><span>${esc(title)}</span>`; mq.classList.add('run'); mq.style.setProperty('--mqd', Math.max(8, inner.scrollWidth / 2 / 22) + 's'); } });
}
$('#mufile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  await idb('readwrite', st => st.put({ name: f.name, blob: f }, 'mu:' + current)).catch(() => { });
  music.id = null; await setMusicFor(current); voice.unlock(); fillMusic(); toast(`Music set for ${profile.name}.`);
});
$('#muoff').addEventListener('click', async () => { await idb('readwrite', st => st.delete('mu:' + current)).catch(() => { }); stopMusic(); fillMusic(); });
$('#muvol').addEventListener('input', e => store.set('muvol', +e.target.value));

// ---------- "How do I get a key?": short guide + one button to the right page
const KEYHELP = {
  anthropic: { name: 'Claude', url: 'https://platform.claude.com/settings/keys', steps: ['Open the Claude Console and <b>sign in</b> (or create an account).', 'Add a few dollars of credit under <b>Billing</b>.', 'Tap <b>Create key</b>, give it any name, and <b>copy</b> it. It starts with sk-ant-.'], cost: 'Pay as you go. Casual chatting costs cents per day.' },
  openai: { name: 'OpenAI', url: 'https://platform.openai.com/api-keys', steps: ['Open the OpenAI platform and <b>sign in</b>.', 'Add credit under <b>Billing</b>.', 'Tap <b>Create new secret key</b> and <b>copy</b> it. It starts with sk-.'], cost: 'Pay as you go. Using OpenRouter or Groq instead? Get the key on their site and set the server address.' },
  openrouter: { name: 'OpenRouter', url: 'https://openrouter.ai/settings/keys', steps: ['Open OpenRouter and <b>sign in</b> (or sign up).', 'Tap <b>Create key</b>.', '<b>Copy</b> the key. It starts with sk-or-.'], cost: 'Models ending in :free cost nothing (rate-limited). No card needed.' },
  deepseek: { name: 'DeepSeek', url: 'https://platform.deepseek.com/api_keys', steps: ['Open the DeepSeek platform and <b>sign up</b> with your email.', 'Go to <b>API keys</b> and tap <b>Create new API key</b>.', '<b>Copy</b> the key (starts with sk-; it is only shown once).'], cost: 'Free trial credits for new accounts, no card. Very cheap after.' },
  groq: { name: 'Groq', url: 'https://console.groq.com/keys', steps: ['Open the Groq Console and <b>sign in</b> (or sign up).', 'Tap <b>Create API Key</b>, give it any name.', '<b>Copy</b> the key (it starts with gsk_; it is only shown once).'], cost: 'Free tier with daily limits. No card needed.' },
  gemini: { name: 'Google AI Studio', url: 'https://aistudio.google.com/app/apikey', steps: ['Open Google AI Studio and <b>sign in</b> with Google.', 'Tap <b>Create API key</b>.', '<b>Copy</b> the key.'], cost: 'Has a free tier, the easiest way to start.' },
  eleven: { name: 'ElevenLabs', url: 'https://elevenlabs.io/app/settings/api-keys', steps: ['Open ElevenLabs and <b>sign in</b> (or sign up).', 'Tap <b>Create key</b>. Allow <b>Text to Speech</b> and <b>Voices</b>.', '<b>Copy</b> the key.'], cost: 'Free plan available. Paid plans give more speaking time.' },
  deepgram: { name: 'Deepgram', url: 'https://console.deepgram.com/', steps: ['Open the Deepgram Console and <b>sign in</b> (or sign up).', 'Go to <b>API Keys</b> and tap <b>Create a New API Key</b>.', '<b>Copy</b> the key (it is only shown once).'], cost: 'New accounts get free credit. After that, pay as you go.' },
  fish: { name: 'Fish Audio', url: 'https://fish.audio/app/api-keys/', steps: ['Open Fish Audio and <b>sign in</b> (or sign up).', 'Go to <b>API Keys</b> and tap <b>Create</b>.', '<b>Copy</b> the key and paste it here.'], cost: 'Works on a new account with their free model; add credit for the full-quality model.' },
  googlevoice: { name: 'Google AI Studio', url: 'https://aistudio.google.com/app/apikey', steps: ['Open Google AI Studio and <b>sign in</b> with Google.', 'Tap <b>Create API key</b>.', '<b>Copy</b> the key. The same key works for her brain and her voice.'], cost: 'Has a free tier with daily limits. After that, pay as you go.' },
  openaivoice: { name: 'OpenAI voice', url: 'https://platform.openai.com/api-keys', steps: ['Open the OpenAI platform and <b>sign in</b>.', 'Add credit under <b>Billing</b>.', 'Tap <b>Create new secret key</b> and <b>copy</b> it.'], cost: 'Pay as you go, a few cents per minute of speech.' },
};
let khFrom = null;
$$('.khelp').forEach(b => b.addEventListener('click', e => {
  e.preventDefault(); e.stopPropagation();
  let k = b.dataset.k; if (k === 'brain') k = $('#provider').value === 'demo' ? 'gemini' : $('#provider').value;
  const h = KEYHELP[k] || KEYHELP.anthropic;
  $('#khtitle').textContent = `Get your ${h.name} key`;
  $('#khsteps').innerHTML = h.steps.map(x => `<li><span>${x}</span></li>`).join('');
  $('#khcost').textContent = h.cost; $('#khgo').href = h.url; $('#khgo').textContent = `Open ${h.name} ↗`;
  khFrom = mode === 'voice' ? 'voice' : null; select('keyhelp');
}));
const syncKeyHints = () => { for (const id of ['key', 'ekey', 'okey', 'dkey', 'gkey', 'fkey']) { const i = $('#' + id); i?.closest('label')?.classList.toggle('haskey', !!i.value.trim()); } };
for (const id of ['key', 'ekey', 'okey', 'dkey', 'gkey', 'fkey']) $('#' + id)?.addEventListener('input', syncKeyHints);
// Voice keys are kept the moment you paste them; switching engines never clears them. Only emptying the box removes one.
const VKEYS = { ekey: 'elevenKey', okey: 'openaiKey', dkey: 'deepgramKey', gkey: 'googleKey', fkey: 'fishKey', frelay: 'fishRelay' };
for (const [id, k] of Object.entries(VKEYS)) $('#' + id)?.addEventListener('change', () => { const v = $('#' + id).value.trim(); voice.cfg[k] = v; const sv = store.get('voice', {}); sv[k] = v; store.set('voice', sv); });

// Voice sheet
const ENGINES = [
  { id: 'none', name: 'Text only', note: 'No voice, just captions', icon: '<path d="M4 6h16M4 12h10M4 18h13"/>' },
  { id: 'device', name: 'Device voice', note: 'Robotic phone voice, works offline', icon: '<path d="M7 4h10v16H7z"/><path d="M11 17h2"/>' },
  { id: 'eleven', name: 'ElevenLabs', note: 'Most natural, supports cloned voices · your key', icon: '<path d="M9 5v14M15 5v14"/>' },
  { id: 'openai', name: 'OpenAI', note: 'Expressive voices · your key', icon: '<circle cx="12" cy="12" r="7"/>' },
  { id: 'deepgram', name: 'Deepgram', note: 'Fast, natural Aura-2 voices · your key', icon: '<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>' },
  { id: 'fish', name: 'Fish Audio', note: 'Huge voice library and clones · your key', icon: '<path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z"/><circle cx="8" cy="11" r=".8"/>' },
  { id: 'google', name: 'Google AI Studio', note: 'Gemini voices, free tier · your key', icon: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>' },
];
const GVOICES = [['Kore', 'Kore', 'Firm, confident'], ['Aoede', 'Aoede', 'Breezy, relaxed'], ['Leda', 'Leda', 'Youthful, bright'], ['Callirrhoe', 'Callirrhoe', 'Easy-going'], ['Despina', 'Despina', 'Smooth, silky'], ['Sulafat', 'Sulafat', 'Warm'], ['Achernar', 'Achernar', 'Soft'], ['Vindemiatrix', 'Vindemiatrix', 'Gentle'], ['Zephyr', 'Zephyr', 'Bright, upbeat'], ['Gacrux', 'Gacrux', 'Mature']];
// Fish Audio voices come live from their library (popular English voices + your own clones)
let FVOICES = [], fLoadedFor = '';
function renderFVoices() {
  const cur = ($('#fvoice').value.match(/[0-9a-f]{32}/i) || [''])[0];
  $('#fvoices').innerHTML = FVOICES.length ? FVOICES.map(([id, n, d]) => `<button type="button" class="vopt" data-v="${id}" aria-pressed="${id === cur}"><span><b>${esc(n)}</b><span>${esc(d)}</span></span></button>`).join('')
    : `<p class="note">${$('#fkey').value.trim() ? 'Loading voices…' : 'Paste your key to see voices.'}</p>`;
}
async function loadFVoices() {
  const key = $('#fkey').value.trim(); if (!key || fLoadedFor === key) return renderFVoices();
  fLoadedFor = key; FVOICES = []; renderFVoices();
  const get = q => fetch('https://api.fish.audio/model?' + q, { headers: { Authorization: 'Bearer ' + key } }).then(r => r.ok ? r.json() : { items: [] }).catch(() => ({ items: [] }));
  const [mine, top] = await Promise.all([get('self=true&page_size=20&sort_by=created_at'), get('page_size=40&sort_by=score&language=en')]);
  const row = (it, tag) => [it._id, it.title || 'Voice', tag + (it.description ? ' · ' + String(it.description).slice(0, 50) : '')];
  const fem = it => /\b(female|woman|girl|lady|she|her)\b/i.test((it.title || '') + ' ' + (it.description || '') + ' ' + (it.tags || []).join(' '));
  const male = it => !fem(it) && /\b(male|man|guy|boy|announcer)\b/i.test((it.title || '') + ' ' + (it.description || '') + ' ' + (it.tags || []).join(' '));
  const pop = (top.items || []).filter(it => !male(it)).sort((x, y) => fem(y) - fem(x));
  FVOICES = [...(mine.items || []).map(it => row(it, 'Your voice')), ...pop.map(it => row(it, 'Popular'))];
  if (!FVOICES.length) { fLoadedFor = ''; $('#fvoices').innerHTML = '<p class="note">Couldn\'t load the voice list. You can still paste a voice link, or leave it empty for the default voice.</p>'; return; }
  renderFVoices();
}
$('#fkey').addEventListener('change', loadFVoices);
$('#fvoices').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; $('#fvoice').value = b.dataset.v; renderFVoices(); voice.unlock(); Object.assign(voice.cfg, readVoice()); voice.stop(); perform('[happy] Hi! Do you like this voice?'); });
function renderGVoices() { const cur = $('#gvoice').value; $('#gvoices').innerHTML = GVOICES.map(([id, n, d]) => `<button type="button" class="vopt" data-v="${id}" aria-pressed="${id === cur}"><span><b>${n}</b><span>${d}</span></span></button>`).join(''); }
$('#gvoices').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; $('#gvoice').value = b.dataset.v; renderGVoices(); voice.unlock(); Object.assign(voice.cfg, readVoice()); voice.stop(); perform('[happy] Hi! Do you like this voice?'); });
const DVOICES = [['aura-2-thalia-en', 'Thalia', 'Clear, confident, energetic'], ['aura-2-luna-en', 'Luna', 'Young, playful, friendly'], ['aura-2-helena-en', 'Helena', 'Caring, warm, natural'], ['aura-2-andromeda-en', 'Andromeda', 'Casual, expressive'], ['aura-2-aurora-en', 'Aurora', 'Cheerful, bright'], ['aura-2-asteria-en', 'Asteria', 'Clear, knowledgeable']];
function renderDVoices() { const cur = $('#dvoice').value; $('#dvoices').innerHTML = DVOICES.map(([id, n, d]) => `<button type="button" class="vopt" data-v="${id}" aria-pressed="${id === cur}"><span><b>${n}</b><span>${d}</span></span></button>`).join(''); }
$('#dvoices').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; $('#dvoice').value = b.dataset.v; renderDVoices(); voice.unlock(); Object.assign(voice.cfg, readVoice()); voice.stop(); perform('[happy] Hi! Do you like this voice?'); });
let vEngine = voice.cfg.engine;
const EVOICES = [['cgSgspJ2msm6clMCkdW9', 'Jessica', 'Young, playful, expressive'], ['Xb7hH8MSUJpSbSDYk0k2', 'Alice', 'Clear, confident, British'], ['EXAVITQu4vr4xnSDxMaL', 'Sarah', 'Soft, warm, young'], ['FGY2WhTYpPnrIDTdsKH5', 'Laura', 'Upbeat, quirky'], ['pFZP5JQG7iQjIQuC4Bku', 'Lily', 'Velvety, gentle'], ['XB0fDUnXU5powFXDhCwa', 'Charlotte', 'Sultry, smooth']];
function renderEVoices() { const cur = $('#evoice').value; $('#evoices').innerHTML = EVOICES.map(([id, n, d]) => `<button type="button" class="vopt" data-v="${id}" aria-pressed="${id === cur}"><span><b>${n}</b><span>${d}</span></span></button>`).join(''); }
$('#evoices').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; $('#evoice').value = b.dataset.v; renderEVoices(); voice.unlock(); Object.assign(voice.cfg, readVoice()); voice.stop(); perform('[happy] Hi! Do you like this voice?'); });
function fillVoice() {
  vEngine = voice.cfg.engine;
  $('#engines').innerHTML = ENGINES.map(e => `<button type="button" class="vopt" data-e="${e.id}" aria-pressed="${e.id === vEngine}"><span class="dot"><svg class="ic" viewBox="0 0 24 24" style="width:20px;height:20px">${e.icon}</svg></span><span><b>${e.name}</b><span>${e.note}</span></span></button>`).join('');
  const vs = voice.voices();
  $('#voicesel').innerHTML = '<option value="">Automatic</option>' + vs.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} · ${esc(v.lang)}</option>`).join('');
  $('#voicesel').value = voice.cfg.voiceURI || ''; $('#rate').value = voice.cfg.rate; $('#pitch').value = voice.cfg.pitch;
  $('#okey').value = voice.cfg.openaiKey; $('#ovoice').value = voice.cfg.openaiVoice; $('#ekey').value = voice.cfg.elevenKey; $('#evoice').value = voice.cfg.elevenVoice || 'cgSgspJ2msm6clMCkdW9'; renderEVoices();
  $('#dkey').value = voice.cfg.deepgramKey || ''; $('#dvoice').value = voice.cfg.deepgramVoice || 'aura-2-thalia-en'; renderDVoices();
  $('#gkey').value = voice.cfg.googleKey || (brainCfg.provider === 'gemini' ? brainCfg.key || '' : ''); $('#gvoice').value = voice.cfg.googleVoice || 'Kore'; renderGVoices();
  $('#fkey').value = voice.cfg.fishKey || ''; $('#fvoice').value = voice.cfg.fishVoice || ''; $('#frelay').value = voice.cfg.fishRelay || ''; renderFVoices(); syncKeyHints();
  syncEngine();
}
function syncEngine() { $('#v-device').hidden = vEngine !== 'device'; $('#v-eleven').hidden = vEngine !== 'eleven'; $('#v-openai').hidden = vEngine !== 'openai'; $('#v-deepgram').hidden = vEngine !== 'deepgram'; $('#v-google').hidden = vEngine !== 'google'; $('#v-fish').hidden = vEngine !== 'fish'; if (vEngine === 'fish') loadFVoices(); $$('#engines .vopt').forEach(b => b.setAttribute('aria-pressed', b.dataset.e === vEngine)); }
$('#engines').addEventListener('click', e => { const b = e.target.closest('.vopt'); if (b) { vEngine = b.dataset.e; syncEngine(); } });
const readVoice = () => ({ engine: vEngine, voiceURI: $('#voicesel').value, rate: +$('#rate').value, pitch: +$('#pitch').value, openaiKey: $('#okey').value.trim(), openaiVoice: $('#ovoice').value, elevenKey: $('#ekey').value.trim(), elevenVoice: $('#evoice').value.trim(), deepgramKey: $('#dkey').value.trim(), deepgramVoice: $('#dvoice').value.trim() || 'aura-2-thalia-en', googleKey: $('#gkey').value.trim(), googleVoice: $('#gvoice').value.trim() || 'Kore', fishKey: $('#fkey').value.trim(), fishVoice: $('#fvoice').value.trim(), fishRelay: $('#frelay').value.trim() });
$('#vtest').addEventListener('click', () => { voice.unlock(); Object.assign(voice.cfg, readVoice()); voice.stop(); perform('[happy] Hi! This is how I sound.'); });
$('#vsave').addEventListener('click', () => { Object.assign(voice.cfg, readVoice()); voice.cfg.deviceChosen = voice.cfg.engine === 'device';
  // shared part (keys) for everyone; the voice itself only for this character, never written where others could pick it up
  const shared = { ...store.get('voice', {}) }; for (const [k, v] of Object.entries(voice.cfg)) if (!VFIELDS.includes(k)) shared[k] = v; store.set('voice', shared); saveCharVoice(current); select(page || 'home'); toast(`Voice saved for ${profile.name}.`); });
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => $('#sh-voice').classList.contains('open') && fillVoice();
// Each character has her own voice: which service, and which voice on every service. Keys stay shared.
const VFIELDS = ['engine', 'deviceChosen', 'voiceURI', 'rate', 'pitch', 'elevenVoice', 'openaiVoice', 'deepgramVoice', 'googleVoice', 'fishVoice'];
const pickVoice = c => Object.fromEntries(VFIELDS.filter(k => c[k] !== undefined).map(k => [k, c[k]]));
function saveCharVoice(id) { const cv = store.get('charvoice2', {}); cv[id] = pickVoice(voice.cfg); store.set('charvoice2', cv); }
// first run of per-character voices: every character keeps exactly the voice she had, frozen into her own slot
if (!store.get('cv2init', false)) { const g = pickVoice({ ...voice.cfg, ...store.get('voice', {}) }), cv = store.get('charvoice2', {}), old = store.get('charvoice', {});
  for (const c of chars()) if (!cv[c.id]) cv[c.id] = { ...g, ...(old[c.id] ? { elevenVoice: old[c.id] } : {}) };
  store.set('charvoice2', cv); store.set('cv2init', true); }
function applyCharVoice(id) {
  const base = pickVoice({ ...voice.cfg, ...store.get('voice', {}) }), mine = store.get('charvoice2', {})[id];
  const old = store.get('charvoice', {})[id];   // older versions only kept her ElevenLabs voice
  Object.assign(voice.cfg, base, mine || (old ? { elevenVoice: old } : {}));
  if (!mine) saveCharVoice(id);   // a new character starts from the current voice, then keeps her own
  if (voice.cfg.engine === 'device' && !voice.cfg.deviceChosen) voice.cfg.engine = 'none';
}
applyCharVoice(current);
voice.onError = e => toast(`Voice: ${shortErr(e)} · text only`);

// Settings sheet
const SCENES = { black: ['radial-gradient(#2c2c31,#050506)', 'Void'], construct: ['#fff', 'Construct'], void: ['repeating-linear-gradient(90deg,#f3f4f6 0 10px,#d7d9dd 10px 11px)', 'Grid'], concrete: ['linear-gradient(#d9dbdf,#a9acb2)', 'Concrete'] };
// Scenes + your own background picture (kept on this phone)
// Depth illusion: the backdrop follows the camera a little (it's "far away"): zooms in less than she does,
// tilts with the camera, and goes softer (portrait-mode blur) the closer you get. Transform/opacity only = smooth.
const bgw = Object.assign(document.createElement('div'), { className: 'bgw', innerHTML: '<i class="bga"></i><i class="bgb"></i>' });
$('#scene').prepend(bgw);
const bgb = bgw.querySelector('.bgb');
(function parallax() {
  requestAnimationFrame(parallax);
  if ((prefs.scene !== 'custom' && !isPlace(prefs.scene)) || !avatar.view || avatar.bd) return;   // the 3D wall moves by itself
  const v = avatar.view, t = Math.max(0, Math.min(1, (v.zoom - 1) / (v.maxZoom - 1))), o = avatar.orbitView || { yaw: 0, pitch: 0 };
  // Orbit: the far-away backdrop slides the other way (as if it were a real place behind her) and zooms a touch so its edges never show.
  const ox = -Math.sin(o.yaw) * innerWidth * 0.22, oy = o.pitch * innerHeight * 0.18, over = 1 + Math.min(0.2, Math.abs(Math.sin(o.yaw)) * 0.24 + Math.abs(o.pitch) * 0.3);
  const sc = Math.pow(Math.max(1, v.zoom), 0.2) * over, dy = v.lookY * 120 * (1 + t) + oy;
  bgw.style.transform = `translate3d(${ox.toFixed(2)}px,${dy.toFixed(2)}px,0) scale(${sc.toFixed(4)})`;
  bgb.style.opacity = (Math.min(1, t * 2.2) * 0.9).toFixed(3);
})();
var customBg = null, places = [], placesLoading = true, userPicked = 0;
function isPlace(s) { return /^ai:/.test(s || ''); }
function placeOf(s) { return places.find(p => 'ai:' + p.id === s); }
function renderScenes() {
  $('#scenes').innerHTML = Object.entries(SCENES).map(([k, g]) => `<button type="button" class="sc" data-s="${k}" style="background:${g[0]}" aria-label="${g[1]} scene" title="${g[1]}"></button>`).join('')
    + (customBg ? `<button type="button" class="sc" data-s="custom" style="background:center/cover no-repeat url(${prefs.customKind === 'video' ? bgThumb || '' : customBg})" aria-label="Your picture"></button>` : '')
    + `<label class="sc add" for="bgfile" aria-label="Use your own picture"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></label>`;
  // her story places: separate, with what they are
  const who = esc(profile?.name || 'She');
  $('#storyscenes').innerHTML = places.length
    ? places.map(p => `<button type="button" class="sc story" data-s="ai:${p.id}" style="background:center/cover no-repeat url(${p.url})" aria-label="${esc(p.desc)}" title="${esc(p.desc)}"><span>${esc(p.desc.split(/[,.]/)[0].slice(0, 26))}</span></button>`).join('')
    : `<p class="note" style="margin:0;grid-column:1/-1;opacity:.7">None yet.</p>`;
  const sn = $('#storynote'); if (sn) sn.textContent = `When the conversation takes you somewhere, ${who} paints the place around you. Her last 3 are kept here: they're only hers, and going back to one is instant.`;
  $$('.sc').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === prefs.scene));
}
for (const row of ['#scenes', '#storyscenes']) $(row).addEventListener('click', e => { const b = e.target.closest('.sc[data-s]'); if (!b) return; if (prefs.scene !== b.dataset.s) noticed(isPlace(b.dataset.s) ? `they took the two of you back to a place you went before: ${b.title}` : `they changed the background behind you to the "${b.title || b.dataset.s}" scene`, { react: 0.35 }); prefs.scene = b.dataset.s; if (!isPlace(b.dataset.s)) prefs.baseScene = b.dataset.s; userPicked = Date.now(); applyScene(); store.set('prefs5', prefs); });
// The picker's file input lives outside the scene row: that row gets redrawn, and on iPhone a redraw while the photo
// picker is open used to throw the chosen picture away.
document.body.insertAdjacentHTML('beforeend', '<input type="file" accept="image/*,video/*" id="bgfile" hidden>');
document.body.insertAdjacentHTML('beforeend', '<div id="lids"><i></i><i></i></div><div id="kissmark"></div>');
// your eyelids (kiss close): dark closing in from top and bottom with soft, curved edges
// after each kiss: kiss cam ends with rosy cheeks as she pulls back; kiss close ends with hearts once the camera is home
avatar.onKissEnd = kind => stage && feel(kind === 'close' ? 'hearts' : 'blush', { force: true, scripted: true });
let lidsShut = false;
avatar.onLids = c => {
  const L = $('#lids'); L.style.setProperty('--c', c.toFixed(3)); L.classList.toggle('on', c > 0.001);
  if (c > 0.97) lidsShut = true;
  else if (lidsShut && c < 0.85) { lidsShut = false; if (stage === 'kiss close') kissStamp(); }   // your eyes open: her lipstick is on the glass
};
// the kiss lands on the lens (kiss cam): a soft lipstick print that fades away
let kissMode = 'grab';
avatar.onKiss = () => { };   // (kiss cam: no print; its only effect is the blush afterwards)
// the kiss cam's "mwah": her own voice when it's recorded (kept in memory, ready the moment the kiss starts), else a soft smack
let kissBuf = null;
function readyKissSound() { kissBuf = null; voice.kept('Mwah!').then(b => { kissBuf = b; }).catch(() => { }); }
avatar.onKissSound = () => { if (stage !== 'kiss cam') return; if (kissBuf) voice.playNow(kissBuf); else voice.smack(); };
// The lipstick print: stamped on with a little pump, sits a moment, then dissolves away like drying paint (grainy,
// patchy fade with a soft blur)
let stampRaf = 0;
function stopStamp() { cancelAnimationFrame(stampRaf); const m = $('#kissmark'); if (m) { m.classList.remove('on'); const i = m.querySelector('img'); if (i) { i.style.filter = ''; i.style.opacity = ''; } } }
function kissStamp() {
  const m = $('#kissmark');
  if (!m.firstChild) m.innerHTML = '<img src="img/kissmark.webp" alt=""><svg width="0" height="0" style="position:absolute"><filter id="kmdis" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.4" result="m"/><feComponentTransfer in="m" result="t"><feFuncA type="linear" slope="3" intercept="0"/></feComponentTransfer><feComposite in="SourceGraphic" in2="t" operator="in"/></filter></svg>';
  const img = m.querySelector('img'), fa = m.querySelector('feFuncA');
  m.style.left = (40 + Math.random() * 20) + '%'; m.style.top = (36 + Math.random() * 12) + '%';
  m.style.setProperty('--r', ((Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 10)).toFixed(1) + 'deg');
  cancelAnimationFrame(stampRaf); img.style.filter = ''; img.style.opacity = '';
  m.classList.remove('on'); void m.offsetWidth; m.classList.add('on');
  const t0 = performance.now(), HOLD = 1400, OUT = 2000;
  const step = () => {
    const t = performance.now() - t0; if (t < HOLD) { stampRaf = requestAnimationFrame(step); return; }
    const u = Math.min(1, (t - HOLD) / OUT);
    fa.setAttribute('intercept', (1 - u * 4).toFixed(3));                 // the paint breaks up from its thin parts first
    img.style.filter = `url(#kmdis) blur(${(u * 2.5).toFixed(2)}px)`;
    img.style.opacity = String(1 - Math.max(0, (u - 0.6) / 0.4));
    if (u < 1) stampRaf = requestAnimationFrame(step); else { m.classList.remove('on'); img.style.filter = ''; img.style.opacity = ''; }
  };
  stampRaf = requestAnimationFrame(step);
}
$('#bgfile').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; setTimeout(() => { e.target.value = ''; }, 0); userPicked = Date.now(); useBackground(f); });
async function useBackground(f, { quiet = false } = {}) {
  await idb('readwrite', st => st.put({ name: f.name, blob: f }, 'bg:custom')).catch(() => { });
  if (customBg) URL.revokeObjectURL(customBg); customBg = URL.createObjectURL(f); prefs.customKind = bgKind(f);
  prefs.customPic = await imageInfo(customBg); prefs.customTone = prefs.customPic.tone; prefs.scene = 'custom'; store.set('prefs5', prefs); applyScene();
  if (!quiet) noticed(`they put their own ${prefs.customKind === 'video' ? 'video' : prefs.customKind === 'gif' ? 'animated GIF' : 'picture'} behind you as your background (file "${f.name.replace(/\.[^.]+$/, '')}", ${prefs.customPic.tone === 'light' ? 'bright' : 'dark'} overall), so the app turned ${prefs.customPic.tone === 'light' ? 'light' : 'dark'}`, { react: 0.55 });
}
// GIFs and videos play on the wall; the first frame is used for her lighting and the UI tone
const bgKind = f => /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm)$/i.test(f.name || '') ? 'video' : /gif/.test(f.type) || /\.gif$/i.test(f.name || '') ? 'gif' : 'image';
function firstFrame(url) {
  return new Promise(ok => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
    v.onloadeddata = () => { const c = document.createElement('canvas'); c.width = Math.min(640, v.videoWidth); c.height = Math.round(c.width * v.videoHeight / v.videoWidth); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.8)); };
    v.onerror = () => ok(url); setTimeout(() => ok(url), 6000); });
}
let bgThumb = null;
async function imageInfo(url) { if (prefs.customKind === 'video') url = bgThumb = await firstFrame(url); return imageInfo0(url); }
function imageInfo0(url) {
  // Colours for her lighting + which UI tone fits. The tone is judged only where the UI actually sits (top pill, bottom bar),
  // after the vignette darkens those areas; dark glass wins unless that area is genuinely bright.
  return new Promise(ok => { const im = new Image(); im.onload = () => {
    const S = 48, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
    // draw like the screen does: cover-crop to a phone-shaped frame
    const ar = innerHeight / innerWidth, iw = im.naturalWidth, ih = im.naturalHeight; let sw = iw, sh = iw * ar; if (sh > ih) { sh = ih; sw = ih / ar; }
    g.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, S, S);
    const d = g.getImageData(0, 0, S, S).data, px = []; let r = 0, gg = 0, b = 0, ui = 0, un = 0;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = (y * S + x) * 4, L = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      px.push([L, d[i], d[i + 1], d[i + 2]]); r += d[i]; gg += d[i + 1]; b += d[i + 2];
      const fy = y / S, fx = x / S;
      if (fy < 0.14 || fy > 0.82) {  // UI bands
        // same darkening as the CSS: radial vignette (radii 120% x 85% around 50%/42%) + top/bottom shade
        const rr = Math.hypot((fx - 0.5) / 1.2, (fy - 0.42) / 0.85), vig = 1 - 0.55 * Math.min(1, Math.max(0, (rr - 0.52) / 0.48));
        const band = fy < 0.22 ? 1 - 0.18 * (1 - fy / 0.22) : fy > 0.7 ? 1 - 0.35 * ((fy - 0.7) / 0.3) : 1;
        ui += L * vig * band; un++;
      }
    }
    // Where is the light? left vs right brightness, sky (top) vs ground (bottom) colours, and the strongest neon colour + its side.
    const zone = (x0, x1, y0, y1) => { let R = 0, G = 0, B = 0, L = 0, k = 0; for (let y = y0 * S | 0; y < y1 * S; y++) for (let x = x0 * S | 0; x < x1 * S; x++) { const i = (y * S + x) * 4; R += d[i]; G += d[i + 1]; B += d[i + 2]; L += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; k++; } return { c: [R / k, G / k, B / k], L: L / k }; };
    const left = zone(0, 0.4, 0, 1), right = zone(0.6, 1, 0, 1), sky = zone(0, 1, 0, 0.35), ground = zone(0, 1, 0.7, 1);
    let neon = null, best = 0;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4, R = d[i], G = d[i + 1], B = d[i + 2], mx = Math.max(R, G, B), mn = Math.min(R, G, B), sat = mx ? (mx - mn) / mx : 0, sc = sat * sat * (mx / 255);
      if (sat > 0.45 && mx > 150 && sc > best) { best = sc; neon = { c: [R, G, B], x: x / S * 2 - 1 }; } }
    const n = px.length; px.sort((a, b) => b[0] - a[0]); const top = px.slice(0, Math.max(1, n / 10 | 0)); const hi = [1, 2, 3].map(k => top.reduce((s, p) => s + p[k], 0) / top.length);
    const hex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
    const lum = px.reduce((s, p) => s + p[0], 0) / n, uiLum = ui / un;
    ok({ v: 4, tone: uiLum > 0.58 ? 'light' : 'dark', uiLum, avg: hex([r / n, gg / n, b / n]), hi: hex(hi), lum,
      side: Math.max(-1, Math.min(1, (right.L - left.L) / Math.max(0.05, (right.L + left.L) / 2))), sky: hex(sky.c), ground: hex(ground.c), skyL: sky.L,
      neon: neon && best > 0.12 ? { c: hex(neon.c), x: +neon.x.toFixed(2), s: +Math.min(1, best).toFixed(2) } : null }); };
    im.onerror = () => ok({ v: 3, tone: 'dark', avg: '#808080', hi: '#ffffff', lum: 0.4 }); im.src = url; });
}
(async () => { const r = await idb('readonly', st => st.get('bg:custom')).catch(() => null); if (r?.blob) { customBg = URL.createObjectURL(r.blob); prefs.customKind = bgKind({ type: r.blob.type, name: r.name }); if (prefs.customKind === 'video') bgThumb = await firstFrame(customBg); if (!prefs.customPic || prefs.customPic.v !== 4) { prefs.customPic = await imageInfo(customBg); prefs.customTone = prefs.customPic.tone; store.set('prefs5', prefs); } if (prefs.scene === 'custom') applyScene(); else renderScenes(); } })();
function applyScene() {
  if (isPlace(prefs.scene) && !placeOf(prefs.scene)) { if (placesLoading) return renderScenes(); prefs.scene = 'black'; }
  if (!SCENES[prefs.scene] && !(prefs.scene === 'custom' && customBg) && !isPlace(prefs.scene)) prefs.scene = prefs.scene === 'custom' ? prefs.scene : 'black';
  // the place she took you to and your own picture both show the same way; they just come from different files
  const pl = placeOf(prefs.scene), custom = prefs.scene === 'custom' || !!pl;
  const url = pl ? pl.url : customBg, pic = pl ? pl.pic : prefs.customPic, kind = pl ? 'image' : prefs.customKind || 'image';
  const sc = $('#scene'); sc.dataset.s = custom ? 'custom' : prefs.scene; sc.style.background = ''; if (custom && url) sc.style.setProperty('--bgimg', `url(${url})`); else sc.style.removeProperty('--bgimg');
  const dark = custom ? (pic?.tone || 'dark') === 'dark' : prefs.scene === 'black';
  document.documentElement.dataset.tone = dark ? 'dark' : 'light';
  renderScenes(); avatar.setLightMood(custom ? 'custom' : prefs.scene, custom ? pic : null);
  const use3d = custom && !!url; document.body.classList.toggle('bd3d', use3d); avatar.setBackdrop(use3d ? url : null, kind);
}
// The last place she took you to is kept (on this phone) as its own tile, next to your own picture
// The last 3 places she took you to stay on this phone as tiles: going back costs no new picture
// Places are each character's own story: the last 3 places SHE took you to belong to her, and each character
// remembers which background was on when you left her. Your own uploaded picture is shared by everyone.
var placesOwner = null;
async function loadPlaces(id) {
  placesLoading = true; places.forEach(o => URL.revokeObjectURL(o.url)); places = []; placesOwner = id;
  let list = await idb('readonly', st => st.get('bg:places:' + id)).catch(() => null);
  if (!list) {   // from before places were per character: they go to whoever you were with
    const legacy = await idb('readonly', st => st.get('bg:places')).catch(() => null);
    const old = !legacy && await idb('readonly', st => st.get('bg:ai')).catch(() => null);
    list = legacy || (old?.blob ? [{ id: 'p' + Date.now().toString(36), name: old.name, blob: old.blob, desc: old.desc || prefs.aiDesc || 'Where you went', pic: prefs.aiPic }] : []);
    if (legacy || old) { await idb('readwrite', st => st.put(list, 'bg:places:' + id)).catch(() => { }); idb('readwrite', st => st.delete('bg:places')).catch(() => { }); idb('readwrite', st => st.delete('bg:ai')).catch(() => { }); }
    if (prefs.scene === 'ai' && list[0]) prefs.scene = 'ai:' + list[0].id;
  }
  if (placesOwner !== id) return;   // switched again meanwhile
  places = list.filter(p => p?.blob).slice(0, 3).map(p => ({ ...p, url: URL.createObjectURL(p.blob) })); placesLoading = false;
  applyScene();
}
function scenesFor(id, prev) {
  prefs.sceneBy = prefs.sceneBy || {};
  if (prev && prev !== id) prefs.sceneBy[prev] = prefs.scene;
  const want = prefs.sceneBy[id];
  // her own last background; never another character's place
  prefs.scene = want != null ? want : isPlace(prefs.scene) ? (prefs.baseScene || 'black') : prefs.scene;
  store.set('prefs5', prefs); loadPlaces(id);
}
const savePlaces = () => { const id = placesOwner; return id ? idb('readwrite', st => st.put(places.map(({ url, ...p }) => p), 'bg:places:' + id)).catch(() => { }) : Promise.resolve(); };
async function useAiScene(f, desc) {
  const p = { id: 'p' + Date.now().toString(36), name: f.name, blob: f, desc: desc.replace(/^./, c => c.toUpperCase()), url: URL.createObjectURL(f) };
  p.pic = await imageInfo0(p.url);
  places.unshift(p); places.splice(3).forEach(o => URL.revokeObjectURL(o.url)); await savePlaces();
  prefs.scene = 'ai:' + p.id; store.set('prefs5', prefs); applyScene();
}
$('#provider').innerHTML = Object.entries(PROVIDERS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('');
// each AI service remembers its own key, model and server, so switching never loses a key
brainCfg.saved = brainCfg.saved || {};
if (brainCfg.provider && brainCfg.key && !brainCfg.saved[brainCfg.provider]) brainCfg.saved[brainCfg.provider] = { key: brainCfg.key, base: brainCfg.base, model: brainCfg.model };
let provShown = null;
const stashProv = () => { if (!provShown || provShown === 'demo') return; brainCfg.saved[provShown] = { key: $('#key').value.trim(), base: $('#base').value.trim(), model: $('#model').value.trim() }; store.set('brain', brainCfg); };
$('#provider').addEventListener('change', () => { stashProv(); const p = $('#provider').value, sv = brainCfg.saved[p] || {}; $('#key').value = sv.key || ''; $('#base').value = sv.base || ''; $('#model').value = sv.model || ''; provShown = p; syncKeyHints(); syncProvider(); });
for (const id of ['key', 'base', 'model']) $('#' + id).addEventListener('change', stashProv);
// a Groq key (gsk_…) only works with Groq: if it's pasted under another service, move it to Groq
$('#key').addEventListener('input', () => {
  const k = $('#key').value.trim();
  if (/^gsk_/.test(k) && $('#provider').value !== 'groq') { $('#key').value = ''; $('#provider').value = 'groq'; $('#provider').dispatchEvent(new Event('change')); $('#key').value = k; $('#base').value = ''; $('#model').value = ''; stashProv(); toast('That is a Groq key, so I switched the service to Groq.'); }
});
$('#base').addEventListener('input', renderModes);
function syncProvider() { renderModes(); const p = $('#provider').value, d = PROVIDERS[p]; $$('.needs-key').forEach(el => el.hidden = p === 'demo'); $('#model').placeholder = d.model || ''; $('#base').placeholder = d.base || ''; }
function fillSettings() {
  $('#pname').value = profile.name; $('#ppersona').value = profile.persona; $('#pstyle').value = profile.style; $('#pback').value = profile.backstory || '';
  $('#provider').value = brainCfg.provider; $('#key').value = brainCfg.key; $('#base').value = brainCfg.base; $('#model').value = brainCfg.model; provShown = brainCfg.provider;
  syncProvider(); syncKeyHints(); applyScene(); renderModes(); $('#capt').checked = prefs.captions; $('#timerchk').checked = !!prefs.timer; renderVis(); $('#locchk').checked = !!prefs.locate; fillMusic();
  setSums();
}
function setSums() {   // the one-line summaries on the folded Personality and Brain cards
  const per = ($('#ppersona').value || '').replace(/\s+/g, ' ').trim();
  $('#sumper').textContent = `${$('#pname').value || profile.name}${per ? ' · ' + per.slice(0, 48) + (per.length > 48 ? '…' : '') : ''}`;
  const pv = $('#provider').value, lab = (PROVIDERS[pv]?.label || pv).replace(/\s*\(.*\)/, ''), m = $('#model').value || PROVIDERS[pv]?.model || '';
  $('#sumbrain').textContent = pv === 'demo' ? 'Built-in demo brain' : `${lab}${m ? ' · ' + m.split('/').pop() : ''} · ${$('#key').value ? 'key saved' : 'no key yet'}`;
}
['#pname', '#ppersona', '#provider', '#key', '#model'].forEach(id => $(id).addEventListener('input', setSums));
$('#provider').addEventListener('change', setSums);
$('#save').addEventListener('click', () => {
  const o = overrides(current), before = { ...profile }, prov = brainCfg.provider + brainCfg.model;
  setTimeout(() => {
    const ch = []; if (profile.name !== before.name) ch.push(`renamed you from ${before.name} to ${profile.name}`);
    if (profile.persona !== before.persona) ch.push('rewrote your personality'); if (profile.style !== before.style) ch.push('changed how you talk'); if (profile.backstory !== before.backstory) ch.push('edited your backstory');
    if (brainCfg.provider + brainCfg.model !== prov) ch.push('swapped the AI that runs your mind');
    if (ch.length) noticed('they opened your settings and ' + ch.join(', '), { react: 0.6 });
  }, 0);
  Object.assign(o, { name: $('#pname').value.trim() || packOf(current).name, persona: $('#ppersona').value.trim(), style: $('#pstyle').value.trim(), backstory: $('#pback').value.trim() });
  store.set('charprof_' + current, o); loadProfile();
  stashProv();
  Object.assign(brainCfg, { provider: $('#provider').value, key: $('#key').value.trim(), base: $('#base').value.trim(), model: $('#model').value.trim() });
  store.set('brain', brainCfg);
  $('#cname').textContent = profile.name; history = [];
  select('home'); toast('Saved.');
});

// Hard reset: wipes everything this app keeps on this device (two taps to confirm)
$('#hardreset').addEventListener('click', async () => {
  const b = $('#hardreset');
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to erase everything'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Erase everything on this device'; }, 4000); return; }
  b.textContent = 'Erasing…';
  try { localStorage.clear(); sessionStorage.clear(); } catch { }
  await new Promise(r => { try { const q = indexedDB.deleteDatabase('companion'); q.onsuccess = q.onerror = q.onblocked = () => r(); } catch { r(); } setTimeout(r, 3000); });
  try { for (const k of await caches.keys()) await caches.delete(k); } catch { }
  location.replace(location.pathname + '?v=' + Date.now());
});
// Key checker: tests the saved Claude + ElevenLabs keys and says exactly what is wrong.
$('#check').addEventListener('click', async () => {
  voice.unlock();
  const out = $('#checkout'); out.textContent = 'Checking…';
  const lines = [];
  const bc = { provider: $('#provider').value, key: $('#key').value.trim(), base: $('#base').value.trim(), model: $('#model').value.trim() };
  if (bc.provider === 'demo') lines.push('AI brain: set to Demo. Choose "Anthropic Claude" above.');
  else if (!bc.key) lines.push('AI brain: no key entered.');
  else { try { await think(bc, profile, [{ role: 'user', content: 'Say hi in 3 words.' }]); lines.push('AI brain: working ✓'); } catch (e) { lines.push(`AI brain (${(PROVIDERS[bc.provider]?.label || bc.provider).replace(/\s*\(.*\)/, '')}): ` + shortErr(e)); } }
  const vc = voice.cfg;
  const VN = { eleven: 'ElevenLabs', openai: 'OpenAI', deepgram: 'Deepgram', google: 'Google AI Studio', fish: 'Fish Audio' };
  if (vc.engine === 'device') lines.push('Voice: device voice (free). Pick a service in Voice settings for a more natural voice.');
  else { try { await voice.speakCloud('Hi! My voice works.'); lines.push('Voice: ' + VN[vc.engine] + ' working ✓'); } catch (e) { lines.push('Voice (' + VN[vc.engine] + '): ' + (e instanceof TypeError ? 'no connection' + (vc.engine === 'fish' ? ' (Fish Audio may block calls from browsers)' : '') : shortErr(e))); } }
  out.textContent = lines.join('\n');
});

// Status label: shows what she's doing (dozing, bored, dancing...) or else her mood. Tired shows a small battery note.
setInterval(() => {
  const act = avatar.activityLabel;
  const txt = act || (MOOD[moodNow] || moodNow) + (avatar.tired ? ' · tired' : '');
  if ($('#mood').textContent !== txt) $('#mood').textContent = txt;
}, 300);
$('#msg').addEventListener('input', () => avatar.activity());

// ---------- auto-update: when a new version is published, reload by itself (only when you're not mid-conversation)
async function checkUpdate() {
  try {
    const v = (await (await fetch('version.txt?t=' + Date.now(), { cache: 'no-store' })).text()).trim();
    if (v && /^\d+$/.test(BUILD) && v !== BUILD && !busy && !rec && !hf.on && mode === 'home') location.replace(location.pathname + '?v=' + v);
  } catch { }
}
setInterval(checkUpdate, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });

avatar.recipes = store.get('faces_' + current, null);   // faces tuned earlier stay in use
// ---------- boot
$('#cname').textContent = profile.name;
renderLevel(); applyScene(); setMood('neutral');
game = createGame({
  avatar, voice, ask, esc, toast, confetti, micTap, caption,
  cfg: () => brainCfg, name: () => profile.name || packOf(current).name, persona: () => profile.persona,
  accent: () => { const c = packOf(current) || {}; return /^#[0-9a-f]{6}$/i.test(c.accent || '') ? c.accent : /^#[0-9a-f]{6}$/i.test(c.portrait || '') ? c.portrait : '#ff7aa8'; },
  say: async line => { gameTalk = true; try { voice.unlock(); await perform(line); } finally { gameTalk = false; } },
  select: t => select(t), remember: f => { try { bond.remember(f); } catch { } }, xp: n => addXP(n),
  langRule: () => jsonRule(),
  prompt: t => { const m = $('#msg'); if (!m.dataset.ph) m.dataset.ph = m.placeholder; m.placeholder = t || m.dataset.ph; },
});
dance = createDance({
  avatar, voice, store, toast, confetti, select: t => select(t), xp: n => addXP(n), reward: r => danceReward(r), leave: () => danceLeave(),
  db: { get: k => idb('readonly', st => st.get(k)), put: (k, v) => idb('readwrite', st => st.put(v, k)), del: k => idb('readwrite', st => st.delete(k)) },   // your dance songs stay on this phone
  accent: () => { const c = packOf(current) || {}; return /^#[0-9a-f]{6}$/i.test(c.accent || '') ? c.accent : '#ff7aa8'; },
  say: async line => { gameTalk = true; try { voice.unlock(); await perform(line); } finally { gameTalk = false; } },
  musicOff: () => fadeOutMusic(1.6), musicOn: () => { setMusicFor(current); },
});
// ---------- Dance rewards: only a finished song counts. XP and a step toward her day for any grade; B or better adds
// Spark, a little attachment and a kiss, bigger the harder the song. The kiss waits until you're back home with her.
const DANCE_R = { easy: { xp: 6, mood: 8, spark: [4, 6, 10], aff: 1 }, normal: { xp: 10, mood: 12, spark: [8, 12, 18], aff: 2 }, hard: { xp: 15, mood: 16, spark: [12, 18, 25], aff: 3 } };
const DANCE_KISS = { easy: [1, 1, 1], normal: [1, 2, 2], hard: [2, 3, 3] };   // by grade B / A / S: 1 blown kiss, 2 she moves in close, 3 she grabs the camera
let danceKiss = 0;
const pickOne = a => a[Math.floor(Math.random() * a.length)];
function danceReward({ diff, grade, title, best }) {
  const R = DANCE_R[diff] || DANCE_R.normal, gi = ['B', 'A', 'S'].indexOf(grade);
  const today = new Date().toDateString(), dd = store.get('dance_day_' + current, { d: '', n: 0 }); if (dd.d !== today) { dd.d = today; dd.n = 0; } dd.n++; store.set('dance_day_' + current, dd);
  addXP(Math.max(1, Math.round(R.xp * ({ S: 2, A: 1.6, B: 1.3, C: 1 }[grade] || 0.7) * (dd.n > 3 ? 0.5 : 1))));   // after 3 dances a day: half
  const need = mday.s?.need, m = mday.bump(R.mood * (['fun', 'share', 'tease'].includes(need) ? 1 : 0.5)); if (m) renderMoodCard(true); if (m === 'done') madeHerDay();
  if (gi < 0) return;
  bond.rel.affection = Math.min(100, (bond.rel.affection || 0) + R.aff);
  if (romanceOn() && effMode() !== 'family' && meterAdd('spark', R.spark[gi], { delay: 600 })) meterGet('spark').v = 0;   // a full Spark: the dance kiss is that kiss
  danceKiss = Math.max(danceKiss, DANCE_KISS[diff]?.[gi] || 1);
  if (best && gi >= 1) bond.remember([`We danced to "${title}" together and they got an ${grade} on ${diff}.`]);
  bond.persist();
}
function danceLeave() {
  const k = danceKiss; danceKiss = 0; if (!k) return false;
  setTimeout(async () => {
    if (mode !== 'home' || dance.on) return;
    if (!romanceOn() || effMode() === 'family') { feel('sparkles', { force: true }); perform('[happy] That was so much fun! You were great.'); return; }
    const gapOk = Date.now() - (bond.rel.lastDanceKiss || 0) > 10 * 60000;
    const real = !gapOk ? 0 : k === 3 && kissCamOk() ? 'grab' : k === 2 && kissCloseOk() ? 'close' : 0;
    if (real) { bond.rel.lastDanceKiss = Date.now(); await runStage('kiss', real); perform(pickOne(['[shy] That one was for dancing like that.', '[happy] You earned that.', '[shy] Mm. We should dance more often.'])); }
    else perform(pickOne(['[gesture:kiss] [happy] Mwah! You were amazing.', '[gesture:kiss] [happy] That was fun! Mwah!', '[gesture:kiss] [shy] For my favourite dance partner.']));
  }, 1800);
  return true;
}
// the games button opens a small chooser: Mind Cards or Dance Floor
const gmenu = $('#gmenu');
const gmenuShow = on => { gmenu.classList.toggle('on', on); document.body.classList.toggle('gmenu', on); $('#gplay').setAttribute('aria-expanded', on); };
$('#gplay').addEventListener('click', e => { e.stopPropagation(); gmenuShow(!gmenu.classList.contains('on')); });
gmenu.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; gmenuShow(false); if (b.dataset.g === 'cards') game.start(); else dance.start(); });
document.addEventListener('pointerdown', e => { if (gmenu.classList.contains('on') && !e.target.closest('#gmenu,#gplay')) gmenuShow(false); }, true);
window.__game = game; window.__dance = dance; window.__dreward = r => danceReward(r); window.__dleave = () => danceLeave();
avatar.start(); window.__av = avatar; window.__presence = presence; window.__voice = voice; window.__perform = r => perform(r); window.__runStage = k => runStage(k); window.__meter = (k, a) => meterAdd(k, a); window.__bond = bond; window.__lvup = l => levelUp(l); window.__music = music; window.__fadeOut = () => fadeOutMusic(); window.__scanW = scanWardrobe;
(async () => {
  await migrate();
  let crashed = store.get('loadingModel', null); store.set('loadingModel', null);
  if (/[?&]safe\b/.test(location.search) && current !== 'shibu') crashed = current;   // ?safe opens with Shibu
  if (crashed && crashed === current && crashed !== 'shibu') { setTimeout(() => toast(`${packOf(crashed).name} was too heavy for this device and closed the app, so Shibu opened instead.`, 7000), 1500); current = 'shibu'; }
  if (current !== 'shibu' && await switchTo(current, { quiet: true })) return;
  current = 'shibu'; await switchTo('shibu', { quiet: true });
})().then(async () => {
  $('#loading').classList.add('done');
  await new Promise(r => setTimeout(r, 600));
  if (checkLevel()) return; // an uncelebrated level-up comes first
  bond.rel.lastSeen = Date.now(); bond.persist();
  if (await opener()) return;
  if (!bond.rel.msgs) { avatar.setEmotion('happy', 0.8); setMood('happy'); says(parseReply((packOf(current).hello || [''])[0]).map(p => p.text).join(' ')); setTimeout(() => { caption(''); avatar.setEmotion('neutral'); setMood('neutral'); }, 4500); return; }
  hello();
});
setTimeout(() => { if (current) visitStart(current); }, 8000);   // the character on stage when the app opens
