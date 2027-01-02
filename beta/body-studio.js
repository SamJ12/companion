// V6.36.0 Body Studio (TEST): shape her body while you look at her. In the wardrobe, under Jiggle physics.
// - She keeps the screen. One low card: a row of dials, and one ruler for the dial you picked. Pick a dial and the camera glides to that part;
//   one finger turns her (all the way round), two fingers zoom and move, a double tap goes back. "Before" shows her as she was while you hold it.
// - The shapes are those of real bodies (body/shapes.json, from the Anny model). V6.36.1: she is measured and shaped on a second processor core, in
//   compiled code (body/worker.js); the page only copies finished points. The finished body is kept in the database, so it is worked out once and never
//   again. With her shape set and the studio closed nothing of this runs, and the worker is gone. (V6.36.0 did all of it on the page, at every start: slow.)
// - Kept per character, and put back a moment after she is on stage. Same rule as the body physics: only for characters marked 18+, never Shibu.
import { adult } from './hip-shape.js?v=62820';
import { read, write } from './keep.js?v=61205';
import { records } from './storage.js?v=535';
const REV = 1 /* raise it when the arithmetic changes: kept bodies are made anew */, V = '?v=6361', at = f => new URL('./body/' + f + V, import.meta.url).href, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const DIALS = [['weight', 'Weight'], ['muscle', 'Muscle'], ['hips', 'Hips'], ['glutes', 'Glutes'], ['thighs', 'Thighs'], ['quads', 'Legs'], ['calves', 'Calves'], ['waist', 'Waist'], ['bust', 'Bust']];
export const LOOKS = { Original: {}, Athletic: { weight: -.15, muscle: .6, glutes: .35, quads: .4, calves: .3, waist: -.25 }, 'Squat season': { weight: .05, muscle: .5, hips: .45, glutes: 1, thighs: .45, quads: .9, calves: .5, waist: -.4 }, Curvy: { weight: .3, hips: .75, glutes: .75, thighs: .55, waist: -.35, bust: .4 }, Strong: { weight: .3, muscle: 1, glutes: .4, quads: .7, calves: .6 }, Slim: { weight: -.55, muscle: .1, waist: -.2 }, Heavy: { weight: .95, muscle: -.2, hips: .3, thighs: .4 } };
const lin = v => v < 0 ? [-v, 1 + v, 0] : [0, 1 - v, v], AX = ['min', 'average', 'max'];
// what the dials mean as amounts of the prepared shapes. Weight and muscle are one shape together, as on a real body
export function amounts(v) {
  const o = {}, m = lin(v.muscle || 0), w = lin((v.weight || 0) * (v.weight > 0 ? 1.6 : 1)); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if ((i !== 1 || j !== 1) && m[i] * w[j]) o[`m:${AX[i]}:${AX[j]}`] = m[i] * w[j];
  for (const [k] of DIALS.slice(2)) if (v[k]) o[k + (v[k] < 0 ? '-' : '+')] = Math.abs(v[k]); return o;
}
const zero = () => Object.fromEntries(DIALS.map(d => [d[0], 0])), id = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } }, buzz = n => { try { navigator.vibrate?.(n); } catch { } };
let vrm = null, who = '', val = zero(), now = zero(), hold = false, moving = false, pick = 'glutes', tab = 'looks', cam = null, card = null, seen = 0, failed = '', dirty = false;

