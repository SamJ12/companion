// How a dance comes to rest. Looks a few seconds ahead in the dance for the moment that is closest to the way she stands, and
// calm; lets her dance there, slows the last step, and there her standing pose takes over from exactly the matching place, with a
// soft start and a soft end. Nothing is cut, and nothing freezes. Uses the pose library of the app's own blending (motion matching).
const ez = v => v * v * v * (v * (6 * v - 15) + 10), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export function createLanding(A) {
  let plan = null, from = null, to = null, t = 0, wait = 0, speed = 1, landed = false; const LONG = 1.9;
  return {
    get landed() { return landed; },
    aim(soon, late) {   // the best moment between now + soon and now + late, in seconds
      landed = false; from = to = null; plan = null; const a = A.action, d = a?.getClip?.(), idle = A.clips?.[A.idleClip]; if (!A.performing || !d || !idle) { landed = true; return; }
      speed = a.getEffectiveTimeScale() || 1; let best = { at: soon, i: 0, c: Infinity };
      try {
        const D = A._mmDb(d), I = A._mmDb(idle), pose = f => { const o = {}; D.bones.forEach(([b], k) => { o[b] = { x: f[k * 4], y: f[k * 4 + 1], z: f[k * 4 + 2], w: f[k * 4 + 3] }; }); return o; };
        for (let s = soon; s <= late; s += 1 / D.fps) { const u = Math.floor(((a.time + s * speed) % d.duration) * D.fps) % D.n, p = pose(D.frames[u]), v = A._mmDist(D, D.frames[(u + D.n - 1) % D.n], p) * D.fps; let m = Infinity, k = 0; for (let i = 0; i < I.n; i += 2) { const q = A._mmDist(I, I.frames[i], p); if (q < m) { m = q; k = i; } } const c = m + .35 * v + .004 * (s - soon); if (c < best.c) best = { at: s, i: k / I.fps, c }; }
      } catch (e) { console.warn('Karaoke landing', e); }
      plan = best; wait = 0;
    },
    frame(dt) {
      if (!plan) return; const a = A.action;
      if (!from) {
        if (!A.performing) { plan = null; landed = true; return; } wait += dt; const left = plan.at - wait; if (left < .9) a.setEffectiveTimeScale(speed * (.55 + .45 * clamp(left / .9))); if (left > 0) return;
        from = a; clearTimeout(A.perfT); A.performing = null; A.perfEnd = 0; A.perfStay = false; A.momentPlaying = null; A.play(A.idleClip, LONG); to = A.action; if (to === from) { plan = null; landed = true; return; }
        to.time = plan.i % to.getClip().duration; from.stopFading?.(); to.stopFading?.(); from.enabled = true; t = 0; A.planNextMoment?.(6, 12);
      }
      t = Math.min(LONG, t + dt); const u = t / LONG, w = ez(u); to.setEffectiveWeight(Math.max(.0001, w)); from.setEffectiveWeight(1 - w); from.setEffectiveTimeScale(speed * .55 * (1 - u) ** .8); to.setEffectiveTimeScale(.35 + .65 * w); if (u >= 1) this.end();
    },
    end() { if (from && to && from !== to) { if (A.action === to) { to.setEffectiveWeight(1); to.setEffectiveTimeScale(1); } from.stop?.(); landed = true; } plan = from = to = null; },
  };
}
