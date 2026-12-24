// How a hand closes around the microphone, worked out for each character from her own hand: where her knuckles are, how long
// and how thick her fingers are, how deep her palm is. Every finger bends until its skin touches the handle and stops there,
// so it never goes through, whether the hand is small and drawn or big and lifelike.
// Everything is in the hand's own space at rest. F: toward the fingers, A: along the knuckles to the thumb side, P: out of the palm.
const FINGERS = ['Index', 'Middle', 'Ring', 'Little'], JOINTS = ['Proximal', 'Intermediate', 'Distal'], THUMB = ['Metacarpal', 'Proximal', 'Distal'];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), arr = v => [v.x, v.y, v.z], pick = (l, q) => l.length ? l.sort((a, b) => a - b)[Math.min(l.length - 1, Math.floor(l.length * q))] : NaN;
const spin = (v, n, a) => { const c = Math.cos(a), s = Math.sin(a), x = cross(n, v), d = dot(n, v) * (1 - c); return [v[0] * c + x[0] * s + n[0] * d, v[1] * c + x[1] * s + n[1] * d, v[2] * c + x[2] * s + n[2] * d]; };
// how near a point is to a straight piece
const gap = (p, a, b) => { const u = sub(b, a), t = clamp(dot(sub(p, a), u) / (dot(u, u) || 1), 0, 1); return len(sub(p, add(a, u, t))); };

// the skin of her right hand, each point beside the bone that carries it
function skin(avatar, bones) {
  const h = avatar.vrm.humanoid, V3 = avatar.camera.position.constructor, own = new Map(), out = new Map(); h.update?.(); avatar.vrm.scene.updateMatrixWorld(true);
  for (const [n, b] of Object.entries(bones)) { const raw = h.getRawBoneNode?.(n) || b; b.updateWorldMatrix(true, false); own.set(raw, { n, inv: b.matrixWorld.clone().invert() }); out.set(n, []); }
  const q = new V3(), of = b => { for (let i = 0; b && i < 6; i++, b = b.parent) if (own.has(b)) return own.get(b); return null; };
  avatar.vrm.scene.traverse(o => {
    if (!o.isSkinnedMesh || !o.visible || !o.skeleton) return; const g = o.geometry.attributes, si = g.skinIndex, sw = g.skinWeight, put = o.applyBoneTransform || o.boneTransform; if (!si || !sw || !put) return;
    const by = o.skeleton.bones.map(of); if (!by.some(Boolean)) return; const every = Math.max(1, Math.floor(g.position.count / 400000));
    for (let i = 0; i < g.position.count; i += every) { let w = 0, k = 0; for (let c = 0; c < 4; c++) { const x = sw.getComponent(i, c); if (x > w) { w = x; k = si.getComponent(i, c); } } const b = by[k]; if (!b || w < .5) continue; q.fromBufferAttribute(g.position, i); put.call(o, i, q); q.applyMatrix4(o.matrixWorld).applyMatrix4(b.inv); out.get(b.n).push(arr(q)); }
  });
  return out;
}

