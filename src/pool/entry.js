// The pool game inside the app: the same game files plus the app's own model reader (VRM, GLB, FBX, PMX, archives).
import { openModel } from '../importer.js';
import { glbToVrm } from '../glbrig.js';
import { records } from '../../beta/storage.js';
window.__poolTools = { open: openModel, rig: glbToVrm };

// On phones the game is a page of its own (see beta/pool-host.js): the app left a note saying who is playing and what
// she's wearing. XP is left for the app to hand out when it's back.
if (parent === window) {
  let go = null; try { go = JSON.parse(sessionStorage.getItem('pool:go') || 'null'); } catch { }
  const id = go?.id || 'shibu';
  window.__poolCarry = {
    id: () => id, name: () => go?.name || 'Shibu', wear: () => go?.wear || null, bg: () => go?.bg || null, sample: 'shibu.vrm', clips: 'anims/', moves: 'beta/pool/moves.json?v=6106',
    model: async () => { try { return (await records('readonly', s => s.get('m:' + id)))?.blob || null; } catch { return null; } },
    win: level => { try { const w = JSON.parse(sessionStorage.getItem('pool:won') || '[]'); w.push({ id, level }); sessionStorage.setItem('pool:won', JSON.stringify(w)); } catch { } },
    close: () => location.replace('beta/')
  };
}
import('./game.js');
