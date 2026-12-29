import {defaults} from './expressions/V1.js';
import * as eyeTalk from './eye-talk.js?v=6720';
export {defaults};
// One set of expression cues for both the live dialogue and the face wheel.
// Only animate controls recognised on this model. Never edit its geometry.
const clamp = (x, max=1) => Math.min(max,Math.max(0,x));
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases = {
  down:['browdown','browlowerer','browlower','eyebrowdown','browsdown','au4'],
  inner:['browinnerup','innerbrowraiser','browraiseinner','browupin','au1'],
  outer:['browouterup','outerbrowraiser','browraiseouter','browupout','au2'],
  cheek:['cheeksquint','cheekraise','cheekraiser','cheekup','au6'],
  narrow:['eyesquint','squint','lidtightener','eyelidsquint','au7'],
  wide:['eyewide','eyeswide','upperlidraiser','eyeopenwide','au5'],
  smile:['mouthsmile','smile','lipcornerpuller','mouthcornerup','lipcornerup','au12'],
  frown:['mouthfrown','frown','lipcornerdepressor','mouthcornerdown','au15'],
  press:['mouthpress','lippress','lippressor','mouthtighten','lipstight','au24'],
  dimple:['mouthdimple','dimple','au14'],
  sneer:['nosesneer','nosewrinkle','au9'],
  chin:['mouthshruglower','chinraise','chinraiser','au17']
};
const lookup=new Map();
for(const [kind,names] of Object.entries(aliases)) for(const name of names)
  for(const side of ['','left','right','l','r']) for(const key of [side+name,name+side])
    lookup.set(key,[kind,side.startsWith('l')?-1:side?1:0]);
const vroid={brw_surprised:'outer',brw_sorrow:'inner',brw_angry:'down',eye_surprised:'wide',eye_joy:'cheek'};
function identify(name) {
  const f=/fcl_(brw|eye)_(surprised|sorrow|angry|joy)$/i.exec(String(name).split('.').pop());
  if(f)return [vroid[(f[1]+'_'+f[2]).toLowerCase()],0];
  const clean=norm(name.split(':').pop());
  return lookup.get(clean) || lookup.get(clean.replace(/^(?:arkit|facial|blendshapes?|face|ccbase|fcl|bs|ctrl|[0-9])+/,''))
    || lookup.get(norm(name.split('.').pop()));
}
function boneType(name) {
  const cleaned=norm(name.split(':').pop()).replace(/^(?:facial|face|ccbase|bip|def|joint|jnt|bone|[0-9])+/,'')
    .replace(/\d+$/,'');
  const root=cleaned.replace(/^(left|right|l(?=brow|cheek|lip|mouth|eye)|r(?=brow|cheek|lip|mouth|eye))/,'');
  // Match "inner" before removing a trailing R side suffix.
  for(const n of [root, root.replace(/(left|right|l|r)$/,'')]){
    if (/^(eye)?brow(inner|in|medial)$|^inner(eye)?brow$/.test(n)) return 'inner';
    if (/^(eye)?brow(outer|out|lateral)$|^outer(eye)?brow$/.test(n)) return 'outer';
    if (/^(eye)?brow(mid|center|centre|middle)?$/.test(n)) return 'brow';
    if (/^(lips?|mouth)(corner|corners)$|^corner(lip|mouth)$/.test(n)) return 'corner';
    if (/^(uppercheek|cheek|cheekupper|cheekbone)$/.test(n)) return 'cheek';
  }
}
export function inspect(vrm) {
  const shapes=[],bones=[],found=new Set(),h=vrm.humanoid;
  const head=h.getRawBoneNode('head'), left=h.getRawBoneNode('leftEye'),right=h.getRawBoneNode('rightEye');
  const presets=['happy','sad','surprised','angry','relaxed'].filter(k=>vrm.expressionManager?.getExpression(k));
  vrm.scene.traverse(mesh=>{
    if(!mesh.isMesh || !mesh.morphTargetInfluences) return;
    const seen=new Set();
    for(const [name,index] of Object.entries(mesh.morphTargetDictionary||{})){
      const match=identify(name);
      if(!match || seen.has(index) || !Number.isFinite(mesh.morphTargetInfluences[index])) continue;
      const [kind,side]=match;
      seen.add(index); found.add(kind);
      shapes.push({values:mesh.morphTargetInfluences,index,kind,side});
    }
  });
  // Eye spacing is our scale reference. Skip ambiguous rigs instead of guessing their units.
  if(head && left && right){
    const local=node=>head.worldToLocal(node.getWorldPosition(head.position.clone()));
    const l=local(left),r=local(right), span=l.distanceTo(r),mid=l.clone().lerp(r,.5);
    const used=new Set();
    head.traverse(node=>{
      if(!node.isBone || !node.parent || !(span>0)) return;
      const kind=boneType(node.name);
      if(!kind || (kind==='corner'&&found.has('smile')&&found.has('frown'))) return;
      const p=local(node).sub(mid).divideScalar(span);
      if(p.length()>1.8 || Math.abs(p.x)<.06 || (kind==='corner'?p.y>-.18:kind==='cheek'?p.y>.25:p.y<-.1)) return;
      const side=Math.sign(p.x);
      if(used.has(kind+side)) return;
      used.add(kind+side);
      // Convert a head-space displacement into this bone parent's coordinates.
      const transform=node.parent.matrixWorld.clone().invert().multiply(head.matrixWorld);
      const zero=p.clone().set(0,0,0).applyMatrix4(transform);
      const axis=(x,y)=>p.clone().set(x*span,y*span,0).applyMatrix4(transform).sub(zero);
      bones.push({node,kind,side,x:axis(side,0),y:axis(0,1),saved:node.position.clone()});
    });
  }
  return {shapes,bones,found,presets,jaw:!!h.getRawBoneNode('jaw'),blink:!!(vrm.lids?.length||vrm.expressionManager?.getExpression('blink'))};
}

