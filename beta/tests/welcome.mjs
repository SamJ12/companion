// Run with node --test beta/tests/welcome.mjs. Uses synthetic memories and a
// stub writer. No network, stored profiles, keys or paid model calls.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {install} from '../welcome-bridge.js';
import {Voice} from '../voice.js';
import {arrive, plan, prompt, quiet, unwelcoming, reply, welcomeChoices, prepare, environment} from '../welcome.js';

const day=86400000;
function setup(persona='Warm, playful'){
  const state={lastSeen:Date.now()-day,jokes:[],hooks:[],follow:[],moods:[]};
  const seen=[];
  const life={s:state,noteOpen(){const gap=Date.now()-state.lastSeen;state.lastSeen=Date.now();return gap;},persist(){}};
  return {state,life,seen,id:'sample',msgs:7,stage:3,dances:[],profile:{name:'Mira',persona,style:'Short'},
    history:[],language:'English',valid:()=>true,show:(line,spoken)=>seen.push({line,spoken}),demo:true};
}
test('pinned app accepts the bridge and keeps visit scores out of ordinary speech',()=>{
  const code=install(readFileSync(new URL('../base.js',import.meta.url),'utf8'));
  new Function(code);
  assert(!code.includes('Talked ${e.msgs} times'));
  assert(!code.includes('cooler and more guarded'));
  assert(!code.includes('testing whether they are worth your time'));
  assert(!code.includes('un.pickOpeners('));
  assert(!code.includes('un.openerPrompt('));
});
test('adversarial and action-bearing welcomes never reach speech or trigger actions',async()=>{
  for(const sample of ['[happy] Nothing better to do?','[angry] You again?','Hey, seven days straight!','[happy] No life?',
    'You owe me a visit!','Glad you came! [dance:rumba]','[relaxed] Schon wieder hier?','Hast du nichts Besseres zu tun?',
    '[happy] Great to see you. [gesture:kick]','[happy] Why are you here?','[relaxed] I was waiting for you.']){
    const c=setup('Stubborn and sarcastic');
    c.demo=false;c.ask=async()=>sample;
    await arrive(c,'launch');
    assert.equal(c.seen.length,1);assert.notEqual(c.seen[0].line,sample);
    assert(!unwelcoming(c.seen[0].line),c.seen[0].line);
    assert.notEqual(reply(c,'Hello Mira',sample),sample);
  }
  assert(!unwelcoming('[happy] Good to see you again!'));
  assert.equal(reply(setup(),'What did you mean?', '[sad] I’m upset.'),'[sad] I’m upset.');
});
test('one relevant unfinished story is prepared before return, no unrelated chat, score or key sent to writer',async()=>{
  const c=setup();
  c.demo=false;c.state.hooks=[{id:'one',t:Date.now(),kind:'unfinished',text:'The mystery of the runaway red kite'}];
  c.history=[{role:'user',content:'Unrelated personal detail'}];
  c.state.streak=7;c.key='never-send';c.canPrepare=()=>true;let req,calls=0;
  c.ask=async r=>{req=r;calls++;return '[happy] Good to see you again! [relaxed] Where did that red kite end up?'};
  assert.equal(await prepare(c),true);
  assert.match(req.input,/runaway red kite/);
  assert(!/never-send|Unrelated|streak/.test(req.input));
  await arrive(c,'launch');
  assert.equal(calls,1);
  assert.match(c.seen[0].line,/red kite/);
  assert(!JSON.stringify(c.state.welcomes).includes('kite'));
  assert.notEqual(plan(c).id,'unfinished');
  await quiet(c,false);assert.equal(c.seen.length,1);
});
test('rough days, topic changes and private details do not become conversation bait',()=>{
  for(const text of ['I am exhausted','My password is 123456','Please change the topic','I was at the hospital']){
    const c=setup();c.lastTalk=Date.now();c.history=[{role:'user',content:text}];
    c.state.jokes=[{text:'Throwback to the bike race'}];c.dances=['Rumba'];c.cards=true;
    const p=plan(c);
    assert(p.gentle,text);assert(!p.detail);assert(!prompt(c,p).input.includes(text));
  }
});
test('refreshes get a fresh hook rather than the same generic welcome',async()=>{
 const c=setup();c.demo=false;
 const lines=['[happy] Hey! What music would you put on a road trip?','[relaxed] I think breakfast for dinner is underrated.','[happy] Imagine inventing a gadget just for fun.'];
 let calls=0;c.ask=async()=>lines[calls++];
 c.state.lastSeen=Date.now();
 await arrive(c,'resume');assert(!c.seen.length);
 for(let i=0;i<3;i++)await arrive(c,'launch');
 assert.equal(calls,3);assert.equal(new Set(c.seen.map(x=>x.line)).size,3);
 assert(c.seen.every(x=>x.spoken));
 assert(c.seen.every(x=>!/take it slow/i.test(x.line)));
});
test('a pending writer never greets over a new user message',async()=>{
 const c=setup();c.demo=false;let valid=true;
 c.valid=()=>valid;
 c.ask=async()=>{valid=false;return '[happy] Hey! What song gets you moving?'};
 await arrive(c,'launch');
 assert.equal(c.seen.length,0);assert.equal(c.state.welcomes,undefined);
 valid=true;c.state.lastSeen=Date.now()-day;
 c.ask=async()=> '[happy] Hey! What song gets you moving?';
 await arrive(c,'launch');
 assert.equal(c.seen.length,1);assert(c.seen[0].spoken);
});
test('first meeting, returning voice, language, and character isolation',async()=>{
  const p=setup('Stubborn'),q=setup('Shy and reserved');
  p.custom=true;p.intro='[happy] Glad you’re here, captain.';p.msgs=0;
  q.language='German';
  await arrive(p,'launch');await arrive(q,'launch');
  assert.match(p.seen[0].line,/captain/);assert.notEqual(p.state.welcomes,q.state.welcomes);
  assert.equal(plan(p).v,'dry');assert.equal(plan(q).v,'quiet');
  assert.match(q.seen[0].line,/freue|[Ss]chön|gern/);
  assert(!q.seen[0].line.includes('captain'));
});
test('the offline opener preserves optional activity invitation and requires a user tap',async()=>{
  const c=setup();c.demo=false;c.ask=async()=>'';
  c.cards=true;
  const rnd=Math.random;
  try{
    let seed=41;Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let i=0;i<80;i++){
      c.state.lastSeen=Date.now()-day;await arrive(c,'launch');
      if(c.state.welcomes.at(-1).id==='cards')break;
    }
  }finally{Math.random=rnd;}
  assert.match(c.seen.at(-1).line,/Mind Cards/);
  assert.equal(welcomeChoices(c)[0].act,'openCards');
  c.msgs++;assert.equal(welcomeChoices(c),null);
});

