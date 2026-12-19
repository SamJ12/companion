// V6.8.0 Eye Talk: she speaks with her eyes too.
//
// Every spoken line gets a vibe (warm, playful, curious, thinking, excited, tender, sad, shy, serious, surprised).
// The vibe sets a resting eye/brow shape for the line, how strong the brow flashes on stressed words are, where she
// looks (keeps eye contact, glances up to think, looks down when sad, peeks away when shy, a sideways tease), and how
// the line lands (an eye smile, brows held up after a question waiting for the answer, a slow soft blink).
// Stressed words come from the text and are fired on the voice's own beat when one is close, so the brows move with
// the syllable you hear. Blinks fall into the pauses between phrases, like people blink.
//
// Output is a set of the face controls performance.js already drives on any model it can (inner/outer brow, brow
// down, cheek, narrow, wide, blink, lookX/lookY), so this works on every character that has those controls.

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const bell = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
const KEYS = ['inner', 'outer', 'down', 'cheek', 'narrow', 'wide', 'blink', 'lookX', 'lookY'];

// look: contact (steady eye contact, no random glances), normal, up (thinking), down (sad), shy, side (tease)
export const PRESETS = {
  neutral:  { base: {},                                   flash: { outer: .2, inner: .06 },             end: {},                                    look: 'normal' },
  warm:     { base: { cheek: .16, outer: .06 },           flash: { outer: .22, inner: .08 },            end: { cheek: .3 },                         look: 'contact' },
  playful:  { base: { cheek: .2, narrow: .14 },           flash: { outer: .3 },                         end: { cheek: .34, narrow: .12 },           look: 'side' },
  curious:  { base: { outer: .14, inner: .12 },           flash: { outer: .22, inner: .1 },             end: { outer: .42, inner: .26, wide: .14 }, look: 'contact', hold: 1.5 },
  thinking: { base: { inner: .12, narrow: .1 },           flash: { outer: .14 },                        end: {},                                    look: 'up' },
  excited:  { base: { wide: .22, outer: .22 },            flash: { outer: .38, inner: .18, wide: .1 },  end: { cheek: .3 },                         look: 'contact', calm: .5 },
  tender:   { base: { cheek: .2, inner: .12, narrow: .1 },flash: { inner: .12 },                        end: { cheek: .22 },                        look: 'contact', slow: 1 },
  sad:      { base: { inner: .42, down: .04 },            flash: { inner: .18 },                        end: {},                                    look: 'down', slow: 1 },
  shy:      { base: { inner: .16, cheek: .14 },           flash: { inner: .1 },                         end: { cheek: .2 },                         look: 'shy' },
  serious:  { base: { down: .24, narrow: .16 },           flash: { down: .22, narrow: .08 },            end: {},                                    look: 'contact' },
  surprised:{ base: { wide: .36, outer: .34, inner: .22 },flash: { outer: .25, wide: .12 },             end: {},                                    look: 'contact' },
};

