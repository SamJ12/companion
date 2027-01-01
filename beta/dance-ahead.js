// V6.14.1 Dance Ahead: her dances, worked out before the song instead of during it. A switch in Settings.
//
// Every song uses the same five dances, only at slightly different speeds. While nothing much is going on (she stands there, or
// you're picking a song) each dance is stepped through off screen, a picture at a time, and everything that normally has to be
// worked out live is written down: how hair and clothes swing, how her body moves (chest, hips, thighs), where her arms have to
// give way so they don't go through her. During the song that is only read back at the right moment, and blended from one dance to
// the next. Her steps, face, gaze, the camera, the lights and the notes stay live, so nothing about it looks like a recording.
//
// It works from the character, not the outfit: other clothes need nothing new. Other physics settings or another character do;
// until those are ready, and for anything that isn't one of the five dances, the live physics runs as always.
//
// V6.25.0: on for everyone. The last complete set is kept until all five new ones are done, and only then replaced. On Low nothing
// heavy ever runs during a song: with changed jiggle settings she dances with the last set until the next song after the new one is
// done, and a character who has none yet dances without body physics (hair and clothes still move). Medium and Ultra use new settings
// live at once, as before.
import { records } from './storage.js?v=535';
import { pack } from './dance-ahead-worker.js?v=6150';

export const DANCES = ['rumba', 'hiphop', 'northern_soul_spin', 'northern_soul', 'arms_hiphop'];
const RATE = 30, WARM = 30, BLEND = .45, VERSION = 1;
export const count = duration => Math.max(2, Math.round(duration * RATE));
// where in the recording a moment of the dance is: the two pictures around it, and how far between them (the end runs into the start)
export function where(time, duration, n) { let f = time / duration * n; f = ((f % n) + n) % n; const i = Math.min(n - 1, Math.floor(f)); return [i, (i + 1) % n, f - i]; }
// between two rotations (stored one after the other in one long list), written to out
export function turn(src, a, b, k, out, o) {
  const d = src[a] * src[b] + src[a + 1] * src[b + 1] + src[a + 2] * src[b + 2] + src[a + 3] * src[b + 3], s = d < 0 ? -k : k, r = 1 - k; let l = 0;
  for (let j = 0; j < 4; j++) { const v = out[o + j] = src[a + j] * r + src[b + j] * s; l += v * v; } l = l > 0 ? 1 / Math.sqrt(l) : 1; for (let j = 0; j < 4; j++) out[o + j] *= l;
}

let on = false, cur = null, contact = null, worker = null, jobs = new Map(), jobId = 0, note = null, keyAt = 0, wantKey = '', since = 0, next = 0, busyLoad = false;
// two keys that only differ in how strong or soft it is: the same bones and the same engine, so one can stand in for the other
export function alike(a, b) { if (!a || !b) return false; if (a === b) return true; const [x, y] = [a, b].map(k => { const v = JSON.parse(k), s = String(v[5]).split(','); v[5] = [s[0], s[4]]; return JSON.stringify(v); }); return x === y; }
const low = a => a.quality === 'low', song = () => document.body.classList.contains('dance'), whole = t => !!t && DANCES.every(n => t[n] || !window.__av?.clips?.[n]);
const J = () => window.__softJig, jiggle = () => { const s = J()?.state; return s?.moving || []; };   // V6.66.0: on Classic too, for her chest's weight

