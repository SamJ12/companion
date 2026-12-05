// Manpu: the little comic symbols around her head (anger vein, sweat drops, hearts…).
// Flat and soft, no outlines: rounded strokes and gentle gradients. Every piece of a symbol moves on its own
// (veins throb, lines shoot out one after another, sparkles twinkle with tiny glints), and they're pinned to her face.
const Y = ['#ffe27a', '#ffb52e'], C = ['#ff8c8f', '#ff4f6a'], R = ['#ff4a3d', '#d6081f'], B = ['#9ad9ff', '#4aa6ff'], G = ['#f1eef7', '#c4bed6'], D = ['#cfc7e6', '#9a90bd'], K = ['#6e6788', '#4a4462'];
const gr = (id, [a, b]) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const DEFS = `<defs><filter id="mpSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>${gr('mpY', Y)}${gr('mpC', C)}${gr('mpR', R)}${gr('mpB', B)}${gr('mpG', G)}${gr('mpD', D)}${gr('mpK', K)}</defs>`;
const svg = body => `<svg viewBox="0 0 100 100" overflow="visible">${body}</svg>`;
const ln = (d, col, w, cls, i = 0) => `<path class="${cls}" style="--i:${i}" d="${d}" pathLength="1" fill="none" stroke="url(#mp${col})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, r) => `M${cx} ${cy - r} Q${cx + r * .16} ${cy - r * .16} ${cx + r} ${cy} Q${cx + r * .16} ${cy + r * .16} ${cx} ${cy + r} Q${cx - r * .16} ${cy + r * .16} ${cx - r} ${cy} Q${cx - r * .16} ${cy - r * .16} ${cx} ${cy - r}Z`;
const HEART = 'M50 90 C24 72 6 56 6 36 C6 20 18 9 32 9 C41 9 47 14 50 21 C53 14 59 9 68 9 C82 9 94 20 94 36 C94 56 76 72 50 90 Z';
const DROP = 'M50 6 C50 6 84 46 84 65 C84 83 69 96 50 96 C31 96 16 83 16 65 C16 46 50 6 50 6 Z';

const GL = {
  spark: svg(`<g class="tw"><path d="${star(50, 50, 48)}" fill="#fff3b8"/><path d="${star(50, 50, 22)}" fill="#ffffff"/></g>`),
  halo: svg(`<defs><radialGradient id="mpHalo"><stop offset="0" stop-color="#fff1b8" stop-opacity=".26"/><stop offset=".45" stop-color="#ffd76a" stop-opacity=".1"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs><circle class="hl" cx="50" cy="50" r="50" fill="url(#mpHalo)"/>`),
  heartb: svg(`<circle class="rg" cx="50" cy="50" r="30" fill="none" stroke="#ff5a78" stroke-width="3"/>`
    + [0, 60, 120, 180, 240, 300].map((a, i) => `<g transform="rotate(${a} 50 50)"><circle class="hd" cx="50" cy="22" r="3.6" fill="${i % 2 ? '#ffb3c1' : '#ff5a78'}"/></g>`).join('')
    + `<g class="hp"><path d="${HEART}" transform="translate(22 22) scale(.56)" fill="url(#mpC)"/><ellipse cx="36" cy="36" rx="5" ry="3" transform="rotate(-35 36 36)" fill="#fff" opacity=".6"/></g>`),
  // two concave stars plus a few tiny glints
  sparkle: svg(`<path class="tw" style="--i:0" d="${star(40, 58, 36)}" fill="url(#mpY)"/><path class="tw" style="--i:2" d="${star(82, 16, 15)}" fill="url(#mpY)"/>
    <circle class="gl" style="--i:1" cx="88" cy="56" r="3" fill="#fff"/><circle class="gl" style="--i:3" cx="10" cy="20" r="2.4" fill="#fff"/><circle class="gl" style="--i:5" cx="66" cy="92" r="2" fill="#fff"/>`),
  // three short lines shooting out of a corner (surprise / "!")
  burst: svg(ln('M22 50 L10 12', 'Y', 10, 'sh', 0) + ln('M44 56 L52 18', 'Y', 10, 'sh', 1) + ln('M58 76 L88 54', 'Y', 10, 'sh', 2)),
  // the anger vein: four bent strokes around an empty middle
  vein: svg([0, 90, 180, 270].map((a, i) => `<g transform="rotate(${a} 50 50)">${ln('M40 12 Q42 36 14 40', 'R', 12, 'vn', i)}</g>`).join('')),
  // blush: three slashes
  blush: svg(`<ellipse class="bf" cx="50" cy="52" rx="50" ry="30" fill="#ff6f86" opacity=".22"/>` + [18, 44, 70].map((x, i) => ln(`M${x} 70 L${x + 16} 34`, 'C', 9, 'sl', i)).join('')),
  // puffy cross (ouch / bonk)
  ouch: svg(`<g class="wb"><g><rect x="38" y="4" width="24" height="92" rx="12" fill="url(#mpG)" transform="rotate(45 50 50)"/><rect x="38" y="4" width="24" height="92" rx="12" fill="url(#mpG)" transform="rotate(-45 50 50)"/></g></g>`),
  drop: svg(`<path d="${DROP}" fill="url(#mpB)"/><ellipse cx="38" cy="66" rx="6" ry="12" transform="rotate(14 38 66)" fill="#fff" opacity=".5"/>`),
  // a music note (two of them circle her head)
  note: svg(`<g class="nb"><ellipse cx="38" cy="74" rx="20" ry="15" transform="rotate(-20 38 74)" fill="url(#mpB)"/>${ln('M55 68 L55 10 Q74 16 80 34', 'B', 9, '', 0)}</g>`),
  // two hearts beating out of step
  hearts: svg(`<g class="hb" style="--i:0"><path d="${HEART}" transform="translate(2 34) scale(.6)" fill="url(#mpC)"/></g><g class="hb" style="--i:3"><path d="${HEART}" transform="translate(52 4) scale(.5) rotate(12 50 50)" fill="url(#mpC)"/></g>`),
  // a curl of breath (a sigh)
  curl: svg(ln('M40 96 Q12 84 18 58 Q24 36 46 40 Q62 46 54 60 Q46 70 38 60', 'G', 7, 'dr', 0) + ln('M64 34 Q66 22 76 22 Q86 24 84 34 Q80 42 72 38', 'G', 5, 'dr', 2)),
  // the yellow zigzag jolt (startled)
  jolt: svg(ln('M8 40 L24 76 L40 46 L56 80 L74 26 L92 58', 'Y', 9, 'dr', 0)),
  // two bright triangles (got it! / a glint)
  glint: svg(`<path class="tg" style="--i:0" d="M8 22 L44 30 L22 66 Z" fill="url(#mpY)" stroke="url(#mpY)" stroke-width="6" stroke-linejoin="round"/><path class="tg" style="--i:2" d="M58 34 L92 50 L60 80 Z" fill="url(#mpY)" stroke="url(#mpY)" stroke-width="6" stroke-linejoin="round"/>`),
  excl: svg(`<g class="ex"><path d="M38 6 Q50 2 62 6 L55 66 Q50 70 45 66 Z" fill="url(#mpC)"/><circle cx="50" cy="86" r="9" fill="url(#mpC)"/></g>`),
  zz: svg(`<g class="zf" style="--i:0">${ln('M8 58 L34 58 L8 86 L34 86', 'D', 7, '', 0)}</g><g class="zf" style="--i:3">${ln('M54 22 L86 22 L54 56 L86 56', 'D', 8, '', 0)}</g>`),
  spiral: svg((() => { let d = 'M50 50'; for (let i = 1; i <= 80; i++) { const t = i / 80 * Math.PI * 5.4, r = i / 80 * 44; d += ` L${(50 + Math.cos(t) * r).toFixed(1)} ${(50 + Math.sin(t) * r).toFixed(1)}`; } return `<g class="sp">${ln(d, 'B', 7, '', 0)}</g>`; })()),
  // the tangled scribble, sitting on a soft white thought-cloud that breathes and drifts
  scribble: svg(`<g class="cloud" filter="url(#mpSoft)">${[[30, 56, 26], [52, 46, 30], [74, 56, 24], [50, 66, 26], [20, 66, 16], [82, 68, 15]].map(([x, y, r], i) => `<circle class="cb" style="--i:${i}" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}</g>`
    + `<g class="scr">${ln((() => { let d = ''; for (let i = 0; i <= 160; i++) { const t = i / 160 * Math.PI * 9, R = 14 * (1 + .35 * Math.sin(t * .37 + 1)); const x = 50 + Math.cos(t) * R * 1.3 + 7 * Math.sin(t * .53), y = 56 + Math.sin(t * 1.08) * R * .8 + 4 * Math.cos(t * .71); d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d; })(), 'K', 2.6, '', 0)}</g>`),
};

