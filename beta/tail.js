// V6.70.0 Fox Tail : one tail for every character. Wardrobe, Accessories, Tail.
//
// V6.70.2: several tails to choose from, Sam uploads and adjusts them himself. Where it goes, how big it is and
// which way it points is worked out from the tail and from her (tail-fit.js). Which one is chosen counts for all characters; who wears it is kept for each.
// - The tail is not a part of her model. It lies beside it in the scene and takes the place of her hips bone right before each picture, after every other
//   movement: dances, gestures, body physics. So nothing else (wardrobe list, cloth cover, body studio, unloading her) ever meets it.
// - Whatever bones it came with are dropped. It gets eight of its own, so it swings the same way whether its maker gave it bones or not. All of its pieces share them.
// - It swings by a spring toward its hanging shape (ARCH in tail-fit.js), stiff at the root and loose at the tip, so the tip comes late and swings past.
// - V6.70.1 Alive: it also has a life of its own, like a tail in a drawn film: a slow wave that runs from the root to the tip in a flat figure of eight, never
//   twice quite the same (three slow rhythms that don't fit together). The more she moves, the less of that, and the spring takes over.
// - It hangs: near the root its shape belongs to her hips, toward the tip more and more to the ground (`hang`). So when she bends over, it falls.
// - Cost: about 8 points of arithmetic a picture, nothing at all while she doesn't wear it.
import { read, write } from './keep.js?v=61205';
import { records } from './storage.js?v=535';
import './free-cam.js?v=6362';   // V6.70.7: the camera that goes round her. Only Text to Animation (developer mode) brought it along, so for everybody else she never turned
import { readTail, measureHips, sizeFor, frames, ARCH, JOINTS, CREASE } from './tail-fit.js?v=6708';

const calm = matchMedia('(prefers-reduced-motion: reduce)'), MAX = 250000;
let dev = false, tail = null, reading = null, worn = null, note = '', busy = false, turn = 0;
const who = () => window.__betaChar?.(), isOn = () => read('cmp_tail_' + who(), false) === true, kit = () => other || window.__tailKit; let other = null;

// ---------- the library (V6.70.2): beta/tails/tails.json, [{ id, name, file, move, fit: { x, y, z, s }, t }], with the model files beside it. Sam uploads, names and
// adjusts a tail on his phone and sends it into the app himself (save). One adjustment counts for every character: x, y, z in parts of her hip width, s times the usual size.
// m: with which way of measuring she was adjusted (CREASE in tail-fit.js). A height saved against an older one corrected a spot that isn't used any more: it counts as 0.
// move: false is a stiff tail: it keeps the shape it was made in, no bending, no swinging. What is only on this phone lies in cmp_tails and the record acc:tail:<id>; the newer (t) counts
const num = (v, d, a, b) => Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d, MINE = 'cmp_tails', PICK = 'cmp_tailpick';
const clean = a => (Array.isArray(a) ? a : []).filter(t => /^[\w-]{1,40}$/.test(t?.id) && /^[\w-]+\.\w{2,4}$/.test(t.file)).map(t => ({ id: t.id, name: String(t.name || 'Tail').slice(0, 24), file: t.file, move: t.move !== false, set: t.set === true, m: +t.m || 0, adult: t.adult === true || t.id === 'tmyedfztd' || /plug|anal|butt|nsfw|18\+/i.test(t.name || ''), ...(/^[\w-]+\.\w{3,4}$/.test(t.thumb) ? { thumb: t.thumb } : {}), fit: { x: num(t.fit?.x, 0, -.6, .6), y: +t.m >= CREASE ? num(t.fit?.y, 0, -.6, .6) : 0, z: num(t.fit?.z, 0, -.6, .6), s: num(t.fit?.s ?? 1, 1, .2, 2.5), rx: num(t.fit?.rx ?? 0, 0, -180, 180), ry: num(t.fit?.ry ?? 0, 0, -180, 180), rz: num(t.fit?.rz ?? 0, 0, -180, 180) }, t: +t.t || 0 }));
let app = [], loading = null; const mine = () => clean(read(MINE, [])), keep = t => { const m = mine(), i = m.findIndex(x => x.id === t.id); i < 0 ? m.push(t) : m[i] = t; return write(MINE, m); };
const inApp = t => app.some(x => x.id === t.id && x.t >= t.t);
const GONE = 'cmp_tails_gone', gone = () => { const g = read(GONE, []); return Array.isArray(g) ? g : []; };   // deleted here; the website is a minute or two behind
function list() { const m = mine(), g = gone(); return [...app.filter(a => !g.includes(a.id)).map(a => { const b = m.find(x => x.id === a.id); return b && b.t > a.t ? b : a; }), ...m.filter(x => !app.some(a => a.id === x.id))]; }
// V6.70.3: the place of every tail is what is measured on her plus Sam's adjustment. A tail he hasn't adjusted itself (set) uses the newest one he saved
function rule(l) {
  const t = l.filter(x => x.set).sort((a, b) => b.t - a.t)[0]; if (t) return t.fit; let ids = [who()]; try { ids.push(...window.__castDoor.all().map(c => c.id)); } catch { }
  return ids.map(i => read('cmp_tailfit_' + i, null)).find(f => f && (f.x || f.y || f.z)) || null;   // or what he saved with the first tool (V6.70.1), which was kept for one character
}
// What can be chosen for the one on stage. Everybody: the tails in the app. Sam in developer mode: also those only on his phone. 18+ tails only with a character marked 18+, never Shibu, as everywhere
const shown = () => { const ok = window.__betaAdult?.() === true; return list().filter(t => (dev || app.some(a => a.id === t.id)) && (ok || !t.adult)); };
const current = () => { const l = shown(), id = read('cmp_tailpick_' + who(), null) ?? read(PICK, ''), c = id ? l.find(t => t.id === id) || null : l[0] || null, f = c && !c.set && rule(list()); return f ? { ...c, fit: { ...c.fit, x: f.x || 0, y: f.y || 0, z: f.z || 0 } } : c; };
const load = () => loading ||= (async () => {
  try { const q = await fetch(new URL('./tails/tails.json', import.meta.url), { cache: 'no-cache' }); if (q.ok) app = clean(await q.json()); } catch (e) { console.warn('tails', e); }
  try {   // the one tail from before the library moves in, with the place Sam gave it
    const old = await records('readonly', s => s.get('acc:tail')); if (old?.blob) { await add(old.blob, old.name); await records('readwrite', s => s.delete('acc:tail')); }
  } catch (e) { console.warn('tails', e); }
})();
async function add(blob, name = 'Tail') {
  const id = 't' + Date.now().toString(36), ext = (/\.(vrm|glb|fbx|pmx|zip|7z|rar)$/i.exec(name)?.[1] || 'glb').toLowerCase(), t = clean([{ id, name: name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' ').trim(), file: id + '.' + ext, t: Date.now() }])[0];
  await records('readwrite', s => s.put({ blob }, 'acc:tail:' + id)); if (write(MINE, [...mine(), t]) === false) throw Error('full'); return t;
}
async function model(t) {
  const own = await records('readonly', s => s.get('acc:tail:' + t.id)).catch(() => null); if (own?.blob) return own.blob;
  const q = await fetch(new URL('./tails/' + t.file, import.meta.url)); if (!q.ok) throw Object.assign(Error('tail ' + q.status), { say: 'This tail could not be loaded. Try again in a minute.' }); return q.blob();
}

