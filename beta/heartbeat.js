// V6.37.0 Heartbeat: the first playable scene. When your eyes open again after "Grab and throw", she lies on the bed and her heart is stopping.
// A power bar as in golf games fills up and empties again, green, yellow, red. Tap it while it is red (from 80 %) and her heart gets one push.
// The red never changes, only the speed does. V6.37.1 Golf Bar: Sam's choice after many others. No words, numbers or outlines on it.
//
//   A1 -> A2 -> A3 -> she is back. Each stage is a loop of LOOP seconds and needs HITS presses in a row. Every hit makes the loop and the bar
//   faster; HITS of them lead to the next stage. A miss drops you to the first speed of the stage you are in, never to an earlier stage.
//
// The three animations are PLACEHOLDERS, written as formulas in STAGES[i].pose. For motion capture: replace a `pose` by one that reads the clip.
// It gets p (0..1, where in the loop) and fills `o` (degrees per bone, see `turn` below). Everything else (speed, blending, rules) stays.
// scenes.js owns the camera, the room and the black; it calls frame() instead of its own scene while the game is on. The bar runs on
// its own (Web Animations), so it stays smooth when the 3D picture doesn't, and a press is judged by where the bar really is.
export const LOOP = 6, HITS = 3;
const PI = Math.PI, RAD = PI / 180, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;

// ---------- The rules, without any picture (tests/heartbeat.mjs)
export const newGame = () => ({ stage: 0, hits: 0, won: false });
export function press(g, hit) {   // -> 'hit' | 'stage' | 'won' | 'miss'
  if (g.won) return 'won'; if (!hit) { g.hits = 0; return 'miss'; }
  if (++g.hits < HITS) return 'hit'; if (g.stage === 2) { g.won = true; return 'won'; } g.stage++; g.hits = 0; return 'stage';
}
export const speed = g => 1 + .3 * g.hits;                                         // of the animation
export const sweep = g => 1500 * .885 ** (g.stage * HITS + g.hits);                // ms from empty to full: 1.5 s at first, about 0.6 s at the last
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
];
export const BACK = { name: 'back', beats: 5, pose(p, o) {   // awake, breathing, looking at you
  flat(o); const a = wave(p, 2); o.neck[0] = 10; o.head[0] = 9; o.head[1] = 6 + 2 * wave(p); o.chest[0] = 3 - 1.8 * a; o.upperChest[0] = 3 - 1.2 * a; o.rightUpperArm[2] = 58; o.rightUpperArm[0] = 50; o.rightUpperArm[1] = 14; o.rightLowerArm[1] = 116 - a; o.rightHand[1] = 8; o.rightUpperLeg[0] = -14; o.rightLowerLeg[0] = 28;
} };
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
#hb .glow{position:absolute;inset:0;opacity:0;box-shadow:inset 0 0 90px 10px rgba(255,40,55,.75)}
#hb.won :is(.hit,.top){opacity:0;pointer-events:none;transition:opacity .4s .5s}`;
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.700S3 15.400 3 9.100A4.900 4.900 0 0 1 12 6.500 4.900 4.900 0 0 1 21 9.100c0 6.300-9 11.600-9 11.600z"/></svg>';

