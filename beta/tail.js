// V6.70.0 Fox Tail (test, only in developer mode): one tail for every character. Wardrobe, Accessories, Tail.
//
// The first tap chooses a model file, and she wears it. From then on a tap puts it on, a tap takes it off. No sliders: where it goes, how big it is and
// which way it points is worked out from the tail and from her (tail-fit.js). The file is kept once (record acc:tail); who wears it is kept for each character.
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
import { readTail, measureHips, sizeFor, frames, ARCH, JOINTS } from './tail-fit.js?v=6701';

const REC = 'acc:tail', calm = matchMedia('(prefers-reduced-motion: reduce)'), MAX = 250000;
let allowed = false, tail = null, reading = null, file, worn = null, note = '', busy = false, turn = 0;
const who = () => window.__betaChar?.(), isOn = () => read('cmp_tail_' + who(), false) === true, kit = () => window.__tailKit;
const stored = async () => file !== undefined ? file : (file = await records('readonly', s => s.get(REC)).catch(() => null) || null);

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
  if (tail) return Promise.resolve(tail); if (reading) return reading; const mine = turn;
  const p = reading = stored().then(f => f?.blob ? make(f.blob) : null).then(async t => { if (mine !== turn) { if (t) kit().drop(t.box); return null; } const a = window.__av; if (t) await Promise.race([a.renderer.compileAsync?.(t.box, a.camera, a.scene), new Promise(r => setTimeout(r, 1500))]).catch(() => { }); if (mine !== turn) { if (t) kit().drop(t.box); return null; } return tail = t; }).finally(() => { if (reading === p) reading = null; });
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
  const spine = joint('spine') || [0, legs[0][1] + Math.abs(legs[0][0] - legs[1][0]), 0], mine = new Set(['hips', 'spine', 'leftUpperLeg', 'rightUpperLeg'].map(raw)), other = new Set(Object.values(h.humanBones).map(b => b?.node).filter(b => b && !mine.has(b)));
  const reach = Math.max(.05, Math.abs(legs[0][0] - legs[1][0])) * 1.2, low = (legs[0][1] + legs[1][1]) / 2 - reach, high = Math.max(spine[1], legs[0][1]) + reach, T = [], stamp = [];
  v.scene.traverse(o => {
    if (!o.isSkinnedMesh || !o.skeleton) return; for (let b = o; b; b = b.parent) if (!b.visible) return; const at = o.skeleton.bones.indexOf(hips); if (at < 0) return;
    const g = o.geometry, A = g.attributes, c = A.position.count; if (!A.skinIndex || !A.skinWeight) return;
    const good = o.skeleton.bones.map(b => { if (mine.has(b)) return true; if (other.has(b) || CLOTH.test(b.name)) return false; return HELP.test(b.name); }); m.multiplyMatrices(o.skeleton.boneInverses[at], o.bindMatrix);
    const P = new Float32Array(c * 3), yes = new Uint8Array(c); let any = false;
    for (let i = 0; i < c; i++) {
      const t = see(p.fromBufferAttribute(A.position, i).applyMatrix4(m)); if (t[1] < low || t[1] > high) continue; let w = 0, b = 0; for (let j = 0; j < 4; j++) { const k = A.skinWeight.getComponent(i, j); if (k > w) { w = k; b = A.skinIndex.getComponent(i, j); } }
      if (good[b]) { yes[i] = 1; any = true; P.set(t, i * 3); }
    }
    if (!any) return; stamp.push(A.position.data || A.position); const X = g.index, e = X ? X.count : c; for (let i = 0; i + 2 < e; i += 3) { const r = X ? X.getX(i) : i, s = X ? X.getX(i + 1) : i + 1, t = X ? X.getX(i + 2) : i + 2; if (yes[r] && yes[s] && yes[t]) for (const k of [r, s, t]) T.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); }
  });
  const M = measureHips(T, legs, spine), height = Math.max(.1, a.hipsWorldH || M.width * 3), size = sizeFor(M.width, height, tail.girth), at = M.at; at[2] += .05 * M.width;   // its root sits a little inside her, so no gap shows
  const place = new K.M4().makeBasis(X, Y, Z); place.setPosition(X.clone().multiplyScalar(at[0] / unit).addScaledVector(Y, at[1] / unit).addScaledVector(Z, at[2] / unit)); place.scale(new K.V3(1 / unit, 1 / unit, 1 / unit));
  return { hips, place, size, hip: M, height, stamp, seen: stamp.map(s => s.version) };
}

