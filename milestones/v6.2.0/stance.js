// The normal standing pose is home. Each character gets an occasional
// short weight shift, with a fresh interval after returning or dancing.
const states=new WeakMap();
const rests=new WeakMap();
const shift='idle_shift_weight';
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*t*(10+t*(-15+6*t));};
const mix=(a,b,t)=>a+(b-a)*t;
const sides=['left','right'];

function rigFor(a){
  const hips=a.bones.hips;
  const legs=sides.map(side=>['UpperLeg','LowerLeg','Foot'].map(k=>a.bones[side+k]));
  if(!hips||!legs.every(([u,l,f])=>u&&l&&f&&u.parent===hips&&l.parent===u&&f.parent===l&&
    l.position.length()>1e-5&&f.position.length()>1e-5))return;
  const clip=a.clips?.[shift];
  if(!clip)return;
  // Read the settled key from the already retargeted clip. Coordinates
  // are in the normalized hips parent's space, including VRM 0 mirroring.
  const tracks=new Map(clip.tracks.map(t=>[t.name,t]));
  const sample=(node,prop)=>{
    const track=tracks.get(node.name+'.'+prop);
    if(!track)return;
    return node[prop].clone().fromArray(track.createInterpolant().evaluate(2.2));
  };
  const bones=[hips,...legs.flat()];
  const refs=bones.map(b=>sample(b,'quaternion'));
  const root=sample(hips,'position');
  if(!root||!refs.every(Boolean))return;
  const size=legs.reduce((s,[,l,f])=>s+l.position.length()+f.position.length(),0)/2;
  const rig={hips,legs,bones,refs,root,size,sign:a.S};
  rig.feet=legs.map((_,i)=>ankle(rig,i,root,refs));
  return rig;
}

function ankle(r,i,root,q){
  const k=1+3*i,rot=q[0].clone(),p=root.clone();
  for(let j=0;j<3;j++){
    p.add(r.legs[i][j].position.clone().applyQuaternion(rot));
    rot.multiply(q[k+j]);
  }
  return {p,rot};
}

function capture(r){
  const root=r.hips.position.clone(),q=r.bones.map(b=>b.quaternion.clone());
  const feet=r.legs.map((_,i)=>ankle(r,i,root,q));
  return {root,q,feet};
}

function enter(a,manual){
  const r=rigFor(a);
  if(!r)return;
  const initial=capture(r);
  const s={r,initial,age:0,hold:20+Math.random()*10,raw:initial.root.clone(),
    last:initial.q.map(q=>q.clone()),lastRoot:initial.root.clone()};
  if(manual&&a.framing!=='full'){
    s.view=a.framing||'upper';
    a.setFraming('full');
  }
  rests.delete(a.vrm);
  states.set(a.vrm,s);
  // A conversation keeps its upper-body gestures through both steps.
  if(!a.talkTarget&&!a.listenTarget&&!(a.talking>.05)){
    a.momentPlaying=shift;
    a.playOnce(shift,.7,()=>a.backToIdle(.85));
  }
  return s;
}

// A deliberate weight transfer precedes each foot leaving the floor.
// On the return the right foot comes in first, followed by the left.
function step(from,to,t,size){
  const k=ease(t),p=from.p.clone().lerp(to.p,k);
  const distance=from.p.distanceTo(to.p);
  if(t>0&&t<1)p.y+=Math.min(.042*size,.24*distance)*Math.sin(Math.PI*t)**2;
  return {p,rot:from.rot.clone().slerp(to.rot,k)};
}

// Two-bone leg IK. Use the shoe's facing as the knee pole and retain the
// source thigh/shin twist. Changing the hips cannot drag a planted foot.
function solve(r,i,root,hip,target,reference){
  const [u,l,f]=r.legs[i],k=1+3*i;
  const a=l.position.length(),b=f.position.length();
  const ray=target.p.clone().sub(root).sub(u.position.clone().applyQuaternion(hip));
  const d=Math.min(a+b,Math.max(Math.abs(a-b)+1e-6,ray.length()));
  ray.normalize();
  const pole=ray.clone().set(0,0,r.sign).applyQuaternion(target.rot);
  pole.addScaledVector(ray,-ray.dot(pole)).normalize();
  const along=(a*a+d*d-b*b)/(2*d);
  const thigh=ray.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)));
  const shin=ray.multiplyScalar(d).sub(thigh);
  function aim(q,offset,dir){
    const from=offset.clone().applyQuaternion(q).normalize();
    return q.premultiply(q.clone().setFromUnitVectors(from,dir.normalize()));
  }
  const up=hip.clone().multiply(reference[k]);
  const low=up.clone().multiply(reference[k+1]);
  aim(up,l.position,thigh);aim(low,f.position,shin);
  u.quaternion.copy(hip).invert().multiply(up);
  l.quaternion.copy(up).invert().multiply(low);
  f.quaternion.copy(low).invert().multiply(target.rot);
}

