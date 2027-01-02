// Pool: turns, cameras, controls and everything on screen.
import * as THREE from 'three';
import * as P from './physics.js';
import * as S3 from './scene.js';
import { Her } from './her.js';
import * as stance from './stance.js';
import { play, unlock as open, sound, cut as unplug } from './sound.js';
import { drawMeter, TRAVEL } from './meter.js';
import { pulls } from './grip.js';
import { Talk } from './talk.js';
import { bag } from './mind.js';

const { scene, cam, renderer, cue, table, BED, OX, OZ, RX, RZ, gMain, gObj, gCue, ghost, setLine, gWay, gAfter, gEnd, setWay, floor, ballMesh, colOf } = S3;
const $ = s => document.querySelector(s), V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, { R, HX, HZ } = P, clamp = THREE.MathUtils.clamp;
const pick = a => a[Math.floor(Math.random() * a.length)], esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let host = null; try { host = parent !== window && parent.__poolHost || window.__poolCarry || null; } catch { }
const NAME = host?.name?.() || 'Shibu', still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- what is remembered on this device
const KEY = 'pool:v1:' + (host?.id?.() || 'shibu'), LEVELS = ['Easy', 'Medium', 'Hard'];
const BLACK = { s: 'black' };
const CLOTH = [['Classic green', '#0f7a4c'], ['Tournament blue', '#1f6fb5'], ['Wine', '#8e1f3f'], ['Violet', '#5a3aa8']];
const O = { level: 1, cloth: 0, sound: true, frames: { you: 0, her: 0 }, game: null, view: 'first', meter: 'cue', row: false, bg: 'black', calm: 2, voice: true };
const kept = host?.keep || { get: k => localStorage.getItem(k), set: (k, v) => localStorage.setItem(k, v) };   // V6.12.5: through the app, which has room when the phone's small storage is full
try { Object.assign(O, JSON.parse(kept.get(KEY) || '{}'), { game: null }); } catch { }   // leaving the table ends the match
const save = () => { try { kept.set(KEY, JSON.stringify(O)); } catch { } };

// ---------- the frame being played
let balls = P.rack(), S = { turn: 'you', brk: true, hand: true, groups: { you: null, her: null } };
let phase = 'menu';                                        // menu, aim, stroke, roll, her, over
const A = { aim: PI, power: 0, side: 0, top: 0 }, her = new Her();
let ev = [], before = null, clock = 0, rollT = 0, stroke = null, cueShow = 0, wait = [], placing = false, runId = 0;
const after = (sec, fn) => wait.push({ t: sec, fn, id: runId });
const cueBall = () => balls[0];

const LINES = {
  start: ['Ready to lose?', 'You break. Make it a good one.', 'Okay, chalk up!', 'Show me what you\'ve got.', 'Your break. I\'m watching.', 'Go on, wake them up.'], meBreak: ['My break. Watch this.', 'I break this time!', 'Stand back a little.', 'Okay, here goes nothing.'],
  pot: ['Yes! In it goes.', 'Nice and clean.', 'Did you see that?', 'One less for me.', 'That felt good.', 'Oh, I meant that one.', 'There we go.', 'Bye bye, little one.'], miss: ['Ugh, so close.', 'That was going in!', 'Okay, not my best.', 'The pocket moved. I saw it.', 'Hmm. No.', 'Let\'s pretend that was a safety.', 'Rude.'],
  youPot: ['Nice shot!', 'Oh, you can play.', 'Hmm. Lucky?', 'Okay, that was good.', 'Smooth.', 'I felt that one.', 'All right, all right.', 'Pretty.'], youTwo: ['Two at once?!', 'No way!', 'Show-off.', 'Okay, that\'s just mean.'], youMiss: ['My turn!', 'Thank you very much.', 'Aww. So close.', 'I\'ll take it from here.', 'Ooh, unlucky.', 'That one deserved better.', 'Kind of you.'],
  youFoul: ['Foul! Ball in hand for me.', 'I\'ll take that, thanks.', 'Oh, for me? Sweet.', 'Oops. My gain.'], foul: ['Oops. That\'s a foul.', 'Oh no. Ball in hand for you.', 'We don\'t talk about that one.', 'Well. Help yourself.'],
  win: ['I win! Rematch?', 'And that\'s the frame!'], lose: ['You got me. Again?', 'Okay, you earned that one.'], eight: ['Only the 8 left. Don\'t choke.', 'It\'s the 8. No pressure.', 'The 8. My heart.'], her8: ['Just the 8 ball now.', 'Last one. Hold your breath.', 'Hello, number 8.']
}, stock = bag(LINES);
// she speaks aloud, never in writing
const unlock = () => open(host?.wake?.()); addEventListener("pagehide", unplug);
if (host?.gestures) { host.gesture = (info, emotion) => her.gesture(host.gestures, info, emotion, cam); host.gestureEnd = () => her.gestureEnd(); host.gestures.preload(['calm', 'happy']); addEventListener('pagehide', () => { host.gesture = host.gestureEnd = null; }); }
const talk = new Talk(host, () => phase !== 'menu' && phase !== 'intro' && !leaving, (() => { try { return JSON.parse(kept.get(KEY + ':talk') || '{}'); } catch { return {}; } })(), k => { try { kept.set(KEY + ':talk', JSON.stringify(k)); } catch { } }); talk.voice = O.voice; let leaving = false;
function say(k, mood = 'happy', chance = 1) { if (hush || Math.random() > chance || !her.vrm || !talk.app || !talk.voice || talk.busy || talk.quiet < 3) return false; const t = stock(k); her.setMood(mood, 2.4 + t.length * .05); talk.say(t, mood); return true; }
// what she knows about the match while you two talk
const ballsOf = w => { const g = S.groups[w]; return !g ? 'no group yet' : onEight(w) ? 'only the 8 ball left' : `${P.left(balls, g)} ${g === 'lo' ? 'solids' : 'stripes'} left`; };
const situation = () => `You (${NAME}) and they are playing 8-ball pool against each other, level ${LEVELS[O.level].toLowerCase()}. ${phase === 'over' ? 'The match just ended.' : S.brk ? 'The break is next.' : `It is ${S.turn === 'you' ? 'their' : 'your'} turn.`} You: ${ballsOf('her')}. They: ${ballsOf('you')}. Matches won: they ${O.frames.you}, you ${O.frames.her}.`;
host?.live?.(() => `RIGHT NOW you two are at a pool table in a dark lounge, cues in hand. ${situation()} You are really there and really playing. Your conversation goes on as always: answer what they say, stay with the topic you two were on, and let the game colour it only when it fits. One or two short spoken sentences; when something needs no real answer, a word or a small sound is enough. No dance, gesture or scene tags. Never read out scores like a commentator. If they don't answer something, let it go: never ask the same thing twice, and never hurry them.${talk.mind.note()}`);
let hush = false; const happened = (t, o) => { hush = talk.wants(o); if (hush) after(.4, () => talk.remark(`${situation()} Just now: ${t}`, o)); };   // hush: her own words are coming, no stock line

// ---------- score and messages
const pips = w => { const g = S.groups[w]; if (!g) return '<i class="o"></i>'.repeat(7); const ids = g === 'lo' ? [1, 2, 3, 4, 5, 6, 7] : [9, 10, 11, 12, 13, 14, 15]; return ids.map(n => balls.find(b => b.n === n).s ? '<i class="o"></i>' : `<i class="${n > 8 ? 's' : ''}" style="--c:${colOf(n)}"></i>`).join(''); };
const onEight = w => S.groups[w] && !P.left(balls, S.groups[w]);
const pip = (n, cls = '', d = 0) => `<i class="${n > 8 ? 's ' : ''}${cls}" data-n="${n}" style="--c:${colOf(n)};--d:${d}"></i>`;
// Balls that went down while the table is still open belong to nobody yet: they wait in the middle of the bar. As soon as it is decided who
// plays which, each of them flies over to its side.
let loose = [];
function middle() {
  const box = $('#loose'), v = box.parentElement, now = S.groups.you ? [] : balls.filter(b => b.n && b.n !== 8 && b.s).map(b => b.n), fresh = now.filter(n => !loose.includes(n)), from = loose.length && S.groups.you && !still ? [...box.children].map(i => [+i.dataset.n, i.getBoundingClientRect()]) : [];
  if (!now.length || fresh.length || now.length !== loose.length) { loose = loose.filter(n => now.includes(n)).concat(fresh); box.innerHTML = loose.map(n => pip(n, fresh.includes(n) ? 'new' : '', fresh.indexOf(n))).join(''); v.classList.toggle('has', loose.length > 0); box.setAttribute('aria-label', loose.length ? `Down, but nobody's yet: ${loose.join(', ')}` : ''); }
  return () => from.forEach(([n, a], i) => {
    const w = P.group(n) === S.groups.you ? 'you' : 'her', to = $('#p-' + w + ' .pips').children[(n - 1) % 8]; if (!to || !a.width) return; const b = to.getBoundingClientRect(), f = document.createElement('div'); f.className = 'fly pips'; f.innerHTML = pip(n); f.style.left = a.left + 'px'; f.style.top = a.top + 'px'; document.body.append(f);
    const x = b.left - a.left, y = b.top - a.top; f.animate([{ transform: 'none' }, { transform: `translate(${x * .45}px,${y * .45 + 16}px) scale(1.7)`, offset: .45 }, { transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1, offset: .92 }, { transform: `translate(${x}px,${y}px) scale(.6)`, opacity: 0 }], { duration: 950, delay: 120 + i * 130, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'both' }).finished.then(() => { f.remove(); to.classList.add('got'); }, () => f.remove());
  });
}
function hud() {
  const fly = middle();
  for (const w of ['you', 'her']) { const e = $('#p-' + w), g = S.groups[w]; e.classList.toggle('on', S.turn === w && phase !== 'over'); e.querySelector('.pips').innerHTML = onEight(w) ? `<i style="--c:${colOf(8)}"></i>` : pips(w); e.setAttribute('aria-label', `${w === 'you' ? 'You' : NAME}: ${!g ? 'open table' : onEight(w) ? 'on the 8 ball' : g === 'lo' ? 'solids' : 'stripes'}`); }
  $('#score').dataset.turn = S.turn; $('#fy').textContent = O.frames.you; $('#fh').textContent = O.frames.her; fly();
}
let noteT = 0; const note = (t, sub = '', bad = false) => { const n = $('#note'); n.innerHTML = `<b>${esc(t)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}`; n.className = 'on' + (bad ? ' bad' : ''); noteT = 2.1; };
const hint = t => { $('#hint').textContent = t; };
const aimHint = () => hint(S.hand ? (S.brk ? 'Drag to aim. Move the cue ball if you like' : 'Drag the cue ball to place it') : !seen.tap ? 'Tap a ball to aim at it, drag for the fine part' : seen.shot ? '' : 'Pull the stick down and let go to shoot');
const seen = { shot: false, tap: false };

