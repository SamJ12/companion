// Manpu: the little comic symbols around her head (anger vein, sweat drop, hearts…).
// Hand-drawn SVG in one style: dark ink outline, soft gradient fill, a white glint. They pin to her face every frame.
const INK = '#1d1420';
let gid = 0;
const grad = (a, b, dir = 'v') => { const id = 'mg' + (++gid); return { id, def: `<linearGradient id="${id}" x1="0" y1="0" x2="${dir === 'h' ? 1 : 0}" y2="${dir === 'h' ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>` }; };
const svg = (body, defs = '') => `<svg viewBox="0 0 100 100" overflow="visible"><defs>${defs}</defs>${body}</svg>`;
const ink = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const glint = (x, y, rx = 7, ry = 4, rot = -30) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity=".9"/>`;
// a thick line glyph: ink underneath, colour on top (comic lettering look)
const stroke2 = (d, col, w = 11) => `<path d="${d}" fill="none" ${ink(w + 8)}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

const HEART = 'M50 88 C22 68 7 51 7 33 C7 18 19 8 32 8 C41 8 47 13 50 20 C53 13 59 8 68 8 C81 8 93 18 93 33 C93 51 78 68 50 88 Z';
const CLOUD = 'M24 74 C9 74 6 56 18 51 C15 36 32 28 42 36 C46 20 68 20 72 35 C85 29 97 42 90 55 C100 62 93 77 80 75 Z';
const DROP = 'M50 6 C50 6 82 46 82 64 C82 82 67 95 50 95 C33 95 18 82 18 64 C18 46 50 6 50 6 Z';
const STAR4 = 'M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z';
const FLAME = 'M50 4 C62 24 84 34 84 62 C84 82 68 96 50 96 C32 96 16 82 16 62 C16 44 28 36 33 20 C40 32 44 34 47 37 C46 24 47 13 50 4 Z';

const G = {};
{ const g = grad('#ff9ec0', '#ff2f73'); G.heart = svg(`<path d="${HEART}" fill="url(#${g.id})" ${ink(6)}/>${glint(29, 27)}`, g.def); }
{ const g = grad('#ff6b6b', '#d1122f'); const q = `<path d="M31 14 Q50 46 69 14 Q50 30 31 14 Z" fill="url(#${g.id})" ${ink(5)}/>`;
  G.vein = svg([0, 90, 180, 270].map(a => `<g transform="rotate(${a} 50 50)">${q}</g>`).join(''), g.def); }
{ const g = grad('#ffffff', '#e4e8f2'); G.puff = svg(`<path d="${CLOUD}" fill="url(#${g.id})" ${ink(5)}/>`, g.def); }
{ let d = 'M50 50'; for (let i = 0; i < 60; i++) { const t = i / 60 * Math.PI * 9, r = 20 + 16 * Math.sin(i * 1.7); d += ` L${(50 + Math.cos(t) * r * 1.3).toFixed(1)} ${(50 + Math.sin(t * 1.1) * r * 0.8).toFixed(1)}`; }
  G.scribble = svg(`<path d="${d}" fill="none" ${ink(4)}/>`); }
