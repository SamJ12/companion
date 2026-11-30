// Voice + lip-sync. Two drivers:
//  1) Device voice (free): speechSynthesis + text-based vowel timeline (re-synced on word boundaries)
//  2) Cloud voice (user's own key: OpenAI or ElevenLabs): real audio, mouth driven by audio analysis
const VMAP = { a: 'aa', i: 'ih', y: 'ih', u: 'ou', w: 'ou', e: 'ee', o: 'oh' };

function timeline(text, cps) {
  const out = []; let t = 0; let last = 'aa';
  for (let i = 0; i < text.length; i++) {
    const c = text[i].toLowerCase();
    let d = 1 / cps, shape = null, open = 0;
    if (VMAP[c]) { shape = last = VMAP[c]; open = 0.85 + Math.random() * 0.15; }
    else if ('bmp'.includes(c)) { open = 0; d *= 0.9; }
    else if ('fv'.includes(c)) { shape = 'ih'; open = 0.15; }
    else if (/[a-z0-9]/.test(c)) { shape = last; open = 0.3; }
    else if (/[.!?]/.test(c)) { d = 0.28; }
    else if (/[,;:]/.test(c)) { d = 0.16; }
    else { open = 0.05; shape = last; }
    out.push({ t, d, shape, open, i }); t += d;
  }
  return { frames: out, total: t };
}

export class Voice {
  constructor(avatar) {
    this.avatar = avatar;
    this.cfg = { engine: 'device', voiceURI: '', rate: 1, pitch: 1.15, openaiKey: '', openaiVoice: 'nova', elevenKey: '', elevenVoice: 'cgSgspJ2msm6clMCkdW9' };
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
    this.cancelled = true;
    try { this.synth && this.synth.cancel(); } catch { }
    try { this.src && this.src.stop(); } catch { }
    this.avatar.setMouth({}); this.avatar.setTalking(false);
  }

  async speak(text) {
    this.cancelled = false;
    const clean = text.replace(/\*[^*]*\*/g, '').trim();
    if (!clean) return;
    if (!this.muted && this.cfg.engine !== 'device') {
      try { return await this.speakCloud(clean); }
      catch (e) { this.onError && this.onError(e); }
    }
    return this.speakDevice(clean);
  }

  // Text timeline animation; plays alongside device speech, or silently when muted.
  animate(text, rateMul, ctl) {
    const tl = timeline(text, 14 * rateMul);
    let start = performance.now(), idx = 0;
    ctl.sync = (charIndex) => { const f = tl.frames.find(f => f.i >= charIndex); if (f) start = performance.now() - f.t * 1000; };
    return new Promise(res => {
      const step = () => {
        if (this.cancelled) return res();
        const el = (performance.now() - start) / 1000;
        while (idx < tl.frames.length - 1 && tl.frames[idx].t + tl.frames[idx].d < el) idx++;
        while (idx > 0 && tl.frames[idx].t > el) idx--;
        const f = tl.frames[idx];
        if (el > tl.total) { if (ctl.waitEnd && !ctl.ended) { this.avatar.setMouth({ aa: 0.3 + 0.3 * Math.abs(Math.sin(el * 9)) }); return requestAnimationFrame(step); } this.avatar.setMouth({}); return res(); }
        if (ctl.ended && ctl.waitEnd) { this.avatar.setMouth({}); return res(); }
        this.avatar.setMouth(f.shape ? { [f.shape]: 1 } : {}, f.open);
        requestAnimationFrame(step);
      };
      step();
    });
  }

  async speakDevice(text) {
    this.avatar.setTalking(true);
    const ctl = {};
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
    this.avatar.setTalking(false); this.avatar.setMouth({});
  }

  pickDefault() {
    const vs = this.voices().filter(v => /^en/i.test(v.lang));
    return vs.find(v => /female|samantha|google us english|zira|aria|jenny/i.test(v.name)) || vs[0];
  }

  async speakCloud(text) {
    let res;
    if (this.cfg.engine === 'openai') {
      res = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST', headers: { Authorization: 'Bearer ' + this.cfg.openaiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: this.cfg.openaiVoice || 'nova', input: text, response_format: 'mp3' }),
      });
    } else {
      res = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(this.cfg.elevenVoice || 'cgSgspJ2msm6clMCkdW9'), {
        method: 'POST', headers: { 'xi-api-key': this.cfg.elevenKey, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.35, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true } }),
      });
    }
    if (!res.ok) { let d = ''; try { const j = await res.json(); d = j.detail?.message || j.detail?.status || j.error?.message || JSON.stringify(j.detail || j).slice(0, 140); } catch { } throw new Error(res.status + (d ? ': ' + d : '')); }
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const ab = await res.arrayBuffer();
    const buf = await new Promise((ok, bad) => this.ctx.decodeAudioData(ab, ok, bad));
    const src = this.ctx.createBufferSource(); src.buffer = buf; this.src = src;
    const an = this.ctx.createAnalyser(); an.fftSize = 1024;
    src.connect(an); an.connect(this.ctx.destination);
    const data = new Uint8Array(an.frequencyBinCount);
    const hz = this.ctx.sampleRate / an.fftSize;
    this.avatar.setTalking(true);
    src.start();
    await new Promise(res => {
      src.onended = res;
      const step = () => {
        if (this.cancelled) return res();
        an.getByteFrequencyData(data);
        let lo = 0, mid = 0, hi = 0;
        for (let i = 0; i < data.length; i++) { const f = i * hz, v = data[i] / 255; if (f < 600) lo += v; else if (f < 1800) mid += v; else if (f < 4000) hi += v; }
        lo /= 600 / hz; mid /= 1200 / hz; hi /= 2200 / hz;
        const open = Math.min(1, (lo + mid + hi) * 2.2);
        const shape = hi > mid * 1.1 ? 'ee' : lo > mid * 1.3 ? 'ou' : mid > lo ? 'aa' : 'oh';
        this.avatar.setMouth({ [shape]: 1, ih: hi * 0.5 }, open);
        requestAnimationFrame(step);
      };
      step();
    });
    this.avatar.setTalking(false); this.avatar.setMouth({});
  }
}