test('one idle contribution stays on the current subject and respects a goodbye',async()=>{
  const c=setup(),requests=[];
  c.demo=false;c.lastTalk=Date.now();
  c.history=[{role:'user',content:'I started restoring a vintage car'},{role:'assistant',content:'That sounds like a project.'}];
  c.ask=async req=>{requests.push(req);return '[relaxed] There is something satisfying about bringing an old engine back to life.'};
  await quiet(c,false);await quiet(c,false);
  assert.equal(requests.length,1);assert.equal(c.seen.length,1);
  assert.match(requests[0].input,/vintage car/);
  assert.match(requests[0].input,/That sounds like a project/);
  c.msgs++;c.history.push({role:'user',content:'Goodbye'});
  await quiet(c,false);assert.equal(requests.length,1);
});

test('permission-gated location and major weather changes are distinct candidates, never coordinates',()=>{
 const c=setup(),now=new Date(2026,11,15,12).getTime();
 const before=environment({t:now-3600000,city:'Berlin',weather:'15°C, clear sky',lat:52,lon:13},now-3600000);
 assert.equal(before.city,'Berlin');assert.equal(before.lat,undefined);
 assert.equal(environment({t:now-3600000,city:'Berlin',weather:'Rain'},now),null);
 c.state.welcomeEnvironment=before;c.environment=environment({t:now,city:'Hamburg',weather:'5°C, snow'},now);
 const old=Math.random;Math.random=()=>0;
 try{
   assert.equal(plan(c,now).id,'newPlace');
   c.environment=environment({t:now,city:'Berlin',weather:'5°C, snow'},now);
   assert.equal(plan(c,now).id,'weatherShift');
   c.environment=null;
   assert(!['newPlace','weatherShift'].includes(plan(c,now).id));
   c.switching=true;c.previousCharacter={name:'Luna',at:now};
   assert.equal(plan(c,now).id,'characterSwitch');
   assert.match(plan(c,now).tail,/Luna/);
 }finally{Math.random=old}
});
test('first meetings use bounded local speech without an API roundtrip',async()=>{
 const c=setup();c.msgs=0;c.demo=false;
 c.ask=async()=>assert.fail('opening must not wait on a model');
 await arrive(c,'launch');
 assert.equal(c.seen.length,1);assert(c.seen[0].spoken);
 const words=c.seen[0].line.replace(/\[[^\]]*\]/g,'').trim().split(/\s+/);
 assert(words.length<=34);
 assert((c.seen[0].line.match(/[.!?]/g)||[]).length<=3);
 const arabic=setup();arabic.language='Darija';arabic.demo=false;arabic.ask=async()=>'';
 await arrive(arabic,'launch');assert.match(arabic.seen[0].line,/[\u0600-\u06ff]/);
});

