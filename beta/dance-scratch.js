// V6.7.5 DJ Scratch: the song itself gets scratched in, and winds down like a turntable losing power at the end.
//
// Uploaded songs (an <audio> element routed through Web Audio, nothing decoded; V6.7.7): the song plays into a short
// delay line whose length is moved on the audio clock, like a hand on the record: you hear the song itself go forwards
// and backwards (a baby scratch), then it is let go and plays from its first beat. At the end the delay grows so the
// song slows to a stop and drops in pitch. iPhone-safe: nothing is changed on the element while it plays.
// Memory: the delay line, at most 4 s of audio (about 1.4 MB).
//
// Built-in songs (synthesised live): the first 1.6 s and, at the end, the last 2.2 s of the song are rendered offline
// into a short clip (about 0.5 MB, dropped right after) and that clip is scratched back and forth / slowed to a stop.

const sleep = ms => new Promise(r => setTimeout(r, ms));
// a hand push: from standstill up to full speed and back, a little faster on the way up
const bell = x => Math.sin(Math.PI * Math.pow(Math.min(1, Math.max(0, x)), .8));

// ---------------- uploaded songs: the <audio> element, scratched through a moving delay line ----------------
// The song plays into a delay line. Output position = time - delay, so changing the delay moves "the record":
// delay growing as fast as time = record held, faster = record pulled back (the song plays backwards), slower = pushed.
// All of it is scheduled on the audio clock (iPhone-safe: no speed changes or seeks on the element while scratching).
const SR = 200; // automation points per second
// song -> game's volume (g) -> delay line (the record) -> fader (the DJ's crossfader) -> speakers
function delayLine(file) {
  const g = file.g, c = file.ctx;
  if (g.__scratch && g.__scratch.dl.context === c) return g.__scratch;
  const dl = c.createDelay(4), fd = c.createGain(); dl.delayTime.value = 0; fd.gain.value = 1;
  try { g.disconnect(); } catch { }
  g.connect(dl).connect(fd).connect(c.destination);
  return (g.__scratch = { dl, fd });
}
const ease = x => .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));

async function intro(file, aborted) {
  const el = file?.el, g = file?.g, c = file?.ctx;
  if (!el || !g || !c) return true;
  const { dl, fd } = delayLine(file), cue = file.cs || 0, open = .9, pre = .35;
  // [push seconds, pull-back seconds, how far the record moves]: wikka, wikka, then quicker
  const moves = [[.17, .13, .22], [.17, .13, .22], [.15, .11, .2], [.12, .09, .17], [.12, .09, .17], [.1, .08, .15]];
  const total = pre + moves.reduce((s, m) => s + m[0] + m[1], 0);
  const n = Math.ceil(total * SR) + 1, d = new Float32Array(n);
  const segs = []; { let t = pre; for (const [push, back, A] of moves) { segs.push([t, t + push, 0, A]); t += push; segs.push([t, t + back, A, 0]); t += back; } }
  for (let i = 0; i < n; i++) {
    const t = i / SR; let p = 0;
    for (const [a, b, from, to] of segs) if (t >= a && t <= b) { p = from + (to - from) * ease((t - a) / (b - a)); break; }
    d[i] = Math.max(0, t - p);
  }
  try {
    // start the record silently first (the player may still be loading); the hand only moves once sound is flowing
    g.gain.cancelScheduledValues(0); g.gain.setValueAtTime(open, c.currentTime);
    const gg = fd.gain; gg.cancelScheduledValues(0); gg.setValueAtTime(0, c.currentTime);
    dl.delayTime.cancelScheduledValues(0); dl.delayTime.setValueAtTime(0, c.currentTime);
    el.playbackRate = 1; el.currentTime = cue;
    await el.play();
    for (let k = 0; k < 40 && (el.paused || el.readyState < 3); k++) await sleep(25);
    if (aborted?.() || !el.src) return false;
    const t0 = c.currentTime + .03;
    dl.delayTime.setValueCurveAtTime(d, t0, (n - 1) / SR);
    // fader: closed while the record is held, open for the strokes, a tiny dip at each turn
    gg.setValueAtTime(0, t0 + pre - .005); gg.linearRampToValueAtTime(1, t0 + pre + .006);
    for (const [a, b] of segs) { gg.setValueAtTime(1, t0 + b - .006); gg.linearRampToValueAtTime(.35, t0 + b); gg.linearRampToValueAtTime(1, t0 + b + .006); }
    gg.setValueAtTime(1, t0 + total - .01); gg.linearRampToValueAtTime(0, t0 + total);
    while (c.currentTime < t0 + total + .02) { if (aborted?.() || !el.src) { gg.cancelScheduledValues(0); gg.value = 0; return false; } await sleep(25); }
    // let go: back to no delay (silent), then the game starts the song from the cue at full volume
    try { el.pause(); } catch { }
    dl.delayTime.cancelScheduledValues(0); dl.delayTime.setValueAtTime(0, c.currentTime);
    await sleep(30);
    gg.cancelScheduledValues(0); gg.setValueAtTime(1, c.currentTime);
    file.noFade = true;
    return !aborted?.();
  } catch (e) { console.warn('scratch', e); try { dl.delayTime.cancelScheduledValues(0); dl.delayTime.value = 0; fd.gain.cancelScheduledValues(0); fd.gain.value = 1; g.gain.cancelScheduledValues(0); g.gain.value = open; } catch { } return true; }
}

// the turntable is switched off: speed falls from 1 to 0 (delay = t^2 / 2T), pitch drops with it, sound muffles out
function brake(file, seconds = 1.7) {
  const el = file?.el, g = file?.g, c = file?.ctx;
  if (!el || !g || !c || file.braking) return;
  file.braking = true; file.fading = true;
  const { dl, fd } = delayLine(file), T = Math.min(2.4, Math.max(.8, seconds)), t = c.currentTime + .02;
  const n = Math.ceil(T * SR) + 1, d = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i / SR; d[i] = x * x / (2 * T); }
  dl.delayTime.cancelScheduledValues(t); dl.delayTime.setValueAtTime(0, t); dl.delayTime.setValueCurveAtTime(d, t, T);
  const gg = fd.gain; gg.cancelScheduledValues(t); gg.setValueAtTime(1, t); gg.setValueAtTime(1, t + T * .6); gg.linearRampToValueAtTime(0, t + T);
  if (file.lp) { const f = file.lp.frequency; f.cancelScheduledValues(t); f.setValueAtTime(18000, t); f.exponentialRampToValueAtTime(300, t + T); }
  setTimeout(() => {
    try { el.pause(); } catch { }
    try { dl.delayTime.cancelScheduledValues(0); dl.delayTime.setValueAtTime(0, c.currentTime + .05); fd.gain.cancelScheduledValues(0); fd.gain.setValueAtTime(1, c.currentTime + .05); } catch { }
    file.braked = true; // the dance game ends the round on this
  }, T * 1000 + 40);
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
