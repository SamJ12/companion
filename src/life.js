// Life: the idea is "she has her own life, and you're in it".
//  - Her world: people in her life, ongoing storylines, secrets she only tells when you're close.
//  - Her day: a fresh small day every real day (mood, what she does morning to night, little events).
//  - Your culture: inside jokes, things you got her into, open threads she follows up on.
//  - Attention: when you show up, how you've seemed on which days, how long you were gone.
//  - Real world: date, time, weekday, season, holidays, and (only if you allow it) your city + weather.
//  - Friction: if you hurt her, she stays a bit cool until you make it right.
// Everything stays on this phone. Each character has her own life.
import { ask } from './brain.js';
import { calendarHooks, holidayToday } from './calendar.js';

const keyOf = ns => (ns && ns !== 'shibu' ? `cmp_${ns}_` : 'cmp_') + 'life';
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const json = (txt, open = '{', close = '}') => { try { return JSON.parse(txt.slice(txt.indexOf(open), txt.lastIndexOf(close) + 1)); } catch { return null; } };
const strs = (a, n, len = 140) => (Array.isArray(a) ? a : []).filter(x => typeof x === 'string' && x.trim()).slice(0, n).map(x => x.trim().slice(0, len));
const NEG = /sad|down|tired|stress|anxious|lonely|upset|angry|bored|low|exhaust|frustrat|worried|hurt|annoyed|depress/i;

export function partOfDay(h = new Date().getHours()) { return h < 5 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 22 ? 'evening' : 'night'; }
export function ago(ms) {
  const m = ms / 6e4, h = m / 60, d = h / 24;
  return d >= 14 ? `${Math.round(d / 7)} weeks` : d >= 1.5 ? `${Math.round(d)} days` : h >= 1.5 ? `${Math.round(h)} hours` : `${Math.max(1, Math.round(m))} minutes`;
}

// ---------- The real world right now
function season(d, south) {
  const s = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][d.getMonth()];
  return south ? { winter: 'summer', summer: 'winter', spring: 'autumn', autumn: 'spring' }[s] : s;
}
export function nowContext(place) {
  const d = new Date(), h = d.getHours(), dow = d.getDay();
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const south = place?.lat < 0, hol = holidayToday(d);
  const vibe = dow === 5 && h >= 17 ? 'Friday night' : dow === 6 ? 'Saturday' : dow === 0 ? (h >= 17 ? 'Sunday evening, weekend ending' : 'Sunday') : dow === 1 && h < 12 ? 'Monday morning' : '';
  let s = `${DAYS[dow]}, ${date}, ${time} (${partOfDay(h)}). ${season(d, south)[0].toUpperCase() + season(d, south).slice(1)}.`;
  if (vibe && !s.startsWith(vibe)) s += ` It's ${vibe}.`;
  if (hol) s += ` Today: ${hol}.`;
  if (h >= 1 && h < 5) s += ' Very late; they should probably be asleep.';
  if (place?.city) s += ` They are in ${place.city}${place.weather ? `: ${place.weather}` : ''}.`;
  return s;
}

