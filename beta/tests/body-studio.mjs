// The dials: weight and muscle are mixed as one shape, nothing is left over at zero
import test from 'node:test'; import assert from 'node:assert/strict';
globalThis.window ||= {}; globalThis.document ||= {}; globalThis.setInterval = () => 0;   // the app's timers would keep the test open
const { amounts, LOOKS, DIALS } = await import('../body-studio.js');
test('at zero she is exactly herself', () => { assert.deepEqual(amounts({}), {}); assert.deepEqual(amounts(LOOKS.Original), {}); });
test('weight and muscle together', () => { const a = amounts({ muscle: 1, weight: -1 }); assert.deepEqual(a, { 'm:max:min': 1 }); const b = amounts({ muscle: .5 }); assert.deepEqual(b, { 'm:max:average': .5 }); });
test('every look uses dials that exist, within reach', () => { const k = DIALS.map(d => d[0]); for (const l of Object.values(LOOKS)) for (const n in l) { assert.ok(k.includes(n)); assert.ok(Math.abs(l[n]) <= 1); } });