const bell=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
export function cues(name,t,speaking=0) {
  const breath=Math.sin(t*2.17)+.36*Math.sin(t*4.11);
  const a=clamp(speaking), free=1-.92*a;
  const drift=.93+.045*breath;
  const lift=bell(t,.32,.21);
  const c={};
  switch(name){
    case 'happy':Object.assign(c,{happy:.31,relaxed:.33,smile:.62,cheek:.51,narrow:.19,dimple:.26,outer:.16+lift*.21,tilt:.04,chinUp:.022});break;
    case 'love':Object.assign(c,{happy:.23,relaxed:.38,smile:.49,inner:.23,cheek:.39,narrow:.16,blink:.09,tilt:.105,chinUp:-.036,lookY:-.04*bell(t,.48,.26),dimple:.22});break;
    case 'laugh':{
      const cycle=t%3.65;
      const pulse=bell(cycle,.31,.125)+.71*bell(cycle,.59,.096)+.88*bell(cycle,.97,.14)+.46*bell(cycle,1.26,.105)+.42*bell(cycle,1.95,.15);
      const exhale=bell(cycle,.75,.73);
      Object.assign(c,{happy:.42+.21*exhale,smile:.68+.16*exhale,cheek:.54+.34*exhale,narrow:.32+.39*exhale,
        blink:.08+.38*exhale+.12*pulse,aa:(.045+.08*exhale+.23*pulse)*free,outer:.17,dimple:.34,
        chinUp:.09*exhale-.086*pulse,tilt:.065+.036*exhale,shoulder:.035*exhale+.056*pulse,chest:.046*pulse-.026*exhale});
      break;
    }
    case 'angry':Object.assign(c,{angry:.87,down:.96,narrow:.59,press:.63*free,sneer:.23,frown:.35,chin:.23,blink:.08,chinUp:-.093,tilt:-.021,chest:.045});break;
    case 'sad':Object.assign(c,{sad:.78,inner:.82,down:.17,frown:.63,chin:.4+.035*Math.sin(t*16),blink:.16,chinUp:-.091,tilt:.051,lookY:-.105});break;
    case 'surprised':Object.assign(c,{surprised:.68+.23*lift,wide:.74,inner:.54,outer:.78,oh:.14*free,chinUp:.075+.039*lift});break;
    case 'tired':Object.assign(c,{sad:.16,relaxed:.3,blink:.38+.14*breath,inner:.1,narrow:.22,chinUp:-.087,tilt:-.085,lookY:-.075});break;
    case 'relaxed':Object.assign(c,{relaxed:.56,cheek:.16,smile:.19,narrow:.11,blink:.14,tilt:.047,chinUp:.022});break;
    case 'shy':Object.assign(c,{happy:.16,relaxed:.17,sad:.18,smile:.4,inner:.23,cheek:.29,blink:.15,tilt:-.088,chinUp:-.078,lookX:.12*bell(t%4,1,.62),lookY:-.058});break;
    default: return c;
  }
  for(const k of Object.keys(c)) c[k]*=drift;
  return c;
}

