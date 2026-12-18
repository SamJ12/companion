// V6.7.5 DJ Scratch: the song itself gets scratched in, and winds down like a turntable losing power at the end.
//
// Uploaded songs (an <audio> element routed through Web Audio, nothing decoded): before the drop the record is held
// on its first beat and "forward scratched" by hand: pushed forward (the song speeds up and slows back down), sound
// cut, pulled back to the cue, pushed again, faster each time. Then it is let go and the song plays from that spot.
// At the end, after the last note, the song slows down and drops in pitch to a halt (playbackRate with pitch kept off).
// Memory: none beyond the element that already plays the song.
//
// Built-in songs (synthesised live): the first 1.6 s and, at the end, the last 2.2 s of the song are rendered offline
// into a short clip (about 0.5 MB, dropped right after) and that clip is scratched back and forth / slowed to a stop.

const sleep = ms => new Promise(r => setTimeout(r, ms));
const frame = () => new Promise(r => requestAnimationFrame(() => r()));
function pitchFree(el, on) { try { el.preservesPitch = !on; el.webkitPreservesPitch = !on; el.mozPreservesPitch = !on; } catch { } }
// a hand push: from standstill up to full speed and back, a little faster on the way up
const bell = x => Math.sin(Math.PI * Math.pow(Math.min(1, Math.max(0, x)), .8));

// ---------------- uploaded songs: the <audio> element ----------------
async function intro(file, aborted) {
  const el = file?.el, g = file?.g, c = file?.ctx;
  if (!el || !g || !c) return true;
  const cue = file.cs || 0, open = .9;
  try {
    g.gain.cancelScheduledValues(0); g.gain.value = 0;
    pitchFree(el, true); el.playbackRate = 1; el.currentTime = cue;
    await el.play();
  } catch { pitchFree(el, false); return true; }
  // [push seconds, pull-back seconds, top speed]: slow wikka, wikka, then quicker chirps
  const moves = [[.17, .12, 2.1], [.17, .12, 2.1], [.15, .1, 2.4], [.12, .08, 2.6], [.12, .08, 2.6], [.1, .07, 2.9]];
  for (const [push, back, top] of moves) {
    if (aborted?.() || !el.src) { pitchFree(el, false); return false; }
    const t0 = performance.now();
    g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(open, c.currentTime, .004);
    for (;;) {
      const x = (performance.now() - t0) / 1000 / push;
      if (x >= 1) break;
      try { el.playbackRate = Math.max(.12, .15 + (top - .15) * bell(x)); } catch { }
      await frame();
    }
    g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, .004);
    try { el.playbackRate = 1; el.currentTime = cue; } catch { }
    await sleep(back * 1000);
  }
  if (aborted?.() || !el.src) { pitchFree(el, false); return false; }
  // let go: the song starts from the cue at normal speed, no fade-in
  try { el.pause(); el.playbackRate = 1; } catch { }
  pitchFree(el, false);
  file.noFade = true;
  g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(open, c.currentTime);
  return true;
}

