// Dance Floor: a rhythm game with her. Notes slide down a glowing four-lane highway toward the pads; hit them on the
// beat while she dances under party lights and a camera crew films her from preset angles.
// The songs are our own, played live by a small synthesizer, so every note on the highway is a real note of the music
// (the riff, the hook, the arpeggio): miss one and that part drops out, like Guitar Hero.
// Perfect streaks fill the glow meter; when it's full you get Fever (double points, rainbow lights, glitter, her spin).
import { tr, keepName } from './i18n.js';   // canvas text (judgements, Fever, her photo) in your language
import * as THREE from 'three';

// ---------- music theory helpers
const NOTE = n => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(n); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const QUAL = { '': [0, 4, 7], m: [0, 3, 7], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 7: [0, 4, 7, 10], m9: [0, 3, 7, 10, 14], 9: [0, 4, 7, 10, 14], sus4: [0, 5, 7], add9: [0, 4, 7, 14] };
function chord(sym) {
  const m = /^([A-G][#b]?)(.*)$/.exec(sym), root = NOTE(m[1] + '3'), ints = QUAL[m[2]] || QUAL[''];
  const voice = ints.map(i => { let n = root + i; while (n < 55) n += 12; while (n >= 70) n -= 12; return n; }).sort((a, b) => a - b);
  let bass = root - 12; if (bass > 44) bass -= 12;
  return { root, bass, voice, tones: ints.slice(0, 4).map(i => root + 12 + i) };
}
const phrase = s => s.split(',').map(x => x.trim()).filter(Boolean).map(x => { const [st, n, l] = x.split(/\s+/); return { s: +st, n: NOTE(n), l: +l }; });

// ---------- the songs (originals)
const SONGS = [
  { id: 'glitter', title: 'Glitter Rush', vibe: 'Nu-disco', bpm: 118, color: '#ff5fae', pal: ['#ff5fae', '#8a6bff', '#3fd0ff', '#ffb23d'],
    prog: { A: ['Am7', 'Fmaj7', 'C', 'G'], B: ['Dm7', 'Em7', 'Fmaj7', 'G'] },
    lines: {
      riff: '0 A4 2,3 C5 1,4 E5 2,7 A4 1,8 G5 2,10 E5 2,12 D5 2,14 E5 2,16 F4 2,19 A4 1,20 C5 2,23 F4 1,24 E5 2,26 C5 2,28 A4 4,32 E4 2,35 G4 1,36 C5 2,39 E4 1,40 D5 2,42 C5 2,44 G4 2,46 C5 2,48 D5 2,51 B4 1,52 G4 2,55 B4 1,56 D5 4,60 G5 4',
      hook: '0 E5 2,2 E5 2,4 G5 2,6 E5 2,8 D5 2,10 C5 2,12 D5 4,16 C5 2,18 C5 2,20 D5 2,22 C5 2,24 A4 6,30 G4 2,32 E5 2,34 E5 2,36 G5 2,38 A5 2,40 G5 2,42 E5 2,44 D5 4,48 D5 2,50 E5 2,52 D5 2,54 B4 2,56 G4 8',
      hook2: '0 E5 2,2 E5 2,4 G5 2,6 E5 2,8 D5 2,10 C5 2,12 D5 4,16 C5 2,18 C5 2,20 D5 2,22 C5 2,24 A4 6,30 G4 2,32 E5 2,34 E5 2,36 G5 2,38 A5 2,40 G5 2,42 E5 2,44 D5 4,48 B4 2,50 D5 2,52 G5 4,56 A5 8',
      soar: '0 F5 8,8 E5 4,12 D5 4,16 E5 8,24 G5 8,32 A5 6,38 G5 2,40 F5 4,44 E5 4,48 D5 16',
    },
    sections: [
      { n: 'intro', bars: 4, prog: 'A', drums: 'intro', keys: 'pad', filter: [350, 18000], riser: 1, dance: 'rumba' },
      { n: 'verse', bars: 8, prog: 'A', drums: 'four', bass: 'octave', keys: 'stab', line: { inst: 'pluck', ph: ['riff', 'riff'] }, dance: 'hiphop', crash: 1 },
      { n: 'build', bars: 4, prog: 'B', drums: 'build', bass: 'pulse8', keys: 'pad', arp: 'chart', riser: 1, dance: 'arms_hiphop' },
      { n: 'chorus', bars: 8, prog: 'A', drums: 'full', bass: 'octave', keys: 'stab', line: { inst: 'lead', ph: ['hook', 'hook2'] }, dance: 'northern_soul', crash: 1, impact: 1 },
      { n: 'break', bars: 4, prog: 'B', drums: 'break', bass: 'sub', keys: 'pad', line: { inst: 'lead', ph: ['soar'] }, dance: 'rumba', crash: 1 },
      { n: 'build', bars: 4, prog: 'B', drums: 'build', bass: 'pulse8', keys: 'pad', arp: 'chart', riser: 1, dance: 'arms_hiphop' },
      { n: 'chorus', bars: 8, prog: 'A', drums: 'full', bass: 'octave', keys: 'stab', arp: 'bg', line: { inst: 'lead', ph: ['hook', 'hook2'] }, dance: 'northern_soul', crash: 1, impact: 1 },
      { n: 'outro', bars: 4, prog: 'A', drums: 'outro', bass: 'octave', keys: 'pad', filter: [18000, 600], dance: 'rumba', crash: 1, end: 1 },
    ] },
  { id: 'velvet', title: 'Velvet Groove', vibe: 'Funk', bpm: 104, color: '#ffb23d', pal: ['#ffb23d', '#ff5f6d', '#b46bff', '#3fd0ff'],
    prog: { A: ['Dm7', 'G7', 'Dm7', 'G7'], B: ['Bbmaj7', 'C', 'Am7', 'Dm7'] },
    lines: {
      riff: '0 D5 1,2 F5 2,4 D5 1,6 A4 2,10 C5 1,11 D5 3,16 B4 2,19 D5 1,20 F5 2,24 E5 2,26 D5 2,28 B4 4,32 D5 1,34 F5 2,36 D5 1,38 A4 2,42 C5 1,43 D5 3,48 B4 2,50 D5 2,52 G5 3,56 F5 2,58 E5 2,60 D5 2,62 C5 2',
      hook: '0 D5 3,3 F5 3,6 A5 2,8 G5 2,10 F5 2,12 D5 4,16 E5 3,19 G5 3,22 C6 2,24 A5 2,26 G5 2,28 E5 4,32 C5 2,34 E5 2,36 A5 4,40 G5 2,42 E5 2,44 C5 2,46 E5 2,48 F5 2,50 E5 2,52 D5 8,60 A4 2,62 C5 2',
      hook2: '0 D5 3,3 F5 3,6 A5 2,8 G5 2,10 F5 2,12 D5 4,16 E5 3,19 G5 3,22 C6 2,24 A5 2,26 G5 2,28 E5 4,32 C5 2,34 E5 2,36 A5 4,40 G5 2,42 E5 2,44 C5 2,46 E5 2,48 F5 2,50 G5 2,52 A5 4,56 D6 8',
      soar: '0 A5 8,8 G5 4,12 F5 4,16 G5 12,28 F5 2,30 E5 2,32 D5 8,40 F5 4,44 A5 4,48 B5 16',
    },
    sections: [
      { n: 'intro', bars: 4, prog: 'A', drums: 'funkintro', bass: 'funk', keys: 'clav', filter: [400, 18000], riser: 1, dance: 'rumba' },
      { n: 'verse', bars: 8, prog: 'A', drums: 'funk', bass: 'funk', keys: 'clav', line: { inst: 'pluck', ph: ['riff', 'riff'] }, dance: 'hiphop', crash: 1 },
      { n: 'chorus', bars: 8, prog: 'B', drums: 'funkfull', bass: 'funk', keys: 'stab', line: { inst: 'brass', ph: ['hook', 'hook2'] }, dance: 'arms_hiphop', crash: 1, impact: 1 },
      { n: 'break', bars: 4, prog: 'A', drums: 'break', bass: 'sub', keys: 'pad', line: { inst: 'lead', ph: ['soar'] }, dance: 'rumba', crash: 1 },
      { n: 'verse', bars: 4, prog: 'A', drums: 'funk', bass: 'funk', keys: 'clav', arp: 'chart', dance: 'hiphop', riser: 1 },
      { n: 'chorus', bars: 8, prog: 'B', drums: 'funkfull', bass: 'funk', keys: 'stab', line: { inst: 'brass', ph: ['hook', 'hook2'] }, dance: 'northern_soul', crash: 1, impact: 1 },
      { n: 'outro', bars: 4, prog: 'A', drums: 'funkout', bass: 'funk', keys: 'clav', filter: [18000, 700], dance: 'rumba', crash: 1, end: 1 },
    ] },
  { id: 'starlight', title: 'Starlight Run', vibe: 'Synth-pop', bpm: 126, color: '#3fd0ff', pal: ['#3fd0ff', '#8a6bff', '#ff5fae', '#2fd38a'],
    prog: { A: ['Em', 'C', 'G', 'D'], B: ['Am', 'C', 'Em', 'D'] },
    lines: {
      riff: '0 B4 2,2 E5 2,4 G5 2,6 E5 2,8 B5 2,10 G5 2,12 E5 2,14 G5 2,16 C5 2,18 E5 2,20 G5 2,22 E5 2,24 C6 2,26 G5 2,28 E5 2,30 G5 2,32 B4 2,34 D5 2,36 G5 2,38 D5 2,40 B5 2,42 G5 2,44 D5 2,46 G5 2,48 A4 2,50 D5 2,52 F#5 2,54 D5 2,56 A5 4,60 F#5 4',
      hook: '0 G5 3,3 F#5 3,6 E5 2,8 B4 4,12 E5 2,14 F#5 2,16 G5 3,19 A5 3,22 G5 2,24 E5 6,30 D5 2,32 D5 3,35 E5 3,38 G5 2,40 B5 4,44 A5 2,46 G5 2,48 F#5 4,52 E5 2,54 D5 2,56 E5 8',
      hook2: '0 G5 3,3 F#5 3,6 E5 2,8 B4 4,12 E5 2,14 F#5 2,16 G5 3,19 A5 3,22 G5 2,24 E5 6,30 D5 2,32 D5 3,35 E5 3,38 G5 2,40 B5 4,44 A5 2,46 G5 2,48 F#5 2,50 G5 2,52 A5 4,56 B5 8',
      soar: '0 C6 8,8 B5 4,12 A5 4,16 G5 8,24 E5 8,32 B5 6,38 A5 2,40 G5 4,44 E5 4,48 F#5 16',
    },
    sections: [
      { n: 'intro', bars: 4, prog: 'A', drums: 'intro', bass: 'nrg', keys: 'pad', filter: [300, 18000], riser: 1, dance: 'rumba' },
      { n: 'verse', bars: 8, prog: 'A', drums: 'four', bass: 'nrg', keys: 'pad', line: { inst: 'pluck', ph: ['riff', 'riff'] }, dance: 'hiphop', crash: 1 },
      { n: 'build', bars: 4, prog: 'B', drums: 'build', bass: 'pulse8', keys: 'pad', arp: 'chart', riser: 1, dance: 'arms_hiphop' },
      { n: 'chorus', bars: 8, prog: 'A', drums: 'full', bass: 'nrg', keys: 'stab', line: { inst: 'lead', ph: ['hook', 'hook2'] }, dance: 'northern_soul', crash: 1, impact: 1 },
      { n: 'break', bars: 4, prog: 'B', drums: 'break', bass: 'sub', keys: 'pad', line: { inst: 'lead', ph: ['soar'] }, dance: 'rumba', crash: 1 },
      { n: 'build', bars: 4, prog: 'B', drums: 'build', bass: 'pulse8', keys: 'pad', arp: 'chart', riser: 1, dance: 'arms_hiphop' },
      { n: 'chorus', bars: 8, prog: 'A', drums: 'full', bass: 'nrg', keys: 'stab', arp: 'bg', line: { inst: 'lead', ph: ['hook', 'hook2'] }, dance: 'northern_soul', crash: 1, impact: 1 },
      { n: 'outro', bars: 4, prog: 'A', drums: 'outro', bass: 'nrg', keys: 'pad', filter: [18000, 600], dance: 'rumba', crash: 1, end: 1 },
    ] },
];
keepName(...SONGS.map(s => s.title));   // song titles are names: never translated


// ---------- patterns (16 steps per bar)
const BASS = {
  octave: [[0, 0, 2], [2, 12, 2], [4, 0, 2], [6, 12, 2], [8, 0, 2], [10, 12, 2], [12, 0, 2], [14, 12, 2]],
  funk: [[0, 0, 3], [3, 12, 1], [6, 0, 2], [8, 7, 1], [10, 10, 2], [12, 12, 1], [14, 0, 2]],
  nrg: [...Array(16)].map((_, s) => [s, s % 2 ? 12 : 0, 1]),
  pulse8: [...Array(8)].map((_, i) => [i * 2, 0, 1]),
  sub: [[0, 0, 16]],
};
const KEYS = { stab: [[0, 2], [6, 2], [10, 1], [12, 2]], clav: [[2, 1], [5, 1], [7, 1], [10, 1], [13, 1], [15, 1]], pad: [[0, 16]] };
const ARP = [0, 1, 2, 3, 2, 1, 2, 3, 0, 1, 2, 3, 3, 2, 1, 2];
function drumBar(kind, b, n) {   // → [step, instrument, velocity]
  const E = [], add = (s, i, v = 1) => E.push([s, i, v]), last = b === n - 1;
  const four = () => { for (const s of [0, 4, 8, 12]) add(s, 'kick'); };
  const hats = (v = 0.55) => { for (let s = 0; s < 16; s++) if (s % 2) add(s, 'chat', s % 4 === 3 ? v : v * 0.6); for (const s of [2, 6, 10, 14]) add(s, 'ohat', 0.8); };
  if (kind === 'intro') { if (b >= n / 2) four(); else { add(0, 'kick'); add(8, 'kick'); } for (let s = 2; s < 16; s += 4) add(s, 'ohat', 0.5 + 0.12 * b); if (last) add(12, 'clap', 0.7); }
  if (kind === 'four') { four(); add(4, 'clap'); add(12, 'clap'); hats(); }
  if (kind === 'full') { four(); add(4, 'clap'); add(12, 'clap'); hats(0.7); if (b % 4 === 3) { add(14, 'clap', 0.5); add(15, 'clap', 0.7); } }
  if (kind === 'build') {
    const q = b / n;
    if (q < 0.5) { four(); add(4, 'clap', 0.8); add(12, 'clap', 0.8); for (let s = 2; s < 16; s += 4) add(s, 'ohat', 0.6); }
    else if (!last) { four(); for (let s = 0; s < 16; s += 2) add(s, 'snare', 0.45 + 0.03 * s); }
    else for (let s = 0; s < 12; s++) add(s, 'snare', 0.5 + 0.04 * s);   // roll, then one beat of silence before the drop
  }
  if (kind === 'break') { if (b === n - 1) for (let s = 8; s < 16; s += 2) add(s, 'snare', 0.3 + 0.05 * s); add(12, 'clap', 0.45); for (let s = 2; s < 16; s += 4) add(s, 'chat', 0.35); }
  if (kind === 'outro') { if (b < n - 1) { four(); add(4, 'clap', 0.8); add(12, 'clap', 0.8); if (b < n - 2) hats(0.5); } else add(0, 'kick'); }
  const funk = (full) => { const ks = b % 2 ? [0, 6, 10] : [0, 3, 10, 14]; for (const s of ks) add(s, 'kick'); add(4, 'clap'); add(12, 'clap'); if (full) add(15, 'clap', 0.35);
    for (let s = 0; s < 16; s++) add(s, 'chat', s % 4 === 2 ? 0.75 : s % 2 ? 0.3 : 0.5); add(14, 'ohat', 0.7); };
  if (kind === 'funk') funk(false);
  if (kind === 'funkfull') funk(true);
  if (kind === 'funkintro') { if (b >= n / 2) funk(false); else for (let s = 0; s < 16; s += 2) add(s, 'chat', 0.5); }
  if (kind === 'funkout') { if (b < n - 1) funk(false); else add(0, 'kick'); }
  return E;
}

// ---------- the score: every sound, and the chart for each difficulty, laid out in seconds
const DIFF = {
  easy: { keep: (n) => n.s % 4 === 0 || n.l >= 6, gap: 0.42, hold: 6, lead: 1.85, arp: 8 },
  normal: { keep: (n) => n.s % 2 === 0 || n.l >= 2, gap: 0.21, hold: 4, lead: 1.5, arp: 4 },
  hard: { keep: () => true, gap: 0.1, hold: 4, lead: 1.2, arp: 2, doubles: true },
};
function buildSong(song, diff) {
  const st = 60 / song.bpm / 4, bar = st * 16, ev = [], chartSrc = [], secs = [];
  let b0 = 0;
  for (const sec of song.sections) {
    const t0 = b0 * bar; secs.push({ ...sec, t0, t1: t0 + sec.bars * bar, b0 });
    const progs = song.prog[sec.prog];
    if (sec.filter) ev.push({ t: t0, k: 'filter', a: sec.filter, d: sec.bars * bar });
    if (sec.riser) ev.push({ t: t0, k: 'riser', d: sec.bars * bar });
    if (sec.crash) ev.push({ t: t0, k: 'crash' });
    if (sec.impact) ev.push({ t: t0, k: 'impact' });
    for (let b = 0; b < sec.bars; b++) {
      const tb = t0 + b * bar, C = chord(progs[b % progs.length]);
      for (const [s, i, v] of drumBar(sec.drums, b, sec.bars)) ev.push({ t: tb + s * st, k: i, v });
      if (sec.bass) for (const [s, iv, l] of BASS[sec.bass]) ev.push({ t: tb + s * st, k: 'bass', n: C.bass + iv, d: l * st * 0.92, v: sec.bass === 'nrg' && s % 2 ? 0.75 : 1 });
      if (sec.keys) for (const [s, l] of KEYS[sec.keys]) ev.push({ t: tb + s * st, k: sec.keys, ns: C.voice, d: l * st });
      if (sec.arp) for (let s = 0; s < 16; s++) {
        const n = { s: b * 16 + s, n: C.tones[ARP[s] % C.tones.length] + 12, l: 1 }, t = tb + s * st;
        if (sec.arp === 'chart') chartSrc.push({ t, sec: secs.length - 1, step: b * 16 + s, p: n.n, l: 1, arp: true, ph: Math.floor(b / 4) });
        ev.push({ t, k: 'arp', n: n.n, d: st * 0.9, line: sec.arp === 'chart' });
      }
    }
    if (sec.line) sec.line.ph.forEach((name, pi) => {
      for (const n of phrase(song.lines[name])) {
        const t = t0 + (pi * 64 + n.s) * st; if (t >= t0 + sec.bars * bar) continue;
        ev.push({ t, k: sec.line.inst, n: n.n, d: n.l * st * 0.95, line: true });
        chartSrc.push({ t, sec: secs.length - 1, step: n.s, p: n.n, l: n.l, ph: pi, chorus: sec.n === 'chorus' });
      }
    });
    if (sec.end) { const te = t0 + sec.bars * bar; const C = chord(progs[0]); ev.push({ t: te - bar + 0.0001, k: 'final', ns: C.voice, bass: C.bass, d: bar * 1.5 }); }
    b0 += sec.bars;
  }
  ev.sort((a, b) => a.t - b.t);
  // chart: thin for the difficulty, keep a playable gap, then lanes follow the melody's shape
  const D = DIFF[diff], notes = [];
  let last = -9;
  for (const c of chartSrc) {
    if (c.arp ? c.step % D.arp !== 0 : !D.keep({ s: c.step, l: c.l })) continue;
    if (c.t - last < D.gap - 1e-4) continue;
    notes.push({ ...c }); last = c.t;
  }
  // lanes per phrase: where the note sits in the phrase's range, nudged so a pitch change is always a lane change
  const groups = {}; notes.forEach(n => (groups[n.sec + ':' + n.ph] ||= []).push(n));
  for (const g of Object.values(groups)) {
    const lo = Math.min(...g.map(n => n.p)), hi = Math.max(...g.map(n => n.p)), span = Math.max(1, hi - lo);
    let prev = null;
    for (const n of g) {
      let lane = Math.round((n.p - lo) / span * 3);
      if (prev) { const d = n.p - prev.p; if (d > 0 && lane <= prev.lane) lane = Math.min(3, prev.lane + 1); if (d < 0 && lane >= prev.lane) lane = Math.max(0, prev.lane - 1); if (d === 0) lane = prev.lane; }
      n.lane = lane; prev = n;
    }
  }
  // holds: long notes keep going (tail ends a little before the next note)
  notes.forEach((n, i) => {
    const nx = notes[i + 1]; n.len = 0;
    if (!n.arp && n.l >= D.hold) n.len = Math.max(0, Math.min(n.l * st * 0.85, (nx ? nx.t - n.t : 9) - st * 1.5));
    if (n.len < st * 2) n.len = 0;
  });
  // hard: a second note on chorus downbeats
  if (D.doubles) for (const n of [...notes]) if (n.chorus && n.step % 16 === 0 && !n.len) notes.push({ ...n, lane: n.lane >= 2 ? n.lane - 2 : n.lane + 2, twin: true });
  notes.sort((a, b) => a.t - b.t || a.lane - b.lane);
  notes.forEach((n, i) => { n.id = i; n.hit = null; });
  const dur = b0 * bar;
  return { st, bar, ev, notes, secs, dur, lead: D.lead };
}

// ---------- the synthesizer
class Synth {
  constructor(ctx) {
    const c = this.ctx = ctx;
    this.out = c.createGain(); this.out.gain.value = 0.0001;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 3.5; comp.attack.value = 0.004; comp.release.value = 0.2;
    this.out.connect(comp); comp.connect(c.destination);
    this.filt = c.createBiquadFilter(); this.filt.type = 'lowpass'; this.filt.frequency.value = 18000; this.filt.Q.value = 0.9; this.filt.connect(this.out);
    this.drums = c.createGain(); this.drums.gain.value = 0.95; this.drums.connect(this.filt);
    this.duck = c.createGain(); this.duck.connect(this.filt);
    this.music = c.createGain(); this.music.gain.value = 0.9; this.music.connect(this.duck);
    this.line = c.createGain(); this.line.gain.value = 1; this.line.connect(this.duck);
    // room: a soft generated reverb, and a dotted-eighth echo for the synths
    const sr = c.sampleRate, len = Math.floor(sr * 2.3), ir = c.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2) * (i < sr * 0.01 ? i / (sr * 0.01) : 1); }
    this.rev = c.createGain(); const conv = c.createConvolver(); conv.buffer = ir; const rout = c.createGain(); rout.gain.value = 0.32; this.rev.connect(conv).connect(rout).connect(this.filt);
    this.dly = c.createGain(); const dl = c.createDelay(2); const fb = c.createGain(); fb.gain.value = 0.3; const dlp = c.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2800; const dout = c.createGain(); dout.gain.value = 0.22;
    this.dly.connect(dl); dl.connect(dlp); dlp.connect(fb); fb.connect(dl); dlp.connect(dout); dout.connect(this.duck); this.delayNode = dl;
    const nb = c.createBuffer(1, sr * 2, sr), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; this.noise = nb;
  }
  setTempo(bpm) { this.delayNode.delayTime.value = 60 / bpm * 0.75; }
  fadeIn(t) { const g = this.out.gain; g.setValueAtTime(0.0001, t); g.exponentialRampToValueAtTime(0.8, t + 0.05); }
  fadeOut(sec = 0.4) { const g = this.out.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + sec); }
  kill() { try { this.out.disconnect(); } catch { } }
  _env(g, t, a, peak, dec, sus, end, rel) { const p = g.gain; p.setValueAtTime(0, t); p.linearRampToValueAtTime(peak, t + a); p.setTargetAtTime(peak * sus, t + a, dec); p.setValueAtTime(peak * sus, Math.max(t + a, end)); p.setTargetAtTime(0, Math.max(t + a, end), rel); }
  _osc(type, f, t, end, dest, det = 0) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(dest); o.start(t); o.stop(end); return o; }
  _noise(t, dur, dest) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.connect(dest); s.start(t, Math.random() * 1.5, dur); return s; }
  hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  play(e, t) {
    const c = this.ctx, k = e.k, v = e.v ?? 1;
    if (k === 'kick') {
      const g = c.createGain(); g.connect(this.drums); const o = this._osc('sine', 150, t, t + 0.5, g);
      o.frequency.setValueAtTime(155, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.1);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.0 * v, t + 0.002); g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      const cg = c.createGain(), hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500; cg.gain.setValueAtTime(0.25 * v, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.012); this._noise(t, 0.02, hp); hp.connect(cg).connect(this.drums);
      const d = this.duck.gain; d.cancelScheduledValues(t); d.setValueAtTime(0.5, t); d.setTargetAtTime(1, t + 0.02, 0.09);   // the music breathes with the kick
    } else if (k === 'clap' || k === 'snare') {
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = k === 'clap' ? 1300 : 1900; bp.Q.value = 0.8;
      const g = c.createGain(); bp.connect(g); g.connect(this.drums); const send = c.createGain(); send.gain.value = k === 'clap' ? 0.5 : 0.25; g.connect(send).connect(this.rev);
      const vol = (k === 'clap' ? 0.55 : 0.38) * v; g.gain.setValueAtTime(0, t);
      if (k === 'clap') for (let i = 0; i < 3; i++) { g.gain.setValueAtTime(vol, t + i * 0.011); g.gain.setTargetAtTime(vol * 0.2, t + i * 0.011 + 0.001, 0.003); }
      else g.gain.setValueAtTime(vol, t);
      g.gain.setTargetAtTime(0, t + (k === 'clap' ? 0.035 : 0.005), k === 'clap' ? 0.06 : 0.045);
      this._noise(t, 0.35, bp);
      if (k === 'snare') { const tg = c.createGain(); tg.gain.setValueAtTime(0.25 * v, t); tg.gain.exponentialRampToValueAtTime(0.001, t + 0.09); this._osc('triangle', 190, t, t + 0.1, tg); tg.connect(this.drums); }
    } else if (k === 'chat' || k === 'ohat') {
      const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = k === 'chat' ? 8000 : 7000; const g = c.createGain(); hp.connect(g).connect(this.drums);
      const dec = k === 'chat' ? 0.035 : 0.2; g.gain.setValueAtTime((k === 'chat' ? 0.16 : 0.12) * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dec); this._noise(t, dec + 0.02, hp);
    } else if (k === 'crash') {
      const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 4500; const g = c.createGain(); hp.connect(g); g.connect(this.drums); const s = c.createGain(); s.gain.value = 0.4; g.connect(s).connect(this.rev);
      g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.8); this._noise(t, 1.9, hp);
    } else if (k === 'impact') {
      const g = c.createGain(); g.connect(this.drums); const o = this._osc('sine', 70, t, t + 1.2, g); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.8);
      g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
    } else if (k === 'riser') {
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(350, t); bp.frequency.exponentialRampToValueAtTime(7000, t + e.d);
      const g = c.createGain(); bp.connect(g); g.connect(this.filt); const s = c.createGain(); s.gain.value = 0.3; g.connect(s).connect(this.rev);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + e.d * 0.97); g.gain.linearRampToValueAtTime(0, t + e.d);
      const src = c.createBufferSource(); src.buffer = this.noise; src.loop = true; src.connect(bp); src.start(t); src.stop(t + e.d);
    } else if (k === 'filter') {
      const f = this.filt.frequency; f.cancelScheduledValues(t); f.setValueAtTime(e.a[0], t); f.exponentialRampToValueAtTime(e.a[1], t + e.d);
    } else if (k === 'bass') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 5; const g = c.createGain(); lp.connect(g); g.connect(this.music);
      const f = this.hz(e.n), end = t + e.d;
      lp.frequency.setValueAtTime(260, t); lp.frequency.linearRampToValueAtTime(1300 * v, t + 0.008); lp.frequency.setTargetAtTime(320, t + 0.01, 0.07);
      this._env(g, t, 0.004, 0.3 * v, 0.12, 0.75, end, 0.025);
      this._osc('sawtooth', f, t, end + 0.2, lp); this._osc('sawtooth', f, t, end + 0.2, lp, 7);
      const sg = c.createGain(); sg.gain.value = 0.9; sg.connect(g); this._osc('sine', f, t, end + 0.2, sg);
    } else if (k === 'stab' || k === 'clav' || k === 'final') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = k === 'clav' ? 6 : 1.5; const g = c.createGain(); lp.connect(g); g.connect(this.music);
      const send = c.createGain(); send.gain.value = 0.35; g.connect(send).connect(this.rev);
      const end = t + e.d;
      if (k === 'clav') { lp.frequency.setValueAtTime(3800, t); lp.frequency.setTargetAtTime(900, t, 0.05); this._env(g, t, 0.002, 0.11, 0.05, 0.25, end, 0.02); }
      else { lp.frequency.setValueAtTime(k === 'final' ? 5000 : 4200, t); lp.frequency.setTargetAtTime(1300, t, k === 'final' ? 0.6 : 0.12); this._env(g, t, 0.004, k === 'final' ? 0.12 : 0.09, k === 'final' ? 0.6 : 0.09, 0.4, end, k === 'final' ? 0.5 : 0.05); }
      for (const n of e.ns) { const f = this.hz(n); this._osc(k === 'clav' ? 'square' : 'sawtooth', f, t, end + 1.5, lp, -8); this._osc('sawtooth', f, t, end + 1.5, lp, 8); }
      if (k === 'final') { const bg = c.createGain(); bg.connect(this.music); this._env(bg, t, 0.004, 0.3, 0.5, 0.5, end, 0.4); this._osc('sawtooth', this.hz(e.bass), t, end + 1.5, bg); }
    } else if (k === 'pad') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.7; const g = c.createGain(); lp.connect(g); g.connect(this.music);
      const send = c.createGain(); send.gain.value = 0.6; g.connect(send).connect(this.rev); const end = t + e.d;
      this._env(g, t, 0.35, 0.05, 0.6, 0.9, end - 0.1, 0.25);
      for (const n of e.ns) { const f = this.hz(n); this._osc('sawtooth', f, t, end + 1.2, lp, -11); this._osc('sawtooth', f, t, end + 1.2, lp, 11); }
    } else if (k === 'arp') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 4; const g = c.createGain(); lp.connect(g); g.connect(e.line ? this.line : this.music);
      const d = c.createGain(); d.gain.value = 0.5; g.connect(d).connect(this.dly);
      lp.frequency.setValueAtTime(5200, t); lp.frequency.setTargetAtTime(1200, t, 0.05);
      this._env(g, t, 0.002, e.line ? 0.13 : 0.07, 0.06, 0.2, t + e.d, 0.03); this._osc('square', this.hz(e.n), t, t + e.d + 0.3, lp); this._osc('triangle', this.hz(e.n + 12), t, t + e.d + 0.3, lp);
    } else if (k === 'pluck' || k === 'lead' || k === 'brass') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; const g = c.createGain(); lp.connect(g); g.connect(this.line);
      const ds = c.createGain(); ds.gain.value = k === 'pluck' ? 0.55 : 0.4; g.connect(ds).connect(this.dly);
      const rs = c.createGain(); rs.gain.value = 0.35; g.connect(rs).connect(this.rev);
      const f = this.hz(e.n), end = t + e.d;
      if (k === 'pluck') { lp.Q.value = 3; lp.frequency.setValueAtTime(5500, t); lp.frequency.setTargetAtTime(1100, t, 0.07); this._env(g, t, 0.003, 0.17, 0.12, 0.3, end, 0.06);
        this._osc('square', f, t, end + 0.4, lp); this._osc('sawtooth', f, t, end + 0.4, lp, 9); }
      else {
        lp.Q.value = k === 'brass' ? 2 : 1; lp.frequency.setValueAtTime(k === 'brass' ? 900 : 2200, t); lp.frequency.linearRampToValueAtTime(k === 'brass' ? 3600 : 3400, t + 0.06); lp.frequency.setTargetAtTime(k === 'brass' ? 1800 : 2600, t + 0.06, 0.2);
        this._env(g, t, k === 'brass' ? 0.02 : 0.008, 0.12, 0.2, 0.75, end, 0.07);
        const o1 = this._osc('sawtooth', f, t, end + 0.5, lp, -6), o2 = this._osc(k === 'brass' ? 'sawtooth' : 'square', f, t, end + 0.5, lp, 6);
        if (e.d > 0.35) { const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 5.5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(14, t + 0.4); lfo.connect(lg); lg.connect(o1.detune); lg.connect(o2.detune); lfo.start(t); lfo.stop(end + 0.4); }
      }
    }
  }
  missLine(t) { const g = this.line.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0.12, t, 0.015); }
  hitLine(t) { const g = this.line.gain; g.cancelScheduledValues(t); g.setTargetAtTime(1, t, 0.02); }
}

