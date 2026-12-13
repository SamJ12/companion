import {cleanKey,validateKey} from './claude.js?v=534';

// Talk, hands-free, greetings and translations all keep a reference to
// the same profile. Never replace that object when credentials change.
const name='cmp_brain';
const fields=['key','base','model'];
const clean=(provider,key)=>provider==='anthropic'?cleanKey(key):key.trim();
const values=(provider,record={})=>({
  key:clean(provider,record.key||''),base:(record.base||'').trim(),model:(record.model||'').trim()
});
const same=(a,b)=>a.provider===b.provider&&fields.every(k=>a[k]===b[k]);

export function load(storage){
  let raw;
  try{raw=JSON.parse(storage.getItem(name));}catch{}
  const saved={...raw?.saved};
  const retired=raw?.provider==='sambanova';
  const provider=retired?'openrouter':raw?.provider||'demo';
  const active=values(provider,retired?saved.openrouter:raw||{});
  if(provider!=='demo'){
    // Older builds wrote edits to saved[provider] on change, but only
    // updated the active copy on Save. Never move a key between servers.
    const entry=values(provider,saved[provider]);
    // Neither legacy copy carries a timestamp. Preserve a different Claude
    // draft for explicit recovery without sending it on the next launch.
    if(provider==='anthropic'&&entry.key&&entry.base===active.base&&entry.key!==active.key){
      saved[provider]=entry;
    }else{
      if(provider!=='anthropic'&&entry.key&&entry.base===active.base)active.key=entry.key;
      saved[provider]={...active};
    }
  }
  return {...raw,provider,...active,saved};
}

export async function storeProfile(storage,brain,form,activate,verified=false){
  const provider=form.provider,entry=values(provider,form);
  const next={...brain,saved:{...brain.saved}};
  if(activate&&provider!==brain.provider&&brain.provider==='anthropic'){
    next.saved.anthropic=values('anthropic',brain);
  }
  if(provider!=='demo')next.saved[provider]=entry;
  if(activate||provider===brain.provider)Object.assign(next,{provider},entry);
  const data=JSON.stringify(next);
  let persisted=true;
  try{
    await storage.setItem(name,data);
    if(storage.getItem(name)!==data)throw Error('Profile write failed');
  }catch(error){
    if(!activate||!verified)throw error;
    persisted=false;
  }
  Object.assign(brain,next);
  return persisted;
}

