import test from 'node:test'; import assert from 'node:assert/strict'; import { readFile } from 'node:fs/promises';
import { fingerCurves, read, pace, real, drive, hop, G } from '../scenes.js';
const d = JSON.parse(await readFile(new URL('../scenes/throw.json', import.meta.url)));
test('the take is whole: every bone, every frame, unit rotations, no jumps', () => {
  for (const k of ['walk', 'sexy']) { const t = d.takes[k]; assert.equal(t.p.length, t.n * 3); for (const s of ['left', 'right']) assert.equal(t.feet[s].length, t.n * 2);
    for (const b of d.bones) { const q = t.q[b]; assert.equal(q.length, t.n * 4); for (let i = 0; i < t.n; i++) { const [x, y, z, w] = q.slice(i * 4, i * 4 + 4); assert.ok(Math.abs(Math.hypot(x, y, z, w) - 1e4) < 40); if (i) { const p = q.slice(i * 4 - 4, i * 4); assert.ok(x * p[0] + y * p[1] + z * p[2] + w * p[3] > .8e8, k + ' ' + b + ' ' + i); } } }
    for (let i = 1; i < t.n; i++) assert.ok(Math.hypot(t.p[i * 3] - t.p[i * 3 - 3], t.p[i * 3 + 2] - t.p[i * 3 - 1]) < 900); const c = t.cue; assert.ok(c.throw < c.walk2 && c.walk2 < c.stand && c.stand < c.loop[0] && c.loop[1] <= c.end + .01); }
});
test('fingers: the wave opens from the index and closes from the little finger, without jumps', () => {
  const keys = [['T', 0, 'coil', 1], ['T', .5, 'fan', 1], ['T', 1, 'choke', -1]], c = fingerCurves(keys, 0, 9); assert.equal(c.length, 25); const base = f => c[f * 4];
  const done = (f, t) => (read(base(f), t) - base(f).v[1]) / (base(f).v[0] - base(f).v[1]); assert.ok(done(0, .4) < done(3, .4)); const shut = (f, t) => (read(base(f), t) - base(f).v[1]) / (base(f).v[2] - base(f).v[1]); assert.ok(shut(3, .9) > shut(0, .9));
  for (const x of c) for (let t = 0; t < 1.3; t += .01) assert.ok(Math.abs(read(x, t + .01) - read(x, t)) < 4);
});
test('time slows down but never stops, and real seconds only go forward', () => { for (let g = -1; g < 8; g += .02) { assert.ok(pace(g) > .3 && pace(g) <= 1); assert.ok(real(g + .02) > real(g)); } assert.ok(real(G.land) - real(G.free) > .6); });
test('the plain walk: whole, starts and ends standing, never goes backwards much', async () => {
  const w = JSON.parse(await readFile(new URL('../scenes/walk.json', import.meta.url)));
  for (const k of ['walk']) { const t = w.takes[k], z = i => t.p[i * 3 + 2]; for (const b of w.bones) assert.equal(t.q[b].length, t.n * 4); assert.ok(Math.abs(z(3) - z(0)) < 140 && Math.abs(z(t.n - 1) - z(t.n - 4)) < 140); for (let i = 1; i < t.n; i++) assert.ok(z(i) - z(i - 1) > -60 && z(i) - z(i - 1) < 900); }
});
test('the grab: whole, no jump, and the walk before it is the same walk', async () => {
  const f = async n => JSON.parse(await readFile(new URL('../scenes/' + n + '.json', import.meta.url))), g = (await f('grab')), a = g.takes.walk, w = (await f('walk')).takes.walk; assert.ok(a.grab < a.meet && a.meet < (a.n - 1) / g.fps);
  for (const b of g.bones) { const q = a.q[b]; assert.equal(q.length, a.n * 4); for (let i = 1; i < a.n; i++) { let d = 0; for (let k = 0; k < 4; k++) d += q[i * 4 + k] * q[i * 4 - 4 + k]; assert.ok(d > .85e8, b + ' ' + i); } }
  const n = Math.floor(a.grab * g.fps) - 5; for (let i = 0; i < n * 3; i++) assert.ok(Math.abs(a.p[i] - w.p[i]) <= 1);
});
test('grab and throw: whole, begins as the grab does, and the bounce dies down', async () => {
  const f = async n => JSON.parse(await readFile(new URL('../scenes/' + n + '.json', import.meta.url))), g = await f('toss'), a = g.takes.walk, b = (await f('grab')).takes.walk; assert.equal(a.grab, b.grab); assert.ok((a.n - 1) / g.fps > a.grab + G.land); assert.ok(a.stay > 300 && a.stay < a.n - 100);   // stay: where the scene ends for a character that isn't set to adult
  for (const k of g.bones) { const q = a.q[k]; assert.equal(q.length, a.n * 4); for (let i = 1; i < a.n; i++) { let d = 0; for (let j = 0; j < 4; j++) d += q[i * 4 + j] * q[i * 4 - 4 + j]; assert.ok(d > .8e8, k + ' ' + i); } }
  for (let x = 0; x < 6; x += .02) { assert.ok(drive(x) >= .55 && drive(x) <= 1.15); assert.ok(Math.abs(drive(x + .02) - drive(x)) < .05); } assert.ok(hop(.3) > .1 && hop(.75) < .04 && hop(2) === 0);
});
test('climbing on: the mattress and your body have no steps, and one knee is down before the other comes', async () => {
  const { bedY, over } = await import('../scene-contact.js');
  assert.ok(Math.abs(bedY(-2.5) - .59) < 1e-9 && Math.abs(bedY(-1.8) - .50) < 1e-9);
  for (let z = -3; z < -1.5; z += .01) assert.ok(Math.abs(bedY(z + .01) - bedY(z)) < .01);
  for (let s = .2; s < 1.4; s += .01) { const h = over(s, 0); assert.ok(h >= 0 && h < .22); assert.ok(Math.abs(over(s + .01, 0) - h) < .02); } assert.equal(over(.8, .5), 0);
  const t = JSON.parse(await readFile(new URL('../scenes/toss.json', import.meta.url))).takes.walk, C = t.touch, end = (t.n - t.stay) / 30;
  for (const k of ['knee', 'hand']) for (const s of ['left', 'right']) for (const [i, [a, b, x]] of C[k][s].entries()) { assert.ok(a < b && a < end); if (i) { assert.ok(a > C[k][s][i - 1][1]); assert.ok(x < C[k][s][i - 1][2]); } }
  assert.ok(C.hand.right[0][0] < C.knee.right[0][0] && C.knee.right[0][0] < C.knee.left[0][0] && C.lift[1] < C.knee.left[0][0]); assert.ok(C.knee.right[0][1] < C.knee.right[1][0] && C.knee.right[1][0] < C.knee.left[1][0]);
});
test('your head: a neck has an end in every direction, it follows the finger, stays while held and springs back', async () => {
  const { makeHead, neck, NECK } = await import('../scene-head.js'), o = [0, 0];
  for (let a = 0; a < 6.28; a += .1) { neck(Math.cos(a) * 900, Math.sin(a) * 900, o); assert.ok(Math.abs(o[0]) <= NECK.side + 1e-9 && o[1] <= NECK.up + 1e-9 && o[1] >= -NECK.down - 1e-9); } neck(2, 1, o); assert.ok(Math.abs(o[0] - 2) < .01);
  const h = makeHead(), s = h.state, run = t => { for (let i = 0; i < t * 60; i++) h.step(1 / 60); }; h.down(1, 100, 400); h.move(1, 200, 300); run(.1); assert.ok(s.x > 0 && s.x < 4); run(1.9); assert.ok(s.x > 9.8 && s.y > 9.8); const x = s.x; run(2); assert.ok(Math.abs(s.x - x) < .2);
  h.move(2, 0, 0); h.up(2); run(.1); assert.ok(Math.abs(s.x - x) < .2);   // a second finger changes nothing
  h.up(1); let low = 99, last = s.x; for (let i = 0; i < 240; i++) { h.step(1 / 60); assert.ok(Math.abs(s.x - last) < .6); last = s.x; low = Math.min(low, s.x); } assert.ok(low <= 0 && low > -.5); assert.equal(s.x, 0); assert.equal(s.vy, 0);
  h.down(3, 0, 0); h.move(3, 5000, 0); h.move(3, 4800, 0); run(2); neck(s.x, s.y, o); assert.ok(o[0] < 22.6);   // turning round at the end answers at once
});
test('hand on hip: her body is read as it is, close clothes count, loose ones and gaps do not', async () => {
  const { makeMap } = await import('../scene-hip.js');
  const ring = (m, kind, r, step = 4) => { for (let y = -.2; y <= .34; y += .012) for (let a = -120; a <= 120; a += step) { const x = a * Math.PI / 180; m.put(kind, r * Math.cos(x), y, r * Math.sin(x)); } };
  const near = (a, b) => assert.ok(Math.abs(a - b) < .002, a + ' is not ' + b);
  const bare = makeMap(-.2, .34); ring(bare, 2, .18, 25); assert.ok(bare.done()); near(bare.at(0, .1), .18); near(bare.at(.6, 0), .18); near(bare.gap(.2, .1, 0, .01), .01); assert.ok(bare.gap(.17, .1, 0, .01) < 0); const n = bare.normal(.5, .1, []); near(n[0], Math.cos(.5)); near(n[2], Math.sin(.5));
  const jeans = makeMap(-.2, .34); ring(jeans, 2, .18); ring(jeans, 0, .19); jeans.done(); near(jeans.at(0, .1), .19);
  const skirt = makeMap(-.2, .34); ring(skirt, 2, .18); ring(skirt, 0, .28); skirt.done(); near(skirt.at(0, .1), .18);
  const only = makeMap(-.2, .34); ring(only, 0, .21); only.done(); near(only.at(0, .1), .21); assert.equal(makeMap(-.2, .34).done(), false);
});
