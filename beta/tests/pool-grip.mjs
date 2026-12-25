// The finger on the cue: a pull, or aiming? Run with node --test beta/tests/pool-grip.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { wants } from '../../src/pool/grip.js';
test('a pull down, also in the arc of a thumb', () => { for (const [x, y] of [[0, 8], [4, 8], [-9, 16], [12, 21], [-20, 40]]) assert.equal(wants(x, y), 'pull', x + ',' + y); });
test('sideways and up is aiming', () => { for (const [x, y] of [[-15, 0], [16, 5], [-20, 10], [0, -15], [14, -6]]) assert.equal(wants(x, y), 'aim', x + ',' + y); });
test('a finger that only rests changes nothing', () => { for (const [x, y] of [[0, 0], [3, 5], [-10, 4], [6, -8], [12, 6]]) assert.equal(wants(x, y), '', x + ',' + y); });