// ---------- Their city + weather (only when they switched it on). Cached for 30 minutes.
const WX = { 0: 'clear sky', 1: 'mostly clear', 2: 'partly cloudy', 3: 'overcast', 45: 'foggy', 48: 'foggy', 51: 'light drizzle', 53: 'drizzle', 55: 'heavy drizzle', 61: 'light rain', 63: 'rain', 65: 'heavy rain', 66: 'freezing rain', 67: 'freezing rain', 71: 'light snow', 73: 'snowing', 75: 'heavy snow', 77: 'snow grains', 80: 'rain showers', 81: 'rain showers', 82: 'heavy showers', 85: 'snow showers', 86: 'heavy snow showers', 95: 'thunderstorm', 96: 'thunderstorm with hail', 99: 'thunderstorm with hail' };
export async function getPlace(ask = false) {
  const cached = load('cmp_place', null);
  if (cached && Date.now() - cached.t < 30 * 6e4) return cached;
  const pos = await new Promise((ok, bad) => {
    if (!navigator.geolocation) return bad(new Error('no location on this device'));
    navigator.geolocation.getCurrentPosition(ok, bad, { enableHighAccuracy: false, timeout: ask ? 20000 : 8000, maximumAge: 3 * 3600e3 });
  });
  const lat = +pos.coords.latitude.toFixed(2), lon = +pos.coords.longitude.toFixed(2);   // city-level only
  const out = { t: Date.now(), lat, lon, city: cached?.city || '', weather: '' };
  const [geo, wx] = await Promise.allSettled([
    fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`).then(r => r.json()),
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`).then(r => r.json()),
  ]);
  if (geo.status === 'fulfilled') { const g = geo.value; out.city = [g.city || g.locality, g.countryName].filter(Boolean).join(', ') || out.city; }
  if (wx.status === 'fulfilled' && wx.value.current) {
    const c = wx.value.current, dl = wx.value.daily;
    out.weather = `${Math.round(c.temperature_2m)}°C, ${WX[c.weather_code] || 'mixed weather'}` + (dl ? ` (today ${Math.round(dl.temperature_2m_min[0])} to ${Math.round(dl.temperature_2m_max[0])}°C)` : '');
  }
  save('cmp_place', out);
  return out;
}

// ---------- Her life
const LEAD_KINDS = ['hook', 'promise', 'unfinished'];
const WORLD_V = 2;   // bump to rebuild lives made with older rules
export class Life {
  constructor(ns = 'shibu') { this.k = keyOf(ns); this.s = { ...this.fresh(), ...load(this.k, {}) }; if (this.s.world && this.s.world.v !== WORLD_V) { this.s.world = null; this.s.day = null; this.s.past = []; } this.decay(); }
  fresh() { return { world: null, day: null, past: [], jokes: [], follow: [], picked: [], moods: [], opens: [], hurt: 0, hurtWhy: '', hurtDay: null, lastSeen: 0, hooks: [], dates: [], used: {}, lastEnd: null, undigested: 0 }; }
  persist() { save(this.k, this.s); }
  reset() { this.s = this.fresh(); this.persist(); }

  decay() {   // hurt fades by itself over days (one step per day), like real people cooling off
    const d = dayKey(); if (this.s.hurt && this.s.hurtDay && this.s.hurtDay !== d) { const days = Math.round((new Date(d) - new Date(this.s.hurtDay)) / 864e5); this.s.hurt = Math.max(0, this.s.hurt - days); this.s.hurtDay = d; if (!this.s.hurt) this.s.hurtWhy = ''; this.persist(); }
  }
  // Called when the app opens. Returns how long they were gone (ms).
  noteOpen() {
    const now = Date.now(), gap = this.s.lastSeen ? now - this.s.lastSeen : Infinity;
    if (gap > 20 * 6e4) { this.s.opens.push(now); if (this.s.opens.length > 120) this.s.opens = this.s.opens.slice(-120); }
    this.s.lastSeen = now; this.persist();
    return gap;
  }
  seen() { this.s.lastSeen = Date.now(); this.persist(); }

  // Feelings that carry over: a really hurtful message leaves a mark, real kindness heals it.
  feel(delta, userText) {
    const t = delta.trust || 0, a = delta.affection || 0;
    this.s.lastEnd = { t: Date.now(), warm: t + a + (delta.fun || 0), said: String(userText).slice(0, 80) }; this.s.undigested++;
    if (t <= -2 || t + a <= -3) { this.s.hurt = Math.min(3, this.s.hurt + 1); this.s.hurtWhy = String(userText).slice(0, 80); this.s.hurtDay = dayKey(); this.persist(); }
    else if (this.s.hurt && (t >= 2 || t + a >= 3)) { this.s.hurt--; if (!this.s.hurt) this.s.hurtWhy = ''; this.persist(); }
  }

