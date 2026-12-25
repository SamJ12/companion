// V6.13.36 Physics check: a button under the version in Settings. It runs her as she stands for 20 seconds, switches one part of
// the body physics off at a time, and shows what each part costs on this very phone. Nothing is saved or sent anywhere.
const WARM = 900, RUN = 3000;
export const STEPS = [
  ['Everything on', { sim: 1, skin: 1, chest: 1 }],
  ['Skin not following', { sim: 1, skin: 0, chest: 1 }],
  ['Calculation paused', { sim: 0, skin: 1, chest: 1 }],
  ['Only the chest', { sim: 0, skin: 0, chest: 1 }],
  ['All physics off', { sim: 0, skin: 0, chest: 0 }],
];
// What each part costs, in milliseconds per frame, from how long a frame took in each step
export function costs(ms) { const d = x => Math.max(0, Math.round(x * 10) / 10); return { calculation: d(ms[0] - ms[2]), skin: d(ms[0] - ms[1]), chest: d(ms[3] - ms[4]), all: d(ms[0] - ms[4]) }; }
export function report(rows, info) {
  const c = costs(rows.map(r => r.ms)), L = rows.map(r => `${r.name}: ${Math.round(1000 / r.ms)} fps`);
  return [...L, '', `Cost per frame: skin ${c.skin} ms, calculation ${c.calculation} ms (${rows[0].cpu.toFixed(1)} ms of it on the processor), chest ${c.chest} ms, all together ${c.all} ms`, info].join('\n');
}
const frame = () => new Promise(requestAnimationFrame);
let busy = false;
async function run(card) {
  const J = window.__softJig, av = window.__av, probe = { sim: 1, skin: 1, cpu: 0, n: 0 }, rows = [];
  window.__jigProbe = probe;
  try {
    for (const [name, on] of STEPS) {
      card.textContent = `Physics check: ${name.toLowerCase()}…`; probe.sim = on.sim; probe.skin = on.skin; J.chest(!!on.chest);
      let t = performance.now(); while (performance.now() - t < WARM) await frame();
      probe.cpu = probe.n = 0; t = performance.now(); let n = 0, now = t; while (now - t < RUN) { await frame(); now = performance.now(); n++; }
      if (document.hidden) throw Error('hidden'); rows.push({ name, ms: (now - t) / n, cpu: probe.cpu / Math.max(1, probe.n) });
    }
  } finally { window.__jigProbe = null; try { J.apply(); if (J.body?.U) J.body.U.on.value = J.body.on ? 1 : 0; } catch { } }
  let points = 0; av.vrm.scene.traverse(o => { if (o.isMesh && o.visible) points += (o.geometry.index?.count || o.geometry.attributes.position.count) / 3; });
  const i = av.renderer.info.render, b = J.body; return report(rows, `${b?.nT ? 'Smart Jiggle' : 'Body Mass'}, quality ${av.quality}, her model ${Math.round(points / 1000)}k triangles, ${i.calls} draws, V6.13.37`);
}
async function start() {
  if (busy) return; const J = window.__softJig; busy = true;
  document.querySelectorAll('.sheet.open .x').forEach(b => b.click());
  const box = document.createElement('div'), text = document.createElement('div'), close = document.createElement('button');
  box.style.cssText = 'position:fixed;left:14px;right:14px;top:calc(env(safe-area-inset-top,0px) + 64px);max-width:460px;margin:0 auto;z-index:60;padding:14px 16px;border-radius:18px;background:rgba(18,18,22,.94);color:#fff;font:14px/1.5 system-ui,sans-serif;white-space:pre-wrap';
  text.setAttribute('role', 'status'); close.type = 'button'; close.textContent = 'Close'; close.style.cssText = 'display:none;margin-top:12px;padding:10px 18px;border-radius:12px;background:rgba(255,255,255,.16);color:#fff;font-weight:600'; close.onclick = () => box.remove();
  box.append(text, close); document.body.append(box);
  try { text.textContent = J?.available() && J.body?.on ? await run(text) : 'Turn on Jiggle physics for her first (Wardrobe, at the end of the list), with Body Mass or Smart Jiggle, then try again.'; }
  catch { text.textContent = 'The check was interrupted. Please try again and keep the app open.'; }
  close.style.display = ''; busy = false;
}
export function mount() {
  const v = document.querySelector('#app-version'); if (!v || document.querySelector('#physics-check')) return;
  const b = document.createElement('button'); b.type = 'button'; b.id = 'physics-check'; b.className = 'btn'; b.textContent = 'Physics check (20 seconds)'; b.style.cssText = 'display:block;margin:10px auto'; b.onclick = start; v.after(b);
}
