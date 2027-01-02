// V6.70.0 Fox Tail, the thinking part: numbers in, numbers out, no page and no 3D engine, so it can be tested (tests/tail-fit.mjs).
//
// readTail() looks at any tail model and finds out by itself: which end is the root, which line it follows, how to turn it so that it leaves her body
// backwards. It walks through the shape (a grid of little cubes), not along its straight length, so a curled tail is understood too.
// measureHips() looks at her: how wide her hips are and where her surface is at the back, in the middle of the pelvis. Measured on the skin and clothes,
// never guessed from the bones alone: two characters with the same bones can have very different bodies.
// Both speak the same language: x = her left, y = up, z = forward. So a tail points to -z.
export const JOINTS = 8;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), len = (x, y, z) => Math.hypot(x, y, z);

// points all over the surface, close enough together that no cube between them stays empty
function sprinkle(P, I, step) {
  const out = [], n = I ? I.length : P.length / 3, cap = 400000;
  for (let t = 0; t + 2 < n && out.length < cap; t += 3) {
    const a = (I ? I[t] : t) * 3, b = (I ? I[t + 1] : t + 1) * 3, c = (I ? I[t + 2] : t + 2) * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const k = clamp(Math.ceil(Math.max(len(ux, uy, uz), len(vx, vy, vz), len(vx - ux, vy - uy, vz - uz)) / step), 1, 40);
    for (let i = 0; i <= k; i++) for (let j = 0; i + j <= k; j++) out.push(P[a] + (ux * i + vx * j) / k, P[a + 1] + (uy * i + vy * j) / k, P[a + 2] + (uz * i + vz * j) / k);
  }
  return out;
}