// ---------- turns
// How she carries herself. Ahead, or on a run: the confident walk. The cue slam is rare: only when it really hurts, never twice in
// a frame, never two frames in a row, and even then not always.
let streak = 0, misses = 0, raged = false;
// What there is to say about a match afterwards: counted shot by shot
const blank = () => ({ you: { shots: 0, pots: 0, fouls: 0, run: 0, best: 0 }, her: { shots: 0, pots: 0, fouls: 0, run: 0, best: 0 }, gap: 0 }); let M = blank();
function count(r, me) {
  const q = M[me], g = r.groups[me], n = r.pots.filter(b => b !== 8 && (!g || P.group(b) === g)).length; q.shots++; q.pots += n; if (r.foul) { q.fouls++; q.run = 0; } else if (n) { q.run += n; q.best = Math.max(q.best, q.run); } else q.run = 0;
  if (r.groups.you) { const d = P.left(balls, r.groups.her) - P.left(balls, r.groups.you); if (Math.abs(d) > Math.abs(M.gap)) M.gap = d; }   // the biggest lead: above 0 it was yours
}
function review(r) {                                       // the facts for her own words, and a line for when she has none
  const won = r.win === 'her', y = M.you, h = M.her, left = S.groups.you ? P.left(balls, S.groups[won ? 'you' : 'her']) : 7, facts = [], add = (ok, t) => ok && facts.push(t);
  add(r.early, won ? 'They lost it themselves: the 8 ball went down too soon.' : 'You lost it yourself: you sank the 8 ball too soon.'); add(!r.early && left === 0, 'It was close, both of you were on the 8 ball at the end.'); add(!r.early && left >= 4, `It was one-sided, ${won ? 'they' : 'you'} still had ${left} balls on the table.`);
  add(won ? M.gap >= 3 : M.gap <= -3, won ? 'You were clearly behind for a while and came back.' : 'You were clearly ahead for a while and let it slip.'); add(h.best >= 3, `Your best run was ${h.best} balls in a row.`); add(y.best >= 3, `Their best run was ${y.best} balls in a row.`);
  add(y.fouls >= 2, `They fouled ${y.fouls} times.`); add(h.fouls >= 2, `You fouled ${h.fouls} times.`); add(y.shots > 4, y.pots / y.shots < .3 ? 'They missed a lot.' : y.pots / y.shots > .6 ? 'They hardly missed.' : 'They played decently.'); add(h.shots > 4, h.pots / h.shots < .3 ? 'You missed a lot.' : h.pots / h.shots > .6 ? 'You hardly missed.' : '');
  add(O.frames.you + O.frames.her > 1, `Matches won so far: they ${O.frames.you}, you ${O.frames.her}.`);
  const plan = won ? r.early ? 'Oh no, the 8 ball! You had it, and you gave it to me. I\'ll take it, though!' : M.gap >= 3 ? 'I was so far behind, and I still got you! Never count me out.' : left === 0 ? 'That was so close! One ball, and it could have been yours.' : left >= 4 ? `Yes! You still had ${['', '', '', '', 'four', 'five', 'six', 'seven'][left]} balls on the table. That one was all mine!` : y.fouls >= 2 ? 'I win! Those fouls really helped me out, thank you very much.' : h.best >= 3 ? 'Did you see that run? I was on fire tonight!' : 'I win! You made me work for it, though. Good game.'
    : r.early ? 'No, no, the 8 ball! I can\'t believe I did that. You got lucky.' : M.gap <= -3 ? 'I was so far ahead! How did you come back from that?' : left === 0 ? 'Ugh, one ball! I was that close. Well played.' : left >= 4 ? 'Okay, you destroyed me. I didn\'t stand a chance.' : y.best >= 3 ? 'That run of yours was really good. I just had to stand there and watch.' : h.fouls >= 2 ? 'I gave that one away with my fouls. You played better.' : 'You got me. That was a good game, you earned it.';
  return { facts: facts.join(' '), plan };
}
const strut = () => { const g = S.groups, lead = g.her ? P.left(balls, g.you) - P.left(balls, g.her) : 0; her.style = (streak >= 2 || lead >= 2) && Math.random() < .7 ? 'sexy' : 'walk'; };
const hurts = r => !raged && O.calm > 1 && Math.random() < .5 && (onEight('her') || (r.foul && S.groups.you && P.left(balls, S.groups.you) < P.left(balls, S.groups.her)) || misses >= 3);
const rage = full => { const m = her.rage(full); if (!m) return false; raged = true; O.calm = 0; madAt = [m.x, m.z, m.yaw]; const p = her.root.position; madEye.set(p.x, 0, p.z); after(.35, () => setCine('mad')); her.setMood('angry', 5); return true; };
const calmed = fn => { const tick = () => her.busy ? after(.03, tick) : fn(); after(.3, tick); };
let madAt = null; const madEye = V(0, 0, 0); her.onSlam = p => { const e = ear(p.x, p.z); play('rail', 5.5, e); play('cue', 5, e); play('hit', 1.6, e, .11); play('cue', 1.6, e, .2); shake = 1; try { navigator.vibrate?.([30, 40, 15]); } catch { } }; let shake = 0;
const store = save;
function newFrame(starter) {
  runId++; quietAsk = false; streak = misses = 0; M = blank(); raged = false; her.mad = her.storm = null; wait = []; balls = P.rack(); ballMesh.forEach(o => o.m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6));
  S = { turn: starter, brk: true, hand: true, groups: { you: null, her: null } }; const from = cine; her.relax(); her.hold = 1; if (from === 'end' || from === 'mad') { place = starter === 'you'; her.freeze(her.out + PI); her.play('idle_default', true, true); } else her.play('idle_default', true);
  say(starter === 'you' ? 'start' : 'meBreak'); begin(true);
}
let place = false;                                         // the next turn starts with a cut: she's already where she has to be
function begin(quiet) {
  hush = false;  before = null; A.power = 0; A.side = A.top = 0; spinDot(); power(0); store();
  if (S.turn === 'you') {
    phase = 'aim'; const c = cueBall();
    if (S.brk) { A.aim = PI; } else { const g = P.geometry(balls, S.groups.you, c.x, c.z)[0], ok = P.legal(balls, S.groups.you), n = g ? null : balls.filter(b => !b.s && b.n && ok.includes(P.group(b.n))).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))[0]; if (g) A.aim = g.aim + (Math.random() < .5 ? -1 : 1) * (.05 + Math.random() * .05); else if (n) A.aim = Math.atan2(n.z - c.z, n.x - c.x); }
    // she steps out of your way, somewhere in front of the shot where you can see her
    strut(); her.relax(); const d = [Math.cos(A.aim), Math.sin(A.aim)]; const far = Math.min((d[0] ? (Math.sign(d[0]) * (OX + .4) - c.x) / d[0] : 9), (d[1] ? (Math.sign(d[1]) * (OZ + .4) - c.z) / d[1] : 9)), sd = .32, px = her.root.position.x - c.x, pz = her.root.position.z - c.z, ahead = px * d[0] + pz * d[1], aside = Math.abs(px * d[1] - pz * d[0]), seen = ahead > .9 && aside > .24 && aside < ahead * .5 && !her.trip; if (place) { place = false; her.freeze(0); her.warp(c.x + d[0] * far + d[1] * sd, c.z + d[1] * far - d[0] * sd); her.yaw = Math.atan2(-her.root.position.x, clamp(her.root.position.z, -.3, .3) - her.root.position.z); hard = true; } else if (!seen) her.goTo(c.x + d[0] * far + d[1] * sd, c.z + d[1] * far - d[0] * sd);
    if (!quiet) note(S.hand ? 'Ball in hand' : 'Your shot', S.hand ? 'Place the cue ball anywhere' : ''); setCine(null); aimHint();
  } else { phase = 'her'; hint(''); setCine('over'); herTurn(); }
  hud();
}
// How she would stand for a shot, or null when nobody could reach it from where the table lets you stand
const suits = (x, z, aim) => { const c = cueBall(), a = c.x, b = c.z; c.x = x; c.z = z; const r = stance.fit(x, z, aim, her.k || 1, wallBack(aim), balls, OX, OZ); c.x = a; c.z = b; return r; };
async function herTurn() {
  const id = runId, t0 = performance.now(); let s = await P.think(balls, S, O.level, () => new Promise(r => setTimeout(r)), Math.random, her.vrm ? (x, z, aim) => suits(x, z, aim) ? 0 : -300 : undefined);   // like any player she takes a shot she can reach
  if (id !== runId) return; const c = cueBall(); if (S.hand) { c.x = s.brk && her.vrm ? .9 : s.x; c.z = s.z; }   // breaking, she puts the ball where she can stand properly behind it
  let fit = null; for (const slack of [0, .05, .1, .2, .4, 9]) if (fit ||= stance.fit(c.x, c.z, s.aim, her.k || 1, wallBack(s.aim), slack > .1 ? [] : balls, OX - slack, OZ - slack)) break;
  if (her.lean > 0 || her.take) { follow = null; her.relax(); while (id === runId && (her.lean > 0 || her.take)) await new Promise(r => setTimeout(r, 30)); if (id !== runId) return; }   // first she comes all the way up from the last one
  herShot = s; strut(); her.aimAt(c.x, c.z, s.aim, fit); const l = stance.lift(wallBack(s.aim), fit), over = tiltFor(s.aim); her.shot.tilt = over > .241 ? Math.max(over, l.tilt) : l.tilt; her.shot.up = l.up; her.shot.pull = .03; herT = 0;
}
let herBad = false;                                         // whatever goes wrong with one body, the picture and the match go on
let herShot = null, herT = 0, follow = null;               // follow: her cue after the hit, until she straightens up
function herTick(dt) {
  if (follow) { if (her.shot !== follow.q) follow = null; else { follow.t += dt; follow.q.pull = stance.pull(follow.t, follow.p); if (follow.t > stance.HIT + .35) follow.q.focus = false; if (follow.t > stance.HIT + 1.05) { follow = null; her.relax(); } } }
  if (phase !== 'her' || !herShot || !her.shot) return;
  if (!her.vrm) { herT += dt; if (herT > 1.2) { const s = herShot; herShot = null; shoot(s.aim, s.power, s.side, s.top); } return; }
  if (her.lean < .98) { if (cine && Math.hypot(her.root.position.x - her.shot.p.x, her.root.position.z - her.shot.p.z) < (her.shot.go ? 1.6 : 1.1)) setCine('her'); return; }
  // two calm practice strokes, a pause, the hit, and the cue runs on through
  if (her.lean < 1) { herT = 0; return; } herT += dt; her.shot.pull = stance.pull(herT, herShot.power); her.shot.focus = herT > 2.6;
  if (herT >= stance.HIT) { const s = herShot; herShot = null; shoot(s.aim, s.power, s.side, s.top); follow = { q: her.shot, t: herT, p: s.power }; }
}
function shoot(aim, power, side, top) {
  if (S.turn === 'you') { const c = cueBall(); sit(c.x, c.z, aim); }
  const c = cueBall(); before = P.cloneBalls(balls); P.strike(c, aim, power, side, top, S.brk); ev = []; rollT = 0; clock = 0; phase = 'roll'; seenEv = 0; play('cue', P.speedOf(power, S.brk), ear(c.x, c.z));
  try { if (S.turn === 'you') navigator.vibrate?.(12); } catch { } hint(''); setCine('over');
}
let seenEv = 0;
function rolled() {
  hush = false; const r = P.judge(before, ev, S), me = S.turn, mine = me === 'you', brk = S.brk;
  S.groups = r.groups; count(r, me);
  if (r.win) return finish(r);
  if (r.respot8) { const q = balls.find(b => b.n === 8); q.s = 0; q.y = 0; [q.x, q.z] = P.spotFor(balls, 8); note('8 ball on the break', 'It goes back on the spot'); }
  const c = cueBall(); if (c.s) { Object.assign(c, P.makeBall(0, 0, 0)); c.s = 2;[c.x, c.z] = P.spotFor(balls, 0, P.HEAD, 0); c.s = 0; }
  S.turn = r.next; S.brk = false; S.hand = r.hand;
  if (r.foul) { play('foul'); note(mine ? 'Foul' : `${NAME} fouls`, { scratch: 'Cue ball in the pocket', miss: 'No ball was hit', wrong: 'Wrong ball hit first', soft: 'No ball reached a cushion' }[r.foul], mine); mine ? say('youFoul', 'happy') : say('foul', 'sad'); }
  else if (r.assigned) { play('good'); const g = r.groups.you === 'lo' ? 'solids' : 'stripes'; note(`You have ${g}`, `${NAME} has ${g === 'solids' ? 'stripes' : 'solids'}`); mine ? say('youPot', 'surprised', .6) : say('pot'); }
  else if (!r.groups.you && r.pots.length) { play('good'); note('The table is open', r.pots.length > 1 ? 'These balls are nobody\'s yet' : 'That ball is nobody\'s yet'); mine ? say('youPot', 'happy', .6) : say('pot', 'happy', .6); }
  else if (r.next === me) { play('good'); mine ? (r.pots.length > 1 ? say('youTwo', 'surprised') : say(onEight('you') ? 'eight' : 'youPot', onEight('you') ? 'surprised' : 'happy', .55)) : say(onEight('her') ? 'her8' : 'pot', 'happy', .6); }
  else mine ? say('youMiss', 'happy', brk ? 0 : .45) : say('miss', 'sad', brk ? 0 : .5);
  { const who = mine ? 'they' : 'you', n = r.pots.length, tgt = r.foul ? `${who} fouled (${{ scratch: 'the cue ball went down', miss: 'hit nothing', wrong: 'hit the wrong ball first', soft: 'too soft' }[r.foul]}), so ${mine ? 'you have' : 'they have'} ball in hand.` : n > 1 ? `${who} sank ${n} balls in one shot!` : n ? `${who} ${brk ? 'sank a ball on the break' : 'potted a ball'}${r.assigned ? ` and now ${mine ? 'they have' : 'you have'} ${r.groups[me] === 'lo' ? 'solids' : 'stripes'}` : ''}${onEight(me) ? ' and only the 8 is left' : ''}.` : brk ? `${who} broke, nothing went in.` : `${who} missed.`;
    happened(tgt, { big: !!r.foul && !mine || n > 1 || (n > 0 && onEight(me)) }); }
  if (!mine) { const ok = r.next === 'her'; streak = ok ? streak + 1 : 0; misses = ok ? 0 : misses + 1; if (!ok && !brk && hurts(r)) { her.relax(); if (rage(false)) { misses = 0; hud(); phase = 'between'; calmed(() => { place = true; begin(true); }); return; } } }
  hud(); const slow = r.foul || r.assigned || r.respot8 || !r.groups.you && r.pots.length > 0; phase = 'between'; after(slow ? 1.5 : .45, () => begin(slow));
}
function finish(r) {
  const won = r.win === 'you'; phase = 'over'; O.frames[r.win]++; hud(); store(); play(won ? 'win' : 'lose'); her.relax();
  const blow = won && !raged && O.calm > 1 && (O.calm > 3 || Math.random() < .55) ? rage(true) : false; if (!blow) O.calm++; save();
  // No walking, no gliding: she straightens up, the picture cuts, and she celebrates (or not) right where she stands
  const THANKS = ['Yes! Thank you, thank you!', 'I won! Thank you for playing with me!', 'Woohoo! Thank you, that was fun!', 'Yes, yes, yes! Thank you!'], R = review(r), id = runId; let onstage = false, told = false;
  talk.finale(`You (${NAME}) and they just finished a match of 8-ball pool against each other, level ${LEVELS[O.level].toLowerCase()}: ${won ? 'they beat you' : 'you beat them'}. ${R.facts} ${won ? `React to losing, in your own way: ${blow ? 'you are furious, you just slammed your cue on the floor' : 'a little hurt, or a good loser'}, and say how they played.` : 'You are celebrating your win right now and just said thank you. Now comment on the match: how they played, or how good you were. Tease them a little, warmly.'}`, R.plan, blow ? 'angry' : won ? 'sad' : 'happy', () => onstage, () => id === runId && phase === 'over' && !leaving, won ? '' : `[happy] ${pick(THANKS)}`).finally(() => { told = true; });
  const show = () => { her.hold = 0; her.freeze(her.out); shotT = 0; shotWas = -1; shotN = Math.floor(Math.random() * SHOTS.length); her.play(won ? 'defeated' : 'hiphop', false, true); after(won ? 6.2 : 7.3, () => phase === 'over' && her.play('idle_default', true)); after(.5, () => { onstage = true; her.setMood(won ? 'sad' : 'happy', 6); }); setCine('end'); };
  if (!blow) { const up = () => her.lean > .02 || her.trip || her.take ? after(.05, up) : show(); after(.7, up); }
  const stand = () => { if (blow) { her.freeze(her.out); her.play('idle_default', true, true); shotT = 0; shotWas = -1; shotN = 1; setCine('end'); her.setMood('angry', 5); onstage = true; } }, card = () => { $('#end b').textContent = won ? 'You win' : `${NAME} wins`; $('#end p').textContent = r.early ? (r.win === 'you' ? `${NAME} sank the 8 ball too soon.` : before && onEight('you') ? 'The 8 ball went down on a foul.' : 'The 8 ball went down too soon.') : `Frames: you ${O.frames.you}, ${NAME} ${O.frames.her}`; $('#end').hidden = false; }; let w8 = 0; const last = () => told || w8 > 14 ? card() : (w8 += .2, after(.2, last)); blow ? calmed(() => { stand(); after(1, last); }) : after(4.6, last);   // the question about another round waits until she has said her piece
  host?.result?.({ winner: r.win, you: O.frames.you, her: O.frames.her, level: LEVELS[O.level], early: !!r.early }); if (won) host?.win?.(O.level); next = won ? 'her' : 'you';
}
let next = 'you';

