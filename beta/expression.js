// V6.4 Expression layer: sits between the AI brain and the voice, independent of both providers.
//
//  brain reply  "[very happy] [laughs] Okay, that is AMAZING. [thoughtful] Hmm… I kind of saw it coming."
//    pre()      turns every expressive tag into an internal marker, leaving only the 8 face tags for the parser
//    lines()    one Expression per spoken line: what is said (text) and how (feeling, intensity, delivery,
//               pace, sound events with their exact position, stressed words, the pause before the line)
//    adapters   translate one Expression into what each voice can actually perform (native tags, style
//               instructions, speed settings) and degrade to the closest thing when a voice can't.
//
// Nothing here is ever spoken: markers and tags only reach a voice through an adapter that knows them.

export const FACES = ['neutral', 'happy', 'angry', 'sad', 'surprised', 'relaxed', 'shy', 'tired'];
const OPEN = '\u2045', CLOSE = '\u2046';
const mark = (k, v) => OPEN + k + ':' + v + CLOSE;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const round = x => Math.round(x * 100) / 100;

// feeling -> [face, usual intensity]
const FEEL = {
  neutral: ['neutral', .3], calm: ['relaxed', .35], relaxed: ['relaxed', .35], content: ['relaxed', .4], peaceful: ['relaxed', .4],
  happy: ['happy', .6], cheerful: ['happy', .6], glad: ['happy', .55], joyful: ['happy', .8], joy: ['happy', .7], fun: ['happy', .6],
  excited: ['happy', .85], thrilled: ['happy', .95], delighted: ['happy', .8], amused: ['happy', .55], playful: ['happy', .55],
  teasing: ['happy', .5], mischievous: ['happy', .55], cheeky: ['happy', .5], flirty: ['happy', .5], affectionate: ['happy', .5],
  loving: ['happy', .55], warm: ['relaxed', .45], tender: ['relaxed', .45], proud: ['happy', .6], relieved: ['relaxed', .55],
  grateful: ['happy', .5], hopeful: ['happy', .45],
  curious: ['neutral', .45], interested: ['neutral', .4], intrigued: ['neutral', .5], thoughtful: ['neutral', .4],
  pensive: ['neutral', .4], serious: ['neutral', .5], confused: ['surprised', .45], skeptical: ['neutral', .45], unsure: ['shy', .4],
  surprised: ['surprised', .65], shocked: ['surprised', .9], amazed: ['surprised', .75], astonished: ['surprised', .85],
  nervous: ['shy', .55], anxious: ['shy', .6], embarrassed: ['shy', .65], shy: ['shy', .55], flustered: ['shy', .7], awkward: ['shy', .5],
  sad: ['sad', .6], sorrow: ['sad', .7], hurt: ['sad', .65], disappointed: ['sad', .5], lonely: ['sad', .55], worried: ['sad', .5],
  sympathetic: ['sad', .4], defeated: ['sad', .7], scared: ['surprised', .7], afraid: ['surprised', .7],
  frustrated: ['angry', .5], annoyed: ['angry', .45], irritated: ['angry', .5], angry: ['angry', .7], anger: ['angry', .7], furious: ['angry', .95],
  tired: ['tired', .55], sleepy: ['tired', .55], exhausted: ['tired', .85], bored: ['tired', .45],
};
// names the brain may use for the same feeling
const SAME = { joy: 'happy', fun: 'happy', sorrow: 'sad', anger: 'angry', relaxed: 'calm', shy: 'shy', blushes: 'embarrassed', blushing: 'embarrassed' };
const STRONG = new Set(['very', 'really', 'so', 'super', 'extremely', 'totally', 'deeply', 'incredibly', 'truly', 'quite', 'genuinely', 'utterly']);
const SUBTLE = new Set(['slightly', 'bit', 'little', 'kinda', 'somewhat', 'mildly', 'faintly', 'barely', 'kind', 'sort', 'mostly']);
const DELIVERY = {
  whisper: ['whispers', 'whispering', 'whisper', 'whispered', 'under breath', 'under her breath', 'under his breath', 'under my breath'],
  soft: ['softly', 'soft', 'quietly', 'quiet', 'gently', 'gentle', 'tenderly', 'murmurs', 'murmuring', 'soothingly'],
  loud: ['shouts', 'shouting', 'shout', 'yells', 'yelling', 'loudly', 'loud'],
  laughing: ['laughing', 'through laughter', 'giggling', 'while laughing'],
  tearful: ['tearful', 'tearfully', 'crying', 'teary', 'choked up', 'voice breaking', 'cries'],
  dry: ['deadpan', 'sarcastic', 'sarcastically', 'dryly', 'flatly', 'dry'],
  hesitant: ['hesitant', 'hesitantly', 'hesitates', 'hesitating', 'uncertain', 'uncertainly'],
};
const PACE = { slow: ['slowly', 'slow', 'drawn out', 'drawling'], fast: ['quickly', 'fast', 'rushed', 'rapidly', 'speeding up'] };
const EVENT = {
  laugh: ['laughs', 'laugh', 'laughter', 'bursts out laughing', 'laughs softly', 'little laugh', 'short laugh'],
  chuckle: ['chuckles', 'chuckle', 'soft chuckle', 'snickers', 'snicker', 'chuckling'],
  giggle: ['giggles', 'giggle'],
  sigh: ['sighs', 'sigh', 'sighing', 'deep sigh', 'soft sigh', 'small sigh'],
  breath: ['breath', 'breathes', 'inhales', 'exhales', 'deep breath', 'breathing', 'takes a breath', 'breathes in', 'breathes out'],
  gasp: ['gasps', 'gasp'],
  pause: ['pause', 'pauses', 'beat', 'short pause', 'brief pause'],
  longpause: ['long pause', 'long beat', 'silence', 'longer pause'],
  sniff: ['sniffles', 'sniff', 'sniffs', 'sniffling'],
  sob: ['sobs', 'sob', 'sobbing'],
  groan: ['groans', 'groan'],
  yawn: ['yawns', 'yawn', 'yawning'],
  tsk: ['tsk', 'tuts', 'tut'],
  throat: ['clears throat', 'clears her throat', 'clears his throat', 'ahem'],
  hum: ['hums', 'humming', 'hum'],
};
const FILLER = { hmm: 'hmm…', hm: 'hmm…', mm: 'mm…', mmm: 'mmm…', um: 'um,', umm: 'umm,', uh: 'uh,', er: 'er,', erm: 'erm,', 'uh huh': 'uh-huh,', ooh: 'ooh,', oh: 'oh…' };
const FLOW = new Set('so well okay ok the that it its this what maybe yeah yes no you we they he she my your our there then and but or if how why when where which who just actually honestly like right sure wait'.split(' '));
const LAUGHS = new Set(['laugh', 'chuckle', 'giggle']);
const SERIOUS = new Set(['sad', 'sorrow', 'hurt', 'worried', 'lonely', 'defeated', 'disappointed', 'scared', 'afraid', 'angry', 'anger', 'furious', 'frustrated', 'serious', 'sympathetic']);
const lookup = {};
for (const [k, list] of Object.entries(DELIVERY)) for (const w of list) lookup[w] = ['d', k];
for (const [k, list] of Object.entries(PACE)) for (const w of list) lookup[w] = ['p', k];
for (const [k, list] of Object.entries(EVENT)) for (const w of list) lookup[w] = ['v', k];