// ---------- on and off
function putOn(a) {
  takeOff(true); const f = fitTo(a); if (!f) return false; const n = JOINTS + 1;
  worn = { a, vrm: a.vrm, ...f, grow: calm.matches ? 1 : 0, out: false, last: 0, x: new Float64Array(n * 3), old: new Float64Array(n * 3), goal: new Float64Array(n * 3), was: new Float64Array(n * 3), fresh: true, clock: 0, busy: 0, look: 0, rest: 0 };
  const box = tail.box; box.matrixAutoUpdate = false; if (!box.__own) { box.__own = box.updateMatrixWorld; box.updateMatrixWorld = function () { try { place(); } catch (e) { if (worn) { console.warn('tail', e); worn.vrm = null; box.visible = false; } } box.__own.call(box, true); }; }
  box.visible = true; a.scene.add(box); return true;   // after her in the scene, so her bones are already where they belong
}
function takeOff(now) {
  if (!worn) return; if (!now && !calm.matches) { worn.out = true; return; } const w = worn; worn = null; if (tail) { tail.box.removeFromParent(); tail.box.visible = false; } w.vrm = null;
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
  frames(seen, hung); const was0 = tail.drawn;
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

// ---------- who is on stage, and does she wear it? Asked when somebody arrives, after a tap and when developer mode changes
async function sync() {
  const a = window.__av, v = a?.vrm; if (!allowed || !v || !kit()) return void takeOff(true); if (worn && worn.vrm !== v) takeOff(true);
  if (!isOn()) return takeOff(false); if (worn && !worn.out) return; if (worn) { worn.out = false; return; }
  try { const t = await ready(); if (t && allowed && a.vrm === v && isOn() && !worn && !putOn(a)) note = 'Her hips could not be found in this model.'; }
  catch (e) { console.warn('tail', e); note = e.say || (e.friendly ? e.message : 'That file could not be read.'); }
  paint();
}
async function choose(f) {
  if (!f || busy) return; busy = true; note = 'Working out where it goes…'; paint(); const was = await stored(), id = who();
  try {
    forget(); file = { blob: f, name: f.name }; write('cmp_tail_' + id, true); note = ''; const t = await ready(); if (!t) throw Error('gone');
    await records('readwrite', s => s.put(file, REC)).catch(e => { console.warn('tail', e); note = 'It is on, but the phone has no room to keep it.'; }); await sync();
  } catch (e) { console.warn('tail', e); note = e.say || (e.friendly ? e.message : 'That file could not be read.'); file = was; if (!was) write('cmp_tail_' + id, false); else sync(); }
  busy = false; paint();
}

// ---------- the row in the wardrobe. The engine redraws its list, so the row is put back each time
const CSS = `#tailrow .tlt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}#tailrow small{font-size:12.5px;line-height:1.3;color:var(--dim)}#tailrow small:empty{display:none}#tailrow .tlf{position:relative;flex:none;display:grid;place-items:center;min-height:31px;padding:0 14px;border-radius:999px;background:rgba(120,120,128,.24);font-size:14px;font-weight:600;color:var(--ink);overflow:hidden}#tailrow .tlf input{position:absolute;inset:0;opacity:0;width:100%;height:100%;font-size:0}#tailrow.busy{pointer-events:none}#tailrow.busy .tlf{opacity:.5}#tailrow .wsw[hidden]{display:none}`;
let row = null, head = null;
function build() {
  const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); head = document.createElement('h5'); head.textContent = 'Accessories'; row = document.createElement('div'); row.id = 'tailrow'; row.className = 'wrow';
  row.innerHTML = '<div class="tlt">Tail<small></small></div><label class="tlf"><b></b><input type="file" aria-label="Choose a tail model"></label><label class="wsw"><input type="checkbox" class="wsi" aria-label="Tail"><i class="tr"></i><b class="kn"></b></label>';
  row.addEventListener('change', e => { e.stopPropagation(); const t = e.target; if (t.type === 'file') { const f = t.files[0]; choose(f); t.value = ''; return; } note = ''; write('cmp_tail_' + who(), t.checked); sync(); paint(); });
}
function paint() {
  if (!row) return; const have = !!file; row.classList.toggle('busy', busy); row.querySelector('small').textContent = note || (have ? '' : 'Upload a model. It finds its place on every character.');
  row.querySelector('.tlf b').textContent = have ? 'Change' : 'Upload'; const w = row.querySelector('.wsw'); w.hidden = !have; w.querySelector('input').checked = isOn();
}
async function mount() {
  const list = document.querySelector('#wardsheet .wlist'); if (!list) return; if (!list.__tail) { list.__tail = true; new MutationObserver(() => { if (allowed && !row?.isConnected) mount(); }).observe(list, { childList: true }); }
  if (!allowed) { row?.remove(); head?.remove(); return; } if (!row) build(); if (file === undefined) await stored(); if (!allowed) return;
  const mine = [...list.querySelectorAll('h5')].find(h => h !== head && h.textContent === 'Accessories'); if (mine) { head.remove(); mine.after(row); } else list.prepend(head, row); paint();
}
// dev.js: on(true) when Sam sees it, on(false) when not. Off means nothing is left
export function on(yes) {
  if (allowed === yes) return; allowed = yes; if (!yes) { if (kit()) forget(); mount(); return; } const b = document.querySelector('#wardbtn'); if (b && window.__av?.vrm) b.hidden = false; sync(); mount();
}
if (typeof document !== 'undefined') document.querySelector('#wardbtn')?.addEventListener('click', () => { note = ''; if (allowed) mount(); });
window.__tail = { sync: () => { if (allowed) { sync(); paint(); } }, choose, get allowed() { return allowed; }, get worn() { return worn; }, get tail() { return tail; } };