// V6.21.0, V6.44.0: a face that has to be read at once: the whole-face presets go further, most of all on a model without separate face muscles
function further(all,few,key){
  const more={happy:[few&&/laugh|excited/.test(key)?2.3:1.4,.85],relaxed:[few?1.6:1.2,.8],sad:[few?1.6:1.3,1],angry:[1.7,1],surprised:[1.4,1]};
  if(few&&key==='angry')all.angry=.95;   // no brow muscles: the whole-face preset has to do it
  for(const k in more)if(all[k])all[k]=Math.max(all[k],Math.min(more[k][1],all[k]*more[k][0]));
}
// V6.44.0 Her Faces: a face chosen for a scene (avatar.sceneFace: { key, values, power }, heart-faces.js). It lives like her moods do; power: 1 is the
// face as it is, 2 as far as it goes. The lids keep their measure, and the whole-face presets together never pull the mouth further than one alone could
const WHOLE=['happy','relaxed','sad','angry','surprised'];
export function sceneCues(f,t,talking,few,own){
  if(f.exact){const c={},free=1-.95*clamp(talking);for(const k in f.values)c[k]=/^look/.test(k)?f.values[k]:clamp(f.values[k]*f.power*(['aa','oh','ee','ou','ih'].includes(k)?free:1));return c;}   // V6.45.0: his own face, just as he made it
  const c={...cues(f.key,t,talking),...defaults[f.key],...own,...f.values},free=1-.95*clamp(talking);
  if(!own)further(c,few,f.key);
  for(const k in c)c[k]=k==='blink'?c[k]*Math.min(1,f.power):clamp(c[k]*f.power*(['aa','oh','ee','ou'].includes(k)?free:1));
  const sum=WHOLE.reduce((n,k)=>n+(c[k]||0),0);if(sum>1)for(const k of WHOLE)if(c[k])c[k]/=sum;
  return c;
}

// V6.45.0: the starting point for a face of his own: the chosen one, standing still, as numbers
export function snapshot(a,f){
  const s=state(a),c=f.exact?{...f.values}:sceneCues(f,f.phase??.6,0,!s.rig.found.has('smile'),s.saved?.[f.key]);
  if(!f.exact){for(const k of ['chinUp','tilt','shoulder','chest','lookX','lookY'])delete c[k];if(s.rig.found.has('smile')&&c.happy)c.happy*=.48;if(s.rig.found.has('frown')&&c.sad)c.sad*=.65;}
  return c;
}

