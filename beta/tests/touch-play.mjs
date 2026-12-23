import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { tracksFor, nearest } = await import('../touch-play.js');
const spots = JSON.parse(readFileSync(new URL('../touch/reactions.json', import.meta.url)));
assert.equal(spots.length, 30); assert.equal(new Set(spots.map(s => s.spot)).size, 30);
for (const s of spots) {
  assert.ok(s.clip.duration > 1 && s.clip.duration < 6, s.spot);
  for (const t of s.clip.tracks) { assert.equal(t.v.length, t.t.length * (t.p === 'q' ? 4 : 3)); assert.ok(t.v.every(Number.isFinite)); }
}
const c = { tracks: [{ b: 'head', p: 'q', t: [0], v: [1, 2, 3, 4] }, { b: 'hips', p: 'p', t: [0], v: [1, 2, 3] }] };
assert.deepEqual(tracksFor(c, false, 1).map(t => t.v), [[1, 2, 3, 4], [1, 2, 3]]);
assert.deepEqual(tracksFor(c, true, 2).map(t => t.v), [[-1, 2, -3, 4], [-2, 4, -6]]);
const at = (x, y, reach) => ({ x, y, reach });
assert.equal(nearest([at(0, 0, 20), null, at(30, 0, 20)], 18, 0), 2); assert.equal(nearest([at(0, 0, 20)], 50, 0), -1);
console.log('Touch Play checks passed');
