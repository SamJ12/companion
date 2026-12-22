import {glance,eyeShift,followCamera,idleEyes} from './attention.js?v=flow53';
export {normalizeTracks,settleClip} from './attention.js?v=flow53';
import {intention,schedule,articulate,startAct,names as naturalNames,solve,getArms,shapeHand} from './gestures.js?v=570';
import * as reference from './reference.js?v=580';
import * as gestures from './gesture-bank.js?v=631';
import * as stanceFlow from './stance-flow.js?v=6724';
import * as eyeTalk from './eye-talk.js?v=6720';
const flowOf=a=>a.gestureProfile==='v62'?stanceFlow:null;
import {pace} from './choreography.js?v=550';
import {wideAmount,steadyTorso} from './stance.js?v=580';
// Gesture previews for both engines; ids never collide (reference ids are prefixed).
export const names=naturalNames;
export const referenceNames={'ref:tour':'All reference poses · tour',...Object.fromEntries(Object.entries(reference.names).map(([k,v])=>['ref:'+k,v]))};
const ik={solve,getArms,shapeHand};
const referenceMode=a=>a.gestureSet==='reference';
// Continuous conversational movement on top of the current standing pose.
// All state is per loaded avatar. Nothing here changes the audio or facial rig.
const states=new WeakMap();
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const bell=(x,w)=>Math.exp(-((x/w)**2));
function state(a){
  let s=states.get(a.vrm);
  if(!s){
    s={channels:{},quiet:10,age:0,posture:0,recent:[],layers:[],extras:[]};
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
    if(chosen.every(h=>Math.abs(h.t-g.t)>1.35))chosen.push(g);
  }
  const intent=question?'offer':/\b(no|stop|never|enough|nein|nicht|stopp)\b/i.test(text)?'firm':
    /\b(i|my|me|ich|mir|mich)\b/i.test(text)?'personal':'explain';
  return {duration,question,strong,soft,intent,emotion,wordCount:words.length,beats:candidates,gestures:chosen.sort((a,b)=>a.t-b.t)};
}
export function begin(a,text,duration,buffer,starts){
  // V6.10.13: at the pool table her body is over there; the same talk goes to it
  if(window.__poolOn&&window.__poolHost?.gesture){window.__poolHost.gesture({text,duration,question:/[?？]/.test(text),plan:plan(text,duration,a.emotion,buffer,starts),intent:intention(text,duration,a.emotion,starts)},a.emotion);return;}
  eyeTalk.begin(a,text,duration);
  if(!a.flow||!a.vrm)return;
  // V5.8: the speech-to-gesture engine owns the body while she talks.
  if(a.gestureSet==='gesture'){
    (flowOf(a)||gestures).begin(a,{text,duration,question:/[?？]/.test(text),plan:plan(text,duration,a.emotion,buffer,starts),intent:intention(text,duration,a.emotion,starts)});
    return;
  }
  const s=state(a);
  s.line=plan(text,duration,a.emotion,buffer,starts);
  Object.assign(s.line,intention(text,duration,a.emotion,starts));
  s.line.mode=a.gesturePace||'auto';
  schedule(s,s.line);
  if(referenceMode(a)){
    // V5.7: the reference engine owns both arms for this line.
    s.line.pending=[];
    reference.begin(s,s.line,text,starts);
  }
  s.line.time=0;
  s.line.cursor=0;

  if(a.momentPlaying&&!a.performing)a.backToIdle(.85);
}
export function time(a,t){
  eyeTalk.time(a,t);
  const s=a.vrm&&states.get(a.vrm);
  if(s?.line)s.line.time=Math.max(0,t);
}
export function end(a){
  if(window.__poolOn)window.__poolHost?.gestureEnd?.();
  eyeTalk.end(a);
  (flowOf(a)||gestures).end(a);
  const s=a.vrm&&states.get(a.vrm);
  if(s){s.line=null;if(s.act&&!s.act.preview)s.act.release=Math.min(s.act.release,Math.max(s.act.rise,s.act.age));}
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

// Windows in the app's retargeted performances, in seconds. Use a whole
// thought (preparation, gesture, follow-through), not a pose per word.
// Source, start, end, amplitude, intent. The feet stay on the idle track.
const windows=[
  ['easygoing',0,3.55,.97,'casual'],
  ['casual_attitude',.12,4.82,.91,'aside'],
  ['passionate',.44,4.6,.89,'explain'],
  ['passionate',3.3,7.36,.96,'offer'],
  ['sassy',.22,3.96,.81,'offer'],
  ['sassy',2.62,5.82,.78,'aside'],
  ['frustrated',.24,3.96,.81,'soft'],
  ['frustrated',3.6,7.6,.86,'explain'],
  ['frustrated',6.3,10.6,.93,'open'],
  ['frustrated',10.7,14.4,.94,'firm'],
  ['frustrated',14.7,18.9,.86,'casual'],
  ['pointing_fed_up',.25,4.44,.86,'firm'],
  ['pointing_fed_up',7.9,11.86,.8,'firm'],
  ['secret',.83,4.8,.82,'personal'],
  ['secret',5.2,9.23,.74,'soft']
];
function library(a,s){
  if(!a.clips||s.clips===a.clips)return;
  s.clips=a.clips;s.layers=[];s.bank=[];
  const h=a.vrm.humanoid;
  const nodes=new Map();
  for(const name of Object.keys(a.bones)){
    if(/Leg|Foot|hips/.test(name))continue;
    const node=a.bones[name];if(node)nodes.set(node.name+'.quaternion',{name,node});
  }
  for(const side of ['left','right'])for(const finger of ['Thumb','Index','Middle','Ring','Little'])
    for(const segment of finger==='Thumb'?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal']){
      const name=side+finger+segment,node=h.getNormalizedBoneNode(name);
      if(node)nodes.set(node.name+'.quaternion',{name,node,extra:true});
    }
  s.joints=[...nodes.values()];
  s.extras=s.joints.filter(j=>j.extra);
  for(const j of s.joints){
    j.filter=j.node.quaternion.clone();j.pose=j.node.quaternion.clone();j.sample=j.pose.clone();j.before=j.pose.clone();
    j.arm=/Arm|Hand/.test(j.name);
    j.scale=j.arm?1:j.extra ? .92:/Shoulder/.test(j.name) ? .8:j.name==='head' ? .52:.66;
    j.delay=j.extra ? .095:/Hand/.test(j.name) ? .075:/LowerArm/.test(j.name) ? .045:0;
  }
  for(const [name,start,end,gain,kind] of windows){
    const c=a.clips?.['talk_'+name];if(!c)continue;
    const data=new Map();
    for(const track of c.tracks){
      const j=nodes.get(track.name);
      if(j)data.set(j.name,track.createInterpolant());
    }
    const last=Math.min(end,c.duration-.025);
    if(last>start+1&&data.size)s.bank.push({name,start,end:last,gain,kind,data});
  }
}

// Finger nodes are outside the base mixer's clean-pose cache.
export function restore(a){
  gestures.restore(a);
  const s=states.get(a.vrm);
  if(s?.restore){for(const j of s.extras)j.node.quaternion.copy(j.before);s.restore=false;}
}
function sample(layer,j,t){
  const name=layer.flip?j.name.replace(/^(left|right)/,v=>v==='left'?'right':'left'):j.name;
  const it=layer.data.get(name);
  if(!it)return null;
  const q=j.sample.fromArray(it.evaluate(t)).normalize();
  if(layer.flip){q.y=-q.y;q.z=-q.z;}
  return q;
}
function choose(s,line){
  const preferred=line.strong?(line.intent==='firm'?['firm']:['open','offer','firm']):
    line.soft?['soft','personal']:line.question?['offer','aside','open']:
    line.intent==='personal'?['personal','casual','aside']:['casual','aside','explain','open'];
  let best=Infinity,next;
  for(const window of s.bank){
    if(window.kind==='firm'&&!line.strong)continue;
    if(window.name==='secret'&&line.intent!=='personal'&&!line.soft)continue;
    for(const flip of [false,true]){
      const candidate={...window,flip};
      let cost=(preferred.includes(window.kind)?0:.63)+Math.random()*.55;
      const repeat=s.recent.indexOf(window.name);
      if(repeat>=0)cost+=1.55/(1+repeat);
      // Prefer entries whose elbows and wrists are already heading into
      // reach from the previous phrase, even across a change in emotion.
      for(const j of s.joints){
        if(!j.arm)continue;
        const q=sample(candidate,j,window.start+.32);
        if(q)cost+=(1-Math.abs(q.dot(j.pose)))*.58;
      }
      if(cost<best){best=cost;next=candidate;}
    }
  }
  if(!next)return;
  s.recent.unshift(next.name);s.recent.length=Math.min(3,s.recent.length);
  next.t=next.start;next.age=0;next.rate=pace(line,line.mode)*(.95+Math.random()*.10);
  next.gain*=line.soft ? .82:1;
  s.layers.push(next);
}

// Blend rotations with staggered entry and release. A sentence boundary
// never rewinds the sampled performance or cancels an active gesture.
function perform(a,s,line,enabled,dt,accent,pause){
  if(!a.animActive||!a.mixer)return;
  library(a,s);
  const last=s.layers.at(-1);
  if(line&&!line.quiet&&line.duration>.35&&s.layers.length<2&&(!last||last.exit!=null)){
    choose(s,line);
  }
  for(const layer of s.layers){
    layer.age+=dt;
    const target=layer.rate*(line?(.94+.20*accent-.25*pause):.70);
    layer.speed=(layer.speed??target)+(target-(layer.speed??target))*(1-Math.exp(-4*dt));
    layer.t=Math.min(layer.end,layer.t+dt*layer.speed);
    if(layer.exit==null&&(!enabled||s.quiet>.66||layer.end-layer.t<layer.speed*1.04)){
      layer.exit=0;layer.release=enabled?1.12:.53;
    }
    if(layer.exit!=null)layer.exit+=dt;
  }
  if(!s.layers.length){
    for(const j of s.joints)j.filter.copy(j.node.quaternion);
    return;
  }
  // Keep the broadest two-handed sweeps closer to the torso in portrait.
  const narrow=a.framing!=='full'?clamp((.69-a.camera.aspect)/.28):0;
  for(const j of s.joints){
    const base=j.node.quaternion;
    if(j.extra)j.before.copy(base);
    let sum=0;
    for(const l of s.layers){
      const wide=l.kind==='open'||l.name==='passionate'||l.kind==='firm';
      const reach=wide&&j.name.endsWith('UpperArm')?1-.19*narrow:1;
      // Choreography exclusively owns both arms; capture contributes torso phrasing.
      const armChain=j.arm||j.extra||/Shoulder/.test(j.name);
      const weight=(armChain?0:reach)*smooth((l.age-j.delay)/.79)*(l.exit==null?1:1-smooth((l.exit-j.delay)/l.release))*l.gain;
      if(weight<=0)continue;
      const q=sample(l,j,Math.max(l.start,l.t-j.delay*.35));
      if(!q)continue;
      if(!sum)j.pose.copy(q);else j.pose.slerp(q,weight/(sum+weight));
      sum+=weight;
    }
    if(sum>0){
      // Reduce high-frequency capture jitter. Keep the unfiltered base
      // exact at the edges so there is no discontinuity at zero weight.
      j.filter.slerp(j.pose,1-Math.exp(-dt*(j.extra?16:j.arm?13:10)));
      base.normalize().slerp(j.filter,clamp(sum*j.scale));
    }else j.filter.copy(base);
    j.pose.copy(base);
  }
  s.restore=true;
  s.layers=s.layers.filter(l=>l.exit==null||l.exit<l.release+.11);
}

export function track(a,dt,look,camYaw,camPitch,yaw,pitch,weight,roll){
  const s=states.get(a.vrm);
  const busy=a.performing||a.momentPlaying||a.kissing||a.studioDraft||a.previewMood||
    a.gazeOff||a.lookOff||a.kickCam||a.kissCam||a.grabCam||a.camHook;
  const ready=a.flow&&!busy&&!a.talkTarget&&!a.listenTarget&&!a.sfx?.on&&
    !a.orbit?.drag&&!s?.act&&!(s&&reference.active(s))&&!s?.layers.length&&(!a.animActive||a.isOnIdle);
  const lock=a.momentPlaying?weight*.24:weight;
  followCamera(look,a.vrm,dt,camYaw,camPitch,yaw,pitch,lock,s?.away||0,a,ready,roll);
}
export function gaze(a){
  if(a.studioDraft||a.previewMood||a.gazeOff||a.kickCam||a.kissCam||a.lookOff)return;
  idleEyes(a);
  const s=states.get(a.vrm);
  if(!s||a.eyeLock||a.performing)return;
  a.gaze.position.x+=s.glance||0;
}
export function update(a,dt){
  // V5.8.2: recorded gestures are layered on top of her idle; no procedural layers on top.
  if(a.flow&&a.gestureSet==='gesture'){(flowOf(a)||gestures).update(a,dt);return;}
  if(!a.flow&&!states.has(a.vrm))return;
  const s=state(a);
  const enabled=a.flow&&!a.performing&&!a.momentPlaying&&!a.studioDraft&&!a.previewMood;
  const line=enabled&&a.talkTarget?s.line:null;
  s.age+=dt;s.quiet=line&&!line.quiet?0:s.quiet+dt;
  const t=line?.time||0;
  let accent=0,question=0,pause=0;
  if(line&&!line.quiet){
    if(line.question)question=smooth((t-line.duration+.92)/.72);
    while(line.beats[line.cursor]?.t<t-.38)line.cursor++;
    pause=1;
    for(let i=line.cursor;i<line.beats.length&&line.beats[i].t<t+.38;i++){
      const b=line.beats[i];
      pause=Math.min(pause,smooth((Math.abs(t-b.t)-.12)/.26));
    }
    for(const g of line.gestures)accent=Math.max(accent,g.p*bell(t-g.t,.32));
  }
  perform(a,s,line,enabled,dt,accent,pause);
  // A new thought changes stance, with gaze leading the head and the
  // shoulders following. Hold through short gaps instead of alternating.
  s.posture-=dt;
  if(enabled&&(s.posture<=0||line&&line!==s.thought&&s.posture<1.6&&s.age-(s.lookAt??-5)>=1.02)){
    s.thought=line;
    s.posture=(line?2.1:3.3)+Math.random()*2.9;
    s.shift=(Math.random()<.5?-1:1)*(.35+Math.random()*.65);
    s.roll=(Math.random()-.5)*.16;
    s.pitch=(Math.random()-.5)*.085;
    // Outside speech the idle planner owns glances, independent of the
    // shoulder shift. Never turn a change in posture into a second look.
    if(line&&!a.orbit?.drag){
      s.lookAt=s.age;
      s.lookDirection=s.shift;
    }
  }
  const hello=follow(s,'hello',line?.greeting?1:0,dt,7);
  const speaking=follow(s,'talk',line?1:0,dt,4);
  const listening=follow(s,'listen',enabled?a.listening||0:0,dt,5);
  const presence=follow(s,'presence',enabled?1:0,dt,4);
  const wide=wideAmount(a);
  const shift=follow(s,'shift',enabled?s.shift:0,dt,2.4);
  const roll=follow(s,'roll',enabled?s.roll:0,dt,3);
  const pitch=follow(s,'pitch',enabled?s.pitch:0,dt,3.8);
  const ask=follow(s,'ask',question,dt,6);
  const beat=follow(s,'beat',accent,dt,10);
  const breath=presence*Math.sin(a.t*1.42+.45*Math.sin(a.t*.59));
  const since=s.age-(s.lookAt??-5),direction=(s.lookDirection||0)*presence;
  const turn=glance(since)*direction;
  s.away=Math.abs(turn);
  s.glance=eyeShift(since)*direction*.095;
  const q=s.q??=a.bones.hips.quaternion.clone(),r=s.r??=a.bones.hips.rotation.clone();
  function add(name,x,y,z){
    a.bones[name]?.quaternion.multiply(q.setFromEuler(r.set(x*a.S,y,z*a.S,'XYZ')));
  }
  // Keep the speech offset continuous when the audio driver stops.
  const f=enabled&&a.sfx?.on?a.sfx.s:null;
  const nod=follow(s,'voiceNod',f?.nod||0,dt,32);
  const voiceTurn=follow(s,'voiceTurn',f?.turn||0,dt,18);
  add('spine',.04*listening+.03*beat-.014*breath,.061*shift,.047*shift*(1-.48*wide));
  add('chest',-.016*breath+.019*speaking,.046*shift,-.022*shift*(1-.48*wide));
  add('neck',pitch*.42-.038*ask,.06*turn-.036*shift,.4*roll*(1-.25*wide));
  add('head',pitch-.063*hello+.065*beat-.05*ask+speaking*nod*.4,
    .11*turn-.049*shift+speaking*voiceTurn*.45,roll+.079*hello+.064*ask+.04*listening);
  for(const side of [1,-1]){
    const prefix=side===1?'right':'left';
    const rest=s.act||reference.active(s)?0:1;
    add(prefix+'Shoulder',0,side*.012*beat*rest,-side*.014*breath+.012*shift);
    add(prefix+'UpperArm',0,0,-side*.012*breath*rest);
    add(prefix+'LowerArm',0,side*.025*presence*rest,0);
  }
  // Stabilize the torso before arm IK, so the hands retain their intended path.
  steadyTorso(a);
  if(referenceMode(a)){
    if(s.act&&!s.act.preview)s.act=null;
    reference.update(a,s,dt,enabled,ik);
  }else articulate(a,s,dt,enabled);
  if(!a.flow&&!s.layers.length&&presence<.0001)states.delete(a.vrm);
}

export function preview(a,kind,mode='auto'){
  if(!a?.vrm||!a.flow||a.performing)return;
  if(kind.startsWith('ref:')){
    if(!referenceMode(a)||!Object.hasOwn(referenceNames,kind))return;
    if(a.momentPlaying)a.backToIdle(.6);
    a.planNextMoment?.(7,12);
    reference.preview(state(a),kind.slice(4));
    return;
  }
  if(!Object.hasOwn(names,kind))return;
  if(a.momentPlaying)a.backToIdle(.6);
  a.planNextMoment?.(7,12);
  const s=state(a);
  if(s.act){
    s.act.nextPreview={kind,mode};
    s.act.fade??=0;
  }else startAct(s,kind,mode);
}
// Read-only view of the per-avatar motion state (for tests and debugging).
export function inspect(a){return a?.vrm&&states.get(a.vrm);}