// ---------- the model file -> one tail, root at 0, length 1, pointing backwards
async function make(blob) {
  const K = kit(), a = window.__av, src = await K.load(blob); let ok = false;
  try {
    if (src.userData.person) throw Object.assign(Error('person'), { say: 'That file is a whole character. Choose only a tail.' });
    src.updateMatrixWorld(true); const parts = [], v = new K.V3(), w = new K.V3(), n3 = new K.M4(); let points = 0, faces = 0, first = null, skinned = [];
    src.traverse(m => { if (!m.isMesh || !m.geometry?.attributes.position || !m.visible) return; parts.push(m); points += m.geometry.attributes.position.count; faces += m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count; if (m.isSkinnedMesh) skinned.push(m); });
    if (!parts.length) throw Object.assign(Error('empty'), { say: 'There is no model in that file.' });
    if (faces / 3 > MAX) throw Object.assign(Error('heavy'), { say: 'That model is too heavy for a phone. Choose a lighter one.' });
    for (const m of skinned) for (const b of m.skeleton.bones) if (!b.parent || !m.skeleton.bones.includes(b.parent)) { first ||= b.getWorldPosition(new K.V3()).toArray(); }
    const P = new Float32Array(points * 3), N = new Float32Array(points * 3), I = new Uint32Array(faces); let o = 0, x = 0;
    for (const m of parts) {
      const g = m.geometry, A = g.attributes, c = A.position.count, back = m.matrixWorld.determinant() < 0; m.userData.from = o; n3.copy(m.matrixWorld).invert().transpose();
      for (let i = 0; i < c; i++) {
        v.fromBufferAttribute(A.position, i); if (A.normal) w.fromBufferAttribute(A.normal, i);
        if (m.isSkinnedMesh) { const p = v.clone(); m.applyBoneTransform(i, v); if (A.normal) { w.multiplyScalar(.001).add(p); m.applyBoneTransform(i, w); w.sub(v); } }
        v.applyMatrix4(m.matrixWorld).toArray(P, (o + i) * 3); if (A.normal) { const e = n3.elements, { x: p, y: q, z: r } = w; w.set(e[0] * p + e[4] * q + e[8] * r, e[1] * p + e[5] * q + e[9] * r, e[2] * p + e[6] * q + e[10] * r).normalize().toArray(N, (o + i) * 3); }
      }
      const q = g.index ? g.index.count : c, get = g.index ? i => g.index.getX(i) : i => i; m.userData.tri = [x, q];
      for (let i = 0; i + 2 < q; i += 3) { I[x + i] = o + get(i); I[x + i + 1] = o + get(i + (back ? 2 : 1)); I[x + i + 2] = o + get(i + (back ? 1 : 2)); }
      o += c; x += q;
    }
    await new Promise(r => setTimeout(r)); const fit = readTail(P, I, first), M = fit.turn, s = fit.scale, r = fit.root;
    const spin = (F, i, k, d) => { const p = F[i] - d[0], q = F[i + 1] - d[1], t = F[i + 2] - d[2]; for (let j = 0; j < 3; j++) F[i + j] = (M[j][0] * p + M[j][1] * q + M[j][2] * t) * k; };
    for (let i = 0; i < points * 3; i += 3) { spin(P, i, s, r); spin(N, i, 1, [0, 0, 0]); }
    // each point hangs on the three nearest of the eight bones, in a soft curve (a quadratic spline), so a strong bend shows no creases
    const SI = new Uint16Array(points * 4), SW = new Float32Array(points * 4), end = JOINTS - 1;
    for (let i = 0; i < points; i++) { const u = fit.along[i] * JOINTS, j = Math.min(end, Math.floor(u)), f = u - j; SI.set([Math.max(0, j - 1), j, Math.min(end, j + 1), 0], i * 4); SW.set([.5 * (1 - f) ** 2, .75 - (f - .5) ** 2, .5 * f * f, 0], i * 4); }
    const box = new K.Group(), bones = Array.from({ length: JOINTS }, () => { const b = new K.Bone(); b.matrixAutoUpdate = false; box.add(b); return b; }), inv = bones.map((b, j) => new K.M4().makeTranslation(-fit.line[j][0], -fit.line[j][1], -fit.line[j][2])), rig = new K.Skeleton(bones, inv);
    for (const m of parts) {
      const g = new K.Geo(), A = m.geometry.attributes, c = A.position.count, f = m.userData.from, [t0, tn] = m.userData.tri, cut = (F, k) => F.slice(f * k, (f + c) * k);
      for (const k of ['uv', 'uv1', 'uv2', 'color']) if (A[k]) g.setAttribute(k, A[k]);
      for (const [k, F, size] of [['position', P, 3], ['normal', N, 3], ['skinIndex', SI, 4], ['skinWeight', SW, 4]]) g.setAttribute(k, new K.Attr(cut(F, size), size));
      const X = I.slice(t0, t0 + tn); for (let i = 0; i < X.length; i++) X[i] -= f; g.setIndex(new K.Attr(X, 1)); for (const q of m.geometry.groups) g.addGroup(q.start, q.count, q.materialIndex); if (!A.normal) g.computeVertexNormals();
      const y = new K.Skin(g, m.material); y.frustumCulled = false; y.castShadow = true; y.receiveShadow = !!a.realistic; y.bind(rig, new K.M4()); y.matrixAutoUpdate = false; box.add(y); m.geometry.dispose();
    }
    ok = true; return { box, bones, rig, line: fit.line, drawn: frames(fit.line.flat(), new Float64Array(JOINTS * 9)), part: fit.line.slice(1).map((p, j) => Math.hypot(...p.map((v, k) => v - fit.line[j][k]))), girth: fit.girth, sure: fit.vote };
  } finally { if (!ok) K.drop(src); }
}
function forget() { turn++; takeOff(true); const t = tail; tail = reading = null; if (t) { t.rig.dispose(); kit().drop(t.box); } }
function ready() {
  if (tail) return Promise.resolve(tail); if (reading) return reading; const mine = turn, c = current(); if (!c) return Promise.resolve(null);
  const p = reading = model(c).then(make).then(async t => { if (mine !== turn) { if (t) kit().drop(t.box); return null; } const a = window.__av; if (t) await Promise.race([a.renderer.compileAsync?.(t.box, a.camera, a.scene), new Promise(r => setTimeout(r, 1500))]).catch(() => { }); if (mine !== turn) { if (t) kit().drop(t.box); return null; } if (t) t.id = c.id; return tail = t; }).finally(() => { if (reading === p) reading = null; });
  return p;
}

