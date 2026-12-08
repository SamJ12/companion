// Mind Cards: a guessing game with her.
// Each round she holds a secret card and you ask yes/no questions to guess it, then you hold one and she guesses.
// Fewer questions = more points: guess on your first question = 10 points, on your last = 1. Stump the guesser = 3 points.
// Two rounds, highest score wins. Started from the test button for now.
import { gameArt } from './game3d.js';

const DECKS = {
  Animals: ['Penguin', 'Giraffe', 'Octopus', 'Elephant', 'Kangaroo', 'Owl', 'Shark', 'Butterfly', 'Horse', 'Snake', 'Dolphin', 'Panda', 'Frog', 'Eagle', 'Camel', 'Bee', 'Turtle', 'Lion', 'Rabbit', 'Crocodile', 'Flamingo', 'Wolf', 'Squirrel', 'Jellyfish'],
  Food: ['Pizza', 'Sushi', 'Banana', 'Pancake', 'Ice cream', 'Popcorn', 'Avocado', 'Burger', 'Chocolate', 'Spaghetti', 'Watermelon', 'Croissant', 'Taco', 'Egg', 'Cheese', 'Strawberry', 'Donut', 'Soup', 'Carrot', 'Honey', 'Lemon', 'Steak', 'Cookie', 'Coconut'],
  Places: ['Beach', 'Hospital', 'Airport', 'Library', 'Volcano', 'Desert', 'Cinema', 'Castle', 'Jungle', 'Gym', 'Moon', 'Kitchen', 'Museum', 'Zoo', 'Church', 'Mountain', 'Prison', 'School', 'Casino', 'Farm', 'Island', 'Subway', 'Bakery', 'Space station'],
  Things: ['Umbrella', 'Guitar', 'Mirror', 'Candle', 'Smartphone', 'Bicycle', 'Pillow', 'Scissors', 'Clock', 'Backpack', 'Toothbrush', 'Camera', 'Key', 'Ladder', 'Sunglasses', 'Balloon', 'Hammer', 'Book', 'Lamp', 'Wallet', 'Headphones', 'Skateboard', 'Teddy bear', 'Rocket'],
};
const ROUNDS = 2, QS = 10, STUMP = 3;
const pick = a => a[Math.floor(Math.random() * a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const LINES = {
  open: ['[happy] A card game? Oh, you\'re on.', '[happy] Cards? I\'m dangerously good at this.', '[happy] Okay. Prepare to lose.'],
  deck: d => [`[happy] ${d}. Good choice.`, `[happy] ${d} it is.`, `[relaxed] Hm, ${d.toLowerCase()}. Fine by me.`],
  hold: ['[happy] Got my card. Yes or no questions only.', '[happy] I have one. Go ahead, ask me.', '[relaxed] Okay, I\'m holding it. Ask away.'],
  yourCard: ['[happy] Your turn to hide one. Don\'t let me see it.', '[happy] Now you hold one. Keep a straight face.', '[relaxed] My turn to guess. Hide it well.'],
  sheWins: ['[happy] Ha! Got it.', '[happy] Knew it. I could see it in your eyes.', '[happy] Yes! Too easy.'],
  sheStumped: w => [`[surprised] What?! It was ${w}? No way.`, `[sad] ${w}... I was so close. Ugh.`, `[surprised] ${w}! I never would've thought.`],
  youStumped: w => [`[happy] It was ${w}! You were miles off.`, `[happy] ${w}. Better luck next round.`, `[happy] Too hard? It was ${w}.`],
  gaveUp: w => [`[happy] Giving up already? It was ${w}.`, `[happy] Aww. It was ${w}.`],
  youWinGame: ['[surprised] Okay... you won. Fair and square. Rematch?', '[sad] You beat me. Don\'t get used to it.', '[happy] Fine, you win this one. Rematch?'],
  sheWinsGame: ['[happy] I win! Want a rematch?', '[happy] And that\'s the game. I\'m the champion.', '[happy] Better luck next time. Again?'],
  draw: ['[surprised] A tie? We need a rematch.', '[happy] Even. That means rematch.'],
  leave: ['[relaxed] Okay, we\'ll finish later.', '[relaxed] Running away? Fine, later.'],
};

export function createGame(d) {
  // d: { avatar, voice, ask, cfg, name, accent, say, caption, micTap, toast, confetti, esc, select, remember }
  const $ = s => document.querySelector(s), esc = d.esc;
  let S = null, gid = 0, ui = null;

  // ---------- look
  const RF = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", system-ui, sans-serif';
  const DECK_COL = { Animals: '#2fd38a', Food: '#ff9a3c', Places: '#3f9bff', Things: '#ff5fae' };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(v * (1 - k)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  const star = (x, cx, cy, r) => { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.22 : r; x.lineTo(cx + Math.cos(a - Math.PI / 2) * rr, cy + Math.sin(a - Math.PI / 2) * rr); } x.closePath(); x.fill(); };
  // Card art, "Big Type": quiet dark glass, small labels, a huge letter in her colour.
  const SF = '-apple-system, "SF Pro Display", system-ui, sans-serif';
  function cardCanvas(kind, word = '', cat = '') {
    const W = 512, H = 740, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), acc = d.accent();
    const rr = (px, py, w, h, r) => { x.beginPath(); x.roundRect(px, py, w, h, r); };
    const num = String((DECKS[cat || S?.deck]?.indexOf(word) ?? -1) + 1 || 1).padStart(2, '0'), tot = DECKS[cat || S?.deck]?.length || 24;
    rr(0, 0, W, H, 60); x.save(); x.clip();
    x.fillStyle = kind === 'back' ? 'rgba(16,16,22,.82)' : 'rgba(58,58,66,.78)'; x.fillRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.textBaseline = 'alphabetic';
    if (kind === 'back') {
      x.fillStyle = acc; x.font = `900 860px ${SF}`; x.textAlign = 'right'; x.fillText('?', W + 70, H + 180);
      x.font = `800 30px ${SF}`; x.letterSpacing = '5px'; x.textAlign = 'left'; x.fillText('MIND', 44, 76); x.textAlign = 'right'; x.fillText('CARDS', W - 40, 76);
    } else {
      x.fillStyle = '#fff'; x.font = `800 30px ${SF}`; x.letterSpacing = '5px'; x.textAlign = 'left'; x.fillText(cat.toUpperCase(), 44, 76);
      x.textAlign = 'right'; x.fillText(`${num}/${tot}`, W - 40, 76); x.letterSpacing = '-4px';
      // big word bottom-left, broken into lines that fit
      x.textAlign = 'left'; let fs = 150, lines;
      const fit = () => { x.font = `900 ${fs}px ${SF}`; const parts = word.split(' '); lines = [];
        for (const p of parts) { if (x.measureText(p).width <= W - 80 || fs > 92) { lines.push(p); continue; } let cut = Math.ceil(p.length / 2); lines.push(p.slice(0, cut) + '-', p.slice(cut)); }
        return lines.every(l => x.measureText(l).width <= W - 80) && lines.length * fs * 0.92 < H - 180; };
      while (!fit() && fs > 50) fs -= 6;
      lines.forEach((l, i) => x.fillText(l, 40, H - 48 - (lines.length - 1 - i) * fs * 0.92));
    }
    x.restore();
    rr(1.5, 1.5, W - 3, H - 3, 59); x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 3; x.stroke();
    return c;
  }
  const pop = t => [...t].map((ch, i) => ch === ' ' ? ' ' : `<i style="--i:${i}">${esc(ch)}</i>`).join('');
  const ICON = {
    talk: '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    type: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/></svg>',
    guess: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>',
    flag: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2 4 2 4H6"/></svg>',
  };
  const DOBJ = { Animals: 'paw', Food: 'donut', Places: 'pin', Things: 'bulb' };
  let art = {};
  const im = (n, lit) => art[n + (lit ? '' : '-g')] || '';
  function paintArt() { document.querySelectorAll('img[data-o]').forEach(i => { const lit = !!i.closest('.lit'); const src = im(i.dataset.o, lit); if (i.getAttribute('src') !== src) i.src = src; }); }
  function build() {
    if (ui) return;
    document.body.insertAdjacentHTML('beforeend', `
<div id="mhud" aria-live="polite">
  <button class="gx glass" aria-label="Leave the game"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="mt gs" data-s="you"><h5>you</h5><b>0</b><img data-o="coins" alt=""></div>
  <div class="mt gs" data-s="her"><h5 class="gname"></h5><b>0</b><img data-o="coins" alt=""></div>
  <div class="mt gs lit" data-s="left"><h5 class="gr">left</h5><b class="gleft">10</b><img data-o="stopwatch" alt=""></div>
</div>
<div id="gclues"></div>
<div id="gbanner"><small></small><b></b></div>
<div id="gstamp"></div>
<div id="mpick"><p>pick a deck</p><div class="g2">${Object.keys(DECKS).map((k, i) => `<button class="mt mdeck" data-deck="${k}" style="--i:${i}"><h4>${k.toLowerCase()}</h4><img data-o="${DOBJ[k]}" alt=""><span class="mpl dim">${DECKS[k].length} cards</span></button>`).join('')}</div></div>
<div id="gcard" aria-label="Your card"><div class="cin"><div class="cf back"><img class="cfi" alt=""></div><div class="cf front"><small></small><b></b></div></div><span class="hint">Tap to peek</span></div>
<div id="mend"><div class="mt lit big"><h5>final score</h5><h4 class="gt"></h4><img data-o="trophy" alt=""><span class="mpl gsc"></span></div></div>
<div id="mbar"></div>`);
    ui = { stamp: $('#gstamp'), hud: $('#mhud'), clues: $('#gclues'), banner: $('#gbanner'), pickEl: $('#mpick'), card: $('#gcard'), end: $('#mend'), bar: $('#mbar') };
    ui.hud.querySelector('.gx').addEventListener('click', () => stop(true));
    ui.pickEl.addEventListener('click', e => { const b = e.target.closest('[data-deck]'); if (b && S?.onPick) { ui.pickEl.querySelectorAll('.mdeck').forEach(x => { x.classList.toggle('lit', x === b); x.querySelector('.mpl').classList.toggle('dim', x !== b); }); b.classList.add('on'); paintArt(); const f = S.onPick; S.onPick = null; f(b.dataset.deck); } });
    ui.card.addEventListener('click', () => { if (!ui.card.classList.contains('corner')) return; ui.card.classList.add('peek'); sfx('flip'); clearTimeout(ui.peekT); ui.peekT = setTimeout(() => ui.card.classList.remove('peek'), 1800); });
    ui.bar.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b.dataset.a); });
  }
  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  // the card in her hand: the glass card on the back, her colour on the face
  async function heldCard(word, cat) {
    const W = 512, H = 716, back = document.createElement('canvas'); back.width = W; back.height = H;
    const bi = await loadImg(art.cardFlat); if (bi) back.getContext('2d').drawImage(bi, 0, 0, W, H);
    const front = document.createElement('canvas'); front.width = W; front.height = H;
    const x = front.getContext('2d'), acc = d.accent();
    x.beginPath(); x.roundRect(14, 14, W - 28, H - 28, 46); x.fillStyle = acc; x.fill();
    x.fillStyle = 'rgba(20,8,2,.85)'; x.font = `800 30px ${SF}`; x.letterSpacing = '4px'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillText(cat.toLowerCase(), 56, 92); x.letterSpacing = '-3px';
    let fs = 120; do { x.font = `800 ${fs}px ${SF}`; fs -= 4; } while (x.measureText(word.toLowerCase()).width > W - 110 && fs > 44);
    x.fillStyle = '#160602'; x.fillText(word.toLowerCase(), 54, H - 70);
    return { back, front };
  }

  // ---------- sound: small, quiet card sounds
  function sfx(k) {
    const ctx = d.voice.ctx; if (!ctx) return; try { ctx.resume(); } catch { }
    const t = ctx.currentTime, out = ctx.createGain(); out.gain.value = 0.13; out.connect(ctx.destination);
    const tone = (f, at, len, type = 'sine', v = 1) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(v, t + at + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + at + len); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + len + 0.05); };
    const swish = (at, len, f) => { const n = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), ch = n.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 2); const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 0.8; s.buffer = n; s.connect(bp).connect(out); s.start(t + at); };
    if (k === 'deal') swish(0, 0.22, 2400);
    if (k === 'flip') { swish(0, 0.08, 3200); swish(0.09, 0.08, 2600); }
    if (k === 'tick') tone(880, 0, 0.12, 'triangle', 0.6);
    if (k === 'point') { tone(660, 0, 0.18, 'triangle'); tone(990, 0.1, 0.3, 'triangle'); }
    if (k === 'miss') { tone(330, 0, 0.2, 'triangle', 0.7); tone(247, 0.12, 0.3, 'triangle', 0.7); }
    if (k === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.4, 'triangle'));
  }

  // ---------- HUD
  function hud() {
    if (!S) return;
    ui.hud.querySelector('.gname').textContent = d.name().toLowerCase();
    if (!S.round && !S.turn) { ui.hud.querySelector('[data-s="you"] b').textContent = S.score.you; ui.hud.querySelector('[data-s="her"] b').textContent = S.score.her; }
    ui.hud.querySelector('.gr').textContent = S.round ? `round ${S.round} · left` : 'left';
    ui.hud.querySelector('.gleft').textContent = S.turn ? S.qLeft : QS;
    ui.hud.querySelector('[data-s="you"]').classList.toggle('turn', S.turn === 'you');
    ui.hud.querySelector('[data-s="her"]').classList.toggle('turn', S.turn === 'her');
  }
  function points(who, n) {
    const cell = ui.hud.querySelector(`[data-s="${who}"]`), num = cell.querySelector('b'), from = S.score[who];
    S.score[who] += n; const to = S.score[who];
    const p = document.createElement('div'); p.className = 'gfly ' + who; p.innerHTML = pop('+' + n); document.body.appendChild(p);
    sfx(who === 'you' ? 'point' : 'miss');
    setTimeout(() => {
      const r = num.getBoundingClientRect(), q = p.getBoundingClientRect();
      const dx = r.left + r.width / 2 - (q.left + q.width / 2), dy = r.top + r.height / 2 - (q.top + q.height / 2);
      const an = p.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.25)`, opacity: .9 }], { duration: 520, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
      an.onfinish = () => {
        p.remove(); cell.classList.remove('bump'); void cell.offsetWidth; cell.classList.add('bump'); sfx('tick');
        const t0 = performance.now(); (function up(t) { const k = Math.min(1, (t - t0) / 500); num.textContent = Math.round(from + (to - from) * k); if (k < 1) requestAnimationFrame(up); })(t0);
      };
    }, 900);
  }
  function clue(text, ans) {
    S.clues.push({ text, ans });
    ui.clues.innerHTML = S.clues.slice(-6).map((c, i, a) => `<span class="glass${i === a.length - 1 ? ' new' : ''}">${esc(c.text)}<b class="${c.ans.replace(/\s/g, '')}">${esc(c.ans)}</b></span>`).join('');
  }
  function stamp(ans) {
    const t = ans === 'yes' ? 'Yes!' : ans === 'no' ? 'Nope' : 'Kind of';
    ui.stamp.className = ''; ui.stamp.innerHTML = pop(t); void ui.stamp.offsetWidth; ui.stamp.className = 'on ' + ans.replace(/\s/g, '');
  }
  async function banner(top, big) {
    ui.banner.querySelector('small').textContent = top; ui.banner.querySelector('b').innerHTML = pop(big);
    ui.banner.classList.remove('on'); void ui.banner.offsetWidth; ui.banner.classList.add('on');
    await wait(1700);
  }
  // the bottom bar changes with what you can do right now
  function bar(mode, label = '') {
    if (!S) return; S.mode = mode;
    const T = (a, name, o, cls = '') => `<button data-a="${a}" class="mt act ${cls}"><img data-o="${o}" alt=""><h5>${name}</h5></button>`;
    const W = (a, name, cls = '') => `<button data-a="${a}" class="mt word ${cls}"><h4>${name}</h4></button>`;
    let h = '', cols = '';
    if (mode === 'ask') { h = T('talk', 'ask', 'bubble', 'lit') + T('type', 'type', 'stack') + T('guess', 'guess', 'card') + T('giveup', 'give up', 'die'); cols = 'repeat(4,1fr)'; }
    else if (mode === 'answer') { h = W('yes', 'yes', 'solid') + W('kind of', 'kind of', 'soft') + W('no', 'no'); cols = '1.3fr 1fr 1.3fr'; }
    else if (mode === 'judge') { h = W('wrong', 'nope') + W('right', 'got it', 'solid'); cols = '1fr 1fr'; }
    else if (mode === 'end') { h = W('again', 'rematch', 'solid') + W('done', 'done'); cols = '1.4fr 1fr'; }
    else { h = `<div class="mt word wait"><span class="gst">${esc(label.toLowerCase())}<i></i><i></i><i></i></span></div>`; cols = '1fr'; }
    ui.bar.dataset.mode = mode; ui.bar.style.gridTemplateColumns = cols;
    ui.bar.classList.remove('swap'); void ui.bar.offsetWidth; ui.bar.classList.add('swap');
    ui.bar.innerHTML = h; paintArt();
  }
  const think = () => d.caption('<span id="thinking"><i></i><i></i><i></i></span>');
  const alive = id => S && S.id === id;
  const say = async (line, id) => { if (!alive(id)) return; await d.say(line); };

  // ---------- the AI: answers about her card, and her own questions about yours
  const persona = () => (d.persona() || '').slice(0, 400);
  async function llm(sys, user) {
    for (let i = 0; i < 2; i++) {
      try { const out = await d.ask(d.cfg(), sys, [{ role: 'user', content: user }], 400); const m = out.match(/\{[\s\S]*\}/); if (m) return JSON.parse(m[0]); } catch (e) { console.warn('game ai', e); }
    }
    return null;
  }
  const EMO = 'happy|relaxed|surprised|sad|angry|neutral';
  function holderSys(word, cat) {
    return `You are ${d.name()}, playing a guessing card game with the user. ${persona()}
You secretly hold a card: "${word}" (category: ${cat}). The user asks yes/no questions about it, or guesses it. Be a fair, accurate game host: answer truthfully about a typical ${word.toLowerCase()}. Stay consistent with your earlier answers.
Reply ONLY with JSON, keys in this order: {"kind":"question"|"guess"|"other","check":"one short honest fact check about a typical ${word.toLowerCase()} and their exact words","answer":"yes"|"no"|"kind of","correct":true|false,"clue":"the question in 2-4 words, like 'Has fur?', or for a guess the guessed thing","remark":"a short reaction after your answer, in character, playful, max 10 words","emotion":"${EMO}"}
- "guess": they name a specific thing as their answer ("is it a dog?", "a cat", "dog"). correct=true only if it is the same thing (synonyms and plural count).
- "question": a yes/no question about its features. Decide "answer" from your "check". The game says your answer out loud first ("Yes!", "No.", "Kind of."), then your remark, so the remark must agree with that answer, react to what they actually asked, and must not start with yes/no.
- "other": not a yes/no question or a guess; the remark nudges them to ask a yes/no question.
Never say or hint the word unless they guessed it correctly.`;
  }
  function guesserSys(cat, left) {
    return `You are ${d.name()}, playing a guessing card game with the user. ${persona()}
The user holds a secret card from the category "${cat}" (a common, concrete thing). You guess it with yes/no questions. You have ${left} question${left === 1 ? '' : 's'} left, and a guess also uses one.
Ask smart questions that split the remaining possibilities in half. Guess one specific thing when you're fairly sure, and you MUST guess if this is your last question. Never repeat a question or a wrong guess.
Reply ONLY with JSON: {"type":"ask"|"guess","clue":"the question in 2-4 words, like 'Has fur?', or the thing you guess","say":"exactly what you say out loud, in character, max 16 words, containing the question (or 'Is it a …?' for a guess)","emotion":"${EMO}"}`;
  }

  // ---------- flow
  async function start() {
    if (S) return;
    if (d.cfg().provider === 'demo') { d.toast('The game needs an AI brain. Add one in Settings › Brain.'); return; }
    build(); d.voice.unlock(); d.voice.stop();
    document.documentElement.style.setProperty('--gacc', d.accent());
    S = { id: ++gid, score: { you: 0, her: 0 }, round: 0, turn: null, deck: null, used: new Set(), clues: [], qLeft: QS, mode: '' };
    const id = S.id;
    ui.clues.innerHTML = ''; ui.end.classList.remove('on'); ui.card.className = '';
    document.body.classList.add('game'); d.select('home'); hud(); bar('wait', 'Shuffling');
    d.prompt('Ask a yes/no question…');
    const artP = gameArt(d.accent()).then(a => { art = a; paintArt(); }).catch(e => console.warn('game art', e));
    await say(pick(LINES.open), id);
    await artP;
    await play(id);
  }
  async function play(id) {
    if (!alive(id)) return;
    S.score = { you: 0, her: 0 }; S.round = 0; S.turn = null; S.used = new Set(); hud();
    ui.end.classList.remove('on'); ui.clues.innerHTML = '';
    // pick a deck
    bar('wait', 'Pick a deck');
    ui.pickEl.querySelectorAll('.mdeck').forEach(b => { b.classList.remove('on', 'lit'); b.querySelector('.mpl').classList.add('dim'); }); paintArt();
    ui.pickEl.classList.add('on');
    const deck = await new Promise(r => { S.onPick = r; S.pickVoice = r; });
    if (!alive(id) || !deck) return;
    S.deck = deck; S.pickVoice = null; S.onPick = null;
    sfx('tick'); hud();
    await wait(350); ui.pickEl.classList.remove('on');
    await say(pick(LINES.deck(S.deck)), id);
    for (let r = 1; r <= ROUNDS; r++) {
      if (!alive(id)) return;
      S.round = r;
      await herCard(id); if (!alive(id)) return;
      await yourCard(id); if (!alive(id)) return;
    }
    await finish(id);
  }
  const draw = () => { const left = DECKS[S.deck].filter(w => !S.used.has(w)); const w = pick(left.length ? left : DECKS[S.deck]); S.used.add(w); return w; };

  // She holds a card, you guess.
  async function herCard(id) {
    S.turn = 'you'; S.qLeft = QS; S.clues = []; S.qa = []; ui.clues.innerHTML = ''; hud();
    await banner(`Round ${S.round}`, 'Your guess!'); if (!alive(id)) return;
    S.word = draw();
    d.avatar.holdCard(await heldCard(S.word, S.deck)); sfx('deal'); if (!alive(id)) return;
    await say(pick(LINES.hold), id); if (!alive(id)) return;
    const result = await new Promise(r => { S.turnDone = r; bar('ask'); });
    if (!alive(id)) return;
    S.turnDone = null;
    d.avatar.cardReveal(); setTimeout(() => sfx('flip'), 250);
    if (result.won) { points('you', S.qLeft + 1); await say(result.line, id); }
    else { await wait(500); points('her', STUMP); await say(pick(result.gaveUp ? LINES.gaveUp(S.word) : LINES.youStumped(S.word)), id); }
    await wait(900); await d.avatar.cardAway();
  }
  // Your question (or guess) about her card.
  async function askHer(text, forceGuess) {
    const id = S.id; bar('wait', `${d.name()} is thinking`); think();
    const user = (S.qa.length ? 'Earlier: ' + S.qa.map(q => `"${q.q}" → ${q.a}`).join('; ') + '\n' : '') + (forceGuess ? `The user guesses: "${text}"` : `The user says: "${text}"`);
    const j = await llm(holderSys(S.word, S.deck), user);
    if (!alive(id)) return;
    if (!j) { d.caption(''); d.toast('She lost her train of thought. Ask again.'); bar('ask'); return; }
    let kind = forceGuess ? 'guess' : j.kind, emo = EMO.includes(j.emotion) ? j.emotion : 'happy';
    const ansW = ['yes', 'no', 'kind of'].includes(j.answer) ? j.answer : 'kind of';
    // her words always match the game: the answer is said first, her remark follows (stripped of any yes/no of its own)
    let rem = String(j.remark || j.say || '').trim().replace(/^(yes|yeah|yep|no|nope|nah|kind of|sort of)\b[\s,.!…-]*/i, '');
    if (rem && rem.toLowerCase().includes(S.word.toLowerCase()) && !(kind === 'guess' && j.correct)) rem = '';
    const lead = kind === 'guess' ? (j.correct ? 'Yes! You got it.' : 'Nope, not that.') : kind === 'other' ? '' : ({ yes: 'Yes!', no: 'No.', 'kind of': 'Kind of.' })[ansW];
    let line = [lead, rem].filter(Boolean).join(' ') || 'Ask me a yes or no question.';
    if (kind === 'other') { await say(`[${emo}] ${line}`, id); if (alive(id)) bar('ask'); return; }
    S.qLeft--; hud();
    if (kind === 'guess' && j.correct) { S.turnDone?.({ won: true, line: `[${emo === 'happy' ? 'surprised' : emo}] ${line}` }); return; }
    const ans = kind === 'guess' ? 'no' : ansW;
    const short = String(j.clue || text).replace(/\s+/g, ' ').trim().slice(0, 28);
    stamp(ans); clue(kind === 'guess' ? short.replace(/\?*$/, '?') : short, ans); sfx(ans === 'yes' ? 'point' : 'tick');
    S.qa.push({ q: text, a: kind === 'guess' ? 'wrong guess' : ans });
    await say(`[${emo}] ${line}`, id); if (!alive(id)) return;
    if (S.qLeft <= 0) S.turnDone?.({ won: false }); else bar('ask');
  }

  // You hold a card, she guesses.
  async function yourCard(id) {
    S.turn = 'her'; S.qLeft = QS; S.clues = []; S.qa = []; ui.clues.innerHTML = ''; hud();
    await banner(`Round ${S.round}`, `${d.name()}'s guess!`); if (!alive(id)) return;
    S.word = draw();
    ui.card.querySelector('.cfi').src = art.cardFlat || '';
    ui.card.querySelector('.front small').textContent = S.deck.toLowerCase(); ui.card.querySelector('.front b').textContent = S.word.toLowerCase();
    ui.card.className = 'deal'; sfx('deal');
    await wait(450); ui.card.classList.add('face'); sfx('flip');
    ui.card.querySelector('.hint').textContent = 'Only you can see this';
    await wait(2600); if (!alive(id)) return;
    ui.card.className = 'corner'; ui.card.querySelector('.hint').textContent = 'Tap to peek';
    await say(pick(LINES.yourCard), id);
    let won = false, fails = 0;
    while (alive(id) && S.qLeft > 0) {
      bar('wait', `${d.name()} is thinking`); think();
      const user = S.qa.length ? S.qa.map((q, i) => `${i + 1}. ${q.type === 'guess' ? 'You guessed' : 'You asked'}: "${q.q}" → ${q.a}`).join('\n') : 'No questions yet. Ask your first one.';
      const j = await llm(guesserSys(S.deck, S.qLeft), user);
      if (!alive(id)) return;
      if (!j || !j.say) { d.caption(''); if (++fails >= 3) { d.toast('Her brain isn\'t answering. Check Settings › Brain.'); break; } d.toast('She got distracted. Trying again.'); await wait(800); continue; }
      const type = S.qLeft === 1 ? 'guess' : j.type === 'guess' ? 'guess' : 'ask', emo = EMO.includes(j.emotion) ? j.emotion : 'happy';
      const short = String(j.clue || j.say).replace(/\s+/g, ' ').trim().slice(0, 28);
      await say(`[${emo}] ${j.say}`, id); if (!alive(id)) return;
      const a = await new Promise(r => { S.answer = r; bar(type === 'guess' ? 'judge' : 'answer'); });
      if (!alive(id)) return; S.answer = null;
      S.qLeft--; hud();
      if (type === 'guess' && a === 'right') { won = true; break; }
      const ans = type === 'guess' ? 'no' : a;
      clue(type === 'guess' ? short.replace(/\?*$/, '?') : short, ans); sfx('tick');
      S.qa.push({ type, q: type === 'guess' ? short : j.say, a: type === 'guess' ? 'wrong' : ans });
      if (type === 'guess' && S.qLeft > 0) { bar('wait', ''); await say(pick(['[sad] Hm. Not that.', '[relaxed] No? Okay, okay.', '[surprised] Really? Hm.']), id); }
    }
    if (!alive(id)) return;
    bar('wait', '');
    ui.card.className = 'deal face reveal'; sfx('flip');
    if (won) { points('her', S.qLeft + 1); await say(pick(LINES.sheWins), id); }
    else { points('you', STUMP); await say(pick(LINES.sheStumped(S.word)), id); }
    await wait(1200); ui.card.className = 'gone'; await wait(450); ui.card.className = '';
  }

  async function finish(id) {
    S.turn = null; S.round = 0; hud(); ui.clues.innerHTML = '';
    const { you, her } = S.score, res = you > her ? 'you' : her > you ? 'her' : 'draw';
    ui.end.querySelector('.gt').innerHTML = pop(res === 'you' ? 'you win!' : res === 'her' ? `${d.name().toLowerCase()} wins!` : 'draw!');
    ui.end.querySelector('.gsc').textContent = `${you} – ${her}`;
    ui.end.querySelector('img').dataset.o = res === 'her' ? 'crown' : 'trophy';
    ui.end.classList.add('on'); paintArt(); bar('wait', '');
    if (res === 'you') { sfx('win'); d.confetti(3200); } else sfx(res === 'her' ? 'point' : 'tick');
    d.remember([`Played Mind Cards (a card guessing game) together: ${res === 'you' ? 'the user won' : res === 'her' ? 'you won' : 'it was a draw'}, ${you}-${her}`]);
    await say(pick(res === 'you' ? LINES.youWinGame : res === 'her' ? LINES.sheWinsGame : LINES.draw), id);
    if (alive(id)) bar('end');
  }

  // ---------- input: bar buttons, typing and talking all land here
  function act(a) {
    if (!S) return;
    if (a === 'talk') { d.micTap(); return; }
    if (a === 'type') { S.guessNext = false; d.prompt('Ask a yes/no question…'); d.select('type'); return; }
    if (a === 'guess') { S.guessNext = true; d.prompt('Your guess…'); d.select('type'); return; }
    if (a === 'giveup') { if (S.mode === 'ask') S.turnDone?.({ won: false, gaveUp: true }); bar('wait', ''); return; }
    if (['yes', 'no', 'kind of', 'right', 'wrong'].includes(a) && S.answer) { sfx('tick'); S.answer(a); return; }
    if (a === 'again') { play(S.id); return; }
    if (a === 'done') stop(false);
  }
  function input(text) {
    if (!S) return;
    text = text.trim(); if (!text) return;
    if (S.pickVoice) { const k = Object.keys(DECKS).find(k => new RegExp(k.slice(0, 4), 'i').test(text)); if (k) { ui.pickEl.querySelector(`[data-deck="${k}"]`)?.click(); return; } else d.toast('Pick one of the decks'); return; }
    if (S.mode === 'ask') { const g = S.guessNext; S.guessNext = false; d.prompt('Ask a yes/no question…'); return askHer(text, g); }
    if (S.mode === 'answer' || S.mode === 'judge') {
      const t = text.toLowerCase();
      const yes = /^(yes|yeah|yep|yup|sure|correct|right|exactly|true|ja)\b/.test(t), no = /^(no|nope|nah|wrong|not)\b/.test(t), kind = /(kind of|sort of|sometimes|maybe|partly|a bit)/.test(t);
      const a = S.mode === 'judge' ? (yes ? 'right' : no ? 'wrong' : null) : (kind ? 'kind of' : yes ? 'yes' : no ? 'no' : null);
      if (a) act(a); else d.toast(S.mode === 'judge' ? 'Tap Correct or Nope' : 'Tap Yes, Kind of or No');
      return;
    }
    d.toast('One sec, it\'s not your turn yet');
  }
  async function stop(early) {
    if (!S) return;
    const id = S.id; S.turnDone?.({ won: false }); S.answer?.('wrong'); S.onPick?.(null);
    S = null; d.voice.stop(); d.caption(''); d.prompt(null);
    d.avatar.holdCard(null);
    ui.end.classList.remove('on'); ui.pickEl.classList.remove('on'); ui.card.className = ''; ui.clues.innerHTML = '';
    document.body.classList.remove('game'); d.select('home');
    if (early && id) d.say(pick(LINES.leave), true);
  }
  return { get on() { return !!S; }, start, input, stop };
}
