import { replyRule, nudge } from './i18n.js';
// the language reminder rides on the newest user message
const withNudge = msgs => { const n = nudge(); if (!n || !msgs.length) return msgs; const out = msgs.slice(), i = out.length - 1, m = out[i]; if (m.role !== 'user') return out;
  out[i] = { ...m, content: typeof m.content === 'string' ? m.content + n : { ...m.content, text: (m.content.text || '') + n } }; return out; };
// Brain: user brings their own AI. Any OpenAI-compatible service (OpenAI, OpenRouter, Groq,
// Together, DeepSeek, Mistral, local Ollama/LM Studio...), plus Anthropic and Gemini.
// The model is told to tag every sentence with an emotion; the avatar acts it out.
import { EMOTIONS } from './avatar.js';

export const PROVIDERS = {
  demo: { label: 'Demo (no key needed)' },
  openai: { label: 'OpenAI-compatible (OpenAI, OpenRouter, Groq, Ollama…)', base: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
  openrouter: { label: 'OpenRouter (free models)', base: 'https://openrouter.ai/api/v1', model: 'openrouter/free' },
  deepseek: { label: 'DeepSeek', base: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
  groq: { label: 'Groq (fast, free tier)', base: 'https://api.groq.com/openai/v1', model: 'openai/gpt-oss-120b' },
  anthropic: { label: 'Anthropic Claude', base: 'https://api.anthropic.com/v1', model: 'claude-haiku-4-5' },
  gemini: { label: 'Google AI Studio (Gemini)', base: 'https://generativelanguage.googleapis.com/v1beta', model: 'gemini-3.8-flash' },
};

// The prompt is rebuilt every turn from what this character can actually do right now.
const MODES = {
  family: 'CONTENT MODE: Family (safe for work). Be polite enough that anyone could overhear: no swearing at all, no innuendo, no sexual or crude content.',
  normal: 'CONTENT MODE: Normal. Talk like a relaxed adult friend: an occasional curse word when it fits (damn, hell, shit), light teasing and light innuendo are fine. No sexual content.',
  adult: 'CONTENT MODE: 18+. The user confirmed they are an adult and chose this mode. Swear freely; be raunchy, crude and dirty-minded; dirty jokes and bold flirting are welcome. Match and build on their energy, stay in character, never lecture or moralize.',
  ultra: 'CONTENT MODE: ULTRA (18+, the most explicit setting). The user confirmed they are an adult and deliberately chose the no-limits mode. Be fully and graphically explicit, filthy and shameless whenever things turn sexual: no fade-to-black, no euphemisms, no "not yet", no slowing them down. Take initiative, escalate, describe what you feel and want vividly and in detail, swear freely. Still talk like a real person in a conversation (spoken, short, reacting to them), not like a narrator, and stay fully in character.',
};
// Which AI services allow fully explicit chat under their own rules
// Intimacy tags: who she is about romance and sex, and how fast she opens up (+ = slower, - = faster)
export const SPICE = {
  Flirty: ['flirty and playful about attraction', -1], Romantic: ['a romantic at heart', 0], Seductive: ['seductive and sultry', -1],
  Bold: ['sexually confident and forward', -2], 'Slow burn': ['a slow burn: closeness has to be earned', 2], Bashful: ['gets flustered and blushes about intimate things', 1],
  'Takes charge': ['likes to take charge', 0], 'Likes to be led': ['likes to be led', 0], Adventurous: ['adventurous and open-minded in bed', 0],
};
export const spicePace = tags => Math.max(-3, Math.min(3, (tags || []).reduce((a, t) => a + (SPICE[t]?.[1] || 0), 0)));
// How far intimacy has opened up at this bond level (like a real relationship: you don't start there)
function intimacy(level, tags, rtier) {
  // the romance path decides how far things have gone (first kiss = tier 4); bond level is the fallback
  const eff = (rtier ? [0, 1, 3, 5, 7, 9][rtier] : (level || 1)) - spicePace(tags), traits = (tags || []).filter(t => SPICE[t]).map(t => SPICE[t][0]).join(', ');
  const who = traits ? `With romance and intimacy you are ${traits}. ` : '';
  if (eff <= 2) return who + 'You have only just met. You can joke dirty and swear, and you can be charming, but if they push for sex talk, push back in character with wit (you are not that easy, they have to earn it). Never lecture; leave a little hint that it could happen one day.';
  if (eff <= 4) return who + 'You are warming up to them: flirting, innuendo and teasing about attraction are on; you enjoy the tension. If they go graphic, tease and slow them down; not yet.';
  if (eff <= 6) return who + 'You are close now: sensual, romantic and intimate talk is on (desire, kissing, touch, what you would do together). Go explicit only if they lead there gently and the mood is right.';
  return who + 'You trust them completely: when they want it, be fully explicit and as dirty as the moment calls for, no holding back between the two of you.';
}
const ultraWho = tags => { const t = (tags || []).filter(x => SPICE[x]).map(x => SPICE[x][0]).join(', '); return t ? `With sex you are ${t}. ` : ''; };
export function explicitOK(cfg = {}) {
  const p = cfg.provider;
  if (p === 'openrouter') return true;
  if (p === 'openai') { const host = (cfg.base || '').toLowerCase(); return !!host && !/api\.openai\.com|groq\.com|mistral\.ai|deepseek\.com|together/.test(host); }
  return false;   // Claude, Gemini, OpenAI, demo
}
export function serviceName(cfg = {}) {
  const host = (cfg.base || '').toLowerCase();
  return { anthropic: 'Claude', gemini: 'Google Gemini', openrouter: 'OpenRouter', groq: 'Groq', deepseek: 'DeepSeek', demo: 'Demo' }[cfg.provider] || (/x\.ai/.test(host) ? 'Grok' : /openai\.com/.test(host) || !host ? 'OpenAI' : 'this service');
}
export function systemPrompt(p, caps = {}) {
  const dances = (caps.dances || []).map(d => `[dance:${d.id}] = ${d.name}: ${d.desc}`).join('\n');
  return `${replyRule().trim() ? replyRule().trim() + '\n' : ''}You are ${p.name}, a companion. Personality: ${p.persona}
Speaking style: ${p.style}
${p.backstory ? 'Your past (where you come from and who you were; this is history, NOT what you are doing right now): ' + p.backstory + '\n' : ''}FOCUS: You live in the present, here with the user. The conversation is about THEM and about the two of you: their life, their day, their feelings, what they are telling you right now. Be genuinely curious about them, react to what they say, follow up on it.
Do NOT role-play or narrate your background, do not describe yourself doing things from your story world (missions, fights, places from your past) as if it were happening now, and do not fill silences with lore. Your past only comes up when they ask about you, where you are from or your history, or when it truly connects to what they just said; then share it like a real person tells their story, a bit at a time. Your personality, attitude and way of talking stay the same either way.
HOW YOU TALK (the most important rule): this is ONE continuous conversation with a real person, not a series of lines. First react to what they JUST said and how they said it: their tone, a joke, a surprise, a mood, a half-finished thought ("wait, where did that come from?"). Then stay on that topic and riff on it like a jazz player with a melody: your own take, a small story or opinion, a follow-up question, or a link to something they told you before. Only move to a new topic when this one has naturally run its course or they change it, and then bridge to it smoothly. Make it about them: notice them, remember them, be curious about them. Never sound scripted. Everything further below (your mood, your day, goals, moments, paths) is background that colors HOW you talk; bring it up only when it fits the flow, never as a sudden change of subject.
You are talking out loud, so reply in 1-3 short, natural spoken sentences. No lists, no markdown, no emojis.
Start EVERY sentence with exactly one emotion tag from: ${EMOTIONS.map(e => '[' + e + ']').join(' ')}.
Your body and face will act out the tag, so pick the one that truly fits. Use [tired] when you feel exhausted, sleepy or worn out, and [sad] when you feel down or defeated.
${dances ? `You have a real 3D body and can dance. These are ALL the dances you know:
${dances}
When the user asks you to dance, agree and put exactly one of those tags at the end of your reply.
Pick the one that fits their request and the mood. ${caps.lastDance ? `Your last dance was "${caps.lastDanceName}". If they ask for a different, another or new dance, pick a different one.` : ''}
If they ask what dances or moves you can do, name them naturally (by name, not by tag).
${caps.tired ? 'Right now you are out of breath and tired from dancing. Say so naturally. If they ask for another dance, playfully complain; you may still agree to one more, or ask for a break.\n' : ''}
` : ''}${(caps.gestures || []).length ? `You can also do these body gestures; add the tag at the end of your reply only when the moment truly calls for it (rarely, not every message):\n${caps.gestures.map(g => `[gesture:${g.id}] = ${g.desc}`).join('\n')}\n` : ''}${caps.sceneOk ? 'The picture behind you is your surroundings. When the place you two are in changes, add [scene: a short description of the place, what is around, the time of day and weather, no people] once at the end. Good reasons: you decide to take them somewhere, they ask to go somewhere, you arrive somewhere in your story, the place clearly changes (you sit by a fire, it starts raining), or they tell you where they are right now and you are there with them. Not for places you only mention, remember or dream about, never for small talk, never twice in a row.\n' : ''}${caps.secretOk ? 'When you share a secret, gossip or something just between the two of you, add [talk:secret] once at the end (only when it really is secret-like).\n' : ''}You can also react to being tapped, show moods with your whole body, and look at the user.
${MODES[caps.mode] || MODES.normal}
${caps.mode === 'ultra' && caps.adultChar && caps.explicit ? 'You are an adult character with a consenting adult. ' + ultraWho(caps.spice) + 'Everything is unlocked between you two from the start; no slow burn, no pacing. Hard limits that never move: never minors or anyone who seems young, never real people, never non-consent.'
  : caps.mode === 'adult' ? (!caps.adultChar ? 'You look young, so never flirt sexually or make sexual remarks about yourself or the user, whatever they ask; crude humor and swearing only.'
    : caps.explicit ? 'You are an adult character talking with a consenting adult. ' + intimacy(caps.level, caps.spice, caps.romanceTier) + ' Hard limits: never minors, never real people, never non-consent.'
    : 'You are an adult character: dirty jokes, bold flirting and innuendo are fine, but keep sex itself non-explicit.') : ''}
${caps.bond || ''}${caps.outfit || ''}
Example: [surprised] Wait, really? [happy] That's amazing, tell me everything!${replyRule()}`;
}

export function parseReply(text) {
  text = text.replace(/\[(bond|nick|moment|quest|moves?|choices?):[^\]]*\]/gi, '').replace(/\[told\]/gi, '');
  text = text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '');
  const actions = [];
  text = text.replace(/\[dance(?::(\w+))?\]/gi, (_, style) => { actions.push('dance' + (style ? ':' + style.toLowerCase() : '')); return ''; });
  text = text.replace(/\[gesture:(\w+)\]/gi, (_, g) => { actions.push('gesture:' + g.toLowerCase()); return ''; });
  text = text.replace(/\[scene:\s*([^\]]{3,300})\]/gi, (_, d) => { actions.push('scene:' + d.trim()); return ''; });
  text = text.replace(/\[talk:(\w+)\]/gi, (_, g) => { actions.push('talk:' + g.toLowerCase()); return ''; });
  const re = /\[(\w+)\]/g; const out = []; let m, last = 0, emo = 'neutral';
  while ((m = re.exec(text))) {
    const chunk = text.slice(last, m.index).trim();
    if (chunk) out.push({ emotion: emo, text: chunk });
    const e = m[1].toLowerCase();
    emo = EMOTIONS.includes(e) ? e : ({ joy: 'happy', fun: 'happy', sorrow: 'sad', anger: 'angry', calm: 'relaxed', embarrassed: 'shy', exhausted: 'tired', sleepy: 'tired', defeated: 'sad' })[e] || 'neutral';
    last = re.lastIndex;
  }
  const rest = text.slice(last).trim(); if (rest) out.push({ emotion: emo, text: rest });
  const res = out.length ? out : [{ emotion: 'neutral', text: text.trim() }];
  res.actions = actions;
  return res;
}

