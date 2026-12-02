// Face lab (temporary tuning tool): tap an expression, see her face switch, drag sliders for every face shape the
// model has, save. Saved recipes replace the default face for that character everywhere in the app.
import { EMOTIONS, DEFAULT_FACES } from './avatar.js';

const LABEL = { neutral: 'Neutral / cautious', happy: 'Smile', relaxed: 'Soft smile', shy: 'Shy', sad: 'Worried / sad', angry: 'Angry', surprised: 'Surprised', tired: 'Tired' };
const LINES = { neutral: "[neutral] So. What do you want?", happy: "[happy] Ha! Now that's what I'm talking about.", relaxed: "[relaxed] Mm. This is nice.", shy: "[shy] Okay, stop looking at me like that.",
  sad: "[sad] Hey... you okay? You don't look so good.", angry: "[angry] Don't you ever pull that on me again.", surprised: "[surprised] Wait, seriously?", tired: "[tired] Long day. I'm wiped." };

export function recipesFor(store, id) { return store.get('faces_' + id, null); }

export function initFaceLab({ avatar, store, current, toast, perform, voice }) {
  const el = document.createElement('div'); el.id = 'facelab'; el.hidden = true;
  el.innerHTML = `<div class="fl-head"><b>Face lab</b><span id="fl-who"></span><button type="button" id="fl-x" aria-label="Close">✕</button></div>
    <div class="fl-emos" id="fl-emos"></div>
    <div class="fl-sl" id="fl-sl"></div>
    <div class="fl-row"><button type="button" class="btn ghost" id="fl-talk">Say a line</button><button type="button" class="btn ghost" id="fl-reset">Reset</button><button type="button" class="btn" id="fl-save">Save</button></div>`;
  document.body.appendChild(el);
  const $ = s => el.querySelector(s);
  let emo = 'happy', work = {};
  const all = () => ({ ...DEFAULT_FACES(), ...(recipesFor(store, current()) || {}) });
  const names = () => avatar.faceNames || (avatar.vrm?.expressionManager?.expressions || []).map(x => x.expressionName).filter(n => !/^(aa|ih|ou|ee|oh)$|^look|^neutral$/.test(n));
  function show() {
    $('#fl-who').textContent = (avatar.vrm?.meta?.name || '') ;
    $('#fl-emos').innerHTML = EMOTIONS.map(e => `<button type="button" data-e="${e}" aria-pressed="${e === emo}">${LABEL[e]}</button>`).join('');
    const ns = [...new Set([...names(), 'blink'])];
    $('#fl-sl').innerHTML = ns.map(n => `<label><span>${n}</span><input type="range" min="0" max="1" step="0.01" value="${work[n] || 0}" data-n="${n}"><em>${(work[n] || 0).toFixed(2)}</em></label>`).join('');
    avatar.labFace = { ...work };
  }
  function pick(e) { emo = e; work = { ...(all()[e] || {}) }; show(); }
  $('#fl-emos').addEventListener('click', ev => { const b = ev.target.closest('[data-e]'); if (b) pick(b.dataset.e); });
  $('#fl-sl').addEventListener('input', ev => { const i = ev.target.closest('input'); if (!i) return; const v = +i.value; if (v > 0) work[i.dataset.n] = v; else delete work[i.dataset.n]; i.nextElementSibling.textContent = v.toFixed(2); avatar.labFace = { ...work }; });
  $('#fl-talk').addEventListener('click', () => { voice.unlock(); voice.stop(); perform(LINES[emo]); });
  $('#fl-reset').addEventListener('click', () => { const r = recipesFor(store, current()) || {}; delete r[emo]; store.set('faces_' + current(), r); avatar.recipes = r; work = { ...(DEFAULT_FACES()[emo] || {}) }; show(); toast('Back to the default ' + LABEL[emo].toLowerCase() + ' face.'); });
  $('#fl-save').addEventListener('click', () => { const r = recipesFor(store, current()) || {}; r[emo] = { ...work }; store.set('faces_' + current(), r); avatar.recipes = r; toast(LABEL[emo] + ' saved for this character.'); });
  $('#fl-x').addEventListener('click', close);
  function open() { el.hidden = false; document.body.classList.add('lab'); avatar.setFraming?.('face'); pick(emo); }
  function close() { el.hidden = true; document.body.classList.remove('lab'); avatar.labFace = null; }
  return { open, close };
}