export function feelingFace(feeling, intensity) {
  const face = FEEL[feeling]?.[0] || (FACES.includes(feeling) ? feeling : 'neutral');
  if (feeling === 'curious' || feeling === 'intrigued') return intensity >= .75 ? 'surprised' : 'neutral';
  if ((face === 'angry' || face === 'surprised') && intensity < .4) return 'neutral';
  return face;
}
function feelingOf(word) {
  const w = SAME[word] || word;
  return FEEL[w] ? w : null;
}

// One bracket tag ("very excited", "softly, amused", "sighs") -> markers; null when nothing usable.
function classify(inner) {
  const key = inner.toLowerCase().replace(/[^\p{L}\s,;/+-]/gu, ' ').replace(/\s+/g, ' ').trim();
  if (!key) return null;
  let face = '', out = '';
  for (const part of key.split(/\s*(?:,|;|\/|\+|\band\b|\bthen\b)\s*/).filter(Boolean)) {
    if (lookup[part]) { out += mark(...lookup[part]); continue; }
    if (FILLER[part]) { out += mark('w', FILLER[part]); continue; }
    const words = part.split(' ');
    let level = 0;
    for (let i = 0; i < words.length; i++) {
      const w = words[i], two = w + ' ' + (words[i + 1] || '');
      if (lookup[two]) { out += mark(...lookup[two]); i++; continue; }
      if (STRONG.has(w)) { level = 1; continue; }
      if (SUBTLE.has(w) || w === 'a' || w === 'of') { if (w !== 'a' && w !== 'of') level = -1; continue; }
      const f = feelingOf(w) || feelingOf(w.replace(/ly$/, '')) || feelingOf(w.replace(/ily$/, 'y'));
      if (f) {
        if (!face) {
          const base = FEEL[f][1], i0 = level > 0 ? Math.max(base + .25, .85) : level < 0 ? Math.max(.15, Math.min(base - .25, .3)) : base;
          const it = round(clamp(i0, .1, 1));
          face = feelingFace(f, it);
          out = '[' + face + ']' + mark('f', f + ':' + it) + out;
        }
        level = 0; continue;
      }
      if (lookup[w]) { out += mark(...lookup[w]); continue; }
      if (FILLER[w]) out += mark('w', FILLER[w]);
      // anything else (stage directions like "smiles", "nods") is dropped: never spoken
    }
  }
  return out;
}

