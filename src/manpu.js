// Manpu: the little comic symbols around her head (anger vein, sweat drops, hearts…).
// Flat and soft, no outlines: rounded strokes and gentle gradients. Every piece of a symbol moves on its own
// (veins throb, lines shoot out one after another, sparkles twinkle with tiny glints), and they're pinned to her face.
const Y = ['#ffe27a', '#ffb52e'], C = ['#ff8c8f', '#ff4f6a'], B = ['#9ad9ff', '#4aa6ff'], G = ['#f1eef7', '#c4bed6'], D = ['#cfc7e6', '#9a90bd'], K = ['#6e6788', '#4a4462'];
const gr = (id, [a, b]) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const DEFS = `<defs><filter id="mpSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>${gr('mpY', Y)}${gr('mpC', C)}${gr('mpB', B)}${gr('mpG', G)}${gr('mpD', D)}${gr('mpK', K)}</defs>`;
const svg = body => `<svg viewBox="0 0 100 100" overflow="visible">${body}</svg>`;
const ln = (d, col, w, cls, i = 0) => `<path class="${cls}" style="--i:${i}" d="${d}" pathLength="1" fill="none" stroke="url(#mp${col})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, r) => `M${cx} ${cy - r} Q${cx + r * .16} ${cy - r * .16} ${cx + r} ${cy} Q${cx + r * .16} ${cy + r * .16} ${cx} ${cy + r} Q${cx - r * .16} ${cy + r * .16} ${cx - r} ${cy} Q${cx - r * .16} ${cy - r * .16} ${cx} ${cy - r}Z`;
const HEART = 'M50 90 C24 72 6 56 6 36 C6 20 18 9 32 9 C41 9 47 14 50 21 C53 14 59 9 68 9 C82 9 94 20 94 36 C94 56 76 72 50 90 Z';
const DROP = 'M50 6 C50 6 84 46 84 65 C84 83 69 96 50 96 C31 96 16 83 16 65 C16 46 50 6 50 6 Z';

const GL = {
  // two concave stars plus a few tiny glints
  sparkle: svg(`<path class="tw" style="--i:0" d="${star(40, 58, 36)}" fill="url(#mpY)"/><path class="tw" style="--i:2" d="${star(82, 16, 15)}" fill="url(#mpY)"/>
    <circle class="gl" style="--i:1" cx="88" cy="56" r="3" fill="#fff"/><circle class="gl" style="--i:3" cx="10" cy="20" r="2.4" fill="#fff"/><circle class="gl" style="--i:5" cx="66" cy="92" r="2" fill="#fff"/>`),
  // three short lines shooting out of a corner (surprise / "!")
  burst: svg(ln('M22 50 L10 12', 'Y', 10, 'sh', 0) + ln('M44 56 L52 18', 'Y', 10, 'sh', 1) + ln('M58 76 L88 54', 'Y', 10, 'sh', 2)),
  // a curved line with cross ticks (tension, about to snap)
  tension: svg(ln('M6 76 Q48 40 94 22', 'D', 7, 'dr', 0) + ln('M22 54 L34 74', 'D', 7, 'tk', 1) + ln('M42 42 L52 62', 'D', 7, 'tk', 2) + ln('M60 32 L70 52', 'D', 7, 'tk', 3) + ln('M78 24 L86 42', 'D', 7, 'tk', 4)),
  // the anger vein: four bent strokes around an empty middle
  vein: svg([0, 90, 180, 270].map((a, i) => `<g transform="rotate(${a} 50 50)">${ln('M40 12 Q42 36 14 40', 'C', 12, 'vn', i)}</g>`).join('')),
  // gloom: grey lines dropping down over her
  gloom: svg([[10, 70], [28, 92], [46, 60], [64, 84], [82, 66]].map(([x, h], i) => ln(`M${x} 6 L${x} ${h}`, 'D', 6, 'gm', i)).join('')),
  // blush: three slashes
  blush: svg(`<ellipse class="bf" cx="50" cy="52" rx="50" ry="30" fill="#ff6f86" opacity=".22"/>` + [18, 44, 70].map((x, i) => ln(`M${x} 70 L${x + 16} 34`, 'C', 9, 'sl', i)).join('')),
  // puffy cross (ouch / bonk)
  ouch: svg(`<g class="wb"><g><rect x="38" y="4" width="24" height="92" rx="12" fill="url(#mpG)" transform="rotate(45 50 50)"/><rect x="38" y="4" width="24" height="92" rx="12" fill="url(#mpG)" transform="rotate(-45 50 50)"/></g></g>`),
  // two sweat drops with a soft glint
  sweat: svg(`<g class="dr1"><path d="${DROP}" transform="translate(-6 18) scale(.72)" fill="url(#mpB)"/><ellipse cx="22" cy="72" rx="4" ry="8" fill="#fff" opacity=".55"/></g>
    <g class="dr2"><path d="${DROP}" transform="translate(52 -4) scale(.5)" fill="url(#mpB)"/></g>`),
  // two notes, each bobbing on its own
  notes: svg(`<g class="nb" style="--i:0"><ellipse cx="24" cy="62" rx="14" ry="11" transform="rotate(-20 24 62)" fill="url(#mpB)"/>${ln('M36 58 L36 14 Q48 18 52 30', 'B', 7, '', 0)}</g>
    <g class="nb" style="--i:2"><ellipse cx="66" cy="86" rx="12" ry="9" transform="rotate(-20 66 86)" fill="url(#mpB)"/>${ln('M76 82 L76 44 Q90 46 92 60', 'B', 6, '', 0)}</g>`),
  // two hearts beating out of step
  hearts: svg(`<g class="hb" style="--i:0"><path d="${HEART}" transform="translate(2 34) scale(.6)" fill="url(#mpC)"/></g><g class="hb" style="--i:3"><path d="${HEART}" transform="translate(52 4) scale(.5) rotate(12 50 50)" fill="url(#mpC)"/></g>`),
  // a little whirlwind (flustered, spinning out)
  whirl: svg([[50, 18, 40, 9], [52, 38, 31, 8], [50, 56, 22, 7], [46, 72, 14, 6], [42, 86, 7, 5]].map(([x, y, rx, ry], i) => `<ellipse class="wh" style="--i:${i}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#mpG)" stroke-width="5.5"/>`).join('')),
  // a curl of breath (a sigh)
  curl: svg(ln('M40 96 Q12 84 18 58 Q24 36 46 40 Q62 46 54 60 Q46 70 38 60', 'G', 7, 'dr', 0) + ln('M64 34 Q66 22 76 22 Q86 24 84 34 Q80 42 72 38', 'G', 5, 'dr', 2)),
  // the yellow zigzag jolt (startled)
  jolt: svg(ln('M8 40 L24 76 L40 46 L56 80 L74 26 L92 58', 'Y', 9, 'dr', 0)),
  // a huffing cloud with puffs shooting out below
  huff: svg(`<path class="cl" d="M24 58 C10 58 8 40 20 36 C20 22 38 16 46 26 C52 14 74 16 76 30 C90 30 94 48 82 54 C80 60 74 62 68 60 Z" fill="url(#mpG)"/>` + ln('M34 70 L28 88', 'G', 6, 'pf', 0) + ln('M50 70 L50 92', 'G', 6, 'pf', 1) + ln('M66 70 L72 88', 'G', 6, 'pf', 2)),
  // two bright triangles (got it! / a glint)
  glint: svg(`<path class="tg" style="--i:0" d="M8 22 L44 30 L22 66 Z" fill="url(#mpY)" stroke="url(#mpY)" stroke-width="6" stroke-linejoin="round"/><path class="tg" style="--i:2" d="M58 34 L92 50 L60 80 Z" fill="url(#mpY)" stroke="url(#mpY)" stroke-width="6" stroke-linejoin="round"/>`),
  excl: svg(`<g class="ex"><path d="M38 6 Q50 2 62 6 L55 66 Q50 70 45 66 Z" fill="url(#mpC)"/><circle cx="50" cy="86" r="9" fill="url(#mpC)"/></g>`),
  zz: svg(`<g class="zf" style="--i:0">${ln('M8 58 L34 58 L8 86 L34 86', 'D', 7, '', 0)}</g><g class="zf" style="--i:3">${ln('M54 22 L86 22 L54 56 L86 56', 'D', 8, '', 0)}</g>`),
  spiral: svg((() => { let d = 'M50 50'; for (let i = 1; i <= 80; i++) { const t = i / 80 * Math.PI * 5.4, r = i / 80 * 44; d += ` L${(50 + Math.cos(t) * r).toFixed(1)} ${(50 + Math.sin(t) * r).toFixed(1)}`; } return `<g class="sp">${ln(d, 'B', 7, '', 0)}</g>`; })()),
  // the tangled scribble, sitting on a soft white thought-cloud that breathes and drifts
  scribble: svg(`<g class="cloud" filter="url(#mpSoft)">${[[30, 56, 26], [52, 46, 30], [74, 56, 24], [50, 66, 26], [20, 66, 16], [82, 68, 15]].map(([x, y, r], i) => `<circle class="cb" style="--i:${i}" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}</g>`
    + `<g class="scr">${ln((() => { let d = ''; for (let i = 0; i <= 160; i++) { const t = i / 160 * Math.PI * 9, R = 14 * (1 + .35 * Math.sin(t * .37 + 1)); const x = 50 + Math.cos(t) * R * 1.3 + 7 * Math.sin(t * .53), y = 56 + Math.sin(t * 1.08) * R * .8 + 4 * Math.cos(t * .71); d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d; })(), 'K', 2.6, '', 0)}</g>`),
};

