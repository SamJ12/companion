import assert from 'node:assert/strict';
import {choreography,pace,planActs,supportValues} from '../choreography.js';
import {gestureTiming,wallTime} from '../rhythm.js';
const calm={duration:4,wordCount:9,soft:true,gestures:[{t:1.5,p:.5}],marks:[{kind:'gentle',at:1.5}]};
const excited={...calm,soft:false,strong:true,wordCount:16,marks:[{kind:'emphasis',at:1.5}]};
assert(pace(calm)<pace(excited));assert.equal(pace(calm,'slow'),.72);assert.equal(pace(calm,'fast'),1.48);assert.deepEqual(planActs({...calm,quiet:true},null,choreography),[]);
const [p]=planActs(excited,null,choreography,()=>.2);assert(Math.abs(p.start+wallTime(.68,gestureTiming('emphasis',choreography.emphasis),'emphasis',p.tempo)-p.target)<.05);
for(const a of Object.values(choreography)){assert(a.both);for(const keys of [a.keys,a.support])assert(keys.every((k,i)=>k.length===8&&(!i||k[0]>keys[i-1][0])));assert.equal(a.keys.at(-1)[0],a.support.at(-1)[0]);}
assert(supportValues('point',[.4,.2,.5],1)[1]<supportValues('present',[.4,.2,.5],1)[1]);
console.log('Gesture Harmony planner checks passed');
