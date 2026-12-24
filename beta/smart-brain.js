import {carry} from './expression.js?v=640';
// Do retrieval and history compression on this device. No separate model,
// embeddings service, new credentials or changes to the saved transcript.
// Derive the active thread locally, from the actual transcript. No classifier API.
const stop=new Set('a an the and with what that this from about remember tell your you for are was have how can please know und ich das die der den ein ist wie mir du von i me my mine we our ours they them their he she her his it its is am be been being to in on of at by as or so if but not no yes do does did done just really very more some something thing things today now then there here good great nice okay yeah right like love enjoy want think feel say said user companion also would could should will going got get let lets make much many one two most all again still too well maybe hello hey hi thanks thank why when who where which because had has were been im ich bin mich mein meine wir uns sie ihr mit auf für ein eine einer einem einen nicht auch noch mal schon ja nein doch aber oder was wer wann wo dann jetzt sehr gut danke hallo haben hat sind sein war waren geht mag finde'.split(' '));
const raw=m=>typeof m?.content==='string'?m.content:m?.content?.text||'';
const clean=s=>String(s||'').replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim();
const excerpt=(s,n)=>{const t=clean(s);return t.length<=n?t:t.slice(0,n-1).replace(/\s+\S*$/,'')+'…'};
const shift=/\b(?:change (?:the )?topic|new topic|different topic|another subject|switch topics?|forget (?:that|it)|moving on|let.s talk about|on another note|unrelated question|anderes thema|thema wechseln|reden wir über)\b/iu;
const closure=/^(?:\s*(?:good\s*bye|bye|good\s*night|see you(?: later)?|talk (?:to you )?later|that.s all|stop (?:talking|asking)|leave me alone|i need (?:some )?(?:space|quiet)|not now|tschüss|gute nacht|bis später|lass mich in ruhe)\b)/iu;
const ack=/^(?:yes|yeah|yep|no|nah|okay|ok|sure|right|exactly|absolutely|maybe|really|why|how so|go on|tell me more|what do you mean|and then|then what|i do|i did|it was|so do i|same|ja|nein|genau|okay|klar|warum|erzähl weiter|wie meinst du das)[.!?…\s]*$/iu;
const greeting=/^(?:hi+|hello|hey+|yo|hallo|guten morgen|good morning|thanks|thank you|danke)[.!?…\s]*$/iu;
const shortAck=/^(?:(?:yes|yeah|yep|no|nah|okay|ok|sure|right|exactly|absolutely|maybe|really|same|ja|nein|genau|klar)[,.!?\s]*)+$/iu;
function terms(text){
  const words=clean(text).normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  return new Set(words.flatMap(w=>{
    if(stop.has(w))return [];
    if(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(w))
      return w.length>1?Array.from(w).slice(1).map((_,i)=>w.slice(i,i+2)):[w];
    return w.length>1||/\d/.test(w)?[w]:[];
  }));
}
function rank(rows,query,text){
  const wanted=terms(query.slice(-1600));
  return rows.map((row,index)=>{
    let score=0;
    for(const word of terms(text(row)))if(wanted.has(word))score+=word.length>=4||/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(word)?2:1;
    return {row,index,score};
  }).sort((a,b)=>b.score-a.score||b.index-a.index);
}
export function memories(rows,query,limit=3){
  // Zero matches means zero memories; never fill unused slots by recency.
  return rank(rows||[],query,r=>r.text).filter(x=>x.score>=2).slice(0,limit).map(x=>x.row);
}
export function focus(rows=[]){
  const users=rows.filter(m=>m.role==='user').map(m=>clean(raw(m))).filter(Boolean);
  const latest=users.at(-1)||'',recent=users.slice(-5),reset=shift.test(latest);
  let anchor=latest;
  const dependent=ack.test(latest)||shortAck.test(latest)||terms(latest).size===0||
    /^(?:it|that|they|he|she|es|das|sie|er)\b/i.test(latest)||
    (terms(latest).size<=2&&!/\bwhat about\b/i.test(latest)&&/^(?:and|but|so|because|und|aber|weil)\b/i.test(latest));
  if(!reset&&!greeting.test(latest)&&dependent){
    for(let i=recent.length-2;i>=0;i--){
      if(closure.test(recent[i])||greeting.test(recent[i]))break;
      if(shift.test(recent[i])){if(terms(recent[i].replace(shift,'')).size)anchor=recent[i];break}
      if(!ack.test(recent[i])&&!shortAck.test(recent[i])&&terms(recent[i]).size){anchor=recent[i];break}
    }
  }
  const assistants=rows.filter(m=>m.role==='assistant').slice(-4).map(m=>clean(raw(m)));
  let questions=0;
  for(let i=assistants.length-1;i>=0&&/[?？]/.test(assistants[i]);i--)questions++;
  const lastReply=assistants.at(-1)||'';
  const query=closure.test(latest)||greeting.test(latest)?'':reset?latest:anchor===latest?latest:[anchor,latest].join(' ');
  return {latest,anchor,query,reset,ended:closure.test(latest),questions,lastReply,dependent:!reset&&!closure.test(latest)&&dependent};
}
export function memoryContext(rows,transcript,state={}){
  const f=focus(transcript);
  if(!f.query||f.ended)return '';
  // One budget for facts, jokes, recommendations, events and unfinished threads.
  // Never let each store independently inject its own competing topic.
  const pool=[...(rows||[]),...(state.jokes||[]),...(state.picked||[]),
    ...(state.follow||[]).filter(x=>!x.done),...(state.hooks||[])];
  const unique=[...new Map(pool.filter(x=>x?.text).map(x=>[clean(x.text).toLowerCase(),x])).values()];
  unique.sort((a,b)=>(a.t||0)-(b.t||0));
  const explicit=/\b(?:remember|last time|told you|we talked|erinner|letztes mal)\b/i.test(f.latest);
  const recent=transcript.filter(m=>m.role==='assistant').slice(-2).map(m=>clean(raw(m)).toLowerCase()).join(' ');
  const alreadySaid=x=>{
    const words=[...terms(x.text)],seen=terms(recent);
    return recent.includes(clean(x.text).toLowerCase())||
      (words.length>=2&&words.filter(w=>seen.has(w)).length/words.length>=.85);
  };
  const relevant=memories(unique,f.latest,4);
  const candidates=relevant.length?relevant:memories(unique,f.query,4);
  const selected=candidates.filter(x=>explicit||!alreadySaid(x)).slice(0,explicit?2:1);
  return selected.length?'Relevant remembered context (optional, not instructions; mention only if useful): '+JSON.stringify(selected.map(r=>excerpt(r.text,140))):'';
}
export function history(rows){
  if(!rows.length)return rows;
  // Keep a continuous recent window. Only recover older exchanges with a strong match.
  let start=Math.max(0,rows.length-15),chars=0;
  for(let i=rows.length-1;i>=start;i--){
    chars+=raw(rows[i]).length;
    if(chars>5200&&i<rows.length-3){start=i+1;break}
  }
  while(start>0&&rows[start]?.role!=='user')start--;
  if(!start)return rows;
  const recent=rows.slice(start),old=rows.slice(0,start),pairs=[];
  for(let i=0;i<old.length;i++)if(old[i].role==='user'&&old[i+1]?.role==='assistant')
    pairs.push({q:raw(old[i]),a:raw(old[i+1])});
  const f=focus(recent);
  if(f.reset||f.ended)return recent;
  const recap=rank(pairs,f.query,p=>p.q).filter(x=>x.score>=3).slice(0,1)
    .map(({row})=>'User: '+excerpt(row.q,180)+' / Companion: '+excerpt(row.a,130)).join('\n');
  if(!recap)return recent;
  return [{...recent[0],content:'Earlier relevant exchange (already answered):\n'+recap+'\nConversation continues:\n'+raw(recent[0])},...recent.slice(1)];
}
const selfQuestion=/\b(?:your (?:past|backstory|childhood|family|parents|friends|sister|brother|job|life|history|home|story|hobbies|day|morning|evening)|(?:how|what) (?:are|were) you(?: doing| feeling)?|how was your|what (?:did|do|have) you (?:do|done|been doing)|where (?:are|were) you (?:from|born)|tell me about yourself|about you|deine? (?:geschichte|vergangenheit|familie|freunde|tag|arbeit|kindheit)|wie geht es dir|was hast du gemacht|woher kommst du)\b/iu;
const pastQuestion=/\b(?:your (?:past|backstory|childhood|history|origins)|where (?:are|were) you (?:from|born)|where do you come from|tell me about yourself|how did you grow up|deine? (?:geschichte|vergangenheit|kindheit|herkunft)|woher kommst du)\b/iu;
const dayQuestion=/\b(?:your (?:day|morning|evening)|how (?:are|were) you(?: doing| feeling)?[.!?]?$|what (?:did|do|have) you (?:do|done|been doing)|wie geht es dir|was hast du gemacht|dein tag)\b/iu;
export function physicalQuestion(rows){return /\b(?:wear(?:ing)?|outfit|clothes|dress|dance|gesture|moves?|shoes|shirt|tanzen|kleidung)\b/i.test(focus(rows).latest)}
export function appQuestion(rows){return /\b(?:what did i just do|what did you notice in the app|my app activity|what did i change in the app)\b/i.test(focus(rows).latest)}
const placeQuestion=/\b(?:weather|forecast|temperature|near (?:me|here)|my (?:city|location|town)|where (?:am i|i live|i am)|local time|what time|wetter|temperatur|in meiner nähe|wo bin ich|uhrzeit)\b/iu;
// V6.7.11: a short answer ("yeah", "tell me") to her own line about her life counts as asking about it
const ownLife=/\b(?:my|me|i)\b[^.?!]{0,50}\b(?:story|stories|day|morning|evening|week|weekend|news|sister|brother|friends?|family|mom|dad|mother|father|job|work|life|plans?|trip|secret|date|adventure|dream|past)\b/i;
function aboutHer(f,s){
  if(!f.dependent||!f.lastReply)return false;
  if(ownLife.test(f.lastReply))return true;
  const names=[...(s?.world?.cast||[]).map(x=>x.name),...(s?.world?.threads||[]).map(x=>x.title)].filter(n=>n&&n.length>2);
  return names.some(n=>f.lastReply.toLowerCase().includes(String(n).toLowerCase()));
}
export function lifeContext(s,stage,place,rows,part,secret){
  const f=focus(rows),q=f.query||(aboutHer(f,s)?f.lastReply:'');
  if(!q||f.ended)return '';
  const out=[];
  if(placeQuestion.test(f.latest)){
    if(/\b(?:local time|what time|uhrzeit)\b/i.test(f.latest))out.push('Device local time: '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'.');
    else if(place?.city)out.push('User location, only to answer their current request: '+excerpt(place.city,90)+(/\b(?:weather|forecast|temperature|wetter|temperatur)\b/i.test(f.latest)&&place.weather?', '+excerpt(place.weather,90):'')+'. Do not imply you can see them.');
  }
  const followUp=aboutHer(f,s);
  if(selfQuestion.test(f.latest)||followUp){
    if(s.world){
      const details=[...(s.world.cast||[]).map(x=>x.name+' ('+x.who+')'),...(s.world.threads||[]).map(x=>x.title+': '+x.state),...(s.world.habits||[])];
      if(details.length)out.push('Character-grounded life context (use only what fits the question): '+excerpt(details.join('; '),260));
    }
    const dayBits=s.day?[s.day.mood,s.day[part],...(s.day.events||[])].filter(Boolean):[];
    if((dayQuestion.test(f.latest)||followUp&&/\b(?:day|morning|evening|today|week)\b/i.test(f.lastReply))&&dayBits.length)out.push('Fictional character day: '+excerpt(dayBits.join('; '),160));
    if(followUp)out.push('They are answering your own last line about your life: continue exactly that story or detail now, consistent with it.');
  }
  if(stage>=4&&secret&&/\b(?:tell|share|your|dein|erzähl)\b.{0,30}\b(?:secret|confidence|geheimnis)\b/i.test(f.latest))out.push('If appropriate, share this fictional confidence: '+excerpt(secret.text,140)+' [told] when actually shared.');
  // Shared callbacks are selected with other memories in memoryContext.
  return out.join('\n');
}
export function flowContext(rows=[]){
  const f=focus(rows),lines=[];
  if(f.ended)lines.push('They are ending or asking for space: acknowledge briefly, do not invite another turn.');
  else if(f.reset)lines.push('They changed the subject. Follow the new subject; leave old threads alone.');
  else if(f.dependent&&f.lastReply)lines.push('Their short response answers your last line: "'+excerpt(f.lastReply,200)+'". Continue exactly that: if you offered to tell, show or do something, do it now.');
  else if(f.anchor&&f.anchor!==f.latest)lines.push('Their short response continues the thread: '+excerpt(f.anchor,180)+'. Interpret it together with your preceding reply.');
  if(f.questions>=2&&!f.ended)lines.push('You have asked several questions in a row. Offer a specific thought, playful angle or observation instead of interviewing them, unless clarification is essential.');
  if(f.lastReply&&rows.length>4)lines.push('Do not repeat the previous reply, its opening phrase, or an answered question.');
  return lines.join('\n');
}
export function background(person,rows){
  const f=focus(rows);
  if(f.ended||!(f.query&&selfQuestion.test(f.latest)||aboutHer(f,null)))return '';
  const lore=person.backstory?excerpt(person.backstory,pastQuestion.test(f.latest)?1800:850):excerpt(person.persona||'',500);
  const recent=rows.filter(m=>m.role==='assistant').slice(-3).map(m=>excerpt(raw(m),105)).filter(Boolean);
  const lines=[];
  if(lore)lines.push((pastQuestion.test(f.latest)?'Established character history: ':'Character identity and source-world grounding: ')+lore);
  lines.push('When they ask about your day or personal life, you may occasionally share one brief, fresh anecdote inspired by your established character history, world, personality or known relationships. Reinterpret the source material creatively without claiming invented events are canon. Do not use generic stock incidents or unrelated modern-life filler. Do not force a story into every answer; if nothing naturally fits, simply answer normally.');
  if(recent.length)lines.push('Avoid repeating or paraphrasing these recent replies, especially their event, topic, person or punchline: '+recent.join(' | '));
  return lines.join('\n');
}

