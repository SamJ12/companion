// V6.37.0 Heartbeat: the first playable scene. When your eyes open again after "Grab and throw", she lies on the bed and her heart is stopping.
// A power bar as in golf games fills up and empties again, green, yellow, red. Tap it while it is red (from 80 %) and her heart gets one push.
// The red never changes, only the speed does. V6.37.1 Golf Bar: Sam's choice after many others. No words, numbers or outlines on it.
//
//   A1 -> A2 -> A3 -> A4 -> she is back. Each stage is a loop of LOOP seconds and needs HITS presses in a row. Every hit makes the loop and the bar
//   faster; HITS of them lead to the next stage. A miss drops you to the first speed of the stage you are in, never to an earlier stage.
//   V6.38.1: A1 begins at normal speed, A2 is a little faster, A3 a little more, and A4 is calm again: normal speed, and the bar as slow as in A1.
//
// The four animations are PLACEHOLDERS, written as formulas in STAGES[i].pose, until a recorded one takes their place. V6.38.0: Sam does that
// himself, with the button "Animations" (heart-moves.js); there a file is tried, fitted and saved into the app.
// V6.39.0 Own Camera: each stage also has a view (heart-moves.js): where the character lies and where the camera stands, set by Sam in the same card.
// Without one the camera is the scripted one below. Before all that, `settle` measures the back of this character and the lowest joint of every
// animation, so that whoever lies there lies ON the mattress; one fixed height let some sink in and others float.
// scenes.js owns the camera, the room and the black; it calls frame() instead of its own scene while the game is on. The bar runs on
// its own (Web Animations), so it stays smooth when the 3D picture doesn't, and a press is judged by where the bar really is.
// Own animations, places and cameras are only for characters marked 18+ in the Cast, never for the built-in Shibu: the same rule as everywhere
// (hip-shape.js). A free camera round somebody on a bed is not for a schoolgirl. With everyone else: the placeholders, the scripted camera, no button.
let moves = null, hearts = null, grown = () => false; const lib = async () => { if (!moves) { const [m, h, b] = await Promise.all([import('./heart-moves.js?v=6392'), import('./hip-shape.js?v=62820'), import('./heart-burst.js?v=6392')]); grown = h.adult; hearts = b.makeBurst; moves = m; } };
export const LOOP = 6, HITS = 3;
const PI = Math.PI, RAD = PI / 180, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;

// ---------- The rules, without any picture (tests/heartbeat.mjs)
export const newGame = () => ({ stage: 0, hits: 0, won: false });
export function press(g, hit) {   // -> 'hit' | 'stage' | 'won' | 'miss'
  if (g.won) return 'won'; if (!hit) { g.hits = 0; return 'miss'; }
  if (++g.hits < HITS) return 'hit'; if (g.stage === STAGES.length - 1) { g.won = true; return 'won'; } g.stage++; g.hits = 0; return 'stage';
}
const step = g => (g.stage === 3 ? 0 : g.stage * HITS) + g.hits;                   // how far up the ladder; A4 starts it anew
export const speed = g => g.stage === 3 ? 1 : 1 + .05 * step(g);                  // of the animation: 1 to 1.1, 1.15 to 1.25, 1.3 to 1.4, and 1
export const sweep = g => 1500 * .885 ** step(g);                                  // ms from empty to full: 1.5 s at first, about 0.6 s at the end of A3
export const inRed = at => at >= .79;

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
#hb .hit{pointer-events:auto;touch-action:none;position:absolute;right:0;bottom:0;width:132px;height:calc(var(--sb) + min(320px,42vh) + 110px);padding:0;background:none;-webkit-tap-highlight-color:transparent}
#hb .bar{background:none;overflow:visible;border-radius:34px;position:absolute;right:28px;bottom:calc(var(--sb) + 62px);width:68px;height:min(300px,40vh)}
#hb .pill{position:absolute;inset:0;border-radius:34px;overflow:hidden;background:rgba(20,4,8,.5);transform:translateZ(0)}
#hb .fill{position:absolute;inset:0;transform:translateY(100%);background:#34d378;will-change:transform}
#hb .red{position:absolute;left:0;right:0;top:0;height:20%;background:rgba(255,255,255,.18)}
#hb .hit svg{position:absolute;left:19px;bottom:20px;width:30px;height:30px;fill:#fff}
#hb .top{position:absolute;right:28px;bottom:calc(var(--sb) + 34px);width:68px;display:flex;justify-content:center;gap:11px}
#hb .top i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.3);transition:background .25s,transform .35s cubic-bezier(.2,1.8,.4,1)}#hb .top i.y{background:#fff;transform:scale(1.35)}
#hb .say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#hb .own{pointer-events:auto;position:absolute;left:15px;top:calc(var(--st) + 14px);min-height:44px;font-size:15px;font-weight:500;color:rgba(255,255,255,.7)}#hb:not(.grown) .own,#hb.edit :is(.hit,.top,.own),#hb.won .own{display:none}
#hb .glow{position:absolute;inset:0;opacity:0;box-shadow:inset 0 0 90px 10px rgba(255,40,55,.75)}
#hb.won :is(.hit,.top){opacity:0;pointer-events:none;transition:opacity .4s .5s}`;
// after the last hit, in seconds: the hearts burst out, she has opened her eyes, the camera leaves her for the window, your eyes close
const END = { burst: .62, turn: 5.0, there: 8.8, shut: 7.6, close: 2900 };
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.700S3 15.400 3 9.100A4.900 4.900 0 0 1 12 6.500 4.900 4.900 0 0 1 21 9.100c0 6.300-9 11.600-9 11.600z"/></svg>';

