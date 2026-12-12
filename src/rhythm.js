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

const LANES = ['#ff5fae', '#ffb23d', '#2fd38a', '#3f9bff'];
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

if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
export function createDance(d) {
  // d: { avatar, voice, store, toast, accent, name, say, xp, select, musicOff, musicOn, confetti }
  const $ = s => document.querySelector(s), A = d.avatar;
  let ui = null, G = null, talked = false, diff = d.store.get('rh_diff', 'normal');
  const RF = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", system-ui, sans-serif';
  const best = () => d.store.get('rh_best', {});
  const grade = acc => acc >= 0.95 ? 'S' : acc >= 0.88 ? 'A' : acc >= 0.76 ? 'B' : acc >= 0.6 ? 'C' : 'D';
  const fmt = n => n.toLocaleString('en-US');
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

  function build() {
    if (ui) return;
    const eq = '<i class="eq"><b></b><b></b><b></b><b></b></i>';
    document.body.insertAdjacentHTML('beforeend', `
<div id="rhpick" aria-label="Dance Floor">
  <small>Dance Floor</small>
  <div class="seg rhdiff" id="rhdiff"><button type="button" data-d="easy">Easy</button><button type="button" data-d="normal">Normal</button><button type="button" data-d="hard">Hard</button></div>
  <div class="rhsongs">${SONGS.map((s, i) => { const B = buildSong(s, 'normal'); return `<button class="rhs glass" data-song="${s.id}" style="--sc:${s.color};--i:${i}">${eq}<span class="rht"><b>${s.title}</b><span>${s.vibe} · ${s.bpm} BPM · ${mmss(B.dur)}</span></span><em class="rhb"></em></button>`; }).join('')}</div>
  <button class="rhno" type="button">Not now</button>
</div>
<div id="rh">
  <canvas id="rhc"></canvas>
  <div class="rhtop glass"><button class="rhx" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg></button><div class="rhsong"><b></b><i class="rhprog"><u></u></i></div><div class="rhscore"><small>Score</small><b>0</b></div></div>
  <div class="rhcount"></div>
</div>
<div id="rhpause" class="glass"><b>Paused</b><div class="rhbtns"><button data-a="resume" class="on">Resume</button><button data-a="restart">Restart</button><button data-a="quit">Quit</button></div></div>
<div id="rhend" class="glass"><small class="rhet"></small><div class="rhgrade"></div><b class="rhsc"></b><em class="rhnew">New best</em>
  <div class="rhstats"></div><div class="rhbtns"><button data-a="again" class="on">Again</button><button data-a="songs">Songs</button><button data-a="done">Done</button></div></div>`);
    ui = { pick: $('#rhpick'), root: $('#rh'), cv: $('#rhc'), score: $('#rh .rhscore b'), title: $('#rh .rhsong b'), prog: $('#rh .rhprog u'), count: $('#rh .rhcount'), pause: $('#rhpause'), end: $('#rhend') };
    ui.pick.addEventListener('click', e => {
      const df = e.target.closest('[data-d]'); if (df) { diff = df.dataset.d; d.store.set('rh_diff', diff); paintPick(); return; }
      const s = e.target.closest('[data-song]'); if (s) { s.classList.add('on'); setTimeout(() => begin(SONGS.find(x => x.id === s.dataset.song)), 260); return; }
      if (e.target.closest('.rhno')) { close(); A.setStage(false); }
    });
    $('#rh .rhx').addEventListener('click', () => pause(true));
    ui.pause.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; if (a === 'resume') pause(false); if (a === 'restart') { const s = G?.song; teardown(); begin(s); } if (a === 'quit') quit(); });
    ui.end.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, s = G?.song; ui.end.classList.remove('on');
      if (a === 'again') { teardown(true); begin(s); } if (a === 'songs') { teardown(true); showPick(); } if (a === 'done') quit(true); });
    // input
    const cv = ui.cv;
    cv.addEventListener('pointerdown', e => { if (!G?.run) return; e.preventDefault(); const l = laneAt(e.clientX); G.ptr.set(e.pointerId, l); press(l, true, e.timeStamp); try { cv.setPointerCapture(e.pointerId); } catch { } });
    const up = e => { if (!G) return; const l = G.ptr.get(e.pointerId); if (l == null) return; G.ptr.delete(e.pointerId); if (![...G.ptr.values()].includes(l)) press(l, false, e.timeStamp); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    addEventListener('keydown', e => { if (!G?.run || e.repeat) return; const l = KEYMAP[e.code]; if (l != null) { e.preventDefault(); press(l, true, e.timeStamp); } if (e.code === 'Escape' || e.code === 'KeyP') pause(!G.paused); });
    addEventListener('keyup', e => { if (!G?.run) return; const l = KEYMAP[e.code]; if (l != null) press(l, false, e.timeStamp); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && G?.run && !G.paused) pause(true); });
    addEventListener('resize', () => G && resize());
    makeSprites();
  }
  function paintPick() {
    ui.pick.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', b.dataset.d === diff));
    const B = best();
    ui.pick.querySelectorAll('[data-song]').forEach(b => { const r = B[b.dataset.song + ':' + diff]; b.querySelector('.rhb').textContent = r ? r.g : ''; b.querySelector('.rhb').title = r ? `Best ${fmt(r.s)}` : ''; });
  }
  function showPick() { build(); paintPick(); A.setStage(true, d.accent?.() || '#ff5fae', 'spotlight'); ui.pick.querySelectorAll('.on').forEach(b => b.classList.remove('on')); document.body.classList.add('dancepick'); ui.pick.classList.add('on'); }
  function close() { ui?.pick.classList.remove('on'); document.body.classList.remove('dancepick'); }

  // ---------- sprites (drawn once, stamped every frame)
  const SPR = {};
  function makeSprites() {
    const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
    const mix = (hex, k) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return k >= 0 ? `rgb(${r + (255 - r) * k | 0},${g + (255 - g) * k | 0},${b + (255 - b) * k | 0})` : `rgb(${r * (1 + k) | 0},${g * (1 + k) | 0},${b * (1 + k) | 0})`; };
    const all = [...LANES, '#ffd36b'];
    all.forEach((col, i) => {
      SPR['gem' + i] = mk(200, 96, (x, w, h) => {
        x.translate(w / 2, h / 2);
        x.beginPath(); x.ellipse(0, 6, 86, 34, 0, 0, Math.PI * 2); x.fillStyle = 'rgba(0,0,0,.35)'; x.fill();   // its own little shadow: it sits on the highway
        x.beginPath(); x.ellipse(0, 0, 86, 34, 0, 0, Math.PI * 2);
        const g = x.createLinearGradient(0, -34, 0, 34); g.addColorStop(0, mix(col, 0.55)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, -0.35)); x.fillStyle = g; x.fill();
        x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.92)'; x.stroke();
        x.beginPath(); x.ellipse(0, -2, 40, 14, 0, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,.95)'; x.fill();
        x.beginPath(); x.ellipse(-30, -15, 22, 6, -0.12, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,.55)'; x.fill();
      });
      SPR['glow' + i] = mk(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, col); g.addColorStop(0.35, col + '99'); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
      SPR['pad' + i] = mk(200, 96, (x, w, h) => { x.translate(w / 2, h / 2); x.beginPath(); x.ellipse(0, 0, 86, 36, 0, 0, Math.PI * 2); x.fillStyle = 'rgba(14,12,22,.55)'; x.fill(); x.lineWidth = 7; x.strokeStyle = col; x.stroke();
        x.beginPath(); x.ellipse(0, 0, 66, 25, 0, 0, Math.PI * 2); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.28)'; x.stroke(); });
      SPR['padOn' + i] = mk(200, 96, (x, w, h) => { x.translate(w / 2, h / 2); x.beginPath(); x.ellipse(0, 0, 86, 36, 0, 0, Math.PI * 2); const g = x.createRadialGradient(0, 0, 0, 0, 0, 86); g.addColorStop(0, '#fff'); g.addColorStop(0.45, mix(col, 0.35)); g.addColorStop(1, col); x.fillStyle = g; x.fill(); x.lineWidth = 7; x.strokeStyle = '#fff'; x.stroke(); });
    });
    SPR.spark = mk(32, 32, (x) => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); });
  }

  // ---------- layout
  function resize() {
    const cv = ui.cv, dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const probe = document.createElement('div'); probe.style.cssText = 'position:fixed;bottom:0;height:env(safe-area-inset-bottom,0px)'; document.body.appendChild(probe); const sb = probe.offsetHeight; probe.remove();
    const hw = Math.min(W - 28, 440), hitY = H - sb - Math.max(86, H * 0.11), farY = H * 0.5;
    G.L = { W, H, dpr, hw, hitY, farY, cx: W / 2, SF: 0.34 };
  }
  // perspective: z = 0 at the pads, 1 at the far end of the highway
  function P(z) { const L = G.L, s = 1 / (1 + z * (1 / L.SF - 1)), y = L.farY + (L.hitY - L.farY) * (s - L.SF) / (1 - L.SF); return { s, y }; }
  const laneX = (lane, s) => G.L.cx + (lane - 1.5) * G.L.hw / 4 * s;
  const laneAt = x => Math.max(0, Math.min(3, Math.floor(x / (G.L.W / 4))));

  // ---------- time: song time from the audio clock, as heard (output latency included)
  // at = when it happened (an event's timeStamp): a tap is judged by when your finger landed, not when the page got to it
  function now(at) {
    const c = d.voice.ctx; if (!c || !G) return 0;
    const pn = performance.now(), back = at && at <= pn && pn - at < 500 ? (pn - at) / 1000 : 0;
    let t = c.currentTime - (c.outputLatency || c.baseLatency || 0) - back;
    if (c.getOutputTimestamp) { const ts = c.getOutputTimestamp(); if (ts.contextTime > 0 && ts.performanceTime > 0) t = ts.contextTime + ((at && back ? at : pn) - ts.performanceTime) / 1000; }
    return t - G.t0 + (d.store.get('rh_off', 0) / 1000);
  }

  // ---------- play
  async function begin(song) {
    if (!song) return;
    build(); close(); d.voice.unlock(); d.voice.stop();
    const ctx = d.voice.ctx; if (!ctx) { d.toast('Tap again to start the music.'); return; }
    try { await ctx.resume(); } catch { }
    const S = buildSong(song, diff);
    G = { song, S, run: false, paused: false, ptr: new Map(), held: [false, false, false, false], press: [0, 0, 0, 0], hold: [null, null, null, null],
      score: 0, combo: 0, maxCombo: 0, mult: 1, glow: 0, fever: 0, feverUntil: 0, counts: { perfect: 0, great: 0, good: 0, miss: 0 }, judged: 0,
      fx: [], pops: [], next: 0, nextNote: 0, beat: -1, sec: -1, cut: null, missRun: 0, id: (G?.id || 0) + 1 };
    resize();
    document.documentElement.style.setProperty('--rhc', song.color);
    ui.title.textContent = song.title; ui.score.textContent = '0'; ui.prog.style.transform = 'scaleX(0)';
    document.body.classList.add('dance'); d.select('home');
    d.musicOff();
    A.setStage(true, song.color, 'spotlight'); A.setParty(true, song.pal); A.setEmotion('happy', 0.85);
    A.setLift(0.1, 1); A.setFraming('full');
    crew(true);
    groove(song.sections[0].dance, song.bpm);
    ui.root.classList.add('on');
    const id = G.id;
    if (!talked) { talked = true; await Promise.race([d.say(pick(LINES.open)), new Promise(r => setTimeout(r, 5000))]); }
    if (!G || G.id !== id) return;
    G.synth = new Synth(ctx); G.synth.setTempo(song.bpm);
    G.t0 = ctx.currentTime + 0.4; G.synth.fadeIn(G.t0);
    G.run = true;
    G.sched = setInterval(schedule, 40); schedule();
    loop();
  }
  function schedule() {
    if (!G?.run || G.paused) return;
    const c = d.voice.ctx, ahead = c.currentTime + 0.3 - G.t0, ev = G.S.ev;
    while (G.next < ev.length && ev[G.next].t <= ahead) { const e = ev[G.next++]; try { G.synth.play(e, G.t0 + e.t); } catch (er) { console.warn(er); } }
  }
  function groove(name, bpm) {
    if (!name) return;
    let ts = bpm / (DANCE_BPM[name] || bpm); while (ts > 1.45) ts /= 2; while (ts < 0.7) ts *= 2; ts = Math.max(0.85, Math.min(1.2, ts));
    A.danceTo(name, ts, 0.9);
  }

  // input: a press judges the closest open note in that lane
  function press(l, down, at) {
    const t = now(at);
    G.held[l] = down;
    if (down) {
      G.press[l] = performance.now();
      let best = null, bd = 9;
      for (let i = G.nextNote; i < G.S.notes.length; i++) { const n = G.S.notes[i]; if (n.t - t > WIN.good) break; if (n.hit || n.lane !== l) continue; const dt = Math.abs(n.t - t); if (dt < bd) { bd = dt; best = n; } }
      if (best && bd <= WIN.good) judge(best, bd <= WIN.perfect ? 'perfect' : bd <= WIN.great ? 'great' : 'good', t - best.t);
    } else if (G.hold[l]) {
      const h = G.hold[l]; G.hold[l] = null;
      if (t < h.t + h.len - 0.12) { h.broken = true; }   // let go too early: the tail goes dark, no bonus
    }
  }
  function judge(n, k, off) {
    n.hit = k; G.judged++;
    G.counts[k]++;
    if (k === 'miss') {
      G.combo = 0; G.missRun++; G.synth?.missLine(d.voice.ctx.currentTime);
      if (G.missRun === 4) { A.setEmotion('surprised', 0.55); clearTimeout(G.emoT); G.emoT = setTimeout(() => G && A.setEmotion('happy', G.fever ? 1 : 0.85), 1300); }
      G.pops.push({ k, t: performance.now(), lane: n.lane });
      return;
    }
    G.missRun = 0; G.synth?.hitLine(d.voice.ctx.currentTime);
    G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    G.mult = Math.min(4, 1 + Math.floor(G.combo / 10));
    G.score += PTS[k] * G.mult * (G.fever ? 2 : 1);
    if (!G.fever) { G.glow = Math.min(1, G.glow + (k === 'perfect' ? 0.045 : k === 'great' ? 0.022 : 0)); if (G.glow >= 1) fever(); }
    if (n.len) G.hold[n.lane] = n;
    burst(n.lane, k);
    G.pops.push({ k, t: performance.now(), lane: n.lane, off });
    ui.score.textContent = fmt(G.score);
    if (G.combo && G.combo % 50 === 0) A.partyBeat(true);
  }
  function fever() {
    const t = now(); G.fever = 1; G.feverUntil = t + G.S.bar * 8; G.glow = 1;
    A.partyFever(true); A.setEmotion('happy', 1);
    if (A.clips?.northern_soul_spin) { const sec = G.S.secs[Math.max(0, G.sec)]; A.danceMove('northern_soul_spin', 1, sec?.dance || 'northern_soul', grooveScale(sec?.dance)); }
    G.feverAt = performance.now();
  }
  const grooveScale = name => { let ts = G.song.bpm / (DANCE_BPM[name] || G.song.bpm); while (ts > 1.45) ts /= 2; while (ts < 0.7) ts *= 2; return Math.max(0.85, Math.min(1.2, ts)); };
  function burst(lane, k) {
    const L = G.L, x = laneX(lane, 1), y = L.hitY, n = k === 'perfect' ? 16 : k === 'great' ? 10 : 6;
    G.fx.push({ ring: true, lane, x, y, t: performance.now(), k });
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, v = 160 + Math.random() * 300; G.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: performance.now(), life: 0.45 + Math.random() * 0.35, lane: G.fever ? 4 : lane, s: 6 + Math.random() * 10 }); }
  }

  function pause(on) {
    if (!G?.run || G.over) return;
    G.paused = on; const c = d.voice.ctx;
    if (on) { c.suspend?.(); ui.pause.classList.add('on'); A.paused = true; }
    else { ui.pause.classList.remove('on'); A.paused = false; c.resume?.(); }
  }

  // ---------- each frame
  function loop() {
    if (!G?.run) return;
    G.raf = requestAnimationFrame(loop);
    if (G.paused) return;
    const t = now(), S = G.S;
    // misses
    while (G.nextNote < S.notes.length && (S.notes[G.nextNote].hit || S.notes[G.nextNote].t < t - WIN.good - 0.09)) { const n = S.notes[G.nextNote]; if (!n.hit) judge(n, 'miss'); G.nextNote++; }
    // holds: points while held, a bonus at the end
    for (let l = 0; l < 4; l++) { const h = G.hold[l]; if (!h) continue; if (t >= h.t + h.len) { G.hold[l] = null; h.done = true; G.score += Math.round(h.len * 60) * G.mult * (G.fever ? 2 : 1); ui.score.textContent = fmt(G.score); burst(l, 'great'); } else if (Math.random() < 0.5) G.fx.push({ x: laneX(l, 1) + (Math.random() - 0.5) * 18, y: G.L.hitY - 6, vx: (Math.random() - 0.5) * 60, vy: -120 - Math.random() * 160, t: performance.now(), life: 0.35, lane: G.fever ? 4 : l, s: 5 + Math.random() * 6 }); }
    // beats: lights pulse, sections change the dance, the colours and the camera
    const beat = Math.floor(t / (S.st * 4));
    if (beat !== G.beat && t >= 0) { G.beat = beat; A.partyBeat(beat % 4 === 0); countdown(beat); }
    const si = S.secs.findIndex(s => t >= s.t0 && t < s.t1);
    if (si !== G.sec && si >= 0) { G.sec = si; const sec = S.secs[si]; if (!A.dmBack) groove(sec.dance, G.song.bpm); A.partyColors(si % 2 ? [...G.song.pal.slice(2), ...G.song.pal.slice(0, 2)] : G.song.pal); }
    if (G.fever && t >= G.feverUntil) { G.fever = 0; G.glow = 0; A.partyFever(false); A.setEmotion('happy', 0.85); }
    if (G.fever) G.glow = Math.max(0, (G.feverUntil - t) / (S.bar * 8));
    ui.prog.style.transform = `scaleX(${Math.max(0, Math.min(1, t / S.dur)).toFixed(4)})`;
    draw(t);
    if (t > S.dur + 0.8 && !G.over) finish();
  }
  function countdown(beat) {
    const first = G.S.secs[1]?.b0 * 4 || 16, k = first - beat;
    const show = (txt, big) => { ui.count.textContent = txt; ui.count.className = 'rhcount go' + (big ? ' big' : ''); void ui.count.offsetWidth; ui.count.classList.add('on'); };
    if (beat === 1) show(G.song.title, false);
    if (k >= 1 && k <= 3) show(String(k), true);
    if (k === 0) show('Dance!', true);
  }

  function draw(t) {
    const L = G.L, x = ui.cv.getContext('2d'), S = G.S, lead = S.lead, nowMs = performance.now();
    x.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); x.clearRect(0, 0, L.W, L.H);
    const zN = -0.12, pN = P(zN), pF = P(1), F = G.fever, pulse = Math.max(0, 1 - ((t / (S.st * 4)) % 1) * 3);
    // highway body: dark glass fading into the distance
    const hwAt = s => L.hw / 2 * s;
    x.beginPath(); x.moveTo(L.cx - hwAt(pF.s), pF.y); x.lineTo(L.cx + hwAt(pF.s), pF.y); x.lineTo(L.cx + hwAt(pN.s), pN.y); x.lineTo(L.cx - hwAt(pN.s), pN.y); x.closePath();
    const bg = x.createLinearGradient(0, pF.y, 0, pN.y); bg.addColorStop(0, 'rgba(10,8,18,0)'); bg.addColorStop(0.3, 'rgba(10,8,18,.6)'); bg.addColorStop(1, F ? 'rgba(40,26,8,.78)' : 'rgba(10,8,18,.76)'); x.fillStyle = bg; x.fill();
    // lanes held: a column of light up the lane
    for (let l = 0; l < 4; l++) {
      const a = G.held[l] ? 1 : Math.max(0, 1 - (nowMs - G.press[l]) / 220); if (a <= 0.01) continue;
      const p1 = P(0), p2 = P(0.55), w1 = L.hw / 8 * p1.s, w2 = L.hw / 8 * p2.s;
      x.beginPath(); x.moveTo(laneX(l, p2.s) - w2, p2.y); x.lineTo(laneX(l, p2.s) + w2, p2.y); x.lineTo(laneX(l, p1.s) + w1, p1.y); x.lineTo(laneX(l, p1.s) - w1, p1.y); x.closePath();
      const g = x.createLinearGradient(0, p2.y, 0, p1.y); g.addColorStop(0, LANES[l] + '00'); g.addColorStop(1, LANES[l] + '55'); x.globalAlpha = a; x.fillStyle = g; x.fill(); x.globalAlpha = 1;
    }
    // lane lines
    x.lineWidth = 1;
    for (let i = 1; i < 4; i++) { const xf = L.cx + (i - 2) * L.hw / 4 * pF.s, xn = L.cx + (i - 2) * L.hw / 4 * pN.s, g = x.createLinearGradient(0, pF.y, 0, pN.y); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.14)'); x.strokeStyle = g; x.beginPath(); x.moveTo(xf, pF.y); x.lineTo(xn, pN.y); x.stroke(); }
    // frets: a line on every beat, stronger on the bar
    const b0 = Math.ceil(t / (S.st * 4)), bEnd = Math.floor((t + lead) / (S.st * 4));
    for (let b = b0; b <= bEnd; b++) { const z = (b * S.st * 4 - t) / lead; if (z < 0 || z > 1) continue; const p = P(z), bar = b % 4 === 0, fade = Math.min(1, (1 - z) * 2.2);
      x.strokeStyle = `rgba(255,255,255,${(bar ? 0.28 : 0.09) * fade})`; x.lineWidth = (bar ? 2 : 1) * p.s; x.beginPath(); x.moveTo(L.cx - hwAt(p.s), p.y); x.lineTo(L.cx + hwAt(p.s), p.y); x.stroke(); }
    // side rails: her colour (gold in Fever), flaring on the beat
    const rail = F ? '#ffd36b' : G.song.color;
    for (const sd of [-1, 1]) { const g = x.createLinearGradient(0, pF.y, 0, pN.y); g.addColorStop(0, rail + '00'); g.addColorStop(0.6, rail + 'aa'); g.addColorStop(1, rail);
      x.strokeStyle = g; x.lineWidth = 2.5 + 2 * pulse; x.shadowColor = rail; x.shadowBlur = 10 + 14 * pulse; x.beginPath(); x.moveTo(L.cx + sd * hwAt(pF.s), pF.y); x.lineTo(L.cx + sd * hwAt(pN.s), pN.y); x.stroke(); }
    x.shadowBlur = 0;
    // pads
    for (let l = 0; l < 4; l++) { const on = G.held[l] || nowMs - G.press[l] < 90, w = L.hw / 4 * 0.86 * (on ? 0.94 : 1), h = w * 0.48, X = laneX(l, 1); x.drawImage(SPR[(on ? 'padOn' : 'pad') + l], X - w / 2, L.hitY - h / 2, w, h); }
    // notes (far to near), with hold tails
    const notes = S.notes;
    let i0 = G.nextNote; while (i0 > 0 && notes[i0 - 1].len && notes[i0 - 1].t + notes[i0 - 1].len > t) i0--;
    const vis = [];
    for (let i = Math.max(0, i0 - 6); i < notes.length; i++) { const n = notes[i]; if (n.t - t > lead) break; if (n.t + (n.len || 0) < t - 0.3) continue; vis.push(n); }
    for (const n of vis) {   // tails first
      if (!n.len) continue;
      const zA = Math.max(n.hit && n.hit !== 'miss' && !n.broken ? 0 : zN, (n.t - t) / lead), zB = Math.min(1, (n.t + n.len - t) / lead); if (zB <= zA || zB < 0) continue;
      const a = P(zA), b = P(zB), wa = L.hw / 4 * 0.2 * a.s, wb = L.hw / 4 * 0.2 * b.s, on = G.hold[n.lane] === n, dead = n.hit === 'miss' || n.broken;
      x.beginPath(); x.moveTo(laneX(n.lane, b.s) - wb, b.y); x.lineTo(laneX(n.lane, b.s) + wb, b.y); x.lineTo(laneX(n.lane, a.s) + wa, a.y); x.lineTo(laneX(n.lane, a.s) - wa, a.y); x.closePath();
      x.fillStyle = dead ? 'rgba(160,160,170,.18)' : LANES[n.lane]; x.globalAlpha = dead ? 1 : on ? 0.95 : 0.6;
      if (on) { x.shadowColor = LANES[n.lane]; x.shadowBlur = 16; } x.fill(); x.shadowBlur = 0; x.globalAlpha = 1;
    }
    for (let j = vis.length - 1; j >= 0; j--) {
      const n = vis[j]; if (n.hit && n.hit !== 'miss') continue;
      const z = (n.t - t) / lead; if (z < zN) continue;
      const p = P(z), w = L.hw / 4 * 0.84 * p.s, h = w * 0.48, X = laneX(n.lane, p.s), fade = Math.min(1, (1 - z) * 5), gi = F ? 4 : n.lane;
      x.globalAlpha = n.hit === 'miss' ? 0.25 * fade : fade;
      x.globalCompositeOperation = 'lighter'; const gw = w * 1.5; x.drawImage(SPR['glow' + gi], X - gw / 2, p.y - gw * 0.3, gw, gw * 0.6); x.globalCompositeOperation = 'source-over';
      x.drawImage(SPR['gem' + n.lane], X - w / 2, p.y - h / 2, w, h);
      x.globalAlpha = 1;
    }
    // hit effects
    x.globalCompositeOperation = 'lighter';
    G.fx = G.fx.filter(f => {
      const age = (nowMs - f.t) / 1000;
      if (f.ring) { const life = 0.35; if (age > life) return false; const u = age / life, w = L.hw / 4 * (0.9 + 0.8 * u); x.globalAlpha = (1 - u) * (f.k === 'perfect' ? 1 : 0.7); x.lineWidth = 4 * (1 - u) + 1; x.strokeStyle = F ? '#ffd36b' : LANES[f.lane]; x.beginPath(); x.ellipse(f.x, f.y, w / 2, w * 0.22, 0, 0, Math.PI * 2); x.stroke(); return true; }
      if (age > f.life) return false;
      const u = age / f.life, px = f.x + f.vx * age, py = f.y + f.vy * age + 420 * age * age, s = f.s * (1 - u * 0.6);
      x.globalAlpha = 1 - u; x.drawImage(SPR['glow' + f.lane], px - s * 1.6, py - s * 1.6, s * 3.2, s * 3.2); x.drawImage(SPR.spark, px - s / 2, py - s / 2, s, s); return true;
    });
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    // judgement + combo, just above the pads
    const pop = G.pops[G.pops.length - 1]; G.pops = G.pops.slice(-3);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (pop) {
      const age = (nowMs - pop.t) / 1000;
      if (age < 0.6) { const u = age / 0.6, sc = 1 + 0.35 * Math.max(0, 1 - age * 8), label = { perfect: 'Perfect', great: 'Great', good: 'Good', miss: 'Miss' }[pop.k];
        x.globalAlpha = 1 - u * u; x.font = `700 ${Math.round(20 * sc)}px ${RF}`; x.fillStyle = pop.k === 'miss' ? 'rgba(255,255,255,.55)' : '#fff';
        x.shadowColor = pop.k === 'perfect' ? (F ? '#ffd36b' : G.song.color) : 'rgba(0,0,0,.6)'; x.shadowBlur = pop.k === 'perfect' ? 14 : 6;
        x.fillText(label, L.cx, L.hitY - 64 - 10 * u); x.shadowBlur = 0; x.globalAlpha = 1; }
    }
    if (G.combo >= 5) { x.font = `800 30px ${RF}`; x.fillStyle = 'rgba(255,255,255,.92)'; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 8; x.fillText(G.combo, L.cx, L.hitY - 104); x.shadowBlur = 0;
      x.font = `700 10px ${RF}`; x.fillStyle = 'rgba(255,255,255,.6)'; x.fillText(G.mult > 1 ? `COMBO  ×${G.mult * (F ? 2 : 1)}` : 'COMBO', L.cx, L.hitY - 84); }
    // glow meter under the pads
    const mw = L.hw * 0.5, my = L.hitY + L.hw / 4 * 0.86 * 0.24 + 16;
    x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.roundRect(L.cx - mw / 2, my, mw, 4, 2); x.fill();
    if (G.glow > 0) { const g = x.createLinearGradient(L.cx - mw / 2, 0, L.cx + mw / 2, 0); g.addColorStop(0, '#ffb23d'); g.addColorStop(1, '#ffe7a3'); x.fillStyle = g; x.shadowColor = '#ffd36b'; x.shadowBlur = G.glow >= 1 || F ? 12 : 4; x.beginPath(); x.roundRect(L.cx - mw / 2, my, mw * G.glow, 4, 2); x.fill(); x.shadowBlur = 0; }
    // Fever banner
    if (G.feverAt) { const age = (nowMs - G.feverAt) / 1000; if (age < 1.6) { const u = age / 1.6, sc = 1 + 0.25 * Math.max(0, 1 - age * 5); x.globalAlpha = age < 1.2 ? 1 : (1.6 - age) / 0.4; x.font = `800 ${Math.round(34 * sc)}px ${RF}`;
      const g = x.createLinearGradient(L.cx - 90, 0, L.cx + 90, 0); g.addColorStop(0, '#ffb23d'); g.addColorStop(0.5, '#fff3c4'); g.addColorStop(1, '#ff5fae'); x.fillStyle = g; x.shadowColor = '#ffb23d'; x.shadowBlur = 20;
      x.fillText('FEVER', L.cx, L.farY - 10 - 14 * u); x.shadowBlur = 0; x.globalAlpha = 1; } }
  }

  // ---------- camera crew
  function crew(on) {
    if (!on) { const c = A.camHook && A._crew; if (c) c.leaving = performance.now(); return; }
    const _v = new THREE.Vector3(), _l = new THREE.Vector3(), hipS = new THREE.Vector3(), headS = new THREE.Vector3();
    const st = { leaving: 0, w: 0, init: false, punch: 0 }; A._crew = st;
    A.camHook = dt => {
      const cam = A.camera, h = A.headY || 1.5;
      const hip = A.bones?.hips?.getWorldPosition(_v); const head = A.vrm?.humanoid?.getRawBoneNode('head')?.getWorldPosition(_l);
      if (!st.init) { if (hip) hipS.copy(hip); if (head) headS.copy(head); st.init = true; }
      const k = s => 1 - Math.exp(-s * dt); if (hip) hipS.lerp(hip, k(2.2)); if (head) headS.lerp(head, k(3));
      // which shot, and how far into it
      let shot = SHOTS.wide, u = 0.5, glide = 0;
      if (G?.S && G.t0) {
        const t = now(), S = G.S, si = Math.max(0, S.secs.findIndex(s => t >= s.t0 && t < s.t1)), sec = S.secs[si] || S.secs[0];
        const list = G.fever ? [['orbit', 2], ['low', 2], ['orbitR', 2], ['lowL', 2]] : CUTS[sec.n] || CUTS.verse;
        const barIn = Math.max(0, (t - sec.t0) / S.bar); let acc = 0, j = 0, tot = list.reduce((a, c) => a + c[1], 0), bi = barIn % tot;
        for (j = 0; j < list.length; j++) { if (bi < acc + list[j][1]) break; acc += list[j][1]; }
        j = Math.min(j, list.length - 1); shot = SHOTS[list[j][0]]; u = Math.max(0, Math.min(1, (bi - acc) / list[j][1]));
        if (list[j][2]) glide = 1;
        if (t < 0) { shot = SHOTS.crane; u = 0; }
        if (sec.n === 'chorus' || G.fever) { const bp = (t / (S.st * 4)) % 1; st.punch = Math.max(0, 1 - bp * 4); } else st.punch *= 0.9;
      }
      const L = (a, w) => a[0] + (a[1] - a[0]) * w, e = u * u * (3 - 2 * u), w = 0.15 * u + 0.85 * e;   // drifts all the way through, slow at both ends
      const yaw = THREE.MathUtils.degToRad(L(shot.yaw, w)), pitch = THREE.MathUtils.degToRad(L(shot.pitch, w)), fov = shot.fov;
      const full = (h * 1.9) / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)));   // her whole body fits above the highway (the view is lifted 10%)
      const dist = full * L(shot.dist, w), lookY = h * L(shot.look, w);
      const tgt = shot.head ? new THREE.Vector3(headS.x, headS.y - 0.04, headS.z) : new THREE.Vector3(hipS.x * 0.7, lookY, hipS.z * 0.5);
      const t2 = performance.now() / 1000;
      const pos = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(tgt);
      pos.x += Math.sin(t2 * 0.9) * 0.012; pos.y += Math.sin(t2 * 1.3 + 1) * 0.008;   // a held camera, never dead still
      // shot changes: cuts, unless this shot glides in
      const key = shot; if (st.shot !== key) { st.from = st.cur ? { p: st.cur.p.clone(), l: st.cur.l.clone(), f: st.cur.f } : null; st.shot = key; st.cutAt = performance.now(); st.glide = glide; }
      let P0 = pos, L0 = tgt, F0 = fov - 1.2 * st.punch;
      if (st.glide && st.from) { const g = Math.min(1, (performance.now() - st.cutAt) / 1400), ge = g * g * (3 - 2 * g); P0 = st.from.p.clone().lerp(pos, ge); L0 = st.from.l.clone().lerp(tgt, ge); F0 = st.from.f + (F0 - st.from.f) * ge; }
      st.cur = { p: P0.clone(), l: L0.clone(), f: F0 };
      // in and out of the crew: blend from / to the normal camera
      st.w = st.leaving ? Math.max(0, 1 - (performance.now() - st.leaving) / 1100) : Math.min(1, st.w + dt / 1.2);
      const we = st.w * st.w * (3 - 2 * st.w);
      cam.position.lerp(P0, we); const look = A.camLook.clone().lerp(L0, we); cam.lookAt(look);
      cam.fov = 28 + (F0 - 28) * we; cam.updateProjectionMatrix();
      if (st.leaving && st.w <= 0) { A.camHook = null; A._crew = null; cam.fov = 28; cam.updateProjectionMatrix(); }
    };
  }

  // ---------- the end
  function finish() {
    G.over = true;
    const c = G.counts, total = c.perfect + c.great + c.good + c.miss || 1, acc = (c.perfect + c.great * 0.8 + c.good * 0.5) / total, gr = grade(acc);
    const B = best(), key = G.song.id + ':' + diff, prev = B[key], isNew = !prev || G.score > prev.s;
    if (isNew) { B[key] = { s: G.score, g: gr }; d.store.set('rh_best', B); }
    ui.end.querySelector('.rhet').textContent = `${G.song.title} · ${diff[0].toUpperCase() + diff.slice(1)}`;
    ui.end.querySelector('.rhgrade').textContent = gr; ui.end.querySelector('.rhgrade').dataset.g = gr;
    ui.end.querySelector('.rhsc').textContent = fmt(G.score);
    ui.end.querySelector('.rhnew').hidden = !isNew || !prev;
    ui.end.querySelector('.rhstats').innerHTML = `<span><b>${c.perfect}</b>Perfect</span><span><b>${c.great}</b>Great</span><span><b>${c.good}</b>Good</span><span><b>${c.miss}</b>Miss</span><span class="w"><b>${Math.round(acc * 100)}%</b>Accuracy</span><span class="w"><b>${G.maxCombo}</b>Best combo</span>`;
    clearInterval(G.sched); G.run = false; cancelAnimationFrame(G.raf);
    setTimeout(() => { if (!G?.over) return; ui.root.classList.remove('on'); G.synth?.kill(); A.setParty(false); A.partyFever(false); A.stopPerform(); crew(false); A.setLift(0, 1); ui.end.classList.add('on'); }, 600);
    if (gr === 'S' || gr === 'A') d.confetti?.(3500);
    d.xp?.(gr === 'S' ? 30 : gr === 'A' ? 22 : gr === 'B' ? 15 : 8);
    setTimeout(() => d.say(pick(gr === 'S' || gr === 'A' ? LINES.great : gr === 'B' || gr === 'C' ? LINES.good : LINES.meh)), 900);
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
  return { get on() { return !!G || !!ui?.end.classList.contains('on') || document.body.classList.contains('dance'); }, get picking() { return !!ui?.pick.classList.contains('on'); }, start, stop: () => quit(), SONGS, buildSong, Synth, _g: () => G, _now: at => now(at), _fever: () => fever() };
}
export { SONGS, buildSong, Synth };
