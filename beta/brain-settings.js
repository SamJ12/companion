// Talk, hands-free, greetings and translations all keep a reference to
// the same profile. Never replace that object when credentials change.
const name='cmp_brain';
const fields=['key','base','model'];
const clean=(provider,key)=>provider==='anthropic'
  ? key.replace(/[\s\u200B-\u200D\uFEFF]/gu,'') : key.trim();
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
    const entry=saved[provider];
    if(entry&&typeof entry.key==='string'&&values(provider,entry).base===active.base){
      active.key=clean(provider,entry.key);
    }
    saved[provider]={...active};
  }
  return {...raw,provider,...active,saved};
}

export function storeProfile(storage,brain,form,activate){
  const provider=form.provider,entry=values(provider,form);
  const next={...brain,saved:{...brain.saved}};
  if(provider!=='demo')next.saved[provider]=entry;
  if(activate||provider===brain.provider)Object.assign(next,{provider},entry);
  const data=JSON.stringify(next);
  storage.setItem(name,data);
  if(storage.getItem(name)!==data)throw Error('Profile write failed');
  Object.assign(brain,next);
}

export function bind(brain,storage,refresh,summary,toast){
  const byId=id=>document.getElementById(id);
  const service=byId('provider'),key=byId('key'),base=byId('base'),model=byId('model');
  const status=byId('key-status'),checkout=byId('checkout');
  let shown=null,revision=0,lastIssue='';
  const drafts=new Map();
  const read=()=>({provider:shown,...values(shown,{key:key.value,base:base.value,model:model.value})});
  const invalidate=()=>{revision++;checkout.textContent='';};
  function show(provider){
    shown=service.value=provider;
    const entry=drafts.get(provider)||values(provider,brain.saved[provider]);
    key.type='password';
    byId('key-eye').setAttribute('aria-label','Show API key');
    key.value=entry.key;base.value=entry.base;model.value=entry.model;
    invalidate();
    describe();
  }
  function describe(){
    const form=read();
    status.textContent=shown==='demo'?'':!same(form,brain)?'Tap Save or Check my keys to use these settings in Talk.':
      lastIssue||(form.key?'Key saved on this device for all characters.':'');
  }
  function save(form,activate){
    try{
      storeProfile(storage,brain,form,activate);
    }catch{
      status.textContent='Key not saved. Check Safari storage and tap Save again.';
      toast(status.textContent,7000);
      return false;
    }
    lastIssue='';
    key.value=form.key;
    describe();summary();
    return true;
  }
  function remember(){
    if(!shown||shown==='demo')return;
    const form=read(),prior=values(shown,brain.saved[shown]);
    drafts.set(shown,form);
    // Only a replacement key can go live immediately. A different host,
    // a service switch or a deletion needs an explicit action.
    if(form.key&&form.key!==prior.key&&form.base===prior.base){
      if(!save({...form,model:prior.model},false))return;
    }
    describe();
  }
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
  function sync(){
    const latest=load(storage);
    if(same(brain,latest)&&JSON.stringify(brain.saved)===JSON.stringify(latest.saved))return;
    Object.assign(brain,latest);
    drafts.clear();lastIssue='';
    if(shown){show(brain.provider);refresh();}
  }
  window.addEventListener('storage',e=>{
    if(!e.key||e.key==='companion-beta:'+name||e.key===name)sync();
  });
  window.addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});
  return {
    open(){sync();drafts.clear();show(brain.provider);},
    save(){
      const form=read();
      if(!save(form,true))return false;
      invalidate();
      drafts.clear();return true;
    },
    summary(){
      const form=read();
      return !same(form,brain)?'tap Save':form.key?'key saved':'no key yet';
    },
    test(){remember();return {form:read(),id:++revision};},
    verified(form,reply){
      if(!reply?.trim())return 'AI brain returned no text.';
      if(!same(form,read()))return 'Settings changed. Check again.';
      if(!save(form,true))return 'AI brain responded, but settings could not be saved.';
      drafts.clear();
      return 'AI brain: working ✓ · Active for Talk and hands-free.';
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
