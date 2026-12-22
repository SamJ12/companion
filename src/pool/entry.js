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
  // her song: it faded out in the app, and comes back in here
  let song = null, muted = false; records('readonly', s => s.get('mu:' + id)).then(rec => { if (!rec?.blob) return; const el = Object.assign(new Audio(URL.createObjectURL(rec.blob)), { loop: true, preload: 'auto' }); let ctx, g, vol = .12; try { vol = +JSON.parse(JSON.parse(localStorage.getItem('companion-beta:cmp_muvol') || 'null') ?? localStorage.getItem('cmp_muvol') ?? '.12') || .12; } catch { }
    song = { start() { if (ctx) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); g = ctx.createGain(); g.gain.value = 0; ctx.createMediaElementSource(el).connect(g).connect(ctx.destination); ctx.resume(); el.play().catch(() => { }); if (!muted) this.fade(1, 3); } catch { } }, fade(k, sec) { if (g) g.gain.setTargetAtTime(k * vol, ctx.currentTime, sec / 3); } }; }).catch(() => { });
  window.__poolCarry = {
    id: () => id, name: () => go?.name || 'Shibu', wear: () => go?.wear || null, bg: () => go?.bg || null, sample: 'shibu.vrm', clips: 'anims/', moves: 'beta/pool/moves.json?v=6108',
    model: async () => { try { return (await records('readonly', s => s.get('m:' + id)))?.blob || null; } catch { return null; } },
    win: level => { try { const w = JSON.parse(sessionStorage.getItem('pool:won') || '[]'); w.push({ id, level }); sessionStorage.setItem('pool:won', JSON.stringify(w)); } catch { } },
    close: () => { song?.fade(0, .45); setTimeout(() => location.replace('beta/'), 480); },
    music: { has: () => !!song, on: () => !muted, set: v => { muted = !v; song?.fade(v ? 1 : 0, .8); }, start: () => song?.start() }
  };
}
import('./game.js');
