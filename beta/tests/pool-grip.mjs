// The finger on the cue (src/pool/grip.js, src/pool/game.js)
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { pulls } from '../../src/pool/grip.js';
test('down is a pull, whichever way the thumb slips', () => { for (const y of [7, 8, 16, 40]) assert.equal(pulls(y), true, String(y)); });
test('sideways, up or resting changes nothing', () => { for (const y of [0, 5, -6, -15, -40]) assert.equal(pulls(y), false, String(y)); });
test('the aim is locked from the first touch on the cue', () => {
  const s = readFileSync(new URL('../../src/pool/game.js', import.meta.url), 'utf8'), down = s.slice(s.indexOf("pw.addEventListener('pointerdown'"), s.indexOf("pw.addEventListener('pointermove'")), move = s.slice(s.indexOf("pw.addEventListener('pointermove'"), s.indexOf("pw.addEventListener('pointerup'"));
  assert.ok(down.includes('aimAtOnce()')); assert.ok(!/toTable|aimBy|turn \+?=/.test(move)); assert.ok(s.slice(s.indexOf("el.addEventListener('pointermove'")).includes('if (held)'));
});
