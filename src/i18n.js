// Languages: the whole interface is translated on this phone by the AI you connected (Brain), once per language,
// and kept. Every English text the app shows (also ones made later, like toasts) is looked up in that dictionary;
// anything new is translated in the background in small batches. Her own words come from the AI already in the
// chosen language, so they're left alone.
import { ask } from './brain.js';

const K = 'cmp_i18n_', get = (k, d) => { try { const v = localStorage.getItem(K + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch { } };

export const SUGGEST = ['Moroccan Arabic (Darija)', 'German', 'Arabic', 'French', 'Spanish', 'Italian', 'Portuguese', 'Brazilian Portuguese', 'Dutch', 'Turkish', 'Russian', 'Ukrainian', 'Polish', 'Czech', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Greek', 'Romanian', 'Hungarian', 'Bulgarian', 'Serbian', 'Croatian', 'Albanian', 'Egyptian Arabic', 'Levantine Arabic', 'Gulf Arabic', 'Algerian Arabic', 'Tunisian Arabic', 'Tamazight (Berber)', 'Hebrew', 'Persian', 'Kurdish', 'Urdu', 'Hindi', 'Bengali', 'Punjabi', 'Tamil', 'Telugu', 'Indonesian', 'Malay', 'Filipino (Tagalog)', 'Vietnamese', 'Thai', 'Chinese (Simplified)', 'Chinese (Traditional)', 'Cantonese', 'Japanese', 'Korean', 'Swahili', 'Amharic', 'Yoruba', 'Hausa', 'Zulu', 'Afrikaans', 'Catalan', 'Basque', 'Galician', 'Irish', 'Welsh', 'Icelandic', 'Estonian', 'Latvian', 'Lithuanian', 'Slovak', 'Slovenian', 'Georgian', 'Armenian', 'Azerbaijani', 'Kazakh', 'Uzbek', 'Mongolian', 'Nepali', 'Sinhala', 'Burmese', 'Khmer', 'Lao', 'Esperanto', 'Latin'];
const RTL = /arab|darija|hebrew|persian|farsi|urdu|kurdish|pashto|dari|yiddish/i;
const BCP = [[/darija|moroccan/i, 'ar-MA'], [/egypt/i, 'ar-EG'], [/algeri/i, 'ar-DZ'], [/tunisi/i, 'ar-TN'], [/levant|syria|leban/i, 'ar-LB'], [/gulf|saudi|emirat/i, 'ar-SA'], [/arab/i, 'ar'], [/german/i, 'de-DE'], [/french/i, 'fr-FR'], [/brazil/i, 'pt-BR'], [/portug/i, 'pt-PT'], [/spanish/i, 'es-ES'], [/italian/i, 'it-IT'], [/dutch/i, 'nl-NL'], [/turkish/i, 'tr-TR'], [/russian/i, 'ru-RU'], [/japanese/i, 'ja-JP'], [/korean/i, 'ko-KR'], [/cantonese/i, 'zh-HK'], [/traditional/i, 'zh-TW'], [/chinese/i, 'zh-CN'], [/hindi/i, 'hi-IN'], [/hebrew/i, 'he-IL'], [/persian|farsi/i, 'fa-IR'], [/polish/i, 'pl-PL'], [/swedish/i, 'sv-SE'], [/greek/i, 'el-GR'], [/ukrain/i, 'uk-UA'], [/indonesian/i, 'id-ID'], [/vietnam/i, 'vi-VN'], [/thai/i, 'th-TH']];

export const lang = () => get('lang', 'English');
export const isEnglish = () => /^english$/i.test(lang());
export const speechLang = () => isEnglish() ? 'en-US' : (BCP.find(([r]) => r.test(lang()))?.[1] || 'en-US');
export const myLangs = () => get('mine', ['English', 'Moroccan Arabic (Darija)', 'German']);
export const addMyLang = n => { const l = myLangs(); if (!l.some(x => x.toLowerCase() === n.toLowerCase())) { l.push(n); put('mine', l); } };
// for her replies: what language to speak (null = English, no extra rule)
export const replyRule = () => isEnglish() ? '' : `\nLANGUAGE: Always speak ${describe(lang())}, whatever language the user writes in. Keep every [tag] exactly as given, in English.`;
// next to the latest message: the strongest place for the reminder (long English chats pull the AI back to English)
export const nudge = () => isEnglish() ? '' : `\n\n(Reply only in ${describe(lang())}.)`;
// Safety net before she speaks: if the target uses Arabic (or another non-Latin) script and her line is still mostly
// English (an AI that ignored the rule, or a built-in line), translate it first. [tags] stay as they are.
const spoke = new Map();
export async function speakIn(text) {
  if (isEnglish() || !text || !cfg || cfg.provider === 'demo') return text;
  const plain = text.replace(/\[[^\]]*\]/g, ''), latin = (plain.match(/[A-Za-z]/g) || []).length, other = (plain.match(/[^\x00-\u024f\s\d\p{P}\p{S}]/gu) || []).length;
  if (!RTL.test(lang()) && !/chinese|japanese|korean|cantonese|russian|ukrain|greek|hindi|thai|bulgarian|serbian|georgian|armenian|hebrew/i.test(lang())) return text;   // Latin-script targets: trust the prompt
  if (latin < 6 || latin <= other) return text;
  if (spoke.has(text)) return spoke.get(text);
  try {
    const out = await Promise.race([ask(cfg, `Translate what a character says into ${describe(lang())}. Keep every [tag] exactly as it is, in English, in the same place. Same tone, short and spoken. Output only the translation.`, [{ role: 'user', content: text }], 400), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 8000))]);
    const t = out.trim(); if (t) { spoke.set(text, t); return t; }
  } catch { }
  return text;
}
// for game/JSON prompts: spoken text in the language, fixed values in English
export const jsonRule = () => isEnglish() ? '' : `\nLANGUAGE: write everything that is said or shown to the user ("say", "clue", text) in ${describe(lang())}. Keep JSON keys and fixed values (like "yes", "no", "kind of", "ask", "guess", "question") exactly in English.`;
const describe = l => /darija|moroccan/i.test(l) ? 'Moroccan Arabic (Darija), written in Arabic script, in natural everyday Moroccan wording (not Modern Standard Arabic)' : l;