// k: what scenes.js lends: { A, V, Q, eye, look, cam, ui, room, over }
export function makeHeartbeat(k) {
  const { A, V, Q, eye, look, cam, ui, room } = k, at = { x: -.55, z: -2.12 }, q = new Q(), e = [new Q(), new Q(), new Q()], AX = [new V(1, 0, 0), new V(0, 1, 0), new V(0, 0, 1)], v = new V(), hips = new V(), chest = new V(), head = new V(), aim = new V();
  const poseA = emptyPose(), poseB = emptyPose(); let G = newGame(), N = null, fingers = [], p = 0, t = 0, rate = 1, show = null, from = null, fade = 1, jolt = 9, run = null, live = false, box = null, floor = 0, lastBeat = 0;
  function build() {
    if (box) return; document.head.appendChild(document.createElement('style')).textContent = CSS; box = document.createElement('div'); box.id = 'hb';
    box.innerHTML = `<div class="glow"></div><div class="top" aria-hidden="true"><i></i><i></i><i></i></div><div class="say" role="status"></div><button type="button" class="hit" aria-label="Tap when the bar is red"><span class="bar"><span class="pill"><span class="fill"></span><span class="red"></span>${HEART}</span></span></button>`;
    ui.insertBefore(box, ui.querySelector('.lid')); $('.hit').addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); tap(); }); $('.hit').addEventListener('keydown', ev => { if ((ev.key === ' ' || ev.key === 'Enter') && !ev.repeat) { ev.preventDefault(); tap(); } });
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
      if (r === 'won') { to(BACK); live = false; box.classList.add('won'); say('Back to life'); setTimeout(() => { if (N && G.won) k.over(); }, 1800); return; }
      if (r === 'stage') to(STAGES[G.stage]); say(r === 'stage' ? 'Stage ' + (G.stage + 1) : 'Good');
    }
    const me = held = setTimeout(() => { if (held === me && live && N) start(); }, r === 'stage' ? 850 : 480);
  }
  // the next animation, blended over from whatever is on screen
  function to(s) { from = show; show = s; fade = 0; if (from) for (const b of BONES) for (let i = 0; i < 3; i++) poseA[b][i] = poseB[b][i]; p = 0; lastBeat = 0; }

  // her bones, as the engine names them
  function begin(floorY) {
    build(); const h = A.vrm.humanoid; N = {}; for (const b of BONES) N[b] = h.getNormalizedBoneNode(b); fingers = []; for (const s of ['left', 'right']) for (const [f, c] of [['Index', 22], ['Middle', 27], ['Ring', 31], ['Little', 35]]) for (const j of ['Proximal', 'Intermediate', 'Distal']) { const n = h.getNormalizedBoneNode(s + f + j); if (n) fingers.push([n, (s === 'left' ? -1 : 1) * c]); }
    floor = floorY; box.hidden = false; clearTimeout(held); held = 0; G = newGame(); t = 0; rate = 1; jolt = 9; live = false; show = from = null; to(STAGES[0]); fade = 1; box.classList.remove('won', 'on'); say(''); paint(0); run?.cancel(); tint?.cancel(); run = null;
    return [...Object.values(N), ...fingers.map(f => f[0])].filter(Boolean);
  }
  function go() { if (!N) return; live = true; box.classList.add('on'); start(); say('Tap when the bar is red'); }
  function frame(dt) {
    const s = A.S; t += dt; jolt += dt; rate += ((G.won ? 1 : speed(G)) - rate) * (1 - Math.exp(-dt * 2.2)); p = (p + dt * rate / LOOP) % 1; fade = Math.min(1, fade + dt / .8); show.pose(p, poseB); const w = sm(0, 1, fade), J = Math.exp(-jolt * 5) * Math.sin(Math.min(PI, jolt * 11));
    if (w < 1) for (const b of BONES) for (let i = 0; i < 3; i++) poseB[b][i] = mix(poseA[b][i], poseB[b][i], w);
    poseB.chest[0] -= 7 * J; poseB.upperChest[0] -= 4 * J; poseB.leftLowerArm[1] -= 10 * J; poseB.rightLowerArm[1] += 8 * J;   // the push you gave
    for (const b of BONES) { const n = N[b]; if (!n) continue; const a = poseB[b]; e[0].setFromAxisAngle(AX[0], a[0] * RAD * s); e[1].setFromAxisAngle(AX[1], a[1] * RAD); e[2].setFromAxisAngle(AX[2], a[2] * RAD * s); n.quaternion.copy(e[2]).multiply(e[1]).multiply(e[0]); }
    for (const [n, c] of fingers) n.quaternion.setFromAxisAngle(AX[2], c * RAD * s);
    N.hips.quaternion.premultiply(q.set(-Math.SQRT1_2 * s, 0, 0, Math.SQRT1_2));   // on her back, head to the pillow
    const u = A.hipsWorldH; hips.set(at.x, floor + .59 + .115 * u + .012 * J, at.z); N.hips.position.copy(N.hips.parent.worldToLocal(v.copy(hips))); N.hips.updateWorldMatrix(true, true); (N.upperChest || N.chest || N.spine).getWorldPosition(chest); N.head.getWorldPosition(head);
    // you sit on the edge of the bed beside her shoulder: face, chest and hands are what you see
    aim.copy(chest).lerp(head, .85); const calm = k.calm.matches ? 0 : 1, breath = Math.sin(t * 1.3) * calm; eye.set(at.x + .34, floor + 1.92 + .008 * breath, at.z - .02); look.copy(aim); look.x += .06; eye.addScaledVector(v.copy(aim).sub(eye).normalize(), .03 * J * calm + .10 * sm(0, 1, G.stage / 2 * w));
    cam.roll = .6 * RAD * breath; cam.fov = 47 - 2.5 * J * calm; cam.near = .05; cam.blur = 0; cam.lids = 0; room.follow(chest.x, chest.z, 3.1);
    const n = Math.floor(p * show.beats); if (n !== lastBeat && live) { lastBeat = n; $('.hit svg').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', offset: .25 }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' }); }
    // eyes: shut, flickering in A3, open at the end. The engine blinks with blinkW: half a sine, so .5 is shut
    const shut = G.won ? 1 - sm(.1, .9, fade) : G.stage === 2 ? 1 - .35 * w * Math.max(0, wave(p, 2)) : 1; A.blinkT = 2; A.blinkW = shut > .02 ? .5 * shut + dt * 7 : 0;   // (it takes dt * 7 off before it uses it)
  }
  function end() { if (!N) return; N = null; live = false; clearTimeout(held); held = 0; run?.cancel(); tint?.cancel(); run = null; if (box) { box.classList.remove('on', 'won'); box.hidden = true; } A.blinkW = 0; }
  return { begin, go, frame, end, tap, get game() { return G; }, get run() { return run; } };
}
