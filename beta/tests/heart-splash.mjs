import test from 'node:test'; import assert from 'node:assert/strict';
globalThis.window ||= { localStorage: { getItem: () => null, setItem() { } } };
const { clean, movieHit, aim, read, write, TOOLS, MAX, BONES } = await import('../heart-splash.js');
test('what is thrown arrives where it hits, whatever the force', () => { for (const f of [1, 2.5, 4.2, 9]) { const a = [.4, 1.7, -2.4], b = [-.5, .75, -2.9], [x, y, z, t] = aim(a, b, f); assert.ok(Math.abs(a[0] + x * t - b[0]) < 1e-9 && Math.abs(a[1] + y * t - 4.9 * t * t - b[1]) < 1e-9 && Math.abs(a[2] + z * t - b[2]) < 1e-9); } });
test('a file with nonsense in it cannot break the game', () => {
  assert.deepEqual(clean(null), []); assert.deepEqual(clean([{ bone: 'tail' }, null]), []); assert.equal(clean(Array(9).fill(movieHit())).length, MAX); const s = clean([{ bone: 'head', p: ['x', 9e9], from: null, force: 1e9, amount: NaN, size: -1, color: 'toString' }])[0];
  assert.deepEqual(s.p, [0, 1, .12]); assert.deepEqual(s.from, movieHit().from); assert.deepEqual([s.force, s.amount, s.size, s.color], [9, 120, .05, 'red']); assert.deepEqual(clean([movieHit()])[0], movieHit()); assert.ok(BONES.includes(movieHit().bone));
});
test('every slider reads back what it wrote, and stays inside what is kept', () => { for (const g in TOOLS) for (const [k, , big, , small] of TOOLS[g]) for (const x of [small, big, Math.round((small + big) / 2)]) { const s = movieHit(); write(s, k, x); assert.equal(read(clean([s])[0], k), x, k); } });
