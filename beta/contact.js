import {fit} from './contact-fit.js?v=flow52';

// Contact runs after idle, stance, speech, fingers and gesture IK, before
// normalized bones are copied to the render skeleton. The mixer's clean
// pose is untouched. Only corrective rotations carry over to the next frame.
const rigs=new WeakMap();

function setup(arm,V,Q){
  arm.S=new V();arm.E=new V();arm.W=new V();arm.previous=new V();
  arm.elbow=new V();arm.wrist=new V();
  arm.rotation=[new Q(),new Q(),new Q()];
  arm.offset=[new V(),new V(),new V()];
  arm.gradient=[new V(),new V(),new V()];
  arm.hinge=new V();arm.direction=new V();
  arm.point=new V();arm.normal=new V();arm.sample=new V();
  arm.temp=new V();arm.quat=new Q();
  arm.parents=[new Q(),new Q(),new Q()];
  arm.lastGap=0;arm.bounce=0;arm.speed=0;arm.cooldown=0;
}

export function prepare(a){
  // Optional data on an imported rig must never prevent loading it.
  try{
    const rig=fit(a);
    if(!rig?.arms.length||!rig.volumes.length)return;
    const root=a.vrm.scene;
    for(const arm of rig.arms)setup(arm,root.position.constructor,root.quaternion.constructor);
    rig.temp=root.position.clone();
    rigs.set(a.vrm,rig);
    return rig;
  }catch(error){
    console.warn('Body contact unavailable on this rig',error);
  }
}

// Reduced linear skinning of surface points using each model's weights.
function skin(v,tmp){
  v.p.set(0,0,0);
  for(const b of v.bind){
    tmp.copy(b.local).applyMatrix4(b.joint.bone.matrixWorld);
    v.p.addScaledVector(tmp,b.weight);
  }
  return v.p;
}
function poseBody(rig){
  for(const body of rig.volumes){
    body.min.setScalar(Infinity);body.max.setScalar(-Infinity);
    for(const v of body.vertices){
      const p=skin(v,rig.temp);
      body.min.min(p);body.max.max(p);
    }
    // Moving support planes form a convex envelope for just this region.
    // Recompute the outermost vertex after skinning, even on a bent leg.
    for(const plane of body.planes){
      const n=plane.n;
      if(plane.local)n.copy(plane.local).transformDirection(body.joint.bone.matrixWorld);
      let limit=-Infinity;
      for(const v of body.vertices)limit=Math.max(limit,n.dot(v.p));
      plane.limit=limit;
    }
  }
}

function poseArm(arm){
  const [u,e,w]=arm.bones;
  const {S,E,W,temp,hinge}=arm;
  S.setFromMatrixPosition(u.matrixWorld);
  E.setFromMatrixPosition(e.matrixWorld);
  W.setFromMatrixPosition(w.matrixWorld);
  hinge.subVectors(E,S).cross(temp.subVectors(W,E));
  const sin=hinge.length()/Math.max(.00001,S.distanceTo(E)*E.distanceTo(W));
  arm.bend=Math.atan2(hinge.length(),temp.dot(arm.direction.subVectors(E,S)));
  hinge.normalize().multiplyScalar(Math.min(1,sin*6));
  for(const probe of arm.probes){
    const p=probe.p;
    if(probe.part===0)p.lerpVectors(S,E,probe.t).sub(S);
    else if(probe.part===1)p.lerpVectors(E,W,probe.t).sub(E);
    else{
      if(probe.v)p.copy(skin(probe.v,temp));
      else if(probe.node)p.setFromMatrixPosition(probe.node.bone.matrixWorld);
      else p.copy(probe.local).applyMatrix4(w.matrixWorld);
      p.sub(W);
    }
  }
}

function rotation(q,v){
  const a=v.length(),s=a>1e-8?Math.sin(.5*a)/a:.5;
  return q.set(v.x*s,v.y*s,v.z*s,Math.cos(.5*a));
}
function predict(arm){
  const {S,E,W,elbow,wrist,rotation:q,offset:d}=arm;
  rotation(q[0],d[0]);
  rotation(q[1],d[1]).premultiply(q[0]);
  rotation(q[2],d[2]).premultiply(q[1]);
  elbow.subVectors(E,S).applyQuaternion(q[0]).add(S);
  wrist.subVectors(W,E).applyQuaternion(q[1]).add(elbow);
}

