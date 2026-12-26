// The note track of the dancing game, on a processor core of its own (see note-core.js). It is the engine's drawing (draw() in
// src/rhythm.js), layer for layer; what looks the same in every picture (gradients, outlines, the glow of the docks) is kept
// instead of being worked out again. The page only says what happened: a press, a hit, the time in the song.
import { painter, hud, count, LANES, LIGHT, NEAR, BIG, LEVELS } from './note-paint.js?v=6250';
const TAU = Math.PI * 2;
export const state = () => ({ L: null, song: null, notes: [], hit: [], held: [0, 0, 0, 0], heldAt: [0, 0, 0, 0], relAt: [0, 0, 0, 0], hold: [-1, -1, -1, -1], prs: [0, 0, 0, 0], lamp: [0, 0, 0, 0], lglow: [0, 0, 0, 0], mus: [0, 0, 0, 0], mi: 0, bursts: [], sparks: [], pop: null, fever: 0, feverAt: 0, first: 0, off: null, last: 0 });
export const spring = (t, k = 14, w = 20) => 1 - Math.exp(-k * t) * Math.cos(w * t);
export const rgb = hex => { const n = parseInt(hex.slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; };
// the light of each lane, a step further (the engine's loop())
export function advance(G, t, now, dt, random = Math.random) {
  const Q = G.song.mq; while (G.mi < Q.length && Q[G.mi].t <= t) { const e = Q[G.mi++]; if (t - e.t < .2) G.mus[e.l] = Math.min(1, G.mus[e.l] + e.k * .8); }
  for (let l = 0; l < 4; l++) {
    G.mus[l] *= Math.exp(-dt * 3.4); G.lglow[l] += (G.mus[l] - G.lglow[l]) * (1 - Math.exp(-dt * (G.mus[l] > G.lglow[l] ? 16 : 4)));
    G.prs[l] += ((G.held[l] ? 1 : 0) - G.prs[l]) * (1 - Math.exp(-dt * (G.held[l] ? 26 : 7)));
    const to = G.held[l] ? .45 + .35 * Math.min(1, (now - G.heldAt[l]) / 900) : 0; G.lamp[l] = G.held[l] ? G.lamp[l] + (Math.max(to, G.lamp[l]) - G.lamp[l]) * (1 - Math.exp(-dt * 18)) : G.lamp[l] * Math.exp(-dt * 3.2);
    if (G.held[l] && random() < dt * 9) spark(G, l, 0, now); if (G.hold[l] >= 0 && random() < dt * 18) spark(G, l, 0, now);
  }
}
function spark(G, l, b, now) { const a = Math.random() * TAU, r = (b ? .25 + Math.random() * .7 : .2 + Math.random() * .55) * G.L.hw / 8; G.sparks.push({ l, ox: Math.cos(a) * r * 1.6, oy: Math.sin(a) * r * .5 - Math.random() * 10, vy: 14 + Math.random() * 30, t: now, life: .35 + Math.random() * .45, s: 9 + Math.random() * 12, rot: Math.random() * .8 }); }
export function burst(G, l, k, now) { G.bursts.push({ l, t: now, k }); G.lamp[l] = Math.min(1.2, G.lamp[l] + .7 * k); for (let j = 0; j < (k > .9 ? 6 : 3); j++) spark(G, l, 1, now); }

export const dockSize = L => ({ W: Math.ceil(L.hw / 4 + 48), H: 60 });
export function dockPicture(L, l, F, at) {
  const { W, H } = dockSize(L), pr = at / LEVELS, col = LIGHT[F ? 4 : l], c = new OffscreenCanvas(W * L.dpr, H * L.dpr); const y = c.getContext('2d'); y.scale(L.dpr, L.dpr); y.translate(W / 2, H / 2);
    const w = L.hw / 4 * .92 * (1 - .06 * pr), h = w * 44 / 220 * (1 - .12 * pr), r = h / 2, Lx = -w / 2, Rx = w / 2, T = -h / 2, B = h / 2, cap = .55 + .15 * pr;
    y.beginPath(); y.roundRect(Lx, T, w, h, r); y.fillStyle = `rgba(255,255,255,${.07 + .1 * pr})`; y.fill();
    if (pr > .01) { const g = y.createLinearGradient(Lx, 0, Rx, 0); g.addColorStop(0, `rgba(${rgb(col)},${.55 * pr})`); g.addColorStop(.5, `rgba(255,255,255,${.7 * pr})`); g.addColorStop(1, `rgba(${rgb(col)},${.55 * pr})`); y.fillStyle = g; y.fill(); }
    y.lineWidth = 1; y.strokeStyle = LANES[l] + (pr > .3 ? 'aa' : '5a'); y.stroke();
    y.lineWidth = 2.4; y.lineCap = 'round'; y.strokeStyle = pr > .5 ? '#fff' : LANES[l]; y.shadowColor = col; y.shadowBlur = 6 + 10 * pr;
    y.beginPath(); y.arc(Lx + r, 0, r, Math.PI / 2 + .25, Math.PI * 1.5 - .25); y.moveTo(Lx + r, T); y.lineTo(Lx + r + h * cap, T); y.moveTo(Lx + r, B); y.lineTo(Lx + r + h * cap, B); y.stroke();
    y.beginPath(); y.arc(Rx - r, 0, r, -Math.PI / 2 + .25, Math.PI / 2 - .25); y.moveTo(Rx - r, T); y.lineTo(Rx - r - h * cap, T); y.moveTo(Rx - r, B); y.lineTo(Rx - r - h * cap, B); y.stroke();
    y.shadowBlur = 0; y.beginPath(); y.arc(0, 0, 2.2 + 1.4 * pr, 0, TAU); y.fillStyle = pr > .3 ? '#fff' : LANES[l] + 'e6'; y.fill(); return c;
}
let kept = null;
export function keep(x, G, S) {
  const L = G.L, P = z => { const s = 1 / (1 + z * (1 / L.SF - 1)); return { s, y: L.farY + (L.hitY - L.farY) * (s - L.SF) / (1 - L.SF) }; }, laneX = (l, s) => L.cx + (l - 1.5) * L.hw / 4 * s, n = P(NEAR), f = P(1), half = s => L.hw / 2 * s;
  const down = (y0, y1, stops) => { const g = x.createLinearGradient(0, y0, 0, y1); for (const [o, c] of stops) g.addColorStop(o, c); return g; };
  const road = new Path2D(); road.moveTo(L.cx - half(f.s), f.y); road.lineTo(L.cx + half(f.s), f.y); road.lineTo(L.cx + half(n.s), n.y); road.lineTo(L.cx - half(n.s), n.y); road.closePath();
  const a = P(-.1), slabs = [0, 1, 2, 3].map(l => { const p = new Path2D(), A = l - .47, B = l + .47; p.moveTo(laneX(A, f.s), f.y); p.lineTo(laneX(B, f.s), f.y); p.lineTo(laneX(B, a.s), a.y); p.lineTo(laneX(A, a.s), a.y); p.closePath(); return p; });
  const glow = LIGHT.map(c => down(f.y, a.y, [[0, `rgba(${rgb(c)},0)`], [.35, `rgba(${rgb(c)},${.12 * BIG})`], [.85, `rgba(${rgb(c)},${.32 * BIG})`], [1, `rgba(${rgb(c)},${.42 * BIG})`]])), rim = LIGHT.map(c => down(f.y, a.y, [[0, `rgba(${rgb(c)},0)`], [1, `rgba(${rgb(c)},${.5 * BIG})`]]));
  const sheen = [0, 1, 2, 3].map(l => { const A = P(.05), B = P(.6), g = x.createLinearGradient(laneX(l - .5, A.s), A.y, laneX(l + .5, B.s), B.y); g.addColorStop(.3, 'rgba(255,255,255,0)'); g.addColorStop(.48, 'rgba(255,255,255,.14)'); g.addColorStop(.62, 'rgba(255,255,255,0)'); return g; });
  const glass = [0, 1].map(F => down(f.y, n.y, [[0, 'rgba(36,20,60,0)'], [.3, 'rgba(30,16,52,.45)'], [1, F ? 'rgba(60,40,30,.62)' : 'rgba(36,20,62,.62)']]));
  const dots = new Path2D(); for (let i = -1; i < 2; i++) { dots.moveTo(L.cx + i * L.hw / 4 * f.s, f.y); dots.lineTo(L.cx + i * L.hw / 4 * n.s, n.y); }
  const rails = new Path2D(); for (const s of [-1, 1]) { rails.moveTo(L.cx + s * half(f.s), f.y); rails.lineTo(L.cx + s * half(n.s), n.y); }
  // just outside both edges of the track: what the lights spill over is wiped there, which costs a fraction of cutting them off (clip)
  const spill = new Path2D(); for (const s of [-1, 1]) { const o = L.hw / 4 * .5; spill.moveTo(L.cx + s * half(f.s), f.y); spill.lineTo(L.cx + s * half(n.s), n.y); spill.lineTo(L.cx + s * (half(n.s) + o * n.s), n.y); spill.lineTo(L.cx + s * (half(f.s) + o * f.s), f.y); spill.closePath(); }
  const line = x.createLinearGradient(L.cx - L.hw / 2, 0, L.cx + L.hw / 2, 0); line.addColorStop(0, 'rgba(255,255,255,0)'); line.addColorStop(.12, 'rgba(255,255,255,.85)'); line.addColorStop(.88, 'rgba(255,255,255,.85)'); line.addColorStop(1, 'rgba(255,255,255,0)');
  // a dock, once for every step of being pressed
  const docks = new Map(), { W, H } = dockSize(L), dock = (l, F, pr) => { const at = Math.round(pr * LEVELS), key = l + 4 * F + 8 * at; let c = docks.get(key); if (!c) docks.set(key, c = dockPicture(L, l, F, at)); return c; };
  return { L, spill, P, laneX, n, f, down, road, slabs, glow, rim, sheen, glass, dots, dotInk: down(f.y, n.y, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.3)']]), rails, railInk: down(f.y, n.y, [[0, 'rgba(159,196,255,0)'], [.4, '#9fc4ff'], [.72, '#ff9ccf'], [1, '#ffe08a']]), line, dock, W, H, fever: null };
}
export const top = L => Math.max(0, Math.floor(Math.min(L.farY - 84, L.hitY - 585)));   // nothing is ever drawn above this
export function draw(x, G, t, now, S) {
  const L = G.L, d = L.dpr, up = top(L); if (kept?.L !== L || kept.x !== x) { kept = keep(x, G, S); kept.x = x; } const K = kept, { P, laneX } = K, F = G.fever ? 1 : 0, lead = G.song.lead, lw = L.hw / 4, hue = now / 20, notes = G.notes;
  const home = () => x.setTransform(d, 0, 0, d, 0, -up * d); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, x.canvas.width, x.canvas.height); home(); x.imageSmoothingQuality = 'high';
  const beat = ((t - G.song.start) / (G.song.st * 4)) % 1, pulse = Math.max(0, 1 - Math.max(0, beat) * 3.2);
  const onLane = (s, l, z0, z1, wf) => { const p0 = P(z0), p1 = P(z1), c0 = laneX(l, p0.s), c1 = laneX(l, p1.s), w = lw * wf * (p0.s * .6 + p1.s * .4); x.setTransform(d * w, 0, d * (c0 - c1), d * (p0.y - p1.y), d * (c1 - w / 2), d * (p1.y - up)); x.drawImage(s, 0, 0, 1, 1); };
  x.fillStyle = K.glass[F]; x.fill(K.road);
  for (let l = 0; l < 4; l++) {
    const li = F ? 4 : l, e = Math.min(BIG, .08 + G.lamp[l] * .4 + G.lglow[l] * .34 + G.prs[l] * .75);
    x.globalAlpha = e / BIG; x.fillStyle = K.glow[li]; x.fill(K.slabs[l]); x.strokeStyle = K.rim[li]; x.lineWidth = 1.4; x.stroke(K.slabs[l]);
    x.globalAlpha = Math.min(1, e * .55); onLane(S['lamp' + li], l, -.04, .55 + .35 * Math.min(1, e), 1.05);
    x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.min(.8, e * .45); onLane(S['edge' + li], l - .44, -.06, .9, .3); onLane(S['edge' + li], l + .44, -.06, .9, .3);
    if (G.prs[l] > .01) { x.globalAlpha = G.prs[l] * .6; onLane(S['edge' + li], l - .5, -.03, .95, .42); onLane(S['edge' + li], l + .5, -.03, .95, .42); }
    home(); x.globalAlpha = (.05 + .09 * Math.min(1, e)) / .14; x.fillStyle = K.sheen[l]; x.fill(K.slabs[l]); x.globalCompositeOperation = 'source-over';
  }
  x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.fill(K.spill); x.globalCompositeOperation = 'source-over';
  x.setLineDash([2, 7]); x.lineWidth = 1.2; x.lineCap = 'round'; x.strokeStyle = K.dotInk; x.stroke(K.dots); x.setLineDash([]);
  x.strokeStyle = F ? K.down(K.f.y, K.n.y, [[0, `hsla(${hue % 360},90%,75%,0)`], [.35, `hsl(${(hue + 60) % 360},90%,75%)`], [.7, `hsl(${(hue + 160) % 360},90%,78%)`], [1, `hsl(${(hue + 260) % 360},90%,80%)`]]) : K.railInk;
  x.globalAlpha = .3 + .28 * pulse; x.lineWidth = 9; x.stroke(K.rails); x.globalAlpha = 1; x.lineWidth = 3; x.stroke(K.rails);

  while (G.first < notes.length && notes[G.first].t + G.song.longest < t - .5) G.first++;
  let end = G.first; while (end < notes.length && notes[end].t - t <= lead) end++;
  for (let i = G.first; i < end; i++) {
    const n = notes[i], h = G.hit[i] || 0, bad = h & 2 || h & 4; if (!n.len || n.t + n.len < t - .3 || G.hold[n.lane] === i || h & 8) continue;
    const live = h & 1 && !(h & 4), zA = Math.max(live ? 0 : NEAR, (n.t - t) / lead), zB = Math.min(1, (n.t + n.len - t) / lead); if (zB <= zA || zB < 0) continue;
    const a = P(zA), b = P(zB), wa = lw * .34 * a.s, wb = lw * .34 * b.s, col = F ? '#ffe08a' : LANES[n.lane];
    x.beginPath(); x.moveTo(laneX(n.lane, b.s) - wb, b.y); x.lineTo(laneX(n.lane, b.s) + wb, b.y); x.lineTo(laneX(n.lane, a.s) + wa, a.y); x.lineTo(laneX(n.lane, a.s) - wa, a.y); x.closePath();
    x.fillStyle = K.down(b.y, a.y, bad ? [[0, 'rgba(200,190,220,.06)'], [1, 'rgba(200,190,220,.16)']] : [[0, col + '22'], [1, col + '88']]); x.fill(); x.strokeStyle = bad ? 'rgba(255,255,255,.15)' : 'rgba(255,255,255,.6)'; x.lineWidth = 1.3; x.stroke();
  }
  for (let i = end - 1; i >= G.first; i--) {
    const n = notes[i], h = G.hit[i] || 0; if (h & 1 || n.t + (n.len || 0) < t - .3) continue; const z = (n.t - t) / lead; if (z < NEAR) continue;
    const p = P(z), w = lw * .92 * p.s, hh = w * 64 / 240; x.globalAlpha = (h & 2 ? .22 : 1) * Math.min(1, (1 - z) * 5); x.drawImage(S['pill' + (F ? 4 : n.lane)], laneX(n.lane, p.s) - w / 2, p.y - hh / 2, w, hh);
  }
  x.globalAlpha = .6; x.fillStyle = K.line; x.fillRect(L.cx - L.hw / 2, L.hitY - .8, L.hw, 1.6); x.globalAlpha = 1;
  for (let l = 0; l < 4; l++) x.drawImage(K.dock(l, F, G.prs[l]), laneX(l, 1) - K.W / 2, L.hitY - K.H / 2, K.W, K.H);

  x.globalCompositeOperation = 'lighter';
  for (let l = 0; l < 4; l++) {
    const li = F ? 4 : l, X = laneX(l, 1), hT = (now - G.heldAt[l]) / 1000, thumb = G.held[l] ? Math.min(1, hT / .06) : G.relAt[l] > G.heldAt[l] ? Math.exp(-(now - G.relAt[l]) / 120) : 0;
    if (thumb > .01) { const r = lw * .95 * (G.held[l] ? 1 + .6 * (1 - Math.exp(-hT / .7)) : 1); x.globalAlpha = thumb * .8; x.drawImage(S['halo' + li], X - r, L.hitY - r * .45, r * 2, r * .9); }
    const h = notes[G.hold[l]]; if (!h || t > h.t + h.len) continue; const zEnd = Math.min(1, (h.t + h.len - t) / lead); if (zEnd < .02) continue;
    const settle = Math.exp(-hT / .75), amp = 1.6 + 7 * settle, freq = 9 + 22 * settle, spd = 4 + 10 * settle, N = 44, y0 = P(0).y, y1 = P(zEnd).y, M = K.mesh || (K.mesh = new Float64Array(45 * 6));
    for (let i = 0; i <= N; i++) { const z = zEnd * i / N, p = P(z), o = i * 6; M[o] = z; M[o + 1] = p.s; M[o + 2] = p.y; M[o + 3] = laneX(l, p.s); M[o + 4] = Math.pow(Math.min(1, (zEnd - z) / .1), .6) * Math.min(1, z / .03 + .4); }
    x.globalAlpha = 1;
    for (let k = 0; k < 14; k++) {
      const q = k / 13, wf = 2.1 * (1 - q) + .1 * q, al = .035 + .055 * q * q, c = q > .72 ? '255,255,255' : rgb(LIGHT[li]), ph = q * 1.6; x.beginPath();
      for (let i = 0; i <= N; i++) { const o = i * 6, z = M[o], s = M[o + 1], wav = Math.sin(z * freq - hT * spd * 2 + ph) * amp * s, br = Math.sin(z * freq * .6 - hT * spd * 1.3 + ph * 1.7) * amp * .45 * s, w = (lw * .38 * s * wf + br) * M[o + 4]; M[o + 5] = M[o + 3] + w + wav; x.lineTo(M[o + 3] - w + wav, M[o + 2]); }
      for (let i = N; i >= 0; i--) x.lineTo(M[i * 6 + 5], M[i * 6 + 2]); x.closePath(); x.fillStyle = K.down(y1, y0, [[0, `rgba(${c},0)`], [.3, `rgba(${c},${(al * .75).toFixed(4)})`], [1, `rgba(${c},${al.toFixed(4)})`]]); x.fill();
    }
  }
  for (let i = G.bursts.length - 1; i >= 0; i--) { const b = G.bursts[i], age = (now - b.t) / 1000; if (age > .55 + .15 * b.k) { G.bursts.splice(i, 1); continue; }
    const li = F ? 4 : b.l, X = laneX(b.l, 1), I = (1 - Math.exp(-age / .018)) * Math.exp(-Math.max(0, age - .03) / (.13 + .09 * b.k)) * b.k, rise = 1 - Math.exp(-age / .11), hh = (190 + 150 * b.k) * (.55 + .7 * rise), ww = lw * (.95 - .25 * rise), r = lw * (.9 + .8 * rise);
    x.globalAlpha = Math.min(1, Math.max(0, I * 1.4)); x.drawImage(S['plume' + li], X - ww / 2, L.hitY - hh + 10, ww, hh); x.globalAlpha = Math.min(1, Math.max(0, I * .6)); x.drawImage(S['plume' + li], X - ww * 1.2, L.hitY - hh * 1.35 + 10, ww * 2.4, hh * 1.35);
    x.globalAlpha = Math.min(1, Math.max(0, I)); x.drawImage(S['halo' + li], X - r, L.hitY - r * .42, r * 2, r * .84); }
  for (let i = G.sparks.length - 1; i >= 0; i--) { const q = G.sparks[i], age = (now - q.t) / 1000; if (age > q.life) { G.sparks.splice(i, 1); continue; }
    const tw = Math.max(0, Math.sin(age / q.life * Math.PI)), s = q.s * (.5 + .5 * tw), a = q.rot + age * .8, c = Math.cos(a) * d, n = Math.sin(a) * d; x.setTransform(c, n, -n, c, (laneX(q.l, 1) + q.ox) * d, (L.hitY + q.oy - q.vy * age - up) * d);
    x.globalAlpha = tw; x.drawImage(S.glint, -s, -s, s * 2, s * 2); x.globalAlpha = tw * .6; x.drawImage(S['halo' + (F ? 4 : q.l)], -s * .8, -s * .8, s * 1.6, s * 1.6); }
  home(); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';

  const word = (w, X, Y, sc, a, glow) => { if (!w) return; const W = w.w * sc, H = w.h * sc; if (glow) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = a * glow[1]; x.drawImage(S[glow[0]], X + glow[2] * sc, Y + glow[3] * sc, glow[4] * sc, glow[5] * sc); x.globalCompositeOperation = 'source-over'; } x.globalAlpha = a; x.drawImage(w.img, X - W / 2, Y - w.base * sc, W, H); };
  const p = G.pop; if (p) { const age = (now - p.t) / 1000; if (age >= 0 && age < .62) { const miss = p.k === 'miss', w = S.words?.[p.k], sc = miss ? 1 : .72 + .28 * spring(age * 1.4), a = age < .42 ? 1 : 1 - (age - .42) / .2, Y = L.hitY - 70 - (miss ? -6 * age : 4 * age), tw = w?.tw || 0;
    word(w, L.cx, Y, sc, a, p.k === 'perfect' ? ['halo0', .55, -tw * .75, -36, tw * 1.5, 44] : null); if (p.k === 'perfect') { const r = (9 + 3 * Math.sin(age * 20)) * 2.4 * sc; x.globalCompositeOperation = 'lighter'; x.globalAlpha = a; x.drawImage(S.glint, L.cx + (tw / 2 + 2) * sc, Y - 28 * sc, r, r); x.globalCompositeOperation = 'source-over'; } } }
  if (G.feverAt) { const age = (now - G.feverAt) / 1000, w = S.words?.fever; if (age >= 0 && age < 1.7 && w) { const c = K.fever || (K.fever = new OffscreenCanvas(w.img.width, w.img.height)), y = c.getContext('2d'), k = c.width / w.w;   // the rainbow runs through the letters
    y.globalCompositeOperation = 'copy'; y.drawImage(w.img, 0, 0); y.globalCompositeOperation = 'source-in'; const g = y.createLinearGradient(c.width / 2 - 110 * k, 0, c.width / 2 + 110 * k, 0); for (let i = 0; i < 5; i++) g.addColorStop(i / 4, `hsl(${(hue + i * 70) % 360},95%,80%)`); y.fillStyle = g; y.fillRect(0, 0, c.width, c.height);
    word({ ...w, img: c }, L.cx, L.farY - 24, .6 + .4 * spring(age * 1.2), age < 1.25 ? 1 : (1.7 - age) / .45, ['halo4', .6, -150, -52, 300, 64]); } }
  x.globalAlpha = 1;
}
// what the page reports, all of it since last time
export function apply(G, m) {
  if (m.layout) { G.L = m.layout; }
  if (m.song) Object.assign(G, state(), { hud: hud(), L: G.L, song: m.song, notes: m.song.notes, hit: new Uint8Array(m.song.notes.length) });
  if (m.clock) { const off = m.clock[1] - m.clock[0] / 1000, by = off - G.off; G.off = G.off == null || Math.abs(by) > .04 ? off : G.off + by * .15; }   // the song's time, without the little jumps of the audio clock
  for (const [i, h] of m.notes || []) G.hit[i] = h;
  if (m.held) for (let l = 0; l < 4; l++) { G.held[l] = m.held[l]; G.heldAt[l] = m.heldAt[l]; G.relAt[l] = m.relAt[l]; G.hold[l] = m.hold[l]; }
  for (const [l, k, at] of m.bursts || []) burst(G, l, k, at);
  if (m.combo && G.hud) count(G.hud, m.combo[0], m.combo[1]); if (m.score && G.hud) [G.hud.goal, G.hud.hot] = m.score; if (m.pop) G.pop = m.pop; if (m.fever) { G.fever = m.fever[0]; G.feverAt = m.fever[1]; }
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  const now = () => performance.timeOrigin + performance.now(), G = state(); let cv = null, x = null, P = null, told = false, S = {}, on = false, paused = false, n = 0, since = 0, waiting = false;
  const next = f => self.requestAnimationFrame ? self.requestAnimationFrame(f) : setTimeout(f, 16);
  function frame() {
    waiting = false; if (!on || paused || !G.L || !G.song) return; if (P && !told) { if (!P.prepare(6)) { waiting = true; next(frame); return; } told = true; self.postMessage({ ready: true }); } if (G.off == null) return; waiting = true; next(frame); const t = now(), dt = Math.min(.05, (t - (G.last || t)) / 1000); G.last = t; const at = t / 1000 + G.off;
    advance(G, at, t, dt); if (P) P.draw(G, at, t); else draw(x, G, at, t, S); if (!n++) self.postMessage({ first: true }); if (!since) since = t; if (t - since > 2000) { self.postMessage({ fps: n * 1000 / (t - since) }); n = 1; since = t; }
  }
  const wake = () => { if (!waiting) { waiting = true; next(frame); } };
  self.onmessage = e => { const m = e.data; try {
    if (m.canvas) { cv = m.canvas; if (m.paint) { P = painter(cv, w => self.postMessage({ error: w })); if (!P) throw Error('no graphics chip'); } else { x = cv.getContext('2d'); if (!x) throw Error('no canvas'); } } if (m.sprites) { if (P) P.lights(m.sprites); else S = { ...S, ...m.sprites }; } if (m.sheet) P.words(m.sheet); if (m.box) P.box(m.box); if (m.words) { S.words = m.words; if (kept) kept.fever = null; }
    if (m.layout) { if (P) P.layout(m.layout); else { cv.width = Math.ceil(m.layout.W * m.layout.dpr); cv.height = Math.ceil((m.layout.H - top(m.layout)) * m.layout.dpr); } }
    apply(G, m); if (m.song) { on = true; paused = false; n = 0; since = 0; G.last = 0; told = false; } if (m.pause !== undefined) { paused = m.pause; G.last = 0; if (!paused) G.off = null; } if (m.stop) { on = false; if (P) P.stop(); else cv.width = cv.height = 1; kept = null; } if (on) wake();
  } catch (x) { self.postMessage({ error: String(x?.message || x) }); } };
}
