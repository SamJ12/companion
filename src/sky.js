// Live sky: a calm, clean backdrop that mirrors the real sky where you are, right now.
// Sun and moon positions are computed from your location and the clock (no service needed); clouds, rain, snow,
// fog and storms come from Open-Meteo (free, no key). Drawn on one small canvas, ~30 fps, light on the phone.

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const RAD = Math.PI / 180;

// Sun position (NOAA approximation): elevation and azimuth in degrees
export function sunPos(date, lat, lon) {
  const d = (date - Date.UTC(2000, 0, 1, 12)) / 864e5;
  const g = (357.529 + 0.98560028 * d) * RAD, q = 280.459 + 0.98564736 * d;
  const L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * RAD, e = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24, ha = ((gmst * 15 + lon) * RAD - ra);
  const la = lat * RAD, el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
  const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha));
  return { el: el / RAD, az: ((az / RAD) + 360) % 360 };
}
function moonPhase(date) { const p = ((date / 864e5 - 6.8) % 29.5306) / 29.5306; return p < 0 ? p + 1 : p; }   // 0 new, .5 full

// Sky colours: [top, middle, horizon] by sun height
const PAL = [
  [-18, ['#04060d', '#0a0f1f', '#141b31']],   // night
  [-9, ['#0b1129', '#1f2550', '#3f3a66']],     // blue hour
  [-3, ['#1c2a57', '#6b5a8e', '#e08a6d']],     // dusk / dawn
  [2, ['#2d4a86', '#d98b6d', '#f7be84']],      // sunset / sunrise
  [10, ['#3b6fc4', '#86aee6', '#d8e6f3']],     // morning / evening
  [35, ['#2f6ad1', '#6ea4ea', '#cfe3f7']],     // day
];
function palette(el) {
  if (el <= PAL[0][0]) return PAL[0][1].map(hex);
  for (let i = 0; i < PAL.length - 1; i++) {
    const [a, pa] = PAL[i], [b, pb] = PAL[i + 1];
    if (el <= b) { const t = (el - a) / (b - a); return pa.map((c, k) => mix(hex(c), hex(pb[k]), t)); }
  }
  return PAL[PAL.length - 1][1].map(hex);
}
// WMO weather codes -> what we draw
function kind(code) {
  if ([95, 96, 99].includes(code)) return { rain: 0.9, storm: 1 };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { snow: code >= 75 || code === 86 ? 1 : 0.55 };
  if ([61, 63, 65, 80, 81, 82, 66, 67].includes(code)) return { rain: code === 65 || code === 82 ? 1 : code === 63 || code === 81 ? 0.65 : 0.35 };
  if ([51, 53, 55, 56, 57].includes(code)) return { rain: 0.18 };
  if ([45, 48].includes(code)) return { fog: 1 };
  return {};
}
const WORD = c => ({ 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy', 45: 'Fog', 48: 'Fog', 51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
  71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow', 80: 'Showers', 81: 'Showers', 82: 'Downpour', 85: 'Snow showers', 86: 'Snow showers', 95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm' })[c] || '';