  // ---- Her world: generated once per character (her people, storylines, secrets).
  async ensureWorld(cfg, profile) {
    if (this.s.world) return this.s.world;
    let w = null;
    if (cfg.provider !== 'demo') {
      const sys = 'You design the present-day private life of a companion character so she feels like a real person with her own life today. Her backstory is her past; her life now is ordinary and everyday (friends, family, small goals, hobbies, chores), never quests, missions, fights or adventures. Output ONLY JSON, no other text.';
      const txt = await ask(cfg, sys, [{ role: 'user', content: `Character: ${profile.name}. Personality: ${profile.persona}\n${profile.backstory ? 'Backstory: ' + profile.backstory + '\n' : ''}
Return JSON: {"cast":[{"name":"","who":""}],"threads":[{"title":"","state":""}],"secrets":[{"level":4,"text":""},{"level":5,"text":""},{"level":6,"text":""}],"habits":[""]}
- cast: 3-5 people in her life now (people from the backstory may still be in her life), "who" = one short line incl. how she feels about them.
- threads: 2-3 ordinary personal storylines that will develop over weeks, the kind a real person has: a small goal, friction with someone, a hobby or project. Not missions or action. "state" = where it stands now.
- secrets: a fear, a regret, a dream; each more personal; things she rarely tells anyone.
- habits: 2-3 small quirks or routines.
Keep it grounded, everyday and specific; her personality shows in how she lives.` }], 700);
      const j = json(txt || '');
      if (j && Array.isArray(j.cast)) w = { v: WORLD_V, cast: j.cast.slice(0, 5).map(c => ({ name: String(c.name || '').slice(0, 30), who: String(c.who || '').slice(0, 120) })).filter(c => c.name), threads: (j.threads || []).slice(0, 3).map(t => ({ title: String(t.title || '').slice(0, 80), state: String(t.state || '').slice(0, 160) })).filter(t => t.title), secrets: (j.secrets || []).slice(0, 3).map((s, i) => ({ level: +s.level || 4 + i, text: String(s.text || '').slice(0, 200), told: false })).filter(s => s.text), habits: strs(j.habits, 3, 100) };
    }
    if (!w) w = {   // no AI key: a simple, believable default life
      v: WORLD_V,
      cast: [{ name: 'Mia', who: 'her best friend, chaotic and loyal, always texting' }, { name: 'her sister', who: 'older, bossy, they fight but love each other' }],
      threads: [{ title: 'Learning guitar', state: 'can play three chords, fingers hurt' }, { title: 'Mia\'s birthday plans', state: 'trying to plan a surprise without Mia finding out' }],
      secrets: [{ level: 4, text: 'She is scared people get bored of her and leave.', told: false }, { level: 5, text: 'She once quit something she loved because she was afraid to fail, and still regrets it.', told: false }, { level: 6, text: 'She secretly dreams of seeing the northern lights with someone she loves.', told: false }],
      habits: ['hums when she concentrates', 'cannot function before her first coffee'],
    };
    this.s.world = w; this.persist(); return w;
  }

