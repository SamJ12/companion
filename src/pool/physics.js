// Pool physics, rules and shot-making. No graphics in here, so it can be tested on its own.
// Units are metres, seconds, radians. The table lies in the x/z plane, x is the long way.

export const HX = 1.27, HZ = .635;          // half the playing surface, cushion nose to nose
export const R = .028575;                   // ball radius
export const CD = .05;                      // cushion depth
export const CP = { x: HX + .022, z: HZ + .022, r: .06 }, SP = { x: 0, z: HZ + .07, r: .058 };
export const CM = .1165 / Math.SQRT2, SM = .065, CC = 1 / Math.tan(38 * Math.PI / 180), SC = .25;   // pocket mouths and jaw angles
export const HEAD = HX / 2, FOOT = -HX / 2;

export const POCKETS = [];
for (const s of [1, -1]) { for (const t of [1, -1]) POCKETS.push({ x: CP.x * t, z: CP.z * s, r: CP.r, ax: (HX - .012) * t, az: (HZ - .012) * s, corner: true }); POCKETS.push({ x: 0, z: SP.z * s, r: SP.r, ax: 0, az: (HZ + .012) * s, corner: false }); }

// cushion noses and pocket jaws as line segments
const SEGS = [];
const seg = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1]; SEGS.push([a[0], a[1], dx, dz, dx * dx + dz * dz]); };
for (const s of [1, -1]) {
  for (const t of [1, -1]) {
    seg([SM * t, HZ * s], [(HX - CM) * t, HZ * s]);
    seg([SM * t, HZ * s], [(SM - CD * SC) * t, (HZ + CD) * s]);
    seg([(HX - CM) * t, HZ * s], [(HX - CM + CD * CC) * t, (HZ + CD) * s]);
    seg([HX * s, (HZ - CM) * t], [(HX + CD) * s, (HZ - CM + CD * CC) * t]);
  }
  seg([HX * s, -(HZ - CM)], [HX * s, HZ - CM]);
}

const G = 9.81, MU_S = .2, MU_R = .0105, MU_SPIN = .028, E_BALL = .965, MU_BALL = .055, E_RAIL = .86, MU_RAIL = .16;
export const DT = 1 / 1000;

export const makeBall = (n, x, z) => ({ n, x, z, y: 0, vx: 0, vz: 0, vy: 0, wx: 0, wy: 0, wz: 0, s: 0, p: -1 });   // s: 0 on the table, 1 dropping, 2 gone
export const cloneBalls = b => b.map(o => ({ ...o }));
const moving = b => b.s === 1 || (b.s === 0 && (b.vx || b.vz || b.wx || b.wz));

