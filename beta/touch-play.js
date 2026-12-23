// V6.14.0 Touch Play (test): a small hand button on the right. On: tap one of 30 spots, hair to toes, and her body
// answers with its own motion (made with Text to Animation, see touch/reactions.json). Off, which is how the app
// starts the first time: nothing here runs and every tap does what it always did.
// Taps that miss a spot go on to the app as before, and so do swipes. A double tap still changes the zoom.
const KEY = 'betaTouchPlay';
const BUSY = '.paged,.carded,.typing,.game,.wardopen,.dance,.dancepick,.gmenu,.ghub,.poolgo,.tm-on,.jstudio-on,.mqopen';
const ICON = '<svg viewBox="0 0 24 24"><path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>';   // Lucide pointer (ISC)
const CSS = `
#tpgo{position:fixed;right:14px;top:calc(var(--st) + 170px);width:44px;height:44px;z-index:3;display:grid;place-items:center;color:var(--ink);transition:opacity .35s ease,transform .45s cubic-bezier(.16,1,.3,1),translate .55s cubic-bezier(.32,.72,0,1) .05s}
#wardbtn[hidden]~#tpgo{top:calc(var(--st) + 118px)}
#tpgo i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;opacity:.6;transition:opacity .2s,background .2s,color .2s}
#tpgo svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#tpgo[aria-pressed=true] i{opacity:1;background:#fff;color:#111}[data-tone=light] #tpgo[aria-pressed=true] i{background:#0d0d10;color:#fff}
#tpgo[aria-busy=true] i{animation:tpwait .8s ease-in-out infinite alternate}@keyframes tpwait{to{opacity:.25}}
#tpgo:active{transform:scale(.92)}#tpgo:focus-visible{outline:2px solid var(--ink);border-radius:50%}
#tpsay{position:fixed;right:64px;top:calc(var(--st) + 178px);z-index:3;padding:5px 12px;border-radius:14px;font-size:13px;color:var(--ink);pointer-events:none;opacity:0;transition:opacity .25s}#tpsay.on{opacity:1}
#wardbtn[hidden]~#tpsay{top:calc(var(--st) + 126px)}
body:is(.paged,.carded,.typing,.game,.wardopen,.dance,.dancepick,.gmenu,.ghub,.poolgo,.tm-on,.jstudio-on) :is(#tpgo,#tpsay){opacity:0;pointer-events:none}
body.mqopen #tpgo{translate:0 var(--mqpush,0px)}
@media (prefers-reduced-motion:reduce){#tpgo,#tpgo i{transition:none;animation:none!important}}`;

let on = false, spots = null, loading = null, btn = null, note = null, hush = 0, down = null, now = null, last = { t: 0, x: 0, y: 0 };
const built = new WeakMap();   // clips are made once per character

const load = () => loading ||= fetch(new URL('./touch/reactions.json?v=61400', import.meta.url))
  .then(r => { if (!r.ok) throw Error('Touch Play ' + r.status); return r.json(); }).then(d => spots = d).catch(e => { loading = null; throw e; });

// Same retargeting as text-motion.js: one rotation per standard bone, hip height as a share of hers
export function tracksFor(clip, flip, height) {
  return clip.tracks.map(t => ({ b: t.b, p: t.p, t: t.t, v: t.p === 'q' ? t.v.map((x, i) => flip && i % 2 === 0 ? -x : x) : t.v.map((x, i) => (flip && i % 3 !== 1 ? -x : x) * height) }));
}
function clipName(a, i) {
  const name = 'tp_' + i; let set = built.get(a.vrm); if (!set) built.set(a.vrm, set = new Set());
  if (set.has(i) && a.clips[name]) return name;
  const all = Object.values(a.clips || {}), some = all[0]; if (!some) return null;
  const q = all.flatMap(c => c.tracks).find(t => t.name.endsWith('.quaternion')), p = all.flatMap(c => c.tracks).find(t => t.name.endsWith('.position'));
  const tracks = [];
  for (const t of tracksFor(spots[i].clip, a.S === -1, a.hipsWorldH)) {
    const node = a.vrm.humanoid.getNormalizedBoneNode(t.b), T = t.p === 'q' ? q : p; if (!node || !T) continue;
    tracks.push(new T.constructor(node.name + (t.p === 'q' ? '.quaternion' : '.position'), t.t, t.v));
  }
  const clip = new some.constructor(name, spots[i].clip.duration, tracks); clip.userData = { once: true };
  a.clips[name] = clip; set.add(i); return name;
}