G.ticks = svg(`<path d="M18 30 L40 44 M30 12 L46 36 M52 8 L54 34" fill="none" ${ink(7)}/>`);
{ const g = grad('#fffbe0', '#ffc93c'); G.sparkle = svg(`<path d="${STAR4}" fill="url(#${g.id})" ${ink(4)}/>`, g.def); }
{ const g = grad('#a58bff', '#ff6fb0'); G.note = svg(`<ellipse cx="34" cy="76" rx="15" ry="11" transform="rotate(-22 34 76)" fill="url(#${g.id})" ${ink(5)}/><path d="M47 72 L47 14 Q72 22 70 46 Q63 33 47 30" fill="url(#${g.id})" ${ink(5)}/>`, g.def); }
{ const g = grad('#ffd3e6', '#ff8fbf'); const pet = [0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="26" rx="15" ry="21" transform="rotate(${a} 50 50)" fill="url(#${g.id})" ${ink(4)}/>`).join('');
  G.flower = svg(`${pet}<circle cx="50" cy="50" r="12" fill="#ffd54a" ${ink(4)}/>`, g.def); }
G.blush = svg(`<ellipse cx="50" cy="50" rx="46" ry="26" fill="#ff6f91" opacity=".28"/><path d="M22 66 L36 36 M40 66 L54 36 M58 66 L72 36" fill="none" stroke="#e8436a" stroke-width="6" stroke-linecap="round"/>`);
{ const g = grad('#d8f1ff', '#4aa3ff'); G.drop = svg(`<path d="${DROP}" fill="url(#${g.id})" ${ink(6)}/>${glint(38, 58, 6, 10, 20)}`, g.def); }
G.excl = svg(`${stroke2('M50 12 L50 58', '#ffd23f', 13)}<circle cx="50" cy="83" r="9" fill="#ffd23f" ${ink(5)}/>`);
G.quest = svg(`${stroke2('M30 32 Q30 10 52 10 Q74 10 74 30 Q74 44 56 50 L54 60', '#8fd0ff', 12)}<circle cx="54" cy="84" r="8.5" fill="#8fd0ff" ${ink(5)}/>`);
G.shock = svg(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, l = i % 2 ? 0.72 : 0.86; const x1 = 50 + Math.cos(a) * 34, y1 = 50 + Math.sin(a) * 34, x2 = 50 + Math.cos(a) * 34 / l * 1.4, y2 = 50 + Math.sin(a) * 34 / l * 1.4;
  const n = 2.2, px = -Math.sin(a) * n, py = Math.cos(a) * n; return `<path d="M${(x1 + px).toFixed(1)} ${(y1 + py).toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${(x1 - px).toFixed(1)} ${(y1 - py).toFixed(1)} Z" fill="${INK}"/>`; }).join(''));
{ const g = grad('rgba(70,40,140,.55)', 'rgba(70,40,140,0)'); G.gloom = svg(`<rect x="0" y="0" width="100" height="100" fill="url(#${g.id})"/>` + [12, 26, 40, 54, 68, 82].map((x, i) => `<path d="M${x} 4 L${x} ${48 + (i % 3) * 14}" stroke="#4b3a8c" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join(''), g.def); }
{ const g = grad('#d3d9e8', '#8a93ab'); G.rain = svg(`<path d="${CLOUD}" fill="url(#${g.id})" ${ink(5)}/>`, g.def); }
{ const g = grad('#d8f1ff', '#59b0ff'); G.tear = svg(`<path d="${DROP}" fill="url(#${g.id})" ${ink(7)}/>`, g.def); }
{ const g = grad('#ffffff', '#cfe3ff'); G.soul = svg(`<path d="M50 10 C72 10 80 30 78 50 C76 66 70 78 76 92 C64 86 58 94 50 88 C42 94 36 86 24 92 C30 78 24 66 22 50 C20 30 28 10 50 10 Z" fill="url(#${g.id})" ${ink(5)}/><circle cx="41" cy="42" r="4" fill="${INK}"/><circle cx="59" cy="42" r="4" fill="${INK}"/>`, g.def); }
{ let d = 'M50 50'; for (let i = 1; i < 70; i++) { const t = i / 70 * Math.PI * 6, r = i / 70 * 40; d += ` L${(50 + Math.cos(t) * r).toFixed(1)} ${(50 + Math.sin(t) * r).toFixed(1)}`; }
  G.spiral = svg(`<circle cx="50" cy="50" r="44" fill="#fff" ${ink(5)}/><path d="${d}" fill="none" ${ink(5)}/>`); }
{ const g = grad('#ffffff', '#eef0f7'); G.think = svg(`<path d="M18 58 C4 58 4 36 18 34 C18 16 40 10 50 22 C60 8 86 14 84 34 C98 36 98 58 82 60 C80 74 58 76 52 66 C44 76 20 74 18 58 Z" fill="url(#${g.id})" ${ink(5)}/><circle cx="34" cy="44" r="5" fill="${INK}"/><circle cx="51" cy="44" r="5" fill="${INK}"/><circle cx="68" cy="44" r="5" fill="${INK}"/><circle cx="20" cy="84" r="7" fill="#fff" ${ink(4)}/><circle cx="8" cy="97" r="4" fill="#fff" ${ink(3)}/>`, g.def); }
{ const g = grad('#fff6b0', '#ffc21f'); G.bulb = svg(`<path d="M50 10 C31 10 20 25 20 40 C20 54 30 60 35 70 L65 70 C70 60 80 54 80 40 C80 25 69 10 50 10 Z" fill="url(#${g.id})" ${ink(5)}/><path d="M37 76 L63 76 M39 84 L61 84" ${ink(7)}/>${glint(36, 30, 6, 9, 30)}`, g.def); }
G.rays = svg([-60, -30, 0, 30, 60].map(a => `<path d="M50 6 L50 -8" transform="rotate(${a} 50 50)" ${ink(6)}/>`).join(''));
G.dot = svg(`<circle cx="50" cy="50" r="16" fill="${INK}"/>`);
{ const g = grad('#ff5a5a', '#8e0f2e'); G.horn = svg(`<path d="M30 92 Q12 50 40 8 Q42 52 66 82 Z" fill="url(#${g.id})" ${ink(5)}/>`, g.def); }
G.z = svg(stroke2('M28 28 L72 28 L28 72 L72 72', '#9fc8ff', 11));
{ const g = grad('#ffffff', '#dfe6f3'); G.sigh = svg(`<path d="M20 60 C8 60 8 42 20 40 C22 26 40 22 48 32 C56 22 76 26 76 40 C90 42 90 60 76 62 Z" fill="url(#${g.id})" ${ink(4)}/>`, g.def); }
{ const g = grad('#fff27a', '#ff3b1f'); const g2 = grad('#ffffff', '#ffe066'); G.fire = svg(`<path d="${FLAME}" fill="url(#${g.id})" ${ink(5)}/><path d="M50 46 C56 56 66 62 66 74 C66 84 58 90 50 90 C42 90 34 84 34 74 C34 66 42 60 50 46 Z" fill="url(#${g2.id})"/>`, g.def + g2.def); }
{ const g = grad('#fff59d', '#ffb300'); let d = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 26 : 48; d += (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r).toFixed(1); }
  G.burst = svg(`<path d="${d}Z" fill="url(#${g.id})" ${ink(5)}/>`, g.def); }