function cloth(b, dt) {
  const ux = b.vx + b.wz * R, uz = b.vz - b.wx * R, u = Math.hypot(ux, uz);
  if (u > 1e-4) {                                       // the ball skids: friction turns slide into roll
    const dv = Math.min(MU_S * G * dt, u / 3.5), ax = -ux / u * dv, az = -uz / u * dv;
    b.vx += ax; b.vz += az; b.wz += 2.5 / R * ax; b.wx -= 2.5 / R * az;
  } else {
    const v = Math.hypot(b.vx, b.vz), dv = MU_R * G * dt;
    if (v <= dv * 2) { b.vx = b.vz = b.wx = b.wz = 0; }
    else { const k = 1 - dv / v; b.vx *= k; b.vz *= k; b.wz = -b.vx / R; b.wx = b.vz / R; }
  }
  if (b.wy) { const d = 2.5 * MU_SPIN * G / R * dt; b.wy = Math.abs(b.wy) <= d ? 0 : b.wy - Math.sign(b.wy) * d; }
}
function rail(b, ev, t) {
  if (Math.abs(b.x) < HX - R && Math.abs(b.z) < HZ - R) return;
  for (const s of SEGS) {
    let k = ((b.x - s[0]) * s[2] + (b.z - s[1]) * s[3]) / s[4]; k = k < 0 ? 0 : k > 1 ? 1 : k;
    const nx0 = b.x - s[0] - s[2] * k, nz0 = b.z - s[1] - s[3] * k, d = Math.hypot(nx0, nz0);
    if (d >= R || d < 1e-9) continue;
    const nx = nx0 / d, nz = nz0 / d, vn = b.vx * nx + b.vz * nz;
    b.x += nx * (R - d); b.z += nz * (R - d);
    if (vn >= 0) continue;
    const e = E_RAIL - Math.min(.2, -vn * .03), jn = -(1 + e) * vn;     // hard shots lose more
    const tx = -nz, tz = nx, slip = b.vx * tx + b.vz * tz - R * b.wy * (-1);
    // side spin grabs the cushion, and the cushion takes some spin back
    const jt = Math.max(-MU_RAIL * jn, Math.min(MU_RAIL * jn, -slip / 3.5));
    b.vx += nx * jn + tx * jt; b.vz += nz * jn + tz * jt; b.wy += 2.5 / R * jt;
    b.wx *= -.15; b.wz *= -.15;
    if (ev) ev.push({ k: 'rail', n: b.n, v: -vn, t, x: b.x, z: b.z });
  }
}
function collide(a, b, ev, t) {
  const dx = b.x - a.x, dz = b.z - a.z, d2 = dx * dx + dz * dz;
  if (d2 >= 4 * R * R || d2 < 1e-12) return;
  const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, o = (2 * R - d) / 2;
  a.x -= nx * o; a.z -= nz * o; b.x += nx * o; b.z += nz * o;
  const vn = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz; if (vn <= 0) return;
  const j = (1 + E_BALL) / 2 * vn, tx = -nz, tz = nx;
  const slip = (a.vx - b.vx) * tx + (a.vz - b.vz) * tz - R * (a.wy + b.wy);
  const jt = Math.max(-MU_BALL * j, Math.min(MU_BALL * j, slip / 7));    // the small "throw" real balls have
  a.vx -= nx * j + tx * jt; a.vz -= nz * j + tz * jt; b.vx += nx * j + tx * jt; b.vz += nz * j + tz * jt;
  a.wy += 2.5 / R * jt; b.wy += 2.5 / R * jt;
  if (ev) ev.push({ k: 'hit', a: a.n, b: b.n, v: vn, t, x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 });
}
export function step(balls, ev, t, dt = DT) {
  const N = balls.length; let any = false;
  for (const b of balls) {
    if (b.s === 2 || !moving(b)) { if (b.wy && b.s === 0) cloth(b, dt); continue; }
    any = true;
    if (b.s === 1) {                                    // dropping into a pocket
      const p = POCKETS[b.p]; b.vy -= G * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.z += b.vz * dt;
      const dx = b.x - p.x, dz = b.z - p.z, d = Math.hypot(dx, dz), lim = p.r - R;
      if (d > lim) { const nx = dx / d, nz = dz / d, vn = b.vx * nx + b.vz * nz, k = Math.min(d - lim, .9 * dt); b.x -= nx * k; b.z -= nz * k; if (vn > 0) { b.vx -= 1.3 * vn * nx; b.vz -= 1.3 * vn * nz; } if (d > p.r) { b.x = p.x + nx * p.r; b.z = p.z + nz * p.r; } }
      if (b.y < -.1) { b.s = 2; b.vx = b.vz = b.vy = b.wx = b.wy = b.wz = 0; }
      continue;
    }
    b.x += b.vx * dt; b.z += b.vz * dt; cloth(b, dt);
    if (Math.abs(b.x) > HX - .07 && Math.abs(b.z) > HZ - .07 || Math.abs(b.z) > HZ - .01) for (let i = 0; i < 6; i++) { const p = POCKETS[i]; if ((b.x - p.x) ** 2 + (b.z - p.z) ** 2 < p.r * p.r) { b.s = 1; b.p = i; b.vy = 0; if (ev) ev.push({ k: 'pot', n: b.n, p: i, v: Math.hypot(b.vx, b.vz), t }); break; } }
  }
  if (!any) return false;
  for (let i = 0; i < N; i++) {
    const a = balls[i]; if (a.s) continue; const ma = moving(a);
    for (let j = i + 1; j < N; j++) { const b = balls[j]; if (b.s || (!ma && !moving(b))) continue; const dx = b.x - a.x; if (dx < 2 * R && dx > -2 * R) collide(a, b, ev, t); }
  }
  for (const b of balls) if (b.s === 0 && (b.vx || b.vz)) rail(b, ev, t);
  return true;
}

