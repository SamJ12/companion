// V6.28.9 Real Weight: when she climbs onto the bed and holds you down (scenes.js), everything that touches something really touches it, on
// every body. The recording only says how she moves; here it is said what carries her:
//   the first knee stands on the mattress and does not move while the other leg comes over; her hips are exactly as high above it as her
//   thigh is long, so she can't float; then she sits on you, both knees on the mattress, shins flat; both hands on your chest, and she leans
//   forward until her arms reach it.
// And there is somebody to sit on: your own body, dark, lying on the bed below your eyes (makeBody).
// Lengths are measured on her, the height of the mattress is that of the baked bed (red-room.js). Nothing new is made while it runs.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
// the mattress: flat, and lower toward the foot of the bed
export const bedY = z => mix(.59, .50, sm(-2.12, -1.84, z));
// you, lying there. s: metres from your eyes toward your feet; l: to the side. How high your body is over the mattress
const LIE = { x: -.835, z: -3.155, d: [.2922, .9564] };
export const spot = (s, l, out) => out.set(LIE.x + LIE.d[0] * s + LIE.d[1] * l, 0, LIE.z + LIE.d[1] * s - LIE.d[0] * l);   // l > 0: her right, your left
const PROFILE = [[.16, .10, .10], [.24, .20, .17], [.40, .215, .205], [.60, .185, .180], [.80, .175, .165], [.98, .195, .17], [1.10, .195, .14], [1.30, .18, .11], [1.45, .16, .02]];   // s, half width, height
export function over(s, l) {
  if (s <= PROFILE[0][0] || s >= PROFILE.at(-1)[0]) return 0; let i = 0; while (PROFILE[i + 1][0] < s) i++; const a = PROFILE[i], b = PROFILE[i + 1], k = sm(a[0], b[0], s), w = mix(a[1], b[1], k), h = mix(a[2], b[2], k), u = Math.abs(l) / w; if (u >= 1) return 0;
  const legs = sm(1.02, 1.18, s) * .75 * Math.exp(-(l * l) / .0012); return h * Math.pow(1 - u ** 2.6, .55) * (1 - legs);
}
export function makeBody(kit, Shader, scene) {
  const { Mesh, Geo, Attr } = kit, NS = 60, NL = 28, pos = [], nor = [], idx = [], p = { set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } };
  const at = (i, j) => { const s = .16 + 1.29 * i / NS, l = (j / NL * 2 - 1) * .225; spot(s, l, p); return [p.x, bedY(p.z) - .012 + over(s, l), p.z]; };
  for (let i = 0; i <= NS; i++) for (let j = 0; j <= NL; j++) { const c = at(i, j), a = at(Math.max(0, i - 1), j), b = at(Math.min(NS, i + 1), j), e = at(i, Math.max(0, j - 1)), f = at(i, Math.min(NL, j + 1)), u = b.map((v, k) => v - a[k]), v = f.map((x, k) => x - e[k]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const L = Math.hypot(...n) || 1, d = n[1] < 0 ? -1 : 1; pos.push(...c); nor.push(...n.map(x => x * d / L)); }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NL; j++) { const a = i * (NL + 1) + j; idx.push(a, a + 1, a + NL + 1, a + 1, a + NL + 2, a + NL + 1); }
  const g = new Geo(); g.setAttribute('position', new Attr(new Float32Array(pos), 3)); g.setAttribute('normal', new Attr(new Float32Array(nor), 3)); g.setIndex(new Attr(new Uint16Array(idx), 1));
  const m = new Mesh(g, new Shader({ uniforms: { on: { value: 0 }, lit: { value: 0 } }, side: 2, transparent: true, vertexShader: 'varying vec3 n,w;void main(){n=normal;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float on,lit;varying vec3 n,w;void main(){vec3 N=normalize(n);float f=sin(w.x*46.+sin(w.z*21.)*1.7)*sin(w.z*33.+w.x*12.)*.10,I=(.055+.30*max(0.,dot(N,normalize(vec3(-.05,.55,-1.))))+.10*max(0.,N.y))*lit*(1.+f);gl_FragColor=vec4(1.-exp(-1.75*I),1.-exp(-.02*I-.085*I*I),1.-exp(-.035*I-.055*I*I),on);}' }));
  m.frustumCulled = false; m.visible = false; m.renderOrder = -6; scene.add(m); return m;
}

