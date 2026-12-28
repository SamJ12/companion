// V6.36.1 Body Studio, on a second processor core: measures a character once and then puts any mix of shapes on her. The page only hands over
// her points, and gets finished ones back; it never calculates anything itself (his phone runs the page's script many times slower than a computer).
// How it works: every point of her is looked up on the Anny body (NAVER LABS, Apache 2.0, from MakeHuman data, CC0), first by the bones it hangs on
// (each has its own place, length and thickness), then by the nearest skin. A shape moves that skin, and turned back into her own size that is how
// her point moves. Whatever would move a joint is taken out again, so she bends where her bones are. Clothes are looked up the same way.
// The arithmetic is tools/body/fit.c, compiled. What's here is the order of things and the comparison of her parts with Anny's.
const V = new URL(import.meta.url).search, at = f => new URL(f + V, import.meta.url).href, { kernel } = await import(at('./kernel.js'));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pct = (a, p) => a.length ? a.sort()[Math.min(a.length - 1, Math.floor(p * a.length))] : NaN;   // typed arrays sort by size, natively
export const PARTS = ['torso', 'thighL', 'calfL', 'thighR', 'calfR', 'armL', 'foreL', 'armR', 'foreR', 'head', 'handL', 'handR', 'footL', 'footR'];
const LIMBS = [['thighL', 'hipL', 'kneeL', 'leftUpperLeg', 'leftLowerLeg'], ['calfL', 'kneeL', 'footL', 'leftLowerLeg', 'leftFoot'], ['thighR', 'hipR', 'kneeR', 'rightUpperLeg', 'rightLowerLeg'], ['calfR', 'kneeR', 'footR', 'rightLowerLeg', 'rightFoot'],
  ['armL', 'armL', 'elbowL', 'leftUpperArm', 'leftLowerArm'], ['foreL', 'elbowL', 'handL', 'leftLowerArm', 'leftHand'], ['armR', 'armR', 'elbowR', 'rightUpperArm', 'rightLowerArm'], ['foreR', 'elbowR', 'handR', 'rightLowerArm', 'rightHand']];
const PINS = ['hips', 'neck', 'kneeL', 'kneeR', 'footL', 'footR', 'armL', 'armR', 'elbowL', 'elbowR', 'handL', 'handR'], AT = 9;   // places that stay where her bones are; slices along the torso
const mid = (a, b) => a.map((x, i) => (x + b[i]) / 2), sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
let C, mem, body = null, S = null;   // S: the character being shaped
const view = (T, p, n) => new T(C.memory.buffer, p, n), room = (T, n) => C.alloc(n * T.BYTES_PER_ELEMENT), put = (T, a) => { const p = room(T, a.length); view(T, p, a.length).set(a); return p; };

async function start(plain) {
  const [k, B] = await Promise.all([kernel(plain), fetch(at('./shapes.json')).then(r => { if (!r.ok) throw Error('shapes ' + r.status); return r.json(); })]); C = k;
  const bin = Uint8Array.from(atob(B.data), c => c.charCodeAt(0)), raw = new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), N = B.n, shapes = put(Uint8Array, raw);
  const D = room(Float32Array, N * 3), of = name => { const i = B.names.indexOf(name); return i < 0 ? null : [shapes + i * N * 6, B.scale[i] / 10]; }, read = (name, k) => { view(Float32Array, D, N * 3).fill(0); C.add(N, ...of(name), k, D); return view(Float32Array, D, N * 3).slice(); };
  const add = C.add; C.add = (n, p, s, much, d) => add(n, p, s * much, d); const A = read('base', 1), arm = read('arm', 10), cls = new Uint8Array(N); for (let i = 0; i < N; i++) cls[i] = arm[i * 3 + 1] > .35 || arm[i * 3 + 2] > .55 ? 9 : arm[i * 3] > .5 ? 2 : 1;
  const J = Object.fromEntries(Object.entries(B.joints).map(([k, q]) => [k, [...q]])), near = (name, r) => { const o = [], j = J[name]; for (let i = 0; i < N; i++) if (Math.hypot(A[i * 3] - j[0], A[i * 3 + 1] - j[1], A[i * 3 + 2] - j[2]) < r) o.push(i); return o; };
  const spots = [[...near('hipL', .13), ...near('hipR', .13)], near('neck', .075), ...['knee', 'foot', 'arm', 'elbow', 'hand'].flatMap((k, i) => [near(k + 'L', [.075, .05, .085, .055, .035][i]), near(k + 'R', [.075, .05, .085, .055, .035][i])])], ends = [0]; for (const s of spots) ends.push(ends.at(-1) + s.length);
  C.grid(N, put(Float32Array, A), put(Uint8Array, cls)); body = { N, A, cls, J, of, D, spot: put(Uint32Array, spots.flat()), spots: put(Uint32Array, ends) };
}
// numbers as they sit in the file (packed, mixed with others, or as small whole numbers) as plain ones
function plain(a, k, T = Float32Array) { if (a.plain && a.array instanceof T) return a.array; const o = new T(a.count * k), top = a.normalized ? { Int8Array: 127, Uint8Array: 255, Int16Array: 32767, Uint16Array: 65535 }[a.array.constructor.name] || 1 : 1; for (let i = 0; i < a.count; i++) for (let j = 0; j < k; j++) { const v = a.array[i * a.stride + a.offset + j] / top; o[i * k + j] = top > 1 ? Math.max(-1, v) : v; } return o; }