// what the recording depends on: the character, her physics settings, and whether her arms keep clear of her body
function keyOf(a) {
  const sb = a.vrm.springBoneManager, id = window.__betaChar?.() || ''; let points = 0; a.vrm.scene.traverse(o => { if (o.isSkinnedMesh) points += o.geometry.attributes.position.count; });
  return JSON.stringify([VERSION, id, points, sb?.joints?.size || 0, +(a.hipsRest?.y || 0).toFixed(4), J()?.signature?.() || '', a.bodyContact !== false, DANCES.map(n => a.clips?.[n]?.tracks.length || 0), ...(sb?.hairGuard ? ['hair ' + sb.hairGuard] : [])]);
}
function rigOf(a) {
  const joints = [...(a.vrm.springBoneManager?.joints || [])], soft = jiggle(), body = J()?.body?.on ? J().body : null, H = a.vrm.humanoid, keep = new Map(), add = o => o && keep.set(o, 1);
  for (const n in a.bones) add(a.bones[n]); for (const k of Object.values(H.rawHumanBones || H.humanBones || {})) add(k?.node);
  // V6.59.1: every joint a dance moves is put back, also fingers and toes (a.bones doesn't have those). The mixer only writes a joint when its
  // value changes, so a finger or toe that holds still in her idle kept the pose of the rehearsal for a moment: it flipped on and off.
  for (const n of Object.keys(H.normalizedHumanBones || H.humanBones || {})) add(H.getNormalizedBoneNode?.(n)); for (const h of a.vrm.helpers || []) add(h.h);
  for (const j of joints) add(j.bone); for (const it of J()?.state?.items || []) { add(it.b); for (const k of it.kids) add(k.j.bone); }
  const p = body && pack(body);
  return { joints, soft, body, bones: p?.bones || [], engine: p?.data || null, keep: [...keep.keys()].map(o => ({ o, p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() })), arms: a.bodyContact !== false && contact?.canAhead(a) ? 18 : 0 };
}
function start(a, key) {
  const id = window.__betaChar?.() || '', was = cur?.vrm === a.vrm ? cur : null, last = was && (whole(was.tracks) ? { key: was.key, tracks: was.tracks } : was.old); cur = { vrm: a.vrm, key, id, rig: rigOf(a), tracks: {}, dance: 0, frame: 0, rec: null, work: null, root: a.vrm.scene.quaternion.clone(), from: null, playing: null, w: 1, shown: null };
  if (cur.rig.engine) { try { worker ||= newWorker(); worker?.postMessage({ engine: cur.rig.engine, count: cur.rig.bones.length }); } catch (e) { console.warn('dance ahead', e); cur.dead = true; } }
  const me = cur; busyLoad = true; if (last?.key === key) Object.assign(me.tracks, last.tracks); else if (alike(last?.key, key)) me.old = last;
  const get = k => records('readonly', s => s.get(k + id)).catch(() => null);
  loading = Promise.all([get('dance/'), get('dance-next/')]).then(all => { if (me !== cur) return; for (const r of all) if (r?.key === key) for (const [n, t] of Object.entries(r.tracks)) me.tracks[n] ||= t; const r = all[0]; if (!me.old && r && r.key !== key && whole(r.tracks) && alike(r.key, key)) me.old = { key: r.key, tracks: r.tracks }; if (whole(me.tracks)) me.old = null; }).finally(() => { busyLoad = false; say(); });
}
function newWorker() {
  const w = new Worker(new URL('./dance-ahead-worker.js?v=6150', import.meta.url), { type: 'module' });
  w.onmessage = e => { const f = jobs.get(e.data.id); jobs.delete(e.data.id); f?.(e.data); };
  w.onerror = e => { console.warn('dance ahead: no second core', e.message); for (const f of jobs.values()) f({ error: 'worker' }); jobs.clear(); if (cur) cur.dead = true; say(); };
  return w;
}
let loading = null;
// unfinished sets lie next to the last complete one; the fifth dance puts the new set in its place
function save() { const c = cur, all = whole(c.tracks); if (all) c.old = null; records('readwrite', s => s.put({ key: c.key, tracks: c.tracks }, (all ? 'dance/' : 'dance-next/') + c.id)).then(() => all && records('readwrite', s => s.delete('dance-next/' + c.id))).catch(() => { }); }
// before a song: what is saved has been read
export async function loaded() { const a = window.__av; if (!on || !a?.vrm || !a.clips?.[DANCES[0]]) return; if (cur?.vrm !== a.vrm) { wantKey = keyOf(a); start(a, wantKey); } await loading; }

