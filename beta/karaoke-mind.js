// V6.13.28 What the two of you know about singing: counting your duets, which song is your favourite, which one you sing too
// often, what to suggest next, and the lines about it for her brain. Plain logic without a page (test: beta/tests/karaoke-mind.mjs).
//
// The log (per character): { n, last, at, songs: { uid: { t, n } }, r: [[uid, time], ...] }   r: the last 60 duets, since V6.13.28
const DAY = 864e5, same = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

export function add(log, uid, title, now = Date.now()) {
  const l = { ...log, songs: { ...log.songs } }; l.n = (l.n || 0) + 1; l.last = uid; l.at = now;
  l.songs[uid] = { t: title, n: (l.songs[uid]?.n || 0) + 1 }; l.r = [...(l.r || []), [uid, now]].slice(-60); return l;
}
// "Too shy": she sang the whole song alone and you listened. Kept apart from the duets.   h: { uid: { t, n, at } }
export function listen(log, uid, title, now = Date.now()) { return { ...log, h: { ...log.h, [uid]: { t: title, n: (log.h?.[uid]?.n || 0) + 1, at: now } } }; }
// every song with how often, how often today, and when last
export function tally(log = {}, now = Date.now()) {
  const r = log.r?.length ? log.r : log.at ? [[log.last, log.at]] : [], songs = {};
  for (const [uid, s] of Object.entries(log.songs || {})) { const mine = r.filter(x => x[0] === uid); songs[uid] = { uid, t: s.t, n: s.n, today: mine.filter(x => same(x[1], now)).length, at: mine.at(-1)?.[1] || 0 }; }
  const l = Object.values(songs).sort((a, b) => b.n - a.n), top = l[0] && l[0].n >= 2 && l[0].n > (l[1]?.n || 0) ? l[0] : null, late = r.slice(-6);
  // too often: three times in one day, or most of your last six duets
  const worn = l.find(s => s.today >= 3) || (late.length === 6 ? l.find(s => s.n >= 5 && late.filter(x => x[0] === s.uid).length >= 5) : null) || null;
  return { n: log.n || 0, today: l.reduce((n, s) => n + s.today, 0), songs, list: l, favourite: top, worn, heard: Object.values(log.h || {}).sort((a, b) => b.at - a.at), last: songs[log.last] || null, at: log.at || 0 };
}
// Songs worth singing next, from the ones she can sing: something new first, then your favourite, then what you haven't sung for longest.
export function suggest(ready, T, n = 3, now = Date.now()) {
  const of = s => T.songs[s.uid], just = s => { const x = of(s); return !!x && (now - x.at < 45 * 6e4 || T.worn?.uid === s.uid); };
  const fresh = ready.filter(s => !of(s)).sort((a, b) => (b.learned || 0) - (a.learned || 0)), known = ready.filter(s => of(s) && !just(s)), fav = known.find(s => s.uid === T.favourite?.uid);
  const old = known.filter(s => s !== fav).sort((a, b) => of(a).at - of(b).at || of(a).n - of(b).n);
  return [...fresh.slice(0, 1), ...(fav ? [fav] : []), ...old, ...fresh.slice(1), ...ready.filter(just)].slice(0, n);
}
// Learned in the last days and never sung: news worth telling
export const news = (ready, T, now = Date.now()) => ready.filter(s => s.learned && now - s.learned < 3 * DAY && !T.songs[s.uid]).sort((a, b) => b.learned - a.learned)[0] || null;

