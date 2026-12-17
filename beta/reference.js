import {drive as driveFingers} from './fingers.js?v=572';
// V5.7 Reference Animation Engine.
// Conversational poses taken from a reference sheet of a person talking.
// While she speaks the hands stay "in play" in front of the body and move
// pose to pose on the stressed syllables, instead of rising from and
// dropping back to the sides for every gesture. Each arm is placed with the
// existing two-bone IK; fingers use the shared hand-shape library.
//
// Arm pose, all in the body's own frame (x outward on that arm's side,
// y up, z forward):
//   p = wrist position in arm lengths from the centre between the shoulders
//       (or from the head when anchor is 'head');
//   f = where the fingers point;  n = which way the palm faces;
//   pole = which way the elbow bends; hand = finger shape.
// An arm set to null is released to the idle animation (hangs naturally).

const sat=x=>Math.min(1,Math.max(0,x));
const bell=(x,w)=>Math.exp(-((x/w)**2));
const TUCK=[.1,-1,-.35];   // elbows stay close to the waist
const DEFAULT_POLE=[.64,-1,-.28];

const HOME={p:[.26,-.63,.36],f:[-.35,-.25,.9],n:[-.55,.78,-.1],hand:'home',pole:TUCK};

// Palm-up hands bend back at the wrist (fingers tilt up, palm faces up and
// a little toward the listener), as in the reference sheet.
export const poses={
  offer:{title:'Offer · one open palm',
    // In front of the body, elbow just outside the waist (clear of body
    // contact), fingers across the body so the palm can open up toward you.
    lead:{p:[.12,-.5,.58],f:[-.75,-.35,.45],n:[.05,.75,.65],hand:'offerUp',pole:[.9,-1,.05]},
    other:null,
    head:{tilt:.05,turn:.05,nod:-.02},speed:7.5},
  // V5.7.2 test pose: keyframe measured from reference pose 1 with MediaPipe.
  mpOffer:{title:'Test pose 1 · MediaPipe offer',
    lead:{p:[.22,-.5,.45],f:[0.386,0.117,0.915],n:[-0.539,0.833,0.121],hand:'mpOffer',pole:[.5,-1,-.2]},
    other:null,head:{tilt:.05,turn:.05,nod:-.02},speed:6},
  aside:{title:'Over there · raised hand and point',
    lead:{p:[.58,-.05,.22],f:[.3,.92,.12],n:[-.72,.2,.66],hand:'lpoint',pole:[.45,-1,-.3]},
    other:{p:[.04,-.38,.48],f:[-.8,.12,.58],n:[-.05,-1,.1],hand:'point'},
    head:{tilt:-.04,turn:.10,nod:.02},speed:7,beat:[0,-.02,.03]},
  think:{title:'Thinking · hand to chin',
    lead:{anchor:'head',p:[.07,-.22,.25],f:[-.15,.95,.27],n:[-.92,-.03,-.38],hand:'chin',pole:[.25,-1,.55]},
    other:{p:[-.07,-.62,.34],f:[-.99,.04,.14],n:[-.03,.88,-.47],hand:'cradle',pole:[.9,-1,.18]},
    head:{tilt:.07,turn:.06,nod:-.07},speed:4.6,hold:2.4,beat:[0,0,0]},
  excited:{title:'Excited · both hands up and open',
    lead:{p:[.64,-.22,.3],f:[.74,.62,-.14],n:[-.1,.5,.86],hand:'spread'},
    other:{p:[.44,-.3,.4],f:[.45,.85,-.1],n:[-.3,.5,.82],hand:'spread'},
    head:{tilt:.06,turn:-.03,nod:-.05},speed:8.5,beat:[0,.03,.02]},
  shrug:{title:'Who knows · both palms up',
    lead:{p:[.42,-.5,.48],f:[.62,.3,.72],n:[-.05,.95,-.3],hand:'offer',pole:TUCK},
    other:{p:[.42,-.5,.48],f:[.62,.3,.72],n:[-.05,.95,-.3],hand:'offer',pole:TUCK},
    head:{tilt:.09,turn:0,nod:-.03},shoulders:.12,speed:7,both:true},
  count:{title:'Counting on the fingers',
    lead:{p:[-.06,-.17,.52],f:[-.85,.35,.38],n:[0,-1,0],hand:'point'},
    other:{p:[.2,-.36,.46],f:[.12,.95,.15],n:[-.7,0,.7],hand:'counted'},
    head:{tilt:.03,turn:-.04,nod:.06},speed:6.5,hold:2,beat:[-.025,0,0]},
  explain:{title:'Explain · one hand raised',
    lead:{p:[.6,-.05,.2],f:[.7,.7,-.1],n:[-.1,.5,.86],hand:'cascade',pole:[.45,-1,-.3]},
    other:{p:[.17,-.58,.42],f:[-.6,-.1,.78],n:[-.4,.88,.1],hand:'loose',pole:TUCK},
    head:{tilt:-.05,turn:-.06,nod:-.02},speed:7},
  present:{title:'Present · both palms up',
    lead:{p:[.41,-.5,.5],f:[.6,.28,.75],n:[0,.95,-.3],hand:'offer',pole:TUCK},
    other:{p:[.37,-.42,.5],f:[.5,.34,.8],n:[-.15,.95,-.25],hand:'offer',pole:TUCK},
    head:{tilt:.04,turn:.03,nod:0},speed:7}
};
export const names=Object.fromEntries(Object.entries(poses).map(([k,v])=>[k,v.title]));