// ---------- aiming
let liftUp = 0;
const wallBack = aim => { const c = cueBall(), dx = -Math.cos(aim), dz = -Math.sin(aim); return Math.min(dx ? (Math.sign(dx) * HX - c.x) / dx : 9, dz ? (Math.sign(dz) * HZ - c.z) / dz : 9); };   // from the cue ball straight back to the cushion
function tiltFor(aim) {                                    // lift the butt over the cushion or any ball behind the cue ball
  const c = cueBall(), dx = -Math.cos(aim), dz = -Math.sin(aim), wall = Math.min(dx ? (Math.sign(dx) * HX - c.x) / dx : 9, dz ? (Math.sign(dz) * HZ - c.z) / dz : 9); let t = Math.max(.07, Math.min(.24, Math.atan2(.036, Math.max(.03, wall)))); liftUp = clamp(.056 - (R + Math.tan(t) * Math.max(.03, wall)), 0, R * .72);   // against a cushion: hit the ball higher, like real players do, rather than tipping the cue up
  for (const b of balls) { if (b.s || !b.n) continue; const ax = b.x - c.x, az = b.z - c.z, q = ax * dx + az * dz, o = Math.abs(ax * dz - az * dx); if (q > 0 && q < 1.2 && o < R + .012) t = Math.max(t, Math.atan2(R + .016, q - R * .6)); } return Math.min(t, .62);
}
// How much of the shot the lines give away. Easy: the whole way of the ball you hit, off the cushions and into the pocket.
// On Easy never where the white ball goes after the hit: one line, for the ball you hit (Sam asked, keep it). Medium: straight on, up to the first cushion or ball. Hard: only the short line.
const HELP = [{ obj: { len: 2.6, rails: 2 }, cue: { len: .75, rails: 1 }, bank: { len: 1.5, rails: 2 } }, { obj: { len: .62, rails: 0 }, cue: { len: .16, rails: 0 }, bank: { len: 0, rails: 0 } }, null];
let known = '', ahead = null;
function foresee() {
  const c = cueBall(), p = Math.round(Math.max(.45, A.power) * 25) / 25, key = [O.level, A.aim.toFixed(5), p, A.side.toFixed(2), A.top.toFixed(2), c.x.toFixed(4), c.z.toFixed(4), S.brk, balls.reduce((a, b) => a + (b.s ? 0 : b.x * 3 + b.z * 7 + b.n), 0).toFixed(4)].join();
  if (key !== known) { known = key; ahead = P.foresee(balls, A.aim, p, A.side, A.top, S.brk, HELP[O.level]); } return ahead;
}
function guide() {
  const show = phase === 'aim'; for (const m of [gMain, gObj, ghost]) m.visible = show; gCue.visible = gWay.visible = gAfter.visible = gEnd.visible = false; if (!show) return;
  const c = cueBall(), dx = Math.cos(A.aim), dz = Math.sin(A.aim); let best = 9, hit = null;
  for (const b of balls) { if (b.s || !b.n) continue; const ax = b.x - c.x, az = b.z - c.z, t = ax * dx + az * dz, k = 4 * R * R - (ax * ax + az * az - t * t); if (t > 0 && k > 0) { const h = t - Math.sqrt(k); if (h < best) { best = h; hit = b; } } }
  const wall = Math.min(dx ? (Math.sign(dx) * (HX - R) - c.x) / dx : 9, dz ? (Math.sign(dz) * (HZ - R) - c.z) / dz : 9); if (wall < best) { best = Math.max(0, wall); hit = null; }
  const gx = c.x + dx * best, gz = c.z + dz * best, w = view === 'top' && !cine ? .005 : .0032; setLine(gMain, c.x + dx * R, c.z + dz * R, dx, dz, Math.max(.001, best - R * 2), w); ghost.position.set(gx, .0022, gz);
  const bad = hit && !S.brk && !P.legal(balls, S.groups.you).includes(P.group(hit.n)); gMain.material.color.set(bad ? '#ff7a7a' : '#ffffff'); gObj.visible = !!hit; gCue.visible = !!hit && O.level > 0;
  if (hit) { const ox = (hit.x - gx) / (2 * R), oz = (hit.z - gz) / (2 * R), cut = clamp(dx * ox + dz * oz, 0, 1), len = [.34, .2, .1][O.level]; setLine(gObj, hit.x + ox * R, hit.z + oz * R, ox, oz, .03 + len * cut, w); let tx = dx - ox * cut, tz = dz - oz * cut; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl; setLine(gCue, gx + tx * R, gz + tz * R, tx, tz, Math.max(.001, len * .8 * tl), w); }
  if (!HELP[O.level] || S.brk) return; const f = foresee(), easy = O.level === 0, far = w * (easy ? 1.6 : 1.25); if (hit ? f.n !== hit.n : f.obj) return;   // the break: too many balls to foresee
  if (f.obj && f.obj.len > .05) {
    const good = f.obj.end === 'pot' && !bad; gWay.material.color.set(easy && good ? '#ffd45e' : '#ffffff'); setWay(gWay, f.obj.pts, far, f.obj.end === 'far' ? 0 : easy ? .6 : .3); gObj.visible = false;
    if (easy && f.obj.end !== 'far') { const [x, z] = f.obj.pts[f.obj.pts.length - 1]; gEnd.position.set(x, .0024, z); gEnd.material.color.copy(gWay.material.color); gEnd.material.opacity = .7; gEnd.visible = true; }
  }
}
function cuePose(dt) {
  const vis = phase === 'aim' || phase === 'stroke' || (phase === 'roll' && S.turn === 'you' && clock < .32); cueShow += ((vis ? 1 : 0) - cueShow) * Math.min(1, dt * 14); cue.visible = vis; if (!vis) return;
  const c = before && phase === 'roll' ? before[0] : cueBall(), dx = Math.cos(A.aim), dz = Math.sin(A.aim), tilt = tiltHold ??= tiltFor(A.aim); let back = R + .012 + A.power * .24;
  if (phase === 'aim') back += still ? 0 : (1 - Math.min(1, A.power * 12)) * (.006 + .006 * Math.sin(T * 1.8));
  if (phase === 'stroke') { stroke.t += dt; const k = Math.min(1, stroke.t / stroke.len); back = R + (stroke.from - R) * (1 - k * k); if (k >= 1) { tiltKeep = tilt; shoot(A.aim, stroke.p, A.side, A.top); } }
  if (phase === 'roll') back = R - .05 * Math.min(1, clock / .09);
  const sx = -dz * A.side * R * .5, sz = dx * A.side * R * .5, h = Math.max(A.top * R * .5, liftUp);
  cue.position.set(c.x - dx * back * Math.cos(tilt) + sx, BED + R + back * Math.sin(tilt) + h, c.z - dz * back * Math.cos(tilt) + sz); cue.lookAt(cue.position.x - dx * Math.cos(tilt), cue.position.y + Math.sin(tilt), cue.position.z - dz * Math.cos(tilt)); if (phase !== 'roll') tiltHold = null;
}
let tiltHold = null, tiltKeep = 0;
function release() { if (phase !== 'aim') return; aimAtOnce(); const p = A.power; if (p < .03) { power(0); return; } seen.shot = true; stroke = { t: 0, len: .15 - p * .085, from: R + .012 + p * .24, p }; phase = 'stroke'; S.hand = false; hud(); dock(); setTimeout(() => power(0), 260); }