// r: half the width of the handle. Returns null for a hand without fingers.
export function grip(avatar, r, k) {
  const h = avatar.vrm.humanoid, bone = n => h.getNormalizedBoneNode(n), bones = {}, H = bone('rightHand'), take = n => { const b = bone(n); if (b) bones[n] = b; return b; }; if (!H) return null; bones.rightHand = H;
  const chain = names => { const l = []; let at = [0, 0, 0]; for (const n of names) { const b = take(n); if (!b) break; for (let p = b, d = []; ; p = p.parent) { if (!p || p === H || p === l.at(-1)?.b) { for (const x of d) at = add(at, x); break; } d.push(arr(p.position)); } l.push({ n, b, at }); } return l; };
  const F4 = FINGERS.map(f => chain(JOINTS.map(j => 'right' + f + j))), T = chain(THUMB.map(j => 'rightThumb' + j)); if (F4.some(l => l.length < 2)) return null;
  const knuckle = F4.map(l => l[0].at), A = unit(sub(knuckle[0], knuckle[3])), mid = knuckle.reduce((a, b) => add(a, b, .25), [0, 0, 0]), F = unit(add(mid, A, -dot(mid, A))), P = cross(A, F); if (!isFinite(A[0] + F[0]) || len(sub(knuckle[0], knuckle[3])) < .01) return null;
  let S; try { S = skin(avatar, bones); } catch (e) { console.warn('Karaoke grip', e); S = new Map(); }
  const thick = (l, i, to) => {   // half the thickness of one finger piece, and how far its skin goes
    const pts = S.get(l[i].n) || [], d = unit(to), L = len(to); if (pts.length < 6) return { r: .0075 * k, end: L };
    const side = [], far = []; for (const p of pts) { const t = dot(p, d); far.push(t); if (t > L * .15) side.push(len(add(p, d, -t))); } return { r: clamp(pick(side, .9) || .0075 * k, .0035 * k, .016 * k), end: pick(far, .99) };
  };
  // her palm: how far its skin comes out just behind the knuckles
  const kF = mid && dot(mid, F), kP = dot(mid, P), palm = []; const lo = dot(knuckle[3], A) - .004 * k, hi = dot(knuckle[0], A) + .004 * k;
  for (const p of S.get('rightHand') || []) { const f = dot(p, F), a = dot(p, A); if (f > kF * .72 && f < kF * 1.08 && a > lo && a < hi) palm.push(dot(p, P)); }
  const fingersOf = F4.map(l => { const o = l.map((j, i) => { const to = l[i + 1] ? sub(l[i + 1].at, j.at) : l[i].at && sub(l[i].at, l[i - 1].at).map(x => x * .8), m = thick(l, i, to); return { to: l[i + 1] ? to : unit(to).map(x => x * Math.max(len(to) * .5, m.end - m.r)), r: m.r, n: j.n, b: j.b }; }); return { at: l[0].at, l: o }; });
  const base = fingersOf.reduce((a, f) => a + f.l[0].r, 0) / 4, top = Math.max(palm.length > 8 ? pick(palm, .97) : -9, kP + base * .8), cP = top + r, cF = kF - .62 * (r + base), cA = dot(mid, A);
  const flat = v => [dot(v, F), dot(v, P)], C = [cF, cP], bend = cross(F, P);   // turning about this closes the hand
  const two = v => [v[0], v[1], 0], near = (a, b) => gap(two(C), two(a), two(b)), turn = [];
  for (const f of fingersOf) {
    let at = flat(f.at), sum = 0; f.l.forEach((s, i) => {
      const v = flat(s.to), go = a => [at[0] + v[0] * Math.cos(sum + a) - v[1] * Math.sin(sum + a), at[1] + v[0] * Math.sin(sum + a) + v[1] * Math.cos(sum + a)];
      const free = a => { const e = go(a); return near(at, e) >= r + s.r * .96 && !(i && e[0] < kF && e[1] < top + s.r * .8); }, most = [1.6, 1.95, 1.35][i]; let a = -.25; while (a < .9 && !free(a)) a += .02; if (a >= .9) a = i ? .1 : 0; else while (a < most && free(a + .02)) a += .02;
      turn.push([s.b, a]); at = go(a); sum += a; s.a0 = at;
    });
  }
  // the thumb comes round from the other side and lays its pad on the handle, just above her first finger
  const thumb = []; if (T.length === 3) {
    const seg = T.map((j, i) => { const to = T[i + 1] ? sub(T[i + 1].at, j.at) : sub(j.at, T[i - 1].at).map(x => x * .8), m = thick(T, i, to); return { to: T[i + 1] ? to : unit(to).map(x => x * Math.max(len(to) * .5, m.end - m.r)), r: Math.min(m.r, .012 * k) }; });
    const mid3 = add(add(F.map(x => x * cF), P, cP), A, cA), aI = dot(knuckle[0], A), end = add(add(mid3, A, aI - cA + fingersOf[0].l[0].r * .6 + seg[2].r * .4), add(F.map(x => -x * .5), P, .866), r + seg[2].r);
    const hinge = i => unit(cross(seg[i].to, sub(add(mid3, A, aI - cA), T[i].at))), h1 = hinge(1), h2 = hinge(2), axis = v => len(add(sub(v, mid3), A, -dot(sub(v, mid3), A)));
    const pose = x => { const w = len(x.slice(0, 3)), n = w > 1e-6 ? x.slice(0, 3).map(v => v / w) : A, R = v => spin(v, n, w), a = T[0].at, b = add(a, R(seg[0].to)), c = add(b, R(spin(seg[1].to, h1, x[3]))), d = add(c, R(spin(spin(seg[2].to, h2, x[4]), h1, x[3]))); return [a, b, c, d]; };
    const cost = x => { const p = pose(x); let e = 0; for (let i = 1; i < 3; i++) for (const t of [.25, .5, .75, 1]) { const q = add(p[i], sub(p[i + 1], p[i]), t), miss = r + seg[i].r * .96 - axis(q); if (miss > 0) e += miss * miss * 60; const under = dot(q, A) - aI; if (under < seg[i].r * .3) e += (seg[i].r * .3 - under) ** 2 * 4; } e += len(sub(p[3], end)) ** 2 * 6; const u = k * k * 1e-4; e += u * (x[0] ** 2 + x[1] ** 2 + x[2] ** 2) * .5 + u * (x[3] ** 2 + x[4] ** 2) * .25; for (const v of [x[3], x[4]]) e += u * 60 * (Math.max(0, -v) + Math.max(0, v - 1.1)) ** 2; e += u * 40 * Math.max(0, len(x.slice(0, 3)) - .95) ** 2; return e; };
    let x = [0, 0, 0, .3, .3], best = cost(x), step = .3; while (step > .004) { let won = false; for (let i = 0; i < 5; i++) for (const s of [step, -step]) { const y = x.slice(); y[i] += s; const c = cost(y); if (c < best) { best = c; x = y; won = true; } } if (!won) step *= .55; }
    const w = len(x.slice(0, 3)); thumb.push([T[0].b, w > 1e-6 ? x.slice(0, 3).map(v => v / w) : A, w], [T[1].b, h1, x[3]], [T[2].b, h2, x[4]]);
  }
  return { F, A, P, at: [cF, cP, cA], turns: [...turn.map(([b, a]) => [b, bend, a]), ...thumb] };
}

