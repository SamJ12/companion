// Forma page: drop → look → fix wardrobe → convert → check → download
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { THREE, AREAS, load, convert, check, show, newPiece } from './forge.js';

const $ = s => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
export const VERSION = '1.3';
const mb = b => (b / 1e6 >= 10 ? Math.round(b / 1e6) : (b / 1e6).toFixed(1)) + ' MB';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let model = null, pieces = [], on = {}, result = null, busy = false;

// ---------- viewer
const view = $('#view'), renderer = new THREE.WebGLRenderer({ canvas: view, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene3 = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.01, 1000), ctl = new OrbitControls(cam, view);
ctl.enableDamping = true;
scene3.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2.2)); const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(1, 2, 3); scene3.add(key);
let shown = null;
function put(obj) {
  if (shown) scene3.remove(shown); shown = obj; if (!obj) return; scene3.add(obj);
  obj.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(obj), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const r = Math.max(s.x, s.y, s.z) || 1; ctl.target.copy(c); cam.near = r / 200; cam.far = r * 50; cam.updateProjectionMatrix();
  // face it from whichever side it looks at (VRM 0 faces away)
  cam.position.set(c.x, c.y + r * 0.05, c.z + r * 2.1 * (obj.userData.back ? -1 : 1)); ctl.update();
}
(function loop() { requestAnimationFrame(loop); const w = view.clientWidth, h = view.clientHeight;
  if (view.width !== Math.round(w * renderer.getPixelRatio()) || view.height !== Math.round(h * renderer.getPixelRatio())) { renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  ctl.update(); renderer.render(scene3, cam); })();

// ---------- steps
// ---------- progress: a bar with %, what it's doing right now, a running log, and a clock so you can see it's alive
const P = { pct: 0, t0: 0, timer: 0, lo: 0, hi: 1 };
function begin(title, lo = 0, hi = 1) {
  P.pct = 0; P.lo = lo; P.hi = hi; P.t0 = performance.now(); P.eta = null; $('#log').innerHTML = ''; $('#prog').classList.add('on'); $('#prog').classList.remove('fail', 'ok');
  $('#ptitle').textContent = title; paint(); clearInterval(P.timer); P.timer = setInterval(paint, 250);
}
const dur = s => s < 60 ? Math.max(1, Math.round(s)) + ' s' : Math.floor(s / 60) + ' min ' + Math.round(s % 60) + ' s';
function paint() { $('#ppct').textContent = Math.floor(P.pct * 100) + '%'; $('#pbar').style.width = (P.pct * 100).toFixed(1) + '%';
  const s = (performance.now() - P.t0) / 1000, p = P.pct, live = !$('#prog').matches('.ok,.fail');
  // time left from how fast it has gone so far (smoothed so it doesn't jump around)
  let left = ''; if (live) { if (p > 0.03 && s > 1.5) { const est = s * (1 - p) / p; P.eta = P.eta == null ? est : P.eta * 0.85 + est * 0.15; left = ' · about ' + dur(P.eta) + ' left'; } else left = ' · estimating time…'; }
  $('#ptime').textContent = (live ? '' : 'took ') + dur(s) + left; }
// text: what it's doing now · frac: progress within the current phase · log: a line for the record
function status(text, frac, log) {
  if (text) $('#pnow').textContent = text;
  if (frac != null) P.pct = Math.max(P.pct, Math.min(1, P.lo + (P.hi - P.lo) * frac));
  if (log) { const li = el('li', '', esc(log)); $('#log').append(li); const L = $('#log'); L.scrollTop = L.scrollHeight; }
  paint();
}
function finish(text, ok = true) { P.pct = ok ? 1 : P.pct; clearInterval(P.timer); paint(); $('#pnow').textContent = text; $('#prog').classList.add(ok ? 'ok' : 'fail');
  status(null, null, (ok ? '✓ ' : '✗ ') + text); }
function stage(name) { document.body.dataset.stage = name; }

async function open(file) {
  if (busy || !file) return; busy = true; stage('loading'); result = null; $('#result').innerHTML = ''; put(null);
  begin('Opening your model'); status('Got your file', 0.01, `Got your file: ${file.name} (${mb(file.size)})`);
  await new Promise(r => setTimeout(r, 30));   // let the screen show it before the heavy work starts
  if (model) dispose(model.scene); model = null;
  try {
    model = await load(file, status, choose);
    pieces = model.pieces; on = {}; for (const p of pieces) on[p.id] = !p.off;
    if (model.isVrm && model.gltf.userData.vrm.meta?.metaVersion === '0') model.scene.userData.back = true;
    status('Showing it', 0.99); put(model.scene); show(pieces, on); drawInfo(); drawPieces(); stage('edit');
    finish(`Opened. ${pieces.length} wardrobe pieces found. Check them, then tap Convert.`);
  } catch (e) { console.error(e); if (!window.__formaQueued && !busy) stage('start');
window.__formaReady = true; document.getElementById('boot')?.remove(); finish((e.friendly ? '' : 'Couldn\'t open it: ') + e.message, false); }
  busy = false;
}
function drawInfo() {
  const s = model.stats, kind = model.isVrm ? 'VRM' : model.kind.toUpperCase();
  $('#info').innerHTML = `<div class="chip"><b>${esc(model.file.name)}</b></div>
    <div class="chips"><span>${kind}</span><span>${mb(s.bytes)}</span><span>${s.tris.toLocaleString()} triangles</span><span>${s.textures} textures${s.biggest ? ' · up to ' + s.biggest + ' px' : ''}</span></div>
    ${s.tris > 400000 ? '<p class="warn">Very heavy mesh. The app will run it, but older phones may stutter.</p>' : ''}`;
}

// ---------- wardrobe editor
function drawPieces() {
  const box = $('#pieces'); box.innerHTML = '';
  if (!pieces.length) box.append(el('p', 'muted', 'No clothing pieces found by name. Add them from the parts list below.'));
  for (const p of pieces) {
    const row = el('div', 'piece' + (p.remove ? ' gone' : ''));
    row.innerHTML = `<label class="sw"><input type="checkbox" ${on[p.id] !== false && !p.remove ? 'checked' : ''} ${p.remove ? 'disabled' : ''}><i></i></label>
      <div class="pmain"><input class="pname" value="${esc(p.name)}" aria-label="Name">
      <div class="prow"><select aria-label="Area">${AREAS.map(a => `<option ${a === p.area ? 'selected' : ''}>${a}</option>`).join('')}</select>
      <button class="tog ${p.adult ? 'act' : ''}" data-k="adult" title="Only shown for characters marked 18+">18+</button>
      <button class="tog ${p.off ? 'act' : ''}" data-k="off" title="Starts switched off">Starts off</button>
      <button class="tog del ${p.remove ? 'act' : ''}" data-k="remove" title="Leave it out of the file">${p.remove ? 'Removed' : 'Remove'}</button></div>
      <div class="small">${p.targets.length} part${p.targets.length > 1 ? 's' : ''}</div></div>`;
    row.querySelector('input[type=checkbox]').onchange = e => { on[p.id] = e.target.checked; show(pieces, on); };
    row.querySelector('.pname').oninput = e => { p.name = e.target.value; };
    row.querySelector('select').onchange = e => { p.area = e.target.value; };
    row.querySelectorAll('.tog').forEach(b => b.onclick = () => { p[b.dataset.k] = !p[b.dataset.k]; show(pieces, on); drawPieces(); });
    box.append(row);
  }
  // parts not in any piece
  const used = new Set(pieces.flatMap(p => p.targets.map(t => t.mesh.uuid + (t.mat ? t.mat.uuid : ''))));
  const free = model.parts.filter(t => !used.has(t.mesh.uuid + (t.mat ? t.mat.uuid : '')));
  // one row per real part: outline copies and numbered strands (Hair_1, Hair_2…) together
  const groups = new Map();
  for (const t of free) { const k = t.label.replace(/\s*\(outline\)/ig, '').replace(/[_.]\d+(?=\s·|$)/g, ''); (groups.get(k) || groups.set(k, []).get(k)).push(t); }
  const list = $('#parts'); list.innerHTML = '';
  $('#partsHead').textContent = `Other parts (${groups.size}) · body, hair, face, or clothes the scan missed`;
  for (const [k, ts] of groups) {
    const r = el('div', 'part', `<span>${esc(k)}${ts.length > 1 ? ' <i class="small">×' + ts.length + '</i>' : ''}</span><button class="mini peek">Blink</button><button class="mini add">+ Make piece</button>`);
    r.querySelector('.peek').onclick = () => blink(ts);
    r.querySelector('.add').onclick = () => { const p = newPiece(ts[0]); p.targets = ts.map(t => ({ mesh: t.mesh, mat: t.mat })); pieces.push(p); on[p.id] = true; drawPieces(); };
    list.append(r);
  }
}
function blink(ts) { let n = 0; const set = v => ts.forEach(t => t.mat ? (t.mat.visible = v) : (t.mesh.visible = v)); const iv = setInterval(() => { set(n % 2 === 1); if (++n > 5) { clearInterval(iv); set(true); show(pieces, on); } }, 220); }

// archives with several models: ask which
function choose(list) {
  return new Promise(ok => {
    const m = el('div', 'modal', `<div class="sheet"><h3>Which model?</h3>${list.map((x, i) => `<button data-i="${i}">${esc(x.name)} <span class="small">${mb(x.size)}</span></button>`).join('')}<button class="ghost" data-i="-1">Cancel</button></div>`);
    m.onclick = e => { const b = e.target.closest('button'); if (!b) return; m.remove(); ok(b.dataset.i < 0 ? null : list[+b.dataset.i].name); };
    document.body.append(m);
  });
}

// ---------- convert
$('#go').onclick = async () => {
  if (busy || !model) return; busy = true; stage('working'); const t0 = performance.now();
  begin('Converting for Companion', 0, 0.9); scrollTo({ top: 0, behavior: 'smooth' });
  try {
    const target = +$('#target').value * 1e6, maxCap = +$('#cap').value;
    const out = await convert(model, pieces, { target, maxCap, onStage: status });
    P.lo = 0.9; P.hi = 1; status('Opening the new file like Companion will…', 0.1, `New file: ${mb(out.buffer.byteLength)}. Checking it with the app's own loader`);
    await new Promise(r => setTimeout(r, 30));
    const r = await check(out.buffer);
    status(null, 0.9, `Body: ${r.body}`); status(null, null, `Face: ${r.face || 'none'}`); status(null, null, `Physics: ${r.physics || 'none'}`); status(null, null, `Wardrobe: ${r.wardrobe.length} switches`);
    const name = model.file.name.replace(/\.[^.]+$/, '') + '-companion.' + out.ext;
    result = { blob: new Blob([out.buffer], { type: 'application/octet-stream' }), name };
    if (!model.src) dispose(model.scene);   // the original was rebuilt; show the finished file instead
    r.scene.userData.back = r.vrm && model.scene.userData.back; put(r.scene);
    drawResult(out, r, (performance.now() - t0) / 1000);
    stage('done'); finish(r.ok ? `Done: ${mb(model.file.size)} → ${mb(out.buffer.byteLength)}. Download it below.` : 'Converted, but the app won\'t be able to animate it (see below).', r.ok);
  } catch (e) { console.error(e); stage('edit'); finish('Conversion failed: ' + e.message, false); }
  busy = false;
};
function drawResult(out, r, secs) {
  const before = model.file.size, after = out.buffer.byteLength, target = +$('#target').value * 1e6;
  const row = (ok, k, v) => `<div class="check ${ok ? 'ok' : 'bad'}"><i>${ok ? '✓' : '!'}</i><b>${k}</b><span>${esc(v)}</span></div>`;
  const tagged = r.wardrobe.filter(w => w.tagged).length;
  $('#result').innerHTML = `<div class="big"><span>${mb(before)}</span><em>→</em><b>${mb(after)}</b></div>
    <p class="small">${after <= before ? Math.round(100 - 100 * after / before) + '% smaller' : /zip|7z|rar/.test(model.kind) || /\.(zip|7z|rar)$/i.test(model.file.name) ? 'the archive was compressed, the model inside is what counts' : 'a little bigger: the original was packed tighter'} · ${secs.toFixed(1)} s · .${out.ext}${after > target ? ' · still above your size target: the meshes alone are this heavy' : ''}</p>
    ${row(r.ok, 'Body', r.body)}${row(true, 'Face', r.face || 'none')}${row(true, 'Physics', r.physics || 'none')}
    ${row(r.wardrobe.length > 0, 'Wardrobe', r.wardrobe.length ? `${r.wardrobe.length} switches (${tagged} tagged in the file)` : 'nothing switchable')}
    <div class="wl">${r.wardrobe.map(w => `<span>${esc(w.name)}</span>`).join('')}</div>
    <button id="dl" class="primary">Download ${esc(result.name)}</button>
    ${canShare() ? '<button id="share">Save to Files / Share</button>' : ''}
    <button id="again" class="ghost">Convert another model</button>`;
  $('#dl').onclick = () => { const a = el('a'); a.href = URL.createObjectURL(result.blob); a.download = result.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  if ($('#share')) $('#share').onclick = async () => { try { await navigator.share({ files: [new File([result.blob], result.name, { type: 'application/octet-stream' })] }); } catch (e) { if (e.name !== 'AbortError') status(null, null, 'Share failed: ' + e.message); } };
  $('#again').onclick = () => { put(null); $('#prog').classList.remove('on'); if (!window.__formaQueued && !busy) stage('start');
window.__formaReady = true; document.getElementById('boot')?.remove(); scrollTo({ top: 0, behavior: 'smooth' }); };   // back to the picker: on iPhone a file can only be picked from a direct tap
}
function canShare() { try { return !!navigator.canShare && navigator.canShare({ files: [new File([new Uint8Array(1)], 'x.glb', { type: 'application/octet-stream' })] }); } catch { return false; } }
function dispose(root) { root?.traverse(o => { o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) { for (const k in m) m[k]?.isTexture && m[k].dispose(); m?.dispose?.(); } }); }

// ---------- file in
// the page's built-in starter script catches the pick instantly (even before this file loaded) and hands it here
window.__formaOpen = f => open(f);
if (window.__formaQueued) { const f = window.__formaQueued; window.__formaQueued = null; open(f); }
// the picker is a real <label> around the input (no accept filter): iOS opens it from a direct tap and greys nothing out
const drop = $('#drop');
addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) drop.classList.remove('over'); });
addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); open(e.dataTransfer.files[0]); });
window.__forma = { open, get model() { return model; }, get pieces() { return pieces; }, get result() { return result; } };   // for tests
if (!window.__formaQueued && !busy) stage('start');
window.__formaReady = true; document.getElementById('boot')?.remove();
