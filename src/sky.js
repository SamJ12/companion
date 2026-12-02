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

const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision highp float;
varying vec2 v;
uniform vec2 uRes; uniform float uT, uCloud, uRain, uSnow, uFog, uFlash, uPhase, uWind, uAspect, uView, uSprites;
uniform vec3 uSun; uniform vec3 uMoon;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8); for (int i = 0; i < 5; i++) { s += a * noise(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s; }
vec3 dirAt(vec2 uv){   // screen -> sky direction: horizon low on the screen, a wide view looking south
  float el = mix(-0.06, 1.15, (uv.y - 0.08) / 0.92); float az = (uv.x - 0.5) * 1.4 * uAspect + uView;
  return normalize(vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el))); }
vec3 skyCol(vec3 d, vec3 s){
  float se = s.y, day = smoothstep(-0.12, 0.25, se), dusk = smoothstep(-0.2, 0.0, se) * (1.0 - smoothstep(0.05, 0.3, se));
  vec3 zen = mix(vec3(0.012, 0.02, 0.05), vec3(0.17, 0.38, 0.78), day); zen = mix(zen, vec3(0.16, 0.2, 0.42), dusk * 0.6);
  vec3 hor = mix(vec3(0.05, 0.07, 0.13), vec3(0.72, 0.84, 0.95), day);
  float toward = pow(max(dot(normalize(d.xz + 1e-4), normalize(s.xz + 1e-4)), 0.0), 2.0);
  hor = mix(hor, vec3(1.0, 0.55, 0.32), dusk * (0.45 + 0.55 * toward)); hor = mix(hor, vec3(0.42, 0.33, 0.55), dusk * (1.0 - toward) * 0.5);
  float t = pow(1.0 - max(d.y, 0.0), 3.0);
  vec3 c = mix(zen, hor, t);
  float mu = max(dot(d, s), 0.0);   // sun glow (Mie)
  c += vec3(1.0, 0.75, 0.5) * (pow(mu, 12.0) * 0.35 + pow(mu, 200.0) * 0.8) * smoothstep(-0.15, 0.02, se) * mix(1.0, 1.6, dusk);
  return c; }