// Before the app's own reply parser: keep the 8 face tags and action tags ([dance], [gesture:x], [bond:…]),
// turn every other bracket tag into markers the parser leaves alone.
export function pre(raw) {
  return String(raw || '').replace(/\[([^\[\]:]{1,48})\]/g, (all, inner) => {
    const k = inner.trim().toLowerCase();
    if (k === 'told' || k === 'dance') return all;
    return classify(inner) ?? '';
  });
}

// Anything that must never be spoken or shown: markers, leftover tags, actions.
export function strip(text) {
  return String(text || '').replace(/\u2045[^\u2046]*\u2046/g, ' ').replace(/\[[^\]]{0,60}\]/g, ' ')
    .replace(/<\/?[a-z][a-z -]{0,28}>/gi, ' ').replace(/\*[^*]*\*/g, ' ').replace(/[ \t]+/g, ' ').trim();
}

const ACRONYM = /^(?:OK|AI|USA|UK|EU|TV|NASA|FBI|CIA|CEO|DJ|BTW|LOL|OMG|ASAP|PS|GPS|PC|URL|ID|NYC|LA|DNA|CPU|GPU|IOS|PDF|FAQ|ATM|BBC|CNN|NBA|NFL|UFO|VIP|DIY|RIP|SOS|WTF|IDK|TBH|IMO|FYI|ETA|HR|IT|PR|PhD|AM|PM|II|III|IV|XL)$/;
function emphasisOf(text) {
  const caps = [...text.matchAll(/\b[A-Z][A-Z']{2,}\b/g)].filter(m => !ACRONYM.test(m[0]));
  if (!caps.length || caps.length > 2 || !/[a-z]/.test(text)) return [];
  return caps.map(m => ({ at: m.index, len: m[0].length, word: m[0] }));
}

// state that carries between lines and replies: her mood and which sounds she used lately
const state = { mood: null, at: 0, lastLine: null, laughedLastReply: false };
export function reset() { state.mood = null; state.at = 0; state.lastLine = null; state.laughedLastReply = false; }

function build(raw, e3emotion) {
  let text = '', feeling = null, intensity = null, delivery = null, pace = null, afterFiller = false;
  const events = [];
  for (const piece of raw.split(/(\u2045[^\u2046]*\u2046)/)) {
    if (!piece) continue;
    if (piece[0] === OPEN) {
      const [k, v, x] = piece.slice(1, -1).split(':');
      if (k === 'f') { if (!feeling) { feeling = v; intensity = +x; } }
      else if (k === 'd') delivery = delivery || v;
      else if (k === 'p') pace = pace || v;
      else if (k === 'v') events.push({ type: v, at: text.length });
      else if (k === 'w') { text += (text && !/\s$/.test(text) ? ' ' : '') + v + ' '; afterFiller = true; }
      continue;
    }
    let t = strip(piece.replace(/\n+/g, ' '));
    // "[um] So I was…" reads "Um, so I was…": a filler continues the sentence
    if (afterFiller && t) t = t.replace(/^([A-Z][a-z]*)\b/, w => FLOW.has(w.toLowerCase()) ? w.toLowerCase() : w);
    afterFiller = false;
    if (!t) { if (/\s/.test(piece) && text && !/\s$/.test(text)) text += ' '; continue; }
    if (text && !/\s$/.test(text) && /^\s/.test(piece)) text += ' ';
    text += t;
    if (/\s$/.test(piece)) text += ' ';
  }
  const lead = text.length - text.trimStart().length;
  text = text.trim().replace(/\s+([,.!?…])/g, '$1');
  for (const ev of events) { ev.at = clamp(ev.at - lead, 0, text.length); while (ev.at > 0 && text[ev.at - 1] === ' ') ev.at--; }
  text = text.replace(/^[a-z]/, c => c.toUpperCase());
  if (!feeling) { feeling = e3emotion === 'relaxed' ? 'calm' : (e3emotion || 'neutral'); intensity = FEEL[feeling]?.[1] ?? .5; }
  if (/!{2,}/.test(text)) intensity += .15; else if (/!/.test(text)) intensity += .07;
  intensity = round(clamp(intensity, .1, 1));
  // pacing: what the brain asked for, shaded by the feeling
  let speed = pace === 'slow' ? .88 : pace === 'fast' ? 1.1 : 1;
  if (!pace) {
    if (['excited', 'thrilled', 'delighted'].includes(feeling)) speed += .04 * intensity / .85;
    if (['sad', 'hurt', 'tired', 'exhausted', 'sleepy', 'lonely', 'defeated', 'thoughtful', 'pensive'].includes(feeling)) speed -= .06 * intensity / .6;
    if (delivery === 'whisper' || delivery === 'soft') speed -= .03;
  }
  speed = round(clamp(speed, .8, 1.15));
  return { text, feeling, intensity, face: e3emotion && !FEEL[feeling] ? e3emotion : feelingFace(feeling, intensity), delivery, pace, speed, events, emphasis: emphasisOf(text), gap: 0 };
}

// Expression for text that never went through the brain (welcome lines, fixed lines).
export function fromText(text, tone = 'neutral') { return build(pre(text).replace(/\[(\w+)\]/g, ''), FACES.includes(tone) ? tone : 'neutral'); }

const laughLike = ev => LAUGHS.has(ev.type);
function tidy(list) {
  let laughs = 0, prev = state.lastLine;
  for (const e of list) {
    const serious = SERIOUS.has(e.feeling) || e.delivery === 'tearful';
    const used = new Set((prev?.events || []).map(x => LAUGHS.has(x.type) ? 'laugh' : x.type));
    e.events = e.events.filter((ev, i, all) => {
      if (laughLike(ev) && serious) return false;                                   // no laughing at sad news
      const group = laughLike(ev) ? 'laugh' : ev.type;
      if (used.has(group) && group !== 'pause' && group !== 'longpause') return false;  // same sound twice in a row
      if (i && all[i - 1].type === ev.type && all[i - 1].at === ev.at) return false;
      if (laughLike(ev)) {
        if (laughs || (state.laughedLastReply && e.intensity < .7)) return false;   // a laugh in every reply sounds fake
        laughs++;
      }
      return true;
    }).slice(0, 2);
    prev = e;
  }
}

// After the app's own parser: one Expression per line; marker-only segments join the next line.
export function lines(arr, now = Date.now()) {
  const out = [];
  out.actions = arr?.actions || [];
  let carry = '', carryFace = null;
  const segs = (arr || []).map(seg => ({ ...seg, text: seg.text || '' }));
  // "…coming. [softly] [thoughtful] Hmm": a delivery written just before the next feeling belongs to the next line
  segs.forEach((seg, i) => {
    const m = i < segs.length - 1 && /(?:\u2045[dp]:[^\u2046]*\u2046\s*)+$/.exec(seg.text);
    if (m && strip(seg.text.slice(0, m.index))) { seg.text = seg.text.slice(0, m.index); segs[i + 1].text = m[0] + segs[i + 1].text; }
  });
  for (const seg of segs) {
    const raw = carry + seg.text;
    if (!strip(raw)) { carry = raw; carryFace = carryFace || (seg.emotion !== 'neutral' ? seg.emotion : null); continue; }
    const face = seg.emotion === 'neutral' && carryFace ? carryFace : seg.emotion;
    carry = ''; carryFace = null;
    const expr = build(raw, face);
    if (expr.text) out.push({ emotion: expr.face, text: expr.text, expr });
  }
  if (carry && out.length) {           // a trailing tag ("…see you. [laughs]") belongs to the last line's end
    const last = out[out.length - 1].expr;
    for (const m of carry.matchAll(/\u2045v:(\w+)\u2046/g)) last.events.push({ type: m[1], at: last.text.length });
  }
  if (!out.length) return out;
  tidy(out.map(l => l.expr));
  // natural rhythm between lines: a beat after a question, a longer one after trailing off or a change of feeling
  out.forEach((l, i) => {
    const e = l.expr;
    let gap = 0;
    if (i) {
      const p = out[i - 1].expr, end = p.text.slice(-1);
      gap = .14;
      if (end === '?') gap = .3;
      if (end === '…' || /\.\.\.$/.test(p.text)) gap = .45;
      if (p.face !== e.face) gap += .15;
      if (e.pace === 'slow' || p.pace === 'slow') gap += .1;
      if (e.speed > 1.04) gap -= .06;
      if (e.events[0]?.at === 0 && /pause/.test(e.events[0].type)) { gap += e.events[0].type === 'longpause' ? .9 : .45; e.events.shift(); }
      const tail = p.events.at(-1);        // "[happy] Hi. [long pause] [sad] …": the pause sits between the lines
      if (tail && tail.at >= p.text.length && /pause/.test(tail.type)) { gap += tail.type === 'longpause' ? .9 : .45; p.events.pop(); }
    } else if (e.events[0]?.at === 0 && /pause/.test(e.events[0].type)) e.events.shift();
    e.gap = round(clamp(gap, 0, 1.4));
  });
  const last = out[out.length - 1].expr;
  state.lastLine = last;
  state.laughedLastReply = out.some(l => l.expr.events.some(laughLike));
  const strongest = out.reduce((a, l) => l.expr.intensity >= a.expr.intensity ? l : a, out[0]).expr;
  state.mood = { feeling: last.intensity >= .45 || last.feeling !== 'neutral' ? last.feeling : strongest.feeling, intensity: Math.max(last.intensity, strongest.intensity * .8) };
  state.at = now;
  return out;
}

const degree = i => i >= .85 ? 'strongly ' : i < .35 ? 'slightly ' : '';
// Emotional continuity for the brain: how she feels right now, so the next reply starts from it.
export function carry(now = Date.now()) {
  const m = state.mood;
  if (!m || now - state.at > 15 * 60e3 || m.feeling === 'neutral') return '';
  const fade = now - state.at > 4 * 60e3 ? ' (a few minutes ago, so it has faded a little)' : '';
  return 'Your feeling at the end of your last reply: ' + degree(m.intensity) + m.feeling + fade +
    '. Start from it and let it change gradually, unless what they just said changes it.' +
    (state.laughedLastReply ? ' You laughed last time; do not laugh again unless something is genuinely funny.' : '');
}

// ---------------------------------------------------------------- voice adapters
// Each takes one Expression and returns what that voice can perform. Unknown features degrade, never fail.

function insert(text, items) {        // items: [{at, s}] inserted at char positions, back to front
  let t = text;
  for (const it of [...items].sort((a, b) => b.at - a.at || 0)) t = t.slice(0, it.at) + it.s + t.slice(it.at);
  return t.replace(/[ \t]{2,}/g, ' ').trim();
}
function lowerEmphasis(e, text = e.text) {
  let t = text;
  for (const m of [...e.emphasis].reverse()) {
    const w = m.word.toLowerCase();
    t = t.slice(0, m.at) + (m.at === 0 ? w[0].toUpperCase() + w.slice(1) : w) + t.slice(m.at + m.len);
  }
  return t;
}
// Plain words for voices without vocal events: a pause becomes punctuation, nothing else is invented.
export function plain(e, { keepCaps = false } = {}) {
  const base = keepCaps ? e.text : lowerEmphasis(e);
  const items = e.events.filter(ev => /pause/.test(ev.type) && ev.at > 0 && ev.at < e.text.length)
    .map(ev => ({ at: ev.at, s: /[.,!?…]$/.test(base.slice(0, ev.at).trimEnd()) ? ' … ' : '… ' }));
  return insert(base, items);
}
const feelWord = (e) => (e.feeling === 'neutral' || e.feeling === 'calm' && !e.delivery) ? '' : degree(e.intensity).replace('strongly ', 'very ') + e.feeling;
function tagged(e, { events, delivery, pace, wrap, keepCaps = true, emphasis }) {
  const head = [feelWord(e), e.delivery && delivery[e.delivery], e.pace && pace[e.pace]].filter(Boolean).map(wrap).join(' ');
  let body = keepCaps ? e.text : lowerEmphasis(e);
  const items = e.events.filter(ev => events[ev.type]).map(ev => ({ at: ev.at, s: (ev.at ? ' ' : '') + wrap(events[ev.type]) + ' ' }));
  if (emphasis) for (const m of e.emphasis) items.push({ at: m.at, s: wrap(emphasis) + ' ' });
  body = insert(body, items);
  return (head ? head + ' ' : '') + body;
}

// ElevenLabs: v3/v4 perform audio tags; older models get the plain line and expressive voice settings.
const ELEVEN = {
  events: { laugh: 'laughs', chuckle: 'chuckles', giggle: 'giggles', sigh: 'sighs', breath: 'breathes', gasp: 'gasps', pause: 'pause', longpause: 'long pause', sniff: 'sniffles', sob: 'sobs', groan: 'groans', yawn: 'yawns', tsk: 'tsk', throat: 'clears throat', hum: 'hums' },
  delivery: { whisper: 'whispers', soft: 'softly', loud: 'shouts', laughing: 'laughing', tearful: 'tearfully', dry: 'deadpan', hesitant: 'hesitant' },
  pace: { slow: 'slowly', fast: 'quickly' },
};
export const elevenTags = model => /eleven_v[3-9]/.test(model || '');
export function eleven(e, { model = 'eleven_v4_turbo', flirty = false } = {}) {
  if (elevenTags(model)) {
    let text = tagged(e, { ...ELEVEN, wrap: t => '[' + t + ']' });
    if (flirty && !feelWord(e) && !e.delivery) text = '[warmly] ' + text;
    return { text, model_id: model, voice_settings: { stability: .5, similarity_boost: .8 } };
  }
  const i = e.intensity;
  return { text: plain(e), model_id: model, voice_settings: { stability: round(clamp(.35 - (i - .5) * .3, .2, .5)), similarity_boost: .8, style: round(clamp(.35 + (i - .5) * .4, .15, .6)), use_speaker_boost: true, speed: round(clamp(e.speed, .8, 1.15)) } };
}

// Fish Audio S2: free-form [bracket] cues anywhere in the text.
const FISH = {
  events: { laugh: 'laughing', chuckle: 'chuckle', giggle: 'giggling', sigh: 'sigh', breath: 'inhale', gasp: 'gasp', pause: 'pause', longpause: 'long pause', sniff: 'sniffle', sob: 'sobbing', groan: 'groan', yawn: 'yawn', tsk: 'tsk', throat: 'clears throat', hum: 'humming' },
  delivery: { whisper: 'whispering', soft: 'soft tone', loud: 'shouting', laughing: 'laughing tone', tearful: 'tearful', dry: 'deadpan', hesitant: 'hesitant' },
  pace: { slow: 'slowly', fast: 'speaking quickly' },
};
export function fish(e, { flirty = false } = {}) {
  const easy = ['neutral', 'calm', 'relaxed', 'content', 'warm'].includes(e.feeling) && !e.delivery;
  let text = tagged(e, { ...FISH, wrap: t => '[' + t + ']', keepCaps: false, emphasis: 'emphasis' });
  if (!e.events.some(laughLike)) text = text.replace(/\b(ha(ha)+|ahah\w*|lol)\b/gi, '[laughing] $1').replace(/\b(he(he)+|hihi\w*|tee-?hee)\b/gi, '[chuckling] $1');
  if (easy) return (flirty ? '[soft tone][warm, flirty and a little teasing] ' : '[soft tone][warm and friendly] ') + text;
  if (['sad', 'shy', 'tired', 'nervous', 'embarrassed', 'hurt', 'lonely', 'sleepy'].includes(e.feeling) && !e.delivery) return '[soft tone]' + text;
  return text;
}

// OpenAI gpt-4o-mini-tts: delivery is an instruction field next to the text (never spoken).
const SAY = {
  delivery: { whisper: 'Whisper the whole line.', soft: 'Speak softly and gently.', loud: 'Raise your voice, close to shouting.', laughing: 'Say it while laughing.', tearful: 'Your voice is tearful, close to crying.', dry: 'Dry, deadpan delivery.', hesitant: 'Hesitant, searching for the words.' },
  events: { laugh: 'a short, genuine laugh', chuckle: 'a soft chuckle', giggle: 'a little giggle', sigh: 'a small sigh', breath: 'an audible breath', gasp: 'a quick gasp', sniff: 'a sniffle', sob: 'a quiet sob', groan: 'a groan', yawn: 'a yawn', tsk: 'a little "tsk"', throat: 'clearing your throat', hum: 'a short hum' },
};
const wordsAfter = (t, at) => t.slice(at).trim().split(/\s+/).slice(0, 3).join(' ').replace(/[.,!?…]+$/, '');
export function openai(e, { flirty = false } = {}) {
  const out = ['Sound like a real person talking in a relaxed, natural conversation, not someone reading.'];
  const f = feelWord(e);
  if (f) out.push('Feeling: ' + f + '.');
  else if (flirty) out.push('Warm and a little flirty.');
  if (e.delivery) out.push(SAY.delivery[e.delivery]);
  if (e.pace === 'slow' || e.speed < .93) out.push('Speak a little slower than usual.');
  if (e.pace === 'fast' || e.speed > 1.06) out.push('Speak a little faster than usual.');
  for (const ev of e.events) {
    const s = SAY.events[ev.type];
    if (!s) continue;
    if (ev.at === 0) out.push('Begin with ' + s + '.');
    else if (ev.at >= e.text.length - 1) out.push('End with ' + s + '.');
    else out.push('Add ' + s + ' right before "' + wordsAfter(e.text, ev.at) + '".');
  }
  if (e.events.some(ev => /pause/.test(ev.type) && ev.at > 0)) out.push('Take a real pause at the "…".');
  for (const m of e.emphasis) out.push('Stress the word "' + m.word.toLowerCase() + '".');
  return { input: plain(e), instructions: out.join(' ') };
}

// Google Gemini TTS: 3.8 takes a style annotation and <angle> vocal events; 3.1 takes [square] audio tags;
// older models get the plain line.
const GEMINI38 = { laugh: 'laugh', chuckle: 'chuckle', giggle: 'giggle', sigh: 'sigh', breath: 'breath', gasp: 'gasp', pause: 'short pause', longpause: 'long pause', sob: 'sob', groan: 'groan', yawn: 'yawn', tsk: 'tsk', throat: 'throat-clearing', sniff: 'breath', hum: 'breath' };
const STYLE = { whisper: 'whispered', soft: 'soft and gentle', loud: 'loud, close to shouting', laughing: 'laughing while speaking', tearful: 'tearful, close to crying', dry: 'dry and deadpan', hesitant: 'hesitant' };
export function styleText(e, flirty = false) {
  const f = feelWord(e);
  return [f || (flirty ? 'warm and a little flirty' : 'warm and relaxed'), e.delivery && STYLE[e.delivery],
    (e.pace === 'slow' || e.speed < .93) && 'a little slow', (e.pace === 'fast' || e.speed > 1.06) && 'a little quick', 'natural and conversational'].filter(Boolean).join(', ');
}
export function gemini(e, { model = '', flirty = false } = {}) {
  if (/gemini-3\.[89]|gemini-[4-9]/.test(model)) {
    return { text: tagged({ ...e, feeling: 'neutral', delivery: null, pace: null }, { events: GEMINI38, delivery: {}, pace: {}, wrap: t => '<' + t + '>', keepCaps: false }), style: styleText(e, flirty) };
  }
  if (/gemini-3\./.test(model)) return { text: tagged(e, { ...ELEVEN, wrap: t => '[' + t + ']', keepCaps: false }) };
  return { text: plain(e) };
}

// Deepgram Aura-2: no vocal events; speaking rate is a connection setting (English and Spanish voices only).
export function deepgram(e, { voice = '' } = {}) {
  const speedOk = /-(en|es)$/.test(voice);
  const speed = round(Math.round(clamp(e.speed, .85, 1.15) * 20) / 20);
  return { text: plain(e), speed: speedOk && speed !== 1 ? speed : null };
}

// The phone's own voice: rate, pitch and volume.
export function device(e) {
  const up = ['happy', 'excited', 'thrilled', 'delighted', 'surprised', 'amused', 'playful'].includes(e.feeling), down = SERIOUS.has(e.feeling) || ['tired', 'sleepy', 'exhausted'].includes(e.feeling);
  return { text: plain(e), rate: e.speed, pitch: round(1 + (up ? .05 : down ? -.05 : 0) * (e.intensity / .6)), volume: e.delivery === 'whisper' ? .55 : e.delivery === 'soft' ? .8 : 1 };
}

// For lip sync on voices that return the spoken characters (ElevenLabs): tags take time but move no lips.
export function silenceTags(s) { return String(s).replace(/\[[^\]]*\]/g, m => ' '.repeat(m.length)); }
// A short signature for caching prefetched audio: two lines with the same words but different delivery differ.
export function signature(e) { return e ? [e.feeling, e.intensity, e.delivery, e.pace, e.speed, e.events.map(v => v.type + v.at).join(','), e.emphasis.map(m => m.at).join(',')].join('/') : ''; }
