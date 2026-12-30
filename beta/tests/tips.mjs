import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
globalThis.window = globalThis; globalThis.document = { addEventListener() { }, createElement: () => ({}), head: { append() { } } };
const { ALL, ORDER, SETS } = await import('../tips-list.js'), { pick } = await import('../tips.js'), code = readFileSync(new URL('../tips.js', import.meta.url), 'utf8');
test('every tip is complete: a place in the order, a photo, a drawing and a button that leads somewhere', () => {
  assert.equal(new Set(ALL.map(t => t.id)).size, ALL.length); assert.deepEqual([...ORDER].sort(), ALL.map(t => t.id).sort());
  for (const t of [...ALL, ...SETS]) assert(existsSync(new URL(`../tips/${t.pose}.webp`, import.meta.url)), t.id);
  const go = code.slice(code.indexOf('const GO = {')), art = code.slice(code.indexOf('const ART = {'), code.indexOf('/* ---------- where'));
  for (const t of ALL) { assert(!t.go || t.go === 'clue' || new RegExp(`[ {]${t.go}: `).test(go), t.id); assert.equal(!!t.go, !!t.say, t.id); assert(new RegExp(`[ {]${t.art}: `).test(art), t.art); }
});
test('one tip a day, never one you have seen or already set up', () => {
  const s = { seen: {} }; assert.equal(pick(s, 'mon'), 'brain'); assert.equal(pick(s, 'mon', i => i === 'brain'), 'talk');
  assert.equal(pick({ seen: {}, now: 'talk', day: 'mon' }, 'mon'), 'talk'); assert.equal(pick({ seen: { talk: 1 }, now: 'talk', day: 'mon' }, 'mon'), ''); assert.equal(pick({ seen: { talk: 1 }, now: 'talk', day: 'mon' }, 'tue'), 'brain');
  assert.equal(pick({ seen: Object.fromEntries(ORDER.map(i => [i, 1])) }, 'tue'), '');
});
