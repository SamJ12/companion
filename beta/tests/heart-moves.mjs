import test from 'node:test'; import assert from 'node:assert/strict';
globalThis.window ||= { localStorage: { getItem: () => null, setItem() { } } };
const { pack, sound, ready, push, key } = await import('../heart-moves.js');
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const rot = (q, v) => mul(mul(q, [...v, 0]), [-q[0], -q[1], -q[2], q[3]]).slice(0, 3), Y = a => [0, Math.sin(a / 2), 0, Math.cos(a / 2)], X = a => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)];
const clip = (q, end = q, n = 61) => { const t = Array.from({ length: n }, (_, i) => i / 30); return { tracks: [{ b: 'hips', p: 'p', t, v: t.flatMap(() => [.1, .12, 0]) }, { b: 'hips', p: 'q', t, v: t.flatMap((_, i) => i < n - 1 ? q : end) }, { b: 'head', p: 'q', t, v: t.flatMap(() => [0, 0, 0, 1]) }] }; };
test('whichever way it was recorded, her head comes to the pillow', () => {
  for (let a = -3; a < 3.1; a += .5) for (const lie of [-Math.PI / 2, Math.PI / 2, -1.2]) { const q = mul(Y(a), X(lie)), r = ready(pack(clip(q), 'x')); assert.ok(!r.upright); const h = rot(Y(-r.yaw), rot(q, [0, 1, 0])); assert.ok(h[2] < -.85 && Math.abs(h[0]) < 1e-3, a + ' ' + lie + ' ' + h); }
  const r = ready(pack(clip([0, 0, 0, 1]), 'x')); assert.ok(r.upright); const h = rot(mul(Y(-r.yaw), X(-Math.PI / 2)), [0, 1, 0]); assert.ok(h[2] < -.99);
});
test('packed whole, and a round without a jump: a seam only where one is needed', () => {
  const m = pack(clip(X(-1.5)), 'x'); assert.ok(sound(m)); assert.equal(m.fps, 30); assert.equal(ready(m).seam, 0); assert.ok(ready(pack(clip(X(-1.5), X(-1)), 'x')).seam > .3); assert.ok(!sound({ ...m, n: 60 })); assert.ok(!sound(null));
});
test('saving is one commit on top of main, made again when main has moved, and never forced', async () => {
  const log = []; let head = 0, clash = 1; const call = async (url, o) => { const p = url.split('/companion')[1], b = o.body && JSON.parse(o.body); log.push([o.method, p, b]); assert.match(o.headers.Authorization, /^Bearer k$/); assert.ok(url.startsWith('https://api.github.com/')); const ok = j => ({ ok: true, json: async () => j });
    if (p === '/git/blobs') return ok({ sha: 'b' + b.content }); if (p.startsWith('/git/ref/')) return ok({ object: { sha: 'c' + head } }); if (p.startsWith('/git/commits/')) return ok({ tree: { sha: 't' } }); if (p === '/git/trees') return ok({ sha: 'T' }); if (p === '/git/commits') return ok({ sha: 'new' }); if (o.method === 'PATCH') { if (clash-- > 0) { head++; return { ok: false, status: 422 }; } return ok({}); } };
  assert.equal(await push({ a: '1', b: '2' }, 'k', 'm', call), 'new'); assert.equal(log.filter(l => l[1] === '/git/blobs').length, 2); const c = log.filter(l => l[1] === '/git/commits'); assert.deepEqual(c.map(l => l[2].parents[0]), ['c0', 'c1']); for (const l of log) if (l[0] === 'PATCH') assert.equal(l[2].force, false); assert.deepEqual(log.find(l => l[1] === '/git/trees')[2].tree.map(x => x.path), ['a', 'b']);
  await assert.rejects(push({ a: '1' }, 'k', 'm', async () => ({ ok: false, status: 403 })), e => e.friendly && e.key); assert.ok(key.looks('github_pat_' + 'a'.repeat(30)) && !key.looks('hello'));
});