export function bind(brain,storage,refresh,summary,toast){
  const byId=id=>document.getElementById(id);
  const service=byId('provider'),key=byId('key'),base=byId('base'),model=byId('model');
  const status=byId('key-status'),checkout=byId('checkout');
  const other=byId('key-other'),saveButton=byId('save');
  let shown=null,revision=0,lastIssue='',temporary=false;
  const tabOnly='Key verified. Active in this tab only. Close Settings with × to talk. Retry Save before reloading.';
  const drafts=new Map();
  const read=()=>({provider:shown,...values(shown,{key:key.value,base:base.value,model:model.value})});
  const invalidate=()=>{revision++;checkout.textContent='';};
  function show(provider){
    shown=service.value=provider;
    const entry=drafts.get(provider)||values(provider,provider===brain.provider?brain:brain.saved[provider]);
    key.type='password';
    byId('key-eye').setAttribute('aria-label','Show API key');
    key.value=entry.key;base.value=entry.base;model.value=entry.model;
    invalidate();
    describe();
  }
  function describe(){
    const form=read();
    const alt=brain.saved.anthropic;
    other.hidden=!(shown==='anthropic'&&brain.provider===shown&&alt?.key&&alt.base===brain.base&&
      alt.key!==brain.key&&form.base===brain.base&&(form.key===brain.key||form.key===alt.key));
    if(!other.hidden)other.textContent=form.key===brain.key?'Check other saved Claude key':'Check original Claude key';
    status.textContent=shown==='demo'?'':!same(form,brain)?'Tap Save or Check my keys to use these settings in Talk.':
      lastIssue||(temporary?tabOnly:form.key?'Key saved on this device for all characters.':'');
  }
  async function save(form,activate,verified=false){
    const id=revision;
    try{
      const persisted=await storeProfile(storage,brain,form,activate,verified);
      if(activate)temporary=!persisted;
    }catch{
      if(id!==revision)return false;
      status.textContent='Could not store these settings. Try Check my keys to use a verified key in this tab.';
      toast(status.textContent,7000);
      return false;
    }
    if(id!==revision)return false;
    lastIssue='';
    key.value=form.key;
    describe();summary();
    if(temporary){toast(tabOnly,10000);return false;}
    return true;
  }
  function remember(){
    if(!shown||shown==='demo')return;
    const form=read(),prior=values(shown,brain.saved[shown]);
    drafts.set(shown,form);
    // Keep an untested Claude replacement only in the form until Save
    // validates it or Check my keys gets an actual reply.
    if(!temporary&&shown!=='anthropic'&&form.key&&form.key!==prior.key&&form.base===prior.base){
      void save({...form,model:prior.model},false);
    }
    describe();
  }
  other.addEventListener('click',()=>{
    if(other.hidden||shown!=='anthropic')return;
    const alt=brain.saved.anthropic,form=read();
    if(!alt?.key||form.base!==brain.base||alt.base!==brain.base)return;
    form.key=form.key===brain.key?alt.key:brain.key;
    drafts.set(shown,form);
    show(shown);refresh();
    byId('check').click();
  });
  service.addEventListener('change',()=>{
    remember();
    show(service.value);refresh();
  });
  for(const field of [key,base,model]){
    field.addEventListener('input',()=>{invalidate();describe();});
    field.addEventListener('change',remember);
  }
  // Pasting into an already-filled password field should replace the
  // entire secret, even when iOS places the cursor at the end.
  key.addEventListener('paste',event=>{
    const pasted=event.clipboardData?.getData('text/plain');
    if(!pasted?.trim())return;
    event.preventDefault();
    key.value=clean(shown,pasted);
    key.dispatchEvent(new Event('input',{bubbles:true}));
    remember();
  });
  key.addEventListener('beforeinput',event=>{
    if(event.inputType==='insertFromPaste')key.select();
  });
  key.addEventListener('input',event=>{
    if(/^gsk_/.test(key.value.trim())&&shown!=='groq'){
      const token=key.value.trim();
      show('groq');key.value=token;base.value=model.value='';
      remember();refresh();
      toast('Groq key detected. Tap Save to switch to Groq.');
    }else if(event.inputType==='insertFromPaste')remember();
  });

  // Refresh open tabs and Safari pages restored from the back/forward cache.
  async function sync(){
    if(temporary)return;
    const id=revision;
    if(storage.refresh)await storage.refresh();
    if(temporary||id!==revision)return;
    const latest=load(storage);
    if(same(brain,latest)&&JSON.stringify(brain.saved)===JSON.stringify(latest.saved))return;
    Object.assign(brain,latest);
    drafts.clear();lastIssue='';
    if(shown){show(brain.provider);refresh();}
  }
  storage.onUpdate?.(sync);
  window.addEventListener('storage',e=>{
    if(!e.key||e.key==='companion-beta:'+name||e.key===name)sync();
  });
  window.addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});
  return {
    open(){drafts.clear();show(brain.provider);sync();},
    async save(){
      const form=read();
      let verified=temporary&&same(form,brain);
      if(form.provider==='anthropic'&&form.key&&
         (brain.provider!==form.provider||brain.key!==form.key||form.base!==brain.base)){
        const id=++revision;
        status.textContent='Checking the new Claude key…';
        saveButton.disabled=true;
        try{
          await validateKey(form);
          verified=true;
        }catch(error){
          if(id===revision){
            status.textContent=(error.claudeIssue||'Claude verification failed.')+' Saved settings unchanged.';
            toast(status.textContent,8000);
          }
          return false;
        }finally{saveButton.disabled=false;}
        if(id!==revision||!same(form,read()))return false;
      }
      if(!temporary&&same(form,brain)){invalidate();drafts.clear();return true;}
      if(!await save(form,true,verified))return false;
      invalidate();
      drafts.clear();return true;
    },
    summary(){
      const form=read();
      return !same(form,brain)?'tap Save':temporary?'this tab only':form.key?'key saved':'no key yet';
    },
    test(){remember();return {form:read(),id:++revision};},
    async verified(form,reply){
      if(!reply?.trim())return 'AI brain returned no text.';
      if(!same(form,read()))return 'Settings changed. Check again.';
      if(!await save(form,true,true))return temporary?tabOnly:'AI brain responded, but settings could not be saved.';
      drafts.clear();
      return 'AI brain: working ✓ · Active for Talk and hands-free. Saved on this device.';
    },
    failure(reason){
      lastIssue='Last reply failed · '+reason;
      toast(lastIssue,9000);
      if(shown)describe();
    },
    answered(){
      if(!lastIssue)return;
      const banner=byId('toast');
      if(banner.textContent===lastIssue){
        banner.classList.add('off');
        banner.classList.remove('pop');
      }
      lastIssue='';
      if(shown)describe();
    },
    current(id){return id===revision;}
  };
}
