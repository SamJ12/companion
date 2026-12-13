import test from 'node:test';
import assert from 'node:assert/strict';
import {load,storeProfile} from '../brain-settings.js';

function local(profile){
  const db=new Map([['cmp_brain',JSON.stringify(profile)]]);
  return {getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)};
}

const old={provider:'anthropic',key:'old',base:'',model:'claude-haiku-5-5'};
test('recover the last per-service edit from a split profile without changing server',()=>{
  const edited={...old,key:'new'};
  assert.equal(load(local({...old,saved:{anthropic:edited}})).key,'new');
  const other={...edited,base:'https://other.invalid'};
  assert.equal(load(local({...old,saved:{anthropic:other}})).key,'old');
});

test('replacement updates the live reference and survives a reload and provider switch',()=>{
  const storage=local(old),live=load(storage);
  storeProfile(storage,live,{...old,key:'new\u200b '},false);
  assert.equal(live.key,'new');
  assert.equal(load(storage).key,'new');
  const other={provider:'gemini',key:'other',model:'other model',base:''};
  storeProfile(storage,live,other,false);
  assert.equal(live.key,'new');
  storeProfile(storage,live,other,true);
  const reopened=load(storage);
  assert.equal(reopened.key,'other');
  storeProfile(storage,reopened,{...reopened.saved.anthropic,provider:'anthropic'},true);
  assert.equal(load(storage).key,'new');
  storeProfile(storage,reopened,{...old,key:''},true);
  assert.equal(load(storage).key,'');
  assert.equal(load(storage).saved.anthropic.key,'');
});

test('a failed write is visible and cannot pretend to switch the live profile',()=>{
  const storage=local(old),live=load(storage);
  storage.setItem=()=>{};
  assert.throws(()=>storeProfile(storage,live,{...old,key:'new'},true),/write failed/);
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
  assert.match(ui.verified(check.form,''),/no text/);
  assert.equal(live.provider,'demo');
  assert.match(ui.verified(check.form,'Hi'),/Active for Talk/);
  assert.equal(live.provider,'anthropic');
  assert.equal(live.key,'replacement');
  assert.equal(load(db).key,'replacement');
});
