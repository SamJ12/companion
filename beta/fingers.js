// V5.7.1 Expressive hands.
// Human hands are never one shape: the index is the most open, each next
// finger curls a little more (the "cascade"), the fingers fan apart, the
// thumb sits out on its own. Shapes here are measured from the reference
// sheet, one per hand per pose, and driven per joint so the hand stays alive:
//  - each finger springs to its shape at its own speed (index leads opening,
//    the little finger leads closing);
//  - while the hand travels fast the fingers soften, and the shape forms
//    as the hand arrives;
//  - tiny independent finger movement, so a held hand is never frozen;
//  - on a stressed syllable an open hand flicks slightly open.
//
// Hand space: +x along the fingers, -y toward the palm, +z toward the thumb.
// c = curl per finger [base, middle, tip] in degrees (index, middle, ring, little)
// s = spread per finger in degrees (+ toward the thumb side)
// t = thumb segment directions [base, middle, tip] in hand space
const D=Math.PI/180;
const sat=x=>Math.min(1,Math.max(0,x));

const thumb={
  wide:[[.42,-.34,.84],[.66,-.3,.69],[.82,-.2,.54]],     // out from the palm, relaxed
  open:[[.46,-.44,.77],[.66,-.36,.66],[.8,-.26,.54]],     // spread wide (excited)
  soft:[[.72,-.4,.57],[.86,-.36,.36],[.94,-.2,.27]],     // resting by the index
  along:[[.78,-.46,.42],[.86,-.48,-.1],[.7,-.36,-.6]],   // resting on the middle finger (pointing)
  jaw:[[.5,-.38,.78],[.72,-.3,.62],[.84,-.2,.5]],        // under the jaw while thinking
  tuck:[[.68,-.62,.4],[.7,-.6,.02],[.5,-.5,-.45]]        // folded in (supporting hand)
};
export const shapes={
  // Palm-up offering: index almost straight, a clear cascade, thumb out wide.
  offer:{c:[[7,10,5],[13,18,9],[21,28,13],[29,36,18]],s:[12,3,-9,-22],t:thumb.wide},
  // V5.7.2 test: measured from reference pose 1 with MediaPipe (joint limits applied).
  mpOffer:{c:[[0, 13.4, 0.9], [0, 35.4, 17.1], [43.8, 8.9, 0], [33.0, 75.0, 0]],s:[31.5, 0.0, -4.8, -4.8],t:[[0.74, -0.232, 0.631], [0.869, -0.016, 0.495], [0.736, -0.065, 0.674]]},
  // Single offering palm: thumb lifted high off the palm, soft cascade.
  offerUp:{c:[[10,18,10],[20,30,16],[28,38,20],[36,44,24]],s:[6,0,-6,-12],t:[[.15,-.6,.78],[.2,-.6,.77],[.25,-.55,.8]]},
  // Raised "this one": index and thumb long, the others folded softly.
  lpoint:{c:[[6,9,4],[34,52,26],[50,70,32],[58,74,34]],s:[8,0,-5,-10],t:thumb.wide},
  // Casual pointing: index extended, the rest curled loosely (not a fist).
  point:{c:[[3,5,2],[58,84,40],[68,88,44],[72,86,44]],s:[3,0,-3,-7],t:thumb.along},
  // Thinking: index bent under the chin, thumb along the jaw.
  chin:{c:[[42,78,36],[58,88,44],[66,92,44],[72,90,44]],s:[0,0,-3,-6],t:thumb.jaw},
  // Supporting the other elbow: a soft, curled hand.
  cradle:{c:[[28,42,18],[36,50,24],[42,56,28],[48,60,30]],s:[4,0,-3,-8],t:thumb.tuck},
  // Excited: wide fan, index and middle long, ring and little curling in.
  spread:{c:[[6,8,3],[10,14,6],[22,28,12],[30,36,17]],s:[23,5,-16,-37],t:thumb.open},
  // The hand being counted on: fingers up and apart, relaxed.
  counted:{c:[[8,12,5],[11,15,7],[17,23,10],[23,29,13]],s:[16,3,-10,-24],t:thumb.wide},
  // Raised explaining hand: a deeper cascade, palm up.
  cascade:{c:[[8,14,6],[16,24,11],[26,34,15],[34,42,19]],s:[15,3,-9,-23],t:thumb.wide},
  // Low supporting hand: loose and curled.
  loose:{c:[[20,32,15],[28,40,19],[34,46,23],[40,52,25]],s:[5,0,-4,-10],t:thumb.soft},
  // Hands at rest in front of the body.
  home:{c:[[15,24,11],[22,32,15],[28,38,19],[34,44,21]],s:[4,0,-3,-8],t:thumb.soft}
};