void main(){
  vec2 uv = v; vec3 d = dirAt(uv); vec3 s = normalize(uSun);
  float night = 1.0 - smoothstep(-0.2, -0.02, s.y);
  vec3 c = skyCol(d, s);
  // stars and the moon
  if (night > 0.0) {
    vec2 g = d.xz / max(d.y + 0.35, 0.1) * 60.0; vec2 id = floor(g); float r = h21(id);
    float st = step(0.985, r) * smoothstep(0.35, 0.0, length(fract(g) - 0.5)) * (0.55 + 0.45 * sin(uT * (1.0 + r * 3.0) + r * 40.0));
    c += vec3(0.85, 0.9, 1.0) * st * night * (1.0 - uCloud) * smoothstep(0.0, 0.25, d.y);
    vec3 m = normalize(uMoon); float md = acos(clamp(dot(d, m), -1.0, 1.0)), R = 0.045;
    if (md < R) {   // a shaded sphere lit by the sun's angle: real phases, soft terminator, faint craters
      vec3 rt = normalize(cross(vec3(0, 1, 0), m)), up = cross(m, rt);
      vec2 q = vec2(dot(d - m, rt), dot(d - m, up)) / R; float z = sqrt(max(0.0, 1.0 - dot(q, q)));
      vec3 n = vec3(q, z); float ph = uPhase * 6.2831853; vec3 L = vec3(sin(ph), 0.0, -cos(ph));
      float lit = smoothstep(-0.08, 0.12, dot(n, L)); float cr = 0.82 + 0.18 * fbm(q * 3.0 + 5.0);
      vec3 mc = vec3(0.93, 0.92, 0.88) * cr * lit + vec3(0.04, 0.05, 0.08) * (1.0 - lit);
      c = mix(c, mc, smoothstep(1.0, 0.94, length(q)) * night * (1.0 - uCloud * 0.85));
    }
    c += vec3(0.6, 0.7, 1.0) * pow(max(dot(d, m), 0.0), 400.0) * 0.25 * night * (1.0 - uCloud);
  }
  // sun disc
  float sd = acos(clamp(dot(d, s), -1.0, 1.0)); c += vec3(1.0, 0.92, 0.78) * smoothstep(0.03, 0.022, sd) * smoothstep(-0.05, 0.02, s.y) * (1.0 - uCloud * 0.9) * 2.0;
  // clouds: a soft layer above, lit from the sun's side, darker underneath and in rain
  if (d.y > 0.0 && uCloud > 0.02 && uSprites < 0.5) {
    vec2 cp = d.xz / (d.y + 0.12) * 1.3 + vec2(uT * 0.012 * uWind, uT * 0.004);
    float n = fbm(cp + fbm(cp * 0.6 + uT * 0.01) * 0.6);
    n = n * 0.7 + 0.3 * (1.0 - abs(noise(cp * 2.1) * 2.0 - 1.0)) * n;   // billowy cauliflower edges
    float cover = mix(0.98, 0.2, uCloud);   // clear sky really is clear
    float dens = smoothstep(cover, cover + 0.22, n) * smoothstep(0.0, 0.15, d.y);
    float lightSide = clamp(0.5 + 0.9 * (fbm(cp + normalize(s.xz + 1e-4) * 0.08) - n) * 4.0, 0.0, 1.0);
    float day = smoothstep(-0.15, 0.2, s.y), dusk = smoothstep(-0.2, 0.0, s.y) * (1.0 - smoothstep(0.05, 0.3, s.y));
    vec3 sunC = mix(vec3(1.0, 0.97, 0.93), vec3(1.0, 0.6, 0.4), dusk);
    vec3 lit = mix(vec3(0.09, 0.1, 0.14), sunC, day) ;
    vec3 shade = mix(vec3(0.03, 0.035, 0.05), vec3(0.55, 0.6, 0.68), day) * mix(1.0, 0.6, uRain);
    vec3 cc = mix(shade, lit, lightSide * (1.0 - uRain * 0.6));
    cc += vec3(1.0, 0.8, 0.6) * pow(max(dot(d, s), 0.0), 6.0) * 0.4 * day * (1.0 - dens);   // silver lining
    c = mix(c, cc, dens * mix(0.75, 0.98, uCloud));
  }
  // haze, fog and a soft ground below the horizon
  float hz = 1.0 - smoothstep(-0.02, 0.22, d.y);
  c = mix(c, mix(c, vec3(0.75, 0.78, 0.82) * mix(0.15, 1.0, smoothstep(-0.2, 0.2, s.y)), 0.6), uFog * hz);
  if (d.y < 0.0) c = mix(c, c * 0.7, smoothstep(0.0, -0.06, d.y));   // just a soft dip below the horizon, no hard ground
  // rain streaks and snowflakes, in three depth layers
  vec2 sp = vec2(uv.x * uAspect, uv.y);
  for (int i = 0; i < 3; i++) {
    if (uSprites > 0.5) break;
    float L = float(i), sc = 22.0 + L * 18.0;
    if (uRain > 0.0) {
      vec2 q = sp * vec2(sc, sc * 0.18); q.x += q.y * 0.9 * (0.3 + uWind * 0.02); q.y += uT * (2.4 + L * 0.8);
      vec2 id = floor(q); float r = h21(id + L * 7.0); vec2 f = fract(q);
      float drop = step(1.0 - uRain * 0.55, r) * smoothstep(0.06, 0.0, abs(f.x - r)) * smoothstep(0.0, 0.25, f.y) * smoothstep(1.0, 0.55, f.y);
      c += vec3(0.75, 0.8, 0.9) * drop * (0.12 + 0.06 * L) * mix(1.0, 0.6, night);
    }
    if (uSnow > 0.0) {
      vec2 q = sp * (6.0 + L * 5.0); q.y += uT * (0.25 + L * 0.12); q.x += sin(uT * 0.6 + q.y * 1.7 + L) * 0.25;
      vec2 id = floor(q); float r = h21(id + L * 3.0); vec2 f = fract(q) - vec2(r, fract(r * 13.0));
      c += vec3(1.0) * step(1.0 - uSnow * 0.6, fract(r * 7.0)) * smoothstep(0.05 + L * 0.02, 0.0, length(f)) * (0.55 + 0.15 * L);
    }
  }
  c += vec3(0.8, 0.85, 1.0) * uFlash;
  c = 1.0 - exp(-c * 1.35);                 // gentle tone mapping
  c = pow(c, vec3(0.92));
  c += (h21(uv * uRes + uT) - 0.5) / 255.0; // dither: no banding in the gradients
  gl_FragColor = vec4(c, 1.0);
}`;

export class Sky {
  constructor(host, { onTone, onLight } = {}) {
    this.host = host; this.onTone = onTone; this.onLight = onLight;
    this.wx = { code: 0, cloud: 10, wind: 8, temp: null, city: '' }; this.loc = null;
  }
  setPlace(p) { if (p && p.lat != null) { this.loc = { lat: p.lat, lon: p.lon }; if (p.city) this.wx.city = p.city.split(',')[0]; this.fetchWx(); this.light(); } }
  async fetchWx() {
    if (!this.loc) return;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${this.loc.lat}&longitude=${this.loc.lon}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,is_day&timezone=auto`);
      const c = (await r.json()).current;
      if (c) { this.wx = { ...this.wx, code: c.weather_code, cloud: c.cloud_cover, wind: c.wind_speed_10m, temp: Math.round(c.temperature_2m) }; this.label(); this.light(); }
    } catch { }
    this.wxAt = Date.now();
  }
  start() {
    if (this.cv) return;
    this.cv = document.createElement('canvas'); this.cv.className = 'sky'; this.host.appendChild(this.cv);
    this.fx = new SkyFX(this.host);
    const gl = this.gl = this.cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
    if (!gl) { this.cv.style.background = 'linear-gradient(#2f6ad1,#cfe3f7)'; return; }
    const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
    const pr = this.pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.U = {}; for (const n of ['uRes', 'uT', 'uCloud', 'uRain', 'uSnow', 'uFog', 'uFlash', 'uPhase', 'uWind', 'uAspect', 'uView', 'uSprites', 'uSun', 'uMoon']) this.U[n] = gl.getUniformLocation(pr, n);
    this.resize(); this.label(); this.light();
    this.onR = () => this.resize(); addEventListener('resize', this.onR);
    let last = 0; const t0 = performance.now();
    const loop = t => { this.raf = requestAnimationFrame(loop); if (t - last < 33) return; const dt = Math.min(0.1, (t - last) / 1000); last = t; this.draw((t - t0) / 1000, dt); };
    this.raf = requestAnimationFrame(loop);
    this.tick = setInterval(() => { if (!this.wxAt || Date.now() - this.wxAt > 15 * 6e4) this.fetchWx(); this.label(); this.light(); }, 60000);
  }
  stop() { this.fx?.destroy(); this.fx = null; cancelAnimationFrame(this.raf); clearInterval(this.tick); removeEventListener('resize', this.onR); this.cv?.remove(); this.chip?.remove(); this.cv = null; this.gl = null; }
  resize() { if (!this.cv) return; const sc = 0.6 * Math.min(2, devicePixelRatio || 1); this.cv.width = Math.round(innerWidth * sc); this.cv.height = Math.round(innerHeight * sc); this.gl && this.gl.viewport(0, 0, this.cv.width, this.cv.height); }
  sun() { if (this.test) return { el: this.test.el, az: this.test.az }; const l = this.loc || { lat: 50, lon: 10 }; return sunPos(Date.now(), l.lat, l.lon); }
  // TEMPORARY test states (remove after testing)
  setTest(st) { this.test = st; this.view = null; if (st) this.wxReal = this.wxReal || { ...this.wx }; this.wx = st ? { ...this.wx, code: st.code, cloud: st.cloud, wind: st.wind ?? 10 } : (this.wxReal || this.wx); if (!st) this.wxReal = null; this.light(); }
  label() {   // no weather text on screen: the sky itself says it
    if (!this.chip) return;
    const w = WORD(this.wx.code), t = this.wx.temp;
    this.chip.textContent = [this.wx.city, t != null ? t + '°' : '', w].filter(Boolean).join('  ·  ');
    this.chip.hidden = !this.chip.textContent;
  }
  light() {
    const s = this.sun(), P = palette(s.el), over = clamp(this.wx.cloud / 100), day = clamp((s.el + 6) / 30);
    const lum = clamp(0.1 + day * 0.75 * (1 - over * 0.35));
    const side = Math.sin((s.az - 180) * RAD) >= 0 ? 1 : -1;
    const toHex = c => '#' + c.map(v => (v | 0).toString(16).padStart(2, '0')).join('');
    const warm = s.el > -4 && s.el < 12 ? mix(P[2], [255, 255, 255], 0.35) : mix(P[1], [255, 255, 255], 0.55);
    this.onLight && this.onLight({ lum, avg: toHex(mix(P[1], [200, 200, 205], over * 0.5)), hi: toHex(warm), side: s.el > -6 ? side * 0.5 : 0, sky: toHex(P[0]), ground: toHex(mix(P[2], [60, 60, 66], 0.55)) });
    this.onTone && this.onTone(lum > 0.45 && over < 0.85 ? 'light' : 'dark');
  }
  draw(t, dt) {
    const gl = this.gl; if (!gl) return;
    const s = this.sun(), k = kind(this.wx.code), U = this.U;
    // the view looks south; sun direction in the same frame (x = west->east across the screen, y = up)
    const el = s.el * RAD, az = (s.az - 180) * RAD;
    const sun = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
    const ph = moonPhase(Date.now());
    // look toward the sun while it's up or near the horizon (sunrise and sunset fill the screen); at night look at the moon
    const want = s.el > -10 ? az - 0.18 : 0; this.view = this.view == null ? want : this.view + (want - this.view) * Math.min(1, dt * 0.5);
    const mEl = 0.55, mAz = (this.view || 0) + 0.1; const moon = [Math.sin(mAz) * Math.cos(mEl), Math.sin(mEl), -Math.cos(mAz) * Math.cos(mEl)];
    if (k.storm) { this.fl = (this.fl || 0) - dt; if (this.fl < -4 - Math.random() * 8) this.fl = 0.22; }
    const flash = k.storm && this.fl > 0 ? this.fl * 2.2 : 0;
    gl.uniform2f(U.uRes, this.cv.width, this.cv.height); gl.uniform1f(U.uT, t); gl.uniform1f(U.uAspect, this.cv.width / this.cv.height); gl.uniform1f(U.uView, this.view || 0); gl.uniform1f(U.uSprites, this.fx ? 1 : 0);
    gl.uniform1f(U.uCloud, clamp(this.wx.cloud / 100 + (k.rain ? 0.15 : 0))); gl.uniform1f(U.uRain, k.rain || 0); gl.uniform1f(U.uSnow, k.snow || 0); gl.uniform1f(U.uFog, k.fog || 0);
    gl.uniform1f(U.uFlash, flash); gl.uniform1f(U.uPhase, ph); gl.uniform1f(U.uWind, (this.wx.wind || 8) / 10);
    gl.uniform3f(U.uSun, ...sun); gl.uniform3f(U.uMoon, ...moon);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const day = clamp((s.el + 8) / 20), dusk = clamp((s.el + 6) / 6) * (1 - clamp((s.el - 4) / 12));
    this.fx?.draw(dt, t, { cloud: clamp(this.wx.cloud / 100), rain: k.rain || 0, snow: k.snow || 0, fog: k.fog || 0, storm: !!k.storm, flash, wind: (this.wx.wind || 8) / 10, day, dusk, sunX: 0.5 + (az - (this.view || 0)) / (1.4 * this.cv.width / this.cv.height) });
  }
}

