// V6.25.0: between her opening line and the first beat. Everything a song needs later is made ready here: the notes, numbers and
// flashes (note-core.js), the programs and pictures of the party lights and the fever glitter on the graphics chip, her prepared
// dances. Otherwise the first fever, the first big combo or the second dance would load it in the middle of the song. It takes a
// moment on the first song and almost nothing after that. Whatever goes wrong or takes too long, the song starts anyway.
const limit = (p, ms) => Promise.race([Promise.resolve(p).catch(e => console.warn('song ready', e)), new Promise(r => setTimeout(r, ms))]);
async function chip(a) {
  const r = a?.renderer; if (!r?.compileAsync || a.ctxLost) return; const maps = new Set(), all = [a.partyFx, a.stageFx].filter(Boolean);
  for (const g of all) g.traverse(o => { for (const m of [].concat(o.material || [])) for (const k of ['map', 'alphaMap', 'emissiveMap']) if (m[k]?.isTexture) maps.add(m[k]); });
  for (const t of maps) r.initTexture(t); await Promise.all(all.map(g => r.compileAsync(g, a.camera, a.scene)));
}
export async function songReady(round, avatar) { const t = performance.now(); await Promise.all([limit(window.__noteCore?.whenReady(round), 2500), limit(chip(avatar), 1500), limit(window.__danceAhead?.loaded?.(), 1500)]); songReady.took = Math.round(performance.now() - t); setTimeout(() => document.body.classList.contains('songon') && document.body.classList.add('songdeep'), 900); }   // V6.32.0: faded out by then, see smooth-taps.js