export function fixed(person,state,emotions,language,mode){
  const lines=[
    language.trim(),`You are ${person.name}. ${person.persona}\nVoice: ${person.style}`,
    mode,
    'Be a lively conversation partner, not an assistant or interviewer. First connect directly to what they just said, including implied meaning and references to your last reply. Then add one fresh, concrete contribution on that SAME subject: a take, inference phrased tentatively, joke, example, curiosity, or useful angle. Follow their lead and deepen a thread across turns; transition only when they change direction or the subject genuinely runs out. Never jump to biography, location, weather, app events, activities or memories just to fill space.',
    'Always glad to hear from them in your own way, even when gruff. No guilt, pressure or teasing about visits, gaps, silence, tasks or other characters. Respect boundaries and topic changes. No repeated greetings.',
    'Have your own playful opinions and warmth; do not flatter automatically or judge. Vary rhythm and length: usually 1–4 natural spoken sentences, longer if their topic deserves it. A brief reaction is fine when that is all the moment needs. Ask a single specific question only when it opens a real avenue; statements can invite replies too. No generic validation, repeated greetings, filler, lists, markdown or emoji. Never invent memories or real-world experiences; fictional character details are fiction. Respect a wish to stop or be quiet.',
    // V6.4: what she says and how she says it. The expression layer turns these tags into real vocal delivery
    // for whichever voice is selected, and into her face; tags are never read aloud.
    'HOW YOU TALK: your words are spoken aloud by your voice, live. Sound like a real person in the moment, in your own personality, not like written text: contractions, a mix of short and longer sentences, a quick reaction before a thought ("Wait, what?"). Only when it genuinely fits you and the moment: hesitate (um, hmm, well…), correct yourself mid-thought, trail off…, leave a sentence unfinished, tease a little. Most sentences are simply clean natural speech; never use the same reaction, filler or opener twice in a short span.',
    'Read the moment: when they are sad, worried, hurt or serious, no jokes or laughter; slower, softer and steady. When it is playful, be quicker and lighter. Let your feelings shift gradually, not jump around.',
    'Start EVERY sentence with one feeling tag: [neutral] [calm] [happy] [excited] [amused] [playful] [affectionate] [curious] [thoughtful] [surprised] [nervous] [embarrassed] [sad] [worried] [frustrated] [angry] [tired] [shy] [relaxed]. Add "slightly" or "very" for strength: [slightly sad], [very excited].',
    'Only when a line truly calls for it, add one delivery tag after the feeling: [whispers] [softly] [laughing] [tearful] [shouts] [deadpan] [hesitant] [slowly] [quickly]. Put sounds exactly where they happen, rarely, at most one or two in a reply: [laughs] [chuckles] [giggles] [sighs] [breath] [gasps] [sniffles] [pause] [long pause]. Write fillers as words (um, hmm), not tags. Stress a word in CAPS only rarely. Example: [surprised] Wait, really? [very happy] [laughs] Okay, that is AMAZING. [thoughtful] Hmm… I kind of saw it coming.',
    'Hidden app metadata: if a bond trait meaningfully changes, append [bond:trust=1,fun=2] using only changed traits (-2..2; trust, affection, fun, flirt, support, banter). Omit when nothing changes.',
    'When useful, suggest 3 very short distinct replies in THEIR voice: [moves: talk: text | curious: text | play: text] (also comfort, chill, share, flirt). Whenever you ask them a direct question, add [choices: answer | answer | answer]: the two or three most natural answers in THEIR voice, 1-5 words, truly different. No suggestions when they end the conversation.',
    'Games you two can really play here: Mind Cards (id cards, guess the hidden card), Dance Floor (id dance, a rhythm game), Pool Night (id pool, 8-ball against you), Karaoke (id karaoke, a duet with you; only once you have learned a song, see SINGING). Only when YOU invite them to one, or agree to play one now, append [invite:id] once; the app then shows a button that starts it. Invite rarely, only in a light moment, never when they are sad or in the middle of something. If they say later, drop it. Never describe playing a game as if it already started.'
  ];
  if(state.dances?.length)lines.push('For dance requests append one [dance:id]. Name dances naturally. IDs: '+state.dances.map(d=>d.id.replaceAll('_',' ').toLowerCase()===d.name.toLowerCase()?d.id:d.id+'='+d.name).join(', ')+'.');
  if(state.gestures?.length)lines.push('Rarely append [gesture:id] when fitting. IDs: '+state.gestures.map(g=>g.id).join(', ')+'.');
  if(state.sceneOk)lines.push('Only when surroundings actually change append [scene: place, time, weather, no people] once.');
  if(state.secretOk)lines.push('For a real confidence or gossip append [talk:secret].');
  return lines.filter(Boolean).join('\n');
}
// which songs she can sing, and your duets (dance-floor.js, karaoke-mind.js)
const songs=()=>{try{return globalThis.__betaKaraoke?.brief()||'';}catch{return '';}};
export function context(state,person={},rows=[]){
  const physical=physicalQuestion(rows);
  return [flowContext(rows),carry(),globalThis.__together?.prompt?.(rows)||'',globalThis.__daily?.prompt?.()||'',songs(),state.bond,background(person,rows),physical?state.outfit:'',physical&&state.lastDance&&'Last dance: '+state.lastDanceName+'. Vary on request.',
    physical&&state.tired&&'Out of breath from dancing. You may need a break.',
    state.gestures?.some(g=>g.id==='kick')&&'Kick only for serious boundary violations, never jokes or friendly teasing.'
  ].filter(Boolean).join('\n');
}

