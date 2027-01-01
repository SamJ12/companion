import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { trim, paint } from '../shape-worker.js';
import { wanted, wantedRecord } from '../vault-core.js';
const box = vm.createContext({}); vm.runInContext(fs.readFileSync(new URL('../boot.js', import.meta.url), 'utf8'), box); const B = box.__bootPlan;

test('the percentage only ever rises and never says 100 by itself', () => {
  const p = B.plan(.2, 0, 3000); let last = 0; for (let t = 0; t < 60000; t += 50) { const v = B.value(p, t); assert.ok(v >= last && v < .995); last = v; } assert.ok(Math.abs(B.value(p, 3000) - B.TOP) < .001);
  const late = B.plan(.97, 0, 1000); assert.ok(B.value(late, 5000) > .97 && B.value(late, 1e6) <= .99);
});
test('the rest of the way gets shorter with every step', () => { let last = Infinity; for (const k of B.ORDER) { const r = B.rest({}, k); assert.ok(r <= last && r > 0); last = r; } assert.ok(B.rest({}, 'read', .9) < B.rest({}, 'read', .1)); });
test('the intro is only for a phone that never had anything saved', () => {
  assert.equal(B.first([], null), true); assert.equal(B.first(['companion-beta:cmp_current'], null), false); assert.equal(B.first(['cmp_brain'], null), false); assert.equal(B.first([], '1'), false);
  assert.equal(B.first(['companion-beta:cmp_current'], 'due'), true);   // it was too slow to load the first time
});
test('a shape is found, cut out and turned the right way up', () => {
  const W = 20, H = 30, px = new Uint8Array(W * H * 4); for (let y = 5; y < 25; y++) for (let x = 6; x < (y < 10 ? 9 : 14); x++) px[((H - 1 - y) * W + x) * 4 + 3] = 255;   // narrow on top
  const r = trim(px, W, H); assert.deepEqual(r, { x: 6, y: 5, w: 8, h: 20, full: false }); const p = paint(px, W, H, r, 1); assert.equal(p.w, 10); assert.equal(p.data[(1 * 10 + 8) * 4 + 3], 0); assert.equal(p.data[(20 * 10 + 8) * 4 + 3], 255); assert.equal(trim(new Uint8Array(W * H * 4), W, H), null);
});
test('what the loading screen can make again is not part of the backup', () => { assert.equal(wanted('companion-beta:boot'), false); assert.equal(wanted('companion-beta:boot-seen'), false); assert.equal(wantedRecord('shape/u1'), false); assert.equal(wanted('companion-beta:cmp_current'), true); });
