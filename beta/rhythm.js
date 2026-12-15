// Body Rhythm: authored phase clocks and a per-avatar tempo palette.
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const lerp=(a,b,t)=>a+(b-a)*t;
const micro=new Set(['quickBeat','quickOffer','quickConfirm']);
const delicate=new Set(['scratch','fold','clasp','heart','gentle','settle','illustrate','countUp','balance']);
export const compactKinds=['quickBeat','quickOffer','quickConfirm'];
export const compactPhrases={
  quickBeat:{title:'Quick conversational beat',cue:/(?!)/,keys:[[0,'rest',.32,-.53,.22,-20,2,-45],[.22,'cup',.30,-.37,.35,-17,13,-37],[.42,'silk',.36,-.27,.41,-6,16,-24],[.64,'cup',.33,-.37,.34,-15,6,-36],[1.02,'rest',.32,-.53,.22,-20,2,-45]]},
  quickOffer:{title:'Small open-palm response',cue:/(?!)/,keys:[[0,'rest',.32,-.53,.22,-20,2,-45],[.28,'cup',.26,-.38,.35,-23,10,-33],[.50,'silk',.38,-.31,.43,4,14,-16],[.73,'cup',.34,-.39,.34,-12,7,-34],[1.15,'rest',.32,-.53,.22,-20,2,-45]]},
  quickConfirm:{title:'Compact affirmative beat',cue:/(?!)/,keys:[[0,'rest',.32,-.53,.22,-20,2,-45],[.24,'cup',.28,-.38,.34,-20,14,-42],[.43,'silk',.32,-.30,.40,-9,18,-34],[.65,'cup',.30,-.40,.32,-16,6,-38],[1.04,'rest',.32,-.53,.22,-20,2,-45]]}
};
export function isCompact(kind){return micro.has(kind);}
export function motionTempo(line={},kind,history={},random=Math.random){
  const mode=line.mode||'auto';
  const duration=Math.max(.35,line.duration||3),wps=(line.wordCount||duration*2.5)/duration;
  if(mode==='slow')return {tempo:.72,style:'slow'};
  if(mode==='fast')return {tempo:delicate.has(kind)?1.27:1.48,style:'fast'};
  const p=clamp(line.power??.5,0,1),speech=clamp((wps-2.6)*.09,-.16,.19);
  if(kind==='scratch')return {tempo:clamp(1.04+speech*.35,.96,1.14),style:'contact'};
  if(line.soft)return {tempo:clamp(.88+speech*.45+.09*p,.80,1.09),style:'soft'};
  if(delicate.has(kind))return {tempo:clamp(1.05+speech+.12*p,.9,1.30),style:'delicate'};
  if(line.strong)return {tempo:clamp(1.37+speech+.18*p,1.20,1.72),style:'firm'};
  if(micro.has(kind))return {tempo:clamp(1.24+speech+.20*p,1.12,1.56),style:'compact'};
  const weights=[['easy',.94,.27],['flow',1.18,.43],['brisk',1.48,.30]];
  for(const entry of weights){if(entry[0]===history.style)entry[2]*=history.run>=2?.08:.35;if(duration<2.8&&entry[0]==='easy')entry[2]*=.45;}
  let draw=clamp(random(),0,.999999)*weights.reduce((sum,e)=>sum+e[2],0),pick=weights.at(-1);
  for(const entry of weights){draw-=entry[2];if(draw<0){pick=entry;break;}}
  return {tempo:clamp(pick[1]+speech+(p-.5)*.16,.82,1.68),style:pick[0]};
}
export function rememberTempo(history={},style){return {style,run:history.style===style?(history.run||1)+1:1};}
export function gestureTiming(kind,path){
  const hold=({explain:3.45,fold:3.1,clasp:2.2,scratch:1.55,wait:1.05,point:1,idea:1.25,heart:1.82})[kind]??1.4;
  const rise=kind==='scratch'||kind==='fold'?.82:(path?.keys[1]?.[0]??.48);
  const release=path?Math.max(rise+.18,path.keys.at(-1)[0]-(micro.has(kind)?.15:.32)):rise+Math.min(hold,kind==='explain'?2.65:kind==='fold'?2.3:1.25);
  const tail=micro.has(kind)?.40:.84;
  const peak=path?.keys[2]?.[0]??(kind==='scratch'||kind==='fold'?1.25:1.04);
  return {rise,release,tail,peak};
}
export function phaseRate(age,timing,kind){
  if(kind==='scratch')return 1;
  const {rise,release,tail}=timing;
  const delicateAct=delicate.has(kind);
  const prep=delicateAct?1.06:1.19,stroke=delicateAct?.97:1.04;
  const hold=delicateAct?.94:.87,ret=micro.has(kind)?1.14:1.04;
  const a=lerp(1,prep,smooth(age/Math.max(.06,rise*.55)));
  const b=lerp(a,stroke,smooth((age-rise*.65)/Math.max(.06,rise*.65)));
  const c=lerp(b,hold,smooth((age-rise)/Math.max(.12,(release-rise)*.45)));
  return lerp(c,ret,smooth((age-release+.10)/Math.max(.12,tail*.45)));
}
export function wallTime(age,timing,kind,tempo=1){
  if(age<=0)return 0;
  const n=48,h=age/n;let sum=0;
  for(let i=0;i<n;i++)sum+=1/phaseRate((i+.5)*h,timing,kind);
  return sum*h/Math.max(.1,tempo);
}
export function advanceAge(act,dt){
  const rate=age=>act.tempo*phaseRate(age,act,act.kind);
  return act.age+dt*rate(act.age+dt*rate(act.age)*.5);
}
// The opposite arm is a resting arm, not a second conversational phrase.
export const scratchRest=Object.freeze({target:[.10,-.86,.13],direction:[.04,-1,.16],palm:[-1,0,.12],pole:[.72,-.70,-.26]});
