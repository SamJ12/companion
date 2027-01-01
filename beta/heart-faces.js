// V6.44.0 Her Faces: the face of the character in Heartbeat 3. Sam chooses it for each stage in the tab Face of the card (heart-moves.js): the same faces as in
// My poses (FACES in pose-editor.js), alive, and as strong as he wants. performance.js draws them (avatar.sceneFace) with whatever the model's face can do.
// Without a face everything is as it was: eyes shut in A1 and A2. With one the eyes are open and blink by themselves, unless the face itself shuts them.
// V6.45.0 Face Maker: his own faces, { key, name, values }, kept together in faces.json. They are drawn exactly as they were made. controls(): everything
// the face of this model can do; 'm:Name' is one of the model's own shapes, and simply does nothing on a model that doesn't have it.
import { FACES } from './pose-editor.js?v=6660';
export { FACES };
export const START = 150, LEAST = 50, MOST = 200, NAME = 24, MANY = 60;   // percent; letters; faces
const own = (l, k) => (l || []).find(f => f.key === k), num = x => Number.isFinite(+x) ? +x : 0;
export const none = () => ({ key: '', power: START });
export const clean = (o, l) => FACES.some(f => f[2].key === o?.key) || own(l, o?.key) ? { key: o.key, power: Math.min(MOST, Math.max(LEAST, Math.round(+o.power) || START)) } : none();
export const cleanOwn = l => (Array.isArray(l) ? l : []).filter(f => /^my\w+$/.test(f?.key)).slice(0, MANY).map((f, i) => ({ key: f.key, name: String(f.name || '').replace(/\s+/g, ' ').trim().slice(0, NAME) || 'Face ' + (i + 1), values: tidy(f.values) }));
export function tidy(v) { const o = {}; for (const k in v || {}) { if (!/^(m:.{1,90}|[a-zA-Z]{2,9})$/.test(k)) continue; const x = Math.round(Math.min(1, Math.max(/^look/.test(k) ? -1 : 0, num(v[k]))) * 100) / 100; if (x) o[k] = x; } return o; }
// what performance.js needs, or null
export function faceOf(m, l) { if (!m?.key) return null; const mine = own(l, m.key), f = mine || FACES.find(f => f[2].key === m.key)?.[2]; return f ? { ...f, exact: !!mine, power: m.power / 100 } : null; }

const GROUPS = {
  Mouth: { smile: 'Smile', frown: 'Corners down', aa: 'Open', oh: 'Round', ou: 'Purse', ee: 'Wide', ih: 'Half open', press: 'Press', chin: 'Chin up', dimple: 'Dimples' },
  Eyes: { blink: 'Close', narrow: 'Squint', wide: 'Wide open', lookY: 'Look up, down', lookX: 'Look sideways' },
  Brows: { inner: 'Inner up', outer: 'Outer up', down: 'Down' }, Cheeks: { cheek: 'Raise', sneer: 'Wrinkle nose' },
  Mood: { happy: 'Happy', relaxed: 'Relaxed', angry: 'Angry', sad: 'Sad', surprised: 'Surprised' } };
// is this shape one of the face? Where it moves the skin, that skin has to hang on the head
function onFace(mesh, i, head) {
  const under = b => { for (; b; b = b.parent) if (b === head) return true; return false; }, g = mesh.geometry, d = g.morphAttributes?.position?.[i], I = g.attributes.skinIndex, W = g.attributes.skinWeight; if (!d) return false; if (!I || !mesh.skeleton) return under(mesh);
  const of = mesh.skeleton.bones.map(under); let yes = 0, no = 0; for (let v = 0, hop = Math.max(1, Math.floor(d.count / 6000)); v < d.count; v += hop) { if (Math.abs(d.getX(v)) + Math.abs(d.getY(v)) + Math.abs(d.getZ(v)) < 1e-5) continue; let best = 0; for (let j = 1; j < 4; j++) if (W.getComponent(v, j) > W.getComponent(v, best)) best = j; of[I.getComponent(v, best)] ? yes++ : no++; } return yes > no;
}
export function controls(a) {   // -> { group: [[key, name]] }
  const rig = a.faceRig, has = new Set([...(rig?.found || []), ...(rig?.presets || []), 'lookX', 'lookY']), out = {}, more = new Map(), head = a.vrm.humanoid.getRawBoneNode('head');
  for (const { kind } of rig?.bones || []) for (const k of kind === 'corner' ? ['smile', 'frown'] : kind === 'cheek' ? ['cheek'] : [kind === 'outer' ? 'outer' : 'inner', 'down']) has.add(k);
  for (const k of ['aa', 'oh', 'ee', 'ou', 'ih', 'blink']) if (a.has(k)) has.add(k); if (rig?.blink) has.add('blink'); if (rig?.jaw) has.add('aa');
  for (const g in GROUPS) { const l = Object.entries(GROUPS[g]).filter(([k]) => has.has(k)); if (l.length) out[g] = l; }
  a.vrm.scene.traverse(m => { if (m.isMesh && m.morphTargetInfluences) for (const [n, i] of Object.entries(m.morphTargetDictionary || {})) if (!more.has(n) && n.length <= 90 && onFace(m, i, head)) more.set(n, n.split('.').pop().replace(/^.*?Fcl_/i, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ').trim() || n); });
  if (more.size) out.More = [...more].map(([n, t]) => ['m:' + n, t]); return out;
}
