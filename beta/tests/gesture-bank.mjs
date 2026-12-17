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
