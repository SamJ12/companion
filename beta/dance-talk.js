// V6.7.9 Dance Talk: during a Dance Floor song she now says something from time to time, voice only (no text on screen),
// reacting to how you dance: hype on streaks and fever, a warm lift when you struggle, and she notices your comeback.
// Not spammy: at most 4 lines a song, at least 12 s apart, never in the first notes or the last 10% of the song,
// never over another line. The music dips a little while she talks.
// Fed by the game after every judged note (window.__danceTalk.note(judgement, round)).

const L = {
  fever: ['[excited] Fever! Let\'s go, let\'s go!', '[excited] Yes! Now we\'re flying!', '[excited] Feel that? Don\'t let go!'],
  c10: ['[happy] Ten in a row! Keep it going.', '[happy] Ooh, look at you go!', '[happy] Okay, now we\'re dancing.'],
  c25: ['[excited] Twenty-five! You\'re on fire.', '[happy] Don\'t stop now, this is so good!', '[playful] You\'re making me look good up here.'],
  c50: ['[excited] Fifty in a row? Are you kidding me?', '[playful] Okay, you\'ve definitely done this before.', '[excited] Fifty! I can\'t believe this.'],
  c100: ['[excited] One hundred! I\'m actually speechless.', '[excited] A hundred in a row. You\'re a legend.'],
  comeback: ['[happy] There you go! That\'s it!', '[happy] See? You\'ve got it now.', '[happy] Back in the groove!', '[happy] Yes! That\'s the rhythm.'],
  slump: ['[warm] Hey, shake it off. Find the beat with me.', '[warm] Breathe. Just follow my feet.', '[warm] Forget the misses, I\'m having fun with you.', '[warm] Relax your shoulders. You\'ve got this.', '[playful] Don\'t overthink it. Just feel the music.'],
  perfect: ['[happy] Perfect timing. Every single one.', '[happy] Wow, you\'re right on the beat.', '[happy] Those were so clean!'],
  halfGreat: ['[happy] Halfway and still flawless? Who are you?', '[happy] Halfway there, and you\'re crushing it.'],
  halfOk: ['[warm] Halfway there. You\'re getting the feel of it.', '[warm] We\'re halfway. You\'re doing better and better.'],
  presence: ['[happy] I love dancing with you.', '[happy] This song is so good.', '[playful] Are you even sweating?', '[happy] I could do this all night with you.']
};
const bags = {};
function pick(k) { // shuffle bag: no repeats until the pool is used up (across rounds too)
  if (!bags[k]?.length) bags[k] = L[k].slice().sort(() => Math.random() - .5);
  return bags[k].pop();
}

const GAP = 12000, MAX = 4, LATE = .9;
let R = null, S = null;
function fresh(r) {
  return { said: 0, last: -1e9, busy: false, recent: [], feverSaid: false, milestones: new Set(), perfects: 0, perfectSaid: false,
    slumps: 0, slumped: false, half: false, presence: 0, start: performance.now(), judged: 0 };
}
function duck(r, on) {
  try {
    const g = r.file ? r.file.g?.gain : r.synth?.out?.gain, c = r.file ? r.file.ctx : r.synth?.ctx;
    if (!g || !c || r.over || r.file?.fading) return;
    const base = r.file ? .9 : .8;
    g.cancelScheduledValues(c.currentTime); g.setTargetAtTime(on ? base * .58 : base, c.currentTime, on ? .12 : .35);
  } catch { }
}
async function say(r, line) {
  const v = window.__voice; if (!v?.speak) return;
  S.busy = true; S.said++; S.last = performance.now();
  duck(r, true);
  try { await Promise.race([v.speak(line), new Promise(res => setTimeout(res, 9000))]); }
  catch { }
  finally { if (R === r) { duck(r, false); S.busy = false; S.last = performance.now(); } }
}

function note(q, r) {
  if (!r || !r.S?.notes) return;
  if (r !== R) { R = r; S = fresh(r); }
  if (r.over || r.paused) return;
  S.judged++;
  const hit = q !== 'miss';
  S.recent.push(hit); if (S.recent.length > 12) S.recent.shift();
  S.perfects = q === 'perfect' ? S.perfects + 1 : 0;
  const misses = S.recent.filter(x => !x).length;
  const progress = r.nextNote / Math.max(1, r.S.notes.length);
  const c = r.counts || {}, total = (c.perfect || 0) + (c.great || 0) + (c.good || 0) + (c.miss || 0) || 1;
  const acc = ((c.perfect || 0) + (c.great || 0) * .85 + (c.good || 0) * .55) / total;
  const now = performance.now();

  if (!r.fever) S.feverSaid = false;
  if (!hit && (r.missRun >= 4 || (S.recent.length >= 12 && misses >= 6))) S.slumped = true;

  // what is worth saying right now, most important first. A moment that has to wait for the quiet gap stays
  // available for a little while (a streak line only while the streak is still close to its number).
  const want = [];
  if (r.fever && !S.feverSaid) want.push(['fever', () => { S.feverSaid = true; }]);
  for (const [n, key] of [[100, 'c100'], [50, 'c50'], [25, 'c25'], [10, 'c10']])
    if (r.combo >= n && r.combo < n + 8 && !S.milestones.has(n)) { want.push([key, () => S.milestones.add(n)]); break; }
  if (S.slumped && r.combo >= 8 && r.combo < 20) want.push(['comeback', () => { S.slumped = false; }]);
  if (!hit && S.slumps < 2 && (r.missRun >= 4 || (S.recent.length >= 12 && misses >= 6))) want.push(['slump', () => { S.slumps++; }]);
  if (!S.perfectSaid && S.perfects >= 12) want.push(['perfect', () => { S.perfectSaid = true; }]);
  if (!S.half && progress >= .5 && progress < .62 && acc >= .5) want.push([acc >= .85 ? 'halfGreat' : 'halfOk', () => { S.half = true; }]);
  if (S.presence < 1 && now - Math.max(S.last, S.start) > 26000 && acc >= .5 && r.combo >= 3) want.push(['presence', () => { S.presence++; }]);
  if (!want.length) return;

  // when she may speak at all
  if (now - S.last < GAP || S.judged < 8 || progress >= LATE || S.said >= MAX || S.busy || (window.__av?.talking || 0) > .05) return;
  const [k, mark] = want[0];
  mark();
  say(r, pick(k));
}

window.__danceTalk = { note: (q, r) => { try { note(q, r); } catch (e) { console.warn('dance talk', e); } } };
