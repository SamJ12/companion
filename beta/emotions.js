// Temporary face tester. Only writes to the renderer's transient lab layer.
const choices = [
  ['Smile','😊','happy',{happy:.65,relaxed:.13}],
  ['Laugh','😂',null,{happy:.78,aa:.4,blink:.32}],
  ['Surprise','😮','surprised',{surprised:.68,oh:.17}],
  ['Angry','😠','angry',{angry:.76}],
  ['Sad','😢','sad',{sad:.76}],
  ['Tired','🥱','tired',{sad:.23,relaxed:.36,blink:.52}],
  ['Relaxed','😌','relaxed',{relaxed:.72}],
  ['Shy','☺️','shy',{happy:.33,sad:.23,blink:.14}],
  ['Neutral','😐','neutral',{}]
];
const host = document.createElement('div');
host.id='face-tools';
host.innerHTML = `
<style>
#face-open{position:fixed;right:14px;top:calc(var(--st) + 178px);z-index:4;width:44px;height:44px;border-radius:50%;display:grid;place-items:center}
body:has(#wardbtn[hidden]) #face-open{top:calc(var(--st) + 126px)}
body:is(.paged,.carded,.typing,.game,.wardopen,.dance,.dancepick,.gmenu) #face-tools{display:none}
#face-open svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round}
#face-open[aria-expanded=true]{background:white;color:#232331}
#face-wheel{position:fixed;bottom:calc(var(--sb) + 85px);left:50%;transform:translateX(-50%);width:min(288px,94vw);aspect-ratio:1;border-radius:50%;background:rgba(22,22,32,.87);box-shadow:0 12px 40px #0004;z-index:6;color:white}
#face-wheel[hidden]{display:none}
#face-wheel button{position:absolute;transform:translate(-50%,-50%);border-radius:50%;width:22%;aspect-ratio:1;display:grid;place-content:center;gap:3px;font:600 11px/1.1 system-ui;color:white;touch-action:manipulation}
#face-wheel button span{font-size:25px}
#face-wheel button[aria-pressed=true]{background:white;color:#20202a}
#face-wheel button:active{scale:.98}
#face-wheel button:last-child{border:1px solid #ffffff40;width:26%}
@media(max-height:600px){#face-wheel{bottom:calc(var(--sb) + 8px);left:8px;transform:none;width:min(254px,80vh)}}
</style>
<button id="face-open" class="glass" aria-label="Test expressions" aria-expanded="false" aria-controls="face-wheel">
<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M8.5 9v1m7-1v1M8 14q4 5 8 0"/></svg></button>
<div id="face-wheel" class="glass" role="group" aria-label="Facial expressions" hidden></div>`;
document.body.append(host);
const toggle=host.querySelector('button'), wheel=host.querySelector('#face-wheel');
let owner, model, prior, animation, selected;
function close() {
  cancelAnimationFrame(animation);
  if(owner && owner.labFace===selected) {
    owner.labFace=owner.vrm===model ? prior : null;
    owner.labMix=null;
  }
  owner=model=selected=prior=null;
  wheel.hidden=true;
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Test expressions');
}
function pick(index) {
  cancelAnimationFrame(animation);
  const [name,,key,base]=choices[index];
  const recipe=key && owner.recipes?.[key];
  selected={...(recipe || base)};
  owner.labFace=selected;
  Array.from(wheel.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
  const start=performance.now();
  function tick(now) {
    if (owner?.vrm!==model || owner?.labFace!==selected) return close();
    if (name==='Laugh') {
      const beat=(1-Math.cos((now-start)*.021))*.5;
      selected.aa=.17+.42*beat;
      selected.blink=.18+.35*beat;
      selected.happy=.62+.17*beat;
    }
    animation=requestAnimationFrame(tick);
  }
  animation=requestAnimationFrame(tick);
}
choices.forEach(([name,icon],i)=>{
  const button=document.createElement('button');
  const angle=i*Math.PI/4, radius=i===8?0:36;
  button.style.left=(50+radius*Math.sin(angle))+'%';
  button.style.top=(50-radius*Math.cos(angle))+'%';
  button.innerHTML='<span aria-hidden="true">'+icon+'</span>'+name;
  button.onclick=()=>pick(i);
  wheel.append(button);
});
toggle.onclick=()=>{
  if (!wheel.hidden) return close();
  owner=window.__av;
  if (!owner?.vrm) return;
  model=owner.vrm;
  prior=owner.labFace;
  wheel.hidden=false;
  toggle.setAttribute('aria-expanded','true');
  toggle.setAttribute('aria-label','Close expressions');
  pick(8);
};
document.addEventListener('pointerdown',e=>{if(!wheel.hidden&&!host.contains(e.target))close()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wheel.hidden){close();toggle.focus()}});
window.addEventListener('pagehide',close);
new MutationObserver(()=>{if(!wheel.hidden && !toggle.getClientRects().length) close()})
  .observe(document.body,{attributes:true,attributeFilter:['class']});
