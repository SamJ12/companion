import test from 'node:test';
import assert from 'node:assert/strict';
import {ask} from '../claude.js';

test('Claude reports status without reflecting sensitive text or mistaking limits for authentication',async t=>{
  const request=()=>ask('https://api.anthropic.com/v1','mock\u200b key','claude-haiku-5-5','test',[{role:'user',content:'hi'}],260);
  const mock=t.mock.method(globalThis,'fetch',async()=>{});
  for(const [status,hint] of [[401,/rejected the saved key/],[403,/permissions/],[429,/rate limit/],[529,/busy/],[402,/credits/],[404,/model/]]){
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
  await assert.rejects(request(),/reply limit/);
});
