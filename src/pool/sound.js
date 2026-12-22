// Sounds: recorded ball, cue, cushion and pocket (clips.js), louder and brighter the harder the hit. Small chimes for the game.
import CLIPS from './clips.js';
let ctx = null, out = null; const buf = {}; export const sound = { on: true };
export function unlock() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } out = ctx.createDynamicsCompressor(); out.threshold.value = -10; out.connect(ctx.destination);
    for (const [k, v] of Object.entries(CLIPS)) { const b = atob(v), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); ctx.decodeAudioData(a.buffer, x => buf[k] = x, () => {}); } }
  ctx.resume?.().catch?.(() => {});
}
// one recorded hit: v is loudness 0..1, softer hits are also duller, like the real thing
const clip = (k, v, rate = 1, at = 0) => { if (!buf[k]) return; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = buf[k]; s.playbackRate.value = rate * (.97 + Math.random() * .06); f.type = 'lowpass'; f.frequency.value = 2200 + v * 14000; g.gain.value = v; s.connect(f).connect(g).connect(out); s.start(ctx.currentTime + at); };
const tone = (f, v, len, at = 0) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len); };
let last = 0, busy = 0;
export function play(k, v = 1) {
  if (!ctx || !sound.on || ctx.state !== 'running') return; const t = ctx.currentTime; if (t - last > .02) { busy = 0; last = t; } if (busy++ > 5) return; const a = Math.min(1, v / 5);
  if (k === 'hit') clip('ball', .06 + Math.pow(a, .75) * .94, 1.02 + a * .06);
  if (k === 'rail') clip('cushion', .08 + a * .75);
  if (k === 'cue') clip('cue', .25 + a * .75);
  if (k === 'pot') { clip('pocket', .5 + a * .4, 1, .03); clip('ball', .1, .8, .2); clip('ball', .05, .75, .31); }
  if (k === 'good') { tone(784, .07, .5); tone(1175, .06, .7, .08); }
  if (k === 'foul') { tone(330, .07, .4); tone(262, .07, .6, .12); }
  if (k === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, .08, .9, i * .11));
  if (k === 'lose') [392, 330, 262].forEach((f, i) => tone(f, .07, .7, i * .16));
  if (k === 'tap') tone(1320, .025, .07);
}
