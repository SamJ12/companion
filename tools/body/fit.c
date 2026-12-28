// Body Studio's arithmetic (beta/body/worker.js), compiled by build.mjs into beta/body/kernel.js.
// Every point of her hangs on ten points of the Anny body. A shape is therefore mixed on that small body first (13,380 points), and only the finished
// mix is carried over to her: the same few steps for one dial as for nine, and nothing has to be prepared or kept per shape.
typedef unsigned char u8; typedef unsigned short u16; typedef unsigned int u32; typedef short i16; typedef double f64; typedef float f32;
#define EX(n) __attribute__((export_name(#n)))
#define NS 14      // torso, 8 limbs, head, 2 hands, 2 feet
#define K 10
#define PINS 12
extern u8 __heap_base; static u32 top;
EX(alloc) u32 alloc(u32 n) { if (!top) top = (u32)&__heap_base; top = (top + 15) & ~15u; u32 p = top; top += n; u32 have = __builtin_wasm_memory_size(0) << 16; if (top > have && __builtin_wasm_memory_grow(0, (top - have + 65535) >> 16) == (u32)-1) return 0; return p; }
void *memset(void *d, int c, unsigned long n) { u8 *p = d; while (n--) *p++ = c; return d; }
void *memcpy(void *d, const void *s, unsigned long n) { u8 *p = d; const u8 *q = s; while (n--) *p++ = *q++; return d; }
static inline f64 sq(f64 x) { return x * x; } static inline f64 ab(f64 x) { return __builtin_fabs(x); } static inline f64 cl(f64 x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
static f64 ex(f64 x) { if (x < -700) return 0; f64 k = __builtin_floor(x * 1.4426950408889634 + .5), r = x - k * .6931471805599453, t = 1, s = 1; for (int i = 1; i < 14; i++) s += t *= r / i; union { unsigned long long u; f64 d; } p = { (unsigned long long)(1023 + (int)k) << 52 }; return s * p.d; }
static f64 cbrt_(f64 x) { if (!(x > 0)) return 0; union { f64 d; unsigned long long u; } p = { x }; p.u = p.u / 3 + 0x2A9F7893782DA1CEull; f64 y = p.d; for (int i = 0; i < 5; i++) y = (2 * y + x / (y * y)) / 3; return y; }

// where each point stands in her rest pose, the way back from there (inv), and how much of it belongs to each part of her
EX(skin) void skin(u32 n, const f32 *pos, const u16 *si, const f32 *sw, const f64 *mats, const u8 *ok, const u8 *seg, const f64 *own, f32 *world, f32 *inv, f32 *w, f32 *size) {
  for (u32 i = 0; i < n; i++) {
    f64 e[16] = { 0 }, sum = 0; f32 *W = w + i * NS; for (int k = 0; k < 4; k++) { f64 f = sw[i * 4 + k]; if (!(f > 0)) continue; u32 b = si[i * 4 + k]; if (!ok[b]) continue; sum += f; for (int q = 0; q < 16; q++) e[q] += mats[b * 16 + q] * f; W[seg[b]] += f; }
    if (sum == 0) { for (int q = 0; q < 16; q++) e[q] = own[q]; W[0] = 1; } else { for (int q = 0; q < 16; q++) e[q] /= sum; for (int s = 0; s < NS; s++) W[s] /= sum; }
    f64 x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], d = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
    world[i * 3] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * d; world[i * 3 + 1] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * d; world[i * 3 + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * d;
    f64 a = e[0], b = e[4], c = e[8], p = e[1], q = e[5], r = e[9], u = e[2], v = e[6], t = e[10], A = q * t - r * v, B = r * u - p * t, C = p * v - q * u, det = a * A + b * B + c * C; f32 *I = inv + i * 9;
    if (ab(det) < 1e-18) { for (int m = 0; m < 9; m++) I[m] = m % 4 == 0; size[i] = 1; continue; } det = 1 / det;
    I[0] = A * det; I[3] = (c * v - b * t) * det; I[6] = (b * r - c * q) * det; I[1] = B * det; I[4] = (a * t - c * u) * det; I[7] = (c * p - a * r) * det; I[2] = C * det; I[5] = (b * u - a * v) * det; I[8] = (a * q - b * p) * det;
    f64 s = cbrt_(ab(det)); size[i] = s > 0 ? 1 / s : 1;
  }
}
// thickness of a limb, and of a slice of her torso: the values, to be sorted by the caller
EX(rads) u32 rads(u32 n, const f32 *world, const f32 *w, const u8 *used, u32 seg, const f64 *f, f32 *out) {   // f: start, x, y, z axis, length
  u32 c = 0; for (u32 i = 0; i < n; i++) { if (!used[i] || !(w[i * NS + seg] > .7)) continue; f64 x = world[i * 3] - f[0], y = world[i * 3 + 1] - f[1], z = world[i * 3 + 2] - f[2], t = x * f[6] + y * f[7] + z * f[8]; if (t > .15 * f[12] && t < .85 * f[12]) out[c++] = __builtin_sqrt(sq(x * f[3] + y * f[4] + z * f[5]) + sq(x * f[9] + y * f[10] + z * f[11])); } return c;
}
EX(slice) u32 slice(u32 n, const f32 *world, const f32 *w, const u8 *used, u32 tl, u32 tr, f64 ox, f64 oy, f64 h, int at, int all, f32 *o1, f32 *o2) {
  u32 c = 0; for (u32 i = 0; i < n; i++) { const f32 *W = w + i * NS; if (!used[i] || !(W[0] + W[tl] + W[tr] > .7)) continue; if ((int)__builtin_floor(((world[i * 3 + 1] - oy) / h + .2) / 1.25 * (all - 1) + .5) != at) continue; o1[c] = ab(world[i * 3] - ox); o2[c++] = world[i * 3 + 2]; } return c;
}

// the Anny body in boxes of 4 cm, to find near skin quickly
#define CELL .04
static int lo[3], dim[3]; static u32 *first, *item; static const f32 *A; static const u8 *cls;
EX(grid) void grid(u32 N, const f32 *a, const u8 *c) {
  A = a; cls = c; int hi[3]; for (int k = 0; k < 3; k++) { lo[k] = 1 << 20; hi[k] = -(1 << 20); } for (u32 i = 0; i < N; i++) if (c[i] != 9) for (int k = 0; k < 3; k++) { int q = __builtin_floor(a[i * 3 + k] / CELL); if (q < lo[k]) lo[k] = q; if (q > hi[k]) hi[k] = q; }
  for (int k = 0; k < 3; k++) dim[k] = hi[k] - lo[k] + 1; u32 all = dim[0] * dim[1] * dim[2]; first = (u32 *)alloc((all + 2) * 4); item = (u32 *)alloc(N * 4);
#define BOX(i) (((int)__builtin_floor(a[i * 3] / CELL) - lo[0]) * dim[1] + (int)__builtin_floor(a[i * 3 + 1] / CELL) - lo[1]) * dim[2] + (int)__builtin_floor(a[i * 3 + 2] / CELL) - lo[2]
  for (u32 i = 0; i < N; i++) if (c[i] != 9) first[(BOX(i)) + 2]++; for (u32 i = 2; i < all + 2; i++) first[i] += first[i - 1]; for (u32 i = 0; i < N; i++) if (c[i] != 9) item[first[(BOX(i)) + 1]++] = i;
}
// B: her torso and Anny's (0 o, 3 h, 4 o, 7 h, 8 legs, 9 neck, 10 hip, 11.. nine slices of x z ca ch). L: a limb in 32 numbers (part, two pins, arm, her start, there, Anny's start, its direction, its length, back)
EX(map) void map(u32 from, u32 to, const f32 *world, const f32 *w, const u8 *used, const f64 *B, const f64 *L, u32 nl, const u8 *isleg, u16 *ni, f32 *nw, f32 *back, u8 *ci, f32 *cw) {
  for (u32 i = from; i < to; i++) {
    if (!used[i]) continue; const f32 *W = w + i * NS; f64 X = world[i * 3], Y = world[i * 3 + 1], Z = world[i * 3 + 2], free = 1. - W[9] - W[10] - W[11] - W[12] - W[13], hold[PINS] = { 0 }; if (free < .002) continue;
    f64 x = 0, y = 0, z = 0, sum = 0, armW = 0, m[9] = { 0 };
    if (W[0] > 0) {
      f64 f = W[0], dy = Y - B[5], t = dy / B[7], sy = dy < 0 ? B[8] : B[3] / B[7], u = cl((t + .2) / 1.25) * 8; int s = (int)u; if (s > 7) s = 7; f64 k = u - s, r[4]; for (int q = 0; q < 4; q++) r[q] = B[11 + s * 4 + q] + (B[15 + s * 4 + q] - B[11 + s * 4 + q]) * k;
      sum += f; x += (X - B[4]) * r[0] * f; y += (B[1] + dy * sy) * f; z += (r[2] + (Z - r[3]) * r[1]) * f; m[0] += f / r[0]; m[4] += f / sy; m[8] += f / r[1]; f64 g = cl((y / sum - B[1]) / (B[9] - B[1])); hold[0] += f * (1 - g); hold[1] += f * g;
    }
    for (u32 q = 0; q < nl; q++) {
      const f64 *l = L + q * 32; f64 f = W[(int)l[0]]; if (!(f > 0)) continue; f64 a = X - l[4], b = Y - l[5], c = Z - l[6], px = l[7] * a + l[10] * b + l[13] * c, py = l[8] * a + l[11] * b + l[14] * c, pz = l[9] * a + l[12] * b + l[15] * c, t = cl((px * l[19] + py * l[20] + pz * l[21]) / l[22]);
      hold[(int)l[1]] += f * (1 - t); hold[(int)l[2]] += f * t; sum += f; x += (px + l[16]) * f; y += (py + l[17]) * f; z += (pz + l[18]) * f; for (int k = 0; k < 9; k++) m[k] += l[23 + k] * f; if (l[3] > 0) armW += f;
    }
    if (sum == 0) continue; for (int k = 0; k < 4; k++) { int b = 0; for (int j = 1; j < PINS; j++) if (hold[j] > hold[b]) b = j; ci[i * 4 + k] = b; cw[i * 4 + k] = hold[b] / sum; hold[b] = 0; }
    x /= sum; y /= sum; z /= sum; for (int k = 0; k < 9; k++) back[i * 9 + k] = m[k] / sum * free;
    u8 want = armW / sum > .5 ? 2 : 1; int c[3] = { __builtin_floor(x / CELL), __builtin_floor(y / CELL), __builtin_floor(z / CELL) }, side = 0; if (want == 1 && y < B[10] - .08) { f64 l = W[1] + W[2], r = W[3] + W[4]; side = l > r ? 1 : r > 0 ? -1 : 0; }
    f64 bd[K]; int bi[K]; for (int k = 0; k < K; k++) { bd[k] = 1e9; bi[k] = -1; }
    for (int r = 0; r < 14; r++) {   // rings of boxes, until nothing nearer can come
      for (int a = -r; a <= r; a++) { int xa = c[0] + a - lo[0]; if (xa < 0 || xa >= dim[0]) continue; for (int b = -r; b <= r; b++) { int yb = c[1] + b - lo[1]; if (yb < 0 || yb >= dim[1]) continue; int edge = a == r || a == -r || b == r || b == -r; for (int d = -r; d <= r; d += edge || r == 0 ? 1 : 2 * r) {
        int zc = c[2] + d - lo[2]; if (zc < 0 || zc >= dim[2]) continue; u32 box = (xa * dim[1] + yb) * dim[2] + zc;
        for (u32 q = first[box]; q < first[box + 1]; q++) { u32 j = item[q]; if (cls[j] != want || (side && A[j * 3] * side < -.004)) continue; f64 e = sq(A[j * 3] - x) + sq(A[j * 3 + 1] - y) + sq(A[j * 3 + 2] - z); if (e >= bd[K - 1]) continue; int p = K - 1; while (p > 0 && bd[p - 1] > e) { bd[p] = bd[p - 1]; bi[p] = bi[p - 1]; p--; } bd[p] = e; bi[p] = j; }
      } } }
      if (bi[0] >= 0 && __builtin_sqrt(bd[K - 1]) < r * CELL) break;
    }
    if (bi[0] < 0) continue; f64 tot = 0, g[K], s2 = 2 * sq(.012 + .35 * __builtin_sqrt(bd[0])); for (int k = 0; k < K; k++) if (bi[k] >= 0) tot += g[k] = ex(-(bd[k] - bd[0]) / s2); for (int k = 0; k < K; k++) if (bi[k] >= 0) { ni[i * K + k] = bi[k]; nw[i * K + k] = g[k] / tot; }
  }
}

// for the light on her skin: points that lie on top of each other count as one. Then only what can move is listed: points, and the triangles around them
static u32 n_, ids, na, nb, nt; static u32 *id, *act, *lit, *tri; static u8 *live; static f32 *sumN, *sum0;
EX(weld) u32 weld(u32 n, const f32 *world) {
  n_ = n; id = (u32 *)alloc(n * 4); u32 size = 1024; while (size < n * 2) size *= 2; int *key = (int *)alloc(size * 16); ids = 0;
  for (u32 i = 0; i < n; i++) { int a = __builtin_floor(world[i * 3] * 8000. + .5), b = __builtin_floor(world[i * 3 + 1] * 8000. + .5), c = __builtin_floor(world[i * 3 + 2] * 8000. + .5); u32 h = ((u32)a * 73856093u ^ (u32)b * 19349663u ^ (u32)c * 83492791u); h ^= h >> 15; h *= 2654435761u; h ^= h >> 13;
    for (;; h++) { int *k = key + (h & (size - 1)) * 4; if (!k[3]) { k[0] = a; k[1] = b; k[2] = c; k[3] = ++ids; id[i] = ids - 1; break; } if (k[0] == a && k[1] == b && k[2] == c) { id[i] = k[3] - 1; break; } } }
  return ids;
}
static void shade(const f32 *q, f32 *out) {
  memset(out, 0, ids * 12); for (u32 t = 0; t < nt; t++) { const u32 *g = tri + t * 3; const f32 *a = q + g[0] * 3, *b = q + g[1] * 3, *d = q + g[2] * 3; f32 ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; for (int k = 0; k < 3; k++) { f32 *o = out + id[g[k]] * 3; o[0] += x; o[1] += y; o[2] += z; } }
  for (u32 i = 0; i < ids; i++) if (live[i]) { f32 *o = out + i * 3; f64 l = __builtin_sqrt((f64)o[0] * o[0] + (f64)o[1] * o[1] + (f64)o[2] * o[2]); if (l == 0) l = 1; o[0] /= l; o[1] /= l; o[2] /= l; }
}
EX(lists) u32 lists(const u32 *ix, u32 count, const f32 *nw, const f32 *world) {
  act = (u32 *)alloc(n_ * 4); lit = (u32 *)alloc(n_ * 4); u8 *moves = (u8 *)alloc(ids); live = (u8 *)alloc(ids); na = nb = nt = 0;
  for (u32 i = 0; i < n_; i++) if (nw[i * K] > 0) { act[na++] = i; moves[id[i]] = 1; }
  for (u32 t = 0; t + 2 < count; t += 3) if (moves[id[ix[t]]] | moves[id[ix[t + 1]]] | moves[id[ix[t + 2]]]) for (int k = 0; k < 3; k++) live[id[ix[t + k]]] = 1;
#define AROUND (live[id[ix[t]]] | live[id[ix[t + 1]]] | live[id[ix[t + 2]]])
  for (u32 t = 0; t + 2 < count; t += 3) nt += AROUND; tri = (u32 *)alloc(nt * 12); u32 c = 0; for (u32 t = 0; t + 2 < count; t += 3) if (AROUND) { tri[c++] = ix[t]; tri[c++] = ix[t + 1]; tri[c++] = ix[t + 2]; }
  for (u32 i = 0; i < n_; i++) if (live[id[i]]) lit[nb++] = i; sumN = (f32 *)alloc(ids * 12); sum0 = (f32 *)alloc(ids * 12); shade(world, sum0); return nb;
}
EX(isLive) u32 isLive(u32 i) { return live[id[i]]; }
// the first and last point of a piece that can change
EX(span) u32 span(u32 a, u32 b, const f32 *nw, int end) { if (!end) { for (u32 i = a; i < b; i++) if (nw[i * K] > 0 || live[id[i]]) return i; return b; } for (u32 i = b; i > a; i--) if (nw[(i - 1) * K] > 0 || live[id[i - 1]]) return i; return a; }

// one more shape into the mix on the Anny body
EX(add) void add(u32 N, const i16 *q, f32 much, f32 *D) { for (int a = 0; a < 3; a++) for (u32 i = 0; i < N; i++) D[i * 3 + a] += q[a * N + i] * much; }
// the mix onto her: moved points, then the light on them
EX(wear) void wear(const f32 *D, const u32 *spot, const u32 *spots, const f32 *old, const f32 *n0, const f32 *world, const f32 *inv, const f32 *size, const u16 *ni, const f32 *nw, const f32 *back, const u8 *ci, const f32 *cw, f32 *now, f32 *pos, f32 *nor) {
  f32 pin[PINS * 3]; for (int q = 0; q < PINS; q++) { f64 o[3] = { 0 }; u32 a = spots[q], b = spots[q + 1]; for (u32 k = a; k < b; k++) for (int c = q < 2 ? 1 : 0; c < 3; c++) o[c] += D[spot[k] * 3 + c]; for (int c = 0; c < 3; c++) pin[q * 3 + c] = b > a ? o[c] / (b - a) : 0; }
  for (u32 l = 0; l < na; l++) {
    u32 i = act[l]; const u16 *J = ni + i * K; const f32 *F = nw + i * K, *b = back + i * 9, *I = inv + i * 9; f32 x = 0, y = 0, z = 0; for (int k = 0; k < K; k++) { const f32 *d = D + J[k] * 3; f32 f = F[k]; x += d[0] * f; y += d[1] * f; z += d[2] * f; }
    for (int k = 0; k < 4; k++) { const f32 *p = pin + ci[i * 4 + k] * 3; f32 f = cw[i * 4 + k]; x -= p[0] * f; y -= p[1] * f; z -= p[2] * f; }
    f32 X = b[0] * x + b[3] * y + b[6] * z, Y = b[1] * x + b[4] * y + b[7] * z, Z = b[2] * x + b[5] * y + b[8] * z; now[i * 3] = world[i * 3] + X; now[i * 3 + 1] = world[i * 3 + 1] + Y; now[i * 3 + 2] = world[i * 3 + 2] + Z;
    for (int m = 0; m < 3; m++) pos[i * 3 + m] = old[i * 3 + m] + I[m] * X + I[3 + m] * Y + I[6 + m] * Z;
  }
  if (!n0) return; shade(now, sumN); for (u32 l = 0; l < nb; l++) { u32 i = lit[l]; const f32 *a = sumN + id[i] * 3, *o = sum0 + id[i] * 3, *I = inv + i * 9; f32 s = 1 / size[i], x = (a[0] - o[0]) * s, y = (a[1] - o[1]) * s, z = (a[2] - o[2]) * s; for (int m = 0; m < 3; m++) nor[i * 3 + m] = n0[i * 3 + m] + I[m] * x + I[3 + m] * y + I[6 + m] * z; }
}
EX(info) u32 info(int k) { return k == 0 ? na : k == 1 ? nb : k == 2 ? nt : top; }
