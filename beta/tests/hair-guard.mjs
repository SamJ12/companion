import test from 'node:test'; import assert from 'node:assert/strict'; import { Slice } from '../hair-guard.js';
// a straight body: 12 cm to each side, 8 cm deep to the back and 10 cm to the front, from 0 to 45 cm
const rows = Array.from({ length: 4 }, () => [.12, 0, .08, .10]); rows.bottom = 0; rows.top = .45;
const bone = (e = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) => ({ matrixWorld: { elements: e } });
const make = e => { const s = new Slice(bone(e), [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]], rows, 0, .45); s.place(); return s; };
test('hair in her back is put back on it, with room for the lock', () => { const s = make(); assert.ok(Math.abs(s.depth(0, .2, .05, .02) - .05) < 1e-9); assert.equal(s.side, 0); });
test('hair outside, above, below and in front of her is left alone', () => { const s = make(); for (const p of [[0, .2, .2], [.2, .2, 0], [0, .5, 0], [0, -.1, 0], [0, .2, -.2]]) assert.equal(s.depth(...p, .01), 0); });
test('what slid off her back hangs beside her', () => { const s = make(); const d = s.depth(-.11, .2, -.03, 0); assert.ok(d > 0 && d < .02); assert.equal(s.side, -1); });
test('it bends with her: lying face down, up is her back', () => { const s = make([1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 1, 0, 1]); assert.ok(s.depth(0, 1.05, -.2, 0) > .029); assert.equal(s.depth(0, 1.1, -.2, 0), 0); });
