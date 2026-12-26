import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.matchMedia ??= () => ({ matches: false });
const { due, lines, reach, setRows, scene } = await import('../profile.js'), { soften } = await import('../cover-glow.js'), { POSES, poseOfDay, poseFor } = await import('../cover-poses.js');
const GATES = [0, 14, 38, 75, 125, 190];

test('how far a way is filled follows the engine: whole steps, then the part of the next', () => {
  assert.equal(reach(0, 1, GATES), 0); assert.equal(reach(14, 1, GATES), 1); assert.equal(reach(34, 1, GATES), 1);   // full, but her moment hasn't happened: it waits
  assert.equal(reach(26, 2, GATES), 1.5); assert.equal(reach(200, 5, GATES), 4); assert.equal(reach(5, 3, GATES), 2);   // points lost to rudeness never take a step back
});
test('one picture at a time: the cover every day, the other two every week', () => {
  const has = {}, get = k => has[k] || null;
  assert.equal(due('a', '2026-12-25', get), 'cover'); has.cover4_a = { day: '2026-12-25' }; assert.equal(due('a', '2026-12-25', get), 'dare'); has.cdare4_a = { day: '2026-12-25' }; assert.equal(due('a', '2026-12-25', get), 'feel'); has.cfeel4_a = { day: '2026-12-25' };
  assert.equal(due('a', '2026-12-25', get), null); has.cover4_a = { day: '2026-12-31' }; assert.equal(due('a', '2026-12-31', get), null); has.cover4_a = { day: '2027-01-01' }; assert.equal(due('a', '2027-01-01', get), 'dare');
});
test('a pose stays all day, and every pose comes round before one repeats', () => {
  assert.equal(poseOfDay('eve', '2026-12-25'), poseOfDay('eve', '2026-12-25')); const all = Object.keys(POSES).length - 2, seen = new Set(); for (let i = 0; i < all; i++) seen.add(poseOfDay('eve', new Date(Date.UTC(2026, 11, 25 + i)).toISOString().slice(0, 10)));
  assert.equal(seen.size, all); for (const s of ['dare', 'feel']) { assert.ok(POSES[poseFor(s)]); assert.ok(!seen.has(poseFor(s))); }
});
test('what she says fits how things stand', () => {
  const x = (rel, more = {}) => ({ bond: { rel: { trust: 50, streak: 1, nickname: '', ...rel }, stage: 5 }, ...more });
  assert.match(lines(x({ trust: 10 }))[0], /mad/); assert.match(lines(x({}, { quest: { done: false } }))[0], /challenge/); assert.ok(lines(x({ nickname: 'Sam' })).includes('Hey, *Sam!*')); assert.ok(lines({ bond: { rel: { trust: 50 }, stage: 1 } }).length > 1);
});
test('her words: at most two balanced lines, one painted word, also in a translation', () => {
  const t = r => r.map(x => x.map(w => w.t).join(' ')), hot = r => r.flat().filter(w => w.hot).map(w => w.t);
  assert.deepEqual(t(setRows('So, what did I *miss?*')), ['So, what', 'did I miss?']); assert.deepEqual(hot(setRows('So, what did I *miss?*')), ['miss?']);
  assert.deepEqual(hot(setRows('Hey, *Big Sam!*')), ['Big', 'Sam!']); assert.equal(setRows('Oh, *hi*').length, 1); assert.deepEqual(hot(setRows('Erzähl mir alles')), ['Erzähl']);
  for (const l of lines({ bond: { rel: { trust: 10, streak: 120, nickname: 'S*a m' }, stage: 6 }, ready: true, quest: { done: false } })) { const r = setRows(l); assert.ok(r.length <= 3 && r.every(x => x.length)); assert.ok(!t(r).join().includes('*')); }
});
test('the flip begins with her and ends with the other one, both ways', () => {
  for (const s of [1, -1]) { const a = scene(0), z = scene(s); for (const n of ['glow', 'num', 'her', 'who']) { assert.equal(a.out[n][0], 1); assert.equal(a.in[n][0], 0); assert.equal(z.in[n][0], 1); assert.match(z.in[n][1], /none|translate[XY]\((-)?0\.0px\)/); } }
  assert.match(scene(.5).out.her[1], /translateX\(-/); assert.match(scene(-.5).out.her[1], /translateX\(\d/); assert.equal(scene(.5).mid[0], 1);
});
test('her light: soft on both sides of an edge, and the picture it is made from stays as it is', () => {
  const n = 40, a = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 20; x < n; x++) a[y * n + x] = 1; const b = soften(a, n, 3), at = x => b[20 * n + x];
  assert.ok(at(17) > .1 && at(17) < .5 && at(22) > .5 && at(22) < .95 && at(2) < .001 && at(37) > .999); assert.equal(a[20 * n + 19], 0); assert.equal(a[20 * n + 20], 1);
});
test('the top is always filled with a complete character, never with the raw page data', () => {
  const src = readFileSync(new URL('../profile.js', import.meta.url), 'utf8'), calls = [...src.matchAll(/dress\(layer\(.*?\), (.*?)\)[;)]/g)].map(m => m[1]);
  assert.ok(calls.length >= 4); for (const c of calls) assert.match(c, /^(here_\(|d\.peek\()/);
});
test('the parts of the photo studio are loaded once: no file under two versions', () => {
  const dir = new URL('../', import.meta.url), seen = {};
  for (const f of ['start.js', 'profile.js', 'cover-shot.js', 'cover-develop.js', 'cover-develop-worker.js', 'text-motion.js', 'pose-editor.js', 'picture-pose.js']) for (const [, n, v] of readFileSync(new URL(f, dir), 'utf8').matchAll(/['"]\.\/((?:cover-|pose-|picture-|profile|text-motion)[\w-]*\.js)\?v=(\d+)/g)) (seen[n] ||= new Set()).add(v);
  assert.ok(Object.keys(seen).length >= 7); for (const [n, v] of Object.entries(seen)) assert.equal(v.size, 1, n + ' is loaded as ' + [...v]);
});
