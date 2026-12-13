import { openStudio } from './studio.js?v=expressions1';
import { strengthByModel } from './performance.js?v=expressions1';
// Temporary face tester. Only writes to the renderer's transient lab layer.
const choices = [
  ['Smile','😊','happy'],
  ['Laugh','😂','laugh'],
  ['Surprise','😮','surprised'],
  ['Angry','😠','angry'],
  ['Sad','😢','sad'],
  ['Tired','🥱','tired'],
  ['Relaxed','😌','relaxed'],
  ['Shy','☺️','shy'],
  ['Love','🥰','love'],
  ['Neutral','😐','neutral']
];
const host = document.createElement('div');
host.id='face-tools';
host.innerHTML = `
<style>
#face-open{position:fixed;right:14px;top:calc(var(--st) + 178px);z-index:6;width:44px;height:44px;border-radius:50%;display:grid;place-items:center}
#face-open{background:#24232ddd;color:white;border:1px solid #ffffff50}
body:is(.paged,.carded,.typing,.game,.wardopen,.dance,.dancepick,.gmenu) #face-tools{display:none}
#face-open svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round}
#face-open[aria-expanded=true]{background:white;color:#232331}
#face-wheel{position:fixed;bottom:calc(var(--sb) + 85px);left:50%;transform:translateX(-50%);width:min(288px,94vw);aspect-ratio:1;border-radius:50%;background:rgba(22,22,32,.87);box-shadow:0 12px 40px #0004;z-index:6;color:white}
#face-wheel[hidden]{display:none}
body:has(#face-wheel:not([hidden])) :is(nav[role=tablist],#chips,#caption){visibility:hidden;pointer-events:none}
@media(min-height:601px){#face-wheel{width:min(280px,92vw,32dvh);min-width:236px}}
#face-wheel button{position:absolute;transform:translate(-50%,-50%);border-radius:50%;width:21%;aspect-ratio:1;display:grid;place-content:center;gap:3px;font:600 11px/1.1 system-ui;color:white;touch-action:manipulation}
#face-wheel button span{font-size:25px}
#face-wheel button[aria-pressed=true]{background:white;color:#20202a}
#face-wheel button:active{scale:.98}
#face-wheel button:last-child{border:1px solid #ffffff40;width:26%}
@media(max-height:600px){#face-wheel{bottom:calc(var(--sb) + 8px);left:8px;transform:none;width:min(254px,80vh)}}
#face-readout{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%);background:rgba(22,22,32,.92);color:white;border-radius:20px;padding:8px 14px;width:min(295px,92vw);text-align:center;line-height:1.3}
#face-readout small{display:block;font:500 11px system-ui;color:#efeff7}
#face-readout label{display:flex;align-items:center;gap:8px;font:600 12px system-ui;margin-top:3px}
#face-readout input{flex:1;min-width:50px;accent-color:#ffc478;height:28px;touch-action:pan-y}
#face-readout output{min-width:36px;font-variant-numeric:tabular-nums}
@media(max-height:700px){#face-wheel{width:min(245px,90vw);bottom:calc(var(--sb) + 80px)}#face-readout{top:calc(100% + 3px);padding:4px 10px}}
@media(max-height:480px) and (min-width:550px){#face-wheel{bottom:10px}#face-readout{left:calc(100% + 10px);top:auto;bottom:0;transform:none;width:200px}}
</style>
<button id="face-open" class="glass" aria-label="Test expressions" aria-expanded="false" aria-controls="face-wheel">
<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M8.5 9v1m7-1v1M8 14q4 5 8 0"/></svg></button>
<div id="face-wheel" class="glass" role="group" aria-label="Facial expressions" hidden>
<div id="face-readout"><small></small><label>Intensity<input type="range" min="0" max="150" step="5" value="100"><output>100%</output></label></div></div>`;
document.body.append(host);
const toggle=host.querySelector('button'), wheel=host.querySelector('#face-wheel');
let owner, model, prior, animation, selected;
const intensity=wheel.querySelector('input'), output=wheel.querySelector('output');

