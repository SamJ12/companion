// Run with node --test beta/tests/welcome.mjs. Uses synthetic memories and a
// stub writer. No network, stored profiles, keys or paid model calls.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {install} from '../welcome-bridge.js';
import {arrive, plan, prompt, quiet, unwelcoming, reply, welcomeChoices} from '../welcome.js';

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
test('one relevant unfinished story, no unrelated chat, score or key sent to writer',async()=>{
  const c=setup();
  c.demo=false;c.state.hooks=[{id:'one',t:Date.now(),kind:'unfinished',text:'The mystery of the runaway red kite'}];
  c.history=[{role:'user',content:'Unrelated personal detail'}];
  c.state.streak=7;c.key='never-send';let req;
  c.ask=async r=>{req=r;return '[happy] Good to see you again! [relaxed] Where did that red kite end up?'};
  await arrive(c,'launch');
  assert.match(req.input,/runaway red kite/);
  assert(!/never-send|Unrelated|streak/.test(req.input));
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
test('brief reopens use distinct local lines and a short tab switch stays quiet',async()=>{
  const c=setup();c.demo=false;c.ask=async()=>assert.fail('unexpected writer call');
  c.state.lastSeen=Date.now();
  await arrive(c,'resume');assert(!c.seen.length);
  for(let i=0;i<4;i++)await arrive(c,'launch');
  assert.equal(new Set(c.seen.map(x=>x.line)).size,4);
  assert(c.seen.every(x=>!x.spoken));
});
test('a late response cannot greet over a reply or consume a memory',async()=>{
  const c=setup();c.demo=false;
  let valid=true; c.valid=()=>valid;
  c.ask=async()=>{valid=false;return '[happy] Good to see you!'};
  await arrive(c,'launch');
  assert.equal(c.seen.length,0);assert.equal(c.state.welcomes,undefined);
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
test('a failed writer falls back locally, and an invitation requires a user tap',async()=>{
  const c=setup();c.demo=false;c.ask=async()=>{throw Error('offline')};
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
