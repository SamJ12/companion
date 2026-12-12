// Dance Floor: a rhythm game with her. Notes slide down a glowing four-lane highway toward the pads; hit them on the
// beat while she dances under party lights and a camera crew films her from preset angles.
// The songs are our own, played live by a small synthesizer, so every note on the highway is a real note of the music
// (the riff, the hook, the arpeggio): miss one and that part drops out, like Guitar Hero.
// Perfect streaks fill the glow meter; when it's full you get Fever (double points, rainbow lights, glitter, her spin).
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
  const mySong = m => { const h = hueOf(m.name); return { id: 'u_' + m.id, uid: m.id, title: m.name, vibe: 'Your music', bpm: Math.round(m.bpm), dur: m.dur, color: toHex(hsl(h, 85, 70)), pal: [0, 50, 160, 220].map(o => toHex(hsl((h + o) % 360, 85, 68))), user: true }; };
  const list = () => [...SONGS.map(s => ({ ...s, dur: s._dur || (s._dur = buildSong(s, 'normal').dur) })), ...mine.map(mySong)];

  function build() {
    if (ui) return;
    document.body.insertAdjacentHTML('beforeend', `
<div id="rhpick" aria-label="Dance Floor">
  <div class="rph"><b>Dance Floor</b><small>Swipe to pick a song, tap to dance</small></div>
  <div class="rcar" id="rcar"></div>
  <div class="rdots" id="rdots"></div>
  <div class="rbot"><div class="rdiff" id="rhdiff"><i></i><button type="button" data-d="easy">Easy</button><button type="button" data-d="normal">Normal</button><button type="button" data-d="hard">Hard</button></div>
  <button class="rhno" type="button">Not now</button></div>
  <input type="file" id="rhfile" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac" hidden>
</div>
<div id="rh">
  <canvas id="rhc"></canvas>
  <div class="rtop"><div class="rsc"><b>0</b><small></small></div><div class="rwave"></div><button class="rpz" aria-label="Pause"><svg viewBox="0 0 14 14"><path d="M4.2 2.5v9M9.8 2.5v9"/></svg></button></div>
  <div class="rcb"><b class="n">0</b><span class="l">combo</span><em class="t"></em></div>
  <div class="rmx"></div>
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
    ui = { pick: $('#rhpick'), car: $('#rcar'), dots: $('#rdots'), file: $('#rhfile'), root: $('#rh'), cv: $('#rhc'), score: $('#rh .rsc b'), sub: $('#rh .rsc small'), wave: $('#rh .rwave'), cb: $('#rh .rcb'), mx: $('#rh .rmx'), fv: $('#rh .rfv'), count: $('#rh .rhcount'), pause: $('#rhpause'), end: $('#rhend') };
    ui.pick.addEventListener('click', e => {
      const df = e.target.closest('[data-d]'); if (df) { diff = df.dataset.d; d.store.set('rh_diff', diff); paintDiff(); paintCards(); return; }
      if (e.target.closest('.rhno')) { close(); A.setStage(false); return; }
      const rm = e.target.closest('.rm'); if (rm) { e.stopPropagation(); removeMine(rm); return; }
      const c = e.target.closest('.rcd'); if (!c) return;
      const i = +c.dataset.i; if (i !== cur) { goTo(i); return; }
      if (c.classList.contains('add')) { ui.file.value = ''; ui.file.click(); return; }
      if (c.classList.contains('busy')) return;
      d.voice.unlock(); unlockPlayer(d.voice.ctx);   // inside your tap: lets your own song play on iPhone
      c.classList.add('go'); setTimeout(() => begin(list()[i]), 340);
    });
    ui.car.addEventListener('scroll', () => { requestAnimationFrame(layoutCards); clearTimeout(ui.st); ui.st = setTimeout(() => { const i = nearest(); if (i !== cur) { cur = i; paintDots(); } }, 90); }, { passive: true });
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

  // ---------- song picker: glowing disc cards you swipe through, your own songs after ours, and a card to add one
  function cardHTML(s, i) {
    const B = best()[s.id + ':' + diff], p = s.pal;
    const art = `background:radial-gradient(120% 80% at 80% 6%,${p[0]},transparent 60%),radial-gradient(90% 70% at 92% 100%,${p[1]},transparent 62%),linear-gradient(160deg,color-mix(in srgb,${p[0]} 32%,#1a1028),#120c1c)`;
    return `<div class="rcd${s.user ? ' mine' : ''}" data-i="${i}" style="--sc:${s.color};${art}">
      <div class="halo"><i></i></div>
      ${B ? `<span class="grd">${B.g}</span>` : ''}
      <div class="ti"><b class="nm"><span>${esc(s.title)}</span></b><span class="meta">${esc(s.vibe.toUpperCase())} · ${s.bpm} BPM · ${mmss(s.dur)}</span></div>
      ${s.user ? '<button class="rm" type="button" aria-label="Remove this song">Remove</button>' : ''}
    </div>`;
  }
  // a title too long for the card glides across it (only on the card in focus), with soft edges
  function fitTitles() { ui.car.querySelectorAll('.nm').forEach(nm => { const sp = nm.firstElementChild, over = sp.scrollWidth - nm.clientWidth; nm.classList.toggle('mq', over > 2); if (over > 2) nm.style.setProperty('--sh', -(over + 14) + 'px'); }); }
  function paintCards() {
    const L = list(); cur = Math.max(0, Math.min(cur, L.length));
    ui.car.innerHTML = '<div class="pad"></div>' + L.map(cardHTML).join('') + `<div class="rcd add" data-i="${L.length}"><div class="plus"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></div><b>Add your music</b><span>She dances to any song.<br>It stays on this phone.</span></div>` + '<div class="pad"></div>';
    paintDots(); requestAnimationFrame(() => { scrollToCard(cur, false); layoutCards(); fitTitles(); }); document.fonts?.ready.then(() => ui && fitTitles());
  }
  function paintDots() { const n = list().length + 1; ui.dots.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i === cur ? 'on' : ''}${i === n - 1 ? ' plus' : ''}"></i>`).join(''); }
  function paintDiff() { const bs = ui.pick.querySelectorAll('[data-d]'); bs.forEach((b, i) => { b.setAttribute('aria-pressed', b.dataset.d === diff); if (b.dataset.d === diff) ui.pick.querySelector('.rdiff i').style.transform = `translateX(${i * 100}%)`; }); }
  const cards = () => [...ui.car.querySelectorAll('.rcd')];
  function nearest() { const c = ui.car, mid = c.scrollLeft + c.clientWidth / 2; let bi = 0, bd = 1e9; cards().forEach((el, i) => { const m = el.offsetLeft + el.offsetWidth / 2, dd = Math.abs(m - mid); if (dd < bd) { bd = dd; bi = i; } }); return bi; }
  function scrollToCard(i, smooth = true) { const el = cards()[i]; if (!el) return; ui.car.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - ui.car.clientWidth / 2, behavior: smooth ? 'smooth' : 'instant' }); }
  function goTo(i) { cur = i; paintDots(); scrollToCard(i); }
  // cards ease in size and light with their distance from the centre: the one in focus is big, bright, its disc turning
  function layoutCards() {
    const c = ui.car, mid = c.scrollLeft + c.clientWidth / 2;
    cards().forEach(el => { const m = el.offsetLeft + el.offsetWidth / 2, u = Math.min(1, Math.abs(m - mid) / (el.offsetWidth + 16)), e = u * u * (3 - 2 * u);
      el.style.transform = `scale(${(1 - 0.12 * e).toFixed(4)})`; el.style.opacity = (1 - 0.5 * e).toFixed(3); el.classList.toggle('focus', u < 0.35); });
  }
  function showPick() {
    build(); paintDiff(); paintCards();
    A.setStage(true, d.accent?.() || '#ff9ccf', 'spotlight');
    document.body.classList.add('dancepick'); ui.pick.classList.add('on');
  }
  function close() { ui?.pick.classList.remove('on'); document.body.classList.remove('dancepick'); }

  // add a song: it's listened to once, here, then it's a card like the others
  async function addMine(file) {
    if (mine.length >= 30) { d.toast('Your dance list is full (30 songs). Remove one first.'); return; }
    const id = Date.now().toString(36), name = (file.name || 'My song').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || 'My song';
    const L = list(), i = L.length;
    // a temporary card that shows what's happening
    const add = ui.car.querySelector('.rcd.add'); add.insertAdjacentHTML('beforebegin', `<div class="rcd busy" data-i="${i}" style="--sc:#ff9ccf;background:radial-gradient(120% 80% at 80% 6%,#ff9ccf,transparent 60%),radial-gradient(90% 70% at 92% 100%,#9fc4ff,transparent 62%),linear-gradient(160deg,#3a2050,#120c1c)"><div class="halo"><i></i></div><div class="ti"><b class="nm"><span>${esc(name)}</span></b><span class="meta stp">LISTENING…</span></div><i class="bar"><u></u></i></div>`);
    const card = add.previousElementSibling; add.dataset.i = i + 1; cur = i; paintDots(); requestAnimationFrame(() => { scrollToCard(i); layoutCards(); });
    const stp = card.querySelector('.stp'), barU = card.querySelector('.bar u'); let k = 0;
    try {
      const an = await analyzeAudio(file, s => { stp.textContent = s.toUpperCase() + '…'; barU.style.transform = `scaleX(${(++k / 3).toFixed(2)})`; });
      if (an.dur < 20) throw new Error('short');
      an.clip = clipOf(an);
      await d.db.put('rh:' + id, { name, blob: file, an });
      mine.push({ id, name, bpm: an.bpm, dur: an.clip.len, at: Date.now() }); d.store.set('rh_mine', mine);
      barU.style.transform = 'scaleX(1)';
      setTimeout(() => { cur = i; paintCards(); }, 350);
    } catch (e) {
      console.warn(e); card.remove(); add.dataset.i = i; cur = Math.max(0, i - 1); paintCards();
      d.toast(e.message === 'short' ? 'That song is too short to dance to.' : 'I couldn\'t read that file. Try an MP3, M4A or WAV.', 5000);
    }
  }
  async function removeMine(btn) {
    if (!btn.classList.contains('sure')) { btn.classList.add('sure'); btn.textContent = 'Remove?'; clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('sure'); btn.textContent = 'Remove'; }, 2600); return; }
    const s = list()[+btn.closest('.rcd').dataset.i]; if (!s?.user) return;
    mine = mine.filter(m => m.id !== s.uid); d.store.set('rh_mine', mine); d.db.del('rh:' + s.uid).catch(() => { });
    const B = best(); for (const k of Object.keys(B)) if (k.startsWith(s.id + ':')) delete B[k]; d.store.set('rh_best', B);
    cur = Math.max(0, cur - 1); paintCards();
  }

  // ---------- sprites (drawn once, stamped every frame)
  const SPR = {};
  function makeSprites() {
    const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
    const star4 = (x, X, Y, r) => { x.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * 0.26 : r; x.lineTo(X + Math.cos(q) * rr, Y + Math.sin(q) * rr); } x.closePath(); };
    [...LANES, '#ffe08a'].forEach((col, i) => {
      // the note: a wide pastel pill, white rim, a little star in the middle
      SPR['pill' + i] = mk(240, 64, (x, w, h) => {
        const pw = 220, ph = 44, X = (w - pw) / 2, Y = (h - ph) / 2;
        x.beginPath(); x.roundRect(X, Y, pw, ph, ph / 2); const g = x.createLinearGradient(X, 0, X + pw, 0); g.addColorStop(0, col); g.addColorStop(0.5, '#fff6fb'); g.addColorStop(1, col); x.fillStyle = g; x.fill();
        const sh = x.createLinearGradient(0, Y, 0, Y + ph); sh.addColorStop(0, 'rgba(255,255,255,.55)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(120,60,140,.18)'); x.fillStyle = sh; x.fill();
        x.lineWidth = 6; x.strokeStyle = '#fff'; x.stroke();
        x.fillStyle = '#fff'; star4(x, w / 2, h / 2, 15); x.fill();
      });
      SPR['glow' + i] = mk(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, col + 'cc'); g.addColorStop(0.4, col + '55'); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
      SPR['star' + i] = mk(48, 48, (x) => { x.shadowColor = col; x.shadowBlur = 8; x.fillStyle = '#fff'; star4(x, 24, 24, 16); x.fill(); x.shadowBlur = 0; x.fillStyle = col; star4(x, 24, 24, 7); x.fill(); });
    });
    SPR.dot = mk(32, 32, (x) => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); });
    SPR.twinkle = mk(48, 48, (x) => { x.fillStyle = '#fff'; star4(x, 24, 24, 20); x.fill(); });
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
      fx: [], pop: null, comboT: 0, next: 0, nextNote: 0, beat: -1, sec: -1, missRun: 0, photo: null, id: (G?.id || 0) + 1 };
    resize();
    document.documentElement.style.setProperty('--rhc', song.color);
    ui.score.textContent = '0'; ui.sub.textContent = `${song.title} · ${diff[0].toUpperCase() + diff.slice(1)}`;
    paintWave(S, song); setProg(0); ui.cb.className = 'rcb'; G.lastCombo = 0; ui.mx.className = 'rmx'; paintFever(0);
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
      G.press[l] = performance.now();
      let bestN = null, bd = 9;
      for (let i = G.nextNote; i < G.S.notes.length; i++) { const n = G.S.notes[i]; if (n.t - t > WIN.good) break; if (n.hit || n.lane !== l) continue; const dt = Math.abs(n.t - t); if (dt < bd) { bd = dt; bestN = n; } }
      if (bestN && bd <= WIN.good) judge(bestN, bd <= WIN.perfect ? 'perfect' : bd <= WIN.great ? 'great' : 'good');
    } else if (G.hold[l]) { const h = G.hold[l]; G.hold[l] = null; if (t < h.t + h.len - 0.12) h.broken = true; }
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
    G.score += PTS[k] * G.mult * (G.fever ? 2 : 1);
    if (!G.fever) { G.glow = Math.min(1, G.glow + (k === 'perfect' ? 0.045 : k === 'great' ? 0.022 : 0)); paintFever(G.glow); if (G.glow >= 1) fever(); }
    if (n.len) G.hold[n.lane] = n;
    burst(n.lane, k);
    if (G.combo % 50 === 0) { A.partyBeat(true); G.fx.push({ ringBig: true, t: performance.now() }); }
  }
  function paintMult() { const m = G.mult; ui.mx.textContent = m > 1 ? `×${m * (G.fever ? 2 : 1)} ${MULT_WORD[m]}` : ''; ui.mx.className = 'rmx' + (m > 1 ? ' on' : ''); void ui.mx.offsetWidth; if (m > 1) ui.mx.classList.add('pop'); }
  function paintFever(v) { const st = ui.fv.children; for (let i = 0; i < 5; i++) { const f = Math.max(0, Math.min(1, v * 5 - i)); st[i].style.setProperty('--f', f.toFixed(2)); st[i].classList.toggle('full', f >= 1); } ui.fv.classList.toggle('fever', !!G?.fever); }
  function fever() {
    const t = now(); G.fever = 1; G.feverUntil = t + G.S.bar * 8; G.glow = 1; G.feverAt = performance.now(); paintMult(); paintFever(1);
    A.partyFever(true); A.setEmotion('happy', 1);
    if (A.clips?.northern_soul_spin) { const sec = G.S.secs[Math.max(0, G.sec)]; A.danceMove('northern_soul_spin', 1, sec?.dance || 'northern_soul', grooveScale(sec?.dance || 'northern_soul', G.song.bpm)); }
    setTimeout(() => G && !G.photo && snap(), 1400);   // the moment for her Polaroid: mid-spin, lights going wild
  }
  function burst(lane, k) {
    const L = G.L, x = laneX(lane, 1), y = L.hitY, tn = performance.now(), n = k === 'perfect' ? 7 : k === 'great' ? 4 : 2, li = G.fever ? 4 : lane;
    G.fx.push({ beam: true, lane, li, t: tn, k }, { ring: true, lane, x, y, t: tn, k });
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.3, v = 70 + Math.random() * 150; G.fx.push({ x: x + (Math.random() - 0.5) * L.hw / 10, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: tn, life: 0.55 + Math.random() * 0.4, lane: li, s: 2.2 + Math.random() * 2.6 }); }
  }
  // her Polaroid: the 3D view as it is right now, cropped around her
  function snap() {
    try {
      const r = A.renderer, src = r.domElement; r.render(A.scene, A.camera);
      const w = 480, h = 600, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
      const sw = src.width, sh = src.height, ch = sh * 0.66, cw = Math.min(sw, ch * w / h), sx = (sw - cw) / 2, sy = sh * 0.02;
      x.drawImage(src, sx, sy, cw, ch, 0, 0, w, h); G.photo = c;
    } catch (e) { console.warn('photo', e); }
  }

  function pause(on) {
    if (!G?.run || G.over) return;
    G.paused = on; const c = d.voice.ctx;
    if (on) { if (G.file) G.file.el.pause(); else c.suspend?.(); ui.pause.classList.add('on'); A.paused = true; }
    else { ui.pause.classList.remove('on'); A.paused = false; if (G.file) G.file.el.play().catch(() => { }); else c.resume?.(); }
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
  const CALL = { 10: 'Nice!', 25: 'Sweet streak!', 50: 'Dreamy!', 75: 'On fire!', 100: 'Unstoppable!' };
  function comboUI(broke) {
    const el = ui.cb, c = G.combo;
    if (broke) { const was = G.lastCombo; G.lastCombo = 0; el.querySelector('.t').classList.remove('go'); el.classList.remove('ms'); if (!el.classList.contains('on')) return; el.classList.remove('on'); if (was >= 10) { el.classList.remove('brk'); void el.offsetWidth; el.classList.add('brk'); } return; }
    G.lastCombo = c; if (c < 3) return;
    const n = el.querySelector('.n'); n.textContent = c; el.dataset.tier = c >= 100 ? 4 : c >= 50 ? 3 : c >= 25 ? 2 : c >= 10 ? 1 : 0;
    el.classList.remove('brk'); el.classList.add('on'); n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit');
    const call = CALL[c] || (c > 100 && c % 50 === 0 ? 'Legendary!' : null);
    if (call) { const t = el.querySelector('.t'); t.textContent = call; t.classList.remove('go'); el.classList.remove('ms'); void t.offsetWidth; t.classList.add('go'); el.classList.add('ms'); }
  }

  // ---------- each frame
  function loop() {
    if (!G?.run) return;
    G.raf = requestAnimationFrame(loop);
    if (G.paused) return;
    const t = now(), S = G.S;
    while (G.nextNote < S.notes.length && (S.notes[G.nextNote].hit || S.notes[G.nextNote].t < t - WIN.good - 0.09)) { const n = S.notes[G.nextNote]; if (!n.hit) judge(n, 'miss'); G.nextNote++; }
    for (let l = 0; l < 4; l++) { const h = G.hold[l]; if (!h) continue; if (t >= h.t + h.len) { G.hold[l] = null; h.done = true; G.score += Math.round(h.len * 60) * G.mult * (G.fever ? 2 : 1); burst(l, 'great'); } else if (Math.random() < 0.3) G.fx.push({ x: laneX(l, 1) + (Math.random() - 0.5) * 20, y: G.L.hitY - 4, vx: (Math.random() - 0.5) * 30, vy: -80 - Math.random() * 110, t: performance.now(), life: 0.5, lane: G.fever ? 4 : l, s: 2 + Math.random() * 2 }); }
    const beatLen = S.st * 4, beat = Math.floor((t - (G.song.user ? G.song.an.off : 0)) / beatLen);
    if (beat !== G.beat && t >= 0) { G.beat = beat; A.partyBeat(beat % 4 === 0); countdown(t); }
    const si = S.secs.findIndex(s => t >= s.t0 && t < s.t1);
    if (si !== G.sec && si >= 0) { G.sec = si; const sec = S.secs[si]; if (!A.dmBack) groove(sec.dance, G.song.bpm); A.partyColors(si % 2 ? [...G.song.pal.slice(2), ...G.song.pal.slice(0, 2)] : G.song.pal); }
    if (G.fever && t >= G.feverUntil) { G.fever = 0; G.glow = 0; A.partyFever(false); A.setEmotion('happy', 0.85); paintMult(); paintFever(0); }
    if (G.fever) paintFever((G.feverUntil - t) / (S.bar * 8));
    if (!G.photo && t > S.dur * 0.62) snap();
    // the score rolls up to its new value instead of jumping
    if (G.shown !== G.score) { G.shown += (G.score - G.shown) * 0.25; if (Math.abs(G.score - G.shown) < 1) G.shown = G.score; ui.score.textContent = fmt(G.shown); }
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
    const L = G.L, x = ui.cv.getContext('2d'), S = G.S, lead = S.lead, nowMs = performance.now(), F = G.fever;
    x.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); x.clearRect(0, 0, L.W, L.H);
    const zN = -0.12, pN = P(zN), pF = P(1), hwAt = s => L.hw / 2 * s;
    const bp = ((t - (G.song.user ? G.song.an.off : 0)) / (S.st * 4)) % 1, pulse = Math.max(0, 1 - Math.max(0, bp) * 3.2);
    // the glass: a soft frosted sheet, brighter near you
    x.beginPath(); x.moveTo(L.cx - hwAt(pF.s), pF.y); x.lineTo(L.cx + hwAt(pF.s), pF.y); x.lineTo(L.cx + hwAt(pN.s), pN.y); x.lineTo(L.cx - hwAt(pN.s), pN.y); x.closePath();
    const bg = x.createLinearGradient(0, pF.y, 0, pN.y); bg.addColorStop(0, 'rgba(30,16,52,0)'); bg.addColorStop(0.3, 'rgba(36,20,60,.38)'); bg.addColorStop(1, F ? 'rgba(70,44,40,.55)' : 'rgba(44,26,72,.55)'); x.fillStyle = bg; x.fill();
    const sheen = x.createLinearGradient(0, pF.y, 0, pN.y); sheen.addColorStop(0, 'rgba(255,240,255,0)'); sheen.addColorStop(1, 'rgba(255,240,255,.09)'); x.fillStyle = sheen; x.fill();
    // lanes lit while you hold them
    for (let l = 0; l < 4; l++) {
      const a = G.held[l] ? 1 : Math.max(0, 1 - (nowMs - G.press[l]) / 240); if (a <= 0.01) continue;
      const p1 = P(0), p2 = P(0.6), w1 = L.hw / 8 * p1.s, w2 = L.hw / 8 * p2.s;
      x.beginPath(); x.moveTo(laneX(l, p2.s) - w2, p2.y); x.lineTo(laneX(l, p2.s) + w2, p2.y); x.lineTo(laneX(l, p1.s) + w1, p1.y); x.lineTo(laneX(l, p1.s) - w1, p1.y); x.closePath();
      const g = x.createLinearGradient(0, p2.y, 0, p1.y); g.addColorStop(0, LANES[l] + '00'); g.addColorStop(1, LANES[l] + '4d'); x.globalAlpha = a; x.fillStyle = g; x.fill(); x.globalAlpha = 1;
    }
    // dotted lane lines
    x.setLineDash([2, 7]); x.lineWidth = 1.3; x.lineCap = 'round';
    for (let i = 1; i < 4; i++) { const g = x.createLinearGradient(0, pF.y, 0, pN.y); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.38)'); x.strokeStyle = g; x.beginPath(); x.moveTo(L.cx + (i - 2) * L.hw / 4 * pF.s, pF.y); x.lineTo(L.cx + (i - 2) * L.hw / 4 * pN.s, pN.y); x.stroke(); }
    x.setLineDash([]);
    // bar lines: a faint shimmer across the glass on every bar
    const off0 = G.song.user ? G.song.an.off : 0, beatLen = S.st * 4;
    for (let b = Math.ceil((t - off0) / beatLen); b * beatLen + off0 <= t + lead; b++) { if (b % 4) continue; const z = (b * beatLen + off0 - t) / lead; if (z < 0 || z > 1) continue; const p = P(z); x.strokeStyle = `rgba(255,255,255,${0.16 * Math.min(1, (1 - z) * 2)})`; x.lineWidth = 1.2 * p.s; x.beginPath(); x.moveTo(L.cx - hwAt(p.s), p.y); x.lineTo(L.cx + hwAt(p.s), p.y); x.stroke(); }
    // sparkles drifting toward you on the glass
    for (let i = 0; i < 18; i++) { const z = ((i * 0.6180339 + 1 - (t / lead) * 0.35) % 1 + 1) % 1, p = P(z), X = L.cx + Math.sin(i * 12.9898) * hwAt(p.s) * 0.92, r = (5 + (i % 3) * 2) * p.s, tw = 0.35 + 0.65 * Math.max(0, Math.sin(nowMs / 300 + i * 1.7));
      x.globalAlpha = tw * Math.min(1, (1 - z) * 3) * 0.55; x.drawImage(SPR.twinkle, X - r, p.y - r, r * 2, r * 2); } x.globalAlpha = 1;
    // iridescent edges (rainbow in Fever), flaring a little on the beat
    const hue = nowMs / 20;
    for (const sd of [-1, 1]) { const g = x.createLinearGradient(0, pF.y, 0, pN.y);
      if (F) { g.addColorStop(0, `hsla(${hue % 360},90%,75%,0)`); g.addColorStop(0.35, `hsl(${(hue + 60) % 360},90%,75%)`); g.addColorStop(0.7, `hsl(${(hue + 160) % 360},90%,78%)`); g.addColorStop(1, `hsl(${(hue + 260) % 360},90%,80%)`); }
      else { g.addColorStop(0, 'rgba(159,196,255,0)'); g.addColorStop(0.4, '#9fc4ff'); g.addColorStop(0.72, '#ff9ccf'); g.addColorStop(1, '#ffe08a'); }
      x.strokeStyle = g; x.lineCap = 'round';
      x.globalAlpha = 0.35 + 0.3 * pulse; x.lineWidth = 9; x.beginPath(); x.moveTo(L.cx + sd * hwAt(pF.s), pF.y); x.lineTo(L.cx + sd * hwAt(pN.s), pN.y); x.stroke();
      x.globalAlpha = 1; x.lineWidth = 3; x.stroke(); }
    // notes, holds first
    const notes = S.notes; let i0 = G.nextNote; while (i0 > 0 && notes[i0 - 1].len && notes[i0 - 1].t + notes[i0 - 1].len > t) i0--;
    const vis = []; for (let i = Math.max(0, i0 - 6); i < notes.length; i++) { const n = notes[i]; if (n.t - t > lead) break; if (n.t + (n.len || 0) < t - 0.3) continue; vis.push(n); }
    for (const n of vis) {
      if (!n.len) continue;
      const live = n.hit && n.hit !== 'miss' && !n.broken, zA = Math.max(live ? 0 : zN, (n.t - t) / lead), zB = Math.min(1, (n.t + n.len - t) / lead); if (zB <= zA || zB < 0) continue;
      const a = P(zA), b = P(zB), wa = L.hw / 4 * 0.36 * a.s, wb = L.hw / 4 * 0.36 * b.s, on = G.hold[n.lane] === n, dead = n.hit === 'miss' || n.broken, col = F ? '#ffe08a' : LANES[n.lane];
      x.beginPath(); x.moveTo(laneX(n.lane, b.s) - wb, b.y); x.lineTo(laneX(n.lane, b.s) + wb, b.y); x.lineTo(laneX(n.lane, a.s) + wa, a.y); x.lineTo(laneX(n.lane, a.s) - wa, a.y); x.closePath();
      const g = x.createLinearGradient(0, b.y, 0, a.y); g.addColorStop(0, dead ? 'rgba(200,190,220,.06)' : col + '22'); g.addColorStop(1, dead ? 'rgba(200,190,220,.16)' : col + (on ? 'cc' : '88')); x.fillStyle = g; x.fill();
      x.strokeStyle = dead ? 'rgba(255,255,255,.15)' : `rgba(255,255,255,${on ? 0.95 : 0.6})`; x.lineWidth = 1.4; x.stroke();
      if (!dead) for (let k = 0; k < 4; k++) { const z = zA + (zB - zA) * (((k + 0.5) / 4 + (on ? nowMs / 900 : 0)) % 1), p = P(z), r = 5 * p.s; x.globalAlpha = on ? 1 : 0.7; x.drawImage(SPR.twinkle, laneX(n.lane, p.s) - r, p.y - r, r * 2, r * 2); } x.globalAlpha = 1;
    }
    for (let j = vis.length - 1; j >= 0; j--) {
      const n = vis[j]; if (n.hit && n.hit !== 'miss') continue;
      const z = (n.t - t) / lead; if (z < zN) continue;
      const p = P(z), w = L.hw / 4 * 0.92 * p.s, h = w * 64 / 240, X = laneX(n.lane, p.s), fade = Math.min(1, (1 - z) * 5), si = F ? 4 : n.lane;
      x.globalAlpha = n.hit === 'miss' ? 0.22 * fade : fade;
      if (n.hit !== 'miss') { x.globalCompositeOperation = 'lighter'; const gw = w * 1.25; x.drawImage(SPR['glow' + si], X - gw / 2, p.y - gw * 0.28, gw, gw * 0.56); x.globalCompositeOperation = 'source-over'; }
      x.drawImage(SPR['pill' + si], X - w / 2, p.y - h / 2, w, h);
      x.globalAlpha = 1;
    }
    // the judgement line: a glowing thread, four soft pads on it
    const lg = x.createLinearGradient(L.cx - L.hw / 2, 0, L.cx + L.hw / 2, 0); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.12, 'rgba(255,255,255,.9)'); lg.addColorStop(0.88, 'rgba(255,255,255,.9)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = lg; x.globalAlpha = 0.85 + 0.15 * pulse; x.fillRect(L.cx - L.hw / 2, L.hitY - 1.25, L.hw, 2.5); x.globalAlpha = 1;
    for (let l = 0; l < 4; l++) {
      const X = laneX(l, 1), pt = (nowMs - G.press[l]) / 1000, on = G.held[l] || pt < 0.09, sc = on ? 0.92 + 0.08 * spring(Math.min(pt, 0.4) * 2) : 1, rx = L.hw / 4 * 0.34 * sc, ry = rx * 0.36;
      if (on) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = 0.7; x.drawImage(SPR['glow' + l], X - rx * 2, L.hitY - rx * 1.2, rx * 4, rx * 2.4); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
      x.beginPath(); x.ellipse(X, L.hitY, rx, ry, 0, 0, Math.PI * 2); x.fillStyle = on ? LANES[l] + 'dd' : 'rgba(255,255,255,.13)'; x.fill();
      x.lineWidth = 2; x.strokeStyle = on ? '#fff' : LANES[l] + 'e6'; x.stroke();
    }
    // hit effects: a beam of light up the lane, a bloom on the pad, a ring that opens, a few glowing motes drifting up
    x.globalCompositeOperation = 'lighter';
    G.fx = G.fx.filter(f => {
      const age = (nowMs - f.t) / 1000;
      if (f.ringBig) { if (age > 0.7) return false; const u = age / 0.7; x.globalAlpha = (1 - u) * 0.7; x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(L.cx, L.hitY, L.hw / 2 * (0.6 + u * 0.7), L.hw / 2 * (0.6 + u * 0.7) * 0.3, 0, 0, 7); x.stroke(); return true; }
      if (f.beam) {
        const life = f.k === 'perfect' ? 0.42 : 0.32; if (age > life) return false;
        const u = age / life, a = Math.pow(1 - u, 2) * (f.k === 'perfect' ? 1 : 0.65), col = F ? '#ffe08a' : LANES[f.lane], p1 = P(0), p2 = P(0.62 - 0.2 * u), w1 = L.hw / 8 * 0.8 * p1.s * (1 - 0.35 * u), w2 = w1 * 0.25;
        const X1 = laneX(f.lane, p1.s), X2 = laneX(f.lane, p2.s);
        x.globalAlpha = a; x.beginPath(); x.moveTo(X2 - w2, p2.y); x.lineTo(X2 + w2, p2.y); x.lineTo(X1 + w1, p1.y); x.lineTo(X1 - w1, p1.y); x.closePath();
        const g = x.createLinearGradient(0, p2.y, 0, p1.y); g.addColorStop(0, col + '00'); g.addColorStop(0.7, col + '66'); g.addColorStop(1, col + 'cc'); x.fillStyle = g; x.fill();
        x.beginPath(); x.moveTo(X2 - w2 * 0.3, p2.y); x.lineTo(X2 + w2 * 0.3, p2.y); x.lineTo(X1 + w1 * 0.22, p1.y); x.lineTo(X1 - w1 * 0.22, p1.y); x.closePath();
        const gc = x.createLinearGradient(0, p2.y, 0, p1.y); gc.addColorStop(0, 'rgba(255,255,255,0)'); gc.addColorStop(1, 'rgba(255,255,255,.85)'); x.fillStyle = gc; x.fill();
        const r = L.hw / 4 * (0.55 + 0.5 * (1 - Math.pow(1 - u, 3))); x.globalAlpha = a; x.drawImage(SPR['glow' + f.li], X1 - r, L.hitY - r * 0.5, r * 2, r);
        x.globalAlpha = a * 0.9; const rc = r * 0.42; x.drawImage(SPR.dot, X1 - rc, L.hitY - rc * 0.45, rc * 2, rc * 0.9);
        return true;
      }
      if (f.ring) { if (age > 0.4) return false; const u = age / 0.4, e = 1 - Math.pow(1 - u, 3), w = L.hw / 4 * (0.7 + 0.6 * e); x.globalAlpha = (1 - u) * (f.k === 'perfect' ? 0.9 : 0.6); x.lineWidth = 1.6 * (1 - u) + 0.6; x.strokeStyle = '#fff'; x.beginPath(); x.ellipse(f.x, f.y, w / 2, w * 0.18, 0, 0, 7); x.stroke(); return true; }
      if (age > f.life) return false;
      const u = age / f.life, drag = 1 - u * 0.5, px = f.x + f.vx * age * drag, py = f.y + f.vy * age * drag, s = f.s * (1 - u * 0.4);
      x.globalAlpha = (1 - u) * (1 - u); x.drawImage(SPR['glow' + f.lane], px - s * 3, py - s * 3, s * 6, s * 6); x.drawImage(SPR.dot, px - s, py - s, s * 2, s * 2);
      return true;
    });
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    // judgement: PERFECT pops in pastel rainbow, GREAT/GOOD in one colour, MISS small and soft
    const pp = G.pop;
    if (pp) { const age = (nowMs - pp.t) / 1000;
      if (age < 0.62) {
        const Y = L.hitY - 70, a = age < 0.42 ? 1 : 1 - (age - 0.42) / 0.2, sc = pp.k === 'miss' ? 1 : 0.72 + 0.28 * spring(age * 1.4);
        x.save(); x.globalAlpha = a; x.translate(L.cx, Y - (pp.k === 'miss' ? -6 * age : 4 * age)); x.scale(sc, sc);
        const label = { perfect: 'PERFECT', great: 'GREAT', good: 'GOOD', miss: 'MISS' }[pp.k];
        x.font = `700 ${pp.k === 'miss' ? 20 : 30}px ${FF}`; x.letterSpacing = '2px';
        if (pp.k === 'perfect') { const tw = x.measureText(label).width, g = x.createLinearGradient(-tw / 2, 0, tw / 2, 0); ['#ffc6e6', '#fff1b8', '#c8ffe8', '#d2e4ff', '#ecd4ff'].forEach((c, i) => g.addColorStop(i / 4, c)); x.shadowColor = 'rgba(255,140,200,.8)'; x.shadowBlur = 16; x.fillStyle = g; x.fillText(label, 0, 0); x.shadowBlur = 0;
          x.globalCompositeOperation = 'lighter'; const r = 9 + 3 * Math.sin(age * 20); x.drawImage(SPR.star0, tw / 2 + 4, -26, r * 2, r * 2); x.globalCompositeOperation = 'source-over'; }
        else { x.fillStyle = { great: '#b9f7de', good: '#ffe6a8', miss: 'rgba(225,210,240,.6)' }[pp.k]; x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 8; x.fillText(label, 0, 0); x.shadowBlur = 0; }
        x.letterSpacing = '0px'; x.restore();
      } }
    // Fever banner
    if (G.feverAt) { const age = (nowMs - G.feverAt) / 1000; if (age < 1.7) { const sc = 0.6 + 0.4 * spring(age * 1.2), a = age < 1.25 ? 1 : (1.7 - age) / 0.45;
      x.save(); x.globalAlpha = a; x.translate(L.cx, L.farY - 24); x.scale(sc, sc); x.font = `700 40px ${FF}`; x.letterSpacing = '3px';
      const g = x.createLinearGradient(-110, 0, 110, 0); for (let k = 0; k < 5; k++) g.addColorStop(k / 4, `hsl(${(hue + k * 70) % 360},95%,80%)`); x.fillStyle = g; x.shadowColor = 'rgba(255,190,120,.9)'; x.shadowBlur = 24; x.fillText('FEVER ✦', 0, 0); x.restore(); } }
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
    const ph = ui.end.querySelector('.ph'); ph.style.backgroundImage = G.photo ? `url(${G.photo.toDataURL('image/jpeg', 0.86)})` : '';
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
    d.xp?.(gr === 'S' ? 30 : gr === 'A' ? 22 : gr === 'B' ? 15 : 8);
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
    if (was && !done) d.say(pick(LINES.leave));
  }
  function start() { if (G) return; talked = false; d.voice.unlock(); showPick(); }
  return { get on() { return !!G || !!ui?.end.classList.contains('on') || document.body.classList.contains('dance'); }, get picking() { return !!ui?.pick.classList.contains('on'); }, start, stop: () => quit(), SONGS, buildSong, buildUser, analyzeAudio, Synth, _g: () => G, _now: at => now(at), _fever: () => fever(), _add: f => addMine(f) };
}
export { SONGS, buildSong, Synth };