// ---------- her hips. Everything is read at rest, straight from the model (bind pose), so it makes no difference what she is doing at the moment
const HELP = /butt|glute|hip|pelvis|thigh|shiri|尻/i, CLOTH = /skirt|coat|hair|tail|sec_.*(skirt|coat)|ribbon|bow|strap/i;
function fitTo(a) {
  const K = kit(), v = a.vrm, h = v.humanoid, raw = n => h.getRawBoneNode(n), hips = raw('hips'); if (!hips) return null; v.scene.updateMatrixWorld(true);
  const N = h._normalizedHumanBones, pw = N?._parentWorldRotations?.hips, br = N?._boneRotations?.hips, q = new K.Quat();
  if (pw && br) q.copy(pw).multiply(br).invert(); else q.copy(hips.getWorldQuaternion(new K.Quat())).invert().multiply(h.getNormalizedBoneNode('hips').getWorldQuaternion(new K.Quat()));
  const S = a.S < 0 ? -1 : 1, X = new K.V3(S, 0, 0).applyQuaternion(q), Y = new K.V3(0, 1, 0).applyQuaternion(q), Z = new K.V3(0, 0, S).applyQuaternion(q);
  const unit = hips.getWorldScale(new K.V3()).x || 1, home = hips.matrixWorld.clone().invert(), p = new K.V3(), m = new K.M4(), see = u => [u.dot(X) * unit, u.dot(Y) * unit, u.dot(Z) * unit];
  const joint = n => { const b = raw(n); return b && see(b.getWorldPosition(p).applyMatrix4(home)); }, legs = [joint('leftUpperLeg'), joint('rightUpperLeg')]; if (!legs[0] || !legs[1]) return null;
  const spine = joint('spine') || [0, legs[0][1] + Math.abs(legs[0][0] - legs[1][0]), 0], mine = new Set(['hips', 'spine', 'leftUpperLeg', 'rightUpperLeg'].map(raw)), rest = new Set(Object.values(h.humanBones).map(b => b?.node).filter(b => b && !mine.has(b)));
  const reach = Math.max(.05, Math.abs(legs[0][0] - legs[1][0])) * 1.2, low = (legs[0][1] + legs[1][1]) / 2 - reach, high = Math.max(spine[1], legs[0][1]) + reach, T = [], stamp = [];
  // the pieces of her that count, and by what they are known again: how many points, samples of where they lie (Body Studio moves them), which pieces she wears
  const pieces = []; let sum = 17; const mix = n => { sum = (Math.imul(sum, 31) + Math.round(n)) | 0; };
  v.scene.traverse(o => {
    if (!o.isSkinnedMesh || !o.skeleton) return; for (let b = o; b; b = b.parent) if (!b.visible) return; if ([].concat(o.material).every(m => m?.visible === false)) return; const k = o.skeleton.bones.indexOf(hips), A = o.geometry.attributes; if (k < 0 || !A.skinIndex || !A.skinWeight) return;
    pieces.push([o, k]); stamp.push(A.position.data || A.position); const c = A.position.count; mix(c); for (let i = 0; i < 96; i++) { const j = Math.floor(i * c / 96); mix(A.position.getX(j) * 1e5); mix(A.position.getY(j) * 1e5); mix(A.position.getZ(j) * 1e5); }
  });
  for (const p of [...legs, spine]) for (const q of p) mix(q * 1e4); const sig = CREASE + ':' + sum, file = 'cmp_tailhips_' + who(), kept = read(file, null); let M = kept?.sig === sig ? { ...kept.hip, at: [...kept.hip.at] } : null;
  if (!M) for (const [o, at] of pieces) {
    const g = o.geometry, A = g.attributes, c = A.position.count;
    const good = o.skeleton.bones.map(b => { if (mine.has(b)) return true; if (rest.has(b) || CLOTH.test(b.name)) return false; return HELP.test(b.name); }); m.multiplyMatrices(o.skeleton.boneInverses[at], o.bindMatrix);
    const P = new Float32Array(c * 3), yes = new Uint8Array(c); let any = false;
    for (let i = 0; i < c; i++) {
      const t = see(p.fromBufferAttribute(A.position, i).applyMatrix4(m)); if (t[1] < low || t[1] > high) continue; let w = 0, b = 0; for (let j = 0; j < 4; j++) { const k = A.skinWeight.getComponent(i, j); if (k > w) { w = k; b = A.skinIndex.getComponent(i, j); } }
      if (good[b]) { yes[i] = 1; any = true; P.set(t, i * 3); }
    }
    if (!any) continue; const X = g.index, e = X ? X.count : c; for (let i = 0; i + 2 < e; i += 3) { const r = X ? X.getX(i) : i, s = X ? X.getX(i + 1) : i + 1, t = X ? X.getX(i + 2) : i + 2; if (yes[r] && yes[s] && yes[t]) for (const k of [r, s, t]) T.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); }
  }
  if (!M) { M = measureHips(T, legs, spine); if (!other) write(file, { sig, hip: { ...M, at: [...M.at] } }); }   // kept for this character; the pool table only reads it
  const height = Math.max(.1, a.hipsWorldH || M.width * 3), size = sizeFor(M.width, height, tail.girth), at = M.at; at[2] += .05 * M.width;   // its root sits a little inside her, so no gap shows
  const place = new K.M4(), base = { X, Y, Z, unit, at, legs, spine }; settle(place, base, M.width);
  return { hips, place, base, size, hip: M, height, stamp, seen: stamp.map(s => s.version) };
}

// Moved by hand (`adjust` below): right, up and out, in parts of her hip width, so the same numbers mean the same on every body
let trial = null; const ZERO = { x: 0, y: 0, z: 0, s: 1, rx: 0, ry: 0, rz: 0 }, trimOf = () => { const t = read('cmp_tailtrim_' + who(), null); return { x: num(t?.x, 0, -TRIM, TRIM), y: num(t?.y, 0, -TRIM, TRIM), z: num(t?.z, 0, -TRIM, TRIM) }; };
// On top of that a small trim for one character alone ("Only her"): at most TRIM of her hip width. What is saved into the app counts for everybody and never holds a trim
const TRIM = .15, sumUp = (f, t) => ({ ...f, x: f.x + t.x, y: f.y + t.y, z: f.z + t.z }), moved = () => trial || sumUp(current()?.fit || ZERO, trimOf());
function apply() { if (!worn) return; settle(worn.place, worn.base, worn.hip.width); worn.size = worn.auto * (moved().s || 1); worn.move = (trial || current())?.move !== false; worn.twist = (moved().rz || 0) * Math.PI / 180; }
function settle(place, b, width) {
  const K = kit(), m = moved(), one = 1 / b.unit, [x, y, z] = [b.at[0] - m.x * width, b.at[1] + m.y * width, b.at[2] - m.z * width].map(v => v * one);
  // turned round its root, in degrees: ry to the side, rx up and down, rz round itself. A tail that hangs is twisted bone by bone (place), a stiff one as a whole
  const rad = Math.PI / 180, stiff = (trial || current())?.move === false; place.makeBasis(b.X, b.Y, b.Z); for (const [f, v] of [['makeRotationY', m.ry], ['makeRotationX', m.rx], ['makeRotationZ', stiff ? m.rz : 0]]) if (v) place.multiply(new K.M4()[f](v * rad)); place.setPosition(b.X.clone().multiplyScalar(x).addScaledVector(b.Y, y).addScaledVector(b.Z, z)); place.scale(new K.V3(one, one, one));
}