function measure({ pieces, joints: H }) {
  const { N, A, cls, J } = body, n = pieces.reduce((s, p) => s + p.pos.count, 0); let o = 0;
  const F = Float32Array, U = Uint8Array, old = room(F, n * 3), n0 = room(F, n * 3), world = room(F, n * 3), inv = room(F, n * 9), w = room(F, n * PARTS.length), size = room(F, n), used = room(U, n), lit = pieces.some(p => p.nor), all = [], cut = [];
  for (const p of pieces) {
    const c = p.pos.count, pos = plain(p.pos, 3), si = put(Uint16Array, plain(p.si, 4, Uint16Array)), sw = put(F, plain(p.sw, 4)), mats = put(Float64Array, p.mats), ok = put(U, p.ok), seg = put(U, p.seg), own = put(Float64Array, p.own);
    view(F, old + o * 12, c * 3).set(pos); if (p.nor) view(F, n0 + o * 12, c * 3).set(plain(p.nor, 3)); C.skin(c, old + o * 12, si, sw, mats, ok, seg, own, world + o * 12, inv + o * 36, w + o * 4 * PARTS.length, size + o * 4);
    const u = view(U, used + o, c); for (const ix of p.index) { if (!ix) { u.fill(1); all.push([o, c]); } else { for (let i = 0; i < ix.length; i++) u[ix[i]] = 1; all.push([o, ix]); } } cut.push([o, o + c, p.whole]); o += c;
  }
  // how each part of her compares with the same part of the Anny body
  const tor = (top, l, r) => { const o = mid(l, r); return { o, h: Math.max(.05, top[1] - o[1]) }; }, tA = tor(mid(J.armL, J.armR), J.hipL, J.hipR), tH = tor(mid(H.leftUpperArm, H.rightUpperArm), H.leftUpperLeg, H.rightUpperLeg), legs = (J.hipL[1] - J.footL[1]) / Math.max(.05, H.leftUpperLeg[1] - (H.leftFoot?.[1] ?? 0));
  const t1 = room(F, n), t2 = room(F, n), ix = Object.fromEntries(PARTS.map((s, i) => [s, i])), sA = Array.from({ length: AT }, () => [[], []]); for (let i = 0; i < N; i++) if (cls[i] === 1) { const s = Math.round(((A[i * 3 + 1] - tA.o[1]) / tA.h + .2) / 1.25 * (AT - 1)); if (s >= 0 && s < AT) { sA[s][0].push(Math.abs(A[i * 3] - tA.o[0])); sA[s][1].push(A[i * 3 + 2]); } }
  const box = (a, b) => a.length > 5 ? { w: pct(a, .88), f: pct(b, .9), k: pct(b, .1) } : null;
  let sl = sA.map((q, i) => { const c = C.slice(n, world, w, used, ix.thighL, ix.thighR, tH.o[0], tH.o[1], tH.h, i, AT, t1, t2), a = box(F.from(q[0]), F.from(q[1])), h = box(view(F, t1, c).slice(), view(F, t2, c).slice()); if (!a || !h) return null; const da = (a.f - a.k) / 2, dh = Math.max(.02, (h.f - h.k) / 2); return { x: clamp(a.w / Math.max(.02, h.w), .5, 2.2), z: clamp(da / dh, .5, 2.2), ca: (a.f + a.k) / 2, ch: (h.f + h.k) / 2 }; });
  const have = sl.map((s, i) => s && i).filter(i => i != null); if (!have.length) throw Error('torso'); sl = sl.map((s, i) => s || sl[have.reduce((b, k) => Math.abs(k - i) < Math.abs(b - i) ? k : b, have[0])]);
  sl = sl.map((s, i) => { const a = sl[Math.max(0, i - 1)], b = sl[Math.min(AT - 1, i + 1)], o = {}; for (const k in s) o[k] = (a[k] + 2 * s[k] + b[k]) / 4; return o; });
  const frame = (a, b) => { const d = sub(b, a), y = unit(d), z = unit(sub([0, 0, 1], y.map(q => q * y[2]))); return { a, L: Math.hypot(...d), x: cross(y, z), y, z }; }, flat = f => put(Float64Array, [...f.a, ...f.x, ...f.y, ...f.z, f.L]);
  const L = LIMBS.map(([name, a, b, ha, hb]) => {
    if (!H[ha] || !H[hb]) return null; const fA = frame(J[a], J[b]), fH = frame(H[ha], H[hb]), arm = /arm|fore/.test(name), side = name.endsWith('L') ? 1 : -1, rA = [];
    for (let i = 0; i < N; i++) if (cls[i] === (arm ? 2 : 1) && A[i * 3] * side > 0) { const v = [A[i * 3] - fA.a[0], A[i * 3 + 1] - fA.a[1], A[i * 3 + 2] - fA.a[2]], t = dot(v, fA.y); if (t > .15 * fA.L && t < .85 * fA.L) { const r = Math.hypot(dot(v, fA.x), dot(v, fA.z)); if (r < .16) rA.push(r); } }
    const c = C.rads(n, world, w, used, ix[name], flat(fH), t1), s = c > 8 ? clamp(pct(F.from(rA), .6) / Math.max(.008, pct(view(F, t1, c).slice(), .6)), .5, 2.4) : fA.L / fH.L, m = [s, fA.L / fH.L, s];
    const turn = (P, Q, f) => { const o = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(['x', 'y', 'z'].reduce((e, k, i) => e + P[k][r] * f(m[i]) * Q[k][c], 0)); return o; };   // from her to Anny, and back
    const pin = n => PINS.indexOf(n); return [ix[name], a.startsWith('hip') ? 0 : pin(a), pin(b), +arm, ...fH.a, ...turn(fA, fH, q => q), ...fA.a, ...fA.y, fA.L, ...turn(fH, fA, q => 1 / q)];
  }).filter(Boolean);
  const B = put(Float64Array, [...tA.o, tA.h, ...tH.o, tH.h, legs, J.neck[1], J.hipL[1], ...sl.flatMap(s => [s.x, s.z, s.ca, s.ch])]), K = 10, ni = room(Uint16Array, n * K), nw = room(F, n * K), back = room(F, n * 9), ci = room(U, n * 4), cw = room(F, n * 4);
  C.map(0, n, world, w, used, B, put(Float64Array, L.flat()), L.length, 0, ni, nw, back, ci, cw);
  // the light on her skin, and which points can change at all
  C.weld(n, world); const count = all.reduce((s, [, q]) => s + (q.length ?? q), 0), tri = room(Uint32Array, count), T = view(Uint32Array, tri, count); let e = 0; for (const [o, q] of all) if (typeof q === 'number') for (let i = 0; i < q - q % 3; i++) T[e++] = o + i; else for (let i = 0; i < q.length; i++) T[e++] = o + q[i];
  C.lists(tri, e, nw, world); const copy = (p, k) => { const q = room(F, n * k); view(F, q, n * k).set(view(F, p, n * k)); return q; };
  S = { n, old, n0: lit ? n0 : 0, world, inv, size, ni, nw, back, ci, cw, now: copy(world, 3), pos: copy(old, 3), nor: copy(n0, 3), cut: cut.map(([a, b, whole]) => { if (whole) return { a, s: a, t: b }; const s = C.span(a, b, nw, 0), t = C.span(a, b, nw, 1); return t > s ? { a, s, t } : null; }) };
}
function wear(want, spare) {
  const { N, D, of, spot, spots } = body, F = Float32Array, s = S; view(F, D, N * 3).fill(0); for (const k in want) { const q = of(k); if (q && want[k]) C.add(N, ...q, want[k], D); }
  C.wear(D, spot, spots, s.old, s.n0, s.world, s.inv, s.size, s.ni, s.nw, s.back, s.ci, s.cw, s.now, s.pos, s.nor);
  return s.cut.map((c, i) => { if (!c) return null; const get = (p, q) => { const n = (c.t - c.s) * 3, o = q?.length === n ? q : new F(n); o.set(view(F, p + c.s * 12, n)); return o; }; return { from: c.s - c.a, pos: get(s.pos, spare?.[i]?.pos), nor: s.n0 ? get(s.nor, spare?.[i]?.nor) : null }; });
}
const send = (m, out) => postMessage(m, (out || []).flatMap(p => p ? [p.pos.buffer, p.nor?.buffer].filter(Boolean) : []));
self.onmessage = async e => {
  const m = e.data, t = performance.now(); try {
    if (m.pieces) { await start(m.plain); measure(m); postMessage({ ready: true, fast: C.fast, ms: performance.now() - t, points: S.n, moving: C.info(0), lit: C.info(1), tris: C.info(2), mb: Math.round(C.memory.buffer.byteLength / 1e6) }); }
    else if (m.want) { const out = wear(m.want, m.spare); send({ out, tag: m.tag, ms: performance.now() - t }, out); }
  } catch (x) { postMessage({ error: x.message || String(x) }); }
};
postMessage({ up: true });