// ---------- her shape. The page only copies finished points; everything is worked out in body/worker.js, and the finished body is kept in the
// database. So a character who has a shape is put on stage with it like one who never had any: nothing is measured, nothing is calculated
let her = null, W = null;   // her: the pieces of the character on stage. W: the worker, only while something is being shaped
const same = (a, b) => DIALS.every(([k]) => Math.abs((a?.[k] || 0) - (b?.[k] || 0)) < .004), any = v => DIALS.some(([k]) => Math.abs(v[k] || 0) > .004), tidy = v => Object.fromEntries(Object.entries(v).filter(e => Math.abs(e[1]) > .004).map(([k, x]) => [k, Math.round(x * 100) / 100]));
const simple = a => !!a && !a.isInterleavedBufferAttribute && a.array instanceof Float32Array && !a.normalized && a.itemSize === 3;
function pieces(v) {
  const by = new Map(); v.scene.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton || !o.geometry?.attributes.position || !o.geometry.attributes.skinWeight) return; const k = o.geometry.attributes.position; by.has(k) ? by.get(k).by.push(o) : by.set(k, { by: [o], pos: k, nor: o.geometry.attributes.normal || null }); });
  const list = [...by.values()]; let sum = 0; for (const p of list) { p.whole = !simple(p.pos) || p.nor && !simple(p.nor); const q = p.pos.array ?? p.pos.data.array, n = q.length; for (let i = 0; i < 24; i++) sum = (sum * 31 + (q[(i * 9973 + 7) % n] * 65536 | 0)) | 0; }   // enough to know her again
  return { list, sig: list.map(p => p.pos.count).join() + ':' + sum };
}
// finished points onto her. Only the stretch that can change goes to the graphics chip; her own points are set aside the first time
function dress(out) {
  out.forEach((o, i) => {
    const p = her.list[i]; if (!o || !p) return;
    if (p.whole && !p.put) { p.put = true; p.own = [p.pos, p.nor]; const Plain = base(); p.pos = new Plain(new Float32Array(p.pos.count * 3), 3); if (p.nor) p.nor = new Plain(new Float32Array(p.nor.count * 3), 3); for (const m of p.by) { m.geometry.setAttribute('position', p.pos); if (p.nor) m.geometry.setAttribute('normal', p.nor); } }
    const at = o.from * 3, end = at + o.pos.length; if (!p.whole) p.kept ||= { at, pos: p.pos.array.slice(at, end), nor: o.nor && p.nor ? p.nor.array.slice(at, end) : null };
    for (const [a, q] of [[p.pos, o.pos], [p.nor, o.nor]]) if (a && q) { a.array.set(q, at); a.clearUpdateRanges?.(); a.addUpdateRange?.(at, q.length); a.needsUpdate = true; }
  });
}
let Base = null; function base() { if (!Base) { let C = her.list.find(p => p.by[0].geometry.index)?.by[0].geometry.index.constructor || her.list[0].pos.constructor; while (Object.getPrototypeOf(C).prototype?.isBufferAttribute) C = Object.getPrototypeOf(C); Base = C; } return Base; }
const numbers = (a, k) => { if (!a) return null; const d = a.isInterleavedBufferAttribute ? a.data : null, array = (d ? d.array : a.array).slice(); return { array, count: a.count, stride: d ? d.stride : a.itemSize, offset: d ? a.offset : 0, normalized: !!a.normalized, plain: !d && !a.normalized && a.itemSize === k }; };
// her rest pose, for one moment between two pictures
function rest(v, f) {
  const H = v.humanoid, keep = Object.keys(H.humanBones).map(n => H.getRawBoneNode(n)).filter(Boolean).map(b => [b, b.position.clone(), b.quaternion.clone()]);
  try { H.resetRawPose(); v.scene.updateMatrixWorld(true); return f(); } finally { for (const [b, p, q] of keep) { b.position.copy(p); b.quaternion.copy(q); } v.scene.updateMatrixWorld(true); }
}
const PART_OF = { hips: 0, spine: 0, chest: 0, upperChest: 0, neck: 0, leftShoulder: 0, rightShoulder: 0, leftUpperLeg: 1, leftLowerLeg: 2, rightUpperLeg: 3, rightLowerLeg: 4, leftUpperArm: 5, leftLowerArm: 6, rightUpperArm: 7, rightLowerArm: 8, head: 9, leftHand: 10, rightHand: 11, leftFoot: 12, rightFoot: 13 };   // in the order of the worker's PARTS
function handover(v) {   // copies of her points as the artist made them, and where her bones stand
  const bone = n => v.humanoid.getRawBoneNode(n), M4 = window.__av.camera.matrixWorld.constructor, V3 = window.__av.camera.position.constructor, part = new Map(), joints = {}; for (const n in PART_OF) { const b = bone(n); if (b) part.set(b, PART_OF[n]); }
  const of = b => { const from = b; while (b && !part.has(b)) b = b.parent; const s = b ? part.get(b) : 0; part.set(from, s); return s; };
  return rest(v, () => {
    for (const n in PART_OF) { const b = bone(n); if (b) joints[n] = new V3().setFromMatrixPosition(b.matrixWorld).toArray(); } joints.neck ||= joints.head; if (!joints.leftUpperLeg || !joints.rightUpperLeg || !joints.leftUpperArm || !joints.rightUpperArm || !joints.head) throw Error('bones'); if (!her.list.length) throw Error('skin');
    const known = [], m = new M4(), mats = o => {   // pieces on the same skeleton share this
      const sk = o.skeleton, k = known.find(k => k.sk === sk && k.bind.equals(o.bindMatrix)); if (k) return k; const mats = new Float64Array(sk.bones.length * 16); sk.bones.forEach((b, i) => { if (b) mats.set(m.multiplyMatrices(b.matrixWorld, sk.boneInverses[i]).multiply(o.bindMatrix).elements, i * 16); }); const q = { sk, bind: o.bindMatrix.clone(), mats, ok: Uint8Array.from(sk.bones, b => b ? 1 : 0), seg: Uint8Array.from(sk.bones, b => b ? of(b) : 0) }; known.push(q); return q;
    };
    return { joints, pieces: her.list.map(p => {
      const o = p.by[0], g = o.geometry.attributes, k = mats(o), [P, N] = p.own || [p.pos, p.nor], pos = numbers(P, 3), nor = numbers(N, 3); if (p.kept) { pos.array.set(p.kept.pos, p.kept.at); if (p.kept.nor) nor.array.set(p.kept.nor, p.kept.at); }
      return { pos, nor, si: numbers(g.skinIndex, 4), sw: numbers(g.skinWeight, 4), whole: p.whole, index: p.by.map(m => m.geometry.index ? m.geometry.index.array.slice() : null), mats: k.mats, ok: k.ok, seg: k.seg, own: Float64Array.from(o.matrixWorld.elements) };
    }) };
  });
}
const WHY = { bones: 'Her main bones weren’t found, so her body can’t be shaped.', skin: 'Her skin isn’t connected to her bones, so her body can’t be shaped.', torso: 'Her skin isn’t connected to her bones, so her body can’t be shaped.' };
function stop() { if (!W) return; clearTimeout(W.end); W.core?.terminate(); W = null; }
function fail(e) { console.warn('body studio', e); failed = WHY[e?.message || e] || 'Her body couldn’t be measured.'; stop(); moving = false; note(failed, true); }
function work() {   // start the worker for her, if it isn't there
  if (W || failed || !vrm) return; const w = W = { core: null, ready: false, busy: false, got: null, spare: null, sent: null, end: 0 };
  try {
    w.core = new Worker(at('worker.js'), { type: 'module' }); w.core.onerror = e => W === w && fail(e.message || 'worker');
    w.core.onmessage = e => {
      if (W !== w) return; const m = e.data; if (m.error) return fail(m.error);
      if (m.up) try { her ||= pieces(vrm); const h = handover(vrm), out = []; for (const p of h.pieces) out.push(...[p.pos, p.nor, p.si, p.sw].filter(Boolean).map(a => a.array.buffer), ...p.index.filter(Boolean).map(a => a.buffer)); w.core.postMessage({ ...h, plain: window.__bodyPlain }, [...new Set(out)]); } catch (x) { fail(x); }
      else if (m.ready) { w.ready = true; w.info = m; moving = true; note(''); } else if (m.out) { w.got = m; w.ms = m.ms; }
    };
  } catch (e) { fail(e); }
}
function rush() { if (W || any(val) || any(now)) { moving = true; work(); } }
// the finished body into the database, under a name that is cleared away together with the character
let keepT = 0; const record = () => 'bodyshape_' + who;
function keepBody(out) { clearTimeout(keepT); const k = record(), rec = any(val) ? { rev: REV, sig: her.sig, v: tidy(val), out } : null, w = W; keepT = setTimeout(() => { keepT = 0; if (rec && w) w.spare = null; records('readwrite', s => rec ? s.put(rec, k) : s.delete(k)).catch(e => console.warn('body studio', e)); if (!cam) rest_(); }, 900); }
function rest_() { if (W) { clearTimeout(W.end); W.end = setTimeout(() => { if (!cam && !moving) stop(); }, 4000); } }   // finished: give the memory and the processor back
async function fromKept(last) {
  const v = vrm, me = who; if (!v || !adult() || window.__betaAdult?.(me) !== true || W || cam) return; Object.assign(val, zero(), read('bodyshape_' + me, {})); if (!any(val)) return; let r = null; try { r = await records('readonly', s => s.get('bodyshape_' + me)); } catch { }
  if (v !== vrm || me !== who || W || same(now, val)) return; her ||= pieces(v); if (r?.rev === REV && r.sig === her.sig && same(r.v, val)) { dress(r.out); Object.assign(now, val); moving = false; draw(); } else if (last) rush();
}
let saveT = 0, unsaved = null; function save() { clearTimeout(saveT); const i = who, v = tidy(val); unsaved = () => { clearTimeout(saveT); unsaved = null; write('bodyshape_' + i, v); }; saveT = setTimeout(unsaved, 300); }
// Whose body is it? (V6.70.8) A new model stands on stage while the app still calls her by the name of the one before, until all her animations are read: seconds on a phone.
// It used to wait 1.5 seconds and believe the name then. So she got the other one's body, and whatever was changed on her was saved under the other one's name.
// Now: who is being loaded stands in loadingModel (the engine writes it before it starts), and named() says when the app has caught up (start.js). From then on the name is compared
let named = false; const coming = () => read('cmp_loadingModel', null) || id();
// her own points back: this body turned out to be somebody else's
function undress() { for (const p of her?.list || []) { if (p.put) { for (const m of p.by) { m.geometry.setAttribute('position', p.own[0]); if (p.own[1]) m.geometry.setAttribute('normal', p.own[1]); } } else if (p.kept) for (const [a, q] of [[p.pos, p.kept.pos], [p.nor, p.kept.nor]]) if (a && q) { a.array.set(q, p.kept.at); a.clearUpdateRanges?.(); a.addUpdateRange?.(p.kept.at, q.length); a.needsUpdate = true; } } }
function character(a) {
  unsaved?.(); stop(); clearTimeout(keepT); keepT = 0; if (a.vrm === vrm) { undress(); who = id(); } else { vrm = a.vrm; who = coming(); named = false; } her = null; failed = ''; val = zero(); now = zero(); hold = false; moving = false; seen = performance.now(); if (cam) close(); if (vrm) fromKept(false); draw();
}
// once per picture, from the engine. Her shape set and the studio closed: two comparisons, nothing else
function tick(a, dt) {
  if (a.vrm !== vrm) character(a); else if (named) { if (who !== id()) character(a); if (seen) { seen = 0; fromKept(true); } } else if (seen && performance.now() - seen > 12000) named = true;   // (in case nobody says so)
  if (moving && W?.ready) {
    if (W.got) { const g = W.got; W.got = null; W.busy = false; dress(g.out); W.spare = g.out; if (g.tag === 'end') { if (!hold && same(now, val)) { moving = false; if (!W.kept || !same(W.kept, val)) { W.kept = { ...val }; keepBody(g.out); } } } }
    if (moving) {
      const to = hold ? zero() : val, k = 1 - Math.exp(-dt * 16); let far = 0; for (const n in now) { const d = to[n] - now[n]; now[n] = Math.abs(d) < .004 ? to[n] : now[n] + d * k; far = Math.max(far, Math.abs(to[n] - now[n])); }
      if (!W.busy && !(hold && !far && W.sent === 'hold')) { W.busy = true; W.sent = hold && !far ? 'hold' : ''; const spare = W.spare; W.spare = null; if (keepT) { clearTimeout(keepT); keepT = 0; W.kept = null; }   /* changed again before it was saved: save the next one */ W.core.postMessage({ want: amounts(now), tag: far ? '' : 'end', spare }, (spare || []).flatMap(o => o ? [o.pos.buffer, o.nor?.buffer].filter(Boolean) : [])); }
    }
  }
  if (cam) { if (dirty) { dirty = false; paint(); } try { fly(a, dt); } catch (e) { console.warn('body studio camera', e); cam = null; } }
}