G.lines = svg([0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M50 8 L50 -14" transform="rotate(${a} 50 50)" ${ink(6)}/>`).join(''));

// part: [glyph, anchor, x, y (in u = 10 cm), size (u), anim, delay ms, rotation]
const E = {
  anger:     { label: '💢 Anger', parts: [['vein', 'top', 0.75, 0.5, 0.75, 'throb', 0]] },
  steam:     { label: 'Steam', parts: [['puff', 'top', -0.55, -0.1, 0.5, 'rise', 0], ['puff', 'top', 0.1, -0.25, 0.6, 'rise', 180], ['puff', 'top', 0.65, -0.1, 0.45, 'rise', 360]] },
  grumpy:    { label: 'Grumpy scribble', parts: [['scribble', 'top', 0, -0.55, 0.9, 'jitter', 0]] },
  irritated: { label: 'Irritated ticks', parts: [['ticks', 'top', 0.85, 0.45, 0.65, 'twitch', 0, 20]] },
  hearts:    { label: '♥ Hearts', parts: [['heart', 'top', -0.6, 0.2, 0.4, 'float', 0], ['heart', 'top', 0.7, 0.0, 0.5, 'float', 250], ['heart', 'top', 0.05, -0.35, 0.32, 'float', 500]] },
  loveburst: { label: 'Heart burst', parts: [['lines', 'top', 0.75, -0.05, 0.95, 'flash', 120], ['heart', 'top', 0.75, -0.05, 0.6, 'bigpop', 0]] },
  sparkles:  { label: '✨ Sparkles', parts: [['sparkle', 'face', -1.0, -0.5, 0.42, 'twinkle', 0], ['sparkle', 'face', 1.05, -0.7, 0.55, 'twinkle', 200], ['sparkle', 'face', 0.85, 0.35, 0.3, 'twinkle', 420]] },
  notes:     { label: '♪ Notes', parts: [['note', 'top', 0.75, 0.15, 0.6, 'sway', 0], ['note', 'top', 1.1, -0.3, 0.45, 'sway', 350, 12]] },
  flowers:   { label: 'Flowers', parts: [['flower', 'face', -1.0, -0.6, 0.45, 'bloom', 0], ['flower', 'face', 1.0, -0.8, 0.38, 'bloom', 180], ['flower', 'face', 1.15, 0.1, 0.32, 'bloom', 360], ['flower', 'face', -1.1, 0.2, 0.3, 'bloom', 520]] },
  blush:     { label: 'Blush', parts: [['blush', 'eyeL', -0.05, 0.28, 0.42, 'fadein', 0], ['blush', 'eyeR', 0.05, 0.28, 0.42, 'fadein', 0]] },
  sweat:     { label: '💧 Sweat drop', parts: [['drop', 'top', 0.85, 0.4, 0.42, 'slide', 0]] },
  nervous:   { label: 'Nervous sweat', parts: [['drop', 'top', 0.8, 0.3, 0.28, 'flyR', 0, 30], ['drop', 'top', -0.8, 0.3, 0.26, 'flyL', 120, -30], ['drop', 'top', 0.95, 0.75, 0.22, 'flyR', 240, 50]] },
  flustered: { label: 'Flustered', parts: [['blush', 'eyeL', -0.05, 0.28, 0.42, 'fadein', 0], ['blush', 'eyeR', 0.05, 0.28, 0.42, 'fadein', 0], ['puff', 'top', -0.75, 0.25, 0.35, 'rise', 100], ['puff', 'top', 0.75, 0.25, 0.35, 'rise', 250]] },
  excl:      { label: '❗ Exclamation', parts: [['excl', 'top', 0.75, -0.25, 0.6, 'bigpop', 0, 10]] },
  question:  { label: '❓ Question', parts: [['quest', 'top', 0.75, -0.25, 0.55, 'bob', 0, 12]] },
  shocked:   { label: '⁉ Shocked', parts: [['excl', 'top', 0.55, -0.3, 0.55, 'bigpop', 0, -8], ['quest', 'top', 0.95, -0.3, 0.5, 'bigpop', 120, 12]] },
  shocklines:{ label: 'Shock lines', parts: [['shock', 'face', 0, -0.15, 2.4, 'flash', 0]] },
  startled:  { label: 'Startled + vein', parts: [['vein', 'top', -0.7, 0.3, 0.45, 'throb', 0], ['excl', 'top', 0.75, -0.25, 0.55, 'bigpop', 120]] },
  gloom:     { label: 'Gloom lines', parts: [['gloom', 'eye', 0, -0.3, 1.2, 'drawdown', 0]] },
  rain:      { label: 'Rain cloud', parts: [['rain', 'top', 0, -0.55, 0.85, 'hover', 0], ['tear', 'top', -0.2, -0.25, 0.14, 'rainfall', 300], ['tear', 'top', 0.15, -0.25, 0.14, 'rainfall', 650], ['tear', 'top', 0.0, -0.25, 0.14, 'rainfall', 1000]] },
  tears:     { label: 'Tears', parts: [['tear', 'eyeL', 0, 0.12, 0.16, 'cry', 0], ['tear', 'eyeR', 0, 0.12, 0.16, 'cry', 300], ['tear', 'eyeL', 0, 0.12, 0.14, 'cry', 900]] },
  soul:      { label: 'Soul leaving', parts: [['soul', 'mouth', 0.1, -0.1, 0.5, 'ghost', 0]] },
  dizzy:     { label: 'Spiral eyes', parts: [['spiral', 'eyeL', 0, 0, 0.26, 'spin', 0], ['spiral', 'eyeR', 0, 0, 0.26, 'spin', 0]] },
  thinking:  { label: '💭 Thinking', parts: [['think', 'top', 0.95, -0.35, 0.85, 'hover', 0]] },
  idea:      { label: '💡 Idea', parts: [['rays', 'top', 0.1, -0.5, 0.75, 'flash', 250], ['bulb', 'top', 0.1, -0.5, 0.55, 'bigpop', 0]] },
  speechless:{ label: '… Speechless', parts: [['dot', 'top', 0.6, -0.15, 0.16, 'pop', 0], ['dot', 'top', 0.85, -0.15, 0.16, 'pop', 300], ['dot', 'top', 1.1, -0.15, 0.16, 'pop', 600]] },
  devil:     { label: '😈 Devil horns', parts: [['horn', 'top', -0.45, 0.05, 0.38, 'pop', 0, -12], ['horn', 'top', 0.45, 0.05, 0.38, 'popM', 80, 12]] },
  wink:      { label: 'Wink star', parts: [['sparkle', 'eyeR', 0.4, -0.15, 0.45, 'twinkle', 0], ['sparkle', 'eyeR', 0.7, 0.12, 0.25, 'twinkle', 200]] },
  sleepy:    { label: '💤 Zzz', parts: [['z', 'top', 0.55, 0.0, 0.25, 'zfloat', 0], ['z', 'top', 0.75, -0.25, 0.32, 'zfloat', 450], ['z', 'top', 1.0, -0.55, 0.4, 'zfloat', 900]] },
  sigh:      { label: 'Sigh', parts: [['sigh', 'mouth', 0.4, 0.05, 0.45, 'puffout', 0]] },
  firedup:   { label: '🔥 Fired up', parts: [['fire', 'face', -0.95, 0.15, 0.6, 'flicker', 0, -10], ['fire', 'face', 0.95, 0.15, 0.6, 'flicker', 120, 10]] },
  letsgo:    { label: "Let's go!", parts: [['burst', 'top', 0.85, -0.15, 0.6, 'bigpop', 0], ['sparkle', 'top', 1.25, -0.5, 0.25, 'twinkle', 250]] },
};
export const MANPU = Object.fromEntries(Object.entries(E).map(([k, v]) => [k, v.label]));

export class Manpu {
  constructor(layer, avatar) { this.layer = layer; this.av = avatar; this.live = []; this.raf = 0; }
  play(kind, ms = 2600) {
    const e = E[kind]; if (!e) return;
    const box = document.createElement('div'); box.className = 'mp';
    box.innerHTML = e.parts.map(([g, a, x, y, s, an, d = 0, r = 0]) => `<i data-a="${a}" data-x="${x}" data-y="${y}" style="--s:${s};--d:${d}ms;--r:${r}deg"><b class="${an}">${G[g]}</b></i>`).join('');
    this.layer.appendChild(box);
    const item = { box, parts: [...box.children], end: performance.now() + ms };
    this.live.push(item);
    setTimeout(() => box.classList.add('out'), ms - 450);
    setTimeout(() => { box.remove(); this.live = this.live.filter(x => x !== item); }, ms);
    if (!this.raf) this.tick();
  }
  tick() {
    if (!this.live.length) { this.raf = 0; return; }
    const f = this.av.faceScreen?.();
    if (f) for (const it of this.live) {
      it.box.style.setProperty('--u', f.u.toFixed(1) + 'px');
      for (const p of it.parts) { const a = f[p.dataset.a] || f.face; p.style.transform = `translate(${(a.x + p.dataset.x * f.u).toFixed(1)}px,${(a.y + p.dataset.y * f.u).toFixed(1)}px)`; }
    }
    this.raf = requestAnimationFrame(() => this.tick());
  }
}
