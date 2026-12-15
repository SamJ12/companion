import assert from 'node:assert/strict';
import {motionTempo,rememberTempo,gestureTiming,phaseRate,wallTime,advanceAge,compactPhrases,scratchRest} from '../rhythm.js';
const neutral={duration:5,wordCount:13,power:.5};
const styles=[0,.4,.99].map(r=>motionTempo(neutral,'present',{},()=>r));
assert(styles[0].tempo<styles[1].tempo&&styles[1].tempo<styles[2].tempo);
assert(motionTempo({...neutral,soft:true},'present').tempo<styles[2].tempo);
assert(motionTempo({...neutral,strong:true},'emphasis').tempo>=1.2);
assert.equal(rememberTempo({style:'brisk',run:2},'brisk').run,3);
assert.equal(motionTempo({...neutral,mode:'slow'},'present').tempo,.72);
assert.equal(motionTempo({...neutral,mode:'fast'},'present').tempo,1.48);
for(const [kind,path] of [...Object.entries(compactPhrases),['scratch',undefined],['present',undefined]]){
 const timing=gestureTiming(kind,path);
 for(const tempo of [.72,1,1.55]){
  const act={...timing,kind,tempo,age:0};let time=0;
  while(act.age<timing.release+timing.tail){act.age=advanceAge(act,1/240);time+=1/240;assert(time<12);}
  assert(Math.abs(time-wallTime(timing.release+timing.tail,timing,kind,tempo))<.025);
 }
}
assert(scratchRest.target[1]<-.8);
console.log('Body Rhythm timing tests passed');
