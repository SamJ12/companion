// Keep credentials and provider response bodies out of the UI and logs.
function problem(reason){
  return Object.assign(new Error(reason),{claudeIssue:reason});
}
export async function ask(base,key,model,system,messages,max_tokens){
  key=(key||'').replace(/[\s\u200B-\u200D\uFEFF]/gu,'');
  if(!key)throw problem('Claude key missing. Save it in Brain.');
  let response;
  try{
    response=await fetch(base+'/messages',{
      method:'POST',headers:{'Content-Type':'application/json','x-api-key':key,
        'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
      body:JSON.stringify({model,system,messages,max_tokens})
    });
  }catch{throw problem('Cannot connect to Claude. Check the network and server address.');}
  const data=await response.json().catch(()=>null);
  if(!response.ok){
    const status=response.status, msg=data?.error?.message||'';
    const reason=status===401?'Claude rejected the saved key. Check your API key.':
      status===402||/credit balance|billing|insufficient credit/i.test(msg)?'Check Claude API credits and spending limits.':
      status===403?'Claude access denied. Check workspace and model permissions.':
      status===429?'Claude rate limit. Wait before trying again.':
      status===404?'Claude model or server unavailable. Check Brain settings.':
      status===413||/too long|too many tokens|context window/i.test(msg)?'Conversation too long. Start a new chat.':
      status>=500?'Claude is busy. Try again shortly.':'Claude rejected the request. Check model and message format.';
    throw problem(status+' · '+reason);
  }
  const text=data?.content?.filter(c=>c.type==='text').map(c=>c.text).join('').trim();
  if(!text)throw problem(data?.stop_reason==='max_tokens'?'Claude reached its reply limit.':'Claude returned no text.');
  return text;
}
