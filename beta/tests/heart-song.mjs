import test from 'node:test'; import assert from 'node:assert/strict'; import { readFile } from 'node:fs/promises';
test('the background music sinks and rises on a straight, bounded line', async () => {
  globalThis.document ??= { addEventListener() { } }; const { line } = await import('../heart-song.js');
  assert.equal(line(1, 0, 10, 3, 9), 1); assert.equal(line(1, 0, 10, 3, 11.5), .5); assert.equal(line(1, 0, 10, 3, 60), 0); assert.equal(line(.5, 1, 0, 2, 1), .75);
});
test('the engine still has the line the song hooks into', async () => {
  const base = await readFile(new URL('../base.js', import.meta.url), 'utf8'); assert.equal(base.split('e=M4()*(we.talkTarget?.4:1)').length, 2);
});