// ---------- camera crew: preset shots around her, cut or glided on the bar, always moving a little
// yaw/pitch in degrees, dist × her full-body distance, look = height on her body (0 feet, 1 head)
const SHOTS = {
  wide: { yaw: [0, -7], pitch: [6, 4], dist: [1.0, 0.9], look: [0.52, 0.54], fov: 28 },
  low: { yaw: [24, 14], pitch: [-9, -6], dist: [0.74, 0.66], look: [0.58, 0.6], fov: 33 },
  lowL: { yaw: [-22, -13], pitch: [-8, -5], dist: [0.72, 0.66], look: [0.58, 0.6], fov: 33 },
  mid: { yaw: [-16, -8], pitch: [3, 2], dist: [0.52, 0.47], look: [0.72, 0.74], fov: 28 },
  midR: { yaw: [18, 9], pitch: [3, 3], dist: [0.5, 0.46], look: [0.72, 0.74], fov: 28 },
  crane: { yaw: [-26, 2], pitch: [30, 15], dist: [1.08, 0.94], look: [0.45, 0.52], fov: 28 },
  orbit: { yaw: [42, -40], pitch: [8, 7], dist: [0.86, 0.84], look: [0.54, 0.55], fov: 29 },
  orbitR: { yaw: [-42, 38], pitch: [5, 9], dist: [0.82, 0.8], look: [0.55, 0.56], fov: 29 },
  face: { yaw: [10, 4], pitch: [2, 2], dist: [0.3, 0.27], look: [0.93, 0.93], fov: 30, head: true },
};
// her end-of-song photo: five angles from her front, each with its own effect, taken in turn
const PHOTO = [   // yaw from her front (deg), camera height & aim as fractions of her height, how much of her fills the frame, lens, tilt
  { fx: 'flash', yaw: 28, cy: 0.2, ly: 0.55, span: 1.32, fov: 34, roll: 0 },
  { fx: 'doodle', yaw: -18, cy: 0.9, ly: 0.9, span: 0.56, fov: 30, roll: 0 },
  { fx: 'cover', yaw: -38, cy: 0.62, ly: 0.64, span: 1.5, fov: 32, roll: 0 },
  { fx: 'leak', yaw: 12, cy: 1.35, ly: 0.55, span: 1.18, fov: 36, roll: 0 },
  { fx: 'bubble', yaw: 20, cy: 0.85, ly: 0.7, span: 0.9, fov: 32, roll: 9 },
];
// a line split in two near the middle (at a space when there is one)
const twoLines = t => { const m = t.length / 2; let k = -1; for (let i = 0; i < t.length; i++) if (t[i] === ' ' && (k < 0 || Math.abs(i - m) < Math.abs(k - m))) k = i; return k < 0 ? [t.slice(0, Math.ceil(m)), t.slice(Math.ceil(m))] : [t.slice(0, k), t.slice(k + 1)]; };
const BUBBLES = ['Did you get my good side?', 'No autographs, please.', 'Was that a 10? Yes.', 'Okay, frame this one.', 'Too hot to handle?', 'Main character energy.'];
const CUTS = {   // per section: [shot, bars, glide?]
  intro: [['crane', 4, false]],
  verse: [['mid', 2], ['low', 2], ['orbit', 4], ['midR', 2], ['lowL', 2]],
  build: [['wide', 2], ['face', 2, true]],
  chorus: [['low', 2], ['orbitR', 2], ['mid', 2], ['crane', 2], ['lowL', 2], ['orbit', 2], ['midR', 2], ['wide', 2]],
  break: [['face', 2], ['orbit', 2, true]],
  outro: [['wide', 2], ['crane', 2, true]],
};
const DANCE_BPM = { rumba: 104, hiphop: 97, arms_hiphop: 86, northern_soul: 124, northern_soul_spin: 124 };

const LANES = ['#ff9ccf', '#ffd27a', '#8ef0c8', '#9fc4ff'];   // Dream Pop pastels: pink, butter, mint, sky
const KEYMAP = { KeyD: 0, KeyF: 1, KeyJ: 2, KeyK: 3, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3, Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 };
const WIN = { perfect: 0.05, great: 0.09, good: 0.135 };
const PTS = { perfect: 100, great: 70, good: 40 };
const pick = a => a[Math.floor(Math.random() * a.length)];
const LINES = {
  open: ['[happy] A dance-off? Oh, let\'s go!', '[happy] Music on. Try to keep up with me!', '[happy] Okay, let\'s light up this floor.'],
  great: ['[happy] That was amazing! You didn\'t miss a beat.', '[happy] Wow. We\'re a dangerous team on the dance floor.', '[happy] Okay, you can really dance. I\'m impressed!'],
  good: ['[happy] That was fun! One more?', '[happy] Not bad at all! Again?', '[relaxed] Phew. I could do this all night.'],
  meh: ['[happy] Ha, we\'ll get there. Again?', '[relaxed] My feet are tired, but that was fun.', '[happy] Practice makes perfect. Another round?'],
  leave: ['[relaxed] Leaving the dance floor already?', '[relaxed] Okay, the party\'s over. For now.'],
};
const MULT_WORD = { 2: 'nice', 3: 'sweet', 4: 'dreamy' };