const states=new WeakMap();
export const strengthByModel=new WeakMap();
function state(a){
  let s=states.get(a.vrm);
  if(!s){
    const rig=inspect(a.vrm);
    s={rig,values:{},elapsed:0};
    states.set(a.vrm,s);
  }
  a.faceRig=s.rig;
  return s;
}
export function animate(a,dt,add){
  const s=state(a), preview=a.previewMood;
  const cue=a.voiceMood;
  const live=cue && a.talking>.05 && a.t<cue.until && ['neutral','happy','relaxed','shy'].includes(a.emotion);
  const scene=!a.studioDraft&&a.sceneFace||null;
  const name=preview || scene?.key || (a.performing==='test_kick_cam'?'angry':(live?cue.name:a.emotion)) || 'neutral';
  if(s.name!==name || s.preview!==preview){s.elapsed=0;s.name=name;s.preview=preview;}
  s.elapsed+=dt;
  let target=cues(name,a.studioDraft?.frozen ? (a.studioDraft.phase??.6) : s.elapsed,a.studioDraft?.frozen?0:a.talking);
  const draft=a.studioDraft;
  if(draft&&!draft.frozen)draft.livePhase=s.elapsed;
  const id=a.studioId?.();
  if(!s.saved||s.id!==id){s.id=id;s.saved=readPoses(id);}
  const personal=draft ? (draft.compare?null:draft.values) : s.saved[name];
  const edits=personal ? {...defaults[name],...personal} : defaults[name];
  s.edited=scene?.exact?scene.values:edits;
  if(scene)target=sceneCues(scene,s.elapsed,a.talking,!s.rig.found.has('smile'),s.saved[name]);else
  if(edits) for(const [k,value] of Object.entries(edits)) target[k]=value*(['aa','oh','ee','ou'].includes(k)?1-.95*(draft?.frozen?0:a.talking):1);
  // V6.8.0 Eye Talk: the line's vibe, stressed words, pauses and gaze on top of her expression
  const eyes=!draft&&!preview&&!a.labFace&&!scene?eyeTalk.overlay(a,dt):null;
  if(eyes)for(const k in eyes)if(eyes[k])target[k]=(k==='lookX'||k==='lookY')?(target[k]||0)+eyes[k]:Math.min(1,(target[k]||0)+eyes[k]);
  // models without separate brow / lid shapes: a light touch of the whole-face presets instead
  if(eyes){const f=s.rig.found,put=(k,x)=>{if(x>.004)target[k]=Math.min(1,(target[k]||0)+x)};
    if(!f.has('outer')&&!f.has('inner'))put('surprised',Math.min(.2,.42*Math.max(eyes.outer,eyes.wide,eyes.inner*.5)));
    if(!f.has('inner'))put('sad',Math.min(.22,.4*Math.max(0,eyes.inner-eyes.outer)));
    if(!f.has('down'))put('angry',Math.min(.18,.45*eyes.down));
    if(!f.has('cheek'))put('relaxed',Math.min(.25,.6*eyes.cheek));}
  const strength=draft||scene?1:(strengthByModel.get(a.vrm)??1)*(preview?1:(a.performing==='test_kick_cam'?1:clamp(a.intensity??1,1.2)));
  const v=s.values;
  for(const k in target) v[k]??=0;
  for(const k in v){
    const speed=k==='aa'||k==='shoulder'?24:k==='down'||k==='wide'?14:k==='tilt'||k==='chest'?5:9;
    if(draft?.frozen){v[k]=(target[k]||0);continue;}
    v[k]+=((target[k]||0)*strength-v[k])*(1-Math.exp(-speed*dt));
  }
  if(draft?.frozen || a.performing || a.momentPlaying) return;
  const shoulder=v.shoulder||0;
  add('head',-(v.chinUp||0),0,v.tilt||0);
  add('chest',v.chest||0,0,0);
  add('leftShoulder',0,0,shoulder);
  add('rightShoulder',0,0,-shoulder);
}
export function expression(a,face){
  const s=states.get(a.vrm);
  if(!s || (!a.studioDraft && !a.sceneFace && ((a.performing && a.performing!=='test_kick_cam') || a.kissing)) || (a.labFace&&!s.preview)) return;
  const v=s.values, rig=s.rig;
  if(a.performing==='test_kick_cam') for(const key of Object.keys(face)) face[key]=0;
  const custom=!a.sceneFace&&a.recipes?.[s.name];
  const talk=1-.42*(a.studioDraft?.frozen?0:a.talking);
  let extraSmile=0,extraOh=0;
  if(a.sceneFace?.exact&&v.ih)face.ih=v.ih*talk;
  for(const key of ['happy','angry','sad','surprised','relaxed','blink','aa','oh','ee','ou']){
    if(a.performing!=='test_kick_cam' && s.edited?.[key]==null && custom && !['laugh','love'].includes(s.name)) continue;
    let amount=(v[key]||0)*(key==='blink'?1:talk);
    if(s.edited?.[key]==null && key==='happy' && rig.found.has('smile')) amount*=.48;
    if(s.edited?.[key]==null && key==='sad' && rig.found.has('frown')) amount*=.65;
    if(!a.has(key) && key==='surprised'){
      extraOh=amount*.48;
      continue;
    }
    if(!a.has(key) && key==='relaxed'){
      extraSmile=amount*.42;
      continue;
    }
    if(!['ee','ou'].includes(key) || v[key] || s.edited?.[key]!=null) face[key]=amount;
  }
  if(extraOh) face.oh=Math.max(face.oh||0,extraOh);
  if(extraSmile) face.happy=Math.max(face.happy||0,extraSmile);
  if(!rig.found.has('narrow') && !a.has('angry')) face.blink=Math.max(face.blink||0,(v.down||0)*.22);
}
export function gaze(a){
  const s=states.get(a.vrm);
  if(s&&a.sceneFace){   // V6.45.0: eyes turned up, down or aside, measured from the head, however it lies
    const x=s.values.lookX||0,y=s.values.lookY||0,h=a.vrm.humanoid.getNormalizedBoneNode('head');if(!h||Math.abs(x)+Math.abs(y)<.004)return;
    const g=a.gaze.position,at=h.getWorldPosition(g.clone()),far=at.distanceTo(g)*1.3,m=h.matrixWorld;
    const axis=i=>g.clone().setFromMatrixColumn(m,i).normalize();g.addScaledVector(axis(0),x*far*(a.S||1)).addScaledVector(axis(1),y*far);return;
  }
  if(!s||a.eyeLock||a.performing) return;
  a.gaze.position.x+=s.values.lookX||0;
  a.gaze.position.y+=s.values.lookY||0;
}