// Cue strike. power 0..1, side and top are -1..1 (where on the cue ball you hit)
export const speedOf = (p, brk) => .25 + Math.pow(p, 1.65) * (brk ? 11.25 : 7.75);   // a break may be hit harder
export function strike(b, aim, power, side = 0, top = 0, brk = false) {
  const v = speedOf(power, brk), c = Math.cos(aim), s = Math.sin(aim), o = R * .5;
  b.vx = v * c; b.vz = v * s;
  const roll = 2.5 * v * (top * o) / (R * R); b.wz = -c * roll; b.wx = s * roll;
  b.wy = 2.5 * v * (side * o) / (R * R);
}
// one step of the right size: finer while balls are fast. Returns the time that passed, 0 when everything is still.
export function advance(balls, ev, t) { let f = 0; for (const b of balls) { const v = b.vx * b.vx + b.vz * b.vz; if (v > f) f = v; } const dt = f > 9 ? DT / 4 : DT; return step(balls, ev, t, dt) ? dt : 0; }
export function run(balls, max = 14) { const ev = []; let t = 0, d; while (t < max && (d = advance(balls, ev, t))) t += d; return ev; }

// What will happen if you hit it like this: the way of the first ball you touch (obj) and of the cue ball afterwards (cue),
// played out in the same physics as the real shot. max: how many metres and cushions each may be followed. Stops at the next ball.
export function foresee(balls, aim, power, side, top, brk, max) {
  const B = cloneBalls(balls), c = B[0], ev = []; strike(c, aim, power, side, top, brk);
  const way = (b, m) => ({ b, m, len: 0, rails: 0, pts: [], end: '', put(end) { const p = this.pts, q = p[p.length - 1], d = q ? Math.hypot(b.x - q[0], b.z - q[1]) : 0; if (!q || d > .012 || (end && d > 1e-4)) { this.len += d; p.push([b.x, b.z]); } if (end) this.end = end; else if (this.len >= m.len) this.end = 'far'; } });
  let t = 0, d, seen = 0, obj = null, cue = null, first = 0;
  while (t < 7 && (d = advance(B, ev, t))) {
    t += d;
    for (; seen < ev.length; seen++) {
      const e = ev[seen];
      if (e.k === 'hit' && !first && (e.a === 0 || e.b === 0)) {
        const was = cue; first = e.a || e.b; const o = B.find(b => b.n === first); if (was) { was.put('ball'); return { n: first, cue: was, obj: null }; }   // off a cushion first: followed up to the ball
        obj = way(o, max.obj); cue = way(c, max.cue); obj.put(); cue.put(); continue;
      }
      if (!first && !cue && e.k === 'rail' && e.n === 0) { cue = way(c, max.bank); cue.put(); continue; }
      for (const w of [obj, cue]) { if (!w || w.end) continue;
        if (e.k === 'pot' && e.n === w.b.n) { w.put('pot'); w.pocket = e.p; }
        else if (e.k === 'rail' && e.n === w.b.n) { if (w.rails++ >= w.m.rails) w.put('rail'); else { w.put(); w.turn = true; } }
        else if (e.k === 'hit' && (e.a === w.b.n || e.b === w.b.n) && e.v > .02) w.put('ball'); }
    }
    for (const w of [obj, cue]) if (w && !w.end) w.put();
    if (c.s && !cue) return { n: 0, obj: null, cue: null }; if (obj ? obj.end && cue.end : cue?.end) break;
  }
  return { n: first, obj, cue };
}

// ---------- setting up
export function rack(rnd = Math.random) {
  const lo = [1, 2, 3, 4, 5, 6, 7], hi = [9, 10, 11, 12, 13, 14, 15], sh = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  sh(lo); sh(hi); const slot = new Array(15).fill(0); slot[4] = 8; const f = rnd() < .5; slot[10] = f ? lo.pop() : hi.pop(); slot[14] = f ? hi.pop() : lo.pop();
  const rest = sh([...lo, ...hi]); for (let i = 0; i < 15; i++) if (!slot[i]) slot[i] = rest.pop();
  const out = [makeBall(0, HEAD, 0)]; let i = 0;
  for (let r = 0; r < 5; r++) for (let k = 0; k <= r; k++) out.push(makeBall(slot[i++], FOOT - r * (R * Math.sqrt(3) + .0003) + (rnd() - .5) * .0002, (k - r / 2) * (2 * R + .0003) + (rnd() - .5) * .0002));
  return out;
}
export const free = (balls, x, z, skip = 0, kitchen = false) => Math.abs(x) <= HX - R - .001 && Math.abs(z) <= HZ - R - .001 && (!kitchen || x >= HEAD - .001) && !balls.some(b => b.n !== skip && b.s === 0 && (b.x - x) ** 2 + (b.z - z) ** 2 < (2 * R + .001) ** 2);
export function spotFor(balls, n, x = FOOT, z = 0, kitchen = false) {
  for (let r = 0; r < 60; r++) for (const s of [-1, 1]) for (const q of [0, 1, -1, 2, -2]) { const px = x + s * r * .012, pz = z + q * r * .012; if (free(balls, px, pz, n, kitchen)) return [px, pz]; }
  return [x, z];
}

