// Smart jiggle: body physics for the chest and glutes that behaves like soft tissue, not like a hinge.
//
// The plain spring bones a model ships with swing each bone around its own base, so a breast tips up and down
// from the bottom like a flap. Here each chest/glute bone instead carries a weighted point (its centre of mass)
// that lags behind the body and is pulled back by springs, tuned from breast-motion research:
//   - it moves in all three directions (up/down, side to side, in/out), each with its own spring, so running
//     traces a figure-of-eight and about half the movement is vertical (Scurr, White & Hedger, Univ. Portsmouth);
//   - it's soft going up and firm going down (Cai et al. 2017, J. Biomech: the spring above rest is ~9x
//     softer than below it, because the ligaments catch the fall), and settles with a damping ratio of
//     ~0.2 (Chen et al. 2013, Ergonomics FEM), peak response around 4 Hz;
//   - it hangs from an attachment point high on the chest wall, so the top stays firm and the bottom
//     swings most (a virtual pivot: no re-rigging needed);
//   - it squashes and stretches while keeping its volume.
// V6.66.0 True Weight: gravity belongs to the chest's resting shape, not to its swing. The model was sculpted standing up, so its sag is
// already in it; only the difference from standing counts (weigh() below). On her back the chest flattens and falls outward, bent over it
// hangs, on her side both go to the floor, upside down toward her chin. The jiggle then swings around that shape with its full room, in
// Classic, Smart and Both alike: for Classic the spring bone's own rest is moved, so her springs know nothing of it. Standing: exactly as before.
// Soft walls keep it clean at every setting: it never swings or turns past a limit and barely presses into her body.
// Chest and glutes can each be switched off, in either mode, to watch one on its own.
// Cheap enough for a phone: one point per bone, a few multiply-adds, small fixed steps.
// It takes three.js's classes as an argument (no import), so the beta app can use it with its own built-in copy.

// Natural frequencies (Hz) and damping per direction. 'up' applies while the mass is above rest, 'down' below.
const TUNE = {
  chest: { up: 2.2, down: 6.0, side: 3.2, out: 3.8, zeta: 0.22, pivotUp: 0.55, pivotBack: 0.25 },
  glute: { up: 3.4, down: 7.5, side: 4.6, out: 5.2, zeta: 0.3, pivotUp: 0.65, pivotBack: 0.15 },
};
const GLUTE = /glute|butt|尻|hip_?jiggle/i;
const kindOf = name => GLUTE.test(name) ? 'glute' : 'chest';   // butt bones are sometimes named glute_bust_*, so this test comes first

// V6.63.4 Soft Touch: a finger may tap or drag one mass. Pure helpers (tested in beta/tests/touch-soft.mjs):
// capLength scales a vector down to a hard length, never up; tapSpeed caps a tap's speed so it can never
// become a crazy deformation — the walls in _shown/_pose still have the last word on what is drawn.
export function capLength(x, y, z, max) {
  const len = Math.hypot(x, y, z); if (!(len > max) || !(max > 0)) return [x, y, z];
  const k = max / len; return [x * k, y * k, z * k];
}
export const TAP_MAX = 0.55;   // m/s, the fastest a tap may move the mass
export const tapSpeed = v => Math.max(0, Math.min(TAP_MAX, Number.isFinite(v) ? v : 0));

// What gravity does to one side of the chest at rest. u, s, o: which way is down right now, along her up, side and out (standing: -1, 0, 0).
// lat: +1 or -1, the side direction that leads away from her middle. k: how much it gives (1 = natural).
// out = [up, side, out as parts of its own size, then how long it gets along up, side and out (as logarithms that add up to 0: same volume)]
const ease = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const SAG_MAX = 0.34;   // the furthest gravity alone may move it, in parts of its size
export function weigh(u, s, o, lat, k, out) {
  const du = u + 1, far = Math.hypot(du, s, o), g = k * ease(0.08, 0.4, far);   // up to about 5 degrees nothing changes: her idle sway and posture keep the shape the model was made with
  if (!(g > 0)) { out[0] = out[1] = out[2] = out[3] = out[4] = out[5] = 0; return out; }
  let x = 0.17 * du * g, y = 0.22 * s * g, z = (o > 0 ? 0.2 : 0.06) * o * g;    // into her body: barely, she has ribs there
  if (o < 0) y -= 0.2 * o * g * lat;                                             // on her back: outward, off the ribs
  if (y * lat < 0) y *= 0.6;                                                     // toward the middle there is the other one
  const d = Math.hypot(x, y, z), c = d > 1e-9 ? SAG_MAX * Math.tanh(d / SAG_MAX) / d : 1;
  const long = o > 0 ? 0.15 * Math.tanh(o * g) : 0.27 * Math.tanh(o * g);        // hanging: longer. Lying: flatter, and wider by as much
  out[0] = x * c; out[1] = y * c; out[2] = z * c; out[3] = -0.35 * long; out[4] = -0.65 * long; out[5] = long;
  return out;
}