const PC = { sparkle: '#ffcf4d', burst: '#ffcf4d', jolt: '#ffcf4d', glint: '#ffcf4d', vein: '#ff6577', hearts: '#ff6577', blush: '#ff7d8e', excl: '#ff6577', notes: '#6bbcff', sweat: '#6bbcff', spiral: '#6bbcff' };
// part: [glyph, anchor, x, y (in u = 10 cm), size (u), entrance, delay ms, rotation, glow]
const E = {
  sparkles:  { label: '✨ Sparkles', parts: [['sparkle', 'top', 0.95, 0.05, 0.9, 'pop', 0, 0, 'y']] },
  surprise:  { label: 'Surprise lines', parts: [['burst', 'top', 0.85, -0.2, 0.75, 'pop', 0, 0, 'y']] },
  irritated: { label: 'Irritated', parts: [['tension', 'top', 0.9, 0.25, 0.75, 'pop', 0, -10]] },
  anger:     { label: '💢 Anger', parts: [['vein', 'top', 0.8, 0.35, 0.7, 'pop', 0, 0, 'c']] },
  gloom:     { label: 'Gloom', parts: [['gloom', 'top', -0.05, 0.25, 1.15, 'none', 0]] },
  blush:     { label: 'Blush', parts: [['blush', 'eyeL', -0.08, 0.3, 0.5, 'none', 0], ['blush', 'eyeR', 0.08, 0.3, 0.5, 'none', 80]] },
  ouch:      { label: 'Ouch', parts: [['ouch', 'top', 0.55, -0.2, 0.5, 'pop', 0]] },
  sweat:     { label: '💧 Sweat', parts: [['sweat', 'top', 0.95, 0.35, 0.65, 'pop', 0]] },
  notes:     { label: '♪ Notes', parts: [['notes', 'top', 0.95, -0.1, 0.75, 'pop', 0, 0, 'b']] },
  hearts:    { label: '♥ Hearts', parts: [['hearts', 'top', 0.9, -0.15, 0.8, 'pop', 0, 0, 'c']] },
  flustered: { label: 'Flustered', parts: [['whirl', 'top', 0.05, -0.55, 0.85, 'pop', 0], ['blush', 'eyeL', -0.08, 0.3, 0.5, 'none', 150], ['blush', 'eyeR', 0.08, 0.3, 0.5, 'none', 230]] },
  sigh:      { label: 'Sigh', parts: [['curl', 'mouth', 0.6, -0.2, 0.85, 'none', 0]] },
  startled:  { label: 'Startled', parts: [['jolt', 'top', 0.05, -0.45, 0.85, 'pop', 0, 0, 'y']] },
  huff:      { label: 'Huff', parts: [['huff', 'top', 0.95, -0.25, 0.75, 'pop', 0]] },
  gotit:     { label: 'Got it!', parts: [['glint', 'top', 0.9, -0.1, 0.6, 'pop', 0, 0, 'y']] },
  excl:      { label: '❗ Exclamation', parts: [['excl', 'top', 0.8, -0.3, 0.6, 'pop', 0, 12, 'c']] },
  sleepy:    { label: '💤 Sleepy', parts: [['zz', 'top', 0.95, -0.15, 0.7, 'none', 0]] },
  dizzy:     { label: 'Dizzy', parts: [['spiral', 'eyeL', 0, 0, 0.32, 'pop', 0], ['spiral', 'eyeR', 0, 0, 0.32, 'pop', 60]] },
  grumpy:    { label: 'Grumpy thoughts', parts: [['scribble', 'top', 0.05, -0.7, 1.05, 'pop', 0]] },
};
export const MANPU = Object.fromEntries(Object.entries(E).map(([k, v]) => [k, v.label]));