// ---------- on and off
const seat = (a, f, n = JOINTS + 1) => ({ a, vrm: a.vrm, ...f, auto: f.size, move: true, grow: calm.matches ? 1 : 0, out: false, last: 0, x: new Float64Array(n * 3), old: new Float64Array(n * 3), goal: new Float64Array(n * 3), was: new Float64Array(n * 3), fresh: true, clock: 0, busy: 0, look: 0, rest: 0 });
function putOn(a) {
  takeOff(true); const f = fitTo(a); if (!f) return false; worn = seat(a, f);
  apply(); const box = tail.box; box.matrixAutoUpdate = false; if (!box.__own) { box.__own = box.updateMatrixWorld; box.updateMatrixWorld = function () { try { place(); } catch (e) { if (worn) { console.warn('tail', e); worn.vrm = null; box.visible = false; } } box.__own.call(box, true); }; }
  box.visible = true; a.scene.add(box); return true;   // after her in the scene, so her bones are already where they belong
}
function takeOff(now) {
  if (!worn) return; if (!now || worn.vrm !== window.__av?.vrm) closeTool(); if (!now && !calm.matches) { worn.out = true; return; } const w = worn; worn = null; if (tail) { tail.box.removeFromParent(); tail.box.visible = false; } w.vrm = null;
}
// Right before a picture. It may be asked several times for one (shadow, photo): the swing goes on only when time has passed
function place() {
  const w = worn; if (!w) return; const box = tail.box, a = w.a; if (a.vrm !== w.vrm) { box.visible = false; return; }
  const now = performance.now(), dt = w.last ? (now - w.last) / 1000 : 0;
  if (dt > .004 || !w.last) {
    w.last = now; if (w.out) { w.grow -= dt / .18; if (w.grow <= 0) { box.visible = false; w.grow = 0; queueMicrotask(() => worn === w && takeOff(true)); } } else if (w.grow < 1) w.grow = Math.min(1, w.grow + Math.min(dt, .05) / .42);
  }
  const g = w.grow, e = w.out ? g * g : 1 + 2.1 * (g - 1) ** 3 + 1.1 * (g - 1) ** 2, size = Math.max(1e-4, w.size * e), B = box.matrix.multiplyMatrices(w.hips.matrixWorld, w.place).elements;
  const n = JOINTS + 1, { x, old, goal, was } = w;
  if (!w.move) {   // stiff: just as it was made
    for (let j = 0; j < JOINTS; j++) { const E = tail.bones[j].matrix.elements, p = tail.line[j]; E.fill(0); E[0] = E[5] = E[10] = size; E[15] = 1; E[12] = p[0] * size; E[13] = p[1] * size; E[14] = p[2] * size; } w.fresh = true; return;
  }
  if (dt > .004 || w.fresh) {
    w.clock += Math.min(dt, .1); const t = w.clock, sway = calm.matches ? 0 : (.15 + .035 * Math.sin(t * .37) + .02 * Math.sin(t * .83 + 1)) * (1 - .65 * w.busy);
// her back as seen from above: that way it hangs over. The shorter that is (she bends over or lies), the more it simply falls
    const hx = -B[8], hz = -B[10]; let qx = B[12], qy = B[13], qz = B[14];
    for (let j = 0; j < n; j++) {
      const u = j / JOINTS, s = sway * u ** 1.5, p = t * 1.75 + .5 * Math.sin(t * .29) - u * 2.5, side = s * (Math.sin(p) + .18 * u * Math.sin(p * 1.62 + 2)) * size, up = .3 * s * Math.sin(2 * p + .6) * size;
      if (j) { const c = Math.cos(ARCH[j - 1]), d = Math.sin(ARCH[j - 1]), h = .9 * ((j - .5) / JOINTS) ** .8, k = 1 - h; let dx = (B[4] * d - B[8] * c) * k + hx * c * h, dy = (B[5] * d - B[9] * c) * k + d * h, dz = (B[6] * d - B[10] * c) * k + hz * c * h; const l = tail.part[j - 1] * size / (Math.hypot(dx, dy, dz) || 1); qx += dx * l; qy += dy * l; qz += dz * l; }
      goal[j * 3] = qx + B[0] * side + B[4] * up; goal[j * 3 + 1] = qy + B[1] * side + B[5] * up; goal[j * 3 + 2] = qz + B[2] * side + B[6] * up;
    }
    const jump = Math.hypot(goal[0] - was[0], goal[1] - was[1], goal[2] - was[2]); if (w.fresh || dt > .25 || jump > w.size * .9) { x.set(goal); old.set(goal); was.set(goal); w.fresh = false; w.rest = 0; }
    else if (dt > 0) { const k = JOINTS * 3, go = Math.hypot(goal[k] - was[k], goal[k + 1] - was[k + 1], goal[k + 2] - was[k + 2]) / dt / w.size; w.busy += (Math.min(1, Math.max(0, go - .35) / 1.6) - w.busy) * Math.min(1, dt * 2.5); }   // how much she moves, 0 to 1
    w.rest = Math.min(w.rest + dt, .05); const steps = Math.floor(w.rest * 60 + .25), floor = w.vrm.scene.matrixWorld.elements[13] + tail.girth * w.size * .3;
    for (let s = 1; s <= steps; s++) swing(w, s / steps, size, floor, B); if (steps) { w.rest = Math.max(0, w.rest - steps / 60); was.set(goal); }
    if (now - w.look > 1000) { w.look = now; const v = w.stamp.map(s => s.version); if (v.some((k, i) => k !== w.seen[i])) { if (w.soon?.every((k, i) => k === v[i])) queueMicrotask(() => { if (worn === w && !w.out) { const grow = w.grow; putOn(a) && (worn.grow = grow); } }); w.soon = v; } }   // Body Studio changed her: measured anew, once she is finished
  }
  // the eight bones: each turns from the way it was drawn to the way it hangs now, seen from her hips
  const ox = B[12], oy = B[13], oz = B[14]; for (let i = 0; i < n * 3; i += 3) for (let k = 0; k < 3; k++) seen[i + k] = B[k * 4] * (x[i] - ox) + B[k * 4 + 1] * (x[i + 1] - oy) + B[k * 4 + 2] * (x[i + 2] - oz);
  frames(seen, hung); const was0 = tail.drawn; if (w.twist) { const c = Math.cos(w.twist), d = Math.sin(w.twist); for (let o = 0; o < JOINTS * 9; o += 9) for (let k = o; k < o + 3; k++) { const p = hung[k], q = hung[k + 3]; hung[k] = p * c + q * d; hung[k + 3] = q * c - p * d; } }
  for (let j = 0; j < JOINTS; j++) {
    const E = tail.bones[j].matrix.elements, o = j * 9, i = j * 3;
    for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) E[c * 4 + k] = (hung[o + k] * was0[o + c] + hung[o + 3 + k] * was0[o + 3 + c] + hung[o + 6 + k] * was0[o + 6 + c]) * size;
    E[12] = seen[i]; E[13] = seen[i + 1]; E[14] = seen[i + 2];
  }
}
const seen = new Float64Array((JOINTS + 1) * 3), hung = new Float64Array(JOINTS * 9);
function swing(w, part, size, floor, B) {
  const { x, old, goal, was } = w; let lx = 0, ly = 0, lz = 0;   // how far the piece before is from its place: the next one follows it, so a movement runs down the tail
  for (let j = 0; j <= JOINTS; j++) {
    const i = j * 3, u = j / JOINTS; let gx = was[i] + (goal[i] - was[i]) * part, gy = was[i + 1] + (goal[i + 1] - was[i + 1]) * part, gz = was[i + 2] + (goal[i + 2] - was[i + 2]) * part;
    if (!j) { x[0] = gx; x[1] = gy; x[2] = gz; continue; } gx += lx * .6; gy += ly * .6; gz += lz * .6;
    const pull = .27 - .247 * Math.sqrt(u), vx = (x[i] - old[i]) * .93, vy = (x[i + 1] - old[i + 1]) * .93, vz = (x[i + 2] - old[i + 2]) * .93; old[i] = x[i]; old[i + 1] = x[i + 1]; old[i + 2] = x[i + 2];
    let nx = x[i] + vx, ny = x[i + 1] + vy, nz = x[i + 2] + vz; nx += (gx - nx) * pull; ny += (gy - ny) * pull; nz += (gz - nz) * pull;
    let dx = nx - gx, dy = ny - gy, dz = nz - gz; const d = Math.hypot(dx, dy, dz), most = .6 * u * size; if (d > most) { nx = gx + dx * most / d; ny = gy + dy * most / d; nz = gz + dz * most / d; }   // never farther from its shape than this
    const b = -(B[8] * (nx - B[12]) + B[9] * (ny - B[13]) + B[10] * (nz - B[14])), least = Math.min(.3, u) * size * .5; if (b < least) { nx -= B[8] * (least - b); ny -= B[9] * (least - b); nz -= B[10] * (least - b); }   // never forward into her
    if (ny < floor) ny = floor;
    const r = tail.part[j - 1] * size; dx = nx - x[i - 3]; dy = ny - x[i - 2]; dz = nz - x[i - 1]; const l = Math.hypot(dx, dy, dz) || 1; x[i] = x[i - 3] + dx * r / l; x[i + 1] = x[i - 2] + dy * r / l; x[i + 2] = x[i - 1] + dz * r / l;   // it doesn't stretch
    lx = x[i] - gx + lx * .6; ly = x[i + 1] - gy + ly * .6; lz = x[i + 2] - gz + lz * .6;
  }
}

