import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window ??= globalThis; globalThis.localStorage ??= { getItem: () => null, setItem() { }, removeItem() { } };
const { poseUrl } = await import('../text-motion.js'), { BONES } = await import('../pose-editor.js');

test('poses for Claude: every bone and the angle arrive, and four of them still fit into a link', () => {
  const m = i => ({ id: 'mabcdefgh' + i, name: 'Müde & süß ' + i, thumb: 'data:secret', pose: { p: [.0123, .9876, -.1111], q: Object.fromEntries(BONES.map(b => [b, [-.12345, .23456, -.34567, .87654]])) }, view: { yaw: -1.2345, pitch: .1234, dist: 2.1234, at: [.0123, .9234, -.0123], fov: 30, aspect: .4621 }, look: true, face: 'laugh' });
  const url = poseUrl([0, 1, 2, 3].map(m)), u = new URL(url), b = JSON.parse(u.searchParams.get('body'));
  assert.ok(url.length < 8000, 'link: ' + url.length); assert.match(u.searchParams.get('title'), /^\[Pose\] /); assert.ok(!url.includes('secret'));
  assert.equal(b.poses.length, 4); assert.equal(b.poses[0].q.length, BONES.length); assert.deepEqual(b.poses[1].view, m(1).view); assert.equal(b.poses[2].name, 'Müde & süß 2'); assert.equal(b.poses[0].look, true); assert.equal(b.poses[0].face, 'laugh');
});
