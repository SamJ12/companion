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
  for (const m of meshes) {
    const g = m.geometry, A = g.attributes, I = A.skinIndex, W = A.skinWeight, skinned = m.isSkinnedMesh && I && W, on = skinned ? m.skeleton.bones.map(b => under(b, head)) : null, all = !skinned && under(m, head) ? 1 : 0;
    const of = !SHOW.solidHead ? () => 0 : skinned ? i => { let s = 0; for (let j = 0; j < 4; j++) if (on[I.getComponent(i, j)]) s += W.getComponent(i, j); return s; } : () => all, two = split(g.index, g.index ? g.index.count : A.position.count, g.groups, of); m.castShadow = false;
    if (!two.body.list.length) continue;
    const part = (list, groups) => { const n = new Geo(); for (const k in A) n.setAttribute(k, A[k]); for (const k in g.morphAttributes) n.morphAttributes[k] = g.morphAttributes[k]; n.morphTargetsRelative = g.morphTargetsRelative; n.setIndex(new Attr(new Uint32Array(list), 1)); for (const x of groups) n.addGroup(...x); n.boundingSphere = g.boundingSphere; n.boundingBox = g.boundingBox; return n; };
    const mats = [].concat(m.material), mat = mats.find(x => !x.isOutline) || mats[0], see = mat.transparent || mat.alphaTest > 0, map = see && mat.map || null, solid = mats.length > 1 && mats.some(x => x.isOutline) ? two.body.list.slice(0, two.body.groups[0][1]) : two.body.list, body = part(solid, []);
    for (const [order, kind] of [[900, 'depth'], [901, 'skin'], [902, 'line']]) {
      const x = new m.constructor(body, paint(kind, map ? .5 : 0, map)); x.position.copy(m.position); x.quaternion.copy(m.quaternion); x.scale.copy(m.scale); if (skinned) { x.bindMode = m.bindMode; x.bind(m.skeleton, m.bindMatrix); } if (m.morphTargetInfluences) { x.morphTargetInfluences = m.morphTargetInfluences; x.morphTargetDictionary = m.morphTargetDictionary; }
      x.frustumCulled = false; x.renderOrder = order; x.visible = m.visible; m.parent.add(x);
    }
    if (two.head.list.length) m.geometry = part(two.head.list, g.groups.length ? two.head.groups : []); else m.visible = false;
  }
  const size = () => { const c = gl.domElement; screen.value.x = c.width / (gl.getPixelRatio() || 1); screen.value.y = c.height / (gl.getPixelRatio() || 1); }; size(); return { size };
}
