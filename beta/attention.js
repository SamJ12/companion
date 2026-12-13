// Look away in two stages. The eyes leave and arrive first. Each movement
// starts and ends at rest, so picking a new direction cannot step the pose.
const clamp=(x,limit)=>Math.max(-limit,Math.min(limit,x));
function ramp(x){
  const u=Math.max(0,Math.min(1,x));
  return u*u*u*(10+u*(-15+6*u));
}
export function glance(t){
  return ramp((t-.055)/.32)*(1-ramp((t-.44)/.57));
}
export function eyeShift(t){
  return ramp(t/.18)*(1-ramp((t-.39)/.4));
}

// One target at a time. Angles are in the avatar's facing frame, in radians.
// Holding eye contact through a lean is different from looking off to the side.
const looks={
  check: {yaw:.038,pitch:.036,roll:.155,eyes:0, speed:1},
  aside: {yaw:.215,pitch:-.022,roll:-.045,eyes:1.28,speed:.88},
  think: {yaw:.139,pitch:.105,roll:.075,eyes:1.34,speed:1.16},
  lower: {yaw:.087,pitch:-.152,roll:.096,eyes:1.24,speed:1.04},
  watch: {yaw:.082,pitch:-.065,roll:-.107,eyes:0,speed:.9},
  survey:{yaw:.235,pitch:.025,roll:.046,eyes:1.2,speed:1.32}
};
const choices={
  neutral:['check','aside','think','watch','survey','lower'],
  shy:['lower','check','lower','watch','aside'],
  sad:['lower','aside','lower','watch'],
  tired:['lower','watch','aside'],
  angry:['watch','aside','watch','check'],
  happy:['check','think','watch','aside','check'],
  love:['check','lower','watch','check'],
  relaxed:['survey','aside','check','think']
};
function chooseLook(s,mood,random){
  const pool=(choices[mood]||choices.neutral).filter(k=>k!==s.last);
  const kind=pool[Math.floor(random()*pool.length)],pose=looks[kind];
  const side=random()<.5?-1:1, size=.83+.31*random();
  const speed=pose.speed*(.87+.28*random())*(mood==='tired'?1.22:1);
  const reach=(.52+.22*random())*speed;
  const hold=(.44+.65*random())*speed;
  s.last=kind;
  return {age:0,yaw:pose.yaw*side*size,pitch:pose.pitch*size,roll:pose.roll*side*size,
    eyes:pose.eyes,reach,hold,back:(.53+.31*random())*speed};
}

// Only start a look in a real gap. An interruption retires the current
// trajectory from its current phase, never restarting it mid-turn.
export function idleFocus(s,dt,ready,mood,random=Math.random){
  s.y=s.p=s.r=s.eyeX=s.eyeY=s.engaged=0;
  if(!s.move){
    s.wait??=1.35+random()*1.25;
    if(!ready){s.wait=Math.max(1.3,s.wait);return;}
    s.wait-=dt;
    if(s.wait>0)return;
    s.move=chooseLook(s,mood,random);
  }
  const m=s.move,t=m.age+=dt,leave=m.reach+m.hold;
  if(!ready)m.interrupted??=t;
  const fade=m.interrupted==null?1:1-ramp((t-m.interrupted)/.38);
  if(!fade||t>=leave+m.back+.14){
    s.move=null;
    s.wait=1.75+random()*3.8;
    return;
  }
  const wave=(delay,rise,release,fall)=>fade*ramp((t-delay)/rise)*(1-ramp((t-release)/fall));
  const head=wave(.045,m.reach,leave,m.back);
  const eyes=wave(0,.21,leave-.11,.28);
  // A slow second look follows the initial glance. The chin and tilt
  // settle at different times, with the eyes returning to the lens first.
  const drift=s.last==='survey'?ramp((t-m.reach)/m.hold):0;
  s.y=m.yaw*head*(1-.32*drift);
  s.p=(m.pitch-.083*drift)*wave(.08,m.reach,leave+.045,m.back);
  s.r=m.roll*wave(.13,m.reach,leave+.12,m.back);
  s.eyeX=m.eyes*m.yaw*eyes*(1-.32*drift);
  s.eyeY=m.eyes*(m.pitch-.083*drift)*eyes;
  s.engaged=head;
}