// ---------- before the song: one picture of one dance
function restore(rig) { for (const k of rig.keep) { k.o.position.copy(k.p); k.o.quaternion.copy(k.q); k.o.scale.copy(k.s); if (!k.o.matrixAutoUpdate) k.o.updateMatrix(); } }
function swap(r) {   // the moving state of the live physics steps aside, that of the recording comes in (and the other way round)
  r.joints.forEach((j, i) => { const s = r.tails[i], a = j._currentTail.clone(), b = j._prevTail.clone(); j._currentTail.copy(s[0]); j._prevTail.copy(s[1]); s[0] = a; s[1] = b; });
  r.soft.forEach((it, i) => { const s = r.mass[i]; for (const k of ['m', 'v', 'prev', 'ready', 'w']) { const x = it[k]; it[k] = s[k]; s[k] = x; } });
}
function step(a) {
  const c = cur, R = c.rig, name = DANCES[c.dance], clip = a.clips[name], n = count(clip.duration), dt = clip.duration / n, root = a.vrm.scene;
  let r = c.rec;
  if (!r) r = c.rec = { ...R, name, n, dt, at: -WARM, tails: R.joints.map(j => [j._currentTail.clone(), j._prevTail.clone()]), mass: R.soft.map(it => ({ m: it.m.clone(), v: it.v.clone(), prev: it.prev.clone(), ready: false, w: J().state.weight() })),
    seen: new WeakMap(), arm: {}, tracks: clip.tracks.map(t => { const k = t.name.lastIndexOf('.'), node = root.getObjectByName(t.name.slice(0, k)); return node && { node, prop: t.name.slice(k + 1), at: t.createInterpolant() }; }).filter(Boolean),
    q: new Int16Array(n * R.joints.length * 4), c: new Float32Array(n * R.soft.length * 10), h: new Float32Array(n * R.arms), mats: new Float32Array(R.engine ? (n + WARM) * R.bones.length * 16 : 0) };
  const first = r.at === -WARM, f = r.at, t = (((f % n) + n) % n) * dt;
  for (const k of R.keep) { k.p.copy(k.o.position); k.q.copy(k.o.quaternion); k.s.copy(k.o.scale); }
  swap(r);
  try {
    for (const x of r.tracks) x.node[x.prop].fromArray(x.at.evaluate(t));
    if (R.arms) { const h = contact.ahead(a, dt, r.arm); if (f >= 0) r.h.set(h, f * 18); }
    a.vrm.humanoid.update(); a._helpers(a.vrm); root.updateMatrixWorld(true);
    if (R.soft.length) J().state.update(dt);
    if (R.engine) R.bones.forEach((b, i) => r.mats.set(b.matrixWorld.elements, ((f + WARM) * R.bones.length + i) * 16));
    const sb = a.vrm.springBoneManager;
    if (sb && R.joints.length) { if (first) sb.reset(); const hz = Math.max(60, a.sbHz || 90), k = Math.max(1, Math.round(dt * hz)); for (let i = 0; i < k; i++) sb.update(dt / k); window.__classicBoost?.(a, dt, r.seen); }
    if (f >= 0) {
      R.joints.forEach((j, i) => { const q = j.bone.quaternion, o = (f * R.joints.length + i) * 4; r.q[o] = q.x * 32767; r.q[o + 1] = q.y * 32767; r.q[o + 2] = q.z * 32767; r.q[o + 3] = q.w * 32767; });
      R.soft.forEach((it, i) => { const o = (f * R.soft.length + i) * 10, b = it.b; r.c.set([b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w, b.position.x, b.position.y, b.position.z, b.scale.x, b.scale.y, b.scale.z], o); });
    }
  } finally { swap(r); restore(R); root.updateMatrixWorld(true); }
  if (++r.at < n) return;
  const done = body => { if (cur !== c) return; c.tracks[name] = { n, dur: clip.duration, q: r.q, c: r.c, h: r.h, b: body }; save(); say(); };
  c.rec = null; c.dance++;
  if (!R.engine) return done(null);
  const id = ++jobId; c.work = name; jobs.set(id, m => { if (cur === c) c.work = null; if (m.out) done(m.out); else if (cur === c) { c.dead = true; say(); } });
  worker.postMessage({ id, mats: r.mats, bones: R.bones.length, warm: WARM, dt }, [r.mats.buffer]);
}
// a good moment: on screen, she isn't performing, talking or being dressed up, nothing else is open over her
const quiet = a => !document.hidden && !a.paused && !a.performing && !a.momentPlaying && !a.studioDraft && !a.ctxLost && a.texOK !== false && a.animActive && a.talking < .05 && !a.orbit?.drag && !document.body.matches('.jstudio-on,.poolgo,.kara-on,.dance') && !window.__jigProbe;
function prepare() {
  requestAnimationFrame(prepare); const a = window.__av; if (cur && song() && cur.vrm === a?.vrm) { since = performance.now(); return; }   // V6.32.0: in a song there is nothing to prepare, and nothing to ask every second
  const now = performance.now(); if (!on || !a?.vrm || !a.clips) { since = now; return; }
  if (cur?.vrm !== a.vrm) { if (cur) { cur = null; say(); } if (since === 0) since = now; }
  if (now - keyAt > 1000) { keyAt = now; const k = a.clips[DANCES[0]] ? keyOf(a) : ''; if (k !== wantKey) { wantKey = k; since = now; } }
  if (!wantKey || now - since < 1500) return;   // the settings have been still for a moment
  if (cur?.key !== wantKey) { if (a.performing) return; try { start(a, wantKey); } catch (e) { console.warn('dance ahead', e); on = false; } say(); return; }
  if (now - since < 4000 || !quiet(a) || cur.dead || busyLoad || cur.work || now < next) return;
  while (cur.dance < DANCES.length && (cur.tracks[DANCES[cur.dance]] || !a.clips[DANCES[cur.dance]])) { cur.dance++; cur.rec = null; }
  if (cur.dance >= DANCES.length) return;
  try { const t = performance.now(); do step(a); while (cur.rec && performance.now() - t < 4); const cost = performance.now() - t; next = performance.now() + cost * (document.body.classList.contains('dancepick') ? 1.5 : 3); if (cur.rec && cur.rec.at % 30 === 0) say(); }
  catch (e) { console.warn('dance ahead', e); cur.dead = true; say(); }
}