// ---------- cameras
// The camera is always described the same way: the point it looks at, the side it stands on (yaw), how high (lift), how far, and
// the lens. Moving from one picture to another blends those, so it rises, turns and settles in one arc and never rolls.
const VIEWS = { first: 'First person', top: 'Top', room: 'Free' }; let view = VIEWS[O.view] ? O.view : 'first', cine = 'menu', T = 0, topSide = 0; O.near ||= { first: 0, top: 0 };
const to = [0, BED, 0, 0, .4, 1.1, 50], cur = [...to], err = to.map(() => 0), vel = to.map(() => 0); let camT = 9, fresh = false;
const mat = new THREE.Matrix4(), UP = V(0, 1, 0), cR = V(0, 0, 0), cU = V(0, 0, 0), cB = V(0, 0, 0), wrapA = a => { a %= 2 * PI; return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a; };
const fovFor = (h, lo, hi) => clamp(2 * Math.atan(Math.tan(h * PI / 360) / cam.aspect) * 180 / PI, lo, hi), aimCam = (t, yaw, lift, far) => { to[0] = t.x; to[1] = t.y; to[2] = t.z; to[3] = yaw; to[4] = lift; to[5] = Math.log(far); };
const look = (p, t) => { p.x = clamp(p.x, -RX + .2, RX - .2); p.z = clamp(p.z, -RZ + .2, RZ - .2); const x = p.x - t.x, y = p.y - t.y, z = p.z - t.z, d = Math.hypot(x, y, z) || .01; aimCam(t, Math.atan2(z, x), Math.asin(clamp(y / d, -1, 1)), d); };
let pace = 1; let hard = false; const cut = (k = 1) => { fresh = !still; pace = k; }, snap = () => { fresh = false; err.fill(0); vel.fill(0); };
let bare = false;   // the close top view fills the screen with the table: the score bar would cover the pockets, so it slides away
function moveCam(dt) {
  const full = view === 'top' && !!O.near.top && !cine; if (full !== bare) document.body.classList.toggle('bare', bare = full);
  if (hard) { hard = fresh = false; target(); err.fill(0); vel.fill(0); }
  if (fresh) { fresh = false; camT = 0; if (view === 'top' && !cine) { const b = cam.aspect < 1 ? 0 : PI / 2; topSide = Math.abs(wrapA(cur[3] - b)) > PI / 2 + .2 ? 1 : 0; target(); } for (let i = 0; i < 7; i++) err[i] = i === 3 ? wrapA(cur[3] - to[3]) : cur[i] - to[i]; }
  // what is left of the way melts away: it sets off gently, is quickest in the middle and glides to a stop
  for (let left = dt; left > 1e-5; left -= .01) { const h = Math.min(.01, left); camT += h; const e = Math.min(1, camT / .8), w = 4.7 * pace * e * e * (3 - 2 * e); for (let i = 0; i < 7; i++) { vel[i] += (-w * w * err[i] - 2 * Math.max(w, 2) * vel[i]) * h; err[i] += vel[i] * h; } }
  for (let i = 0; i < 7; i++) { cur[i] = to[i] + err[i]; }
  const [x, y, z, a, l, d, f] = cur, ca = Math.cos(a), sa = Math.sin(a), cl = Math.cos(l), sl = Math.sin(l); cB.set(ca * cl, sl, sa * cl); cU.set(-ca * sl, cl, -sa * sl); cR.crossVectors(cU, cB);
  cam.position.set(x, y, z).addScaledVector(cB, Math.exp(d)); cam.quaternion.setFromRotationMatrix(mat.makeBasis(cR, cU, cB)); cam.fov = f; cam.updateProjectionMatrix();
}
// First person: after the shot you stay where you are. The camera only rises and leans back until the whole table is in view, and
// from there you watch her turn, unless you pick another camera. Whatever you pick stays.
let seat = null; const sit = (x, z, aim) => { seat = { x, z, aim }; };
function setCine(c) { if (c === 'over' || c === 'her') c = view === 'first' ? 'watch' : null; if (c === cine) return; const scene = x => x === 'mad' || x === 'end'; if (scene(c) || scene(cine)) hard = true; cine = c; cut(c === 'watch' ? .5 : 1); }
const viewMarks = () => (document.body.dataset.view = view, document.querySelectorAll('#views button').forEach((b, i) => { const v = Object.keys(VIEWS)[i]; b.setAttribute('aria-pressed', v === view); b.classList.toggle('two', v === view && !!O.near[v]); if (v === view) $('#views').style.setProperty('--i', i); }));
function setView(v) { view = O.view = v; save(); cine = phase === 'over' ? 'end' : phase === 'aim' || v !== 'first' ? null : 'watch'; cut(); viewMarks(); }
// tapping the button you're already on: the second picture of that camera; for the free camera, back to where it started
function again(v) { if (v === 'room') { const h = home(); h.yaw = seenO.yaw + wrapA(h.yaw - seenO.yaw); Object.assign(orbit, h); for (const k in fling) fling[k] = 0; back = 1; } else { O.near[v] = O.near[v] ? 0 : 1; save(); cut(); } viewMarks(); }