  // ---- Her day: one small, ordinary day per real day. Storylines move a little each day.
  async ensureDay(cfg, profile, ctx) {
    const today = dayKey();
    if (this.s.day?.date === today) return this.s.day;
    const w = await this.ensureWorld(cfg, profile);
    if (this.s.day) { this.s.past.push({ date: this.s.day.date, mood: this.s.day.mood, gist: (this.s.day.events || []).join('; ') }); this.s.past = this.s.past.slice(-5); }
    let day = null;
    if (cfg.provider !== 'demo') {
      const sys = 'You write one ordinary present-day day in the private life of a companion character, so she has her own life between chats. Everyday life only (errands, friends, hobbies, work, cooking, resting), never quests, missions, fights or scenes from her backstory. Output ONLY JSON, no other text.';
      const txt = await ask(cfg, sys, [{ role: 'user', content: `Character: ${profile.name}. Personality: ${profile.persona}\n${profile.backstory ? 'Backstory: ' + profile.backstory + '\n' : ''}People in her life: ${w.cast.map(c => c.name + ' (' + c.who + ')').join('; ')}
Her storylines: ${w.threads.map(t => t.title + ': ' + t.state).join('; ')}
Recent days: ${this.s.past.slice(-3).map(p => p.date + ' ' + p.mood + ': ' + p.gist).join(' | ') || '(none yet)'}
Today in the real world: ${ctx}
Return JSON: {"mood":"one word","morning":"","afternoon":"","evening":"","night":"","events":["",""],"threads":[{"title":"","state":""}]}
- morning..night: what she is doing in that part of the day (short, concrete, everyday).
- events: 2-3 small specific things that happen today, involving her people or storylines. Ordinary life, not big drama every day.
- threads: all her storylines with their updated state; move each forward a little. Rarely resolve one and start a new one (max 3).
- Fit the season and any holiday when it makes sense in her world.` }], 600);
      const j = json(txt || '');
      if (j && j.mood) day = { date: today, mood: String(j.mood).slice(0, 20), morning: String(j.morning || '').slice(0, 140), afternoon: String(j.afternoon || '').slice(0, 140), evening: String(j.evening || '').slice(0, 140), night: String(j.night || '').slice(0, 140), events: strs(j.events, 3, 160) };
      if (j && Array.isArray(j.threads) && j.threads.length) w.threads = j.threads.slice(0, 3).map(t => ({ title: String(t.title || '').slice(0, 80), state: String(t.state || '').slice(0, 160) })).filter(t => t.title);
    }
    if (!day) {
      const pick = a => a[Math.floor(Math.random() * a.length)];
      day = { date: today, mood: pick(['good', 'chill', 'restless', 'a bit tired', 'happy']), morning: pick(['slow coffee, scrolling her phone', 'went for a run, regretted it']), afternoon: pick(['errands and a long call with ' + w.cast[0].name, 'tried to practice, got distracted']), evening: pick(['cooking something new', 'watching a show, half paying attention']), night: 'winding down', events: [pick([w.cast[0].name + ' sent her twenty memes in a row', 'she burned her toast', 'her sister called to complain about something small'])] };
    }
    this.s.day = day; this.persist(); return day;
  }

