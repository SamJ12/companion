// Karaoke: from words with times to a duet. No screen and no sound in here, so every rule can be tested (tests/karaoke.mjs).
//   words [text, from, to]  ->  lines you can read at a glance  ->  verses  ->  who sings what
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const plain = s => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').trim();
export const LEAST = 10;   // fewer words than this is no karaoke
const wide = s => { let n = 0; for (const c of s) n += /[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(c) ? 1.8 : 1; return n; };

// Words are written the way their own language does it: Japanese, Chinese and Thai have no spaces, Arabic and Hebrew run to the left.
export const SOLID = /[\u0e00-\u0eff\u1000-\u109f\u1780-\u17ff\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/;
export const space = (a, b) => a && b && !(SOLID.test(a.at(-1)) && SOLID.test(b[0])) ? ' ' : '';
export const glue = ws => ws.reduce((s, w) => s + space(s, w) + w, '');
export const toLeft = s => (s.match(/[\u0590-\u08ff\ufb1d-\ufefc]/g) || []).length > (s.match(/\p{L}/gu) || []).length / 2;

// What the machine heard, made safe: in order, no overlaps, nothing invented in the silence (Whisper likes to thank its viewers).
export function clean(words, phrases = []) {
  const out = []; let end = -1;
  const sung = (a, b) => !phrases.length || phrases.some(([s, e]) => Math.min(b, e + .35) - Math.max(a, s - .35) > Math.min(.08, (b - a) / 2));
  for (const w of words || []) {
    const text = String(w?.[0] ?? '').replace(/[♪♫*_#\[\]"“”]/g, '').trim(); let a = +w?.[1], b = +w?.[2]; if (!plain(text) || !isFinite(a) || !isFinite(b) || !sung(a, b)) continue;
    a = Math.max(a, end); b = Math.max(b, a + .06); if (b - a > 6) b = a + 6;
    const last = out.at(-1), again = out.slice(-8); if (again.length === 8 && again.every(x => plain(x.t) === plain(text) && x.b - x.a < .12)) continue;   // stuck on one word
    if (last && last.b > a) last.b = a; out.push({ t: text, a, b }); end = a + .05;
  }
  return out;
}

// Breaks a run of things where it reads and breathes best: the cheapest way through all places to break.
function cut(n, cost, most) {
  const best = [0], from = [0];
  for (let j = 1; j <= n; j++) { best[j] = Infinity; for (let i = Math.max(0, j - most); i < j; i++) { const c = best[i] + cost(i, j); if (c < best[j]) { best[j] = c; from[j] = i; } } }
  const out = []; for (let j = n; j > 0; j = from[j]) out.unshift([from[j], j]); return out;
}

export function lines(words, room = 27) {
  if (!words.length) return [];
  const len = words.map(w => wide(w.t) + 1), sum = [0]; for (const l of len) sum.push(sum.at(-1) + l);
  const cost = (i, j) => {
    const L = sum[j] - sum[i] - 1, next = words[j], last = words[j - 1]; let c = 1.6 + ((L - room * .78) / (room * .5)) ** 2 + (L > room * 1.35 && j - i > 1 ? (L - room * 1.35) * 1.5 : 0);
    for (let k = i + 1; k < j; k++) { const g = words[k].a - words[k - 1].b; if (g > .45) c += Math.min(9, g * 7); if (toLeft(words[k].t) !== toLeft(words[k - 1].t)) c += 6; }   // no silence inside a line
    if (next) { const g = next.a - last.b; c -= Math.min(2.2, g * 3.2); if (/[.,!?;:…]$/.test(last.t)) c -= 1; if (/^\p{Lu}/u.test(next.t) && !/^I('|$)/.test(next.t)) c -= .9; if (/^(a|an|the|to|of|my|your|in|on|and|i|der|die|das|und|le|la|el|de)$/i.test(last.t)) c += 1.3; }
    return c;
  };
  return cut(words.length, cost, 14).map(([i, j]) => ({ words: words.slice(i, j).map(w => ({ ...w })), a: words[i].a, b: words[j - 1].b, text: glue(words.slice(i, j).map(w => w.t)) }));
}

export function verses(ls) {
  if (!ls.length) return [];
  const cost = (i, j) => { const d = ls[j - 1].b - ls[i].a, n = j - i, g = ls[j] ? ls[j].a - ls[j - 1].b : 0; let c = 1 + ((d - 9.5) / 5) ** 2 + (n < 2 ? 1.4 : 0) + (n > 4 ? (n - 4) * 1.6 : 0) - Math.min(3, g * 1.8); for (let k = i + 1; k < j; k++) c += Math.max(0, ls[k].a - ls[k - 1].b - 1.4) * 2; if (g < .12 && ls[j]) c += .8; return c; };
  return cut(ls.length, cost, 7).map(([i, j]) => ({ from: i, to: j, a: ls[i].a, b: ls[j - 1].b, text: ls.slice(i, j).map(l => l.text).join(' ') }));
}

export function alike(a, b) {   // how much of the shorter one is in the other: a chorus comes back almost word for word
  const A = plain(a).split(/\s+/).filter(Boolean), B = plain(b).split(/\s+/).filter(Boolean); if (Math.min(A.length, B.length) < 4) return 0;
  const pairs = x => { const m = new Map(); for (let i = 0; i < x.length - 1; i++) { const k = x[i] + ' ' + x[i + 1]; m.set(k, (m.get(k) || 0) + 1); } return m; }, p = pairs(A), q = pairs(B); let same = 0; for (const [k, n] of p) same += Math.min(n, q.get(k) || 0);
  return same / (Math.min(A.length, B.length) - 1);
}

// Verses go back and forth, what comes back (the chorus) you sing together, and you always end together.
export function turns(vs, first = 'her') {
  const n = vs.length, who = Array(n).fill(''), other = w => w === 'her' ? 'you' : 'her'; if (n === 1) return ['both'];
  if (n > 2) {
    const often = vs.map((v, i) => Math.max(...vs.map((w, k) => k === i ? 0 : alike(v.text, w.text)))), max = Math.floor(n * .4); let used = 0;
    for (const i of often.map((s, i) => [s, i]).filter(([s, i]) => s > .6 && i > 0).sort((a, b) => b[1] - a[1]).map(x => x[1])) if (used < max && who[i + 1] !== 'both') { who[i] = 'both'; used++; }
    if (who[n - 1] !== 'both') { who[n - 1] = 'both'; if (who[n - 2] === 'both') who[n - 2] = ''; }
  }
  let next = first; for (let i = 0; i < n; i++) if (!who[i]) { who[i] = next; next = other(next); }
  if (n > 2 && !who.includes(other(first))) who[n - 1] = other(first);   // nobody is left out
  return who;
}

// New words for a line somebody corrected. Same number of words: every word keeps its time. Otherwise the words that are still
// there keep theirs, and the new ones share the time in between, by length.
export function reword(line, text) {
  const t = text.replace(/\s+/g, ' ').trim().split(' ').flatMap(w => SOLID.test(w) ? [...w] : [w]).filter(Boolean).slice(0, 40), old = line.words, n = t.length, m = old.length; if (!n) return line;
  if (n === m) return { ...line, text: glue(t), words: old.map((w, i) => ({ ...w, t: t[i] })) };
  const A = t.map(plain), B = old.map(w => plain(w.t)), L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] && A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const at = Array(n).fill(-1); for (let i = 0, j = 0; i < n && j < m;) if (A[i] && A[i] === B[j]) at[i++] = j++; else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  const out = []; let i = 0;
  while (i < n) {
    if (at[i] >= 0) { out.push({ ...old[at[i]], t: t[i] }); i++; continue; }
    let z = i; while (z < n && at[z] < 0) z++; let a = out.length ? out.at(-1).b : line.a; const b = z < n ? old[at[z]].a : line.b;
    if (b - a < (z - i) * .12) { if (out.length) { out.pop(); at[--i] = -1; continue; } if (z < n) { at[z] = -1; continue; } }   // no room for them: the word next to them shares its time
    const sum = t.slice(i, z).reduce((s, w) => s + wide(w) + 1, 0), d = b - a; for (; i < z; i++) { const e = i === z - 1 ? b : a + d * (wide(t[i]) + 1) / sum; out.push({ t: t[i], a, b: e }); a = e; }
  }
  return { ...line, text: glue(t), words: out };
}

// Where the singing ends. Two words left over at the end are no verse, and the music needs room to say goodbye: the last lines
// go until about `room` seconds of music are left, and no lonely line of a verse that was cut stays behind.
export function finale(ls, dur, room = 8) {
  let n = ls.length; const few = 6, count = (a, b) => ls.slice(a, b).reduce((s, l) => s + l.words.length, 0);
  for (let i = n - 1; i > Math.max(few, n - 3); i--) if (ls[i].a - ls[i - 1].b > 1 && count(i, n) < 6) { n = i; break; }
  if (dur) { const vs = verses(ls), last = ls[n - 1].b; while (n > few && dur - ls[n - 1].b < room && last - ls[n - 2].b < 18) n--; const v = vs.find(v => v.from < n && v.to > n); if (v && n - v.from < 2 && v.from >= few) n = v.from; }
  return ls.slice(0, n);
}

// The whole duet. `own`: what the user changed, { lines: { [i]: text }, who: { [verse]: 'her' | 'you' | 'both' } }
export function duet(rec, { first = 'her', own = {} } = {}) {
  const words = clean(rec.words, rec.phrases); if (words.length < LEAST) return null;
  const raw = finale(lines(words), rec.dur), ls = raw.map((l, i) => own.lines?.[i] ? reword(l, own.lines[i]) : l), vs = verses(ls);
  // "Correct lyrics" (own.auto) changes words only: who sings what is still worked out from what was heard
  const who = turns(own.auto ? verses(raw.map((l, i) => own.lines?.[i] && own.lines[i] !== own.auto[i] ? ls[i] : l)) : vs, first);
  const parts = vs.map((v, i) => ({ ...v, who: own.who?.[i] || who[i] })); ls.forEach((l, i) => { l.v = parts.findIndex(p => i >= p.from && i < p.to); l.who = parts[l.v].who; });
  // her voice comes and goes in the breath between two verses, never inside a word
  parts.forEach((p, i) => { const q = parts[i - 1], g = q ? p.a - q.b : 9; p.on = q ? p.a - Math.min(.3, Math.max(.02, g / 2)) : 0; if (q) q.off = p.on; }); parts.at(-1).off = Math.max(rec.dur || 0, parts.at(-1).b + 1);
  return { lines: ls, parts, a: ls[0].a, b: ls.at(-1).b, dur: rec.dur };
}
export const partAt = (D, t) => { let i = 0; while (i < D.parts.length - 1 && t >= D.parts[i + 1].on) i++; return i; };
// the line you should be reading: the next one appears early enough to breathe in
export const lineAt = (D, t) => { let i = 0; while (i < D.lines.length - 1) { const n = D.lines[i + 1], l = D.lines[i], early = clamp((n.a - l.b) * .6, .06, .9); if (t < n.a - early) break; i++; } return i; };
// count-in: 3, 2, 1 before you come in, in the song's own beat if there is time for it
export function countIn(D, i, bpm = 100) {
  const p = D.parts[i], q = D.parts[i - 1]; if (!p || p.who === 'her' || q && q.who !== 'her') return null; let beat = 60 / clamp(bpm, 60, 200); while (beat < .5) beat *= 2;
  const from = q ? Math.max(q.a, q.b - 1.2) : 0, room = p.a - from, step = Math.min(beat, room / 3.2); return step < .28 ? null : { at: [p.a - 3 * step, p.a - 2 * step, p.a - step], end: p.a };
}
