// Mind Cards: a guessing game with her.
// Each round she holds a secret card and you ask yes/no questions to guess it, then you hold one and she guesses.
// Fewer questions = more points: guess on your first question = 10 points, on your last = 1. Stump the guesser = 3 points.
// Two rounds, highest score wins. Started from the test button for now.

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
  function cardCanvas(kind, word = '', cat = '') {
    const W = 512, H = 748, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), acc = d.accent();
    const rr = (px, py, w, h, r) => { x.beginPath(); x.roundRect(px, py, w, h, r); };
    if (kind === 'back') {
      rr(0, 0, W, H, 40); x.fillStyle = '#141419'; x.fill();
      x.save(); x.clip(); const g = x.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, H * 0.7); g.addColorStop(0, acc + '33'); g.addColorStop(1, '#00000000'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = acc + '14'; x.lineWidth = 2; for (let i = -H; i < W + H; i += 26) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + H, H); x.stroke(); }
      x.restore();
      rr(22, 22, W - 44, H - 44, 26); x.strokeStyle = acc + 'aa'; x.lineWidth = 3; x.stroke();
      x.beginPath(); x.arc(W / 2, H / 2, 92, 0, Math.PI * 2); x.fillStyle = '#141419'; x.fill(); x.strokeStyle = acc; x.lineWidth = 4; x.stroke();
      x.fillStyle = acc; x.font = '600 120px -apple-system, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', W / 2, H / 2 + 6);
    } else {
      rr(0, 0, W, H, 40); x.fillStyle = '#f5f2ec'; x.fill();
      rr(22, 22, W - 44, H - 44, 26); x.strokeStyle = acc; x.lineWidth = 3; x.stroke();
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = acc; x.font = '700 30px -apple-system, system-ui, sans-serif'; x.letterSpacing = '6px'; x.fillText(cat.toUpperCase(), W / 2, 92);
      x.letterSpacing = '0px'; x.fillStyle = '#18181d';
      let fs = 96; do { x.font = `700 ${fs}px -apple-system, system-ui, sans-serif`; fs -= 4; } while (x.measureText(word).width > W - 90 && fs > 36);
      x.fillText(word, W / 2, H / 2);
    }
    return c;
  }
  const ICON = {
    talk: '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    type: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/></svg>',
    guess: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>',
    flag: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2 4 2 4H6"/></svg>',
  };
  function build() {
    if (ui) return;
    document.body.insertAdjacentHTML('beforeend', `
<div id="ghud" class="glass" aria-live="polite">
  <button class="gx" aria-label="Leave the game"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="gs" data-s="you"><small>You</small><b>0</b></div>
  <div class="gmid"><small class="gr"></small><span class="gturn"></span><span class="gpips"></span></div>
  <div class="gs" data-s="her"><small class="gname"></small><b>0</b></div>
</div>
<div id="gclues"></div>
<div id="gbanner"><small></small><b></b></div>
<div id="gpick"><small>Pick a deck</small><div class="gtiles">${Object.keys(DECKS).map(k => `<button data-deck="${k}" class="glass"><b>${k}</b><span>${DECKS[k].length} cards</span></button>`).join('')}</div></div>
<div id="gcard" aria-label="Your card"><div class="cin"><div class="cf back"><i>?</i></div><div class="cf front"><small></small><b></b></div></div><span class="hint">Tap to peek</span></div>
<div id="gend"><small>Final score</small><b class="gt"></b><span class="gsc"></span></div>
<div id="gbar" class="glass"></div>`);
    ui = { hud: $('#ghud'), clues: $('#gclues'), banner: $('#gbanner'), pickEl: $('#gpick'), card: $('#gcard'), end: $('#gend'), bar: $('#gbar') };
    ui.hud.querySelector('.gx').addEventListener('click', () => stop(true));
    ui.pickEl.addEventListener('click', e => { const b = e.target.closest('[data-deck]'); if (b && S?.onPick) { b.classList.add('on'); const f = S.onPick; S.onPick = null; f(b.dataset.deck); } });
    ui.card.addEventListener('click', () => { if (!ui.card.classList.contains('corner')) return; ui.card.classList.add('peek'); sfx('flip'); clearTimeout(ui.peekT); ui.peekT = setTimeout(() => ui.card.classList.remove('peek'), 1800); });
    ui.bar.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b.dataset.a); });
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
    ui.hud.querySelector('.gname').textContent = d.name();
    ui.hud.querySelector('[data-s="you"] b').textContent = S.score.you;
    ui.hud.querySelector('[data-s="her"] b').textContent = S.score.her;
    ui.hud.querySelector('.gr').textContent = S.round ? `Round ${S.round} of ${ROUNDS}` : 'Mind Cards';
    ui.hud.querySelector('.gturn').textContent = S.turn === 'you' ? 'You guess' : S.turn === 'her' ? `${d.name()} guesses` : S.deck || 'Get ready';
    ui.hud.querySelector('.gpips').innerHTML = S.turn ? Array.from({ length: QS }, (_, i) => `<i class="${i < QS - S.qLeft ? 'used' : ''}"></i>`).join('') : '';
  }
  function points(who, n) {
    S.score[who] += n; hud();
    const cell = ui.hud.querySelector(`[data-s="${who}"]`), p = document.createElement('span');
    p.className = 'gplus'; p.textContent = '+' + n; cell.appendChild(p); setTimeout(() => p.remove(), 1600);
    cell.classList.remove('bump'); void cell.offsetWidth; cell.classList.add('bump');
    sfx(who === 'you' ? 'point' : 'miss');
  }
  function clue(text, ans) {
    S.clues.push({ text, ans });
    ui.clues.innerHTML = S.clues.slice(-6).map((c, i, a) => `<span class="glass${i === a.length - 1 ? ' new' : ''}">${esc(c.text)}<b class="${c.ans.replace(/\s/g, '')}">${esc(c.ans)}</b></span>`).join('');
  }
  async function banner(top, big) {
    ui.banner.querySelector('small').textContent = top; ui.banner.querySelector('b').textContent = big;
    ui.banner.classList.remove('on'); void ui.banner.offsetWidth; ui.banner.classList.add('on');
    await wait(1700);
  }
  // the bottom bar changes with what you can do right now
  function bar(mode, label = '') {
    if (!S) return; S.mode = mode;
    const B = (a, html, cls = '') => `<button data-a="${a}" class="${cls}">${html}</button>`;
    let h = '';
    if (mode === 'ask') h = B('talk', ICON.talk + 'Ask') + B('type', ICON.type + 'Type') + B('guess', ICON.guess + 'Guess') + B('giveup', ICON.flag + 'Give up');
    else if (mode === 'answer') h = B('yes', 'Yes', 'big yes') + B('kind of', 'Kind of', 'big') + B('no', 'No', 'big');
    else if (mode === 'judge') h = B('wrong', 'Nope', 'big') + B('right', 'Correct', 'big yes');
    else if (mode === 'end') h = B('again', 'Rematch', 'big yes') + B('done', 'Done', 'big');
    else h = `<span class="gst">${esc(label)}<i></i><i></i><i></i></span>`;
    ui.bar.dataset.mode = mode; ui.bar.style.gridTemplateColumns = `repeat(${(h.match(/data-a=/g) || [1]).length},1fr)`;
    ui.bar.classList.remove('swap'); void ui.bar.offsetWidth; ui.bar.classList.add('swap');
    ui.bar.innerHTML = h;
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
    await say(pick(LINES.open), id);
    await play(id);
  }
  async function play(id) {
    if (!alive(id)) return;
    S.score = { you: 0, her: 0 }; S.round = 0; S.turn = null; S.used = new Set(); hud();
    ui.end.classList.remove('on'); ui.clues.innerHTML = '';
    // pick a deck
    bar('wait', 'Pick a deck');
    ui.pickEl.querySelectorAll('.on').forEach(b => b.classList.remove('on'));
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
    await banner(`Round ${S.round}`, 'You guess'); if (!alive(id)) return;
    S.word = draw();
    d.avatar.holdCard({ back: cardCanvas('back'), front: cardCanvas('front', S.word, S.deck) }); sfx('deal');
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
    clue(kind === 'guess' ? short.replace(/\?*$/, '?') : short, ans); sfx('tick');
    S.qa.push({ q: text, a: kind === 'guess' ? 'wrong guess' : ans });
    await say(`[${emo}] ${line}`, id); if (!alive(id)) return;
    if (S.qLeft <= 0) S.turnDone?.({ won: false }); else bar('ask');
  }

  // You hold a card, she guesses.
  async function yourCard(id) {
    S.turn = 'her'; S.qLeft = QS; S.clues = []; S.qa = []; ui.clues.innerHTML = ''; hud();
    await banner(`Round ${S.round}`, `${d.name()} guesses`); if (!alive(id)) return;
    S.word = draw();
    ui.card.querySelector('.front small').textContent = S.deck; ui.card.querySelector('.front b').textContent = S.word;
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
    ui.end.querySelector('.gt').textContent = res === 'you' ? 'You win' : res === 'her' ? `${d.name()} wins` : 'Draw';
    ui.end.querySelector('.gsc').textContent = `${you} – ${her}`;
    ui.end.classList.add('on'); bar('wait', '');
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
    if (S.pickVoice) { const k = Object.keys(DECKS).find(k => new RegExp(k.slice(0, 4), 'i').test(text)); if (k) { ui.pickEl.querySelector(`[data-deck="${k}"]`)?.classList.add('on'); S.pickVoice(k); } else d.toast('Pick one of the decks'); return; }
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
