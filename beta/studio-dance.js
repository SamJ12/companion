// V6.61.0 Studio Dance: on "Butt & thighs" in the physics studio (smart-jiggle.js) she dances one clip, over and over, until the tab or the
// studio is left. The file is fetched the first time the studio opens. Nothing runs in between: the engine loops it like any other clip.
const NAME = 'studio_twerk';
let file = null, want = false;
export const load = () => file ||= fetch(new URL('./studio/twerk.json?v=6610', import.meta.url)).then(r => { if (!r.ok) throw Error('studio dance ' + r.status); return r.json(); }).catch(e => { file = null; throw e; });

function build(a, c) {   // same retargeting as the engine's own clips
  const some = Object.values(a.clips || {})[0]; if (!some) return null;
  const of = end => Object.values(a.clips).flatMap(x => x.tracks).find(t => t.name.endsWith(end))?.constructor, Q = of('.quaternion'), P = of('.position'); if (!Q || !P) return null;
  const flip = a.S === -1, tracks = [];
  for (const t of c.tracks) {
    const n = a.vrm.humanoid.getNormalizedBoneNode(t.b); if (!n) continue;
    tracks.push(t.p === 'q' ? new Q(n.name + '.quaternion', t.t, t.v.map((x, i) => flip && i % 2 === 0 ? -x : x)) : new P(n.name + '.position', t.t, t.v.map((x, i) => (flip && i % 3 !== 1 ? -x : x) * a.hipsWorldH)));
  }
  const clip = new some.constructor(NAME, c.duration, tracks); clip.userData = {}; return clip;
}
export function dance(on) {
  want = on; const a = window.__av;
  if (!on) { if (a?.performing === NAME) a.stopPerform(); return; }
  load().then(c => {
    const a = window.__av; if (!want || !a?.vrm || !a.mixer || a.performing === NAME) return;
    a.clips[NAME] ||= build(a, c); if (!a.clips[NAME]) { delete a.clips[NAME]; return; }
    a.danceTo(NAME, 1, .6);
  }).catch(e => console.warn('studio dance', e));
}