// P: points (x, y, z, ...), I: triangles or null, rootBone: where its first bone is, if it has bones
// -> { root, turn (3x3, rows), scale, line (JOINTS + 1 points, root at 0, whole length 1), girth (widest, same measure), along (how far up the tail each point is, 0 to 1) }
export function readTail(P, I = null, rootBone = null) {
  const n = P.length / 3, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < n * 3; i++) { const v = P[i], k = i % 3; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
  const size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]); if (!(size > 0) || n < 12) throw Error('empty');
  const N = 34, cell = size / (N - 3), at = (v, k) => Math.floor((v - lo[k]) / cell) + 1, key = (x, y, z) => x + N * (y + N * z);
  const S = sprinkle(P, I, cell * .6), cubes = new Map();
  for (let i = 0; i < S.length; i += 3) { const k = key(at(S[i], 0), at(S[i + 1], 1), at(S[i + 2], 2)); let c = cubes.get(k); if (!c) cubes.set(k, c = { k, x: 0, y: 0, z: 0, n: 0, d: -1, g: 0 }); c.x += S[i]; c.y += S[i + 1]; c.z += S[i + 2]; c.n++; }
  const all = [...cubes.values()]; for (const c of all) { c.x /= c.n; c.y /= c.n; c.z /= c.n; }
  // the neighbours of each cube; two away counts as well, so loose strands of fur stay connected
  const near = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) if (x || y || z) near.push(x + N * (y + N * z));
  for (const c of all) c.to = near.map(o => cubes.get(c.k + o)).filter(Boolean);
  let big = [], group = 0; for (const c of all) if (!c.g) { const set = [c]; c.g = ++group; for (let i = 0; i < set.length; i++) for (const o of set[i].to) if (!o.g) { o.g = group; set.push(o); } if (set.length > big.length) big = set; }
  // the way through the shape from one cube to all others
  const walk = from => {
    for (const c of all) c.d = -1; from.d = 0; let q = [from], far = from;
    while (q.length) { const next = new Set(); for (const c of q) for (const o of c.to) { const d = c.d + len(o.x - c.x, o.y - c.y, o.z - c.z); if (o.d < 0 || d < o.d - 1e-9) { o.d = d; next.add(o); } } q = [...next]; }
    for (const c of big) if (c.d > far.d) far = c; return far;
  };
  const A = walk(walk(big[0])), B = walk(A), L0 = B.d || size;   // the two ends; distances now count from A
  // slices along the way: middle and thickness
  const BINS = 16, slice = Array.from({ length: BINS }, () => ({ x: 0, y: 0, z: 0, n: 0, r: 0 }));
  const bin = d => Math.min(BINS - 1, Math.floor(d / L0 * BINS));
  for (const c of big) { const s = slice[bin(c.d)]; s.x += c.x; s.y += c.y; s.z += c.z; s.n++; }
  for (const s of slice) if (s.n) { s.x /= s.n; s.y /= s.n; s.z /= s.n; }
  for (const c of big) { const s = slice[bin(c.d)]; s.r += len(c.x - s.x, c.y - s.y, c.z - s.z); }
  for (const s of slice) if (s.n) s.r /= s.n;
  // Which end is the root? Several hints, each with its weight. Plus means A
  const from = (c, p) => len(c.x - p[0], c.y - p[1], c.z - p[2]); let vote = 0;
  if (rootBone) vote += 3 * (from(B, rootBone) - from(A, rootBone)) / L0;                 // its first bone
  const o = (from(B, [0, 0, 0]) - from(A, [0, 0, 0])) / L0; if (Math.abs(o) > .12) vote += 1.6 * o;   // whoever makes a tail puts its turning point at the root. In the middle it says nothing
  let fat = 0, sum = 0, lean = 0; slice.forEach((s, i) => { sum += s.r; lean += s.r * ((i + .5) / BINS - .5); }); for (let i = 1; i < BINS; i++) if (slice[i].r > slice[fat].r) fat = i;
  const f = (fat + .5) / BINS; vote += f < .25 ? .8 : f > .8 && slice[BINS - 1].r > slice[fat].r * .6 ? -.8 : 6 * lean / (sum || 1);     // a cone starts thick; a fox tail is fullest toward its tip
  vote += .4 * (A.z - B.z) / size;                                                        // made on a body, it points backwards
  const flip = vote < 0, E = flip ? B : A, F = flip ? A : B; if (flip) slice.reverse();
  // the line through its middle, from the root to the tip. Near the ends the slices lean to one side, so the ends are the slice itself
  const mid = [[...endOf(big, E, cell)], ...slice.slice(1, -1).filter(s => s.n).map(s => [s.x, s.y, s.z]), [F.x, F.y, F.z]];
  for (let r = 0; r < 2; r++) { const o = mid.map(p => p.slice()); for (let i = 1; i < mid.length - 1; i++) for (let k = 0; k < 3; k++) mid[i][k] = (o[i - 1][k] + 2 * o[i][k] + o[i + 1][k]) / 4; }
  const way = [0]; for (let i = 1; i < mid.length; i++) way.push(way[i - 1] + len(...mid[i].map((v, k) => v - mid[i - 1][k]))); const L = way.at(-1);
  const on = t => { const d = t * L; let i = 1; while (i < way.length - 1 && way[i] < d) i++; const u = clamp((d - way[i - 1]) / (way[i] - way[i - 1] || 1), 0, 1); return mid[i].map((v, k) => mid[i - 1][k] + (v - mid[i - 1][k]) * u); };
  const root = mid[0], raw = Array.from({ length: JOINTS + 1 }, (_, i) => on(i / JOINTS).map((v, k) => (v - root[k]) / L));
  const turn = aim(raw, S, root, L), put = p => turn.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]), line = raw.map(put);
  // how far up the tail each point of the model is: by the cube it lies in, then exactly, by the nearest place on the line
  const along = new Float32Array(n), q = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) q[k] = (P[i * 3 + k] - root[k]) / L;
    const c = cubes.get(key(at(P[i * 3], 0), at(P[i * 3 + 1], 1), at(P[i * 3 + 2], 2))), g = c && c.d >= 0 ? (flip ? 1 - c.d / L0 : c.d / L0) : -1; let best = Infinity, t = 0;
    for (let j = 0; j < JOINTS; j++) {
      if (g >= 0 && Math.abs((j + .5) / JOINTS - g) > .25) continue; const a = raw[j], b = raw[j + 1], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const u = clamp(((q[0] - a[0]) * ux + (q[1] - a[1]) * uy + (q[2] - a[2]) * uz) / (ux * ux + uy * uy + uz * uz || 1), 0, 1), d = len(q[0] - a[0] - ux * u, q[1] - a[1] - uy * u, q[2] - a[2] - uz * u);
      if (d < best) { best = d; t = (j + u) / JOINTS; }
    }
    along[i] = t;
  }
  return { root, turn, scale: 1 / L, line, girth: 2 * Math.max(...slice.slice(1, -1).map(s => s.r)) * 1.15 / L, along, vote: Math.abs(vote) };
}
function endOf(big, e, cell) { let x = 0, y = 0, z = 0, n = 0; for (const c of big) if (len(c.x - e.x, c.y - e.y, c.z - e.z) < cell * 2.5) { x += c.x; y += c.y; z += c.z; n++; } return [x / n, y / n, z / n]; }

