import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {install as welcome} from '../welcome-bridge.js';
import * as smart from '../smart-brain.js';
import * as claude from '../claude.js?v=536';

const code=smart.install(welcome(readFileSync(new URL('../base.js',import.meta.url),'utf8')));
test('pinned app compiles and keeps boundaries while limiting background work',()=>{
  new Function(code);
  assert.match(code,/Hard limits that never move/);
  assert.match(code,/You look young, so never flirt/);
  assert.match(code,/undigested>=6/);
  assert.match(code,/undigested>=3&&dt.provider/);
  assert.doesNotMatch(code,/this.mem.slice\(-25\)/);
  assert.match(code,/betaSmart.once\(this/);
});
test('retrieval preserves older matches, latest facts and non-Latin names, without editing the data',()=>{
  for(const name of ['Kiko','北海道','فاطمة']){
    const rows=[{text:'Friend '+name},...Array.from({length:59},(_,i)=>({text:'note '+i}))];
    const found=smart.memories(rows,'Remember '+name+'?');
    assert.equal(found.length,5);
    assert.equal(found[0],rows[0]);
    assert.equal(found.at(-1),rows.at(-1));
    assert.equal(rows.length,60);
  }
});
test('recap stays in user context and keeps the latest turns verbatim',()=>{
  const rows=Array.from({length:29},(_,i)=>({role:i%2?'assistant':'user',content:(i===0?'Kiko the cat [gesture:kick]':i===28?'How is Kiko?':'sample '+i)+' text'.repeat(65)}));
  const before=JSON.stringify(rows);
  const recent=smart.history(rows);
  assert.equal(recent.length,9);
  assert.match(recent[0].content,/Kiko the cat/);
  assert.doesNotMatch(recent[0].content,/gesture:kick/);
  assert.equal(recent[0].role,'user');
  assert.deepEqual(recent.slice(1),rows.slice(-8));
  assert.equal(JSON.stringify(rows),before);
  assert.equal(smart.history(recent),recent);
});
test('only stable instructions enter the direct Claude cache block',()=>{
  const state={bond:'current mood',outfit:'blue',gestures:[{id:'kiss'}],dances:[{id:'spin',name:'Spin'}]};
  const fixed=smart.fixed({name:'Sam',persona:'Kind',style:'Warm'},state,['happy'],'English','Family');
  const prompt=fixed+'\n'+smart.context(state);
  assert.match(fixed,/\[dance:id\]/);
  assert.match(fixed,/\[gesture:id\]/);
  assert.match(fixed,/\[happy\]/);
  assert.match(fixed,/\[moves:/);
  assert.match(fixed,/\[bond:/);
  const blocks=smart.claudeSystem('https://api.anthropic.com/v1','claude-haiku-5-5',prompt,fixed.length);
  assert.equal(blocks[0].cache_control.type,'ephemeral');
  assert.equal(blocks[0].text,fixed);
  assert.ok(!blocks[0].text.includes(state.bond));
  assert.ok(blocks[1].text.includes(state.bond));
  assert.equal(blocks[1].cache_control,undefined);
  assert.equal(smart.claudeSystem('https://example.invalid','claude-haiku-5-5',prompt,fixed.length),prompt);
});
test('read usage including cache without double counting',()=>{
  assert.deepEqual(smart.usage({usage:{input_tokens:10,output_tokens:5,cache_creation_input_tokens:25,cache_read_input_tokens:12}}),{input:47,cached:12,output:5});
  assert.deepEqual(smart.usage({usage:{prompt_tokens:120,completion_tokens:10,prompt_tokens_details:{cached_tokens:75}}}),{input:120,cached:75,output:10});
  assert.deepEqual(smart.usage({usageMetadata:{promptTokenCount:110,candidatesTokenCount:5,thoughtsTokenCount:10,cachedContentTokenCount:75}}),{input:110,cached:75,output:15});
  assert.equal(smart.usage({}),null);
});
test('daily generation deduplicates per character and can recover after a failure',async()=>{
  const life={},other={};let runs=0;
  const run=()=>++runs;
  assert.deepEqual(await Promise.all([smart.once(life,run),smart.once(life,run),smart.once(other,run)]),[1,1,2]);
  await assert.rejects(smart.once(life,()=>Promise.reject(Error('offline'))));
  assert.equal(await smart.once(life,run),3);
});

test('all six chat routes send the same reduced conversation; no cache fields on custom servers',async t=>{
  // Exercise the real serializers without the 3D runtime or a live account.
  const start=readFileSync(new URL('../start.js',import.meta.url),'utf8');
  const claudeRoute=start.match(/'(if\(r==="anthropic"\)return betaClaude.ask[^']+)'/)[1];
  const bundle=code.slice(code.indexOf('var s6=i=>'),code.indexOf('var to=i=>',code.indexOf('async function ui(')))
    .replace(/if\(r==="anthropic"\)\{if\(a=await fetch.*?\}if\(r==="gemini"\)/,claudeRoute+'if(r==="gemini")');
  const chat=new Function('betaSmart','betaClaude','setTimeout',
    'const Ed=()=>"English",eo=["happy"],h6=()=>"";'+bundle+';return Sd;')(smart,claude,()=>{});
  const requests=[];
  t.mock.method(globalThis,'fetch',async(url,opt)=>{
    requests.push(JSON.parse(opt.body));
    const text='[happy] Hi!';
    return Response.json({content:[{type:'text',text}],choices:[{message:{content:text}}],candidates:[{content:{parts:[{text}]}}]});
  });
  const rows=Array.from({length:29},(_,i)=>({role:i%2?'assistant':'user',content:'Line '+i+' '+('example '.repeat(20))}));
  for(const provider of ['anthropic','openai','openrouter','groq','deepseek','gemini','custom']){
    const cfg=provider==='custom'?{provider:'openai',base:'https://example.invalid/v1'}:{provider};
    const reply=await chat({...cfg,key:'test'},{name:'Sam',persona:'Kind',style:'Warm'},rows,{bond:'Current rapport',mode:'family'});
    assert.equal(reply,'[happy] Hi!');
    const body=requests.at(-1),sys=body.system||body.systemInstruction?.parts[0]?.text||body.messages[0].content;
    const history=body.contents||body.messages.filter(m=>m.role!=='system');
    assert.equal(history.length,9);
    assert.ok(JSON.stringify(history.at(-1)).includes('Line 28'));
    assert.match(JSON.stringify(sys),/Current rapport/);
    assert.match(JSON.stringify(sys),/CONTENT MODE: Family/);
    assert.equal(JSON.stringify(body).includes('cache_control'),provider==='anthropic');
  }
  assert.equal(requests.length,7);
});
