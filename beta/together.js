// V6.7.11 Together: what you do with her in the app becomes part of her train of thought.
// - After Dance Floor or Mind Cards, her next replies know what just happened (song, how it went, a new best or a first
//   time, who won, how often today) and what you were talking about before you left (also if you left mid-conversation).
// - For the rest of the day she keeps one short line about what you did together.
// - Her last line in the game and her line when you come back enter the conversation, so "sure" to "One more?" makes sense.
// The game data comes from hooks in start.js (window.__together.dance / .cards); the prompt line is added by
// smart-brain.js context(). Nothing here talks by itself.

import { read, write } from './keep.js?v=61205';
const DAY = 864e5, FRESH = 12 * 6e4;
const T = () => window.__betaTranscript?.() || null;
const charId = () => { try { return window.__betaChar?.() || 'x'; } catch { return 'x'; } };
const key = () => 'cmp_beta_together_' + charId();
const load = () => read(key(), {}), save = s => write(key(), s);
const raw = m => typeof m?.content === 'string' ? m.content : m?.content?.text || '';
const clean = t => String(t || '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
const cut = (t, n) => { t = clean(t); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; };
const today = () => new Date().toDateString();

let session = null;      // the game you are in right now
let lastUserAt = 0, seenUsers = 0, lastGameLine = '', afterLeave = 0;

// notice when you send a message (to know whether a game interrupted the conversation)
setInterval(() => {
  const t = T(); if (!t) return;
  const users = t.reduce((n, m) => n + (m.role === 'user'), 0);
  if (users > seenUsers) lastUserAt = Date.now();
  seenUsers = users;
}, 1500);

// what you were talking about just before the game
function snapshot(kind) {
  const t = T() || [], last = t.at(-1), lastUser = [...t].reverse().find(m => m.role === 'user');
  const lastHer = [...t].reverse().find(m => m.role === 'assistant');
  const recent = Date.now() - lastUserAt < 3 * 6e4;
  return {
    kind, at: Date.now(),
    topicUser: lastUser ? cut(raw(lastUser), 140) : '', topicHer: lastHer ? cut(raw(lastHer), 160) : '',
    // you wrote, and left before she could answer / within moments of talking
    abrupt: recent && (last?.role === 'user' || Date.now() - lastUserAt < 45e3)
  };
}

function record(ev) {
  const s = load();
  s.events = (s.events || []).filter(e => Date.now() - e.t < DAY).concat({ ...ev, t: Date.now() }).slice(-30);
  if (ev.kind === 'dance') s.danceEver = (s.danceEver || 0) + 1;
  if (ev.kind === 'karaoke' && ev.done && !ev.shy) s.karaokeEver = (s.karaokeEver || 0) + 1;
  if (ev.kind === 'pool') s.poolEver = (s.poolEver || 0) + 1;
  // V6.12.3: finished matches (the last 20) and your longest run of wins, for the games menu
  if (ev.kind === 'pool' && ev.winner) {
    const m = e => ({ w: e.winner, l: e.level, n: e.you + e.her });
    s.poolLog = (s.poolLog || s.events.slice(0, -1).filter(e => e.kind === 'pool' && e.winner).map(m)).concat(m(ev)).slice(-20);
    let run = 0; for (const x of s.poolLog) { run = x.w === 'you' ? run + 1 : 0; s.poolRun = Math.max(s.poolRun || 0, run); }
  }
  if (ev.kind === 'cards') {
    s.cardsEver = (s.cardsEver || 0) + 1;
    // V6.12.2: rounds won, all time (starts from what today's list still knows)
    const w = s.cardsWon || s.events.slice(0, -1).reduce((o, e) => { if (e.kind === 'cards' && e.winner in o) o[e.winner]++; return o; }, { you: 0, her: 0 });
    if (ev.winner in w) w[ev.winner]++;
    s.cardsWon = w;
    s.cardsLast = { winner: ev.winner, you: ev.you, her: ev.her }; s.cardsBest = Math.max(s.cardsBest || 0, ev.you || 0);
  }
  save(s);
  window.__daily?.event(ev); window.__tips?.did(ev.kind);   // V6.12.3: today's tasks
}

// games start and end: the body gets the "dance" or "game" class while you are in one
new MutationObserver(() => {
  const singing = document.body.classList.contains('kara-on'), inDance = document.body.classList.contains('dance'), inCards = document.body.classList.contains('game'), inPool = document.body.classList.contains('poolgo');
  const kind = inDance ? 'dance' : inCards ? 'cards' : inPool ? 'pool' : singing ? 'karaoke' : null;
  if (!kind && session?.kind === 'karaoke' && document.body.classList.contains('dancepick')) return;   // choosing the next song: still the same evening of singing
  if (kind && !session) { session = snapshot(kind); lastGameLine = ''; }
  if (!kind && session) {
    const s = load(); s.lastReturn = { ...session, back: Date.now(), rounds: session.rounds || [], idx: (T() || []).length }; save(s);
    if (session.abrupt) { const st = load(); st.abruptDays = (st.abruptDays || []).filter(d => Date.now() - d < DAY).concat(Date.now()); save(st); }
    session = null; afterLeave = Date.now();
    if (lastGameLine) push(lastGameLine);
    lastGameLine = '';
  }
}).observe(document.body, { attributes: true, attributeFilter: ['class'] });

// her lines: keep the last one said in a game, and the lines she says as you come back, in the conversation
function inHistory(text) { const t = T() || [], c = clean(text); return t.slice(-6).some(m => m.role === 'assistant' && clean(raw(m)) === c); }
function push(text) {
  const t = T(); if (!t || !clean(text) || inHistory(text)) return;
  t.push({ role: 'assistant', content: text });
  try { window.__betaSaveHistory?.(); } catch { }
}
function hookVoice() {
  const v = window.__voice;
  if (!v?.speak || v.__together) return !!v?.__together;
  const speak = v.speak.bind(v);
  v.speak = (text, o) => {
    try {
      if (session) lastGameLine = text;
      else if (Date.now() - afterLeave < 12e3 && !inHistory(text)) setTimeout(() => push(text), 0);
    } catch { }
    return speak(text, o);
  };
  v.__together = true; return true;
}
(function wait() { if (!hookVoice()) setTimeout(wait, 1000); })();

function dance(d) {
  const ev = { kind: 'dance', title: d.title, diff: d.diff, grade: d.grade, pct: d.pct, best: !!d.best, first: !!d.first, miss: d.miss };
  record(ev);
  if (session) (session.rounds = session.rounds || []).push(ev);
}
function cards(c) {
  const ev = { kind: 'cards', winner: c.winner, you: c.you, her: c.her };
  record(ev);
  if (session) (session.rounds = session.rounds || []).push(ev);
}

function pool(p) {
  const ev = { kind: 'pool', winner: p.winner, you: p.you, her: p.her, level: p.level, early: !!p.early };
  record(ev);
  if (session) (session.rounds = session.rounds || []).push(ev);
}

// V6.13.28 a duet, or one you left in the middle. A whole one brings points and lifts her mood, half after three a day;
// they wait until you are back with her (daily.js).
function karaoke(k) {
  const ev = { kind: 'karaoke', done: !!k.done, shy: !!k.shy, uid: k.uid, title: k.title, by: k.by, n: k.n, lead: k.lead, you: k.you, both: k.both, her: k.her, fav: !!k.fav, first: k.n === 1, part: k.part };
  if (ev.done && !ev.shy) { const n = (load().events || []).filter(e => e.kind === 'karaoke' && e.done && !e.shy && new Date(e.t).toDateString() === today()).length; ev.xp = Math.round((ev.first ? 12 : 8) * (n >= 3 ? .5 : 1)); ev.glad = n >= 3 ? 5 : 10; }
  record(ev);
  if (session) (session.rounds = session.rounds || []).push(ev);
}

// V6.50.0: a moment alone (her-secret.js), played to the end
function us(u) { record({ kind: 'us', done: true, first: !!u.first, xp: u.xp, glad: u.glad }); }

function describe(e) {
  if (e.kind === 'karaoke') {
    const song = `"${cut(e.title, 40)}"${e.by ? ' by ' + cut(e.by, 30) : ''}`; if (e.shy) return e.done ? `were too shy to sing, so you sang ${song} for them alone, the whole song, and they listened` : `were too shy to sing and listened to you sing ${song} alone, but stopped it about ${Math.round((e.part || 0) * 100)}% of the way through`;
    if (!e.done) return `started singing ${song} together but stopped about ${Math.round((e.part || 0) * 100)}% of the way through`;
    return `sang ${song} together as a karaoke duet, the whole song${e.first ? ', the first time you two sang this one' : `, duet number ${e.n} on this song`}${e.lead === 'you' ? '; they took the first verse' : '; you took the first verse'}${e.fav ? '; it is your favourite together' : ''}`;
  }
  if (e.kind === 'pool' && !e.winner) return `were in the middle of a game of 8-ball pool (${e.level}) when they stopped`;
  if (e.kind === 'pool') return `played 8-ball pool (${e.level}): ${e.winner === 'you' ? 'they won' : 'you won'} the match${e.early ? ' because the 8 ball went down too soon' : ''}, matches so far ${e.you}-${e.her} for them`;
  if (e.kind === 'dance') {
    const how = e.pct >= 90 ? 'they danced brilliantly' : e.pct >= 75 ? 'they did really well' : e.pct >= 55 ? 'they did okay' : 'they struggled a lot';
    return `danced to "${cut(e.title, 40)}" on ${e.diff}: ${e.pct}% (${e.grade}), ${how}` +
      (e.first ? ', their first time with this song' : e.best ? ', a new personal best' : '');
  }
  return `played Mind Cards (you hide a card, they guess with yes/no questions): ${e.winner === 'you' ? 'they won' : e.winner === 'her' ? 'you won' : 'a draw'}, ${e.you}-${e.her}`;
}

// one or two lines for the system prompt of her next reply
function prompt(rows) {
  const live = window.__poolOn && window.__poolLive?.(); if (live) return live;   // at the pool table right now
  const s = load(), out = [], now = Date.now();
  const events = (s.events || []).filter(e => now - e.t < DAY && new Date(e.t).toDateString() === today());
  const r = s.lastReturn;
  const fresh = r && now - r.back < FRESH && (rows?.length ?? 0) - r.idx <= 4;
  if (fresh && r.rounds?.length) {
    const what = r.rounds.slice(-3).map(describe).join('; ');
    const game = r.kind === 'pool' ? 'the pool table' : r.kind === 'dance' ? 'the dance floor' : r.kind === 'karaoke' ? 'singing karaoke' : 'a round of Mind Cards';
    const mins = Math.max(1, Math.round((now - r.back) / 6e4));
    const ever = r.kind === 'pool' ? s.poolEver : r.kind === 'dance' ? s.danceEver : r.kind === 'karaoke' ? s.karaokeEver : s.cardsEver;
    const count = events.filter(e => e.kind === r.kind && (r.kind !== 'karaoke' || e.done && !e.shy)).length;
    let line = `You two just came back from ${game} together (${mins < 2 ? 'just now' : mins + ' min ago'}): ${what}.`;
    if (ever && ever <= r.rounds.filter(e => e.kind === r.kind && e.done !== false && !e.shy).length && r.rounds.some(e => !e.shy)) line += ' It was the very first time you did this together.';
    else if (count >= 3) line += ` That makes ${count} times today.`;
    if (r.abrupt) line += ' They jumped into it in the middle of your conversation' + (r.topicUser ? `, right after saying: "${r.topicUser}"` : '') + '.';
    else if (r.topicHer) line += ` Before that you had said: "${r.topicHer}".`;
    line += ' You were there, it is fresh in your mind: let it color this reply the way a person would (a quick reaction, pride, teasing, being out of breath, wanting a rematch, or picking the conversation back up), but answer what they say now. Never recite numbers like a scoreboard.';
    if (r.rounds.some(e => e.kind === 'karaoke')) line += ' There is no score, and the app did not record their voice: talk about the song and the fun you had, never about notes they hit or missed.';
    out.push(line);
  } else if (events.length) {
    const d = events.filter(e => e.kind === 'dance'), p = events.filter(e => e.kind === 'pool'), k = events.filter(e => e.kind === 'karaoke' && e.done && !e.shy), h = events.filter(e => e.kind === 'karaoke' && e.done && e.shy), c = events.filter(e => e.kind === 'cards');
    const parts = [];
    if (d.length) { const best = d.reduce((a, b) => (b.pct > a.pct ? b : a)); parts.push(`danced ${d.length}x (best ${best.pct}% on "${cut(best.title, 30)}")`); }
    if (k.length) parts.push(`sang ${k.length === 1 ? 'a duet' : k.length + ' duets'} (${[...new Set(k.map(e => `"${cut(e.title, 30)}"`))].slice(0, 4).join(', ')})`);
    if (h.length) parts.push(`you sang alone for them while they listened (${[...new Set(h.map(e => `"${cut(e.title, 30)}"`))].slice(0, 4).join(', ')})`);
    if (c.length) parts.push(`Mind Cards ${c.length}x (they won ${c.filter(e => e.winner === 'you').length})`);
    if (p.length) parts.push(`pool ${p.length}x (they won ${p.filter(e => e.winner === 'you').length})`);
    if (parts.length) out.push(`Earlier today together: ${parts.join(', ')}. Part of your shared day; bring it up only if it fits.`);
  }
  const dancesToday = events.filter(e => e.kind === 'dance').length;
  if (dancesToday >= 5) out.push(`You have danced ${dancesToday} times today. Depending on your mood you may be tired of it or want something else.`);
  const alone = window.__us?.prompt?.(); if (alone) out.push(alone);
  const abrupt = (s.abruptDays || []).filter(d => now - d < DAY).length;
  if (abrupt >= 2 && fresh) out.push('They keep running off to a game in the middle of talking. You may notice it, once, lightly.');
  return out.join('\n');
}

window.__together = {
  dance: d => { try { dance(d); } catch (e) { console.warn('together', e); } },
  pool: p => { try { pool(p); } catch (e) { console.warn('together', e); } },
  karaoke: k => { try { karaoke(k); } catch (e) { console.warn('together', e); } },
  us: u => { try { us(u); } catch (e) { console.warn('together', e); } },
  cards: c => { try { cards(c); } catch (e) { console.warn('together', e); } },
  prompt: rows => { try { return prompt(rows); } catch (e) { console.warn('together', e); return ''; } }
};