// V6.70.3: the same tail on her at the pool table. That is a page of its own with its own 3D engine (K: its building blocks), so the pieces are made anew there; the
// measuring and the movement are the ones above, for a moment working on that tail instead of this one
function guest(K, a) {
  if (!tail) return null; const box = new K.Group(), bones = Array.from({ length: JOINTS }, () => { const b = new K.Bone(); b.matrixAutoUpdate = false; box.add(b); return b; });
  const rig = new K.Skeleton(bones, tail.line.slice(0, JOINTS).map(p => new K.M4().makeTranslation(-p[0], -p[1], -p[2]))), paint = new Map(), look = m => { if (!paint.has(m)) paint.set(m, K.paint(m)); return paint.get(m); };
  const copy = q => { if (!q.isInterleavedBufferAttribute) return new K.Attr(K.own(q.array), q.itemSize, q.normalized); const F = K.own(new Float32Array(q.count * q.itemSize)); for (let i = 0; i < q.count; i++) for (let k = 0; k < q.itemSize; k++) F[i * q.itemSize + k] = q.getComponent(i, k); return new K.Attr(F, q.itemSize); };
  for (const m of tail.box.children) {
    if (!m.isSkinnedMesh) continue; const g = new K.Geo(); for (const [k, q] of Object.entries(m.geometry.attributes)) g.setAttribute(k, copy(q)); g.setIndex(copy(m.geometry.index)); for (const q of m.geometry.groups) g.addGroup(q.start, q.count, q.materialIndex);
    const y = new K.Skin(g, Array.isArray(m.material) ? m.material.map(look) : look(m.material)); y.frustumCulled = false; y.castShadow = true; y.bind(rig, new K.M4()); y.matrixAutoUpdate = false; box.add(y);
  }
  const t = { ...tail, box, bones, rig }; let w = null; const as = f => { const was = [tail, worn, other]; tail = t; worn = w; other = K; try { return f(); } finally { w = worn; [tail, worn, other] = was; } };
  if (!as(() => { const f = fitTo(a); if (!f) return false; worn = { ...seat(a, f), grow: 1 }; apply(); return true; })) return null;
  box.matrixAutoUpdate = false; const own = box.updateMatrixWorld; box.updateMatrixWorld = function () { try { as(place); } catch (e) { console.warn('tail at the table', e); box.visible = false; } own.call(box, true); }; return box;
}

// ---------- who is on stage, and does she wear it? Asked when somebody arrives, after a tap and when developer mode changes
const wrong = e => { console.warn('tail', e); return e.say || (e.friendly ? e.message : 'That file could not be read.'); };
async function sync() {
  const a = window.__av, v = a?.vrm; if (picking && !v) closePick(); if (!isOn()) { paint(); return takeOff(false); } await load(); if (a?.vrm !== v || !v || !kit()) return void takeOff(true); if (worn && worn.vrm !== v) takeOff(true); if (tail && tail.id !== current()?.id) forget();
  if (!isOn() || !current()) return takeOff(false); if (worn && !worn.out) return; if (worn) { worn.out = false; return; }
  try { const t = await ready(); if (t && tail === t && a.vrm === v && isOn() && !worn && !putOn(a)) note = 'Her hips could not be found in this model.'; } catch (e) { note = wrong(e); }
  paint();
}
async function wear(id, d = 1) { closeTool(); note = ''; write(PICK, id); write('cmp_tailpick_' + who(), id); write('cmp_tail_' + who(), true); forget(); paint(d); await sync(); }
async function choose(f) {
  if (!f || busy) return; busy = true; note = 'Reading the tail…'; paint(); const was = current()?.id || ''; let t = null;
  try { const test = await make(f); test.rig.dispose(); kit().drop(test.box); await load(); t = await add(f, f.name); note = ''; } catch (e) { note = wrong(e); }
  busy = false; if (t) await wear(t.id); else if (was) write(PICK, was); paint();
}