function shapesNamed(s,vrm,name){
  const all=s.named??=new Map();let l=all.get(name);
  if(!l){l=[];vrm.scene.traverse(m=>{const i=m.isMesh&&m.morphTargetInfluences?m.morphTargetDictionary?.[name]:undefined;if(i!==undefined&&Number.isFinite(m.morphTargetInfluences[i]))l.push([m.morphTargetInfluences,i]);});all.set(name,l);}
  return l;
}
// Overlay only for the draw call, then restore the mixer's exact values.
// This avoids cumulative drift and leaves speech, physics and saved models intact.
export function draw(a,render){
  const s=states.get(a.vrm);
  if(!s||(!a.studioDraft&&!a.sceneFace&&((a.performing&&a.performing!=='test_kick_cam')||a.kissing))) return render();
  const {rig,values:v}=s;
  const free=1-.42*(a.studioDraft?.frozen?0:a.talking);
  const raw=[];   // V6.45.0: the model's own shapes, 'm:Name'
  const smile=(v.smile||0)*free, frown=(v.frown||0)*free;
  try {
    for(const m of rig.shapes){
      const {kind,values,index,side}=m;
      m.saved=values[index];
      const asym=1+side*(.04+.026*Math.sin(a.t*1.72));
      const gain=['smile','frown','dimple','chin'].includes(kind)?free:1;
      const value=clamp((v[kind]||0)*gain*asym);
      if(value>0) values[index]=Math.max(m.saved,value);
    }
    for(const k in v)if(v[k]>.002&&k.startsWith('m:'))for(const [values,i] of shapesNamed(s,a.vrm,k.slice(2))){raw.push([values,i,values[i]]);values[i]=Math.max(values[i],v[k]);}
    for(const b of rig.bones){
      const p=b.node.position;
      b.saved.copy(p);
      let dx=0,dy=0;
      if(b.kind==='corner'){
        const up=rig.found.has('smile')?0:smile, down=rig.found.has('frown')?0:frown;
        dx=.031*up;dy=.055*up-.043*down;
      } else if(b.kind==='cheek'){
        dy=rig.found.has('cheek')?0:.036*(v.cheek||0);
      } else {
        const lower=rig.found.has('down')?0:v.down||0;
        const inner=b.kind==='inner'||b.kind==='brow';
        const raise=rig.found.has(inner?'inner':'outer')?0:(inner?v.inner:v.outer)||0;
        dy=.053*raise-(inner?.052:.015)*lower;
        dx=inner?-.023*lower:0;
      }
      p.addScaledVector(b.x,dx).addScaledVector(b.y,dy);
    }
    return render(a.studioDraft ? portrait(a) : a.camera);
  } finally {
    while(raw.length){const [values,i,was]=raw.pop();values[i]=was;}
    for(const m of rig.shapes) m.values[m.index]=m.saved;
    for(const b of rig.bones) b.node.position.copy(b.saved);
  }
}

// Trigger on playback, so a slow voice provider doesn't use up the reaction before speech starts.
export const withReactions=Base=>class extends Base {
  _speak(text,options){
    this.avatar.voiceMood=null;
    this.pendingReaction=/\b(?:ha(?:ha)+|hehe+|lol|ha[ ,!-]+ha)\b|\*(?:laughs|giggles)|[😂🤣]/i.test(text)?'laugh'
      : /\b(?:i love you|love you too|i adore you|i missed you)\b|[🥰😍❤]/i.test(text)?'love':null;
    return super._speak(text,options);
  }
  played(info){
    if(this.pendingReaction){
      this.avatar.voiceMood={name:this.pendingReaction,until:this.avatar.t+Math.min(info.dur||2,3.4)};
      this.pendingReaction=null;
    }
    return super.played(info);
  }
};

