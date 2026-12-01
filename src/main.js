const BUILD = '__BUILD__';
import { Avatar } from './avatar.js';
import { Voice } from './voice.js';
import { think, parseReply, PROVIDERS, extractMemories, greet } from './brain.js';
import { Bond, UNLOCKS, LEVEL_XP, extractBond, guessBond, guessFacts } from './bond.js';
import { THUMB } from './thumb.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const store = {
  get(k, d) { try { const v = localStorage.getItem('cmp_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cmp_' + k, JSON.stringify(v)); } catch { } },
};

const profile = store.get('profile', { name: 'Shibu', persona: 'Warm, playful and a little teasing. Curious about the user, supportive when they are down, and gets flustered by compliments.', style: 'Casual, short sentences, friendly slang now and then.' });
const brainCfg = store.get('brain', { provider: 'demo', key: '', base: '', model: '' });
const prefs = store.get('prefs5', { scene: 'black', captions: true, xp: 0 });
const avatar = new Avatar($('#stage'));
const voice = new Voice(avatar);
Object.assign(voice.cfg, store.get('voice', {}));
const bond = new Bond();
let history = bond.history(), busy = false, runId = 0;

// ---------- small UI helpers
const toast = (msg, ms = 4200) => { const t = $('#toast'); t.textContent = msg; t.classList.remove('off'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.add('off'), ms); };
const MOOD = { neutral: 'calm', happy: 'happy', angry: 'annoyed', sad: 'sad', surprised: 'surprised', relaxed: 'relaxed', shy: 'flustered', tired: 'exhausted' };
let moodNow = 'neutral';
const setMood = e => { moodNow = e; $('#mood').textContent = MOOD[e] || e; avatar.setMoodLight(e); };
const caption = (html) => { const c = $('#caption'); if (!prefs.captions || !html) { c.classList.add('off'); return; } c.innerHTML = html; c.classList.remove('off'); };
function renderLevel() {
  const pr = bond.progress;
  $('#lv').textContent = bond.level; $('#lvarc').style.strokeDashoffset = 94.25 * (1 - pr.frac);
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
async function levelUp(l) {
  const u = UNLOCKS.filter(x => x[0] === l).map(x => x[1]).join(' · ');
  $('#lvupn').textContent = 'Level ' + l; $('#lvupt').textContent = u ? 'Unlocked: ' + u : 'You two are getting closer';
  $('#lvup').classList.add('show'); setTimeout(() => $('#lvup').classList.remove('show'), 3400);
  const pl = $('#pulse'); pl.classList.remove('go'); void pl.offsetWidth; pl.classList.add('go');
  confetti();
  try { navigator.vibrate && navigator.vibrate([60, 40, 120]); } catch { }
  const all = Object.keys(DANCE_INFO).filter(d => avatar.clips?.[d] && d !== lastDance);
  const d = all[Math.floor(Math.random() * all.length)];
  await new Promise(r => setTimeout(r, 900));
  if (d) { lastDance = d; avatar.perform(d, 1, 'gesture_blow_kiss'); }
  perform(`[happy] Wait, we just hit level ${l}! [happy] This calls for a dance!`);
}

// ---------- model loading
let defaultUrl;
async function packedModel() {
  const inline = document.getElementById('model-data');
  if (!inline) return 'shibu.vrm'; // hosted build: model is a normal file next to the page
  const bin = Uint8Array.from(atob(inline.textContent.trim()), c => c.charCodeAt(0));
  return URL.createObjectURL(new Blob([bin], { type: 'model/gltf-binary' }));
}
async function loadModel(url, label) {
  try {
    if (url === 'default') url = defaultUrl || (defaultUrl = await packedModel());
    const rep = await avatar.load(url, p => $('#loadbar').style.width = (p * 100).toFixed(0) + '%');
    await avatar.loadAnims(['idle_default', 'breathing_idle', 'idle_shift_weight', 'idle_bored_nails', 'idle_swat_fly', 'idle_dozing_off', 'idle_tired_wobbly', 'rumba', 'hiphop', 'arms_hiphop', 'northern_soul', 'northern_soul_spin', 'angry', 'defeated', 'praying', 'pushup_down', 'pushup_up', 'gesture_blow_kiss', 'talk_casual_attitude', 'talk_easygoing', 'talk_passionate', 'talk_sassy', 'talk_frustrated', 'talk_pointing_fed_up', 'talk_secret'].map(n => 'anims/' + n + '.json').map(u => u + '?v=' + BUILD));
    $('#rig').innerHTML = Object.entries(rep).map(([k, v]) => `<li class="${v ? '' : 'fill'}">${esc(k)}${v ? '' : ' · auto'}</li>`).join('');
    if (label) toast(`${label} is ready.`);
    return true;
  } catch (e) { toast('That model could not be loaded: ' + e.message); return false; }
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
  pushup: { seq: ['pushup_down', 'pushup_up'], desc: 'drop and do a push-up (when asked, or to show off how strong or fit you are)' },
};
function caps() {
  const dances = Object.keys(DANCE_INFO).filter(id => avatar.clips?.[id]).map(id => ({ id, name: DANCE_INFO[id][0], desc: DANCE_INFO[id][1] }));
  const gestures = Object.keys(GESTURES).filter(g => GESTURES[g].seq ? GESTURES[g].seq.every(c => avatar.clips?.[c]) : avatar.clips?.[GESTURES[g].clip]).map(id => ({ id, desc: GESTURES[id].desc }));
  return { dances, gestures, lastDance, lastDanceName: lastDance && DANCE_INFO[lastDance]?.[0], tired: avatar.tired, secretOk: bond.level >= 3 && !secretUsed && !!avatar.clips?.talk_secret };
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
async function perform(reply) {
  const my = ++runId;
  const parts = parseReply(reply);
  let danced = false;
  const gesture = parts.actions.find(a => a.startsWith('gesture:'));
  if (gesture && !parts.actions.some(a => a.startsWith('dance'))) {
    const g = GESTURES[gesture.split(':')[1]];
    if (g?.seq) danced = avatar.performSequence(g.seq);
    else if (g && avatar.clips?.[g.clip]) danced = avatar.perform(g.clip, 1);
  }
  const dance = parts.actions.find(a => a.startsWith('dance'));
  if (dance) {
    const lastUser = [...history].reverse().find(h => h.role === 'user')?.content || '';
    const mood = parts.find(p => p.emotion !== 'neutral')?.emotion || avatar.emotion;
    const d = pickDance(dance.split(':')[1], lastUser, mood);
    if (d) { lastDance = d; danced = avatar.perform(d); avatar.spend(0.27); }
  }
  for (const p of parts) {
    if (my !== runId) return;
    avatar.setEmotion(p.emotion); setMood(p.emotion);
    caption(esc(p.text));
    if (!danced) {
      const secret = parts.actions.includes('talk:secret') && !secretUsed && avatar.clips?.talk_secret;
      const c = secret ? 'talk_secret' : pickTalk(p.emotion);
      if (secret) secretUsed = true;
      if (c) { avatar.queueTalk(c); lastTalk = c; } else avatar.queueTalk(null);   // starts when her voice actually starts
    }
    await voice.speak(p.text);
  }
  avatar.endTalk();
  if (my !== runId) return;
  if (danced) return setTimeout(() => my === runId && caption(''), 2500);
  // Strong moods linger like a real person's; light ones fade quickly.
  const lastEmo = parts[parts.length - 1]?.emotion, strong = parts.some(p => ['angry', 'sad', 'tired'].includes(p.emotion));
  setTimeout(() => { if (my === runId) caption(''); }, 2200);
  setTimeout(() => { if (my === runId) { avatar.setEmotion('neutral'); setMood('neutral'); } }, strong ? 7000 : lastEmo === 'neutral' ? 0 : 3000);
}
async function send(text) {
  text = text.trim(); if (!text || busy) return;
  voice.unlock(); voice.stop(); runId++; avatar.stopPerform(); avatar.activity();
  busy = true;
  history.push({ role: 'user', content: text });
  bond.saveHistory(history);
  caption('<span id="thinking"><i></i><i></i><i></i></span>');
  avatar.setEmotion('relaxed', 0.5); avatar.listen(true);
  let reply;
  try { reply = await think(brainCfg, profile, history, { ...caps(), bond: bond.prompt(), mode: prefs.mode || 'normal', adultChar: !!chars.find(c => c.id === current)?.adult }); }
  catch (e) {
    toast(e instanceof TypeError ? 'Could not reach the AI service. Check your connection; the demo brain answered.' : 'AI error: ' + e.message, 6500);
    reply = await think({ provider: 'demo' }, profile, history);
  }
  avatar.listen(false);
  // Relationship + memory bookkeeping (hidden tags are stripped before she speaks).
  const userText = text, bx = extractBond(reply);
  reply = bx.text;
  if (bx.nick && !bond.rel.nickname) { bond.rel.nickname = bx.nick; bond.persist(); }
  const dlt = bx.delta || guessBond(userText); turnRude = (dlt.trust || 0) < 0;
  const up = bond.apply({ ...dlt, words: userText.trim().split(/\s+/).length });
  renderLevel();
  history.push({ role: 'assistant', content: reply });
  bond.saveHistory(history);
  busy = false;
  if (brainCfg.provider === 'demo') bond.remember(guessFacts(userText));
  else if (history.filter(h => h.role === 'user').length % 3 === 0) extractMemories(brainCfg, history, bond.mem.map(x => x.text)).then(f => bond.remember(f)).catch(() => { });
  await perform(reply);
  checkLevel();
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
function startTalk() {
  voice.unlock();
  if (rec) { rec.stop(); return; }
  const done = () => { $('#mic').classList.remove('live'); rec = null; avatar.listen(false); if (mode === 'talk') select('home'); };
  if (!SR) { toast('Talking out loud arrives with the app build. Tap Type for now.'); done(); return; }
  try {
    rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true;
    voice.stop(); avatar.listen(true); $('#mic').classList.add('live');
    let finalText = '';
    rec.onresult = e => { const r = [...e.results].map(x => x[0].transcript).join(''); finalText = r; caption('<span style="opacity:.7">' + esc(r) + '</span>'); };
    rec.onerror = () => toast('Microphone is not available here. It works in the app.');
    rec.onend = () => { done(); if (finalText) send(finalText); };
    rec.start();
  } catch { toast('Microphone is not available here. It works in the app.'); done(); }
}

// Tap = poke, double tap = zoom
let lastTap = 0, pokeCool = 0;
$('#stage').addEventListener('click', () => {
  voice.unlock(); avatar.activity();
  if (closeSheets()) return;
  const now = Date.now();
  if (now - lastTap < 320) { avatar.toggleFraming(); lastTap = 0; return; }
  lastTap = now;
  setTimeout(() => {
    if (lastTap !== now || busy || Date.now() < pokeCool) return; // let a reaction finish before the next one
    pokeCool = Date.now() + 5000;
    avatar.doPoke(); voice.stop();
    perform(['[surprised] Eek! [shy] Hey, that tickles.', '[surprised] Oh! [happy] Hi. Did you need something?', '[shy] Hehe, stop poking me.', '[angry] Hey! [angry] Hands off, please.'][Math.floor(Math.random() * 4)]);
  }, 330);
});

// ---------- tab bar: Cast / Talk / Type / Settings. Only one thing open at a time.
const tabs = $$('nav button');
let mode = 'home';
function select(t) {
  if (mode === 'talk' && t !== 'talk' && rec) rec.stop();
  mode = t;
  tabs.forEach((b, i) => { const on = b.dataset.t === t; b.setAttribute('aria-selected', on); if (on) $('#blob').style.transform = `translateX(${i * 100}%)`; });
  $('nav').classList.toggle('has-sel', tabs.some(b => b.dataset.t === t));
  $$('.sheet').forEach(s => s.classList.toggle('open', s.id === 'sh-' + t));
  document.body.classList.toggle('typing', t === 'type');
  if (t === 'type') setTimeout(() => $('#msg').focus(), 50);
  if (t === 'set') fillSettings(); if (t === 'voice') fillVoice(); if (t === 'chars') renderCards(); if (t === 'bond') renderBond();
}
function closeSheets() { const open = mode !== 'home'; if (open) { $('#msg').blur(); select('home'); } return open; }
tabs.forEach(b => b.addEventListener('click', () => {
  const t = b.dataset.t;
  if (t === 'talk') { if (mode !== 'talk') select('talk'); startTalk(); return; }
  select(mode === t ? 'home' : t);
}));
$('#openvoice').addEventListener('click', () => select('voice'));
$('#who').addEventListener('click', () => select(mode === 'bond' ? 'home' : 'bond'));
function renderBond() {
  const r = bond.rel, pr = bond.progress, l = bond.level;
  $('#bname').textContent = 'You & ' + profile.name;
  $('#bsub').textContent = (r.nickname ? `She calls you "${r.nickname}" · ` : '') + `Together since ${new Date(r.first).toLocaleDateString()}`;
  $('#blv').textContent = l; $('#bxp').textContent = l >= LEVEL_XP.length ? 'Max level' : `${pr.cur} / ${pr.need} XP`;
  requestAnimationFrame(() => $('#bxpbar').style.width = (pr.frac * 100) + '%');
  $('#bstats').innerHTML = [['Trust', r.trust], ['Affection', r.affection], ['Fun', r.fun], ['Energy', Math.round((avatar.energy ?? 1) * 100)]].map(([n, v]) => `<div><div class="row2"><b>${n}</b><span>${v}</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`).join('');
  $('#bfacts').innerHTML = `<div><b>${r.streak}</b><span>day streak</span></div><div><b>${r.msgs}</b><span>messages</span></div><div><b>${bond.mem.length}</b><span>memories</span></div>`;
  $('#bunl').innerHTML = UNLOCKS.map(([lv, txt]) => `<li class="${lv <= l ? '' : 'lock'}"><em>Lv ${lv}</em>${lv <= l ? '' : '🔒 '}${esc(txt)}</li>`).join('');
  $('#bmem').innerHTML = bond.mem.length ? bond.mem.map((x, i) => `<li><span>${esc(x.text)}</span><button type="button" data-i="${i}" aria-label="Forget">✕</button></li>`).join('') : '<li><span style="color:var(--dim)">Nothing yet. Tell her about yourself.</span></li>';
}
$('#bmem').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { bond.forget(+b.dataset.i); renderBond(); } });
let resetArm = 0;
$('#resetbrain').addEventListener('click', () => {
  if (Date.now() - resetArm > 4000) { resetArm = Date.now(); $('#resetbrain').textContent = 'Tap again to erase everything'; setTimeout(() => $('#resetbrain').textContent = 'Reset her memory & relationship', 4000); return; }
  bond.resetAll(); history = []; secretUsed = false; resetArm = 0; renderLevel(); renderBond(); $('#resetbrain').textContent = 'Reset her memory & relationship'; toast('Fresh start. She doesn\'t remember you anymore.');
});
// Content mode
const MODE_NOTES = { family: 'No swearing, no innuendo, no romance.', normal: 'PG-13: mild language and light teasing.', adult: 'Swearing and raunchy, crude humor. Flirting only with characters marked as adults; never explicit.' };
let adultArm = 0;
function renderModes() { $$('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === (prefs.mode || 'normal'))); $('#modenote').textContent = MODE_NOTES[prefs.mode || 'normal']; }
$('#modes').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  if (b.dataset.m === 'adult' && prefs.mode !== 'adult' && Date.now() - adultArm > 5000) { adultArm = Date.now(); $('#modenote').textContent = 'Adult mode is for 18+ only. Tap "Adult 18+" again to confirm you are 18 or older.'; return; }
  prefs.mode = b.dataset.m; store.set('prefs5', prefs); renderModes();
});
$('#capt').addEventListener('change', e => { prefs.captions = e.target.checked; store.set('prefs5', prefs); if (!prefs.captions) caption(''); });

// Characters
const chars = [{ id: 'shibu', name: 'Shibu', note: 'Built-in · CC0', thumb: THUMB }];
let current = 'shibu';
function renderCards() {
  const cur = chars.find(c => c.id === current);
  $('#adultrow').hidden = !cur || cur.id === 'shibu'; $('#adultchk').checked = !!cur?.adult;
  $('#cards').innerHTML = chars.map(c => `<button class="card" data-id="${esc(c.id)}" aria-current="${c.id === current}">${c.thumb ? `<img src="${c.thumb}" alt="">` : ''}<div class="cap"><b>${esc(c.name)}</b><span>${esc(c.note)}</span></div></button>`).join('') +
    `<label class="card add"><input type="file" id="vrmfile" accept=".vrm,.glb"><div><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b style="color:#fff">Import model</b><br><span class="note">.vrm file</span></div></label>`;
  $('#vrmfile').addEventListener('change', importModel);
}
$('#cards').addEventListener('click', async e => {
  const c = e.target.closest('.card[data-id]'); if (!c || c.dataset.id === current) return;
  const ch = chars.find(x => x.id === c.dataset.id);
  if (await loadModel(ch.url || 'default', ch.name)) { current = ch.id; renderCards(); if (ch.id === 'shibu') forgetModel(); }
});
// Imported models are kept on this phone only (IndexedDB), so they survive reloads. Never uploaded anywhere.
const idb = (mode, fn) => new Promise((ok, bad) => {
  try {
    const r = indexedDB.open('companion', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('models');
    r.onsuccess = () => { const tx = r.result.transaction('models', mode); const st = tx.objectStore('models'); const q = fn(st); tx.oncomplete = () => ok(q && q.result); tx.onerror = () => bad(tx.error); };
    r.onerror = () => bad(r.error);
  } catch (e) { bad(e); }
});
const saveModel = (name, blob) => idb('readwrite', st => st.put({ name, blob }, 'last')).catch(() => { });
const forgetModel = () => idb('readwrite', st => st.delete('last')).catch(() => { });
const loadSavedModel = () => idb('readonly', st => st.get('last')).catch(() => null);
async function importModel(e) {
  const f = e.target.files[0]; if (!f) return;
  const url = URL.createObjectURL(f);
  const id = 'u' + Date.now(), name = f.name.replace(/\.(vrm|glb)$/i, '');
  await saveModel(name, f);  // keep it on this phone right away
  if (await loadModel(url, name)) { chars.push({ id, name, note: 'Imported · on this phone', url }); current = id; renderCards(); }
  else forgetModel();
}

$('#adultchk').addEventListener('change', e => { const c = chars.find(x => x.id === current); if (c) c.adult = e.target.checked; });

// Voice sheet
const ENGINES = [
  { id: 'device', name: 'Device voice', note: 'Free, works offline', icon: '<path d="M7 4h10v16H7z"/><path d="M11 17h2"/>' },
  { id: 'eleven', name: 'ElevenLabs', note: 'Most natural, supports cloned voices · your key', icon: '<path d="M9 5v14M15 5v14"/>' },
  { id: 'openai', name: 'OpenAI', note: 'Expressive voices · your key', icon: '<circle cx="12" cy="12" r="7"/>' },
];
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
  syncEngine();
}
function syncEngine() { $('#v-device').hidden = vEngine !== 'device'; $('#v-eleven').hidden = vEngine !== 'eleven'; $('#v-openai').hidden = vEngine !== 'openai'; $$('.vopt').forEach(b => b.setAttribute('aria-pressed', b.dataset.e === vEngine)); }
$('#engines').addEventListener('click', e => { const b = e.target.closest('.vopt'); if (b) { vEngine = b.dataset.e; syncEngine(); } });
const readVoice = () => ({ engine: vEngine, voiceURI: $('#voicesel').value, rate: +$('#rate').value, pitch: +$('#pitch').value, openaiKey: $('#okey').value.trim(), openaiVoice: $('#ovoice').value, elevenKey: $('#ekey').value.trim(), elevenVoice: $('#evoice').value.trim() });
$('#vtest').addEventListener('click', () => { voice.unlock(); Object.assign(voice.cfg, readVoice()); voice.stop(); perform('[happy] Hi! This is how I sound.'); });
$('#vsave').addEventListener('click', () => { Object.assign(voice.cfg, readVoice()); store.set('voice', voice.cfg); select('home'); toast('Voice saved.'); });
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => $('#sh-voice').classList.contains('open') && fillVoice();
voice.onError = e => toast('Voice service failed (' + (e instanceof TypeError ? 'no connection' : e.message) + '). Using device voice.', 6000);

// Settings sheet
const SCENES = { black: ['radial-gradient(#2c2c31,#050506)', 'Void'], construct: ['#fff', 'Construct'], void: ['repeating-linear-gradient(90deg,#f3f4f6 0 10px,#d7d9dd 10px 11px)', 'Grid'], concrete: ['linear-gradient(#d9dbdf,#a9acb2)', 'Concrete'] };
$('#scenes').innerHTML = Object.entries(SCENES).map(([k, g]) => `<button type="button" class="sc" data-s="${k}" style="background:${g[0]}" aria-label="${g[1]} scene" title="${g[1]}"></button>`).join('');
$('#scenes').addEventListener('click', e => { const b = e.target.closest('.sc'); if (!b) return; prefs.scene = b.dataset.s; applyScene(); store.set('prefs5', prefs); });
function applyScene() { if (!SCENES[prefs.scene]) prefs.scene = 'black'; $('#scene').dataset.s = prefs.scene; document.documentElement.dataset.tone = prefs.scene === 'black' ? 'dark' : 'light';  $$('.sc').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === prefs.scene)); avatar.setLightMood(prefs.scene); }
$('#provider').innerHTML = Object.entries(PROVIDERS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('');
$('#provider').addEventListener('change', syncProvider);
function syncProvider() { const p = $('#provider').value, d = PROVIDERS[p]; $$('.needs-key').forEach(el => el.hidden = p === 'demo'); $('#model').placeholder = d.model || ''; $('#base').placeholder = d.base || ''; }
function fillSettings() {
  $('#pname').value = profile.name; $('#ppersona').value = profile.persona; $('#pstyle').value = profile.style;
  $('#provider').value = brainCfg.provider; $('#key').value = brainCfg.key; $('#base').value = brainCfg.base; $('#model').value = brainCfg.model;
  syncProvider(); applyScene(); renderModes(); $('#capt').checked = prefs.captions;
}
$('#save').addEventListener('click', () => {
  Object.assign(profile, { name: $('#pname').value.trim() || 'Shibu', persona: $('#ppersona').value.trim(), style: $('#pstyle').value.trim() });
  Object.assign(brainCfg, { provider: $('#provider').value, key: $('#key').value.trim(), base: $('#base').value.trim(), model: $('#model').value.trim() });
  store.set('profile', profile); store.set('brain', brainCfg);
  $('#cname').textContent = profile.name; history = [];
  select('home'); toast('Saved.');
});

// Key checker: tests the saved Claude + ElevenLabs keys and says exactly what is wrong.
$('#check').addEventListener('click', async () => {
  voice.unlock();
  const out = $('#checkout'); out.textContent = 'Checking…';
  const lines = [];
  const bc = { provider: $('#provider').value, key: $('#key').value.trim(), base: $('#base').value.trim(), model: $('#model').value.trim() };
  if (bc.provider === 'demo') lines.push('AI brain: set to Demo. Choose "Anthropic Claude" above.');
  else if (!bc.key) lines.push('AI brain: no key entered.');
  else { try { await think(bc, profile, [{ role: 'user', content: 'Say hi in 3 words.' }]); lines.push('AI brain: working ✓'); } catch (e) { lines.push('AI brain: ' + (e instanceof TypeError ? 'could not connect' : e.message)); } }
  const vc = voice.cfg;
  if (vc.engine !== 'eleven') lines.push('Voice: set to "' + vc.engine + '". Open Voice settings, pick ElevenLabs, Save.');
  else if (!vc.elevenKey) lines.push('Voice: no ElevenLabs key saved.');
  else { try { await voice.speakCloud('Hi! My voice works.'); lines.push('Voice: ElevenLabs working ✓'); } catch (e) { lines.push('Voice: ' + (e instanceof TypeError ? 'could not connect' : e.message)); } }
  out.textContent = lines.join('\n');
});

// Status label: shows what she's doing (dozing, bored, dancing...) or else her mood. Tired shows a small battery note.
setInterval(() => {
  const act = avatar.activityLabel;
  const txt = act || (MOOD[moodNow] || moodNow) + (avatar.tired ? ' · tired' : '');
  if ($('#mood').textContent !== txt) $('#mood').textContent = txt;
}, 300);
$('#msg').addEventListener('input', () => avatar.activity());

// ---------- boot
$('#cname').textContent = profile.name;
renderLevel(); applyScene(); setMood('neutral');
avatar.start(); window.__av = avatar; window.__voice = voice; window.__lvup = l => levelUp(l);
(async () => {
  const saved = await loadSavedModel();
  if (saved && saved.blob) {
    const url = URL.createObjectURL(saved.blob), id = 'saved';
    chars.push({ id, name: saved.name, note: 'Imported · on this phone', url }); current = id;
    if (await loadModel(url)) return;
    chars.pop(); current = 'shibu'; forgetModel();
  }
  await loadModel('default');
})().then(async () => {
  $('#loading').classList.add('done');
  await new Promise(r => setTimeout(r, 600));
  if (checkLevel()) return; // an uncelebrated level-up comes first
  const away = Date.now() - (bond.rel.lastSeen || 0) > 20 * 60 * 1000;
  bond.rel.lastSeen = Date.now(); bond.persist();
  if (bond.level >= 3 && bond.mem.length && away && brainCfg.provider !== 'demo') {
    try {
      const g = await greet(brainCfg, profile, { ...caps(), bond: bond.prompt(), mode: prefs.mode || 'normal', adultChar: !!chars.find(c => c.id === current)?.adult });
      if (g) { const clean = extractBond(g).text; history.push({ role: 'assistant', content: clean }); bond.saveHistory(history); voice.unlock(); return perform(clean); }
    } catch { }
  }
  avatar.setEmotion('happy', 0.8); setMood('happy');
  caption(bond.rel.msgs ? `Hey${bond.rel.nickname ? ' ' + esc(bond.rel.nickname) : ''}, you're back!` : `Hey, I'm ${esc(profile.name)}. Talk to me.`);
  setTimeout(() => { caption(''); avatar.setEmotion('neutral'); setMood('neutral'); }, 3500);
});