// Signed clearance along the most separating plane. Reject distant probes
// cheaply. Blend adjacent normals to slide around the hip instead of
// catching on a facet. The margin is for anticipation, not extra thickness.
function closest(rig,arm,margin){
  const {sample:p,rotation:q}=arm;
  let gap=margin,hit=null;
  for(const probe of arm.probes){
    const part=probe.part,r=probe.radius;
    p.copy(probe.p).applyQuaternion(q[part]).add(part===0?arm.S:part===1?arm.elbow:arm.wrist);
    regions: for(const body of rig.volumes){
      const {min,max,planes}=body;
      const pad=r+Math.max(0,gap);
      if(p.x<min.x-pad||p.x>max.x+pad||p.y<min.y-pad||p.y>max.y+pad||p.z<min.z-pad||p.z>max.z+pad)continue;
      let d=-Infinity;
      for(const plane of planes){
        d=Math.max(d,plane.n.dot(p)-plane.limit);
        if(d>=gap+r)continue regions;
      }
      gap=d-r;hit=body;
      arm.point.copy(p);arm.part=part;arm.distance=d;
    }
  }
  if(hit){
    const width=.009*rig.size;
    arm.normal.setScalar(0);
    for(const plane of hit.planes){
      const w=1+(plane.n.dot(arm.point)-plane.limit-arm.distance)/width;
      if(w>0)arm.normal.addScaledVector(plane.n,w*w);
    }
    arm.normal.normalize();
  }
  return gap;
}

// A normal-only constraint leaves tangential motion free. The gradient of
// signed clearance for a rotating joint is (contact - pivot) x normal.
// Share the correction across shoulder, elbow hinge and wrist, without
// moving joint origins, stretching bones or changing the finger poses.
function push(arm,depth){
  const {gradient:g,offset:d,normal:n,point:p,part,rotation:q,quat,hinge}=arm;
  g[0].subVectors(p,arm.S).cross(n);
  g[1].setScalar(0);g[2].setScalar(0);
  if(part>0){
    const lever=arm.temp.subVectors(p,arm.elbow).cross(n).applyQuaternion(quat.copy(q[0]).invert());
    g[1].copy(hinge).multiplyScalar(lever.dot(hinge));
  }
  if(part===2)g[2].subVectors(p,arm.wrist).cross(n).applyQuaternion(quat.copy(q[1]).invert());
  const gain=depth/(g[0].lengthSq()+.85*g[1].lengthSq()+.5*g[2].lengthSq()+(.084*arm.reach)**2);
  d[0].addScaledVector(g[0],gain).clampLength(0,.52);
  d[1].addScaledVector(g[1],gain*.85);
  const bend=Math.max(-arm.bend,Math.min(Math.max(0,2.62-arm.bend),d[1].dot(hinge)));
  d[1].copy(hinge).multiplyScalar(Math.max(-.32,Math.min(.32,bend)));
  d[2].addScaledVector(g[2],gain*.5).clampLength(0,.24);
}

export function impact(arm,gap,dt,size){
  // A contact can land partway through a frame. Keep a short memory of
  // closing speed so the response does not disappear at a different FPS.
  const approach=Math.max((arm.lastGap-gap)/Math.max(dt,.008),
    (arm.incoming||0)*Math.exp(-23*dt));
  arm.incoming=approach;
  arm.cooldown=Math.max(0,arm.cooldown-dt);
  if(gap<.002*size&&arm.lastGap>=.002*size&&approach>.26*size&&!arm.cooldown){
    arm.speed=Math.min(.55*size,(approach-.26*size)*.40);
    arm.cooldown=.24;
  }
  arm.lastGap=gap;
  // One small outward impulse on impact. A resting hand gets none.
  const slope=arm.speed+19*arm.bounce,decay=Math.exp(-19*dt);
  arm.bounce=(arm.bounce+dt*slope)*decay;
  arm.speed=(arm.speed-19*dt*slope)*decay;
}

function solve(rig,arm,dt,enabled){
  const size=rig.size;
  let release=1-Math.exp(-dt*17);
  if(enabled){
    poseArm(arm);
    // Measure closing speed before relaxation of last frame's offsets.
    predict(arm);
    const gap=closest(rig,arm,.024*size);
    impact(arm,gap,dt,size);
    // Do not repeatedly pull a resting hand inside the skin and then
    // project it back out. Limit recovery to available space. As the
    // animation slides along the surface, allow tangential errors to fade.
    if(gap<.024*size){
      const [u,e,w]=arm.offset;
      const travel=arm.reach*(u.length()+.6*e.length()+.25*w.length());
      const room=Math.max(0,gap-.005*size)+.24*arm.previous.distanceTo(arm.W);
      release=Math.min(release,room/Math.max(.00001,travel));
    }
    arm.previous.copy(arm.W);
  }else{
    arm.bounce=arm.speed=arm.lastGap=arm.cooldown=arm.incoming=0;
  }
  for(const v of arm.offset)v.multiplyScalar(1-release);
  if(enabled){
    const clearance=.002*size+arm.bounce;
    for(let i=0;i<7;i++){
      predict(arm);
      const gap=closest(rig,arm,clearance+.004*size);
      const depth=clearance-gap;
      // Ease into contact over the last four millimetres.
      const soft=.004*size;
      const correction=depth>=soft?depth:(depth+soft)**2/(4*soft);
      if(correction<.0002*size)break;
      push(arm,correction);
    }
  }
  for(const v of arm.offset)if(!Number.isFinite(v.lengthSq()))throw Error('Invalid arm geometry');
}