// ---------- during the song: read it back
// which set: the new one once it is complete; on Low the last complete one until then, and never a change in the middle of a song
function pick(a, c) {
  if (!song()) c.use = null; else if (c.use) return c.use;
  const t = low(a) ? alike(c.key, wantKey) ? !whole(c.tracks) && c.old ? c.old.tracks : c.tracks : null : c.key === wantKey ? c.tracks : null; if (song() && low(a) && whole(t)) c.use = t; return t;
}
// on Low, in a song, with nothing prepared for this dance: body physics rests instead of running live
export const still = a => on && low(a) && song() && !!a.performing && !cur?.dead && !window.__jigProbe && !track(a);
function track(a) {
  const c = cur; if (!on || !c || c.vrm !== a.vrm || !a.performing || a.studioDraft || window.__jigProbe || document.body.classList.contains('jstudio-on')) return null;
  const clip = a.action?.getClip(); if (!clip || clip.name !== a.performing) return null; const t = pick(a, c)?.[clip.name]; if (!t) return null;
  if (!!t.b !== !!J()?.body?.on || Math.abs(c.root.dot(a.vrm.scene.quaternion)) < .9998) return null;
  return t;
}
// her arms: called where the live check would run. The corrections go into the same place, so either can take over from the other
export function arms(a, dt) { const t = track(a); if (!t?.h.length) return null; const [i, j, k] = where(a.action.time, t.dur, t.n), out = cur.arm || (cur.arm = new Float32Array(18)); for (let x = 0; x < 18; x++) out[x] = t.h[i * 18 + x] * (1 - k) + t.h[j * 18 + x] * k; return { offsets: out, ease: cur.playing === a.performing && cur.w >= 1 ? 1 : 1 - Math.exp(-dt * 9) }; }
export function play(a, dt) {
  const t = track(a), c = cur; if (!t) { if (c?.playing) handBack(a); sharp(a, on && DANCES.includes(a.performing) && document.body.classList.contains('dance')); return false; }
  const R = c.rig, nj = R.joints.length, all = R.soft.length, body = J().body, [i, j, k] = where(a.action.time, t.dur, t.n), ns = t.c.length === t.n * all * 10 ? all : 0;   // a set from before V6.66.0 knows nothing of her chest on Classic: it holds still there until the new one is done
  const S = c.shown || (c.shown = { q: new Float32Array(nj * 4), c: new Float32Array(all * 10), b: new Float32Array(t.b ? body.data.length : 0) });
  if (c.playing !== a.performing) {   // another dance, or coming in from the live physics: start from what is on screen now
    const F = c.from || (c.from = { q: S.q.slice(), c: S.c.slice(), b: S.b.slice() });
    R.joints.forEach((x, m) => x.bone.quaternion.toArray(F.q, m * 4)); R.soft.forEach((it, m) => { it.b.quaternion.toArray(F.c, m * 10); it.b.position.toArray(F.c, m * 10 + 4); it.b.scale.toArray(F.c, m * 10 + 7); }); if (t.b) F.b.set(body.data);
    c.playing = a.performing; c.w = 0;
  }
  c.w = Math.min(1, c.w + dt / BLEND); const w = c.w * c.w * (3 - 2 * c.w), F = c.from, two = c.two || (c.two = new Float32Array(8));
  for (let m = 0; m < nj; m++) { turn(t.q, (i * nj + m) * 4, (j * nj + m) * 4, k, S.q, m * 4); if (w < 1) { for (let x = 0; x < 4; x++) { two[x] = F.q[m * 4 + x]; two[4 + x] = S.q[m * 4 + x]; } turn(two, 0, 4, w, S.q, m * 4); } const b = R.joints[m].bone; b.quaternion.fromArray(S.q, m * 4); b.updateMatrix(); }
  if (!ns) for (const it of R.soft) { it.b.position.copy(it.pos0); it.b.scale.copy(it.scl0); it.b.updateMatrix(); }
  for (let m = 0; m < ns; m++) {
    const o = m * 10; turn(t.c, (i * ns + m) * 10, (j * ns + m) * 10, k, S.c, o); for (let x = 4; x < 10; x++) S.c[o + x] = t.c[(i * ns + m) * 10 + x] * (1 - k) + t.c[(j * ns + m) * 10 + x] * k;
    if (w < 1) { for (let x = 0; x < 4; x++) { two[x] = F.c[o + x]; two[4 + x] = S.c[o + x]; } turn(two, 0, 4, w, S.c, o); for (let x = 4; x < 10; x++) S.c[o + x] = F.c[o + x] * (1 - w) + S.c[o + x] * w; }
    const b = R.soft[m].b; b.quaternion.fromArray(S.c, o); b.position.fromArray(S.c, o + 4); b.scale.fromArray(S.c, o + 7); b.updateMatrix();
  }
  if (t.b) { const D = body.data, z = D.length, A = i * z, B = j * z; for (let x = 0; x < z; x++) { let v = t.b[A + x] * (1 - k) + t.b[B + x] * k; if (w < 1) v = F.b[x] * (1 - w) + v * w; D[x] = v; } }
  sharp(a, true); return true;
}
// back to the live physics: it goes on from exactly what is on screen
function handBack(a) {
  const c = cur; c.playing = null; if (c.vrm !== a.vrm) return; a.vrm.scene.updateMatrixWorld(true);
  for (const j of c.rig.joints) { const m = j.bone.matrixWorld; j._currentTail.copy(j._initialLocalChildPosition).applyMatrix4(m); if (j._center) j._currentTail.applyMatrix4(j._center.matrixWorld.clone().invert()); j._prevTail.copy(j._currentTail); }
  for (const it of c.rig.soft) { it.ready = false; it.w.fresh = true; } const b = J()?.body; if (b?.on) { b.ready = false; c.fade = { t: 0, b: b.data.slice() }; }
}
export function live(a, dt) { const f = cur?.fade, D = J()?.body?.data; if (!f) return; f.t += dt; const w = Math.min(1, f.t / BLEND); if (D && D.length === f.b.length) for (let i = 0; i < D.length; i++) D[i] = f.b[i] * (1 - w) + D[i] * w; if (w >= 1) cur.fade = null; }