// ---------- Sprite layer: our own artwork, drawn once into small canvases, then scrolled and emitted like particles.
function mk(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
function rnd(seed) { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }
// A cumulus puff: many soft overlapping blobs, lit from above (bright crown, soft grey belly). White; tinted at draw time.
function cloudSprite(seed, w = 520, h = 260) {
  return mk(w, h, (g) => {
    const r = rnd(seed), blobs = [];
    for (let i = 0; i < 26; i++) { const x = w * (0.15 + 0.7 * r()), base = h * 0.72, rad = h * (0.12 + 0.2 * r()) * (1 - Math.abs(x / w - 0.5) * 0.9); blobs.push([x, base - rad * (0.4 + 0.9 * r()), rad]); }
    for (const [x, y, rd] of blobs) {   // belly shading pass
      const gr = g.createRadialGradient(x, y + rd * 0.35, 0, x, y + rd * 0.35, rd * 1.15); gr.addColorStop(0, 'rgba(205,212,222,.55)'); gr.addColorStop(1, 'rgba(205,212,222,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y + rd * 0.35, rd * 1.15, 0, 7); g.fill();
    }
    for (const [x, y, rd] of blobs) {   // sunlit crown
      const gr = g.createRadialGradient(x - rd * 0.2, y - rd * 0.3, rd * 0.1, x, y, rd); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.65, 'rgba(250,251,253,.7)'); gr.addColorStop(1, 'rgba(240,243,248,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, rd, 0, 7); g.fill();
    }
    g.globalCompositeOperation = 'destination-in';   // soft flat-ish bottom like real cumulus
    const bt = g.createLinearGradient(0, 0, 0, h); bt.addColorStop(0, '#000'); bt.addColorStop(0.78, '#000'); bt.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = bt; g.fillRect(0, 0, w, h);
  });
}
// A wide stratus sheet for overcast skies
function stratusSprite(seed, w = 900, h = 220) {
  return mk(w, h, (g) => { const r = rnd(seed); for (let i = 0; i < 70; i++) { const x = r() * w, y = h * (0.3 + 0.4 * r()), rx = w * (0.08 + 0.12 * r()), ry = h * (0.12 + 0.18 * r());
    const gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, `rgba(235,238,243,${0.22 + 0.2 * r()})`); gr.addColorStop(1, 'rgba(235,238,243,0)'); g.save(); g.translate(x, y); g.scale(1, ry / rx); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); } });
}
const dropSprite = () => mk(6, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.85, 'rgba(235,242,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,.95)'); g.fillStyle = gr; g.beginPath(); g.ellipse(w / 2, h / 2, 1.1, h / 2, 0, 0, 7); g.fill(); });
const flakeSprite = () => mk(24, 24, (g) => { const gr = g.createRadialGradient(12, 12, 0, 12, 12, 12); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 24, 24); });
const splashSprite = () => mk(24, 10, (g) => { g.strokeStyle = 'rgba(235,242,255,.7)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(12, 7, 9, 2.6, 0, Math.PI, 0); g.stroke(); });
const fogSprite = () => mk(1024, 160, (g, w, h) => { const r = rnd(7); for (let i = 0; i < 40; i++) { const x = r() * w, y = h * (0.4 + 0.3 * r()), rx = 140 + 180 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, 'rgba(225,229,235,.28)'); gr.addColorStop(1, 'rgba(225,229,235,0)'); g.save(); g.translate(x, y); g.scale(1, 0.32); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); } });
function boltPath(r, x0, y0, len) { const pts = [[x0, y0]]; let x = x0, y = y0; while (y < y0 + len) { y += 14 + r() * 26; x += (r() - 0.5) * 46; pts.push([x, y]); } return pts; }

