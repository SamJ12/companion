// V6.13.7 Pool's helping lines: what they promise is what the real shot does.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../../src/pool/physics.js';
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const EASY = { obj: { len: 2.6, rails: 2 }, cue: { len: .75, rails: 1 }, bank: { len: 1.5, rails: 2 } }, MEDIUM = { obj: { len: .62, rails: 0 }, cue: { len: .16, rails: 0 }, bank: { len: 0, rails: 0 } };
const table = n => { const b = [P.makeBall(0, 0, 0)]; const put = k => { let x, z; do { x = (rnd() * 2 - 1) * (P.HX - .05); z = (rnd() * 2 - 1) * (P.HZ - .05); } while (!P.free(b, x, z, -1)); return P.makeBall(k, x, z); }; b.pop(); for (let i = 0; i < n; i++) b.push(put(i)); return b; };
test('a ball the line sends into a pocket goes down there, at the power shown', () => {
  let pots = 0, right = 0;
  for (let i = 0; i < 160; i++) {
    const B = table(7), s = P.geometry(B, null, B[0].x, B[0].z)[0]; if (!s) continue; const p = .45 + rnd() * .3, aim = s.aim + (rnd() - .5) * .02, f = P.foresee(B, aim, p, 0, 0, false, EASY); if (f.obj?.end !== 'pot') continue; pots++;
    const C = P.cloneBalls(B); P.strike(C[0], aim, p); const ev = P.run(C); if (ev.some(e => e.k === 'pot' && e.n === f.n && e.p === f.obj.pocket)) right++;
  }
  assert.ok(pots > 25, pots + ' pots seen'); assert.equal(right, pots);
});
test('soft and hard shots leave along the same line', () => {
  for (let i = 0; i < 60; i++) {
    const B = table(5), s = P.geometry(B, null, B[0].x, B[0].z)[0]; if (!s) continue; const way = p => P.foresee(B, s.aim, p, 0, 0, false, MEDIUM), a = way(.45), b = way(.9); if (!a.obj || a.obj.pts.length < 6 || b.obj.pts.length < 6 || a.n !== b.n) continue;
    const dir = q => { const [u, v] = [q.obj.pts[0], q.obj.pts[5]]; return Math.atan2(v[1] - u[1], v[0] - u[0]); }; assert.ok(Math.abs(Math.sin(dir(a) - dir(b))) < .02);
  }
});
test('medium never shows a bounce; easy does; neither goes on for ever', () => {
  let turned = 0; for (let i = 0; i < 120; i++) { const B = table(4), aim = Math.atan2(B[1].z - B[0].z, B[1].x - B[0].x) + (rnd() - .5) * .05, m = P.foresee(B, aim, .6, 0, 0, false, MEDIUM), e = P.foresee(B, aim, .6, 0, 0, false, EASY); if (m.obj) { assert.ok(!m.obj.turn && m.obj.len < .66); } if (e.obj?.turn) turned++; if (e.obj) assert.ok(e.obj.len < 2.7 && e.obj.pts.length < 320); }
  assert.ok(turned > 20);
});
test('quick enough to follow a finger', () => { const B = table(16), t = performance.now(); for (let i = 0; i < 100; i++) P.foresee(B, i * .0628, .5, 0, 0, false, EASY); const ms = (performance.now() - t) / 100; console.log(ms.toFixed(2) + ' ms a shot'); assert.ok(ms < 12); });