// Words that call for a particular pose. Matching biases the choice near
// the time that word is spoken; it never forces a repeat.
const cues={
  think:/\b(hmm+|let me think|i wonder|maybe|perhaps|i guess|not sure|thinking|good question|vielleicht|mal sehen|ich frage mich)\b/i,
  count:/\b(first(ly)?|second(ly)?|third|two (things|reasons|options|ways)|three (things|reasons)|number one|on one hand|another thing|erstens|zweitens|zwei dinge)\b/i,
  aside:/\b(over there|that one|this one|look at|you know what|by the way|guess what|übrigens|schau mal)\b/i,
  excited:/\b(amazing|wow|awesome|incredible|so (cool|good|excited|happy)|can you believe|oh my|wahnsinn|toll|unglaublich)\b/i,
  shrug:/\b(who knows|whatever|i don.?t know|why not|either way|no idea|it depends|wer weiß|keine ahnung|egal)\b/i,
  offer:/\b(what about you|how about|what do you think|you could|for you|and you|und du|was meinst du)\b/i,
  explain:/\b(the thing is|so basically|because|the reason|here.?s|you see|i mean|weil|also)\b/i,
  present:/\b(this is|that.?s|it.?s like|imagine|look|so)\b/i
};

function choosePose(line,at,cueHits,recent,random){
  const weights={present:1,explain:1,offer:.8,excited:.45,aside:.55,shrug:.35,count:.3,think:.25};
  if(line.question){weights.offer+=1;weights.shrug+=.7;}
  if(line.strong){weights.excited+=.9;weights.explain+=.5;}
  if(line.soft){weights.offer+=.6;weights.excited*=.3;weights.think+=.4;}
  if(line.emotion==='happy'||line.emotion==='surprised'||line.emotion==='love')weights.excited+=.8;
  if(line.intent==='personal')weights.present+=.3;
  for(const hit of cueHits)if(Math.abs(hit.at-at)<1.4)weights[hit.pose]+=4;
  for(let i=0;i<recent.length;i++)if(weights[recent[i]])weights[recent[i]]*=i===0?0:.35;
  let sum=0;for(const k in weights)sum+=weights[k];
  let r=random()*sum;
  for(const k in weights){r-=weights[k];if(r<0)return k;}
  return 'present';
}

