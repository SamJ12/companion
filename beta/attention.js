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

// Integrate the camera correction only. The animation already owns the
// underlying orientation, including its roll, nods and changes of posture.
// The exact critically damped solution carries velocity between frames.
function steer(l,key,vel,target,dt){
  const rate=7.6,decay=Math.exp(-rate*dt);
  const error=l[key]-target, slope=l[vel]+rate*error;
  l[key]=target+(error+slope*dt)*decay;
  l[vel]=(l[vel]-slope*rate*dt)*decay;
}

export function followCamera(l,model,dt,camYaw,camPitch,yaw,pitch,weight,away){
  if(l.model!==model){
    l.model=model;
    l.y=l.p=l.vy=l.vp=0;
  }
  // Release before either direction crosses the +/-pi seam. Fade out
  // tracking on deliberate turns, then ease it back as the face returns.
  const view=1-ramp((Math.abs(camYaw)-.9)/.4);
  const turn=1-ramp((Math.abs(yaw)-.38)/.69);
  const bow=1-ramp((Math.abs(pitch)-.38)/.54);
  const authority=view*turn*bow*weight*(1-.83*away);
  const y=clamp((clamp(camYaw,.52)-yaw)*authority,.52);
  const p=clamp((clamp(camPitch,.30)-pitch)*authority,.30);
  steer(l,'y','vy',y,dt);
  steer(l,'p','vp',p,dt);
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