// The free camera: what your fingers ask for (orbit) is followed softly (seenO), keeps gliding a little when you let go, and
// pushes back gently at its limits.
const home = () => ({ yaw: .3, lift: .24, far: cam.aspect < 1 ? 3.95 : 3.4, x: -.2, z: cam.aspect < 1 ? -.02 : 0 }), LIM = { lift: [.1, 1.42], far: [1.3, 5.6], x: [-1.1, 1.1], z: [-.6, .6] };
const orbit = home(), seenO = home(), fling = { yaw: 0, lift: 0, far: 0, x: 0, z: 0 }, fingers = new Map(); let back = 0;
const nudge = (k, d) => { const q = LIM[k], v = orbit[k]; if (q) { const over = v > q[1] && d > 0 ? v - q[1] : v < q[0] && d < 0 ? q[0] - v : 0; if (over) d *= .5 / (1 + over / (q[1] - q[0]) * 22); } orbit[k] = v + d; };
function free(dt) {
  if (!fingers.size) for (const k in fling) { nudge(k, fling[k] * dt); fling[k] *= Math.exp(-dt * 4.2); const q = LIM[k]; if (q && (orbit[k] < q[0] || orbit[k] > q[1])) { fling[k] *= Math.exp(-dt * 14); orbit[k] += (clamp(orbit[k], ...q) - orbit[k]) * (1 - Math.exp(-dt * 9)); } }
  back = Math.max(0, back - dt / 1.6); for (const k in seenO) seenO[k] += (orbit[k] - seenO[k]) * (still ? 1 : 1 - Math.exp(-dt * (13 - 9.5 * back)));
}
// her scenes: side, height, distance, what to look at
const SHOTS = [[.3, .04, 3.1, .86], [-.5, .1, 1.75, 1.16], [.75, .4, 3.5, .8], [-.85, -.02, 2.7, .95]]; let shotT = 0, shotN = 0, shotWas = -1;
function target() {
  const tall = cam.aspect < 1, c = cueBall();
  if (cine === 'intro') {                                   // you're with her; the camera slides away to the left, slowly, then faster and faster
    const p = her.root.position, k = introK, d = 4.6 * k * k * k, h = tall ? .98 : 1.05; look(V(p.x + 2.55, h, p.z + d), V(p.x, h, p.z + d)); to[6] = fovFor(24, 34, 50); return;
  }
  if (cine === 'menu') {                                    // opening titles: drifting round the table, low over the cloth
    const a = -.55 + T * .085, low = .5 + .5 * Math.sin(T * .11 + 1); look(V(Math.cos(a) * 2.75, BED + .34 + low * .42, Math.sin(a) * 2.35), V(-.3 * Math.cos(a * .5), BED - (tall ? .02 : .08), 0)); to[6] = fovFor(40, 40, 60); return;
  }
  if (cine === 'end') {                                     // she stays where she is; the camera cuts between a few angles and drifts a little
    const h = her.root.position, s = SHOTS[(shotN + Math.floor(shotT / 3.6)) % SHOTS.length], n = Math.floor(shotT / 3.6), t = shotT % 3.6, a = her.yaw + s[0] + (t - 1.8) * .035, l = s[1], d = (tall ? s[2] * 1.12 : s[2]) - t * .045; if (n !== shotWas) { shotWas = n; snap(); }
    look(V(h.x + Math.sin(a) * Math.cos(l) * d, s[3] * her.k + Math.sin(l) * d, h.z + Math.cos(a) * Math.cos(l) * d), V(h.x, s[3] * her.k - (tall ? .1 : 0), h.z)); to[6] = fovFor(40, 42, 58); return;
  }
  if (cine === 'her' && her.shot) {                         // from across the cue ball, with her face and the ball both in the picture
    const h = her.shot.p, dx = c.x - h.x, dz = c.z - h.z, l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l, hx = h.x + ux * .32, hz = h.z + uz * .32, hy = 1.2 * her.k, back = 1.0 - Math.min(.3, l * .15);
    look(V(c.x + ux * back - uz * .4, BED + .62, c.z + uz * back + ux * .4), V(c.x + (hx - c.x) * .45, BED + (hy - BED) * .38, c.z + (hz - c.z) * .45)); to[6] = fovFor(48, 52, 74); return;
  }
  if (cine === 'mad' && madAt) {                            // stand well back on the walkway: she needs the room
    const [x, z, y] = madAt, fx = Math.sin(y), fz = Math.cos(y), h = her.body; madEye.lerp(tmp3.set(h.x, 0, h.z), .045); look(V(x + fx * 3.3 - fz * 1.5, 1.35, z + fz * 3.3 + fx * 1.5), V(madEye.x, tall ? .8 : .92, madEye.z)); to[6] = fovFor(40, 44, 66); return;
  }
  if (cine === 'watch') {
    const { x, z, aim } = seat || { x: P.HEAD, z: 0, aim: PI }, dx = Math.cos(aim), dz = Math.sin(aim), back = Math.max(1.45, x * dx + z * dz + 1.5), n = O.near.first;
    look(V(x - dx * back, BED + (tall ? 1.2 : 1), z - dz * back), V((x + dx * 1.1) * .3, BED - .02, (z + dz * 1.1) * .3)); to[6] = fovFor(44, 52, 72) * (n ? .8 : 1); return;
  }
  if (view === 'first') {                                   // behind the cue ball; closer: down the line of the shot, through a longer lens
    const dx = Math.cos(A.aim), dz = Math.sin(A.aim), z = 1 + A.power * .08, n = O.near.first; look(V(c.x - dx * (n ? .8 : .95) * z - dz * .04, BED + (n ? .3 : .4), c.z - dz * (n ? .8 : .95) * z + dx * .04), V(c.x + dx * (n ? .9 : .75), BED + (n ? .035 : tall ? .09 : .14), c.z + dz * (n ? .9 : .75))); to[6] = fovFor(44, 52, 72) * (n ? .66 : 1); return;
  }
  if (view === 'room') { const o = seenO; aimCam(tmp3.set(o.x, tall ? .9 : .88, o.z), o.yaw, o.lift, o.far); to[6] = fovFor(38, 42, 66); return; }
  // from above, always from the side you're standing on. First with room for the buttons, closer: the table is the whole screen
  const n = O.near.top, side = 72, tan = Math.tan(PI / 12), yaw = (tall ? 0 : PI / 2) + topSide * PI, W = tall ? OZ * 2 : OX * 2, H = tall ? OX * 2 : OZ * 2, s = topSide ? -1 : 1;
  const w = n ? W - .01 : (tall ? W + .06 : W + .3) * innerWidth / (innerWidth - side - (tall ? 74 : 0)), h = n ? H + .02 : (H + .1) / (tall ? .76 : .74), d = Math.max(h / (2 * tan), w / (2 * tan * cam.aspect)), up = n ? 0 : .02 * d * tan * 2, right = !n && tall ? (side - 66) / 2 / innerHeight * d * tan * 2 : 0;
  aimCam(tall ? tmp3.set(up * s, BED, -right * s) : tmp3.set(right * s, BED, up * s), yaw, PI / 2, d); to[6] = 30;
}

