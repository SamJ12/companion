// Oculus-style consonants on imported meshes. Standard VRM uses the vowel approximations.
export const consonants = {
  PP: [null, 0], FF: ['ih', .17], TH: ['ih', .24], DD: ['ih', .28],
  kk: ['aa', .32], CH: ['ou', .45], SS: ['ih', .2], nn: ['ih', .29], RR: ['ou', .37]
};
const letters = {p:'PP', b:'PP', m:'PP', f:'FF', v:'FF', d:'DD', t:'DD', k:'kk', g:'kk',
  c:'kk', j:'CH', s:'SS', z:'SS', x:'SS', n:'nn', l:'nn', r:'RR'};
const pairs = {th:'TH', sh:'CH', ch:'CH', ph:'FF', ck:'kk', ng:'nn', qu:'ou', ee:'ih',
  ea:'ih', oo:'ou', ai:'ee', ay:'ee', oa:'oh'};
const vowels = {a:'aa', e:'ee', i:'ih', o:'oh', u:'ou', w:'ou', y:'ih', h:'aa'};
const strength = {aa:1, ee:.76, ih:.68, oh:.92, ou:.87};
// Common irregular English words. Each token spans a fraction of the word's real timestamps.
const words = {you:'ih ou', your:'ih oh RR', one:'ou aa nn', two:'DD ou', to:'DD ou',
  do:'DD ou', who:'ou', the:'TH ee', what:'ou aa DD', could:'kk ou DD', would:'ou ou DD',
  should:'CH ou DD', love:'nn aa FF', have:'aa FF', of:'aa FF', my:'PP aa ih',
  i:'aa ih', me:'PP ih', we:'ou ih', blue:'PP nn ou', hello:'ee nn oh ou', are:'aa RR',
  maybe:'PP ee ih PP ih', please:'PP nn ih SS', know:'nn oh ou', night:'nn aa ih DD'};

function sounds(word) {
  if (Object.hasOwnProperty.call(words, word)) return words[word].split(' ');
  const result = [];
  for (let i=0; i<word.length; i++) {
    const pair = pairs[word.slice(i,i+2)], c = word[i];
    if (pair) { result.push(pair); i++; continue; }
    if (c === 'e' && i === word.length-1 && /[aeiou][^aeiou]e$/.test(word)) continue;
    if (c === word[i-1] && letters[c]) continue;
    result.push(letters[c] || vowels[c] || 'ih');
  }
  return result;
}

export function score(text, cps=14, starts, ends) {
  const frames = [];
  let total=0;
  for (const match of text.matchAll(/[a-z]+|[^a-z]/gi)) {
    const word=match[0].toLowerCase(), i=match.index;
    const speech=/[a-z]/.test(word);
    const phones=speech ? sounds(word) : [/[0-9]/.test(word) ? 'aa' : ''];
    const start=starts?.[i] ?? total;
    const seconds=speech ? Math.max(1, phones.length)*1.12/cps :
      /[.!?]/.test(word) ? .24 : /[,;:]/.test(word) ? .14 : .035;
    total=ends?.[i+word.length-1] ?? start+seconds;
    const unit=p=>strength[p] ? 1.5 : p==='PP' ? 1.1 : .85;
    const scale=(total-start)/phones.reduce((n,p)=>n+unit(p),0);
    let t=start;
    for (const p of phones) {
      const d=unit(p)*scale;
      frames.push({t,d,i,p});
      t+=d;
    }
  }
  return {frames,total};
}

// Blend across boundaries, leaving a firm middle for closed lips.
export function pose(frames,time,has=()=>false) {
  let lo=0, hi=frames.length;
  while (lo<hi) {
    const mid=(lo+hi)>>1;
    if (frames[mid].t<=time) lo=mid+1; else hi=mid;
  }
  const f=frames[lo-1], next=frames[lo], weights={};
  if (!f || time>=f.t+f.d || !f.p) return weights;
  const add=(p,w)=>{
    if (!p || w<=0) return;
    const [key,gain]=consonants[p] ? (has('viseme_'+p) ? ['viseme_'+p,1] : consonants[p]) : [p,strength[p]];
    if (key) weights[key]=(weights[key]||0)+gain*w;
  };
  let blend=0;
  if (next && next.t<=f.t+f.d+.001) {
    const window=Math.min(.055,f.d*(f.p==='PP' ? .22 : .54));
    const u=Math.max(0,1-(next.t-time)/window);
    blend=u*u*(3-2*u);
    add(next.p,blend);
  }
  add(f.p,1-blend);
  return weights;
}

// Estimate progress through speech in 10 ms bins. Quiet gaps advance much
// less than voiced audio. Provider timestamps take precedence when available.
export function audioTrack(buffer,text) {
  const pcm=buffer.getChannelData(0), hop=Math.max(1,Math.round(buffer.sampleRate/100));
  const levels=new Float32Array(Math.ceil(pcm.length/hop));
  let peak=0;
  for (let i=0;i<levels.length;i++) {
    let sum=0;
    for (let j=i*hop;j<Math.min(pcm.length,(i+1)*hop);j++) sum+=pcm[j]*pcm[j];
    levels[i]=Math.sqrt(sum/hop);
    peak=Math.max(peak,levels[i]);
  }
  const clock=new Float32Array(levels.length);
  let length=0;
  for (let i=0;i<levels.length;i++) {
    clock[i]=length;
    levels[i]=Math.min(1,levels[i]/Math.max(.001,peak));
    length+=levels[i]>.035 ? 1 : .08;
  }
  const plan=score(text.replace(/[^a-z0-9]+/gi,' ').trim());
  return (time,has)=>{
    const i=Math.floor(time*buffer.sampleRate/hop);
    if (!(levels[i]>.012)) return {};
    const weights=pose(plan.frames,clock[i]/length*plan.total,has);
    const gain=Math.min(1.35,.55+Math.sqrt(levels[i]));
    for (const k in weights) weights[k]*=gain;
    return weights;
  };
}
