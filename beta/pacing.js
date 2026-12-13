// Only the sampled performance and hand paths run on these clocks.
// Audio time, lip sync, idle, stance and full-body actions stay in seconds.
const bound=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const mix=(x,y,k)=>x+(y-x)*k;
const deliberate=new Set(['heart','clasp','settle','scratch','fold','balance','tiny']);
const crisp=new Set(['cut','here','point','drive','wait','dismiss','resolve','idea']);
const precise=new Set(['illustrate','quotes','countUp','scratch','fold','clasp']);

// Estimate delivery from speech duration even when word timings aren't
// available. Short interjections give a poor estimate of speaking speed.
export function delivery(mode,text,line,tired,previous=0){
  if(mode==='relaxed'||mode==='regular')return {mode,energy:0};
  const words=text.match(/[\p{L}\p{N}’']+/gu)||[];
  const units=words.reduce((n,w)=>n+Math.min(11,w.length+1),0);
  const cadence=words.length<4?0:bound((units/Math.max(.5,line.duration)-14)/7,-1,1);
  const gentle=line.soft||/\b(no rush|take (it easy|your time)|slow down|gently|ganz ruhig|keine eile)\b/i.test(text);
  const urgent=line.strong||/\b(hurry|right now|quick(ly)?|immediately|come on|jetzt sofort|schnell|los geht.s)\b/i.test(text);
  let tone=0;
  if(gentle)tone=-.78;
  else if(urgent)tone=.85;
  else if(line.intent==='firm')tone=.55;
  else if(/[!！]/.test(text))tone=.32;
  else if(line.question)tone=.1;
  let energy=tone+.48*cadence-(tired ? .33 : 0);
  if(mode==='energetic')energy=.68+.56*energy;
  return {mode,energy:bound(mix(energy,previous,.15),-1,1)};
}

// Keep the V5 timing available, including its original attack and decay.
// The regular option plays the captured movement at its native rate.
export function layerTiming(line,variation){
  const {mode,energy}=line.pace;
  if(mode==='relaxed')return {mode,rate:(line.soft ? .71 : line.strong ? 1 : .86)*variation,entry:.79,release:1.12,coast:.66};
  if(mode==='regular')return {mode,rate:1,entry:.72,release:1,coast:.66};
  const rate=bound(1.02+.31*energy,.72,1.34);
  return {mode,rate,variation,entry:.73/rate,release:bound(1.02/rate,.74,1.32),coast:.68-.19*energy};
}

export function clipSpeed(layer,line,stress,accent,pause){
  const {timing:t}=layer;
  if(t.mode==='relaxed')return t.rate*(line?(.94+.26*accent-.42*pause):.62);
  if(t.mode==='regular')return line?1:.78;
  if(!line||line.quiet)return t.rate*.68;
  // A window can span several sentences. Pick up the next thought's energy
  // without resetting its sample position. Begin moving ahead of a stress
  // and leave space to breathe in the gaps between phrases.
  const rate=(1.02+.31*line.pace.energy)*t.variation;
  return bound(rate*(.96+.23*stress+.15*accent-.39*pause),.46,1.62);
}

// Make a monotone clock from real time to authored time. The harmonic
// tangents share velocity at each phase boundary, even on a quick return.
// Both hands, wrists, fingers and the corresponding tilt sample it together.
function clock(keys,rates){
  const times=[0],slope=[rates[0]];
  for(let i=0;i<rates.length;i++){
    const a=rates[i],b=rates[i+1]??a;
    times.push(times[i]+(keys[i+1]-keys[i])/a);
    slope.push(2*a*b/(a+b));
  }
  return {
    lead:times[2],duration:times.at(-1),
    sample(t){
      if(t<=0)return 0;
      if(t>=times.at(-1))return keys.at(-1)+(t-times.at(-1))*rates.at(-1);
      let i=0;
      while(t>times[i+1])i++;
      const h=times[i+1]-times[i],u=(t-times[i])/h;
      const offset=u*(1-u)*((1-u)*(slope[i]-rates[i])-u*(slope[i+1]-rates[i]));
      return keys[i]+h*(u*rates[i]+offset);
    }
  };
}

export function gestureTiming(kind,path,pace,release,strength=.5,variation=.5){
  const hit=path?.keys[2][0]??(kind==='scratch'||kind==='fold'?1.1:.88);
  if(pace.mode==='regular')return clock([0,hit*.6,hit,release+1.24],[1,1,1]);
  const emphatic=crisp.has(kind),careful=deliberate.has(kind);
  const energy=bound(pace.energy+(emphatic ? .32 : careful ? -.34 : 0),-1,1);
  const lift=bound(1.07+.27*energy,.8,1.34);
  const strike=bound(lift+.23*strength+(emphatic ? .14 : 0),.82,precise.has(kind)?1.21:1.5);
  const settle=bound(.98+.19*energy-.14*strength+(variation-.5)*.24,.71,precise.has(kind)?1.06:1.2);
  // A pointed remark can hang in the air then withdraw quickly. A quieter
  // answer tends to linger. Vary the return once per thought, never per frame.
  const retreat=bound(1.14+.29*energy+(variation-.5)*.52,.79,precise.has(kind)?1.29:1.54);
  const windup=path?.keys[1][0]??hit*.61;
  const leave=Math.max(hit+.24,release-.31);
  return clock([0,windup,hit,leave,release+1.24],[lift,strike,settle,retreat]);
}