// How to turn it. Its own "up" is kept as far as possible, so a curl stays the curl its maker drew: first round the upright axis until it points backwards,
// then up or down, only as much as needed, until it leaves her body well, doesn't grow into her and isn't stiff.
function aim(raw, S, root, L) {
  const tip = raw.at(-1), m = [0, 0, 0]; for (const p of raw) for (let k = 0; k < 3; k++) m[k] += p[k] / raw.length;
  let hx = tip[0] * .5 + m[0], hz = tip[2] * .5 + m[2]; if (Math.hypot(hx, hz) < .06) { const o = raw.slice(1).sort((a, b) => Math.hypot(b[0], b[2]) - Math.hypot(a[0], a[2]))[0]; hx = o[0]; hz = o[2]; if (Math.hypot(hx, hz) < .03) { hx = 0; hz = -1; } }
  const h = Math.hypot(hx, hz), c = -hz / h, s = hx / h, yaw = p => [c * p[0] + s * p[2], p[1], -s * p[0] + c * p[2]];   // (hx, hz) goes to (0, -1)
  const some = [], jump = Math.max(3, Math.floor(S.length / 3 / 1500) * 3); for (let i = 0; i < S.length; i += jump) some.push(yaw([(S[i] - root[0]) / L, (S[i + 1] - root[1]) / L, (S[i + 2] - root[2]) / L]));
  const line = raw.map(yaw), T = line.at(-1), O = line[2], straight = len(...T) > .93; let best = Infinity, at = 0;
  for (let g = -180; g < 180; g += 3) {
    const a = g * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), Y = p => co * p[1] - si * p[2], Z = p => si * p[1] + co * p[2];
    const rise = Math.atan2(Y(T), Math.max(1e-6, -Z(T))) * 180 / Math.PI, out = -Z(O) / (len(...O) || 1); let inside = 0; for (const p of some) if (Z(p) > .03) inside++;
    const cost = Math.abs(g) / 90 * .5 + (straight ? Math.abs(rise + 35) / 40 : Math.max(0, rise - 50, -55 - rise) / 15) + Math.max(0, .45 - out) * 4 + inside / some.length * 6 + (Z(T) > -.05 ? 3 : 0);
    if (cost < best) { best = cost; at = a; }
  }
  const co = Math.cos(at), si = Math.sin(at);
  return [[c, 0, s], [si * s, co, -si * c], [-co * s, si, co * c]];
}