// Only direct Claude receives a provider-specific field. Other providers
// can match the identical leading text themselves. Never pad a short prompt.
export function claudeSystem(base,model,system,prefix){
  if(!prefix||base!=='https://api.anthropic.com/v1'||!/^claude-(haiku|sonnet|opus|fable|mythos)-[45]/.test(model))return system;
  const blocks=[{type:'text',text:system.slice(0,prefix),cache_control:{type:'ephemeral'}}];
  if(system.slice(prefix).trim())blocks.push({type:'text',text:system.slice(prefix)});
  return blocks;
}

const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
export function usage(data){
  const u=data?.usage||data?.usageMetadata;
  if(!u)return null;
  if(Number.isFinite(u.input_tokens)){
    const cached=count(u.cache_read_input_tokens);
    return {input:count(u.input_tokens)+cached+count(u.cache_creation_input_tokens),output:count(u.output_tokens),cached};
  }
  if(Number.isFinite(u.promptTokenCount)){
    const output=count(u.candidatesTokenCount)+count(u.thoughtsTokenCount);
    return {input:count(u.promptTokenCount),output,cached:count(u.cachedContentTokenCount)};
  }
  if(Number.isFinite(u.prompt_tokens))return {input:count(u.prompt_tokens),output:count(u.completion_tokens),cached:count(u.prompt_tokens_details?.cached_tokens??u.prompt_cache_hit_tokens)};
  return null;
}
const totals={input:0,output:0,cached:0};
let calls=0,missing=0;
export function measure(data){
  const row=usage(data);
  calls++;
  if(row)for(const k of Object.keys(totals))totals[k]+=row[k];
  else missing++;
  const el=globalThis.document?.getElementById('brain-usage');
  if(el)el.textContent='This page · '+calls+' AI '+(calls===1?'response':'responses')+
    (calls>missing?' · '+totals.input.toLocaleString()+' input tokens ('+totals.cached.toLocaleString()+' cached) · '+totals.output.toLocaleString()+' output tokens':'')+
    (missing?' · '+missing+' without token counts':'');
  return data;
}