// k: what scenes.js lends: { A, V, Q, eye, look, cam, ui, room, over }
export function makeHeartbeat(k) {
  const { A, V, Q, eye, look, cam, ui, room } = k, at = { x: -.55, z: -2.12 }, q = new Q(), e = [new Q(), new Q(), new Q()], AX = [new V(1, 0, 0), new V(0, 1, 0), new V(0, 0, 1)], v = new V(), hips = new V(), chest = new V(), head = new V(), aim = new V();
  const poseB = emptyPose(), one = new Q(), two = new Q(), lay = new Q(), kick = new Q(), wasHips = new V(), nowHips = new V(), seen = new V(), eye1 = new V(), look1 = new V(), eye0 = new V(), look0 = new V(), eye2 = new V(), mid = new V(), e1 = new V(), e2 = new V(); let innerHigh = 1600; let G = newGame(), N = null, bones = [], own = [null, null, null, null], edit = -1, views = [], mode = '', work = null, rest = new Map(), thick = 0, shot = 1, lens = 47, lens1 = 47, tip = 0, tip1 = 0, W = 0, burst = null, fired = false, closing = false, p = 0, t = 0, rate = 1, show = null, from = null, fade = 1, jolt = 9, run = null, live = false, box = null, floor = 0; let lastBeat = 0;
  function build() {
    if (box) return; document.head.appendChild(document.createElement('style')).textContent = CSS; box = document.createElement('div'); box.id = 'hb';
    box.innerHTML = `<div class="glow"></div><div class="top" aria-hidden="true"><i></i><i></i><i></i></div><div class="say" role="status"></div><button type="button" class="own">Animations</button><button type="button" class="hit" aria-label="Tap when the bar is red"><span class="bar"><span class="pill"><span class="fill"></span><span class="red"></span>${HEART}</span></span></button>`;
    ui.insertBefore(box, ui.querySelector('.lid')); $('.own').onclick = change; $('.hit').addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); tap(); }); $('.hit').addEventListener('keydown', ev => { if ((ev.key === ' ' || ev.key === 'Enter') && !ev.repeat) { ev.preventDefault(); tap(); } });
  }
  const $ = s => box.querySelector(s);
  const say = text => { $('.say').textContent = text; };   // for screen readers only: the bar speaks for itself
  const paint = n => [...$('.top').children].forEach((d, i) => d.classList.toggle('y', i < n));
  // the bar: up and down, for ever, on its own. After every tap it stands still for a moment, so you see where you hit it, and begins at the bottom
  const COLOURS = [[0, '#34d378'], [.42, '#bedc46'], [.62, '#ffce3c'], [.78, '#ff8c32'], [.84, '#ff3b40'], [1, '#ff2d46']].map(([offset, backgroundColor]) => ({ offset, backgroundColor }));
  let held = 0, tint = null;
  function start() {
    held = 0; run?.cancel(); tint?.cancel(); paint(G.hits); const o = { duration: 1000, iterations: Infinity, direction: 'alternate', easing: 'linear' }, f = $('.fill');
    run = f.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], o); tint = f.animate(COLOURS, o); for (const a of [run, tint]) a.updatePlaybackRate(1000 / sweep(G));
  }
  function tap() {
    if (!live || G.won || !run || held) return; const r = press(G, inRed(run.effect.getComputedTiming().progress ?? 0)), bar = $('.bar'); run.pause(); tint.pause();
    if (r === 'miss') { say('Missed'); paint(0); bar.animate([0, -10, 9, -6, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 340 }); }
    else {
      jolt = 0; paint(r === 'hit' ? G.hits : HITS); $('.glow').animate([{ opacity: .9 }, { opacity: 0 }], { duration: 520, easing: 'ease-out' }); bar.animate([{ transform: 'scale(1.14,1.06)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.5,.4,1)' });
      if (r === 'won') { if (!own[3]) to(LAST); live = false; box.classList.add('won'); say('Back to life'); W = 0; fired = closing = false; innerHigh = A.renderer.domElement.height; return; }
      if (r === 'stage') to(stage(G.stage)); say(r === 'stage' ? 'Stage ' + (G.stage + 1) : 'Good');
    }
    const me = held = setTimeout(() => { if (held === me && live && N) start(); }, r === 'stage' ? 850 : 480);
  }
  // the next animation, blended over from whatever is on screen
  function to(s) { show = s; fade = 0; for (const b of bones) b.was.copy(b.now); wasHips.copy(nowHips); p = 0; lastBeat = 0; swing(); }
  const swing = () => { shot = 0; eye1.copy(eye0); look1.copy(look0); lens1 = lens; tip1 = tip; };   // the camera glides from where it is to where it has to be
  const stage = i => ({ name: STAGES[i].name, beats: STAGES[i].beats, pose: STAGES[i].pose, clip: own[i], i }), LAST = { ...BACK, i: 3, clip: null };
  const fetchOwn = async () => { own = [null, null, null, null]; views = []; try { await lib(); box.classList.toggle('grown', grown()); if (!grown()) return; own = (await moves.load()).map(l => l && moves.ready(l.m)); views = moves.views(); } catch { } };
  // "Animations": the game stands still, the chosen stage goes round, and the card of heart-moves.js is open. `mode`: 'body' looks from above and
  // is never saved, 'cam' is the picture of the game
  async function change() {
    if (!N || edit >= 0) return; const me = N; live = false; clearTimeout(held); held = 0; run?.cancel(); tint?.cancel(); run = null; edit = G.stage; box.classList.add('edit'); await fetchOwn(); if (N !== me) return; if (!moves || !grown() || !views.length) { edit = -1; box.classList.remove('edit'); live = true; start(); return; }
    work = { t: [0, 0, .16], yaw: 0, pitch: 76, dist: 3.1, fov: 47, roll: 0 };
    moves.open({ ui, slot(i) { edit = i; moves.load().then(l => { if (N !== me || edit !== i) return; own[i] = l[i] && moves.ready(l[i].m); to(stage(i)); }); }, mode(m) { mode = m; swing(); }, swing, work: () => work,
      here: () => moves.camOf([eye0.x, eye0.y, eye0.z], [look0.x, look0.y, look0.z], lens, tip, origin(), A.hipsWorldH), done() { if (N !== me) return; edit = -1; mode = ''; box.classList.remove('edit'); G = newGame(); to(stage(0)); live = true; start(); } });
  }
  const origin = () => [at.x, floor + .59, at.z];

  // her bones, as the engine names them
  function begin(floorY) {
    build(); const h = A.vrm.humanoid; N = {}; bones = []; for (const b of ALL) { const n = h.getNormalizedBoneNode(b); if (!n) continue; N[b] = n; const f = /^(left|right)(Index|Middle|Ring|Little)/.exec(b); bones.push({ b, n, curl: f ? (f[1] === 'left' ? -1 : 1) * CURL[f[2]] : 0, was: new Q(), now: new Q() }); }
    floor = floorY; box.hidden = false; clearTimeout(held); held = 0; G = newGame(); t = 0; rate = 1; jolt = 9; live = false; show = null; edit = -1; mode = ''; rest = new Map(); thick = 0; moves?.close(); to(stage(0)); fade = shot = 1; box.classList.remove('won', 'on', 'edit'); say(''); paint(0); run?.cancel(); tint?.cancel(); run = null; W = 0; burst?.hide(); room.flare?.(0); lib().then(() => { if (N && !burst && k.A.kit) try { burst = hearts(A.kit, A.scene); } catch (err) { console.warn('Hearts', err); } });
    return bones.map(b => b.n);
  }
  function go() { if (!N) return; live = true; box.classList.add('on'); start(); say('Tap when the bar is red'); }
  function frame(dt) {
    const s = A.S, clip = show.clip, u = A.hipsWorldH, st = edit >= 0 ? edit : G.stage, view = views[show.i], P = view?.place; if (!thick) settle(s, u); if (!rest.has(clip || show.pose)) ground(show, s, u);
    t += dt; jolt += dt; rate += ((G.won || edit >= 0 ? 1 : speed(G)) - rate) * (1 - Math.exp(-dt * 2.2)); p = (p + dt * rate / (clip ? clip.len : LOOP)) % 1; fade = Math.min(1, fade + dt / .8); const w = sm(0, 1, fade), J = Math.exp(-jolt * 5) * Math.sin(Math.min(PI, jolt * 11));
    pose(show, p, s, u); hips.y += floor + .59 + rest.get(clip || show.pose);
    if (P && show.pose !== BACK.pose) {   // where Sam put her: turned round her hips, then moved
      e[0].setFromAxisAngle(AX[0], P.tilt * RAD); e[1].setFromAxisAngle(AX[1], P.turn * RAD); e[2].setFromAxisAngle(AX[2], P.roll * RAD); lay.copy(e[1]).multiply(e[0]).multiply(e[2]); N.hips.quaternion.premultiply(q.set(lay.x * s, lay.y, lay.z * s, lay.w));
      v.set(hips.x - at.x, 0, hips.z - at.z).applyQuaternion(e[1]); hips.x = at.x + v.x + P.side / 100; hips.z = at.z + v.z + P.along / 100; hips.y += P.up / 100;
    }
    const trunk = N.chest || N.spine; if (J > .001) { trunk.quaternion.multiply(kick.setFromAxisAngle(AX[0], -9 * J * RAD * s)); hips.y += .012 * J; }   // the push you gave
    for (const b of bones) { if (w < 1) { one.copy(b.n.quaternion); b.n.quaternion.copy(b.was).slerp(one, w); } b.now.copy(b.n.quaternion); } if (w < 1) hips.lerpVectors(wasHips, hips, w); nowHips.copy(hips);
    N.hips.position.copy(N.hips.parent.worldToLocal(v.copy(hips))); N.hips.updateWorldMatrix(true, true); (N.upperChest || N.chest || N.spine).getWorldPosition(chest); N.head.getWorldPosition(head);
    // the camera. Its own: you sit on the edge of the bed beside her shoulder; face, chest and hands are what you see
    const calm = k.calm.matches ? 0 : 1, breath = Math.sin(t * 1.3) * calm, C = mode === 'body' ? work : view?.cam; aim.copy(chest).lerp(head, .85); if (t <= dt * 1.5) seen.copy(aim); else seen.lerp(aim, 1 - Math.exp(-dt * 5));
    if (C) { const o = moves.eyeOf(C, origin(), u); eye.fromArray(o.eye); look.fromArray(o.look); lens = C.fov; tip = C.roll; } else { look.copy(seen); look.x += .06; eye.set(at.x + .34, floor + 1.92, at.z - .02); eye.addScaledVector(v.copy(look).sub(eye).normalize(), .10 * st / 3); lens = 47; tip = 0; }
    shot = Math.min(1, shot + dt / .8); if (shot < 1) { const g = sm(0, 1, shot); eye.lerpVectors(eye1, eye, g); look.lerpVectors(look1, look, g); lens = mix(lens1, lens, g); tip = mix(tip1, tip, g); } eye0.copy(eye); look0.copy(look);
    if (!mode) { eye.y += .008 * breath; eye.addScaledVector(v.copy(look).sub(eye).normalize(), .03 * J * calm); }   // you breathe, and flinch with the push
    if (G.won && !mode) ending(dt, calm, u);
    cam.roll = (tip + (mode ? 0 : .6 * breath)) * RAD; cam.fov = lens - (mode ? 0 : 2.5 * J * calm); cam.near = .05; cam.blur = 0; cam.lids = 0; room.follow(chest.x, chest.z, 3.1);
    const n = Math.floor(p * show.beats); if (n !== lastBeat && live && run) { lastBeat = n; $('.hit svg').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', offset: .25 }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' }); }
    // eyes: shut, flickering in A3, open at the end. The engine blinks with blinkW: half a sine, so .5 is shut
    const shut = G.won ? 1 - sm(2.15, 3.2, W) : st >= 2 ? 1 - (st === 2 ? .35 : .2) * w * Math.max(0, wave(p, 2)) : 1; A.blinkT = 2; A.blinkW = shut > .02 ? .5 * shut + dt * 7 : 0;   // (it takes dt * 7 off before it uses it)
  }
  // the end: one deep beat, the hearts, a moment to look at each other; then the camera turns slowly to the window while your eyes fall shut
  function ending(dt, calm, u) {
    W += dt; const x = W - END.burst; if (!fired && x >= 0) { fired = true; jolt = 0; }
    const turn = sm(END.turn, END.there, W), g = sm(0, 1.3, W), dark = sm(0, .55, W) * (1 - sm(3.6, 5.2, x)), shine = x > 0 && burst ? burst.light(x) : 0;
    aim.copy(head).sub(chest).normalize().multiplyScalar(.095 * u).add(head); look.lerp(aim, g); v.copy(look).sub(eye).normalize(); eye.addScaledVector(v, -.17 * u * g); tip *= 1 - .7 * g; mid.copy(aim);   // the face comes to the middle, a little further away
    if (W < END.burst) burst?.fire(v.copy(chest)); v.set(1, 0, 0).applyQuaternion(A.camera.quaternion); eye2.copy(eye); e1.set(0, 1, 0).applyQuaternion(A.camera.quaternion); e2.set(0, 0, 1).applyQuaternion(A.camera.quaternion); burst?.frame(x, eye2, mid.addScaledVector(e1, .015 * u), v, e1, e2, lens, A.camera.aspect, innerHigh);
    room.flare?.(-.90 * dark + .34 * shine + .55 * turn, -1.05 * dark + 1.5 * shine);   // the room falls dark and the heart is the light
    v.copy(look).sub(eye); const far = v.length(); v.normalize();
    aim.set(0, floor + 2.55, -7.4).sub(eye); const away = aim.length(); aim.normalize(); if (calm) { v.lerp(aim, turn).normalize(); look.copy(eye).addScaledVector(v, mix(far, away, turn)); lens = mix(lens, 44, turn); tip *= 1 - turn; }
    if (!closing && W >= END.shut) { closing = true; const me = N; k.shut(END.close).then(ok => { if (ok && N === me && G.won) k.over(); }); }
  }
  // bones and hips for a stage at p (0..1), before anything is moved: hips.y is the height above "hips level with the mattress"
  function pose(S, p, s, u) {
    if (S.clip) return recorded(S.clip, p * S.clip.len, s, u); S.pose(p, poseB);
    for (const { b, n, curl } of bones) { const a = poseB[b]; if (!a) { n.quaternion.setFromAxisAngle(AX[2], curl * RAD * s); continue; } e[0].setFromAxisAngle(AX[0], a[0] * RAD * s); e[1].setFromAxisAngle(AX[1], a[1] * RAD); e[2].setFromAxisAngle(AX[2], a[2] * RAD * s); n.quaternion.copy(e[2]).multiply(e[1]).multiply(e[0]); }
    N.hips.quaternion.premultiply(q.set(-Math.SQRT1_2 * s, 0, 0, Math.SQRT1_2)); hips.set(at.x, 0, at.z);   // on her back, head to the pillow
  }
  const put = () => { N.hips.position.copy(N.hips.parent.worldToLocal(v.copy(hips))); N.hips.updateWorldMatrix(true, true); };
  // once per character, behind the black: how thick the body is behind the hips, from the skin itself (only what hangs on the trunk: no hair, no skirt)
  function settle(s, u) {
    thick = .115 * u; try {
      pose({ pose: STAGES[0].pose }, 0, s, u); put(); const h = A.vrm.humanoid; h.update(); A.vrm.scene.updateMatrixWorld(true); const trunk = new Set(['hips', 'spine', 'chest', 'upperChest'].map(b => h.getRawBoneNode(b)).filter(Boolean)), low = [];
      A.vrm.scene.traverseVisible(m => { if (!m.isSkinnedMesh) return; const { skinIndex: I, skinWeight: W, position: X } = m.geometry.attributes, mine = m.skeleton.bones.map(b => trunk.has(b)), hop = Math.max(1, Math.floor(X.count / 2500)); if (!mine.includes(true)) return; for (let i = 0; i < X.count; i += hop) { let sum = 0; for (let j = 0; j < 4; j++) if (mine[I.getComponent(i, j)]) sum += W.getComponent(i, j); if (sum > .8) { m.getVertexPosition(i, v); low.push(v.applyMatrix4(m.matrixWorld).y); } } });
      if (low.length > 40) { low.sort((a, b) => a - b); thick = clamp(hips.y - low[Math.floor(low.length * .02)] - .012, .07 * u, .26 * u); }
    } catch (err) { console.warn('Heartbeat, body', err); }
    for (const S of [0, 1, 2, 3].map(stage)) ground(S, s, u); ground(LAST, s, u);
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
  function end() { if (!N) return; N = null; burst?.hide(); room.flare?.(0); edit = -1; mode = ''; moves?.close(); live = false; clearTimeout(held); held = 0; run?.cancel(); tint?.cancel(); run = null; if (box) { box.classList.remove('on', 'won'); box.hidden = true; } A.blinkW = 0; }
  return { load: fetchOwn, refresh() { if (N) { to(stage(0)); fade = shot = 1; } }, begin, go, frame, end, tap, get game() { return G; }, get run() { return run; } };
}
