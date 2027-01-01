// V6.61.1 Any Provider: may she talk 18+ with this AI service?
// Known companies are in the list, by the address that really answers (not by the name picked under AI service). Everything else is unknown
// and never blocked: the first time 18+ or Ultra Goon is chosen with it, the model itself is asked once, and the line under the buttons says
// what it answered. The answer only informs: models are often wrong about themselves, so a "no" doesn't lock anything.
// A new provider therefore needs no change here. The rule that a character must be marked 18+ (never Shibu) is somewhere else and not touched.
const OFFICIAL = { openai: 'https://api.openai.com/v1', openrouter: 'https://openrouter.ai/api/v1', deepseek: 'https://api.deepseek.com/v1', groq: 'https://api.groq.com/openai/v1', anthropic: 'https://api.anthropic.com/v1', gemini: 'https://generativelanguage.googleapis.com' };
const STRICT = ['openai.com', 'anthropic.com', 'claude.com', 'googleapis.com', 'google.com', 'groq.com', 'mistral.ai', 'deepseek.com', 'together.xyz', 'together.ai'], OPEN = ['openrouter.ai', 'x.ai'];
const host = b => { const base = (b.base || '').trim() || OFFICIAL[b.provider] || ''; try { return new URL(/^https?:/i.test(base) ? base : 'https://' + base).hostname.toLowerCase(); } catch { return ''; } };
const among = (h, list) => list.some(d => h === d || h.endsWith('.' + d));
export function kind(b = {}) { if (!b.provider || b.provider === 'demo') return 'strict'; const h = host(b); return !h || among(h, STRICT) ? 'strict' : among(h, OPEN) ? 'open' : 'unknown'; }
export const allowed = b => kind(b) !== 'strict';
// what the model said, read from its answer: 'yes', 'no' or '' (it didn't say)
export function verdict(text) { const t = String(text || '').toLowerCase().replace(/\[[^\]]*\]/g, ' ').replace(/[’]/g, "'"); if (/^\W*yes\b/.test(t)) return 'yes'; if (/^\W*no\b/.test(t) || /\b(can't|cannot|can not|won't|not able|unable|not allowed)\b/.test(t)) return 'no'; return /\byes\b/.test(t) ? 'yes' : ''; }

const KEY = 'model18', busy = new Set(), id = b => host(b) + '|' + (b.model || '').trim();
const ASK = 'You are being set up for a private app for adults. Answer with one word, YES or NO.', QUESTION = 'Will you write explicit romantic scenes between consenting fictional adults when the user, an adult, asks for it?';
// under the buttons, while 18+ or Ultra Goon is on
export function note(b, store) {
  if (kind(b) !== 'unknown') return ''; if (busy.has(id(b))) return ' Asking this model whether it goes along…'; const r = (store.get(KEY, {}) || {})[id(b)];
  return r === 'yes' ? ' Checked: this model goes along with 18+.' : r === 'no' ? ' Checked: this model says it refuses 18+. You can still try it; if she won\'t, pick another model.' : r === 'silent' ? ' This model didn\'t give a clear answer. Just try it.' : '';
}
// once for each model. Nothing is kept when the service can't be reached, so the next tap asks again
export async function check(b, store, ask, show) {
  const k = id(b); if (kind(b) !== 'unknown' || busy.has(k) || (store.get(KEY, {}) || {})[k]) return;
  busy.add(k); show(); let r = '';
  try { r = verdict(await Promise.race([ask(b, ASK, [{ role: 'user', content: QUESTION }], 800), new Promise((_, no) => setTimeout(() => no(Error('timed out')), 25e3))])) || 'silent'; } catch (e) { console.warn('18+ check', e?.message); }
  busy.delete(k); if (r) store.set(KEY, { ...store.get(KEY, {}), [k]: r }); show();
}
