// Keep credentials and provider response bodies out of the UI and logs.
function problem(reason){
  return Object.assign(new Error(reason),{claudeIssue:reason});
}
export function cleanKey(key){
  return (key||'').replace(/[\s\u200B-\u200D\uFEFF]/gu,'');
}

function headers(raw){
  const key=cleanKey(raw);
  if(!key)throw problem('Claude key missing. Paste it in Brain.');
  if(/[…•*]|\.{3}/u.test(key))throw problem('This key looks masked. Paste the full secret from Claude Console.');
  if((key.match(/sk-ant-/g)||[]).length>1)throw problem('Two Claude keys are joined together. Paste just one.');
  if(/^sk-ant-admin/i.test(key))throw problem('Use a regular Claude API key, not an admin key.');
  if(/[^\x21-\x7e]/.test(key))throw problem('Unexpected characters in the Claude key. Paste the full secret again.');
  return {'x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'};
}

function authIssue(msg){
  if(/CORS requests are not allowed|browser requests.*(?:blocked|disabled|not allowed)/i.test(msg))
    return 'Claude workspace blocks browser access. Changing keys alone cannot fix this.';
  if(/expired/i.test(msg))return 'Claude says this key has expired.';
  if(/revoked|deactivated|disabled key/i.test(msg))return 'Claude says this key is inactive.';
  if(/invalid x-api-key|invalid api key/i.test(msg))return 'Claude rejected this API key. Paste the full secret from Claude Console.';
  return 'Claude authentication failed. Check the key and workspace settings.';
}

async function result(response){
  const data=await response.json().catch(()=>null);
  if(!response.ok){
    const status=response.status, msg=data?.error?.message||'';
    const wait=Number(response.headers.get('retry-after'));
    const reason=status===401?authIssue(msg):
      status===402||/credit balance|billing|insufficient credit/i.test(msg)?'Check Claude API credits and spending limits.':
      status===403?'Claude access denied. Check workspace and model permissions.':
      status===429&&/spend(?:ing)? (?:cap|limit)/i.test(msg)?'Claude spending limit reached. Check the Console.':
      status===429?'Claude rate limit. '+(wait>0?'Try again in '+Math.ceil(wait)+' seconds.':'Wait before trying again.'):
      status===404?'Claude model or server unavailable. Check Brain settings.':
      status===413||/too long|too many tokens|context window/i.test(msg)?'Conversation too long. Start a new chat.':
      status>=500?'Claude is busy. Try again shortly.':'Claude rejected the request. Check model and message format.';
    throw problem(status+' · '+reason);
  }
  return data;
}

// Validate a replacement before committing it. No messages, history or
// character data are needed. Never send a custom server's key here.
export async function validateKey(form){
  if(form.provider!=='anthropic'||(form.base&&form.base.replace(/\/$/,'')!=='https://api.anthropic.com/v1'))
    throw problem('Use Check my keys to verify this custom server before saving.');
  const auth=headers(form.key);
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch('https://api.anthropic.com/v1/models?limit=1',{
      method:'GET',headers:auth,cache:'no-store',redirect:'error',signal:controller.signal
    });
    const data=await result(response);
    if(!Array.isArray(data?.data))throw problem('Could not confirm Claude access. Tap Check my keys.');
  }catch(error){
    if(error.claudeIssue)throw error;
    throw problem('Could not reach Claude for verification. Tap Check my keys.');
  }finally{clearTimeout(timer);}
}

export async function ask(base,key,model,system,messages,max_tokens,measure){
  const auth=headers(key);
  // Haiku 5.5 can spend a short completion entirely on adaptive thinking.
  // Reserve the budget for words and animation tags. No paid retry.
  const body={model,system,messages,max_tokens};
  if(model==='claude-haiku-5-5' && max_tokens<=260){
    body.thinking={type:'disabled'};
    if(max_tokens===260)body.max_tokens=512;
  }
  let response;
  try{
    response=await fetch(base+'/messages',{
      method:'POST',headers:{...auth,'Content-Type':'application/json'},
      body:JSON.stringify(body)
    });
  }catch{throw problem('Cannot connect to Claude. Check the network and server address.');}
  const data=await result(response);
  measure?.(data);
  const text=data?.content?.filter(c=>c.type==='text').map(c=>c.text).join('').trim();
  if(!text)throw problem(data?.stop_reason==='max_tokens'?'Claude ran out of reply space before sending text.':'Claude returned no text.');
  return text;
}