export const TIMES = { stand: [.36, .46, 1.44, 1.66], knee: [1.05, 1.36], over: [2.12, 2.42], sit: [2.26, 2.90], prop: [1.02, 1.62], left: [2.20, 2.62], right: [2.28, 2.70] };
const SIT = .95, PUSH = .60, FLESH = .050;   // where on you she sits (from your eyes); half the thickness of a knee
export function contact(V, Q) {
  const v = Array.from({ length: 18 }, () => new V()), q = Array.from({ length: 7 }, () => new Q()), UP = new V(0, 1, 0), BACK = new V(LIE.d[0], 0, LIE.d[1]), SIDE = new V(LIE.d[1], 0, -LIE.d[0]);   // BACK: toward your feet, SIDE: her right
  const put = (n, w) => { n.parent.getWorldQuaternion(q[5]).invert(); n.quaternion.copy(q[5].multiply(w)).normalize(); n.updateWorldMatrix(false, true); };
  const swing = (n, from, to, k = 1) => { if (from.lengthSq() < 1e-9 || to.lengthSq() < 1e-9) return; n.getWorldQuaternion(q[4]); q[3].setFromUnitVectors(from.normalize(), to.normalize()); if (k < 1) q[3].slerp(q[6].identity(), 1 - k); put(n, q[3].multiply(q[4])); };
  const at = (n, i) => n.getWorldPosition(v[i]);
  // two bones to a target; the joint between keeps its side, the end keeps its direction
  function limb(u, l, f, target, k, hint) {
    if (k <= 0) return; const a = at(u, 0), m = at(l, 1), e = at(f, 2); f.getWorldQuaternion(q[0]); const x = a.distanceTo(m), y = m.distanceTo(e), d = v[3].copy(e).lerp(target, k).sub(a), L = clamp(d.length(), .25 * (x + y), (x + y) * .995); d.normalize();
    const b = v[4].copy(m).sub(a), e0 = v[5].copy(e).sub(a).normalize(); b.addScaledVector(e0, -b.dot(e0)); if (hint) b.addScaledVector(hint, .6 * k * x); b.addScaledVector(d, -b.dot(d)); if (b.lengthSq() < 1e-8) b.copy(UP).addScaledVector(d, -d.y); b.normalize();
    const c = clamp((x * x + L * L - y * y) / (2 * x * L), -1, 1), k1 = v[6].copy(a).addScaledVector(d, c * x).addScaledVector(b, Math.sqrt(1 - c * c) * x), e1 = v[7].copy(a).addScaledVector(d, L); swing(u, v[8].copy(m).sub(a), v[9].copy(k1).sub(a)); at(l, 10); at(f, 11); swing(l, v[8].copy(v[11]).sub(v[10]), v[9].copy(e1).sub(v[10])); put(f, q[0]);
  }
  // a knee to a place on the mattress, the shin lying back from it
  function kneel(N, s, S, K, k) {
    const u = N[s + 'UpperLeg'], l = N[s + 'LowerLeg'], f = N[s + 'Foot']; if (k <= 0) return; at(u, 0); at(l, 1); swing(u, v[8].copy(v[1]).sub(v[0]), v[9].copy(v[1]).lerp(K, k).sub(v[0]));
    at(l, 1); at(f, 2); const y = v[1].distanceTo(v[2]), t = v[12].copy(BACK).multiplyScalar(y * .985).add(v[1]); t.y = bedY(t.z) + S.floor + .062; swing(l, v[8].copy(v[2]).sub(v[1]), v[9].copy(t).sub(v[1]), k); q[1].set(Math.sin(.46) * S.sign, 0, 0, Math.cos(.46)); f.quaternion.slerp(q[1], k); f.updateWorldMatrix(false, true);
  }
  const lay = (s, l, up, S, out) => { spot(s, l, out); out.y = S.floor + bedY(out.z) + up; return out; };
  // once, before it plays: her lengths, and where the first knee goes down
  function measure(N, S) { const L = (a, b) => at(N[a], 0).distanceTo(at(N[b], 1)); return { thigh: L('rightUpperLeg', 'rightLowerLeg'), arm: L('rightUpperArm', 'rightLowerArm') + L('rightLowerArm', 'rightHand'), wide: at(N.leftUpperLeg, 0).distanceTo(at(N.rightUpperLeg, 1)) / 2 }; }
  const move = (N, d) => { N.hips.parent.worldToLocal(v[13].copy(at(N.hips, 14)).add(d)); N.hips.position.copy(v[13]); N.hips.updateWorldMatrix(false, true); };
  // x: seconds since she started from where she stands
  function hold(N, S, x) {
    const M = S.body ||= measure(N, S), T = TIMES, big = S.u / .9136, on = sm(...T.knee, x), sit = sm(...T.sit, x), carry = on * (1 - sit), legOver = sm(...T.over, x), down = K => S.floor + bedY(K.z) + FLESH * big;
    // the foot she pushes off from stays on the floor where it stands
    const toe = N.leftToes || N.leftFoot; if (x > T.stand[0] && !S.foot) S.foot = at(toe, 0).clone();
    // where the knees are at the end: beside you, as far forward as her thighs are long
    const seat = v[15]; lay(SIT, 0, over(SIT, 0) + .088 * big, S, seat); const lat = Math.max(.265, .165 + .115 * big), drop = seat.y - (S.floor + .59 + FLESH * big), fwd = Math.sqrt(Math.max(.02 ** 2, M.thigh ** 2 - drop ** 2 - (lat - M.wide) ** 2));
    const K = v[16], F = v[17];
    if (!S.first) { S.first = at(N.rightLowerLeg, 0).clone(); S.first.x = -.19; S.first.z = -2.15; }   // well on the mattress, not on its edge
    // her hips: carried by that knee, then sitting on you
    K.copy(S.first); K.y = down(K); F.copy(K);   // F: the first knee now
    if (carry > 0) { const a = at(N.rightUpperLeg, 0), dx = a.x - K.x, dz = a.z - K.z, h = Math.hypot(dx, dz), far = M.thigh * .62, pull = h > far ? (h - far) / h : 0, y = K.y + Math.sqrt(M.thigh ** 2 - Math.min(h, far) ** 2); move(N, v[12].set(-dx * pull * carry, (y - a.y) * carry, -dz * pull * carry)); }
    if (sit > 0) move(N, v[12].copy(seat).sub(at(N.hips, 14)).multiplyScalar(sit));
    // she leans forward until her arms can reach your chest
    // where a hand goes: first onto your stomach, she leans on both while the leg comes over; then, one after the other, onto your chest
    const lean = sm(...T.prop, x), goal = (s, out) => { const r = s === 'right', m = sm(...T[s], x), a = lay(.80, r ? .12 : -.10, over(.80, .11) + .05 * big, S, out), b = lay(PUSH, r ? .115 : -.115, over(PUSH, .115) + .05 * big, S, v[14]); a.lerp(b, m); a.y += .07 * Math.sin(Math.PI * m); return a; };
    if (lean > 0) for (let i = 0; i < 7; i++) { const c = goal('left', v[12]).add(goal('right', v[13])).multiplyScalar(.5), a = at(N.leftUpperArm, 0).add(at(N.rightUpperArm, 1)).multiplyScalar(.5), far = a.distanceTo(c) - M.arm * .955; const p = at(N.spine, 1), r = Math.max(.2, a.distanceTo(p)); q[2].setFromAxisAngle(SIDE, -clamp(far * 1.3 / r, -.16, .30) * lean); N.spine.getWorldQuaternion(q[4]); put(N.spine, q[2].multiply(q[4])); }
    // legs
    const stand = sm(T.stand[0], T.stand[1], x) * (1 - sm(T.stand[2], T.stand[3], x)); if (stand > 0) { const t = at(toe, 12), a = at(N.leftFoot, 11); t.subVectors(S.foot, t); t.y = Math.max(0, S.floor + S.sole - at(toe, 10).y); limb(N.leftUpperLeg, N.leftLowerLeg, N.leftFoot, v[12].add(a), stand); }
    lay(SIT - fwd, lat, FLESH * big, S, K); const shift = sm(T.sit[0], T.sit[1] + .02, x); F.lerp(K, shift); F.y = down(F) + .02 * Math.sin(Math.PI * shift); kneel(N, 'right', S, F, on);
    lay(SIT - fwd, -lat, FLESH * big, S, K); kneel(N, 'left', S, K, legOver);
    // hands
    for (const s of ['left', 'right']) { const w = lean; if (w <= 0) continue; const c = goal(s, v[12]); limb(N[s + 'UpperArm'], N[s + 'LowerArm'], N[s + 'Hand'], v[16].copy(c), w, v[17].copy(SIDE).multiplyScalar(s === 'right' ? .5 : -.5)); const h = N[s + 'Hand']; h.getWorldQuaternion(q[0]); const X = v[8].set(s === 'right' ? -S.sign : S.sign, 0, 0).applyQuaternion(q[0]), want = v[9].copy(BACK).multiplyScalar(-1).addScaledVector(SIDE, s === 'right' ? .28 : -.28).setY(-.20); swing(h, X, want, w); h.getWorldQuaternion(q[0]); const palm = v[8].set(0, -1, 0).applyQuaternion(q[0]), ax = v[9].set(s === 'right' ? -S.sign : S.sign, 0, 0).applyQuaternion(q[0]), dn = v[10].set(0, -1, 0).addScaledVector(ax, ax.y).normalize(), ang = Math.atan2(v[11].crossVectors(palm, dn).dot(ax), palm.dot(dn)); q[2].setFromAxisAngle(ax, ang * w); put(h, q[2].multiply(q[0])); }
  }
  return { hold, seat: out => lay(SIT, 0, 0, { floor: 0 }, out) };
}
