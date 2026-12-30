// V6.49.2 Ghost: the NPC in Heartbeat (heartbeat.js, `bring`) is only a trace of somebody: one can see through his body to whoever is in front of him, his
// outline is drawn clearly, and only the head (with everything that hangs on it: hair, hat) is solid. Every mesh is split once, by its triangles, into head and
// body. The body is drawn after everything else, three times: first only its depth, so that nothing of its inside or its far side shows, then a faint skin that
// is brighter where it turns away, then the outline: the same body a few pixels bigger, seen from inside, so only its edge looks out.
// V6.49.3, Sam: the head too. solidHead: true brings back the solid one of V6.49.2
const SHOW = { solidHead: false, colour: [.62, .84, 1], skin: .05, edge: .5, line: .95, px: 2.6 };   // skin: how much is there in the middle, edge: towards the edge, px: thickness of the outline
const VERT = `uniform float grow; uniform vec2 screen; varying vec3 vN, vV; varying vec2 vU;
#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
void main() {
  vU = uv;
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vN = normalize(transformedNormal); vV = -mvPosition.xyz;
  // (the engine turns the normals round for a mesh seen from inside: turned back here)
  if (grow > 0.) { vec2 d = (projectionMatrix * vec4(-vN, 0.)).xy * screen; float l = length(d); if (l > 1e-5) gl_Position.xy += d / l * grow / screen * 2. * gl_Position.w; }
}`;
const FRAG = `uniform vec3 colour; uniform float skin, edge, line, cut; uniform sampler2D map; varying vec3 vN, vV; varying vec2 vU;
void main() {
  if (cut > 0. && texture2D(map, vU).a < cut) discard;
  float f = 1. - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(colour, line > 0. ? line : skin + edge * f * f * f);
}`;
const under = (b, head) => { for (; b; b = b.parent) if (b === head) return true; return false; };
// the triangles of a geometry in two lists. of(i): how much of point i hangs on the head
export function split(index, count, groups, of) {
  const at = index ? i => index.getX(i) : i => i, out = { head: { list: [], groups: [] }, body: { list: [], groups: [] } };
  for (const g of groups.length ? groups : [{ start: 0, count, materialIndex: 0 }]) {
    const a = out.head.list.length, b = out.body.list.length, end = Math.min(count, g.start + g.count);
    for (let i = g.start; i + 2 < end; i += 3) { const x = at(i), y = at(i + 1), z = at(i + 2); (of(x) + of(y) + of(z) > 1.5 ? out.head : out.body).list.push(x, y, z); }
    out.head.groups.push([a, out.head.list.length - a, g.materialIndex]); out.body.groups.push([b, out.body.list.length - b, g.materialIndex]);
  }
  return out;
}
export function makeGhost(vrm, kit, gl) {   // -> { size() }
  const { Geo, Attr, Shader } = kit, head = vrm.humanoid.getRawBoneNode('head'), screen = { value: { x: 1, y: 1 } }, meshes = [], made = new Map(); vrm.scene.traverse(m => { if (m.isMesh && m.geometry?.attributes.position) meshes.push(m); });
  const paint = (kind, cut, map) => {
    const key = kind + cut + (map?.uuid || ''); if (made.has(key)) return made.get(key);
    const u = { grow: { value: kind === 'line' ? SHOW.px : 0 }, screen, colour: { value: SHOW.colour }, skin: { value: SHOW.skin }, edge: { value: SHOW.edge }, line: { value: kind === 'line' ? SHOW.line : 0 }, cut: { value: cut }, map: { value: map } };
    const m = new Shader({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: kind === 'depth', side: kind === 'line' ? 1 : kind === 'depth' ? 2 : 0 }); if (kind === 'depth') m.colorWrite = false; m.toneMapped = false; made.set(key, m); return m;
  };
  // V6.50.1: all of the body in one piece per picture it needs (nearly always one), on one skeleton of its own. Before, every mesh of the model was drawn three
  // times and had its bones worked out by itself: 195 draw calls for 65 meshes. The place each mesh was bound at is baked into its points
  const one = meshes.find(m => m.isSkinnedMesh && m.skeleton), M4 = vrm.scene.matrixWorld.constructor, piles = new Map(), keep = new Set(), v = vrm.scene.position.clone(), still = new M4(); if (!one) return { size() { } };
  for (const m of meshes) {
    const g = m.geometry, A = g.attributes, I = A.skinIndex, W = A.skinWeight, skinned = m.isSkinnedMesh && I && W, on = skinned ? m.skeleton.bones.map(b => under(b, head)) : null, all = !skinned && under(m, head) ? 1 : 0;
    const of = !SHOW.solidHead ? () => 0 : skinned ? i => { let s = 0; for (let j = 0; j < 4; j++) if (on[I.getComponent(i, j)]) s += W.getComponent(i, j); return s; } : () => all, two = split(g.index, g.index ? g.index.count : A.position.count, g.groups, of); m.castShadow = false;
    const mats = [].concat(m.material), mat = mats.find(x => !x.isOutline) || mats[0], see = mat.transparent || mat.alphaTest > 0, map = see && mat.map || null; if (!m.visible) continue;
    const list = mats.length > 1 && mats.some(x => x.isOutline) ? two.body.list.slice(0, two.body.groups[0][1]) : two.body.list;
    if (list.length) { const k = map ? map.uuid : ''; if (!piles.has(k)) piles.set(k, { map, parts: [], points: 0, count: 0 }); const p = piles.get(k); p.parts.push({ m, list, skinned }); p.points += A.position.count; p.count += list.length; if (map) keep.add(map.source || map); }
    if (two.head.list.length) { const n = g.clone(); n.setIndex(new Attr(new Uint32Array(two.head.list), 1)); n.clearGroups(); if (g.groups.length) for (const x of two.head.groups) n.addGroup(...x); m.geometry = n; for (const x of mats) for (const q of Object.values(x)) if (q?.isTexture) keep.add(q.source || q); } else m.visible = false;
  }
  const bones = [], turned = [], seen = new Map(), joint = (b, inv) => { const k = b.uuid + inv.elements.map(e => e.toFixed(5)).join(); if (!seen.has(k)) { seen.set(k, bones.length); bones.push(b); turned.push(inv.clone()); } return seen.get(k); }, drawn = [];
  for (const { map, parts, points, count } of piles.values()) {
    const P = new Float32Array(points * 3), N = new Float32Array(points * 3), T = new Float32Array(points * 2), SI = new Uint16Array(points * 4), SW = new Float32Array(points * 4), X = new Uint32Array(count); let o = 0, x = 0;
    for (const { m, list, skinned } of parts) {
      const A = m.geometry.attributes, n = A.position.count, to = skinned ? m.skeleton.bones.map((b, i) => joint(b, m.skeleton.boneInverses[i])) : [joint(m, still)], bind = skinned && !m.bindMatrix.equals(still) ? m.bindMatrix : null;
      for (let i = 0; i < n; i++) {
        const k = o + i; v.fromBufferAttribute(A.position, i); if (bind) v.applyMatrix4(bind); v.toArray(P, k * 3); if (A.normal) { v.fromBufferAttribute(A.normal, i); if (bind) v.transformDirection(bind); v.toArray(N, k * 3); } if (map && A.uv) { T[k * 2] = A.uv.getX(i); T[k * 2 + 1] = A.uv.getY(i); }
        if (skinned) for (let j = 0; j < 4; j++) { SI[k * 4 + j] = to[A.skinIndex.getComponent(i, j)] || 0; SW[k * 4 + j] = A.skinWeight.getComponent(i, j); } else { SI[k * 4] = to[0]; SW[k * 4] = 1; }
      }
      for (const i of list) X[x++] = i + o; o += n;
    }
    const g = new Geo(); for (const [k, a, n] of [['position', P, 3], ['normal', N, 3], ['uv', T, 2], ['skinIndex', SI, 4], ['skinWeight', SW, 4]]) g.setAttribute(k, new Attr(a, n)); g.setIndex(new Attr(X, 1));
    for (const [order, kind] of [[900, 'depth'], [901, 'skin'], [902, 'line']]) { const y = new one.constructor(g, paint(kind, map ? .5 : 0, map)); vrm.scene.add(y); drawn.push(y); y.frustumCulled = false; y.renderOrder = order; }
  }
  const rig = new one.skeleton.constructor(bones, turned); for (const y of drawn) y.bind(rig, new M4());   // all pieces share the bones, so they are worked out once
  // what nobody sees any more: the model's own pictures, up to hundreds of MB on a detailed character
  for (const m of meshes) for (const x of [].concat(m.material)) for (const q of [...Object.values(x), ...Object.values(x.uniforms || {}).map(u => u?.value)]) if (q?.isTexture && !keep.has(q.source || q)) { try { q.image?.close?.(); } catch { } q.dispose(); }
  for (const m of meshes) if (!m.visible && m.isSkinnedMesh && !m.children.length) m.removeFromParent();
  const size = () => { const c = gl.domElement; screen.value.x = c.width / (gl.getPixelRatio() || 1); screen.value.y = c.height / (gl.getPixelRatio() || 1); }; size(); return { size };
}
