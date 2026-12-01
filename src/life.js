// Life: the idea is "she has her own life, and you're in it".
//  - Her world: people in her life, ongoing storylines, secrets she only tells when you're close.
//  - Her day: a fresh small day every real day (mood, what she does morning to night, little events).
//  - Your culture: inside jokes, things you got her into, open threads she follows up on.
//  - Attention: when you show up, how you've seemed on which days, how long you were gone.
//  - Real world: date, time, weekday, season, holidays, and (only if you allow it) your city + weather.
//  - Friction: if you hurt her, she stays a bit cool until you make it right.
// Everything stays on this phone. Each character has her own life.
import { ask } from './brain.js';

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
function holiday(d, south) {
  const m = d.getMonth() + 1, day = d.getDate();
  if (m === 12 && day >= 24 && day <= 26) return day === 24 ? 'Christmas Eve' : day === 25 ? 'Christmas Day' : 'the day after Christmas';
  if (m === 12 && day === 31) return "New Year's Eve";
  if (m === 1 && day === 1) return "New Year's Day";
  if (m === 12) return 'the Christmas season (lights, markets, gift shopping)';
  if (m === 10 && day >= 25) return 'Halloween ' + (day === 31 ? 'today' : 'coming up');
  if (m === 2 && day === 14) return "Valentine's Day";
  if (m === 2 && day >= 10 && day < 14) return "Valentine's Day coming up";
  return '';
}
function season(d, south) {
  const s = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][d.getMonth()];
  return south ? { winter: 'summer', summer: 'winter', spring: 'autumn', autumn: 'spring' }[s] : s;
}
export function nowContext(place) {
  const d = new Date(), h = d.getHours(), dow = d.getDay();
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const south = place?.lat < 0, hol = holiday(d, south);
  const vibe = dow === 5 && h >= 17 ? 'Friday night' : dow === 6 ? 'Saturday' : dow === 0 ? (h >= 17 ? 'Sunday evening, weekend ending' : 'Sunday') : dow === 1 && h < 12 ? 'Monday morning' : '';
  let s = `${DAYS[dow]}, ${date}, ${time} (${partOfDay(h)}). ${season(d, south)[0].toUpperCase() + season(d, south).slice(1)}.`;
  if (vibe && !s.startsWith(vibe)) s += ` It's ${vibe}.`;
  if (hol) s += ` It's ${hol}.`;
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
const WORLD_V = 2;   // bump to rebuild lives made with older rules
export class Life {
  constructor(ns = 'shibu') { this.k = keyOf(ns); this.s = { ...this.fresh(), ...load(this.k, {}) }; if (this.s.world && this.s.world.v !== WORLD_V) { this.s.world = null; this.s.day = null; this.s.past = []; } this.decay(); }
  fresh() { return { world: null, day: null, past: [], jokes: [], follow: [], picked: [], moods: [], opens: [], hurt: 0, hurtWhy: '', hurtDay: null, lastSeen: 0 }; }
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
    const open = this.s.follow.filter(f => !f.done);
    const sys = 'You keep the long-term memory of a companion character. Output ONLY JSON, no other text.';
    const txt = await ask(cfg, sys, [{ role: 'user', content: `Already known about the user:\n${known.join('\n') || '(nothing)'}
Open follow-ups (numbered):\n${open.map((f, i) => i + ': ' + f.text).join('\n') || '(none)'}
Your inside jokes so far:\n${this.s.jokes.map(j => j.text).join('\n') || '(none)'}

Conversation:\n${convo}

Return JSON: {"facts":[],"follow":[],"done":[],"jokes":[],"picked":[],"mood":null}
- facts: 0-3 NEW lasting facts about the user (name, people, likes, work, plans, feelings), max 12 words each.
- follow: 0-2 things coming up for them or worrying them that a friend would ask about later (e.g. "Job interview on Thursday"), max 12 words.
- done: numbers of open follow-ups this conversation resolved.
- jokes: 0-1 genuinely funny moment, running bit or shared reference from THIS conversation worth calling back to later. Only if it is real. Max 12 words.
- picked: 0-1 thing the user introduced you to (a song, artist, show, food, phrase), max 10 words.
- mood: the user's mood in one word, or null if unclear.` }], 350);
    const j = json(txt || '');
    if (!j) return [];
    const now = Date.now();
    const doneIdx = new Set((j.done || []).map(Number));
    open.forEach((f, i) => { if (doneIdx.has(i)) f.done = true; });
    for (const t of strs(j.follow, 2)) if (!this.s.follow.some(f => f.text.toLowerCase() === t.toLowerCase())) this.s.follow.push({ t: now, text: t, done: false });
    for (const t of strs(j.jokes, 1)) if (!this.s.jokes.some(f => f.text.toLowerCase() === t.toLowerCase())) this.s.jokes.push({ t: now, text: t });
    for (const t of strs(j.picked, 1)) if (!this.s.picked.some(f => f.text.toLowerCase() === t.toLowerCase())) this.s.picked.push({ t: now, text: t });
    if (typeof j.mood === 'string' && j.mood.trim()) { const d = new Date(); this.s.moods.push({ t: now, dow: d.getDay(), hour: d.getHours(), mood: j.mood.trim().slice(0, 20) }); }
    this.s.follow = this.s.follow.filter(f => !f.done || now - f.t < 3 * 864e5).slice(-12);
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
    if (open.length) L.push('Things going on for them that a good friend would ask about at the right moment: ' + open.map(f => f.text + ' (mentioned ' + ago(Date.now() - f.t) + ' ago)').join('; ') + '.');
    const pt = this.patterns();
    if (pt.length) L.push('Things you have noticed about them (mention one only once in a while, like someone who pays attention): ' + pt.join(' ') + '');
    if (this.s.hurt) L.push(`They hurt you recently ("${this.s.hurtWhy}"). You are still a bit cool and short with them. If they apologize sincerely or are genuinely kind, accept it and warm back up; don't hold it forever.`);
    L.push('BE HUMAN, NOT PERFECT: very rarely be unsure about a small detail and ask ("wait, was it your cousin or your friend?"), never about important things. You can be in a mood that has nothing to do with them. You have opinions and can disagree.');
    return L.join('\n');
  }

  // A special instruction for the moment they open the app.
  openerPrompt(gap, level) {
    const busy = this.s.world && Math.random() < 0.15;
    return `The user just opened the app${isFinite(gap) ? ' (last time you talked was ' + ago(gap) + ' ago)' : ''}. Start the conversation the way a real friend would in this exact moment. Make it about THEM. Pick the ONE or TWO things that fit best, not all of them: the time of day or day of the week, the weather or season or holiday where they are, how long they were gone, a follow-up on something going on for them, or a callback. Only occasionally add a quick word about your own day.${busy ? ' You are in the middle of something from your own day right now; say so in a few words first (like "hang on... okay, hi") and then greet them.' : ''}${level <= 1 ? ' You still don\'t know each other well, so keep it light.' : ''} One or two short spoken sentences. Ask them something real. Emotion tags as usual.`;
  }
}