// the turntable is switched off: the song slows to a stop and drops in pitch; then the round ends
function brake(file, seconds = 1.7) {
  const el = file?.el, g = file?.g, c = file?.ctx;
  if (!el || !c || file.braking) return;
  file.braking = true; file.fading = true;
  pitchFree(el, true);
  const t = c.currentTime;
  if (g) { const v = g.gain.value; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + seconds * .55); g.gain.linearRampToValueAtTime(0, t + seconds); }
  if (file.lp) { const f = file.lp.frequency; f.cancelScheduledValues(t); f.setValueAtTime(18000, t); f.exponentialRampToValueAtTime(350, t + seconds); }
  const t0 = performance.now();
  const step = () => {
    if (file.braked || !el.src) return;
    const x = (performance.now() - t0) / 1000 / seconds;
    if (x >= 1) {
      try { el.pause(); el.playbackRate = 1; } catch { }
      pitchFree(el, false);
      file.braked = true; // the dance game ends the round on this
      return;
    }
    try { el.playbackRate = Math.max(.07, Math.pow(1 - x, 1.6)); } catch { }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------------- built-in songs: render a short clip offline, scratch / stop the clip ----------------
async function renderClip(make, ev, from, len, sr) {
  const oc = new OfflineAudioContext(2, Math.ceil(sr * len), sr);
  const s = make(oc);
  s.fadeIn(0);
  for (const e of ev) {
    if (e.t < from - .05) continue;
    if (e.t > from + len - .1) break;
    try { s.play(e, Math.max(0, e.t - from)); } catch { }
  }
  const buf = await oc.startRendering();
  try { s.kill(); } catch { }
  return buf;
}
function reversed(c, buf) {
  const r = c.createBuffer(buf.numberOfChannels, buf.length, buf.sampleRate);
  for (let ch = 0; ch < buf.numberOfChannels; ch++) { const a = buf.getChannelData(ch), b = r.getChannelData(ch); for (let i = 0, n = a.length; i < n; i++) b[i] = a[n - 1 - i]; }
  return r;
}
function rateCurve(top, n = 32) { const k = new Float32Array(n); for (let i = 0; i < n; i++) k[i] = Math.max(.08, .1 + (top - .1) * bell(i / (n - 1))); return k; }
function travelled(curve, dur) { let s = 0; for (const v of curve) s += v; return s / curve.length * dur; }

async function introSynth({ ctx: c, make, ev, aborted }) {
  if (!c || !make || !ev?.length) return true;
  let fwd, rev;
  try { fwd = await renderClip(make, ev, 0, 1.6, c.sampleRate); rev = reversed(c, fwd); } catch (e) { console.warn('scratch render', e); return true; }
  if (aborted?.()) return false;
  const out = c.createGain(); out.gain.value = .85; out.connect(c.destination);
  const L = fwd.duration, nodes = [out];
  let t = c.currentTime + .05, pos = 0;
  const play = (buf, offset, dur, top) => {
    const src = c.createBufferSource(); src.buffer = buf;
    const g = c.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .006); g.gain.setValueAtTime(1, t + dur - .012); g.gain.linearRampToValueAtTime(0, t + dur);
    const curve = rateCurve(top);
    src.playbackRate.setValueCurveAtTime(curve, t, dur);
    src.connect(g).connect(out);
    src.start(t, Math.max(0, Math.min(L - .01, offset))); src.stop(t + dur + .02);
    nodes.push(src, g);
    t += dur;
    return travelled(curve, dur);
  };
  // baby scratch: you hear the record both ways, faster each time
  const moves = [[.17, .13, 2.1], [.17, .13, 2.1], [.15, .11, 2.4], [.12, .09, 2.7], [.12, .09, 2.7]];
  for (const [push, back, top] of moves) {
    pos += play(fwd, pos, push, top);
    pos = Math.max(0, pos - play(rev, L - pos, back, top * .8));
  }
  const end = t;
  while (c.currentTime < end) { if (aborted?.()) break; await sleep(30); }
  setTimeout(() => { for (const n of nodes) { try { n.disconnect(); } catch { } } }, 200);
  return !aborted?.();
}

async function brakeSynth({ ctx: c, make, ev, from, live, seconds = 1.7 }) {
  if (!c || !make) return;
  let buf;
  try { buf = await renderClip(make, ev, from, 2.2, c.sampleRate); } catch (e) { console.warn('brake render', e); return; }
  const t = c.currentTime + .03;
  // hand over from the live synth to the clip, then slow the clip down to a stop
  try { const lg = live.out.gain; lg.cancelScheduledValues(t); lg.setValueAtTime(lg.value, t); lg.linearRampToValueAtTime(0, t + .04); } catch { }
  const src = c.createBufferSource(); src.buffer = buf;
  src.playbackRate.setValueAtTime(1, t); src.playbackRate.exponentialRampToValueAtTime(.07, t + seconds);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(18000, t); lp.frequency.exponentialRampToValueAtTime(350, t + seconds);
  const g = c.createGain(); g.gain.setValueAtTime(.85, t); g.gain.setValueAtTime(.85, t + seconds * .55); g.gain.linearRampToValueAtTime(0, t + seconds);
  src.connect(lp).connect(g).connect(c.destination);
  src.start(t, .03); src.stop(t + seconds + .05);
  src.onended = () => { for (const n of [src, lp, g]) { try { n.disconnect(); } catch { } } };
}

window.__scratch = {
  intro: (file, aborted) => intro(file, aborted).catch(e => { console.warn('scratch', e); return true; }),
  introSynth: o => introSynth(o).catch(e => { console.warn('scratch', e); return true; }),
  brake: (file, s) => { try { brake(file, s); } catch (e) { console.warn('brake', e); } },
  brakeSynth: o => { brakeSynth(o).catch(e => console.warn('brake', e)); }
};
