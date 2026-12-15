import {shapeHand,route} from './hands.js?v=flow4';
import {phrases as originalPhrases} from './phrases.js?v=flow4';
import {choreography,planActs,supportValues} from './choreography.js?v=body562';
import {compactPhrases,isCompact,motionTempo,rememberTempo,gestureTiming,advanceAge,wallTime,scratchRest} from './rhythm.js?v=body562';
const phrases={...choreography,...originalPhrases,...compactPhrases};
// Original upper-body poses. Positions are relative to the performer's
// shoulders, measured in arm lengths. A gesture has its own clock, which
// continues through silences, word boundaries and changes of expression.
const sat=x=>Math.min(1,Math.max(0,x));
const ease=x=>sat(x)**3*(10+sat(x)*(-15+6*sat(x)));
const bump=(x,w)=>Math.exp(-((x/w)**2));
const newMoves=Object.entries(phrases);
export const names={
  ...Object.fromEntries(newMoves.map(([id,e])=>[id,e.title])),
  explain:'Explain, then raise a finger',point:'Point toward you',idea:'Raise a finger',offer:'Open palms',
  clasp:'Bring hands together',fold:'Fold arms',scratch:'Scratch head',
  heart:'Hand to chest',wait:'Palm out',shrug:'Shrug',count:'Two fingers'
};
const cues=[
 ...newMoves.map(([kind,phrase])=>[kind,phrase.cue]),
 ['explain',/here.s (the|one)|let me explain|the thing is|for instance|the point is|here.s why|zum beispiel|ich erkläre/i],
 ['scratch',/scratch (my|your) head|let me think|not sure|no idea|confus|keine ahnung|weiß nicht/i],
 ['fold',/cross (my|your) arms|fold (my|your) arms|disagree|not convinced|fed up|not fair|arme verschränk/i],
 ['clasp',/hands together|please|really hope|thank you|grateful|bitte|danke/i],
 ['point',/point (at|to|toward)|you specifically|your turn|you did it|exactly right|du bist dran/i],
 ['count',/\btwo (things|reasons|options|ways|points)|zwei (dinge|gründe)/i],
 ['idea',/one (thing|more|second)|first of all|idea|just remembered|remember this|wichtig|idee/i],
 ['wait',/wait|hold on|slow down|stop|hang on|warte|halt mal/i],
 ['heart',/i feel|love you|miss you|i promise|my heart|ich fühle|verspreche/i],
 ['shrug',/who knows|whatever|either way|why not|keine sorge|wer weiß/i],
 ['offer',/for example|what do you think|how about|imagine|you could|zum beispiel|wie wäre/i]
];
export function intention(text,duration,emotion,starts){
  const words=text.match(/[\p{L}\p{N}’']+/gu)||[];
  const small=words.length<=3&&text.length<24;
  const greeting=/^(hey+|hi+|hello|hallo|hey there|hi there|oh hey|yeah|yes|okay|sure|mhm|hmm|nope|right|ja|nein|ok)[\s!?.…,]*$/i.test(text.trim());
  // Match a phrase to its final word using the voice's character timing
  // when available. Resolve competing cues in the same breath by priority.
  const marks=[];
  for(const [kind,pattern] of cues){
    const hit=pattern.exec(text);
    if(!hit)continue;
    const index=hit.index+hit[0].lastIndexOf(' ')+1;
    const at=starts?.[index]??duration*index/text.length;
    if(marks.every(m=>Math.abs(m.at-at)>1.6))marks.push({kind,at});
  }
  marks.sort((a,b)=>a.at-b.at);
  const shortReply=/^(sure|right|yeah|yes|yep|no|nope|okay|ok|thanks|thank you|good|nice|perfect|great|absolutely|exactly|of course|danke|ja|genau|natürlich)[!.?,…\s]*$/i.test(text.trim());
  if(greeting||shortReply||(/^(hey|hi|hello|hallo)\b/i.test(text.trim())&&words.length<=4)||(!marks.length&&(small||duration<1.05)))return {quiet:true,greeting:true};
  let kind=marks[0]?.kind;
  if(!kind&&duration>=1.65){
    if(emotion==='angry')kind='emphasis';
    else if(emotion==='love')kind='heart';
    else if(emotion==='surprised'||/[?？]/.test(text))kind='offer';
  }
  return {kind,marks,quiet:false};
}
export function schedule(s,line){line.pending=planActs(line,s.previous,phrases,Math.random,s.rhythmHistory); }
export function startAct(s,kind,preview=false,planned=null){
  if(!Object.hasOwn(names,kind))return;
  const path=phrases[kind];
  const timing=gestureTiming(kind,path),{rise,release}=timing;
  const rhythm=planned||motionTempo({...s.line,mode:typeof preview==='string'?preview:s.line?.mode||'auto'},kind,s.rhythmHistory);
  const tempo=rhythm.tempo;
  if(!preview)s.rhythmHistory=rememberTempo(s.rhythmHistory,rhythm.style);
  const side=s.leadSide&&Math.random()<.66?s.leadSide:(Math.random()<.55?1:-1);
  s.leadSide=side;
  s.act={kind,age:0,...timing,side,preview,tempo,path,power:planned?.power??.55};
  s.previous=kind;s.lastStart=s.age;
  s.after=s.age+wallTime(release+timing.tail,timing,kind,tempo)+1.5+Math.random()*1.3;
}

// Local axes of the normalized VRM skeleton. The elbow pole selects the
// natural outward/down bend. Reach is clamped before solving the triangle.
function solve(arm,goal,pole,direction,palm,side,S,weight){
  const {upper,lower,hand}=arm;
  const V=upper.position,Q=upper.quaternion;
  const pos=b=>b.getWorldPosition(V.clone());
  const shoulder=pos(upper),elbow=pos(lower),wrist=pos(hand);
  const a=shoulder.distanceTo(elbow),b=elbow.distanceTo(wrist);
  if(!(a>1e-5&&b>1e-5))return;
  const ray=goal.clone().sub(shoulder);
  if(ray.lengthSq()<1e-9)return;
  const d=Math.min((a+b)*.955,Math.max(ray.length(),Math.abs(a-b)+.15*(a+b)));
  ray.normalize();
  const x=(a*a+d*d-b*b)/(2*d);
  const out=pole.addScaledVector(ray,-ray.dot(pole));
  if(out.lengthSq()<1e-5)out.copy(elbow).sub(shoulder).addScaledVector(ray,-elbow.clone().sub(shoulder).dot(ray));
  if(out.lengthSq()<1e-5)return;
  out.normalize();
  const u=ray.clone().multiplyScalar(x).addScaledVector(out,Math.sqrt(Math.max(0,a*a-x*x)));
  const f=ray.multiplyScalar(d).sub(u).normalize();
  u.normalize();
  const bend=u.clone().cross(f).normalize();
  if(bend.lengthSq()<.8)return;
  const mat=upper.matrixWorld.clone();
  function aim(bone,X,Y,child){
    const Z=X.clone().cross(Y).normalize();
    if(Z.lengthSq()<.9)return;
    const target=Q.clone().setFromRotationMatrix(mat.makeBasis(X,Z.clone().cross(X),Z));
    if(child){
      const axis=V.clone().set(side*S,0,0);
      target.multiply(Q.clone().setFromUnitVectors(child.position.clone().normalize(),axis));
    }
    const local=bone.parent.getWorldQuaternion(Q.clone()).invert().multiply(target);
    bone.quaternion.slerp(local,weight);
    if(bone===hand){
      // Pronation runs through the forearm. Transfer axial roll after
      // blending, preserving both the world-space palm and wrist center.
      const axis=hand.position.clone().normalize(),q=hand.quaternion;
      const dot=q.x*axis.x+q.y*axis.y+q.z*axis.z;
      const angle=2*Math.atan2(q.w<0?-dot:dot,Math.abs(q.w));
      const share=Math.max(-1.16,Math.min(1.16,angle*.68))*weight;
      const twist=Q.clone().setFromAxisAngle(axis,share);
      lower.quaternion.multiply(twist);
      q.premultiply(twist.invert());
    }
  }
  const Y=bend.multiplyScalar(-side);
  aim(upper,u.multiplyScalar(side*S),Y,lower);
  const fore=f.clone().normalize();
  aim(lower,f.multiplyScalar(side*S),Y,hand);
  direction.normalize();
  const dot=Math.max(-1,Math.min(1,fore.dot(direction))),limit=1.26;
  if(dot<Math.cos(limit)){
    const tangent=direction.clone().addScaledVector(fore,-dot);
    if(tangent.lengthSq()<1e-6)tangent.copy(Y).addScaledVector(fore,-Y.dot(fore));
    direction.copy(fore).multiplyScalar(Math.cos(limit)).addScaledVector(tangent.normalize(),Math.sin(limit));
  }
  const palmAxis=palm.negate();palmAxis.addScaledVector(direction,-palmAxis.dot(direction));
  if(palmAxis.lengthSq()<1e-6)palmAxis.copy(Y).addScaledVector(direction,-Y.dot(direction));
  aim(hand,direction.multiplyScalar(side*S),palmAxis.normalize(),null);
}
function getArms(a){
  const h=a.vrm.humanoid;
  return ['left','right'].map((prefix,i)=>{
    const bone=k=>h.getNormalizedBoneNode(prefix+k);
    const upper=bone('UpperArm'),lower=bone('LowerArm'),hand=bone('Hand');
    if(!upper||!lower||!hand)return null;
    const fingers=['Index','Middle','Ring','Little'].map(f=>['Proximal','Intermediate','Distal'].map(k=>bone(f+k)));
    const thumb=['Metacarpal','Proximal','Distal'].map(k=>bone('Thumb'+k));
    return {upper,lower,hand,fingers,thumb,side:i?-1:1};
  });
}
export function articulate(a,s,dt,enabled){
  const line=s.line;
  if(enabled&&a.talkTarget&&line?.pending?.length){
    // Let an existing movement finish. Drop stale accents after a seek or
    // interruption instead of replaying them on top of the next phrase.
    const next=line.pending[0],late=line.time-next.start;
    if(late>.65)line.pending.shift();
    else if(late>=0&&!s.act){
      line.pending.shift();
      if(next.explicit||next.kind!==s.previous||s.age-s.lastStart>=3)startAct(s,next.kind,false,next);
    }
  }
  const act=s.act;
  if(!act)return;
  if(!enabled||act.fade!=null)act.fade=(act.fade??0)+dt;
  act.age=advanceAge(act,dt);
  const {age,rise,release,kind,path}=act;
  if(age>release+act.tail||act.fade>.44){
    s.act=null;
    if(enabled&&act.nextPreview)startAct(s,act.nextPreview.kind,act.nextPreview.mode);
    return;
  }
  if(!a.bones.head)return;
  const arms=s.arms??=getArms(a);
  if(!arms[0]||!arms[1]||!s.joints)return;
  const pos=b=>b.getWorldPosition(b.position.clone());
  const A=pos(arms[0].upper),B=pos(arms[1].upper);
  const center=A.clone().lerp(B,.5),right=A.sub(B).normalize();
  const up=center.clone().set(0,1,0);
  const front=right.clone().cross(up).normalize();
  const head=pos(a.bones.head);
  const span=arms.reduce((l,r)=>l+pos(r.upper).distanceTo(pos(r.lower))+pos(r.lower).distanceTo(pos(r.hand)),0)/2;
  const beat=bump(age-rise-.22,.34),trail=bump(age-release+.04,.46);
  const returnWindow=isCompact(kind)?act.tail:.78;
  const envelope=ease(age/rise)*(1-ease((age-release)/returnWindow))*(1-ease((act.fade||0)/.44));
  if(kind==='shrug'||kind==='scratch'||kind==='idea'||kind==='explain'){
    const q=s.q,r=s.r;
    const tilt=(kind==='scratch'?-.14:kind==='explain' ? .11-.19*ease((age-rise-.86)/1.15):.105)*act.side*envelope;
    a.bones.head.quaternion.multiply(q.setFromEuler(r.set(.045*envelope*a.S,0,tilt*a.S)));
  }
  // Save finger rotations even when no captured performance is playing.
  if(!s.restore){for(const j of s.extras)j.before.copy(j.node.quaternion);s.restore=true;}
  for(const arm of arms){
    const side=arm.side,lead=side===act.side;
    const paired=!!path?.both||['clasp','fold','offer','shrug'].includes(kind);
    const support=!lead&&!paired;
    const delay=lead||path?.support?0:kind==='fold'?.13:.10;
    const w=ease((age-delay)/rise)*(1-ease((age-release-delay)/Math.max(.18,Math.min(returnWindow,act.tail-delay))))*(1-ease((act.fade||0)/.44));
    if(w<=0)continue;
    const v=(x,y,z)=>right.clone().multiplyScalar(side*x).addScaledVector(up,y).addScaledVector(front,z);
    let anchor=center,target,dir,palm,pole=v(.64,-1,-.28);
    let from='rest',to='silk',phase=age/rise;
    const spread=.08*beat-.045*trail;
    if((kind==='scratch'||isCompact(kind))&&!lead){
      // Independent, low resting arm, no counterphrase.
      solve(arm,pos(arm.upper).addScaledVector(v(...scratchRest.target),span),v(...scratchRest.pole),v(...scratchRest.direction),v(...scratchRest.palm),side,a.S,w);
      shapeHand(arm,a.S,'rest','rest',0,w);
      continue;
    }
    if(path){
      const seconds=Math.max(0,age-delay);
      const frame=route(!lead&&path.support?path.support:path.keys,seconds);
      if(support){frame.values=supportValues(kind,frame.values,envelope);frame.from='rest';frame.to='cup';frame.k=envelope*.7;}
      let [x,y,z,yaw,pitch,roll]=frame.values;
      if(kind==='balance'&&!lead){
        y=-.415-y;pitch=24-pitch;
      }else if(!lead&&!path.support&&!support){
        y-=.035;z-=.038;roll+=4;
      }
      const rad=Math.PI/180;
      yaw*=rad;pitch*=rad;roll*=rad;
      const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
      const cr=Math.cos(roll),sr=Math.sin(roll);
      target=v(x+.11*(1-w),y-.09*(1-w),z+.11*(1-w));
      dir=v(sy*cp,sp,cy*cp);
      palm=v(-sy*sp*cr+cy*sr,cp*cr,-cy*sp*cr-sy*sr);
      if(kind==='illustrate'&&path.support&&lead){
        // Lift the pointing elbow before the downward stroke.
        const lift=ease(seconds/.78)*(1-ease((seconds-2.15)/.78));
        pole.lerp(v(1,-.32,-.21),lift);
        // Keep the index above the other palm even on long-fingered rigs.
        const [base,mid,tip]=arm.fingers[0];
        if(base&&mid&&tip){
          const root=pos(base),joint=pos(mid);
          const reach=(root.distanceTo(pos(arm.hand))+root.distanceTo(joint)+2*joint.distanceTo(pos(tip)))/span;
          const correction=Math.max(-.07,Math.min(.10,reach-.31));
          target.addScaledVector(dir,-correction*ease((seconds-.54)/.54)*(1-ease((seconds-2.12)/.5)));
        }
      }
      solve(arm,anchor.clone().addScaledVector(target,span),pole,dir,palm,side,a.S,w);
      shapeHand(arm,a.S,frame.from,frame.to,frame.k,w);
      continue;
    }
    switch(kind){
      case 'explain':{
        // Pass through a low, bent elbow between an offering palm and
        // an upright index. The hand turns while the arm is still moving.
        const k=age-rise;
        const low=ease((k-.22)/.96);
        const lift=ease((k-1.10)/1.02);
        const soften=ease((k-2.61)/.82);
        const turn=ease((k-.76)/1.09);
        target=v(.39+.105*beat-.24*low+.25*lift-.11*soften,
          -.24+.073*beat-.15*low+.52*lift-.24*soften,
          .55-.16*low+.034*lift+.04*soften);
        dir=v(-.25+.41*turn-.3*soften,.29+.71*turn,.95-.85*turn+.45*soften);
        palm=v(-.32-.46*turn,1-1.1*turn,-.27+1.12*turn);
        from='cup';to='one';phase=(k-.72)/1.07;
        if(k>2.61){from='one';to='silk';phase=(k-2.61)/.82;}
        break;
      }
      case 'point':
        target=v(.16,-.14+.06*beat,.81+.09*beat);
        dir=a.camera.position.clone().sub(center).addScaledVector(target,-span).normalize();
        dir.addScaledVector(right,side*.12);palm=v(-1,-.38,0);to='point';break;
      case 'idea':
      case 'count':
        target=v(.42+.04*trail,.065+.095*beat,.41);dir=v(.12,1,.05);palm=v(-.65,0,.8);to=kind==='count'?'two':'one';break;
      case 'wait':
        target=v(.41,.01+.06*beat,.56+.09*beat);dir=v(.06,1,.13);palm=v(0,-.12,1);to='fan';break;
      case 'offer':
      case 'shrug':{
        const high=kind==='shrug';
        target=v(.39+spread, (high?-.07:-.36)+(lead ? .07:0)+.09*beat,.47+.065*beat);
        dir=v(high ? .38:-.24,.22+.18*beat,1);palm=v(-.2,1,-.19);
        from='cup';to=lead?'fan':'silk';phase*=lead?1:.87;
        if(high)a.bones[side>0?'leftShoulder':'rightShoulder']?.quaternion.multiply(s.q.setFromEuler(s.r.set(0,0,.16*w*side*a.S)));
        break;
      }
      case 'heart':
        target=v(.117-.029*beat,-.193+.036*beat,.382+.013*trail);dir=v(-1,.52,-.13);palm=v(-.12,-.1,-1);to='silk';break;
      case 'clasp':
        target=v(.049,-.31+.085*beat,.46);dir=v(-.09,1,.32);palm=v(-1,-.2,0);to='slice';break;
      case 'fold':
        target=v(-.169,lead?-.31:-.425,lead ? .387:.34);dir=v(-1,.18,-.46);palm=v(.34,0,-1);pole=v(.9,-1,.21);to='cup';break;
      case 'scratch':{
        const t=Math.max(0,age-rise),rub=Math.sin(t*14)*ease(t/.18)*(1-ease((t-1.05)/.31));
        anchor=head;target=v(.357+.012*rub,.117+.027*rub,.077);dir=v(-.63,1,-.14);palm=v(-1,-.5,-.05);
        pole=v(1,-.39,.7);from='cup';to='rub';phase=.5+.4*rub;break;
      }
    }
    // A quiet counterphrase, sharing the lead arm's envelope.
    if(support){anchor=center;target=v(...supportValues(kind,[.35,-.2,.5],envelope).slice(0,3));dir=v(-.22,.12,1);palm=v(-.28,1,-.18);pole=v(.66,-1,-.3);from='rest';to='cup';phase=envelope*.65;}
    target.add(v(.12*(1-w),-.07*(1-w),.12*(1-w)));
    solve(arm,anchor.clone().addScaledVector(target,span),pole,dir,palm,side,a.S,w);
    shapeHand(arm,a.S,from,to,phase,w);
  }
}
