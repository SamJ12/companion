// V6.44.0 Her Faces: the face of the character in Heartbeat 3. Sam chooses it for each stage in the tab Face of the card (heart-moves.js): the same faces as in
// My poses (FACES in pose-editor.js), alive, and as strong as he wants. performance.js draws them (avatar.sceneFace) with whatever the model's face can do.
// Without a face everything is as it was: eyes shut in A1 and A2. With one the eyes are open and blink by themselves, unless the face itself shuts them.
import { FACES } from './pose-editor.js?v=6440';
export { FACES };
export const START = 150, LEAST = 50, MOST = 200;   // percent
export const none = () => ({ key: '', power: START });
export const clean = o => FACES.some(f => f[2].key === o?.key) ? { key: o.key, power: Math.min(MOST, Math.max(LEAST, Math.round(+o.power) || START)) } : none();
// what performance.js needs, made once per choice: the same object as long as nothing was changed
let last = null; export function faceOf(m) { if (!m?.key) return null; if (last?.key !== m.key || last.power !== m.power / 100) last = { ...FACES.find(f => f[2].key === m.key)[2], power: m.power / 100 }; return last; }
