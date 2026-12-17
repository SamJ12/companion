import test from 'node:test';
import assert from 'node:assert/strict';
import {load,storeProfile} from '../brain-settings.js';

function local(profile){
  const db=new Map([['cmp_brain',JSON.stringify(profile)]]);
  return {getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)};
}

const old={provider:'anthropic',key:'old',base:'',model:'claude-haiku-5-5'};
test('do not silently promote a stale key when a profile is split',async()=>{
  const edited={...old,key:'new'};
  const recovered=load(local({...old,saved:{anthropic:edited}}));
  assert.equal(recovered.key,'old');
  assert.equal(recovered.saved.anthropic.key,'new');
  const db=local(old);
  await storeProfile(db,recovered,{provider:'demo'},true);
  assert.equal(load(db).saved.anthropic.key,'old');
  const other={...edited,base:'https://other.invalid'};
  assert.equal(load(local({...old,saved:{anthropic:other}})).key,'old');
});

test('replacement updates the live reference and survives a reload and provider switch',async()=>{
  const storage=local(old),live=load(storage);
  await storeProfile(storage,live,{...old,key:'new\u200b '},false);
  assert.equal(live.key,'new');
  assert.equal(load(storage).key,'new');
  const other={provider:'gemini',key:'other',model:'other model',base:''};
  await storeProfile(storage,live,other,false);
  assert.equal(live.key,'new');
  await storeProfile(storage,live,other,true);
  const reopened=load(storage);
  assert.equal(reopened.key,'other');
  await storeProfile(storage,reopened,{...reopened.saved.anthropic,provider:'anthropic'},true);
  assert.equal(load(storage).key,'new');
  await storeProfile(storage,reopened,{...old,key:''},true);
  assert.equal(load(storage).key,'');
  assert.equal(load(storage).saved.anthropic.key,'');
});

test('a failed write is visible and cannot pretend to switch the live profile',async()=>{
  const storage=local(old),live=load(storage);
  storage.setItem=()=>{};
  await assert.rejects(()=>storeProfile(storage,live,{...old,key:'new'},true),/write failed/);
  assert.equal(live.key,'old');
  assert.equal(live.saved.anthropic.key,'old');
});

test('checking a new provider activates it only on a successful, current check',async t=>{
  const {bind}=await import('../brain-settings.js');
  const db=local({provider:'demo'}),live=load(db);
  const fields={};
  const get=id=>fields[id]??=Object.assign(new EventTarget(),{value:'',setAttribute(){}});
  globalThis.document=Object.assign(new EventTarget(),{getElementById:get});
  globalThis.window=new EventTarget();
  t.after(()=>{delete globalThis.window;delete globalThis.document;});
  const noop=()=>{},ui=bind(live,db,noop,noop,noop);
  ui.open();
  const edit=(id,value,event='input')=>{
    get(id).value=value;
    get(id).dispatchEvent(new Event(event));
  };
  edit('provider','anthropic','change');
  edit('key','first');
  const late=ui.test();
  edit('key','replacement');
  assert.equal(ui.current(late.id),false);
  assert.equal(live.provider,'demo');
  const check=ui.test();
  assert.equal(ui.current(check.id),true);
  assert.match(await ui.verified(check.form,''),/no text/);
  assert.equal(live.provider,'demo');
  assert.match(await ui.verified(check.form,'Hi'),/Active for Talk/);
  assert.equal(live.provider,'anthropic');
  assert.equal(live.key,'replacement');
  assert.equal(load(db).key,'replacement');
  const probe=t.mock.method(globalThis,'fetch',async()=>Response.json({error:{message:'invalid x-api-key'}},{status:401}));
  edit('key','wrong');
  get('key').dispatchEvent(new Event('change'));
  ui.test();
  assert.equal(live.key,'replacement');
  assert.equal(await ui.save(),false);
  assert.equal(load(db).key,'replacement');
  assert.equal(live.key,'replacement');
  assert.match(get('key-status').textContent,/401/);
  probe.mock.mockImplementation(async()=>Response.json({data:[]}));
  edit('key','first-edit');
  const pending=ui.save();
  edit('key','last-edit');
  assert.equal(await pending,false);
  assert.equal(live.key,'replacement');
  assert.equal(await ui.save(),true);
  assert.equal(load(db).key,'last-edit');
  assert.equal(live.key,'last-edit');
});

test('a verified key remains usable if both stores fail, and a retry is durable',async t=>{
  const {bind}=await import('../brain-settings.js');
  const db=local(old),live=load(db),write=db.setItem;
  const fields={};
  const get=id=>fields[id]??=Object.assign(new EventTarget(),{value:'',setAttribute(){}});
  globalThis.document=Object.assign(new EventTarget(),{getElementById:get});
  globalThis.window=new EventTarget();
  t.after(()=>{delete globalThis.window;delete globalThis.document;});
  db.setItem=async()=>{throw new DOMException('Full','QuotaExceededError');};
  const noop=()=>{},ui=bind(live,db,noop,noop,noop);
  ui.open();
  get('key').value='checked';
  const check=ui.test();
  assert.match(await ui.verified(check.form,'hi'),/this tab only/);
  assert.equal(live.key,'checked');
  assert.equal(load(db).key,'old');
  window.dispatchEvent(new Event('pageshow'));
  ui.open();
  assert.equal(get('key').value,'checked');
  assert.match(ui.summary(),/this tab only/);
  db.setItem=write;
  assert.equal(await ui.save(),true);
  assert.equal(load(db).key,'checked');
  assert.equal(ui.summary(),'key saved');
});
