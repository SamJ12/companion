// V6.32.0 Last Chorus: the lights of the dancing game, the same light for a fraction of the work.
//
// 1. A beam is a big see-through sheet, and most of it is black: the light is a narrow stripe in the middle. The phone worked out a
//    noise pattern for every black point as well, up to seven sheets over each other. Now a sheet has the shape of its light.
// 2. The 300 specks of the mirror ball and the 260 of the fever glitter made over a thousand new colour objects in every picture, and
//    cleaning those up causes hiccups. The same sums, without making anything.
const CUT = 2.1;   // so far from the middle (in widths of the beam) nothing of it is left: under a tenth of the smallest step of brightness
export const half = (spread, y) => Math.min(.5, CUT * (spread + (.03 - spread) * y ** 1.25));
export function outline(spread, rows = 16) { const out = []; for (let i = 0; i <= rows; i++) out.push([half(spread, i / rows), i / rows]); return out; }
function trim(mesh) {
  const u = mesh.material?.uniforms, g = mesh.geometry, p = g?.parameters; if (!u?.spread || !p?.width || g.userData.trimmed) return mesh;
  const G = Object.getPrototypeOf(g.constructor), F = g.attributes.uv.constructor, n = new G(), pos = [], uv = [], ix = [], rows = outline(u.spread.value);
  rows.forEach(([h, y], i) => { for (const s of [-1, 1]) { pos.push(s * h * p.width, (y - .5) * p.height, 0); uv.push(.5 + s * h, y); } if (i) { const a = i * 2; ix.push(a - 2, a - 1, a, a - 1, a + 1, a); } });
  n.setAttribute('position', new F(pos, 3)); n.setAttribute('uv', new F(uv, 2)); n.setIndex(ix); n.userData.trimmed = true; mesh.geometry = n; g.dispose(); return mesh;
}
export function install(a) {
  const build = a._buildStage, old = a._partyTick; if (!build || !old) return;
  a._buildStage = function () { build.call(this); try { this.stageFx.traverse(trim); const sheet = this._beamSheet; this._beamSheet = (...x) => trim(sheet(...x)); } catch (e) { console.warn('party light', e); } };
  let C = null, bad = false; const mod = (i, n) => ((i % n) + n) % n;
  a._partyTick = function (dt, e) { if (bad) return old.call(this, dt, e); try { tick(this, dt, e); } catch (x) { console.warn('party light', x); bad = true; } };
  function tick(a, dt, e) {
    const p = a.party, G = a.partyFx, U = G.userData, fx = a.stageFx; if (!p) { G.visible = false; return; }
    if (!C) { const K = p.pal[0].constructor; C = { a: new K(), b: new K(), c: new K(), h: new K(), white: new K(1, 1, 1), four: [new K(), new K(), new K(), new K()] }; }
    p.k += Math.sign((p.on ? 1 : 0) - p.k) * dt * (p.on ? .6 : .9); p.k = Math.max(0, Math.min(1, p.k)); if (!p.on && p.k <= 0) { G.visible = false; a.party = null; return; }
    const K = p.k * p.k * (3 - 2 * p.k) * e; G.visible = K > .001; p.beatT += dt; p.pulse *= Math.exp(-dt * 5.5); p.feverT += ((p.fever ? 1 : 0) - p.feverT) * (1 - Math.exp(-dt * 2.5));
    const t = performance.now() / 1000, F = p.feverT, pal = p.pal, n = pal.length, soft = 1 - Math.exp(-dt * 4); if (fx) G.position.copy(fx.position);
    const col = (i, out) => { out.copy(pal[mod(i, n)]); return F > .01 ? out.lerp(C.h.setHSL((t * .35 + i * .25) % 1, .9, .6), F) : out; };
    if (fx) {
      const S = fx.userData, sw = .28 + .12 * F; S.left.children[0].rotation.z = -.42 + sw * Math.sin(t * 1.3 + p.bar * .9); S.right.children[0].rotation.z = .42 - sw * Math.sin(t * 1.3 + p.bar * .9 + 1.2);
      const l = S.left.userData.m.material.uniforms, r = S.right.userData.m.material.uniforms, g = S.bg.material.uniforms, A = col(p.bar, C.a), B = col(p.bar + 1, C.b);
      l.halo.value.lerp(A, soft); l.core.value.copy(l.halo.value).lerp(C.white, .5); r.halo.value.lerp(B, soft); r.core.value.copy(r.halo.value).lerp(C.white, .5);
      l.amt.value *= 1 + .9 * p.pulse; r.amt.value *= 1 + .9 * p.pulse; S.top.userData.m.material.uniforms.amt.value *= .85 + .35 * p.pulse;
      g.a.value.copy(A); g.b.value.copy(B); g.amt.value *= 1 + .8 * p.pulse + .6 * F; S.pool.material.color.copy(A).lerp(C.white, .5); S.pool.material.opacity *= 1 + .8 * p.pulse;
    }
    const lite = a.phone && a.quality !== 'ultra', cam = a.camera.position;
    for (let i = 0; i < U.heads.length; i++) {
      const g = U.heads[i]; g.visible = !(lite && i >= 2); if (!g.visible) continue; const m = g.userData.m, u = m.material.uniforms;
      m.rotation.z = (i < 2 ? (i ? .55 : -.55) : (i === 2 ? -.2 : .2)) + (.38 + .15 * F) * Math.sin(t * (.9 + .5 * F) + i * 1.7); g.rotation.y = Math.atan2(cam.x - G.position.x - g.position.x, cam.z - G.position.z - g.position.z);
      u.halo.value.lerp(col(p.bar + i + 2, C.c), soft); u.core.value.copy(u.halo.value).lerp(C.white, .55); u.amt.value = K * (.32 + .5 * p.pulse * (i % 2 === p.bar % 2 ? 1 : .45) + .25 * F); u.time.value = t;
    }
    for (let i = 0; i < 4; i++) col(i, C.four[i]).lerp(C.white, .6);
    const P = U.specks.geometry.attributes.position, Q = U.specks.geometry.attributes.color, x = P.array, y = Q.array, seed = U.specks.userData.seed, rot = t * .06;
    for (let i = 0, o = 0; i < seed.length; i++, o += 3) {
      const s = seed[i], u = (s.u + rot) % 1, tw = .5 + .5 * Math.sin(t * s.sp * 3 + s.tw), b = K * (.25 + .55 * tw * tw + .5 * p.pulse) * (s.wall ? 1 : .55), c = C.four[s.c];
      if (s.wall) { x[o] = (u - .5) * 6.4; x[o + 1] = .15 + s.v * 3.4; x[o + 2] = -1.45; } else { x[o] = (u - .5) * 5; x[o + 1] = .015; x[o + 2] = -1.4 + s.v * 2.6; }
      y[o] = c.r * b; y[o + 1] = c.g * b; y[o + 2] = c.b * b;
    }
    P.needsUpdate = Q.needsUpdate = true; U.ball.rotation.y = t * .5; U.ball.material.color.setScalar(.35 + .5 * K + .3 * p.pulse);
    const gl = U.glitter, gk = K * F; gl.visible = gk > .01;
    if (gl.visible) {
      const X = gl.geometry.attributes.position, Y = gl.geometry.attributes.color, v = X.array, w = Y.array, all = gl.userData.seed;
      for (let i = 0, o = 0; i < all.length; i++, o += 3) {
        const q = all[i]; q.y -= q.v * dt; if (q.y < 0) { q.y = 3.6; q.x = (Math.random() - .5) * 3.2; } v[o] = q.x + .06 * Math.sin(t * 1.5 + q.w); v[o + 1] = q.y; v[o + 2] = q.z;
        const tw = Math.max(0, Math.sin(t * 9 + q.w * 3)), b = gk * (.2 + .9 * tw * tw); w[o] = b; w[o + 1] = b * (q.gold ? .78 : .55); w[o + 2] = b * (q.gold ? .35 : .85);
      }
      X.needsUpdate = Y.needsUpdate = true;   // nothing is sent to the graphics chip while there is no fever
    }
    if (a.rim && a.party.on) a.rim.color.lerp(col(p.bar, C.c), 1 - Math.exp(-dt * 3));
  }
}
