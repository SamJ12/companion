import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
globalThis.window = globalThis; globalThis.document = { addEventListener() { }, createElement: () => ({}), head: { append() { } } };
const { ALL, ORDER } = await import('../tips-list.js'), { pick, poster } = await import('../tips.js'), code = readFileSync(new URL('../tips.js', import.meta.url), 'utf8');
test('every tip has a place in the order and a poster that exists, and every button leads somewhere', () => {
  assert.equal(new Set(ALL.map(t => t.id)).size, ALL.length); assert.deepEqual([...ORDER].sort(), ALL.map(t => t.id).sort());
  const page = readFileSync(new URL('../tips/index.html', import.meta.url), 'utf8'), go = code.slice(code.indexOf('const GO = {'));
  for (const t of ALL) { const k = poster(t.id); assert(k, t.id); assert(page.includes(`data-o="${k}"`) || page.includes(`['${k}','`), k); }
  for (const m of code.matchAll(/(\w+): \['(\w+)', '/g)) assert(new RegExp(`[ {]${m[2]}: `).test(go), m[1]);
  for (const m of page.matchAll(/(?:film|vid)\('(\w+)'/g)) for (const x of ['mp4', 'webp']) assert(existsSync(new URL(`../tips/m/${m[1]}.${x}`, import.meta.url)), m[1]);
});
test('the looks in the guide are the real ones of Body Studio, and every setting it points to exists', () => {
  const at = f => readFileSync(new URL(f, import.meta.url), 'utf8'), page = at('../tips/index.html'), bs = at('../body-studio.js'), html = at('../index.html') + at('../base.js') + at('../start.js') + at('../body-core.js');
  for (const n of ['DIALS', 'LOOKS']) assert(page.includes(bs.match(new RegExp(`export (const ${n} = .*?;)`))[1]), n);
  for (const m of code.matchAll(/setting\('#([\w-]+)'/g)) assert(new RegExp(`id=["'\\\\]*${m[1]}|id ?= ?'${m[1]}'|${m[1]}`).test(html), m[1]);
});
test('one tip a day, never one you have seen or already set up', () => {
  const s = { seen: {} }; assert.equal(pick(s, 'mon'), 'brain'); assert.equal(pick(s, 'mon', i => i === 'brain'), 'talk');
  assert.equal(pick({ seen: {}, now: 'talk', day: 'mon' }, 'mon'), 'talk'); assert.equal(pick({ seen: { talk: 1 }, now: 'talk', day: 'mon' }, 'mon'), ''); assert.equal(pick({ seen: { talk: 1 }, now: 'talk', day: 'mon' }, 'tue'), 'brain');
  assert.equal(pick({ seen: Object.fromEntries(ORDER.map(i => [i, 1])) }, 'tue'), '');
});
