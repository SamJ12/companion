// Canonical hand space: +x along the fingers, -y into the palm, +z
// toward the thumb. All angles are radians. Each pose has a separate
// bend at each finger's three joints, a fan offset and a thumb profile.
const open=[.07,.08,.04],straight=[.025,.035,.01],loose=[.24,.36,.19],
  hook=[.42,.84,.42],crook=[.69,1.14,.55],closed=[1.29,1.57,.96],
  tucked=[1.39,1.59,1.02],round=[.81,1.25,.65],fold=[1.13,1.49,.88];
const shapes={
  rest:[[.15,.22,.09],[.24,.33,.15],[.32,.42,.18],[.4,.51,.22],[.025,0,-.01,-.05],'soft'],
  silk:[open,[.16,.19,.09],[.31,.37,.18],[.46,.39,.2],[.07,.015,-.03,-.12],'soft'],
  fan:[straight,open,[.13,.14,.08],[.23,.12,.08],[.15,.05,-.055,-.2],'out'],
  flat:[open,open,open,open,[-.04,-.01,.015,.04],'out'],
  slice:[open,open,open,open,[-.095,-.02,.04,.11],'in'],
  cup:[loose,[.36,.44,.17],[.4,.49,.21],[.53,.52,.24],[.04,0,-.035,-.08],'wide'],
  fist:[closed,tucked,tucked,closed,[-.09,-.02,.025,.095],'wrap'],
  firm:[fold,closed,tucked,closed,[-.09,-.02,.025,.08],'wrap'],
  thumb:[closed,tucked,tucked,closed,[-.09,-.02,.025,.09],'up'],
  one:[straight,fold,closed,tucked,[.02,0,.03,.08],'in'],
  two:[straight,open,closed,tucked,[.09,-.055,.025,.07],'in'],
  three:[straight,open,[.14,.13,.06],closed,[.1,0,-.13,.035],'in'],
  rub:[hook,[.48,.89,.41],[.53,.81,.45],[.58,.65,.39],[.04,0,-.02,-.05],'soft'],
  quote:[hook,[.44,.86,.46],closed,tucked,[.01,-.01,.04,.09],'in'],
  pinch:[crook,loose,[.36,.42,.16],[.52,.47,.23],[-.12,.025,-.04,-.14],'touch'],
  small:[[.42,.66,.28],round,fold,closed,[-.11,-.04,.02,.08],'small'],
  gathered:[[.58,.81,.41],[.57,.92,.44],[.61,.87,.41],[.69,.75,.45],[-.32,-.1,.14,.39],'touch'],
  point:[straight,fold,closed,closed,[.015,-.04,.025,.085],'soft'],
  drape:[[.28,.25,.12],[.45,.31,.16],[.59,.48,.21],[.71,.56,.27],[.14,.02,-.06,-.18],'soft'],
  // V5.7 reference poses: a living open hand, each finger a little more curled.
  relaxed:[[.18,.28,.14],[.28,.4,.2],[.38,.5,.25],[.48,.58,.3],[.08,.02,-.03,-.1],'soft'],
  open:[[.1,.16,.08],[.16,.24,.12],[.24,.32,.16],[.32,.38,.2],[.13,.04,-.05,-.16],'out']
};
const thumbs={
  soft:[[.77,-.27,.61],[.92,-.29,.34],[1,-.12,.21]],
  out:[[.46,-.2,.87],[.75,-.26,.65],[.84,-.18,.5]],
  in:[[.87,-.37,.28],[.86,-.34,-.4],[.59,.03,-.82]],
  wide:[[.6,-.62,.49],[.91,-.4,.12],[.94,-.12,-.22]],
  wrap:[[.66,-.71,.25],[.47,-.28,-.85],[.03,.22,-.97]],
  up:[[.27,-.23,.94],[.03,-.17,.98],[-.11,-.06,1]],
  small:[[.77,-.62,.16],[.9,-.35,-.1],[.97,-.11,-.13]]
};
const sat=x=>Math.max(0,Math.min(1,x));
const transition=x=>sat(x)**2*(3-2*sat(x));
const mix=(x,y,k)=>x+(y-x)*k;

