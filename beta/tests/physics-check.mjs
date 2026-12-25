// Run with node --test beta/tests/physics-check.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { STEPS, costs, report } from '../physics-check.js';
test('each part is the difference it makes', () => { assert.deepEqual(costs([100, 40, 90, 32, 28]), { calculation: 10, skin: 60, chest: 4, all: 72 }); assert.equal(costs([16.6, 16.7, 16.6, 16.6, 16.6]).skin, 0); });
test('the report names every step', () => { const t = report(STEPS.map(([name], i) => ({ name, ms: [100, 40, 90, 32, 28][i], cpu: 3 })), 'x'); assert.match(t, /Everything on: 10 fps/); assert.match(t, /skin 60 ms, calculation 10 ms/); assert.match(t, /All physics off: 36 fps/); });
