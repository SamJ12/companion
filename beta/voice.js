import * as motion from './conversation.js?v=61013';
// Voice + lip-sync. Two drivers:
//  1) Device voice (free): speechSynthesis + text-based vowel timeline (re-synced on word boundaries)
//  2) Cloud voice (user's own key: OpenAI, ElevenLabs, Deepgram, Google AI Studio or Fish Audio): real audio, mouth driven by audio analysis
import { score, pose, audioTrack } from './articulation.js';
import * as X from './expression.js?v=640';

export class Voice {
  constructor(avatar) {
    this.avatar = avatar;
    this.cfg = { engine: 'none', voiceURI: '', rate: 1, pitch: 1.15, openaiKey: '', openaiVoice: 'nova', elevenKey: '', elevenVoice: 'cgSgspJ2msm6clMCkdW9', deepgramKey: '', deepgramVoice: 'aura-2-thalia-en', googleKey: '', googleVoice: 'Kore', fishKey: '', fishVoice: '', fishRelay: '' };
    this.muted = false;
    this.synth = window.speechSynthesis;
  }
  voices() { try { return this.synth ? this.synth.getVoices() : []; } catch { return []; } }

  unlock() { // Request permission; only the browser can grant audible autoplay.
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.ctx.resume().catch(()=>{});
      if (this.synth && !this.unlocked) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; this.synth.speak(u); this.unlocked = true; }
    } catch { }
  }

  stop() {
    this.gate = null; this.cancelled = true; this.stops = (this.stops || 0) + 1;
    this.mediaStop?.();
    try { this.synth && this.synth.cancel(); } catch { }
    try { this.src && this.src.stop(); } catch { }
    this.src = null;
    this.avatar.setMouth({}); motion.end(this.avatar); this.avatar.setTalking(false);
  }

  // One voice at a time, always: a new line waits for the previous one to wind down (a line that was still being
  // fetched when it got stopped never plays), and a line that was itself stopped while waiting is dropped.
  async speak(text, options = {}) {
    const prev = this.busyP, myStop = this.stops || 0; let done;
    this.busyP = new Promise(r => { done = r; });
    try {
      if (prev) await Promise.race([prev, new Promise(r => setTimeout(r, 4000))]);
      if ((this.stops || 0) !== myStop) return;
      return await this._speak(text, options);
    } finally { done(); }
  }
  // the moment her voice actually starts (and how long it lasts): the subtitles follow it
  played(info) { const f = this.onPlay; this.onPlay = null; if (f) try { f(info); } catch { } }
  async _speak(text, {automatic=false} = {}) {
    this.cancelled = false;
    // V6.4: tags and metadata are never spoken. The line's Expression says how it is said.
    const clean = X.strip(text);
    if (!clean) return;
    const e = this.lineExpr(clean);
    this.current = e;
    // a natural beat between lines (longer after a question, a trailing "…" or a change of feeling)
    if (e.gap) { await new Promise(r => setTimeout(r, e.gap * 1000)); if (this.cancelled) return; }
    // Shouting opens the mouth wider; one "!" a little; whispering keeps it small.
    this.avatar.loud = e.delivery === 'loud' || /!{2,}/.test(clean) ? 1 : e.delivery === 'whisper' ? 0 : /!/.test(clean) || e.emphasis.length ? 0.4 : 0;
    // the face's laugh reaction (animation side) for a laugh the voice performs, not only for "haha" in the text
    if (!this.pendingReaction && (e.events.some(v => /laugh|chuckle|giggle/.test(v.type)) || e.delivery === 'laughing')) this.pendingReaction = 'laugh';
    this.avatar.expr = e;
    // A line whose voice is already being fetched is a reply line, not a pre-recorded one: skip the device lookup
    // (it can take a second). Otherwise the lookup runs during the pause before the line.
    const ahead = !this.muted && this.pre?.has(this.preKey(e.text, this.tone, e));
    const keptP = ahead ? Promise.resolve(null) : this.kept(clean).catch(() => null);
    // The phone's robot voice only plays when it was chosen on purpose. Text only, muted, or a cloud voice that
    // failed: no sound at all, her lips just move along with the caption.
    if (!this.muted && this.cfg.engine === 'device') return this.speakDevice(e.text,automatic,e);
    // Warm Web Audio while the actual voice is being fetched or decoded.
    // Do not discard audio based on a suspended context before TTS is ready.
    if (automatic) this.prepareAutomaticAudio();
    const kept = await keptP;
    if (this.cancelled) return;
    if (kept) return this.playAnalysed(kept, clean, automatic);
    if (!this.muted && this.cfg.engine !== 'none') {
      try { return await this.speakCloud(e.text, automatic, e); }
      catch (e) { this.onError && this.onError(e); }
    }
    return this.mouthOnly(clean);
  }

  // The Expression for the line being spoken: the one the reply loop set, else read from the text itself.
  lineExpr(clean) {
    const e = this.expr;
    if (e && X.strip(e.text) === clean) return e;
    return X.fromText(clean, this.tone || 'neutral');
  }

  // No fake gestures, silent audio tricks, or extra permissions prompts.
  // Resume requests are harmless when the browser chooses to defer them.
  prepareAutomaticAudio() {
    if(this.muted || !this.cfg.engine || ['none','device'].includes(this.cfg.engine))return;
    try {
      if(!this.ctx)this.ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});
    } catch {}
  }

  async resumeForPlayback() {
    if(this.ctx?.state==='running')return true;
    if(!this.ctx)return false;
    let timer;
    try {
      await Promise.race([this.ctx.resume().catch(()=>{}),new Promise(r=>{timer=setTimeout(r,350)})]);
    } catch {} finally {clearTimeout(timer)}
    return this.ctx.state==='running';
  }

  // A native media element is a second, standard playback path. Some
  // browsers allow media autoplay while Web Audio remains suspended.
  // It plays the SAME generated audio; no second TTS request.
  makeMedia(buf) {
    const channels=buf.numberOfChannels, frames=buf.length, rate=buf.sampleRate;
    const bytes=frames*channels*2;
    const wav=new ArrayBuffer(44+bytes), d=new DataView(wav);
    const ascii=(offset,s)=>{for(let i=0;i<s.length;i++)d.setUint8(offset+i,s.charCodeAt(i))};
    ascii(0,'RIFF');d.setUint32(4,36+bytes,true);ascii(8,'WAVE');
    ascii(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);
    d.setUint16(22,channels,true);d.setUint32(24,rate,true);
    d.setUint32(28,rate*channels*2,true);d.setUint16(32,channels*2,true);d.setUint16(34,16,true);
    ascii(36,'data');d.setUint32(40,bytes,true);
    const planes=Array.from({length:channels},(_,i)=>buf.getChannelData(i));
    for(let i=0,offset=44;i<frames;i++)for(let c=0;c<channels;c++,offset+=2){
      const x=Math.max(-1,Math.min(1,planes[c][i]));
      d.setInt16(offset,x<0?x*32768:x*32767,true);
    }
    const url=URL.createObjectURL(new Blob([wav],{type:'audio/wav'}));
    try {
      const audio=new Audio(url);audio.preload='auto';
      return {audio,release:()=>URL.revokeObjectURL(url)};
    } catch(e){URL.revokeObjectURL(url);throw e}
  }

  async playMedia(buf,text,alignment=null) {
    if(this.cancelled)return true;
    let media;
    try{media=this.makeMedia(buf)}catch{return false}
    const {audio,release}=media, owner=this.stops||0;
    let started=false,finished=false,timer,frame,finishWait;
    const done=new Promise(r=>{finishWait=r});
    const cleanup=()=>{
      if(finished)return;
      finished=true;clearTimeout(timer);
      if(frame!=null)cancelAnimationFrame(frame);
      audio.onended=audio.onerror=null;
      try{audio.pause();audio.removeAttribute('src');audio.load()}catch{}
      release();
      if(this.mediaStop===cleanup)this.mediaStop=null;
      if(started&&(this.stops||0)===owner){
        motion.end(this.avatar);this.avatar.setTalking(false);this.avatar.setMouth({});
        if(this.avatar.sfx)this.avatar.sfx.on=false;
      }
      finishWait();
    };
    this.mediaStop=cleanup;
    audio.onended=audio.onerror=cleanup;
    try{
      // The play promise resolves only when the browser actually permits
      // playback. Never animate a media clip that is still blocked.
      const ok=await Promise.race([
        Promise.resolve(audio.play()).then(()=>true,()=>false),
        new Promise(r=>{timer=setTimeout(()=>r(false),1800)}),
        done.then(()=>false)
      ]);
      clearTimeout(timer);
      if(!ok||finished||this.cancelled||(this.stops||0)!==owner){
        cleanup();return this.cancelled||(this.stops||0)!==owner;
      }
      started=true;
      this.tFirst=this.tFirst||performance.now();
      this.avatar.setTalking(true);
      const spoken=alignment?.text||text, st=alignment?.st, en=alignment?.en;
      const tl=score(spoken,14,st,en);
      let track=null;
      if(!alignment&&/[a-z]/i.test(text)&&!/[^\x00-\x7F]/.test(text.replace(/[’“”–—…]/g,''))){
        try{track=audioTrack(buf,text)}catch{}
      }
      motion.begin(this.avatar,spoken,buf.duration,buf,st);
      this.played({dur:buf.duration,...(st?{chars:spoken,st}:{})});
      const tick=()=>{
        if(finished)return;
        if(this.cancelled||(this.stops||0)!==owner||audio.ended){cleanup();return}
        const t=audio.currentTime;
        motion.time(this.avatar,t);
        this.avatar.setMouth(track?track(t+.03,this.avatar.has):pose(tl.frames,st?t+.025:(t+.025)*tl.total/Math.max(.01,buf.duration),this.avatar.has));
        frame=requestAnimationFrame(tick);
      };
      // Guard against a missing ended event. Cleanup cancels queued audio
      // so an old welcome can never start later over a new conversation.
      timer=setTimeout(cleanup,Math.max(3000,buf.duration*1000+3000));
      tick();await done;return true;
    } catch {
      cleanup();return started||this.cancelled||(this.stops||0)!==owner;
    }
  }

  async automaticBuffer(buf,text,alignment=null) {
    const owner=this.stops||0;
    if(this.cancelled)return true;
    if(await this.resumeForPlayback())return this.cancelled||(this.stops||0)!==owner;
    if(this.cancelled||(this.stops||0)!==owner)return true;
    if(await this.playMedia(buf,text,alignment))return true;
    if(this.cancelled||(this.stops||0)!==owner)return true;
    // The browser may have allowed Web Audio during the media attempt.
    if(this.ctx?.state==='running')return false;
    // Explicit browser blocking cannot be overridden by site code.
    await this.mouthOnly(text);
    return true;
  }

  // Text timeline animation; plays alongside device speech, or silently when muted.
  animate(text, rateMul, ctl) {
    const tl = score(text, 14 * rateMul);
    let start = performance.now();
    motion.begin(this.avatar,text,tl.total);
    this.played({ dur: tl.total });
    ctl.sync = (charIndex) => { const f = tl.frames.find(f => f.i >= charIndex); if (f) start = performance.now() - f.t * 1000; };
    return new Promise(res => {
      const step = () => {
        if (this.cancelled) return res();
        const el = (performance.now() - start) / 1000;
        motion.time(this.avatar,el);
        if (ctl.ended || el > tl.total) {
          this.avatar.setMouth({});
          if (ctl.waitEnd && !ctl.ended) return requestAnimationFrame(step);
          return res();
        }
        this.avatar.setMouth(pose(tl.frames, el + .025, this.avatar.has));
        requestAnimationFrame(step);
      };
      step();
    });
  }

  async speakDevice(text,automatic=false,e=null) {
    const prosody = e ? X.device(e) : { text, rate: 1, pitch: 1, volume: 1 };
    text = prosody.text;
    if(!automatic)this.avatar.setTalking(true);
    const ctl = {};
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    const canSpeak = !this.muted && this.synth;
    if (canSpeak) {
      const u = new SpeechSynthesisUtterance(text);
      const v = this.voices().find(v => v.voiceURI === this.cfg.voiceURI) || this.pickDefault();
      if (v) u.voice = v;
      u.rate = Math.max(0.5, Math.min(2, this.cfg.rate * prosody.rate)); u.pitch = Math.max(0, Math.min(2, this.cfg.pitch * prosody.pitch)); u.volume = prosody.volume;
      ctl.waitEnd = true;
      const done = new Promise(r => { u.onend = u.onerror = () => { ctl.ended = true; r(); }; });
      u.onboundary = e => ctl.sync && ctl.sync(e.charIndex);
      let startTimer, didStart=false;
      const started = new Promise(r => { u.onstart = ()=>{didStart=true;r()};startTimer=setTimeout(r,1200); });
      this.synth.speak(u);
      if(automatic)await Promise.race([started,done]);else await started;
      clearTimeout(startTimer);
      if(this.cancelled)return;
      if(automatic&&!didStart){
        // A blocked or stalled utterance must not begin later on a tap.
        try{this.synth.cancel()}catch{}
        return this.mouthOnly(text);
      }
      if(automatic)this.avatar.setTalking(true);
      // Safety: if the engine never fires onend, don't hang
      const guard = new Promise(r => setTimeout(() => { ctl.ended = true; r(); }, 2000 + text.length * 140));
      await Promise.all([this.animate(text, this.cfg.rate * prosody.rate, ctl), Promise.race([done, guard])]);
    } else {
      if(automatic)this.avatar.setTalking(true);
      await this.animate(text, 1, ctl);
    }
    motion.end(this.avatar); this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }

  // No sound: the mouth follows the words at a natural speaking pace.
  async mouthOnly(text) {
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    this.avatar.setTalking(true);
    await this.animate(text, 1, {});
    motion.end(this.avatar); this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }

  pickDefault() {
    const vs = this.voices().filter(v => /^en/i.test(v.lang));
    return vs.find(v => /female|samantha|google us english|zira|aria|jenny/i.test(v.name)) || vs[0];
  }

  // ElevenLabs with timestamps: we know exactly when every letter is spoken, so the mouth shapes each sound in sync.
  async speakEleven(text, automatic=false) { const r = await this.fetchEleven(text); if (this.cancelled) return; return r.al ? this.playEleven(r.buf, r.al, text, automatic) : this.playAnalysed(r.buf, text, automatic); }
  // V6.4: Eleven v4 Turbo performs audio tags ([laughs], [whispers], [sighs]) with the user's own voice. An account or
  // voice that can't use it falls back to v3, then to Multilingual v2 (plain line, expressive voice settings).
  async fetchEleven(text, e = X.fromText(text, this.tone || 'neutral')) {
    const chain = ['eleven_v4_turbo', 'eleven_v3', 'eleven_multilingual_v2'];
    let res, d = '';
    for (let k = Math.max(0, chain.indexOf(this.cfg.elevenModel)); k < chain.length; k++) {
      const body = X.eleven(e, { model: chain[k], flirty: this.flirty });
      res = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(this.cfg.elevenVoice || 'cgSgspJ2msm6clMCkdW9') + '/with-timestamps', {
        method: 'POST', headers: { 'xi-api-key': this.cfg.elevenKey, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) { this.cfg.elevenModel = chain[k]; break; }
      d = ''; try { const j = await res.json(); d = j.detail?.message || j.detail?.status || JSON.stringify(j.detail || j).slice(0, 140); } catch { }
      if (![400, 403, 404, 422].includes(res.status) || k === chain.length - 1) break;   // bad key, quota, rate limit: same on every model
    }
    if (!res.ok) throw new Error(res.status + (d ? ': ' + d : ''));
    const j = await res.json();
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const bin = Uint8Array.from(atob(j.audio_base64), c => c.charCodeAt(0)).buffer;
    const buf = await new Promise((ok, bad) => this.ctx.decodeAudioData(bin, ok, bad));
    return { buf, al: j.alignment || j.normalized_alignment || null };
  }
  async playEleven(buf, al, text, automatic=false) {
    // audio tags take time in the audio but move no lips and show no caption
    const chars = al.characters, st = al.character_start_times_seconds, en = al.character_end_times_seconds, s = X.silenceTags(chars.join(''));
    if (!st || !en || st.length !== s.length || en.length !== s.length) return this.playAnalysed(buf, text, automatic);
    const plan = score(s, 14, st, en);
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    if(automatic && await this.automaticBuffer(buf,s,{text:s,st,en}))return;
    const src = this.ctx.createBufferSource(); src.buffer = buf; this.src = src; this.tFirst = this.tFirst || performance.now();
    const an = this.ctx.createAnalyser(); an.fftSize = 512; src.connect(an); an.connect(this.ctx.destination);
    const data = new Uint8Array(an.fftSize);
    this.avatar.setTalking(true);
    motion.begin(this.avatar,s,buf.duration,buf,st);
    const t0 = this.ctx.currentTime + 0.05; src.start(t0); setTimeout(() => this.played({ dur: buf.duration, chars: s, st }), 50);
    let env = 0.6;
    await new Promise(done => {
      let ended = false; src.onended = () => { ended = true; try { src.disconnect(); an.disconnect(); } catch {} src.onended = null; if (this.src === src) this.src = null; done(); };
      const step = () => {
        if (ended || this.cancelled || this.src !== src) return done();
        motion.time(this.avatar,this.ctx.currentTime-t0);
        const t = this.ctx.currentTime - t0 + 0.04;               // tiny lead: lips move just before the sound
        // loudness envelope scales how wide she opens (emphasis), smoothed
        an.getByteTimeDomainData(data); let sum = 0; for (let k = 0; k < data.length; k++) { const x = (data[k] - 128) / 128; sum += x * x; }
        this.fx(an);
        const rms = Math.sqrt(sum / data.length); env += (Math.min(1.25, 0.45 + rms * 4) - env) * 0.3;
        this.avatar.setMouth(pose(plan.frames, t, this.avatar.has), Math.min(1.3, env * 1.25));
        requestAnimationFrame(step);
      };
      step();
    });
    motion.end(this.avatar); this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }

  // Deepgram Aura-2. Its REST API blocks browser calls (no CORS), so we use the WebSocket, which accepts the
  // key as a subprotocol. Audio comes back as raw 16-bit PCM chunks; we collect them, then play with audio lip-sync.
  async speakDeepgram(text, automatic=false) { const buf = await this.fetchDeepgram(text); if (this.cancelled) return; return this.playAnalysed(buf, text, automatic); }
  // V6.4: speaking rate follows the line's pacing (English and Spanish Aura-2 voices); refused once -> never again.
  async fetchDeepgram(text, speed = null) {
    if (speed > 0 && !this.cfg.deepgramNoSpeed) {
      try { return await this.fetchDeepgram(text, -speed); }
      catch (e) { if (this.cancelled) throw e; const buf = await this.fetchDeepgram(text); this.cfg.deepgramNoSpeed = true; return buf; }
    }
    const rate = 24000, model = this.cfg.deepgramVoice || 'aura-2-thalia-en', pace = speed < 0 ? '&speed=' + (-speed) : '';
    if (!this.cfg.deepgramKey) throw new Error('no Deepgram key');
    const chunks = await new Promise((ok, bad) => {
      const parts = []; let done = false;
      const ws = new WebSocket(`wss://api.deepgram.com/v1/speak?model=${encodeURIComponent(model)}&encoding=linear16&sample_rate=${rate}${pace}`, ['token', this.cfg.deepgramKey]);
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
    let n = 0; for (const c of chunks) n += c.byteLength >> 1;
    if (!n) throw new Error('no audio returned');
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = this.ctx.createBuffer(1, n, rate), ch = buf.getChannelData(0); let o = 0;
    for (const c of chunks) { const v = new DataView(c); for (let i = 0; i + 1 < c.byteLength; i += 2) ch[o++] = v.getInt16(i, true) / 32768; }
    return buf;
  }

  // Google AI Studio (Gemini TTS). One request returns raw 16-bit PCM as base64; newest model first,
  // falling back to older ones if a model name isn't available on this key.
  async speakGoogle(text, automatic=false) { const buf = await this.fetchGoogle(text); if (this.cancelled) return; return this.playAnalysed(buf, text, automatic); }
  // V6.4: each Gemini model gets the expression in the form it understands (3.8: style annotation + <vocal events>,
  // 3.1: [audio tags], older: the plain line). A model that refuses the expressive request is asked once plainly.
  async fetchGoogle(text, e = X.fromText(text, this.tone || 'neutral')) {
    const key = this.cfg.googleKey; if (!key) throw new Error('no Google AI Studio key');
    const models = [this.cfg.googleModel, 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'].filter((m, i, a) => m && a.indexOf(m) === i);
    let j, lastErr;
    for (const model of models) {
      const g = this.cfg.googlePlain ? { text: X.plain(e) } : X.gemini(e, { model, flirty: this.flirty });
      const ask = part => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [part] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: this.cfg.googleVoice || 'Kore' } } } } }),
      });
      let res = await ask(g.style ? { text: g.text, speech_metadata: { style: g.style } } : { text: g.text });
      if (res.status === 400 && (g.style || g.text !== X.plain(e))) {
        const plainRes = await ask({ text: X.plain(e) });
        if (plainRes.ok) { this.cfg.googlePlain = true; res = plainRes; }
      }
      if (res.ok) { j = await res.json(); this.cfg.googleModel = model; break; }
      let d = ''; try { const e = await res.json(); d = e.error?.message || ''; } catch { }
      lastErr = new Error(res.status + (d ? ': ' + d.slice(0, 140) : ''));
      if (res.status !== 404 && res.status !== 400) throw lastErr;   // bad key / quota: no point trying other models
    }
    if (!j) throw lastErr || new Error('no voice model available');
    const part = (j.candidates?.[0]?.content?.parts || []).find(p => p.inlineData || p.inline_data);
    const inl = part && (part.inlineData || part.inline_data);
    if (!inl?.data) throw new Error('no audio returned');
    const rate = +((inl.mimeType || inl.mime_type || '').match(/rate=(\d+)/)?.[1] || 24000);
    const bin = atob(inl.data), n = bin.length >> 1;
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = this.ctx.createBuffer(1, n, rate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) { let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v > 32767) v -= 65536; ch[i] = v / 32768; }
    return buf;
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

  // V5.9: every voice is fetched and played in two steps, so the next line's audio can be fetched while she is
  // still saying this one (prefetch). One request per line, as before; the gap between lines disappears.
  preKey(text, tone = this.tone, e = null) { const c = this.cfg; return [c.engine, c.elevenVoice, c.openaiVoice, c.deepgramVoice, c.googleVoice, c.fishVoice, tone || '', this.flirty ? 1 : 0, X.signature(e), text].join('|'); }
  // V6.4: every voice gets the line's Expression, translated by its adapter (expression.js).
  async prepareCloud(text, e = X.fromText(text, this.tone || 'neutral')) {
    if (this.cfg.engine === 'deepgram') { const d = X.deepgram(e, { voice: this.cfg.deepgramVoice || 'aura-2-thalia-en' }); return { buf: await this.fetchDeepgram(d.text, d.speed) }; }
    if (this.cfg.engine === 'google') return { buf: await this.fetchGoogle(text, e) };
    if (this.cfg.engine !== 'fish' && this.cfg.engine !== 'openai') return this.fetchEleven(text, e);
    return { buf: await this.decode(await this.fetchCloud(text, e)) };
  }
  // Start fetching a line that comes next. Its delivery (tone, expression) is that line's, not the current one's.
  prefetch(text, tone, e = null) {
    const clean = X.strip(text);
    if (!clean || this.muted || !this.cfg.engine || ['none', 'device'].includes(this.cfg.engine)) return;
    const pre = this.pre ??= new Map(), key = this.preKey(clean, tone, e);
    if (pre.has(key)) return;
    const saved = this.tone; this.tone = tone;              // request builders read the tone synchronously
    let p; try { p = this.prepareCloud(clean, e || X.fromText(clean, tone || 'neutral')); } finally { this.tone = saved; }
    p.catch(() => pre.get(key) === p && pre.delete(key));
    pre.set(key, p);
    while (pre.size > 3) pre.delete(pre.keys().next().value);
  }
  async speakCloud(text,automatic=false,expr=null) {
    const key = this.preKey(text, this.tone, expr), pre = this.pre?.get(key);
    if (pre) this.pre.delete(key);
    let ready;
    try { ready = await (pre || this.prepareCloud(text, expr || undefined)); }
    catch (e) { if (!pre) throw e; ready = await this.prepareCloud(text, expr || undefined); }   // a failed prefetch: ask once more now
    if (this.cancelled) return;
    if (ready.al) return this.playEleven(ready.buf, ready.al, text, automatic);
    return this.playAnalysed(ready.buf, text, automatic);
  }
  async decode(ab) {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    return new Promise((ok, bad) => this.ctx.decodeAudioData(ab, ok, bad));
  }

  // ---- Pre-recorded lines: fixed lines (level up, "Mwah!") are made ahead of time in her own voice and kept on
  // the device, so they play the instant they're needed, perfectly in time with what she's doing.
  clipKey(text) { const c = this.cfg, v = c.engine === 'fish' ? (c.fishVoice || '').trim() : c.engine === 'openai' ? c.openaiVoice : ''; return `vc:${c.engine}:${v}:${text}`; }
  canKeep() { const c = this.cfg; return !this.muted && ((c.engine === 'fish' && !!c.fishKey) || (c.engine === 'openai' && !!c.openaiKey)); }
  // Bound decoded audio RAM; original clips remain saved on the device.
  rememberClip(k, buf) {
    const mem = this.mem || (this.mem = new Map());
    mem.delete(k); mem.set(k, buf);
    let bytes = 0; for (const b of mem.values()) bytes += b.length * b.numberOfChannels * 4;
    while (mem.size > 1 && (bytes > 8 * 1024 * 1024 || mem.size > 24)) {
      const key = mem.keys().next().value, b = mem.get(key); bytes -= b.length * b.numberOfChannels * 4; mem.delete(key);
    }
    if (bytes > 8 * 1024 * 1024) mem.delete(k);
  }
  async kept(text) {
    if (!this.canKeep()) return null;
    const k = this.clipKey(text); this.mem = this.mem || new Map();
    if (this.mem.has(k)) { const buf = this.mem.get(k); this.mem.delete(k); this.mem.set(k, buf); return buf; }
    const ab = await this.store?.get(k).catch(() => null); if (!ab) return null;
    const buf = await this.decode(ab.slice(0)).catch(() => null); if (buf) this.rememberClip(k, buf); return buf;
  }
  // Play a short sound right now, outside the speaking queue (the "mwah" landing exactly on the kiss). Starts at the
  // first audible moment of the clip, so no silence at the front delays it.
  playNow(buf) {
    if (!buf || !this.ctx) return;
    this.ctx.resume?.();
    if (buf._lead == null) { const d = buf.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < 0.02) i++; buf._lead = Math.max(0, i / buf.sampleRate - 0.015); }
    const src = this.ctx.createBufferSource(); src.buffer = buf; src.connect(this.ctx.destination); src.onended = () => { src.disconnect(); src.onended = null; }; src.start(0, buf._lead);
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
    src.connect(f); f.connect(c.destination); src.onended = () => { src.disconnect(); f.disconnect(); src.onended = null; }; src.start(t);
  }
  async prerecord(text) {
    if (!this.canKeep()) return false;
    if (await this.kept(text)) return true;
    const k = this.clipKey(text), ab = await this.fetchCloud(text);
    await this.store?.put(k, ab.slice(0)).catch(() => { });
    const buf = await this.decode(ab); this.rememberClip(k, buf); return true;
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

  async fetchCloud(text, e = null) {
    let res;
    const line = e || (this.tone != null ? X.fromText(text, this.tone) : null);
    if (this.cfg.engine === 'fish') {
      // V6.4: Fish S2 performs free-form [cues] anywhere in the line (feeling, whispering, [laughing], [sigh], [pause]).
      const styled = line ? X.fish(line, { flirty: this.flirty }) : null;
      if (line) text = X.plain(line);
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
        // V6.4: how she says it goes in "instructions" (feeling, whisper, laugh, sigh, pace, stressed word); never spoken.
        body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: this.cfg.openaiVoice || 'nova', response_format: 'mp3', ...(line ? X.openai(line, { flirty: this.flirty }) : { input: text }) }),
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
  async playAnalysed(buf, text = '', automatic=false) {
    if (this.gate) { const g = this.gate; this.gate = null; await g; }
    if (this.cancelled) return;
    if(automatic && await this.automaticBuffer(buf,text))return;
    const src = this.ctx.createBufferSource(); src.buffer = buf; this.src = src; this.tFirst = this.tFirst || performance.now();
    const an = this.ctx.createAnalyser(); an.fftSize = 1024;
    src.connect(an); an.connect(this.ctx.destination);
    const data = new Uint8Array(an.frequencyBinCount);
    const hz = this.ctx.sampleRate / an.fftSize;
    this.avatar.setTalking(true);
    const track = /[a-z]/i.test(text) && !/[^\x00-\x7F]/.test(text.replace(/[’“”–—…]/g, "")) ? audioTrack(buf, text) : null;
    motion.begin(this.avatar,text,buf.duration,buf);
    const start = this.ctx.currentTime;
    src.start(); this.played({ dur: buf.duration });
    await new Promise(res => {
      let ended = false; src.onended = () => { ended = true; try { src.disconnect(); an.disconnect(); } catch {} src.onended = null; if (this.src === src) this.src = null; res(); };
      const step = () => {
        if (this.cancelled) return res();
        if (ended || this.src !== src) return res();
        this.fx(an);
        motion.time(this.avatar,this.ctx.currentTime-start);
        if (track) {
          this.avatar.setMouth(track(this.ctx.currentTime - start + .03, this.avatar.has));
          return requestAnimationFrame(step);
        }
        an.getByteFrequencyData(data);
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
    motion.end(this.avatar); this.avatar.setTalking(false); this.avatar.setMouth({}); if (this.avatar.sfx) this.avatar.sfx.on = false;
  }
}