// ---------- controls
const el = $('#c'), pc = $('#pow canvas'), ray = new THREE.Raycaster(), plane = new THREE.Plane(UP.clone(), -(BED + R)), hitP = V(0, 0, 0);
const ground = (x, y) => { ray.setFromCamera({ x: x / innerWidth * 2 - 1, y: 1 - y / innerHeight * 2 }, cam); return ray.ray.intersectPlane(plane, hitP); };
const onScreen = (x, y, z) => { const q = V(x, y, z).project(cam); return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight, q.z]; };
let drag = null, turnAim = false, pinch = null, lastMove = 0;
// Aiming. What your finger asks for is not taken at once: the cue glides there (turn is what is still left of the way). The slower your
// finger, the finer it gets, down to a small part of a millimetre at the far end of the table.
let turn = 0, tap = null; const aimBy = d => { turn += d; }, aimAtOnce = () => { A.aim += turn; turn = 0; };
const gear = v => .1 + .5 * THREE.MathUtils.smoothstep(v, 60, 900);                     // v: how fast your finger goes, in pixels a second
const glide = dt => { if (phase !== 'aim') { turn = 0; return; } if (!turn) return; const s = Math.abs(turn) < 1e-5 ? turn : turn * (1 - Math.exp(-dt * 13)); A.aim += s; turn -= s; };
// Tap a ball: the cue swings round to it, straight at its middle. The fine part is yours.
const mark = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 40).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false })); mark.visible = false; mark.renderOrder = 3; scene.add(mark); let markT = 9;
function pickBall(px, py) {
  let best = null, bd = 1e9; for (const b of balls) { if (b.s || !b.n) continue; const [x, y, z] = onScreen(b.x, BED + R, b.z); if (z > 1) continue; const [x2, y2] = onScreen(b.x, BED + R * 2, b.z), size = Math.max(Math.hypot(x2 - x, y2 - y), 4), d = Math.hypot(px - x, py - y); if (d < Math.max(26, size * 1.5) && d < bd) { bd = d; best = b; } }
  if (!best) return false; const c = cueBall(); turn = wrapA(Math.atan2(best.z - c.z, best.x - c.x) - A.aim); mark.position.set(best.x, BED + .003, best.z); markT = 0; seen.tap = true; play('tap'); try { navigator.vibrate?.(8); } catch { } aimHint(); return true;
}
const spread = () => { const [a, b] = [...fingers.values()]; return { d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
const push = (k, d, dt) => { nudge(k, d); fling[k] += (d / dt - fling[k]) * .45; };
el.addEventListener('pointerdown', e => {
  unlock(); if (held) return;   // a finger is on the cue: nothing else moves
  fingers.set(e.pointerId, [e.clientX, e.clientY]); try { el.setPointerCapture(e.pointerId); } catch { } lastMove = performance.now(); for (const k in fling) fling[k] = 0; if (view === 'room') { Object.assign(orbit, seenO); back = 0; }
  if (fingers.size === 2) { drag = null; tap = null; turnAim = false; if (placing) { placing = false; cut(); store(); } const s = spread(); pinch = { ...s, d0: s.d, done: false }; return; } if (fingers.size > 2) return;
  drag = [e.clientX, e.clientY]; turnAim = false; tap = { x: e.clientX, y: e.clientY, t: performance.now() }; if (phase !== 'aim' || cine) return; const c = cueBall(), [x, y, z] = onScreen(c.x, BED + R, c.z), d = z < 1 ? Math.hypot(e.clientX - x, e.clientY - y) : 1e9; if (S.hand && d < 46) placing = true; else if (view === 'room' && d < 70) turnAim = true;
});
const letGo = e => { if (!fingers.delete(e.pointerId)) return; if (tap && e.type === 'pointerup' && !fingers.size && phase === 'aim' && !cine && performance.now() - tap.t < 380) pickBall(tap.x, tap.y); tap = null; pinch = null; if (performance.now() - lastMove > 70) for (const k in fling) fling[k] = 0; if (fingers.size) { drag = [...fingers.values()][0].slice(); return; } drag = null; turnAim = false; if (placing) { placing = false; cut(); store(); } };
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, letGo);
el.addEventListener('pointermove', e => {
  if (!fingers.has(e.pointerId)) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (held) { if (drag) drag = [e.clientX, e.clientY]; return; } const now = performance.now(), dt = clamp((now - lastMove) / 1000, .006, .05);
  if (pinch && fingers.size > 1) {
    const s = spread(); if (view === 'room' && !cine) {      // two fingers: closer, further, and along the table
      lastMove = now; const at = ground(s.x, s.y), z = 1 - pinch.d / s.d; push('far', -orbit.far * z, dt); if (at && Math.abs(at.x) < 1.6 && Math.abs(at.z) < 1) { nudge('x', (at.x - orbit.x) * z); nudge('z', (at.z - orbit.z) * z); } const m = 2 * seenO.far * Math.tan(cam.fov * PI / 360) / innerHeight, ca = Math.cos(seenO.yaw), sa = Math.sin(seenO.yaw), mx = (s.x - pinch.x) * m, my = (s.y - pinch.y) * m; push('x', -mx * sa - my * ca, dt); push('z', mx * ca - my * sa, dt); Object.assign(pinch, s);
    } else if (!pinch.done && view !== 'room' && !cine && (s.d / pinch.d0 > 1.22 || s.d / pinch.d0 < .82)) { pinch.done = true; if (!!O.near[view] !== s.d > pinch.d0) again(view); }
    return;
  }
  if (!drag) return; if (tap) { if (Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 9) return; tap = null; drag = [e.clientX, e.clientY]; lastMove = now; return; }   // a tap or the start of a drag?
  const mx = e.clientX - drag[0], my = e.clientY - drag[1], speed = Math.hypot(mx, my) / dt;
  if (placing) { const g = ground(e.clientX, e.clientY); if (g) { const lim = HX - R - .002, x = clamp(g.x, S.brk ? P.HEAD : -lim, lim), z = clamp(g.z, -HZ + R + .002, HZ - R - .002), c = cueBall(); if (P.free(balls, x, z, 0, S.brk)) { c.x = x; c.z = z; } } }
  else if (view === 'room' && !cine && !turnAim) { lastMove = now; push('yaw', mx * .0056, dt); push('lift', my * .0042, dt); }
  else if (phase === 'aim' && !cine) {
    lastMove = now; if (view === 'first') aimBy(mx * .0052 * gear(speed) * (O.near.first ? .7 : 1));
    else {                                                 // from above: your finger leads the cue round the ball
      const c = cueBall(), [sx, sy] = onScreen(c.x, BED + R, c.z), r = Math.hypot(e.clientX - sx, e.clientY - sy), k = wrapA(Math.atan2(e.clientY - sy, e.clientX - sx) - Math.atan2(drag[1] - sy, drag[0] - sx)); if (r > 24) aimBy(k * gear(speed) * Math.min(1, r / 90));
    }
  }
  drag = [e.clientX, e.clientY];
});
el.addEventListener('wheel', e => { e.preventDefault(); if (cine) return; if (view === 'room') fling.far += clamp(e.deltaY, -80, 80) * .02 * orbit.far / 3; else if (Math.abs(e.deltaY) > 4 && !!O.near[view] !== e.deltaY < 0 && performance.now() - lastMove > 500) { lastMove = performance.now(); again(view); } }, { passive: false });
const pw = $('#pow'), light = () => document.body.dataset.tone === 'light', meter = () => drawMeter(pc, O.meter, A.power, held != null, light());
function power(v) { A.power = clamp(v, 0, 1); pw.setAttribute('aria-valuenow', Math.round(A.power * 100)); meter(); }
// Taking hold of the cue. V6.33.1: from the moment a finger lands on it, the aim is locked until it lets go. Whichever way the finger
// slips, it only pulls (grip.js) and never turns the shot; what was still left of the last aiming (turn) is done before, not during the
// pull; and the table, its camera, the spin and the buttons hold still. A short tap that doesn't slip is still a tap on the ball there.
var pull = null, held = null;   // held: { id, x, y, t } the finger on the cue
const grip = on => { pw.classList.toggle('held', on); document.body.classList.toggle('pulling', on && pull != null); };
const drop = () => { held = null; pull = null; grip(false); };
// give the finger to the table, as if it had landed there
const toTable = (e, from) => { drop(); power(0); fingers.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY]; tap = null; pinch = null; lastMove = performance.now(); if (view === 'room') { Object.assign(orbit, seenO); back = 0; } turnAim = view === 'room' && cueNear(from.x, from.y) < 70; try { el.setPointerCapture(e.pointerId); } catch { } };
const cueNear = (x, y) => { const c = cueBall(), [a, b, z] = onScreen(c.x, BED + R, c.z); return z < 1 ? Math.hypot(x - a, y - b) : 1e9; };
pw.addEventListener('pointerdown', e => {
  unlock(); if (phase !== 'aim' || held) return; const at = { x: e.clientX, y: e.clientY };
  if (S.hand && cueNear(at.x, at.y) < 46) { toTable(e, at); placing = true; return; }                             // the ball in your hand lies under it
  if (fingers.size && performance.now() - lastMove < 250) return;                                             // you're in the middle of aiming: a second finger changes nothing
  aimAtOnce(); drag = tap = pinch = null; turnAim = false; for (const k in fling) fling[k] = 0; if (view === 'room') { Object.assign(orbit, seenO); back = 0; }
  held = { id: e.pointerId, ...at, t: performance.now(), far: 0 }; pw.setPointerCapture(e.pointerId); grip(true); meter();
});
pw.addEventListener('pointermove', e => {
  if (held?.id !== e.pointerId) return;
  if (pull == null) { held.far = Math.max(held.far, Math.hypot(e.clientX - held.x, e.clientY - held.y)); if (!pulls(e.clientY - held.y)) return; pull = e.clientY - A.power * TRAVEL; grip(true); try { navigator.vibrate?.(8); } catch { } }
  power((e.clientY - pull) / TRAVEL);
});
pw.addEventListener('pointerup', e => { if (held?.id !== e.pointerId) return; const h = held, shot = pull != null; drop(); if (shot) release(); else { power(0); if (h.far < 4 && performance.now() - h.t < 380 && h.x < innerWidth - 52 && !cine) pickBall(h.x, h.y); } meter(); });
for (const n of ['pointercancel', 'lostpointercapture']) pw.addEventListener(n, e => { if (held?.id !== e.pointerId) return; drop(); power(0); });
const sp = $('#spin'), spinDot = () => { sp.style.setProperty('--x', A.side); sp.style.setProperty('--y', -A.top); sp.setAttribute('aria-label', `Spin: ${Math.abs(A.side) < .1 && Math.abs(A.top) < .1 ? 'centre' : [A.top > .1 ? 'top' : A.top < -.1 ? 'bottom' : '', A.side > .1 ? 'right' : A.side < -.1 ? 'left' : ''].filter(Boolean).join(' ')}. Double tap to centre.`); };
let sd = false; const spinTo = e => { const r = sp.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width * .34), y = (e.clientY - r.top - r.height / 2) / (r.height * .34); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } if (l < .16) x = y = 0; A.side = x; A.top = -y; spinDot(); };
sp.addEventListener('pointerdown', e => { unlock(); if (phase !== 'aim' || held) return; sd = true; sp.setPointerCapture(e.pointerId); spinTo(e); }); sp.addEventListener('pointermove', e => sd && spinTo(e)); for (const n of ['pointerup', 'pointercancel']) sp.addEventListener(n, () => sd = false); sp.addEventListener('dblclick', () => { A.side = A.top = 0; spinDot(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') return void sheet($('#sheet').hidden && phase !== 'menu' && phase !== 'intro'); if (phase !== 'aim' || !$('#sheet').hidden) return; const k = e.key, f = e.shiftKey ? .001 : .012;
  if (document.activeElement === sp && /^Arrow/.test(k)) { A.side = clamp(A.side + (k === 'ArrowRight') * .2 - (k === 'ArrowLeft') * .2, -1, 1); A.top = clamp(A.top + (k === 'ArrowUp') * .2 - (k === 'ArrowDown') * .2, -1, 1); spinDot(); e.preventDefault(); return; }
  if (k === 'ArrowLeft') aimBy(-f); else if (k === 'ArrowRight') aimBy(f); else if (k === 'ArrowDown') power(A.power + .04); else if (k === 'ArrowUp') power(A.power - .04); else if ((k === ' ' || k === 'Enter') && !document.activeElement?.closest?.('#side,#sheet,#end,#talk')) release(); else return; e.preventDefault();
});
const dock = () => { const on = (phase === 'aim' || phase === 'stroke') && !cine; document.body.classList.toggle('play', phase !== 'menu' && phase !== 'intro' && phase !== 'over'); pw.classList.toggle('off', !on); sp.classList.toggle('off', !on); };

// ---------- title, settings
const seg = (id, items, cur, fn) => { const g = $(id); g.style.setProperty('--n', items.length); g.style.setProperty('--i', cur); g.innerHTML = '<span class="blob"></span>' + items.map((t, i) => `<button type="button" aria-pressed="${i === cur}" ${t.n ? `aria-label="${t.n}" title="${t.n}"` : ''}>${t.h || t}</button>`).join(''); g.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = [...g.querySelectorAll('button')].indexOf(b); g.style.setProperty('--i', i); g.querySelectorAll('button').forEach((x, k) => x.setAttribute('aria-pressed', k === i)); unlock(); play('tap'); fn(i); save(); }; };
let paused = false; const sheet = on => { $('#sheet').hidden = !on; paused = on; };
const dots = CLOTH.map(([n, c]) => ({ n, h: `<i class="dot" style="--c:${c}"></i>` }));
const level = () => { $('#lv').style.setProperty('--i', O.level); document.querySelectorAll('#lv button').forEach((b, i) => b.setAttribute('aria-pressed', i === O.level)); };
$('#lv').onclick = e => { const b = e.target.closest('button'); if (!b) return; O.level = [...document.querySelectorAll('#lv button')].indexOf(b); unlock(); play('hit', 1.2); level(); save(); }; level();
S3.paintCloth(CLOTH[O.cloth][1]); seg('#cloth', dots, O.cloth, i => { O.cloth = i; S3.paintCloth(CLOTH[i][1]); });
sound.on = O.sound; $('#snd').setAttribute('aria-checked', O.sound); $('#snd').onclick = () => { sound.on = O.sound = !O.sound; $('#snd').setAttribute('aria-checked', O.sound); unlock(); play('tap'); save(); };
seg('#tier', ['Low', 'High', 'Ultra'], S3.TIER, i => { try { localStorage.setItem('pool:tier', i); } catch { } tier = i; pr = S3.sharpness(i); renderer.setPixelRatio(pr); resize(); }); let tier = S3.TIER;
const ICONS = { first: ['First person', '<svg viewBox="0 0 24 24"><path d="M2.6 12S6 5.8 12 5.8 21.4 12 21.4 12 18 18.2 12 18.2 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.7"/></svg>'], top: ['From above', '<svg viewBox="0 0 24 24"><rect x="5.5" y="2.5" width="13" height="19" rx="2.4"/><path stroke-width="2.7" d="M8.3 5.3h.01M15.7 5.3h.01M8.3 12h.01M15.7 12h.01M8.3 18.7h.01M15.7 18.7h.01"/></svg>'], room: ['Look around', '<svg viewBox="0 0 24 24"><path d="M12 3.2 19.6 7.6v8.8L12 20.8 4.4 16.4V7.6z"/><path d="M4.6 7.7 12 12l7.4-4.3M12 12v8.6"/></svg>'] };
seg('#views', Object.values(ICONS).map(([n, h]) => ({ n, h })), Object.keys(ICONS).indexOf(view), i => { const v = Object.keys(ICONS)[i]; v === view && !(cine && cine !== 'watch') ? again(v) : setView(v); }); viewMarks();
$('#gear').onclick = () => { unlock(); play('tap'); musicRow(); sheet(true); }; $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet' || e.target.closest('.x')) sheet(false); });
$('#fresh').onclick = () => { sheet(false); $('#end').hidden = true; fade(() => title()); };
const exit = () => { if (leaving || !host) return; leaving = true; if (phase !== 'menu' && phase !== 'over' && !S.brk) host.result?.({ winner: null, you: O.frames.you, her: O.frames.her, level: LEVELS[O.level] }); save(); host.close(); }; for (const id of ['#leave', '#exit', '#quit']) { const b = $(id); b.hidden = !host; b.onclick = exit; }
$('#start').onclick = () => { host?.music?.start?.(); unlock(); play('cue', 4); $('#start').blur(); startMatch(() => newFrame('you')); };
$('#again').onclick = () => { unlock(); $('#end').hidden = true; newFrame(next); };
document.querySelectorAll('.hername').forEach(e => e.textContent = NAME);
function startMatch(go) { document.body.classList.remove('title'); setTimeout(go, still ? 0 : 420); }   // colour floods in, then the first shot
function title() { runId++; wait = []; phase = 'menu'; herShot = null; sheet(false); balls = P.rack(); her.relax(); her.hold = 1; her.play('idle_default', true); her.warp(-OX - .36, .32); her.yaw = PI / 2; $('#end').hidden = true; cine = 'menu'; target(); snap(); for (const m of [gMain, gObj, gCue, ghost]) m.visible = false; document.body.classList.add('title'); T = 0; hud(); }
const black = $('#black'), fade = fn => { black.classList.add('on'); setTimeout(() => { fn(); black.classList.remove('on'); }, still ? 0 : 650); };
// the app's background, kept behind the table
function backdrop(b) { $('#bg').dataset.s = b.s; $('#bg').style.backgroundImage = b.img ? `linear-gradient(rgba(0,0,0,.28),rgba(0,0,0,.18) 40%,rgba(0,0,0,.42)),url(${b.img})` : ''; document.body.dataset.tone = b.light ? 'light' : 'dark'; S3.setTone(b.light); meter(); }

