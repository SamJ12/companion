// Continuous conversational movement on top of the current standing pose.
// All state is per loaded avatar. Nothing here changes the audio or facial rig.
const states=new WeakMap();
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const bell=(x,w)=>Math.exp(-((x/w)**2));
function state(a){
  let s=states.get(a.vrm);
  if(!s){
    s={channels:{},side:1,cooldown:0,turn:0};
    states.set(a.vrm,s);
  }
  return s;
}

// Measure local stresses ahead of playback so a hand can start moving before
// the stressed syllable. Sample one channel sparsely, without copying audio.
function accents(buffer){
  if(!buffer)return [];
  const samples=buffer.getChannelData(0), step=Math.round(buffer.sampleRate*.04);
  const energy=[];
  let peak=0;
  for(let i=0;i<samples.length;i+=step){
    let sum=0;
    for(let j=i;j<Math.min(i+step,samples.length);j+=8)sum+=samples[j]**2;
    const level=Math.sqrt(sum*8/step);
    peak=Math.max(peak,level);energy.push(level);
  }
  if(peak<.004)return [];
  const hits=[];
  for(let i=1;i<energy.length-1;i++){
    const level=energy[i];
    if(level<peak*.32||level<energy[i-1]||level<=energy[i+1])continue;
    let mean=0;
    for(let j=Math.max(0,i-6);j<i;j++)mean+=energy[j]/Math.min(i,6);
    hits.push({t:i*.04,p:clamp((level-.42*mean)/peak)});
  }
  return hits;
}