// Linear crossfades end with a sudden change in angular speed. Soften
// the combined head motion, including any inherited torso movement, just
// before tracking. Never feed last frame's camera turn back into the clip.
export function settleClip(a,dt,look,world,tmp){
  const prev=look.clipHead??=world.clone();
  if(look.model!==a.vrm||!a.animActive||!a.cleanQ?.head||a.studioDraft||dt<=0){
    prev.copy(world);
    return;
  }
  // About 25 ms of smoothing. Limit lag to 4 degrees during fast spins.
  const gap=prev.angleTo(world);
  const retained=Math.min(Math.exp(-dt*39),.07/Math.max(1e-6,gap));
  prev.slerp(world,1-retained).normalize();
  tmp.copy(world).invert().multiply(prev);
  a.bones.head.quaternion.multiply(tmp).normalize();
  world.copy(prev);
}

// The clip owns the underlying pose. Smooth its camera correction separately.
// The exact critically damped solution carries velocity between frames.
function steer(l,key,vel,target,dt,rate=7.6){
  const decay=Math.exp(-rate*dt);
  const error=l[key]-target, slope=l[vel]+rate*error;
  l[key]=target+(error+slope*dt)*decay;
  l[vel]=(l[vel]-slope*rate*dt)*decay;
}

export function followCamera(l,model,dt,camYaw,camPitch,yaw,pitch,weight,away,avatar,ready=false,roll=0){
  if(l.model!==model){
    l.model=model;
    l.y=l.p=l.r=l.vy=l.vp=l.vr=l.eyeWeight=l.ve=0;
    l.focus={};
  }
  // Release before either direction crosses the +/-pi seam. Fade out
  // tracking on deliberate turns, then ease it back as the face returns.
  const view=1-ramp((Math.abs(camYaw)-.9)/.4);
  const turn=1-ramp((Math.abs(yaw)-.38)/.69);
  const bow=1-ramp((Math.abs(pitch)-.38)/.54);
  const available=view*turn*bow, s=l.focus;
  idleFocus(s,dt,ready&&available>.96&&Math.abs(camYaw)<.45&&Math.abs(roll)<.36,
    avatar?.tired?'tired':avatar?.emotion);
  // During a look, shift the aim point itself. A separate lock applied
  // afterwards would pull in the opposite direction. Keep room for nods.
  const authority=available*(weight+(.7-weight)*s.engaged)*(1-.83*away);
  const y=clamp((clamp(camYaw,.52)-yaw)*authority+s.y*available,.52);
  const p=clamp((clamp(camPitch,.30)-pitch)*authority+s.p*available,.30);
  const tilt=s.r*(1-ramp((Math.abs(roll)-.12)/.23));
  steer(l,'y','vy',y,dt);
  steer(l,'p','vp',p,dt);
  steer(l,'r','vr',tilt*available,dt);
  steer(l,'eyeWeight','ve',avatar?.idleGlances?available:0,dt,22);
}

export function idleEyes(a){
  const l=a._look,s=l?.focus;
  if(l?.model!==a.vrm||!s||(!s.eyeX&&!s.eyeY)||l.eyeWeight<1e-5)return;
  // Convert the gaze angle to a point on the camera plane so the same
  // glance works in both close-ups and full-body views.
  const camera=a.camera, head=l.v[0],distance=head.distanceTo(camera.position);
  const offset=l.eyeOffset??=head.clone();
  offset.set(Math.tan(s.eyeX),Math.tan(s.eyeY),0).applyQuaternion(camera.quaternion);
  a.gaze.position.addScaledVector(offset,distance*l.eyeWeight);
}

// Rounded source keys can have length > 1. In a small-angle blend that
// makes the quaternion dot product exceed 1 and skips the entire blend
// for one frame. Fix the source once, including all ancestors of the head.
export function normalizeTracks(tracks){
  for(const track of tracks){
    if(!track.name.endsWith('.quaternion'))continue;
    const v=track.values;
    for(let i=0;i<v.length;i+=4){
      const size=Math.sqrt(v[i]**2+v[i+1]**2+v[i+2]**2+v[i+3]**2);
      if(size>1e-8){
        for(let j=i;j<i+4;j++)v[j]/=size;
      }else{
        v[i]=v[i+1]=v[i+2]=0;v[i+3]=1;
      }
    }
  }
}