test('an opener is not recorded until playback is accepted',async()=>{
 const c=setup();let start;
 c.show=(line,spoken,save,prepared,onStarted)=>{assert(spoken);assert(save);start=onStarted;return false};
 await arrive(c,'launch');
 assert.equal(c.state.welcomes,undefined);
 assert.equal(welcomeChoices(c),null);
 start();start();assert.equal(c.state.welcomes.length,1);
});
test('welcome and ordinary replies use the same voice/body and caption path',()=>{
 const code=install(readFileSync(new URL('../base.js',import.meta.url),'utf8'));
 assert(code.includes('De.unlock();Fn(line,valid,prepared).catch(console.warn)'));
 assert(code.includes('De.onPlay=y=>{p=!0,e===Cn&&OR(f.text,y)}'));
 assert(code.includes('await De.speak(f.text,{automatic:typeof betaValid'));
 assert(code.includes('we.queueTalk(m)'));
 assert(!code.includes('if(prepared){const part=E3(line)[0]'));
 assert(!code.includes('Tap to hear the welcome'));assert(!code.includes('betaAudioReady'));assert(!code.includes('betaPlayback'));
 new Function(code);
});

test('old negative mood and relationship score do not dominate openings',()=>{
 const c=setup();
 c.state.moods=[{t:Date.now()-60000,mood:'sad'}];
 c.state.lastEnd={t:Date.now()-60000,warm:-3};
 c.lastTalk=Date.now();c.history=[{role:'user',content:'I am building a guitar'}];
 assert.equal(plan(c).gentle,false);assert.equal(plan(c).id,'resumeThread');
 c.history=[{role:'user',content:'I am exhausted'}];
 c.lastTalk=Date.now()-3*3600000;
 assert.equal(plan(c).gentle,false);
});
test('repeated comfort lines are rejected and fallback remains interesting',async()=>{
 const c=setup();c.demo=false;c.lastTalk=Date.now();
 c.history=[{role:'user',content:'I am exhausted'}];
 c.ask=async()=> '[happy] I’m here if you want to take it slow.';
 for(let i=0;i<5;i++)await arrive(c,'launch');
 assert.equal(new Set(c.seen.map(x=>x.line)).size,5);
 assert(c.seen.every(x=>!/take it slow/i.test(x.line)));
 assert(c.seen.every(x=>x.spoken));
});

test('automatic audio tries Web Audio and then native media with the same generated clip',async()=>{
 const v=Object.create(Voice.prototype),buf={duration:2};let media=0,silent=0;
 v.stops=0;v.cancelled=false;v.ctx={state:'running'};
 v.resumeForPlayback=async()=>v.ctx.state==='running';
 v.playMedia=async(b,text)=>{assert.equal(b,buf);assert.equal(text,'Hello');media++;return true};
 v.mouthOnly=async()=>silent++;
 assert.equal(await v.automaticBuffer(buf,'Hello'),false);
 assert.equal(media,0);assert.equal(silent,0);
 v.ctx.state='suspended';
 assert.equal(await v.automaticBuffer(buf,'Hello'),true);
 assert.equal(media,1);assert.equal(silent,0);
 v.playMedia=async()=>false;
 assert.equal(await v.automaticBuffer(buf,'Hello'),true);
 assert.equal(silent,1);
});
test('native media rejection cleans up the clip and never begins animation',async()=>{
 const v=Object.create(Voice.prototype);let released=0,paused=0,played=0;
 v.stops=0;v.cancelled=false;v.avatar={setTalking(){assert.fail('blocked media must not animate') }};
 v.makeMedia=()=>({audio:{play(){played++;return Promise.reject(Error('NotAllowedError'))},pause(){paused++},removeAttribute(){},load(){}},release(){released++}});
 assert.equal(await v.playMedia({duration:2},'Hello'),false);
 assert.equal(played,1);assert.equal(paused,1);assert.equal(released,1);assert.equal(v.mediaStop,null);
});
test('automatic cloud requests still reach the selected provider before audio readiness is decided',async()=>{
 const v=Object.create(Voice.prototype);let prepared=0,called=0;
 v.cfg={engine:'fish'};v.avatar={};v.muted=false;v.kept=async()=>null;
 v.prepareAutomaticAudio=()=>prepared++;
 v.speakCloud=async(text,automatic)=>{assert.equal(text,'Hello');assert.equal(automatic,true);called++};
 v.mouthOnly=()=>assert.fail('voice must not be discarded before trying playback');
 await v._speak('Hello',{automatic:true});
 assert.equal(prepared,1);assert.equal(called,1);
});
test('a stopped native clip cannot play later on user interaction',async()=>{
 const v=Object.create(Voice.prototype);let released=0,resolvePlay;
 v.stops=0;v.cancelled=false;
 v.makeMedia=()=>({audio:{play(){return new Promise(r=>{resolvePlay=r})},pause(){},removeAttribute(){},load(){}},release(){released++}});
 const pending=v.playMedia({duration:2},'Hello');v.cancelled=true;v.stops++;v.mediaStop();resolvePlay();
 assert.equal(await pending,true);assert.equal(released,1);assert.equal(v.mediaStop,null);
});
