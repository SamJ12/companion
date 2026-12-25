// Run with node --test beta/tests/karaoke-camera.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { MODES, flight, shot, nextCut } from '../karaoke-camera.js';
test('the flight never jumps, keeps its distance, and comes back to where it began', () => {
  let was = flight(0), first = was.yaw; for (let t = 1 / 60; t < 9 * 3.6; t += 1 / 60) { const q = flight(t); assert.ok(Math.abs(q.yaw - was.yaw) < 1.2 && Math.abs(q.size - was.size) < .03 && Math.abs(q.pitch - was.pitch) < .4); assert.ok(q.size > .8 && q.size < 2.5); was = q; }
  assert.ok(Math.abs(flight(9 * 3.6 - 1e-4).yaw - first - 360) < .01 && Math.abs(flight(9 * 3.6 + 1e-4).yaw - first) < .01);   // a full turn, and on
});
test('cuts fall on the bar, never too soon and never too late', () => {
  for (const bar of [1.6, 2, 2.4, 3.2]) for (const wild of [true, false]) for (let t = 0; t < 60; t += .37) { const c = nextCut(t, bar, .4, wild), n = (c - .4) / bar; assert.ok(Math.abs(n - Math.round(n)) < 1e-6); assert.ok(c - t > 1.9 && c - t < 10, `${bar} ${c - t}`); }
});
test('a shot starts and ends where it says; every camera has a name', () => {
  const q = { yaw: [-10, 20], pitch: [1, 2], size: [2, 1], head: .2, fov: 30 }; assert.equal(shot(q, 0).yaw, -10); assert.equal(shot(q, 1).size, 1); assert.equal(new Set(MODES.map(m => m[1])).size, 5);
});
