// Pool sounds in a room. Every hit is a recorded click (clips.js) that dies away naturally, the ring of the ball itself, and
// the room answering: early echoes, then a soft tail. Hits come from where they happen on the table, near or far, left or
// right, and rolling balls murmur on the cloth.
import CLIPS from './clips.js';
let ctx = null, out = null, room = null, hush = null, roll = null, noise = null; const buf = {}; export const sound = { on: true };
// How long each recording may sound before it has faded (they were cut short at the source, so they are faded by hand)
const LEN = { ball: .07, cue: .058, cushion: .115, pocket: .135 };

export function build(c, dest = c.destination) {          // c: any audio context (also an offline one, for tests)
  ctx = c; hush = c.createGain(); const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .002; lim.release.value = .18; out = c.createGain(); out.gain.value = 2.7; out.connect(hush); const soft = c.createWaveShaper(), cv = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 1.25) / Math.tanh(1.25) * .92; } soft.curve = cv; soft.oversample = '2x'; hush.connect(lim).connect(soft).connect(dest);   // never harsh, however many balls meet
  // the room: a few early echoes off the walls, then 1.7 seconds of tail that gets darker as it fades
  const sr = c.sampleRate, N = Math.floor(sr * 1.7), ir = c.createBuffer(2, N, sr);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < N; i++) { const t = i / sr, a = .1 + .72 * Math.min(1, t / .7); lp += (Math.random() * 2 - 1 - lp) * (1 - a); d[i] = lp * Math.pow(10, -3 * t / 1.35) * Math.min(1, t / .012) * (1 - i / N); }
    for (const [ms, g] of [[13, .5], [19, .42], [27, .34], [38, .27], [53, .2], [71, .14]]) d[Math.floor(sr * (ms + ch * 2.3) / 1000)] += g * (ch ? .9 : 1); }
  room = c.createGain(); const conv = c.createConvolver(); conv.buffer = ir; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 180; const wet = c.createGain(); wet.gain.value = 1.15; room.connect(hp).connect(conv).connect(wet).connect(out);
  noise = c.createBuffer(1, sr * 2, sr); const n = noise.getChannelData(0); let b = 0; for (let i = 0; i < n.length; i++) { b = b * .97 + (Math.random() * 2 - 1) * .1; n[i] = b; } for (let i = 0; i < 2000; i++) n[i] = n[i] * i / 2000 + n[n.length - 2000 + i] * (1 - i / 2000);
  return Promise.all(Object.entries(CLIPS).map(([k, v]) => { const s = atob(v), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Promise(r => c.decodeAudioData(a.buffer, x => { buf[k] = x; r(); }, r)); }));
}
let ready = null;
export function unlock(shared) { if (!ctx) { let c = shared; try { c ||= new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } ready = build(c); } ctx.resume?.()?.catch?.(() => {}); return ready; }

// where a sound sits: a pan, how near it is, how much room you hear
const place = (p, wet) => { const g = ctx.createGain(), w = ctx.createGain(), near = p ? Math.min(1.15, 1.5 / (.55 + p.d * .75)) : 1; g.gain.value = near; w.gain.value = wet * (.75 + .25 * near); let head = g; if (p && ctx.createStereoPanner) { const s = ctx.createStereoPanner(); s.pan.value = Math.max(-.75, Math.min(.75, p.pan)); g.connect(s); head = s; } head.connect(out); head.connect(w).connect(room); return g; };
const clip = (k, v, to, { rate = 1, at = 0, bright = 1 } = {}) => { if (!buf[k]) return; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(), t = ctx.currentTime + at, r = rate * (.96 + Math.random() * .08), L = LEN[k] / r; s.buffer = buf[k]; s.playbackRate.value = r; f.type = 'lowpass'; f.frequency.value = 900 + bright * 13000;
  g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + L * .12); g.gain.exponentialRampToValueAtTime(v * .001, t + L); g.gain.linearRampToValueAtTime(0, t + L + .004); s.connect(f).connect(g).connect(to); s.start(t); s.stop(t + L + .01); };