function power(){
  if(!owner)return;
  strengthByModel.set(model,Number(intensity.value)/100);
  output.value=intensity.value+'%';
}
intensity.oninput=()=>{
  power();
  const recipe=owner?.recipes?.[owner.previewMood];
  if(recipe)for(const [k,v] of Object.entries(recipe))selected[k]=v*strengthByModel.get(model);
};
function describe(){
  const rig=owner.faceRig;
  if(!rig)return 'Reading facial controls…';
  const details=[];
  if(rig.presets.length) details.push(rig.presets.length+' presets');
  if(rig.found.size) details.push(rig.found.size+' muscle controls');
  if(rig.bones.length) details.push(rig.bones.length+' face bones');
  if(!details.length) details.push(rig.jaw?'Jaw':'Limited controls',rig.blink?'Blink':'Head movement');
  if(!rig.presets.includes('angry')&&!rig.found.has('down')&&!rig.bones.some(b=>['inner','brow'].includes(b.kind))) details.push('Limited anger');
  return details.join(' · ');
}
function close() {
  cancelAnimationFrame(animation);
  if(owner){delete owner.previewMood;}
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
  const [,,key]=choices[index];
  const recipe=key && owner.recipes?.[key];
  owner.previewMood=key;
  selected=Object.fromEntries(Object.entries(recipe||{}).map(([k,v])=>[k,v*(strengthByModel.get(model)??1)]));
  owner.labFace=selected;
  Array.from(wheel.querySelectorAll('button')).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
  let lastRig=null;
  function tick() {
    if (owner?.vrm!==model || owner?.labFace!==selected) return close();
    if(lastRig!==owner.faceRig){
      lastRig=owner.faceRig;
      wheel.querySelector('small').textContent=describe();
    }
    animation=requestAnimationFrame(tick);
  }
  animation=requestAnimationFrame(tick);
}
choices.forEach(([name,icon],i)=>{
  const button=document.createElement('button');
  const angle=i*Math.PI*2/9, radius=i===9?0:37;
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
  intensity.value=String((strengthByModel.get(model)??1)*100);
  power();
  pick(9);
};
document.addEventListener('pointerdown',e=>{if(!wheel.hidden&&!host.contains(e.target))close()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wheel.hidden){close();toggle.focus()}});
window.addEventListener('pagehide',close);
new MutationObserver(()=>{if(!wheel.hidden && !toggle.getClientRects().length) close()})
  .observe(document.body,{attributes:true,attributeFilter:['class']});
const edit=document.createElement('button');
edit.textContent='Expression Studio';
edit.style.cssText='position:absolute;z-index:9;bottom:calc(100% + 9px);left:50%;transform:translateX(-50%);white-space:nowrap;background:#ffd49d;color:#252029;border-radius:22px;padding:0 18px;height:42px;width:auto;aspect-ratio:auto;font:650 14px system-ui';
host.append(edit);
function placeEditor(){
  const box=wheel.getBoundingClientRect();
  edit.hidden=wheel.hidden;
  if(edit.hidden)return;
  edit.style.position='fixed';
  edit.style.bottom='auto';
  edit.style.left=(box.top<54?innerWidth*.75:innerWidth*.5)+'px';
  edit.style.top=Math.max(6,box.top-51)+'px';
}
new MutationObserver(placeEditor).observe(wheel,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('resize',placeEditor);
placeEditor();
edit.onclick=()=>{
  const a=owner, key=a.previewMood;
  close();
  openStudio(a,choices,key);
};

// Keep an entry point on Characters even when the home overlay is hidden.
const shortcut=document.querySelector('#character-studio');
if(shortcut){
  const title=document.querySelector('#cname');
  const label=()=>shortcut.textContent='Expression Studio · '+(title?.textContent||'Current character');
  if(title)new MutationObserver(label).observe(title,{childList:true,subtree:true,characterData:true});
  label();
  shortcut.onclick=()=>{
    const a=window.__av;
    if(!a?.vrm||!a.faceRig||a.studioLoading?.()){
      shortcut.textContent='Model loading… Try again shortly';
      setTimeout(label,1800);
      return;
    }
    close();
    a.studioHome?.();
    openStudio(a,choices,'happy');
  };
}
