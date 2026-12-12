// Her day has a mood, and the mood wants something. You don't push buttons to make her do tricks: you read her,
// and what you do either lands or it doesn't. Fill the meter (she feels better) and the day becomes a little moment.
// She also starts things herself: little questions with a few answers, and she has her own taste.

const S = { get: (k, d) => { try { const v = localStorage.getItem('cmp_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('cmp_' + k, JSON.stringify(v)); } catch { } } };
const today = () => new Date().toISOString().slice(0, 10);

// What each kind of mood wants from you. "uses" = which feelings from your messages count toward it.
export const NEEDS = {
  fun:     { label: 'Restless today', color: '#ffb547', tip: 'Be fun with her: jokes, silly questions, something playful.', says: n => `${n} is restless today`,      goal: 'Get her laughing',          uses: ['fun'],                 hint: 'You are restless and a bit bored today. You would love them to make you laugh or do something fun with you.' },
  comfort: { label: 'Feeling low', color: '#7fb2ff', tip: 'Be kind and patient. Ask about her, and really listen.', says: n => `${n} is feeling low today`,   goal: 'Cheer her up',              uses: ['affection', 'trust'],  hint: 'You feel a bit low today. You won\'t say it straight away, but kindness and attention from them would really help.' },
  rest:    { label: 'Worn out', color: '#b49cff', tip: 'Keep it easy. Calm company, no big asks.', says: n => `${n} is worn out today`,      goal: 'Help her unwind',           uses: ['affection', 'fun'],    hint: 'You are tired today. You don\'t want to perform or be "on"; calm, easy company would feel good.' },
  calm:    { label: 'On edge', color: '#5fd3b8', tip: 'Stay patient, don\'t push. Take her mind off things.', says: n => `${n} is on edge today`,       goal: 'Take her mind off things',  uses: ['trust', 'affection'],  hint: 'You are a bit tense and short today. If they are patient and take your mind off things, you soften.' },
  share:   { label: 'Great mood', color: '#ff8fb1', tip: 'Match her energy. Celebrate with her.', says: n => `${n} is in a great mood`,     goal: 'Share the good vibes',      uses: ['fun', 'affection'],    hint: 'You are in a great mood today and want someone to enjoy it with.' },
  tease:   { label: 'Feeling frisky', color: '#ff6f9a', tip: 'Match her energy. Play along, be bold, have fun with it.', says: n => `${n} is feeling frisky`, goal: 'Match her energy', uses: ['fun', 'affection'], hint: 'You are feeling flirty and a little bit naughty today. You want them to play along: bold, teasing, fun. Shy, awkward or too serious answers deflate you.' },
  talk:    { label: 'Wants company', color: '#9fd0ff', tip: 'Ask about her day and actually listen.', says: n => `${n} wants some company`,     goal: 'Get her talking',           uses: ['trust', 'affection', 'fun'], hint: 'You feel like a real conversation today; you light up when they ask about you and actually listen.' },
};
// How a day can show itself: plainly (easy), as a hint (medium) or as a riddle (hard). Harder reads pay more.
export const CLUES = {
  fun:     ['She\'s drumming her fingers on everything', 'She says nothing\'s wrong. Then sighs. Loudly.'],
  comfort: ['She\'s quieter than usual today', 'Short answers. A smile that doesn\'t reach her eyes.'],
  rest:    ['She yawned twice in a minute', 'She\'s here, but somewhere else.'],
  calm:    ['Her replies are a bit sharp today', 'She snapped at her phone. Now she\'s "fine".'],
  share:   ['She can\'t stop smiling at something', 'She\'s humming. She never hums.'],
  talk:    ['She keeps glancing over at you', 'She started a sentence, then stopped.'],
  tease:   ['She keeps biting her lip', 'She\'s being suspiciously nice to you.'],
};
export const MULT = [1, 2, 3];   // easy, medium, hard
// What each kind of move does for each kind of day: 2 = exactly right, 1 = helps, 0 = meh, -1 = wrong read.
const FIT = {
  fun:     { play: 2, share: 1, curious: 1, talk: 0, flirt: 1, comfort: -1, chill: -1 },
  comfort: { comfort: 2, talk: 1, chill: 1, flirt: 0, curious: 0, share: -1, play: -1 },
  rest:    { chill: 2, comfort: 1, talk: 0, curious: 0, share: 0, flirt: -1, play: -1 },
  calm:    { play: 1, chill: 1, curious: 2, talk: 0, comfort: 0, share: -1, flirt: -1 },
  share:   { share: 2, play: 1, flirt: 1, talk: 1, curious: 0, chill: -1, comfort: -1 },
  talk:    { talk: 2, curious: 1, comfort: 1, share: 1, play: 0, chill: 0, flirt: 0 },
  tease:   { flirt: 2, play: 1, share: 1, talk: 0, curious: 0, chill: -1, comfort: -1 },
};
// Everyone is different: what works on one of them backfires on another.
const TWIST = {
  panam: { comfort: { comfort: -1, play: 2, curious: 1 }, calm: { comfort: -1, play: 2, curious: 1 } },   // she hates being pitied; distract her
  eve:   { comfort: { curious: 2, comfort: 1 }, talk: { curious: 2 } },                                     // she opens up through ideas
  shibu: { rest: { play: 0 }, fun: { curious: 2 } },
};
export function fitOf(charId, need, kind) { const t = TWIST[charId]?.[need]?.[kind]; return t ?? FIT[need]?.[kind] ?? 0; }

export function needOf(mood = '') {
  const m = mood.toLowerCase();
  if (/bor|restless|meh|antsy/.test(m)) return 'fun';
  if (/sad|down|low|lonely|blue|gloomy|hurt/.test(m)) return 'comfort';
  if (/tired|sleep|exhaust|drain|worn/.test(m)) return 'rest';
  if (/stress|anx|overwhelm|tense|annoy|grump|irrit|angry|mad|edge|cranky/.test(m)) return 'calm';
  if (/happy|good|great|excit|cheer|giddy|bright|chill|playful/.test(m)) return 'share';
  return 'talk';
}

// Questions she asks you. Answers are written the way YOU would say them. lv = from which level she'd ask.
export const QUESTIONS = [
  { id: 'coffee', q: 'Okay, important question. Coffee or tea?', a: ['Coffee, obviously', 'Tea, always', 'Energy drinks, honestly'] },
  { id: 'pizza', q: 'Pineapple on pizza. Yes or no?', a: ['Yes, fight me', 'Absolutely not', 'Only at 3am'] },
  { id: 'owl', q: 'Are you a night owl or an early bird?', a: ['Night owl', 'Early bird', 'Tired all the time'] },
  { id: 'trip', q: 'Beach trip or a cabin in the mountains?', a: ['Beach, sun, ocean', 'Mountain cabin', 'Big city trip'] },
  { id: 'sat', q: 'Free Saturday, no plans. What are we doing?', a: ['Road trip', 'Movie marathon', 'Sleeping in', 'Going out'] },
  { id: 'pets', q: 'Cats or dogs? Choose wisely.', a: ['Dogs', 'Cats', 'Both!', 'Neither'] },
  { id: 'comfort', q: 'What\'s your comfort food?', a: ['Pizza', 'Ramen', 'Burgers', 'Something sweet'] },
  { id: 'shower', q: 'Be honest. Do you sing in the shower?', a: ['Every single time', 'Never', 'Only bangers'] },
  { id: 'power', q: 'Read minds or be invisible?', a: ['Read minds', 'Invisible', 'Neither, too risky'] },
  { id: 'music', q: 'What are you listening to these days?', a: ['Hip hop', 'Pop', 'Rock', 'A bit of everything'] },
  { id: 'text', q: 'Texting or calling?', a: ['Texting', 'Calling', 'Voice notes'] },
  { id: 'party', q: 'Big party or a small dinner with friends?', a: ['Big party', 'Small dinner', 'Staying home'] },
  { id: 'season', q: 'Best season of the year. Go.', a: ['Summer', 'Autumn', 'Winter', 'Spring'] },
  { id: 'horror', q: 'Horror movies: love them or hate them?', a: ['Love them', 'Hate them', 'Watch through my fingers'] },
  { id: 'snack', q: 'Sweet or salty snacks?', a: ['Sweet', 'Salty', 'Both at once'] },
  { id: 'morning', q: 'What\'s the first thing you do in the morning?', a: ['Check my phone', 'Coffee', 'Snooze, snooze, snooze'] },
  { id: 'soulmate', q: 'Do you believe in soulmates?', a: ['Yes', 'No', 'Maybe'], lv: 4 },
  { id: 'regret', q: 'Do you ever think about what your life could\'ve been?', a: ['All the time', 'Sometimes', 'Not really'], lv: 5 },
  { id: 'trust', q: 'Who do you trust the most?', a: ['My family', 'My best friend', 'Honestly? You'], lv: 6 },
  { id: 'think', q: 'Be honest. Do you think about me when I\'m not around?', a: ['All the time', 'Sometimes', 'Maybe…'], lv: 7, romance: true },
];
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const tasteOf = (charId, q) => q.a[hash(charId + ':' + q.id) % q.a.length];

export class MoodDay {
  constructor(id) { this.id = id; this.k = 'moodday_' + id; this.s = S.get(this.k, null); }
  sync(mood, { level = 1, adult = false, ultra = false } = {}) {   // a fresh day = a fresh mood to read
    if (!this.s || this.s.day !== today()) {
      const prev = this.s;
      let need = needOf(mood);
      if (ultra ? Math.random() < 0.6 : adult && level >= 5 && Math.random() < 0.25) need = 'tease';
      // harder reads show up more as you get closer
      const r = Math.random(), hard = Math.min(0.45, 0.12 + level * 0.02), med = 0.4;
      const diff = level < 2 ? 0 : r < hard ? 2 : r < hard + med ? 1 : 0;
      const cold = !!(prev && !prev.done && prev.day && (Date.parse(today()) - Date.parse(prev.day)) <= 864e5 * 1.5 && prev.pts < 35 && prev.touched);
      this.s = { day: today(), need, diff, revealed: diff === 0, pts: 0, done: false, touched: false, cold, seed: mood };
      this.save();
    } else if (mood && !this.s.pts && !this.s.touched && this.s.need !== 'tease' && needOf(mood) !== this.s.need) { this.s.need = needOf(mood); this.save(); }
    return this.s;
  }
  get clue() { const s = this.s; return s.diff === 0 ? null : CLUES[s.need][s.diff - 1]; }
  get streak() { const k = S.get('mqstreak_' + this.id, { last: null, n: 0 }); const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10); return k.last === today() || k.last === y ? k.n : 0; }
  // you picked a move (a bubble): how well did it read her?
  choose(kind, charId) {
    if (!this.s || this.s.done || !kind) return null;
    const f = fitOf(charId, this.s.need, kind), m = MULT[this.s.diff];
    const pts = { 2: 26, 1: 14, 0: 4, '-1': -16 }[f], xp = f === 2 ? 2 * m : f === 1 ? m : f === 0 ? 0 : -1;
    this.s.touched = true;
    const reveal = f === 2 && !this.s.revealed; if (reveal) this.s.revealed = true;
    this.s.pts = Math.max(0, Math.min(100, this.s.pts + pts));
    const done = this.s.pts >= 100 && !this.s.done; if (done) this.finish();
    this.save();
    return { fit: f, pts, xp, reveal, done };
  }
  finish() {
    this.s.done = true; this.s.revealed = true;
    const k = S.get('mqstreak_' + this.id, { last: null, n: 0 }), y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    if (k.last !== today()) S.set('mqstreak_' + this.id, { last: today(), n: k.last === y ? k.n + 1 : 1 });
  }
  get dayBonus() { return 6 * MULT[this.s.diff] + Math.min(8, 2 * Math.max(0, this.streak - 1)); }
  save() { S.set(this.k, this.s); }
  get meta() { return NEEDS[this.s?.need || 'talk']; }
  // how much a message helped: the feelings it stirred that her mood actually wants, a little for any real talk
  add(delta, { words = 0, answered = false } = {}) {
    if (!this.s || this.s.done) return 0;
    const want = this.meta.uses.reduce((a, k) => a + Math.max(0, delta[k] || 0), 0);
    const hurt = Math.min(0, (delta.trust || 0) + (delta.affection || 0));
    let p = want * 11 + (words >= 3 ? 3 : 0) + (answered ? 9 : 0) + hurt * 8;
    p = Math.max(-12, Math.min(22, Math.round(p)));
    this.s.pts = Math.max(0, Math.min(100, this.s.pts + p));
    this.s.touched = true;
    const finished = this.s.pts >= 100 && !this.s.done; if (finished) this.finish();
    this.save(); return finished ? 'done' : p;
  }
  // a fixed step toward making her day (a finished dance)
  bump(p) {
    if (!this.s || this.s.done || p <= 0) return 0;
    this.s.pts = Math.min(100, this.s.pts + Math.round(p)); this.s.touched = true;
    const finished = this.s.pts >= 100; if (finished) this.finish();
    this.save(); return finished ? 'done' : p;
  }
  prompt() {
    if (!this.s) return '';
    const cold = this.s.cold && this.s.pts < 30 ? ' Also: yesterday they didn\'t really show up for you when you needed it, so you start a little cooler and more guarded today (not dramatic, just a bit distant) until they make an effort.' : '';
    return (this.s.done ? 'Earlier today you were not at your best, but they turned your day around. You feel noticeably better now and warm toward them for it (you can mention it once, lightly).'
      : this.meta.hint + ' Let it show in how you talk, without announcing it. Never say outright what you need; let them read you.') + cold;
  }
  // which question she asks next (never the same twice until she has asked them all)
  nextQuestion(level, romance) {
    const k = 'askedq_' + this.id, asked = S.get(k, []);
    let pool = QUESTIONS.filter(q => (q.lv || 0) <= level && (!q.romance || romance));
    let fresh = pool.filter(q => !asked.includes(q.id)); if (!fresh.length) { S.set(k, []); fresh = pool; }
    const q = fresh[Math.floor(Math.random() * fresh.length)]; if (q) S.set(k, [...asked.filter(x => x !== q.id), q.id]);
    return q;
  }
}
