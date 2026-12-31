import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
globalThis.window = globalThis; globalThis.document = { addEventListener() { }, createElement: () => ({}), head: { append() { } } };
const { ALL, ORDER } = await import('../tips-list.js'), { pick, poster, phase, WEEK } = await import('../tips.js'), code = readFileSync(new URL('../tips.js', import.meta.url), 'utf8');
test('every tip has a place in the order and a chapter or setting that exists, and every button leads somewhere', async () => {
  const { K, PARTS, SETTINGS, FACTS, DIALS, LOOKS } = await import('../tips/guide.js'), order = PARTS.flatMap(p => p[1]), small = SETTINGS.flatMap(g => g[1].map(x => x[0])), at = f => readFileSync(new URL(f, import.meta.url), 'utf8');
  assert.equal(new Set(ALL.map(t => t.id)).size, ALL.length); assert.deepEqual([...ORDER].sort(), ALL.map(t => t.id).sort()); assert.deepEqual([...order].sort(), Object.keys(K).sort());
  for (const t of ALL) { const k = poster(t.id); assert(K[k] || small.includes(k) || k === 'keys', t.id); }
  const go = code.slice(code.indexOf('const GO = {')), page = code.slice(code.indexOf('const PAGE = {'), code.indexOf('export const poster'));
  for (const k of [...order, ...small]) { const m = page.match(new RegExp(`[ {]${k}: \\['(\\w*)'`)); assert(m, k); if (m[1]) assert(new RegExp(`[ {]${m[1]}: `).test(go), m[1]); }
  const text = JSON.stringify(K) + JSON.stringify(SETTINGS); for (const m of text.matchAll(/data-f=\\"(\w+)/g)) for (const x of ['mp4', 'webp']) assert(existsSync(new URL(`../tips/m/${m[1]}.${x}`, import.meta.url)), m[1]);
  for (const m of text.matchAll(/([mg]\/[\w-]+\.webp)/g)) assert(existsSync(new URL('../tips/' + m[1], import.meta.url)), m[1]); for (const m of text.matchAll(/data-[cg]=\\"(\w+)/g)) assert(new RegExp(`[ {]${m[1]}: \\[`).test(page), m[1]);
  const flat = x => x.replace(/\s/g, ''), bs = flat(at('../body-studio.js')), g = at('../tips/guide.js'); for (const n of ['DIALS', 'LOOKS']) assert(bs.includes(flat(g.match(new RegExp(`export (const ${n} = .*?;)`))[1])), n);   // the looks in the guide are the real ones
  assert(FACTS.pool && FACTS.dance && FACTS.mood); const html = at('../index.html') + at('../base.js') + at('../start.js') + at('../body-core.js'); for (const m of code.matchAll(/setting\('#([\w-]+)'/g)) assert(html.includes(m[1]), m[1]);
});
test('one tip a day, never one you have seen or already set up', () => {
  const s = { seen: {} }; assert.equal(pick(s, 'mon'), 'brain'); assert.equal(pick(s, 'mon', i => i === 'brain'), 'talk');
  assert.equal(pick({ seen: {}, now: 'talk', day: 'mon' }, 'mon'), 'talk'); assert.equal(pick({ seen: { talk: 1 }, now: 'talk', day: 'mon' }, 'mon'), ''); assert.equal(pick({ seen: { talk: 1 }, now: 'talk', day: 'mon' }, 'tue'), 'brain');
  assert.equal(pick({ seen: Object.fromEntries(ORDER.map(i => [i, 1])) }, 'tue'), '');
});
test('when it is the bulb and when it is her mood', () => {
  const p = o => phase({ brain: 1, voice: 1, start: 0, at: 1000, known: 3, total: 40, ver: '', fresh: '', ...o });
  assert.equal(p({ brain: 0 }), 'setup'); assert.equal(p({ voice: 0, ver: '6.55.0' }), 'setup'); assert.equal(p({}), 'new'); assert.equal(p({ at: WEEK + 1 }), ''); assert.equal(p({ known: 33 }), '');
  assert.equal(p({ ver: '6.55.0' }), ''); assert.equal(p({ ver: '6.55.0', fresh: 'x', at: WEEK * 9 }), 'news');
});
