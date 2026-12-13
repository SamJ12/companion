// Original upper-body poses. Positions are relative to the performer's
// shoulders, measured in arm lengths. A gesture has its own clock, which
// continues through silences, word boundaries and changes of expression.
const sat=x=>Math.min(1,Math.max(0,x));
const ease=x=>sat(x)**3*(10+sat(x)*(-15+6*sat(x)));
const bump=(x,w)=>Math.exp(-((x/w)**2));
export const names={
  explain:'Explain, then raise a finger',point:'Point toward you',idea:'Raise a finger',offer:'Open palms',
  clasp:'Bring hands together',fold:'Fold arms',scratch:'Scratch head',
  heart:'Hand to chest',wait:'Palm out',shrug:'Shrug',count:'Two fingers'
};
const cues=[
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
export function intention(text,duration,emotion){
  const words=text.match(/[\p{L}\p{N}’']+/gu)||[];
  const small=words.length<=3&&text.length<24;
  const greeting=/^(hey+|hi+|hello|hallo|hey there|hi there|oh hey|yeah|yes|okay|sure|mhm|hmm|nope|right|ja|nein|ok)[\s!?.…,]*$/i.test(text.trim());
  const explicit=cues.find(([,re])=>re.test(text));
  if(greeting||(/^(hey|hi|hello|hallo)\b/i.test(text.trim())&&words.length<=4)||(!explicit&&(small||duration<1.05)))return {quiet:true,greeting:true};
  let kind=explicit?.[0];
  if(!kind&&duration>=2.4){
    if(emotion==='angry')kind='fold';
    else if(emotion==='love')kind='heart';
    else if(emotion==='surprised'||/[?？]/.test(text))kind='offer';
  }
  const at=explicit?text.search(explicit[1])/Math.max(1,text.length):.38;
  return {kind,at,quiet:false};
}
export function schedule(s,line){
  if(line.quiet||s.act||s.age<(s.after||0))return;
  let kind=line.kind;
  // Leave some sentences entirely to the underlying performance.
  if(!kind&&line.duration>3.1&&Math.random()<.54){
    const pool=line.soft?['heart','clasp']:['offer','idea','explain','heart'];
    const options=pool.filter(x=>x!==s.previous);
    kind=options[Math.floor(Math.random()*options.length)];
  }
  if(!kind||kind===s.previous&&s.age-s.lastStart<10)return;
  const at=line.at*line.duration;
  const beat=line.gestures.find(g=>Math.abs(g.t-at)<.85);
  line.pending={kind,start:Math.max(.18,(beat?.t??at)-.74)};
}
export function startAct(s,kind,preview=false){
  if(!Object.hasOwn(names,kind))return;
  const hold=({explain:3.45,fold:3.1,clasp:2.2,scratch:1.55,wait:1.05,point:1,idea:1.25,heart:1.82})[kind]??1.4;
  const rise=kind==='scratch'||kind==='fold'?1.1:.82;
  s.act={kind,age:0,rise,release:rise+hold+Math.random()*.38,side:Math.random()<.54?1:-1,preview};
  s.previous=kind;s.lastStart=s.age;
  s.after=s.age+rise+hold+2.35+Math.random()*1.6;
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
  const d=Math.min((a+b)*.975,Math.max(ray.length(),Math.abs(a-b)+.09*(a+b)));
  ray.normalize();
  const x=(a*a+d*d-b*b)/(2*d);
  const out=pole.addScaledVector(ray,-ray.dot(pole)).normalize();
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
  }
  const Y=bend.multiplyScalar(-side);
  aim(upper,u.multiplyScalar(side*S),Y,lower);
  aim(lower,f.multiplyScalar(side*S),Y,hand);
  aim(hand,direction.normalize().multiplyScalar(side*S),palm.negate(),null);
}
function getArms(a){
  const h=a.vrm.humanoid;
  return ['left','right'].map((prefix,i)=>{
    const bone=k=>h.getNormalizedBoneNode(prefix+k);
    const upper=bone('UpperArm'),lower=bone('LowerArm'),hand=bone('Hand');
    if(!upper||!lower||!hand)return null;
    const fingers=['Index','Middle','Ring','Little'].map(f=>['Proximal','Intermediate','Distal'].map(k=>bone(f+k)));
    return {upper,lower,hand,fingers,side:i?-1:1};
  });
}
export function articulate(a,s,dt,enabled){
  const line=s.line;
  if(enabled&&a.talkTarget&&line?.pending&&line.time>=line.pending.start&&!s.act){
    startAct(s,line.pending.kind);line.pending=null;
  }
  const act=s.act;
  if(!act)return;
  if(!enabled)act.fade=(act.fade??0)+dt;
  act.age+=dt;
  const {age,rise,release,kind}=act;
  if(age>release+1.24||act.fade>.44){s.act=null;return;}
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
  const envelope=ease(age/rise)*(1-ease((age-release)/1.14))*(1-ease((act.fade||0)/.44));
  if(kind==='shrug'||kind==='scratch'||kind==='idea'||kind==='explain'){
    const q=s.q,r=s.r;
    const tilt=(kind==='scratch'?-.14:kind==='explain' ? .11-.19*ease((age-rise-.86)/1.15):.105)*act.side*envelope;
    a.bones.head.quaternion.multiply(q.setFromEuler(r.set(.045*envelope*a.S,0,tilt*a.S)));
  }
  // Save finger rotations even when no captured performance is playing.
  if(!s.restore){for(const j of s.extras)j.before.copy(j.node.quaternion);s.restore=true;}
  for(const arm of arms){
    const side=arm.side,lead=side===act.side;
    if(!lead&&!['clasp','fold','offer','shrug'].includes(kind))continue;
    const delay=lead?0:kind==='fold' ? .16:.085;
    const w=ease((age-delay)/rise)*(1-ease((age-release-delay)/1.02))*(1-ease((act.fade||0)/.44));
    if(w<=0)continue;
    const v=(x,y,z)=>right.clone().multiplyScalar(side*x).addScaledVector(up,y).addScaledVector(front,z);
    let anchor=center,target,dir,palm,pole=v(.64,-1,-.28),curl=.15;
    const spread=.08*beat-.045*trail;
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
        curl=.21+.75*ease((k-.68)/1.09)-.4*soften;
        break;
      }
      case 'point':
        target=v(.16,-.14+.06*beat,.81+.09*beat);
        dir=a.camera.position.clone().sub(center).addScaledVector(target,-span).normalize();
        dir.addScaledVector(right,side*.12);palm=v(-1,-.38,0);curl=1;break;
      case 'idea':
      case 'count':
        target=v(.42+.04*trail,.065+.095*beat,.41);dir=v(.12,1,.05);palm=v(-.65,0,.8);curl=.93;break;
      case 'wait':
        target=v(.41,.01+.06*beat,.56+.09*beat);dir=v(.06,1,.13);palm=v(0,-.12,1);curl=.04;break;
      case 'offer':
      case 'shrug':{
        const high=kind==='shrug';
        target=v(.39+spread, (high?-.07:-.36)+(lead ? .07:0)+.09*beat,.47+.065*beat);
        dir=v(high ? .38:-.24,.22+.18*beat,1);palm=v(-.2,1,-.19);curl=.21;
        if(high)a.bones[side>0?'leftShoulder':'rightShoulder']?.quaternion.multiply(s.q.setFromEuler(s.r.set(0,0,.16*w*side*a.S)));
        break;
      }
      case 'heart':
        target=v(.117-.029*beat,-.193+.036*beat,.382+.013*trail);dir=v(-1,.52,-.13);palm=v(-.12,-.1,-1);curl=.17;break;
      case 'clasp':
        target=v(.049,-.31+.085*beat,.46);dir=v(-.09,1,.32);palm=v(-1,-.2,0);curl=.12;break;
      case 'fold':
        target=v(-.169,lead?-.31:-.425,lead ? .387:.34);dir=v(-1,.18,-.46);palm=v(.34,0,-1);pole=v(.9,-1,.21);curl=.47;break;
      case 'scratch':{
        const t=Math.max(0,age-rise),rub=Math.sin(t*14)*ease(t/.18)*(1-ease((t-1.05)/.31));
        anchor=head;target=v(.357+.012*rub,.117+.027*rub,.077);dir=v(-.63,1,-.14);palm=v(-1,-.5,-.05);
        pole=v(1,-.39,.7);curl=.43+.19*rub;break;
      }
    }
    // Clear the ribcage on the way in, and let the wrist lead the release.
    target.add(v(.17*(1-w),-.09*(1-w),.18*(1-w)));
    solve(arm,anchor.clone().addScaledVector(target,span),pole,dir,palm,side,a.S,w);
    arm.fingers.forEach((digits,i)=>{
      const extended=(['point','idea','count'].includes(kind)&&i===0)||(kind==='count'&&i===1);
      const flex=kind==='explain'&&i===0 ? .22-.19*ease((age-rise-.44)/.58) : extended ? .035:curl*(.91+i*.05);
      digits.forEach((bone,j)=>{
        if(!bone)return;
        const spread=j===0?(1.5-i)*(kind==='count' ? .19:.075)*(1-flex):0;
        const q=s.q.setFromEuler(s.r.set(0,-side*spread,-side*a.S*flex*[1.02,1.34,.77][j]));
        bone.quaternion.slerp(q,w);
      });
    });
  }
}