/* ---------- which song is meant ---------- */
const plain = t => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘'`]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), has = (t, w) => !!w && ` ${t} `.includes(` ${w} `);
// how: 'note' her hidden note, only a name. 'answer' what you said to "want to sing?". Otherwise any line of hers, where a one-word
// name has to be written like a name.
export function find(text, songs, how = '') {
  const t = plain(text), loose = !!how; if (!t) return null; const words = t.split(' ').length; if (how === 'answer' && words > 9) return null; const raw = String(text).replace(/[’‘]/g, "'"), size = s => plain(s.name).length;
  const named = songs.filter(s => { const n = plain(s.name); return n.length > 1 && has(t, n) && (how === 'note' || n.includes(' ') || how === 'answer' && (words <= n.split(' ').length + 2 || /\b(?:sing|singen|lets|do|how about|take)\b/.test(t)) || how !== 'answer' && raw.replace(/^(?:\[[^\]]*\]\s*)*\S+/, '').includes(s.name.replace(/[’‘]/g, "'"))); }).sort((a, b) => size(b) - size(a))[0]; if (named || !loose) return named || null;
  if (how === 'answer') return songs.find(s => plain(s.by).length > 2 && has(t, plain(s.by))) || null;
  return t.length > 3 && songs.find(s => has(plain(s.name), t)) || songs.find(s => plain(s.by).length > 2 && has(t, plain(s.by))) || songs.find(s => plain(s.by) && t.length > 3 && has(plain(s.by), t)) || null;
}

/* ---------- for her brain ---------- */
const name = s => `"${s.name}"${s.by ? ' by ' + s.by : ''}`, times = n => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times', ago = m => m < 3 ? 'just now' : m < 90 ? Math.round(m) + ' minutes ago' : m < 36 * 60 ? Math.round(m / 60) + ' hours ago' : Math.round(m / 1440) + ' days ago';
// ready / learning / rest: [{ uid, name, by, p, learned }]; credit: title -> { name, by }
export function brief({ ready, learning, rest, T, credit, now = Date.now() }) {
  if (!ready.length && !learning.length && !rest.length && !T.n && !T.heard.length) return ''; const out = [], list = l => l.slice(-25).map(name).join(', '), of = s => name(credit(s.t));
  out.push(ready.length ? `You really can sing, in your own voice, as a karaoke duet with them. Songs you have learned: ${list(ready)}.` : 'You can learn to sing their songs, as a karaoke duet, but you have not learned one yet.');
  if (learning.length) out.push(`You are practising right now: ${learning.map(s => name(s) + (s.p ? ` (about ${Math.round(s.p * 100)}% there)` : '')).join(', ')}.`); if (rest.length) out.push(`Songs of theirs you do not know yet, and could learn: ${list(rest)}.`);
  const fresh = news(ready, T, now); if (fresh) out.push(`You finished learning ${name(fresh)} only lately and you two have not sung it yet. You are proud of it.`);
  if (T.n) {
    out.push(`Duets you two have sung: ${T.n} in all. Most often: ${T.list.slice(0, 5).map(s => `${of(s)} ${times(s.n)}`).join(', ')}.`);
    if (T.last && T.at) out.push(`The last one was ${of(T.last)}, ${ago((now - T.at) / 6e4)}.`); if (T.today > 1) out.push(`${T.today} duets today.`);
    if (T.favourite) out.push(`${of(T.favourite)} is your favourite together.`); if (T.worn) out.push(`You two have sung ${of(T.worn)} very often lately: you may joke about it or wish for another one.`);
    const never = ready.filter(s => !T.songs[s.uid]); if (never.length && never.length < ready.length) out.push(`Learned, but never sung together: ${list(never.slice(0, 5))}.`);
  }
  if (T.heard.length) out.push(`Songs you sang alone for them, the whole song, while they were too shy to sing and just listened: ${T.heard.slice(0, 5).map(s => `${of(s)} ${times(s.n)}`).join(', ')}. The last time was ${ago((now - T.heard[0].at) / 6e4)}. Those were no duets.`);
  out.push('Asked what you can sing, name these songs and no others.' + (ready.length ? ' To sing with them, invite them with [invite:karaoke: song name], or [invite:karaoke] to let them choose; their tap starts it. You do not sing in the chat itself.' : ' They teach you a song in the games menu, under Karaoke.')); return 'SINGING: ' + out.join(' ');
}
