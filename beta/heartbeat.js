// V6.37.0 Heartbeat: the first playable scene. When your eyes open again after "Grab and throw", she lies on the bed and her heart is stopping.
// The tapping is Sam's design "Swell" (swell.js): waves close in on a glass heart; tap as one reaches it. V6.39.3: it took the place of the golf bar.
//
//   A1 -> A2 -> A3 -> A4 -> she is back. Each stage is a loop of LOOP seconds and ends when the heart is full of water. V6.39.7, Sam: a tap at the right
//   moment gives GOOD percent, a mistake (a tap at the wrong moment, or a wave that goes by) takes BAD percent, never below empty and never an earlier
//   stage. The waves come on the kicks of the song: every second beat, then twice as often, then the quick double kicks too (PLAN in swell.js). The fuller
//   the heart, the faster the loop.
//   V6.38.1: A1 begins at normal speed, A2 is a little faster, A3 a little more, and A4 is calm again: normal speed, and the waves as slow as in A1.
//
// The four animations are PLACEHOLDERS, written as formulas in STAGES[i].pose, until a recorded one takes their place. V6.38.0: Sam does that
// himself, with the button "Animations" (heart-moves.js); there a file is tried, fitted and saved into the app.
// V6.39.0 Own Camera: each stage also has a view (heart-moves.js): where the character lies and where the camera stands, set by Sam in the same card.
// Without one the camera is the scripted one below. Before all that, `settle` measures the back of this character and the lowest joint of every
// animation, so that whoever lies there lies ON the mattress; one fixed height let some sink in and others float.
// scenes.js owns the camera, the room and the black; it calls frame() instead of its own scene while the game is on.
// Own animations, places and cameras are only for characters marked 18+ in the Cast, never for the built-in Shibu: the same rule as everywhere
// (hip-shape.js). A free camera round somebody on a bed is not for a schoolgirl. With everyone else: the placeholders, the scripted camera, no button.
// V6.40.0 Movie Hit: cartoon blood that Sam places himself (heart-splash.js, the tab Splash of the card). V6.40.5, Sam: with every good tap in A4, all five, and nowhere else.
// V6.42.0 Her Lines: what is said in each stage, written by Sam in the tab Speech (heart-lines.js).
import { makeSpeech } from './heart-lines.js?v=6420';
import { makeGhost } from './npc-ghost.js?v=6501';   // V6.49.2: the NPC is see-through with an outline
import { read as kept, write as keep } from './keep.js?v=61205';   // V6.50.0: the hint is only there until you have learned it, once
import { makeGrip } from './scene-grip.js?v=63911';
import { way } from './heart-ending.js?v=6642';
let moves = null, hearts = null, makeSwell = null, makeSplash = null, grown = () => false; const lib = async () => { if (!moves) { const [m, h, b, w, x] = await Promise.all([import('./heart-moves.js?v=6690'), import('./hip-shape.js?v=62820'), import('./petals.js?v=6392'), import('./swell.js?v=63911'), import('./heart-splash.js?v=6405')]); makeSwell = w.makeSwell; makeSplash = x.makeSplash; grown = h.adult; hearts = b.makePetals; moves = m; } };
export const LOOP = 6, GOOD = 10, BAD = 5, LAST_GOOD = 20, GLIDE = 3;   // GLIDE: seconds the camera takes from one stage to the next (V6.39.8, Sam: slow and soft)
const PI = Math.PI, RAD = PI / 180, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;

// ---------- The rules, without any picture (tests/heartbeat.mjs)
export const newGame = () => ({ stage: 0, full: 0, won: false });                   // full: percent
export function press(g, hit) {   // -> 'hit' | 'stage' | 'won' | 'miss'
  if (g.won) return 'won'; if (!hit) { g.full = Math.max(0, g.full - BAD); return 'miss'; }
  g.full = Math.min(100, g.full + (g.stage === 3 ? LAST_GOOD : GOOD)); if (g.full < 100) return 'hit'; if (g.stage === STAGES.length - 1) { g.won = true; return 'won'; } g.stage++; g.full = 0; return 'stage';
}
export const speed = g => g.stage === 3 ? 1 : 1 + .15 * g.stage + .10 * g.full / 100;   // of the animation: 1 to 1.1, 1.15 to 1.25, 1.3 to 1.4, and 1