// ---------- the camera: free, but it always knows where she is
// part: [look from hips (0) to neck (1), or down her legs (below 0), how much of her fits, in leg lengths, side it starts from]
const PART = { all: [.1, 2.2, 22], weight: [.1, 2.2, 22], muscle: [.3, 2.05, 28], hips: [.0, 1.25, 24], glutes: [-.05, 1.2, 148], thighs: [-.32, 1.3, 30], quads: [-.4, 1.45, 34], calves: [-.72, 1.1, 150], waist: [.38, 1.1, 18], bust: [.78, 1.1, 38] };
function go(part) { if (!cam) return; const [y, tall, yaw] = PART[part]; cam.part = part; cam.y1 = y; cam.tall1 = tall; let d = yaw * Math.PI / 180 - cam.yaw1; d -= Math.round(d / 6.28319) * 6.28319; cam.yaw1 += d; cam.pitch1 = .04; cam.zoom1 = 1; cam.px1 = cam.py1 = 0; }
function fly(a, dt) {
  const c = cam, H = a.vrm?.humanoid, P = n => H.getRawBoneNode(n), v = c.v; if (!H) return; const put = (o, n) => o.setFromMatrixPosition(P(n).matrixWorld);
  put(v[0], 'leftUpperLeg').add(put(v[1], 'rightUpperLeg')).multiplyScalar(.5); put(v[1], P('neck') ? 'neck' : 'head'); put(v[2], 'leftFoot'); put(v[3], 'rightFoot'); const leg = v[0].y - Math.min(v[2].y, v[3].y);
  const k = 1 - Math.exp(-dt * (c.touch ? 22 : 5.5)); for (const n of ['yaw', 'pitch', 'zoom', 'px', 'py', 'y', 'tall']) c[n] += (c[n + '1'] - c[n]) * k;
  const at = v[4]; if (c.y >= 0) at.copy(v[0]).lerp(v[1], c.y); else { v[2].add(v[3]).multiplyScalar(.5); at.copy(v[0]).lerp(v[2], -c.y); } if (!c.look) c.look = at.clone(); c.look.lerp(at, 1 - Math.exp(-dt * 6));
  const free = 1 - c.cover, d = Math.max(.32, c.tall * leg / free / (2 * Math.tan(a.camera.fov * Math.PI / 360)) / Math.min(1, a.camera.aspect * 2.2) / c.zoom), look = v[5].copy(c.look), right = v[6].set(Math.cos(c.yaw), 0, -Math.sin(c.yaw));
  look.addScaledVector(right, c.px * leg); look.y += c.py * leg; const pos = v[7].set(Math.sin(c.yaw) * Math.cos(c.pitch), Math.sin(c.pitch), Math.cos(c.yaw) * Math.cos(c.pitch)).multiplyScalar(d).add(look); pos.y = Math.max(.04, pos.y);
  if (a.orbit) a.orbit.yaw = a.orbit.pitch = a.orbit.vy = a.orbit.vp = 0; a.camTarget = c.target; c.target.pos.copy(pos); c.target.look.copy(look); (a.camBase ||= pos.clone()).copy(pos); a.camLook.copy(look);
}
const fingers = new Map(); let gap = 0, mid = null, tapAt = 0, gone = 0;
function grip() { const p = [...fingers.values()]; if (p.length < 2) { mid = null; gap = 0; return; } mid = [(p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2]; gap = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }
if (typeof window !== 'undefined' && window.addEventListener) {
  const on = (n, f) => window.addEventListener(n, f, { capture: true });
  on('pointerdown', e => { if (!cam || e.target?.id !== 'stage') return; e.stopImmediatePropagation(); if (!fingers.size) gone = 0; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); cam.touch = true; grip(); });
  on('pointermove', e => {
    const f = fingers.get(e.pointerId); if (!f || !cam) return; e.stopImmediatePropagation(); const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; gone += Math.abs(dx) + Math.abs(dy);
    if (fingers.size === 1) { cam.yaw1 -= dx * .0095; cam.pitch1 = clamp(cam.pitch1 + dy * .006, -.45, 1.2); return; }
    const m = mid, g = gap; grip(); if (!m || !mid) return; if (g > 20 && gap > 20) cam.zoom1 = clamp(cam.zoom1 * gap / g, .55, 4); const s = 1.5 * cam.tall / cam.zoom / innerHeight; cam.px1 = clamp(cam.px1 - (mid[0] - m[0]) * s, -.8, .8); cam.py1 = clamp(cam.py1 + (mid[1] - m[1]) * s, -1.3, 1.3);
  });
  for (const n of ['pointerup', 'pointercancel']) on(n, e => { if (!fingers.delete(e.pointerId)) return; grip(); if (!cam) return; e.stopImmediatePropagation(); if (fingers.size) return; cam.touch = false; if (gone < 8 && n === 'pointerup') { const t = performance.now(); if (t - tapAt < 330) go(cam.part); tapAt = t; } });
  on('click', e => { if (cam && e.target?.id === 'stage') { e.stopImmediatePropagation(); e.preventDefault(); } });
  on('wheel', e => { if (cam && e.target?.id === 'stage') cam.zoom1 = clamp(cam.zoom1 * Math.exp(-e.deltaY * .0015), .55, 4); });
}