// A timeline of poses for one spoken line. Each pose lands on an accent;
// a matching phrase ("let me think", "first", "who knows") gets its pose
// at the moment it is spoken.
export function planLine(line,recent=[],random=Math.random){
  const d=line.duration||0;
  if(line.quiet||d<.85)return [];
  const text=line.text||'';
  const hits=[];
  for(const [pose,re] of Object.entries(cues)){
    const m=re.exec(text);
    if(m){const i=m.index;hits.push({pose,at:line.starts?.[i]??d*i/Math.max(1,text.length)});}
  }
  hits.sort((x,y)=>x.at-y.at);
  const accents=(line.gestures||[]).concat((line.beats||[]).filter(b=>b.p>=.5))
    .filter(g=>g.t>.3&&g.t<d-.25).sort((x,y)=>x.t-y.t);
  const gap=line.strong?1.25:line.soft?2.1:1.6;
  const out=[];
  const free=(at,pose)=>out.every(e=>Math.abs(e.at-at)>=Math.max(gap*.8,poses[e.at<at?e.pose:pose]?.hold||0));
  // 1. Specific phrases first (strong, structural cues only).
  for(const h of hits){
    if(!['think','count','shrug','excited','aside','offer'].includes(h.pose))continue;
    const at=Math.min(d-.4,Math.max(.25,h.at+.15));
    if(free(at,h.pose))out.push({at,pose:h.pose,cue:true});
  }
  // 2. Open the line early so the hands come up as she starts talking.
  const first=Math.min(accents[0]?.t??.55,.6);
  if(out.every(e=>e.at-first>=gap*.8))out.push({at:Math.max(.25,first),pose:null});
  // 3. Accents fill the rest.
  for(const g of accents)if(free(g.t,'present'))out.push({at:g.t,pose:null});
  out.sort((x,y)=>x.at-y.at);
  // 4. Long stretches without accents get a fresh pose, so nothing freezes.
  for(let i=0;i<out.length;i++){
    const next=out[i+1]?.at??d;
    if(next-out[i].at>3.6)out.splice(i+1,0,{at:out[i].at+(next-out[i].at)/2,pose:null});
  }
  // Pick poses for the open slots, avoiding repeats of the neighbours.
  const seen=recent.slice(0,2);
  for(let i=0;i<out.length;i++){
    const e=out[i];
    if(!e.pose)e.pose=choosePose(line,e.at,hits,[...seen,out[i+1]?.cue?out[i+1].pose:null].filter(Boolean),random);
    seen.unshift(e.pose);seen.length=2;
  }
  // Never the same pose twice in a row: keep the first and let it hold.
  return out.filter((e,i)=>i===0||e.pose!==out[i-1].pose).map(({at,pose})=>({at,pose}));
}

// Exact critically damped spring; keeps velocity across pose changes.
function spring(c,target,dt,speed){
  const err=c.x-target,b=c.v+speed*err,decay=Math.exp(-speed*dt);
  c.x=target+(err+b*dt)*decay;
  c.v=(c.v-speed*b*dt)*decay;
  return c.x;
}
function armState(){
  return {ch:[...HOME.p,...HOME.f,...HOME.n,...HOME.pole].map(x=>({x,v:0})),
    w:{x:0,v:0},anchor:{x:0,v:0}};
}
export function state(s){
  return s.ref??={w:{x:0,v:0},arms:[armState(),armState()],plan:[],cursor:0,recent:[],
    pose:null,lead:1,quiet:9,head:[{x:0,v:0},{x:0,v:0},{x:0,v:0}],shoulders:{x:0,v:0}};
}

export function begin(s,line,text,starts,only){
  const r=state(s);
  line.text=text;line.starts=starts;
  // Test mode: every spoken line moves to the one test pose and holds it.
  r.plan=only&&poses[only]?(line.quiet||line.duration<.6?[]:[{at:.25,pose:only}]):planLine(line,r.recent);
  r.cursor=0;
  // Keep a lead hand for a few lines, then sometimes switch.
  if(Math.random()<.3)r.lead=-r.lead;
}
export function preview(s,kind){
  const r=state(s);
  if(kind==='tour'){
    const order=Object.keys(poses);
    r.preview={list:order.map((pose,i)=>({at:.2+i*2.6,pose})),t:0,end:.2+order.length*2.6+.6};
  }else if(poses[kind])r.preview={list:[{at:.15,pose:kind}],t:0,end:3.6};
}
export function active(s){return (s.ref?.w.x||0)>.02;}

// pose for one arm, mirrored to the lead side
function armTarget(pose,isLead){
  if(!pose)return HOME;
  const p=pose[isLead?'lead':'other'];
  return p===undefined?HOME:p;
}

