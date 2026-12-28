// The dials: weight and muscle are mixed as one shape, nothing is left over at zero
import test from 'node:test'; import assert from 'node:assert/strict';
globalThis.window ||= {}; globalThis.document ||= {}; window.localStorage ||= { getItem: () => null, setItem() { } }; globalThis.setInterval = () => 0;   // the app's timers would keep the test open
const { amounts, LOOKS, DIALS } = await import('../body-studio.js');
test('at zero she is exactly herself', () => { assert.deepEqual(amounts({}), {}); assert.deepEqual(amounts(LOOKS.Original), {}); });
test('weight and muscle together', () => { const a = amounts({ muscle: 1, weight: -1 }); assert.deepEqual(a, { 'm:max:min': 1 }); const b = amounts({ muscle: .5 }); assert.deepEqual(b, { 'm:max:average': .5 }); });
test('every look uses dials that exist, within reach', () => { const k = DIALS.map(d => d[0]); for (const l of Object.values(LOOKS)) for (const n in l) { assert.ok(k.includes(n)); assert.ok(Math.abs(l[n]) <= 1); } });
// the compiled arithmetic (tools/body/fit.c) and its plain twin for browsers without WebAssembly must agree
test('compiled and plain arithmetic give the same numbers', async () => {
  const { kernel } = await import('../body/kernel.js?v=1'), run = async plain => {
    const C = await kernel(plain), put = (T, a) => { const p = C.alloc(a.length * T.BYTES_PER_ELEMENT); new T(C.memory.buffer, p, a.length).set(a); return p; }, get = (p, n) => [...new Float32Array(C.memory.buffer, p, n)], n = 40, R = i => Math.sin(i * 12.9898) * .5;
    const pos = put(Float32Array, Array.from({ length: n * 3 }, (_, i) => R(i))), si = put(Uint16Array, Array.from({ length: n * 4 }, (_, i) => i % 2)), sw = put(Float32Array, Array.from({ length: n * 4 }, (_, i) => [.6, .4, 0, 0][i % 4])), mats = put(Float64Array, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, .1, 0, 1, 0, 0, -1.1, 0, 0, 1.1, 0, 0, 1.1, 0, 0, 0, .2, 0, 0, 1]);
    const world = put(Float32Array, new Float32Array(n * 3)), inv = put(Float32Array, new Float32Array(n * 9)), w = put(Float32Array, new Float32Array(n * 14)), size = put(Float32Array, new Float32Array(n)); C.skin(n, pos, si, sw, mats, put(Uint8Array, [1, 1]), put(Uint8Array, [0, 1]), mats, world, inv, w, size); return { fast: C.fast, out: [...get(world, n * 3), ...get(inv, n * 9), ...get(size, n)] };
  }; const a = await run(false), b = await run(true); assert.equal(a.fast, true); assert.equal(b.fast, false); assert.ok(a.out.some(x => Math.abs(x) > .1)); a.out.forEach((x, i) => assert.ok(Math.abs(x - b.out[i]) < 1e-5 * Math.max(1, Math.abs(x))));
});
