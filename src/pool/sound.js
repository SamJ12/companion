// Pool sounds: a clean recorded click with its own natural ring (clips.js), nothing added underneath. Louder and brighter the
// harder the hit, and from where it happens on the table: near or far, left or right.
import CLIPS from './clips.js';
let last_ = null, ctx = null, out = null, hush = null, ready = null; const buf = {}; export const sound = { on: true };

export function build(c, dest = c.destination) {          // c: any audio context (also an offline one, for tests)
  ctx = c; hush = c.createGain(); out = c.createGain(); out.gain.value = 2.1; const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 5; lim.attack.value = .003; lim.release.value = .12;
  const soft = c.createWaveShaper(), cv = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 1.2) / Math.tanh(1.2) * .92; } soft.curve = cv; soft.oversample = '2x'; out.connect(hush); hush.connect(lim).connect(soft).connect(dest); last_ = soft;   // never harsh, however many balls meet
  return Promise.all(Object.entries(CLIPS).map(([k, v]) => { const s = atob(v), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Promise(r => c.decodeAudioData(a.buffer, x => { buf[k] = x; r(); }, r)); }));
}
export function unlock(shared) { if (!ctx) { let c = shared; try { c ||= new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } ready = build(c); } if (!shared) ctx.resume?.()?.catch?.(() => {}); return ready; }
const place = p => { const g = ctx.createGain(); g.gain.value = p ? Math.min(1.1, 1.5 / (.6 + p.d * .7)) : 1; if (p && ctx.createStereoPanner) { const s = ctx.createStereoPanner(); s.pan.value = Math.max(-.7, Math.min(.7, p.pan)); g.connect(s).connect(out); } else g.connect(out); return g; };
// one recording, played to its end; soft hits are duller, like the real thing
const clip = (k, v, to, at = 0, bright = 1, rate = 1) => { if (!buf[k]) return; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = buf[k]; s.playbackRate.value = rate * (.97 + Math.random() * .06); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = 1500 + bright * 15000; g.gain.value = v; s.connect(f).connect(g).connect(to); s.start(ctx.currentTime + at); };
const chime = (f, v, len, at) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(v * .001, t + len); g.gain.linearRampToValueAtTime(0, t + len + .01); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); };
let last = 0, busy = 0;
// k: what happened, v: speed in m/s, p: { pan, d } from where you stand, at: seconds from now
export function play(k, v = 1, p = null, at = 0) {
  if (!ctx || !sound.on || (ctx.state !== 'running' && !ctx.startRendering)) return; const t = ctx.currentTime + at; if (Math.abs(t - last) > .018) { busy = 0; last = t; } if (busy++ > 7) return; const a = Math.min(1, v / 5.5);
  if (k === 'hit') clip('ball', .05 + Math.pow(a, .8) * .95, place(p), at, .12 + a * .88, .98 + a * .08);
  if (k === 'rail') clip('cushion', .06 + a * .7, place(p), at, .2 + a * .5);
  if (k === 'cue') clip('cue', .25 + a * .65, place(p), at, .3 + a * .7);
  if (k === 'pot') clip('pocket', .4 + a * .45, place(p), at + .02, .55, .96);
  if (k === 'good') { chime(784, .06, .5, at); chime(1175, .05, .7, at + .09); }
  if (k === 'foul') { chime(330, .07, .45, at); chime(262, .07, .65, at + .13); }
  if (k === 'win') [523, 659, 784, 1047].forEach((f, i) => chime(f, .07, .9, at + i * .12));
  if (k === 'lose') [392, 330, 262].forEach((f, i) => chime(f, .07, .8, at + i * .17));
  if (k === 'tap') chime(1320, .018, .06, at);
}
export const cut = () => { try { last_.disconnect(); } catch { } };   // the table is gone: leave the app's sound as it was
export const fadeOut = sec => { if (ctx) hush.gain.setTargetAtTime(0, ctx.currentTime, sec / 4); };
export const fadeIn = () => { if (ctx) { hush.gain.cancelScheduledValues(ctx.currentTime); hush.gain.setValueAtTime(1, ctx.currentTime); } };
// a shot heard in the dark, for the way in
export const darkShot = () => { play('cue', 3.2, { pan: .2, d: 1.4 }); play('hit', 4.4, { pan: 0, d: 1.5 }, .24); play('hit', 2.4, { pan: -.3, d: 1.8 }, .37); play('hit', 1.1, { pan: .35, d: 2 }, .58); play('pot', 2.4, { pan: -.45, d: 1.7 }, .86); };
