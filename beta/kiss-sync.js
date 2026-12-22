// V6.6 Kiss sync: the "mwah" lands exactly when her hand reaches her lips.
// The base app timed the kiss voice with timers guessed from clip lengths (and, in replies, only asked for the voice
// after 75% of the kiss), so the sound came late. Here the moment comes from the animation itself, frame by frame:
// - moment(): a promise that resolves when the kiss clip reaches the release point (used as the voice's gate)
// - hold(): if her voice has not started by then (still downloading), she holds the pucker until it starts, so the
//   kiss and the sound release together (at most 2.5 s, then she carries on)
// - onMoment(fn): something to do at the kiss (hearts)
// - busy: true while a level-up celebration runs (replies wait for it instead of cutting it off)
const KISS = 'gesture_blow_kiss';
const AT = .205, HOLD_AT = .19, LATE = .3, MAX_HOLD = 2500;   // V6.12.4: the new kiss: both hands at her lips from 0.55 s, they let go at 0.85 s

const K = { waiters: [], calls: [], armed: false, voiceOn: false, act: null, fired: false, held: 0, busy: false };

export function moment() {
  return new Promise(resolve => {
    K.waiters.push(resolve);
    setTimeout(resolve, 7000);                                   // never leave the voice waiting for a kiss that won't come
    late();
  });
}
export function onMoment(fn, delay = 0) { K.calls.push(() => setTimeout(fn, delay * 1000)); late(); }
export function hold(on = true) { K.armed = !!on; K.voiceOn = false; late(); }
export const state = K;

// armed while the kiss is already past its release point: let everything go now
function late() {
  const p = progress(); if (p == null || !K.fired) return;
  if (p < LATE && K.armed && !K.voiceOn && !K.held) pause();
  fire();
}
function progress() {
  const a = window.__av, act = a?.action, clip = act?.getClip();
  if (!clip || clip.name !== KISS || !act.isRunning()) return null;
  if (K.act !== act || act.time < K.lastTime - .05) { K.act = act; K.fired = false; K.held = 0; }   // a new kiss
  K.lastTime = act.time;
  return act.time / clip.duration;
}
function fire() {
  K.fired = true;
  const w = K.waiters.splice(0), c = K.calls.splice(0);
  w.forEach(r => r()); c.forEach(f => { try { f(); } catch { } });
}
function pause() { K.held = performance.now(); K.act?.setEffectiveTimeScale(.05); }   // nearly still, not frozen (a full stop also counted as "not running", which let go at once)
function resume() { if (!K.held) return; K.held = 0; K.armed = false; K.act?.setEffectiveTimeScale(1); }

function tick() {
  requestAnimationFrame(tick);
  const p = progress();
  if (p == null) { if (K.held) resume(); return; }
  if (!K.fired && p >= (K.armed ? HOLD_AT : AT)) {
    if (K.armed && !K.voiceOn) pause();
    fire();
  }
  if (K.held && (K.voiceOn || performance.now() - K.held > MAX_HOLD)) resume();
}
requestAnimationFrame(tick);

// the moment her voice actually starts playing
(function hookVoice() {
  const v = window.__voice;
  if (!v) return setTimeout(hookVoice, 300);
  if (v.__kissHooked) return;
  v.__kissHooked = true;
  const played = v.played.bind(v);
  v.played = info => { K.voiceOn = true; if (K.held) resume(); return played(info); };
})();

window.__kiss = { moment, hold, onMoment, get busy() { return K.busy; }, set busy(b) { K.busy = !!b; } };
