// V6.13.33 Light Lanes: the dancing game's track for the Low quality setting, made to cost as little as possible.
//
// The full track (st() in the engine) paints every gradient, glow and shadow again for every frame, over the whole screen
// at 2x sharpness, whatever quality is picked. Here everything that doesn't change is painted once and then only stamped:
//   base    the glass, the lane lines, the rails and the four docks (one picture, a second one for Fever)
//   lit     each lane fully lit; how strongly it's stamped is the music and your finger, so it still answers to both
//   pressed each dock fully pressed, stamped the same way
// It is drawn at 1.5x at most (1x until V6.13.35), and only on the part of the screen the track covers. Timing, scoring, touch and what the notes do are
// the engine's own and are not touched. Medium, Ultra and Auto keep the full track.

const TAU = Math.PI * 2, Z_NEAR = -.12, SHARP = 1.5;
export const isLow = () => (typeof window !== 'undefined' && window.__av?.quality) === 'low';
// The part of the screen the track needs: from just above its far end (room for the Fever banner) to the bottom
export const area = L => { const top = Math.max(0, Math.floor(L.farY - 84)); return { top, height: Math.ceil(L.H - top) }; };
// How strongly a lane is lit: the same sum as the full track
export const lit = (lamp, music, press) => Math.min(1.25, .08 + lamp * .4 + music * .34 + press * .75);

const rgb = hex => { const n = parseInt(hex.slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; };
const make = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };

let cv = null, ctx = null, made = null, words = new Map(), D = 1;

// Called by the engine whenever it measures the screen. Returns true when the light track is used.
export function layout(root, full, L) {
  const low = isLow(); root.classList.toggle('rhlow', low); document.body.classList.toggle('lowdance', low); full.style.opacity = low ? '0' : '';   // invisible, but it still takes the touches
  if (!low) { release(); return false; }
  if (!cv) { cv = document.createElement('canvas'); cv.id = 'rhlow'; full.after(cv); ctx = cv.getContext('2d'); }
  const a = area(L); D = Math.min(SHARP, devicePixelRatio || 1); cv.width = Math.ceil(L.W * D); cv.height = Math.ceil(a.height * D); cv.style.top = a.top + 'px'; cv.style.width = L.W + 'px'; cv.style.height = a.height + 'px';
  full.width = full.height = 1; made = null; words.clear(); return true;
}
export function release() { document.body.classList.remove('lowdance'); if (cv) { cv.width = cv.height = 1; cv.remove(); } cv = ctx = made = null; words.clear(); }

