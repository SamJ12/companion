// V6.12.5 Storage: a card in Settings that shows what this app keeps on the device and what takes the room.
// Two storages: the big one (IndexedDB: models, music, pictures) and the quick one (localStorage: chats, scores, settings),
// which holds only about 5 MB and is the one that fills up. Only sizes are read, nothing is sent and nothing is deleted.

export const KINDS = [
  ['models', '3D models', '#7a6bff'], ['music', 'Music and songs', '#ff2d6b'], ['pics', 'Pictures and places', '#1fa8e6'],
  ['voice', 'Voice recordings', '#00b8a0'], ['moves', 'Moves and poses', '#ff9f0a'], ['chat', 'Chats, scores and settings', '#34c759'], ['rest', 'The app itself', '#8e8e98']
];
export function size(v) {
  if (v == null) return 0; if (typeof v === 'string') return v.length; if (typeof v !== 'object') return 8;
  if (typeof Blob !== 'undefined' && v instanceof Blob) return v.size; if (v instanceof ArrayBuffer) return v.byteLength; if (ArrayBuffer.isView(v)) return v.byteLength;
  let n = 0; for (const [k, x] of Array.isArray(v) ? v.entries() : Object.entries(v)) n += String(k).length + size(x); return n;
}
export function human(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(n < 1e10 ? 1 : 0) + ' GB'; if (n >= 1e6) return (n / 1e6).toFixed(n < 1e7 ? 1 : 0) + ' MB'; return Math.max(n ? 1 : 0, Math.round(n / 1e3)) + ' KB';
}
// one record of the big storage: which kind, and what to call it. name(id) knows the characters.
export function sort(key, v, name = id => id) {
  key = String(key); const at = p => key.slice(p.length), type = v?.blob?.type || (typeof Blob !== 'undefined' && v instanceof Blob ? v.type : '') || '';
  if (key.startsWith('m:')) return ['models', name(at('m:')) || v?.name || 'Model'];
  if (key === 'last') return ['models', v?.name || 'Model'];
  if (key.startsWith('mu:')) return ['music', v?.name || 'Background music']; if (key.startsWith('rh:')) return ['music', v?.name || 'Dance song'];
  if (key === 'bg:custom') return ['pics', 'Your background']; if (key.startsWith('bg:')) { const id = key.split(':')[2]; return ['pics', id ? 'Places with ' + name(id) : 'Places']; }
  if (key.startsWith('hero/')) return ['pics', 'Profile picture of ' + name(at('hero/'))];
  if (/^motion|pose/.test(key)) return ['moves', 'Your own moves']; if (key.startsWith('settings/')) return ['chat', key === 'settings/room' ? 'Moved here from quick storage' : 'Settings'];
  if (/^image/.test(type)) return ['pics', 'Pictures']; if (/^video/.test(type)) return ['pics', 'Videos'];
  return ['voice', 'Voice recordings'];
}
// one entry of the quick storage
export function quick(key) {
  const k = key.replace(/^companion-beta:/, '').replace(/^cmp_/, '');
  if (/(^|_)hist$/.test(k)) return 'Chats'; if (/(^|_)(mem|rel)$|^diary|^life|^aware|^lastTalk|^visit|^momlog/.test(k)) return 'Her memories and diary';
  if (/^(mo|selfie|hero|snap|pic)_|thumb|^cv/.test(k)) return 'Moment pictures and selfies'; if (/^rh_|^pool|^dance|beta_(together|daily)/.test(k)) return 'Scores and daily tasks';
  return 'Settings';
}

function all(name) {   // every record of one database, without ever creating it
  return new Promise(ok => {
    const out = []; let r; try { r = indexedDB.open(name); } catch { return ok(out); }
    r.onupgradeneeded = () => r.transaction.abort(); r.onerror = r.onblocked = () => ok(out);
    r.onsuccess = () => { const db = r.result; try { const tx = db.transaction('models', 'readonly'), c = tx.objectStore('models').openCursor(); c.onsuccess = () => { const x = c.result; if (!x) return; if (!x.value?.betaDeleted) out.push([x.key, x.value]); x.continue(); }; tx.oncomplete = tx.onerror = tx.onabort = () => { db.close(); ok(out); }; } catch { db.close(); ok(out); } };
  });
}
// how much still fits in the quick storage: tried out with a placeholder that is removed right away
function room() {
  const K = '~room', fits = n => { try { localStorage.setItem(K, 'x'.repeat(n)); return true; } catch { return false; } }; let lo = 0, hi = 5.3e6;
  try { if (!fits(2000)) return 0; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2 | 0; if (fits(m)) lo = m; else hi = m; } return lo; } finally { try { localStorage.removeItem(K); } catch { } }
}
export async function measure(name) {
  const kinds = Object.fromEntries(KINDS.map(k => [k[0], { bytes: 0, items: new Map() }])), add = (kind, label, n) => { const k = kinds[kind]; k.bytes += n; k.items.set(label, (k.items.get(label) || 0) + n); };
  let moved = 0;
  for (const db of ['companion-beta', 'companion']) for (const [key, v] of await all(db)) { const n = size(v), [kind, label] = sort(key, v, name); if (key === 'settings/room') moved = n; add(kind, label, n); }
  let used = 0; const seen = Object.keys(localStorage).filter(k => k !== '~room'); for (const k of seen) { const n = k.length + (localStorage.getItem(k) || '').length; used += n; add('chat', quick(k), n); }
  const free = room(), est = await (navigator.storage?.estimate?.().catch(() => null) ?? null); let sum = 0; for (const k of KINDS) sum += kinds[k[0]].bytes;
  if (est?.usage > sum + 5e5) { kinds.rest.bytes = est.usage - sum; kinds.rest.items.set('App files the browser keeps', est.usage - sum); sum = est.usage; }
  return { total: sum, quota: est?.quota || 0, quick: { used, free, part: used + free ? used / (used + free) : 0 }, moved, kinds };
}