// ---------- The placeholder animations. beat(): one heartbeat, a quick push and a slow fall
export const beat = x => { x -= Math.floor(x); return x < .09 ? sm(0, .09, x) : 1 - sm(.09, .42, x); };
const wave = (p, n = 1, off = 0) => Math.sin(2 * PI * (p * n + off));
const BONES = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot'];
// o[bone] = [x, y, z] in degrees. x: + bends forward (a knee: back; an upper arm: turns in, so a bent elbow brings the hand to the chest), y: turns, z: tips to the side. All poses start from lying flat with the arms down
function flat(o) {
  for (const b of BONES) { const a = o[b]; a[0] = a[1] = a[2] = 0; }
  o.leftUpperArm[2] = -62; o.rightUpperArm[2] = 66; o.leftLowerArm[1] = -14; o.rightLowerArm[1] = 18; o.leftUpperLeg[2] = 5; o.rightUpperLeg[2] = -7; o.rightUpperLeg[0] = -5; o.rightLowerLeg[0] = 11; o.leftFoot[0] = 26; o.rightFoot[0] = 24;
}
export const STAGES = [
  { name: 'A1', beats: 3, pose(p, o) {   // almost gone: a weak beat now and then, the head hangs to the side
    const b = beat(p * 3); flat(o); o.head[1] = 30 + 2 * wave(p); o.neck[1] = 12; o.chest[0] = -2.5 * b; o.upperChest[0] = -1.5 * b - .8 * wave(p); o.leftShoulder[2] = 1.5 * b; o.rightShoulder[2] = -1.5 * b; o.leftHand[0] = 4 * b;
  } },
  { name: 'A2', beats: 6, pose(p, o) {   // the heart answers: the body jolts, the head rolls, one hand looks for something to hold
    const b = beat(p * 6), roll = wave(p); flat(o); o.head[1] = 20 * roll; o.neck[1] = 8 * roll; o.head[0] = -4 * b; o.chest[0] = -4 * b; o.upperChest[0] = -3 * b; o.leftShoulder[2] = 3 * b; o.rightShoulder[2] = -3 * b;
    const seek = sm(.12, .4, p) * (1 - sm(.62, .92, p)); o.leftLowerArm[1] = -14 - 38 * seek; o.leftUpperArm[0] = 22 * seek; o.leftHand[2] = 10 * wave(p, 3) * seek; o.rightLowerArm[1] = 18 + 5 * b; o.rightUpperLeg[0] = -5 - 7 * seek; o.rightLowerLeg[0] = 11 + 14 * seek;
  } },
  { name: 'A3', beats: 10, pose(p, o) {   // coming back: two coughs lift head and shoulders off the pillow, a hand goes to the heart
    const b = beat(p * 10), c = Math.max(sm(.08, .16, p) * (1 - sm(.2, .42, p)), sm(.55, .63, p) * (1 - sm(.68, .94, p))), sh = c * wave(p, 14); flat(o); o.spine[0] = 7 * c; o.chest[0] = 11 * c - 3 * b * (1 - c); o.upperChest[0] = 9 * c + sh; o.neck[0] = 13 * c; o.head[0] = 11 * c + 1.5 * sh; o.head[1] = 9 * wave(p, 1, .1);
    o.rightUpperArm[2] = 58; o.rightUpperArm[0] = 50; o.rightUpperArm[1] = 14; o.rightLowerArm[1] = 116 + 5 * c; o.rightHand[1] = 8; o.leftLowerArm[1] = -22 - 18 * c; o.leftHand[2] = -14 * c; o.leftUpperLeg[0] = -9 * c; o.leftLowerLeg[0] = 17 * c; o.rightUpperLeg[0] = -14; o.rightLowerLeg[0] = 28;
  } },
  { name: 'A4', beats: 6, pose(p, o) {   // the storm is over: deep, even breaths, the hand rests on the heart, the head comes to the middle
    flat(o); const a = wave(p, 2), b = beat(p * 6); o.head[1] = 8 + 3 * wave(p); o.head[0] = 2 * a; o.neck[1] = 3; o.chest[0] = -2.6 * a - 1.2 * b; o.upperChest[0] = -1.8 * a; o.leftShoulder[2] = 1.6 * a; o.rightShoulder[2] = -1.6 * a; o.leftHand[0] = 3 * a;
    o.rightUpperArm[2] = 58; o.rightUpperArm[0] = 50; o.rightUpperArm[1] = 14; o.rightLowerArm[1] = 116 - a; o.rightHand[1] = 8; o.rightUpperLeg[0] = -9; o.rightLowerLeg[0] = 18;
  } },
];
export const BACK = { name: 'back', beats: 5, pose(p, o) {   // awake, breathing, looking at you
  flat(o); const a = wave(p, 2); o.neck[0] = 10; o.head[0] = 9; o.head[1] = 6 + 2 * wave(p); o.chest[0] = 3 - 1.8 * a; o.upperChest[0] = 3 - 1.2 * a; o.rightUpperArm[2] = 58; o.rightUpperArm[0] = 50; o.rightUpperArm[1] = 14; o.rightLowerArm[1] = 116 - a; o.rightHand[1] = 8; o.rightUpperLeg[0] = -14; o.rightLowerLeg[0] = 28;
} };
const FINGERS = ['left', 'right'].flatMap(s => ['Thumb', 'Index', 'Middle', 'Ring', 'Little'].flatMap(f => (f === 'Thumb' ? ['Metacarpal', 'Proximal', 'Distal'] : ['Proximal', 'Intermediate', 'Distal']).map(j => s + f + j)));
const ALL = [...BONES, 'leftToes', 'rightToes', ...FINGERS], CURL = { Index: 22, Middle: 27, Ring: 31, Little: 35 };
export const emptyPose = () => Object.fromEntries(BONES.map(b => [b, [0, 0, 0]]));

const CSS = `#hb{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .5s}#hb.on{opacity:1}#hb[hidden]{display:none}
#hb .hit{position:absolute;right:0;bottom:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#hb .how{position:absolute;right:132px;left:24px;bottom:calc(var(--sb) * .6 + 58px);margin:0;text-align:right;font-size:17px;line-height:1.3;font-weight:600;text-shadow:0 1px 14px rgba(0,0,0,.6);opacity:0;transition:opacity .5s}#hb .how.y{opacity:1}
#hb .say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#hb .own{pointer-events:auto;position:absolute;left:15px;top:calc(var(--st) + 14px);min-height:44px;font-size:15px;font-weight:500;color:rgba(255,255,255,.7)}#hb:not(.grown) .own,#hb.edit :is(.hit,.how,.own),#hb.won .own,#fp.clean .own{display:none}
`.replace(/\s+$/, '');
// after the last hit, in seconds: the wave runs, she has opened her eyes, the camera leaves her for the window, your eyes close
const END = { burst: .62, shut: 7.8, close: 2900 };