// ---------- the way in: she's in front of you, the camera slides off, black, the table is set, titles
let introK = 0, introOn = null; const smoothFade = k => { const x = clamp((k - .2) / .52, 0, 1); return x * x * (3 - 2 * x); };   // black comes while she is still sliding out of the picture
async function enter(slide) {
  document.body.classList.remove('title'); phase = 'intro'; herShot = null; hud();
  if (slide && her.vrm && !still) {
    her.warp(0, OZ + .36); her.hold = 0; her.relax(); her.yaw = PI / 2; introK = 0; table.visible = floor.visible = false; cine = 'intro'; target(); snap(); black.classList.remove('on', 'card'); black.style.transition = 'opacity .5s';
    await new Promise(r => setTimeout(r, 900)); await new Promise(r => { introOn = { t: 0, r }; });
  }
  black.style.transition = 'none'; black.classList.add('on', 'card'); void black.offsetWidth; black.style.transition = ''; table.visible = floor.visible = true; her.hold = 1;
  await Promise.all([ready, new Promise(r => setTimeout(r, still ? 300 : slide ? 900 : 1500))]); title(); black.classList.remove('card'); setTimeout(() => black.classList.remove('on'), 350);
}

// where a sound comes from, for someone standing at the camera
const ear = (x, z) => { const d = tmp3.set(x, BED, z).sub(cam.position), l = d.length() || 1; return { pan: d.dot(tmp4.setFromMatrixColumn(cam.matrixWorld, 0)) / l * 1.5, d: l }; }, tmp3 = V(0, 0, 0), tmp4 = V(0, 0, 0);