function build(e, L) {
  const { P, laneX, sprites: S, lanes, light } = e, a = area(L), n = P(Z_NEAR), f = P(1), half = s => L.hw / 2 * s;
  const sheet = paint => { const c = make(L.W * D, a.height * D), x = c.getContext('2d'); x.scale(D, D); x.translate(0, -a.top); x.imageSmoothingQuality = 'high'; paint(x); return c; };
  const road = x => { x.beginPath(); x.moveTo(L.cx - half(f.s), f.y); x.lineTo(L.cx + half(f.s), f.y); x.lineTo(L.cx + half(n.s), n.y); x.lineTo(L.cx - half(n.s), n.y); x.closePath(); };
  const slab = (x, l) => { const p = P(-.1), q = P(1), A = l - .47, B = l + .47; x.beginPath(); x.moveTo(laneX(A, q.s), q.y); x.lineTo(laneX(B, q.s), q.y); x.lineTo(laneX(B, p.s), p.y); x.lineTo(laneX(A, p.s), p.y); x.closePath(); return [p, q]; };
  const onLane = (x, spr, l, z0, z1, wide) => { const p = P(z0), q = P(z1), c0 = laneX(l, p.s), c1 = laneX(l, q.s), w = L.hw / 4 * wide * (p.s * .6 + q.s * .4);
    x.save(); x.transform(w, 0, c0 - c1, p.y - q.y, c1 - w / 2, q.y); x.drawImage(spr, 0, 0, 1, 1); x.restore(); };
  const fade = (x, stops) => { const g = x.createLinearGradient(0, f.y, 0, n.y); for (const [o, c] of stops) g.addColorStop(o, c); return g; };
  const rails = wide => { const x = ctx; x.lineCap = 'round'; x.lineWidth = wide; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(L.cx + s * half(f.s), f.y); x.lineTo(L.cx + s * half(n.s), n.y); x.stroke(); } };
  const dock = (x, l, pr, col) => {
    const X = laneX(l, 1), w = L.hw / 4 * .92 * (1 - .06 * pr), h = w * .2 * (1 - .12 * pr), r = h / 2, x0 = X - w / 2, x1 = X + w / 2, T = L.hitY - r, B = L.hitY + r, cap = h * (.55 + .15 * pr);
    x.beginPath(); x.roundRect(x0, T, w, h, r); x.fillStyle = `rgba(255,255,255,${.07 + .1 * pr})`; x.fill();
    if (pr) { const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(${rgb(col)},.55)`); g.addColorStop(.5, 'rgba(255,255,255,.7)'); g.addColorStop(1, `rgba(${rgb(col)},.55)`); x.fillStyle = g; x.fill(); }
    x.lineWidth = 1; x.strokeStyle = lanes[l] + (pr ? 'aa' : '5a'); x.stroke();
    x.lineWidth = 2.4; x.lineCap = 'round'; x.strokeStyle = pr ? '#fff' : lanes[l]; x.shadowColor = col; x.shadowBlur = 6 + 10 * pr;
    x.beginPath(); x.arc(x0 + r, L.hitY, r, Math.PI / 2 + .25, Math.PI * 1.5 - .25); x.moveTo(x0 + r, T); x.lineTo(x0 + r + cap, T); x.moveTo(x0 + r, B); x.lineTo(x0 + r + cap, B); x.stroke();
    x.beginPath(); x.arc(x1 - r, L.hitY, r, -Math.PI / 2 + .25, Math.PI / 2 - .25); x.moveTo(x1 - r, T); x.lineTo(x1 - r - cap, T); x.moveTo(x1 - r, B); x.lineTo(x1 - r - cap, B); x.stroke();
    x.shadowBlur = 0; x.beginPath(); x.arc(X, L.hitY, 2.2 + 1.4 * pr, 0, TAU); x.fillStyle = pr ? '#fff' : lanes[l] + 'e6'; x.fill();
  };
  const base = fever => sheet(x => {
    road(x); x.fillStyle = fade(x, [[0, 'rgba(36,20,60,0)'], [.3, 'rgba(30,16,52,.45)'], [1, fever ? 'rgba(60,40,30,.62)' : 'rgba(36,20,62,.62)']]); x.fill();
    x.setLineDash([2, 7]); x.lineWidth = 1.2; x.lineCap = 'round'; x.strokeStyle = fade(x, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.3)']]);
    for (let i = -1; i <= 1; i++) { x.beginPath(); x.moveTo(L.cx + i * L.hw / 4 * f.s, f.y); x.lineTo(L.cx + i * L.hw / 4 * n.s, n.y); x.stroke(); } x.setLineDash([]);
    const g = x.createLinearGradient(L.cx - L.hw / 2, 0, L.cx + L.hw / 2, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.12, 'rgba(255,255,255,.85)'); g.addColorStop(.88, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.globalAlpha = .6; x.fillStyle = g; x.fillRect(L.cx - L.hw / 2, L.hitY - .8, L.hw, 1.6); x.globalAlpha = 1;
    for (let l = 0; l < 4; l++) dock(x, l, 0, light[fever ? 4 : l]);
  });
  // a picture cut to the box it fills, so stamping it touches no more of the screen than it has to
  const cut = (x0, y0, x1, y1, paint) => { x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(L.W, Math.ceil(x1)); y0 = Math.floor(y0); y1 = Math.min(L.H, Math.ceil(y1)); const w = x1 - x0, h = y1 - y0, c = make(w * D, h * D), x = c.getContext('2d'); x.scale(D, D); x.translate(-x0, -y0); x.imageSmoothingQuality = 'high'; paint(x); return { c, x: x0, y: y0, w, h }; };
  const lane = (l, li) => { const p = P(-.1), q = P(1), c = rgb(light[li]), xs = [laneX(l - .75, p.s), laneX(l + .75, p.s), laneX(l - .5, q.s), laneX(l + .5, q.s)];
    return cut(Math.min(...xs), q.y, Math.max(...xs), p.y + 2, x => {
      x.save(); road(x); x.clip(); slab(x, l);
      let g = x.createLinearGradient(0, q.y, 0, p.y); for (const [o, k] of [[0, 0], [.35, .12], [.85, .32], [1, .42]]) g.addColorStop(o, `rgba(${c},${k})`); x.fillStyle = g; x.fill();
      g = x.createLinearGradient(0, q.y, 0, p.y); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(1, `rgba(${c},.5)`); x.strokeStyle = g; x.lineWidth = 1.4; x.stroke();
      x.globalAlpha = .55; onLane(x, S['lamp' + li], l, -.04, .9, 1.05);
      x.globalAlpha = .45; x.globalCompositeOperation = 'lighter'; onLane(x, S['edge' + li], l - .44, -.06, .9, .3); onLane(x, S['edge' + li], l + .44, -.06, .9, .3);
      x.globalAlpha = 1; slab(x, l); x.clip(); const a0 = P(.05), a1 = P(.6), s = x.createLinearGradient(laneX(l - .5, a0.s), a0.y, laneX(l + .5, a1.s), a1.y); s.addColorStop(.3, 'rgba(255,255,255,0)'); s.addColorStop(.48, 'rgba(255,255,255,.14)'); s.addColorStop(.62, 'rgba(255,255,255,0)'); x.fillStyle = s; x.fillRect(0, 0, L.W, L.H); x.restore();
    }); };
  const pressed = (l, li) => { const w = L.hw / 8 + 16, X = laneX(l, 1); return cut(X - w, L.hitY - 34, X + w, L.hitY + 34, x => dock(x, l, 1, light[li])); };
  const pw = Math.ceil(L.hw / 4 * .92 * D), pill = i => { const c = make(pw, pw * 64 / 240), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(S['pill' + i], 0, 0, c.width, c.height); return c; };
  const four = f => [0, 1, 2, 3].map(f), tail = c => { const g = ctx.createLinearGradient(0, f.y, 0, n.y); g.addColorStop(0, c + '22'); g.addColorStop(1, c + '88'); return g; };
  const railInk = ctx.createLinearGradient(0, f.y, 0, n.y); for (const [o, c] of [[0, 'rgba(159,196,255,0)'], [.4, '#9fc4ff'], [.72, '#ff9ccf'], [1, '#ffe08a']]) railInk.addColorStop(o, c);
  const feverInk = hue => { const g = ctx.createLinearGradient(0, f.y, 0, n.y); g.addColorStop(0, `hsla(${hue},90%,75%,0)`); g.addColorStop(.35, `hsl(${hue + 60},90%,75%)`); g.addColorStop(.7, `hsl(${hue + 160},90%,78%)`); g.addColorStop(1, `hsl(${hue + 260},90%,80%)`); return g; };
  const beam = c => { const g = ctx.createLinearGradient(0, f.y, 0, L.hitY); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(.3, `rgba(${c},.75)`); g.addColorStop(1, `rgba(${c},1)`); return g; };
  return { L, rails, railInk, feverInk, top: a.top, h: a.height, base: base(false), fever: null, makeFever: () => ({ base: base(true), lit: four(l => lane(l, 4)), pressed: four(l => pressed(l, 4)) }),
    lit: four(l => lane(l, l)), pressed: four(l => pressed(l, l)), pill: [0, 1, 2, 3, 4].map(pill), tail: [...lanes.slice(0, 4), '#ffe08a'].map(tail), beam: light.map(c => beam(rgb(c))), white: beam('255,255,255') };
}

// The words over the track, painted once each (again after a moment, in case the font was still on its way)
function word(e, k, text) {
  const key = k + text, old = words.get(key); if (old) return old;
  const c = make(600, 120), x = c.getContext('2d'), size = k === 'fever' ? 40 : k === 'miss' ? 20 : 30; x.scale(2, 2); x.font = `700 ${size}px ${e.font}`; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  if (/[A-Za-z]/.test(text)) x.letterSpacing = k === 'fever' ? '3px' : '2px';
  const w = Math.min(290, x.measureText(text).width), X = 150, Y = 42;
  if (k === 'perfect' || k === 'fever') { const g = x.createLinearGradient(X - w / 2, 0, X + w / 2, 0); (k === 'fever' ? ['#ffb3b3', '#fff0a8', '#b3ffcf', '#a8dcff', '#e9b3ff'] : ['#ffc6e6', '#fff1b8', '#c8ffe8', '#d2e4ff', '#ecd4ff']).forEach((col, i) => g.addColorStop(i / 4, col)); x.fillStyle = g; }
  else { x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = 'rgba(20,10,40,.35)'; x.strokeText(text, X, Y, 290); x.fillStyle = { great: '#b9f7de', good: '#ffe6a8', miss: 'rgba(225,210,240,.6)' }[k]; }
  x.fillText(text, X, Y, 290); const made = { c, w }; let ready = true; try { ready = document.fonts.check(x.font); } catch { } if (ready) words.set(key, made); return made;
}

// How smoothly the song ran: pictures per second for each tenth of it, kept for the line under the version in Settings
let log = null; const LOG = 'beta_dance_speed';
export const summary = l => l ? l.map(b => b.ms ? Math.round(b.n * 1000 / b.ms) : '–').join(' ') : '';
export function count(l, share, ms) { if (!(ms > 0 && ms < 500)) return l; const b = l[Math.max(0, Math.min(9, Math.floor(share * 10)))]; b.n++; b.ms += ms; return l; }
export const fresh = () => Array.from({ length: 10 }, () => ({ n: 0, ms: 0 }));
function pace(G, t) {
  const now = performance.now(); if (log?.G !== G) log = { G, last: now, tenth: 0, l: fresh() };
  count(log.l, t / G.S.dur, now - log.last); log.last = now; const tenth = Math.floor(t / G.S.dur * 10); if (tenth <= log.tenth) return; log.tenth = tenth;
  try { localStorage.setItem(LOG, JSON.stringify({ song: G.song.title, l: log.l })); } catch { } show();
}
export function show() {
  try { const v = document.querySelector('#app-version'), d = JSON.parse(localStorage.getItem(LOG) || 'null'); if (!v || !d) return; let p = document.querySelector('#dance-speed');
    if (!p) { p = document.createElement('p'); p.id = 'dance-speed'; p.className = 'note'; p.translate = false; p.style.textAlign = 'center'; v.after(p); } p.textContent = `Last dance on Low, ${d.song}, frames per second from start to end: ${summary(d.l)}`; } catch { }
}

// One frame. G: the running game. e: what the engine lends (P, laneX, sprites, lanes, light, tr, font, spring)
export function draw(G, t, e) {
  const L = G.L; if (!ctx) return; if (made?.L !== L) made = build(e, L);
  const M = made, { P, laneX, sprites: S } = e, x = ctx, song = G.S, lead = song.lead, now = performance.now(), F = !!G.fever, lw = L.hw / 4; if (F && !M.fever) M.fever = M.makeFever();
  const set = F ? M.fever : M, stamp = (s, a) => { x.globalAlpha = Math.min(1, a); x.drawImage(s.c, s.x, s.y, s.w, s.h); };
  pace(G, t); x.setTransform(D, 0, 0, D, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, L.W, M.h);
  x.drawImage(set.base, 0, 0, L.W, M.h); x.translate(0, -M.top);
  for (let l = 0; l < 4; l++) { stamp(set.lit[l], lit(G.lamp[l], G.lglow[l], G.prs[l])); if (G.prs[l] > .01) stamp(set.pressed[l], G.prs[l]); }
  const beat = (t - (G.song.user ? G.song.an.off : 0)) / (song.st * 4), pulse = Math.max(0, 1 - Math.max(0, beat - Math.floor(beat)) * 3.2);
  x.strokeStyle = F ? M.feverInk((now / 20) % 360) : M.railInk; x.globalAlpha = .3 + .28 * pulse; M.rails(9); x.globalAlpha = 1; M.rails(3);

  // notes: first the tails of the long ones, then the notes, far to near
  const notes = song.notes; let i0 = G.nextNote; while (i0 > 0 && notes[i0 - 1].len && notes[i0 - 1].t + notes[i0 - 1].len > t) i0--; i0 = Math.max(0, i0 - 6);
  let i1 = i0; while (i1 < notes.length && notes[i1].t - t <= lead) i1++;
  for (let i = i0; i < i1; i++) {
    const n = notes[i]; if (!n.len || n.done || n.t + n.len < t - .3 || G.hold[n.lane] === n) continue;
    const live = n.hit && n.hit !== 'miss' && !n.broken, zA = Math.max(live ? 0 : Z_NEAR, (n.t - t) / lead), zB = Math.min(1, (n.t + n.len - t) / lead); if (zB <= zA || zB < 0) continue;
    const a = P(zA), b = P(zB), wa = lw * .34 * a.s, wb = lw * .34 * b.s, xa = laneX(n.lane, a.s), xb = laneX(n.lane, b.s), dead = n.hit === 'miss' || n.broken;
    x.beginPath(); x.moveTo(xb - wb, b.y); x.lineTo(xb + wb, b.y); x.lineTo(xa + wa, a.y); x.lineTo(xa - wa, a.y); x.closePath();
    x.fillStyle = dead ? 'rgba(200,190,220,.12)' : M.tail[F ? 4 : n.lane]; x.fill(); x.lineWidth = 1.3; x.strokeStyle = dead ? 'rgba(255,255,255,.15)' : 'rgba(255,255,255,.6)'; x.stroke();
  }
  for (let i = i1 - 1; i >= i0; i--) {
    const n = notes[i]; if ((n.hit && n.hit !== 'miss') || n.t + (n.len || 0) < t - .3) continue; const z = (n.t - t) / lead; if (z < Z_NEAR) continue;
    const p = P(z), w = lw * .92 * p.s, h = w * 64 / 240; x.globalAlpha = Math.min(1, (1 - z) * 5) * (n.hit === 'miss' ? .22 : 1); x.drawImage(M.pill[F ? 4 : n.lane], laneX(n.lane, p.s) - w / 2, p.y - h / 2, w, h);
  }

  // light: under your thumb, the ribbon of a held note, hits, sparkles
  x.globalCompositeOperation = 'lighter';
  for (let l = 0; l < 4; l++) {
    const li = F ? 4 : l, X = laneX(l, 1), held = (now - G.heldAt[l]) / 1000, thumb = G.held[l] ? Math.min(1, held / .06) : G.relAt[l] > G.heldAt[l] ? Math.exp(-(now - G.relAt[l]) / 120) : 0;
    if (thumb > .01) { const r = lw * .95 * (G.held[l] ? 1 + .6 * (1 - Math.exp(-held / .7)) : 1); x.globalAlpha = thumb * .8; x.drawImage(S['halo' + li], X - r, L.hitY - r * .45, r * 2, r * .9); }
    const h = G.hold[l]; if (!h || t > h.t + h.len) continue; const end = Math.min(1, (h.t + h.len - t) / lead); if (end < .02) continue;
    const settle = Math.exp(-held / .75), amp = 1.6 + 7 * settle, freq = 9 + 22 * settle, speed = 4 + 10 * settle, N = 18;
    const mid = [], wide = []; for (let i = 0; i <= N; i++) { const z = end * i / N, p = P(z), taper = Math.pow(Math.min(1, (end - z) / .1), .6) * Math.min(1, z / .03 + .4); mid.push(laneX(l, p.s) + Math.sin(z * freq - held * speed * 2) * amp * p.s, p.y); wide.push((lw * .38 * p.s + Math.sin(z * freq * .6 - held * speed * 1.3) * amp * .45 * p.s) * taper); }
    for (const [k, a, white] of [[2.05, .07, 0], [1.7, .09, 0], [1.35, .1, 0], [1, .12, 0], [.7, .14, 0], [.42, .18, 1], [.2, .18, 1]]) {
      x.beginPath(); for (let i = 0; i <= N; i++) x.lineTo(mid[i * 2] - wide[i] * k, mid[i * 2 + 1]); for (let i = N; i >= 0; i--) x.lineTo(mid[i * 2] + wide[i] * k, mid[i * 2 + 1]); x.closePath();
      x.globalAlpha = a; x.fillStyle = white ? M.white : M.beam[li]; x.fill();
    }
  }
  const most = L.hitY - M.top;
  for (let i = G.bursts.length - 1; i >= 0; i--) { const b = G.bursts[i], age = (now - b.t) / 1000; if (age > .55 + .15 * b.k) { G.bursts.splice(i, 1); continue; }
    const li = F ? 4 : b.l, X = laneX(b.l, 1), I = (1 - Math.exp(-age / .018)) * Math.exp(-Math.max(0, age - .03) / (.13 + .09 * b.k)) * b.k, rise = 1 - Math.exp(-age / .11), h = Math.min(most / 1.35, (190 + 150 * b.k) * (.55 + .7 * rise)), w = lw * (.95 - .25 * rise), r = lw * (.9 + .8 * rise);
    x.globalAlpha = Math.min(1, I * 1.4); x.drawImage(S['plume' + li], X - w / 2, L.hitY - h + 10, w, h); x.globalAlpha = Math.min(1, I * .6); x.drawImage(S['plume' + li], X - w * 1.2, L.hitY - h * 1.35 + 10, w * 2.4, h * 1.35); x.globalAlpha = Math.min(1, I); x.drawImage(S['halo' + li], X - r, L.hitY - r * .42, r * 2, r * .84); }
  for (let i = G.sparks.length - 1; i >= 0; i--) { const q = G.sparks[i], age = (now - q.t) / 1000; if (age > q.life) { G.sparks.splice(i, 1); continue; }
    const tw = Math.sin(age / q.life * Math.PI), s = q.s * (.5 + .5 * tw); const X = laneX(q.l, 1) + q.ox, Y = L.hitY + q.oy - q.vy * age, c = Math.cos(q.rot + age * .8) * D, n = Math.sin(q.rot + age * .8) * D;
    x.globalAlpha = tw * .6; x.drawImage(S['halo' + (F ? 4 : q.l)], X - s * .8, Y - s * .8, s * 1.6, s * 1.6); x.setTransform(c, n, -n, c, X * D, (Y - M.top) * D); x.globalAlpha = tw; x.drawImage(S.glint, -s, -s, s * 2, s * 2); x.setTransform(D, 0, 0, D, 0, -M.top * D); }
  x.globalCompositeOperation = 'source-over';

  const say = (k, text, X, Y, sc, a) => { const m = word(e, k, text); x.globalAlpha = a; if (k === 'perfect' || k === 'fever') { x.globalAlpha = a * .55; x.drawImage(S[k === 'fever' ? 'halo4' : 'halo0'], X - m.w * .75 * sc, Y - 40 * sc, m.w * 1.5 * sc, 52 * sc); x.globalAlpha = a; } x.drawImage(m.c, X - 150 * sc, Y - 42 * sc, 300 * sc, 60 * sc); if (k === 'perfect') { const g = (9 + 3 * Math.sin(now / 50)) * 2.4 * sc; x.globalCompositeOperation = 'lighter'; x.drawImage(S.glint, X + (m.w / 2 + 2) * sc, Y - 28 * sc, g, g); x.globalCompositeOperation = 'source-over'; } };
  const p = G.pop; if (p) { const age = (now - p.t) / 1000; if (age < .62) { const miss = p.k === 'miss'; say(p.k, e.tr(p.k.toUpperCase()), L.cx, L.hitY - 70 + (miss ? 6 : -4) * age, miss ? 1 : .72 + .28 * e.spring(age * 1.4), age < .42 ? 1 : 1 - (age - .42) / .2); } }
  if (G.feverAt) { const age = (now - G.feverAt) / 1000; if (age < 1.7) say('fever', e.tr('FEVER') + ' ✦', L.cx, L.farY - 24, .6 + .4 * e.spring(age * 1.2), age < 1.25 ? 1 : (1.7 - age) / .45); }
  x.globalAlpha = 1;
}

// The score, the combo and the pause button had blurred glows made by filters, which the phone works out again whenever they
// move. On Low the colours and hard shadows are the same, and the glow is a soft picture behind them instead of a filter.
// The panels of the rest of the app (Cast, Settings, Voice) keep their glass and moving lights ready off screen: not during a song.
if (typeof document !== 'undefined') {
  const css = document.createElement('style'); css.textContent = `
#rhlow{position:absolute;left:0;pointer-events:none}
#rh.rhlow *,#rh.rhlow *::before,#rh.rhlow *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
#rh.rhlow :is(.aura,.wave2,.pow i,.pow b){filter:none!important}
#rh.rhlow .rpz{background:rgba(70,52,96,.6)}
#rh.rhlow .rsc .num{position:relative}
#rh.rhlow .rsc .num::before{content:'';position:absolute;inset:-22px -34px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(255,111,181,.42),rgba(255,111,181,.14) 55%,transparent)}
#rh.rhlow .rsc .num.charged::before{background:radial-gradient(closest-side,rgba(255,200,120,.6),rgba(255,200,120,.2) 55%,transparent)}
#rh.rhlow .rsc .num span{filter:drop-shadow(0 3px 0 #ff6fb5)!important}
#rh.rhlow .cbm .n{filter:drop-shadow(0 4px 0 var(--ns))!important}
#rh.rhlow .cbm .rank b{filter:drop-shadow(0 3px 0 var(--rs))!important}
#rh.rhlow .cbm[data-t="4"] .n:not(.hit){animation:none}
#rh.rhlow .cbm[data-t="4"] .n.hit{animation:rarrive .42s linear}
#rh.rhlow .rhcount.big{filter:drop-shadow(0 3px 0 rgba(255,120,190,.6))!important}
body.lowdance .sheet:not(.open),body.lowdance #charveil:not(.on){visibility:hidden}
body.lowdance .sheet:not(.open) *,body.lowdance .sheet:not(.open) *::before,body.lowdance .sheet:not(.open) *::after{animation-play-state:paused!important}`; document.head.append(css);
}