// k: what scenes.js lends: { A, V, Q, eye, look, cam, ui, room, over }
export function makeHeartbeat(k) {
  const { A, V, Q, eye, look, cam, ui, room } = k, at = { x: -.55, z: -2.12 }, q = new Q(), e = [new Q(), new Q(), new Q()], AX = [new V(1, 0, 0), new V(0, 1, 0), new V(0, 0, 1)], v = new V(), hips = new V(), chest = new V(), head = new V(), aim = new V();
  const poseB = emptyPose(), one = new Q(), two = new Q(), lay = new Q(), kick = new Q(), wasHips = new V(), nowHips = new V(), seen = new V(), eye1 = new V(), look1 = new V(), eye0 = new V(), look0 = new V(), hub = new V(); let route = null, G = newGame(), N = null, bones = [], own = [null, null, null, null], edit = -1, views = [], mode = '', work = null, viewsB = [], rest = new Map(), thick = 0, shot = 1, lens = 47, lens1 = 47, tip = 0, tip1 = 0, W = 0, burst = null, fired = false, closing = false, p = 0, t = 0, rate = 1, show = null, from = null, fade = 1, jolt = 9, live = false, box = null, floor = 0;
  function build() {
    if (box) return; document.head.appendChild(document.createElement('style')).textContent = CSS; box = document.createElement('div'); box.id = 'hb';
    box.innerHTML = '<div class="say" role="status"></div><p class="how" aria-hidden="true">Tap as each wave reaches the heart</p><button type="button" class="own">Animations</button><button type="button" class="hit" aria-label="Tap as each wave reaches the heart"></button>';
    ui.insertBefore(box, ui.querySelector('.lid')); $('.own').onclick = change; $('.hit').addEventListener('keydown', ev => { if ((ev.key === ' ' || ev.key === 'Enter') && !ev.repeat) { ev.preventDefault(); tap(innerWidth, innerHeight); } });
    // the whole screen is the button. The finger may go on to turn your head (scenes.js)
    // Every finger may be a tap on the heart AND move something: the view, or the head, an arm or a leg (scene-grip.js). A good tap counts at once. A wrong
    // one costs only if the finger is off again quickly without having moved: so looking around never costs anything (V6.39.11).
    ui.addEventListener('pointerdown', ev => { if (!N || !live || ev.button || ev.target.closest('button')) return; const g = swell?.peek(); if (g === 'good') return tap(ev.clientX, ev.clientY); swell?.touch(ev.clientX, ev.clientY); if (g) faults.set(ev.pointerId, { t: performance.now(), x: ev.clientX, y: ev.clientY }); });
    ui.addEventListener('pointermove', ev => { grip.move(ev.pointerId, ev.clientX, ev.clientY); const f = faults.get(ev.pointerId); if (f && Math.hypot(ev.clientX - f.x, ev.clientY - f.y) > 9) faults.delete(ev.pointerId); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) ui.addEventListener(n, ev => { const f = faults.get(ev.pointerId); faults.delete(ev.pointerId); if (n === 'pointerup' && f && live && performance.now() - f.t < 250) { slip = f.t; lost(); } if (grip.id === ev.pointerId) grip.up(ev.pointerId); }); addEventListener('blur', () => grip.up());
    addEventListener('resize', () => { if (N) swell?.place(); });
  }
  const ARRIVE = 6; let come = ARRIVE;   // seconds of the first glide
  const speech = makeSpeech(() => window.__voice);
  let level = 1, like = 1;   // like: whose ending (heart-scenes.js)
  // Heartbeat, Heartbeat 2, ...: the same game with its own animations and cameras (heart-moves.js)
  const grip = makeGrip({ A, V, Q }); const faults = new Map(); let slip = -1e9;
  const $ = s => box.querySelector(s);
  const say = text => { $('.say').textContent = text; };   // for screen readers only: the bar speaks for itself
  let swell = null, learned = +kept('cmp_heart_learned', 0) || 0, after = null; const how = on => $('.how').classList.toggle('y', !!on && learned < 3);
  // the waves begin. The engine's picture goes through swell.draw() from here on
  function start() {
    if (!swell) return; swell.start(G.stage); swell.set(G.stage, G.full / 100); how(true); const s = A.scene; if (s.onAfterRender !== after) s.onAfterRender = after = (gl, scene, c) => { if (c === A.camera && !gl.getRenderTarget()) try { swell.draw(); } catch (err) { console.warn('Swell', err); quit(); } };
  }
  // the blood of stage i, `part` of it. Only A4 has any, and every good tap there throws it
  let faces = [], awake = 0, still = false, snap = null; const base = new V(); let splash = null, wet = []; const bleed = (i, part) => { try { splash?.fire(wet[i], part); } catch (err) { console.warn('Splash', err); } };
  function quit() { swell?.stop(true); swell?.quiet(); if (after && A.scene.onAfterRender === after) delete A.scene.onAfterRender; after = null; }
  // V6.46.0: the bounce of a good tap, as strong as Sam set it for that stage
  let force = 1; const shock = i => { force = (views[i]?.jolt ?? 100) / 100; jolt = 0; };
  function tap(x, y) {
    if (!live || G.won || !swell) return; const good = swell.tap(x, y); if (good === null) return; if (good === 'wrong') return lost(); const from = G.stage, r = press(G, true); shock(from); if (learned < 3 && ++learned >= 3) { how(false); keep('cmp_heart_learned', 3); } if (r !== 'won') swell.set(G.stage, G.full / 100);
    if (r === 'won' || r === 'hit' && G.stage === 3) bleed(3, 1); if (r === 'hit') { say('Good'); return; }
    swell.release(r === 'won'); if (r === 'stage') { to(stage(G.stage)); say('Stage ' + (G.stage + 1)); return; }
    if (!own[3]) to(LAST); live = false; swell.stop(); box.classList.add('won'); how(false); say('Back to life'); W = 0; route = null; fired = closing = false;
  }
  // a wave went by, or a tap at the wrong moment: a little water runs out. Not in A4: that one is the calm end, nothing is taken away (V6.39.11, Sam)
  function lost() { if (G.stage === 3) return; if (G.full) say('Missed'); press(G, false); swell.lost(); swell.set(G.stage, G.full / 100); }
  // the next animation, blended over from whatever is on screen
  function to(s) { show = s; fade = 0; for (const b of bones) b.was.copy(b.now); wasHips.copy(nowHips); p = 0; toB(s.i); swing(); }
  const swing = () => { shot = 0; eye1.copy(eye0); look1.copy(look0); lens1 = lens; tip1 = tip; };   // the camera glides from where it is to where it has to be
  const npc = () => { const o = moves.npc(); ownB = o.list.map(l => l && moves.ready(l.m, true)); placesB = o.places; viewsB = o.views; return o.id; };
  const stage = i => ({ name: STAGES[i].name, beats: STAGES[i].beats, pose: STAGES[i].pose, clip: own[i], i }), LAST = { ...BACK, i: 3, clip: null };
  const fetchOwn = async () => { own = [null, null, null, null]; views = []; wet = []; faces = []; ownB = [null, null, null, null]; placesB = []; const n = level; try { await lib(); box.classList.toggle('grown', grown()); if (!grown()) return; moves.level(n); const l = await moves.load(); if (n !== level) return; own = l.map(l => l && moves.ready(l.m)); views = moves.views(); wet = moves.splashes(); faces = moves.faces(); speech.set(moves.lines()); npc(); } catch { } };
  // "Animations": the game stands still, the chosen stage goes round, and the card of heart-moves.js is open. `mode`: 'body' looks from above and
  // is never saved, 'splash' looks at the chest and the place it is thrown from, not saved either, 'cam' is the picture of the game
  async function change() {
    if (!N || edit >= 0) return; const me = N; live = false; quit(); speech.stop(); grip.reset(); edit = G.stage; box.classList.add('edit'); await fetchOwn(); if (N !== me) return; if (!moves || !grown() || !views.length) { edit = -1; box.classList.remove('edit'); live = true; start(); return; } splash?.clear();
    let seen2 = null; const near = () => {   // for the tab Face: straight in front of the face, the head upright in the picture, room for the tools below it
      base.copy(head); const h = A.hipsWorldH, turn = N.head.getWorldQuaternion(new Q()), up = new V(0, 1, 0).applyQuaternion(turn), to = new V(0, 0, A.S).applyQuaternion(turn), l = head.clone().addScaledVector(up, .03 * h); to.addScaledVector(up, -.08).normalize(); if (to.y < .12) { to.y = .12; to.normalize(); } const e = l.clone().addScaledVector(to, 1.05 * h);
      const right = new V(0, 1, 0).cross(to).normalize(), high = to.clone().cross(right); return moves.camOf([e.x, e.y, e.z], [l.x, l.y, l.z], 32, -Math.atan2(up.dot(right), up.dot(high)) / RAD, origin(), h); };
    // the face maker: she lies still on her back, awake, whatever the animation of this stage is; the close-up is taken in the next picture
    const make = on => { still = on; to(on ? { ...BACK, i: edit, clip: null } : stage(edit)); if (on) { p = 0; fade = 1; } snap = () => { work = near(); swing(); shot = 1; }; };
    const both = { t: [0, .1, .16], yaw: 0, pitch: 58, dist: 4.4, fov: 47, roll: 0 };   // for the NPC: both of them, between the two
    const top = work = { t: [0, 0, .16], yaw: 0, pitch: 76, dist: 3.1, fov: 47, roll: 0 };
    moves.open({ ui, slot(i) { edit = i; moves.load().then(l => { if (N !== me || edit !== i) return; own[i] = l[i] && moves.ready(l[i].m); npc(); to(stage(i)); }); }, npc: id => bring(id), async reload() { await moves.load(); await fetchOwn(); if (N === me && edit >= 0) { splash?.clear(); to(stage(edit)); } }, mode(m) { if (m === 'splash') { const o = origin(), h = A.hipsWorldH; work = seen2 ||= moves.tame({ t: [(chest.x - o[0]) / h, (chest.y - o[1]) / h + .12, (chest.z - o[2]) / h], yaw: 24, pitch: 40, dist: 2.7, fov: 47, roll: 0 }); splash?.show(moves.demo); } else if (m === 'face') { work = near(); splash?.show(null); } else { work = m === 'npc' ? both : top; splash?.show(null); } mode = m; swing(); }, swing, work: () => work, splash: () => splash, speech: () => ({ say: speech.say, stop: speech.stop, any: speech.any, lines: l => speech.put(l) }),
      jolt: () => shock(edit), faces(l) { faces = l; }, make, avatar: A, here: () => moves.camOf([eye0.x, eye0.y, eye0.z], [look0.x, look0.y, look0.z], lens, tip, origin(), A.hipsWorldH), done() { if (N !== me) return; still = false; splash?.show(null); wet = moves.splashes(); faces = moves.faces(); speech.stop(); speech.set(moves.lines()); edit = -1; mode = ''; box.classList.remove('edit'); G = newGame(); to(stage(0)); live = true; start(); } });
  }
  const origin = () => [at.x, floor + .59, at.z];

  // V6.49.0 NPC, an experiment: a second body in the scene. It has its own model, animations and places (heart-moves.js: b1.json, b1v.json, `npc`), and nothing
  // else: no camera, bounce, face, lines or touch. pose, recorded, ground and settle work on whatever body `as` has put in place of the first
  let B = null, wanted = null, ownB = [null, null, null, null], placesB = [], who = null;
  function as(run) { const was = [N, bones, rest, thick, who]; ({ N, bones, rest, thick } = B); who = B.vrm; try { run(); } finally { Object.assign(B, { N, bones, rest, thick }); [N, bones, rest, thick, who] = was; } }
  const other = i => ({ pose: STAGES[i].pose, clip: ownB[i], i });
  function toB(i) { if (!B) return; B.show = other(i); B.fade = B.fresh ? 1 : 0; B.p = 0; for (const b of B.bones) b.was.copy(b.now); B.from.copy(B.at); }
  function leave() { wanted = null; if (!B) return; const b = B; B = null; try { window.__dropBody(b.vrm); } catch (err) { console.warn('NPC', err); } }
  async function bring(id) {
    if (B?.id === id || wanted === id && id) return; leave(); if (!id || !N || !grown()) return; wanted = id; const me = N; let vrm = null; try { vrm = await window.__loadBody(id); } catch (err) { console.warn('NPC', err); }
    if (wanted !== id || N !== me) { if (vrm) window.__dropBody(vrm); return; } wanted = null; if (!vrm) return false;
    const g = vrm.scene, h = A.vrm.scene; g.position.copy(h.position); A.scene.add(g); g.updateMatrixWorld(true); const n = vrm.humanoid.getNormalizedBoneNode('hips'), u = n.getWorldPosition(new V()).y - g.getWorldPosition(new V()).y;
    B = { id, vrm, u, s: vrm.meta?.metaVersion === '0' ? -1 : 1, N: {}, bones: [], rest: new Map(), thick: 0, at: new V(), from: new V(), blink: 3, fresh: true }; as(() => skeleton(vrm.humanoid)); if (A.kit) try { as(() => settle(B.s, u, false)); B.ghost = makeGhost(vrm, A.kit, A.renderer); } catch (err) { console.warn('Ghost', err); } to(show); return true;
  }
  function second(dt) {
    if (!B) return; if (still) { B.vrm.scene.visible = false; return; } B.vrm.scene.visible = true; B.ghost?.size();
    const { s, u, show: S } = B, clip = S.clip, P = placesB[S.i]; B.p = (B.p + dt * rate / (clip ? clip.len : LOOP)) % 1; B.fade = Math.min(1, B.fade + dt / .8); const w = sm(0, 1, B.fade);
    as(() => {
      if (!thick) settle(s, u, false); if (!rest.has(clip || S.pose)) ground(S, s, u); pose(S, B.p, s, u); hips.y += floor + .59 + rest.get(clip || S.pose); const pin = held(S, viewsB[S.i]?.pin, s, u); if (pin) hips.copy(pin.hips); if (P) laid(P, s); else lay.identity(); if (pin) hold(pin);
      for (const b of bones) { if (w < 1) { one.copy(b.n.quaternion); b.n.quaternion.copy(b.was).slerp(one, w); } b.now.copy(b.n.quaternion); } if (w < 1) hips.lerpVectors(B.from, hips, w); B.at.copy(hips); put();
    });
    const x = B.vrm;
    if (B.fresh) { B.fresh = false; x.humanoid.update(); x.scene.updateMatrixWorld(true); x.springBoneManager?.reset(); } x.humanoid.update(); x.nodeConstraintManager?.update(); x.springBoneManager?.update(Math.min(dt, .05));   // V6.50.1: no face, no gaze, no colours to work out: a ghost has none
  }
  // where Sam put a body: turned round its hips, then moved
  function laid(P, s) {
    e[0].setFromAxisAngle(AX[0], P.tilt * RAD); e[1].setFromAxisAngle(AX[1], P.turn * RAD); e[2].setFromAxisAngle(AX[2], P.roll * RAD); lay.copy(e[1]).multiply(e[0]).multiply(e[2]); N.hips.quaternion.premultiply(q.set(lay.x * s, lay.y, lay.z * s, lay.w));
    v.set(hips.x - at.x, 0, hips.z - at.z).applyQuaternion(e[1]); hips.x = at.x + v.x + P.side / 100; hips.z = at.z + v.z + P.along / 100; hips.y += P.up / 100;
  }
  // V6.68.0 Anchor (heart-moves.js, PINS): where a part of the body is, seen from the hips, in the room. Only turns, from the bone up to the hips: a handful per picture, nothing asked of the page
  const arm = new V(), far = new V(), far0 = new V();
  function reach(ids, out) {
    out.set(0, 0, 0); let c = 0; for (const id of ids) { const b = N[id]; if (!b) continue; c++; if (b === N.hips) continue; arm.copy(b.position); let m = b.parent; while (m && m !== N.hips) { arm.applyQuaternion(m.quaternion).add(m.position); m = m.parent; } out.add(arm.applyQuaternion(N.hips.quaternion)); }
    const M = N.hips.parent.matrixWorld; return out.multiplyScalar(1 / Math.max(1, c)).applyMatrix4(M).sub(far0.setFromMatrixPosition(M));
  }
  // once per animation and anchor: where it is on average, and the hips. There it stays, so choosing an anchor moves the body as little as possible. Poses the body: only before pose()'s result is used
  function held(S, key, s, u) {
    const ids = key && moves?.PINS[key]?.[1]; if (!ids) return null; const all = rest.pins ||= new Map(), of = S.clip || S.pose; let m = all.get(of); if (!m) all.set(of, m = {}); if (m[key]) return m[key];
    const h = new V(), r = new V(), n = 32; for (let i = 0; i < n; i++) { pose(S, i / n, s, u); h.add(hips); r.add(reach(ids, far)); } h.multiplyScalar(1 / n); h.y += floor + .59 + rest.get(of); pose(S, who && B ? B.p : p, s, u); return m[key] = { ids, hips: h, at: r.multiplyScalar(1 / n) };
  }
  // the hips go where they have to be so that the anchor is on its spot. `lay`: how Sam has turned the body (laid)
  function hold(pin) { hips.add(arm.copy(pin.at).applyQuaternion(lay)); hips.sub(reach(pin.ids, far)); }
  // the bones, as the engine names them
  function skeleton(h) { N = {}; bones = []; for (const b of ALL) { const n = h.getNormalizedBoneNode(b); if (!n) continue; N[b] = n; const f = /^(left|right)(Index|Middle|Ring|Little)/.exec(b); bones.push({ b, n, curl: f ? (f[1] === 'left' ? -1 : 1) * CURL[f[2]] : 0, was: new Q(), now: new Q() }); } }
  function begin(floorY) {
    build(); who = null; skeleton(A.vrm.humanoid);
    floor = floorY; box.hidden = false; quit(); grip.reset(); closing = false; G = newGame(); t = 0; rate = 1; jolt = 9; live = false; show = null; edit = -1; mode = ''; rest = new Map(); thick = 0; moves?.close(); to(stage(0)); fade = shot = 1; box.classList.remove('won', 'on', 'edit'); say(''); how(false); W = 0; route = null; burst?.hide(); room.flare?.(0); room.alive?.(-1, chest, 0, 0); lib().then(() => { if (N && !burst && k.A.kit) try { burst = hearts(A.kit, A.scene); } catch (err) { console.warn('Hearts', err); } if (N && k.A.kit && grown()) try { splash ||= makeSplash({ A, V, calm: k.calm, room }); splash.begin(N, origin(), floor); } catch (err) { console.warn('Splash', err); splash = null; } });
    return bones.map(b => b.n);
  }
  function go() { if (!N) return; live = true; box.classList.add('on'); start(); say('Tap when the bar is red'); }
  function frame(dt) {
    const s = A.S, clip = show.clip, u = A.hipsWorldH, st = edit >= 0 ? edit : G.stage, view = views[show.i], P = view?.place; if (!thick) settle(s, u); if (!rest.has(clip || show.pose)) ground(show, s, u);
    t += dt; jolt += dt; rate += ((G.won || edit >= 0 ? 1 : speed(G)) - rate) * (1 - Math.exp(-dt * 2.2)); if (!still) p = (p + dt * rate / (clip ? clip.len : LOOP)) % 1; fade = Math.min(1, fade + dt / .8); const w = sm(0, 1, fade), J = force * Math.exp(-jolt * 5) * Math.sin(Math.min(PI, jolt * 11));
    pose(show, p, s, u); hips.y += floor + .59 + rest.get(clip || show.pose);
    const pin = show.pose !== BACK.pose ? held(show, view?.pin, s, u) : null; if (pin) hips.copy(pin.hips); if (P && show.pose !== BACK.pose) laid(P, s); else lay.identity();
    const trunk = N.chest || N.spine; if (J > .001) { trunk.quaternion.multiply(kick.setFromAxisAngle(AX[0], -9 * J * RAD * s)); if (!pin) hips.y += .012 * J; }   // the push you gave
    if (pin) hold(pin);
    for (const b of bones) { if (w < 1) { one.copy(b.n.quaternion); b.n.quaternion.copy(b.was).slerp(one, w); } b.now.copy(b.n.quaternion); } if (w < 1) hips.lerpVectors(wasHips, hips, w); nowHips.copy(hips);
    N.hips.position.copy(N.hips.parent.worldToLocal(v.copy(hips))); N.hips.updateWorldMatrix(true, true); (N.upperChest || N.chest || N.spine).getWorldPosition(chest); N.head.getWorldPosition(head); try { second(dt); } catch (err) { console.warn('NPC', err); leave(); } grip.step(N, dt); if (snap) { const f = snap; snap = null; f(); }
    // the camera. Its own: you sit on the edge of the bed beside her shoulder; face, chest and hands are what you see
    const calm = k.calm.matches ? 0 : 1, breath = Math.sin(t * 1.3) * calm, C = mode === 'body' || mode === 'npc' || mode === 'splash' || mode === 'face' ? work : view?.cam; aim.copy(chest).lerp(head, .85); if (t <= dt * 1.5) seen.copy(aim); else seen.lerp(aim, 1 - Math.exp(-dt * 5));
    if (C) { const o = moves.eyeOf(C, origin(), u); eye.fromArray(o.eye); look.fromArray(o.look); if (mode === 'face') { eye.add(head).sub(base); look.add(head).sub(base); } if (mode === 'npc' && B) { v.set((B.at.x - at.x) / 2, 0, (B.at.z - at.z) / 2); eye.add(v); look.add(v); } lens = C.fov; tip = C.roll; } else { look.copy(seen); look.x += .06; eye.set(at.x + .34, floor + 1.92, at.z - .02); eye.addScaledVector(v.copy(look).sub(eye).normalize(), .10 * st / 3); lens = 47; tip = 0; }
    shot = Math.min(1, shot + dt / (edit >= 0 ? .8 : GLIDE)); if (shot < 1) { const g = shot * shot * shot * (shot * (shot * 6 - 15) + 10); eye.lerpVectors(eye1, eye, g); look.lerpVectors(look1, look, g); lens = mix(lens1, lens, g); tip = mix(tip1, tip, g); } eye0.copy(eye); look0.copy(look);
    // V6.41.0: Heartbeat 2 opens on the whole picture, from the foot of the bed and lower down, and glides slowly to the camera of A1
    if (come < ARRIVE) { come = mode || edit >= 0 || G.won ? ARRIVE : come + dt; const g = 1 - sm(0, 1, come / ARRIVE); if (g > 0) { v.copy(eye).sub(look); const d = v.length(), a = Math.atan2(v.x, v.z), h = Math.asin(clamp(v.y / d, -1, 1)), a1 = mix(a, .30, g), h1 = mix(h, .42, g), d1 = d * mix(1, 1.9, g); eye.set(look.x + Math.sin(a1) * Math.cos(h1) * d1, look.y + Math.sin(h1) * d1, look.z + Math.cos(a1) * Math.cos(h1) * d1); tip *= 1 - g; } }
    if (!mode) { eye.y += .008 * breath; eye.addScaledVector(v.copy(look).sub(eye).normalize(), .03 * J * calm); }   // you breathe, and flinch with the push
    if (G.won && !mode) ending(dt, calm, u);
    cam.roll = (tip + (mode ? 0 : .6 * breath)) * RAD; cam.fov = lens - (mode ? 0 : 2.5 * J * calm); cam.near = .05; cam.blur = 0; cam.lids = 0; room.follow(chest.x, chest.z, 3.1);
    try { splash?.step(dt); } catch (err) { console.warn('Splash', err); splash = null; }
    if (live && edit < 0) speech.step(dt, G.stage);
    if (swell?.step(dt) && live && performance.now() - slip > 450) lost();   // a hasty tap and its wave cost once
    // eyes: shut, flickering in A3, open at the end. The engine blinks with blinkW: half a sine, so .5 is shut
    const shut = G.won ? 1 - sm(1.35, 2.5, W) : st >= 2 ? 1 - (st === 2 ? .35 : .2) * w * Math.max(0, wave(p, 2)) : 1; const f = A.sceneFace = grown() ? faces[st] || null : null; awake = clamp(awake + (f ? dt : -dt) / .6, 0, 1); const lid = shut * (1 - awake); if (awake < 1) { A.blinkT = 2; A.blinkW = lid > .02 ? .5 * lid + dt * 7 : 0; } else if (still) { A.blinkT = 2; A.blinkW = 0; }   // (it takes dt * 7 off before it uses it)
  }
  // the end: one deep beat, the morning, and from the burst on the camera goes its slow way to the window, where your eyes fall shut
  function ending(dt, calm, u) {
    W += dt; const x = W - END.burst; if (!fired && x >= 0) { fired = true; shock(3); }
    const o = Math.max(0, x), dawn = x < 0 ? 0 : 1.15 * o + .62 * o * o, held = sm(0, .5, W) * (1 - sm(0, .5, x));
    if (W < END.burst) burst?.fire(chest, u); room.alive?.(x < 0 ? -1 : x, hub.copy(W < END.burst ? chest : hub), dawn, sm(.10, 1.5, x)); burst?.frame(x, dawn, head); splash?.wash(x, sm(.10, 1.5, x));
    room.flare?.(-.45 * held + .35 * sm(.6, 2.4, x), -.45 * held + .10 * sm(.3, 1.6, x));   // the room holds its breath, then the morning comes
    // the camera (heart-ending.js): it stands where it is, and at the burst it sets off past her to the window, each heart in its own way, still gliding when the lids close. With reduced motion it stays
    if (calm && x >= 0) { if (!route) { const p = b => b.toArray(), all = [head, chest, hips].map(p); if (B?.at) all.push([B.at.x, chest.y, B.at.z]); route = way(like, { eye: p(eye), look: p(look), lens, tip }, all, u, floor + .59, [0, floor + 2.55, -7.4]); } const c = route.at(x); eye.fromArray(c.eye); look.fromArray(c.look); lens = c.lens; tip = c.tip; }
    if (!closing && W >= (route ? END.burst + route.shut : END.shut)) { closing = true; const me = N; k.shut(END.close).then(ok => { if (ok && N === me && G.won) k.over(); }); }
  }
  // bones and hips for a stage at p (0..1), before anything is moved: hips.y is the height above "hips level with the mattress"
  function pose(S, p, s, u) {
    if (S.clip) return recorded(S.clip, p * S.clip.len, s, u); S.pose(p, poseB);
    for (const { b, n, curl } of bones) { const a = poseB[b]; if (!a) { n.quaternion.setFromAxisAngle(AX[2], curl * RAD * s); continue; } e[0].setFromAxisAngle(AX[0], a[0] * RAD * s); e[1].setFromAxisAngle(AX[1], a[1] * RAD); e[2].setFromAxisAngle(AX[2], a[2] * RAD * s); n.quaternion.copy(e[2]).multiply(e[1]).multiply(e[0]); }
    N.hips.quaternion.premultiply(q.set(-Math.SQRT1_2 * s, 0, 0, Math.SQRT1_2)); hips.set(at.x, 0, at.z);   // on her back, head to the pillow
  }
  const put = () => { N.hips.position.copy(N.hips.parent.worldToLocal(v.copy(hips))); N.hips.updateWorldMatrix(true, true); };
  // once per character, behind the black: how thick the body is behind the hips, from the skin itself (only what hangs on the trunk: no hair, no skirt)
  function settle(s, u, all = true) { const body = who || A.vrm;
    thick = .115 * u; try {
      pose({ pose: STAGES[0].pose }, 0, s, u); put(); const h = body.humanoid; h.update(); body.scene.updateMatrixWorld(true); const trunk = new Set(['hips', 'spine', 'chest', 'upperChest'].map(b => h.getRawBoneNode(b)).filter(Boolean)), low = [];
      body.scene.traverseVisible(m => { if (!m.isSkinnedMesh) return; const { skinIndex: I, skinWeight: W, position: X } = m.geometry.attributes, mine = m.skeleton.bones.map(b => trunk.has(b)), hop = Math.max(1, Math.floor(X.count / 2500)); if (!mine.includes(true)) return; for (let i = 0; i < X.count; i += hop) { let sum = 0; for (let j = 0; j < 4; j++) if (mine[I.getComponent(i, j)]) sum += W.getComponent(i, j); if (sum > .8) { m.getVertexPosition(i, v); low.push(v.applyMatrix4(m.matrixWorld).y); } } });
      if (low.length > 40) { low.sort((a, b) => a - b); thick = clamp(hips.y - low[Math.floor(low.length * .02)] - .012, .07 * u, .26 * u); }
    } catch (err) { console.warn('Heartbeat, body', err); }
    if (all) for (const S of [0, 1, 2, 3].map(stage)) ground(S, s, u); if (all) ground(LAST, s, u);
  }
  // once per animation: how far it has to be lifted or lowered so that its lowest moment just touches the mattress
  function ground(S, s, u) {
    const lows = []; for (let i = 0; i < 12; i++) { pose(S, i / 12, s, u); put(); let l = 1e9; for (const [b, r] of [['hips', thick], ['spine', thick], ['chest', thick], ['upperChest', thick], ['head', .06 * u], ['leftLowerArm', .04 * u], ['rightLowerArm', .04 * u], ['leftHand', .03 * u], ['rightHand', .03 * u], ['leftLowerLeg', .06 * u], ['rightLowerLeg', .06 * u], ['leftFoot', .04 * u], ['rightFoot', .04 * u]]) if (N[b]) l = Math.min(l, N[b].getWorldPosition(v).y - r); lows.push(l); }
    lows.sort((a, b) => a - b); rest.set(S.clip || S.pose, -lows[1]);
  }
  // a recorded movement at `at_` seconds of its round: between two frames, its end blended into its beginning, turned so that her head is on the pillow
  function recorded(c, sec, s, u) {
    const f = sec * c.fps, i = Math.min(c.n - 2, Math.floor(f)), k = Math.min(1, f - i), tail = c.seam && sec < c.seam ? 1 - sm(0, c.seam, sec) : 0, f2 = (c.len + sec) * c.fps, i2 = Math.min(c.n - 2, Math.floor(f2)), k2 = Math.min(1, f2 - i2);
    const at2 = (a, j, y, o) => { const m = j * 4; o.set(a[m], a[m + 1], a[m + 2], a[m + 3]).normalize(); two.set(a[m + 4], a[m + 5], a[m + 6], a[m + 7]).normalize(); return o.slerp(two, y); }, pos = (j, y, d) => (c.p[j * 3 + d] + (c.p[j * 3 + 3 + d] - c.p[j * 3 + d]) * y) / 1e4;
    for (const { b, n, curl } of bones) { const a = c.q[b]; if (!a) { n.quaternion.setFromAxisAngle(AX[2], curl * RAD * s); continue; } at2(a, i, k, one); if (tail) { at2(a, i2, k2, q); one.slerp(q, tail); } n.quaternion.set(one.x * s, one.y, one.z * s, one.w); }
    v.set(pos(i, k, 0), pos(i, k, 1), pos(i, k, 2)); if (tail) v.lerp(aim.set(pos(i2, k2, 0), pos(i2, k2, 1), pos(i2, k2, 2)), tail); lay.setFromAxisAngle(AX[1], -c.yaw); if (c.upright) lay.multiply(q.set(-Math.SQRT1_2, 0, 0, Math.SQRT1_2));
    q.set(lay.x * s, lay.y, lay.z * s, lay.w); N.hips.quaternion.premultiply(q); v.x -= c.mx; v.z -= c.mz; if (c.upright) v.y -= 1; v.applyQuaternion(lay); hips.set(at.x + v.x * u, v.y * u, at.z + v.z * u);
  }
  function end() { if (!N) return; N = null; leave(); A.sceneFace = null; awake = 0; still = false; snap = null; speech.stop(); splash?.end(); grip.reset(); burst?.hide(); room.flare?.(0); room.alive?.(-1, chest, 0, 0); edit = -1; mode = ''; moves?.close(); live = false; quit(); if (box) { box.classList.remove('on', 'won'); box.hidden = true; } A.blinkW = 0; }
  return { set level(n) { if (n !== level) { level = n; own = [null, null, null, null]; views = []; wet = []; faces = []; } }, get level() { return level; }, set like(n) { like = n; }, load: async () => { await fetchOwn(); if (grown() && moves) await bring(moves.npc().id); try { swell ||= makeSwell(A.renderer, ui, k.calm.matches, k.song, k.kick); await swell.load(); } catch (err) { console.warn('Swell', err); } }, refresh() { if (N) { to(stage(0)); fade = shot = 1; come = level > 1 && !k.calm.matches ? 0 : ARRIVE; } }, get arrive() { return ARRIVE - come; }, begin, go, frame, end, tap, touch: (id, x, y) => !!N && edit < 0 && !closing && box.classList.contains('on') && grown() && grip.down(N, id, x, y), grip, get game() { return G; }, get swell() { return swell; }, get speech() { return speech; }, get splash() { return splash; }, get npc() { return B; } };
}
