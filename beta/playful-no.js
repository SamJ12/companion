// V6.33.0 Playful No: tap her too often and she has had enough. Who knows you well (level 8 and up) doesn't kick you for it any more: she leans
// in, wags her finger and tells you off with a smile. Everyone else still kicks, and so does anyone you are really rude to in the chat.
// - The movement is Sam's own (beta/gestures/no.json, from his FBX; the two seconds of standing still at its end are left out).
// - It begins when her voice does, so the finger and the "no, no, no" belong together, also when a voice takes a moment to load.
const LINES = [
  '[happy] Ah, ah, ah. No, no, no. Enough already, you.',
  '[happy] Hey! No, no, no. You\'ve had your fun.',
  '[relaxed] Mm-mm. No, no, no. Hands to yourself.',
  '[happy] No, no, no. I know exactly what you\'re doing.',
  '[happy] Okay, no, no, no. You\'re doing this on purpose, aren\'t you?',
  '[relaxed] Uh-uh. No, no, no. One more poke and you owe me dinner.',
  '[happy] Hey, hey. No, no, no. You\'re impossible, you know that?',
  '[relaxed] Nope. No, no, no. Find another button to press.',
];
const FOND = [   // only for characters whose 18+ switch is on
  '[happy] Ah, ah. No, no, no. You\'re lucky I like you.',
  '[shy] Hey, no, no, no. You\'re cute, but that\'s enough.',
];
let last = '', waiting = null;
const pick = () => { const l = (window.__betaAdult?.() === true ? [...LINES, ...FOND] : LINES).filter(x => x !== last); return last = l[Math.floor(Math.random() * l.length)]; };
function move() { if (!waiting) return; clearTimeout(waiting); waiting = null; const a = window.__av; if (a && !a.performing && a.clips?.gesture_no) a.perform('gesture_no', 1); }
(function listen() {   // the moment her voice (or the silent text) starts
  const v = window.__voice; if (!v) return setTimeout(listen, 300);
  const played = v.played.bind(v); v.played = info => { move(); return played(info); };
})();
async function no(speak) {   // speak: the engine's own way to let her say a line
  window.__playfulNoOn = true; clearTimeout(waiting); waiting = setTimeout(move, 5000);
  try { await speak(pick()); } catch (e) { console.warn('playful no', e); } finally { clearTimeout(waiting); waiting = null; window.__playfulNoOn = false; }
}
window.__playfulNo = no;