// Per-hand runtime state: one spring per joint value.
function makeState(){
  const v=[];
  for(let i=0;i<4;i++)v.push({c:[0,1,2].map(()=>({x:0,v:0})),s:{x:0,v:0}});
  return {fingers:v,thumb:[0,1,2].map(()=>[0,1,2].map(()=>({x:0,v:0}))),ready:false,phase:Math.random()*6.28};
}
function spring(c,target,dt,speed){
  const err=c.x-target,b=c.v+speed*err,decay=Math.exp(-speed*dt);
  c.x=target+(err+b*dt)*decay;c.v=(c.v-speed*b*dt)*decay;return c.x;
}

// arm: from getArms (hand, fingers[4][3], thumb[3], side). S: model sign.
// name: target shape. motion: hand speed in arm lengths per second.
// open: 0..1 flick on a stressed syllable. w: blend with the animation.
export function drive(arm,S,hs,name,dt,t,motion,open,w){
  const shape=shapes[name]||shapes.home,home=shapes.home;
  const st=hs.state??=makeState();
  if(!st.ready){
    // Start from the target shape the first time, without a snap later.
    st.fingers.forEach((f,i)=>{f.c.forEach((c,j)=>c.x=home.c[i][j]);f.s.x=home.s[i];});
    st.thumb.forEach((seg,k)=>seg.forEach((c,j)=>c.x=home.t[k][j]));
    st.ready=true;
  }
  const {hand,fingers,thumb:thumbBones,side}=arm;
  const axis=side*S;
  const Q=hand.quaternion,e=hs.euler??=hand.rotation.clone(),q=hs.q??=Q.clone();
  // Fingers relax toward the home shape while the hand is travelling.
  const relax=.55*sat((motion-.35)/1.4);
  const flick=sat(open);
  const opening=shape.c[0][0]<15;
  for(let i=0;i<4;i++){
    const f=st.fingers[i],bones=fingers[i];
    // Cascade: index fastest to open, little finger fastest to close.
    const closing=shape.c[i][1]>f.c[1].x+4;
    const speed=(closing?7+1.6*i:11-1.6*i)*(1-.35*relax);
    const life=2.2*Math.sin(t*(.9+.23*i)+st.phase+i*1.9)+1.3*Math.sin(t*(1.7+.31*i)+i);
    for(let j=0;j<3;j++){
      let target=shape.c[i][j]+(home.c[i][j]-shape.c[i][j])*relax;
      target+=life*(j===0?1:.6);
      if(opening)target-=flick*(j===0?7:4)*(1+.15*i);
      spring(f.c[j],Math.max(-6,target),dt,speed);
    }
    spring(f.s,shape.s[i]+(home.s[i]-shape.s[i])*relax+flick*(opening?.25*shape.s[i]:0),dt,speed*.8);
    for(let j=0;j<3;j++){
      const node=bones[j];if(!node)continue;
      q.setFromEuler(e.set(0,j?0:-side*f.s.x*D,-axis*f.c[j].x*D,'YZX'));
      node.quaternion.slerp(q,w);
    }
  }
  // Thumb: blend segment directions, then build the local rotations.
  if(thumbBones.every(Boolean)){
    const V=hand.position,dir=hs.dir??=V.clone(),rest=hs.rest??=V.clone();
    const parent=hs.parent??=Q.clone(),local=hs.local??=Q.clone(),inv=hs.inv??=Q.clone();
    parent.identity();
    for(let k=0;k<3;k++){
      const seg=st.thumb[k];
      for(let j=0;j<3;j++)spring(seg[j],shape.t[k][j]+(home.t[k][j]-shape.t[k][j])*relax,dt,8);
      dir.set(seg[0].x*axis,seg[1].x+.03*Math.sin(t*1.1+st.phase),seg[2].x*S).normalize();
      const offset=thumbBones[Math.min(k+1,2)].position;
      rest.copy(offset).normalize();
      if(!(rest.lengthSq()>.5))rest.set(axis,0,S).normalize();
      local.setFromUnitVectors(rest,dir.applyQuaternion(inv.copy(parent).invert()));
      parent.multiply(local);
      thumbBones[k].quaternion.slerp(local,w);
    }
  }
}
