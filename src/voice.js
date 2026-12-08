// Voice + lip-sync. Two drivers:
//  1) Device voice (free): speechSynthesis + text-based vowel timeline (re-synced on word boundaries)
//  2) Cloud voice (user's own key: OpenAI, ElevenLabs, Deepgram, Google AI Studio or Fish Audio): real audio, mouth driven by audio analysis
const VMAP = { a: 'aa', i: 'ih', y: 'ih', u: 'ou', w: 'ou', e: 'ee', o: 'oh' };
// Letter -> mouth shape. Looks at neighbours for digraphs (oo, ee, sh, th...). Returns [shape, openness 0..1].
export function viseme(s, i) {
  const c = (s[i] || '').toLowerCase(), n = (s[i + 1] || '').toLowerCase(), p = (s[i - 1] || '').toLowerCase(), d = c + n, pd = p + c;
  if (!/[a-z]/.test(c)) return [null, 0];
  if (d === 'oo' || pd === 'oo') return ['ou', 0.75];
  if (d === 'ee' || d === 'ea' || pd === 'ee' || pd === 'ea') return ['ee', 0.6];
  if (d === 'ou' || d === 'ow') return ['oh', 0.85];
  if (pd === 'ou' || pd === 'ow') return ['ou', 0.6];
  if (d === 'ai' || d === 'ay') return ['aa', 0.85];
  if (d === 'th' || pd === 'th') return ['ih', 0.22];
  if (d === 'sh' || d === 'ch' || pd === 'sh' || pd === 'ch') return ['ou', 0.45];
  switch (c) {
    case 'a': return ['aa', 1]; case 'o': return ['oh', 0.9]; case 'u': return ['ou', 0.8];
    case 'e': return [i === s.length - 1 || !/[a-z]/i.test(n) ? 'ih' : 'ee', 0.65]; case 'i': return ['ih', 0.75]; case 'y': return ['ih', 0.55];
    case 'm': case 'b': case 'p': return [null, 0];          // lips closed
    case 'f': case 'v': return ['ih', 0.18];                 // lip on teeth
    case 'w': case 'q': return ['ou', 0.65];
    case 'r': return ['ou', 0.35]; case 'j': return ['ou', 0.45];
    default: return ['ih', 0.28];                            // l n t d s z k g h x c
  }
}

