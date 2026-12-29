import test from 'node:test'; import assert from 'node:assert/strict'; import { makeCinema, choose, SHOTS, BAR } from '../heart-cinema.js';
const box = [[-3, .25, -4.6], [3, 3, 3.6]], lying = { head: [-.55, .75, -2.7], chest: [-.55, .72, -2.4], hips: [-.55, .7, -2.1], face: [0, 1, 0], u: .9, bed: .59, box }, up = { head: [-.5, 1.4, -2.1], chest: [-.5, 1.1, -2.1], hips: [-.5, .8, -2.1], face: [0, 0, 1], u: .9, bed: .59, box }, prone = { ...lying, face: [0, -1, 0] }, d = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]));
for (const [n, b] of Object.entries({ lying, up, prone })) test(n + ': always in the room, off the bed, never in the body, never a jump inside a shot', () => {
  let s = 7; const c = makeCinema(() => (s = s * 16807 % 2147483647) / 2147483647), seen = new Set(); let was = null, name = '', cuts = 0, last = [];
  for (let i = 0; i < 60 * 240; i++) { const o = c.frame(1 / 60, b, i / 60, .3); for (let k = 0; k < 3; k++) assert.ok(o.eye[k] >= box[0][k] - .01 && o.eye[k] <= box[1][k] + .01, c.shot + ' ' + o.eye); assert.ok(o.eye[1] > .7); for (const p of [b.head, b.chest, b.hips]) assert.ok(d(o.eye, p) > .27, c.shot); assert.ok(o.fov >= 12 && o.fov <= 62);
    if (c.shot !== name) { cuts++; name = c.shot; assert.ok(!last.slice(-4).includes(name)); last.push(name); seen.add(name); } else assert.ok(d(o.eye, was) < .02, 'jump in ' + name); was = o.eye; }
  assert.ok(cuts > 40 && cuts < 95, String(cuts)); assert.ok(seen.size >= SHOTS.length - 3);
});
test('cuts fall on the bar', () => { const c = makeCinema(); let name = '', b0 = -1; for (let i = 0; i < 60 * 60; i++) { const pos = i / 60 + .3; c.frame(1 / 60, lying, pos); if (c.shot !== name) { if (name) assert.ok(Math.min(pos % BAR, BAR - pos % BAR) < .02, String(pos % BAR)); name = c.shot; } } });
test('a hidden face gets no close-up', () => { for (let i = 0; i < 300; i++) assert.ok(!choose(prone).shot.face); });
