// V6.64.0 Fast Forward: only in developer mode (dev.js). A small panel to move the level and the three paths up and down by hand, to see what
// unlocks. It changes the real values of the character on stage, the way the app itself does when a step is reached (the moment is noted too,
// because some things, like kisses, ask for it). Before the first change everything is copied; "Back to my real progress" puts exactly that back.
// Nothing runs while it is closed, and for users this file isn't even loaded.
import { read, write } from './keep.js?v=61205';
export const WAYS = ['friend', 'crew', 'romance'];
export const copy = (rel, us) => JSON.parse(JSON.stringify({ xp: rel.xp, celebrated: rel.celebrated ?? 1, kisses: rel.kisses ?? null, paths: rel.paths || null, us: us ?? null }));
export function putBack(rel, c) { rel.xp = c.xp; rel.celebrated = c.celebrated; if (c.kisses == null) delete rel.kisses; else rel.kisses = c.kisses; if (c.paths) rel.paths = JSON.parse(JSON.stringify(c.paths)); else delete rel.paths; }
// one step on a path. s: the engine's own record { pts, tier, moments }, P: its words, gates: the points each step needs. -> moved or not
export function step(s, k, by, P, gates) {
  const t = s.tier[k], n = t + by; if (n < 1 || n > 5) return false; s.moments ||= [];
  if (by > 0) { const m = P.moments[t]; if (m) s.moments.push({ id: m.id, path: k, name: m.name, t: Date.now(), tier: n }); }
  else for (let i = s.moments.length - 1; i >= 0; i--) if (s.moments[i].path === k && s.moments[i].tier === t) { s.moments.splice(i, 1); break; }
  s.tier[k] = n; s.pts[k] = gates[n - 1]; return true;
}
// one level: to the beginning of the next, or of the one before. bond: the engine's own (rel, level, levels' progress)
export function level(bond, by, most) {
  if (by > 0) { if (bond.level >= most) return false; const p = bond.progress; bond.rel.xp += p.need - p.cur; }
  else { if (bond.level <= 1) return false; bond.rel.xp -= bond.progress.cur + 1; bond.rel.xp -= bond.progress.cur; }
  return true;
}