const poseKey=id=>'companion-beta:expression-v1:'+id;
function readPoses(id){
  try{return JSON.parse(localStorage.getItem(poseKey(id)))||{};}catch{return {};}
}
export function poses(a){return states.get(a.vrm)?.saved||{};}
export function savePose(a,key,values){
  const s=states.get(a.vrm), id=a.studioId?.();
  if(!id||s?.id!==id) throw Error('Character changed');
  const next=readPoses(id);
  if(Object.keys(values).length) next[key]={...values};
  else delete next[key];
  localStorage.setItem(poseKey(id),JSON.stringify(next));
  s.saved=next;
}
// Frame the eyes inside the visible region without moving the main camera.
function portrait(a){
  const d=a.studioDraft,h=a.vrm.humanoid;
  const point=k=>h.getRawBoneNode(k)?.getWorldPosition(a.camera.position.clone());
  const l=point('leftEye'),r=point('rightEye'), eyes=l&&r;
  const center=eyes?l.clone().lerp(r,.5):point('head');
  if(!center)return a.camera;
  const span=eyes?l.distanceTo(r):.065;
  if(!(span>0))return a.camera;
  const cam=d.camera??=a.camera.clone();
  const box=d.view.getBoundingClientRect(), w=innerWidth,H=innerHeight;
  const size=Math.max(1,Math.min(box.width,box.height));
  center.y+=span*(eyes?-.43:.55);
  cam.fov=22;
  const dist=span*5.4*H/size/(2*Math.tan(Math.PI*11/180))/d.zoom;
  cam.position.copy(center);
  // Use the eye line to keep the presets relative to the face.
  const yaw=eyes?Math.atan2(r.z-l.z,l.x-r.x):0;
  const angle=d.angle+yaw-Math.round(yaw/Math.PI)*Math.PI;
  cam.position.z+=dist*Math.cos(angle);
  cam.position.x+=dist*Math.sin(angle);
  cam.lookAt(center);
  cam.setViewOffset(w,H,(w-box.width)/2-box.left,(H-box.height)/2-box.top,w,H);
  return cam;
}

// While paused, only drive the face. The body mixer, springs, gaze, blink
// timer and speech clock stay out of the preview.
export function frozenFrame(a,visemes){
  still(a,visemes);
  draw(a,cam=>a.renderer.render(a.scene,cam));
}
function still(a,visemes){
  const n=a.vrm, manager=n.expressionManager;
  animate(a,0,()=>{});
  const face={...a.labFace};
  expression(a,face);
  if(manager){
    for(const entry of manager.expressions){
      const k=entry.expressionName;
      if(!/^look|^neutral/.test(k))manager.setValue(k,clamp(face[k]||0));
    }
    manager.update();
  }
  if(!a.has('blink'))for(const lid of n.lids||[]){
    lid.bone.quaternion.copy(lid.rest).multiply(lid.q.identity().setFromAxisAngle(lid.axis,lid.max*clamp(face.blink||0)));
  }
  const jaw=n.humanoid.getNormalizedBoneNode('jaw');
  if(jaw){
    jaw.rotation.x=.25*Math.max(0,...visemes.map(k=>a.has(k)?0:face[k]||0));
    n.humanoid.update();
  }
}
// V6.21.0 One still face for the pose editor (My poses): the same faces as when she lives, on any model. draw() must follow.
export function hold(a,{key,phase=.6,values},visemes){
  const was=[a.studioDraft,a.previewMood,a.labFace], rig=state(a).rig, own=states.get(a.vrm).saved?.[key];
  // A still has no movement to help it: whole-face presets go further, most of all on a model without separate face muscles.
  const all={...cues(key,phase),...defaults[key],...own,...values}, few=!rig.found.has('smile');
  if(!own)further(all,few,key);
  a.previewMood=key;a.labFace=null;a.studioDraft={frozen:true,phase,values:all};
  try{still(a,visemes);}finally{[a.studioDraft,a.previewMood,a.labFace]=was;}
}