// ---------- your own music: listened to once on the phone when you add it (a few seconds), then kept with the song.
// Decoded at a low sample rate (light on memory), it finds the beat (tempo + where bar 1 starts), every hit in the
// music (bass thumps and bright hits separately), and how loud each bar is (quiet parts, verses, big parts).
// The notes are made from that whenever you play: strongest hits first, more of them in the big parts.
async function analyzeAudio(blob, step) {
  const SR = 11025, ab = await blob.arrayBuffer();
  step?.('Listening');
  const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext, octx = new Off(1, SR, SR);
  const buf = await new Promise((ok, bad) => { const p = octx.decodeAudioData(ab, ok, bad); if (p?.then) p.then(ok, bad); });
  const n = buf.length, chs = buf.numberOfChannels, x = new Float32Array(n);
  for (let c = 0; c < chs; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) x[i] += d[i] / chs; }
  await new Promise(r => setTimeout(r, 0)); step?.('Finding the beat');
  // two bands: low (kick, bass) and high (snare, hats, claps): energy per 11.6 ms frame, then positive change = onsets
  const hop = 128, F = Math.floor(n / hop), aL = Math.exp(-2 * Math.PI * 180 / SR), aH = Math.exp(-2 * Math.PI * 2200 / SR);
  const eL = new Float32Array(F), eM = new Float32Array(F), eH = new Float32Array(F), eA = new Float32Array(F);
  let lp = 0, lp2 = 0;
  for (let f = 0, i = 0; f < F; f++) { let sl = 0, sm = 0, sh = 0, sa = 0; for (let k = 0; k < hop; k++, i++) { const v = x[i]; lp = aL * lp + (1 - aL) * v; lp2 = aH * lp2 + (1 - aH) * v; const h = v - lp2, m = lp2 - lp; sl += lp * lp; sm += m * m; sh += h * h; sa += v * v; } eL[f] = Math.log(1 + 400 * sl); eM[f] = Math.log(1 + 400 * sm); eH[f] = Math.log(1 + 400 * sh); eA[f] = sa; }
  const O = new Float32Array(F), B = new Float32Array(F), OB = new Float32Array(F), OM = new Float32Array(F);   // OB: kick + snare/clap, what marks the beat
  for (let f = 1; f < F; f++) { const dl = Math.max(0, eL[f] - eL[f - 1]), dm = Math.max(0, eM[f] - eM[f - 1]), dh = Math.max(0, eH[f] - eH[f - 1]); O[f] = dl + dm + dh; OB[f] = dl + 1.4 * dm; OM[f] = dm; B[f] = (dh + 0.5 * dm) / (dl + dm + dh + 1e-6); }
  // remove the slow part (local mean over ~0.4 s), keep the hits
  const W = 34, Oc = new Float32Array(F); let acc = 0; for (let f = 0; f < F; f++) { acc += O[f]; if (f >= W) acc -= O[f - W]; Oc[f] = Math.max(0, O[f] - acc / Math.min(f + 1, W) * 1.0); }
  const fs = SR / hop;
  // tempo: autocorrelation of the hits, between 75 and 180 BPM, gently preferring ~118
  let bestBpm = 120, bestS = -1;
  const ac = lag => { const L = Math.floor(lag), fr = lag - L; let s = 0; for (let f = 0; f + L + 1 < F; f += 2) s += Oc[f] * (Oc[f + L] * (1 - fr) + Oc[f + L + 1] * fr); return s; };
  for (let bpm = 75; bpm <= 180; bpm += 0.5) { const lag = 60 / bpm * fs, s = (ac(lag) + 0.5 * ac(lag * 2) + 0.3 * ac(lag / 2)) * Math.exp(-0.5 * Math.pow(Math.log2(bpm / 118) / 0.9, 2)); if (s > bestS) { bestS = s; bestBpm = bpm; } }
  // fine tune + where the beats fall: the beat grid that lands on the most hits
  let best = { s: -1, bpm: bestBpm, ph: 0 };
  for (let bpm = bestBpm - 1.5; bpm <= bestBpm + 1.5; bpm += 0.05) {
    const per = 60 / bpm * fs;
    for (let ph = 0; ph < per; ph += 1) { let s = 0; for (let t = ph; t < F - 1; t += per) { const i = Math.floor(t); s += Oc[i] + 0.5 * (Oc[i - 1] || 0) + 0.5 * Oc[i + 1] + 2 * (OB[i] + 0.5 * (OB[i - 1] || 0) + 0.5 * OB[i + 1]); } if (s > best.s) best = { s, bpm, ph }; }   // the beat is where the kick and bass land (hats on the off-beat don't pull it)
  }
  const bpm = Math.round(best.bpm * 100) / 100, beat = 60 / bpm;
  // bar 1: of the four beat positions, the one where the bass hits hardest
  let off = best.ph / fs, dbest = -1, dshift = 0;
  for (let q = 0; q < 4; q++) { let s = 0; for (let t = off + q * beat; t < n / SR; t += beat * 4) { const i = Math.round(t * fs); s += Math.max(0, (eL[i] || 0) - (eL[i - 2] || 0)); } if (s > dbest) { dbest = s; dshift = q; } }
  off += dshift * beat; while (off - beat * 4 >= 0) off -= beat * 4;
  step?.('Mapping the moves');
  // every hit: a local peak that stands out from its neighbourhood
  const hits = [];
  for (let f = 3; f < F - 3; f++) {
    const v = Oc[f]; if (v <= 0) continue; let pk = true; for (let k = -3; k <= 3; k++) if (k && Oc[f + k] > v) { pk = false; break; } if (!pk) continue;
    let m = 0, c = 0; for (let k = -40; k <= 40; k++) { const u = Oc[f + k]; if (u != null) { m += u; c++; } } m /= c;
    if (v > m * 1.6 + 0.02) hits.push([Math.round(f / fs * 1000), Math.round(Math.min(9.99, v) * 100), Math.round(B[f] * 100)]);
  }
  // loudness per bar
  const bars = [], barF = beat * 4 * fs;
  for (let t = off * fs; t < F; t += barF) { let s = 0, c = 0; for (let f = Math.floor(t); f < Math.min(F, t + barF); f++) { s += eA[f]; c++; } bars.push(Math.sqrt(s / Math.max(1, c * hop))); }
  const mx = Math.max(...bars, 1e-6);
  return { v: 1, bpm, off: Math.round(off * 1000) / 1000, dur: n / SR, hits, bars: bars.map(b => Math.round(b / mx * 100)) };
}
// your song is danced as a clip as long as ours (90 s): the liveliest stretch, starting on a bar line, early if it can
const CLIP = 90;
function clipOf(an) {
  if (an.dur <= CLIP + 15) return { s: 0, len: an.dur };
  const bar = 240 / an.bpm, nb = Math.round(CLIP / bar); let best = { s: 0, sc: -1 };
  for (let b = 0; ; b += 4) { const st = an.off + b * bar; if (st + CLIP > an.dur - 1) break; if (st < 0) continue;
    const seg = an.bars.slice(b, b + nb), avg = seg.reduce((a, c) => a + c, 0) / Math.max(1, seg.length), sc = avg - st * 0.04; if (sc > best.sc) best = { s: st, sc }; }
  return { s: Math.round(best.s * 1000) / 1000, len: CLIP };
}
function clipView(an) {
  const c = an.clip || clipOf(an), bar = 240 / an.bpm, b0 = c.s > 0 ? Math.round((c.s - an.off) / bar) : 0;
  return { bpm: an.bpm, off: c.s > 0 ? Math.max(0, an.off + b0 * bar - c.s) : an.off, dur: c.len, bars: an.bars.slice(b0, b0 + Math.ceil(c.len / bar) + 1),
    hits: an.hits.filter(h => h[0] / 1000 >= c.s && h[0] / 1000 < c.s + c.len).map(h => [h[0] - Math.round(c.s * 1000), h[1], h[2]]) };
}
// notes for your song, for one difficulty: on a grid of the beat, strongest hits first, density by section
function buildUser(song, diff) {
  const A = clipView(song.an), st = 60 / A.bpm / 4, bar = st * 16, D = DIFF[diff];
  const nb = A.bars.length, dur = A.dur;
  // sections: 4-bar blocks, quiet / mid / big by loudness (thirds of the song's own range)
  const sorted = [...A.bars].sort((a, b) => a - b), p40 = sorted[Math.floor(sorted.length * 0.4)] || 0, p75 = sorted[Math.floor(sorted.length * 0.75)] || 0;
  const secs = []; const DN = { break: 'rumba', verse: 'hiphop', chorus: 'northern_soul' }, alt = { break: 'rumba', verse: 'arms_hiphop', chorus: 'arms_hiphop' };
  for (let b = 0; b < nb; b += 4) {
    const blk = A.bars.slice(b, b + 4), e = blk.reduce((a, c) => a + c, 0) / blk.length, t0 = A.off + b * bar;
    let n = e >= p75 ? 'chorus' : e >= p40 ? 'verse' : 'break';
    if (t0 < 3) n = 'intro';
    const last = secs[secs.length - 1];
    if (last && last.n === n) { last.t1 = t0 + blk.length * bar; last.bars += blk.length; }
    else secs.push({ n, t0, t1: t0 + blk.length * bar, b0: b, bars: blk.length, dance: null });
  }
  if (!secs.length || secs[0].t0 > 0.01) secs.unshift({ n: 'intro', t0: 0, t1: secs[0]?.t0 || dur, b0: 0, bars: 1 });
  if (secs.length > 2) secs[secs.length - 1].n = 'outro';
  secs[secs.length - 1].t1 = Math.max(secs[secs.length - 1].t1, dur);
  let k = 0; for (const s of secs) { s.dance = s.n === 'intro' || s.n === 'outro' ? 'rumba' : (k++ % 2 ? alt[s.n] : DN[s.n]); }
  // grid slots: strongest hit within reach of each 16th (8th on easy)
  const res = diff === 'hard' ? 1 : 2, tol = 0.075, slots = [];
  const hits = A.hits.map(h => ({ t: h[0] / 1000, s: h[1] / 100, b: h[2] / 100 }));
  let hi = 0;
  for (let g = 0; A.off + g * st < dur - 1; g += res) {
    const t = A.off + g * st; if (t < 3.2) continue;
    while (hi < hits.length && hits[hi].t < t - tol) hi++;
    let bestH = null; for (let j = hi; j < hits.length && hits[j].t <= t + tol; j++) if (!bestH || hits[j].s > bestH.s) bestH = hits[j];
    if (!bestH) continue;
    const pos = g % 16, w = pos === 0 ? 1.35 : pos % 4 === 0 ? 1.2 : pos % 2 === 0 ? 1.0 : 0.8;
    slots.push({ t, g, s: bestH.s * w, b: bestH.b });
  }
  // per section: the strongest slots up to a target density, never closer than the difficulty allows
  const RATE = { easy: { intro: 0.6, break: 0.8, verse: 1.15, chorus: 1.6, outro: 0.8 }, normal: { intro: 0.9, break: 1.2, verse: 2.0, chorus: 2.7, outro: 1.2 }, hard: { intro: 1.3, break: 1.9, verse: 3.0, chorus: 4.1, outro: 1.8 } }[diff];
  const notes = [];
  secs.forEach((sc, si) => {
    const inS = slots.filter(s => s.t >= sc.t0 && s.t < sc.t1).sort((a, b) => b.s - a.s), want = Math.round(RATE[sc.n] * (sc.t1 - sc.t0)), took = [];
    for (const s of inS) { if (took.length >= want) break; if (took.some(o => Math.abs(o.t - s.t) < D.gap - 1e-4)) continue; took.push(s); }
    took.forEach(s => notes.push({ t: s.t, b: s.b, sec: si, step: s.g % 16, chorus: sc.n === 'chorus', l: 1 }));
  });
  notes.sort((a, b) => a.t - b.t);
  // lanes: dark hits (kick, bass) to the left, bright hits (claps, hats) to the right; never the same lane too long
  const bs = notes.map(n => n.b).sort((a, b) => a - b), q = f => bs[Math.floor(bs.length * f)] ?? 0.5, Q = [q(0.25), q(0.5), q(0.75)];
  let prev = null, run = 0;
  for (const n of notes) {
    let lane = n.b < Q[0] ? 0 : n.b < Q[1] ? 1 : n.b < Q[2] ? 2 : 3;
    if (prev && lane === prev.lane) { run++; if (run >= 2) { lane = lane + (lane < 2 ? 1 : -1); run = 0; } } else run = 0;
    if (prev && Math.abs(lane - prev.lane) === 3 && n.t - prev.t < 0.22) lane = prev.lane + (lane > prev.lane ? 2 : -2);
    n.lane = lane; prev = n;
  }
  // holds: a lone note with a long gap after it, in a part that keeps sounding
  notes.forEach((n, i) => { n.len = 0; const nx = notes[i + 1], gap = (nx ? nx.t : dur) - n.t; if (gap >= st * 4 * (diff === 'easy' ? 3 : 2) && secs[n.sec].n !== 'intro') n.len = Math.min(gap - st * 4, bar * 2); if (n.len < st * 4) n.len = 0; });
  if (D.doubles) for (const n of [...notes]) if (n.chorus && n.step === 0 && !n.len) notes.push({ ...n, lane: n.lane >= 2 ? n.lane - 2 : n.lane + 2, twin: true });
  notes.sort((a, b) => a.t - b.t || a.lane - b.lane); notes.forEach((n, i) => { n.id = i; n.hit = null; });
  return { st, bar, ev: [], notes, secs, dur, lead: D.lead, user: true };
}
// your song plays from the file itself (streamed, full quality, nothing big in memory)
// one audio player, unlocked by your tap (iPhone only lets a file play after a tap), reused for every song
const SILENT = (() => { const n = 64, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
  let s = ''; b.forEach(c => s += String.fromCharCode(c)); return 'data:audio/wav;base64,' + btoa(s); })();
let PLAYER = null;
function unlockPlayer(ctx) {
  if (!PLAYER) { const el = new Audio(); el.preload = 'auto'; el.playsInline = true; el.setAttribute('playsinline', ''); PLAYER = { el, ctx: null }; }
  const el = PLAYER.el;
  if (ctx && PLAYER.ctx !== ctx) { try { const src = ctx.createMediaElementSource(el), lp = ctx.createBiquadFilter(), g = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 20000; src.connect(lp).connect(g).connect(ctx.destination); Object.assign(PLAYER, { ctx, lp, g }); } catch (e) { console.warn(e); } }
  if (!PLAYER.url) { el.src = SILENT; el.play().then(() => el.pause()).catch(() => { }); }
  return PLAYER;
}
// your song plays from the file itself (streamed, full quality, nothing big in memory)
class FilePlayer {
  constructor(ctx, blob, clip) {
    this.cs = clip?.s || 0; this.cl = clip?.len || 1e9;
    const P = unlockPlayer(ctx); this.ctx = ctx; this.P = P; this.el = P.el; this.lp = P.lp; this.g = P.g;
    if (P.url) URL.revokeObjectURL(P.url); P.url = this.url = URL.createObjectURL(blob); this.el.src = this.url;
    if (this.g) { this.g.gain.cancelScheduledValues(0); this.g.gain.value = 0.9; } if (this.lp) { this.lp.frequency.cancelScheduledValues(0); this.lp.frequency.value = 20000; }
    this.a = { ct: 0, pn: 0 };
  }
  async start() {
    this.el.currentTime = this.cs;
    if (this.g && this.cs > 0) { const t = this.ctx.currentTime; this.g.gain.setValueAtTime(0, t); this.g.gain.linearRampToValueAtTime(0.9, t + 1.2); }   // starting mid-song: it fades in
    await this.el.play(); this.a = { ct: this.el.currentTime, pn: performance.now() };
  }
  // the last seconds of the clip fade away
  tail(rem) { if (this.g && rem < 3.5 && !this.fading) { this.fading = true; const t = this.ctx.currentTime, g = this.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + Math.max(0.3, rem)); } }
  // a smooth clock from the element's time (it updates in steps): held between steps by the real clock
  time(at) {
    const pn = at || performance.now(), ct = this.el.currentTime;
    if (ct !== this.a.ct) this.a = { ct, pn: performance.now() };
    return (this.el.paused ? ct : Math.min(this.a.ct + (pn - this.a.pn) / 1000, this.a.ct + 0.3)) - this.cs;
  }
  missLine() { if (!this.lp) return; const f = this.lp.frequency, t = this.ctx.currentTime; f.cancelScheduledValues(t); f.setTargetAtTime(900, t, 0.02); f.setTargetAtTime(20000, t + 0.16, 0.09); }
  hitLine() { }
  fadeOut(sec = 0.4) { if (!this.g) return; const g = this.g.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + sec); }
  kill() { try { this.el.pause(); } catch { } if (this.P.url === this.url) { this.P.url = null; this.el.removeAttribute('src'); try { this.el.load(); } catch { } } URL.revokeObjectURL(this.url); }
}