// Where her lips are, in the head bone's own space, read from the shape her mouth takes when she says "ah". Null when she has no such shape.
export function lips(avatar, head, S) {
  const V3 = avatar.camera.position.constructor, ex = avatar.vrm.expressionManager?.getExpression?.('aa'), binds = ex?._binds || ex?.binds || []; const pts = [], q = new V3(); let most = 0; if (!binds.length) return null;
  avatar.vrm.humanoid.update?.(); avatar.vrm.scene.updateMatrixWorld(true); head.updateWorldMatrix(true, false); const inv = head.matrixWorld.clone().invert();
  for (const b of binds) for (const o of b.primitives || []) { const m = o.geometry?.morphAttributes?.position?.[b.index], p = o.geometry?.attributes?.position; if (!m || !p) continue; for (let i = 0; i < p.count; i++) { let d = Math.hypot(m.getX(i), m.getY(i), m.getZ(i)); if (!o.geometry.morphTargetsRelative) d = Math.hypot(m.getX(i) - p.getX(i), m.getY(i) - p.getY(i), m.getZ(i) - p.getZ(i)); d *= b.weight ?? 1; if (d > 1e-5) { most = Math.max(most, d); pts.push([o, i, d]); } } }
  const front = [], ys = []; for (const [o, i, d] of pts) { if (d < most * .3) continue; q.fromBufferAttribute(o.geometry.attributes.position, i); const put = o.isSkinnedMesh && (o.applyBoneTransform || o.boneTransform); if (put) put.call(o, i, q); q.applyMatrix4(o.matrixWorld).applyMatrix4(inv); ys.push(q.y); front.push(q.z * S); }
  if (ys.length < 6) return null; const z = pick(front, .92), y = pick(ys, .6); return y > -.09 && y < .14 && z > .02 && z < .25 ? new V3(0, y, z * S) : null;
}
