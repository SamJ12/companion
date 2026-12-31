// V6.58.0 Hair Guard: long hair lies on her back instead of falling through it.
//
// Many models bring no body shapes for their hair to rest on, or balls with gaps between them, so when she bends over
// the hair sinks into her back and comes out of her chest. This gives every model the same simple back, whatever it
// brought along. Once, while she loads, her own skin is measured (in the shape the file was made in, so no posing is
// needed): how wide and how deep she is at a few heights of her torso. From that come up to four slices, one per spine
// bone, that bend with her. Hair that would be inside a slice is put back on her back; what slides off hangs beside her.
//
// Kept light on purpose: only strands long enough to reach her back take part; the check is a handful of
// multiplications inside the hair physics that runs anyway; there is no loop, no timer and nothing new to draw.
// Strands that hang in front of her are left alone, and a strand that already lies close in the model's own shape
// gets a thinner margin, so the guard never pushes hair that is at rest (that makes it float).
const ROWS = 12;                                  // heights measured between her hips and her neck
const TORSO = ['hips', 'spine', 'chest', 'upperChest'];
const SKIN = /skin|body|torso/i, HAIR = /hair|wig/i;

const at = (e, x, y, z) => [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const pick = (list, share) => { list.sort((a, b) => a - b); return list[Math.min(list.length - 1, Math.floor(list.length * share))]; };

// One slice: her measured outline around one spine bone. Lengths are in the units of the world.
export class Slice {
  constructor(bone, frame, rows, lo, hi) {        // frame: origin and side/up/back directions, all as seen from the bone
    this.bone = bone; this.f = frame; this.rows = rows; this.lo = lo; this.hi = hi; this.step = (rows.length - 1) / (rows.top - rows.bottom);
    this.m = new Float64Array(12); this.k = new Float64Array(8).fill(NaN); this.side = 0;
  }
  place() {                                       // where the bone is now; worked out again only when it has moved
    const e = this.bone.matrixWorld.elements, k = this.k;
    if (k[0] === e[12] && k[1] === e[13] && k[2] === e[14] && k[3] === e[0] && k[4] === e[5] && k[5] === e[10] && k[6] === e[1] && k[7] === e[6]) return;
    k[0] = e[12]; k[1] = e[13]; k[2] = e[14]; k[3] = e[0]; k[4] = e[5]; k[5] = e[10]; k[6] = e[1]; k[7] = e[6];
    const m = this.m, f = this.f;
    for (let i = 0; i < 4; i++) { const a = f[i], w = i ? 0 : 1, o = i * 3; for (let r = 0; r < 3; r++) m[o + r] = e[r] * a[0] + e[r + 4] * a[1] + e[r + 8] * a[2] + e[r + 12] * w; }
    for (let i = 1; i < 4; i++) { const o = i * 3, l = 1 / Math.hypot(m[o], m[o + 1], m[o + 2]); m[o] *= l; m[o + 1] *= l; m[o + 2] *= l; }
  }
  // how far a point has to move to lie on her (0 = it is fine). `side` tells where to: 0 back, 1 or -1 past her side
  depth(x, y, z, margin) {
    const m = this.m, a = x - m[0], b = y - m[1], c = z - m[2], up = a * m[6] + b * m[7] + c * m[8];
    if (up <= this.lo || up >= this.hi) return 0;
    const off = a * m[3] + b * m[4] + c * m[5], t = Math.max(0, Math.min(this.rows.length - 1.001, (up - this.rows.bottom) * this.step)), i = t | 0, u = t - i, A = this.rows[i], B = this.rows[i + 1];
    const w = A[0] + (B[0] - A[0]) * u, s = off / w, q = s * s; if (q >= 1) return 0;
    const r = Math.sqrt(Math.sqrt(1 - q * q)), mid = A[1] + (B[1] - A[1]) * u, z0 = a * m[9] + b * m[10] + c * m[11];   // a rounded box: a back is flatter than an egg
    if (z0 < mid - (A[3] + (B[3] - A[3]) * u) * r) return 0;        // in front of her
    const back = mid + (A[2] + (B[2] - A[2]) * u + margin) * r - z0; if (back <= 0) return 0;
    this.side = 0; if (z0 >= mid) return back;
    const past = w + Math.max(0, margin) - Math.abs(off); if (past < back) { this.side = off < 0 ? -1 : 1; return past; }   // slid off her back: it hangs beside her, not under her
    return back;
  }
}
// What the hair physics of the engine asks: "is this strand inside something?"
class Back {
  constructor(slices, margin) { this.slices = slices; this.margin = margin; }
  calculateCollision(_, p, radius, out) {
    let far = 0, best = null, side = 0;
    for (const s of this.slices) { s.place(); const d = s.depth(p.x, p.y, p.z, this.margin); if (d > far) { far = d; best = s; side = s.side; } }
    if (!best) return 1;
    const m = best.m; if (side) out.set(m[3] * side, m[4] * side, m[5] * side); else out.set(m[9], m[10], m[11]); return -far;
  }
}

export function guard(vrm) {
  const man = vrm?.springBoneManager, H = vrm?.humanoid; if (!man?.joints?.size || man.hairGuard) return 0;
  const raw = n => H.getRawBoneNode(n), human = new Map();
  for (const n of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg']) { const o = raw(n); if (o) human.set(o, n); }
  const meshes = [], bind = new Map(), inv = new Map();
  vrm.scene.traverse(o => {
    if (!o.isSkinnedMesh || !o.geometry?.attributes?.skinIndex) return; meshes.push(o);
    o.skeleton.bones.forEach((b, i) => { if (b && !bind.has(b)) { const x = o.skeleton.boneInverses[i]; inv.set(b, x.elements); bind.set(b, x.clone().invert().elements); } });
  });
  const spot = o => { const e = o && bind.get(o); return e && [e[12], e[13], e[14]]; };
  const L = spot(raw('leftUpperArm')), R = spot(raw('rightUpperArm')), hips = spot(raw('hips')), neck = spot(raw('neck') || raw('head')); if (!L || !R || !hips || !neck) return 0;
  const up = unit(sub(neck, hips)), l0 = sub(L, R), left = unit(sub(l0, up.map(v => v * dot(l0, up)))), back = cross(up, left), tall = dot(sub(neck, hips), up), see = p => { const d = sub(p, hips); return [dot(d, left), dot(d, up), dot(d, back)]; };
  const owner = new Map(), of = b => { if (owner.has(b)) return owner.get(b); let o = b; while (o && !human.has(o)) o = o.parent; const n = o ? human.get(o) : ''; owner.set(b, n); return n; };

  // the strands that can reach her back
  const world = o => { const e = o.matrixWorld.elements; return Math.hypot(e[0], e[1], e[2]); }, pelvis = raw('hips'), pe = bind.get(pelvis), unitW = world(pelvis) / Math.hypot(pe[0], pe[1], pe[2]);   // file units -> world
  const springs = new Set([...man.joints].map(j => j.bone)), strands = [];
  for (const j of man.joints) {
    if (!/head|neck/.test(of(j.bone))) continue;
    const e = bind.get(j.bone), c = j.child ? spot(j.child) : null, q = j._initialLocalChildPosition, tail = c || e && q && at(e, q.x, q.y, q.z); if (!tail) continue;
    let root = j.bone, len = 0, a = tail; while (root) { const s = spot(root); if (s) { len += Math.hypot(...sub(a, s)); a = s; } if (!springs.has(root.parent)) break; root = root.parent; }
    const t = see(tail); if (see(a)[1] - len < tall * 1.1 && t[2] > -.02 * tall) strands.push({ j, t, from: e ? see([e[12], e[13], e[14]]) : t, near: [] });
  }
  if (!strands.length) return 0;

  // her outline, from her skin (from everything she wears if no skin is named)
  const named = meshes.filter(o => SKIN.test([o.name, ...[].concat(o.material).map(m => m?.name)].join(' ')) && !HAIR.test(o.name)), top = tall * 1.02, low = -.22 * tall;
  const measure = set => {
    const rows = Array.from({ length: ROWS }, () => [[], []]);
    for (const o of set) {
      const g = o.geometry.attributes, P = g.position, I = g.skinIndex, W = g.skinWeight, B = o.bindMatrix.elements, bones = o.skeleton.bones, good = bones.map(b => !!b && /hips|spine|chest|Shoulder|UpperLeg/i.test(of(b)) && !(springs.has(b) && !/breast|bust|boob|chest|butt|glute|胸|尻/i.test(b.name)));
      for (let i = 0; i < P.count; i += 1 + (P.count / 4000 | 0)) {   // a few thousand points say enough
        let k = 0, w = -1; for (let n = 0; n < 4; n++) { const v = W.getComponent(i, n); if (v > w) { w = v; k = n; } }
        if (!good[I.getComponent(i, k)]) continue;
        const p = see(at(B, P.getX(i), P.getY(i), P.getZ(i))), r = Math.round((p[1] - low) / (top - low) * (ROWS - 1)); if (r < 0 || r >= ROWS) continue;
        rows[r][0].push(Math.abs(p[0])); rows[r][1].push(p[2]);
      }
    }
    return rows;
  };
  let raws = named.length ? measure(named) : []; if (raws.filter(r => r[0].length > 12).length < ROWS * .6) raws = measure(meshes.filter(o => !HAIR.test(o.name)));
  const arm = Math.abs(dot(l0, left)) / 2, rows = raws.map(([w, z]) => { if (w.length < 8) return null; const b = pick(z, .98), f = pick(z, .02), m = (b + f) / 2; return [Math.min(pick(w, .97), arm * 1.05), m, b - m, m - f]; });
  if (rows.filter(Boolean).length < 4) return 0;
  for (let i = 0; i < ROWS; i++) if (!rows[i]) { let d = 1; while (!rows[i - d] && !rows[i + d]) d++; rows[i] = (rows[i - d] || rows[i + d]).slice(); }
  const S = rows.map(r => r.map(v => v * unitW)); S.bottom = low * unitW; S.top = top * unitW;

  // how thick each lock is on the side that faces her: the bone runs through its middle, the hair around it needs room too
  const lock = new Map(strands.map(s => [s.j.bone, s]));
  for (const o of meshes) {
    const g = o.geometry.attributes, P = g.position, I = g.skinIndex, W = g.skinWeight, B = o.bindMatrix.elements, mine = o.skeleton.bones.map(b => lock.get(b)); if (!mine.some(Boolean)) continue;
    for (let i = 0; i < P.count; i += 1 + (P.count / 4000 | 0)) {
      let k = 0, w = -1; for (let n = 0; n < 4; n++) { const v = W.getComponent(i, n); if (v > w) { w = v; k = n; } }
      const s = mine[I.getComponent(i, k)]; if (!s) continue;
      const p = see(at(B, P.getX(i), P.getY(i), P.getZ(i))), d = sub(s.t, s.from), q = dot(d, d) || 1, v = dot(sub(p, s.from), d) / q, u = Math.max(0, Math.min(1, v));
const l = Math.hypot(d[1], d[2]) || 1, y = p[1] - s.from[1] - d[1] * u, z = p[2] - s.from[2] - d[2] * u;   // across the lock, on the side that faces her once it lies down
      s.near.push(Math.max(0, (z * d[1] - y * d[2]) / l) + .4 * Math.max(0, v - 1) * Math.sqrt(q));             // and hair that reaches past its last bone
    }
  }

  // one slice per spine bone, each a little into its neighbours, so no gap opens when she bends
  const list = TORSO.map(raw).filter(b => b && bind.has(b)), slices = list.map((b, i) => {
    const y = see(spot(b))[1], next = list[i + 1] ? see(spot(list[i + 1]))[1] : top, e = inv.get(b), o = at(e, ...hips), dir = v => sub(at(e, ...v), at(e, 0, 0, 0));
    return new Slice(b, [o, dir(left), dir(up), dir(back)], S, (i ? y - .06 * tall : low) * unitW, (list[i + 1] ? next + .06 * tall : top) * unitW);
  });

  // hang it onto the strands. The margin is what the model's own shape leaves room for
  const still = slices.map(s => { const c = new Slice(s.bone, s.f, S, s.lo, s.hi); c.m.set([0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1]); return c; }); let n = 0;
  for (const { j, t, near } of strands) {
    const [x, y, z] = t.map(v => v * unitW), want = unitW * Math.max(.013 * tall, Math.min(.16 * tall, near.length > 5 ? pick(near, .85) : 0)), deep = Math.max(0, ...still.map(s => s.depth(x, y, z, want)));
    const margin = want - deep; if (margin < -.12 * tall * unitW) continue;   // made to run through her: leave it
    const shape = new Back(slices, margin), solid = { shape, colliderMatrix: slices[0].bone.matrixWorld, parent: j.bone.parent,   // the engine only follows this to sort the strands
      updateWorldMatrix() { }, updateMatrix() { }, updateMatrixWorld() { } };
    j.colliderGroups = [...(j.colliderGroups || []), { name: 'back', colliders: [solid] }]; n++;
  }
  if (!n) return 0;
  man._isSortedJointsDirty = true; man.hairGuard = n; return n;
}
if (typeof window !== 'undefined') window.__hairGuard = vrm => { try { return /[?&]nohairguard/.test(location.search) ? 0 : guard(vrm); } catch (e) { console.warn('hair guard', e); return 0; } };