// Where a spot is right now, on her: the spots are measured on a 1.72 m body, so scale them to hers. Big-eyed
// characters have bigger heads, so the face goes by how high her own eyes sit.
function places(a) {
  const h = a.vrm.humanoid, bone = n => h.getNormalizedBoneNode(n), V = a.camera.position.constructor, Q = a.camera.quaternion.constructor;
  const body = a.hipsWorldH / .95, flip = a.S === -1 ? -1 : 1, head = bone('head'), eye = h.getRawBoneNode('leftEye');
  let face = body * 1.15;
  if (head && eye) face = Math.min(body * 2, Math.max(body * .8, eye.getWorldPosition(new V()).distanceTo(head.getWorldPosition(new V())) / .125));
  const r = a.canvas.getBoundingClientRect(), px = r.height / (2 * Math.tan(a.camera.fov * Math.PI / 360));
  return spots.map(s => {
    const n = bone(s.bone) || bone(s.bone.replace('Toes', 'Foot')); if (!n) return null;
    const k = s.face ? face : body, w = n.getWorldPosition(new V()).add(new V(s.at[0] * flip, s.at[1], s.at[2] * flip).multiplyScalar(k).applyQuaternion(n.getWorldQuaternion(new Q())));
    const per = px / Math.max(.2, w.distanceTo(a.camera.position)) * k, v = w.project(a.camera);
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, reach: Math.max(12, per * (s.face ? .06 : .085)) };
  });
}
export function nearest(list, x, y) {
  let best = -1, d = Infinity;
  list.forEach((p, i) => { if (!p) return; const e = Math.hypot(p.x - x, p.y - y); if (e < p.reach && e < d) { d = e; best = i; } });
  return best;
}

function finish(a) {   // back to the view you had
  if (!now) return; clearInterval(now.timer); const f = now.framing; now = null; delete a.activityLabel; try { a.setFraming(f); } catch { }
}
function react(a, i) {
  const name = clipName(a, i); if (!name) return;
  const framing = now?.framing ?? a.framing; if (now) clearInterval(now.timer);
  // like the app's own perform(), but quick to start: a touch is felt at once
  a.performing = name; a.perfThen = null; a.momentPlaying = null; a.perfLoops = 1; a.perfStay = true;
  if (a.framing !== 'full') a.setFraming('full');
  a.playOnce(name, .15, () => a._performDone());
  now = { name, framing, timer: setInterval(() => { if (a.performing !== name) finish(a); }, 120) };
  Object.defineProperty(a, 'activityLabel', { configurable: true, get: () => null });   // her status keeps showing her mood, not "Dancing"
  say(spots[i].does);
}
function say(t, ms = 1600) { note.textContent = t; note.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => note.classList.remove('on'), ms); }

const free = a => a?.vrm && a.mixer && !document.body.matches(BUSY) && (!a.performing || a.performing === now?.name) && !a.grabCam && !a.kickCam && !a.closeCam;
function press(e) { down = on && e.isPrimary && e.target.id === 'stage' && !document.body.matches(BUSY) ? { x: e.clientX, y: e.clientY } : null; }
function move(e) { if (down && e.isPrimary && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 9) down = null; }
function click(e) {
  if (!on || !down || !spots || e.target.id !== 'stage') return; down = null;
  const a = window.__av; if (!free(a)) return;
  const t = performance.now(), x = e.clientX, y = e.clientY;
  if (now && t - last.t < 300 && Math.hypot(x - last.x, y - last.y) < 30) {   // double tap: zoom, as always
    e.stopImmediatePropagation(); last.t = 0; const f = now.framing; a.stopPerform(); finish(a); a.setFraming(f); a.toggleFraming(); return;
  }
  const i = nearest(places(a), x, y); if (i < 0) return;
  e.stopImmediatePropagation(); last = { t, x, y };
  try { window.__voice?.unlock?.(); a.activity(); } catch { }
  react(a, i);
}

async function set(v, quiet) {
  on = v; btn.setAttribute('aria-pressed', String(v)); try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch { }
  if (!v) { const a = window.__av; if (now && a) { if (a.performing === now.name) a.stopPerform(); finish(a); } if (!quiet) say('Touch off', 1000); return; }
  if (!spots) { btn.setAttribute('aria-busy', 'true'); try { await load(); } catch { if (on) { set(false, true); say('Could not load. Try again.'); } return; } finally { btn.removeAttribute('aria-busy'); } }
  if (on && !quiet) say('Touch on: tap her', 2000);
}
function install() {
  const after = document.querySelector('#gplay'); if (!after) return;
  document.head.insertAdjacentHTML('beforeend', `<style id="touch-play">${CSS}</style>`);
  btn = document.createElement('button'); btn.type = 'button'; btn.id = 'tpgo'; btn.setAttribute('aria-label', 'Touch reactions'); btn.setAttribute('aria-pressed', 'false'); btn.innerHTML = '<i class="glass">' + ICON + '</i>';
  note = document.createElement('div'); note.id = 'tpsay'; note.className = 'glass'; note.setAttribute('role', 'status');
  after.after(btn, note); btn.onclick = () => set(!on);
  addEventListener('pointerdown', press, { capture: true, passive: true }); addEventListener('pointermove', move, { capture: true, passive: true }); addEventListener('click', click, true);
  let saved = ''; try { saved = localStorage.getItem(KEY); } catch { } if (saved === 'on') set(true, true);
  window.__touchPlay = { set, places: () => places(window.__av), get state() { return { on, ready: !!spots, playing: now?.name || null }; }, get spots() { return spots; } };
}
if (typeof document !== 'undefined') install();
