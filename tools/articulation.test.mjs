import assert from 'node:assert/strict';
import {score, pose, audioTrack} from '../src/articulation.js';
const {frames,total}=score('Maybe, blue moon!');
assert.deepEqual(pose(frames,0),{});
assert.deepEqual(pose(frames,0,()=>true),{viseme_PP:1});
assert.deepEqual(pose(frames,total+1),{});
assert.equal(score('phone').frames[0].p,'FF');
assert.equal(score('think').frames[0].p,'TH');
assert.equal(score('moon').frames[1].p,'ou');
const timed=score('me',14,[.1,.2],[.2,.4]);
assert.equal(timed.total,.4);
assert.deepEqual(pose(timed.frames,.05),{});
assert.ok(pose(timed.frames,.35).ih);
assert.ok(Object.keys(pose(score('ao').frames,.075)).length===2);
for(let t=0;t<total;t+=.005) {
  const values=Object.values(pose(frames,t));
  assert.ok(values.every(x=>Number.isFinite(x)&&x>=0&&x<=1));
}
const pcm=new Float32Array(1000);
pcm.fill(.4,100,400);
pcm.fill(.4,600,900);
const track=audioTrack({sampleRate:1000,getChannelData:()=>pcm},'ah oh');
assert.deepEqual(track(.5),{});
assert.ok(track(.2).aa);
assert.deepEqual(track(1),{});
console.log('Articulation checks passed');
