// V6.32.5 FOR TESTING ONLY: two buttons for the two big kisses. To take them out: this file and its import in start.js.
// Kiss 1 is the one where it goes dark, Kiss 2 the one where she takes the camera. Like the kisses themselves only for characters whose
// 18+ switch is on. A test doesn't count: her memory of the last kiss and the number of kisses stay as they were.
const box = document.createElement('div'); box.id = 'kisstest'; box.hidden = true;
document.head.append(Object.assign(document.createElement('style'), { textContent: `#kisstest{position:fixed;left:14px;top:calc(var(--st,0px) + 68px);z-index:3;display:flex;gap:8px;transition:opacity .25s}#kisstest[hidden]{display:none}
#kisstest button{height:38px;padding:0 14px;border-radius:19px;font-size:14px;font-weight:600}
#kisstest.busy,body:is(.paged,.carded,.typing,.game,.jstudio-on,.wardopen,.gmenu,.ghub,.dance,.dancepick,.tm-on,.pe-on,.kara-on,.fp-on) #kisstest{opacity:0;pointer-events:none}` }));
async function go(kind) {
  const a = window.__av, r = window.__bond?.rel; if (!a?.vrm || a.performing || a.closeCam || a.grabCam || window.__betaAdult?.() !== true) return;
  const was = [r?.lastKiss, r?.kisses]; box.classList.add('busy');
  try { const end = window.__runStage('kiss', kind); if (r) { [r.lastKiss, r.kisses] = was; window.__bond.persist(); } await end; } finally { box.classList.remove('busy'); }
}
for (const [t, k] of [['Kiss 1', 'close'], ['Kiss 2', 'grab']]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'glass'; b.textContent = t; b.onclick = () => go(k); box.append(b); }
document.body.append(box);
setInterval(() => { const on = window.__betaAdult?.() === true && !!window.__av?.vrm; if (box.hidden === on) box.hidden = !on; }, 1000);
