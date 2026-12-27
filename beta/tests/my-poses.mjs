import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window ??= globalThis; globalThis.localStorage ??= { getItem: () => null, setItem() { }, removeItem() { } };
const { poseUrl, loopClip, validClip } = await import('../text-motion.js'), { BONES } = await import('../pose-editor.js');

test('poses for Claude: every bone and the angle arrive, and four of them still fit into a link', () => {
  const m = i => ({ id: 'mabcdefgh' + i, name: 'Müde & süß ' + i, thumb: 'data:secret', pose: { p: [.0123, .9876, -.1111], q: Object.fromEntries(BONES.map(b => [b, [-.12345, .23456, -.34567, .87654]])) }, view: { yaw: -1.2345, pitch: .1234, dist: 2.1234, at: [.0123, .9234, -.0123], fov: 30, aspect: .4621 }, look: true, face: 'laugh' });
  const url = poseUrl([0, 1, 2, 3].map(m)), u = new URL(url), b = JSON.parse(u.searchParams.get('body'));
  assert.ok(url.length < 8000, 'link: ' + url.length); assert.match(u.searchParams.get('title'), /^\[Pose\] /); assert.ok(!url.includes('secret'));
  assert.equal(b.poses.length, 4); assert.equal(b.poses[0].q.length, BONES.length); assert.deepEqual(b.poses[1].view, m(1).view); assert.equal(b.poses[2].name, 'Müde & süß 2'); assert.equal(b.poses[0].look, true); assert.equal(b.poses[0].face, 'laugh');
});

test('on repeat: the end leads back to the beginning, the motion itself stays, and one that is round already gets nothing added', () => {
  const s = Math.SQRT1_2, clip = last => ({ name: 'x', duration: 1.001, once: true, tracks: [{ b: 'hips', p: 'p', t: [0, 1], v: [0, 1, 0, 0, 1, 0] }, ...['spine', 'chest', 'neck', 'head', 'leftHand'].map(b => ({ b, p: 'q', t: [0, .5, 1], v: [0, 0, 0, 1, s, 0, 0, s, ...last] }))] });
  const open = loopClip(clip([s, 0, 0, s])), shut = loopClip(clip([0, 0, 0, -1])); assert.ok(validClip(open) && validClip(shut)); assert.equal(open.once, false);
  assert.ok(open.duration > 1.2 && open.duration < 1.8); assert.equal(shut.duration, 1);
  for (const t of open.tracks) { const n = t.p === 'q' ? 4 : 3; assert.deepEqual(t.v.slice(-n).map(x => +x.toFixed(6)), t.v.slice(0, n)); assert.ok(Math.abs(t.t.at(-1) - open.duration) < 1e-9); assert.ok(t.t.every((x, i) => !i || x > t.t[i - 1])); }
  assert.deepEqual(open.tracks[1].v.slice(0, 12), clip([s, 0, 0, s]).tracks[1].v);
});
