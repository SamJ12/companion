// All sounds are made on the fly: ivory clicks, cushion thumps, the pocket, chalk and a small win jingle.
let ctx = null, out = null, noise = null; export const sound = { on: true };
export function unlock() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } out = ctx.createDynamicsCompressor(); out.connect(ctx.destination); noise = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } ctx.resume?.().catch?.(() => {}); }
const env = (v, len, at = 0) => { const g = ctx.createGain(), t = ctx.currentTime + at; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out); return g; };
const tone = (f, v, len, type = 'sine', at = 0, f2 = f) => { const o = ctx.createOscillator(), t = ctx.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + len); o.connect(env(v, len, at)); o.start(t); o.stop(t + len); };
const hiss = (f, q, v, len, type = 'bandpass', at = 0) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(); s.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(env(v, len, at)); s.start(ctx.currentTime + at, Math.random() * .3, len + .02); };
let last = 0, busy = 0;
export function play(k, v = 1) {
  if (!ctx || !sound.on || ctx.state !== 'running') return; const t = ctx.currentTime; if (t - last > .02) { busy = 0; last = t; } if (busy++ > 4) return;
  const a = Math.min(1, v / 5), n = 1 + Math.random() * .08;
  if (k === 'hit') { const g = .05 + Math.pow(a, .7) * .5; tone(2350 * n, g * .55, .035); tone(3900 * n, g * .3, .02); hiss(5200, 1.2, g * .5, .018); tone(820 * n, g * .25, .03); }
  if (k === 'rail') { const g = .04 + a * .4; tone(150 * n, g, .11, 'sine', 0, 75); hiss(420, .8, g * .5, .07, 'lowpass'); }
  if (k === 'cue') { const g = .12 + a * .4; tone(1150 * n, g * .6, .03, 'triangle'); hiss(2600, 1, g * .6, .025); tone(210, g * .5, .06); }
  if (k === 'pot') { tone(190, .3, .09, 'sine', .03, 90); hiss(700, .7, .28, .1, 'lowpass', .03); for (let i = 0; i < 4; i++) { tone(260 - i * 20, .1 - i * .02, .05, 'triangle', .16 + i * .09 + Math.random() * .02); hiss(900, 1, .06, .05, 'bandpass', .16 + i * .09); } }
  if (k === 'good') [659, 988].forEach((f, i) => tone(f, .12, .3, 'triangle', i * .09));
  if (k === 'foul') [330, 247].forEach((f, i) => tone(f, .13, .28, 'triangle', i * .12));
  if (k === 'win') [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .14, .5, 'triangle', i * .1));
  if (k === 'lose') [392, 330, 262].forEach((f, i) => tone(f, .13, .5, 'triangle', i * .16));
  if (k === 'tap') tone(1500, .05, .03, 'triangle');
}