// ---------- the card
const CSS = `#bstudio{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;justify-content:center;padding:0 10px calc(10px + env(safe-area-inset-bottom,0px));pointer-events:none}#bstudio[hidden]{display:none}
#bstudio button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
#bstudio .bc{pointer-events:auto;width:100%;max-width:460px;box-sizing:border-box;border-radius:26px;padding:8px 0 12px;overflow:hidden;transform:translateY(calc(100% + 30px));opacity:0;transition:transform .5s cubic-bezier(.2,1.1,.3,1),opacity .3s;box-shadow:0 10px 40px rgba(0,0,0,.35)}#bstudio.open .bc{transform:none;opacity:1}
#bstudio .bt{display:flex;align-items:center;gap:20px;padding:0 18px;height:40px}#bstudio .bt button{font-size:15px;font-weight:600;color:var(--dim);height:40px;display:flex;align-items:center}#bstudio .bt [aria-selected=true]{color:var(--ink)}#bstudio .bt .bdone{margin-left:auto;color:var(--fc,#ff8cc3)}
#bstudio .bp{height:126px}#bstudio .bp[hidden]{display:none}
#bstudio .bscroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:4px 16px;overscroll-behavior-x:contain}#bstudio .bscroll::-webkit-scrollbar{display:none}
#bstudio .bd{flex:none;width:58px;display:flex;flex-direction:column;align-items:center;gap:5px;color:var(--dim);font-size:12px;font-weight:500;transition:color .2s}#bstudio .bd[aria-selected=true]{color:var(--ink);font-weight:600}
#bstudio .bd i{--v:0;position:relative;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font:600 14px/1 inherit;font-family:inherit;font-style:normal;font-variant-numeric:tabular-nums;color:var(--ink);background:rgba(120,120,128,.18)}
#bstudio .bd i::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from calc(min(var(--v),0)*3.4deg),var(--fc,#ff8cc3) calc(max(var(--v),0 - var(--v))*3.4deg),rgba(120,120,128,.3) 0);-webkit-mask:radial-gradient(closest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));mask:radial-gradient(closest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px))}
#bstudio .bd[aria-selected=true] i{background:color-mix(in srgb,var(--fc,#ff8cc3) 24%,transparent)}
#bstudio .bruler{position:relative;height:46px;margin-top:4px;touch-action:none;cursor:ew-resize;outline:none;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
#bstudio .bticks{position:absolute;left:50%;top:14px;width:601px;height:22px;margin-left:-300.5px;will-change:transform;color:var(--ink);background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 60px) 0 0/100% 18px no-repeat,repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 12px) 0 0/100% 10px no-repeat;opacity:.55}#bstudio .bticks::after{content:"";position:absolute;left:298px;top:-9px;width:5px;height:5px;border-radius:50%;background:currentColor}
#bstudio .bruler::after{content:"";position:absolute;left:50%;top:8px;width:3px;height:30px;margin-left:-1.5px;border-radius:2px;background:var(--fc,#ff8cc3)}#bstudio .bruler:focus-visible::after{outline:2px solid var(--ink);outline-offset:2px}
#bstudio .bl{height:44px;padding:0 17px;border-radius:22px;flex:none;display:flex;align-items:center;font-size:15px;font-weight:500;color:var(--ink);background:rgba(120,120,128,.2)}#bstudio .bl[aria-pressed=true]{background:var(--fc,#ff8cc3);color:#fff;font-weight:600}
#bstudio .bn{margin:14px 18px 0;font-size:13px;line-height:1.4;color:var(--dim)}#bstudio button:focus-visible{outline:2px solid var(--fc,#ff8cc3);outline-offset:-2px}
#bstudio .bhold{position:absolute;pointer-events:auto;right:16px;bottom:calc(100% - 0px);height:44px;padding:0 18px;border-radius:22px;font-size:14px;font-weight:600;color:var(--ink);display:flex;align-items:center;opacity:0;transition:opacity .3s;touch-action:none;margin-bottom:10px;background:rgba(120,120,128,.34)!important}#bstudio.open .bhold.on{opacity:1}#bstudio .bhold:not(.on){pointer-events:none}
#wardsheet .bsx{display:flex;align-items:center;gap:12px;min-height:44px;padding:2px 0 6px}#wardsheet .bsx p{flex:1;margin:0;font-size:12.5px;line-height:1.35;color:var(--dim)}#wardsheet .bsx button{all:unset;flex:none;height:44px;padding:0 18px;border-radius:22px;font-size:15px;font-weight:600;color:var(--ink);background:rgba(120,120,128,.22);cursor:pointer;display:flex;align-items:center;-webkit-tap-highlight-color:transparent}`;
const $ = q => card?.querySelector(q);
let said = ''; function note(t, stay) { said = stay || t ? t : ''; const n = $('.bn'); if (n) n.textContent = said || 'Real body shapes, fitted to her. Clothes move along.'; }
function draw() {
  if (!card || card.hidden) return; card.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab)); $('.plooks').hidden = tab !== 'looks'; $('.pshape').hidden = tab !== 'shape';
  for (const [k] of DIALS) { const b = $(`[data-k=${k}]`), n = Math.round(val[k] * 100); b.setAttribute('aria-selected', k === pick); const i = b.firstChild; i.style.setProperty('--v', n); i.textContent = n > 0 ? '+' + n : n || '0'; }
  const now = JSON.stringify(Object.entries(val).filter(e => Math.abs(e[1]) > .004).sort()); card.querySelectorAll('.bl').forEach(b => b.setAttribute('aria-pressed', JSON.stringify(Object.entries(LOOKS[b.dataset.l]).sort()) === now));
  const v = val[pick]; $('.bticks').style.transform = `translate3d(${-v * 300}px,0,0)`; const r = $('.bruler'); r.setAttribute('aria-valuenow', Math.round(v * 100)); r.setAttribute('aria-label', DIALS.find(d => d[0] === pick)[1]); $('.bhold').classList.toggle('on', now !== '[]');
}
// while a finger slides: only this dial and the ruler, at most once per picture
function paint() { const n = Math.round(val[pick] * 100), i = card.dial[pick]; i.style.setProperty('--v', n); i.textContent = n > 0 ? '+' + n : n || '0'; card.ticks.style.transform = `translate3d(${-val[pick] * 300}px,0,0)`; }
function set(k, v) { v = clamp(Math.round(v * 100) / 100, -1, 1); if (v === val[k]) return; if (!v || Math.round(v * 5) !== Math.round(val[k] * 5)) buzz(v ? 4 : 10); val[k] = v; if (k === pick && cam) dirty = true; else draw(); save(); rush(); }
function build() {
  document.head.appendChild(document.createElement('style')).textContent = CSS; card = document.createElement('div'); card.id = 'bstudio'; card.hidden = true;
  card.innerHTML = `<div style="position:relative;width:100%;max-width:460px"><button type="button" class="bhold glass">Before</button><div class="bc glass"><div class="bt" role="tablist"><button type="button" role="tab" data-tab="looks">Looks</button><button type="button" role="tab" data-tab="shape">Shape</button><button type="button" class="bdone">Done</button></div>
<div class="bp plooks"><div class="bscroll">${Object.keys(LOOKS).map(l => `<button type="button" class="bl" data-l="${l}">${l}</button>`).join('')}</div><p class="bn" aria-live="polite"></p></div>
<div class="bp pshape"><div class="bscroll bdials" role="tablist">${DIALS.map(([k, l]) => `<button type="button" class="bd" role="tab" data-k="${k}"><i>0</i>${l}</button>`).join('')}</div><div class="bruler" role="slider" tabindex="0" aria-valuemin="-100" aria-valuemax="100"><div class="bticks"></div></div></div></div></div>`;
  document.body.appendChild(card); note(''); card.ticks = $('.bticks'); card.dial = Object.fromEntries(DIALS.map(([k]) => [k, $(`[data-k=${k}]`).firstChild]));
  card.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('bdone')) return close();
    if (b.dataset.tab) { tab = b.dataset.tab; buzz(6); draw(); go(tab === 'shape' ? pick : 'all'); if (tab === 'shape') { requestAnimationFrame(() => $(`[data-k=${pick}]`).scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })); } }
    else if (b.dataset.k) { pick = b.dataset.k; buzz(6); draw(); go(pick); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }
    else if (b.dataset.l) { const l = LOOKS[b.dataset.l]; for (const k in val) val[k] = l[k] || 0; buzz(8); draw(); save(); rush(); go('all'); }
  });
  const r = $('.bruler'); let g = null; r.addEventListener('pointerdown', e => { g = { id: e.pointerId, x: e.clientX, v: val[pick] }; try { r.setPointerCapture(e.pointerId); } catch { } });
  r.addEventListener('pointermove', e => { if (g?.id !== e.pointerId) return; let v = g.v - (e.clientX - g.x) / 300; if (Math.abs(v) < .025) v = 0; set(pick, v); }); for (const n of ['pointerup', 'pointercancel']) r.addEventListener(n, () => { if (g) { g = null; draw(); } });
  r.addEventListener('dblclick', () => { set(pick, 0); draw(); }); r.addEventListener('keydown', e => { const d = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[e.key]; if (d) { e.preventDefault(); set(pick, val[pick] + d); draw(); } });
  const h = $('.bhold'), was = x => { hold = x; rush(); }; h.addEventListener('pointerdown', e => { e.preventDefault(); try { h.setPointerCapture(e.pointerId); } catch { } was(true); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) h.addEventListener(n, () => hold && was(false)); h.addEventListener('contextmenu', e => e.preventDefault());
}
let opening = 0;
export function open() {
  const a = window.__av, sh = document.getElementById('wardsheet'); if (!a?.vrm || !adult() || cam || !named) return; const fc = sh ? getComputedStyle(sh).getPropertyValue('--fc').trim() : '', wait = sh && !sh.hidden ? 380 : 0; if (wait) sh.click();
  if (!card) build(); if (fc) card.style.setProperty('--fc', fc);
  clearTimeout(opening); opening = setTimeout(() => {
    if (a.vrm !== vrm || cam) return; const V3 = a.camera.position.constructor, p = a.camera.position, l = a.camLook, dx = p.x - l.x, dz = p.z - l.z, yaw = Math.atan2(dx, dz);
    card.hidden = false; document.body.classList.add('jstudio-on', 'bstudio-on'); const cover = Math.min(.5, ($('.bc').offsetHeight + 16) / innerHeight);   // read once, before anything moves
    cam = { v: Array.from({ length: 8 }, () => new V3()), target: { pos: new V3(), look: new V3() }, look: l.clone(), cover, touch: false, part: 'all', yaw, yaw1: yaw, pitch: 0, pitch1: 0, zoom: 1, zoom1: 1, px: 0, px1: 0, py: 0, py1: 0, y: .12, y1: .12, tall: 2.6, tall1: 2.6 };
    go(tab === 'shape' ? pick : 'all'); try { a.setLift(cover / 2, 1); } catch { } draw(); requestAnimationFrame(() => card.classList.add('open')); note(failed || (W?.ready ? '' : 'Getting to know her body…')); if (W) clearTimeout(W.end); work();
  }, wait);
}
export function close() {
  clearTimeout(opening); if (!cam) return; cam = null; fingers.clear(); hold = false; if (!same(now, val)) moving = true; else rest_(); card.classList.remove('open'); document.body.classList.remove('jstudio-on', 'bstudio-on'); const a = window.__av; try { a.setLift(0, 1); a.frame(); } catch { } setTimeout(() => { if (!cam) card.hidden = true; }, 420);
}
// the row in the wardrobe, under Jiggle physics. The engine redraws that list, so it is put back
function mount() {
  const list = document.querySelector('#wardsheet .wlist'); if (!list) return; if (!list.__bs) { list.__bs = true; new MutationObserver(mount).observe(list, { childList: true }); }
  let row = list.querySelector('.bsx'); const j = list.querySelector('.jx'), ok = adult(); if (!row) { if (!j) return; if (!card) build(); row = document.createElement('div'); row.innerHTML = '<h5>Body</h5><div class="bsx"><p>Shape her body and see it on her right away.</p><button type="button">Body Studio</button></div>'; row.className = 'bsrow'; row.querySelector('button').addEventListener('click', open); list.appendChild(row); row = row.lastChild; }
  row.parentElement.hidden = !ok; if (j && j.nextElementSibling !== row.parentElement) j.after(row.parentElement);
}
if (typeof document !== 'undefined' && document.body) {
  const look = () => { const s = document.getElementById('wardsheet'); if (!s) return setTimeout(look, 1000); new MutationObserver(() => !s.hidden && mount()).observe(s, { attributes: true, attributeFilter: ['hidden', 'class'] }); if (!s.hidden) mount(); }; look();
  addEventListener('pagehide', () => unsaved?.());
  window.__bodyStudio = { tick, named: () => { named = true; }, open, close, set, amounts, get state() { return { W, F: W?.ready, val, now, cam, failed, moving, tab, pick, her }; } };
}