export function update(a,s,dt,enabled,ik){
  const r=state(s);
  const line=s.line;
  const talking=enabled&&a.talkTarget&&line;
  let t=line?.time||0;
  if(r.preview){
    r.preview.t+=dt;t=r.preview.t;
    if(r.preview.t>r.preview.end||!enabled)r.preview=null;
  }
  const list=r.preview?.list||(talking?r.plan:null);
  // Arrive at each pose a little before its accent.
  let current=null;
  if(list){
    for(const e of list){
      const lead=(poses[e.pose].speed||7)>6?.22:.32;
      if(t>=e.at-lead)current=e.pose;
    }
    if(current&&current!==r.pose){
      r.pose=current;
      if(!r.preview){r.recent.unshift(current);r.recent.length=Math.min(3,r.recent.length);}
    }
  }
  const live=!!(r.preview||talking);
  r.quiet=live?0:r.quiet+dt;
  // Short pauses between sentences keep the hands up; a real stop lowers them.
  const on=live||(enabled&&r.quiet<.7);
  if(!live&&r.quiet>.25)r.pose=null;
  const W=spring(r.w,on?1:0,dt,on?5:3.2);
  if(W<.002&&!on){r.pose=null;return;}
  const pose=r.pose&&poses[r.pose];
  // Gesture speed setting: slow, adaptive or fast transitions.
  const speed=(pose?.speed||5)*(a.gesturePace==='slow'?.74:a.gesturePace==='fast'?1.32:1);

  // Beat strokes on stressed syllables while speaking.
  let beat=0;
  if(talking&&!r.preview){
    for(const b of line.beats||[])if(Math.abs(t-b.t)<.4)beat=Math.max(beat,b.p*bell(t-b.t-.02,.14));
  }else if(r.preview){beat=.55*Math.max(0,Math.sin(t*5.2))**6;}

  const arms=s.arms??=ik.getArms(a);
  if(!arms[0]||!arms[1]||!a.bones.head)return;
  const pos=b=>b.getWorldPosition(b.position.clone());
  const A=pos(arms[0].upper),B=pos(arms[1].upper);
  const center=A.clone().lerp(B,.5),right=A.sub(B).normalize();
  const up=center.clone().set(0,1,0);
  const front=right.clone().cross(up).normalize();
  const head=pos(a.bones.head);
  const span=arms.reduce((l,m)=>l+pos(m.upper).distanceTo(pos(m.lower))+pos(m.lower).distanceTo(pos(m.hand)),0)/2;

  // Save finger rotations, restored before the next mixer update.
  if(s.extras&&!s.restore){for(const j of s.extras)j.before.copy(j.node.quaternion);s.restore=true;}

  for(const arm of arms){
    const side=arm.side,isLead=side===r.lead||!!pose?.both;
    const st=r.arms[side===1?0:1];
    const target=on?armTarget(pose,isLead):HOME;
    const engaged=target!==null&&on;
    const goal=target||HOME;
    const values=[...goal.p,...goal.f,...goal.n,...(goal.pole||DEFAULT_POLE)];
    // Small, slow drift so a held pose is never frozen.
    values[0]+=Math.sin(a.t*.9+side*1.7)*.012;values[1]+=Math.sin(a.t*.63+side)*.01;
    const stroke=pose?.beat||[0,-.034,.026];
    const k=isLead||pose?.both?1:.35;
    values[0]+=stroke[0]*beat*k;values[1]+=stroke[1]*beat*k;values[2]+=stroke[2]*beat*k;
    values[4]-=.12*beat*k;   // the fingers dip with the stroke
    const sp=engaged?speed:4.5;
    const v=st.ch.map((c,i)=>spring(c,values[i],dt,sp*(i>2?.92:1)));
    const anchorW=spring(st.anchor,goal.anchor==='head'?1:0,dt,sp);
    const w=W*spring(st.w,engaged?1:0,dt,engaged?6:3.4);
    if(w<.002)continue;
    const vec=(x,y,z)=>right.clone().multiplyScalar(side*x).addScaledVector(up,y).addScaledVector(front,z);
    const dir=vec(v[3],v[4],v[5]),palm=vec(v[6],v[7],v[8]);
    if(dir.lengthSq()<1e-6||palm.lengthSq()<1e-6)continue;
    const anchor=center.clone().lerp(head,anchorW);
    const point=anchor.addScaledVector(vec(v[0],v[1],v[2]),span);
    ik.solve(arm,point,vec(v[9],v[10],v[11]),dir,palm,side,a.S,w);
    // Expressive fingers: speed of the wrist softens the hand in transit.
    const motion=Math.hypot(st.ch[0].v,st.ch[1].v,st.ch[2].v);
    driveFingers(arm,a.S,st,goal.hand,dt,a.t,motion,isLead||pose?.both?beat:0,w);
  }

  // Head and shoulders follow the pose.
  const h=pose?.head||{tilt:0,turn:0,nod:0};
  const tilt=spring(r.head[0],on?h.tilt*r.lead:0,dt,3.5)*W;
  const turn=spring(r.head[1],on?h.turn*r.lead:0,dt,3.5)*W;
  const nod=spring(r.head[2],on?h.nod:0,dt,3.5)*W;
  const sh=spring(r.shoulders,on?(pose?.shoulders||0):0,dt,5)*W;
  if(s.q){
    a.bones.head.quaternion.multiply(s.q.setFromEuler(s.r.set(nod*a.S,turn,tilt*a.S)));
    if(sh>1e-4){
      a.bones.leftShoulder?.quaternion.multiply(s.q.setFromEuler(s.r.set(0,0,sh*a.S)));
      a.bones.rightShoulder?.quaternion.multiply(s.q.setFromEuler(s.r.set(0,0,-sh*a.S)));
    }
  }
}
