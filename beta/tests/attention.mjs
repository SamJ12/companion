// node --test beta/tests/attention.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {glance,eyeShift,followCamera,normalizeTracks,idleFocus} from '../attention.js';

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

test('a shy glance starts with the eyes, then the chin, then returns eyes first',()=>{
  for(const fps of [24,30,60,120]){
    const s={wait:0},dt=1/fps;
    let eyeFirst=false,headHeld=false,tilt=0,down=0;
    for(let i=0;i<3*fps;i++){
      idleFocus(s,dt,true,'shy',()=>.01);
      assert.equal(s.last,'lower');
      if(s.eyeY<-.08&&Math.abs(s.p)<.01)eyeFirst=true;
      if(s.eyeY===0&&s.p<-.07)headHeld=true;
      tilt=Math.max(tilt,Math.abs(s.r));
      down=Math.min(down,s.p);
    }
    assert.ok(eyeFirst&&headHeld&&tilt>.06&&down<-.11);
    assert.deepEqual([s.r,s.p,s.y,s.eyeX,s.eyeY],[0,0,0,0,0]);
  }
});

test('idle poses vary and do not repeat or stack on an interruption',()=>{
  for(const mood of ['neutral','shy','angry','tired','happy','love','relaxed']){
    const s={wait:0};
    let prior,pose;
    for(let i=0;i<60*20;i++){
      idleFocus(s,1/60,true,mood,()=>.01);
      if(!s.move||s.move===pose)continue;
      assert.notEqual(s.last,prior);
      if(!s.move.eyes)assert.equal(Math.hypot(s.eyeX,s.eyeY),0);
      prior=s.last;pose=s.move;
    }
  }
  for(const at of [.14,.58,1.08,1.6]){
    const s={wait:0};
    let prev=0;
    for(let i=0;i<300;i++){
      idleFocus(s,1/60,i<60*at,'relaxed',()=>.01);
      assert.ok(Math.abs(s.y-prev)<.023);
      prev=s.y;
      if(i/60>at+.4)assert.deepEqual([s.y,s.p,s.r,s.eyeX,s.eyeY],[0,0,0,0,0]);
    }
    for(let i=0;i<60;i++)idleFocus(s,1/60,true,'happy',()=>.01);
    assert.equal(s.move,null);
  }
});

test('a turn across the rear seam, a bow, and a model switch cannot pull the head around',()=>{
  const model={},l={},a={idleGlances:true};
  const frame=(yaw,pitch)=>followCamera(l,model,1/60,.38,0,yaw,pitch,.65,0,a,true);
  frame(0,0);
  l.focus.wait=0;
  for(let i=0;i<42;i++)frame(0,0);
  assert.ok(l.focus.engaged>.1);
  for(let i=0;i<240;i++){
    const last=l.y;
    if(i<120)frame(i%2?-3.14:3.14,0);
    else frame(0,1.25);
    assert.ok(Math.abs(l.y-last)<.031);
  }
  assert.equal(l.focus.move,null);
  assert.ok(Math.hypot(l.y,l.p,l.r)<.00001);
  followCamera(l,{},1/60,0,0,0,0,1,0,a,true);
  assert.deepEqual([l.y,l.p,l.r,l.vy,l.vp,l.vr],[0,0,0,0,0,0]);
  assert.equal(l.focus.last,undefined);
});