// T: triangles of her pelvis as they are at rest, 9 numbers each. leg, spine: where the left and right leg and the spine begin. All seen from her hips bone, in metres
//
// The height (V6.70.7). A crease-depth profile: her back is laid down once as a map of depths (one ray from behind for each little square, only triangles that
// face backwards). Row by row over the whole pelvis: how much deeper is the middle than the buttocks beside it? That curve is smoothed, and the tail starts where the
// valley is deepest. (Before: the first row where it began, plus a fixed step. That was another height on every body.) The middle itself is found on the mesh too,
// not taken from the bones. Trousers, skirts and flat bodies have no valley worth trusting: then it is a fixed share of the way from the leg joints to the spine.
export const CREASE = 1;        // raise it when this arithmetic changes: kept measurements are made anew
const COLS = 129, ROW = .0125, SHARE = .1, TRUST = .03;   // ROW, TRUST: in hip widths
export function measureHips(T, legs, spine) {
  const gap = Math.max(.02, Math.abs(legs[0][0] - legs[1][0])), y0 = (legs[0][1] + legs[1][1]) / 2, bone = (legs[0][0] + legs[1][0]) / 2, lz = (legs[0][2] + legs[1][2]) / 2, xs = [];
  for (let i = 0; i < T.length; i += 3) if (T[i + 1] > y0 - .35 * gap && T[i + 1] < y0 + .5 * gap) xs.push(T[i] - bone);
  xs.sort((a, b) => a - b); const edge = q => xs[Math.floor(q * (xs.length - 1))], width = xs.length > 20 ? clamp(edge(.985) - edge(.015), 1.25 * gap, 4.5 * gap) : 2 * gap;
  const tall = Math.max(.12 * width, spine[1] - y0), low = y0 - .35 * width, high = y0 + Math.max(tall, .3 * width) + .1 * width, dy = ROW * width, rows = Math.ceil((high - low) / dy) + 1, dx = 1.2 * width / (COLS - 1), left = bone - .6 * width;
  // the map. Some models have their triangles the wrong way round: what most of her back says is right
  const face = new Float32Array(T.length / 9); let vote = 0;
  for (let i = 0, k = 0; i < T.length; i += 9, k++) {
    const ux = T[i + 3] - T[i], uy = T[i + 4] - T[i + 1], uz = T[i + 5] - T[i + 2], vx = T[i + 6] - T[i], vy = T[i + 7] - T[i + 1], vz = T[i + 8] - T[i + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); face[k] = l ? nz / l : 0; if (T[i + 2] < lz - .15 * width) vote -= nz;
  }
  const sign = vote < 0 ? -1 : 1, map = new Float32Array(COLS * rows).fill(Infinity);
  for (let i = 0, k = 0; i < T.length; i += 9, k++) {
    if (face[k] * sign > -.15) continue; const ax = T[i], ay = T[i + 1], bx = T[i + 3], by = T[i + 4], cx = T[i + 6], cy = T[i + 7], d = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); if (Math.abs(d) < 1e-14) continue;
    const c0 = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - left) / dx)), c1 = Math.min(COLS - 1, Math.floor((Math.max(ax, bx, cx) - left) / dx)), r0 = Math.max(0, Math.ceil((Math.min(ay, by, cy) - low) / dy)), r1 = Math.min(rows - 1, Math.floor((Math.max(ay, by, cy) - low) / dy));
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) { const x = left + c * dx, y = low + r * dy, v = ((x - ax) * (cy - ay) - (y - ay) * (cx - ax)) / d, w = ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / d; if (v < -1e-6 || w < -1e-6 || v + w > 1 + 1e-6) continue; const z = T[i + 2] + v * (T[i + 5] - T[i + 2]) + w * (T[i + 8] - T[i + 2]), m = r * COLS + c; if (z < map[m]) map[m] = z; }
  }
  const at = (r, x) => { const f = (x - left) / dx, c = Math.floor(f), u = f - c; if (c < 0 || c >= COLS - 1) return Infinity; const a = map[r * COLS + c], b = map[r * COLS + c + 1]; return a === Infinity ? b : b === Infinity ? a : a + (b - a) * u; };
  // the plane that mirrors her back onto itself
  let mx = bone, best = Infinity; const need = rows * 4;
  for (let c = -32; c <= 32; c++) { const x = bone + c * .003 * width; let sum = 0, n = 0; for (let r = 0; r < rows; r += 2) for (let d = .04; d < .42; d += .02) { const a = at(r, x + d * width), b = at(r, x - d * width); if (a === Infinity || b === Infinity) continue; sum += Math.min(Math.abs(a - b), .1 * width); n++; } if (n < need * .5) continue; const cost = sum / n / width + Math.abs(c) * .00002; if (cost < best) { best = cost; mx = x; } }
  // the profile: the middle against the highest place of each buttock
  const raw = new Float64Array(rows).fill(NaN), off = new Float64Array(rows), apex = new Float64Array(rows).fill(Infinity);
  for (let r = 0; r < rows; r++) {
    let floor = Infinity; for (const k of [0, -.006, .006]) { const z = at(r, mx + k * width); if (z !== Infinity && (floor === Infinity || z > floor)) floor = z; } if (floor === Infinity || floor > lz + .05 * width) continue;
    let a = Infinity, b = Infinity; for (let d = .07; d <= .27; d += .02) { a = Math.min(a, at(r, mx + d * width)); b = Math.min(b, at(r, mx - d * width)); } if (a === Infinity || b === Infinity) continue;
    raw[r] = (floor - (a + b) / 2) / width; off[r] = Math.abs(a - b) / width; apex[r] = (a + b) / 2;
  }
  const S = 3, smooth = raw.map((v, r) => { if (Number.isNaN(v)) return NaN; let s = 0, w = 0; for (let k = -2 * S; k <= 2 * S; k++) { const q = raw[r + k]; if (q === undefined || Number.isNaN(q)) continue; const g = Math.exp(-.5 * (k / S) ** 2); s += q * g; w += g; } return s / w; });
  // the deepest place. At the very bottom the middle runs away forward, between her legs; that is no valley any more. So it has to be a real hollow with both ends
  // inside the profile, else the row where the buttocks stand out farthest
  let top = -1, peak = -1; for (let r = 0; r < rows; r++) if (smooth[r] > (top < 0 ? 0 : smooth[top])) top = r;
  if (top >= 0) { peak = top; const open = r => !(r > 0 && r < rows - 1) || Number.isNaN(smooth[r - 1]) || Number.isNaN(smooth[r + 1]); if (open(top) || open(top - 1)) { peak = -1; for (let r = 1; r < rows - 1; r++) if (!open(r) && smooth[r] >= smooth[r - 1] && smooth[r] > smooth[r + 1] && smooth[r] > .5 * smooth[top] && (peak < 0 || smooth[r] > smooth[peak])) peak = r; if (peak < 0) for (let r = 0; r < rows; r++) if (smooth[r] > TRUST && (peak < 0 || apex[r] < apex[peak])) peak = r; } }
  let run = 0; if (peak >= 0) for (const d of [-1, 1]) for (let r = peak; smooth[r] > .4 * smooth[peak]; r += d) run++;
  const seen = peak >= 0 && smooth[peak] > TRUST && run * ROW > .1 && off[peak] < Math.max(.05, smooth[peak]); let y = y0 + SHARE * tall;
  if (seen) { const a = smooth[peak - 1], b = smooth[peak], c = smooth[peak + 1], q = a - 2 * b + c, u = Number.isFinite(q) && q < 0 ? clamp(.5 * (a - c) / q, -.5, .5) : 0; y = low + (peak + u) * dy; }
  const row = clamp(Math.round((y - low) / dy), 0, rows - 1), hits = [-.06, -.02, .02, .06].map(k => at(row, mx + k * width)).filter(Number.isFinite).sort((a, b) => a - b), back = hits.length ? hits[hits.length >> 1] : lz - .38 * width;
  return { width, at: [mx, y, clamp(back, lz - 1.6 * width, lz)], found: hits.length > 0, seen, depth: peak >= 0 ? smooth[peak] : 0, share: (y - y0) / tall };
}
// how long the tail gets: from the width of her hips, never longer than her legs allow, never thicker than her hips carry
export const sizeFor = (width, height, girth) => Math.min(2.4 * width, 1.05 * height, .8 * width / Math.max(.05, girth));