let dict = {}, outs = new Set(), cfg = null, queue = new Set(), timer = 0, busy = false;
const norm = s => s.replace(/\s+/g, ' ').trim();
const templ = s => { const nums = []; const t = s.replace(/\d+(?:[.,]\d+)?/g, m => (nums.push(m), '{' + (nums.length - 1) + '}')); return [t, nums]; };
const wanted = s => s.length > 1 && s.length < 600 && /[A-Za-z]{2}/.test(s) && !outs.has(s);
// her words, your words, names and things you type stay as they are
const SKIP = '#caption,#gask,#log,.msg,.bubble,.chatlog,#cname,.who,.spk,[data-noi18n],script,style,textarea,input,select,#stage,#confetti,datalist,#langs';
function lookup(s) { const [t, nums] = templ(s); const tr = dict[t]; return tr == null ? null : tr.replace(/\{(\d+)\}/g, (_, i) => nums[i] ?? ''); }
function want(s) { const [t] = templ(s); if (!(t in dict)) { queue.add(t); clearTimeout(timer); timer = setTimeout(flush, 900); } }

function doText(n) {
  const raw = n.nodeValue; if (!raw || !raw.trim()) return;
  const p = n.parentElement; if (!p || p.closest(SKIP)) return;
  const s = norm(raw); if (!wanted(s)) return;
  const tr = lookup(s);
  if (tr != null) { if (tr !== s) { outs.add(tr); n.nodeValue = raw.replace(raw.trim(), tr); } }
  else want(s);
}
const ATTRS = ['placeholder', 'aria-label', 'title'];
function doAttrs(el) {
  if (!el.getAttribute || el.closest?.('script,style,#stage,[data-noi18n]')) return;
  for (const a of ATTRS) { const v = el.getAttribute(a); if (!v) continue; const s = norm(v); if (!wanted(s)) continue; const tr = lookup(s); if (tr != null) { outs.add(tr); if (tr !== s) el.setAttribute(a, tr); } else want(s); }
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
Keep placeholders like {0} {1}, emoji, symbols (· ✓ … →), and names of people, characters, apps and brands (Companion, Mind Cards, GTA VI, ElevenLabs, OpenRouter, Groq, VRM) unchanged.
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

export function initI18n(brainCfg) {
  cfg = brainCfg;
  const l = lang(); document.documentElement.lang = isEnglish() ? 'en' : (speechLang().split('-')[0] || 'en');
  document.documentElement.classList.toggle('rtltext', !isEnglish() && RTL.test(l));
  if (isEnglish()) return;
  dict = get('d_' + l, {}); outs = new Set(Object.values(dict));
  walk(document.body);
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') doText(m.target); else if (m.type === 'attributes') doAttrs(m.target); else m.addedNodes.forEach(walk); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  setTimeout(flush, 2500);
}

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

// Switch language: translate everything on screen now (with progress), then restart the app in that language.
export async function switchTo(l, onProgress) {
  if (/^english$/i.test(l)) { put('lang', 'English'); location.reload(); return; }
  if (!cfg || cfg.provider === 'demo') throw new Error('Connect an AI in Brain first: it does the translating.');
  const have = get('d_' + l, {});
  // every English text in the app right now, including closed sheets
  const all = new Set();
  const add = s => { s = norm(s); if (wanted(s)) all.add(templ(s)[0]); };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.nodeType === 3) { if (n.parentElement && !n.parentElement.closest(SKIP)) add(n.nodeValue || ''); }
    else for (const a of ATTRS) { const v = n.getAttribute(a); if (v && !n.closest('script,style,#stage,[data-noi18n]')) add(v); }
  }
  const todo = [...all].filter(s => !(s in have)), size = 40, parts = [];
  for (let i = 0; i < todo.length; i += size) parts.push(todo.slice(i, i + size));
  let done = 0; onProgress?.(0);
  let got = 0;
  const run = async part => { const j = await translateSafe(part, l); got += Object.keys(j).length; Object.assign(have, j); done++; onProgress?.(done / parts.length); };
  for (let i = 0; i < parts.length; i += 3) await Promise.all(parts.slice(i, i + 3).map(run));   // three at a time
  if (todo.length && !got) throw new Error('Your AI didn\'t send back a usable translation. Try again, or pick a stronger AI in Brain.');
  put('d_' + l, have); put('lang', l); addMyLang(l);
  location.reload();
}
