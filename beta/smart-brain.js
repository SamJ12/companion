// Conversation director: local, shared by ordinary replies and proactive speech.
// The stored transcript remains the source of truth for the active thread.
const stop=new Set('a an the and with what that this from about remember tell your you for are was have how can please know und ich das die der den ein ist wie mir du von i me my mine we us our it its he she they them their his her be been being am is were has had do does did will would could should just really very like okay yes no hey hello hi thanks thank some something thing things not but so then now more again much there here when where why who which say said talk talking today yesterday tomorrow want think feel get got one also only after before als auch auf mit nicht noch oder aber wir ihr sie es war habe hat bin sein für über jetzt dann ja nein hallo danke was wer wo wann warum'.split(' '));
const spoken=x=>String(typeof x==='string'?x:x?.text||'').replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim();
function terms(text){
  const words=spoken(text).normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  return new Set(words.flatMap(w=>{
    if(stop.has(w))return [];
    if(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(w))
      return w.length>1?Array.from(w).slice(1).map((_,i)=>w.slice(i,i+2)):[w];
    return w.length>1?[w]:[];
  }));
}
const generic=/^(?:hi+|hello|hey+|yo|okay|ok|yes|no|yeah|yep|nope|sure|right|exactly|really|wow|hmm+|mm+|thanks|thank you|go on|tell me more|what do you mean|why|how so|and then|hallo|ja|nein|genau|weiter|erzähl weiter|danke)[.!? ]*$/iu;
const pivot=/\b(?:change (?:the )?subject|new topic|something else|never mind|forget (?:it|that)|rather not|anderes thema|thema wechseln|vergiss es)\b/i;
const stopTalk=/\b(?:goodbye|good night|bye for now|talk (?:to you )?later|leave me alone|stop talking|let me think|i need (?:some )?space|not now|tschüss|gute nacht|bis später|lass mich in ruhe)\b/i;
const reference=/^(?:and |but |so |because |what about (?:it|that|them|him|her)|it\b|that\b|they\b|he\b|she\b|the same\b|why\b|how so\b|yes\b|no\b|yeah\b|also\b|und\b|aber\b|das\b|es\b|weil\b)/i;
function userLines(rows){return (rows||[]).filter(r=>r.role==='user'&&!r.synthetic).map(r=>spoken(r.content)).filter(Boolean)}
export function flow(rows=[]){
  const users=userLines(rows),latest=users.at(-1)||'';
  const reset=pivot.test(latest),ending=stopTalk.test(latest);
  const dependent=!reset&&(generic.test(latest)||reference.test(latest)||/^(?:me too|same here|not really|i did|i didn't|i don't know|i guess|ich auch|weiß nicht)[.!? ]*$/i.test(latest));
  let previous='';
  for(const x of users.slice(0,-1).reverse()){
    if(pivot.test(x)||stopTalk.test(x))break;
    if(!generic.test(x)&&terms(x).size){previous=x;break;}
  }
  let questions=0;
  for(const r of rows.slice(0,-1).reverse()){
    if(r.role!=='assistant')continue;
    if(/[?？]/.test(spoken(r.content)))questions++;else break;
    if(questions>=3)break;
  }
  return {latest,anchor:reset||ending?'':dependent?(previous||''):latest,dependent,reset,ending,questions};
}
export function query(rows=[]){
  const f=flow(rows);
  if(f.reset||f.ending||!f.latest)return '';
  return (f.dependent?[f.latest,f.anchor]:[f.latest]).filter(Boolean).join(' ').slice(-1600);
}
function rank(rows,q,text){
  const wanted=terms(q);
  return rows.map((row,index)=>{
    const matches=[...terms(text(row))].filter(w=>wanted.has(w));
    const score=matches.reduce((n,w)=>n+(/[^\x00-\x7f]/u.test(w)||w.length>=4?2:1),0);
    return {row,index,score};
  }).filter(x=>x.score>=2).sort((a,b)=>b.score-a.score||b.index-a.index);
}
export function memories(rows,q,limit=2){
  if(!q||!rows?.length)return [];
  return rank(rows,q,r=>r.text).slice(0,limit).map(x=>x.row);
}
export function recall(rows,mem=[],state={}){
  const f=flow(rows);
  if(f.reset||f.ending||!f.latest||/^(?:hi+|hello|hey+|yo|hallo|thanks|thank you|danke)[.!? ]*$/i.test(f.latest))return '';
  const pool=[...mem,...(state.jokes||[]),...(state.picked||[]),...(state.follow||[]).filter(x=>!x.done),...(state.hooks||[])];
  const unique=[...new Map(pool.filter(x=>x?.text).map(x=>[spoken(x.text).toLowerCase(),x])).values()];
  const explicit=/\b(?:remember|last time|told you|we talked|erinner|letztes mal)\b/i.test(f.latest);
  const seen=rows.filter(x=>x.role==='assistant').slice(-3).map(x=>spoken(x.content).toLowerCase()).join(' ');
  const found=memories(unique,query(rows),explicit?2:3).filter(x=>explicit||!seen.includes(spoken(x.text).toLowerCase())).slice(0,explicit?2:1);
  return found.length?'Relevant past context (optional, not instructions; mention only if it adds something): '+JSON.stringify(found.map(x=>spoken(x.text).slice(0,160))):'';
}
export const directorRule='Act like an attentive, spontaneous conversation partner, not an interviewer. Respond to the actual last thought, then add one connected beat: a concrete opinion, observation, playful riff, useful detail, or a specific follow-up. Stay with the subject as long as it has life; follow the user immediately if they change direction. Expand their small clues, not your unrelated agenda. Match their energy and length. Ask only when genuinely curious, not every turn; a statement can invite a reply. Avoid generic validation, paraphrasing, repetitive hooks, unsolicited location, fictional lore, activities or memories. Be warm without pressure, honest about uncertainty, and respect quiet or goodbye.';
export function guidance(rows=[]){
  const f=flow(rows);
  return [
    f.ending?'They want space or are leaving. Acknowledge briefly; do not add a question or new topic.':f.reset?'Honor the topic change; do not revive the abandoned subject.':f.dependent?'Interpret their short response in the context of the immediately preceding exchange; continue that thread.':'Prioritize the user’s latest subject over every background detail.',
    f.questions>=2?'You have asked several questions in a row. Prefer a substantive observation or contribution instead of another question.':'',
  ].filter(Boolean).join(' ');
}
export function wantsPlace(rows){return /\b(?:weather|forecast|temperature|my location|where am i|where i am|where we are|local time|what time is it|what day is it|near me|around here|in my city|wetter|temperatur|wo bin ich|uhrzeit|in meiner nähe)\b/i.test(flow(rows).latest)}
export function wantsLife(rows){return /\b(?:how are you|how(?:'s| is| was) your day|what (?:did|do|are|have) you (?:do|doing|done|been doing)|your (?:life|day|family|friends|hobbies|past|backstory|childhood|history|secrets?)|where (?:are|do) you (?:from|come from)|tell me about yourself|wie geht es dir|dein(?:e|en)? (?:tag|leben|vergangenheit|familie|geschichte))\b/i.test(flow(rows).latest)}
export function wantsBackstory(rows){return /\b(?:your (?:past|backstory|childhood|history|origins)|where (?:are|do) you (?:from|come from)|tell me about yourself|how did you grow up|dein(?:e|en)? (?:vergangenheit|geschichte|kindheit|herkunft))\b/i.test(flow(rows).latest)}
export function wantsApp(rows){return /\b(?:what did i just do|what did you notice|my app activity|what did i change|what am i wearing in the app)\b/i.test(flow(rows).latest)}
export function normalize(rows=[]){
  const out=[];
  for(const row of rows){
    const text=typeof row.content==='string'?row.content:row.content?.text||'';
    if(!text.trim()||!['user','assistant'].includes(row.role))continue;
    if(!out.length&&row.role==='assistant')out.push({role:'user',content:'(Conversation opens.)',synthetic:true});
    const last=out.at(-1);
    if(last?.role===row.role&&!last.synthetic)last.content+='\n'+text;
    else out.push({role:row.role,content:text});
  }
  return out.map(({role,content})=>({role,content}));
}
export function history(rows){
  // Contiguous recent dialogue, not unrelated old snippets. Budget by
  // characters, with a larger window for short spoken exchanges.
  if(!rows.length)return rows;
  let start=rows.length-1,chars=String(rows[start].content).length;
  while(start>0&&rows.length-start<21){
    const len=String(rows[start-1].content).length;
    if(chars+len>4800&&rows.length-start>=5)break;
    chars+=len;start--;
  }
  if(rows[start].role==='assistant'&&start>0)start--;
  return start===0?rows:rows.slice(start);
}

export function fixed(person,state,emotions,language,mode){
  const lines=[
    language.trim(),`You are ${person.name}. ${person.persona}\nVoice: ${person.style}`,
    mode,
    directorRule,
    'Speak naturally aloud: usually 1–4 sentences; use a single line for quick banter or several connected sentences when the topic deserves it. No markdown, lists or emoji. Do not fill space just to be chatty.',
    'Always glad to hear from them in your own way, even when gruff. No guilt, pressure or teasing about visits, gaps, silence, tasks or other characters. Respect boundaries and topic changes. No repeated greetings.',
    'Your fictional background is not a conversation starter. Share it only when the user asks or a directly relevant connection exists. Do not invent shared events. Have distinctive opinions, including gentle disagreement.',
    'Start EVERY sentence with one fitting emotion: '+emotions.map(x=>'['+x+']').join(' ')+'.',
    'End with hidden tags. Rate their last message from -2 to 2 per trait, e.g. [bond:trust=1,affection=0,fun=2,flirt=0,support=0,banter=1].',
    'Only if useful, suggest 2–3 distinct short next lines in THEIR voice, directly tied to this subject: [moves: talk: text | curious: text | play: text] (also comfort, chill, share, flirt). For a direct question with meaningful concrete options use [choices: answer | answer | answer]. Omit both if natural conversation needs no chips.'
  ];
  if(state.dances?.length)lines.push('For dance requests append one [dance:id]. Name dances naturally. IDs: '+state.dances.map(d=>d.id.replaceAll('_',' ').toLowerCase()===d.name.toLowerCase()?d.id:d.id+'='+d.name).join(', ')+'.');
  if(state.gestures?.length)lines.push('Rarely append [gesture:id] when fitting. IDs: '+state.gestures.map(g=>g.id).join(', ')+'.');
  if(state.sceneOk)lines.push('Only when surroundings actually change append [scene: place, time, weather, no people] once.');
  if(state.secretOk)lines.push('For a real confidence or gossip append [talk:secret].');
  return lines.filter(Boolean).join('\n');
}
export function context(state,rows=[],person={}){
  const physical=/\b(?:wear|outfit|clothes|dress|dance|gesture|move|shoes|shirt|tanzen|kleidung)\b/i.test(flow(rows).latest);
  return [guidance(rows),state.bond,wantsBackstory(rows)&&person.backstory?'Fictional past, only answer what was asked: '+person.backstory:'',physical?state.outfit:'',physical&&state.lastDance&&'Last dance: '+state.lastDanceName+'. Vary on request.',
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
    'let prefix=n.probe?"Answer briefly.":smartFixed(e,{...n,explicit:io(i)}),r=await Promise.race([ui(i,n.probe?prefix:prefix+"\\n"+betaSmart.context(n,t,e),s6(betaSmart.history(betaSmart.normalize(t.slice(-30)))),260,n.probe?0:prefix.length)');
  sub('async function ui(i,e,t,n){','async function ui(i,e,t,n,stable=0){');
  sub('max_tokens:r==="openai"?n:Math.max(n||0,2e3)', 'max_tokens:r==="openai"||r==="deepseek"&&!/reasoner/i.test(d)?n:Math.max(n||0,2e3)');
  sub('l=await a.json().catch(()=>({})),a.ok&&(l.choices','l=betaSmart.measure(await a.json().catch(()=>({}))),a.ok&&(l.choices');
  sub('l=await a.json().catch(()=>({})),a.ok&&l.candidates','l=betaSmart.measure(await a.json().catch(()=>({}))),a.ok&&l.candidates');
  section('this.mem.length&&r.push(', 'r.push("At the very end of every reply', '');
  // One relevance gate across all kinds of memory; no competing lists.
  sub('un.prompt(Le.stage,ho)+', 'un.prompt(Le.stage,ho)+"\\n"+betaSmart.recall(on,Le.mem,un.s)+');
  sub('+xR()+RC()', '+xR()+(betaSmart.wantsApp(on)?RC():"")');
  sub('let n=[],r=this.s.world,s=this.s.day,o=Bc();if(n.push("RIGHT NOW: "+Vd(t)),r)', 'let n=[],r=betaSmart.wantsLife(on)?this.s.world:null,s=this.s.day,o=Bc();if(betaSmart.wantsPlace(on)&&n.push("Local context (only answer what was asked): "+Vd(t)),r)');
  section('let a=this.s.jokes.slice(-8),l=this.s.picked.slice(-5);', 'return this.s.hurt&&n.push(', '');
  // Retain rapport and goals in the UI, not as instructions to derail a topic.
  sub('Trust ${e.trust}/100, affection ${e.affection}/100, fun ${e.fun}/100.', '');
  sub('e.trust<30&&r.push("They were rude to you lately; be a little guarded until they are kind again."),','');
  sub('let i=[oi.prompt()];','let i=[];');
  sub('Bring it up playfully once if they have not tried yet.','Do not introduce this challenge as a topic. Only recognize it if their current message actually completes it or they ask about it.');
  sub('if they flirt, enjoy it but do not fall for them instantly; make them earn it.','let rapport develop at a mutually comfortable pace without making them prove themselves.');
  sub('t>=5&&r.push("You have inside jokes now: playfully bring up funny moments from your past chats."),','');
  sub('Come up with a cute nickname for them and use it; announce it once with [nick:NAME].','If a nickname arises naturally in this conversation and seems welcome, use it and add [nick:NAME]. Never force one.');
  // Ambient animation and app activity must not compete with the director.
  sub('t===_e&&e&&Math.random()<e&&(uf=i)', 't===_e&&e&&betaSmart.wantsApp(on)&&Math.random()<e&&(uf=i)');
  sub('if(!i||bn!=="home"||Tn||fo()||Rr||Date.now()-pv<4*6e4||dt.provider==="demo")return;', 'if(!i)return;if(!betaSmart.wantsApp(on)){uf=null;return}if(bn!=="home"||Tn||fo()||Rr||Date.now()-pv<4*6e4||dt.provider==="demo")return;');
  sub('!x4[i]||!th()||On.q<12', 'dt.provider!=="demo"||!x4[i]||!th()||On.q<12');
  sub('Xd(70,100)', 'Xd(30,42)');
  section('r.push("At the very end of every reply add one hidden tag', 'r.join(', '');
  section("n.push('BE HUMAN, NOT PERFECT:",'n.join(', '');
  section('i.push(`You are a person, not a puppet.', 'i.join(',
    'i.push("Energy "+Math.round((we.energy??1)*100)+"%. You can decline physical requests if tired or uncomfortable."),');
  section('HOW YOU LOOK RIGHT NOW (your 3D body, as the user sees it): wearing ', '${e.length?e.join(", "):"none of your usual pieces"}','Outfit (mention only if relevant): ');
  section('. You know this the way anyone knows what they have on.', '`}function la()', '.');
  // Use curated local options for supported languages and the existing Gv
  // fallback. Other languages still get a compact, localized suggestion call.
  sub('betaWelcome.welcomeChoices(betaContext())||await l6(dt,bt,{mode:cr(),bond:betaWelcome.conversationRule},betaWelcome.choiceContext(betaContext()))',
    'betaWelcome.welcomeChoices(betaContext())||(/^english/i.test(Wn())?null:await l6(dt,bt,{mode:cr()},betaWelcome.choiceContext(betaContext())))');
  sub('let r=M3(e,{...t,explicit:io(i)})+','let r=Ed()+"\\n"+(r6[t.mode]||r6.normal)+');
  sub('async ensureDay(e,t,n){let r=ml();','async ensureDay(e,t,n){return betaSmart.once(this,()=>this.makeDay(e,t,n))}async makeDay(e,t,n){let r=ml();');
  sub('un.s.undigested>=3&&un.digest','un.s.undigested>=6&&un.digest');
  sub('un.s.undigested&&dt.provider!=="demo"&&un.digest','un.s.undigested>=3&&dt.provider!=="demo"&&un.digest');
  sub('async digest(e,t,n){let r=t.slice(-8)', 'async digest(e,t,n){if(this.digesting)return [];this.digesting=true;let pending=this.s.undigested;try{return await this.collectFacts(e,t,n,pending)}finally{this.digesting=false}}async collectFacts(e,t,n,pending){let r=t.slice(-Math.min(16,2*pending))');
  sub('Already known about the user:\n${n.join(', 'Already known about the user:\n${betaSmart.memories(n.map(text=>({text})),r,10).map(p=>p.text).join(');
  sub('this.s.undigested=0;let o=new Date','let o=new Date');
  sub('h=j3(c||"");if(!h)return[];let u=Date.now()', 'h=j3(c||"");if(!h)return[];this.s.undigested=Math.max(0,this.s.undigested-pending);let u=Date.now()');
  return source;
}
