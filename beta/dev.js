// V6.62.0 Developer Mode: what only Sam sees. The features stay in the app; for everybody else they aren't there.
//
// - Who is the developer, the server says (`dev` in /me, the role of the account). Only then Settings has the group "Developer".
//   That hides things, it doesn't protect them: whoever reads the app's code can find them. So nothing secret belongs behind it. What must really
//   be forbidden to others, the server has to refuse.
// - It starts as User, for Sam too, until he switches.
// - Three states for a feature: developer mode with its switch on: there. Switch off, or "User": not there. Everybody else: never there.
// - Not there means: no button in the page and its file isn't even loaded (`load`). Switching works at once; a file that was loaded before is
//   gone at the next start. For a speed test as a user, start the app again after switching.
// - `tell`: the feature has no button of its own; its file is told on(true) or on(false) instead (tail.js, a row in the wardrobe).
// - A new one: a line in FEATURES. Has it a button, the feature makes it and hands it over with button(id, element), instead of putting it into the page
//   itself. Has it a file of its own, `load` brings it, and nothing else may import it. Never ask in a running animation: on() reads the settings.
import { read, write } from './keep.js?v=61205';
import { ask } from './browse-net.js?v=6590';

export const FEATURES = [
  { id: 'red', name: 'Red screen', note: 'The round button on the right' },
  { id: 'scenes', name: 'Animation test', note: 'The red room: try, swap and save animations' },
  { id: 'motion', name: 'Text to Animation', note: 'The button on the left of the message field', load: () => import('./text-motion.js?v=6660'), find: '#tmgo', home: '#field' },
  { id: 'progress', name: 'Progress', note: 'Level, friends, partners in crime, romance: up and down by hand', load: () => import('./progress.js?v=6650'), find: '#pgbtn', home: 'body' },
  { id: 'tail', name: 'Tail', note: 'Wardrobe, Accessories: upload a tail, it finds its place on every character', load: () => import('./tail.js?v=6700'), tell: true },
];
const KEY = 'cmp_dev', get = () => { const d = read(KEY, null); return d && typeof d === 'object' ? d : {}; }, set = x => write(KEY, { ...get(), ...x });
export const isDev = () => get().role === true, mode = () => isDev() && get().mode === 'dev' ? 'dev' : 'user';
export const on = id => mode() === 'dev' && !get().off?.[id];

const made = new Map(), loading = new Map();
const show = (id, el, home) => { if (on(id)) { if (!el.isConnected) home === document.body ? home.append(el) : home.prepend(el); } else if (el.isConnected) { if (el.getAttribute('aria-pressed') === 'true') el.click(); el.remove(); } };
export function button(id, el) { made.set(id, [el, document.body]); show(id, el, document.body); return el; }
function apply() {
  for (const f of FEATURES) {
    if (f.load && on(f.id) && !loading.has(f.id)) loading.set(f.id, f.load().then(m => { if (f.tell) { made.set(f.id, m); m.on(on(f.id)); return; } const el = document.querySelector(f.find), home = document.querySelector(f.home); if (el && home) { made.set(f.id, [el, home]); show(f.id, el, home); } }).catch(e => { loading.delete(f.id); console.warn('Developer', f.id, e); }));
    const m = made.get(f.id); if (m) f.tell ? m.on(on(f.id)) : show(f.id, ...m);
  }
}
// From the account: browse.js says it each time it asks who this is, and after a recovery key. A phone that never asked since V6.62.0 asks once
export function role(dev) { if (get().role !== !!dev) { set({ role: !!dev }); apply(); paint(); } }
async function first() { if (get().role !== undefined || !read('cmp_browse_me', null)) return; try { role((await ask('GET', '/me', { me: true })).dev); } catch (e) { if (e.status === 403) role(false); } }

const CSS = `#devgrp .seg{grid-template-columns:1fr 1fr;margin:10px 0 4px}#devgrp .dv{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:54px;margin:0}#devgrp .dv small{display:block;opacity:.6;font-size:13px;line-height:1.3}#devgrp .dv input{appearance:none;-webkit-appearance:none;position:relative;flex:none;width:50px!important;min-width:50px;height:30px!important;min-height:30px!important;margin:0;padding:0;border:0;border-radius:15px!important;background:rgba(127,127,127,.4);transition:background .2s;cursor:pointer}#devgrp .dv input::before{display:none}#devgrp .dv input::after{content:"";position:absolute;inset:3px auto auto 3px;width:24px;height:24px;margin:0;border-radius:50%;background:#fff;opacity:1!important;scale:none;transform:translateX(0)!important;transition:transform .25s cubic-bezier(.3,1.3,.5,1)}#devgrp .dv input:checked{background:#30d158}#devgrp .dv input:checked::after{transform:translateX(20px)!important}`;
let box = null;
function paint() {
  const end = document.querySelector('#app-version'); if (!isDev() || !end) { box?.remove(); box = null; return; }
  if (!box) {
    const s = document.createElement('style'); s.textContent = CSS; box = document.createElement('div'); box.className = 'grp'; box.id = 'devgrp'; box.innerHTML = `<h3>Developer</h3><p class="note">Only you see this. User shows the app as everybody else gets it.</p><div class="seg" role="group" aria-label="See the app as"><button type="button" data-m="dev">Developer</button><button type="button" data-m="user">User</button></div><div class="list">${FEATURES.map(f => `<label class="dv"><span>${f.name}<small>${f.note}</small></span><input type="checkbox" data-f="${f.id}"></label>`).join('')}</div>`; box.prepend(s); end.before(box);
    box.addEventListener('click', e => { const m = e.target.closest('[data-m]')?.dataset.m; if (m) { set({ mode: m }); apply(); paint(); } });
    box.addEventListener('change', e => { const f = e.target.dataset.f; if (f) { set({ off: { ...get().off, [f]: !e.target.checked } }); apply(); } });
  }
  const m = mode(); for (const b of box.querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', String(b.dataset.m === m)); box.querySelector('.list').hidden = m !== 'dev'; for (const i of box.querySelectorAll('[data-f]')) i.checked = !get().off?.[i.dataset.f];
}
export function mount() { apply(); paint(); first(); }