if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
const FF = 'Fredoka, ui-rounded, "SF Pro Rounded", system-ui, sans-serif';
const hueOf = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const hsl = (h, s, l) => `hsl(${h},${s}%,${l}%)`;
const toHex = c => { const m = c.match(/\d+(\.\d+)?/g); if (!c.startsWith('hsl')) return c; const [h, s, l] = m.map(Number), a = s / 100 * Math.min(l / 100, 1 - l / 100), f = k => { const kk = (k + h / 30) % 12; return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(kk - 3, 9 - kk, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };

// ---------- covers: a field of light in the song's colours with one pattern, drawn once
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PAT = {
  mirror(x, W, c, r) {   // a mirror ball half out of frame, rays falling from it
    const cx = W * 0.74, cy = W * 0.2, R = W * 0.52;
    for (let i = 0; i < 7; i++) { const a = 1.7 + i * 0.32 + r() * 0.1, g = x.createLinearGradient(cx, cy, cx + Math.cos(a) * W * 1.4, cy + Math.sin(a) * W * 1.4); g.addColorStop(0, c[i % 2] + '88'); g.addColorStop(1, c[i % 2] + '00'); x.fillStyle = g; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a - 0.04) * W * 1.5, cy + Math.sin(a - 0.04) * W * 1.5); x.lineTo(cx + Math.cos(a + 0.04) * W * 1.5, cy + Math.sin(a + 0.04) * W * 1.5); x.fill(); }
    x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip();
    const T = W / 28; for (let gy = -R; gy < R; gy += T) for (let gx = -R; gx < R; gx += T) { const dx = gx + T / 2, dy = gy + T / 2, d = Math.hypot(dx, dy) / R; if (d > 1) continue;
      const lit = Math.max(0, 1 - Math.hypot(dx + R * 0.35, dy + R * 0.3) / R), v = 0.12 + 0.55 * lit * lit + (r() < 0.07 ? 0.6 : 0) + r() * 0.12, sh = 1 - d * d * 0.5;
      x.fillStyle = `rgba(${255 * v | 0},${235 * v | 0},${255 * v | 0},${0.9 * sh})`; x.fillRect(cx + gx + 1, cy + gy + 1, T - 2, T - 2); }
    const sg = x.createRadialGradient(cx, cy, R * 0.2, cx, cy, R); sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(20,0,30,.65)'); x.fillStyle = sg; x.fillRect(0, 0, W, W); x.restore();
  },
  waves(x, W, c) {   // groovy wavy rings rolling out from a corner
    const k = W / 424; x.lineWidth = 7 * k; for (let i = 26; i > 0; i--) { x.beginPath(); for (let a = 0; a <= Math.PI * 0.6; a += 0.02) { const rr = (i * 17 + Math.sin(a * 9 + i * 0.6) * 6) * k, px = -W * 0.05 + Math.cos(a - 0.05) * rr, py = W * 1.05 - Math.sin(a - 0.05) * rr; a ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.strokeStyle = c[i % 3] + (i % 2 ? 'cc' : '55'); x.shadowColor = c[i % 3]; x.shadowBlur = 10 * k; x.stroke(); } x.shadowBlur = 0;
  },
  grid(x, W, c, r) {   // synthwave: a striped sun on the horizon, a glowing grid running to it
    const k = W / 424, hz = W * 0.6, sun = x.createLinearGradient(0, hz - W * 0.32, 0, hz); sun.addColorStop(0, c[2]); sun.addColorStop(1, c[1]);
    x.save(); x.beginPath(); x.arc(W * 0.5, hz, W * 0.3, Math.PI, 0); x.clip(); x.fillStyle = sun; x.shadowColor = c[0]; x.shadowBlur = 40 * k; x.fillRect(0, 0, W, hz);
    for (let i = 0; i < 6; i++) { const y = hz - (8 + i * i * 2.2) * k; x.clearRect(0, y, W, (2 + i * 0.7) * k); } x.restore();
    const hg = x.createLinearGradient(0, hz - 20 * k, 0, hz + 30 * k); hg.addColorStop(0, c[0] + '00'); hg.addColorStop(0.5, c[0] + 'aa'); hg.addColorStop(1, c[0] + '00'); x.fillStyle = hg; x.fillRect(0, hz - 20 * k, W, 50 * k);
    x.strokeStyle = c[0]; x.lineWidth = 1.6 * k; x.shadowColor = c[0]; x.shadowBlur = 8 * k;
    for (let i = -10; i <= 10; i++) { x.beginPath(); x.moveTo(W / 2 + i * 6 * k, hz); x.lineTo(W / 2 + i * 70 * k, W); x.stroke(); }
    for (let j = 1; j < 9; j++) { const y = hz + Math.pow(j / 8, 2.2) * (W - hz); x.globalAlpha = 0.35 + j / 12; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); } x.globalAlpha = 1; x.shadowBlur = 0;
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; x.fillRect(r() * W, r() * hz * 0.75, 1.6 * k, 1.6 * k); }
  },
  rays(x, W, c) {   // a sunburst rising from below
    const cx = W * 0.5, cy = W * 1.08;
    for (let i = 0; i < 24; i++) { const a0 = Math.PI + i * Math.PI / 24, a1 = a0 + Math.PI / 48, g = x.createRadialGradient(cx, cy, 0, cx, cy, W * 1.3); g.addColorStop(0, c[i % 2] + 'ee'); g.addColorStop(1, c[i % 2] + '00'); x.fillStyle = g; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, W * 1.4, a0, a1); x.fill(); }
    const o = x.createRadialGradient(cx, cy, 0, cx, cy, W * 0.5); o.addColorStop(0, '#fff'); o.addColorStop(0.3, c[2]); o.addColorStop(1, c[2] + '00'); x.fillStyle = o; x.fillRect(0, 0, W, W);
  },
  halftone(x, W, c) {   // aurora in halftone dots
    const S = W / 38;
    for (let gy = 0; gy < W + S; gy += S) for (let gx = Math.round(gy / S) % 2 ? S / 2 : 0; gx < W + S; gx += S) {
      const f = Math.sin(gx / W * 3.2 + 1.2) * 0.5 + 0.5, band = Math.exp(-Math.pow((gy / W - (0.42 + 0.22 * Math.sin(gx / W * 4.1))) * 3.2, 2)), v = band * (0.4 + 0.6 * f);
      x.fillStyle = v > 0.5 ? c[0] : v > 0.25 ? c[1] : c[2] + '88'; x.globalAlpha = 0.35 + 0.65 * v; x.beginPath(); x.arc(gx, gy, 0.6 + v * S * 0.48, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  },
};
// your songs: the pattern from how the song sounds, the colours from its name (one of eight palettes, always the same)
const FEEL = { slow: ['rays', 'Slow and warm'], fast: ['grid', 'Fast and bright'], groovy: ['waves', 'Deep and groovy'], punchy: ['mirror', 'Big and punchy'], other: ['halftone', 'Dreamy'] };
const PALS = [['#ff7ab6', '#9b7bff', '#ffd0e6', '#2a0f2c'], ['#ffb347', '#ff5f7e', '#ffe6b8', '#2c150b'], ['#4fd1ff', '#8a6bff', '#cdf3ff', '#0b1a2e'], ['#ffd27a', '#ff8fb1', '#fff0c8', '#2a1a0c'], ['#b9a4ff', '#6fb8ff', '#ebe3ff', '#16112e'], ['#5ff0c4', '#3fa7ff', '#d2fff0', '#0a2222'], ['#ff6f91', '#ffc06e', '#ffd9e2', '#2c0d18'], ['#9fd8ff', '#c79bff', '#eef7ff', '#0f1630']];
function feelOf(an) {
  const b = an.hits.length ? an.hits.reduce((a, h) => a + h[2], 0) / an.hits.length : 50, loud = an.bars.length ? an.bars.reduce((a, v) => a + v, 0) / an.bars.length : 50;
  if (an.bpm < 96) return 'slow'; if (an.bpm >= 124 && b > 52) return 'fast'; if (b < 44) return 'groovy'; if (loud > 68) return 'punchy'; return 'other';
}
const dress = m => { const P = PALS[(hueOf(m.t) * 7 + m.t.length) % PALS.length]; return { p: FEEL[m.feel]?.[0] || 'halftone', cpal: P.slice(0, 3), base: P[3] }; };

export function createDance(d) {
  // d: { avatar, voice, store, db, toast, accent, name, say, xp, select, musicOff, musicOn, confetti }
  const $ = s => document.querySelector(s), A = d.avatar;
  let ui = null, G = null, talked = false, diff = d.store.get('rh_diff', 'normal'), cur = 0, mine = d.store.get('rh_mine', []);
  const best = () => d.store.get('rh_best', {});
  const grade = acc => acc >= 0.95 ? 'S' : acc >= 0.88 ? 'A' : acc >= 0.76 ? 'B' : acc >= 0.6 ? 'C' : 'D';
  const stars = g => ({ S: 3, A: 2, B: 1 }[g] || 0);
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mySong = m => { keepName(m.name); const look = dress({ t: m.name, feel: m.feel || 'other' }); return { id: 'u_' + m.id, uid: m.id, title: m.name, vibe: 'Your music', bpm: Math.round(m.bpm), dur: m.dur, feel: m.feel || 'other', color: look.cpal[0], pal: [look.cpal[0], look.cpal[1], look.cpal[2], look.cpal[0]], user: true, ...look }; };
  const OURS = { glitter: { p: 'mirror', cpal: ['#ff5fae', '#8a6bff', '#ffb3d9'], base: '#2a0f2c' }, velvet: { p: 'waves', cpal: ['#ffb23d', '#ff5f6d', '#ffe2a8'], base: '#2c160b' }, starlight: { p: 'grid', cpal: ['#3fd0ff', '#8a6bff', '#c9f1ff'], base: '#0b1a2e' } };
  const list = () => [...SONGS.map(s => ({ ...s, ...OURS[s.id], dur: s._dur || (s._dur = buildSong(s, 'normal').dur) })), ...mine.map(mySong)];

  function build() {
    if (ui) return;
    document.body.insertAdjacentHTML('beforeend', `
<div id="rhpick" aria-label="Dance Floor">
  <div class="rph"><b>Dance Floor</b></div>
  <div class="rflow" id="rflow" tabindex="0" role="listbox" aria-label="Songs"></div>
  <div class="rinfo" id="rinfo"><span class="tt"></span><span class="mt"></span><span class="st"></span><button class="rm" type="button" hidden>Remove</button></div>
  <div class="rbot"><div class="rdiff" id="rhdiff"><i></i><button type="button" data-d="easy">Easy</button><button type="button" data-d="normal">Normal</button><button type="button" data-d="hard">Hard</button></div>
  <button class="rhno" type="button">Not now</button></div>
  <input type="file" id="rhfile" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac" hidden>
</div>
<div id="rh">
  <canvas id="rhc"></canvas>
  <div class="rtop"><div class="rsc"><div class="num"></div><div class="sub"><small></small><span class="mx"></span></div><span class="gain"></span></div><div class="rwave"></div><button class="rpz" aria-label="Pause"><svg viewBox="0 0 14 14"><path d="M4.2 2.5v9M9.8 2.5v9"/></svg></button></div>
  <div class="cbm"><div class="rank"></div><div class="line"><span class="aura"></span><span class="n">0</span><span class="lab">COMBO</span></div><div class="pow"><i></i><b></b></div></div>
  <div class="rfv">${'<i>★</i>'.repeat(5)}</div>
  <div class="rhcount"></div>
</div>
<div id="rhpause"><b>Paused</b><div class="rhbtns"><button data-a="quit">Quit</button><button data-a="restart">Restart</button><button data-a="resume" class="on">Resume</button></div></div>
<div id="rhend">
  <div class="rpol"><i class="ph"></i><b class="cap"></b><div class="rrk"></div></div>
  <div class="rfs"><small>FINAL SCORE</small><b>0</b><em class="rnew">✦ New best!</em></div>
  <p class="rsay"></p>
  <div class="rgr"></div>
  <div class="rhbtns"><button data-a="songs">Songs</button><button data-a="again" class="on">Again!</button><button data-a="done">Done</button></div>
</div>`);
    ui = { pick: $('#rhpick'), flow: $('#rflow'), info: $('#rinfo'), file: $('#rhfile'), root: $('#rh'), cv: $('#rhc'), num: $('#rh .rsc .num'), sub: $('#rh .rsc small'), gain: $('#rh .rsc .gain'), wave: $('#rh .rwave'), cb: $('#rh .cbm'), cbn: $('#rh .cbm .n'), rank: $('#rh .cbm .rank'), aura: $('#rh .cbm .aura'), powI: $('#rh .cbm .pow i'), powB: $('#rh .cbm .pow b'), mx: $('#rh .rsc .mx'), fv: $('#rh .rfv'), count: $('#rh .rhcount'), pause: $('#rhpause'), end: $('#rhend') };
    ui.pick.addEventListener('click', e => {
      const df = e.target.closest('[data-d]'); if (df) { diff = df.dataset.d; d.store.set('rh_diff', diff); paintDiff(); showInfo(cur, true); return; }
      if (e.target.closest('.rhno')) { close(); A.setStage(false); return; }
      if (e.target.closest('.rm')) { removeMine(e.target.closest('.rm')); return; }
    });
    // Cover Flow: drag follows your finger, let go and it glides on and settles on a cover; tap a side cover to bring it in
    const fl = ui.flow; let drag = null;
    fl.addEventListener('pointerdown', e => { drag = { x: e.clientX, p: CF.pos, t: performance.now(), v: 0, lx: e.clientX, moved: 0, el: e.target.closest('.cv') }; try { fl.setPointerCapture(e.pointerId); } catch { } });
    fl.addEventListener('pointermove', e => { if (!drag) return; const tn = performance.now(), dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx)); CF.drag = true;
      CF.pos = Math.max(-0.4, Math.min(CF.n - 0.6, drag.p - dx / 90)); const dt = (tn - drag.t) / 1000; if (dt > 0) drag.v = 0.7 * drag.v + 0.3 * (-(e.clientX - drag.lx) / 90 / dt); drag.lx = e.clientX; drag.t = tn; });
    const fup = e => { if (!drag) return; const dd = drag; drag = null; CF.drag = false;
      if (dd.moved < 6) { const el = dd.el; /* the cover under your finger when it went down: the row captures the release */ if (el) tapCover(+el.dataset.i); CF.target = Math.round(CF.pos); return; }
      CF.vel = dd.v; CF.target = Math.max(0, Math.min(CF.n - 1, Math.round(CF.pos + dd.v * 0.22))); };
    fl.addEventListener('pointerup', fup); fl.addEventListener('pointercancel', fup);
    fl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') CF.target = Math.min(CF.n - 1, CF.target + 1); if (e.key === 'ArrowLeft') CF.target = Math.max(0, CF.target - 1); if (e.key === 'Enter') tapCover(CF.target); });
    ui.file.addEventListener('change', () => { const f = ui.file.files?.[0]; if (f) addMine(f); });
    $('#rh .rpz').addEventListener('click', () => pause(true));
    ui.pause.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; if (a === 'resume') pause(false); if (a === 'restart') { const s = G?.song; teardown(true); begin(s); } if (a === 'quit') quit(); });
    ui.end.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, s = G?.song; ui.end.classList.remove('on');
      if (a === 'again') { teardown(true); begin(s); } if (a === 'songs') { teardown(true); showPick(); } if (a === 'done') quit(true); });
    const cv = ui.cv;
    cv.addEventListener('pointerdown', e => { if (!G?.run) return; e.preventDefault(); const l = laneAt(e.clientX); G.ptr.set(e.pointerId, l); press(l, true, e.timeStamp); try { cv.setPointerCapture(e.pointerId); } catch { } });
    const up = e => { if (!G) return; const l = G.ptr.get(e.pointerId); if (l == null) return; G.ptr.delete(e.pointerId); if (![...G.ptr.values()].includes(l)) press(l, false, e.timeStamp); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    addEventListener('keydown', e => { if (!G?.run || e.repeat) return; const l = KEYMAP[e.code]; if (l != null) { e.preventDefault(); press(l, true, e.timeStamp); } if (e.code === 'Escape' || e.code === 'KeyP') pause(!G.paused); });
    addEventListener('keyup', e => { if (!G?.run) return; const l = KEYMAP[e.code]; if (l != null) press(l, false, e.timeStamp); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && G?.run && !G.paused) pause(true); });
    addEventListener('resize', () => G && resize());
    makeSprites();
    try { document.fonts.load('700 30px Fredoka'); document.fonts.load('600 20px Fredoka'); document.fonts.load('500 14px Fredoka'); } catch { }
  }

  // ---------- song picker: Cover Flow. Each song a cover of glowing light (its own pattern), titles set like a magazine
  const CF = { pos: 0, vel: 0, target: 0, n: 0, drag: false, raf: 0, cur: -1 };
  const coverCache = new Map();
  function coverOf(s, i) {
    const key = s.id + (s.p || ''); if (coverCache.has(key)) return coverCache.get(key);
    const W = 336, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'), r = rnd(hueOf(s.id) * 977 + 13), c = s.cpal;
    const bg = x.createLinearGradient(0, 0, 0, W); bg.addColorStop(0, s.base); bg.addColorStop(1, '#09060f'); x.fillStyle = bg; x.fillRect(0, 0, W, W);
    const gl = x.createRadialGradient(W * 0.7, W * 0.1, 0, W * 0.7, W * 0.1, W * 0.9); gl.addColorStop(0, c[0] + '55'); gl.addColorStop(1, c[0] + '00'); x.fillStyle = gl; x.fillRect(0, 0, W, W);
    PAT[s.p](x, W, c, r);
    const sh = x.createLinearGradient(0, W * 0.45, 0, W); sh.addColorStop(0, 'rgba(8,4,14,0)'); sh.addColorStop(1, 'rgba(8,4,14,.72)'); x.fillStyle = sh; x.fillRect(0, 0, W, W);
    const id = x.getImageData(0, 0, W, W), dd = id.data; for (let k = 0; k < dd.length; k += 4) { const nn = (r() - 0.5) * 18; dd[k] += nn; dd[k + 1] += nn; dd[k + 2] += nn; } x.putImageData(id, 0, 0);
    coverCache.set(key, cv); return cv;
  }
  function paintCovers() {
    const L = list(); CF.n = L.length + 1; cur = Math.max(0, Math.min(cur, L.length));
    ui.flow.innerHTML = L.map((s, i) => `<div class="cv" data-i="${i}" style="--glow:${s.cpal[0]}66"><div class="art"><span class="k">${esc(s.vibe)}</span><span class="bp">${s.bpm} BPM</span><span class="t">${esc(s.title)}</span></div><i class="shade"></i></div>`).join('')
      + `<div class="cv add" data-i="${L.length}"><div class="art"><div><i>+</i><b>Add your music</b><small>She dances to any song</small></div></div><i class="shade"></i></div>`;
    [...ui.flow.children].forEach((el, i) => { if (L[i]) el.querySelector('.art').prepend(coverOf(L[i], i)); });
    const fit = () => ui.flow.querySelectorAll('.art .t').forEach(t => { let f = 34; t.style.fontSize = f + 'px'; while (t.scrollHeight > 120 && f > 21) { f--; t.style.fontSize = f + 'px'; } });
    fit(); document.fonts?.ready.then(() => ui && fit());
    CF.pos = CF.target = cur; CF.vel = 0; CF.cur = -1; placeCovers();
  }
  // the classic layout: the cover in focus faces you; one step out a cover turns ~64° and slides; beyond, they stack close
  function placeCovers() {
    const els = ui.flow.children;
    for (let i = 0; i < els.length; i++) { const el = els[i], o = i - CF.pos, a = Math.max(-1, Math.min(1, o)), far = o - a;
      el.style.transform = `translate3d(${(a * 112 + far * 38).toFixed(1)}px,0,${(-Math.abs(a) * 150 - Math.abs(far) * 14).toFixed(1)}px) rotateY(${(-a * 64).toFixed(1)}deg)`;
      el.style.zIndex = 100 - Math.round(Math.abs(o) * 10); el.style.opacity = Math.abs(o) > 4.5 ? 0 : 1; el.lastChild.style.opacity = Math.min(0.5, Math.abs(o) * 0.32).toFixed(2); }
    const c = Math.max(0, Math.min(CF.n - 1, Math.round(CF.pos)));
    if (c !== CF.cur) { CF.cur = c; cur = c; for (let i = 0; i < els.length; i++) els[i].classList.toggle('on', i === c); showInfo(c); }
  }
  function flowTick() {
    if (!ui?.pick.classList.contains('on')) { CF.raf = 0; return; }
    CF.raf = requestAnimationFrame(flowTick);
    const tn = performance.now(), dt = Math.min(0.05, (tn - (CF.last || tn)) / 1000); CF.last = tn;
    if (!CF.drag) { const k = 90, c = 2 * Math.sqrt(k) * 0.95; CF.vel += (-k * (CF.pos - CF.target) - c * CF.vel) * dt; CF.pos += CF.vel * dt; if (Math.abs(CF.pos - CF.target) < 1e-4 && Math.abs(CF.vel) < 1e-3) { CF.pos = CF.target; CF.vel = 0; } }
    placeCovers();
  }
  function showInfo(i, now) {
    const L = list(), s = L[i], [tt, mt, st, rm] = ui.info.children;
    const fill = () => {
      if (!s) { tt.textContent = 'Add your music'; mt.textContent = 'MP3 · M4A · WAV · STAYS ON THIS PHONE'; st.innerHTML = ''; rm.hidden = true; }
      else { const B = best()[s.id + ':' + diff], n = B ? stars(B.g) : 0; tt.textContent = s.title; tt.style.fontSize = '36px'; for (let f = 36; tt.scrollWidth > tt.clientWidth && f > 24; f--) tt.style.fontSize = f + 'px';
        mt.textContent = s.user ? `YOUR MUSIC · ${FEEL[s.feel]?.[1].toUpperCase() || 'DREAMY'} · ${s.bpm} BPM` : `${s.vibe.toUpperCase()} · ${s.bpm} BPM · ${mmss(s.dur)}`;
        st.innerHTML = '★'.repeat(n) + '<s>' + '★'.repeat(3 - n) + '</s>'; rm.hidden = !s.user; rm.classList.remove('sure'); rm.textContent = 'Remove'; }
      ui.info.classList.remove('chg'); };
    if (now) { fill(); return; }
    ui.info.classList.add('chg'); clearTimeout(ui.infoT); ui.infoT = setTimeout(fill, 140);
  }
  function tapCover(i) {
    if (i !== Math.round(CF.pos)) { CF.target = i; return; }
    const L = list(), el = ui.flow.children[i]; el.classList.remove('press'); void el.offsetWidth; el.classList.add('press');
    if (!L[i]) { ui.file.value = ''; ui.file.click(); return; }
    if (el.classList.contains('busy')) return;
    d.voice.unlock(); unlockPlayer(d.voice.ctx);   // inside your tap: lets your own song play on iPhone
    setTimeout(() => begin(L[i]), 320);
  }
  function paintDiff() { const bs = ui.pick.querySelectorAll('[data-d]'); bs.forEach((b, i) => { b.setAttribute('aria-pressed', b.dataset.d === diff); if (b.dataset.d === diff) ui.pick.querySelector('.rdiff i').style.transform = `translateX(${i * 100}%)`; }); }
  function showPick() {
    build(); paintDiff(); paintCovers();
    A.setStage(true, d.accent?.() || '#ff9ccf', 'spotlight');
    document.body.classList.add('dancepick'); ui.pick.classList.add('on'); showInfo(cur, true);
    if (!CF.raf) { CF.last = 0; CF.raf = requestAnimationFrame(flowTick); }
  }
  function close() { ui?.pick.classList.remove('on'); document.body.classList.remove('dancepick'); }

  // add a song: it's listened to once, here; meanwhile its cover waits in the row, listening
  async function addMine(file) {
    if (mine.length >= 30) { d.toast('Your dance list is full (30 songs). Remove one first.'); return; }
    const id = Date.now().toString(36), name = (file.name || 'My song').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || 'My song';
    keepName(name); const L = list(), i = L.length, tmp = { id: 'tmp', title: name, vibe: 'Your music', bpm: '…', ...dress({ t: name, feel: 'other' }) };
    const add = ui.flow.lastElementChild; add.insertAdjacentHTML('beforebegin', `<div class="cv busy" data-i="${i}" style="--glow:${tmp.cpal[0]}66"><div class="art"><span class="k">Your music</span><span class="bp">Listening…</span><span class="t">${esc(name)}</span></div><i class="shade"></i></div>`);
    const card = add.previousElementSibling; card.querySelector('.art').prepend(coverOf(tmp, i)); add.dataset.i = i + 1; CF.n = L.length + 2; CF.target = i;
    const [, mt] = ui.info.children, step = s => { card.querySelector('.bp').textContent = s + '…'; if (cur === i) mt.textContent = s.toUpperCase() + '…'; };
    try {
      const an = await analyzeAudio(file, step);
      if (an.dur < 20) throw new Error('short');
      an.clip = clipOf(an);
      await d.db.put('rh:' + id, { name, blob: file, an });
      mine.push({ id, name, bpm: an.bpm, dur: an.clip.len, feel: feelOf(an), at: Date.now() }); d.store.set('rh_mine', mine);
      coverCache.delete('tmp' + tmp.p); cur = i; paintCovers();
    } catch (e) {
      console.warn(e); cur = Math.max(0, i - 1); paintCovers();
      d.toast(e.message === 'short' ? 'That song is too short to dance to.' : 'I couldn\'t read that file. Try an MP3, M4A or WAV.', 5000);
    }
  }
  async function removeMine(btn) {
    if (!btn.classList.contains('sure')) { btn.classList.add('sure'); btn.textContent = 'Remove?'; clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('sure'); btn.textContent = 'Remove'; }, 2600); return; }
    const s = list()[cur]; if (!s?.user) return;
    mine = mine.filter(m => m.id !== s.uid); d.store.set('rh_mine', mine); d.db.del('rh:' + s.uid).catch(() => { });
    const B = best(); for (const k of Object.keys(B)) if (k.startsWith(s.id + ':')) delete B[k]; d.store.set('rh_best', B);
    cur = Math.max(0, cur - 1); paintCovers();
  }

  // ---------- sprites (drawn once, stamped every frame)
  const SPR = {};
  // light, computed per pixel: every glow falls off smoothly to zero (no edges, no banding), white-hot only at its source
  const LIGHT = ['#ff5fae', '#ffb43c', '#2fe6a6', '#4f9dff', '#ffc94a'];   // the light each lane gives off (the last: Fever gold)
  function makeSprites() {
    const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
    const field = (w, h, fn, col) => mk(w, h, (c) => { const id = c.createImageData(w, h), d = id.data, n = parseInt(col.slice(1), 16), R = n >> 16, Gc = (n >> 8) & 255, B = n & 255;
      for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const [a, hot] = fn((xx + 0.5) / w * 2 - 1, (y + 0.5) / h), k = (y * w + xx) * 4; d[k] = R + (255 - R) * hot; d[k + 1] = Gc + (255 - Gc) * hot; d[k + 2] = B + (255 - B) * hot; d[k + 3] = Math.max(0, Math.min(255, a * 255 + (Math.random() - 0.5) * 2.2 * (a > 0.002 ? 1 : 0))); } c.putImageData(id, 0, 0); });
    [...LANES, '#ffe08a'].forEach((col, i) => {
      // the note: a wide pastel pill, white rim, a little star in the middle
      SPR['pill' + i] = mk(240, 64, (x, w, h) => {
        const pw = 220, ph = 44, X = (w - pw) / 2, Y = (h - ph) / 2, star4 = (X2, Y2, r) => { x.beginPath(); for (let k = 0; k < 8; k++) { const q = k * Math.PI / 4 - Math.PI / 2, rr = k % 2 ? r * 0.26 : r; x.lineTo(X2 + Math.cos(q) * rr, Y2 + Math.sin(q) * rr); } x.closePath(); };
        x.beginPath(); x.roundRect(X, Y, pw, ph, ph / 2); const g = x.createLinearGradient(X, 0, X + pw, 0); g.addColorStop(0, col); g.addColorStop(0.5, '#fff6fb'); g.addColorStop(1, col); x.fillStyle = g; x.fill();
        const sh = x.createLinearGradient(0, Y, 0, Y + ph); sh.addColorStop(0, 'rgba(255,255,255,.55)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(120,60,140,.18)'); x.fillStyle = sh; x.fill();
        x.lineWidth = 6; x.strokeStyle = '#fff'; x.stroke(); x.fillStyle = '#fff'; star4(w / 2, h / 2, 15); x.fill();
      });
    });
    LIGHT.forEach((col, i) => {
      SPR['plume' + i] = field(96, 420, (u, v) => { const up = 1 - v, a = Math.exp(-u * u * 5) * Math.exp(-up * 2.1) * (v > 0.94 ? (1 - v) / 0.06 : 1) * Math.pow(Math.min(1, v / 0.45), 2); return [Math.min(1, a * 1.25), Math.exp(-u * u * 26) * Math.exp(-up * 6) * 0.9]; }, col);
      SPR['halo' + i] = field(160, 160, (u, v) => { const r2 = u * u + (v * 2 - 1) ** 2; return [Math.exp(-r2 * 3.2), Math.exp(-r2 * 14) * 0.7]; }, col);
      SPR['lamp' + i] = field(96, 240, (u, v) => [Math.exp(-u * u * 2.6) * Math.exp(-(1 - v) * 2.6) * Math.pow(Math.min(1, v / 0.4), 2), 0], col);
      SPR['edge' + i] = field(48, 200, (u, v) => [Math.exp(-u * u * 7) * Math.pow(v, 1.4) * Math.pow(Math.min(1, v / 0.3), 2), Math.exp(-u * u * 40) * v * 0.25], col);
    });
    SPR.glint = field(64, 64, (u, v) => { const w = v * 2 - 1, r2 = u * u + w * w; return [Math.min(1, Math.exp(-r2 * 26) + 0.9 * Math.exp(-u * u * 700) * Math.exp(-w * w * 5) + 0.9 * Math.exp(-w * w * 700) * Math.exp(-u * u * 5)), 1]; }, '#ffffff');
  }
  // ---------- layout
  function resize() {
    const cv = ui.cv, dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const probe = document.createElement('div'); probe.style.cssText = 'position:fixed;bottom:0;height:env(safe-area-inset-bottom,0px)'; document.body.appendChild(probe); const sb = probe.offsetHeight; probe.remove();
    const hw = Math.min(W - 24, 440), hitY = H - sb - Math.max(96, H * 0.12), farY = H * 0.47;
    G.L = { W, H, dpr, hw, hitY, farY, cx: W / 2, SF: 0.33 };
  }
  function P(z) { const L = G.L, s = 1 / (1 + z * (1 / L.SF - 1)), y = L.farY + (L.hitY - L.farY) * (s - L.SF) / (1 - L.SF); return { s, y }; }
  const laneX = (lane, s) => G.L.cx + (lane - 1.5) * G.L.hw / 4 * s;
  const laneAt = x => Math.max(0, Math.min(3, Math.floor(x / (G.L.W / 4))));

  // ---------- time: song time as heard (output latency included); at = an event's timeStamp
  function now(at) {
    const c = d.voice.ctx; if (!c || !G) return 0;
    const pn = performance.now(), back = at && at <= pn && pn - at < 500 ? (pn - at) / 1000 : 0, lat = c.outputLatency || c.baseLatency || 0, off = d.store.get('rh_off', 0) / 1000;
    if (G.file) return G.started ? G.file.time(at && back ? at : pn) - lat + off : -1;
    let t = c.currentTime - lat - back;
    if (c.getOutputTimestamp) { const ts = c.getOutputTimestamp(); if (ts.contextTime > 0 && ts.performanceTime > 0) t = ts.contextTime + ((at && back ? at : pn) - ts.performanceTime) / 1000; }
    return t - G.t0 + off;
  }

  // ---------- play
  async function begin(song) {
    if (!song) return;
    build(); close(); d.voice.unlock(); d.voice.stop();
    const ctx = d.voice.ctx; if (!ctx) { d.toast('Tap again to start the music.'); return; }
    try { await ctx.resume(); } catch { }
    let S, rec = null;
    if (song.user) { rec = await d.db.get('rh:' + song.uid).catch(() => null); if (!rec?.blob) { d.toast('That song isn\'t on this phone anymore.'); showPick(); return; } song.an = rec.an; S = buildUser(song, diff); }
    else S = buildSong(song, diff);
    G = { song, S, run: false, paused: false, ptr: new Map(), held: [false, false, false, false], press: [0, 0, 0, 0], hold: [null, null, null, null],
      score: 0, shown: 0, combo: 0, maxCombo: 0, mult: 1, glow: 0, fever: 0, feverUntil: 0, counts: { perfect: 0, great: 0, good: 0, miss: 0 },
      fx: [], pop: null, comboT: 0, bursts: [], sparks: [], lamp: [0, 0, 0, 0], mus: [0, 0, 0, 0], lglow: [0, 0, 0, 0], prs: [0, 0, 0, 0], heldAt: [0, 0, 0, 0], relAt: [0, 0, 0, 0], mq: null, mi: 0, lastMs: 0, next: 0, nextNote: 0, beat: -1, sec: -1, missRun: 0, photo: null, id: (G?.id || 0) + 1 };
    resize();
    document.documentElement.style.setProperty('--rhc', song.color);
    slots.length = 0; ui.num.innerHTML = ''; prevScore = ''; paintScore(0); ui.sub.textContent = `${song.title} · ${diff[0].toUpperCase() + diff.slice(1)}`;
    paintWave(S, song); setProg(0); ui.cb.className = 'cbm'; ui.cb.dataset.t = ''; ui.rank.innerHTML = ''; G.lastCombo = 0; G.tension = 0; G.rankWord = ''; ui.mx.className = 'mx'; ui.num.classList.remove('charged'); paintFever(0);
    document.body.classList.add('dance'); d.select('home');
    d.musicOff();
    A.setStage(true, song.color, 'spotlight'); A.setParty(true, song.pal); A.setEmotion('happy', 0.85);
    A.setLift(0.1, 1); A.setFraming('full');
    crew(true);
    groove(S.secs[0].dance, song.bpm);
    ui.root.classList.add('on');
    const id = G.id;
    if (!talked) { talked = true; await Promise.race([d.say(pick(LINES.open)), new Promise(r => setTimeout(r, 5000))]); }
    if (!G || G.id !== id) return;
    if (song.user) {
      G.file = new FilePlayer(ctx, rec.blob, song.an.clip || clipOf(song.an)); G.synth = G.file;
      try { await G.file.start(); } catch (e) { d.toast('The song couldn\'t start. Tap it again.'); quit(true); return; }
      G.started = true;
    } else { G.synth = new Synth(ctx); G.synth.setTempo(song.bpm); G.t0 = ctx.currentTime + 0.4; G.synth.fadeIn(G.t0); G.sched = setInterval(schedule, 40); schedule(); }
    G.run = true;
    loop();
  }
  function schedule() {
    if (!G?.run || G.paused || G.file) return;
    const c = d.voice.ctx, ahead = c.currentTime + 0.3 - G.t0, ev = G.S.ev;
    while (G.next < ev.length && ev[G.next].t <= ahead) { const e = ev[G.next++]; try { G.synth.play(e, G.t0 + e.t); } catch (er) { console.warn(er); } }
  }
  const grooveScale = (name, bpm) => { let ts = bpm / (DANCE_BPM[name] || bpm); while (ts > 1.45) ts /= 2; while (ts < 0.7) ts *= 2; return Math.max(0.85, Math.min(1.2, ts)); };
  function groove(name, bpm) { if (name) A.danceTo(name, grooveScale(name, bpm), 0.9); }

  function press(l, down, at) {
    const t = now(at);
    G.held[l] = down;
    if (down) {
      G.press[l] = G.heldAt[l] = performance.now();
      let bestN = null, bd = 9;
      for (let i = G.nextNote; i < G.S.notes.length; i++) { const n = G.S.notes[i]; if (n.t - t > WIN.good) break; if (n.hit || n.lane !== l) continue; const dt = Math.abs(n.t - t); if (dt < bd) { bd = dt; bestN = n; } }
      if (bestN && bd <= WIN.good) judge(bestN, bd <= WIN.perfect ? 'perfect' : bd <= WIN.great ? 'great' : 'good');
    } else G.relAt[l] = performance.now();
    if (!down && G.hold[l]) { const h = G.hold[l]; G.hold[l] = null; if (t < h.t + h.len - 0.12) h.broken = true; }
  }
  function judge(n, k) {
    n.hit = k; G.counts[k]++;
    G.pop = { k, t: performance.now(), lane: n.lane };
    if (k === 'miss') {
      G.combo = 0; G.missRun++; G.synth?.missLine?.(d.voice.ctx.currentTime); paintMult(); comboUI(true);
      if (G.missRun === 4) { A.setEmotion('surprised', 0.55); clearTimeout(G.emoT); G.emoT = setTimeout(() => G && A.setEmotion('happy', G.fever ? 1 : 0.85), 1300); }
      return;
    }
    G.missRun = 0; G.synth?.hitLine?.(d.voice.ctx.currentTime);
    G.combo++; G.comboT = performance.now(); G.maxCombo = Math.max(G.maxCombo, G.combo); comboUI();
    const m = Math.min(4, 1 + Math.floor(G.combo / 10)); if (m !== G.mult) { G.mult = m; paintMult(); }
    const pts = PTS[k] * G.mult * (G.fever ? 2 : 1); G.score += pts; ui.gain.textContent = '+' + pts; ui.gain.classList.remove('go'); void ui.gain.offsetWidth; ui.gain.classList.add('go');
    if (!G.fever) { G.glow = Math.min(1, G.glow + (k === 'perfect' ? 0.045 : k === 'great' ? 0.022 : 0)); paintFever(G.glow); if (G.glow >= 1) fever(); }
    if (n.len) G.hold[n.lane] = n;
    burst(n.lane, k);
    if (G.combo % 50 === 0) A.partyBeat(true);
  }
  function paintMult() { const m = G.mult, txt = '×' + m * (G.fever ? 2 : 1), was = ui.mx.textContent; ui.mx.textContent = txt; ui.mx.classList.toggle('on', m > 1 || !!G.fever); if (txt !== was && (m > 1 || G.fever)) { ui.mx.classList.remove('pop'); void ui.mx.offsetWidth; ui.mx.classList.add('pop'); } ui.num.classList.toggle('charged', m >= 3 || !!G.fever); }
  function paintFever(v) { const st = ui.fv.children; for (let i = 0; i < 5; i++) { const f = Math.max(0, Math.min(1, v * 5 - i)); st[i].style.setProperty('--f', f.toFixed(2)); st[i].classList.toggle('full', f >= 1); } ui.fv.classList.toggle('fever', !!G?.fever); }
  function fever() {
    const t = now(); G.fever = 1; G.feverUntil = t + G.S.bar * 8; G.glow = 1; G.feverAt = performance.now(); paintMult(); paintFever(1);
    A.partyFever(true); A.setEmotion('happy', 1);
    if (A.clips?.northern_soul_spin) { const sec = G.S.secs[Math.max(0, G.sec)]; A.danceMove('northern_soul_spin', 1, sec?.dance || 'northern_soul', grooveScale(sec?.dance || 'northern_soul', G.song.bpm)); }
    setTimeout(() => G && !G.photo && snap(), 1400);   // the moment for her Polaroid: mid-spin, lights going wild
  }
  function burst(lane, k) {
    const q = k === 'perfect' ? 1 : k === 'great' ? 0.8 : 0.6;
    G.bursts.push({ l: lane, t: performance.now(), k: q }); G.lamp[lane] = Math.min(1.2, G.lamp[lane] + 0.7 * q);
    for (let j = 0; j < (q > 0.9 ? 6 : 3); j++) spark(lane, 1);
  }
  // a sparkle near the pad: appears, twinkles, drifts up a little, gone
  function spark(l, b) { const a = Math.random() * Math.PI * 2, r = (b ? 0.25 + Math.random() * 0.7 : 0.2 + Math.random() * 0.55) * G.L.hw / 8; G.sparks.push({ l, ox: Math.cos(a) * r * 1.6, oy: Math.sin(a) * r * 0.5 - Math.random() * 10, vy: 14 + Math.random() * 30, t: performance.now(), life: 0.35 + Math.random() * 0.45, s: 9 + Math.random() * 12, rot: Math.random() * 0.8 }); }
  // her Polaroid: a photographer's shot from her front (never her back), a different angle and effect each song
  function snap() {
    try {
      const r = A.renderer, src = r.domElement, V = A.camera.position.constructor, B = A.bones;
      const n = (d.store.get('rh_shot', -1) + 1) % PHOTO.length; d.store.set('rh_shot', n); const s = PHOTO[n];
      const head = A.vrm.humanoid.getNormalizedBoneNode('head'), hp = B.hips.getWorldPosition(new V()), hd = head.getWorldPosition(new V());
      const fw = B.leftUpperLeg.getWorldPosition(new V()).sub(B.rightUpperLeg.getWorldPosition(new V())).cross(new V(0, 1, 0)); fw.y = 0; fw.normalize();   // which way she faces
      const foot = Math.min(B.leftFoot.getWorldPosition(new V()).y, B.rightFoot.getWorldPosition(new V()).y) - 0.05, H = hd.y + 0.24 - foot;
      const cam = A.camera.clone(), kf = Math.min(1, src.width * 1.25 / src.height), dist = H * s.span / 2 / Math.tan(s.fov * Math.PI / 360);
      const dir = fw.clone().applyAxisAngle(new V(0, 1, 0), s.yaw * Math.PI / 180);
      cam.position.set(hp.x + dir.x * dist, foot + H * s.cy, hp.z + dir.z * dist);
      cam.fov = 2 * Math.atan(Math.tan(s.fov * Math.PI / 360) / kf) * 180 / Math.PI; cam.aspect = src.width / src.height; cam.updateProjectionMatrix();
      cam.up.set(0, 1, 0); cam.lookAt(hp.x, foot + H * s.ly, hp.z); cam.rotateZ(s.roll * Math.PI / 180); cam.updateMatrixWorld();
      r.render(A.scene, cam);
      const w = 480, h = 600, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
      const sw = Math.min(src.width, src.height * w / h), sh = sw * h / w, ox = (src.width - sw) / 2, oy = (src.height - sh) / 2;
      x.drawImage(src, ox, oy, sw, sh, 0, 0, w, h);
      const toPx = p => { const q = p.clone().project(cam); return [((q.x + 1) / 2 * src.width - ox) * w / sw, ((1 - q.y) / 2 * src.height - oy) * h / sh]; };
      const top = toPx(new V(hd.x, hd.y + 0.2, hd.z)), mid = toPx(new V(hd.x, hd.y + 0.08, hd.z)), lo = toPx(new V(hd.x, hd.y - 0.02, hd.z));
      G.photo = c; G.photoFx = { k: s.fx, top, mid, hs: Math.max(30, Math.hypot(top[0] - lo[0], top[1] - lo[1]) * 1.6), roll: s.roll };
    } catch (e) { console.warn('photo', e); }
  }
  // the effect goes on at the end, so the cover can carry the final score
  function photoFx(c, f) {
    const x = c.getContext('2d'), W = 480, H = 600; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dt = new Date(), date = `'${String(dt.getFullYear()).slice(2)} ${String(dt.getMonth() + 1).padStart(2, '0')} ${String(dt.getDate()).padStart(2, '0')}`;
    const marker = (pts, lw, col) => { x.save(); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = x.lineJoin = 'round'; for (let p = 0; p < 2; p++) { x.globalAlpha = p ? 0.55 : 0.95; x.beginPath(); pts.forEach(([a, b], i) => { const j = (rnd() - 0.5) * 1.6; i ? x.lineTo(a + j, b + j) : x.moveTo(a + j, b + j); }); x.stroke(); } x.restore(); };
    const heart = (cx, cy, k, col) => { const p = []; for (let t = 0; t <= 6.3; t += 0.25) p.push([cx + k * 16 * Math.sin(t) ** 3 / 16, cy - k * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]); marker(p, 4, col); };
    const star = (cx, cy, k, col, lw = 3) => { marker([[cx, cy - k], [cx, cy + k]], lw, col); marker([[cx - k, cy], [cx + k, cy]], lw, col); };
    const stamp = () => { x.save(); x.font = 'bold 26px "Courier New",monospace'; x.textAlign = 'right'; x.fillStyle = '#ff9a3c'; x.shadowColor = 'rgba(255,120,30,.9)'; x.shadowBlur = 8; x.fillText(date, 456, 578); x.shadowBlur = 0; x.globalAlpha = 0.7; x.fillStyle = '#ffd0a0'; x.fillText(date, 456, 578); x.restore(); };
    const glow = (X, Y, R, stops) => { const g = x.createRadialGradient(X, Y, 0, X, Y, R); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, W, H); };
    const [hx, hy] = f.top;
    x.save();
    if (f.k === 'flash') {
      x.globalCompositeOperation = 'lighter';
      glow(70, 80, 300, [[0, 'rgba(255,255,255,.95)'], [0.12, 'rgba(255,250,240,.55)'], [0.45, 'rgba(255,240,230,.12)'], [1, 'rgba(0,0,0,0)']]);
      for (const [a, l] of [[0, 150], [Math.PI / 2, 110], [Math.PI / 4, 60], [-Math.PI / 4, 60]]) { x.save(); x.translate(70, 80); x.rotate(a); const g = x.createLinearGradient(-l, 0, l, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-l, -1.5, l * 2, 3); x.restore(); }
      glow(430, 250, 90, [[0, 'rgba(255,255,255,.7)'], [1, 'rgba(0,0,0,0)']]);
      x.globalCompositeOperation = 'source-over'; stamp();
    } else if (f.k === 'doodle') {
      const k = Math.min(1.6, Math.max(0.6, f.hs / 95)), cx = hx, cy = hy;   // crown sits on her head, sized to it
      const P = [[-62, 0], [-70, -52], [-34, -22], [0, -64], [34, -22], [70, -52], [62, 0], [-62, 0]].map(([a, b]) => [cx + a * k * 0.7, cy - 8 + b * k * 0.7]);
      marker(P, 5, '#ffd84a'); x.fillStyle = '#ff6fae'; for (const i of [1, 3, 5]) { x.beginPath(); x.arc(P[i][0], P[i][1] - 6, 5.5, 0, 7); x.fill(); }
      heart(80, 380, 1.6, '#ff6fae'); heart(410, 300, 1.1, '#ff6fae'); heart(395, 470, 0.8, '#fff');
      star(420, 120, 14, '#fff'); star(60, 230, 10, '#ffd84a'); star(440, 400, 8, '#fff', 2.5);
      x.save(); x.translate(60, 528); x.rotate(-0.12); x.font = `600 italic 54px 'Fraunces',Georgia,serif`; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 6; x.fillText(tr('icon.'), 0, 0); x.restore();
      marker([[190, 500], [230, 470], [262, 452]], 4, '#fff'); marker([[242, 448], [264, 451], [256, 472]], 4, '#fff');
    } else if (f.k === 'cover') {
      let g = x.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, 'rgba(10,5,20,.55)'); g.addColorStop(1, 'rgba(10,5,20,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 200);
      x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = `italic 120px 'Silk Serif',Georgia,serif`; x.fillText('Groove', 240, 100);
      x.font = '700 14px -apple-system,system-ui,sans-serif'; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText(`${tr('THE DANCE FLOOR ISSUE')}  ·  ${dt.toLocaleString(document.documentElement.lang || 'en', { month: 'short' }).toLocaleUpperCase()}`, 240, 128);
      g = x.createLinearGradient(0, 380, 0, 600); g.addColorStop(0, 'rgba(10,5,20,0)'); g.addColorStop(1, 'rgba(10,5,20,.6)'); x.fillStyle = g; x.fillRect(0, 380, W, 220);
      x.textAlign = 'left'; x.fillStyle = '#ffd84a'; x.font = `700 40px 'Fredoka',ui-rounded,system-ui`; x.fillText(fmt(f.score), 24, 470);
      x.fillStyle = '#fff'; x.font = '700 15px -apple-system,system-ui,sans-serif'; x.fillText(tr('POINTS. SHE DID THAT.'), 26, 494);
      x.font = `italic 24px 'Silk Serif',Georgia,serif`; x.fillText(f.perfect === 1 ? tr('1 perfect') : tr(`${f.perfect} perfects`), 26, 540); x.fillText(f.miss ? tr(`& only ${f.miss} oops`) : tr('& zero regrets'), 26, 566);
      x.fillStyle = '#fff'; x.fillRect(392, 520, 66, 52); x.fillStyle = '#111'; for (let X = 398; X < 452;) { const bw = 1 + Math.floor(rnd() * 3); x.fillRect(X, 526, bw, 34); X += bw + 1 + Math.floor(rnd() * 2); }
    } else if (f.k === 'leak') {
      x.fillStyle = 'rgba(255,230,200,.07)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
      glow(500, 140, 260, [[0, 'rgba(255,90,30,.85)'], [0.4, 'rgba(255,60,40,.35)'], [1, 'rgba(0,0,0,0)']]);
      const g = x.createLinearGradient(480, 0, 380, 0); g.addColorStop(0, 'rgba(255,170,60,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(380, 0, 100, H);
      glow(-20, 560, 200, [[0, 'rgba(255,120,60,.35)'], [1, 'rgba(0,0,0,0)']]);
      x.globalCompositeOperation = 'source-over'; glow(240, 300, 420, [[0.43, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.45)']]);
      try { const id = x.getImageData(0, 0, W, H), p = id.data; for (let i = 0; i < p.length; i += 4) { const n = (rnd() - 0.5) * 26; p[i] += n; p[i + 1] += n; p[i + 2] += n; } x.putImageData(id, 0, 0); } catch { }
      stamp();
    } else if (f.k === 'bubble') {
      const right = f.mid[0] < 260, bw = 196, bh = 116, bcx = right ? Math.min(W - bw / 2 - 8, f.mid[0] + 175) : Math.max(bw / 2 + 8, f.mid[0] - 175), bcy = Math.max(bh / 2 + 10, Math.min(260, f.mid[1] + 40));
      const tx = f.mid[0] + (right ? 34 : -34), ty = f.mid[1] + 34, side = right ? -1 : 1, ex = bcx + side * bw * 0.36, ey = bcy + bh * 0.22;
      x.fillStyle = '#fff'; x.strokeStyle = '#2a1840'; x.lineWidth = 4; x.lineJoin = 'round';
      x.beginPath(); x.ellipse(bcx, bcy, bw / 2, bh / 2, -0.06, 0, 7); x.moveTo(ex, ey - 10); x.quadraticCurveTo(tx - side * 10, ty - 6, tx, ty); x.quadraticCurveTo(ex + side * 6, ey + 4, ex + side * 22, ey + 4);
      x.fill(); x.stroke(); x.beginPath(); x.ellipse(bcx, bcy, bw / 2 - 2, bh / 2 - 2, -0.06, 0, 7); x.fill();
      const ln = twoLines(tr(BUBBLES[Math.floor(Math.random() * BUBBLES.length)]));
      x.fillStyle = '#2a1840'; x.font = `700 25px 'Fredoka',ui-rounded,system-ui`; x.textAlign = 'center'; x.fillText(ln[0], bcx, bcy - 6); x.fillText(ln[1], bcx, bcy + 24);
      star(right ? 90 : 390, 110, 9, '#fff', 2.5); star(right ? 60 : 420, 160, 5, '#ffd84a', 2);
    }
    x.restore();
  }

  function pause(on) {
    if (!G?.run || G.over) return;
    G.paused = on; const c = d.voice.ctx;
    if (on) { if (G.file) G.file.el.pause(); else c.suspend?.(); ui.pause.classList.add('on'); A.paused = true; }
    else { ui.pause.classList.remove('on'); A.paused = false; if (G.file) G.file.el.play().catch(() => { }); else c.resume?.(); }
  }
  function musicLanes(S, song) {
    if (!song.user) { const M = { kick: [0, 1], clap: [1, 0.85], snare: [1, 0.5], chat: [2, 0.35], ohat: [2, 0.5], pluck: [3, 0.8], lead: [3, 0.8], brass: [3, 0.8] }; return S.ev.filter(e => M[e.k] || (e.k === 'arp' && e.line)).map(e => ({ t: e.t, l: e.k === 'arp' ? 3 : M[e.k][0], k: e.k === 'arp' ? 0.4 : M[e.k][1] * (e.v ?? 1) })); }
    const hs = clipView(song.an).hits, bs = hs.map(h => h[2]).sort((a, b) => a - b), q = f => bs[Math.floor(bs.length * f)] ?? 50, Q = [q(0.25), q(0.5), q(0.75)];
    return hs.map(h => ({ t: h[0] / 1000, l: h[2] < Q[0] ? 0 : h[2] < Q[1] ? 1 : h[2] < Q[2] ? 2 : 3, k: Math.min(0.9, 0.25 + h[1] / 100 * 0.15) }));
  }
  // the song's shape: our songs from how much is playing, yours from how loud each bar is
  function paintWave(S, song) {
    const N = 40, a = new Float32Array(N);
    if (song.user) { const bars = clipView(song.an).bars; for (let i = 0; i < N; i++) { const f = i / N * bars.length, j = Math.floor(f); a[i] = bars[j] ?? 0; } }
    else { const W = { kick: 1, clap: 0.6, snare: 0.45, bass: 0.5, lead: 0.7, pluck: 0.55, brass: 0.7, stab: 0.3, clav: 0.3, arp: 0.25, pad: 0.25, crash: 0.6, impact: 0.8 }; for (const e of S.ev) { const i = Math.min(N - 1, Math.floor(e.t / S.dur * N)); a[i] += (W[e.k] || 0.1) * (e.v ?? 1); } }
    const mx = Math.max(...a, 1e-6), mn = Math.min(...a), rg = Math.max(1e-6, mx - mn);   // the song's own quiet-to-loud range, so its shape shows
    ui.wave.innerHTML = [...a].map((v, i) => `<i style="--h:${(0.16 + 0.84 * Math.pow((v - mn) / rg, 0.9)) * (0.92 + 0.08 * Math.sin(i * 2.7))}"></i>`).join('');
    G.waveN = N; G.waveAt = -1;
  }
  const setProg = u => { const N = G?.waveN || 0; if (!N) return; const k = Math.floor(u * N); if (k === G.waveAt) { ui.wave.children[k]?.style.setProperty('--f', (u * N - k).toFixed(2)); return; } G.waveAt = k; [...ui.wave.children].forEach((b, i) => { b.classList.toggle('on', i < k); b.classList.toggle('now', i === k); b.style.setProperty('--f', i === k ? (u * N - k).toFixed(2) : i < k ? 1 : 0); }); };
  // the combo, top left: it punches on every hit, calls out milestones, and falls away when it breaks
  // the score: chunky numerals, each digit its own slot that drops in when it changes (at most every 140 ms, so fast digits just tick)
  const slots = []; let prevScore = '';
  function paintScore(v) { const str = fmt(v); if (str === prevScore) return; prevScore = str;
    while (slots.length < str.length) { const e = document.createElement('span'); ui.num.prepend(e); slots.unshift({ e, ch: '', at: 0 }); }
    while (slots.length > str.length) slots.shift().e.remove();
    const tn = performance.now(); [...str].forEach((ch, i) => { const q = slots[i]; if (q.ch === ch) return; q.ch = ch; q.e.textContent = ch; if (tn - q.at > 140) { q.at = tn; q.e.classList.remove('roll'); void q.e.offsetWidth; q.e.classList.add('roll'); } }); }
  // the combo, a style meter on the left: each number slams in, ranks slam up (Nice! Sweet! Dreamy! Wild! Unstoppable!),
  // a glow breathes behind it with the streak, a ripple and a line of light punch out on every hit, it hums between hits,
  // comes back hard after a break, and shatters when it breaks
  const TIERS = [[10, 'Nice!', 1], [25, 'Sweet!', 2], [50, 'Dreamy!', 3], [75, 'Wild!', 3], [100, 'Unstoppable!', 4]];
  function comboUI(broke) {
    const el = ui.cb, c = G.combo, n = ui.cbn;
    if (broke) { const was = G.lastCombo; G.lastCombo = 0; G.tension = 0; G.rankWord = ''; G.tier = 0;
      if (was >= 3 && el.classList.contains('on')) { const r = n.getBoundingClientRect();
        for (let i = 0; i < 3; i++) { const sh = document.createElement('span'); sh.className = 'cbshard'; sh.textContent = was; sh.style.left = r.left + 'px'; sh.style.top = r.top + 'px';
          sh.style.clipPath = `polygon(${i * 33}% 0,${(i + 1) * 33 + 6}% 0,${(i + 1) * 33 - 4}% 100%,${i * 33 - 8}% 100%)`; sh.style.setProperty('--dx', ((i - 1) * 22) + 'px'); sh.style.setProperty('--dr', ((i - 1) * 18 + (Math.random() - 0.5) * 10) + 'deg'); ui.root.appendChild(sh); setTimeout(() => sh.remove(), 800); } }
      el.classList.remove('on'); el.dataset.t = ''; ui.rank.innerHTML = ''; return; }
    G.lastCombo = c; G.tension = Math.min(1, (G.tension || 0) + 0.22); if (c < 3) return;
    if (!el.classList.contains('on')) { el.classList.add('on'); el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }   // (back) in: comes in hard
    n.textContent = c; n.style.setProperty('--jr', ((Math.random() - 0.5) * 9).toFixed(1) + 'deg'); n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit');
    for (let k = 0; k < ((G.tier || 0) >= 3 ? 2 : 1); k++) setTimeout(() => { const w = document.createElement('span'); w.className = 'wave2'; n.parentNode.insertBefore(w, n); setTimeout(() => w.remove(), 820); }, k * 90);
    ui.powI.classList.remove('hit'); ui.powB.classList.remove('hit'); void ui.powI.offsetWidth; ui.powI.classList.add('hit'); ui.powB.classList.add('hit');
    const T = TIERS.filter(([m]) => c >= m).pop();
    if (T && T[1] !== G.rankWord) { G.rankWord = T[1]; G.tier = T[2]; el.dataset.t = T[2];
      const old = ui.rank.querySelector('b'); if (old) { old.className = 'out'; setTimeout(() => old.remove(), 300); }
      const b = document.createElement('b'); b.textContent = T[1]; b.className = 'in'; ui.rank.appendChild(b); el.classList.remove('jolt'); void el.offsetWidth; el.classList.add('jolt'); }
  }
  // ---------- each frame
  function loop() {
    if (!G?.run) return;
    G.raf = requestAnimationFrame(loop);
    if (G.paused) return;
    const t = now(), S = G.S;
    while (G.nextNote < S.notes.length && (S.notes[G.nextNote].hit || S.notes[G.nextNote].t < t - WIN.good - 0.09)) { const n = S.notes[G.nextNote]; if (!n.hit) judge(n, 'miss'); G.nextNote++; }
    for (let l = 0; l < 4; l++) { const h = G.hold[l]; if (!h) continue; if (t >= h.t + h.len) { G.hold[l] = null; h.done = true; G.score += Math.round(h.len * 60) * G.mult * (G.fever ? 2 : 1); burst(l, 'great'); } else if (Math.random() < 0.3) spark(l, 0); }
    // the music lights the lanes, each its own part: kick, claps, hats, melody (your songs: deep hits left, bright hits right)
    { const tn = performance.now(), dt = Math.min(0.05, (tn - (G.lastMs || tn)) / 1000); G.lastMs = tn; G.dt = dt;
      if (!G.mq) G.mq = musicLanes(S, G.song);
      while (G.mi < G.mq.length && G.mq[G.mi].t <= t) { const e = G.mq[G.mi++]; if (t - e.t < 0.2) G.mus[e.l] = Math.min(1, G.mus[e.l] + e.k * 0.8); }
      for (let l = 0; l < 4; l++) { G.mus[l] *= Math.exp(-dt * 3.4); G.lglow[l] += (G.mus[l] - G.lglow[l]) * (1 - Math.exp(-dt * (G.mus[l] > G.lglow[l] ? 16 : 4)));
        G.prs[l] += ((G.held[l] ? 1 : 0) - G.prs[l]) * (1 - Math.exp(-dt * (G.held[l] ? 26 : 7)));
        const tg = G.held[l] ? 0.45 + 0.35 * Math.min(1, (tn - G.heldAt[l]) / 900) : 0; G.lamp[l] = G.held[l] ? G.lamp[l] + (Math.max(tg, G.lamp[l]) - G.lamp[l]) * (1 - Math.exp(-dt * 18)) : G.lamp[l] * Math.exp(-dt * 3.2);
        if (G.held[l] && Math.random() < dt * 9) spark(l, 0); } }
    const beatLen = S.st * 4, beat = Math.floor((t - (G.song.user ? G.song.an.off : 0)) / beatLen);
    if (beat !== G.beat && t >= 0) { G.beat = beat; A.partyBeat(beat % 4 === 0); countdown(t); }
    const si = S.secs.findIndex(s => t >= s.t0 && t < s.t1);
    if (si !== G.sec && si >= 0) { G.sec = si; const sec = S.secs[si]; if (!A.dmBack) groove(sec.dance, G.song.bpm); A.partyColors(si % 2 ? [...G.song.pal.slice(2), ...G.song.pal.slice(0, 2)] : G.song.pal); }
    if (G.fever && t >= G.feverUntil) { G.fever = 0; G.glow = 0; A.partyFever(false); A.setEmotion('happy', 0.85); paintMult(); paintFever(0); }
    if (G.fever) paintFever((G.feverUntil - t) / (S.bar * 8));
    if (!G.photo && t > S.dur * 0.62) snap();
    // the score rolls up to its new value instead of jumping
    if (G.shown !== G.score) { G.shown += (G.score - G.shown) * Math.min(1, (G.dt || 0.016) * 9); if (Math.abs(G.score - G.shown) < 1) G.shown = G.score; paintScore(G.shown); }
    G.tension = Math.max(0, (G.tension || 0) - (G.dt || 0.016) * 0.55);
    ui.aura.style.setProperty('--a', (0.5 + 0.5 * G.tension).toFixed(3)); ui.aura.style.setProperty('--s', (0.75 + 0.55 * G.tension).toFixed(3));
    { const amp = G.combo >= 3 ? G.tension * (0.5 + (G.tier || 0) * 0.55) : 0, ln = ui.cbn.parentNode; ln.style.transform = amp > 0.05 ? `translate(${((Math.random() - 0.5) * amp).toFixed(2)}px,${((Math.random() - 0.5) * amp).toFixed(2)}px)` : ''; }   // it hums between hits
    setProg(Math.max(0, Math.min(1, t / S.dur)));
    draw(t);
    if (G.file) G.file.tail(S.dur - t);
    if (!G.over && (t > S.dur + (G.file ? 0.2 : 0.6) || (G.file && G.file.el.ended))) finish();
  }
  function countdown(t) {
    const S = G.S, first = S.notes[0]?.t ?? 4, beatLen = S.st * 4, k = Math.round((first - t) / beatLen);
    const show = (txt, big) => { ui.count.textContent = txt; ui.count.className = 'rhcount' + (big ? ' big' : ''); void ui.count.offsetWidth; ui.count.classList.add('on'); };
    if (G.cd == null) { G.cd = 1; show(G.song.title, false); return; }
    if (k >= 1 && k <= 3 && G.cd !== k) { G.cd = k; show(String(k), true); }
    else if (k === 0 && G.cd !== 0) { G.cd = 0; show('Let\'s dance!', true); }
  }

  // ---------- drawing: frosted glass highway, pastel pills, stars
  const spring = (t, k = 14, w = 20) => 1 - Math.exp(-k * t) * Math.cos(w * t);   // 0 → 1 with one soft overshoot
  function draw(t) {
    const L = G.L, x = ui.cv.getContext('2d'), S = G.S, lead = S.lead, nowMs = performance.now(), F = G.fever, dpr = L.dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, L.W, L.H); x.imageSmoothingQuality = 'high';
    const zN = -0.12, pN = P(zN), pF = P(1), hwAt = s => L.hw / 2 * s, hue = nowMs / 20;
    const bp = ((t - (G.song.user ? G.song.an.off : 0)) / (S.st * 4)) % 1, pulse = Math.max(0, 1 - Math.max(0, bp) * 3.2);
    // lay a soft sprite onto a lane (lane may be fractional: its borders), from z0 near to z1 far, in perspective
    const onLane = (spr, l, z0, z1, wf) => { const p0 = P(z0), p1 = P(z1), c0 = laneX(l, p0.s), c1 = laneX(l, p1.s), w = L.hw / 4 * wf * (p0.s * 0.6 + p1.s * 0.4);
      x.setTransform(dpr * w, 0, dpr * (c0 - c1), dpr * (p0.y - p1.y), dpr * (c1 - w / 2), dpr * p1.y); x.drawImage(spr, 0, 0, 1, 1); x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const road = () => { x.beginPath(); x.moveTo(L.cx - hwAt(pF.s), pF.y); x.lineTo(L.cx + hwAt(pF.s), pF.y); x.lineTo(L.cx + hwAt(pN.s), pN.y); x.lineTo(L.cx - hwAt(pN.s), pN.y); x.closePath(); };
    // the glass
    road(); const bg = x.createLinearGradient(0, pF.y, 0, pN.y); bg.addColorStop(0, 'rgba(36,20,60,0)'); bg.addColorStop(0.3, 'rgba(30,16,52,.45)'); bg.addColorStop(1, F ? 'rgba(60,40,30,.62)' : 'rgba(36,20,62,.62)'); x.fillStyle = bg; x.fill();
    // each lane a slab of glass lit from within: the music raises and lowers its glow smoothly, pressing lights it fully,
    // light gathers along its inside edges and a soft sheen crosses its surface
    x.save(); road(); x.clip();
    const slab = (l, z0, z1, gap) => { const a = P(z0), b = P(z1), L0 = l - 0.5 + gap, L1 = l + 0.5 - gap; x.beginPath(); x.moveTo(laneX(L0, b.s), b.y); x.lineTo(laneX(L1, b.s), b.y); x.lineTo(laneX(L1, a.s), a.y); x.lineTo(laneX(L0, a.s), a.y); x.closePath(); return [a, b]; };
    for (let l = 0; l < 4; l++) {
      const li = F ? 4 : l, col = LIGHT[li], e = Math.min(1.25, 0.08 + G.lamp[l] * 0.4 + G.lglow[l] * 0.34 + G.prs[l] * 0.75); if (!(e >= 0.02)) continue;
      const [a, b] = slab(l, -0.1, 1, 0.03), g = x.createLinearGradient(0, b.y, 0, a.y), rg = c => { const n = parseInt(col.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${c.toFixed(3)})`; };
      g.addColorStop(0, rg(0)); g.addColorStop(0.35, rg(0.12 * e)); g.addColorStop(0.85, rg(0.32 * e)); g.addColorStop(1, rg(0.42 * e)); x.globalAlpha = 1; x.fillStyle = g; x.fill();
      const eg = x.createLinearGradient(0, b.y, 0, a.y); eg.addColorStop(0, rg(0)); eg.addColorStop(1, rg(Math.min(0.9, 0.5 * e))); x.strokeStyle = eg; x.lineWidth = 1.4; x.stroke();
      x.globalAlpha = Math.min(1, e * 0.55); onLane(SPR['lamp' + li], l, -0.04, 0.55 + 0.35 * Math.min(1, e), 1.05);
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = Math.min(0.8, e * 0.45); onLane(SPR['edge' + li], l - 0.44, -0.06, 0.9, 0.3); onLane(SPR['edge' + li], l + 0.44, -0.06, 0.9, 0.3);
      if (G.prs[l] > 0.01) { x.globalAlpha = G.prs[l] * 0.6; onLane(SPR['edge' + li], l - 0.5, -0.03, 0.95, 0.42); onLane(SPR['edge' + li], l + 0.5, -0.03, 0.95, 0.42); }
      x.save(); slab(l, -0.1, 1, 0.03); x.clip(); const sa = P(0.05), sb = P(0.6), sg = x.createLinearGradient(laneX(l - 0.5, sa.s), sa.y, laneX(l + 0.5, sb.s), sb.y);
      sg.addColorStop(0.3, 'rgba(255,255,255,0)'); sg.addColorStop(0.48, `rgba(255,255,255,${(0.05 + 0.09 * Math.min(1, e)).toFixed(3)})`); sg.addColorStop(0.62, 'rgba(255,255,255,0)'); x.globalAlpha = 1; x.fillStyle = sg; x.fillRect(0, 0, L.W, L.H); x.restore();
      x.globalCompositeOperation = 'source-over';
    }
    x.restore(); x.globalAlpha = 1;
    // dotted lane lines
    x.setLineDash([2, 7]); x.lineWidth = 1.2; x.lineCap = 'round';
    for (let i = 1; i < 4; i++) { const g = x.createLinearGradient(0, pF.y, 0, pN.y); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.3)'); x.strokeStyle = g; x.beginPath(); x.moveTo(L.cx + (i - 2) * L.hw / 4 * pF.s, pF.y); x.lineTo(L.cx + (i - 2) * L.hw / 4 * pN.s, pN.y); x.stroke(); }
    x.setLineDash([]);
    // iridescent rails (rainbow in Fever), flaring a little on the beat
    for (const sd of [-1, 1]) { const g = x.createLinearGradient(0, pF.y, 0, pN.y);
      if (F) { g.addColorStop(0, `hsla(${hue % 360},90%,75%,0)`); g.addColorStop(0.35, `hsl(${(hue + 60) % 360},90%,75%)`); g.addColorStop(0.7, `hsl(${(hue + 160) % 360},90%,78%)`); g.addColorStop(1, `hsl(${(hue + 260) % 360},90%,80%)`); }
      else { g.addColorStop(0, 'rgba(159,196,255,0)'); g.addColorStop(0.4, '#9fc4ff'); g.addColorStop(0.72, '#ff9ccf'); g.addColorStop(1, '#ffe08a'); }
      x.strokeStyle = g; x.lineCap = 'round'; x.globalAlpha = 0.3 + 0.28 * pulse; x.lineWidth = 9; x.beginPath(); x.moveTo(L.cx + sd * hwAt(pF.s), pF.y); x.lineTo(L.cx + sd * hwAt(pN.s), pN.y); x.stroke(); x.globalAlpha = 1; x.lineWidth = 3; x.stroke(); }
    // notes (a held note's tail gives way to its light)
    const notes = S.notes; let i0 = G.nextNote; while (i0 > 0 && notes[i0 - 1].len && notes[i0 - 1].t + notes[i0 - 1].len > t) i0--;
    const vis = []; for (let i = Math.max(0, i0 - 6); i < notes.length; i++) { const n = notes[i]; if (n.t - t > lead) break; if (n.t + (n.len || 0) < t - 0.3) continue; vis.push(n); }
    for (const n of vis) {
      if (!n.len || G.hold[n.lane] === n) continue;
      const live = n.hit && n.hit !== 'miss' && !n.broken, zA = Math.max(live ? 0 : zN, (n.t - t) / lead), zB = Math.min(1, (n.t + n.len - t) / lead); if (zB <= zA || zB < 0 || n.done) continue;
      const a = P(zA), b = P(zB), wa = L.hw / 4 * 0.34 * a.s, wb = L.hw / 4 * 0.34 * b.s, dead = n.hit === 'miss' || n.broken, col = F ? '#ffe08a' : LANES[n.lane];
      x.beginPath(); x.moveTo(laneX(n.lane, b.s) - wb, b.y); x.lineTo(laneX(n.lane, b.s) + wb, b.y); x.lineTo(laneX(n.lane, a.s) + wa, a.y); x.lineTo(laneX(n.lane, a.s) - wa, a.y); x.closePath();
      const g = x.createLinearGradient(0, b.y, 0, a.y); g.addColorStop(0, dead ? 'rgba(200,190,220,.06)' : col + '22'); g.addColorStop(1, dead ? 'rgba(200,190,220,.16)' : col + '88'); x.fillStyle = g; x.fill();
      x.strokeStyle = dead ? 'rgba(255,255,255,.15)' : 'rgba(255,255,255,.6)'; x.lineWidth = 1.3; x.stroke();
    }
    for (let j = vis.length - 1; j >= 0; j--) {
      const n = vis[j]; if (n.hit && n.hit !== 'miss') continue;
      const z = (n.t - t) / lead; if (z < zN) continue;
      const p = P(z), w = L.hw / 4 * 0.92 * p.s, h = w * 64 / 240, X = laneX(n.lane, p.s);
      x.globalAlpha = n.hit === 'miss' ? 0.22 * Math.min(1, (1 - z) * 5) : Math.min(1, (1 - z) * 5); x.drawImage(SPR['pill' + (F ? 4 : n.lane)], X - w / 2, p.y - h / 2, w, h); x.globalAlpha = 1;
    }
    // the judgement line, faint behind the docks
    const lg = x.createLinearGradient(L.cx - L.hw / 2, 0, L.cx + L.hw / 2, 0); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.12, 'rgba(255,255,255,.85)'); lg.addColorStop(0.88, 'rgba(255,255,255,.85)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    x.globalAlpha = 0.6; x.fillStyle = lg; x.fillRect(L.cx - L.hw / 2, L.hitY - 0.8, L.hw, 1.6); x.globalAlpha = 1;
    // the docks: capsules the size of a note, so a note settles into its dock at the moment to press; bright bracket ends,
    // a point of light at the centre; pressed, it fills with light and squeezes in a little, like a key going down
    for (let l = 0; l < 4; l++) {
      const pr = G.prs[l], col = LIGHT[F ? 4 : l], X = laneX(l, 1), w = L.hw / 4 * 0.92 * (1 - 0.06 * pr), h = w * 44 / 220 * (1 - 0.12 * pr), r = h / 2, Lx = X - w / 2, Rx = X + w / 2, T = L.hitY - h / 2, B = L.hitY + h / 2;
      x.beginPath(); x.roundRect(Lx, T, w, h, r); x.fillStyle = `rgba(255,255,255,${(0.07 + 0.1 * pr).toFixed(3)})`; x.fill();
      if (pr > 0.01) { const fg = x.createLinearGradient(Lx, 0, Rx, 0), n = parseInt(col.slice(1), 16), c = `${n >> 16},${(n >> 8) & 255},${n & 255}`; fg.addColorStop(0, `rgba(${c},${(0.55 * pr).toFixed(3)})`); fg.addColorStop(0.5, `rgba(255,255,255,${(0.7 * pr).toFixed(3)})`); fg.addColorStop(1, `rgba(${c},${(0.55 * pr).toFixed(3)})`); x.fillStyle = fg; x.fill(); }
      x.lineWidth = 1; x.strokeStyle = LANES[l] + (pr > 0.3 ? 'aa' : '5a'); x.stroke();
      x.lineWidth = 2.4; x.lineCap = 'round'; x.strokeStyle = pr > 0.5 ? '#fff' : LANES[l]; x.shadowColor = col; x.shadowBlur = 6 + 10 * pr; const cap = 0.55 + 0.15 * pr;
      x.beginPath(); x.arc(Lx + r, L.hitY, r, Math.PI / 2 + 0.25, Math.PI * 1.5 - 0.25); x.moveTo(Lx + r, T); x.lineTo(Lx + r + h * cap, T); x.moveTo(Lx + r, B); x.lineTo(Lx + r + h * cap, B); x.stroke();
      x.beginPath(); x.arc(Rx - r, L.hitY, r, -Math.PI / 2 + 0.25, Math.PI / 2 - 0.25); x.moveTo(Rx - r, T); x.lineTo(Rx - r - h * cap, T); x.moveTo(Rx - r, B); x.lineTo(Rx - r - h * cap, B); x.stroke();
      x.shadowBlur = 0; x.beginPath(); x.arc(X, L.hitY, 2.2 + 1.4 * pr, 0, Math.PI * 2); x.fillStyle = pr > 0.3 ? '#fff' : LANES[l] + 'e6'; x.fill();
    }
    // the light: a glow under your thumb that grows while you hold; a long note held becomes a slab of light that ripples,
    // lively when grabbed and calmer the longer you hold; a hit bursts up as a plume and dissolves upward; sparkles
    x.globalCompositeOperation = 'lighter';
    for (let l = 0; l < 4; l++) {
      const li = F ? 4 : l, X = laneX(l, 1), lw = L.hw / 4, sinceUp = (nowMs - G.relAt[l]) / 1000, hT = (nowMs - G.heldAt[l]) / 1000;
      const thumb = G.held[l] ? Math.min(1, hT / 0.06) : (G.relAt[l] > G.heldAt[l] ? Math.max(0, Math.exp(-sinceUp / 0.12)) : 0), grow = G.held[l] ? 1 + 0.6 * (1 - Math.exp(-hT / 0.7)) : 1;
      if (thumb > 0.01) { const r = lw * 0.95 * grow; x.globalAlpha = thumb * 0.8; x.drawImage(SPR['halo' + li], X - r, L.hitY - r * 0.45, r * 2, r * 0.9); }
      const h = G.hold[l]; if (!h || t > h.t + h.len) continue;
      const zEnd = Math.min(1, (h.t + h.len - t) / lead); if (zEnd < 0.02) continue;
      const settle = Math.exp(-hT / 0.75), amp = 1.6 + 7 * settle, freq = 9 + 22 * settle, spd = 4 + 10 * settle, N = 44, p0 = P(0), p1 = P(zEnd);
      const shape = (wf, ph) => { const Lp = [], Rp = []; for (let i = 0; i <= N; i++) { const z = zEnd * i / N, p = P(z), c = laneX(l, p.s), w = lw * 0.38 * p.s * wf, tip = Math.pow(Math.min(1, (zEnd - z) / 0.1), 0.6), base = Math.min(1, z / 0.03 + 0.4);
          const wav = Math.sin(z * freq - hT * spd * 2 + ph) * amp * p.s, bre = Math.sin(z * freq * 0.6 - hT * spd * 1.3 + ph * 1.7) * amp * 0.45 * p.s; Lp.push([c - (w + bre) * tip * base + wav, p.y]); Rp.push([c + (w + bre) * tip * base + wav, p.y]); }
        x.beginPath(); Lp.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); for (let i = Rp.length - 1; i >= 0; i--) x.lineTo(Rp[i][0], Rp[i][1]); x.closePath(); };
      const n = parseInt(LIGHT[li].slice(1), 16), cc = `${n >> 16},${(n >> 8) & 255},${n & 255}`;
      for (let k = 0; k < 14; k++) { const q = k / 13, wf = 2.1 * (1 - q) + 0.1 * q, al = 0.035 + 0.055 * q * q, c = q > 0.72 ? '255,255,255' : cc; shape(wf, q * 1.6);
        const g = x.createLinearGradient(0, p1.y, 0, p0.y); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.3, `rgba(${c},${(al * 0.75).toFixed(4)})`); g.addColorStop(1, `rgba(${c},${al.toFixed(4)})`); x.globalAlpha = 1; x.fillStyle = g; x.fill(); }
    }
    for (let i = G.bursts.length - 1; i >= 0; i--) { const b = G.bursts[i], age = (nowMs - b.t) / 1000, life = 0.55 + 0.15 * b.k; if (age > life) { G.bursts.splice(i, 1); continue; }
      const li = F ? 4 : b.l, X = laneX(b.l, 1), lw = L.hw / 4, I = (1 - Math.exp(-age / 0.018)) * Math.exp(-Math.max(0, age - 0.03) / (0.13 + 0.09 * b.k)) * b.k, rise = 1 - Math.exp(-age / 0.11), hh = (190 + 150 * b.k) * (0.55 + 0.7 * rise), ww = lw * (0.95 - 0.25 * rise);
      x.globalAlpha = Math.min(1, I * 1.4); x.drawImage(SPR['plume' + li], X - ww / 2, L.hitY - hh + 10, ww, hh);
      x.globalAlpha = Math.min(1, I * 0.6); x.drawImage(SPR['plume' + li], X - ww * 1.2, L.hitY - hh * 1.35 + 10, ww * 2.4, hh * 1.35);
      const r = lw * (0.9 + 0.8 * rise); x.globalAlpha = Math.min(1, I); x.drawImage(SPR['halo' + li], X - r, L.hitY - r * 0.42, r * 2, r * 0.84); }
    for (let i = G.sparks.length - 1; i >= 0; i--) { const q = G.sparks[i], age = (nowMs - q.t) / 1000; if (age > q.life) { G.sparks.splice(i, 1); continue; }
      const u = age / q.life, tw = Math.sin(u * Math.PI), X = laneX(q.l, 1) + q.ox, Y = L.hitY + q.oy - q.vy * age, s2 = q.s * (0.5 + 0.5 * tw);
      x.save(); x.translate(X, Y); x.rotate(q.rot + age * 0.8); x.globalAlpha = tw; x.drawImage(SPR.glint, -s2, -s2, s2 * 2, s2 * 2); x.globalAlpha = tw * 0.6; x.drawImage(SPR['halo' + (F ? 4 : q.l)], -s2 * 0.8, -s2 * 0.8, s2 * 1.6, s2 * 1.6); x.restore(); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    // judgement: PERFECT pops in pastel rainbow, GREAT/GOOD in one colour, MISS small and soft
    const pp = G.pop;
    if (pp) { const age = (nowMs - pp.t) / 1000;
      if (age < 0.62) {
        const Y = L.hitY - 70, a = age < 0.42 ? 1 : 1 - (age - 0.42) / 0.2, sc = pp.k === 'miss' ? 1 : 0.72 + 0.28 * spring(age * 1.4);
        x.save(); x.globalAlpha = a; x.translate(L.cx, Y - (pp.k === 'miss' ? -6 * age : 4 * age)); x.scale(sc, sc);
        const label = { perfect: tr('PERFECT'), great: tr('GREAT'), good: tr('GOOD'), miss: tr('MISS') }[pp.k];
        x.font = `700 ${pp.k === 'miss' ? 20 : 30}px ${FF}`; x.letterSpacing = /[A-Za-z]/.test(label) ? '2px' : '0px';   // spacing would break joined scripts like Arabic
        if (pp.k === 'perfect') { const tw = x.measureText(label).width, g = x.createLinearGradient(-tw / 2, 0, tw / 2, 0); ['#ffc6e6', '#fff1b8', '#c8ffe8', '#d2e4ff', '#ecd4ff'].forEach((c, i) => g.addColorStop(i / 4, c));
          x.globalCompositeOperation = 'lighter'; x.globalAlpha = a * 0.55; x.drawImage(SPR.halo0, -tw * 0.75, -36, tw * 1.5, 44); x.globalAlpha = a; x.globalCompositeOperation = 'source-over';   // a soft glow behind the word
          x.fillStyle = g; x.fillText(label, 0, 0);
          x.globalCompositeOperation = 'lighter'; const r = 9 + 3 * Math.sin(age * 20); x.drawImage(SPR.glint, tw / 2 + 2, -28, r * 2.4, r * 2.4); x.globalCompositeOperation = 'source-over'; }
        else { x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = 'rgba(20,10,40,.35)'; x.strokeText(label, 0, 0); x.fillStyle = { great: '#b9f7de', good: '#ffe6a8', miss: 'rgba(225,210,240,.6)' }[pp.k]; x.fillText(label, 0, 0); }
        x.letterSpacing = '0px'; x.restore();
      } }
    // Fever banner
    if (G.feverAt) { const age = (nowMs - G.feverAt) / 1000; if (age < 1.7) { const sc = 0.6 + 0.4 * spring(age * 1.2), a = age < 1.25 ? 1 : (1.7 - age) / 0.45;
      x.save(); x.globalAlpha = a; x.translate(L.cx, L.farY - 24); x.scale(sc, sc); x.font = `700 40px ${FF}`; const fv = tr('FEVER') + ' ✦'; x.letterSpacing = /[A-Za-z]/.test(fv) ? '3px' : '0px';
      const g = x.createLinearGradient(-110, 0, 110, 0); for (let k = 0; k < 5; k++) g.addColorStop(k / 4, `hsl(${(hue + k * 70) % 360},95%,80%)`); x.globalCompositeOperation = 'lighter'; x.globalAlpha = a * 0.6; x.drawImage(SPR.halo4, -150, -52, 300, 64); x.globalAlpha = a; x.globalCompositeOperation = 'source-over'; x.fillStyle = g; x.fillText(fv, 0, 0); x.restore(); } }
  }
  // ---------- camera crew
  function crew(on) {
    if (!on) { const c = A.camHook && A._crew; if (c) c.leaving = performance.now(); return; }
    const _v = new THREE.Vector3(), _l = new THREE.Vector3(), hipS = new THREE.Vector3(), headS = new THREE.Vector3();
    const st = { leaving: 0, w: 0, init: false, punch: 0 }; A._crew = st;
    A.camHook = dt => {
      const cam = A.camera, h = A.headY || 1.5;
      const hip = A.bones?.hips?.getWorldPosition(_v); const head = A.vrm?.humanoid?.getRawBoneNode('head')?.getWorldPosition(_l);
      const k = s => 1 - Math.exp(-s * dt);
      // which way she faces now, compared with facing you at the start (dances turn her round): the crew stays in front
      const hq = A.bones?.hips?.getWorldQuaternion(new THREE.Quaternion()), fw = hq ? new THREE.Vector3(0, 0, 1).applyQuaternion(hq) : null, ang = fw ? Math.atan2(fw.x, fw.z) : 0;
      if (!st.init) { if (hip) hipS.copy(hip); if (head) headS.copy(head); st.base = ang; st.face = 0; st.init = true; }
      let dA = ang - st.base; dA = Math.atan2(Math.sin(dA), Math.cos(dA)); let dd = dA - st.face; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); st.face += dd * k(1.1);
      if (hip) hipS.lerp(hip, k(2.2)); if (head) headS.lerp(head, k(3));
      let shot = SHOTS.wide, u = 0.5, glide = 0;
      if (G?.S && (G.t0 || G.started)) {
        const t = now(), S = G.S, si = Math.max(0, S.secs.findIndex(s => t >= s.t0 && t < s.t1)), sec = S.secs[si] || S.secs[0];
        const list = G.fever ? [['orbit', 2], ['low', 2], ['orbitR', 2], ['lowL', 2]] : CUTS[sec.n] || CUTS.verse;
        const barIn = Math.max(0, (t - sec.t0) / S.bar); let acc = 0, j = 0; const tot = list.reduce((a, c) => a + c[1], 0), bi = barIn % tot;
        for (j = 0; j < list.length; j++) { if (bi < acc + list[j][1]) break; acc += list[j][1]; }
        j = Math.min(j, list.length - 1); shot = SHOTS[list[j][0]]; u = Math.max(0, Math.min(1, (bi - acc) / list[j][1]));
        if (list[j][2]) glide = 1;
        if (t < 0) { shot = SHOTS.crane; u = 0; }
        if (sec.n === 'chorus' || G.fever) { const bpp = (t / (S.st * 4)) % 1; st.punch = Math.max(0, 1 - bpp * 4); } else st.punch *= 0.9;
      }
      const Lr = (a, w) => a[0] + (a[1] - a[0]) * w, e = u * u * (3 - 2 * u), w = 0.15 * u + 0.85 * e;
      const yaw = THREE.MathUtils.degToRad(Lr(shot.yaw, w)) + st.face * 0.85, pitch = THREE.MathUtils.degToRad(Lr(shot.pitch, w)), fov = shot.fov;
      const full = (h * 1.9) / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)));
      const dist = full * Lr(shot.dist, w), lookY = h * Lr(shot.look, w);
      const tgt = shot.head ? new THREE.Vector3(headS.x, headS.y - 0.04, headS.z) : new THREE.Vector3(hipS.x * 0.7, lookY, hipS.z * 0.5);
      const t2 = performance.now() / 1000;
      const pos = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(tgt);
      pos.x += Math.sin(t2 * 0.9) * 0.012; pos.y += Math.sin(t2 * 1.3 + 1) * 0.008;
      if (st.shot !== shot) { st.from = st.cur ? { p: st.cur.p.clone(), l: st.cur.l.clone(), f: st.cur.f } : null; st.shot = shot; st.cutAt = performance.now(); st.glide = glide; }
      let P0 = pos, L0 = tgt, F0 = fov - 1.2 * st.punch;
      if (st.glide && st.from) { const g = Math.min(1, (performance.now() - st.cutAt) / 1400), ge = g * g * (3 - 2 * g); P0 = st.from.p.clone().lerp(pos, ge); L0 = st.from.l.clone().lerp(tgt, ge); F0 = st.from.f + (F0 - st.from.f) * ge; }
      st.cur = { p: P0.clone(), l: L0.clone(), f: F0 };
      st.w = st.leaving ? Math.max(0, 1 - (performance.now() - st.leaving) / 1100) : Math.min(1, st.w + dt / 1.2);
      const we = st.w * st.w * (3 - 2 * st.w);
      cam.position.lerp(P0, we); const look = A.camLook.clone().lerp(L0, we); cam.lookAt(look);
      cam.fov = 28 + (F0 - 28) * we; cam.updateProjectionMatrix();
      if (st.leaving && st.w <= 0) { A.camHook = null; A._crew = null; cam.fov = 28; cam.updateProjectionMatrix(); }
    };
  }

  // ---------- the end: her Polaroid drops in, the rank stamps on, the score counts up
  function finish() {
    G.over = true;
    const c = G.counts, total = c.perfect + c.great + c.good + c.miss || 1, acc = (c.perfect + c.great * 0.8 + c.good * 0.5) / total, gr = grade(acc);
    const B = best(), key = G.song.id + ':' + diff, prev = B[key], isNew = !prev || G.score > prev.s;
    if (isNew) { B[key] = { s: G.score, g: gr }; d.store.set('rh_best', B); }
    if (!G.photo) snap();
    const ph = ui.end.querySelector('.ph'), photo = G.photo, pf = G.photoFx && { ...G.photoFx, score: G.score, perfect: c.perfect, miss: c.miss };
    ph.style.backgroundImage = photo ? `url(${photo.toDataURL('image/jpeg', 0.86)})` : '';
    if (photo && pf) {   // its fonts first (they load on first use), then the effect, before the card drops in
      const fl = ["700 25px Fredoka", "italic 600 54px Fraunces", "italic 120px 'Silk Serif'"].map(f => document.fonts?.load(f).catch(() => { }));
      Promise.race([Promise.all(fl), new Promise(r => setTimeout(r, 450))]).then(() => { try { photoFx(photo, pf); ph.style.backgroundImage = `url(${photo.toDataURL('image/jpeg', 0.86)})`; } catch (e) { console.warn('photo fx', e); } });
    }
    ui.end.querySelector('.cap').textContent = `${G.song.title} · ${Math.round(acc * 100)}% ♡`;
    const rk = ui.end.querySelector('.rrk'); rk.textContent = gr; rk.dataset.g = gr;
    ui.end.querySelector('.rnew').classList.toggle('show', isNew && !!prev);
    ui.end.querySelector('.rgr').innerHTML = [['perfect', 'Perfect'], ['great', 'Great'], ['good', 'Good'], ['miss', 'Miss']].map(([k, l], i) => `<span style="--i:${i}"><b>${c[k]}</b>${l}</span>`).join('');
    const scEl = ui.end.querySelector('.rfs b'); scEl.textContent = '0';
    clearInterval(G.sched); G.run = false; cancelAnimationFrame(G.raf);
    const final = G.score;
    setTimeout(() => {
      if (!G?.over) return; ui.root.classList.remove('on'); G.synth?.kill(); A.setParty(false); A.partyFever(false); A.stopPerform(); crew(false); A.setLift(0, 1);
      ui.end.classList.add('on');
      const t0 = performance.now(), D = 1100; const tick = () => { const u = Math.min(1, (performance.now() - t0 - 650) / D); if (u >= 0) scEl.textContent = fmt(final * (1 - Math.pow(1 - u, 3))); if (u < 1 && ui.end.classList.contains('on')) requestAnimationFrame(tick); }; tick();
    }, 600);
    if (gr === 'S' || gr === 'A') setTimeout(() => d.confetti?.(3000), 1300);
    d.reward?.({ diff, grade: gr, title: G.song.title, best: isNew });   // XP, her mood, Spark, and a kiss when you leave
    const line = pick(gr === 'S' || gr === 'A' ? LINES.great : gr === 'B' || gr === 'C' ? LINES.good : LINES.meh), say = ui.end.querySelector('.rsay');
    say.textContent = ''; say.classList.remove('on');
    setTimeout(() => { say.textContent = line.replace(/\[[a-z]+\]\s*/g, ''); say.classList.add('on'); d.say(line); }, 1600);
  }
  function teardown(keepStage) {
    if (!G) return;
    clearInterval(G.sched); cancelAnimationFrame(G.raf); clearTimeout(G.emoT);
    if (G.synth) { G.synth.fadeOut(0.35); const s = G.synth; setTimeout(() => s.kill(), 500); }
    if (G.paused) { d.voice.ctx?.resume?.(); A.paused = false; }
    G = null;
    ui.root.classList.remove('on'); ui.pause.classList.remove('on'); ui.count.className = 'rhcount';
    A.partyFever(false);
    if (!keepStage) { A.setParty(false); crew(false); A.setLift(0, 1); A.stopPerform(); }
  }
  function quit(done) {
    const was = !!G && !G.over; teardown(); ui.end.classList.remove('on'); close();
    A.setParty(false); crew(false); A.setLift(0, 1); A.stopPerform();
    A.setStage(false); A.setFraming('upper'); A.setEmotion('neutral');
    document.body.classList.remove('dance'); d.select('home'); d.musicOn();
    const kissed = d.leave?.(); if (was && !done && !kissed) d.say(pick(LINES.leave));
  }
  function start() { if (G) return; talked = false; d.voice.unlock(); showPick(); }
  return { get on() { return !!G || !!ui?.end.classList.contains('on') || document.body.classList.contains('dance'); }, get picking() { return !!ui?.pick.classList.contains('on'); }, start, stop: () => quit(), SONGS, buildSong, buildUser, analyzeAudio, Synth, _g: () => G, _now: at => now(at), _fever: () => fever(), _add: f => addMine(f), _cf: () => ({ ...CF, cur, n: list().length }), _begin: i => begin(list()[i]), _shot: () => { G.photo = null; snap(); photoFx(G.photo, { ...G.photoFx, score: 41544, perfect: 56, miss: 3 }); return G.photo.toDataURL('image/jpeg', 0.85); } };
}
export { SONGS, buildSong, Synth };