export function makeSoftJiggle(THREE) {
  const G = new THREE.Vector3(0, -9.81, 0);
  const STEP = 1 / 120;
  const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3();
  const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();
  const _m1 = new THREE.Matrix4(), _m2 = new THREE.Matrix4();
  const _s = new THREE.Vector3(), _p = new THREE.Vector3(), _o = new THREE.Vector3();
  const W = { tp: new THREE.Vector3(), d: new THREE.Vector3(), rv: new THREE.Vector3(), a: new THREE.Vector3(), hold: new THREE.Vector3() };
  const Gs = new THREE.Vector3(), Gq = new THREE.Quaternion(), Gp = new THREE.Vector3(), want = new Float64Array(6);
  const LAG = 9;   // how quickly the shape follows when she turns over (about 0.3 s); the jiggle adds the overshoot
  const weight = () => ({ at: new Float64Array(6), v: new Float64Array(6), down: [0, -1, 0], fresh: true });   // the resting shape right now (see weigh), and how fast it is changing
  const below = (o, b) => { for (let p = o.parent; p; p = p.parent) if (p === b) return true; return false; };

  class SoftJiggle {
    // joints: the spring-bone joints for chest/glute bones; humanoid: { hips, chest, upperChest, leftUpperLeg, rightUpperLeg } nodes
    constructor(joints, springManager, humanoid = {}) {
      this.sb = springManager; this.on = false; this.plain = true; this.soft = 0.5; this.ex = 0; this.parts = { chest: true, glute: true };
      const bones = new Set(joints.map(j => j.bone));
      const roots = joints.filter(j => j.bone?.parent && !bones.has(j.bone.parent));   // the first bone of each chain
      this.items = [];
      if (!roots.length) return;
      roots[0].bone.parent.updateWorldMatrix(true, true);
      // which way is "forward" for her body (fallback when a bone sits right on the body's centre line)
      const L = humanoid.leftUpperLeg, R = humanoid.rightUpperLeg, fwd = new THREE.Vector3(0, 0, 1);
      if (L && R) { fwd.copy(L.getWorldPosition(_v1)).sub(R.getWorldPosition(_v2)).cross(_v3.set(0, 1, 0)); fwd.y = 0; if (fwd.lengthSq() < 1e-8) fwd.set(0, 0, 1); fwd.normalize(); }
      const worldPos = o => o.getWorldPosition(new THREE.Vector3());
      for (const j of roots) {
        const b = j.bone, parent = b.parent, kind = kindOf(b.name);
        const core = (kind === 'chest' ? humanoid.upperChest || humanoid.chest : humanoid.hips) || parent;
        const head = worldPos(b);
        // out: mostly straight forward (breasts) or back (glutes), turned a little toward her side
        const out = head.clone().sub(worldPos(core)); out.y = 0;
        const want = kind === 'chest' ? fwd : fwd.clone().negate();
        if (out.lengthSq() < 1e-6 || out.dot(want) < 0.2 * out.length()) out.copy(want);
        else { out.normalize(); const side = out.clone().addScaledVector(want, -out.dot(want)); out.copy(want).addScaledVector(side, 0.3).normalize(); }
        // size: the bone chain's length, else a guess from the twin on the other side, else 8 cm
        const kid = b.children.find(c => c.isBone);
        let size = kid ? worldPos(kid).distanceTo(head) * 1.6 : 0;
        if (size < 0.03) { const twin = roots.find(o => o !== j && kindOf(o.bone.name) === kind); size = twin ? worldPos(twin.bone).distanceTo(head) * 0.55 : 0.08; }
        size = Math.max(0.04, Math.min(0.2, size));
        // everything below is kept in the parent bone's space, so it rides along with her body
        const pq = parent.getWorldQuaternion(new THREE.Quaternion()), pqi = pq.clone().invert();
        const t = TUNE[kind], toLocal = w => parent.worldToLocal(w.clone());
        const qi = b.quaternion.clone().invert(), sq = v => { v.applyQuaternion(pqi).applyQuaternion(qi); return [v.x * v.x, v.y * v.y, v.z * v.z]; };
        const side = new THREE.Vector3(0, 1, 0).cross(out);
        this.items.push({
          j, b, parent, kind, size, t,
          unit: parent.getWorldScale(new THREE.Vector3()).x || 1, lat: Math.sign(head.clone().sub(worldPos(core)).dot(side)) || 1, heavy: kind === 'chest', w: weight(),
          axes: [sq(new THREE.Vector3(0, 1, 0)), sq(side.clone()), sq(out.clone())],   // her up, side and out, seen along the bone's own axes
          own: j._initialLocalRotation && j._initialLocalMatrix ? { q: j._initialLocalRotation.clone(), m: j._initialLocalMatrix.clone() } : null,   // the spring's rest, as the model came

          up: new THREE.Vector3(0, 1, 0).applyQuaternion(pqi), out: out.clone().applyQuaternion(pqi),
          centre: toLocal(head.clone().addScaledVector(out, 0.45 * size)),
          pivot: toLocal(head.clone().addScaledVector(_v4.set(0, 1, 0), t.pivotUp * size).addScaledVector(out, -t.pivotBack * size)),
          g0: G.clone().applyQuaternion(pqi),   // gravity as she stood when loaded
          pos0: b.position.clone(), quat0: b.quaternion.clone(), scl0: b.scale.clone(),
          // the rest of the chain (tip bones): they keep their plain spring unless this part is switched off
          kids: joints.filter(o => o !== j && below(o.bone, b)).map(o => ({ j: o, q0: o.bone.quaternion.clone() })),
          inRoot: true, inKids: true,
          m: new THREE.Vector3(), v: new THREE.Vector3(), prev: new THREE.Vector3(), ready: false,
          hold: new THREE.Vector3(), holdOn: false,   // V6.63.4: a finger holding this mass, offset from rest in world metres
        });
      }
    }
    get active() { return this.on && this.items.some(it => this.parts[it.kind] !== false); }
    // V6.66.0: the bones this moves, one way or another: all of them while Smart is on, and the chest's resting shape while Classic swings it
    get moving() { return this.items.filter(it => this._moves(it)); }
    get alive() { for (const it of this.items) if (this._moves(it)) return true; return false; }
    _moves(it) { return this.parts[it.kind] !== false && (this.on || this._under(it)); }
    _under(it) { return it.heavy && it.inRoot && !!it.own; }
    get kinds() { return [...new Set(this.items.map(it => it.kind))]; }
    // on: smart physics replaces the plain spring on these bones (and hands them back when off)
    enable(on) { this.on = !!on && this.items.length > 0; this._wire(); }
    // The model's own (classic) spring bones on or off. With both off she holds still; with both on, the smart
    // physics moves each chain's base and the classic springs swing the tips on top of it.
    setPlain(on) { this.plain = !!on; this._wire(); }
    // Switch one part ('chest' or 'glute') off completely, in either mode, to see the other on its own
    setPart(kind, on) { this.parts[kind] = !!on; this._wire(); }
    // Who moves each bone: the smart physics (chain root), the plain springs, or nobody (part off: stays at rest)
    _wire() {
      for (const it of this.items) {
        if (this.parts[it.kind] === false) it.w.fresh = true;
        const part = this.parts[it.kind] !== false, root = part && this.plain && !this.on, kids = part && this.plain;
        if (it.inKids !== kids) {
          it.inKids = kids;
          for (const k of it.kids) {
            if (kids) { this.sb?.addJoint(k.j); try { k.j.reset(); } catch { } }
            else { this.sb?.deleteJoint(k.j); k.j.bone.quaternion.copy(k.q0); k.j.bone.updateMatrix(); }
          }
        }
        if (it.inRoot !== root) {
          it.inRoot = root; this._rest(it); it.ready = false;
          if (root) { this.sb?.addJoint(it.j); try { it.j.reset(); } catch { } } else this.sb?.deleteJoint(it.j);
        }
        if (!part || (!root && !this.on)) this._rest(it);
      }
    }
    // soft: 0 firm … 0.5 as made … 1 soft (the existing knob). ex: 0 realistic … 1 the most it goes (still clean)
    setSoft(v) { this.soft = Math.max(0, Math.min(1, v)); }
    setExaggerate(v) { this.ex = Math.max(0, Math.min(1, v)); }
    // V6.63.4 Soft Touch: move one mass a little (a tap). dir is a world direction, speed m/s, both capped;
    // the spring, the simulation limit and the drawn walls settle it exactly like any other movement.
    nudge(it, dir, speed) {
      if (!it || !dir || this.parts[it.kind] === false) return false;
      const len = Math.hypot(dir.x, dir.y, dir.z); if (!(len > 1e-6)) return false;
      const s = tapSpeed(speed) / len;
      it.v.x += dir.x * s; it.v.y += dir.y * s; it.v.z += dir.z * s;
      const [vx, vy, vz] = capLength(it.v.x, it.v.y, it.v.z, 0.9); it.v.set(vx, vy, vz);
      return true;
    }
    // Hold one mass toward a world offset from its rest place (a drag), or let go with null. The offset is
    // capped to a third of the mass's own size, so a hard drag still ends at the same small movement.
    holdTo(it, offset) {
      if (!it) return false;
      if (!offset) { it.holdOn = false; it.hold.set(0, 0, 0); return true; }
      const [x, y, z] = capLength(offset.x, offset.y, offset.z, it.size * 0.34);
      it.hold.set(x, y, z); it.holdOn = true; return true;
    }
    // The whole Exaggerate range stays clean: at the far right it's bouncy and lively, never wild.
    _params(it) {
      const s = this.soft, e = this.ex, t = it.t;
      const fm = Math.pow(2, (0.5 - s) * 1.2) * (1 - 0.3 * e);   // lower = slower, looser
      const zm = Math.max(0.4, (1.5 - 1.0 * s) * (1 - 0.35 * e));
      const w = f => 2 * Math.PI * f * fm;
      return {
        wUp: w(t.up), wDown: w(t.down * (1 - 0.2 * e)), wSide: w(t.side), wOut: w(t.out), zeta: t.zeta * zm,
        gain: 1 + 0.9 * e, jelly: 0.3 + 0.4 * e, squash: 0.08 + 0.07 * e,
        max: it.size * (0.4 + 0.35 * e),             // wall: furthest it's ever shown from rest
        angle: (20 + 14 * e) * Math.PI / 180,        // wall: most it ever turns
        inward: it.size * 0.1,                       // wall: how far it may press into her body
      };
    }
    _rest(it) {
      if (it.heavy && this.parts.chest !== false && (this.on || it.inRoot) && !it.w.fresh) { this._lie(it); it.b.quaternion.copy(Gq); if (it.inRoot) this._tell(it); this._commit(it); return; }   // at rest under her own weight
      it.b.position.copy(it.pos0); it.b.quaternion.copy(it.quat0); it.b.scale.copy(it.scl0); this._own(it); this._commit(it);
    }
    _tell(it) { if (it.own) { it.j._initialLocalRotation.copy(Gq); it.j._initialLocalMatrix.compose(it.b.position, Gq, it.scl0); } }   // the spring's rest is where her weight holds it
    _own(it) { if (it.own) { it.j._initialLocalRotation.copy(it.own.q); it.j._initialLocalMatrix.copy(it.own.m); } }
    // give the model back exactly as it came (another character comes on stage)
    release() { for (const it of this.items) { it.w.fresh = true; it.b.position.copy(it.pos0); it.b.scale.copy(it.scl0); this._own(it); this._commit(it); } }
    // ---- V6.66.0 her weight
    // how much she gives: the same knobs as the jiggle. setDroop: Classic has a knob of its own (Smart and Both use Softness and Bounce)
    setDroop(v) { this.droop = Math.max(0, Math.min(1, v)); }
    _give(it) {
      if (this.on) return (0.45 + 1.1 * this.soft) * (1 + 0.3 * this.ex);
      const c = it.j.settings; return (0.45 + 1.1 * (this.droop ?? 0.5)) / (1 + 3 * Math.max(0, c?.gravityPower || 0) / Math.max(0.05, c?.stiffness || 1));   // some models already let it hang a little: then less from here
    }
    // The resting shape follows where down is now. Qp: how her chest is turned in the world
    _weigh(it, Qp, dt) {
      const w = it.w; Gq.copy(Qp).invert(); Gs.set(0, -1, 0).applyQuaternion(Gq);   // down, as her chest sees it
      const u = Gs.dot(it.up), o = Gs.dot(it.out), s = Gs.dot(Gp.crossVectors(it.up, it.out)); weigh(u, s, o, it.lat, this._give(it), want);
      const L = w.down, turned = Math.hypot(u - L[0], s - L[1], o - L[2]) > 0.8; L[0] = u; L[1] = s; L[2] = o;   // put into another pose from one picture to the next (a new scene): no slow slump
      if (w.fresh || turned) { w.at.set(want); w.v.fill(0); w.fresh = false; return; }
      const e = Math.exp(-LAG * dt);   // critically damped, worked out exactly: the same at any picture rate, and it never overshoots by itself
      for (let i = 0; i < 6; i++) { const d = w.at[i] - want[i], c = w.v[i] + LAG * d; w.at[i] = want[i] + (d + c * dt) * e; w.v[i] = (w.v[i] - LAG * c * dt) * e; }
      if (Math.abs(w.at[0]) + Math.abs(w.at[1]) + Math.abs(w.at[2]) + Math.abs(w.at[5]) < 1e-7) w.at.fill(0);
    }
    // where it hangs from rest, as a world direction in metres
    _sag(it, U, S, O, out) { const a = it.w.at; return out.copy(U).multiplyScalar(a[0] * it.size).addScaledVector(S, a[1] * it.size).addScaledVector(O, a[2] * it.size); }
    // flatter, longer, wider: on top of the squash of the jiggle
    _press(it) { const a = it.w.at, X = it.axes, f = i => Math.exp(a[3] * X[0][i] + a[4] * X[1][i] + a[5] * X[2][i]); if (a[5]) { const p = it.b.scale; p.set(p.x * f(0), p.y * f(1), p.z * f(2)); } }
    // The resting shape alone, in her chest's own space: place and size go onto the bone, its turn is left in Gq
    _lie(it) {
      const a = it.w.at, r = _v3.copy(it.centre).sub(it.pivot), rl = r.length(), z = it.size / it.unit;
      it.b.scale.copy(it.scl0);
      if (!a[0] && !a[1] && !a[2] && !a[5] || rl < 1e-9) { it.b.position.copy(it.pos0); Gq.copy(it.quat0); return; }
      const t = _v4.copy(r).addScaledVector(it.up, a[0] * z).addScaledVector(Gp.crossVectors(it.up, it.out), a[1] * z).addScaledVector(it.out, a[2] * z).normalize();
      Gq.setFromUnitVectors(r.divideScalar(rl), t); it.b.position.copy(it.pos0).sub(it.pivot).applyQuaternion(Gq).add(it.pivot); Gq.multiply(it.quat0); this._press(it);
    }
    // Classic: the spring swings her from its own rest. Move that rest, and the spring does everything else as always
    _hang(it, dt) {
      it.parent.updateWorldMatrix(true, false); this._weigh(it, it.parent.getWorldQuaternion(_q1), dt); this._lie(it); this._tell(it); this._commit(it);
    }
    // For a single picture in another pose (cover-shot.js): her weight as if she had been lying there all along. Returns the way back
    settle() {
      const back = []; for (const it of this.moving) if (it.heavy) {
        const b = it.b, p = b.position.clone(), q = b.quaternion.clone(), s = b.scale.clone(), w = it.w, ready = it.ready; it.w = weight();
        it.parent.updateWorldMatrix(true, false); this._weigh(it, it.parent.getWorldQuaternion(_q1), 0); this._lie(it);
        if (this.on) b.quaternion.copy(Gq); else this._tell(it); this._commit(it);
        back.push(() => { it.w = w; it.ready = ready; if (!this.on) { this._lie(it); this._tell(it); } b.position.copy(p); b.quaternion.copy(q); b.scale.copy(s); this._commit(it); });
      }
      return () => { for (const f of back) f(); };
    }
    weight() { return weight(); }   // an empty one, for Dance Ahead's recordings
    // where the middle of one side is in the world, her weight included (for the finger)
    middle(it, out) {
      out.copy(it.centre).applyMatrix4(it.parent.matrixWorld); if (!it.heavy || it.w.fresh) return out;
      const Qp = it.parent.getWorldQuaternion(_q1), U = _v2.copy(it.up).applyQuaternion(Qp), O = _v3.copy(it.out).applyQuaternion(Qp); return out.add(this._sag(it, U, _v4.crossVectors(U, O), O, Gs));
    }
    // Imported (GLB) rigs turn off three.js's automatic matrix updates on their bones, so push the new pose through by hand
    _commit(it) { it.b.updateMatrix(); it.b.updateMatrixWorld(true); }
    // Call once per frame after the body pose is set (animation applied), before the other spring bones run.
    update(dt) {
      if (!(dt > 0)) return;
      dt = Math.min(dt, 0.1);
      for (const it of this.items) if (this.parts[it.kind] !== false) { if (this.on) this._step(it, dt); else if (this._under(it)) this._hang(it, dt); }
    }
    _step(it, dt) {
      const P = this._params(it), parent = it.parent;
      parent.updateWorldMatrix(true, false);
      const Mp = parent.matrixWorld, Qp = parent.getWorldQuaternion(_q1);
      const target = _v1.copy(it.centre).applyMatrix4(Mp);                 // where the mass sits at rest, right now
      const U = _v2.copy(it.up).applyQuaternion(Qp), O = _v3.copy(it.out).applyQuaternion(Qp), S = _v4.crossVectors(U, O);
      if (it.heavy) { this._weigh(it, Qp, dt); target.add(this._sag(it, U, S, O, Gs)); }   // V6.66.0: her weight moves the rest itself
      if (!it.ready || target.distanceToSquared(it.prev) > 0.25) {          // first frame, or she was moved far: no flying off
        it.m.copy(target); it.v.set(0, 0, 0); it.prev.copy(target); it.ready = true;
      }
      const vp = _p.copy(target).sub(it.prev).divideScalar(dt);            // how fast the body point is moving
      const gExtra = it.heavy ? _s.set(0, 0, 0) : _s.copy(it.g0).applyQuaternion(Qp).negate().add(G);    // gravity, minus what the rest shape already holds (the chest: see weigh)
      const fall = it.heavy ? Math.max(0, Math.min(1, (1 + U.y) / 2)) : 1, soft = P.wDown + (P.wUp - P.wDown) * fall, firm = P.wUp + (P.wDown - P.wUp) * fall;   // the ligaments catch the fall, whichever way that is for her: upside down it's toward her chin
      const n = Math.min(12, Math.max(1, Math.ceil(dt / STEP))), h = dt / n;
      const tp = W.tp, d = W.d, rv = W.rv, a = W.a, lim = P.max / P.gain * 1.3;
      for (let i = 1; i <= n; i++) {
        tp.copy(it.prev).lerp(target, i / n);                                 // the body point, partway through this frame
        d.copy(it.m).sub(tp);                                                 // displacement from rest (world)
        rv.copy(it.v).sub(vp);
        const du = d.dot(U), ds = d.dot(S), dd = d.dot(O), vu = rv.dot(U), vs = rv.dot(S), vo = rv.dot(O);
        const wu = du > 0 ? soft : firm;                                      // soft above rest, firm below
        a.copy(U).multiplyScalar(-wu * wu * du - 2 * P.zeta * wu * vu)
          .addScaledVector(S, -P.wSide * P.wSide * ds - 2 * P.zeta * P.wSide * vs)
          .addScaledVector(O, -P.wOut * P.wOut * dd - 2 * P.zeta * P.wOut * vo)
          .add(gExtra);
        if (it.holdOn) a.addScaledVector(W.hold.copy(tp).add(it.hold).sub(it.m), 150).addScaledVector(rv, -7);   // the finger: firm, well damped, no overshoot past its cap
        it.v.addScaledVector(a, h); it.m.addScaledVector(it.v, h);
        // keep the simulation itself in range too; the push past it is absorbed
        d.copy(it.m).sub(tp); const len = d.length();
        if (len > lim) {
          d.multiplyScalar(1 / len); it.m.copy(tp).addScaledVector(d, lim);
          rv.copy(it.v).sub(vp); const vn = rv.dot(d); if (vn > 0) it.v.addScaledVector(d, -vn * 1.3);
        }
      }
      it.prev.copy(target);
      this._pose(it, P, Mp, Qp, target);
    }
    // The offset as shown: the simulated one scaled by Exaggerate, then eased into its walls (no hard stops)
    _shown(it, P, target, Qp, out) {
      const d = out.copy(it.m).sub(target).multiplyScalar(P.gain);
      const O = _o.copy(it.out).applyQuaternion(Qp), inn = -d.dot(O);
      if (inn > 0) d.addScaledVector(O, inn - P.inward * Math.tanh(inn / P.inward));   // into her body: barely
      const len = d.length(); if (len > 1e-9) d.multiplyScalar(P.max * Math.tanh(len / P.max) / len);
      return d;
    }
    // Turn the mass's offset into a bone pose: swing around the high pivot, plus squash and stretch.
    _pose(it, P, Mp, Qp, target) {
      const d = this._shown(it, P, target, Qp, _v2);
      const pivotW = _v3.copy(it.pivot).applyMatrix4(Mp);
      const r = _v4.copy(target).sub(pivotW), r0l = r.length();
      if (r0l < 1e-6) { this._rest(it); return; }
      const r2 = _s.copy(r).add(d), r2l = r2.length();
      let rl = r0l, most = P.angle;
      if (it.heavy) { r.copy(it.centre).applyMatrix4(Mp).sub(pivotW); rl = r.length(); most += Math.acos(Math.max(-1, Math.min(1, r.dot(Gs.copy(target).sub(pivotW)) / (rl * r0l)))); }   // turned from how the model was made: her weight and the swing in one
      r.divideScalar(rl); r2.divideScalar(r2l);
      const qw = _q2.setFromUnitVectors(r, r2);                             // the swing, in world space
      const ang = 2 * Math.acos(Math.min(1, Math.abs(qw.w)));
      if (ang > most) { qw.slerp(_q3.identity(), 1 - most / ang); r2.copy(r).applyQuaternion(qw); }   // wall: never turns past the limit
      // new head position: the rest head swung around the pivot
      const headW = _p.copy(it.pos0).applyMatrix4(_m1.copy(Mp));
      headW.sub(pivotW).applyQuaternion(qw).add(pivotW);
      it.b.position.copy(headW.applyMatrix4(_m2.copy(Mp).invert()));
      // new rotation: the same swing, expressed in the parent's space
      const Qpi = _q3.copy(Qp).invert();
      it.b.quaternion.copy(Qpi).multiply(qw).multiply(Qp).multiply(it.quat0);
      // squash and stretch along the swing direction, about the same volume
      const lam = Math.max(1 - P.squash, Math.min(1 + P.squash * 1.3, 1 + (r2l / r0l - 1) * P.jelly)), k = lam - 1;
      const u = r2.applyQuaternion(_q3.copy(Qp).multiply(it.b.quaternion).invert());   // swing direction in the bone's own axes
      const f = c => 1 + k * (c * c - 0.5 * (1 - c * c));
      it.b.scale.set(it.scl0.x * f(u.x), it.scl0.y * f(u.y), it.scl0.z * f(u.z)); if (it.heavy) this._press(it);
      this._commit(it);
    }
    // How far each one is shown moved right now, for tests: [{ kind, up, side, out, size }] in metres
    probe() {
      return this.items.map(it => {
        const P = this._params(it), Qp = it.parent.getWorldQuaternion(new THREE.Quaternion()), target = it.centre.clone().applyMatrix4(it.parent.matrixWorld);
        const U = it.up.clone().applyQuaternion(Qp), O = it.out.clone().applyQuaternion(Qp), S = U.clone().cross(O), sag = it.heavy ? this._sag(it, U, S, O, new THREE.Vector3()) : new THREE.Vector3();
        if (it.heavy) target.add(sag); const d = this.on ? this._shown(it, P, target, Qp, new THREE.Vector3()).add(sag) : sag;
        return { kind: it.kind, up: d.dot(U), side: d.dot(S), out: d.dot(O), size: it.size };
      });
    }
  }
  return SoftJiggle;
}
