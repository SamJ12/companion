// V6.31.0 Her Key: the secret. A heart-shaped padlock that opens like a locket, with the key she gave you on a little chain.
// Made in code like the other objects: about 1 unit in radius, facing +z. pose() plays it from locked (0) to open (1).
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const V = (x, y, z) => new T.Vector3(x, y, z), cl = v => Math.min(1, Math.max(0, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), part = (v, a, b) => ease(cl((v - a) / (b - a)));

// the heart's outline as a radius for every angle: r1 the outline itself, r0 a much softer one for the middle of the cushion
const N = 200, r1 = [], r0 = [];
function outline() {   // only worked out for someone who has the lock
  if (r1.length) return;
  const raw = Array(N).fill(0), far = Array(N).fill(9); for (let i = 0; i < 4000; i++) { const t = i / 4000 * 6.28318, x = Math.sin(t) ** 3 * .83, y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 * .8 + .1; const k = Math.atan2(y, x) / 6.28318 * N, n = Math.round(k), d = Math.abs(k - n), m = (n + N) % N; if (d < far[m]) { far[m] = d; raw[m] = Math.hypot(x, y); } }
  const soft = (s, out) => { for (let i = 0; i < N; i++) { let v = 0, w = 0; for (let k = -N / 2; k < N / 2; k++) { const g = Math.exp(-((k / N * 6.28318 / s) ** 2) / 2); v += raw[(i + k + N) % N] * g; w += g; } out.push(v / w); } };
  soft(.055, r1); soft(.42, r0);
}
const at = (i, s = 1) => { i = (i + N) % N; const a = i / N * 6.28318, r = s * mix(r0[i], r1[i], s * s); return [Math.cos(a) * r, Math.sin(a) * r]; };
function grid(rows, closed, center) {   // rows of N points around, joined into a smooth skin
  const g = new T.BufferGeometry(), p = [], ix = [], n = rows.length; for (const r of rows) for (const q of r) p.push(...q);
  for (let j = 0; j < (closed ? n : n - 1); j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N, c = (j + 1) % n * N + i, d = (j + 1) % n * N + (i + 1) % N; ix.push(a, c, b, b, c, d); }
  if (center) { p.push(...center); const c = p.length / 3 - 1; for (let i = 0; i < N; i++) ix.push(i, (i + 1) % N, c); }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const all = f => Array.from({ length: N }, (_, i) => f(i));
export const swell = (s, h) => h * (1 - s ** 2.3) ** (1 / 2.3);
const dome = (h, z = 0) => { const J = 30, g = grid(Array.from({ length: J }, (_, j) => { const s = Math.sin((j + 1) / J * 1.5708); return all(i => [...at(i, s), z + swell(Math.min(1, s), h)]); }), false, [0, 0, z + h]); if (h < 0) flipSides(g); return g; };
function flipSides(g) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } g.computeVertexNormals(); }
// a bar of any section, bent around the outline: list of [outward, z]
function hoop(section, s = 1, lift = () => 0) {
  return grid(section.map(([o, z]) => all(i => { const [x, y] = at(i, s), [ax, ay] = at(i - 1, s), [bx, by] = at(i + 1, s), l = Math.hypot(bx - ax, by - ay) || 1; return [x + (by - ay) / l * o, y - (bx - ax) / l * o, z + lift(s)]; })), true);
}
const round = (w, h, z = 0, k = 14, e = 2.8) => Array.from({ length: k }, (_, j) => { const a = -j / k * 6.28318, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** (2 / e) * w, z + Math.sign(s) * Math.abs(s) ** (2 / e) * h]; });
const plate = (s, z, back) => { const g = grid([all(i => [...at(i, 1).map(v => v * s), z])], false, [0, 0, z]); if (back) flipSides(g); return g; };