// little dots that burst out when a symbol pops away, like a bubble
const dots = (c, s) => Array.from({ length: 7 }, (_, k) => { const a = k / 7 * Math.PI * 2 + Math.random() * .6, r = s * (.55 + Math.random() * .35);
  return `<s style="--pc:${c};--px:${(Math.cos(a) * r).toFixed(2)};--py:${(Math.sin(a) * r).toFixed(2)};--ps:${(.05 + Math.random() * .05).toFixed(3)};--pd:${Math.round(Math.random() * 80)}ms"></s>`; }).join('');
export class Manpu {
  constructor(layer, avatar) {
    this.layer = layer; this.av = avatar; this.live = []; this.raf = 0;
    layer.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute">${DEFS}</svg>`);
  }
  play(kind, ms = 3000) {
    const e = E[kind]; if (!e) return;
    const box = document.createElement('div'); box.className = 'mp';
    box.innerHTML = e.parts.map(([g, a, x, y, s, en, d = 0, r = 0, glow = '']) => `<i data-a="${a}" data-x="${x}" data-y="${y}" style="--s:${s};--d:${d}ms;--r:${r}deg"><b class="g-${g} e-${en} ${glow ? 'glow-' + glow : ''}">${GL[g]}</b>${dots(PC[g] || '#e6e1f2', s)}</i>`).join('');
    this.layer.appendChild(box);
    const item = { box, parts: [...box.children] };
    this.live.push(item);
    setTimeout(() => box.classList.add('out'), ms - 600);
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
