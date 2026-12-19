// Stable, measured caption pages. Existing speech timestamps remain the clock.
// A page is fully laid out before the first word appears; no scrolling, masks,
// per-frame measurements, observers or changes to its size while speaking.
export function wordTime(value,previous=0){
  const raw=String(value||'0s').trim(), n=parseFloat(raw);
  return Math.max(0,previous,Number.isFinite(n)?(raw.endsWith('ms')?n/1000:n):0);
}
export function layoutPages(tokens,fits,limit=4){
  const lines=[];let line=[],text='';
  function flush(){if(line.length){lines.push(line);line=[];text='';}}
  function add(token,part,gap){line.push({...token,text:part,gap});text+=gap+part;}
  for(const token of tokens){
    let remaining=token.text;
    let gap=line.length?token.gap:'';
    if(fits(text+gap+remaining)){add(token,remaining,gap);continue;}
    flush();
    if(fits(remaining)){add(token,remaining,'');continue;}
    // Break oversized words (URLs, unspaced scripts) only when necessary,
    // preserving every grapheme and never letting a row exceed its width.
    const units=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(remaining)].map(x=>x.segment):Array.from(remaining);
    let part='';
    for(const unit of units){
      if(part&&!fits(part+unit)){add(token,part,'');flush();part='';}
      part+=unit;
    }
    if(part)add(token,part,'');
  }
  flush();
  const pages=[];for(let i=0;i<lines.length;i+=limit)pages.push(lines.slice(i,i+limit));
  return pages;
}
// Kept for older standalone timing tests, not used by the renderer.
export function scrollStep(current,target,dt,reduced=false){
  return reduced||Math.abs(target-current)<.5?target:current+(target-current)*(1-Math.exp(-Math.max(0,dt)/.065));
}
const sessions=new WeakMap();
export function updateRollingCaption(caption){
  const previous=sessions.get(caption);
  if(previous){previous.cancel();sessions.delete(caption);}
  const kara=caption.querySelector('.kara');
  clearTimeout(caption.__captionRelease);
  // V6.7.12: when the caption is hidden it fades out (opacity, ~0.45 s). Keep the page layout until it is invisible:
  // dropping it at once made the last page jump to the old bottom layout and re-wrap during the fade (a flash).
  if(caption.classList.contains('off')&&kara&&caption.classList.contains('caption-pages')){
    const release=()=>{if(caption.classList.contains('off'))caption.classList.remove('caption-pages');};
    const fade=parseFloat(getComputedStyle(caption).transitionDuration)||0;
    caption.__captionRelease=setTimeout(release,Math.max(450,fade*1000+80));
    return;
  }
  if(caption.classList.contains('off')||!kara){caption.classList.remove('caption-pages');return;}
  const tokens=[];let gap='',last=0;
  for(const node of [...kara.childNodes]){
    if(node.nodeType===3){if(/\s/.test(node.textContent))gap=' ';continue;}
    if(node.nodeType!==1||!node.classList.contains('kw'))continue;
    last=wordTime(node.style.getPropertyValue('--t'),last);
    tokens.push({text:node.textContent,gap,at:last});gap='';
  }
  if(!tokens.length){caption.classList.remove('caption-pages');return;}
  // The only layout owner is this renderer. The original karaoke system
  // supplies the words/timestamps but no longer animates the outer box.
  caption.classList.add('caption-pages');
  const start=performance.now();
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const probe=document.createElement('span');probe.className='caption-measure';
  kara.replaceChildren(probe);
  const width=kara.getBoundingClientRect().width-2;
  const limit=Number(getComputedStyle(caption).getPropertyValue('--caption-lines'))||4;
  const pages=layoutPages(tokens,text=>{probe.textContent=text;return probe.getBoundingClientRect().width<=width;},limit);
  probe.remove();
  if(!pages.length)return;
  let timer=0,fadeTimer=0,cancelled=false;
  const elapsed=()=> (performance.now()-start)/1000;
  const schedule=(fn,at)=>setTimeout(fn,Math.max(0,(at-elapsed())*1000));
  const valid=()=>!cancelled&&kara.isConnected&&!caption.classList.contains('off');
  function show(index){
    if(!valid())return;
    const page=document.createElement('div');page.className='caption-page';
    page.dir='auto';const now=elapsed();
    for(const line of pages[index]){
      const row=document.createElement('div');row.className='caption-line';
      for(const token of line){
        if(token.gap)row.append(document.createTextNode(token.gap));
        const word=document.createElement('span');word.className='caption-word';word.textContent=token.text;
        word.style.setProperty('--word-delay',Math.max(0,token.at-now)+'s');
        row.append(word);
      }
      page.append(row);
    }
    kara.replaceChildren(page);
    if(index+1===pages.length)return;
    // Switch at a complete-line boundary. Fade the entire old page before
    // replacing it; the new page occupies precisely the same four-line area.
    const next=pages[index+1][0][0].at;
    const end=pages[index].at(-1).at(-1).at;
    const at=Math.max(next,end+.11,now+.18);
    const fade=Math.min(.12,Math.max(0,at-now-.06));
    if(!reduced&&fade>0)fadeTimer=schedule(()=>{if(valid())page.style.opacity='0';},at-fade);
    timer=schedule(()=>show(index+1),at);
  }
  sessions.set(caption,{cancel(){cancelled=true;clearTimeout(timer);clearTimeout(fadeTimer);}});
  show(0);
}
