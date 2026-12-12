// Languages: the whole interface is translated on this phone by the AI you connected (Brain), once per language,
// and kept. Every English text the app shows (also ones made later, like toasts) is looked up in that dictionary;
// anything new is translated in the background in small batches. Her own words come from the AI already in the
// chosen language, so they're left alone.
import { ask } from './brain.js';
import UI from './ui-strings.json';   // every English text in the app (tools/ui-strings.mjs, made at build)

const K = 'cmp_i18n2_', get = (k, d) => { try { const v = localStorage.getItem(K + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch { } };

export const SUGGEST = ['Moroccan Arabic (Darija)', 'German', 'Arabic', 'French', 'Spanish', 'Italian', 'Portuguese', 'Brazilian Portuguese', 'Dutch', 'Turkish', 'Russian', 'Ukrainian', 'Polish', 'Czech', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Greek', 'Romanian', 'Hungarian', 'Bulgarian', 'Serbian', 'Croatian', 'Albanian', 'Egyptian Arabic', 'Levantine Arabic', 'Gulf Arabic', 'Algerian Arabic', 'Tunisian Arabic', 'Tamazight (Berber)', 'Hebrew', 'Persian', 'Kurdish', 'Urdu', 'Hindi', 'Bengali', 'Punjabi', 'Tamil', 'Telugu', 'Indonesian', 'Malay', 'Filipino (Tagalog)', 'Vietnamese', 'Thai', 'Chinese (Simplified)', 'Chinese (Traditional)', 'Cantonese', 'Japanese', 'Korean', 'Swahili', 'Amharic', 'Yoruba', 'Hausa', 'Zulu', 'Afrikaans', 'Catalan', 'Basque', 'Galician', 'Irish', 'Welsh', 'Icelandic', 'Estonian', 'Latvian', 'Lithuanian', 'Slovak', 'Slovenian', 'Georgian', 'Armenian', 'Azerbaijani', 'Kazakh', 'Uzbek', 'Mongolian', 'Nepali', 'Sinhala', 'Burmese', 'Khmer', 'Lao', 'Esperanto', 'Latin'];
const RTL = /arab|darija|hebrew|persian|farsi|urdu|kurdish|pashto|dari|yiddish/i;
const BCP = [[/darija|moroccan/i, 'ar-MA'], [/egypt/i, 'ar-EG'], [/algeri/i, 'ar-DZ'], [/tunisi/i, 'ar-TN'], [/levant|syria|leban/i, 'ar-LB'], [/gulf|saudi|emirat/i, 'ar-SA'], [/arab/i, 'ar'], [/german/i, 'de-DE'], [/french/i, 'fr-FR'], [/brazil/i, 'pt-BR'], [/portug/i, 'pt-PT'], [/spanish/i, 'es-ES'], [/italian/i, 'it-IT'], [/dutch/i, 'nl-NL'], [/turkish/i, 'tr-TR'], [/russian/i, 'ru-RU'], [/japanese/i, 'ja-JP'], [/korean/i, 'ko-KR'], [/cantonese/i, 'zh-HK'], [/traditional/i, 'zh-TW'], [/chinese/i, 'zh-CN'], [/hindi/i, 'hi-IN'], [/hebrew/i, 'he-IL'], [/persian|farsi/i, 'fa-IR'], [/polish/i, 'pl-PL'], [/swedish/i, 'sv-SE'], [/greek/i, 'el-GR'], [/ukrain/i, 'uk-UA'], [/indonesian/i, 'id-ID'], [/vietnam/i, 'vi-VN'], [/thai/i, 'th-TH']];

export const lang = () => get('lang', 'English');
export const isEnglish = () => /^english$/i.test(lang());
export const speechLang = () => isEnglish() ? 'en-US' : (BCP.find(([r]) => r.test(lang()))?.[1] || 'en-US');
export const MAX_LANGS = 4;   // besides English: enough to be useful, short enough to stay tidy
export const myLangs = () => get('mine', []);   // the ones you downloaded
const setMine = l => put('mine', l);
export const removeLang = n => { setMine(myLangs().filter(x => x !== n)); try { localStorage.removeItem(K + 'd_' + n); localStorage.removeItem(K + 'q_' + n); } catch { } if (lang() === n) activate('English'); };
// for her replies: what language to speak (null = English, no extra rule)
export const replyRule = () => `\nLANGUAGE: Always speak ${describe(lang())}, whatever language the user writes in and whatever language earlier messages were in (the app language may have just changed). Keep every [tag] exactly as given, in English.`;
// next to the latest message: the strongest place for the reminder (long English chats pull the AI back to English)
export const nudge = () => `\n\n(Reply only in ${describe(lang())}.)`;
// Safety net before she speaks: if the target uses Arabic (or another non-Latin) script and her line is still mostly
// English (an AI that ignored the rule, or a built-in line), translate it first. [tags] stay as they are.
const spoke = new Map();
const EN_WORDS = /^(the|you|your|i|i'm|me|my|it|it's|is|was|that|this|and|so|to|a|of|we|what|are|be|for|with|just|okay|that's|don't|can|really|one|again|fun|great|amazing|were|did)$/i;
const looksEnglish = t => { const w = t.toLowerCase().match(/[a-z']+/g) || []; return w.length >= 2 && w.filter(x => EN_WORDS.test(x)).length >= Math.max(2, w.length * 0.25); };
export async function speakIn(text) {
  if (!text || !cfg || cfg.provider === 'demo') return text;
  const plain = text.replace(/\[[^\]]*\]/g, ''), latin = (plain.match(/[A-Za-z]/g) || []).length, other = (plain.match(/[^\x00-\u024f\s\d\p{P}\p{S}]/gu) || []).length;
  if (isEnglish()) { if (other < 6 || other <= latin) return text; }   // English now, but the line is in another script (left over from before)
  else if (!RTL.test(lang()) && !/chinese|japanese|korean|cantonese|russian|ukrain|greek|hindi|thai|bulgarian|serbian|georgian|armenian|hebrew/i.test(lang())) { if (!looksEnglish(plain)) return text; }   // Latin-script targets: only lines still in English
  else if (latin < 6 || latin <= other) return text;
  const key = lang() + '|' + text; if (spoke.has(key)) return spoke.get(key);
  try {
    const out = await Promise.race([ask(cfg, `Translate what a character says into ${describe(lang())}. Keep every [tag] exactly as it is, in English, in the same place. Same tone, short and spoken. Output only the translation.`, [{ role: 'user', content: text }], 400), new Promise((_, r) => setTimeout(() => r(new Error('slow')), 8000))]);
    const t = out.trim(); if (t) { spoke.set(key, t); return t; }
  } catch { }
  return text;
}
// for game/JSON prompts: spoken text in the language, fixed values in English
export const jsonRule = () => isEnglish() ? '' : `\nLANGUAGE: write everything that is said or shown to the user ("say", "clue", text) in ${describe(lang())}. Keep JSON keys and fixed values (like "yes", "no", "kind of", "ask", "guess", "question") exactly in English.`;
const describe = l => /darija|moroccan/i.test(l) ? 'Moroccan Arabic (Darija), written in Arabic script, in natural everyday Moroccan wording (not Modern Standard Arabic)' : l;

let dict = {}, outs = new Set(), cfg = null, queue = new Set(), timer = 0, busy = false;
const src = new Set(get('src', [])); let srcT = 0;
const seen = t => { if (!src.has(t)) { src.add(t); clearTimeout(srcT); srcT = setTimeout(() => put('src', [...src].slice(-4000)), 1500); } };
// what each translated piece said in English, so switching language (or back to English) needs no restart
const orig = new Map();   // text node -> English
const origAttr = new Map();   // element -> { attr: English }
const norm = s => s.replace(/\s+/g, ' ').trim();
// names and titles (song titles, her name, things you uploaded) are never translated: they're swapped for {nX}
// before a text is looked up or sent to the AI, and put back exactly as written afterwards
const NAMES = new Set(); let namesRe = null;
export function keepName(...ns) { let add = false; for (const n of ns) { const v = norm(String(n || '')); if (v.length > 1 && !NAMES.has(v)) { NAMES.add(v); add = true; } } if (add) namesRe = null; }
const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const nameRe = () => namesRe || (namesRe = NAMES.size ? new RegExp([...NAMES].sort((a, b) => b.length - a.length).map(escRe).join('|'), 'g') : null);
const templ = s => { const nums = [], names = []; const re = nameRe(); let t = re ? s.replace(re, m => (names.push(m), '{n' + (names.length - 1) + '}')) : s;
  t = t.replace(/(?<!\{n\d*)\d+(?:[.,]\d+)?/g, m => (nums.push(m), '{' + (nums.length - 1) + '}')); return [t, nums, names]; };
const wanted = s => s.length > 1 && s.length < 600 && /[A-Za-z]{2}/.test(s) && !outs.has(s) && !NAMES.has(s) && /[A-Za-z]{2}/.test(templ(s)[0].replace(/\{n?\d+\}/g, ''));
// her words, your words, names and things you type stay as they are
const SKIP = '#langres,#caption,#gask,#log,.msg,.bubble,.chatlog,#cname,.who,.spk,[data-noi18n],script,style,textarea,input,select,#stage,#confetti,datalist,#langs';
function lookup(s) { const [t, nums, names] = templ(s); seen(t); if (isEnglish()) return null; const tr = dict[t]; return tr == null ? null : tr.replace(/\{(n?)(\d+)\}/g, (_, n, i) => (n ? names[i] : nums[i]) ?? ''); }
function want(s) { if (isEnglish()) return; const [t] = templ(s); if (!(t in dict)) { queue.add(t); clearTimeout(timer); timer = setTimeout(flush, 900); } }

// text drawn on a canvas (the dance floor, her photo): looked up the same way, English until it's translated
export function tr(s) { if (isEnglish() || !s) return s; const n = norm(s), r = lookup(n); if (r != null) return r; if (wanted(n)) want(n); return s; }
// what this language still lacks (new texts from app updates), so it can be finished before you use it
export const missing = l => { if (/^english$/i.test(l)) return 0; const d = get('d_' + l, {}); let n = 0; for (const t of UI) if (!(t in d)) n++; return n; };
function doText(n) {
  const raw = n.nodeValue; if (!raw || !raw.trim()) return;
  const p = n.parentElement; if (!p || p.closest(SKIP)) return;
  const s = norm(raw); if (!wanted(s)) return;
  const tr = lookup(s);
  if (tr != null) { if (tr !== s) { outs.add(tr); if (!orig.has(n)) orig.set(n, raw); n.nodeValue = raw.replace(raw.trim(), tr); } }
  else want(s);
}
const ATTRS = ['placeholder', 'aria-label', 'title'];
function doAttrs(el) {
  if (!el.getAttribute || el.closest?.('script,style,#stage,[data-noi18n]')) return;
  for (const a of ATTRS) { const v = el.getAttribute(a); if (!v) continue; const s = norm(v); if (!wanted(s)) continue; const tr = lookup(s); if (tr != null) { outs.add(tr); if (tr !== s) { const o = origAttr.get(el) || {}; if (!(a in o)) { o[a] = v; origAttr.set(el, o); } el.setAttribute(a, tr); } } else want(s); }
}
function walk(root) {
  if (root.nodeType === 3) return doText(root);
  if (root.nodeType !== 1) return;
  doAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? doText(n) : doAttrs(n);
}

// Numbered lines in, numbered lines out: far harder for an AI to break than JSON (quotes, commas, cut-off answers).
async function translate(list, l) {
  const sys = `You translate the interface of a mobile companion app from English into ${describe(l)}.
You get numbered lines. Answer with the same numbers, one line each, in the form "N. translation", and nothing else.
Keep placeholders like {0} {1} {n0} {n1} exactly as they are (they stand for numbers and for names or titles that must never be translated), emoji, symbols (· ✓ … →), and names of people, characters, apps and brands (Companion, Mind Cards, GTA VI, ElevenLabs, OpenRouter, Groq, VRM) unchanged.
Keep it short and natural like real app text, same tone (friendly, casual).`;
  const out = await ask(cfg, sys, [{ role: 'user', content: list.map((x, i) => `${i + 1}. ${x}`).join('\n') }], 4000);
  const j = {};
  for (const line of out.split(/\r?\n/)) { const m = /^\s*\**\s*(\d+)\s*[.):\-–]\s*(.+?)\s*$/.exec(line); if (!m) continue; const k = list[+m[1] - 1]; if (k != null && m[2]) j[k] = m[2].replace(/^["“](.*)["”]$/, '$1'); }
  return j;
}
// one batch: if the answer is unusable, split it and try the halves; whatever still fails stays English for now
async function translateSafe(list, l, depth = 0) {
  try { const j = await translate(list, l); if (Object.keys(j).length >= list.length * 0.6 || list.length < 4) return j; if (depth > 1) return j;
    const rest = list.filter(x => !(x in j)); return Object.assign(j, await translateSafe(rest, l, depth + 1)); }
  catch (e) { if (list.length < 4 || depth > 1) { console.warn('translate', e); return {}; } const h = list.length >> 1; return Object.assign(await translateSafe(list.slice(0, h), l, depth + 1), await translateSafe(list.slice(h), l, depth + 1)); }
}
async function flush() {
  if (busy || !queue.size || isEnglish() || !cfg || cfg.provider === 'demo') return;
  busy = true;
  const batch = [...queue].slice(0, 60); batch.forEach(s => queue.delete(s));
  try { const j = await translateSafe(batch, lang()); for (const s of batch) if (typeof j[s] === 'string') { dict[s] = j[s]; outs.add(j[s]); } put('d_' + lang(), dict); walk(document.body); }
  catch (e) { console.warn('translate', e); batch.forEach(s => queue.add(s)); }
  busy = false; if (queue.size) timer = setTimeout(flush, 1500);
}

function setDocLang() {
  document.documentElement.lang = isEnglish() ? 'en' : (speechLang().split('-')[0] || 'en');
  document.documentElement.classList.toggle('rtltext', !isEnglish() && RTL.test(lang()));
}
export function initI18n(brainCfg) {
  cfg = brainCfg;
  if (!isEnglish() && !myLangs().includes(lang())) put('lang', 'English');   // e.g. a language from the old version
  setDocLang(); dict = isEnglish() ? {} : get('d_' + lang(), {}); outs = new Set(Object.values(dict));
  walk(document.body);
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') doText(m.target); else if (m.type === 'attributes') doAttrs(m.target); else m.addedNodes.forEach(walk); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  setTimeout(flush, 2500);
}
// Switch the whole app to a downloaded language (or English) right now: put the English back, then apply the new one
export function activate(l) {
  if (!/^english$/i.test(l) && !myLangs().includes(l)) return false;
  for (const [n, t] of orig) if (n.isConnected) n.nodeValue = t; orig.clear();
  for (const [el, o] of origAttr) if (el.isConnected) for (const a in o) el.setAttribute(a, o[a]); origAttr.clear();
  put('lang', /^english$/i.test(l) ? 'English' : l); setDocLang();
  dict = isEnglish() ? {} : get('d_' + l, {}); outs = new Set(Object.values(dict)); queue.clear();
  walk(document.body); setTimeout(flush, 800);
  return true;
}
// Download a language in the background: every English text the app has shown (and everything on screen now),
// translated in batches; progress reported as it goes. Nothing on screen changes until you switch it on.
const downloading = new Map();   // name -> progress 0..1
export const downloadState = n => downloading.get(n);
export async function download(l, onProgress) {
  if (!cfg || cfg.provider === 'demo') throw new Error('Connect an AI in Brain first: it does the translating.');
  if (!/^english$/i.test(l) && !myLangs().includes(l) && myLangs().length >= MAX_LANGS) throw new Error(`You can keep up to ${MAX_LANGS} languages. Remove one first.`);
  if (downloading.has(l)) return;
  // the English source: everything learned so far plus everything in the app right now (closed sheets included)
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.nodeType === 3) { const p = n.parentElement; if (!p || p.closest(SKIP)) continue; const s0 = norm(orig.get(n) ?? n.nodeValue ?? ''); if (wanted(s0) || orig.has(n)) seen(templ(s0)[0]); }
    else for (const a of ATTRS) { const v = origAttr.get(n)?.[a] ?? n.getAttribute(a); if (v && !n.closest('script,style,#stage,[data-noi18n]')) { const s0 = norm(v); if (s0.length > 1 && /[A-Za-z]{2}/.test(s0)) seen(templ(s0)[0]); } }
  }
  put('src', [...src].slice(-4000));
  const have = get('d_' + l, {}), todo = [...new Set([...UI, ...src])].filter(x => !(x in have)), size = 40, parts = [];
  for (let i = 0; i < todo.length; i += size) parts.push(todo.slice(i, i + size));
  if (!myLangs().includes(l)) setMine([...myLangs(), l]);
  downloading.set(l, 0); onProgress?.(0);
  let done = 0, got = 0;
  try {
    const run = async part => { const j = await translateSafe(part, l); got += Object.keys(j).length; Object.assign(have, j); put('d_' + l, have); done++; downloading.set(l, done / parts.length); onProgress?.(done / parts.length); };
    for (let i = 0; i < parts.length; i += 3) await Promise.all(parts.slice(i, i + 3).map(run));
    if (todo.length && !got) { setMine(myLangs().filter(x => x !== l)); throw new Error('Your AI didn\'t send back a usable translation. Try again, or pick a stronger AI in Brain.'); }
    put('ready_' + l, true);
  } finally { downloading.delete(l); onProgress?.(1); }
}
export const isReady = l => !!get('ready_' + l, false);

// Little jokes in the new language while it loads. German and Darija are ready-made; any other language asks the AI
// for a few (in parallel with the translating) and keeps them for next time.
const QUIPS = {
  german: ['Einen Moment… wir übersetzen gründlich. Sehr gründlich. Typisch deutsch.', 'Bitte warten. Ordnung muss sein.', 'Die App lernt gerade Deutsch. Sie übt noch die Artikel: der, die, das… welches?', 'Fast fertig. Pünktlich wie die Bahn. Also… vielleicht.'],
  darija: ['شوية الصبر… راه كنعلّمو التطبيق يهضر بالدارجة', 'واش كاين شي أتاي؟ حتى نساليو الترجمة', 'غير دقيقة، راني كنقلّب فالقاموس ديال جدتي', 'صافي قربنا… ماتسدّش عليا هاد الصفحة!'],
};
export async function quips(l) {
  if (/german|deutsch/i.test(l)) return QUIPS.german;
  if (/darija|moroccan/i.test(l)) return QUIPS.darija;
  const have = get('q_' + l, null); if (have) return have;
  try {
    const out = await ask(cfg, `Write 4 short, funny loading-screen lines in ${describe(l)} for an app that is busy translating itself into that language. Playful, warm, a little local humor, max 12 words each. One per line, no numbers, nothing else.`, [{ role: 'user', content: 'Go.' }], 300);
    const q = out.split(/\r?\n/).map(x => x.replace(/^[\s\d.)\-*•"“]+|["”]+$/g, '').trim()).filter(x => x.length > 3).slice(0, 4);
    if (q.length) { put('q_' + l, q); return q; }
  } catch { }
  return null;
}