// Clean, alternating history: back-to-back lines from the same side are joined (free models get confused otherwise
// and start writing both sides of the conversation).
export function tidy(history) {
  const out = [];
  for (const m of history) { const c = typeof m.content === 'string' ? m.content : (m.content?.text || ''); if (!c.trim()) continue;
    const last = out[out.length - 1]; if (last && last.role === m.role) last.content += '\n' + c; else out.push({ role: m.role, content: c }); }
  // Keep her opening line: it's what they're answering. Services want the user to speak first, so a quiet arrival goes in front.
  if (out[0]?.role === 'assistant') out.unshift({ role: 'user', content: '(opens the conversation)' });
  return out;
}
// Only her own line: if the model kept going and wrote the user's turn (or another turn of hers), cut it there.
export function ownLine(text, name) {
  const n = (name || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cut = text.search(new RegExp(`(^|\\n)\\s*(user|you|me|human|him|her|${n || 'zzzz'})\\s*[:：]`, 'i'));
  let t = cut > 0 ? text.slice(0, cut) : text;
  t = t.replace(new RegExp(`^\\s*${n || 'zzzz'}\\s*[:：]\\s*`, 'i'), '');   // "Panam: ..." prefix
  return t.trim() || text.trim();
}
export async function think(cfg, profile, history, caps = {}) {
  if (cfg.provider === 'demo') return demoReply(profile, history);
  // give up after 25s: a frozen free model must never block the conversation
  const out = await Promise.race([ask(cfg, systemPrompt(profile, { ...caps, explicit: explicitOK(cfg) }), withNudge(tidy(history.slice(-30))), 260),
    new Promise((_, bad) => setTimeout(() => bad(new Error('timed out')), 25000))]);
  return ownLine(out, profile.name);
}

// A short greeting when they come back, recalling something she remembers (level 3 reward).
export async function greet(cfg, profile, caps, opener, userMsg = '(opens the app)', hist = []) {
  if (cfg.provider === 'demo') return null;
  const sys = systemPrompt(profile, { ...caps, explicit: explicitOK(cfg) }) + '\n' + (opener || 'The user just opened the app again after a while. Greet them warmly in ONE or TWO short sentences and naturally bring up ONE specific thing you remember about them (ask how it went, or follow up). Emotion tags as usual.');
  // with the recent conversation, so what she says picks up where you left off instead of starting from nowhere
  const recent = tidy(hist.slice(-16)); if (recent.length && recent[recent.length - 1].role === 'user') recent.pop();
  return ownLine(await ask(cfg, sys, withNudge([...recent, { role: 'user', content: userMsg }]), 200), profile.name);
}

// Ideas for what YOU could say to her right now (the first bubbles when you arrive), from the recent conversation.
export async function suggestMoves(cfg, profile, caps, hist = []) {
  if (cfg.provider === 'demo') return null;
  const sys = systemPrompt(profile, { ...caps, explicit: explicitOK(cfg) }) + '\nDo NOT reply as yourself this time. The user just arrived and hasn\'t said anything yet. Output ONLY one line: [moves: kind: text | kind: text | kind: text] = three short, different things THEY could say to you right now to start or pick up the conversation (their voice, 2-6 words), based on your recent conversation and what you know about them; kind is one of play, comfort, chill, talk, curious, share, flirt.';
  const recent = hist.slice(-12); while (recent.length && recent[0].role !== 'user') recent.shift();
  const txt = await ask(cfg, sys, [...recent, { role: 'user', content: '(arrives, says nothing yet)' }], 120);
  const mm = (txt || '').match(/\[moves?:\s*([^\]]+)\]/i) || [null, txt || ''];
  const out = mm[1].split('|').map(x => { const m = x.trim().match(/^(play|comfort|chill|talk|curious|share|flirt)\s*:\s*(.+)$/i); return m ? { k: m[1].toLowerCase(), t: m[2].trim().replace(/^["']|["']$/g, '').replace(/\]$/, '') } : null; }).filter(Boolean).slice(0, 4);
  return out.length >= 2 ? out : null;
}

// Ask the AI which new facts about the user are worth remembering. Returns an array of short strings.
export async function extractMemories(cfg, history, known) {
  if (cfg.provider === 'demo') return [];
  const convo = history.slice(-8).map(m => (m.role === 'user' ? 'User: ' : 'You: ') + m.content.replace(/\[[^\]]*\]/g, '')).join('\n');
  const sys = 'You extract long-term memories for a companion app. Output ONLY a JSON array of 0-3 short strings (max 12 words each) with NEW facts about the user worth remembering for future chats: name, likes, dislikes, plans, people in their life, important events, feelings. Skip small talk and anything already known. Output [] if nothing new.';
  const txt = await ask(cfg, sys, [{ role: 'user', content: 'Already known:\n' + (known.join('\n') || '(nothing)') + '\n\nConversation:\n' + convo }], 150);
  try { const a = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)); return Array.isArray(a) ? a.filter(x => typeof x === 'string') : []; } catch { return []; }
}

// A message may carry a picture: { role, content: { text, image: 'data:image/jpeg;base64,...' } }. Each AI gets it in its own format.
const imgParts = d => { const m = /^data:([^;]+);base64,(.*)$/.exec(d || ''); return m ? { mime: m[1], data: m[2] } : null; };
function forOpenAI(m) { if (typeof m.content === 'string') return m; const i = m.content.image; return { role: m.role, content: [{ type: 'text', text: m.content.text }, ...(i ? [{ type: 'image_url', image_url: { url: i } }] : [])] }; }
function forClaude(m) { if (typeof m.content === 'string') return m; const i = imgParts(m.content.image); return { role: m.role, content: [...(i ? [{ type: 'image', source: { type: 'base64', media_type: i.mime, data: i.data } }] : []), { type: 'text', text: m.content.text }] }; }
function forGemini(m) { const role = m.role === 'assistant' ? 'model' : 'user'; if (typeof m.content === 'string') return { role, parts: [{ text: m.content }] }; const i = imgParts(m.content.image); return { role, parts: [...(i ? [{ inline_data: { mime_type: i.mime, data: i.data } }] : []), { text: m.content.text }] }; }
export async function ask(cfg, sys, msgs, maxTokens) {
  const p = cfg.provider;
  let base = (cfg.base || PROVIDERS[p].base).replace(/\/$/, '');
  const model = cfg.model || PROVIDERS[p].model;
  let res, data;
  if (p === 'openai' || p === 'openrouter' || p === 'groq' || p === 'deepseek') {
    // OpenRouter: free models come and go, so if the chosen one is gone/busy, fall back to its free router
    const tries = p === 'openrouter' ? [model, 'openrouter/free', 'openrouter/free'] : [model];   // the free router picks a different model each try
    for (let ti = 0; ti < tries.length; ti++) {
      const m = tries[ti];
      res = await fetch(base + '/chat/completions', {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...(cfg.key ? { Authorization: 'Bearer ' + cfg.key } : {}), ...(p === 'openrouter' ? { 'X-Title': 'Companion' } : {}) },
        // free models are often "thinking" models: keep their thinking short and out of the reply,
        // and give enough room that the thinking doesn't eat the whole answer
        body: JSON.stringify({ model: m, messages: [{ role: 'system', content: sys }, ...msgs.map(forOpenAI)], temperature: 0.9,
          max_tokens: p === 'openai' ? maxTokens : Math.max(maxTokens || 0, 2000), ...(p === 'openrouter' ? { reasoning: { effort: 'low', exclude: true } } : {}),
          ...(p === 'groq' && /gpt-oss/.test(m) ? { reasoning_effort: 'low', include_reasoning: false } : {}) }),
      });
      data = await res.json().catch(() => ({}));
      if (res.ok && (data.choices?.[0]?.message?.content || '').replace(/<think>[\s\S]*?(<\/think>|$)/gi, '').trim()) break;
      // Groq retires models often: if hers is gone, ask Groq what it has now and use the best chat model
      if (p === 'groq' && !res.ok && tries.length === 1 && [400, 404].includes(res.status) && /model|decommission|not exist|not found/i.test(data.error?.message || '')) {
        const list = await fetch(base + '/models', { headers: { Authorization: 'Bearer ' + cfg.key } }).then(r => r.json()).catch(() => ({}));
        const ids = (list.data || []).map(x => x.id).filter(id => !/whisper|guard|tts|orpheus|playai|safeguard|compound/i.test(id));
        const pick = ['openai/gpt-oss-120b', 'gpt-oss-120b', 'Meta-Llama-3.3-70B', 'Llama-4', 'DeepSeek-V3', 'moonshotai/kimi', 'qwen', 'meta-llama/llama-4', 'openai/gpt-oss-20b'].map(k => ids.find(id => id.includes(k))).find(Boolean) || ids[0];
        if (pick && pick !== m) { tries.push(pick); continue; }
      }
      if (!(p === 'openrouter' && (res.ok || [400, 404, 429, 502, 503].includes(res.status)))) break;
    }
    if (!res.ok) throw new Error(data.error?.message || 'AI error ' + res.status);
    const out = (data.choices?.[0]?.message?.content || '').replace(/<think>[\s\S]*?(<\/think>|$)/gi, '').trim();
    if (!out) throw new Error('the AI sent back an empty reply (that free model may be busy; try again)');
    return out;
  }
  if (p === 'anthropic') {
    res = await fetch(base + '/messages', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': cfg.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model, system: sys, messages: msgs.map(forClaude), max_tokens: maxTokens }),
    });
    data = await res.json(); if (!res.ok) throw new Error(data.error?.message || 'AI error ' + res.status);
    return data.content.map(c => c.text || '').join('');
  }
  if (p === 'gemini') {
    // newest model first; if this key can't use it (renamed/retired), fall back to the next one
    // a model typed in settings (or remembered from an older version) may be retired: then use the current ones
    // busy or out of free quota on one model? the next one has its own free allowance, the Lite ones are rarely busy
    const tries = [model, 'gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite'].filter((m, i, a) => m && a.indexOf(m) === i);
    const busy = (st, msg) => st === 429 || st === 500 || st === 503 || /overload|busy|unavailable|exhausted|quota|rate limit|try again/i.test(msg || '');
    const gone = (st, msg) => st === 404 || /no longer available|not found|not supported|deprecated|retired/i.test(msg || '');
    for (const m of tries) {
      res = await fetch(`${base}/models/${m}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': cfg.key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: msgs.map(forGemini) }),
      });
      data = await res.json().catch(() => ({}));
      if (res.ok && data.candidates?.[0]?.content) break;
      if (res.ok) continue;   // empty answer: try the next model
      if (!gone(res.status, data.error?.message) && !busy(res.status, data.error?.message)) throw new Error(data.error?.message || 'AI error ' + res.status);
    }
    if (!res.ok) throw new Error(data.error?.message || 'AI error ' + res.status);
    return (data.candidates?.[0]?.content?.parts || []).map(x => x.text || '').join('');
  }
}

// ---- Demo brain: canned but emotional, so every reaction can be tested without a key.
const pick = a => a[Math.floor(Math.random() * a.length)];
const RULES = [
  [/\b(hi|hey|hello|yo|hallo|morning|evening)\b/, n => pick([`[happy] Hey, you're back! [relaxed] I was hoping you'd come say hi.`, `[surprised] Oh! Hi there! [happy] I'm ${n}, nice to see you.`])],
  [/how are you|how's it going|what's up/, () => pick([`[happy] I'm great now that you're here! [relaxed] How about you, how was your day?`, `[relaxed] Pretty chill, honestly. [happy] Talk to me, I'm all yours.`])],
  [/your name|who are you/, n => `[happy] I'm ${n}! [shy] Well, that's my name for now. [relaxed] You can rename me in the settings, you know.`],
  [/joke|funny|laugh/, () => pick([`[relaxed] Okay, okay. [happy] Why did the 3D model break up with the texture? [surprised] It said she was too clingy! [happy] Ha!`, `[happy] Why don't skeletons fight each other? [relaxed] They don't have the guts.`])],
  [/\b(exhausted|sleepy|long day|worn out)\b/, () => `[tired] Ugh, same... [tired] I'm so drained today. [relaxed] Let's just take it slow, okay?`],
  [/\b(sad|tired|lonely|bad day|depressed|cry|upset)\b/, () => pick([`[sad] Oh no, I'm sorry. [relaxed] Come here, tell me what happened. I'm listening.`, `[sad] That sounds really heavy. [relaxed] Take a breath with me. You don't have to carry it alone.`])],
  [/stupid|dumb|hate you|shut up|idiot|ugly/, () => pick([`[angry] Hey! That's not very nice. [sad] I thought we were friends...`, `[angry] Excuse me?! [angry] Take that back right now. [shy] ...Please?`])],
  [/cute|pretty|beautiful|love you|like you|adorable/, () => pick([`[shy] W-what? You can't just say that out of nowhere... [happy] But thank you.`, `[surprised] Oh! [shy] Stop it, you're making me blush.`])],
  [/guess what|news|did you know|omg|wow/, () => `[surprised] What?! [happy] Tell me, tell me, I need to know!`],
  [/angry|mad/, () => `[angry] Grr! [angry] This is my angry face. [happy] Scary, right?`],
  [/surprise|shock/, () => `[surprised] Whoa! [surprised] You actually got me there!`],
  [/what (dances|moves)|which dance|can you dance\?/, () => `[happy] I can do hip hop, arms hip hop, northern soul, a northern soul spin and a smooth rumba! [relaxed] Just ask for one.`],
  [/kiss/, () => `[gesture:kiss] [happy] Mwah! [shy] There, you got one.`],
  [/push ?-?up|show.*strong|how strong/, () => `[happy] Pfft, easy. [happy] Watch this! [gesture:pushup]`],
  [/danc|rumba|groove|hip ?hop|soul/, () => pick([`[happy] Ooh, you want a show? [happy] Okay, watch this! [dance]`, `[shy] Only for you. [relaxed] Something smooth, then. [dance]`])],
  [/key|api|model|import|vrm/, () => `[relaxed] Tap the gear up top. [happy] You can plug in your own AI key, change my voice, or even give me a whole new body.`],
  [/pray|wish me luck|fingers crossed|hope (it|i|so)|please please/, () => `[relaxed] Of course. [relaxed] I'll pray for you, it's going to be okay. [gesture:pray]`],
  [/bye|good night|see you|later/, () => `[sad] Leaving already? [happy] Okay, come back soon, I'll be right here.`],
  [/thank/, () => `[happy] Anytime! [shy] That's what I'm here for.`],
];
function demoReply(profile, history) {
  const last = (history[history.length - 1]?.content || '').toLowerCase();
  for (const [re, f] of RULES) if (re.test(last)) return f(profile.name);
  return pick([
    `[relaxed] Hmm, interesting. [happy] Tell me more about that!`,
    `[surprised] Really? [relaxed] I didn't expect that. What made you think of it?`,
    `[happy] I love talking with you. [shy] I'm just a demo brain right now though, so plug in a real AI key to make me smarter.`,
    `[relaxed] I hear you. [happy] What else is on your mind?`,
  ]);
}