function stand(s,live){
  const {age,r,initial}=s;
  const t=s.exit,opening=ease(age/1.82);
  const closing=t==null?0:ease(t/1.94);
  const spread=opening*(1-closing);
  const base=t==null?initial:live;
  const feet=age>=1.5&&t==null?r.feet:r.feet.map((foot,i)=>t==null?
    step(initial.feet[i],foot,(age-(i ? .86 : .22))/.6,r.size):
    step(foot,live.feet[i],(t-(i ? .28 : 1.04))/.62,r.size));
  const ref=r.refs.map((q,i)=>base.q[i].clone().slerp(q,spread));
  const hip=ref[0],root=base.root.clone().lerp(r.root,spread);
  // Keep the pelvis responsive to the current idle, including breathing.
  // Counterbalance each lifted foot, then gently load alternate legs.
  const life=ease((age-1.6)/1.15)*(1-closing);
  // V5.5.1: quieter settled weight shifts; the actual steps are unchanged.
  const sway=.019*Math.sin(age*.78)+.008*Math.sin(age*1.23+.72);
  const weight=t==null?
    -.054*ease(age/.32)+.13*ease((age-.49)/.5)-.076*ease((age-1.12)/.86):
    .088*ease(t/.45)-.14*ease((t-.62)/.54)+.052*ease((t-1.44)/.6);
  root.x+=r.sign*r.size*(weight+life*sway);
  // Absorb the landing with a small knee bend before settling.
  if(age<2.1)root.y-=.014*r.size*Math.exp(-(((age-1.43)/.28)**2));
  root.addScaledVector(live.root.clone().sub(r.root),.18*life);
  hip.slerp(live.q[0],.48*life);
  // Lower the pelvis only as much as the shorter supporting leg needs.
  // This prevents a straight knee popping when the weight shifts.
  for(let i=0;i<2;i++){
    const [u,l,f]=r.legs[i],offset=u.position.clone().applyQuaternion(hip);
    const p=feet[i].p,dx=root.x+offset.x-p.x,dz=root.z+offset.z-p.z;
    const length=(l.position.length()+f.position.length())*.997;
    const limit=p.y-offset.y+Math.sqrt(Math.max(0,length*length-dx*dx-dz*dz));
    const gap=root.y-limit;
    root.y-=.5*(gap+Math.hypot(gap,.008*r.size));
  }
  r.hips.position.copy(root);
  r.hips.quaternion.copy(hip);
  for(let i=0;i<2;i++)solve(r,i,root,hip,feet[i],ref);
  // Match the untouched mixer pose at both boundaries.
  const blend=ease(age/.24)*(1-ease(((t??0)-1.57)/.55));
  if(blend<1){
    r.hips.position.lerp(live.root,1-blend);
    r.bones.forEach((b,i)=>b.quaternion.slerp(live.q[i],1-blend));
  }
  s.lastRoot.copy(r.hips.position);
  r.bones.forEach((b,i)=>s.last[i].copy(b.quaternion));
}

// The base engine already restores all joint rotations before its mixer.
// Restore the hips translation too, even on a constant mixer key.
export function restore(a){
  const s=states.get(a.vrm);
  if(s)s.r.hips.position.copy(s.raw);
}

// The old random picker can fire within seconds. Route all automatic
// shifts through one timer and keep unrelated idle clips out of the steps.
export function eligible(a,name){
  return !states.has(a.vrm)&&(!a.flow||name!==shift);
}

// On a slow phone the mixer caps dt at 50 ms. Use visible elapsed time
// for the long waits without speeding up the actual footwork on a hitch.
function elapsed(timer,dt){
  const now=performance.now()/1000;
  const gap=now-(timer.lastTick??now);
  timer.lastTick=now;
  return Math.max(dt,Math.min(gap,.25));
}