// Bake a small pose library once per hand, using the loaded skeleton.
// Normalized bones may omit an articulation or the entire thumb.
export function handLibrary(arm,sign){
  const {hand,fingers,thumb,side}=arm;
  const V=hand.position,Q=hand.quaternion,axis=side*sign;
  const vec=(x,y,z)=>V.clone().set(x*axis,y,z*sign);
  const q=()=>Q.clone().identity();
  const e=hand.rotation.clone();
  const fullThumb=thumb.every(Boolean);
  const length=bone=>bone?.position.length()||0;
  const index=fingers[0];
  const tipLength=length(index[2])*.98;
  const thumbEnd=length(thumb[2])*.78;
  const poseTable={};
  for(const [name,shape] of Object.entries(shapes)){
    const all=[];
    for(let i=0;i<4;i++){
      const curls=shape[i], fan=shape[4][i];
      all.push(curls.map((angle,j)=>q().setFromEuler(e.set(0,j?0:-side*fan,-axis*angle,'YZX'))));
    }
    const profile=shape[5];
    let dirs=thumbs[profile]?.map(v=>vec(...v).normalize());
    if(!dirs&&fullThumb&&index.every(Boolean)&&tipLength>0){
      // Aim the thumb pad at the index pad. Bend the base out toward the
      // thumb side, then close the remaining two links toward the contact.
      const tip=index[0].position.clone(),rot=q();
      for(let j=0;j<3;j++){
        rot.multiply(all[0][j]);
        tip.add((j===2?vec(tipLength,0,0):index[j+1].position.clone()).applyQuaternion(rot));
      }
      // Leave space for the pads. A gathered thumb rests between the
      // first two fingers, while a precision grip meets the index alone.
      const reach=tip.sub(thumb[0].position).add(
        vec(-.29,-.245,name==='gathered'?-.35:0).multiplyScalar(tipLength));
      const a=length(thumb[1]),b=length(thumb[2])+thumbEnd;
      const d=Math.min((a+b)*.992,Math.max(Math.abs(a-b)+1e-5,reach.length()));
      const ray=reach.normalize(),pole=vec(-.25,-.36,1);
      pole.addScaledVector(ray,-ray.dot(pole)).normalize();
      const along=(a*a+d*d-b*b)/(2*d);
      const base=ray.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)));
      const end=ray.multiplyScalar(d).sub(base).normalize();
      dirs=[base.normalize(),end.clone().addScaledVector(pole,.09).normalize(),end.addScaledVector(pole,-.12).normalize()];
    }
    dirs??=thumbs.wide.map(v=>vec(...v).normalize());
    const parent=q();
    const thumbPose=dirs.map((dir,i)=>{
      const offset=thumb[Math.min(i+1,2)]?.position;
      const rest=offset?.lengthSq()?offset.clone().normalize():vec(1,0,1).normalize();
      const local=q().setFromUnitVectors(rest,dir.applyQuaternion(parent.clone().invert()));
      parent.multiply(local);return local;
    });
    all.push(thumbPose);poseTable[name]=all;
  }
  return {poseTable,bones:[...fingers,thumb],tmp:q()};
}

// One hand can arrive at an accent before the other. The little finger
// closes first on a grip, and the index leads as a hand opens.
export function shapeHand(arm,sign,from,to,k,w){
  const {poseTable,bones,tmp}=arm.library??=handLibrary(arm,sign);
  const a=poseTable[from],b=poseTable[to];
  if(!a||!b)return;
  const closing=['firm','fist','gathered','pinch','one','two','thumb','small','three'].includes(to);
  for(let i=0;i<bones.length;i++){
    const lag=i===4 ? .13:(closing?3-i:i)*.053;
    for(let j=0;j<3;j++){
      const node=bones[i][j];if(!node)continue;
      const delay=lag+j*.032;
      const phase=transition((k-delay)/(1-delay));
      tmp.copy(a[i][j]).slerp(b[i][j],phase);
      node.quaternion.slerp(tmp,w);
    }
  }
}

// Smooth trajectory through nonuniform hand keys. Slopes vanish at
// extrema, preserving the intended wrist height without overshoot.
export function route(keys,t){
  let i=0;
  while(i+2<keys.length&&keys[i+1][0]<t)i++;
  const a=keys[i],b=keys[i+1],dt=b[0]-a[0],k=sat((t-a[0])/dt);
  const k2=k*k,blend=k2*(3-2*k);
  const out=[];
  for(let j=2;j<a.length;j++){
    const slope=(l,m,r)=>{
      if(!l||!r)return 0;
      const x=(m[j]-l[j])/(m[0]-l[0]),y=(r[j]-m[j])/(r[0]-m[0]);
      return x*y<=0?0:2*x*y/(x+y);
    };
    out.push(mix(a[j],b[j],blend)+dt*k*(1-k)*((1-k)*slope(keys[i-1],a,b)-k*slope(a,b,keys[i+2])));
  }
  return {values:out,from:a[1],to:b[1],k};
}
