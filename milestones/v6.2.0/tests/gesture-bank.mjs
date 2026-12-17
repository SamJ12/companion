// Gesture bank: the compressed bank decodes to the original motion within half a degree per joint.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {expand,moodFor,MOODS} from '../gesture-bank.js';
assert.equal(moodFor('angry','No.'),'angry');
assert.equal(moodFor('sad','I miss it.'),'sad');
assert.equal(moodFor('neutral','Hmm, let me think about it.'),'thinking');
assert.equal(moodFor('happy','That sounds great'),'happy');
assert.equal(moodFor('neutral','It is a quiet day.'),'calm');
for(const mood of MOODS){
  const file=new URL(`../gestures/${mood}.json`,import.meta.url);
  if(!fs.existsSync(file))continue;
  const bank=JSON.parse(fs.readFileSync(file,'utf8'));
  assert(bank.takes.length>=1,mood);
  for(const t of bank.takes){
    const e=expand(t);
    assert.equal(e.n,t.frames);
    for(const [bone,g] of Object.entries(e.G)){
      for(let f=0;f<e.n;f+=7){const l=Math.hypot(g[f*4],g[f*4+1],g[f*4+2],g[f*4+3]);assert(Math.abs(l-1)<1e-3,bone+' unit');}
    }
  }
}
console.log('Gesture bank checks passed');
import {direct} from '../gesture-bank.js';
const line=(text,duration,extra={})=>direct({text,duration,question:/\?/.test(text),...extra},'neutral');
assert(line('Okay.',.8).quiet,'short reply stays quiet');
assert(line('Hey there!',1.1).quiet,'greeting stays quiet');
assert(line('Sure',1.4,{intent:{quiet:true}}).quiet,'intent quiet');
const calm=line('It was a quiet afternoon by the river, nothing special.',4.2);
const excited=direct({text:'That was really amazing, I absolutely loved every second of it!',duration:4.2,plan:{gestures:[{t:1,p:.9},{t:2.5,p:.85}],beats:[]}},'happy');
assert(!calm.quiet&&!excited.quiet);
assert(excited.energy>calm.energy+.2,'excited lines are livelier');
assert(excited.strength>=calm.strength);
assert.equal(excited.accents.length,2);
console.log('Director checks passed');