// ---------- choosing one (V6.70.5). The wardrobe has a single row, "Tail" and the name of hers. It opens the chooser: the wardrobe steps aside, she turns a
// little so her back is seen, the name stands at the top, and left and right go through the tails on her. "Take off" is none at all. In developer mode there is
// also Upload and Adjust. The engine redraws the wardrobe's list, so the row is put back each time
const CSS = `#tailrow{all:unset;box-sizing:border-box;width:100%;min-height:52px;display:flex;align-items:center;gap:10px;font-size:16px;color:var(--ink);border-bottom:1px solid rgba(127,127,127,.14);cursor:pointer;-webkit-tap-highlight-color:transparent}#tailrow[hidden]{display:none}#tailrow span{margin-left:auto;min-width:0;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tailrow svg{flex:none;width:18px;height:18px}#tailrow svg,#tailpick svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#tailrow:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
body.tailpick>button,body.tailpick :is(header,nav,#caption,#chips,.chips,#composer,#wardbtn,#gplay,#moodq){opacity:0!important;pointer-events:none!important}
#tailpick{position:fixed;inset:0;z-index:60;pointer-events:none;color:var(--ink);opacity:0;transition:opacity .35s ease}#tailpick.on{opacity:1}#tailpick[hidden],#tailpick [hidden]{display:none}
#tailpick .tpn{position:absolute;left:20px;right:20px;top:calc(env(safe-area-inset-top,0px) + 34px);text-align:center}#tailpick h2{margin:0;font-size:32px;line-height:1.15;font-weight:700;letter-spacing:-.02em;overflow-wrap:anywhere;text-shadow:0 2px 18px rgba(0,0,0,.35)}[data-tone=light] #tailpick h2{text-shadow:none}#tailpick h2.off{color:var(--dim)}#tailpick p{margin:6px 0 0;min-height:20px;font-size:14px;color:var(--dim)}
#tailpick .tpb{position:absolute;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);display:grid;justify-items:center;gap:10px}#tailpick .tpr{display:flex;align-items:center;height:50px;border-radius:25px;padding:0 3px;box-shadow:0 8px 30px rgba(0,0,0,.22)}
#tailpick :is(button,label){all:unset;box-sizing:border-box;position:relative;height:100%;display:grid;place-items:center;font-size:15px;line-height:1;font-weight:500;letter-spacing:-.005em;color:var(--ink);overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .25s,transform .35s cubic-bezier(.3,1.4,.5,1)}#tailpick.on :is(button,label){pointer-events:auto}#tailpick :is(button,label):active{opacity:.5;transform:scale(.96)}#tailpick button:focus-visible{outline:2px solid var(--ink);outline-offset:-4px;border-radius:25px}
#tailpick .tpa{width:50px}#tailpick .tpa svg{width:20px;height:20px;stroke-width:1.6}#tailpick .tpx{width:92px;color:var(--dim)}#tailpick .tpd{width:80px;font-weight:600;color:var(--fc,var(--ink))}#tailpick .tpx[disabled]{opacity:.35;pointer-events:none}#tailpick .tpd::before{content:"";position:absolute;left:0;top:17px;bottom:17px;width:1px;background:var(--rim)}
#tailpick .tpt{height:36px;border-radius:18px;padding:0 4px;box-shadow:none}#tailpick .tpt :is(button,label){padding:0 15px;font-size:13px;color:var(--dim)}#tailpick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;font-size:0}#tailpick.busy .tpb{opacity:.6}#tailpick.busy :is(button,label){pointer-events:none}`;
const LEFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>', RIGHT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
let row = null, head = null, picker = null, picking = false, named = '';
function build() {
  const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); head = document.createElement('h5'); head.textContent = 'Accessories'; row = document.createElement('button'); row.type = 'button'; row.id = 'tailrow'; row.innerHTML = 'Tail<span></span>' + RIGHT; row.addEventListener('click', pick);
  picker = document.createElement('div'); picker.id = 'tailpick'; picker.hidden = true;
  picker.innerHTML = `<div class="tpn" aria-live="polite"><h2></h2><p></p></div><div class="tpb"><div class="tpr tpt glass"><label>Upload<input type="file" aria-label="Upload a tail model"></label><button type="button" data-a="adjust">Adjust</button></div><div class="tpr glass"><button type="button" class="tpa" data-a="-1" aria-label="Previous tail">${LEFT}</button><button type="button" class="tpx" data-a="off">Take off</button><button type="button" class="tpd" data-a="done">Done</button><button type="button" class="tpa" data-a="1" aria-label="Next tail">${RIGHT}</button></div></div>`;
  picker.addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (!a || busy) return; note = ''; if (a === 'done') closePick(); else if (a === 'adjust') adjust(); else if (a === 'off') { write('cmp_tail_' + who(), false); sync(); paint(-1); } else step(+a); });
  picker.addEventListener('change', e => { const f = e.target.files?.[0]; choose(f); e.target.value = ''; }); document.body.append(picker);
}
function step(d) { const l = shown(); if (!l.length) return; const i = isOn() ? l.findIndex(t => t.id === current()?.id) : -1, n = i < 0 ? (d > 0 ? 0 : l.length - 1) : (i + d + l.length) % l.length; if (i !== n) wear(l[n].id, d); }
function paint(d = 0) {
  if (!row) return; const c = current(), l = shown(), on = !!c && isOn(), name = on ? c.name : 'No tail'; row.hidden = !l.length && !dev; if (head.isConnected) head.hidden = row.hidden; row.querySelector('span').textContent = on ? c.name : 'None';
  const h = picker.querySelector('h2'); if (named !== name) { named = name; h.textContent = name; if (picking && !calm.matches) h.animate([{ opacity: 0, transform: `translateX(${(d || 1) * 36}px)` }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.16,1,.3,1)' }); } h.classList.toggle('off', !on);
  picker.querySelector('p').textContent = note || (on && dev && !inApp(c) ? 'Only on this phone' : ''); picker.classList.toggle('busy', busy); picker.querySelector('.tpt').hidden = !dev; picker.querySelector('[data-a=adjust]').hidden = !on; picker.querySelector('.tpx').disabled = !on; for (const b of picker.querySelectorAll('.tpa')) b.style.visibility = l.length > 1 || l.length && !on ? '' : 'hidden';
}
async function mount() {
  const el = document.querySelector('#wardsheet .wlist'); if (!el) return; if (!el.__tail) { el.__tail = true; new MutationObserver(() => { if (!row?.isConnected) mount(); }).observe(el, { childList: true }); }
  if (!row) build(); await load(); if (row.isConnected) return paint();
  const has = [...el.querySelectorAll('h5')].find(h => h !== head && h.textContent === 'Accessories'); if (has) { head.remove(); has.after(row); } else el.prepend(head, row); paint();
}
// the camera glides round her (free-cam.js): yaw 180 is straight behind, far and up in hip heights. One finger still turns her, two zoom
function view(yaw, far, up, still) {
  window.__freeCam?.free(true); let tries = 0;
  (function go() { if (!still()) return; const a = window.__av, c = window.__freeCam?.state, b = a?.vrm?.humanoid.getRawBoneNode('hips'); if (!c || !b) { if (tries++ < 120) requestAnimationFrame(go); return; } const H = a.hipsWorldH || 1; let y = yaw * Math.PI / 180; y += Math.round((c.yaw - y) / 6.28319) * 6.28319; Object.assign(c.home, { yaw: y, pitch: .06, dist: H * far, px: 0, py: b.matrixWorld.elements[13] - c.y + H * up }); for (const k in c.home) c[k + '1'] = c.home[k]; })();
}
function pick() {
  if (picking) return; const sh = document.getElementById('wardsheet'), v = window.__av?.vrm; if (!v) return; picking = true; note = ''; const fc = sh && getComputedStyle(sh).getPropertyValue('--fc').trim(); if (fc) picker.style.setProperty('--fc', fc); if (sh && !sh.hidden) sh.click();
  setTimeout(() => { if (!picking || window.__av?.vrm !== v) { picking = false; return; } document.body.classList.add('tailpick'); picker.hidden = false; paint(); requestAnimationFrame(() => picker.classList.add('on')); view(152, 5.2, .1, () => picking); }, 320);
}
function closePick(stay) {
  if (!picking) return; picking = false; picker.classList.remove('on'); document.body.classList.remove('tailpick'); if (!stay) window.__freeCam?.free(false); setTimeout(() => { if (!picking) picker.hidden = true; }, 360);
}

// ---------- adjusting a tail, seen from behind: name, place, size, movement. One finger turns her, two zoom (free-cam.js). "Save to the app" makes one commit on
// main with the key and the way of heart-moves.js: the model file the first time, and the list, read anew from GitHub just before so nobody's entry gets lost
const TOOL = `#tailfit{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:60;max-width:440px;margin:auto;border-radius:24px;padding:10px 16px 14px;color:var(--ink);display:grid;gap:5px}#tailfit[hidden],#tailfit [hidden]{display:none}#tailfit button{font:inherit;border:0;color:var(--ink);cursor:pointer;-webkit-tap-highlight-color:transparent}#tailfit .tfh{display:flex;gap:10px;align-items:center}#tailfit .tfh button{background:none;min-height:40px;padding:0 4px;color:var(--dim)}#tailfit input:not([type=range]){flex:1;min-width:0;min-height:40px;height:40px;padding:0 12px;border-radius:12px;font-size:16px;font-weight:600;-webkit-user-select:text;user-select:text}#tailfit .tfr{display:grid;grid-template-columns:46px 36px minmax(0,1fr) 36px 46px;gap:8px;align-items:center;font-size:14px;color:var(--dim)}#tailfit .tfr span:last-child{text-align:right}#tailfit .tfr button{width:36px;height:36px;border-radius:50%;background:rgba(120,120,128,.24);font-size:20px;line-height:1}#tailfit input[type=range]{width:100%;min-height:36px;height:36px;margin:0;padding:0;border:0;background:none;accent-color:#34c759;touch-action:none}#tailfit p{margin:0;font-size:13px;line-height:1.35;color:var(--dim)}#tailfit p:empty{display:none}#tailfit p a{color:inherit}#tailfit .tfp{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:14px;background:rgba(127,127,127,.16)}#tailfit .tfp button{min-height:36px;border-radius:11px;background:none;color:var(--dim);font-size:14px}#tailfit .tfp [aria-pressed=true]{background:#fff;color:#111;font-weight:600}#tailfit .tfm{display:flex;justify-content:space-between;align-items:center;min-height:42px;padding:0;background:none;text-align:left}#tailfit .tfm i{width:51px;height:31px;border-radius:99px;background:rgba(120,120,128,.32);position:relative;transition:background .25s}#tailfit .tfm i::after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:transform .25s}#tailfit .tfm[aria-checked=true] i{background:#34c759}#tailfit .tfm[aria-checked=true] i::after{transform:translateX(20px)}#tailfit .tfb{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#tailfit .tfb button{min-height:46px;border-radius:14px;background:rgba(120,120,128,.24);font-weight:600}#tailfit .tfb .tfs{grid-column:1/-1;background:#fff;color:#111}#tailfit.busy{pointer-events:none}#tailfit.busy .tfs{opacity:.6}`;
const AXES = [['y', 'Down', 'Up', -60, 60], ['x', 'Left', 'Right', -60, 60], ['z', 'In', 'Out', -60, 60], ['s', 'Small', 'Big', 20, 250], ['ry', 'Left', 'Right', -180, 180], ['rx', 'Down', 'Up', -180, 180], ['rz', 'Twist', 'Twist', -180, 180]], per = k => k[0] === 'r' ? 1 : 100;   // rotation in degrees, the rest in hundredths
let page = 0, tool = null, sending = false;
const $ = q => tool.querySelector(q), say = t => { $('p').textContent = t; };
function show() { for (const [k] of AXES) $(`[data-k=${k}]`).value = Math.round(trial[k] * per(k) * 10) / 10; for (const e of tool.querySelectorAll('.tfr')) e.hidden = (e.dataset.p === '1') !== (page === 1); for (const e of tool.querySelectorAll('[data-page]')) e.setAttribute('aria-pressed', String(+e.dataset.page === page)); $('[data-a=move]').setAttribute('aria-checked', String(trial.move)); $('.tf18').setAttribute('aria-checked', String(!!trial.adult)); apply(); }
function makeTool() {
  const s = document.createElement('style'); s.textContent = TOOL; document.head.append(s); tool = document.createElement('div'); tool.id = 'tailfit'; tool.className = 'glass'; tool.hidden = true;
  tool.innerHTML = `<div class="tfh"><input type="text" id="tailname" maxlength="24" autocomplete="off" aria-label="Name of this tail"><button type="button" data-a="close">Close</button></div><div class="tfp"><button type="button" data-page="0">Position</button><button type="button" data-page="1">Rotation</button></div>${AXES.map(([k, a, b, lo, hi]) => `<div class="tfr" data-p="${+(k[0] === 'r')}"><span>${a}</span><button type="button" data-n="${k}" data-d="-1" aria-label="A little: ${a}">−</button><input type="range" min="${lo}" max="${hi}" step="0.5" data-k="${k}" aria-label="${a} or ${b}"><button type="button" data-n="${k}" data-d="1" aria-label="A little: ${b}">+</button><span>${b}</span></div>`).join('')}<button type="button" class="tfm" role="switch" data-a="move">Bend and move<i></i></button><button type="button" class="tfm tf18" role="switch" data-a="adult">Only for 18+ characters<i></i></button><p aria-live="polite"></p><div class="tfh tfk" hidden><input type="password" id="tailkey" autocomplete="off" placeholder="GitHub key" aria-label="GitHub key"><button type="button" data-a="key">Use</button></div><div class="tfb"><button type="button" data-a="reset">Reset</button><button type="button" data-a="drop">Delete</button><button type="button" data-a="trim">Only her</button><button type="button" class="tfs" data-a="save">Save to the app</button></div>`;
  tool.addEventListener('input', e => { const k = e.target.dataset.k; if (!k || !trial) return; trial[k] = e.target.value / per(k); say(''); show(); });
  tool.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !trial) return; const { a, n, d } = b.dataset; if (b.dataset.page) { page = +b.dataset.page; return show(); }
    if (n) { const [, , , lo, hi] = AXES.find(x => x[0] === n); trial[n] = Math.max(lo / per(n), Math.min(hi / per(n), trial[n] + d * (n === 's' ? .02 : n[0] === 'r' ? 2 : .01))); say(''); show(); }
    else if (a === 'move') { trial.move = !trial.move; say(''); show(); }
    else if (a === 'adult') { trial.adult = !trial.adult; say(''); show(); }
    else if (a === 'reset') { Object.assign(trial, ZERO); say(''); show(); }
    else if (a === 'trim') { const f = current().fit, t = {}; let cut = false; for (const k of ['x', 'y', 'z']) { const v = trial[k] - f[k]; t[k] = Math.max(-TRIM, Math.min(TRIM, v)); cut ||= Math.abs(v) > TRIM + 1e-6; } write('cmp_tailtrim_' + who(), t); Object.assign(trial, sumUp({ ...trial, x: f.x, y: f.y, z: f.z }, t)); show(); say(cut ? 'Kept for her, as far as a small trim goes. For more, save it for everyone.' : 'Kept for her alone. The others stay as they are.'); }
    else if (a === 'close') closeTool();
    else if (a === 'save') { dropping = false; save(); } else if (a === 'drop') drop(); else if (a === 'key') save($('#tailkey').value.trim());
  });
  document.body.append(tool);
}
// the key, and the list as it is on GitHub this moment
async function door(typed) {
  const hub = await import('./heart-moves.js?v=6690'); if (typed) { if (!hub.key.looks(typed)) throw Object.assign(Error('key'), { key: true, say: 'That does not look like a GitHub key.' }); await hub.key.set(typed); $('#tailkey').value = ''; }
  const key = await hub.key.get(); if (!key) throw Object.assign(Error('key'), { key: true, say: 'Kept on this phone. To put it into the app I need your GitHub key, the same one as for Heartbeat.' });
  const q = await fetch('https://api.github.com/repos/SamJ12/companion/contents/beta/tails/tails.json?ref=main', { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw+json', Authorization: 'Bearer ' + key } });
  if (q.status === 401) throw Object.assign(Error('key'), { key: true, say: 'GitHub says this key is wrong or expired.' }); if (!q.ok && q.status !== 404) throw Object.assign(Error('hub'), { say: 'Kept on this phone, but GitHub could not be read. Try again.' });
  return { hub, key, now: q.ok ? clean(await q.json()) : [] };
}
async function save(typed = '') {
  if (typed && dropping) return drop(typed);
  const c = current(); if (!c || !trial || sending) return; sending = true; tool.classList.add('busy'); say('Saving…');
  const r = v => Math.round(v * 1000) / 1000, own = trimOf(), t = clean([{ ...c, name: $('#tailname').value.trim() || c.name, move: trial.move, set: true, m: CREASE, fit: { x: r(trial.x - own.x), y: r(trial.y - own.y), z: r(trial.z - own.z), s: r(trial.s), rx: r(trial.rx), ry: r(trial.ry), rz: r(trial.rz) }, adult: trial.adult, t: Date.now() }])[0];
  try {
    if (keep(t) === false) throw Object.assign(Error('full'), { say: 'The phone has no room to keep it.' });
    const { hub, key, now } = await door(typed), at = now.findIndex(x => x.id === t.id), files = {}; if (at < 0) { const f = await model(t); if (f.size > 2e7) throw Object.assign(Error('big'), { say: 'Kept on this phone, but over 20 MB is too heavy for the app. Choose a lighter file.' }); files['beta/tails/' + t.file] = f; now.push(t); } else now[at] = t;
    files['beta/tails/tails.json'] = JSON.stringify(now, null, 1) + '\n'; await hub.push(files, key, 'Tail from the app: ' + t.name); app = now; $('.tfk').hidden = true; say('Saved into the app. Other phones see it in a minute or two.');
  } catch (e) { console.warn('tail save', e); if (e.key) $('.tfk').hidden = false; say(e.say || (e.message && e.message.length < 140 ? 'Kept on this phone. ' + e.message : 'Kept on this phone, but not in the app yet. Try again.')); }
  sending = false; tool.classList.remove('busy'); paint();
}
let dropping = false, sure = 0;
async function drop(typed = '') {   // out of the app for everybody, and off this phone. Asked twice
  const c = current(); if (!c || !trial || sending) return; if (!typed && performance.now() - sure > 4000) { sure = performance.now(); say('Delete "' + c.name + '" for everyone? Tap Delete again.'); return; }
  sure = 0; dropping = true; sending = true; tool.classList.add('busy'); say('Deleting…'); let done = false;
  try {
    if (app.some(x => x.id === c.id) || inApp(c)) { const { hub, key, now } = await door(typed), t = now.find(x => x.id === c.id); if (t) await hub.push({ ['beta/tails/' + t.file]: null, ...(t.thumb ? { ['beta/tails/' + t.thumb]: null } : {}), 'beta/tails/tails.json': JSON.stringify(now.filter(x => x.id !== c.id), null, 1) + '\n' }, key, 'Tail taken out from the app: ' + t.name); }
    write(GONE, [...new Set([...gone(), c.id])]); write(MINE, mine().filter(x => x.id !== c.id)); await records('readwrite', s => s.delete('acc:tail:' + c.id)).catch(() => { }); done = true;
  } catch (e) { console.warn('tail delete', e); if (e.key) $('.tfk').hidden = false; say(e.key ? 'To delete it I need your GitHub key, the same one as for Heartbeat.' : 'Not deleted. Try again.'); }
  sending = false; tool.classList.remove('busy'); if (!done) return; dropping = false; closeTool(); forget(); paint(); sync();
}
function adjust() {
  const sh = document.getElementById('wardsheet'); if (!worn || worn.out || trial) return; if (!tool) makeTool(); closePick(true); if (sh && !sh.hidden) sh.click(); const w = worn;
  setTimeout(() => {
    const t = current(); if (worn !== w || trial || !t) return; trial = { ...sumUp(t.fit, trimOf()), move: t.move, adult: t.adult }; $('#tailname').value = t.name; $('.tfk').hidden = true; dropping = false; sure = 0; say(''); tool.hidden = false; document.body.classList.add('jstudio-on'); show(); view(180, 4.5, -.45, () => !!trial);
  }, 400);
}
function closeTool() {
  if (!trial) return; trial = null; tool.hidden = true; document.body.classList.remove('jstudio-on'); window.__freeCam?.free(false); apply();   // what wasn't saved goes back
}
// dev.js: on(true) when Sam is in developer mode: the tools. The row itself is there for everybody (V6.70.4)
export function on(yes) { if (dev === yes) return; dev = yes; if (!yes) closeTool(); if (isOn()) sync(); paint(); }
if (typeof document !== 'undefined') document.querySelector('#wardbtn')?.addEventListener('click', () => { note = ''; setTimeout(mount); });   // (the engine makes the sheet on this same tap, after us)
window.__tail = { sync: () => { sync(); paint(); }, choose, list, guest, allowed: true, get worn() { return worn; }, get tail() { return tail; } };