  // ---- After a few messages: what to keep from this conversation.
  async digest(cfg, history, known) {
    const convo = history.slice(-8).map(m => (m.role === 'user' ? 'User: ' : 'You: ') + m.content.replace(/\[[^\]]*\]/g, '')).join('\n');
    const open = this.s.follow.filter(f => !f.done); this.s.undigested = 0;
    const today = new Date(), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const sys = 'You keep the long-term memory of a companion character. Output ONLY JSON, no other text.';
    const txt = await ask(cfg, sys, [{ role: 'user', content: `Already known about the user:\n${known.join('\n') || '(nothing)'}
Open follow-ups (numbered):\n${open.map((f, i) => i + ': ' + f.text).join('\n') || '(none)'}
Your inside jokes so far:\n${this.s.jokes.map(j => j.text).join('\n') || '(none)'}

Conversation:\n${convo}

Today is ${DAYS[today.getDay()]} ${iso(today)}.
Return JSON: {"facts":[],"follow":[{"text":"","when":null}],"done":[],"jokes":[],"picked":[],"mood":null,"hook":null,"promise":null,"unfinished":null,"dates":[{"label":"","md":""}]}
- facts: 0-3 NEW lasting facts about the user (name, people, likes, work, plans, feelings), max 12 words each.
- follow: 0-2 things coming up for them or worrying them that a friend would ask about later (e.g. "Job interview"), max 12 words; "when" = its date as YYYY-MM-DD if known (work out "Thursday", "tomorrow" from today), else null.
- done: numbers of open follow-ups this conversation resolved.
- jokes: 0-1 genuinely funny moment, running bit or shared reference from THIS conversation worth calling back to later. Only if it is real. Max 12 words.
- picked: 0-1 thing the user introduced you to (a song, artist, show, food, phrase), max 10 words.
- mood: the user's mood in one word, or null if unclear.
- hook: where this conversation is at, as a note to pick up next time like a friend would (e.g. "They were looking for a new apartment near the river; ask if they found one"), or null if nothing worth picking up.
- promise: something YOU said you would do, think about or check on, or null.
- unfinished: a story or topic THEY started and didn't finish, or null.
- dates: 0-2 personal yearly dates they mentioned (their birthday, an anniversary, someone's birthday), "md" = MM-DD.` }], 450);
    const j = json(txt || '');
    if (!j) return [];
    const now = Date.now();
    const doneIdx = new Set((j.done || []).map(Number));
    open.forEach((f, i) => { if (doneIdx.has(i)) f.done = true; });
    for (const f of (Array.isArray(j.follow) ? j.follow : []).slice(0, 2)) {
      const text = String(typeof f === 'string' ? f : f?.text || '').trim().slice(0, 140), when = /^\d{4}-\d{2}-\d{2}$/.test(f?.when || '') ? f.when : null;
      if (!text) continue;
      const ex = this.s.follow.find(x => x.text.toLowerCase() === text.toLowerCase());
      if (ex) { if (when) ex.when = when; } else this.s.follow.push({ t: now, text, when, done: false });
    }
    const hk = (kind, v, pri) => { if (typeof v === 'string' && v.trim()) { this.s.hooks = this.s.hooks.filter(h => h.kind !== kind); this.s.hooks.push({ id: kind + ':' + now, kind, text: v.trim().slice(0, 200), pri, t: now }); } };
    hk('hook', j.hook, 70); hk('promise', j.promise, 64); hk('unfinished', j.unfinished, 60);
    for (const d of (Array.isArray(j.dates) ? j.dates : []).slice(0, 2)) if (d?.label && /^\d{2}-\d{2}$/.test(d.md || '') && !this.s.dates.some(x => x.md === d.md && x.label.toLowerCase() === String(d.label).toLowerCase())) this.s.dates.push({ label: String(d.label).slice(0, 60), md: d.md });
    for (const t of strs(j.jokes, 1)) if (!this.s.jokes.some(f => f.text.toLowerCase() === t.toLowerCase())) this.s.jokes.push({ t: now, text: t });
    for (const t of strs(j.picked, 1)) if (!this.s.picked.some(f => f.text.toLowerCase() === t.toLowerCase())) this.s.picked.push({ t: now, text: t });
    if (typeof j.mood === 'string' && j.mood.trim()) { const d = new Date(); this.s.moods.push({ t: now, dow: d.getDay(), hour: d.getHours(), mood: j.mood.trim().slice(0, 20) }); }
    this.s.follow = this.s.follow.filter(f => !f.done || now - f.t < 3 * 864e5).slice(-12); this.s.dates = this.s.dates.slice(-10); this.s.hooks = this.s.hooks.slice(-6);
    this.s.jokes = this.s.jokes.slice(-15); this.s.picked = this.s.picked.slice(-10); this.s.moods = this.s.moods.slice(-80);
    this.persist();
    return strs(j.facts, 3);
  }

  // ---- What she has noticed about them over time (only once there's enough to go on).
  patterns() {
    const out = [], o = this.s.opens;
    if (o.length >= 8) {
      const parts = {}; o.forEach(t => { const p = partOfDay(new Date(t).getHours()); parts[p] = (parts[p] || 0) + 1; });
      const [top, n] = Object.entries(parts).sort((a, b) => b[1] - a[1])[0];
      if (n / o.length >= 0.6) out.push(top === 'night' ? 'They almost always come to talk late at night.' : `They usually come to talk in the ${top}.`);
    }
    const by = {}; this.s.moods.forEach(m => { (by[m.dow] = by[m.dow] || []).push(m.mood); });
    for (const [dow, ms] of Object.entries(by)) if (ms.length >= 2 && ms.filter(x => NEG.test(x)).length / ms.length >= 0.66) out.push(`They often seem down or tired on ${DAYS[dow]}s.`);
    const recent = this.s.moods.slice(-4).map(m => m.mood);
    if (recent.length >= 3 && recent.every(x => NEG.test(x))) out.push('They have seemed low the last few times you talked.');
    return out;
  }

  // Mark a secret as told (the reply carried [told]).
  told() { const s = this.s.world?.secrets?.find(x => !x.told); if (s) { s.told = true; this.persist(); } }
  nextSecret(level) { return this.s.world?.secrets?.find(x => !x.told && x.level <= level) || null; }

  // ---- Added to her instructions every turn.
  prompt(level, place) {
    const L = [], w = this.s.world, d = this.s.day, pod = partOfDay();
    L.push('RIGHT NOW: ' + nowContext(place));
    if (w) {
      L.push(`YOUR OWN LIFE (you are a person with your own life, not someone waiting around for the user):
People in your life: ${w.cast.map(c => c.name + ' (' + c.who + ')').join('; ')}.
Going on in your life: ${w.threads.map(t => t.title + ': ' + t.state).join('; ')}.${w.habits?.length ? '\nYour little habits: ' + w.habits.join('; ') + '.' : ''}`);
      if (d) {
        const order = ['morning', 'afternoon', 'evening', 'night'], upto = order.slice(0, order.indexOf(pod));
        L.push(`Today you feel ${d.mood}. ${upto.length ? 'Earlier today: ' + upto.map(p => d[p]).filter(Boolean).join('; ') + '. ' : ''}Right now you are: ${d[pod]}. Things in your day: ${d.events.join('; ')}.`);
      }
      L.push('This is background so you feel real. The conversation is about THEM, not you: mention your own life only occasionally (at most a passing line, maybe once every several messages), when they ask how you are or what you have been up to, or when it connects to what they said. Never as a list. Stay consistent with these details.');
      if (level >= 4) { const s = this.nextSecret(level); if (s) L.push(`Something personal you have never told them: "${s.text}". Only if a quiet, trusting, fitting moment comes up, open up about it in your own words, then add [told] at the very end. Never force it.`); }
    }
    const jokes = this.s.jokes.slice(-8), picked = this.s.picked.slice(-5);
    if (jokes.length) L.push('JUST BETWEEN YOU TWO (inside jokes, running bits; call back to one now and then when it fits, never explain it): ' + jokes.map(j => j.text).join('; ') + '.');
    if (picked.length) L.push('Things they got you into (you like them now, and they show up in what you say sometimes): ' + picked.map(p => p.text).join('; ') + '.');
    const open = this.s.follow.filter(f => !f.done).slice(-4);
    if (open.length) L.push('Things going on for them that a good friend would ask about at the right moment: ' + open.map(f => f.text + (f.when ? ' (date: ' + f.when + ')' : '') + ' (mentioned ' + ago(Date.now() - f.t) + ' ago)').join('; ') + '.');
    const pt = this.patterns();
    if (pt.length) L.push('Things you have noticed about them (mention one only once in a while, like someone who pays attention): ' + pt.join(' ') + '');
    if (this.s.hurt) L.push(`They hurt you recently ("${this.s.hurtWhy}"). You are still a bit cool and short with them. If they apologize sincerely or are genuinely kind, accept it and warm back up; don't hold it forever.`);
    L.push('BE HUMAN, NOT PERFECT: very rarely be unsure about a small detail and ask ("wait, was it your cousin or your friend?"), never about important things. You can be in a mood that has nothing to do with them. You have opinions and can disagree.');
    return L.join('\n');
  }

  // ---------- Opener queue: every possible conversation starter gets a score; the best one or two win.
  // One-time hooks (cd 0) are used once; repeating kinds (weather, weekday...) wait cd hours before coming back.
  habitPart() {
    const o = this.s.opens; if (o.length < 8) return null;
    const parts = {}; o.forEach(t => { const p = partOfDay(new Date(t).getHours()); parts[p] = (parts[p] || 0) + 1; });
    const [top, n] = Object.entries(parts).sort((a, b) => b[1] - a[1])[0];
    return n / o.length >= 0.5 ? top : null;
  }
  candidates(gap, rel = {}, place = null) {
    const now = new Date(), h = now.getHours(), T = Date.now(), C = [];
    const add = (id, kind, text, pri, cd = 0) => C.push({ id, kind, text, pri, cd });
    const dk = dayKey(now), tmr = dayKey(new Date(T + 864e5)), back4 = dayKey(new Date(T - 4 * 864e5));
    // Where you left off
    const LEAD = { hook: 'Where you left off last time: ', promise: 'Last time you told them you would: ', unfinished: 'Last time they started telling you something and never finished: ' };
    const TAIL = { hook: ' Pick it up from there.', promise: ' Bring it up.', unfinished: ' Ask them to finish it.' };
    for (const k of this.s.hooks) { const age = (T - k.t) / 864e5; if (age > 14) continue; add(k.id, k.kind, LEAD[k.kind] + k.text.replace(/[.!?]?$/, '.') + TAIL[k.kind], k.pri - (age > 4 ? 18 : age > 1.5 ? 8 : 0)); }
    // How things were last time
    const le = this.s.lastEnd;
    if (le && T - le.t < 3 * 864e5 && le.warm <= -2) add('end:bad:' + le.t, 'mood', `Your last chat ended on a bad note (they said "${le.said}"). Address it a little: check if things are okay between you, honestly.`, 84);
    const lm = this.s.moods[this.s.moods.length - 1];
    if (lm && T - lm.t < 3 * 864e5 && NEG.test(lm.mood)) add('mood:' + lm.t, 'mood', `Last time they seemed ${lm.mood}. Check in on how they are now.`, 82);
    // Their life: coming up, today, just happened
    for (const f of this.s.follow.filter(f => !f.done)) {
      if (f.when === dk) add('fu:' + f.t + ':today', 'event', `Today is the day of: ${f.text}. Wish them luck, or if it's probably over by now, ask how it went.`, 90);
      else if (f.when && f.when < dk && f.when >= back4) add('fu:' + f.t + ':after', 'event', `This already happened: ${f.text} (${f.when}). Ask how it went; you really want to know.`, 87);
      else if (f.when === tmr) add('fu:' + f.t + ':tmr', 'event', `Tomorrow: ${f.text}. Ask if they're ready or nervous.`, 76);
      else if (!f.when && T - f.t > 864e5 && T - f.t < 10 * 864e5) add('fu:' + f.t, 'event', `Something that was going on for them: ${f.text}. Ask about it.`, 62);
    }
    for (const d of this.s.dates) if (d.md === dk.slice(5)) add('date:' + d.md + ':' + now.getFullYear(), 'date', `Today is ${d.label}! Make a real thing of it.`, 96);
    // The two of you
    if (rel.first) { const days = Math.floor((T - rel.first) / 864e5); for (const m of [7, 30, 100, 182, 365, 730]) if (days === m) add('ms:days:' + m, 'milestone', `Today it's exactly ${m === 365 ? 'one year' : m === 730 ? 'two years' : m + ' days'} since you two first talked. Mention it.`, 80); }
    if (rel.streak >= 3) add('ms:streak:' + rel.streak, 'milestone', `You two have talked ${rel.streak} days in a row. Notice it.`, 46, 72);
    // Their timing
    if (h >= 1 && h < 5) add('time:late', 'time', `It's ${h} in the morning. Ask why they're still up (can't sleep? something on their mind?).`, 80, 20);
    else if (h >= 5 && h < 8) add('time:early', 'time', "It's really early. Ask if they couldn't sleep or have a big day.", 70, 20);
    const habit = this.habitPart(), pod = partOfDay(h);
    if (habit && habit !== pod && !(h >= 1 && h < 8)) add('time:unusual', 'time', `They usually show up in the ${habit}, but it's ${pod} now. Notice it ("you're never here at this time, what's up?").`, 58, 48);
    if (isFinite(gap)) {
      if (gap > 3 * 864e5) add('gap:long:' + this.s.lastSeen, 'gap', `They were gone ${ago(gap)}. React like a friend who noticed: missed them, tease a little, ask what happened.`, 72);
      else if (gap > 1.5 * 864e5) add('gap:mid:' + this.s.lastSeen, 'gap', `It's been ${ago(gap)} since you talked.`, 50);
      else if (gap < 90 * 6e4) add('gap:soon', 'gap', `They're back after only ${ago(gap)}. Tease them a little ("missed me already?").`, 42, 6);
    }
    // The world: calendar + weather
    for (const c of calendarHooks(now)) add(c.id, 'calendar', c.text, c.pri, /^(wk:|payday|season)/.test(c.id) ? 20 : 0);
    if (place?.weather) {
      const notable = /snow|storm|thunder|heavy|freez|hail|fog/.test(place.weather) || /^(-\d|3[2-9]|4\d)/.test(place.weather);
      add('wx:' + (place.weather.split(',')[1] || '').trim(), 'weather', `Weather where they are (${place.city}): ${place.weather}. Mention it naturally.`, notable ? 60 : 24, 10);
    }
    // Patterns
    for (const p of this.patterns()) add('pat:' + p.slice(0, 24), 'pattern', `Something you've noticed: ${p} Bring it up gently if it fits.`, p.includes(DAYS[now.getDay()]) ? 66 : 40, 120);
    // Callbacks
    const pickOne = a => a[Math.floor(Math.random() * a.length)];
    if (this.s.jokes.length) { const j = pickOne(this.s.jokes); add('joke:' + j.t, 'callback', `Callback to your inside joke: ${j.text}. Something "reminded" you of it.`, 36, 48); }
    if (this.s.picked.length) { const p = pickOne(this.s.picked); add('pick:' + p.t, 'callback', `Something they got you into: ${p.text}. Tell them you've been into it.`, 34, 72); }
    // Rarely: her own day (one line, then back to them)
    if (this.s.day?.events?.length) add('her:' + this.s.day.date, 'her', `One small thing from your own day: ${this.s.day.events[0]}. One line, then turn it back to them.`, 26);
    const used = this.s.used;
    return C.filter(c => { const u = used[c.id]; return !u || (c.cd && T - u > c.cd * 3600e3); })
      .map(c => ({ ...c, score: c.pri + (Math.random() * 16 - 8) })).sort((a, b) => b.score - a.score);
  }
  pickOpeners(gap, rel, place) {
    const C = this.candidates(gap, rel, place); if (!C.length) return [];
    const picks = [C[0]], second = C.find(c => c.kind !== C[0].kind && c.score >= 40);
    if (second && C[0].score < 85 && Math.random() < 0.55) picks.push(second);
    const T = Date.now();
    for (const p of picks) { this.s.used[p.id] = T; if (LEAD_KINDS.includes(p.kind)) this.s.hooks = this.s.hooks.filter(h => h.id !== p.id); }
    for (const [k, t] of Object.entries(this.s.used)) if (T - t > 400 * 864e5) delete this.s.used[k];
    this.persist();
    return picks;
  }

  // A special instruction for the moment they open the app.
  openerPrompt(gap, level, rel, place) {
    const picks = this.pickOpeners(gap, rel, place);
    const busy = this.s.world && Math.random() < 0.1;
    const lead = picks.length ? `Open with this: ${picks[0].text}${picks[1] ? ` If it flows naturally, also touch on: ${picks[1].text}` : ''}` : 'Greet them like a friend and ask something real about their day.';
    return `The user just opened the app${isFinite(gap) ? ' (last time you talked was ' + ago(gap) + ' ago)' : ''}. Real friends never open with a generic "hi, how are you"; they pick up where things are. ${lead}${busy ? ' You are in the middle of something right now; say so in a few words first (like "hang on... okay, hi") and then go on.' : ''}${level <= 1 ? ' You still don\'t know each other well, so keep it light.' : ''} Make it about them. One or two short spoken sentences, ending with something they can easily answer. Emotion tags as usual.`;
  }

}