export function secret({ phys, env, tex, board }) {
  outline();
  const g = new T.Group(), M = [], b = new T.Group(), lid = new T.Group(), hinge = V(-.80, 0, 0); g.add(b); b.add(lid); lid.position.copy(hinge);
  const add = (to, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); to.add(o); return o; };
  const gold = phys({ color: 0xffc98a, metalness: 1, roughness: .17 }, M, env, 1.35), rose = phys({ color: 0xe8004f, emissive: 0xb00040, emissiveIntensity: .14, roughness: .26, clearcoat: 1, clearcoatRoughness: .035 }, M, env, 1);
  const velvet = phys({ color: 0x4a0420, emissive: 0xff3f7c, emissiveIntensity: 0, roughness: .95, sheen: 1, sheenColor: new T.Color(0xff5c90), sheenRoughness: .5 }, M, env, .5), hole = new T.MeshBasicMaterial({ color: 0x2a0012, toneMapped: false });
  // parts of one material that never move against each other become one: a third of the draw calls, the same picture
  const join = (to, list = to.children.filter(o => o.isMesh && o.material === gold)) => {
    const geo = mergeGeometries(list.map(o => { o.updateMatrix(); const q = o.geometry.clone().applyMatrix4(o.matrix); q.deleteAttribute('uv'); return q; })); list.forEach(o => { to.remove(o); o.geometry.dispose(); }); return add(to, geo, gold);
  };
  // back half
  add(b, dome(-.2, -.045), rose); add(b, hoop(round(.042, .036, -.03)), gold); const bed = add(b, plate(.98, -.03), velvet);
  // front half: the cushion, a fine gold line set into it, the plate with the keyhole
  const L = new T.Group(); L.position.copy(hinge).negate(); lid.add(L);
  add(L, dome(.33, .045), rose); add(L, hoop(round(.042, .034, .035)), gold);
  add(L, hoop(round(.0095, .012, 0, 8, 2), .8, s => .045 + swell(s, .33)), gold);
  const inside = tex(board(512, 512, c => { c.fillStyle = '#ffd9ae'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#8c4f24'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'italic 400 74px Georgia,"Times New Roman",serif'; c.fillText('Only', 256, 196); c.fillText('for you', 256, 282); }));
  const back = plate(.98, .012, true), uv = []; { const p = back.attributes.position; for (let i = 0; i < p.count; i++) uv.push(.5 - p.getX(i) / 1.9, .5 + p.getY(i) / 1.9); back.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); }
  const cover = add(L, back, phys({ map: inside, metalness: .75, roughness: .34 }, M, env, 1.3));
  const zf = .372, eye = add(L, new T.LatheGeometry([[0, .034], [.15, .034], [.172, .03], [.186, .016], [.19, -.03]].reverse().map(([x, y]) => new T.Vector2(x, y)), 56), gold, 0, -.02, zf); eye.rotation.x = Math.PI / 2;
  const kh = new T.Shape(); kh.absarc(0, .035, .048, -.9, Math.PI + .9, false); kh.lineTo(-.052, -.1); kh.lineTo(.052, -.1); kh.closePath(); add(L, new T.ShapeGeometry(kh, 24), hole, 0, -.02, zf + .0365);
  // the bow of the lock
  const bow = new T.Group(); bow.position.set(.4, 0, 0); b.add(bow);
  { const p = [V(-.8, .6, 0), V(-.8, .72, 0), V(-.8, .84, 0)]; for (let i = 1; i < 16; i++) { const a = Math.PI * (1 - i / 16); p.push(V(-.4 + Math.cos(a) * .4, .86 + Math.sin(a) * .4, 0)); } p.push(V(0, .84, 0), V(0, .72, 0), V(0, .6, 0)); add(bow, new T.TubeGeometry(new T.CatmullRomCurve3(p), 90, .07, 20), gold); add(bow, new T.SphereGeometry(.07, 20, 12), gold, -.8, .6, 0); }
  for (const x of [-.4, .4]) { const c = add(b, new T.TorusGeometry(.082, .026, 12, 36), gold, x, .715, 0); c.rotation.x = Math.PI / 2; }
  // the key, its bow a heart too
  const key = new T.Group(); L.add(key);
  { const k = .235, ring = hoop(round(.13, .13, 0, 12, 2)); ring.scale(k, k, k); add(key, ring, gold, 0, .1, 0); add(key, new T.CylinderGeometry(.03, .03, .5, 20), gold, 0, -.33, 0); add(key, new T.TorusGeometry(.036, .016, 10, 24), gold, 0, -.11, 0).rotation.x = Math.PI / 2; add(key, new T.SphereGeometry(.03, 16, 10), gold, 0, -.58, 0);
    add(key, new T.BoxGeometry(.11, .05, .03), gold, .065, -.53, 0); add(key, new T.BoxGeometry(.08, .045, .03), gold, .05, -.44, 0); }
  // its chain, hooked on the lock
  const hook = V(.455, .93, .06), chain = new T.Group(); chain.position.copy(hook); b.add(chain);
  const down = V(.13, -.40, .33), link = new T.TorusGeometry(.034, .0105, 8, 20), len = 8;
  for (let i = 0; i < len; i++) { const o = add(chain, link, gold); o.position.copy(down).multiplyScalar((i + .3) / len); o.position.z += Math.sin((i + .3) / len * 3.14) * .05; o.scale.y = 1.35; o.quaternion.setFromUnitVectors(V(0, 1, 0), down.clone().normalize()); o.rotateY(i % 2 ? 1.35 : -.2); }
  join(chain, chain.children.slice(0, 5)); const far = join(chain, chain.children.slice(0, 3)); join(key); join(bow); join(L); join(b);
  // what is inside: a note, closed with a heart of wax
  const note = new T.Group(); b.add(note);
  const paper = phys({ color: 0xfff3e6, emissive: 0xfff0e0, emissiveIntensity: .3, roughness: .7 }, M, env, .9), fold = phys({ color: 0xffe6d3, emissive: 0xffe0cc, emissiveIntensity: .26, roughness: .7 }, M, env, .9), wax = phys({ color: 0xc40018, roughness: .3, clearcoat: 1 }, M, env, 1);
  { const w = .4, h = .27, r = .03, s = new T.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.absarc(w - r, -h + r, r, -1.5708, 0); s.lineTo(w, h - r); s.absarc(w - r, h - r, r, 0, 1.5708); s.lineTo(-w + r, h); s.absarc(-w + r, h - r, r, 1.5708, 3.1416); s.lineTo(-w, -h + r); s.absarc(-w + r, -h + r, r, 3.1416, 4.7124);
    add(note, new T.ExtrudeGeometry(s, { depth: .02, bevelSize: .008, bevelThickness: .008, bevelSegments: 3 }), paper);
    const f = new T.Shape(); f.moveTo(-w + .008, h); f.lineTo(w - .008, h); f.quadraticCurveTo(.06, -.05, 0, -.055); f.quadraticCurveTo(-.06, -.05, -w + .008, h); add(note, new T.ExtrudeGeometry(f, { depth: .006, bevelSize: .006, bevelThickness: .008, bevelSegments: 3 }), fold, 0, 0, .032);
    const seal = dome(.34); seal.scale(.115, .115, .115); add(note, seal, wax, 0, -.045, .046); }
  // warm light that comes out
  const glow = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, color: 0xff6f9f })); glow.position.set(.05, 0, .03); b.add(glow);

  const q0 = new T.Quaternion(), q1 = new T.Quaternion(), qx = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2), qz = new T.Quaternion(), Z = V(0, 0, 1), X = V(1, 0, 0), a = V(0, 0, 0), c = V(0, 0, 0), warm = new T.Color(), cold = new T.Color(0x2a0012), hot = new T.Color(0xff5a94);
  // u: 0 locked, 1 open. sway: how far the key swings. rattle: the bow of the lock shaken. beat: light behind the keyhole. t: seconds
  function pose(u, sway, rattle, beat, t) {
    const take = part(u, .0, .24), push = part(u, .24, .36), twist = part(u, .38, .5), pop = part(u, .5, .6), lidn = part(u, .58, .86), gift = part(u, .7, 1), away = part(u, .52, .8);
    chain.rotation.z = sway + take * .1; far.visible = u < .02;
    qz.setFromAxisAngle(Z, sway * 1.35 - .1); a.copy(down).applyAxisAngle(Z, sway).add(hook); a.y -= .13; a.z += .03; q0.copy(qz);
    q1.setFromAxisAngle(Z, -twist * 1.5708).multiply(qx); c.set(0, -.02, zf + .93 - push * .4);
    key.position.lerpVectors(a, c, take); key.position.z += Math.sin(take * Math.PI) * .3; key.quaternion.copy(q0).slerp(q1, part(u, .04, .24));
    bow.position.y = pop * .17 + rattle * .02; bow.rotation.y = -pop * .55 - lidn * .25; bow.rotation.z = rattle * .05;
    lid.rotation.y = -lidn * 2.2; const s = mix(.9, .6, away); b.scale.setScalar(s); b.position.set(away * .4, mix(-.2, -.08, away), 0); b.rotation.set(0, away * .42, 0);
    note.visible = glow.visible = lidn > .02; bed.visible = cover.visible = lidn > 0; const fl = Math.sin(t * 1.5) * .02 * gift; note.scale.setScalar(mix(.72, 1.18, gift)); note.position.set(.03 * gift, mix(0, .06, gift) + fl, mix(-.01, .42, gift)); note.rotation.set(-.08 * gift, fl * 2 - .1 * gift, mix(0, -.12, gift) + fl);
    velvet.emissiveIntensity = lidn * (.34 + .06 * Math.sin(t * 2.2)); glow.material.opacity = lidn * .75; glow.scale.setScalar(.75 + lidn * .4 + .04 * Math.sin(t * 2.2));
    hole.color.copy(warm.copy(cold).lerp(hot, cl(beat + part(u, .36, .5))));
  }
  pose(0, 0, 0, 0, 0);
  return { g, M, pose, glow: glow.material, rest: new T.Quaternion().setFromEuler(new T.Euler(.1, -.34, .05)) };
}
