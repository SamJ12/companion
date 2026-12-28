import test from 'node:test'; import assert from 'node:assert/strict'; import { readFile } from 'node:fs/promises';
test('the background music sinks and rises on a straight, bounded line', async () => {
  globalThis.document ??= { addEventListener() { } }; const { line } = await import('../heart-song.js');
  assert.equal(line(1, 0, 10, 3, 9), 1); assert.equal(line(1, 0, 10, 3, 11.5), .5); assert.equal(line(1, 0, 10, 3, 60), 0); assert.equal(line(.5, 1, 0, 2, 1), .75);
});
test('the engine still has the line the song hooks into', async () => {
  const base = await readFile(new URL('../base.js', import.meta.url), 'utf8'); assert.equal(base.split('e=M4()*(we.talkTarget?.4:1)').length, 2);
});
test('the chirp in front of every piece is found, however much silence a browser adds', async () => { const { chirpAt } = await import('../heart-song.js'); for (const rate of [44100, 48000]) for (const at of [.05, .0751, .1]) { const x = new Float32Array(rate); for (let i = 0; i < .02 * rate; i++) { const t = i / rate; x[Math.round(at * rate) + i] = .4 * Math.sin(2 * Math.PI * (1000 * t + 125000 * t * t)) * Math.sin(Math.PI * t / .02); } assert.ok(Math.abs(chirpAt(x, rate) - at) < 1e-4); } });