const PC = { spark: '#ffe27a', heartb: '#ff6f8a', drop: '#6bbcff', note: '#6bbcff', sparkle: '#ffcf4d', burst: '#ffcf4d', jolt: '#ffcf4d', glint: '#ffcf4d', vein: '#ff6577', hearts: '#ff6577', blush: '#ff7d8e', excl: '#ff6577', notes: '#6bbcff', sweat: '#6bbcff', spiral: '#6bbcff' };
// part: [glyph, anchor, x, y (in u = 10 cm), size (u), entrance, delay ms, rotation, glow]
const E = {
  sparkles:  { label: '✨ Sparkles', ms: 3600, parts: [['halo', 'ring', 0, 0.1, 3.4, 'none', 0, 0, '', 'halo'],
    ...[[0, .5], [1.05, .32], [2.1, .44], [3.15, .3], [4.2, .48], [5.25, .28]].map(([ph, sz], i) => ['spark', 'ring', 0, 0, sz, 'pop', i * 90, 0, 'spark', `orbit:${ph}:1.55:0.6:0:0.32`])] },
  surprise:  { label: 'Surprise lines', ms: 3400, parts: [['burst', 'top', 0.85, -0.2, 0.75, 'pop', 0, 0, 'y']] },
  anger:     { label: '💢 Anger', parts: [['vein', 'top', 0.8, 0.35, 0.7, 'pop', 0, 0, 'c']] },
  blush:     { label: 'Blush', parts: [['blush', 'eyeL', -0.08, 0.3, 0.5, 'none', 0], ['blush', 'eyeR', 0.08, 0.3, 0.5, 'none', 80]] },
  ouch:      { label: 'Ouch', parts: [['ouch', 'top', 0.55, -0.2, 0.5, 'pop', 0]] },
  sweat:     { label: '💧 Sweat', ms: 3700, self: true, parts: [['drop', 'eyeR', 0.45, -0.55, 0.36, 'pop', 0, 0, '', 'slide'], ['drop', 'eyeR', 0.7, -0.75, 0.24, 'pop', 500, 0, '', 'slide']] },
  notes:     { label: '♪ Notes', parts: [['note', 'ring', 0, 0, 0.46, 'pop', 0, 0, 'b', 'orbit:0:1.45:1.3:0:0.3'], ['note', 'ring', 0, 0, 0.38, 'pop', 150, 0, 'b', 'orbit:3.14:1.45:1.3:0:0.3']] },
  hearts:    { label: '♥ Hearts', ms: 3600, self: true, parts: ([[1.15, 0.2, .85], [-1.2, -0.1, .75], [0.45, -0.75, .8], [-0.55, -1.05, .7], [1.35, -1.0, .72]].map(([x, y, sz], i) => ['heartb', 'ring', x, y, sz, 'none', i * 320, (i % 2 ? 1 : -1) * (6 + i * 3), 'c'])) },
  sigh:      { label: 'Sigh', parts: [['curl', 'mouth', 0.6, -0.2, 0.85, 'none', 0]] },
  startled:  { label: 'Startled', parts: [['jolt', 'top', 0.05, -0.45, 0.85, 'pop', 0, 0, 'y']] },
  gotit:     { label: 'Got it!', parts: [['glint', 'top', 0.9, -0.1, 0.6, 'pop', 0, 0, 'y']] },
  excl:      { label: '❗ Exclamation', parts: [['excl', 'top', 0.8, -0.3, 0.6, 'pop', 0, 12, 'c']] },
  sleepy:    { label: '💤 Sleepy', ms: 2700, self: true, parts: [['zz', 'top', 0.95, -0.15, 0.7, 'none', 0]] },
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
  play(kind, ms) {
    const e = E[kind]; if (!e) return; ms = ms || e.ms || 3000;
    const box = document.createElement('div'); box.className = 'mp';
    box.innerHTML = e.parts.map(([g, a, x, y, s, en, d = 0, r = 0, glow = '', mv = '']) => `<i data-a="${a}" data-x="${x}" data-y="${y}" data-mv="${mv}" class="${mv.split(':')[0]}" style="--s:${s};--d:${d}ms;--r:${r}deg"><b class="g-${g} e-${en} ${glow ? 'glow-' + glow : ''}">${GL[g]}</b>${e.self && mv !== 'slide' ? '' : dots(PC[g] || '#e6e1f2', s)}</i>`).join('');
    this.layer.appendChild(box);
    const item = { box, parts: [...box.children] };
    this.live.push(item);
    if (!e.self) setTimeout(() => box.classList.add('out'), ms - 600);
    setTimeout(() => { box.remove(); this.live = this.live.filter(x => x !== item); }, ms);
    if (!this.raf) this.tick();
  }
  tick() {
    if (!this.live.length) { this.raf = 0; return; }
    const f = this.av.faceScreen?.();
    if (f) for (const it of this.live) {
      it.box.style.setProperty('--u', f.u.toFixed(1) + 'px');
      const now = performance.now() / 1000;
      for (const p of it.parts) {
        const a = f[p.dataset.a] || f.face; let x = +p.dataset.x, y = +p.dataset.y;
        if (p.dataset.mv.startsWith('orbit')) {   // circle around her head, a little smaller and dimmer when passing behind
          const [, ph = 0, rx = 1, sp = 1.5, cy = -0.15, ry = 0.3] = p.dataset.mv.split(':').map(Number);
          const t = now * sp + ph, depth = Math.sin(t);
          x = Math.cos(t) * rx; y = cy + depth * ry - 0.05 * Math.sin(t * 3);
          p.style.opacity = depth < 0 ? (0.5 + 0.5 * (1 + depth)).toFixed(2) : 1; p.dataset.k = (0.8 + 0.2 * depth).toFixed(3);
        }
        p.style.transform = `translate(${(a.x + x * f.u).toFixed(1)}px,${(a.y + y * f.u).toFixed(1)}px)` + (p.dataset.k ? ` scale(${p.dataset.k})` : '');
      }
    }
    this.raf = requestAnimationFrame(() => this.tick());
  }
}
