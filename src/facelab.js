// !!! TEMPORARY: the whole face lab, the side test buttons and the robot test voice get REMOVED once face testing is done.
// Face lab (temporary tuning tool): tap an expression, see her face switch, drag sliders for every face shape the
// model has, save. Saved recipes replace the default face for that character everywhere in the app.
import { EMOTIONS, DEFAULT_FACES } from './avatar.js';

const LABEL = { neutral: 'Neutral / cautious', happy: 'Smile', relaxed: 'Soft smile', shy: 'Shy', sad: 'Worried / sad', angry: 'Angry', surprised: 'Surprised', tired: 'Tired' };
const LINES = { neutral: "[neutral] So. What do you want?", happy: "[happy] Ha! Now that's what I'm talking about.", relaxed: "[relaxed] Mm. This is nice.", shy: "[shy] Okay, stop looking at me like that.",
  sad: "[sad] Hey... you okay? You don't look so good.", angry: "[angry] Don't you ever pull that on me again.", surprised: "[surprised] Wait, seriously?", tired: "[tired] Long day. I'm wiped." };

// Looks to try (not saved to a mood): built from the extra face shapes when the model has them, else from basic presets
const LOOKS = [
  ['Smile', { smileL: .45, smileR: .45, squintL: .1, squintR: .1 }, { happy: .35 }],
  ['Happy', { smileL: .65, smileR: .65, upperLipUp: .3, jawOpen: .08, squintL: .2, squintR: .2 }, { happy: .6 }],
  ['Amused', { smileL: .55, smileR: .38, squintL: .25, squintR: .2, browOuterUpL: .15 }, { happy: .45, relaxed: .2 }],
  ['Laugh', 'laugh', 'laugh'],
  ['Smirk', { smileL: .5, browOuterUpL: .15, squintR: .1 }, { happy: .25, relaxed: .2 }],
  ['Flirty', { smileL: .35, smileR: .18, squintL: .3, squintR: .3, browOuterUpR: .25, blink: .12 }, { happy: .25, relaxed: .35, blink: .15 }],
  ['Bedroom eyes', { smileL: .2, smileR: .2, squintL: .25, squintR: .25, blink: .35, jawOpen: .04 }, { relaxed: .45, blink: .35 }],
  ['Cautious', { browDownL: .25, browOuterUpR: .2, squintL: .2, squintR: .2, lipsPress: .15 }, { angry: .15, relaxed: .1 }],
  ['Worried', { browInnerUp: .55, frownL: .2, frownR: .2 }, { sad: .45 }],
  ['Mad', { browDownL: .55, browDownR: .55, squintL: .25, squintR: .25, lipsPress: .35, sneerL: .1, sneerR: .1 }, { angry: .45 }],
  ['A bit surprised', { browInnerUp: .3, browOuterUpL: .35, browOuterUpR: .35, eyeWideL: .2, eyeWideR: .2, jawOpen: .05 }, { surprised: .25 }],
  ['Shocked', { browInnerUp: .6, browOuterUpL: .7, browOuterUpR: .7, eyeWideL: .5, eyeWideR: .5, jawOpen: .3 }, { surprised: .6 }],
];
const TALKS = [
  ['Hello', '[happy] Hey, you. I was hoping you would show up today.'],
  ['Calm chat', '[relaxed] So, tell me about your day. What did you get up to? Anything good?'],
  ['Story', '[neutral] We were out past the canyon, engine smoking, no water left, and Mitch just laughs and says, relax, we will make it. And we did.'],
  ['Fast & excited', '[happy] Okay okay, listen, we grab the car, hit the highway, and we are out of this city before sunrise!'],
  ['Question', '[surprised] Wait, are you serious? You actually did that? How?'],
  ['Every sound', '[neutral] Pretty bubbly, fresh peaches. Who knew? Five big oranges, wow. Each eel ate a tiny fig. My mom made muffins.'],
  ['Laughing', '[happy] Ha! Oh my god, stop it. [happy] You are ridiculous, you know that?'],
  ['Worried', '[sad] Hey. You do not look okay. [sad] Talk to me, what is going on?'],
  ['Flirty', '[shy] You keep looking at me like that and I might just let you stay the night.'],
  ['Whisper close', '[relaxed] Come here. [shy] Closer. I want to tell you something.'],
  ['Mad', '[angry] No. You do not get to walk away from me in the middle of this.'],
  ['Shouting', '[angry] Are you kidding me?! [angry] Get back here, right now!'],
];
export function recipesFor(store, id) { return store.get('faces_' + id, null); }