// ---------- the sharpest picture this phone keeps up with, while she dances (Ultra and Medium only). It never changes in the middle of
// a move: a step down waits for the flash of a beat. Her shadow is drawn for every other picture. Both are put back after the song.
let sh = null, best = 0;
export const lower = (pr, floor) => Math.max(floor, Math.round(pr * .82 * 20) / 20);
function sharp(a, dancing) {
  const use = dancing && (a.quality === 'ultra' || a.quality === 'medium'), r = a.renderer;
  if (!use) { if (sh) { sh = null; r.shadowMap.autoUpdate = true; r.shadowMap.needsUpdate = true; a.applyQuality(); } return; }
  const now = performance.now(); if (!sh) { sh = { n: 0, t: now + 2500, want: 0, f: 0, q: a.quality }; r.shadowMap.autoUpdate = false; if (best && best < r.getPixelRatio()) r.setPixelRatio(best); }
  r.shadowMap.needsUpdate = ++sh.f % 2 === 0; if (now >= sh.t) sh.n++;   // the first moments of a song don't count: things are still loading
  if (now - sh.t > 2000) { const fps = sh.n * 1000 / (now - sh.t), pr = r.getPixelRatio(), floor = Math.min(pr, a.quality === 'ultra' ? 1.5 : 1.25); sh.want = fps < 50 && pr > floor + .01 ? lower(pr, floor) : 0; sh.n = 0; sh.t = now; }
  if (sh.want && (!a.party || a.party.pulse > .95)) { best = sh.want; r.setPixelRatio(best); sh.want = 0; sh.n = 0; sh.t = now; }
}