const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V13M10 20V9M16 20V4"/><path d="M20 9V3M17 6h6" stroke-width="1.8"/></svg>';
const CSS = `#pgbtn{position:fixed;right:15px;top:calc(var(--st) + 268px);width:42px;height:42px;border-radius:50%;display:grid;place-items:center;z-index:3;color:var(--ink);transition:opacity .35s,transform .45s cubic-bezier(.16,1,.3,1)}#pgbtn svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}#pgbtn[aria-pressed=true]{background:#fff;color:#111}#pgbtn:active{transform:scale(.9)}
#pgbox{position:fixed;right:15px;bottom:calc(var(--sb) + 98px);width:min(286px,calc(100vw - 82px));z-index:4;padding:16px 16px 12px;border-radius:24px;background:rgb(24,24,29);color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 20px 50px -14px rgba(0,0,0,.7);opacity:0;transform:translateY(12px) scale(.97);transform-origin:100% 0;pointer-events:none;transition:opacity .22s,transform .3s cubic-bezier(.2,.9,.3,1)}#pgbox.on{opacity:1;transform:none;pointer-events:auto}
#pgbox h3{margin:0 0 6px;font-size:15px;font-weight:600}#pgbox .r{display:grid;grid-template-columns:minmax(0,1fr) 40px 40px;gap:8px;align-items:center;padding:9px 0;border-top:1px solid rgba(255,255,255,.1)}#pgbox .r span{font-size:13px;color:#b9b9c2;line-height:1.3}#pgbox .r b{display:block;font-size:16px;font-weight:600;color:#fff}
#pgbox button{min-height:40px;border-radius:14px;background:rgba(255,255,255,.13);color:#fff;font-size:20px;font-weight:500;padding:0}#pgbox button:disabled{opacity:.3}#pgbox .cl{position:absolute;right:8px;top:6px;width:40px;background:none}#pgbox .bk{width:100%;margin-top:8px;font-size:14px}#pgbox p{margin:0;padding:9px 0;border-top:1px solid rgba(255,255,255,.1);font-size:13px;color:#b9b9c2;line-height:1.35}
body:is(.paged,.carded,.typing,.game,.jstudio-on,.wardopen,.gmenu,.ghub,.dance,.dancepick,.kara-on,.poolgo,.fp-on) :is(#pgbtn,#pgbox){opacity:0;pointer-events:none}`;
if (typeof document !== 'undefined' && document.head) {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), data = () => window.__profileData?.(), US = id => 'cmp_us_' + id, KEY = id => 'cmp_devback_' + id;
  const btn = Object.assign(document.createElement('button'), { id: 'pgbtn', type: 'button', className: 'glass', innerHTML: ICON }), box = Object.assign(document.createElement('div'), { id: 'pgbox' });
  btn.setAttribute('aria-label', 'Change progress'); btn.setAttribute('aria-pressed', 'false'); document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const romance = x => x.ways.includes('romance') && window.__betaAdult?.() === true;
  function paint() {
    const x = data(); if (!x) return; const s = x.paths.s, row = (k, name, now, down, up) => `<div class="r"><span>${esc(name)}<b>${esc(now)}</b></span><button type="button" data-k="${k}" data-by="-1" aria-label="${esc(name)} down" ${down ? '' : 'disabled'}>−</button><button type="button" data-k="${k}" data-by="1" aria-label="${esc(name)} up" ${up ? '' : 'disabled'}>+</button></div>`;
    box.dataset.id = x.id; box.innerHTML = `<h3>Progress with ${esc(x.name)}</h3><button type="button" class="cl" aria-label="Close">×</button>` + row('level', 'Level', `${x.bond.level} · ${x.titles[x.bond.stage - 1] || ''}`, x.bond.level > 1, x.bond.level < x.levels)
      + WAYS.map(k => k === 'romance' && !romance(x) ? '<p>Romance: only with a character marked 18+.</p>' : row(k, x.PATHS[k].name, x.PATHS[k].tiers[s.tier[k] - 1], s.tier[k] > 1, s.tier[k] < 5)).join('')
      + `<button type="button" class="bk" ${read(KEY(x.id), null) ? '' : 'disabled'}>Back to my real progress</button>`;
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('button'), x = data(); if (b?.classList.contains('cl')) return btn.click(); if (!b || !x) return; if (box.dataset.id !== x.id) return paint(); const rel = x.bond.rel, D = window.__castDoor; x.paths.s;
    if (b.classList.contains('bk')) { const c = read(KEY(x.id), null); if (!c) return; putBack(rel, c); write(US(x.id), c.us); write(KEY(x.id), null); x.bond.persist(); D?.pill(); D?.ring(); D?.say('Back to your real progress.'); return paint(); }
    const k = b.dataset.k, by = +b.dataset.by; if (!read(KEY(x.id), null)) write(KEY(x.id), copy(rel, read(US(x.id), null)));
    if (k === 'level') { if (!level(x.bond, by, x.levels)) return; rel.celebrated = x.bond.level; x.bond.persist(); if (by > 0) window.__lvup?.(x.bond.level); }
    else { if (k === 'romance' && !romance(x) || !step(x.paths.s, k, by, x.PATHS[k], x.gates)) return; x.bond.persist(); const t = x.paths.s.tier[k], P = x.PATHS[k]; D?.say(`${P.name}: ${P.tiers[t - 1]}${by > 0 && P.unlocks?.[t - 1] ? '. ' + P.unlocks[t - 1] : ''}`); }
    D?.pill(); D?.ring(); paint();
  });
  btn.addEventListener('click', () => { const on = btn.getAttribute('aria-pressed') !== 'true'; btn.setAttribute('aria-pressed', String(on)); if (on) { if (!box.isConnected) document.body.append(box); paint(); requestAnimationFrame(() => box.classList.add('on')); } else box.classList.remove('on'); });
  document.body.append(btn);
}
