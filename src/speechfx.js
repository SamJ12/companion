// Speech expression engine (idea from clawvatar-engine, Apache-2.0; rewritten for the browser).
// While she talks, the sound of her own voice drives her face and head: brows lift on stressed, higher-pitched words,
// the head gives small nods on the beat of syllables and settles at pauses, eyes glance away when she's thinking and
// come back to you at the end of a phrase. Pure signal processing on the audio she's already playing.
export class SpeechFX {
  constructor() { this.reset(); }
  reset() {
    this.s = { brow: 0, nod: 0, tilt: 0, turn: 0, lookX: 0, lookY: 0, squint: 0, wide: 0 };   // what the avatar reads
    this.t = { ...this.s }; this.env = 0; this.envSlow = 0; this.pitchAvg = 0; this.pitchVar = 1; this.lastBeat = 0;
    this.nodK = 0; this.nodV = 0; this.pauseT = 0; this.glanceT = 0; this.turnBias = 0; this.on = false;
  }
  // feed one frame: time-domain samples (Float32Array, -1..1) and the sample rate; dt in seconds
  feed(buf, rate, dt) {
    this.on = true;
    let e = 0; for (let i = 0; i < buf.length; i++) e += buf[i] * buf[i];
    const rms = Math.sqrt(e / buf.length), lvl = Math.min(1, rms * 5);
    const prev = this.env; this.env += (lvl - this.env) * Math.min(1, dt * 18); this.envSlow += (lvl - this.envSlow) * Math.min(1, dt * 2.5);
    const voiced = this.env > 0.06, now = performance.now() / 1000;
    // pitch (cheap autocorrelation over 80-400 Hz) only when there's voice
    let hz = 0;
    if (voiced) {
      const minL = Math.floor(rate / 400), maxL = Math.min(buf.length >> 1, Math.floor(rate / 80)); let best = 0, bl = 0;
      for (let L = minL; L <= maxL; L += 2) { let c = 0; for (let i = 0; i < buf.length - L; i += 2) c += buf[i] * buf[i + L]; if (c > best) { best = c; bl = L; } }
      if (bl && best > e * 0.25) hz = rate / bl;
    }
    if (hz) { this.pitchAvg = this.pitchAvg ? this.pitchAvg + (hz - this.pitchAvg) * 0.03 : hz; this.pitchVar += (Math.abs(hz - this.pitchAvg) - this.pitchVar) * 0.03; }
    const hi = hz && this.pitchAvg ? Math.max(-1, Math.min(1, (hz - this.pitchAvg) / Math.max(8, this.pitchVar * 2))) : 0;
    // syllable beat: a quick rise in loudness
    const beat = voiced && this.env - prev > 0.035 && now - this.lastBeat > 0.16; if (beat) this.lastBeat = now;
    // pauses: a short gap = breath; a longer one = end of a phrase
    this.pauseT = voiced ? 0 : this.pauseT + dt;
    const T = this.t;
    // brows: lift with emphasis (loud and higher than usual), relax otherwise
    T.brow = voiced ? Math.max(0, hi) * 0.55 * Math.min(1, this.env * 2.2) + (this.env > this.envSlow * 1.35 ? 0.18 : 0) : 0;
    T.wide = voiced && hi > 0.7 && this.env > 0.35 ? 0.3 : 0;
    T.squint = voiced && hi < -0.4 ? 0.18 : 0;   // low, flat delivery: a slight squint, like she means it
    // head: small nods on beats (spring), slow drifting tilt/turn while talking, settle when quiet
    if (beat) this.nodV -= 0.9 + Math.random() * 0.6;
    this.nodV += (-this.nodK * 120 - this.nodV * 14) * dt; this.nodK += this.nodV * dt;
    T.nod = this.nodK * 0.35 + (this.pauseT > 0.5 ? 0.02 : 0);
    if (beat && Math.random() < 0.18) this.turnBias = (Math.random() - 0.5) * 0.12;
    if (this.pauseT > 0.4) this.turnBias *= 0.9;
    T.turn = this.turnBias + Math.sin(now * 0.7) * 0.02 * this.envSlow;
    T.tilt = Math.sin(now * 0.45 + 1) * 0.035 * Math.min(1, this.envSlow * 2) + hi * 0.02;
    // eyes: while in the middle of a phrase she sometimes glances off (thinking), at pauses she comes back to you
    if (voiced && now > this.glanceT && Math.random() < dt * 0.6) { T.lookX = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.3); T.lookY = 0.15 + Math.random() * 0.2; this.glanceT = now + 1.2; }
    if (this.pauseT > 0.25 || now > this.glanceT + 0.6) { T.lookX *= 0.85; T.lookY *= 0.85; }
    this.ease(dt);
  }
  stop(dt) { this.on = false; for (const k in this.t) this.t[k] = 0; this.ease(dt); }   // let everything settle back
  ease(dt) { const S = this.s, T = this.t, r = { brow: 10, wide: 10, squint: 6, nod: 25, tilt: 3, turn: 3, lookX: 7, lookY: 7 };
    for (const k in S) S[k] += (T[k] - S[k]) * Math.min(1, dt * r[k]); }
}