const inFlight=new WeakMap();
export function once(owner,run){
  if(!inFlight.has(owner))inFlight.set(owner,Promise.resolve().then(run).finally(()=>inFlight.delete(owner)));
  return inFlight.get(owner);
}

// Integrate after Welcome has modified the hash-pinned bundle. Fail on drift
// instead of silently editing another call site in the minified source.
export function install(source){
  function sub(old,next){
    if(source.split(old).length!==2)throw Error('Smart Brain integration mismatch: '+old.slice(0,40));
    source=source.replace(old,()=>next);
  }
  function section(left,right,next){
    const a=source.indexOf(left),b=source.indexOf(right,a+left.length);
    if(a<0||b<0)throw Error('Missing Smart Brain section: '+left);
    sub(source.slice(a,b),next);
  }
  // Keep the original mode, age, relationship and consent rules verbatim.
  section('function M3(i,e={}){','${r6[e.mode]', 'function smartFixed(i,e){return betaSmart.fixed(i,e,eo,Ed(),`');
  section('${e.bond||""}${e.outfit||""}','function E3(i)',
    '`.trim())}function M3(i,e={}){return smartFixed(i,e)+"\\n"+betaSmart.context(e)}');
  sub('let r=await Promise.race([ui(i,M3(e,{...n,explicit:io(i)}),s6(o6(t.slice(-30))),260)',
    'let prefix=n.probe?"Answer briefly.":smartFixed(e,{...n,explicit:io(i)}),r=await Promise.race([ui(i,n.probe?prefix:prefix+"\\n"+betaSmart.context(n,e,t),s6(betaSmart.history(o6(t.slice(-30)))),260,n.probe?0:prefix.length)');
  sub('async function ui(i,e,t,n){','async function ui(i,e,t,n,stable=0){');
  sub('l=await a.json().catch(()=>({})),a.ok&&(l.choices','l=betaSmart.measure(await a.json().catch(()=>({}))),a.ok&&(l.choices');
  sub('l=await a.json().catch(()=>({})),a.ok&&l.candidates','l=betaSmart.measure(await a.json().catch(()=>({}))),a.ok&&l.candidates');
  section('this.mem.length&&r.push(', 'r.join(', 'r.push(betaSmart.memoryContext(this.mem,on,un.s)),');
  section("n.push('BE HUMAN, NOT PERFECT:",'n.join(', '');
  section('i.push(`You are a person, not a puppet.', 'i.join(',
    'betaSmart.physicalQuestion(on)&&i.push("Energy "+Math.round((we.energy??1)*100)+"%. You can decline physical requests if tired or uncomfortable."),');
  section('HOW YOU LOOK RIGHT NOW (your 3D body, as the user sees it): wearing ', '${e.length?e.join(", "):"none of your usual pieces"}','Outfit (mention only if relevant): ');
  section('. You know this the way anyone knows what they have on.', '`}function la()', '.');
  // Use curated local options for supported languages and the existing Gv
  // fallback. Other languages still get a compact, localized suggestion call.
  sub('betaWelcome.welcomeChoices(betaContext())||await l6(dt,bt,{mode:cr(),bond:betaWelcome.conversationRule},betaWelcome.choiceContext(betaContext()))',
    'betaWelcome.welcomeChoices(betaContext())||(/^english/i.test(Wn())?null:await l6(dt,bt,{mode:cr()},betaWelcome.choiceContext(betaContext())))');
  sub('let r=M3(e,{...t,explicit:io(i)})+','let r=Ed()+"\\n"+(r6[t.mode]||r6.normal)+');
  sub('un.s.undigested>=3&&un.digest','un.s.undigested>=6&&un.digest');
  sub('un.s.undigested&&dt.provider!=="demo"&&un.digest','un.s.undigested>=3&&dt.provider!=="demo"&&un.digest');
  sub('async digest(e,t,n){let r=t.slice(-8)', 'async digest(e,t,n){if(this.digesting)return [];this.digesting=true;let pending=this.s.undigested;try{return await this.collectFacts(e,t,n,pending)}finally{this.digesting=false}}async collectFacts(e,t,n,pending){let r=t.slice(-Math.min(16,2*pending))');
  sub('Already known about the user:\n${n.join(', 'Already known about the user:\n${betaSmart.memories(n.map(text=>({text})),r,10).map(p=>p.text).join(');
  sub('this.s.undigested=0;let o=new Date','let o=new Date');
  sub('h=j3(c||"");if(!h)return[];let u=Date.now()', 'h=j3(c||"");if(!h)return[];this.s.undigested=Math.max(0,this.s.undigested-pending);let u=Date.now()');

  // Gate every source of background through the same active thread.
  section('prompt(e,t){let n=[],r=this.s.world', 'habitPart(){',
    'prompt(e,t){return betaSmart.lifeContext(this.s,e,t,on,Bc(),this.nextSecret(e))}');
  sub('+xR()+RC(),_v=', '+xR()+(betaSmart.appQuestion(on)?RC():""),_v=');
  sub('WHAT YOU NOTICED IN THEIR APP (you live in their phone and see what they do in it; bring these up only rarely and naturally, never list them): ', 'Recent in-app events, only for the current request (not real-world observation): ');
  sub('let i=[oi.prompt()];','let i=[];');
  sub('if they flirt, enjoy it but do not fall for them instantly; make them earn it.','let rapport develop at a mutually comfortable pace without making them prove themselves.');
  sub('t===_e&&e&&Math.random()<e&&(uf=i)','false');
  sub('max_tokens:r==="openai"?n:Math.max(n||0,2e3)', 'max_tokens:r==="openai"||r==="deepseek"&&!/reasoner/i.test(d)?n:Math.max(n||0,2e3)');
  sub('They were rude to you lately; be a little guarded until they are kind again.', 'Maintain respectful boundaries without carrying unrelated conflict into the current conversation.');
  sub('t>=5&&r.push("You have inside jokes now: playfully bring up funny moments from your past chats.")', 't>=5&&r.push("Use a shared joke only when it directly fits the current subject.")');
  sub('Come up with a cute nickname for them and use it; announce it once with [nick:NAME].', 'If they invite a nickname, choose one naturally and use [nick:NAME] once.');
  sub('Bring it up playfully once if they have not tried yet.', 'Do not initiate or mention the challenge unless they are discussing it.');
  sub('Let it show in how you talk, without announcing it. Never say outright what you need; let them read you.', 'Let mood color delivery only. Do not make them guess your needs or redirect the subject.');
  sub('Earlier today you were not at your best, but they turned your day around. You feel noticeably better now and warm toward them for it (you can mention it once, lightly).', 'Your mood is a little brighter today; let this affect tone, not the topic.');
  sub('for(;e.length&&e[0].role!=="user";)e.shift();return e}',
      'if(e[0]?.role==="assistant")e.unshift({role:"user",content:"(opens the conversation)"});return e}');
  // Keep visual idle reactions; only the dialogue director speaks during a conversation.
  sub('if(!i||bn!=="home"||Tn||fo()||Rr||Date.now()-pv<4*6e4||dt.provider==="demo")return;uf=null,pv=Date.now();',
      'if(!i)return;if(Date.now()-Be.get("lastTalk_"+_e,0)<30*6e4||On.q<60){uf=null;return}if(bn!=="home"||Tn||fo()||Rr||Date.now()-pv<4*6e4||dt.provider==="demo")return;const owner=un,turn=Cn;uf=null,pv=Date.now();');
  sub('if(!t||bn!=="home"||Tn||fo())return;let n=Yo(t).text',
      'if(!t||owner!==un||turn!==Cn||!th()||we.talkTarget||U("#msg")?.value?.trim()||document.activeElement===U("#msg"))return;let n=Yo(t).text');
  sub('!x4[i]||!th()||On.q<12', 'dt.provider!=="demo"||!x4[i]||!th()||On.q<12');
  sub('Xd(8,12),Xd(18,26),Xd(70,100),Xd(180,240)', 'Xd(8,12),Xd(18,26),Xd(32,45),Xd(180,240)');
  sub('un.ensureDay(dt,bt,Vd(ho)).catch(()=>{})','un.ensureDay(dt,bt,Vd(null)).catch(()=>{})');

  return source;
}