// ---------- rules of 8-ball
export const group = n => n === 0 ? null : n === 8 ? '8' : n < 8 ? 'lo' : 'hi';
export const left = (balls, g) => balls.filter(b => b.s === 0 && group(b.n) === g).length;
export const other = w => w === 'you' ? 'her' : 'you';
// what a player may hit first
export function legal(balls, g) { return g ? (left(balls, g) ? [g] : ['8']) : ['lo', 'hi']; }
/* before: balls before the shot, ev: what happened, G: {turn, brk, groups}. Returns what comes next. */
export function judge(before, ev, S) {
  const me = S.turn, g = S.groups[me], ok = legal(before, g), first = ev.find(e => e.k === 'hit' && (e.a === 0 || e.b === 0));
  const fn = first ? (first.a === 0 ? first.b : first.a) : null, pots = ev.filter(e => e.k === 'pot').map(e => e.n), objs = pots.filter(n => n);
  const railAfter = first && ev.some(e => e.k === 'rail' && e.t >= first.t);
  let foul = null;
  if (pots.includes(0)) foul = 'scratch'; else if (!first) foul = 'miss'; else if (!S.brk && !ok.includes(group(fn))) foul = 'wrong'; else if (!S.brk && !objs.length && !railAfter) foul = 'soft';
  const out = { foul, pots: objs, win: null, groups: { ...S.groups }, respot8: false, assigned: null };
  if (objs.includes(8)) {
    if (S.brk) out.respot8 = true; else { out.win = !foul && ok[0] === '8' ? me : other(me); out.early = out.win !== me; return out; }
  }
  if (!S.brk && !g && !foul) { const p = objs.find(n => n !== 8); if (p) { const pg = group(p); out.groups = { [me]: pg, [other(me)]: pg === 'lo' ? 'hi' : 'lo' }; out.assigned = pg; } }
  const mine = out.groups[me], good = objs.some(n => n !== 8 && (S.brk || !mine || group(n) === mine));
  out.next = !foul && good ? me : other(me); out.hand = !!foul;
  return out;
}

