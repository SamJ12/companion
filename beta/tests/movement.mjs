// node --test beta/tests/movement.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {glance,eyeShift,followCamera,normalizeTracks} from '../attention.js';
import {delivery,clipSpeed,layerTiming,gestureTiming} from '../pacing.js';
import {intention,names,schedule} from '../gestures.js';
import {phrases} from '../phrases.js';
import {plan} from '../conversation.js';

test('a change of gaze starts at rest, eyes first, with no mid-turn kick',()=>{
  for(const pulse of [eyeShift,glance]){
    assert.equal(pulse(0),0);
    assert.ok(pulse(.001)<.00001);
    assert.equal(pulse(1.02),0);
    for(const fps of [30,60,120]){
      let last=0;
      for(let i=0;i<2*fps;i++){
        const turn=(pulse===glance ? .17 : .095)*pulse(i/fps);
        assert.ok(Math.abs(turn-last)*fps<1.01);
        last=turn;
      }
    }
  }
  assert.ok(eyeShift(.12)>glance(.12));
  assert.ok(eyeShift(.62)<glance(.62));
});

test('limited tracking yields to a glance, drops at the rear and smoothly returns',()=>{
  const ends=[];
  for(const fps of [24,30,60,120]){
    const l={},model={};
    const aim=(yaw,away,seconds)=>{
      for(let i=0;i<fps*seconds;i++){
        const last=l.y??0;
        followCamera(l,model,1/fps,yaw,.8,0,0,1,away);
        assert.ok(Math.abs(l.y)<=.520001&&Math.abs(l.p)<=.300001);
        assert.ok(Math.abs(l.y-last)*fps<1.6);
      }
    };
    aim(.88,0,1);assert.ok(l.y>.51);
    aim(.88,1,1);assert.ok(l.y<.10);
    for(const yaw of [3.13,-3.13]){aim(yaw,0,1);assert.ok(Math.abs(l.y)<.001);}
    aim(-.4,0,.5);assert.ok(l.y<-.34);ends.push(l.y);
    followCamera(l,{},1/fps,0,0,0,0,1,0);
    assert.equal(l.y,0);assert.equal(l.p,0);
  }
  assert.ok(Math.max(...ends)-Math.min(...ends)<1e-8);
});

test('rounded chest keys no longer skip interpolation and translations stay intact',()=>{
  const q=[.001905,-.005101,-.0214,.9998,0,0,0,0],p=[2,3,4];
  const target=[.002488,-.001985,-.014454,.99989];
  const dot=()=>target.reduce((s,n,i)=>s+n*q[i],0);
  assert.ok(dot()>1);
  normalizeTracks([{name:'chest.quaternion',values:q},{name:'hips.position',values:p}]);
  assert.ok(dot()<1);
  assert.ok(Math.abs(Math.hypot(...q.slice(0,4))-1)<1e-8);
  assert.deepEqual(q.slice(4),[0,0,0,1]);assert.deepEqual(p,[2,3,4]);
});

test('delivery, emotion, nearby stresses and breathing space affect pace independently',()=>{
  const text='I thought I could show you how this works';
  const line={duration:3};
  const speed=(mode,line)=>delivery(mode,text,line,false).energy;
  const normal=speed('adaptive',line);
  assert.ok(speed('adaptive',{duration:6})<normal&&speed('adaptive',{duration:2})>normal);
  assert.ok(speed('adaptive',{...line,soft:true})<normal);
  assert.ok(speed('adaptive',{...line,strong:true})>normal);
  assert.ok(speed('energetic',line)>normal);
  assert.ok(delivery('adaptive',text,line,true).energy<normal);
  function rates(mode){
    line.pace=delivery(mode,text,line,false);
    const layer={timing:layerTiming(line,1)};
    return [[0,0,1],[0,0,0],[1,.85,0]].map(args=>clipSpeed(layer,line,...args));
  }
  const [rest,plain,stress]=rates('adaptive');
  assert.ok(rest<plain&&plain<stress);
  assert.deepEqual(rates('regular'),[1,1,1]);
  assert.equal(rates('relaxed')[1],.86*.94);
});

test('all gesture paths move forward, arrive on the cue and change speed continuously',()=>{
  for(const kind of Object.keys(names)){
    const path=phrases[kind],release=path?path.keys.at(-1)[0]-.48:2;
    for(const energy of [-1,0,1])for(const variation of [0,1]){
      const clock=gestureTiming(kind,path,{mode:'adaptive',energy},release,.92,variation);
      if(path)assert.ok(Math.abs(clock.sample(clock.lead)-path.keys[2][0])<1e-8);
      assert.ok(Math.abs(clock.sample(clock.duration)-(release+1.24))<1e-8);
      let prev;
      for(let i=1;i<clock.duration*240;i++){
        const v=240*(clock.sample(i/240)-clock.sample((i-1)/240));
        assert.ok(v>.5&&v<1.8,kind);
        if(prev)assert.ok(Math.abs(prev-v)<.06,kind);
        prev=v;
      }
    }
  }
});

test('timing moves the start of the gesture while leaving speech and cue times alone',()=>{
  for(const [text,hit] of [
    ['After the break let me show you the result.',2.8],
    // The emphasis on "how" is within 450 ms of "you" and takes priority.
    ['After the break let me show you how it works.',3.2]
  ]){
    const starts=Array.from(text,(_,i)=>i/10);
    const onsets=[];
    for(const mode of ['regular','energetic']){
      const line=Object.assign(plan(text,5,'neutral',null,starts),intention(text,5,'neutral',starts));
      line.pace=delivery(mode,text,line,false);
      const original=JSON.stringify(line.beats);
      schedule({age:1},line);
      const {start,timing}=line.pending[0];
      assert.ok(Math.abs(start+timing.clock.lead-hit)<1e-8);
      assert.equal(JSON.stringify(line.beats),original);assert.equal(line.duration,5);
      onsets.push(start);
    }
    assert.ok(onsets[1]>onsets[0]);
  }
  assert.ok(intention('Hey!',.6,'happy').quiet);
});