// The shape she wears it in (V6.70.1), whatever way its maker drew it: out of her back, up a little, over, and down by its own weight. One angle for each of
// the eight pieces, in degrees above the horizontal
export const ARCH = Array.from({ length: JOINTS }, (_, j) => { const u = (j + .5) / JOINTS, k = 1 - (1 - u) ** 2.1; return (52 - 138 * k) * Math.PI / 180; });
// A frame for each piece of a line (three directions, 9 numbers), carried along it without ever twisting. From the frames of the tail as it was drawn to those
// of the tail as it hangs: that is how each bone turns. So its back stays its back, even if it was drawn curling the other way
export function frames(x, out) {
  let sx = 1, sy = 0, sz = 0;
  for (let j = 0; j < JOINTS; j++) {
    const i = j * 3; let tx = x[i + 3] - x[i], ty = x[i + 4] - x[i + 1], tz = x[i + 5] - x[i + 2], l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
    if (j) { const o = j * 9 - 9, ax = out[o + 6], ay = out[o + 7], az = out[o + 8], cx = ay * tz - az * ty, cy = az * tx - ax * tz, cz = ax * ty - ay * tx, c = Math.max(-.99, ax * tx + ay * ty + az * tz), k = (cx * sx + cy * sy + cz * sz) / (1 + c), nx = sx * c + cy * sz - cz * sy + cx * k, ny = sy * c + cz * sx - cx * sz + cy * k, nz = sz * c + cx * sy - cy * sx + cz * k; sx = nx; sy = ny; sz = nz; }
    const d = sx * tx + sy * ty + sz * tz; sx -= tx * d; sy -= ty * d; sz -= tz * d; l = Math.hypot(sx, sy, sz); if (l < 1e-3) { sx = 0; sy = -tz; sz = ty; l = Math.hypot(sy, sz) || 1; } sx /= l; sy /= l; sz /= l;
    const o = j * 9; out[o] = sx; out[o + 1] = sy; out[o + 2] = sz; out[o + 3] = ty * sz - tz * sy; out[o + 4] = tz * sx - tx * sz; out[o + 5] = tx * sy - ty * sx; out[o + 6] = tx; out[o + 7] = ty; out[o + 8] = tz;
  }
  return out;
}