// ---------- her brain: find shots by geometry, then try each one out in the real physics before choosing
const blocked = (balls, x0, z0, x1, z1, skip, w = 2 * R * .98) => {
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
  return balls.some(b => { if (b.s || skip.includes(b.n)) return false; const t = (b.x - x0) * ux + (b.z - z0) * uz; if (t < -R || t > L + R) return false; const q = Math.max(0, Math.min(L, t)); return (b.x - x0 - ux * q) ** 2 + (b.z - z0 - uz * q) ** 2 < w * w; });
};
export function geometry(balls, g, cx, cz) {
  const ok = legal(balls, g), out = [];
  for (const b of balls) {
    if (b.s || !b.n || !ok.includes(group(b.n)) ) continue;
    POCKETS.forEach((p, i) => {
      const px = p.ax - b.x, pz = p.az - b.z, pd = Math.hypot(px, pz), ux = px / pd, uz = pz / pd;
      if (!p.corner && Math.abs(uz) < .5) return;                  // too flat for a side pocket
      const gx = b.x - ux * 2 * R, gz = b.z - uz * 2 * R, dx = gx - cx, dz = gz - cz, d = Math.hypot(dx, dz) || 1e-6, cut = (dx * ux + dz * uz) / d;
      if (cut < .26 || Math.abs(gx) > HX - R * .9 || Math.abs(gz) > HZ - R * .9) return;
      if (blocked(balls, b.x, b.z, p.ax, p.az, [0, b.n]) || blocked(balls, cx, cz, gx, gz, [0, b.n])) return;
      out.push({ aim: Math.atan2(dz, dx), n: b.n, p: i, cut, d, pd, q: cut * cut / (1 + .55 * d) / (1 + 1.1 * pd) });
    });
  }
  return out.sort((a, b) => b.q - a.q);
}
function worth(balls, ev, S, me, like = () => 0) {
  const r = judge(balls.before, ev, S); let v = 0;
  if (r.win) return r.win === me ? 1000 : -1000;
  if (r.foul) return -120 - (r.foul === 'scratch' ? 20 : 0);
  const mine = r.groups[me]; for (const n of r.pots) v += !mine || group(n) === mine ? 70 : -25;
  const c = balls[0]; if (r.next === me) { const all = geometry(balls, mine, c.x, c.z), nx = all.find(s => like(c.x, c.z, s.aim) >= 0); v += 30 + (nx ? 60 * nx.q : all[0] ? 12 * all[0].q : 0); }
  else { const th = geometry(balls, r.groups[other(me)], c.x, c.z)[0]; v -= th ? 45 * th.q : 0; }
  return v;
}
// level: 0 easy, 1 medium, 2 hard. pause() lets the screen keep drawing while she thinks.
export async function think(balls, S, level, pause = async () => {}, rnd = Math.random, like = () => 0) {
  const me = S.turn, cue = balls[0], out = { side: 0, top: 0 };
  const tryShot = (aim, power, top) => { const c = cloneBalls(balls); strike(c[0], aim, power, 0, top); const ev = run(c, 12); c.before = balls; return worth(c, ev, S, me, like); };
  if (S.brk) return { ...out, aim: Math.PI + (rnd() - .5) * .012, power: .93 + rnd() * .07, x: HEAD, z: (rnd() - .5) * .3, brk: true };
  if (S.hand) {                                            // ball in hand: look for the easiest spot
    let best = null;
    for (const b of balls) if (b.n && !b.s) for (const p of POCKETS) for (const back of [.22, .38]) for (const off of [0, .3, -.3]) { const a = Math.atan2(b.z - p.az, b.x - p.ax) + off, x = b.x + Math.cos(a) * back, z = b.z + Math.sin(a) * back; if (!free(balls, x, z)) continue; const s = geometry(balls, S.groups[me], x, z)[0]; if (s && like(x, z, s.aim) >= 0 && (!best || s.q > best.q)) best = { q: s.q, x, z }; }
    if (best) { cue.x = best.x; cue.z = best.z; }
  }
  let best = null, tick = performance.now(); const consider = async (aim, power, top, info) => { const v = tryShot(aim, power, top) + rnd() * 2 + (info ? info.q * 25 : -8) + like(cue.x, cue.z, aim); if (!best || v > best.v) best = { v, aim, power, top, ...info }; if (performance.now() - tick > 9) { await pause(); tick = performance.now(); } };
  const all = geometry(balls, S.groups[me], cue.x, cue.z), can = all.filter(s => like(cue.x, cue.z, s.aim) >= 0), cand = (can.length ? can : all).slice(0, [4, 6, 9][level]);
  for (const s of cand) {
    const need = Math.sqrt(2 * .16 * G * .06 * (s.d + s.pd / (s.cut * s.cut))) * .6 + .6, p0 = Math.min(.8, Math.pow(Math.max(.02, (need - .25) / 7.75), 1 / 1.65));
    for (const [k, top] of level ? [[1, 0], [1.35, 0], [1.2, .6], [1.35, -.6]] : [[1.15, 0]]) for (const da of level ? [0, .004, -.004] : [0]) await consider(s.aim + da, Math.min(.95, p0 * k), top, s);
  }
  if (!best || best.v < 20) {                              // nothing to pot: at least hit the right ball first
    const ok = legal(balls, S.groups[me]);
    for (const b of balls) if (b.n && !b.s && ok.includes(group(b.n))) { const a = Math.atan2(b.z - cue.z, b.x - cue.x); for (const o of [0, .03, -.03]) await consider(a + o, .3, 0); }
    if (!best || best.v < -50) for (let i = 0; i < 240; i++) { const a = (i * 97 % 120 + (i >= 120 ? .5 : 0)) / 120 * Math.PI * 2; if (like(cue.x, cue.z, a) < 0) continue; await consider(a, i < 120 ? .42 : .3, 0); if (best.v > (level ? -30 : -40)) break; }
  }
  const g = () => (rnd() + rnd() + rnd() - 1.5) / .5, err = [.017, .0052, .0011][level];
  return { ...out, ...best, aim: best.aim + g() * err, power: Math.max(.08, Math.min(1, best.power * (1 + g() * [.12, .06, .025][level]))), x: cue.x, z: cue.z };
}