const css = `#stcard{scroll-margin-top:92px;gap:0!important;padding-bottom:6px!important}#stcard button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;text-align:left;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent}
#stcard .top{display:block;padding:12px 0 12px}#stcard .num{display:flex;align-items:baseline;justify-content:space-between;gap:12px}#stcard .num b{font-size:27px;font-weight:600;letter-spacing:-.035em;font-variant-numeric:tabular-nums}#stcard .num span{margin-right:auto;font-size:14px;color:var(--dim)}
#stcard .bar{display:flex;gap:2px;height:12px;border-radius:6px;overflow:hidden;margin-top:12px;background:rgba(128,128,140,.2)}#stcard .bar i{min-width:3px;transition:flex-grow .8s cubic-bezier(.2,.9,.25,1)}
#stcard .more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.9,.25,1)}#stcard.on .more{grid-template-rows:1fr}#stcard .more>div{overflow:hidden;min-height:0;visibility:hidden;transition:visibility .45s}#stcard.on .more>div{visibility:visible}
#stcard .k{display:flex;align-items:center;gap:10px;min-height:46px;border-top:.5px solid rgba(128,128,140,.28);font-size:15.5px}#stcard .k i{width:11px;height:11px;border-radius:50%;flex:none}#stcard .k span{flex:1;min-width:0}#stcard .k em{font-style:normal;color:var(--dim);font-variant-numeric:tabular-nums}
#stcard .k svg,#stcard .num svg{flex:none;width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.5;transition:transform .35s}#stcard [aria-expanded=true]>svg,#stcard [aria-expanded=true] .num svg{transform:rotate(90deg)}
#stcard ul{list-style:none;margin:0;padding:0 0 8px 21px}#stcard li{display:flex;justify-content:space-between;gap:14px;padding:5px 0;font-size:14px;color:var(--dim)}#stcard li span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#stcard li em{font-style:normal;flex:none;font-variant-numeric:tabular-nums}
#stcard .q{border-top:.5px solid rgba(128,128,140,.28);padding:13px 0 8px;font-size:15.5px}#stcard .q div{display:flex;justify-content:space-between}#stcard .q .bar{display:block;height:8px;margin:9px 0 10px}#stcard .q .bar i{display:block;height:100%;border-radius:6px;min-width:0}#stcard .q p{margin:0;font-size:14px;line-height:1.4;color:var(--dim)}
@media (prefers-reduced-motion:reduce){#stcard *{transition:none!important}}`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), GO = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4"/></svg>';
export function install({ names = () => ({}) } = {}) {
  const reset = document.querySelector('#hardreset')?.closest('.grp'); if (!reset || document.querySelector('#stcard')) return;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const card = document.createElement('div'); card.id = 'stcard'; card.className = 'grp';
  card.innerHTML = `<h3><i class="ico" style="--ic:#8e8e98"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg></i>Storage</h3><button type="button" class="top" aria-expanded="false"><div class="num"><b>Checking…</b><span></span>${GO}</div><div class="bar"></div></button><div class="more"><div></div></div>`;
  reset.before(card); const top = card.querySelector('.top'), body = card.querySelector('.more>div'); let busy = false, at = 0;
  async function refresh() {
    if (busy || Date.now() - at < 4000) return; busy = true;
    try {
      const n = names(), m = await measure(id => n[id] || (id === 'shibu' ? 'Shibu' : '')), list = KINDS.map(([id, t, c]) => ({ id, t, c, ...m.kinds[id] })).filter(k => k.bytes > 0).sort((a, b) => b.bytes - a.bytes), open = new Set([...card.querySelectorAll('.k[aria-expanded=true]')].map(b => b.dataset.k));
      card.querySelector('.num b').textContent = human(m.total); card.querySelector('.num span').textContent = m.quota > m.total ? 'of up to ' + human(m.quota) : 'used';
      card.querySelector('.bar').innerHTML = list.map(k => `<i style="background:${k.c};flex:${k.bytes} 1 0"></i>`).join('');
      const p = Math.round(m.quick.part * 100), full = p >= 97 || !m.quick.free, col = full ? '#ff453a' : p >= 80 ? '#ff9f0a' : '#34c759';
      body.innerHTML = list.map(k => `<button type="button" class="k" data-k="${k.id}" aria-expanded="${open.has(k.id)}"><i style="background:${k.c}"></i><span>${k.t}</span><em>${human(k.bytes)}</em>${GO}</button><ul${open.has(k.id) ? '' : ' hidden'}>${[...k.items].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([t, b]) => `<li><span>${esc(t)}</span><em>${human(b)}</em></li>`).join('')}</ul>`).join('')
        + `<div class="q"><div><span>Quick storage</span><b style="font-weight:600;color:${col}">${full ? 'Full' : p + '% full'}</b></div><div class="bar"><i style="width:${Math.max(2, p)}%;background:${col}"></i></div><p>For chats, scores and settings. It is small on every phone. ${m.moved > 200 ? `What no longer fits is kept in the big storage instead: ${human(m.moved)} so far. It is safe there.` : full ? 'From now on, what no longer fits is kept in the big storage instead.' : 'If it ever fills up, the rest goes to the big storage by itself.'}</p></div>`;
      at = Date.now();
    } catch (e) { console.warn('storage view', e); card.querySelector('.num b').textContent = "Can't be read here"; } finally { busy = false; }
  }
  card.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); if (b === top) { card.classList.toggle('on', on); if (on) { refresh(); setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); } } else b.nextElementSibling.hidden = !on; });
  new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)) refresh(); }).observe(card);
  window.__storage = { measure, refresh };
}
