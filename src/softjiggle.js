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
//   - it squashes and stretches while keeping its volume, and sags with gravity when she leans or lies down.
// Cheap enough for a phone: one point per bone, a few multiply-adds, small fixed steps.
// It takes three.js's classes as an argument (no import), so the beta app can use it with its own built-in copy.

// Natural frequencies (Hz) and damping per direction. 'up' applies while the mass is above rest, 'down' below.
const TUNE = {
  chest: { up: 2.2, down: 6.0, side: 3.2, out: 3.8, zeta: 0.22, pivotUp: 0.55, pivotBack: 0.25 },
  glute: { up: 3.4, down: 7.5, side: 4.6, out: 5.2, zeta: 0.3, pivotUp: 0.65, pivotBack: 0.15 },
};
const GLUTE = /glute|butt|尻|hip_?jiggle/i;
  const kindOf = name => GLUTE.test(name) ? 'glute' : 'chest';   // butt bones are sometimes named glute_bust_*, so this test comes first
export function makeSoftJiggle(THREE) {
  const G = new THREE.Vector3(0, -9.81, 0);
  const STEP = 1 / 120;

  const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3();
  const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();
  const _m1 = new THREE.Matrix4(), _m2 = new THREE.Matrix4();
  const _s = new THREE.Vector3(), _p = new THREE.Vector3();
  const W = { tp: new THREE.Vector3(), d: new THREE.Vector3(), rv: new THREE.Vector3(), a: new THREE.Vector3() };

  class SoftJiggle {
    // joints: the spring-bone joints for chest/glute bones; humanoid: { hips, chest, upperChest, leftUpperLeg, rightUpperLeg } nodes
    constructor(joints, springManager, humanoid = {}) {
      this.sb = springManager; this.on = false; this.soft = 0.5; this.ex = 0;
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
        // out: from the body's core toward this bone, flat; glutes point backward, breasts forward
        const out = head.clone().sub(worldPos(core)); out.y = 0;
        const want = kind === 'chest' ? fwd : fwd.clone().negate();
        if (out.lengthSq() < 1e-6 || out.dot(want) < 0.2 * out.length()) out.copy(want);
        else { out.normalize(); const side = out.clone().addScaledVector(want, -out.dot(want)); out.copy(want).addScaledVector(side, 0.3).normalize(); }   // mostly straight out, turned a little to her side
        // size: the bone chain's length, else a guess from the twin on the other side, else 8 cm
        const kid = b.children.find(c => c.isBone);
        let size = kid ? worldPos(kid).distanceTo(head) * 1.6 : 0;
        if (size < 0.03) { const twin = roots.find(o => o !== j && kindOf(o.bone.name) === kind); size = twin ? worldPos(twin.bone).distanceTo(head) * 0.55 : 0.08; }
        size = Math.max(0.04, Math.min(0.2, size));
        // everything below is kept in the parent bone's space, so it rides along with her body
        const pq = parent.getWorldQuaternion(new THREE.Quaternion()), pqi = pq.clone().invert();
        const up = new THREE.Vector3(0, 1, 0).applyQuaternion(pqi), outL = out.clone().applyQuaternion(pqi);
        const t = TUNE[kind];
        const toLocal = w => parent.worldToLocal(w.clone());
        const centre = toLocal(head.clone().addScaledVector(out, 0.45 * size));
        const pivot = toLocal(head.clone().addScaledVector(_v4.set(0, 1, 0), t.pivotUp * size).addScaledVector(out, -t.pivotBack * size));
        this.items.push({
          j, b, parent, kind, size, t,
          up, out: outL, centre, pivot, g0: G.clone().applyQuaternion(pqi),   // gravity as she stood when loaded
          pos0: b.position.clone(), quat0: b.quaternion.clone(), scl0: b.scale.clone(),
          m: new THREE.Vector3(), v: new THREE.Vector3(), prev: new THREE.Vector3(), ready: false, acc: 0,
        });
      }
    }
    get active() { return this.on && this.items.length > 0; }
    // on: smart physics replaces the plain spring on these bones (and hands them back when off)
    enable(on) {
      on = !!on && this.items.length > 0; if (on === this.on) return; this.on = on;
      for (const it of this.items) {
        if (on) { this.sb?.deleteJoint(it.j); it.ready = false; }
        else { this._rest(it); this.sb?.addJoint(it.j); try { it.b.updateMatrix(); it.b.updateWorldMatrix(false, true); it.j.reset(); } catch { } }
      }
    }
    // soft: 0 firm … 0.5 as made … 1 soft (the existing knob). ex: 0 realistic … 1 extreme (so you can see it work)
    setSoft(v) { this.soft = Math.max(0, Math.min(1, v)); }
    setExaggerate(v) { this.ex = Math.max(0, Math.min(1, v)); }
    _params(it) {
      const s = this.soft, e = this.ex, t = it.t;
      const fm = Math.pow(2, (0.5 - s) * 1.4) * (1 - 0.5 * e);   // lower = slower, looser
      const zm = Math.max(0.25, (1.6 - 1.2 * s) * (1 - 0.6 * e));
      const w = f => 2 * Math.PI * f * fm;
      return {
        wUp: w(t.up), wDown: w(t.down * (1 - 0.35 * e)), wSide: w(t.side), wOut: w(t.out), zeta: t.zeta * zm,
        gain: 1 + 1.8 * e, jelly: 0.3 + 0.9 * e, squash: 0.1 + 0.15 * e, max: it.size * (0.5 + 1.2 * e),
      };
    }
    _rest(it) { it.b.position.copy(it.pos0); it.b.quaternion.copy(it.quat0); it.b.scale.copy(it.scl0); this._commit(it); }
    // Imported (GLB) rigs turn off three.js's automatic matrix updates on their bones, so push the new pose through by hand
    _commit(it) { it.b.updateMatrix(); it.b.updateMatrixWorld(true); }
    // Call once per frame after the body pose is set (animation applied), before the other spring bones run.
    update(dt) {
      if (!this.active || !(dt > 0)) return;
      dt = Math.min(dt, 0.1);
      for (const it of this.items) this._step(it, dt);
    }
    _step(it, dt) {
      const P = this._params(it), parent = it.parent;
      parent.updateWorldMatrix(true, false);
      const Mp = parent.matrixWorld, Qp = parent.getWorldQuaternion(_q1);
      const target = _v1.copy(it.centre).applyMatrix4(Mp);                 // where the mass sits at rest, right now
      if (!it.ready || target.distanceToSquared(it.prev) > 0.25) {          // first frame, or she was moved far: no flying off
        it.m.copy(target); it.v.set(0, 0, 0); it.prev.copy(target); it.ready = true;
      }
      const U = _v2.copy(it.up).applyQuaternion(Qp), O = _v3.copy(it.out).applyQuaternion(Qp), S = _v4.crossVectors(U, O);
      const vp = _p.copy(target).sub(it.prev).divideScalar(dt);            // how fast the body point is moving
      const gExtra = _s.copy(it.g0).applyQuaternion(Qp).negate().add(G);    // gravity, minus what the rest shape already holds
      const n = Math.min(12, Math.max(1, Math.ceil(dt / STEP))), h = dt / n;
      const tp = W.tp, d = W.d, rv = W.rv, a = W.a, lim = P.max / P.gain * 1.15;
      for (let i = 1; i <= n; i++) {
        tp.copy(it.prev).lerp(target, i / n);                                 // the body point, partway through this frame
        d.copy(it.m).sub(tp);                                                 // displacement from rest (world)
        rv.copy(it.v).sub(vp);
        const du = d.dot(U), ds = d.dot(S), dd = d.dot(O), vu = rv.dot(U), vs = rv.dot(S), vo = rv.dot(O);
        const wu = du > 0 ? P.wUp : P.wDown;                                  // soft above rest, firm below
        a.copy(U).multiplyScalar(-wu * wu * du - 2 * P.zeta * wu * vu)
          .addScaledVector(S, -P.wSide * P.wSide * ds - 2 * P.zeta * P.wSide * vs)
          .addScaledVector(O, -P.wOut * P.wOut * dd - 2 * P.zeta * P.wOut * vo)
          .add(gExtra);
        it.v.addScaledVector(a, h); it.m.addScaledVector(it.v, h);
        // keep it on the body: a soft wall at the limit, and the push into the wall is absorbed
        d.copy(it.m).sub(tp); const len = d.length();
        if (len > lim) {
          d.multiplyScalar(1 / len); it.m.copy(tp).addScaledVector(d, lim);
          rv.copy(it.v).sub(vp); const vn = rv.dot(d); if (vn > 0) it.v.addScaledVector(d, -vn * 1.3);
        }
      }
      it.prev.copy(target);
      this._pose(it, P, Mp, Qp, target);
    }
    // Turn the mass's offset into a bone pose: swing around the high pivot, plus squash and stretch.
    _pose(it, P, Mp, Qp, target) {
      const d = _v2.copy(it.m).sub(target).multiplyScalar(P.gain);
      if (d.length() > P.max) d.setLength(P.max);
      const pivotW = _v3.copy(it.pivot).applyMatrix4(Mp);
      const r = _v4.copy(target).sub(pivotW), rl = r.length();
      if (rl < 1e-6) { this._rest(it); return; }
      const r2 = _s.copy(r).add(d), r2l = r2.length();
      const qw = _q2.setFromUnitVectors(r.divideScalar(rl), r2.divideScalar(r2l));   // the swing, in world space
      // new head position: the rest head swung around the pivot
      const headW = _p.copy(it.pos0).applyMatrix4(_m1.copy(Mp));
      headW.sub(pivotW).applyQuaternion(qw).add(pivotW);
      it.b.position.copy(headW.applyMatrix4(_m2.copy(Mp).invert()));
      // new rotation: the same swing, expressed in the parent's space
      const Qpi = _q3.copy(Qp).invert();
      it.b.quaternion.copy(Qpi).multiply(qw).multiply(Qp).multiply(it.quat0);
      // squash and stretch along the swing direction, about the same volume
      const lam = Math.max(1 - P.squash, Math.min(1 + P.squash * 1.3, 1 + (r2l / rl - 1) * P.jelly)), k = lam - 1;
      const u = r2.applyQuaternion(_q3.copy(Qp).multiply(it.b.quaternion).invert());   // swing direction in the bone's own axes
      const f = c => 1 + k * (c * c - 0.5 * (1 - c * c));
      it.b.scale.set(it.scl0.x * f(u.x), it.scl0.y * f(u.y), it.scl0.z * f(u.z));
      this._commit(it);
    }
    // How far each one is shown moved right now, for tests: [{ kind, up, side, out }] in metres
    probe() {
      return this.items.map(it => {
        const P = this._params(it), Qp = it.parent.getWorldQuaternion(new THREE.Quaternion()), target = it.centre.clone().applyMatrix4(it.parent.matrixWorld), d = it.m.clone().sub(target).multiplyScalar(P.gain);
        if (d.length() > P.max) d.setLength(P.max);
        const U = it.up.clone().applyQuaternion(Qp), O = it.out.clone().applyQuaternion(Qp), S = U.clone().cross(O);
        return { kind: it.kind, up: d.dot(U), side: d.dot(S), out: d.dot(O), size: it.size };
      });
    }
  }
  return SoftJiggle;
}
