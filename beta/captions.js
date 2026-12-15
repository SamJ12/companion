// Keep the existing provider word timestamps, but only lay out words
// when they are spoken. The avatar remains visible throughout long replies.
export function wordTime(value,previous=0){
  const raw=String(value||'0s').trim();
  const n=parseFloat(raw);
  const seconds=Number.isFinite(n)?(raw.endsWith('ms')?n/1000:n):0;
  return Math.max(0,previous,seconds);
}
export function scrollStep(current,target,dt,reduced=false){
  if(reduced||Math.abs(target-current)<.5)return target;
  return current+(target-current)*(1-Math.exp(-Math.max(0,dt)/.065));
}
export function installRollingCaptions(caption){
  if(!caption)return;
  let active=null,raf=0;
  // Never write the observed class attribute unless its value actually changes.
  function rolling(on){if(caption.classList.contains('rolling')!==on)caption.classList.toggle('rolling',on);}
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function stop(){
    if(raf)cancelAnimationFrame(raf);
    raf=0;active=null;
  }
  function sync(){
    const kara=caption.querySelector('.kara');
    if(caption.classList.contains('off')||!kara){
      stop();rolling(false);return;
    }
    if(active?.kara===kara)return;
    stop();
    // The old renderer animates the entire pre-laid-out reply's dimensions.
    // Cancel those size animations before the first painted frame.
    for(const a of caption.getAnimations?.()||[]){
      if(a.effect?.target===caption&&!a.animationName&&!a.transitionProperty)a.cancel();
    }
    const queue=[];let pending=[],previous=0;
    for(const node of [...kara.childNodes]){
      pending.push(node);
      if(node.nodeType===1&&node.classList.contains('kw')){
        previous=wordTime(node.style.getPropertyValue('--t'),previous);
        node.style.setProperty('--t','0s');
        queue.push({at:previous,nodes:pending});
        pending=[];
      }
    }
    if(!queue.length)return;
    if(pending.length)queue.at(-1).nodes.push(...pending);
    kara.replaceChildren();
    rolling(true);
    const start=performance.now();
    const s=active={kara,queue,index:0,start,last:start,scroll:0};
    function tick(now){
      raf=0;
      if(active!==s||caption.classList.contains('off')||!kara.isConnected)return;
      const elapsed=(now-s.start)/1000;
      const fragment=document.createDocumentFragment();
      let added=false;
      while(s.index<queue.length&&queue[s.index].at<=elapsed+.015){
        fragment.append(...queue[s.index++].nodes);added=true;
      }
      if(added)kara.append(fragment);
      const target=Math.max(0,kara.scrollHeight-kara.clientHeight);
      s.scroll=scrollStep(s.scroll,target,Math.min(.1,Math.max(0,(now-s.last)/1000)),motion.matches);
      s.last=now;
      kara.scrollTop=s.scroll;
      kara.classList.toggle('overflowing',s.scroll>1);
      if(s.index<queue.length||Math.abs(target-s.scroll)>.5)raf=requestAnimationFrame(tick);
      else kara.scrollTop=target;
    }
    tick(start);
  }
  // Watch the existing caption renderer, including speech replacement,
  // microphone messages, interruptions and the captions-off setting.
  // Ignore our own class changes. Only caption replacement or visibility
  // changes may start/stop a rolling session.
  let hidden=caption.classList.contains('off');
  const observer=new MutationObserver(records=>{
    const off=caption.classList.contains('off');
    if(off===hidden&&!records.some(r=>r.type==='childList'))return;
    hidden=off;
    try{sync();}catch(error){stop();rolling(false);console.warn('Rolling captions unavailable',error);}
  });
  observer.observe(caption,{childList:true,attributes:true,attributeFilter:['class']});
  sync();
  return ()=>{observer.disconnect();stop();rolling(false);};
}
