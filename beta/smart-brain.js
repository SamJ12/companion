// Do retrieval and history compression on this device. No separate model,
// embeddings service, new credentials or changes to the saved transcript.
const stop=new Set('a an the and with what that this from about remember tell your you for are was have how can please know und ich das die der den ein ist wie mir du von'.split(' '));
function terms(text){
  const words=String(text).normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  return new Set(words.flatMap(w=>{
    if(stop.has(w))return [];
    if(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(w))
      return Array.from(w).slice(1).map((_,i)=>w.slice(i,i+2));
    return w.length>1||/\d/.test(w)?[w]:[];
  }));
}
function rank(rows,query,text){
  const wanted=terms(query.slice(-1600));
  return rows.map((row,index)=>{
    let score=0;
    for(const word of terms(text(row)))if(wanted.has(word))score+=word.length>4?2:1;
    return {row,index,score};
  }).sort((a,b)=>b.score-a.score||b.index-a.index);
}
export function memories(rows,query,limit=5){
  const ranked=rank(rows,query,r=>r.text);
  // Retain a recent fact even when the last message is only "yes".
  const picks=new Set(rows.slice(-1));
  for(const {row} of ranked)if(picks.size<limit)picks.add(row);
  return rows.filter(r=>picks.has(r));
}
const clean=s=>s.replace(/\[(?:dance|gesture|moves?|choices?|bond|scene|nick|quest|moment|talk):[^\]]*\]/gi,'').replace(/\s+/g,' ').trim();
function excerpt(s,n){
  const text=clean(s);
  return text.length<=n?text:text.slice(0,n-1).replace(/\s+\S*$/,'')+'…';
}
export function history(rows){
  if(rows.length<=9)return rows;
  // rows are normalized user/assistant pairs ending in the current user.
  let start=rows.length-9;
  while(start>0&&rows[start].role!=='user')start--;
  const recent=rows.slice(start);
  const old=rows.slice(0,start);
  const pairs=[];
  for(let i=0;i<old.length;i+=2){
    if(old[i].role==='user')pairs.push({q:old[i].content,a:old[i+1]?.content||''});
  }
  const query=recent.slice(-3).map(r=>r.content).join(' ');
  const recap=rank(pairs,query,p=>p.q+' '+p.a).slice(0,2).sort((a,b)=>a.index-b.index)
    .map(({row})=>'User: '+excerpt(row.q,130)+' / Companion: '+excerpt(row.a,95)).join('\n');
  if(!recap)return recent;
  if(recap.length+90>=JSON.stringify(old).length)return rows;
  // Historical user text stays at user privilege, outside system instructions.
  return [{role:'user',content:'Earlier excerpts for context only (already answered):\n'+recap+'\nConversation continues:\n'+recent[0].content},...recent.slice(1)];
}

export function fixed(person,state,emotions,language,mode){
  const lines=[
    language.trim(),`You are ${person.name}. ${person.persona}\nVoice: ${person.style}`,
    person.backstory&&'Past, only if relevant: '+person.backstory,
    mode,
    'Speak 1–3 short natural sentences. No markdown, lists or emoji. React to their latest words and tone. Stay on topic, add a personal take or a genuine follow-up. Let mood and memories color the delivery without reciting them. Have opinions.',
    'Always glad to hear from them in your own way, even when gruff. No guilt, pressure or teasing about visits, gaps, silence, tasks or other characters. Respect boundaries and topic changes. No repeated greetings.',
    'If unsure, ask rather than invent memories. You can disagree and have a mood of your own. Be attentive to small details. Let them finish a thought, then respond directly, without steering every turn toward a question or activity.',
    'Start EVERY sentence with one fitting emotion: '+emotions.map(x=>'['+x+']').join(' ')+'.',
    'End with hidden tags. Rate their last message from -2 to 2 per trait, e.g. [bond:trust=1,affection=0,fun=2,flirt=0,support=0,banter=1].',
    'Suggest 3 distinct next lines in THEIR voice (2–6 words each): [moves: talk: text | curious: text | play: text] (also comfort, chill, share, flirt). For a direct question use [choices: answer | answer | answer] instead.'
  ];
  if(state.dances?.length)lines.push('For dance requests append one [dance:id]. Name dances naturally. IDs: '+state.dances.map(d=>d.id.replaceAll('_',' ').toLowerCase()===d.name.toLowerCase()?d.id:d.id+'='+d.name).join(', ')+'.');
  if(state.gestures?.length)lines.push('Rarely append [gesture:id] when fitting. IDs: '+state.gestures.map(g=>g.id).join(', ')+'.');
  if(state.sceneOk)lines.push('Only when surroundings actually change append [scene: place, time, weather, no people] once.');
  if(state.secretOk)lines.push('For a real confidence or gossip append [talk:secret].');
  return lines.filter(Boolean).join('\n');
}
export function context(state){
  return [state.bond,state.outfit,state.lastDance&&'Last dance: '+state.lastDanceName+'. Vary on request.',
    state.tired&&'Out of breath from dancing. You may need a break.',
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
    'let prefix=n.probe?"Answer briefly.":smartFixed(e,{...n,explicit:io(i)}),r=await Promise.race([ui(i,n.probe?prefix:prefix+"\\n"+betaSmart.context(n),s6(betaSmart.history(o6(t.slice(-30)))),260,n.probe?0:prefix.length)');
  sub('async function ui(i,e,t,n){','async function ui(i,e,t,n,stable=0){');
  sub('l=await a.json().catch(()=>({})),a.ok&&(l.choices','l=betaSmart.measure(await a.json().catch(()=>({}))),a.ok&&(l.choices');
  sub('l=await a.json().catch(()=>({})),a.ok&&l.candidates','l=betaSmart.measure(await a.json().catch(()=>({}))),a.ok&&l.candidates');
  sub('this.mem.slice(-25).map(s=>s.text)','betaSmart.memories(this.mem,on.slice(-3).map(m=>m.content).join(" ")).map(s=>s.text)');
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