// ---------- Settings
export function status() { const n = cur ? DANCES.filter(d => cur.tracks[d]).length : 0; return !on ? 'Off: hair, clothes and body physics are worked out live during the song.' : cur?.dead ? 'This phone could not prepare her dances, so they run live.' : n === DANCES.length ? 'Ready: all 5 dances are prepared.' : cur?.old ? `Her dances are updating: ${n} of 5. Until then she dances with the last ones.` : `Preparing in the background: ${n} of 5 dances ready. ${window.__av && low(window.__av) ? 'Until then she dances without jiggle.' : 'Until then they run live.'}`; }
function say() { if (note) note.textContent = status(); }
export function mount(settings, contactModule) {
  contact = contactModule; const after = document.querySelector('#body-contact')?.closest('label'); if (!after || note) return;
  const label = after.cloneNode(false), box = document.createElement('input'); box.type = 'checkbox'; box.id = 'dance-ahead'; box.style.cssText = 'width:22px;min-height:22px;accent-color:#fff'; label.append('Dance Ahead', box);
  note = document.createElement('p'); note.className = 'note'; note.setAttribute('role', 'status'); let last = after; while (last.nextElementSibling?.matches('p.note')) last = last.nextElementSibling; last.after(label, note);
  box.checked = on = settings.getItem('danceAhead') !== 'off'; say();
  box.onchange = () => { on = box.checked; since = performance.now(); if (!on) { const a = window.__av; if (cur?.playing && a) handBack(a); if (cur) cur.rec = null; } try { settings.setItem('danceAhead', on ? 'on' : 'off'); } catch { } say(); };
  requestAnimationFrame(prepare); window.__danceAhead = { arms, play, live, still, loaded, status, get state() { return cur; }, _quiet: quiet };
}