export function plan(text,duration,emotion,buffer,starts){
  const words=[...text.matchAll(/[\p{L}\p{N}’']+/gu)];
  const question=/[?？]/.test(text);
  const strong=emotion==='angry'||emotion==='surprised'||/!!|\b[A-Z]{3,}\b/.test(text);
  const soft=['tired','sad','shy','relaxed'].includes(emotion);
  const peaks=accents(buffer);
  const beats=[],gestures=[];
  const weight=w=>Math.min(9,w[0].length)+2;
  const total=words.reduce((n,w)=>n+weight(w),0);
  let progress=0,last=-1;
  for(const w of words){
    const t=starts?.[w.index]??duration*(progress+weight(w)*.35)/total;
    progress+=weight(w);
    const emph=/^(never|must|really|exactly|absolutely|stop|enough|always|why|how|what|important|please|wirklich|niemals|warum|genau|unbedingt)$/i.test(w[0])||/^[A-Z]{3,}$/.test(w[0]);
    const stress=emph?1:Math.min(.7,w[0].length*.085);
    beats.push({t,p:stress});
  }
  // Audio drives the beat. Text timing fills in when no audio is available.
  const candidates=peaks.length?peaks:beats;
  let word=0;
  for(const b of candidates){
    if(b.t-last<.45||b.p<.35)continue;
    last=b.t;
    while(word<beats.length&&beats[word].t<b.t-.28)word++;
    let near=false;
    for(let i=word;i<beats.length&&beats[i].t<=b.t+.28;i++)if(beats[i].p===1)near=true;
    const power=clamp(b.p*.65+(near ? .45:0)+(strong ? .42:question ? .18:0));
    if((strong||near||power>.65||question&&b.t>duration*.48)&&b.t>Math.min(.32,duration*.3))
      gestures.push({t:b.t,p:power});
  }
  if(!gestures.length&&(strong||question||beats.some(b=>b.p===1)))
    gestures.push({t:Math.min(duration*.7,Math.max(.35,beats.find(b=>b.p===1)?.t||duration*.54)),p:strong ? .94:.54});
  const chosen=[];
  for(const g of gestures.sort((a,b)=>b.p-a.p)){
    if(chosen.every(h=>Math.abs(h.t-g.t)>2.35))chosen.push(g);
  }
  const intent=question?'offer':/\b(no|stop|never|enough|nein|nicht|stopp)\b/i.test(text)?'firm':
    /\b(i|my|me|ich|mir|mich)\b/i.test(text)?'personal':'explain';
  return {duration,question,strong,soft,intent,beats:candidates,gestures:chosen.sort((a,b)=>a.t-b.t)};
}
export function begin(a,text,duration,buffer,starts){
  if(!a.flow||!a.vrm)return;
  const s=state(a);
  s.line=plan(text,duration,a.emotion,buffer,starts);
  s.line.time=0;
  s.line.beatIndex=0;
  s.turn++;
  if(a.momentPlaying&&!a.performing)a.backToIdle(.85);
}
export function time(a,t){
  const s=a.vrm&&states.get(a.vrm);
  if(s?.line)s.line.time=Math.max(0,t);
}
export function end(a){
  const s=a.vrm&&states.get(a.vrm);
  if(s)s.line=null;
}

// Analytic damped spring. Changes of sentence or interruption preserve
// velocity, including when a hand is already on its way down.
function follow(s,key,target,dt,speed){
  const c=s.channels[key]??={x:0,v:0};
  const err=c.x-target,b=c.v+speed*err,decay=Math.exp(-speed*dt);
  c.x=target+(err+b*dt)*decay;
  c.v=(c.v-speed*b*dt)*decay;
  return c.x;
}
export function update(a,dt){
  if(!a.flow&&!states.has(a.vrm))return;
  const s=state(a);
  const active=a.flow&&!a.performing&&!a.momentPlaying&&!a.studioDraft&&!a.previewMood;
  const line=active&&a.talkTarget?s.line:null;
  const t=line?.time||0;
  let nod=0,ask=0;
  s.cooldown-=dt;
  if(line){
    if(line.question)ask=smooth((t-line.duration+.85)/.55);
    while(line.beats[line.beatIndex]?.t<t-.4)line.beatIndex++;
    for(let i=line.beatIndex;i<line.beats.length;i++){
      const beat=line.beats[i];
      if(beat.t>t+.4)break;
      const offset=t-beat.t;
      if(Math.abs(offset)<.4)nod=Math.max(nod,beat.p*(bell(offset,.115)-.46*bell(offset+.14,.12)));
    }
    for(const g of line.gestures){
      if(g.used||t<g.t-.52)continue;
      g.used=true;
      if(t>g.t+.16||s.cooldown>0)continue;
      s.side=s.lastTurn===s.turn?-s.side:s.turn%3===0?-1:1;
      s.lastTurn=s.turn;
      s.stroke={age:Math.max(0,t-g.t+.52),power:(line.soft ? .34:1)*(.35+.65*g.p),
        intent:line.intent,both:line.strong,open:line.question||a.emotion==='surprised',side:s.side};
      s.cooldown=line.strong?1.8:2.55;
    }
  }
  const g=s.stroke;
  if(g){
    g.age+=dt;
    if(g.age>1.85)s.stroke=null;
    else if(!active)g.power=0;
    else if(!line)g.power*=Math.exp(-dt*3.6);
  }
  const talk=follow(s,'talk',line?1:0,dt,7);
  const listen=follow(s,'listen',active?a.listening||0:0,dt,5);
  const tilt=follow(s,'ask',ask,dt,8);
  const beat=follow(s,'beat',nod,dt,17);
  const pulse=g&&active?g.power*smooth(g.age/.43)*smooth((1.45-g.age)/.85):0;
  const turn=follow(s,'turn',pulse*(g?.side||0),dt,8);
  const lean=follow(s,'lean',pulse,dt,8);
  const offset=(name,x,y,z)=>{
    const bone=a.bones[name];if(!bone)return;
    const q=s.q??=bone.quaternion.clone(),r=s.r??=bone.rotation.clone();
    bone.quaternion.multiply(q.setFromEuler(r.set(x*a.S,y,z*a.S,'XYZ')));
  };
  {
    const f=active&&a.sfx?.on?a.sfx.s:null;
    offset('spine',.032*lean+.025*listen,.034*turn,-.015*turn);
    offset('chest',-.021*lean,.061*turn,.019*turn);
    offset('neck',.02*listen-.028*tilt,-.025*turn,.046*tilt);
    offset('head',.085*beat-.045*tilt+talk*(f?.nod||0)*.55,-.047*turn+talk*(f?.turn||0)*.5,
      .065*tilt+.046*listen+talk*(f?.tilt||0)*.5);
  }
  for(const side of [1,-1]){
    const prefix=side===1?'right':'left';
    const lead=g?.side===side;
    const age=(g?.age||0)-(lead?0:.095);
    const effort=active&&g?g.power*(lead?1:g.both ? .65:0):0;
    const lift=follow(s,prefix+'lift',effort*smooth(age/.39)*smooth((1.42-age)/.77),dt,13);
    const bend=follow(s,prefix+'bend',effort*smooth((age-.06)/.34)*smooth((1.54-age)/.86),dt,14);
    const wrist=follow(s,prefix+'wrist',effort*bell(age-.52,.29),dt,11);
    if(lift+bend+wrist<.0001)continue;
    offset(prefix+'Shoulder',0,side*.055*lift,-side*.072*lift);
    // Blend toward a normalized humanoid pose rather than adding elbow
    // rotations on top of unknown resting bends. VRM 0 mirrors X and Z.
    function blend(joint,x,y,z,mix){
      const b=a.bones[prefix+joint];if(!b)return;
      const q=s.q??=b.quaternion.clone(),r=s.r??=b.rotation.clone();
      b.quaternion.slerp(q.setFromEuler(r.set(x*a.S,y,z*a.S,'ZYX')),clamp(mix));
    }
    const personal=g?.intent==='personal',firm=g?.intent==='firm';
    const sweep=bell(age-.86,.26)*effort;
    const inward=personal ? .53:g?.open ? .04:.29;
    blend('UpperArm',inward,side*(.29+.18*lift+(firm ? .14:0)),side*(1.22-.14*lift-.13*sweep),lift);
    blend('LowerArm',0,side*(1.14+.24*bend+(personal ? .19:0)-.16*sweep),0,bend);
    blend('Hand',g?.open?-.46:firm ? .17:-.14,side*.11,side*(.19-.32*wrist),bend);
  }
  if(!a.flow&&Object.values(s.channels).every(c=>Math.abs(c.x)+Math.abs(c.v)<.0001))states.delete(a.vrm);
}