function timeline(text, cps) {
  const out = []; let t = 0; let last = 'aa';
  for (let i = 0; i < text.length; i++) {
    const c = text[i].toLowerCase();
    let d = 1 / cps, [shape, open] = viseme(text, i);
    if (shape) last = shape;
    if (/[.!?]/.test(c)) { d = 0.28; }                    // sentence end: lips close, short pause
    else if (/[,;:]/.test(c)) { d = 0.16; }               // comma: brief close
    else if (!/[a-z0-9']/i.test(c)) { open = 0.08; shape = last; }   // space between words: barely open, keep the shape
    // letters keep their own mouth shape (that was missing, so the lips hardly moved)
    out.push({ t, d, shape, open, i }); t += d;
  }
  return { frames: out, total: t };
}

export class Voice {
  constructor(avatar) {
    this.avatar = avatar;
    this.cfg = { engine: 'none', voiceURI: '', rate: 1, pitch: 1.15, openaiKey: '', openaiVoice: 'nova', elevenKey: '', elevenVoice: 'cgSgspJ2msm6clMCkdW9', deepgramKey: '', deepgramVoice: 'aura-2-thalia-en', googleKey: '', googleVoice: 'Kore', fishKey: '', fishVoice: '', fishRelay: '' };
    this.muted = false;
    this.synth = window.speechSynthesis;
  }
  voices() { try { return this.synth ? this.synth.getVoices() : []; } catch { return []; } }

  unlock() { // must be called from a tap
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.ctx.resume();
      if (this.synth && !this.unlocked) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; this.synth.speak(u); this.unlocked = true; }
    } catch { }
  }

  stop() {
    this.gate = null; this.cancelled = true; this.stops = (this.stops || 0) + 1;
    try { this.synth && this.synth.cancel(); } catch { }
    try { this.src && this.src.stop(); } catch { }
    this.avatar.setMouth({}); this.avatar.setTalking(false);
  }

  // One voice at a time, always: a new line waits for the previous one to wind down (a line that was still being
  // fetched when it got stopped never plays), and a line that was itself stopped while waiting is dropped.
  async speak(text) {
    const prev = this.busyP, myStop = this.stops || 0; let done;
    this.busyP = new Promise(r => { done = r; });
    try {
      if (prev) await Promise.race([prev, new Promise(r => setTimeout(r, 4000))]);
      if ((this.stops || 0) !== myStop) return;
      return await this._speak(text);
    } finally { done(); }
  }
  // the moment her voice actually starts (and how long it lasts): the subtitles follow it
  played(info) { const f = this.onPlay; this.onPlay = null; if (f) try { f(info); } catch { } }
  async _speak(text) {
    this.cancelled = false;
    const clean = text.replace(/\*[^*]*\*/g, '').trim();
    if (!clean) return;
    // Shouting (caps words, "!!") opens the mouth wider; one "!" a little.
    this.avatar.loud = /\b[A-Z]{3,}\b/.test(clean) || /!{2,}/.test(clean) ? 1 : /!/.test(clean) ? 0.4 : 0;
    // The phone's robot voice only plays when it was chosen on purpose. Text only, muted, or a cloud voice that
    // failed: no sound at all, her lips just move along with the caption.
    if (!this.muted && this.cfg.engine === 'device') return this.speakDevice(clean);
    const kept = await this.kept(clean).catch(() => null);   // made ahead of time: plays instantly
    if (kept) return this.playAnalysed(kept);
    if (!this.muted && this.cfg.engine !== 'none') {
      try { return await this.speakCloud(clean); }
      catch (e) { this.onError && this.onError(e); }
    }
    return this.mouthOnly(clean);
  }

  // Text timeline animation; plays alongside device speech, or silently when muted.
  animate(text, rateMul, ctl) {
    const tl = timeline(text, 14 * rateMul);
    let start = performance.now(), idx = 0;
    this.played({ dur: tl.total });
    ctl.sync = (charIndex) => { const f = tl.frames.find(f => f.i >= charIndex); if (f) start = performance.now() - f.t * 1000; };
    return new Promise(res => {
      const step = () => {
        if (this.cancelled) return res();
        const el = (performance.now() - start) / 1000;
        while (idx < tl.frames.length - 1 && tl.frames[idx].t + tl.frames[idx].d < el) idx++;
        while (idx > 0 && tl.frames[idx].t > el) idx--;
        const f = tl.frames[idx];
        if (el > tl.total) { if (ctl.waitEnd && !ctl.ended) { this.avatar.setMouth({ aa: 0.3 + 0.3 * Math.abs(Math.sin(el * 9)) }); return requestAnimationFrame(step); } this.avatar.setMouth({}); return res(); }
        if (ctl.ended && ctl.waitEnd && el > tl.total * 0.7) { this.avatar.setMouth({}); return res(); }   // speech ended (but never cut the lips off early)
        this.avatar.setMouth(f.shape ? { [f.shape]: 1 } : {}, f.open);
        requestAnimationFrame(step);
      };
      step();
    });
  }

  async speakDevice(text) {
    this.avatar.setTalking(true);
    const ctl = {};
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    const canSpeak = !this.muted && this.synth;
    if (canSpeak) {
      const u = new SpeechSynthesisUtterance(text);
      const v = this.voices().find(v => v.voiceURI === this.cfg.voiceURI) || this.pickDefault();
      if (v) u.voice = v;
      u.rate = this.cfg.rate; u.pitch = this.cfg.pitch;
      ctl.waitEnd = true;
      const done = new Promise(r => { u.onend = u.onerror = () => { ctl.ended = true; r(); }; });
      u.onboundary = e => ctl.sync && ctl.sync(e.charIndex);
      const started = new Promise(r => { u.onstart = r; setTimeout(r, 1200); });
      this.synth.speak(u);
      await started;
      // Safety: if the engine never fires onend, don't hang
      const guard = new Promise(r => setTimeout(() => { ctl.ended = true; r(); }, 2000 + text.length * 140));
      await Promise.all([this.animate(text, this.cfg.rate, ctl), Promise.race([done, guard])]);
    } else {
      await this.animate(text, 1, ctl);
    }
    this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }

  // No sound: the mouth follows the words at a natural speaking pace.
  async mouthOnly(text) {
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    this.avatar.setTalking(true);
    await this.animate(text, 1, {});
    this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }

  pickDefault() {
    const vs = this.voices().filter(v => /^en/i.test(v.lang));
    return vs.find(v => /female|samantha|google us english|zira|aria|jenny/i.test(v.name)) || vs[0];
  }

  // ElevenLabs with timestamps: we know exactly when every letter is spoken, so the mouth shapes each sound in sync.
  async speakEleven(text) {
    const res = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(this.cfg.elevenVoice || 'cgSgspJ2msm6clMCkdW9') + '/with-timestamps', {
      method: 'POST', headers: { 'xi-api-key': this.cfg.elevenKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.35, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true } }),
    });
    if (!res.ok) { let d = ''; try { const j = await res.json(); d = j.detail?.message || j.detail?.status || JSON.stringify(j.detail || j).slice(0, 140); } catch { } throw new Error(res.status + (d ? ': ' + d : '')); }
    const j = await res.json();
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const bin = Uint8Array.from(atob(j.audio_base64), c => c.charCodeAt(0)).buffer;
    const buf = await new Promise((ok, bad) => this.ctx.decodeAudioData(bin, ok, bad));
    const al = j.alignment || j.normalized_alignment;
    if (!al) return this.playAnalysed(buf);
    const chars = al.characters, st = al.character_start_times_seconds, en = al.character_end_times_seconds, s = chars.join('');
    const vis = chars.map((_, i) => viseme(s, i));
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    const src = this.ctx.createBufferSource(); src.buffer = buf; this.src = src; this.tFirst = this.tFirst || performance.now();
    const an = this.ctx.createAnalyser(); an.fftSize = 512; src.connect(an); an.connect(this.ctx.destination);
    const data = new Uint8Array(an.fftSize);
    this.avatar.setTalking(true);
    const t0 = this.ctx.currentTime + 0.05; src.start(t0); setTimeout(() => this.played({ dur: buf.duration, chars: s, st }), 50);
    let idx = 0, env = 0.6;
    await new Promise(done => {
      src.onended = done;
      const step = () => {
        if (this.cancelled) return done();
        const t = this.ctx.currentTime - t0 + 0.04;               // tiny lead: lips move just before the sound
        while (idx < st.length - 1 && st[idx + 1] <= t) idx++;
        while (idx > 0 && st[idx] > t) idx--;
        // loudness envelope scales how wide she opens (emphasis), smoothed
        an.getByteTimeDomainData(data); let sum = 0; for (let k = 0; k < data.length; k++) { const x = (data[k] - 128) / 128; sum += x * x; }
        this.fx(an);
        const rms = Math.sqrt(sum / data.length); env += (Math.min(1.25, 0.45 + rms * 4) - env) * 0.3;
        const inChar = t >= st[idx] && t <= en[idx] + 0.02;
        const [sh, op] = inChar ? vis[idx] : [null, 0];
        const nx = vis[idx + 1] || [null, 0], frac = inChar ? Math.min(1, (t - st[idx]) / Math.max(0.03, en[idx] - st[idx])) : 0;
        const w = {}; if (sh) w[sh] = op * (1 - frac * 0.35); if (nx[0] && frac > 0.5) w[nx[0]] = (w[nx[0]] || 0) + nx[1] * (frac - 0.5) * 0.7;  // blend into the next sound
        this.avatar.setMouth(w, Math.min(1.3, env * 1.25));
        requestAnimationFrame(step);
      };
      step();
    });
    this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }

  // Deepgram Aura-2. Its REST API blocks browser calls (no CORS), so we use the WebSocket, which accepts the
  // key as a subprotocol. Audio comes back as raw 16-bit PCM chunks; we collect them, then play with audio lip-sync.
  async speakDeepgram(text) {
    const rate = 24000, model = this.cfg.deepgramVoice || 'aura-2-thalia-en';
    if (!this.cfg.deepgramKey) throw new Error('no Deepgram key');
    const chunks = await new Promise((ok, bad) => {
      const parts = []; let done = false;
      const ws = new WebSocket(`wss://api.deepgram.com/v1/speak?model=${encodeURIComponent(model)}&encoding=linear16&sample_rate=${rate}`, ['token', this.cfg.deepgramKey]);
      ws.binaryType = 'arraybuffer';
      const finish = (err) => { if (done) return; done = true; clearTimeout(guard); try { ws.send(JSON.stringify({ type: 'Close' })); } catch { } try { ws.close(); } catch { } err ? bad(err) : ok(parts); };
      const guard = setTimeout(() => finish(parts.length ? null : new Error('timed out')), 15000 + text.length * 60);
      ws.onopen = () => { ws.send(JSON.stringify({ type: 'Speak', text })); ws.send(JSON.stringify({ type: 'Flush' })); };
      ws.onmessage = (e) => {
        if (typeof e.data !== 'string') return parts.push(e.data);
        let m; try { m = JSON.parse(e.data); } catch { return; }
        if (m.type === 'Flushed') finish();
        else if (m.type === 'Error') finish(new Error(m.description || m.err_msg || 'Deepgram error'));
      };
      ws.onerror = () => finish(new Error(parts.length ? 'connection dropped' : 'could not connect (check key and voice)'));
      ws.onclose = (e) => finish(parts.length ? null : new Error('closed' + (e.reason ? ': ' + e.reason : ' (check key and voice)')));
    });
    if (this.cancelled) return;
    let n = 0; for (const c of chunks) n += c.byteLength >> 1;
    if (!n) throw new Error('no audio returned');
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = this.ctx.createBuffer(1, n, rate), ch = buf.getChannelData(0); let o = 0;
    for (const c of chunks) { const v = new DataView(c); for (let i = 0; i + 1 < c.byteLength; i += 2) ch[o++] = v.getInt16(i, true) / 32768; }
    return this.playAnalysed(buf);
  }

  // Google AI Studio (Gemini TTS). One request returns raw 16-bit PCM as base64; newest model first,
  // falling back to older ones if a model name isn't available on this key.
  async speakGoogle(text) {
    const key = this.cfg.googleKey; if (!key) throw new Error('no Google AI Studio key');
    const models = [this.cfg.googleModel, 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'].filter((m, i, a) => m && a.indexOf(m) === i);
    let j, lastErr;
    for (const model of models) {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: this.cfg.googleVoice || 'Kore' } } } } }),
      });
      if (res.ok) { j = await res.json(); this.cfg.googleModel = model; break; }
      let d = ''; try { const e = await res.json(); d = e.error?.message || ''; } catch { }
      lastErr = new Error(res.status + (d ? ': ' + d.slice(0, 140) : ''));
      if (res.status !== 404 && res.status !== 400) throw lastErr;   // bad key / quota: no point trying other models
    }
    if (!j) throw lastErr || new Error('no voice model available');
    if (this.cancelled) return;
    const part = (j.candidates?.[0]?.content?.parts || []).find(p => p.inlineData || p.inline_data);
    const inl = part && (part.inlineData || part.inline_data);
    if (!inl?.data) throw new Error('no audio returned');
    const rate = +((inl.mimeType || inl.mime_type || '').match(/rate=(\d+)/)?.[1] || 24000);
    const bin = atob(inl.data), n = bin.length >> 1;
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = this.ctx.createBuffer(1, n, rate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) { let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v > 32767) v -= 65536; ch[i] = v / 32768; }
    return this.playAnalysed(buf);
  }

  // Fish Audio doesn't allow voice requests straight from websites, so they go through a public relay
  // (the user chose this). Direct first, then relays; the one that works is remembered.
  async fishFetch(url, opts) {
    const relay = (this.cfg.fishRelay || '').trim().replace(/\/+$/, '');
    const routes = { relay: relay ? (u => (/^https?:/.test(relay) ? relay : 'https://' + relay) + u.replace('https://api.fish.audio', '')) : null, direct: u => u, corsfix: u => 'https://proxy.corsfix.com/?' + u, corsproxy: u => 'https://corsproxy.io/?url=' + encodeURIComponent(u) };
    const order = [relay ? 'relay' : null, this.cfg.fishRoute, 'direct', 'corsfix', 'corsproxy'].filter((r, i, a) => r && routes[r] && a.indexOf(r) === i);
    let err;
    for (const r of order) {
      try { const res = await fetch(routes[r](url), opts); if (res.status === 403 && r !== 'direct' && !/fish/i.test(res.headers.get('content-type') || '') && order.indexOf(r) < order.length - 1) { err = new Error('relay refused'); continue; } this.cfg.fishRoute = r; return res; }
      catch (e) { err = e; }
    }
    throw err;
  }

  async speakCloud(text) {
    if (this.cfg.engine === 'deepgram') return this.speakDeepgram(text);
    if (this.cfg.engine === 'google') return this.speakGoogle(text);
    if (this.cfg.engine !== 'fish' && this.cfg.engine !== 'openai') return this.speakEleven(text);
    const ab = await this.fetchCloud(text);
    return this.playAnalysed(await this.decode(ab));
  }
  async decode(ab) {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    return new Promise((ok, bad) => this.ctx.decodeAudioData(ab, ok, bad));
  }

  // ---- Pre-recorded lines: fixed lines (level up, "Mwah!") are made ahead of time in her own voice and kept on
  // the device, so they play the instant they're needed, perfectly in time with what she's doing.
  clipKey(text) { const c = this.cfg, v = c.engine === 'fish' ? (c.fishVoice || '').trim() : c.engine === 'openai' ? c.openaiVoice : ''; return `vc:${c.engine}:${v}:${text}`; }
  canKeep() { const c = this.cfg; return !this.muted && ((c.engine === 'fish' && !!c.fishKey) || (c.engine === 'openai' && !!c.openaiKey)); }
  async kept(text) {
    if (!this.canKeep()) return null;
    const k = this.clipKey(text); this.mem = this.mem || new Map();
    if (this.mem.has(k)) return this.mem.get(k);
    const ab = await this.store?.get(k).catch(() => null); if (!ab) return null;
    const buf = await this.decode(ab.slice(0)).catch(() => null); if (buf) this.mem.set(k, buf); return buf;
  }
  // Play a short sound right now, outside the speaking queue (the "mwah" landing exactly on the kiss). Starts at the
  // first audible moment of the clip, so no silence at the front delays it.
  playNow(buf) {
    if (!buf || !this.ctx) return;
    this.ctx.resume?.();
    if (buf._lead == null) { const d = buf.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < 0.02) i++; buf._lead = Math.max(0, i / buf.sampleRate - 0.015); }
    const src = this.ctx.createBufferSource(); src.buffer = buf; src.connect(this.ctx.destination); src.start(0, buf._lead);
  }
  // A soft kiss smack made on the spot (when there's no recorded "mwah" in her voice)
  smack() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const c = this.ctx, t = c.currentTime + 0.005, sr = c.sampleRate, b = c.createBuffer(1, Math.floor(sr * 0.22), sr), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const x = i / sr;
      const pop = Math.exp(-((x - 0.012) ** 2) / 0.00002) * (Math.random() * 2 - 1);                    // the lips parting: a little click
      const air = Math.exp(-x * 26) * (Math.random() * 2 - 1) * 0.25 * Math.min(1, x / 0.01);          // a breath of air after
      const tone = Math.sin(2 * Math.PI * (520 - 900 * x) * x) * Math.exp(-x * 40) * 0.35;               // a tiny wet "wah"
      d[i] = (pop * 0.9 + air + tone) * 0.6;
    }
    const src = c.createBufferSource(); src.buffer = b;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.7;
    src.connect(f); f.connect(c.destination); src.start(t);
  }
  async prerecord(text) {
    if (!this.canKeep()) return false;
    if (await this.kept(text)) return true;
    const k = this.clipKey(text), ab = await this.fetchCloud(text);
    await this.store?.put(k, ab.slice(0)).catch(() => { });
    const buf = await this.decode(ab); (this.mem = this.mem || new Map()).set(k, buf); return true;
  }

  // Fish Audio reads delivery cues written into the text ([soft tone], [angry], [laughing]…). Each line gets the
  // cue for the feeling it was written with; when she's simply at ease she sounds warm, soft and feminine (and
  // flirty, if romance is on between you), never shouting by default.
  fishStyle(text) {
    const flirt = this.flirty;
    const base = flirt ? '[soft tone][warm, flirty and a little teasing]' : '[soft tone][warm and friendly]';
    const cue = { neutral: base, relaxed: base, happy: flirt ? '[delighted][soft tone]' : '[delighted]', shy: '[embarrassed][soft tone]', sad: '[sad][soft tone]',
      angry: '[angry]', surprised: '[surprised]', tired: '[sleepy][soft tone]' }[this.tone || 'neutral'] || base;
    // laughter in the words becomes real laughter
    const t = text.replace(/\b(ha(ha)+|ahah\w*|lol)\b/gi, '[laughing] $1').replace(/\b(he(he)+|hihi\w*|tee-?hee)\b/gi, '[chuckling] $1');
    return cue + ' ' + t;
  }

  async fetchCloud(text) {
    let res;
    if (this.cfg.engine === 'fish') {
      const styled = this.tone !== undefined && this.tone !== null ? this.fishStyle(text) : null;
      // Fish Audio: paid model first; out of credit (402) -> their free model, so a new key works right away
      if (!this.cfg.fishKey) throw new Error('no Fish Audio key');
      const ref = (this.cfg.fishVoice || '').trim().match(/[0-9a-f]{32}/i)?.[0];
      // No custom 'model' header first: Fish's browser (CORS) rules may not allow it, and without it the server
      // uses its standard model. Only if the account has no credit do we ask for the free model by header.
      // cues need a model that understands [brackets] (S2.1); if that can't be reached, plain text on the standard model
      const tries = styled ? (this.cfg.fishModel === 's2.1-pro-free' ? ['s2.1-pro-free', 's2.1-pro', ''] : ['s2.1-pro', 's2.1-pro-free', ''])
        : this.cfg.fishModel === 's2.1-pro-free' ? ['s2.1-pro-free', ''] : ['', 's2.1-pro-free'];
      let netErr = null; res = null;
      for (const model of tries) {
        try {
          res = await this.fishFetch('https://api.fish.audio/v1/tts', {
            method: 'POST', headers: { Authorization: 'Bearer ' + this.cfg.fishKey, 'Content-Type': 'application/json', ...(model ? { model } : {}) },
            body: JSON.stringify({ text: styled && model ? styled : text, ...(ref ? { reference_id: ref } : {}), format: 'mp3', mp3_bitrate: 128, latency: 'balanced' }),
          });
        } catch (e) { netErr = e; res = null; continue; }
        if (res.ok) { this.cfg.fishModel = model; break; }
        if (res.status !== 402 && res.status !== 403 && !styled) break;   // with cues: try the next model whatever went wrong
      }
      if (!res) throw new Error('Fish Audio refused the connection from this web app' + (netErr ? '' : ''));
      if (!res.ok) { let d = ''; try { const j = await res.json(); d = j.message || j.detail || (Array.isArray(j) ? j[0]?.msg : '') || ''; } catch { } throw new Error(res.status + (res.status === 402 ? ': out of Fish Audio credit' : res.status === 401 ? ': key not accepted' : d ? ': ' + String(d).slice(0, 140) : '')); }
    } else {
      res = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST', headers: { Authorization: 'Bearer ' + this.cfg.openaiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: this.cfg.openaiVoice || 'nova', input: text, response_format: 'mp3' }),
      });
    }
    if (!res.ok) { let d = ''; try { const j = await res.json(); d = j.detail?.message || j.detail?.status || j.error?.message || JSON.stringify(j.detail || j).slice(0, 140); } catch { } throw new Error(res.status + (d ? ': ' + d : '')); }
    return res.arrayBuffer();
  }

  // Fallback lip-sync from the audio itself (used for OpenAI voices).
  // feed her voice into the speech-expression engine (brows, nods, glances)
  fx(an) {
    const A = this.avatar; if (!A.sfx) return;
    const b = this.fxBuf && this.fxBuf.length === an.fftSize ? this.fxBuf : (this.fxBuf = new Float32Array(an.fftSize));
    an.getFloatTimeDomainData(b); const now = performance.now(), dt = Math.min(0.05, ((now - (this.fxT || now)) / 1000) || 0.016); this.fxT = now;
    A.sfx.feed(b, this.ctx.sampleRate, dt);
  }
  async playAnalysed(buf) {
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    const src = this.ctx.createBufferSource(); src.buffer = buf; this.src = src; this.tFirst = this.tFirst || performance.now();
    const an = this.ctx.createAnalyser(); an.fftSize = 1024;
    src.connect(an); an.connect(this.ctx.destination);
    const data = new Uint8Array(an.frequencyBinCount);
    const hz = this.ctx.sampleRate / an.fftSize;
    this.avatar.setTalking(true);
    src.start(); this.played({ dur: buf.duration });
    await new Promise(res => {
      src.onended = res;
      const step = () => {
        if (this.cancelled) return res();
        an.getByteFrequencyData(data); this.fx(an);
        let lo = 0, mid = 0, hi = 0;
        for (let i = 0; i < data.length; i++) { const f = i * hz, v = data[i] / 255; if (f < 600) lo += v; else if (f < 1800) mid += v; else if (f < 4000) hi += v; }
        lo /= 600 / hz; mid /= 1200 / hz; hi /= 2200 / hz;
        // Gentle, like the tested text lip-sync: loud audio no longer throws the jaw wide open
        const raw = Math.min(1, (lo + mid + hi) * 1.6);
        this.openS = (this.openS || 0) + (raw - (this.openS || 0)) * 0.35;   // smooth frame to frame
        const open = Math.min(0.7, this.openS);
        const shape = hi > mid * 1.1 ? 'ee' : lo > mid * 1.3 ? 'ou' : mid > lo ? 'aa' : 'oh';
        this.avatar.setMouth({ [shape]: shape === 'aa' ? 0.8 : 1, ih: hi * 0.4 }, open);
        requestAnimationFrame(step);
      };
      step();
    });
    this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }
}
