import {motionTempo,rememberTempo,gestureTiming,wallTime,compactKinds,isCompact} from './rhythm.js?v=body562';
// V5.5: original paired body-relative choreography, shared clock.
export const choreography={"present":{"title":"Present an idea · paired open palms","both":true,"cue":{"regex":"\\b(let.s look at|here is|here are|the reason|the important thing|what matters|the main thing|voici|le point important|lo importante|la razón)\\b","flags":"i"},"keys":[[0,"rest",0.3,-0.44,0.32,-25,4,-45],[0.48,"cup",0.25,-0.3,0.46,-28,12,-38],[0.92,"silk",0.44,-0.16,0.55,12,23,-16],[1.32,"silk",0.43,-0.19,0.53,8,16,-20],[1.85,"cup",0.34,-0.32,0.44,-12,9,-35],[2.3,"rest",0.32,-0.46,0.3,-20,4,-55]],"support":[[0,"rest",0.31,-0.47,0.31,-24,3,-52],[0.54,"cup",0.24,-0.36,0.43,-33,9,-35],[0.92,"cup",0.35,-0.25,0.49,0,15,-22],[1.38,"silk",0.38,-0.23,0.47,6,13,-25],[1.85,"cup",0.31,-0.34,0.4,-15,5,-38],[2.3,"rest",0.31,-0.48,0.29,-20,2,-55]]},"contrast":{"title":"Contrast two thoughts · alternating palms","both":true,"cue":{"regex":"\\b(on the contrary|instead of|but then|the difference|not the same|whereas|however|en revanche|par contre|sin embargo|en cambio)\\b","flags":"i"},"keys":[[0,"rest",0.28,-0.46,0.33,-23,5,-52],[0.48,"cup",0.34,-0.31,0.47,-12,16,-33],[0.88,"silk",0.48,-0.12,0.49,18,21,-14],[1.3,"cup",0.39,-0.3,0.44,0,10,-33],[1.82,"cup",0.32,-0.38,0.39,-17,7,-40],[2.28,"rest",0.3,-0.46,0.31,-23,2,-55]],"support":[[0,"rest",0.3,-0.48,0.3,-22,3,-50],[0.48,"cup",0.26,-0.39,0.4,-26,7,-38],[0.88,"cup",0.3,-0.38,0.4,-19,8,-35],[1.3,"cup",0.37,-0.27,0.45,0,15,-22],[1.82,"silk",0.47,-0.14,0.5,17,23,-15],[2.28,"rest",0.31,-0.43,0.33,-20,5,-52]]},"gentle":{"title":"Gentle reassurance · softly cupped hands","both":true,"cue":{"regex":"\\b(i understand|i.m here|don.t worry|you.re okay|it will be okay|no pressure|i hear you|je comprends|ne t.inquiète pas|tranquil[oa]|te entiendo)\\b","flags":"i"},"keys":[[0,"rest",0.28,-0.48,0.29,-22,5,-50],[0.55,"cup",0.23,-0.33,0.42,-30,11,-34],[1.03,"silk",0.34,-0.26,0.5,-12,14,-20],[1.6,"cup",0.33,-0.3,0.45,-18,9,-30],[2.18,"rest",0.29,-0.46,0.29,-22,3,-50]],"support":[[0,"rest",0.3,-0.49,0.29,-20,3,-54],[0.55,"cup",0.24,-0.39,0.36,-24,7,-40],[1.03,"cup",0.29,-0.34,0.43,-20,9,-28],[1.6,"cup",0.28,-0.37,0.39,-24,6,-34],[2.18,"rest",0.3,-0.48,0.29,-21,2,-52]]},"emphasis":{"title":"Conversational beat · lead and support","both":true,"cue":{"regex":"\\b(really important|absolutely|especially|most importantly|make sure|above all|surtout|absolument|sobre todo|muy importante)\\b","flags":"i"},"keys":[[0,"rest",0.31,-0.45,0.32,-25,4,-55],[0.37,"cup",0.32,-0.23,0.44,-20,25,-56],[0.68,"slice",0.39,-0.12,0.53,-8,25,-75],[0.92,"silk",0.4,-0.23,0.54,-6,12,-60],[1.25,"cup",0.35,-0.3,0.46,-14,9,-42],[1.74,"rest",0.31,-0.45,0.32,-22,4,-53]],"support":[[0,"rest",0.32,-0.48,0.29,-23,4,-52],[0.37,"cup",0.27,-0.38,0.39,-22,8,-35],[0.68,"cup",0.3,-0.3,0.44,-18,14,-26],[0.92,"silk",0.32,-0.32,0.42,-16,10,-30],[1.25,"cup",0.29,-0.39,0.36,-22,5,-39],[1.74,"rest",0.31,-0.48,0.29,-23,3,-53]]}};
for(const p of Object.values(choreography))p.cue=new RegExp(p.cue.regex,p.cue.flags);
export function pace(line,mode='auto'){
  if(mode==='slow')return .72;
  if(mode==='fast')return 1.48;
  line=line||{};const d=Math.max(.25,line.duration||3),wps=(line.wordCount||d*2.5)/d;
  const mood=line.soft?.76:line.strong?1.36:line.emotion==='happy'?1.19:1.02;
  return Math.max(.68,Math.min(1.62,mood+(wps-2.6)*.13+((line.power??.5)-.5)*.24));
}
export function planActs(line,previous,library,random=Math.random,history={}){
  if(line.quiet||line.duration<.9)return [];
  const d=line.duration,marks=(line.marks||[]).map(m=>({...m,explicit:true}));
  const accents=(line.gestures||[]).filter(g=>g.t>.27&&g.t<d-.1);
  const brief=d<3.0||line.wordCount<=8;
  const pool=brief&&!line.strong&&!line.soft?compactKinds:line.soft?['gentle','heart','settle','turn']:line.strong?['emphasis','cut','contrast','drive']:line.question?['offer','balance','gentle']:['present','turn','frame','emphasis','contrast','offer','exact'];
  const choose=avoid=>{const opts=pool.filter(k=>k!==avoid);return opts[Math.floor(random()*opts.length)];};
  if(!marks.length&&line.kind)marks.push({kind:brief&&!line.strong&&!line.soft&&line.kind==='offer'?'quickOffer':line.kind,at:accents[0]?.t??d*.48,explicit:true});
  if(!marks.length&&d>=1.15&&(line.strong||line.question||random()<(d>=3?.88:.65))){
    const g=accents.slice().sort((a,b)=>b.p-a.p)[0];marks.push({kind:choose(previous),at:g?.t??d*.49,explicit:false});
  }
  if(d>5.4)for(const g of accents){
    if(marks.length>=Math.min(4,Math.ceil(d/3.4)))break;
    if(marks.every(m=>Math.abs(m.at-g.t)>2.25))marks.push({kind:choose(marks.at(-1)?.kind||previous),at:g.t,explicit:false});
  }
  marks.sort((a,b)=>a.at-b.at);let end=-.2,last=previous;const out=[];
  for(const m of marks){
    const kind=m.kind,path=library[kind];let power=.5,target=m.at,dist=.4;
    for(const g of accents){const delta=Math.abs(g.t-m.at);if(delta<dist){target=g.t;power=g.p;dist=delta;}}
    const timing=gestureTiming(kind,path);
    const rhythm=motionTempo({...line,power},kind,history,random);
    let tempo=rhythm.tempo;
    const lead=timing.peak,length=timing.release+timing.tail;
    let start=Math.max(.045,target-wallTime(lead,timing,kind,tempo));
    if(start<end+.10){if(m.explicit&&target-end>.36)start=end+.10;else continue;}
    if(start>d-.42)continue;
    if(d-start<wallTime(lead,timing,kind,tempo)+.10&&isCompact(kind)&&(!line.mode||line.mode==='auto'))tempo=Math.min(1.64,Math.max(tempo,wallTime(lead,timing,kind,1)/Math.max(.32,d-start-.10)));
    if(!m.explicit&&kind===last)continue;
    out.push({kind,start,tempo,style:rhythm.style,power,target,explicit:m.explicit});
    end=start+wallTime(length,timing,kind,tempo);last=kind;history=rememberTempo(history,rhythm.style);
  }
  return out;
}
export function supportValues(kind,lead,phase){
  const [x,y,z]=lead,follow=Math.max(0,Math.min(1,phase));
  const lift=isCompact(kind)?.07:['heart','scratch','point','idea','count','here','countUp'].includes(kind)?.12:.27;
  return [.32+.09*follow+Math.max(0,x-.35)*.18,-.66+lift*follow+Math.max(0,y+.3)*.10,.16+.18*follow+Math.max(0,z-.42)*.12,-24,8,-42];
}