class SkyFX {
  constructor(host) {
    this.cv = document.createElement('canvas'); this.cv.className = 'sky skyfx'; host.appendChild(this.cv); this.g = this.cv.getContext('2d');
    this.cum = [1, 2, 3, 4, 5].map(sd => cloudSprite(sd)); this.str = [11, 12].map(sd => stratusSprite(sd)); this.drop = dropSprite(); this.flake = flakeSprite(); this.splash = splashSprite(); this.fogS = fogSprite();
    this.clouds = []; this.rain = []; this.snow = []; this.splashes = []; this.fogX = 0; this.resize(); this.onR = () => this.resize(); addEventListener('resize', this.onR);
  }
  destroy() { removeEventListener('resize', this.onR); this.cv.remove(); }
  resize() { const d = Math.min(1.5, devicePixelRatio || 1); this.W = innerWidth; this.H = innerHeight; this.cv.width = this.W * d; this.cv.height = this.H * d; this.g.setTransform(d, 0, 0, d, 0, 0); this.clouds = []; }
  // three depths of clouds: far ones small, slow and hazy; near ones big, faster, fuller
  fillClouds(cover) {
    const want = cover < 0.12 ? 1 : Math.round(2 + cover * 20);
    while (this.clouds.length < want) { const z = Math.random(), sc = 0.35 + z * 0.9; this.clouds.push({ z, sc, x: Math.random() * (this.W + 600) - 300, y: this.H * (0.04 + (1 - z) * 0.38 + Math.random() * 0.08), sp: Math.floor(Math.random() * 5) }); }
    if (this.clouds.length > want) this.clouds.length = want;
    this.clouds.sort((a, b) => a.z - b.z);
  }
  draw(dt, t, o) {
    const g = this.g, W = this.W, H = this.H; g.clearRect(0, 0, W, H);
    // cloud colour: white by day, peach at sunset, slate blue at night; darker in rain
    let lit = mix([92, 102, 128], [255, 255, 255], o.day);           // night slate -> day white
    lit = mix(lit, [255, 196, 168], o.dusk * 0.75);                  // peach at sunrise and sunset
    lit = mix(lit, o.day > 0.4 ? [168, 174, 186] : [58, 64, 80], o.rain * 0.7);   // rain clouds go grey
    lit = lit.map(v => Math.round(v / 8) * 8);
    // overcast: a soft veil over the sky (drawn after the colour is known, below)
    const sheet = Math.max(0, (o.cloud - 0.5) / 0.5);
    // cumulus puffs
    if (sheet > 0) { const vg = g.createLinearGradient(0, 0, 0, H * 0.85); vg.addColorStop(0, `rgba(${lit.join(',')},${0.75 * sheet})`); vg.addColorStop(0.7, `rgba(${lit.join(',')},${0.45 * sheet})`); vg.addColorStop(1, `rgba(${lit.join(',')},0)`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
    this.fillClouds(o.cloud);
    // tint each cloud sprite once per colour (multiplying in place on a copy), never on the shared canvas
    const key = lit.join(',');
    if (this.tintKey !== key) { this.tintKey = key; this.tinted = this.cum.map(sp => mk(sp.width, sp.height, (tg) => { tg.drawImage(sp, 0, 0); tg.globalCompositeOperation = 'multiply'; tg.fillStyle = `rgb(${key})`; tg.fillRect(0, 0, sp.width, sp.height); tg.globalCompositeOperation = 'destination-in'; tg.drawImage(sp, 0, 0); }));
      this.tintedS = this.str.map(sp => mk(sp.width, sp.height, (tg) => { tg.drawImage(sp, 0, 0); tg.globalCompositeOperation = 'multiply'; tg.fillStyle = `rgb(${key})`; tg.fillRect(0, 0, sp.width, sp.height); tg.globalCompositeOperation = 'destination-in'; tg.drawImage(sp, 0, 0); })); }
    for (const c of this.clouds) {
      c.x += (6 + c.z * 18) * o.wind * dt; const sp = this.cum[c.sp], w = W * 0.95 * c.sc, h = w * sp.height / sp.width;
      if (c.x > W + 40) { c.x = -w - Math.random() * 200; c.y = H * (0.04 + (1 - c.z) * 0.38 + Math.random() * 0.08); }
      g.save(); g.globalAlpha = (0.55 + 0.45 * c.z) * Math.min(1, 0.4 + o.cloud);
      g.drawImage(this.tinted[c.sp], c.x, c.y, w, h);
      g.restore();
    }
    // fog banks drifting low
    if (o.fog) { this.fogX = (this.fogX + dt * 10) % 1024; g.save(); g.globalAlpha = 0.9 * o.fog; for (let row = 0; row < 3; row++) { const y = H * (0.45 + row * 0.15), w = W * 2.4, h = w * 0.16; for (let x = -((this.fogX * (1 + row * 0.5)) % w); x < W; x += w) g.drawImage(this.fogS, x, y, w, h); } g.restore(); }
    // rain: streaks at three depths, a little splash where near drops land
    const nR = Math.round(o.rain * 260); while (this.rain.length < nR) this.rain.push({ x: Math.random() * W * 1.3, y: Math.random() * H, z: Math.random() }); this.rain.length = Math.min(this.rain.length, nR);
    const ang = -0.12 - 0.05 * o.wind;
    for (const p of this.rain) {
      const sp = (900 + p.z * 900) * dt; p.y += sp; p.x += sp * ang;
      if (p.y > H * (0.82 + 0.16 * p.z)) { if (p.z > 0.75 && this.splashes.length < 40) this.splashes.push({ x: p.x, y: p.y, a: 1 }); p.y = -60 - Math.random() * 200; p.x = Math.random() * W * 1.3; }
      g.save(); g.globalAlpha = (0.18 + 0.5 * p.z) * (o.day > 0.3 ? 0.9 : 0.55); g.translate(p.x, p.y); g.rotate(-ang); const s = 0.5 + p.z * 0.9; g.drawImage(this.drop, -3 * s, -32 * s, 6 * s, 64 * s); g.restore();
    }
    for (const s of this.splashes) { s.a -= dt * 4; g.globalAlpha = Math.max(0, s.a) * 0.8; g.drawImage(this.splash, s.x - 12, s.y - 6); }
    this.splashes = this.splashes.filter(s => s.a > 0); g.globalAlpha = 1;
    // snow: soft flakes, swaying, near ones bigger and faster
    const nS = Math.round(o.snow * 220); while (this.snow.length < nS) this.snow.push({ x: Math.random() * W, y: Math.random() * H, z: Math.random(), ph: Math.random() * 6 }); this.snow.length = Math.min(this.snow.length, nS);
    for (const f of this.snow) { f.y += (22 + f.z * 70) * dt; f.x += (Math.sin(t * 0.7 + f.ph) * 18 - o.wind * 10) * dt; if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; } if (f.x < -10) f.x = W + 10;
      const s = 3 + f.z * 9; g.globalAlpha = 0.35 + 0.6 * f.z; g.drawImage(this.flake, f.x - s / 2, f.y - s / 2, s, s); }
    g.globalAlpha = 1;
    // lightning: a forked bolt inside the clouds with the flash
    if (o.storm && o.flash > 0) {
      if (!this.bolt || this.boltAt !== Math.floor(t * 0.5)) { const r = rnd(Math.floor(t * 10)); this.bolt = boltPath(r, W * (0.2 + 0.6 * r()), H * 0.08, H * (0.35 + 0.2 * r())); this.boltAt = Math.floor(t * 0.5); }
      g.save(); g.strokeStyle = `rgba(240,244,255,${Math.min(1, o.flash * 2)})`; g.lineWidth = 2.2; g.shadowColor = 'rgba(200,215,255,.9)'; g.shadowBlur = 18;
      g.beginPath(); this.bolt.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.restore();
    }
  }
}
