// V6.10.0 Pool Night: opens the 3D pool table (beta/pool/) over the app and hands it the character on stage:
// her model, her name, what she's wearing and her voice. The app's own 3D rests while the table is open.
import { records } from './storage.js?v=535';

let frame = null, was = false, day = { d: '', n: 0 };
const id = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const XP = [6, 10, 15];

window.__poolHost = {
  id, sample: 'shibu.vrm', clips: 'anims/',
  name: () => (document.querySelector('#cname')?.textContent || '').trim() || 'Shibu',
  model: async () => { try { return (await records('readonly', s => s.get('m:' + id())))?.blob || null; } catch { return null; } },
  // which pieces of her are showing right now (wardrobe switches), in the order they appear in her model
  wear: () => {
    const root = window.__av?.vrm?.scene, out = []; if (!root) return null;
    root.traverse(o => { if (!o.isMesh) return; let v = true; for (let x = o; x && x !== root; x = x.parent) if (x.visible === false) v = false; out.push({ n: o.name, v, m: [].concat(o.material || []).map(m => m?.visible !== false) }); });
    return out;
  },
  speak: text => { try { window.__voice?.speak(text)?.catch?.(() => {}); } catch { } },
  win: level => { const d = new Date().toDateString(); if (day.d !== d) day = { d, n: 0 }; day.n++; try { window.__betaXP?.(Math.max(1, Math.round((XP[level] || 6) * (day.n > 3 ? .5 : 1)))); } catch { } },   // after 3 wins a day: half
  close
};
function open() {
  if (frame) return;
  try { window.__voice?.unlock?.(); } catch { }
  frame = document.createElement('iframe'); frame.id = 'poolframe'; frame.title = 'Pool Night'; frame.allow = 'autoplay'; frame.src = 'beta/pool/index.html?v=6100';
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:90;background:#170d13';
  document.body.append(frame); const av = window.__av; if (av) { was = !!av.paused; av.paused = true; }
}
function close() { if (!frame) return; try { window.__voice?.stop?.(); } catch { } frame.remove(); frame = null; const av = window.__av; if (av) av.paused = was; }
window.__pool = { open, close };
