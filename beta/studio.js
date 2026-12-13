import {cues,poses,savePose,defaults} from './performance.js?v=expressions1';

const groups={
  Mouth:{smile:'Lift corners',frown:'Lower corners',aa:'Open jaw',oh:'Round lips',ou:'Purse lips',ee:'Spread lips',press:'Press lips',chin:'Raise chin',dimple:'Dimples'},
  Eyes:{blink:'Close eyes',narrow:'Squint',wide:'Widen eyes'},
  Brows:{inner:'Lift inner brows',outer:'Lift outer brows',down:'Lower brows'},
  Cheeks:{cheek:'Raise cheeks',sneer:'Wrinkle nose'},
  Presets:{happy:'Happy',relaxed:'Relaxed',angry:'Angry',sad:'Sad',surprised:'Surprised'}
};
function available(a){
  const rig=a.faceRig, keys=new Set([...rig.found,...rig.presets]);
  for(const {kind} of rig.bones){
    if(kind==='corner'){keys.add('smile');keys.add('frown');}
    else if(kind==='cheek')keys.add('cheek');
    else{keys.add(kind==='outer'?'outer':'inner');keys.add('down');}
  }
  for(const k of ['aa','oh','ee','ou','blink'])if(a.has(k))keys.add(k);
  if(rig.blink)keys.add('blink');
  if(rig.jaw)keys.add('aa');
  return keys;
}
export function openStudio(a,choices,initial){
  if(!a?.faceRig||a.studioDraft)return;
  const model=a.vrm,id=a.studioId?.(),prior=a.labFace;
  const root=document.createElement('div');
  root.id='expression-studio';
  root.setAttribute('role','dialog');
  root.setAttribute('aria-label','Expression Studio');
  root.innerHTML=`
<style>
body.editFace> :not(#stage,#expression-studio){visibility:hidden!important;pointer-events:none!important}
body.editFace #stage{background:radial-gradient(ellipse at 50% 25%,#475364,#171a21);pointer-events:none}
#expression-studio{position:fixed;inset:0;z-index:99999;display:grid;grid-template-rows:auto 1fr min(48dvh,460px);color:#fafafa;font:500 14px/1.3 system-ui;--gold:#ffcf96;user-select:none;-webkit-user-select:none}
#expression-studio *{box-sizing:border-box}
#expression-studio :is(.es-head,.es-tabs,.es-actions,.tools){display:flex;align-items:center;gap:6px}
#expression-studio .es-head{justify-content:space-between;padding:calc(env(safe-area-inset-top) + 6px) 12px 6px;background:#15171e}
#expression-studio b{font-size:16px}
#expression-studio button{background:#ffffff10;color:white;padding:0 12px;border:0;border-radius:14px;min-height:42px;font:600 14px system-ui;white-space:nowrap;touch-action:manipulation}
#expression-studio button:disabled{opacity:.42}
#expression-studio button:is(.save,[aria-pressed=true]){background:var(--gold);color:#211d19}
#expression-studio .view{position:relative;touch-action:none;min-height:0}
#expression-studio .tools{position:absolute;bottom:8px;right:10px;left:10px;justify-content:center}
#expression-studio .tools button{background:#101116df;min-width:40px;padding:0 9px}
#expression-studio .tools .freeze[aria-pressed=true]{background:#d3efff;color:#142635}
#expression-studio .es-panel{background:#181a22;display:flex;flex-direction:column;min-height:0;padding:10px 14px max(8px,env(safe-area-inset-bottom));border-top:1px solid #ffffff24}
#expression-studio select{padding:7px 10px;color:white;background:#323540;border:none;border-radius:12px;font:600 16px system-ui;height:42px;max-width:52%}
#expression-studio .submit-poses{color:var(--gold);border:1px solid #ffcf9655}
#expression-studio .es-panel select{max-width:48%}
#expression-studio dialog{position:fixed;inset:0;margin:auto;padding:20px;width:min(92vw,380px);max-height:85dvh;overflow:auto;background:#20212b;color:white;border:1px solid #ffffff24;border-radius:20px;line-height:1.5}
#expression-studio dialog::backdrop{background:#000a}
#expression-studio dialog a{background:var(--gold);border-radius:14px;padding:11px 16px;color:#211d19;text-decoration:none;font-weight:650}
#expression-studio dialog input{padding:0 10px;font-size:16px;color:white;touch-action:auto}
#expression-studio dialog label{grid-template-columns:74px 1fr}
#expression-studio small{position:absolute;top:8px;left:10px;padding:6px 10px;background:#101116c9;max-width:90%;border-radius:12px;pointer-events:none;color:#f6d5aa;font-size:12px;overflow-wrap:anywhere}
#expression-studio .es-tabs{overflow:auto;flex:none;padding:9px 0;scrollbar-width:none}
#expression-studio .es-tabs button{font-size:13px;min-height:38px;padding:0 11px}
#expression-studio .fields{flex:1;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
#expression-studio label{color:#fafafa;display:grid;grid-template-columns: minmax(78px,30%) 1fr 39px;align-items:center;gap:9px;min-height:50px;border-bottom:1px solid #ffffff0f}
#expression-studio input{width:100%;min-width:0;height:40px;margin:0;accent-color:var(--gold);touch-action:pan-y}
#expression-studio output{text-align:right;font-variant-numeric:tabular-nums;color:var(--gold)}
#expression-studio .es-actions{padding-top:8px}
#expression-studio .es-actions button{flex:1;padding:0 6px;font-size:13px}
@media(min-aspect-ratio:6/5){#expression-studio{grid-template-columns:1fr min(46vw,450px);grid-template-rows:auto 1fr}#expression-studio .es-head{grid-column:1/-1}#expression-studio .es-panel{padding-right:max(14px,env(safe-area-inset-right))}}
</style>
<div class="es-head"><button class="back">Back</button><b>Expression Studio</b><button class="save">Save</button></div>
<div class="view"><small role="status"></small><div class="tools"><button class="minus" aria-label="Zoom out">−</button><select class="angle" aria-label="Camera view" style="width:112px;background:#101116df"><option value="0">Front</option><option value="-45">Left ¾</option><option value="45">Right ¾</option><option value="-90">Left side</option><option value="90">Right side</option><option value="custom" disabled>Custom</option></select><button class="plus" aria-label="Zoom in">+</button><button class="freeze" aria-pressed="true" aria-label="Freeze motion">❄ Frozen</button></div></div>
<div class="es-panel"><div class="es-actions"><select aria-label="Expression"></select><button class="submit-poses">Submit to GitHub</button></div>
<div class="es-tabs"></div><div class="fields"></div>
<div class="es-actions"><button class="undo">Undo</button><button class="reset">Reset</button><button class="compare">Hold V1</button></div></div>
<dialog aria-label="Review expression submission">
<b>Submit to GitHub</b>
<p class="summary"></p>
<label>Model<input class="model-name" type="text" maxlength="48" autocomplete="off"></label>
<label>Version<input class="revision" type="number" inputmode="numeric" min="2" max="9999" value="2"></label>
<p>GitHub issues are public. Only the name above, version and saved expression settings are included. Review the draft on GitHub and tap Create to publish.</p>
<div class="es-actions"><button class="cancel-share">Cancel</button><a target="_blank" rel="noopener noreferrer">Open GitHub</a></div>
</dialog>`;
  const q=s=>root.querySelector(s), select=q('.es-panel select'),fields=q('.fields');
  const keys=available(a),name=document.querySelector('#cname')?.textContent||'This model';
  for(const [label,icon,key] of choices)select.add(new Option(icon+' '+label,key));
  const d=a.studioDraft={model,frozen:true,view:q('.view'),angle:0,zoom:1,compare:false};
  const history=[];
  let key,tab,original,frame,baseline;
  const dirty=()=>JSON.stringify(d.values)!==JSON.stringify(original);
  const allow=()=>!dirty()||confirm('Discard unsaved changes?');
  function status(msg){
    q('small').textContent=msg||name+' · V1'+(dirty()?' · Unsaved':Object.keys(original).length?' · Saved':'');
    q('.undo').disabled=!history.length;
    q('.save').disabled=!dirty();
  }
  function show(){
    fields.replaceChildren();
    for(const [k,label] of Object.entries(groups[tab]||{})){
      if(!keys.has(k))continue;
      const row=document.createElement('label');
      row.innerHTML=label+'<input type="range" min="0" max="100"><output></output>';
      const input=row.querySelector('input'),out=row.querySelector('output');
      input.value=Math.round(100*(d.values[k]??baseline[k]??0));
      out.value=input.value+'%';
      let moving=false;
      input.oninput=()=>{
        if(!moving){history.push({...d.values});moving=true;}
        d.values[k]=Number(input.value)/100;
        out.value=input.value+'%';status();
      };
      input.onchange=input.onblur=()=>moving=false;
      fields.append(row);
    }
    if(!tab)fields.textContent='No supported face controls on this model.';
    status();
  }
  for(const [group,items] of Object.entries(groups)){
    if(!Object.keys(items).some(k=>keys.has(k)))continue;
    tab??=group;
    const button=document.createElement('button');
    button.textContent=group;
    button.setAttribute('aria-pressed',String(tab===group));
    button.onclick=()=>{
      for(const b of q('.es-tabs').children)b.setAttribute('aria-pressed',String(b===button));
      tab=group;fields.scrollTop=0;show();
    };
    q('.es-tabs').append(button);
  }
  function load(k){
    d.phase=undefined;
    key=select.value=a.previewMood=k;
    a.labFace={...a.recipes?.[k]};
    baseline=cues(k,.6,0);
    if(keys.has('smile'))baseline.happy=(baseline.happy||0)*.48;
    if(keys.has('frown'))baseline.sad=(baseline.sad||0)*.65;
    Object.assign(baseline,defaults[k]);
    original=poses(a)[k]||{};
    d.values={...original};history.length=0;show();
  }
  select.onchange=()=>{if(allow())load(select.value);else select.value=key;};
  q('.undo').onclick=()=>{d.values=history.pop();show();};
  q('.reset').onclick=()=>{history.push(d.values);d.values={};show();};
  q('.save').onclick=()=>{
    try{
      if(a.vrm!==model||a.studioId?.()!==id)return;
      savePose(a,key,d.values);original={...d.values};status('Saved on this device');
    }catch{status('Save failed. Check storage.');}
  };
  const review=q('dialog'), link=q('dialog a'), modelName=q('.model-name'), revision=q('.revision');
  function prepare(){
    const snapshot={};
    for(const [label,,mood] of choices){
      const values=poses(a)[mood];
      if(!values)continue;
      const clean={};
      for(const group of Object.values(groups))for(const k of Object.keys(group)){
        const n=values[k];
        if(Number.isFinite(n)&&n>=0&&n<=1)clean[k]=Math.round(n*100);
      }
      if(Object.keys(clean).length)snapshot[mood]=clean;
    }
    const names=choices.filter(([,,mood])=>snapshot[mood]).map(([label])=>label);
    if(!names.length){status('Save an expression first');return;}
    modelName.value=Array.from(name).slice(0,40).join('');
    q('.summary').textContent='Saved expressions · '+names.join(', ');
    function refresh(){
      const version=revision.valueAsNumber, model=modelName.value.trim();
      link.removeAttribute('href');
      if(!model || !Number.isInteger(version)||version<2||version>9999){
        link.textContent='Check fields';return;
      }
      const payload={model,version,base:'V1',unit:'percent',overrides:snapshot};
      const url=new URL('https://github.com/samj12/companion/issues/new');
      url.searchParams.set('title','[Expressions V'+version+'] '+model);
      url.searchParams.set('body','Expression Studio · saved overrides for V1\n\n~~~json\n'+JSON.stringify(payload)+'\n~~~');
      link.textContent='Open GitHub';
      link.href=url.href;
    }
    modelName.oninput=revision.oninput=refresh;
    refresh();review.showModal();
  }
  q('.submit-poses').onclick=()=>{
    if(dirty()){status('Tap Save before submitting');return;}
    if(a.vrm===model && a.studioId?.()===id)prepare();
  };
  q('.cancel-share').onclick=()=>review.close();
  link.onclick=()=>{if(link.hasAttribute('href'))review.close();};
  const compare=q('.compare');
  compare.onpointerdown=e=>{compare.setPointerCapture(e.pointerId);d.compare=true;compare.textContent='V1';};
  compare.onlostpointercapture=compare.onpointercancel=compare.onpointerup=()=>{d.compare=false;compare.textContent='Hold V1';};
  compare.oncontextmenu=e=>e.preventDefault();
  const view=q('.angle'),freeze=q('.freeze');
  view.onchange=()=>{
    const degrees=Number(view.value);
    if(Number.isFinite(degrees))d.angle=degrees*Math.PI/180;
  };
  freeze.onclick=()=>{
    d.frozen=!d.frozen;
    d.phase=d.frozen?d.livePhase:undefined;
    freeze.setAttribute('aria-pressed',String(d.frozen));
    freeze.textContent=d.frozen?'❄ Frozen':'▶ Live';
  };
  q('.minus').onclick=()=>d.zoom=Math.max(.55,d.zoom-.1);
  q('.plus').onclick=()=>d.zoom=Math.min(1.6,d.zoom+.1);
  d.view.onpointerdown=e=>{
    if(e.target!==d.view)return;
    d.view.setPointerCapture(e.pointerId);
    const start=e.clientX,angle=d.angle;
    d.view.onpointermove=p=>{view.value="custom";d.angle=Math.max(-1.65,Math.min(1.65,angle+(p.clientX-start)*.008));};
  };
  d.view.onlostpointercapture=()=>d.view.onpointermove=null;
  function exit(){
    cancelAnimationFrame(frame);
    delete a.studioDraft;delete a.previewMood;a.labMix=null;
    a.labFace=a.vrm===model?prior:null;
    document.body.classList.remove('editFace');root.remove();
    document.removeEventListener('keydown',escape,true);
    document.querySelector('#face-open')?.focus();
  }
  function escape(e){if(!review.open&&e.key==='Escape'){e.stopPropagation();if(allow())exit();}}
  q('.back').onclick=()=>{if(allow())exit();};
  document.addEventListener('keydown',escape,true);
  document.body.append(root);document.body.classList.add('editFace');
  load(initial==='neutral'?'happy':initial);
  function watch(){
    if(a.vrm!==model||a.studioId?.()!==id)return exit();
    frame=requestAnimationFrame(watch);
  }
  watch();
}
