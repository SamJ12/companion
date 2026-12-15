import assert from 'node:assert/strict';
import {choreography,planActs} from '../choreography.js';
import {compactPhrases,isCompact,gestureTiming,wallTime} from '../rhythm.js';
const lib={...choreography,...compactPhrases};
const short={duration:1.8,wordCount:5,gestures:[{t:.8,p:.6}],marks:[]};
assert(isCompact(planActs(short,null,lib,()=>.1)[0].kind));
assert.equal(planActs({...short,quiet:true},null,lib,()=>.1).length,0);
const scratch=planActs({...short,duration:3,marks:[{kind:'scratch',at:1.5}]},null,lib,()=>.5)[0];
assert.equal(scratch.kind,'scratch');
assert(scratch.tempo>=.96&&scratch.tempo<=1.14);
const long={duration:14,wordCount:36,marks:[{kind:'present',at:2},{kind:'emphasis',at:6},{kind:'contrast',at:10}],gestures:[]};
const acts=planActs(long,null,lib,()=>.9);
assert(acts.length>=2);
for(let i=1;i<acts.length;i++){const a=acts[i-1],t=gestureTiming(a.kind,lib[a.kind]);assert(acts[i].start>=a.start+wallTime(t.release+t.tail,t,a.kind,a.tempo)+.099);}
console.log('Body Rhythm planner checks passed');