const STOP = new Set('the a an and or but so to of in on at for with is it its it’s i you me my your we our be am are was were this that just do did not no yes oh ok okay well'.split(' '));
const INTENS = /^(so|really|very|totally|super|absolutely|never|always|completely|seriously|such|way|too)$/i;
const RX = {
  tender: /\b(love|loved|lovely|miss(?:ed)? you|adore|proud of you|glad you|happy you|care about|sweetheart|darling|my favou?rite|means a lot|thank you)\b|❤|🥰|😘/i,
  excited: /!!|\b(amazing|wow|omg|awesome|incredible|so cool|let'?s go|yay|can'?t wait|perfect|brilliant)\b|🎉|🤩/i,
  surprised: /^\W*(wait|what|no way|whoa|oh!|seriously\?|really\?)|\bno way\b|😮|😲/i,
  thinking: /^\W*(hmm+|well|i think|i guess|maybe|honestly|actually|let me think|i wonder|you know)\b|\b(i wonder|not sure|kind of|sort of)\b/i,
  playful: /\b(you wish|is that so|oh really|admit it|cute|silly|bet you|caught you|tease|sneaky|nice try|maybe i will|hehe|haha)\b|😏|😜|;\)|\*wink/i,
  sad: /\b(sorry|sad|hurts?|lonely|wish i could|that'?s hard|i'?m here for you|it'?s okay|that sucks|i miss)\b|😢|😔/i,
  serious: /\b(listen|seriously|promise me|important|i mean it|be careful|don'?t|never)\b/i,
};

export function vibe(text, emotion = 'neutral') {
  const t = String(text || '');
  const q = /\?\s*["'”)]*\s*$/.test(t);
  if (emotion === 'surprised' || RX.surprised.test(t)) return 'surprised';
  if (emotion === 'sad') return RX.tender.test(t) ? 'tender' : 'sad';
  if (emotion === 'angry') return 'serious';
  if (emotion === 'shy') return 'shy';
  if (emotion === 'tired') return 'thinking';
  if (RX.tender.test(t)) return 'tender';
  if (RX.excited.test(t)) return 'excited';
  if (RX.sad.test(t)) return 'sad';
  if (RX.playful.test(t)) return 'playful';
  if (RX.thinking.test(t)) return 'thinking';
  if (q) return 'curious';
  if (RX.serious.test(t) && !/!/.test(t)) return 'serious';
  if (emotion === 'happy' || emotion === 'relaxed') return 'warm';
  return 'neutral';
}

// Where each word lands in time: letters take time, punctuation is a pause.
export function timeline(text, dur) {
  const clean = String(text || '').replace(/\[[^\]]*\]/g, ' ').replace(/[\u2045][^\u2046]*[\u2046]/g, ' ');
  const words = [], pauses = [];
  let w = 0;
  const re = /([\p{L}\p{N}'’*]+)|([,;:]|\.{3}|…|[.!?]+|\s+-\s+|—)/gu;
  let m;
  while ((m = re.exec(clean))) {
    if (m[1]) { words.push({ raw: m[1], at: w, len: m[1].length }); w += m[1].length + 1; }
    else {
      const p = m[2].trim(), big = /[.!?]/.test(p) && !/\.{3}|…/.test(p), dots = /\.{3}|…/.test(p);
      const k = big ? 7 : dots ? 9 : 4;
      pauses.push({ at: w, kind: big ? 'stop' : dots ? 'dots' : 'comma', q: p.includes('?'), bang: p.includes('!') });
      w += k;
    }
  }
  const scale = w > 0 ? dur / w : 0;
  for (const x of words) { x.t = x.at * scale; x.d = x.len * scale; }
  for (const p of pauses) p.t = p.at * scale;
  return { words, pauses, total: w };
}

// Which words carry the stress.
export function stresses(tl, dur) {
  const { words, pauses } = tl;
  const scored = words.map((x, i) => {
    const bare = x.raw.replace(/[*'’]/g, '');
    let s = 0;
    if (bare.length > 1 && bare === bare.toUpperCase() && /[A-Z]/.test(bare)) s += 3;
    if (/^\*.+\*$/.test(x.raw)) s += 3;
    if (i > 0 && INTENS.test(words[i - 1].raw)) s += 2;
    if (INTENS.test(bare)) s += 1;
    const next = pauses.find(p => p.at >= x.at + x.len && p.at <= x.at + x.len + 1);
    if (next?.bang) s += 2;
    if (bare.length >= 7) s += .5;
    if (STOP.has(bare.toLowerCase())) s -= 1.5;
    return { t: x.t + Math.min(.12, x.d * .35), s };
  });
  // first content word of each sentence gets a little natural weight
  let fresh = true;
  words.forEach((x, i) => {
    const bare = x.raw.replace(/[*'’]/g, '').toLowerCase();
    if (fresh && bare.length > 3 && !STOP.has(bare)) { scored[i].s += 1; fresh = false; }
    if (pauses.some(p => p.kind === 'stop' && p.at === x.at + x.len + 1)) fresh = true;
  });
  const pick = scored.filter(x => x.s >= 1).sort((a, b) => b.s - a.s);
  const max = Math.max(1, Math.round(dur / 1.1)), out = [];
  for (const x of pick) {
    if (out.length >= max) break;
    if (x.s < 2 && out.length >= Math.max(1, Math.round(dur / 2))) continue;
    if (out.every(o => Math.abs(o.t - x.t) > .6)) out.push(x);
  }
  return out.sort((a, b) => a.t - b.t).map(x => ({ t: x.t, amt: clamp(.6 + .15 * x.s, .6, 1.25), fired: null, seen: null }));
}

const states = new WeakMap();
const st = a => { let s = states.get(a); if (!s) { s = { line: null, after: null, v: {}, lastBlink: -9 }; states.set(a, s); } return s; };
const flashCurve = x => x < 0 ? 0 : x < .09 ? smooth(x / .09) : x < .21 ? 1 : Math.exp(-(x - .21) / .2);

export function begin(a, text, dur) {
  if (!a || !text) return;
  const s = st(a);
  dur = Number.isFinite(dur) && dur > .2 ? dur : Math.max(1, String(text).length * .065);
  const name = vibe(text, a.emotion);
  const tl = timeline(text, dur);
  s.line = {
    text, dur, name, p: PRESETS[name], start: a.t, t: 0, fed: false,
    q: /\?\s*["'”)]*\s*$/.test(String(text)), dir: Math.random() < .5 ? -1 : 1,
    beats: stresses(tl, dur), pauses: tl.pauses.filter(p => p.t > .3 && p.t < dur - .15), blinks: 0,
    sideAt: (() => { const d = tl.pauses.find(p => p.kind === 'dots' || p.kind === 'comma'); return d ? d.t : dur * .45; })(),
  };
  s.after = null;
}
export function time(a, t) { const s = a && states.get(a); if (s?.line) { s.line.t = Math.max(0, t); s.line.fed = true; } }
export function end(a) {
  const s = a && states.get(a); if (!s?.line) return;
  const L = s.line; s.line = null;
  s.after = { name: L.name, p: L.p, q: L.q, at: a.t };
}
export function current(a) { const s = a && states.get(a); return s?.line ? { vibe: s.line.name, t: s.line.t, dur: s.line.dur, beats: s.line.beats.length } : s?.after ? { vibe: s.after.name, after: a.t - s.after.at } : null; }

function lookFor(L, t) {
  const p = L.p, dur = L.dur, o = { lookX: 0, lookY: 0 };
  const win = (a, b, inn = .25, out = .3) => smooth((t - a) / inn) * (1 - smooth((t - b) / out));
  if (p.look === 'up') { const e = Math.min(1.5, dur * .38); const k = win(.05, e); o.lookX = .22 * L.dir * k; o.lookY = .15 * k; }
  else if (p.look === 'down') { const k = win(.1, dur * .55) * .9 + .1; o.lookY = -.12 * k; o.lookX = .05 * L.dir * k; }
  else if (p.look === 'shy') { const k = win(.0, Math.min(1.2, dur * .4)); o.lookX = .15 * L.dir * k; o.lookY = -.14 * k; }
  else if (p.look === 'side') { const k = win(L.sideAt, L.sideAt + .6, .18, .35); o.lookX = .2 * L.dir * k; o.lookY = .03 * k; }
  return o;
}

// The overlay for this frame. performance.js adds it to the face it already animates.
export function overlay(a, dt) {
  const s = states.get(a); if (!s) return null;
  const out = {}; for (const k of KEYS) out[k] = 0;
  const L = s.line;
  if (L) {
    if (!L.fed) L.t = a.t - L.start;
    const t = L.t;
    if (t > L.dur + 4) { end(a); return overlay(a, dt); }
    // her emotion can change right as the line starts
    if (t < .35 && L.emo !== a.emotion) { L.emo = a.emotion; const n = vibe(L.text, a.emotion); if (n !== L.name) { L.name = n; L.p = PRESETS[n]; } }
    const p = L.p, on = smooth(t / .35);
    for (const [k, v] of Object.entries(p.base)) out[k] += v * on;
    // stressed words: fire on the voice's beat if one comes near the word, else on the word's time
    const sfx = a.sfx, beat = sfx?.on ? sfx.lastBeat : null;
    for (const b of L.beats) {
      if (b.fired == null) {
        if (t >= b.t - .22 && beat != null) { if (b.seen == null) b.seen = beat; else if (beat !== b.seen) b.fired = t; }
        if (b.fired == null && t >= b.t + (beat != null ? .2 : 0)) b.fired = t;
      }
      if (b.fired != null) {
        const f = flashCurve(t - b.fired) * b.amt;
        for (const [k, v] of Object.entries(p.flash)) out[k] += v * f;
      }
    }
    // a question lifts the brows over its last words
    if (L.q) { const k = smooth((t - L.dur * .62) / Math.max(.25, L.dur * .3)); for (const [kk, v] of Object.entries(PRESETS.curious.end)) out[kk] += v * k * .7; }
    // blinks fall into the pauses
    for (const ps of L.pauses) {
      if (ps.done || t < ps.t) continue;
      ps.done = true;
      if (ps.kind === 'comma' && (p.calm || Math.random() < .5)) continue;
      if (a.t - s.lastBlink > 1.1) { s.lastBlink = a.t; if (p.slow) ps.slow = a.t; else a.blinkT = 0; }
    }
    for (const ps of L.pauses) if (ps.slow) out.blink += .85 * bell(a.t - ps.slow, .28, .17);
    const lk = lookFor(L, t); out.lookX += lk.lookX; out.lookY += lk.lookY;
    if (p.look === 'contact' && sfx) sfx.glanceT = Math.max(sfx.glanceT || 0, performance.now() / 1e3 + .5);
  }
  const A = s.after;
  if (A) {
    const t = a.t - A.at, hold = A.q ? (PRESETS.curious.hold) : (A.p.hold || .7);
    const fade = 1 - smooth((t - hold) / .6);
    if (fade <= 0) s.after = null;
    else {
      for (const [k, v] of Object.entries(A.p.base)) out[k] += v * fade * .6;
      const land = smooth(t / .3) * fade;
      for (const [k, v] of Object.entries(A.q ? PRESETS.curious.end : A.p.end)) out[k] += v * land;
      if (A.p.slow && !A.q) out.blink += .9 * bell(t, .45, .2);
      else if (!A.q && t > .15 && !A.blinked && a.t - s.lastBlink > .8) { A.blinked = true; s.lastBlink = a.t; a.blinkT = 0; }
    }
  }
  for (const k of KEYS) if (k !== 'lookX' && k !== 'lookY') out[k] = clamp(out[k]);
  return out;
}
