// Run with node --test beta/tests/dance-ahead.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = { localStorage: { getItem: () => null, setItem() { } } };
const { where, turn, count, lower, alike } = await import('../dance-ahead.js');
import { V, pack, revive, bake } from '../dance-ahead-worker.js';
import { makeBodyMass } from '../../src/bodymass.js';
import { makeFlesh } from '../../src/flesh.js';

test('the right two pictures, and the end runs into the start', () => {
  assert.equal(count(2.3667), 71); assert.deepEqual(where(0, 2, 60), [0, 1, 0]); const [a, b, k] = where(1.99, 2, 60); assert.equal(a, 59); assert.equal(b, 0); assert.ok(Math.abs(k - .7) < 1e-6); assert.equal(where(2, 2, 60)[0], 0);
});
test('between two rotations: always the short way round, always a clean rotation', () => {
  const s = Math.SQRT1_2, src = [0, 0, 0, 1, 0, -s, 0, -s], out = [0, 0, 0, 0]; turn(src, 0, 4, .5, out, 0); assert.ok(Math.abs(Math.hypot(...out) - 1) < 1e-9); assert.ok(Math.abs(out[1] - Math.sin(Math.PI / 8)) < 1e-6 && out[3] > 0);
});
test('sharpness steps down gently and never under its floor', () => { let p = 3; const seen = []; while (p > 1.5) { p = lower(p, 1.5); seen.push(p); } assert.ok(seen.length >= 3 && seen.at(-1) === 1.5); });

// an engine without a model: a few bones, 48 guide points, a small block of tissue
class M { constructor(x, y, z) { this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]; } }
const Body = makeBodyMass({ Vector3: V }), Flesh = makeFlesh({ Vector3: V }, Body);
function engine(flesh) {
  const bone = (x, y) => ({ matrixWorld: new M(x, y, 0) }), B = { hips: bone(0, 1), l: bone(.1, .93), r: bone(-.1, .93) }, o = Object.create((flesh ? Flesh : Body).prototype), L = .42;
  const v = () => new V(), bind = (b, p, n) => [{ b, w: 1, p: new V(...p), n: new V(...n), u: new V(0, 1, 0) }];
  const nodes = []; for (const side of [1, -1]) for (let i = 0; i < 24; i++) { const a = i % 4 * 1.57, y = -.02 * i, p = [side * .05 + .1 * Math.sin(a), y, .1 * Math.cos(a)]; nodes.push({ side, row: i / 4 | 0, butt: i < 16, deg: a * 57, hz: 4, k: .8, area: 1, c: p, bind: bind(B.hips, p, [Math.sin(a), 0, Math.cos(a)]), t: v(), t0: v(), tp: v(), n: v(), u: v(), x: v(), v: v(), px: v(), d: v() }); }
  Object.assign(o, { nodes, B, L, apex: 0, ex: .4, soft: .5, on: true, ready: false, links: [], regions: [[0, 1, 2, 3]], pairs: [], near: nodes.map((_, i) => [{ j: (i + 1) % 48, w: 4 }, { j: (i + 5) % 48, w: 2 }]), data: new Float32Array(576), upH: new V(0, 1, 0), sideH: new V(1, 0, 0), thighL: new V(0, 1, 0), thighR: new V(0, 1, 0) });
  if (flesh) {
    const N = [[0, 0, 0], [.1, 0, 0], [0, .1, 0], [0, 0, .1], [.1, .1, .1]].map((p, i) => ({ s: 1, i: 1, cleft: false, pin: i === 0, bind: [{ b: B.hips, w: 1, p: new V(...p) }] }));
    Object.assign(o, { N, nT: 2, T: Int32Array.from([0, 1, 2, 3, 1, 2, 3, 4]), vol: Float64Array.from([1 / 6000, 1 / 3000]), mu: Float64Array.from([1, 1.2]), side: Int8Array.from([1, 1]), butt: Uint8Array.from([1, 0]), im: Float64Array.from([0, 3000, 3000, 3000, 3000]), inv: new Float64Array(18), bad: new Uint8Array(2), touch: [], fwd: new V() });
    for (const k of ['X', 'P', 'Ve', 'A', 'B0', 'Tv', 'Q']) o[k] = new Float64Array(15); for (const n of nodes) n.emb = [[1, .5], [4, .5]];
  }
  return o;
}
for (const flesh of [false, true]) test(`${flesh ? 'Smart Jiggle' : 'Body Mass'}: prepared on the other core it is exactly what runs live`, () => {
  const o = engine(flesh), { data, bones } = pack(o), copy = revive(structuredClone(data)), n = 40, warm = 10, mats = new Float32Array((n + warm) * bones.length * 16), live = [];
  for (let f = 0; f < n + warm; f++) {
    const y = .05 * Math.sin(f * .4); [o.B.hips, o.B.l, o.B.r].forEach((b, i) => { b.matrixWorld.elements = Array.from(Float32Array.from(new M([0, .1, -.1][i], [1, .93, .93][i] + y, y / 2).elements)); });
    bones.forEach((b, i) => mats.set(b.matrixWorld.elements, (f * bones.length + i) * 16)); o.update(1 / 30); if (f >= warm) live.push(...o.data);
  }
  const out = bake(copy, mats, bones.length, warm, 1 / 30); assert.equal(out.length, n * 576); let most = 0, moved = 0; out.forEach((v, i) => { most = Math.max(most, Math.abs(v - live[i])); moved = Math.max(moved, Math.abs(v)); }); assert.ok(moved > 1e-4, 'it moves'); assert.ok(most < 1e-6, `differs by ${most}`);
});
test('the last set may stand in for a new one only with the same body and the same engine', () => {
  const k = (sig, id = 'a') => JSON.stringify([1, id, 9, 9, 1, sig, true, [3]]);
  assert.ok(alike(k('both,.5,0,.5,mass,.5,.4'), k('both,.2,1,.9,mass,.9,.8'))); assert.ok(!alike(k('both,.5,0,.5,mass,.5,.4'), k('both,.5,0,.5,flesh,.5,.4'))); assert.ok(!alike(k('smart,.5,0,.5,mass,.5,.4'), k('both,.5,0,.5,mass,.5,.4')));
  assert.ok(!alike(k('off'), k('both,.5,0,.5,mass,.5,.4'))); assert.ok(!alike(k('off'), k('off', 'b'))); assert.ok(alike(k('off'), k('off'))); assert.ok(!alike(null, k('off')));
});
