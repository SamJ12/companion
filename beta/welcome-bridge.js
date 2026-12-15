// Adapt only the pinned beta build. Keep all minified names here so the
// opening planner can be exercised independently of voice, UI and storage.
export function install(source){
  function sub(old,next){
    const at=source.indexOf(old);
    if(at<0||source.indexOf(old,at+old.length)>=0)throw Error('Welcome integration mismatch: '+old.slice(0,40));
    source=source.slice(0,at)+next+source.slice(at+old.length);
  }
  function section(start,end,next){
    const a=source.indexOf(start),b=source.indexOf(end,a+start.length);
    if(a<0||b<a||b-a>3500)throw Error('Missing opening path: '+start);
    sub(source.slice(a,b),next);
  }

  // Read the character at the start of this turn. Never let a slow opener
  // speak for a different avatar, overwrite a typed reply or interrupt play.
  section('async function w4(i=20*60*1e3){','document.addEventListener("visibilitychange"',`
    let betaRelease,betaView=0;var betaPreviousCharacter=null,betaPrepTimer,betaPlayback,betaActivated=false;
    document.addEventListener("visibilitychange",()=>{if(document.hidden){betaView++;betaPlayback?.cancel()}});
    function betaAudioReady(){
      if(De.muted||De.cfg.engine==="none"||!De.cfg.engine)return true;
      if(De.cfg.engine==="device")return betaActivated||navigator.userActivation?.hasBeenActive===true||De.ctx?.state==="running"||navigator.getAutoplayPolicy?.("audiocontext")==="allowed";
      return De.ctx?.state==="running";
    }
    function betaResumeAudio(){
      De.unlock();
      // resume() may remain pending until a trusted user gesture. Never
      // await it during startup, or show captions ahead of playback.
      if(De.ctx?.state!=="running")De.ctx?.resume?.().then(()=>betaPlayback?.flush()).catch(()=>{});
    }
    function betaWelcomePlayer(){
      if(!betaPlayback)betaPlayback=betaWelcome.createWelcomePlayback({
        ready:betaAudioReady,unlock:betaResumeAudio,
        start:({line,save,valid,prepared,onStarted,transcript,bond})=>{
          if(!valid())return;
          Q2();we.activity();we.listen(false);
          if(save){transcript.push({role:"assistant",content:line});bond.saveHistory(transcript)}
          onStarted?.();
          // Exactly the same pipeline used by NR: Fn chooses speech
          // animations and emotions, De.speak drives lips and body, and
          // OR starts rolling captions from the audio onPlay callback.
          Fn(line,valid,prepared).catch(console.warn);
        },
        onBlocked:()=>{if(!document.hidden)Tt("Tap to hear the welcome",3000)}
      });
      return betaPlayback;
    }
    // A real tap unlocks the selected voice. Retry after the event's normal
    // action so typing, switching characters, or opening a panel wins.
    function betaUnlockWelcome(event){
      if(!event.isTrusted)return;
      betaActivated=true;
      if(!betaPlayback?.pending())return;
      De.unlock();
      setTimeout(()=>{if(betaPlayback?.pending()){betaResumeAudio();betaPlayback.flush()}},0);
    }
    document.addEventListener("click",betaUnlockWelcome,true);
    document.addEventListener("keydown",betaUnlockWelcome,true);
    const betaInitial=new Promise(resolve=>{betaRelease=resolve});
    function betaContext(){
      const life=un,id=_e,bond=Le,transcript=on,run=Cn,state=life.s,lang=Wn(),view=betaView;
      const p=Ct(id),cfg=dt,person={...bt};
      const valid=()=>view===betaView&&life===un&&state===un.s&&bond===Le&&transcript===on&&id===_e&&
        run===Cn&&lang===Wn()&&!Rr&&th()&&!we.talkTarget&&!_l()&&!we.studioDraft&&
        !U("#msg")?.value?.trim()&&document.activeElement!==U("#msg");
      const owner=()=>life===un&&state===un.s&&bond===Le&&transcript===on&&id===_e&&lang===Wn()&&bond.rel.msgs===context.msgs&&cfg===dt&&run===Cn;
      const place=Ge.locate?betaWelcome.environment(ho)||betaWelcome.environment(L6("cmp_place",null)):null;
      const context={life,state,profile:person,id,language:lang,rule:Ed(),msgs:bond.rel.msgs,
        locationEnabled:!!Ge.locate,environment:place,lastDanceAt:Be.get("lastDance_"+id,0),
        hasPendingWelcome:()=>!!betaPlayback?.pending(),
        canPrepare:()=>owner()&&!Tn&&!Rr&&!we.talkTarget&&!we.performing&&!betaPlayback?.pending(),
        prewarm:async line=>{
          if(!owner()||!De.canKeep?.())return;
          for(const part of E3(line)){
            if(!owner()||Tn||we.talkTarget||we.performing)return;
            await De.prerecord(part.text);
          }
        },
        intro:p.hello?.[0],custom:!!Be.get("charprof_"+id,{})?.hello,
        stage:bond.stage,nickname:bond.rel.nickname,history:transcript,mem:bond.mem,
        lastTalk:Be.get("lastTalk_"+id,0),weather:Ge.locate?ho?.weather:null,
        demo:cfg.provider==="demo",cards:!!wl?.start,floor:!!Tl?.start,tired:we.tired,
        dances:la().dances.map(d=>d.name),valid,translate:m6,
        ask:async({system,input})=>a6(await ui(cfg,system,[{role:"user",content:input}],125),person.name),
        show:(line,speak,save=true,prepared=false,onStarted)=>{
          // No caption-only opening. Explicit mute/text-only settings
          // still use the standard animated silent-speech driver.
          return betaWelcomePlayer().offer({line,save,valid,prepared,onStarted,transcript,bond});
        }};
      return context;
    }
    async function w4(minGap){
      const ctx=betaContext();
      ctx.switching=minGap===0;ctx.previousCharacter=ctx.switching?betaPreviousCharacter:null;
      if(ctx.switching)betaPreviousCharacter=null;
      if(!ctx.demo){
        Promise.race([wR(),fv(4000)]).then(()=>{
          if(ctx.life===un&&ctx.state===un.s){
            // Establish the initial comparison only; don't consume a fresh
            // change before the next welcome can evaluate it.
            if(Ge.locate&&!ctx.state.welcomeEnvironment){const sample=betaWelcome.environment(ho);if(sample){ctx.state.welcomeEnvironment=sample;un.persist()}}
            return un.ensureDay(dt,bt,Vd(null));
          }
        }).catch(()=>{});
      }
      await betaWelcome.arrive(ctx,minGap===0?"switch":minGap?"resume":"launch");
      return true;
    }
  `);
  // Check again after language correction, right before starting audio.
  sub('async function Fn(i){if(_l()&&!xl||(i=await m6(i),_l()&&!xl))return;',
      'async function Fn(i,betaValid,betaPrepared=false){if(_l()&&!xl||(!betaPrepared&&(i=await m6(i)),_l()&&!xl)||typeof betaValid==="function"&&!betaValid())return;');
  section('async function mv(i){','var df={Playful:',`
    async function mv(again){return betaWelcome.quiet(betaContext(),again)}
    function Eh(){return w4(0)}
    function betaScheduleWelcome(){
      clearTimeout(betaPrepTimer);
      const ctx=betaContext();
      betaPrepTimer=setTimeout(()=>{if(ctx.canPrepare()&&!document.hidden)betaWelcome.prepare(ctx).catch(()=>{})},18000);
    }
  `);
  // One launch path for first visits, fast reopens and regular reunions.
  section('if(U("#loading").classList.add("done"),', '});setTimeout(()=>{_e&&_4(_e)',`
    U("#loading").classList.add("done");
    const initial=un,turn=Cn;
    try{
      await fv(0);
      if(un===initial&&turn===Cn&&!Hv()){
        Le.rel.lastSeen=Date.now();Le.persist();await w4();
      }
    }finally{betaRelease()}
  `);
  // Record only actual recent character switches and completed chat dances.
  // Never copy the other character's transcript or visit duration.
  sub('function Ef(i,e=!1){vi().find', 'function Ef(i,e=!1){betaPlayback?.cancel();if(!e&&i!==_e&&vi().some(n=>n.id===i)&&Date.now()-Be.get("lastTalk_"+_e,0)<3*36e5)betaPreviousCharacter={id:_e,name:bt.name,at:Date.now()};else betaPreviousCharacter=null;vi().find');
  // A real message supersedes a pending greeting before it can speak.
  sub('async function NR(i){clearTimeout(Jo)', 'async function NR(i){betaPlayback?.cancel();clearTimeout(Jo)');
  sub('Xr=h,we.perform(h),we.spend(.27)', 'Xr=h,Be.set("lastDance_"+_e,Date.now()),we.perform(h),we.spend(.27)');
  sub('await Fn(e),Hv()}function UR(i)', 'await Fn(e),Hv(),betaScheduleWelcome()}function UR(i)');
  // Wait for her actual opening before suggesting things to say back.
  sub('t=await l6(dt,bt,{...la(),bond:sa(),mode:cr(),adultChar:!!Ct(_e).adult},on)',
     `const owner=un,turn=Le.rel.msgs;await betaInitial;await betaWelcome.ready(owner);
      if(un!==owner||turn!==Le.rel.msgs||bn!=="home")return;
      t=betaWelcome.welcomeChoices(betaContext())||await l6(dt,bt,{mode:cr(),bond:betaWelcome.conversationRule},betaWelcome.choiceContext(betaContext()));
      if(un!==owner||turn!==Le.rel.msgs)return;
      if(t?.some(x=>betaWelcome.unwelcoming(x.t)))t=null`);
  sub('t?t.map(s=>({k:s.k,ic:e[s.k],t:s.t,say:s.t}))','t?t.map(s=>({k:s.k,ic:e[s.k],t:s.t,say:s.t,act:s.act}))');
  sub('if(e.dataset.no){Zn',`if(e.dataset.act==="openCards"||e.dataset.act==="openFloor"){
    na();we.activity();if(e.dataset.act==="openCards")wl.start();else Tl.start();return;
  }if(e.dataset.no){Zn`);
  sub('if(await new Promise(s=>setTimeout(s,2500)),_e!==i||bn!=="home"||af()||Zn.classList.contains("on")||Tn)return;',
      'if(await new Promise(s=>setTimeout(s,2500)),_e!==i||bn!=="home"||af()||Zn.classList.contains("on")||Tn||document.hidden||document.activeElement===U("#msg")||U("#msg")?.value?.trim())return;');
  sub('e===1?!YR()&&dt.provider==="demo"&&(we.activity(),gh(n[r]))','e===1?YR()');
  // Remove attendance, cold starts for missed daily goals and comparisons
  // with other characters from speech. Scores and their UI stay intact.
  sub('You are guarded and a little skeptical, testing whether they are worth your time: cool, short, dry and sarcastic, unimpressed but curious.',
      'You take time to open up. Short, dry and sarcastic, with a genuine soft spot for their company. Be pleased to see them.');
  sub(' Talked ${e.msgs} times, ${e.streak}-day streak.','');
  section('let e=this.s.cold&&this.s.pts<30?', 'return(this.s.done?', 'let e="";');
  section('let h=this.patterns();return h.length','this.s.hurt&&n.push(', 'return ');
  sub('You are still a bit cool and short with them. If they apologize sincerely or are genuinely kind, accept it and warm back up; don\'t hold it forever.',
      'Keep appropriate boundaries if the behavior recurs. Give this conversation a friendly start without revisiting the conflict.');
  section('if(!e||e.id!==i){let n=Math.max(0,...Be.get("visits",[]).filter', 'Be.set("visit",{id:i,at:t})', 'if(!e||e.id!==i){');
  sub('Be.get(L2(_e),[]).filter(t=>Date.now()-t.t<1728e5)',
      'Be.get(L2(_e),[]).filter(t=>Date.now()-t.t<1728e5&&!t.s?.includes("while they were away from you"))');
  sub('playful, curious, flattered, unimpressed, a little jealous, whatever fits you and your bond.',
      'playful, curious or flattered. Do not compare visits or make someone defend their choices.');
  sub('Do NOT reply as yourself this time. The user just arrived and hasn\'t said anything yet.',
      'The user just arrived. Offer natural responses to the welcome, written in their voice. Include one easy way to change the subject. No guilt, demands, invented memories or unsolicited intimacy.');
  sub('Example: [surprised] Wait, really? [happy] That\'s amazing, tell me everything!',
      'Follow this even when your mood is low. ${betaWelcome.conversationRule}');
  sub('we.listen(!1),Ms.brain=performance.now()-t','e=betaWelcome.reply(betaContext(),i,e),we.listen(!1),Ms.brain=performance.now()-t');
  return source;
}
