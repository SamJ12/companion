// Build step: collect every English text the app can show (from the source), so a language download translates
// all of it up front, not only what happened to be on screen. Writes src/ui-strings.json.
import fs from 'fs';
const out = new Set();
const add = t => {
  t = t.replace(/^(\s*\[[a-z_:]+\]\s*)+/i, '').replace(/\s+/g, ' ').trim();   // her mood tags stay out of it
  if (t.includes('${') || t.length < 2 || t.length > 160 || !/[A-Za-z]{2}/.test(t)) return;
  out.add(t.replace(/\d+(?:[.,]\d+)?/g, (() => { let i = 0; return () => '{' + i++ + '}'; })()));
};
for (const f of fs.readdirSync('src')) {
  if (!f.endsWith('.js') || f === 'i18n.js' || f === 'articulation.js') continue;
  const s = fs.readFileSync('src/' + f, 'utf8');
  for (const m of s.matchAll(/\btr\(`([^`\n]+)`/g)) add(m[1].replace(/\$\{[^}]*\}/g, '0'));   // marked templates: ${n} becomes a number slot
  for (const m of s.matchAll(/\btr\(\s*(['"`])((?:(?!\1)[^\\\n]|\\.)+)\1/g)) add(m[2].replace(/\\(.)/g, '$1'));   // marked: always
  for (const m of s.matchAll(/'((?:[^'\\\n]|\\.){2,160})'|"((?:[^"\\\n]|\\.){2,160})"|`([^`$\\\n]{2,160})`/g)) {
    const t = (m[1] ?? m[2] ?? m[3]).replace(/\\(.)/g, '$1'), body = t.replace(/^(\s*\[[a-z_:]+\]\s*)+/i, '');
    if (/[{}<>=;\\/_#@|]|https?:|\]\s*\[|^\.|^[\w.\-]+$|\(\d|\d\)|,\s*(sans-serif|serif|system-ui|monospace)/.test(body)) continue;   // code, markup, css
    if (!/[A-Z][a-z]|[a-z] [a-z]/.test(body) || /\w\(|^[^\w"'“‘¿¡]|\[[a-z_:]+\]/.test(body)) continue;   // looks like words (her spoken lines are translated as she says them)
    if (/\b(you are|the user|user's|reply|JSON|prompt|in character|They |they )\b/i.test(body) && body.length > 60) continue;   // her instructions, not UI
    add(body);
  }
}
fs.writeFileSync('src/ui-strings.json', JSON.stringify([...out].sort()));
console.log('ui strings:', out.size);