// Apply only after both arms solve successfully. Use each original parent
// frame so the serial corrections compose in the same order as predict().
function apply(arm){
  if(arm.offset.every(v=>v.lengthSq()<1e-10))return;
  for(let i=0;i<3;i++)arm.bones[i].parent.getWorldQuaternion(arm.parents[i]);
  for(let i=0;i<3;i++){
    const parent=arm.parents[i],q=rotation(arm.quat,arm.gain<1?arm.temp.copy(arm.offset[i]).multiplyScalar(arm.gain):arm.offset[i]).multiply(parent);
    arm.bones[i].quaternion.premultiply(q.premultiply(parent.invert())).normalize();
  }
}

// Hold Hands (hold-hands.js): the outline of her torso as she stands now, in the room. Asked for once per character.
export function outline(a){
  const rig=rigs.get(a.vrm);
  if(!rig)return;
  a.bones.hips.updateWorldMatrix(true,true);poseBody(rig);
  return rig.volumes.filter(b=>/^(pelvis|waist|chest)$/.test(b.name)).flatMap(b=>b.vertices.map(v=>v.p));
}

// Dance Ahead (dance-ahead.js): one picture of a dance, solved off screen with a memory of its own (keep).
const FIELDS=['previous','lastGap','bounce','speed','cooldown','incoming'];
export const canAhead=a=>rigs.get(a.vrm)?.arms.length===2;
export function ahead(a,dt,keep){
  const rig=rigs.get(a.vrm),out=new Float32Array(18);
  const swap=()=>rig.arms.forEach((arm,i)=>{
    const s=keep[i]||(keep[i]={offset:arm.offset.map(v=>v.clone().setScalar(0)),previous:arm.previous.clone().setScalar(1e3),lastGap:0,bounce:0,speed:0,cooldown:0,incoming:0});
    for(const f of FIELDS){const x=arm[f];arm[f]=s[f];s[f]=x;}
    const o=arm.offset;arm.offset=s.offset;s.offset=o;
  });
  swap();
  try{
    a.bones.hips.updateWorldMatrix(true,true);poseBody(rig);
    for(const arm of rig.arms)solve(rig,arm,dt,true);
    for(const arm of rig.arms)apply(arm);
    rig.arms.forEach((arm,i)=>arm.offset.forEach((v,j)=>v.toArray(out,(i*3+j)*3)));
  }finally{swap();}
  return out;
}

export function update(a,dt){
  const rig=rigs.get(a.vrm);
  if(!rig||!a.animActive||!a.mixer||dt<=0)return;
  const ready=window.__danceAhead?.arms(a,dt);
  if(ready){
    rig.arms.forEach((arm,i)=>{
      arm.offset.forEach((v,j)=>{const o=(i*3+j)*3,q=ready.offsets,k=ready.ease;v.x+=(q[o]-v.x)*k;v.y+=(q[o+1]-v.y)*k;v.z+=(q[o+2]-v.z)*k;});
      arm.previous.setScalar(1e3);arm.bounce=arm.speed=arm.lastGap=arm.cooldown=arm.incoming=0;
      a.bones.hips.parent?.updateWorldMatrix(true,false);
      apply(arm);
    });
    rig.active=true;return;
  }
  // V6.13.37: off on Low, where it was the biggest single cost of standing still. It eases out, like the switch in Settings.
  const enabled=a.bodyContact!==false&&a.quality!=='low'&&!a.studioDraft;
  if(!enabled&&!rig.active)return;
  try{
    if(enabled){
      a.bones.hips.updateWorldMatrix(true,true);
      poseBody(rig);
    }
    for(const arm of rig.arms){
      // V6.34.1: a hand you hold is kept off her body by hold-hands.js. Two rules on one arm made it jump, so this one fades out, and in again after.
      const held=window.__hold?.side===arm.side&&window.__hold.state.held;
      solve(rig,arm,dt,enabled&&!held);
      if(held)arm.away=(arm.away||0)+dt;
      else if(arm.away){arm.gain=arm.away>.3?0:1;arm.away=0;}
      else if(arm.gain<1){arm.gain+=(1-arm.gain)*(1-Math.exp(-3.5*dt));if(arm.gain>.995)arm.gain=1;}
    }
    for(const arm of rig.arms)apply(arm);
    rig.active=rig.arms.some(arm=>arm.offset.some(v=>v.lengthSq()>=1e-10));
  }catch(error){
    rigs.delete(a.vrm);
    console.warn('Body contact paused for this character',error);
  }
}
