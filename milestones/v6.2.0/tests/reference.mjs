import assert from 'node:assert/strict';
import {planLine,poses,names} from '../reference.js';
const seq=[.1,.7,.3,.9,.5,.2,.8,.4];let i=0;const random=()=>seq[i++%seq.length];
const accents=[{t:1.1,p:.8},{t:3.2,p:.7},{t:5.6,p:.9},{t:7.4,p:.6}];
const line=(text,d,extra={})=>({text,duration:d,beats:[],gestures:accents,...extra});
assert.equal(Object.keys(names).length,8);
for(const pose of Object.values(poses))for(const arm of [pose.lead,pose.other])if(arm){
  assert.equal(arm.p.length,3);assert.equal(arm.f.length,3);assert.equal(arm.n.length,3);
}
assert.deepEqual(planLine(line('Okay.',.6,{quiet:true}),[],random),[]);
const think=planLine(line('Hmm, let me think about that one for a second.',8),[],random);
assert.equal(think[0].pose,'think');
assert(think.every((e,k)=>k===0||e.at-think[k-1].at>=1.2),'poses are spaced out');
assert(think.every((e,k)=>k===0||e.pose!==think[k-1].pose),'no pose twice in a row');
const count=planLine(line('There are two reasons, and both of them matter a lot to me.',8),[],random);
assert(count.some(e=>e.pose==='count'));
const shrug=planLine(line('Who knows, it could go either way.',4),[],random);
assert.equal(shrug[0].pose,'shrug');
assert(planLine(line('So this is a long sentence that keeps going without many accents at all.',12,{gestures:[]}),[],random).length>=3,'long lines keep moving');
console.log('Reference engine checks passed');
import {shapes} from '../fingers.js';
for(const [name,shape] of Object.entries(shapes)){
  assert.equal(shape.c.length,4,name);assert.equal(shape.s.length,4,name);assert.equal(shape.t.length,3,name);
}
// Natural hands cascade: the little finger is never straighter than the index.
for(const [name,shape] of Object.entries(shapes))if(!['chin','point','lpoint'].includes(name))
  assert(shape.c[3][1]>=shape.c[0][1],name+' cascades');
for(const pose of Object.values(poses))for(const arm of [pose.lead,pose.other])if(arm)assert(shapes[arm.hand],arm.hand);
console.log('Expressive hand checks passed');