export class Sky {
  constructor(host, { onTone, onLight } = {}) {
    this.host = host; this.onTone = onTone; this.onLight = onLight;
    this.wx = { code: 0, cloud: 10, wind: 8, temp: null, city: '' }; this.loc = null;
    this.parts = []; this.clouds = []; this.stars = [];
  }
  setPlace(p) { if (p && p.lat != null) { this.loc = { lat: p.lat, lon: p.lon }; if (p.city) this.wx.city = p.city.split(',')[0]; this.fetchWx(); } }
  async fetchWx() {
    if (!this.loc) return;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${this.loc.lat}&longitude=${this.loc.lon}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,is_day&timezone=auto`);
      const c = (await r.json()).current;
      if (c) { this.wx = { ...this.wx, code: c.weather_code, cloud: c.cloud_cover, wind: c.wind_speed_10m, temp: Math.round(c.temperature_2m) }; this.seed(); this.label(); }
    } catch { }
    this.wxAt = Date.now();
  }
  start() {
    if (this.cv) return;
    this.cv = document.createElement('canvas'); this.cv.className = 'sky'; this.host.appendChild(this.cv);
    this.chip = document.createElement('div'); this.chip.className = 'skychip'; this.host.appendChild(this.chip);
    this.g = this.cv.getContext('2d'); this.resize(); this.seed(); this.label();
    this.onR = () => this.resize(); addEventListener('resize', this.onR);
    let last = 0;
    const loop = t => { this.raf = requestAnimationFrame(loop); if (t - last < 32) return; const dt = Math.min(0.1, (t - last) / 1000); last = t; this.draw(dt, t / 1000); };
    this.raf = requestAnimationFrame(loop);
    this.tick = setInterval(() => { if (!this.wxAt || Date.now() - this.wxAt > 15 * 6e4) this.fetchWx(); this.label(); this.light(); }, 60000);
    this.light();
  }
  stop() { cancelAnimationFrame(this.raf); clearInterval(this.tick); removeEventListener('resize', this.onR); this.cv?.remove(); this.chip?.remove(); this.cv = null; }
  resize() { const d = Math.min(1.5, devicePixelRatio || 1); this.W = innerWidth; this.H = innerHeight; this.cv.width = this.W * d; this.cv.height = this.H * d; this.g.setTransform(d, 0, 0, d, 0, 0); this.seed(); }
  sun() { const l = this.loc || { lat: 50, lon: 10 }; return sunPos(Date.now(), l.lat, l.lon); }
  seed() {
    if (!this.W) return;
    const k = kind(this.wx.code), W = this.W, H = this.H;
    const nC = Math.round(clamp(this.wx.cloud / 100) * 9) + (k.rain || k.snow ? 3 : 0);
    this.clouds = Array.from({ length: nC }, (_, i) => ({ x: Math.random() * W * 1.4 - W * 0.2, y: H * (0.06 + Math.random() * 0.42), r: W * (0.16 + Math.random() * 0.22), s: 0.4 + Math.random() * 0.6, o: 0.5 + Math.random() * 0.5 }));
    this.stars = Array.from({ length: 90 }, () => ({ x: Math.random() * W, y: Math.random() * H * 0.62, r: Math.random() * 1.1 + 0.2, p: Math.random() * 6 }));
    const n = Math.round((k.rain || 0) * 170 + (k.snow || 0) * 120);
    this.parts = Array.from({ length: n }, () => this.drop(true));
    this.k = k;
  }
  drop(any) { return { x: Math.random() * this.W * 1.2, y: any ? Math.random() * this.H : -10, v: 0.7 + Math.random() * 0.6, z: Math.random() }; }
  label() {
    if (!this.chip) return;
    const w = WORD(this.wx.code), t = this.wx.temp;
    this.chip.textContent = [this.wx.city, t != null ? t + '°' : '', w].filter(Boolean).join('  ·  ');
    this.chip.hidden = !this.chip.textContent;
  }
  // light her like the sky: warm low sun from its side at sunset, cool dim light at night, flat and grey when overcast
  light() {
    const s = this.sun(), P = palette(s.el), over = clamp(this.wx.cloud / 100), day = clamp((s.el + 6) / 30);
    const lum = clamp(0.1 + day * 0.75 * (1 - over * 0.35));
    const side = Math.sin((s.az - 180) * RAD) >= 0 ? 1 : -1;
    const toHex = c => '#' + c.map(v => (v | 0).toString(16).padStart(2, '0')).join('');
    const warm = s.el > -4 && s.el < 12 ? mix(P[2], [255, 255, 255], 0.35) : mix(P[1], [255, 255, 255], 0.55);
    this.onLight && this.onLight({ lum, avg: toHex(mix(P[1], [200, 200, 205], over * 0.5)), hi: toHex(warm), side: s.el > -6 ? side * 0.5 : 0, sky: toHex(P[0]), ground: toHex(mix(P[2], [60, 60, 66], 0.55)) });
    this.onTone && this.onTone(lum > 0.45 && over < 0.85 ? 'light' : 'dark');
  }
  draw(dt, t) {
    const g = this.g, W = this.W, H = this.H, s = this.sun(), k = this.k || {}, over = clamp(this.wx.cloud / 100);
    let P = palette(s.el);
    const grey = clamp(over * 0.75 + (k.rain ? 0.25 : 0) + (k.fog ? 0.4 : 0) + (k.snow ? 0.2 : 0), 0, 0.92);
    const gTone = s.el > 0 ? [150, 160, 172] : [40, 44, 54];
    P = P.map(c => mix(c, gTone, grey * (s.el > 0 ? 0.85 : 0.6)));
    // sky
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, rgb(P[0])); gr.addColorStop(0.55, rgb(P[1])); gr.addColorStop(0.82, rgb(P[2])); gr.addColorStop(1, rgb(mix(P[2], [0, 0, 0], 0.25)));
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // stars, fading out with daylight and clouds
    const starA = clamp((-s.el - 6) / 8) * (1 - over);
    if (starA > 0.01) for (const st of this.stars) { g.fillStyle = `rgba(255,255,255,${starA * (0.45 + 0.45 * Math.sin(t * 1.3 + st.p))})`; g.beginPath(); g.arc(st.x, st.y, st.r, 0, 7); g.fill(); }
    // sun or moon: across the screen by azimuth, height by elevation (horizon at 74%)
    const hz = H * 0.74, x = W * (0.5 + 0.42 * Math.sin((s.az - 180) * RAD));
    if (s.el > -3) {
      const y = hz - (s.el / 60) * H * 0.62, a = (1 - over * 0.85) * clamp((s.el + 3) / 4);
      const low = clamp(1 - s.el / 15), col = mix([255, 244, 222], [255, 170, 110], low);
      const glow = g.createRadialGradient(x, y, 0, x, y, W * (0.5 + low * 0.4));
      glow.addColorStop(0, rgb(col, 0.55 * a)); glow.addColorStop(0.25, rgb(col, 0.18 * a)); glow.addColorStop(1, rgb(col, 0)); g.fillStyle = glow; g.fillRect(0, 0, W, H);
      g.fillStyle = rgb(mix(col, [255, 255, 255], 0.5), 0.95 * a); g.beginPath(); g.arc(x, y, W * 0.045, 0, 7); g.fill();
    } else {
      const ph = moonPhase(Date.now()), mx = W * 0.72, my = H * 0.17, r = W * 0.04, a = clamp((-s.el - 2) / 6) * (1 - over * 0.8);
      if (a > 0.02) {
        const halo = g.createRadialGradient(mx, my, 0, mx, my, r * 6); halo.addColorStop(0, `rgba(210,220,255,${0.18 * a})`); halo.addColorStop(1, 'rgba(210,220,255,0)'); g.fillStyle = halo; g.fillRect(0, 0, W, H);
        g.fillStyle = `rgba(236,238,248,${0.95 * a})`; g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
        const f = (1 - Math.cos(ph * 2 * Math.PI)) / 2, d = 2 * r * f;   // how lit the moon is tonight; the shadow slides off as it fills
        g.fillStyle = rgb(P[0], 0.94 * a); g.beginPath(); g.arc(mx + (ph < 0.5 ? -d : d), my, r * 1.02, 0, 7); g.fill();
      }
    }
    // clouds: soft drifting puffs, tinted by the sky
    const wind = (this.wx.wind || 8) / 25, cc = mix(P[1], s.el > 0 ? [250, 250, 252] : [70, 76, 92], 0.6);
    for (const c of this.clouds) {
      c.x += c.s * wind * 14 * dt; if (c.x - c.r > W * 1.2) c.x = -c.r * 1.5;
      const cg = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      cg.addColorStop(0, rgb(cc, 0.38 * c.o * (0.4 + over))); cg.addColorStop(1, rgb(cc, 0));
      g.fillStyle = cg; g.beginPath(); g.ellipse(c.x, c.y, c.r * 1.6, c.r * 0.55, 0, 0, 7); g.fill();
    }
    // fog
    if (k.fog) { const fg = g.createLinearGradient(0, H * 0.35, 0, H); fg.addColorStop(0, 'rgba(210,214,220,0)'); fg.addColorStop(1, `rgba(210,214,220,${s.el > 0 ? 0.55 : 0.25})`); g.fillStyle = fg; g.fillRect(0, 0, W, H); }
    // rain and snow
    if (k.rain) {
      g.strokeStyle = s.el > 0 ? 'rgba(235,240,250,.35)' : 'rgba(190,200,230,.28)'; g.lineWidth = 1; g.beginPath();
      for (const p of this.parts) { const len = 10 + p.z * 14, sp = (650 + p.z * 500) * dt; p.y += sp; p.x -= sp * 0.18 * (0.4 + wind); if (p.y > H) Object.assign(p, this.drop(false)); g.moveTo(p.x, p.y); g.lineTo(p.x + len * 0.18, p.y - len); }
      g.stroke();
    }
    if (k.snow) {
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (const p of this.parts) { p.y += (28 + p.z * 40) * dt; p.x += Math.sin(t * 0.8 + p.z * 9) * 12 * dt - wind * 8 * dt; if (p.y > H) Object.assign(p, this.drop(false)); g.beginPath(); g.arc(p.x, p.y, 0.8 + p.z * 1.8, 0, 7); g.fill(); }
    }
    // lightning
    if (k.storm) { this.fl = (this.fl || 0) - dt; if (this.fl < -4 - Math.random() * 8) this.fl = 0.18; if (this.fl > 0) { g.fillStyle = `rgba(235,240,255,${this.fl * 2})`; g.fillRect(0, 0, W, H); } }
  }
}
