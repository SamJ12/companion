// The Talk button while you speak: a soft wave of light in her colour rises inside it and ripples with your
// voice, over a faint dot grid that only lights up where the glow is. Drawn tiny and scaled up, so it's naturally soft.
export class MicWave {
  constructor(btn) {
    this.btn = btn; this.lv = 0; this.target = 0; this.on = false; this.an = null; this.buf = null; this.raf = 0; this.t = 0;
    btn.insertAdjacentHTML('afterbegin', '<span class="mw" aria-hidden="true"><canvas width="22" height="13"></canvas><i></i></span>');
    this.box = btn.querySelector('.mw'); this.c = this.box.querySelector('canvas'); this.g = this.c.getContext('2d');
    this.setColor('#8f9bff');
  }
  setColor(hex) {
    const n = parseInt(hex.replace('#', ''), 16); this.rgb = [n >> 16 & 255, n >> 8 & 255, n & 255];
    const m = (k) => this.rgb.map(v => Math.round(v + (255 - v) * k)); this.lite = m(0.55);
  }
  bump(v) { this.target = Math.min(1, Math.max(this.target, v)); }
  start(an = null) {
    this.an = an; this.buf = an ? new Float32Array(an.fftSize) : null;
    if (this.on) return; this.on = true; this.box.classList.add('on'); this.last = performance.now();
    if (!this.raf) this.raf = requestAnimationFrame(() => this.frame());
  }
  stop() { this.on = false; this.an = null; this.box.classList.remove('on'); }
  frame() {
    const now = performance.now(), dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    if (this.an) { this.an.getFloatTimeDomainData(this.buf); let e = 0; for (const v of this.buf) e += v * v; const r = Math.sqrt(e / this.buf.length); this.bump(r < 0.01 ? 0 : Math.min(1, (r - 0.01) * 9)); }
    const goal = this.on ? Math.max(0.12, this.target) : 0;   // a calm low tide while listening, rising when you speak
    this.lv += (goal - this.lv) * (goal > this.lv ? 0.35 : 0.08); this.target *= 0.9;
    this.draw(); this.box.style.setProperty('--lv', this.lv.toFixed(3));   // the dot grid lights up only as high as the glow
    if (this.on || this.lv > 0.01) this.raf = requestAnimationFrame(() => this.frame()); else { this.raf = 0; this.g.clearRect(0, 0, 22, 13); }
  }
  draw() {
    const g = this.g, W = 22, H = 13, t = this.t, L = this.lv, [r, gg, b] = this.rgb, [lr, lg, lb] = this.lite;
    g.clearRect(0, 0, W, H);
    // two layers of wave: a dim one behind, a brighter one in front, drifting in opposite directions
    for (const [ph, sp, alpha, lift] of [[1.7, -1.3, 0.55, 0.1], [0, 1, 1, 0]]) {
      const base = H * (1.02 - 0.22 - 0.6 * L - lift), amp = H * (0.09 + 0.16 * L);
      g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W; x += 1) g.lineTo(x, base + Math.sin(x * 0.46 + t * 2.6 * sp + ph) * amp + Math.sin(x * 0.22 - t * 1.7 * sp + ph * 2) * amp * 0.7);
      g.lineTo(W, H); g.closePath();
      const top = base - amp * 1.7, grd = g.createLinearGradient(0, top, 0, H);
      grd.addColorStop(0, `rgba(${r},${gg},${b},0)`); grd.addColorStop(0.35, `rgba(${r},${gg},${b},${0.45 * alpha})`); grd.addColorStop(1, `rgba(${lr},${lg},${lb},${0.95 * alpha})`);
      g.fillStyle = grd; g.fill();
    }
  }
}