const ring = (f, v, len, to, at = 0, f2 = f) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .0015); g.gain.exponentialRampToValueAtTime(Math.max(1e-5, v * .001), t + len); g.gain.linearRampToValueAtTime(0, t + len + .01); o.connect(g).connect(to); o.start(t); o.stop(t + len + .02); };
const chime = (f, v, len, at) => ring(f, v, len, place(null, .5), at);
let last = 0, busy = 0;
// k: what happened, v: speed in m/s, p: { pan, d } from where you stand, at: seconds from now
export function play(k, v = 1, p = null, at = 0) {
  if (!ctx || !sound.on || (ctx.state !== 'running' && !ctx.startRendering)) return; const t = ctx.currentTime + at; if (Math.abs(t - last) > .018) { busy = 0; last = t; } if (busy++ > 7) return;
  const a = Math.min(1, v / 5.5), n = .97 + Math.random() * .06;
  if (k === 'hit') { const g = .05 + Math.pow(a, .8) * .85, to = place(p, .34 + .2 * a); clip('ball', g, to, { at, bright: .12 + a * .88, rate: 1.02 }); ring(1720 * n, g * .16, .1 + a * .07, to, at); ring(2960 * n, g * .1, .06 + a * .05, to, at); ring(4650 * n, g * .05 * a, .05, to, at); }
  if (k === 'rail') { const g = .06 + a * .6, to = place(p, .3); clip('cushion', g, to, { at, bright: .05 + a * .3 }); ring(118 * n, g * .55, .2, to, at, 72); }
  if (k === 'cue') { const g = .22 + a * .62, to = place(p, .32); clip('cue', g, to, { at, bright: .3 + a * .6 }); ring(640 * n, g * .14, .09, to, at); ring(1380 * n, g * .1, .07, to, at); }
  if (k === 'pot') { const g = .4 + a * .35, to = place(p, .42); clip('pocket', g, to, { at: at + .02, bright: .25 }); ring(150, g * .4, .24, to, at + .02, 84); [[.17, .16, .8], [.29, .1, .74], [.4, .06, .7]].forEach(([d, q, r]) => { clip('ball', g * q, to, { at: at + d, rate: r, bright: .12 }); ring(210, g * q * .5, .1, to, at + d, 150); });
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), e = ctx.createGain(); s.buffer = noise; s.playbackRate.value = .8; f.type = 'lowpass'; f.frequency.value = 420; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.5 * g, t + .45); e.gain.exponentialRampToValueAtTime(.0005, t + 1.25); s.connect(f).connect(e).connect(to); s.start(t); s.stop(t + 1.3); }   // and it rolls away under the table
  if (k === 'good') { chime(784, .06, .7, at); chime(1175, .05, 1, at + .09); }
  if (k === 'foul') { chime(330, .07, .6, at); chime(262, .07, .9, at + .13); }
  if (k === 'win') [523, 659, 784, 1047].forEach((f, i) => chime(f, .07, 1.3, at + i * .12));
  if (k === 'lose') [392, 330, 262].forEach((f, i) => chime(f, .07, 1.1, at + i * .17));
  if (k === 'tap') chime(1320, .02, .09, at);
}
// balls rolling on cloth: energy is the sum of their speeds
export function rolling(e) {
  if (!ctx || ctx.state !== 'running') return; if (!roll) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = .5; f.frequency.value = 240; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(); roll = { g, f }; }
  const v = sound.on ? Math.min(.11, .028 * Math.sqrt(e)) : 0; roll.g.gain.setTargetAtTime(e > .02 ? v : 0, ctx.currentTime, .09); roll.f.frequency.setTargetAtTime(190 + Math.min(420, e * 60), ctx.currentTime, .1);
}
export const fadeOut = sec => { if (ctx) hush.gain.setTargetAtTime(0, ctx.currentTime, sec / 4); };
export const fadeIn = () => { if (ctx) { hush.gain.cancelScheduledValues(ctx.currentTime); hush.gain.setValueAtTime(1, ctx.currentTime); } };
// a shot heard in the dark, for the way in: it rings for about two and a half seconds
export const darkShot = () => { play('cue', 2.6, { pan: .25, d: 1.6 }); play('hit', 3.8, { pan: 0, d: 2 }, .24); play('hit', 2.6, { pan: -.3, d: 2.1 }, .37); play('hit', 1.2, { pan: .35, d: 2.3 }, .58); play('pot', 2, { pan: -.5, d: 2.2 }, .86); };