// ---------- every frame
const q = new THREE.Quaternion(), ax = V(0, 0, 0);
function draw(dt) {
  for (const b of balls) { const o = ballMesh[b.n], on = b.s !== 2; o.m.visible = on; o.sh.visible = b.s === 0; if (!on) continue; o.m.position.set(b.x, R + b.y, b.z); o.sh.position.set(b.x, .001, b.z); const w = Math.hypot(b.wx, b.wy, b.wz); if (w > .01 && phase === 'roll') { ax.set(b.wx / w, b.wy / w, b.wz / w); q.setFromAxisAngle(ax, w * dt); o.m.quaternion.premultiply(q); } }
}
function frame(dt) {
  if (paused) dt = 0; T += dt; clock += dt;
  if (introOn) { introOn.t += dt / 1.75; introK = Math.min(1, introOn.t); $('#bg').style.backgroundPositionX = O.bg === 'pic' && appBg?.img ? '' : `${Math.round(4.6 * introK ** 3 / 2.55 * innerHeight / 2 / Math.tan(cam.fov * PI / 360) * .4)}px`; black.style.transition = 'none'; black.style.opacity = smoothFade(introK); if (introK >= 1) { $('#bg').style.backgroundPositionX = ''; black.style.opacity = ''; black.classList.add('on'); introOn.r(); introOn = null; } }
  if (phase === 'roll') { rollT += dt; let t = 0, d = 1; while (t < dt && (d = P.advance(balls, ev, clock))) t += d; for (; seenEv < ev.length; seenEv++) { const e = ev[seenEv]; play(e.k, e.v, e.k === 'pot' ? ear(P.POCKETS[e.p].x, P.POCKETS[e.p].z) : ear(e.x, e.z)); if (e.k === 'pot') hud(); } if (!d && rollT > .5) rolled(); }
  talk.tick(dt); her.lips = host?.mouth?.() || null;
  // a quiet moment: she shares a thought, and leaves more room each time you don't answer (mind.js)
  if (phase === 'aim' && !paused && talk.quiet > 11 && !quietAsk) { quietAsk = true; const free = () => { quietAsk = false; }; if (!talk.wants({ calm: true })) setTimeout(free, 1500); else talk.remark(`${situation()} It is a relaxed, quiet moment between shots.`, { calm: true }).finally(() => setTimeout(free, 4000)); }
  if (cine === 'end') shotT += dt; herTick(dt); for (const w of [...wait]) if ((w.t -= dt) <= 0) { wait.splice(wait.indexOf(w), 1); if (w.id === runId) w.fn(); }
  // she watches the ball that matters, or you
  const c = cueBall(); // Her eyes and head are on the game. When she talks to you, or listens, she turns to you; while you aim she glances over now and then.
  toYou = her.lips || talk.reading || host?.mic?.() ? .8 : toYou - dt; her.toYou = toYou > 0;
  if (her.toYou || phase === 'over' || phase === 'menu' || (phase === 'aim' && T % 9 < 1.7)) her.gazeTo.copy(cam.position); else if (c.s === 2) her.gazeTo.set(0, BED, 0); else her.gazeTo.set(c.x, BED, c.z);
  her.look = phase === 'intro' ? tmp.set(her.root.position.x + 9, 0, her.root.position.z) : phase === 'over' ? tmp.set(her.root.position.x + Math.sin(her.yaw), 0, her.root.position.z + Math.cos(her.yaw)) : phase === 'menu' ? cam.position : tmp.set(0, 0, clamp(her.root.position.z, -.3, .3));
  glide(dt); markT += dt; mark.visible = markT < .55; if (mark.visible) { const k = markT / .55; mark.scale.setScalar(R * (1.2 + 1.5 * (1 - (1 - k) ** 3))); mark.material.opacity = .85 * (1 - k); } try { her.update(dt || 1e-4); } catch (e) { if (!herBad) console.warn('her', e); herBad = true; } guide(); cuePose(dt); draw(dt); dock();
  free(dt); if (!placing) target(); moveCam(dt); if (shake > .01) { shake *= Math.exp(-dt * 9); cam.position.y += Math.sin(T * 70) * .012 * shake; cam.rotateZ(Math.sin(T * 53) * .004 * shake); }
  scene.environmentIntensity = .5 - .38 * clamp((cam.position.y - 1.9) / 1.5, 0, 1);
  if ((noteT -= dt) <= 0) $('#note').classList.remove('on');
  S3.render(her.root, cam, dt);
}
let quietAsk = false, toYou = 0; const tmp = V(0, 0, 0), tmp2 = V(0, 0, 0);
function resize() { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); } addEventListener('resize', resize); resize();

// ---------- start
Object.assign(orbit, home()); Object.assign(seenO, orbit); target(); snap(); hud(); power(0); spinDot();
const ready = (async () => {
  try {
    const src = S3.TRIES > 1 ? null : await host?.model?.(), tools = window.__poolTools || null, sample = host?.sample || 'shibu.glb';
    try { await her.load(src || sample, tools, host?.wear?.(), src || host?.id?.() === 'shibu' ? host?.body?.() : null, host?.tail); } catch (e) { if (!src) throw e; console.warn('her model did not load, using the sample', e); await her.load(sample, tools); }
    await her.loadMoves(host?.moves || 'clips/moves.json'); await her.loadTakes((host?.moves || 'clips/moves.json').replace('moves.json', 'takes.json')); await her.loadClips(host?.clips || 'clips/', ['idle_default']); her.loadClips(host?.clips || 'clips/', ['hiphop', 'defeated']);
  } catch (e) { console.warn('character did not load', e); }
  setTimeout(S3.settled, 12000);
})();
// always black, unless you have a picture of your own in the app and choose it here
const appBg = host?.bg?.(), BG = ['black', 'pic'], showBg = () => backdrop(O.bg === 'pic' && appBg?.img ? { ...appBg, light: false } : BLACK); $('#rbg').hidden = !appBg?.img;
showBg(); const side = () => $('#side').classList.toggle('row', O.row); side();
const MET = ['cue', 'ticks', 'bow']; seg('#met', ['Cue', 'Ticks', 'Bow'], Math.max(0, MET.indexOf(O.meter)), i => { O.meter = MET[i]; meter(); });
seg('#bgs', ['Black', 'My picture'], Math.max(0, BG.indexOf(O.bg)), i => { O.bg = BG[i]; showBg(); });
const toggle = (id, on, fn) => { const b = $(id); b.setAttribute('aria-checked', on); b.onclick = () => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', v); unlock(); play('tap'); fn(v); save(); }; };
$('#rvoice').hidden = !host?.app?.(); toggle('#voice', O.voice, v => { O.voice = talk.voice = v; });
const musicRow = () => { $('#rmusic').hidden = !host?.music?.has(); if (host?.music) $('#music').setAttribute('aria-checked', host.music.on()); }; toggle('#music', true, v => host?.music?.set(v)); musicRow();
// ---------- talking to her: one small button that opens into a slim line, for text or voice
{
  const box = $('#talk'), inp = $('#say'), mic = $('#mic'), openT = v => { box.classList.toggle('open', v); $('#tb').setAttribute('aria-expanded', v); inp.tabIndex = mic.tabIndex = $('#shut').tabIndex = v ? 0 : -1; if (!v) { inp.blur(); inp.value = ''; box.classList.remove('has'); if (host?.mic?.()) host.app()?.mic(); } };
  box.hidden = !host?.app?.(); $('#tb').onclick = () => { unlock(); play('tap'); openT(true); }; $('#shut').onclick = () => openT(false);
  const sendIt = () => { const t = inp.value.trim(); if (!t) return; inp.value = ''; box.classList.remove('has'); openT(false); mine(t); talk.send(t); };
  let mineT = 0; const mine = t => { $('#you').textContent = t; $('#you').classList.add('on'); clearTimeout(mineT); mineT = setTimeout(() => $('#you').classList.remove('on'), 2600 + t.length * 30); };
  inp.oninput = () => box.classList.toggle('has', !!inp.value.trim()); inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); sendIt(); } if (e.key === 'Escape') openT(false); };
  mic.onclick = () => { unlock(); if (inp.value.trim()) return sendIt(); talk.touch(); host.app()?.mic(); };
  let live = false, heard = '', note = ''; if (host?.app) setInterval(() => {
    const now = host.mic(), h = now ? host.heard() : ''; if (h && !/^(Listening|Tap )/.test(h)) heard = h; box.classList.toggle('live', now); if (now) { talk.touch(); inp.placeholder = heard || 'Listening…'; if (!live) { heard = ''; inp.blur(); } }
    else if (live) { inp.placeholder = `Say something to ${NAME}`; if (heard) { mine(heard); setTimeout(() => openT(false), 250); } heard = ''; } live = now;
    const n = host.notice(); if (n && n !== note && !/^Got it/.test(n)) small(n); note = n;
    const kb = host.keyboard(); box.style.setProperty('--kb', kb + 'px'); if (kb && document.activeElement === inp) try { parent.scrollTo(0, 0); } catch { }
  }, 160); inp.placeholder = `Say something to ${NAME}`; openT(false);
  let st = 0; const small = t => { $('#small').textContent = t; $('#small').classList.add('on'); clearTimeout(st); st = setTimeout(() => $('#small').classList.remove('on'), 4200); };
}
seg('#vw', ['Upright', 'Flat'], O.row ? 1 : 0, i => { O.row = !!i; side(); });
black.classList.add('on'); ready.then(() => enter(!host));

// keep it smooth: lower the sharpness a little on phones that can't keep up
let last = 0, slow = 0, n = 0, pr = S3.sharpness(S3.TIER);
let loading = true; ready.then(() => loading = false);
const loop = t => { if (loading) { last = t; return; }   // behind the black: leave the phone free to load her
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; frame(dt); if (T > 2) { slow += dt; if (++n === 50) { const low = [.9, 1.5, 2][tier]; if (slow / n > .026 && pr > low) { pr = Math.max(low, pr * .88); renderer.setPixelRatio(pr); resize(); } n = slow = 0; } } };
window.__pool = { P, A, O, her, cam, scene, renderer, frame, shoot, begin, newFrame, setView, setCine, power, release, ready, get balls() { return balls; }, set balls(b) { balls = b; }, get S() { return S; }, get phase() { return phase; }, get cine() { return cine; } };
if (location.hash !== '#still') renderer.setAnimationLoop(loop);
addEventListener('visibilitychange', () => { last = 0; if (document.hidden && phase === 'aim') store(); });

// if the phone takes the graphics away, start over in the lighter version instead of showing a frozen table
$('#c').addEventListener('webglcontextlost', e => { e.preventDefault(); renderer.setAnimationLoop(null); if (phase === 'aim') store(); try { sessionStorage.setItem('pool:boot', S3.TRIES + 1); } catch { } removeEventListener('pagehide', S3.settled); if (S3.TRIES < 3) location.reload(); });