export function initFaceLab({ avatar, store, current, toast, perform, voice }) {
  const el = document.createElement('div'); el.id = 'facelab'; el.hidden = true;
  el.innerHTML = `<div class="fl-head"><b>Face lab</b><span id="fl-who"></span><button type="button" id="fl-x" aria-label="Close">✕</button></div>
    <div class="fl-emos" id="fl-emos"></div>
    <div class="fl-emos" id="fl-looks"></div>
    <div class="fl-emos" id="fl-talks"></div>
    <label class="fl-free"><input type="checkbox" id="fl-free" checked> Robot test voice (temporary, for lip testing)</label>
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
  function pick(e) { stopLaugh(); look = null; emo = e; work = { ...(all()[e] || {}) }; show(); }
  let look = null, laughT = null;
  const hasExtra = () => names().includes('smileL');
  function stopLaugh() { if (laughT) { clearInterval(laughT); laughT = null; } }
  function pickLook(i) {
    stopLaugh(); const [nm, extra, basic] = LOOKS[i]; look = nm;
    if (extra === 'laugh') {   // a laugh moves: smile held, jaw and cheeks bounce
      const base = hasExtra() ? { smileL: .75, smileR: .75, squintL: .35, squintR: .35, upperLipUp: .35 } : { happy: .7 };
      let t = 0; laughT = setInterval(() => { t += .05; const b = Math.abs(Math.sin(t * 9)) * Math.max(0, 1 - t / 2.6);
        work = { ...base, ...(hasExtra() ? { jawOpen: .08 + .22 * b } : { aa: .15 + .35 * b }) }; avatar.labFace = { ...work }; if (t > 2.8) stopLaugh(); }, 50);
      voice.unlock(); voice.stop(); say('[happy] Ha ha ha! Oh, stop it, you are killing me.');
    } else work = { ...(hasExtra() ? extra : basic) };
    show(); $$('#fl-looks button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l == i));
    $$('#fl-emos button[data-e]').forEach(b => b.setAttribute('aria-pressed', 'false'));
  }
  const $$ = s => el.querySelectorAll(s);
  // test lines never touch the AI; with "free voice" on they use the phone's own voice so no voice credits are spent either
  function say(line) {
    voice.unlock(); voice.stop();
    // TEMPORARY (remove after lip testing): test lines use the phone's robot voice so you hear her while watching the lips
    const robot = $('#fl-free').checked, keepEngine = voice.cfg.engine, keepMute = voice.muted; if (robot) { voice.cfg.engine = 'device'; voice.muted = false; }
    const keepFace = avatar.labFace; if (!look) avatar.labFace = null;   // talking lines use her real moods, not the slider face
    Promise.resolve(perform(line)).finally(() => { voice.cfg.engine = keepEngine; voice.muted = keepMute; if (!look) avatar.labFace = keepFace; });
  }
  $('#fl-looks').innerHTML = LOOKS.map(([n], i) => `<button type="button" data-l="${i}">${n}</button>`).join('');
  $('#fl-talks').innerHTML = TALKS.map(([n], i) => `<button type="button" data-t="${i}">${n}</button>`).join('');
  $('#fl-looks').addEventListener('click', ev => { const b = ev.target.closest('[data-l]'); if (b) pickLook(+b.dataset.l); });
  $('#fl-talks').addEventListener('click', ev => { const b = ev.target.closest('[data-t]'); if (b) say(TALKS[+b.dataset.t][1]); });
  $('#fl-emos').addEventListener('click', ev => { const b = ev.target.closest('[data-e]'); if (b) pick(b.dataset.e); });
  $('#fl-sl').addEventListener('input', ev => { const i = ev.target.closest('input'); if (!i) return; const v = +i.value; if (v > 0) work[i.dataset.n] = v; else delete work[i.dataset.n]; i.nextElementSibling.textContent = v.toFixed(2); avatar.labFace = { ...work }; });
  $('#fl-talk').addEventListener('click', () => say(LINES[emo]));
  $('#fl-reset').addEventListener('click', () => { const r = recipesFor(store, current()) || {}; delete r[emo]; store.set('faces_' + current(), r); avatar.recipes = r; work = { ...(DEFAULT_FACES()[emo] || {}) }; show(); toast('Back to the default ' + LABEL[emo].toLowerCase() + ' face.'); });
  $('#fl-save').addEventListener('click', () => {
    if (look) return toast('Looks are for trying out. Tap a mood (Smile, Angry…) to save a face for it.'); const r = recipesFor(store, current()) || {}; r[emo] = { ...work }; store.set('faces_' + current(), r); avatar.recipes = r; toast(LABEL[emo] + ' saved for this character.'); });
  $('#fl-x').addEventListener('click', close);
  // Temporary test strip on the right edge of the home screen: one tap = her face changes right away.
  const side = document.createElement('div'); side.id = 'fl-side';
  side.innerHTML = `<button type="button" data-off>Off</button>` + EMOTIONS.map(e => `<button type="button" data-se="${e}">${LABEL[e].split(' /')[0]}</button>`).join('')
    + LOOKS.map(([n], i) => `<button type="button" data-sl="${i}">${n}</button>`).join('') + `<button type="button" data-kiss>💋 Kiss</button>`;
  document.body.appendChild(side);
  const tside = document.createElement('div'); tside.id = 'fl-tside';
  tside.innerHTML = TALKS.map(([n], i) => `<button type="button" data-st="${i}">🗣 ${n}</button>`).join('');
  document.body.appendChild(tside);
  tside.addEventListener('click', ev => { const b = ev.target.closest('[data-st]'); if (b) say(TALKS[+b.dataset.st][1]); });
  side.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    side.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b && !b.dataset.st));
    if (b.dataset.off !== undefined) { stopLaugh(); look = null; avatar.labFace = null; return; }
    if (b.dataset.kiss !== undefined) { stopLaugh(); look = null; avatar.labFace = null; if (avatar.clips?.gesture_blow_kiss) avatar.playOnce('gesture_blow_kiss', 0.4, () => avatar.backToIdle(0.6)); else toast('This model has no kiss animation loaded yet.'); return; }
    if (b.dataset.se) { pick(b.dataset.se); return; }
    if (b.dataset.sl) { pickLook(+b.dataset.sl); return; }
    if (b.dataset.st) say(TALKS[+b.dataset.st][1]);
  });
  function open() { el.hidden = false; document.body.classList.add('lab'); avatar.setFraming?.('face'); pick(emo); }
  function close() { stopLaugh(); look = null; el.hidden = true; document.body.classList.remove('lab'); avatar.labFace = null; }
  return { open, close };
}
