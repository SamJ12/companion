// V6.7.5 DJ Scratch: Dance Floor opens with turntable scratches on the 3-2-1 countdown and ends with a record stop.
// Everything is synthesised with Web Audio in the app's own audio context: no sound files, nothing kept in memory
// but one half-second noise buffer. Each sound lasts about a second; its nodes stop and disconnect themselves.

let noise = null, ctxOf = null, bus = null;

function ctx() {
  const c = window.__voice?.ctx;
  if (!c || c.state === 'closed') return null;
  if (c !== ctxOf) { // a new audio context: rebuild the shared bits once
    ctxOf = c; noise = null;
    bus = c.createGain(); bus.gain.value = .55;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    bus.connect(comp).connect(c.destination);
  }
  if (!noise) {
    noise = c.createBuffer(1, Math.round(c.sampleRate * .5), c.sampleRate);
    const d = noise.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = .97 * b + .03 * (Math.random() * 2 - 1); d[i] = (Math.random() * 2 - 1) * .5 + b * 4; }
  }
  try { c.resume?.()?.catch?.(() => { }); } catch { }
  return c;
}
const done = nodes => () => { for (const n of nodes) { try { n.disconnect(); } catch { } } };

// One hand movement on the record: the pitch rises from standstill to full speed and falls back, with a vocal-like formant
// (the classic "ahh" being scratched) plus vinyl hiss. dir < 0 is the pull back: lower, a little shorter.
function stroke(c, t, dur, peak, dir = 1, level = 1) {
  const n = 24, curve = new Float32Array(n), fcurve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1), bell = Math.sin(Math.PI * Math.pow(x, dir > 0 ? .8 : 1.25));
    curve[i] = 35 + peak * bell; fcurve[i] = 500 + peak * 5.2 * bell;
  }
  const osc = c.createOscillator(); osc.type = 'sawtooth'; osc.frequency.setValueCurveAtTime(curve, t, dur);
  const osc2 = c.createOscillator(); osc2.type = 'square'; osc2.frequency.setValueCurveAtTime(curve.map(v => v * 1.505), t, dur);
  const form = c.createBiquadFilter(); form.type = 'bandpass'; form.Q.value = 3.2; form.frequency.setValueCurveAtTime(fcurve, t, dur);
  const hiss = c.createBufferSource(); hiss.buffer = noise; hiss.playbackRate.value = .8 + Math.random() * .4;
  const hf = c.createBiquadFilter(); hf.type = 'bandpass'; hf.Q.value = 1.4; hf.frequency.setValueCurveAtTime(fcurve.map(v => v * 1.6), t, dur);
  const g = c.createGain(), hg = c.createGain(), mix = c.createGain();
  hg.gain.value = .55; mix.gain.value = .5;
  const a = 1.6 * level;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .008); g.gain.setValueAtTime(a, t + dur - .014); g.gain.linearRampToValueAtTime(0, t + dur);
  osc.connect(mix); osc2.connect(mix); mix.connect(form).connect(g); hiss.connect(hf).connect(hg).connect(g); g.connect(bus);
  for (const s of [osc, osc2, hiss]) { s.start(t); s.stop(t + dur + .02); }
  osc.onended = done([osc, osc2, hiss, form, hf, g, hg, mix]);
}

// "wik-ka": forward then back, a little faster and higher each count; the last count adds a third stroke
function count(n) {
  const c = ctx(); if (!c) return;
  const t = c.currentTime + .01, k = 4 - Math.max(1, Math.min(3, n)); // 3 → 1, 2 → 2, 1 → 3
  const peak = 300 + k * 45;
  stroke(c, t, .12, peak, 1);
  stroke(c, t + .13, .1, peak * .82, -1);
  if (k === 3) stroke(c, t + .24, .09, peak * 1.1, 1, .9);
}
// on "Let's dance!": one long forward release into the music
function go() {
  const c = ctx(); if (!c) return;
  stroke(c, c.currentTime + .01, .26, 520, 1, 1.05);
}

// The record stops: the turntable loses power, the sound drops in pitch and wobbles ("woof, woof") to a halt.
function stop() {
  const c = ctx(); if (!c) return;
  const t = c.currentTime + .02, dur = 1.6;
  const osc = c.createOscillator(); osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(190, t); osc.frequency.exponentialRampToValueAtTime(70, t + dur * .45); osc.frequency.exponentialRampToValueAtTime(18, t + dur);
  const sub = c.createOscillator(); sub.type = 'sine';
  sub.frequency.setValueAtTime(95, t); sub.frequency.exponentialRampToValueAtTime(14, t + dur);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 6;
  lp.frequency.setValueAtTime(2400, t); lp.frequency.exponentialRampToValueAtTime(120, t + dur);
  // the wobble: amplitude pulses that slow down with the record
  const wob = c.createOscillator(); wob.type = 'sine'; wob.frequency.setValueAtTime(7, t); wob.frequency.exponentialRampToValueAtTime(1.6, t + dur);
  const wg = c.createGain(); wg.gain.value = .45;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.34, t + .03); g.gain.setValueAtTime(.34, t + dur * .55); g.gain.linearRampToValueAtTime(0, t + dur);
  const am = c.createGain(); am.gain.value = .55;
  wob.connect(wg).connect(am.gain);
  const hiss = c.createBufferSource(); hiss.buffer = noise; hiss.loop = true;
  hiss.playbackRate.setValueAtTime(1, t); hiss.playbackRate.exponentialRampToValueAtTime(.12, t + dur);
  const hg = c.createGain(); hg.gain.value = .2;
  osc.connect(lp); sub.connect(lp); hiss.connect(hg).connect(lp); lp.connect(am).connect(g).connect(bus);
  for (const s of [osc, sub, wob, hiss]) { s.start(t); s.stop(t + dur + .05); }
  osc.onended = done([osc, sub, wob, wg, hiss, hg, lp, am, g]);
}

window.__scratch = {
  count: n => { try { count(n); } catch (e) { console.warn('scratch', e); } },
  go: () => { try { go(); } catch (e) { console.warn('scratch', e); } },
  stop: () => { try { stop(); } catch (e) { console.warn('scratch', e); } }
};
