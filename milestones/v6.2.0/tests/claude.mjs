import test from 'node:test';
import assert from 'node:assert/strict';
import {ask,validateKey} from '../claude.js';

test('Claude reports status without reflecting sensitive text or mistaking limits for authentication',async t=>{
  const request=()=>ask('https://api.anthropic.com/v1','mock\u200b key','claude-haiku-5-5','test',[{role:'user',content:'hi'}],260);
  const mock=t.mock.method(globalThis,'fetch',async()=>{});
  for(const [status,hint] of [[401,/authentication failed/],[403,/permissions/],[429,/rate limit/],[529,/busy/],[402,/credits/],[404,/model/]]){
    mock.mock.mockImplementation(async()=>Response.json({error:{message:'API key private text'}},{status}));
    await assert.rejects(request(),e=>e.claudeIssue.startsWith(String(status))&&hint.test(e.message)&&!e.message.includes('private'));
  }
  mock.mock.mockImplementation(async(url,init)=>{
    assert.equal(init.headers['x-api-key'],'mockkey');
    assert.equal(JSON.parse(init.body).model,'claude-haiku-5-5');
    return Response.json({content:[{type:'thinking'},{type:'text',text:'Hi'}]});
  });
  assert.equal(await request(),'Hi');
  mock.mock.mockImplementation(async()=>Response.json({content:[],stop_reason:'max_tokens'}));
  await assert.rejects(request(),/reply space/);
});

test('short Haiku 5.5 turns reserve space for speech and never pay for a second request',async t=>{
  const calls=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const body=JSON.parse(init.body);
    calls.push(body);
    if(body.model==='claude-haiku-5-5'&&body.thinking?.type!=='disabled'){
      return Response.json({stop_reason:'max_tokens',content:[{type:'thinking'}]});
    }
    return Response.json({content:[{type:'text',text:'Hi'}]});
  });
  for(const model of ['claude-haiku-5-5','claude-haiku-4-5','claude-sonnet-5-5']){
    assert.equal(await ask('https://example.invalid','sample',model,'test',[],260),'Hi');
  }
  assert.equal(calls.length,3);
  assert.equal(calls[0].max_tokens,512);
  for(const other of calls.slice(1)){
    assert.equal(other.thinking,undefined);
    assert.equal(other.max_tokens,260);
  }
});

test('Claude checks a replacement without sending a conversation or disclosing the key in an error',async t=>{
  const sample={provider:'anthropic',key:'mock-secret',base:''};
  const mock=t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(url,'https://api.anthropic.com/v1/models?limit=1');
    assert.equal(options.method,'GET');
    assert.equal(options.redirect,'error');
    assert.equal(options.body,undefined);
    assert.equal(options.headers['x-api-key'],sample.key);
    return Response.json({data:[]});
  });
  await validateKey(sample);
  await assert.rejects(validateKey({...sample,base:'https://proxy.invalid'}),/custom server/);
  await assert.rejects(validateKey({...sample,key:'sk-ant-firstsk-ant-second'}),/joined/);
  await assert.rejects(validateKey({...sample,key:'sk-ant-…'}),/masked/);
  assert.equal(mock.mock.callCount(),1);
  for(const [msg,expected] of [
    ['CORS requests are not allowed for this Organization because of its settings',/browser access/],
    ['invalid x-api-key',/rejected this API key/],
    ['expired',/expired/]
  ]){
    mock.mock.mockImplementation(async()=>Response.json({error:{message:msg+' mock-secret'}},{status:401}));
    await assert.rejects(validateKey(sample),e=>expected.test(e.message)&&!e.message.includes(sample.key));
  }
});