function scheduled(a,dt){
  if(!a.flow||!a.animActive||a.performing||a.gestureClip||!a.clips?.[shift]){
    rests.delete(a.vrm);
    return;
  }
  if(a.studioDraft||a.previewMood)return;
  let rest=rests.get(a.vrm);
  if(!rest){
    rest={remaining:120+Math.random()*60};
    rests.set(a.vrm,rest);
  }
  rest.remaining-=elapsed(rest,dt);
  if(rest.remaining>0||a.momentPlaying||!a.isOnIdle||a.since<1.2)return;
  // Finish any ongoing idle moment first. A tired clip after a dance
  // plays once as authored and cannot start another long hold.
  rests.delete(a.vrm);
  return enter(a,false);
}

export function update(a,dt){
  const s=states.get(a.vrm)||scheduled(a,dt);
  if(!s)return;
  const {r}=s;
  s.raw.copy(r.hips.position);
  if(!a.flow||a.performing||a.gestureClip||s.fade!=null){
    // Full-body performances own the legs. Crossfade without pinning a
    // dancing foot or resuming an old stance when the performance ends.
    s.fade=(s.fade||0)+dt;
    const w=1-ease(s.fade/.42);
    r.hips.position.lerp(s.lastRoot,w);
    r.bones.forEach((b,i)=>b.quaternion.slerp(s.last[i],w));
    if(w>0)return;
  }else{
    s.age+=dt;
    if(s.exit!=null)s.exit+=dt;
    else if(s.age>=2){
      s.hold-=elapsed(s,dt);
      if(s.hold<=0)s.exit=0;
    }
    if(s.exit==null||s.exit<2.12){
      const live=s.exit!=null||s.age<.25?capture(r):{root:s.raw,q:[r.hips.quaternion]};
      stand(s,live);
      return;
    }
  }
  states.delete(a.vrm);
  if(s.view&&!a.performing&&a.framing==='full')a.setFraming(s.view);
  if(a.flow&&!a.performing)a.planNextMoment?.();
}

export function preview(a){
  if(!a?.vrm||!a.flow||a.performing||!a.animActive)return;
  const s=states.get(a.vrm);
  if(s){
    if(a.framing!=='full'){s.view=a.framing||'upper';a.setFraming('full');}
    return;
  }
  if(a.momentPlaying)a.backToIdle(.6);
  enter(a,true);
}

// V5.5.1: ease in/out with the planted wide stance, not with individual
// words. A normal stance and full-body performances are never corrected.
export function wideAmount(a){
  const s=states.get(a.vrm);
  if(!s||!a.flow||a.performing||a.studioDraft||a.previewMood||s.fade!=null)return 0;
  return ease(s.age/1.82)*(1-ease((s.exit??0)/1.94));
}

// Correct only lateral lean; preserve forward/backward expression, yaw,
// breathing and the arm phrase. Small residual lean keeps weight natural.
export function torsoCorrection(lateral,vertical,amount){
  if(!Number.isFinite(lateral)||!Number.isFinite(vertical)||vertical<=1e-5)return 0;
  const angle=Math.atan2(lateral,vertical);
  return Math.max(-.24,Math.min(.24,angle*.62))*Math.max(0,Math.min(1,amount));
}

export function steadyTorso(a){
  const w=wideAmount(a);
  if(w<.001)return;
  const {hips,spine,neck,head,leftUpperArm,rightUpperArm}=a.bones;
  if(!hips||!spine?.parent||!(neck||head)||!leftUpperArm||!rightUpperArm)return;
  const pos=b=>b.getWorldPosition(b.position.clone());
  const up=hips.position.clone().set(0,1,0);
  // Shoulder axis projected into the horizontal plane; works for either
  // model-facing convention without hard-coded Euler signs.
  const side=pos(leftUpperArm).sub(pos(rightUpperArm));
  side.addScaledVector(up,-side.dot(up));
  if(side.lengthSq()<1e-8)return;
  side.normalize();
  const torso=pos(neck||head).sub(pos(hips));
  const angle=torsoCorrection(torso.dot(side),torso.dot(up),w);
  if(Math.abs(angle)<1e-5)return;
  const axis=side.cross(up).normalize();
  axis.applyQuaternion(spine.parent.getWorldQuaternion(spine.quaternion.clone()).invert());
  spine.quaternion.premultiply(spine.quaternion.clone().setFromAxisAngle(axis,angle)).normalize();
}
