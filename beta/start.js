import * as smart from './smart-brain.js?v=536';
import * as brainSettings from './brain-settings.js?v=536';
import * as claude from './claude.js?v=536';
import { Voice as BaseVoice } from './voice.js?v=543';
import * as welcome from './welcome.js?v=welcome1';
import {install as installWelcome} from './welcome-bridge.js?v=welcome1';
import * as contact from './contact.js?v=flow52';
import * as stance from './stance.js?v=flow51';
import * as body from './conversation.js?v=flow53';
import * as motion from './performance.js?v=541';
import { consonants } from './articulation.js';
import { settings, records, openBrainStore } from './storage.js?v=535';

const Voice = motion.withReactions(BaseVoice);

// Pin the original build so unrelated production releases cannot change these integration points.
async function launch() {
  const response = await fetch(new URL('./base.js', import.meta.url));
  const bytes = await response.arrayBuffer();
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
    b => b.toString(16).padStart(2,'0')).join('');
  if (hash !== '698b7308d99105429cc31ee48c17d5fb8281a3c6c09a4c9bd6bbe2e88f4d821d') throw Error('Unexpected base build');
  let code = installWelcome(new TextDecoder().decode(bytes));
  const replace = (before,after) => {
    if (!code.includes(before)) throw Error('Incompatible beta build');
    code = code.replace(before,()=>after);
  };
  replace('dt=Be.get("brain",{provider:"demo",key:"",base:"",model:""})','dt=betaBrain.load(betaProfile)');

  // V5.4.3 Optimization Test: retain visual settings, free temporary resources.
  replace("if(Rr)return!1;Rr=!0,De.stop()","if(Rr){if(n.startsWith(\"blob:\"))URL.revokeObjectURL(n);return!1}Rr=!0,De.stop()");
  replace("n.friendly?7e3:void 0),!1}}var qc=","n.friendly?7e3:void 0),!1}finally{if(typeof i===\"string\"&&i.startsWith(\"blob:\")&&i!==a2)URL.revokeObjectURL(i)}}var qc=");
  replace("let e=this.vrm.scene;this.scene.remove(e)","let e=this.vrm.scene;this.mixer?.stopAllAction();this.mixer?.uncacheRoot(e);this.scene.remove(e)");
  replace("return{g:K,f:(0,Md.decompressFrames)(K,!0)}","return{g:{lsd:{width:K.lsd.width,height:K.lsd.height}},f:K.frames.filter(frame=>frame.image).map(frame=>{const {patch,dims,delay,disposalType}=Md.decompressFrame(frame,K.gct,!0);return{patch,dims,delay,disposalType}})}");
  replace("})||n!==this.bdAnim)return;m.play()","})||n!==this.bdAnim){m.pause();m.removeAttribute(\"src\");m.load();return}m.play()");
  replace("let x=()=>{m.play().catch(()=>{}),removeEventListener(\"pointerdown\",x)}","let x=()=>{if(this.bdVideo===m)m.play().catch(()=>{});removeEventListener(\"pointerdown\",x)}");
  replace("function E4(){an.el&&(an.el.pause(),URL.revokeObjectURL(an.el.src))","function betaReleaseMusic(el,gain){if(!el)return;const url=el.src;try{el.pause();el.__betaSource?.disconnect();gain?.disconnect();el.removeAttribute(\"src\");el.load()}catch{}URL.revokeObjectURL(url)}function E4(){an.el&&betaReleaseMusic(an.el,an.gain)");
  replace("else{e.pause(),URL.revokeObjectURL(e.src);return}setTimeout(()=>{try{e.pause(),t.disconnect()}catch{}URL.revokeObjectURL(e.src)},i*1e3+300)","else{betaReleaseMusic(e,t);return}setTimeout(()=>betaReleaseMusic(e,t),i*1e3+300)");
  replace("e.createMediaElementSource(i.el).connect(i.gain).connect(e.destination)","(i.el.__betaSource=e.createMediaElementSource(i.el)).connect(i.gain).connect(e.destination)");
  replace("function F4(i){return new Promise(e=>{let t=document.createElement(\"video\");t.muted=!0,t.playsInline=!0,t.preload=\"auto\",t.src=i,t.onloadeddata=()=>{let n=document.createElement(\"canvas\");n.width=Math.min(640,t.videoWidth),n.height=Math.round(n.width*t.videoHeight/t.videoWidth),n.getContext(\"2d\").drawImage(t,0,0,n.width,n.height),e(n.toDataURL(\"image/jpeg\",.8))},t.onerror=()=>e(i),setTimeout(()=>e(i),6e3)})}","function F4(i){return new Promise(e=>{let t=document.createElement(\"video\"),done=false,timer;const finish=value=>{if(done)return;done=true;clearTimeout(timer);t.onloadeddata=t.onerror=null;try{t.pause();t.removeAttribute(\"src\");t.load()}catch{}e(value)};t.muted=true;t.playsInline=true;t.preload=\"auto\";t.onloadeddata=()=>{let n=document.createElement(\"canvas\");try{n.width=Math.min(640,t.videoWidth);n.height=Math.round(n.width*t.videoHeight/t.videoWidth);n.getContext(\"2d\").drawImage(t,0,0,n.width,n.height);finish(n.toDataURL(\"image/jpeg\",.8))}catch{finish(i)}finally{n.width=n.height=0}};t.onerror=()=>finish(i);timer=setTimeout(()=>finish(i),6000);t.src=i})}");
  replace("let e=U(\"#confetti\"),t=e.getContext(\"2d\"),n=","let e=U(\"#confetti\"),token=e.__betaConfetti=(e.__betaConfetti||0)+1,t=e.getContext(\"2d\"),n=");
  replace("(function u(d){let f=d-c,p=Math.min(4,(d-h)/16.7)","(function u(d){if(e.__betaConfetti!==token)return;let f=d-c,p=Math.min(4,(d-h)/16.7)");
  replace("f<i?requestAnimationFrame(u):t.clearRect(0,0,r,s)})(c)","f<i?requestAnimationFrame(u):(e.width=e.height=1)})(c)");
  replace("r.sh&&s.mapSize.x!==r.sh&&(s.mapSize.set(r.sh,r.sh),s.map?.dispose(),s.map=null)","(!r.sh&&s.map)&&(s.map.dispose(),s.map=null),r.sh&&s.mapSize.x!==r.sh&&(s.mapSize.set(r.sh,r.sh),s.map?.dispose(),s.map=null)");

  // V5.4: isolate each dance round and release shared audio before replay.
  replace("kill(){try{this.el.pause()}catch{}if(this.P.url===this.url){","kill(){if(this.P.url!==this.url)return;try{this.el.pause()}catch{}if(this.P.url===this.url){");
  replace("function Ye(){r.over=!0;","function Ye(){const finishedRound=r;r.over=!0;");
  replace("if(!r?.over)return;n.root.classList.remove(\"on\")","if(r!==finishedRound||!r.over)return;n.root.classList.remove(\"on\")");
  replace("r.synth?.kill(),t.setParty(!1)","r.synth?.kill(),r.synth=null,t.setParty(!1)");
  replace("setTimeout(()=>{jt.textContent=Yt.replace","setTimeout(()=>{if(r!==finishedRound||!n.end.classList.contains(\"on\"))return;jt.textContent=Yt.replace");
  replace("setTimeout(()=>i.confetti?.(3e3),1300)","setTimeout(()=>{if(r===finishedRound&&n.end.classList.contains(\"on\"))i.confetti?.(3e3)},1300)");
  replace("r.synth.fadeOut(.35);let q=r.synth;setTimeout(()=>q.kill(),500)","let q=r.synth;if(r.file)q.kill();else{q.fadeOut(.35);setTimeout(()=>q.kill(),500)}");
  replace("let B=r.id;if(s||","let B=r;if(s||");
  replace("!(!r||r.id!==B)","r===B");
  replace("try{await r.file.start()}catch{i.toast","try{await r.file.start();if(r!==B)return}catch{if(r!==B)return;i.toast");
  replace("r.sched=setInterval(Q,40),Q();r.run=!0,Te()","r.sched=setInterval(Q,40);r.run=!0,Q(),Te()");
  // V5.4.2: cancel stale dance returns when a performance ends or changes.
  replace("stopPerform(){this.performing&&","stopPerform(){this.dmBack=null;this.performing&&");
  replace("danceTo(e,t=1,n=.8){return","danceTo(e,t=1,n=.8){this.dmBack=null;return");
  replace("this.dmBack={name:n,ts:r,at:","this.dmBack={clip:e,name:n,ts:r,at:");
  replace("this.dmBack&&this.action?.getClip().name===this.performing","this.dmBack&&this.dmBack.clip===this.performing&&this.action?.getClip().name===this.performing");
  // V5.4.1: the kick uses the same angry face as Expression Studio.
  replace("{let M=this.performing===\"test_kick_cam\";if(this.rageW=(this.rageW||0)+((M?1:0)-(this.rageW||0))*r(M?7:1.5),this.rageW>.002){for(let T of[\"happy\",\"relaxed\",\"sad\",\"surprised\"])b[T]&&(b[T]*=1-this.rageW);b.angry=Math.max(b.angry||0,this.rageW),this.has(\"browDownL\")&&(b.browDownL=Math.max(b.browDownL||0,this.rageW),b.browDownR=Math.max(b.browDownR||0,this.rageW)),this.has(\"noseSneerL\")&&(b.noseSneerL=Math.max(b.noseSneerL||0,this.rageW*.7),b.noseSneerR=Math.max(b.noseSneerR||0,this.rageW*.7)),b.ee=Math.max(b.ee||0,this.rageW*.35)}}",'this.rageW=0;');
  // Replace the old provider cache and its independent change listeners.
  const keyStart=code.indexOf('dt.saved=dt.saved||{};');
  const keyEnd=code.indexOf('U("#base").addEventListener("input",_f)',keyStart);
  if(keyStart<0||keyEnd<keyStart)throw Error('Brain settings missing');
  code=code.slice(0,keyStart)+'var betaKeys=betaBrain.bind(dt,betaProfile,()=>{El();z4();tg()},tg,Tt);'+code.slice(keyEnd);
  replace('U("#provider").value=dt.provider,U("#key").value=dt.key,U("#base").value=dt.base,U("#model").value=dt.model,rh=dt.provider','betaKeys.open()');
  replace('U("#key").value?"key saved":"no key yet"','betaKeys.summary()');
  replace('U("#save").addEventListener("click",()=>{let i=yf(_e),e={...bt},t=dt.provider+dt.model;setTimeout',
    'U("#save").addEventListener("click",async()=>{let t=dt.provider+dt.model;if(!await betaKeys.save())return;let i=yf(_e),e={...bt};setTimeout');
  replace('vf(),Rf(),Object.assign(dt,{provider:U("#provider").value,key:U("#key").value.trim(),base:U("#base").value.trim(),model:U("#model").value.trim()}),Be.set("brain",dt),','vf(),');
  replace('Tt("Saved.")});U("#hardreset")','Tt(betaProfile.inDatabase?"Brain saved on this device.":"Saved.")});U("#hardreset")');
  replace('let e=[],t={provider:U("#provider").value,key:U("#key").value.trim(),base:U("#base").value.trim(),model:U("#model").value.trim()};if(t.provider',
    'let e=[],{form:t,id:checkId}=betaKeys.test();if(t.provider');
  replace('i.textContent=e.join(`\n`)});setInterval(()=>{let e=we.activityLabel',
    'if(betaKeys.current(checkId))i.textContent=e.join(`\n`)});setInterval(()=>{let e=we.activityLabel');
  replace('if(r==="anthropic"){if(a=await fetch(s+"/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":i.key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:o,system:e,messages:t.map(TA),max_tokens:n})}),l=await a.json(),!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return l.content.map(c=>c.text||"").join("")}',
    'if(r==="anthropic")return betaClaude.ask(s,i.key,o,betaSmart.claudeSystem(s,o,e,stable),t.map(TA),n,betaSmart.measure);');
  replace('try{e=await Sd(dt,bt,on,{...la(),bond:sa(),mode:cr(),adultChar:!!Ct(_e).adult})}catch(h)',
    'try{e=await Sd(dt,bt,on,{...la(),bond:sa(),mode:cr(),adultChar:!!Ct(_e).adult});betaKeys.answered()}catch(h)');
  replace('function uo(i){','function uo(i){if(i?.claudeIssue)return i.claudeIssue;');
  // Key checks and real conversations use the same request and profile.
  replace('await Sd(t,bt,[{role:"user",content:"Say hi in 3 words."}]),e.push("AI brain: working \\u2713")',
    'let verified=await Sd(t,bt,[{role:"user",content:"Say hi in 3 words."}],{probe:true});if(!betaKeys.current(checkId))return;e.push(await betaKeys.verified(t,verified))');
  // Do not speak or save a fabricated demo turn on a live provider error.
  // Leave the mic paused until the user chooses to try again.
  replace('Tt(`AI: ${uo(h)} \\xB7 demo brain answered`),e=await Sd({provider:"demo"},bt,on)',
    'we.listen(!1);if(sn.on)sn.tap=!0;kn(sn.on?"Tap the circle to try again.":"");betaKeys.failure(uo(h));return');
  // Claude uses native dictation in both modes, even with an old music key.
  replace('if(!i.plain&&FR()&&zv()', 'if(dt.provider!=="anthropic"&&!i.plain&&FR()&&zv()');
  replace('n.onresult=s=>{x2=0;let o=[...s.results].map(a=>a[0].transcript).join("");',
    'n.onresult=s=>{if(qn!==n)return;let o=Array.from(s.results,a=>a[0]?.transcript||"").join(" ").trim();if(!o)return;x2=0;');
  replace('if(sn.on&&i.auto){sn.tap=!0;return}', 'if(sn.on&&i.auto){sn.tap=!r.trim();if(s.error==="not-allowed"||s.error==="service-not-allowed")Tt("Allow Safari microphone access to continue.",7000);return}');
  replace('update(){let e=this.fixedDt!=null?', 'update(){if(this.studioDraft?.frozen && this.vrm===this.studioDraft.model){this.clock.getDelta();return betaMotion.frozenFrame(this,Go)}let e=this.fixedDt!=null?');
  replace('window.__av=we;', 'window.__av=we;we.studioId=()=>_e;we.studioHome=()=>Rn("home");we.studioLoading=()=>Rr;');
  replace('var m2="1797109190"','var m2="beta-1"');
  replace('var Nd=class{constructor(e){this.avatar=e,this.cfg','var Nd=betaVoice,unusedVoice=class{constructor(e){this.avatar=e,this.cfg');
  replace('var Go=["aa","ih","ou","ee","oh"]','var Go=["aa","ih","ou","ee","oh",...Object.keys(betaShapes)]');
  replace('var yT={aa:/viseme','var yT={...betaShapes,aa:/viseme');
  replace('R[M].find(F=>this.has(F))','R[M]?.find(F=>this.has(F))');
  replace('T<this.mouth[M]?30:24','T<this.mouth[M]?48:32');
  replace('y=new D(0,0,1).applyQuaternion(f.multiply(c))','y=new D(0,0,this.S).applyQuaternion(f.multiply(c))');
  replace('dA.filter(o=>e>=o.when','dA.filter(o=>betaStance.eligible(this,o.clip)&&e>=o.when');
  replace('this.clips?.idle_shift_weight&&Math.random()<.4',
    '!this.flow&&this.clips?.idle_shift_weight&&Math.random()<.4');
  replace('this.headY=this.bones.head.getWorldPosition(new D).y',
    'this.headY=this.bones.head.getWorldPosition(new D).y,betaContact.prepare(this)');
  replace('this.clips[a.name]=new Ti(a.name,a.duration,l)',
    'betaBody.normalizeTracks(l),this.clips[a.name]=new Ti(a.name,a.duration,l)');
  replace('this.mixer.update(e),this.cleanQ=', 'betaStance.restore(this),betaBody.restore(this),this.mixer.update(e),this.cleanQ=');
  // Keep the pinned rig's coordinate transforms and neck/head split.
  // Compute one continuous camera correction after every animation layer.
  replace('t.getWorldQuaternion(c);let f=l.clone().invert()',
    't.getWorldQuaternion(c);betaBody.settleClip(this,e,s,c,h);let f=l.clone().invert()');
  replace('d=this.talking>.05||this.sfx?.on?1:.6','d=.6+.4*this.talking');
  replace(',x=Math.abs(p),w=x<.9?1:x>1.3?0:1-(x-.9)/.4,E=(T,I)=>Math.max(-I,Math.min(I,T)),S=(E(p,.52)-m)*d*w,R=(E(v,.3)-b)*d*w,k=1-Math.exp(-e*3.2);if(s.y+=(E(S,.7)-s.y)*k,s.p+=(E(R,.4)-s.p)*k,Math.abs(s.y)<1e-4&&Math.abs(s.p)<1e-4)return;',
    ';a.set(0,1,0).applyQuaternion(f);betaBody.track(this,e,s,p,v,m,b,d,Math.atan2(-a.x,a.y));if(Math.abs(s.y)+Math.abs(s.p)+Math.abs(s.r)<1e-6)return;');
  replace('new gn(-s.p*I,s.y*I,0,"YXZ")','new gn(-s.p*I,s.y*I,s.r*I,"YXZ")');
  replace('this.performing&&(d=.15),(this.kickCam','this.flow&&!this.studioDraft&&(d*=.68),this.performing&&(d=.15),(this.kickCam');
  replace('s=t?.5:r?n?2.3:1.9:n?1.3:1.15','s=t?.5:r?n?2.3:1.9:n?(this.flow?Math.min(1.86,Math.max(1.53,e*1.12)):1.3):1.15');
  replace('queueTalk(e){this.nextTalk=e', 'queueTalk(e){if(this.flow)return;this.nextTalk=e');
  replace('this.emotion=e,this.intensity=t,!this.clips','this.emotion=e,this.intensity=t,this.flow||!this.clips');
  replace('if(u>.01){let b=this.mouth','if(!this.flow&&u>.01){let b=this.mouth');
  replace('this.planNextMoment(4,9),this._idleTick()', 'this.planNextMoment(4,9),this.flow&&(this.talkTarget||this.listenTarget)||this._idleTick()');
  replace('this._lookAtYou(e);let f=n.expressionManager','betaStance.update(this,e),betaMotion.animate(this,e,o),betaBody.update(this,e),betaContact.update(this,e),this._lookAtYou(e);let f=n.expressionManager');
  replace('this.blinkT-=e,this.blinkT<=0','betaMotion.expression(this,b),this.blinkT-=e,this.blinkT<=0');
  replace('this.gazeOff&&this.gaze.position.add(this.gazeOff)','betaMotion.gaze(this),betaBody.gaze(this),this.gazeOff&&this.gaze.position.add(this.gazeOff)');
  replace('this.renderer.render(this.scene,this.camera)}setQuality','betaMotion.draw(this,(cam=this.camera)=>this.renderer.render(this.scene,cam))}setQuality');
  const begin = code.indexOf('var Sn=(i,e)=>new Promise');
  const end = code.indexOf(';De.store=',begin);
  if (begin < 0 || end < 0) throw Error('Storage adapter missing');
  code = code.slice(0,begin)+'var Sn=betaRecords'+code.slice(end);
  replace('indexedDB.deleteDatabase("companion")','indexedDB.deleteDatabase("companion-beta")');
  replace('localStorage.clear(),sessionStorage.clear()','localStorage.clear()');
  replace('await caches.keys()','[]');
  const shapes = Object.fromEntries(Object.keys(consonants).map(p=>['viseme_'+p,new RegExp('viseme_?'+p+'$','i')]));
  code = smart.install(code);
  const profile = await openBrainStore();
  const url = URL.createObjectURL(new Blob(['export default function(localStorage,betaRecords,betaVoice,betaShapes,betaMotion,betaBody,betaStance,betaWelcome,betaContact,betaClaude,betaBrain,betaProfile,betaSmart){\n',code,'\n}'],{type:'text/javascript'}));
  try { (await import(url)).default(settings,records,Voice,shapes,motion,body,stance,welcome,contact,claude,brainSettings,profile,smart); }
  finally { URL.revokeObjectURL(url); }
  const avatar=window.__av, toggle=document.querySelector('#flow-mode');
  if(avatar && toggle){
    const glances=document.querySelector('#idle-glances');
    glances.checked=avatar.idleGlances=settings.getItem('idleGlances')!=='off';
    glances.onchange=()=>{
      avatar.idleGlances=glances.checked;
      try{settings.setItem('idleGlances',glances.checked?'on':'off');}catch{}
    };
    const contactToggle=document.querySelector('#body-contact');
    contactToggle.checked=avatar.bodyContact=settings.getItem('bodyContact')!=='off';
    contactToggle.onchange=()=>{
      avatar.bodyContact=contactToggle.checked;
      try{settings.setItem('bodyContact',avatar.bodyContact?'on':'off');}catch{}
    };
    toggle.checked=avatar.flow=settings.getItem('conversationMotion')!=='off';
    const demo=document.querySelector('#gesture-demo');
    demo.add(new Option('Wide stance · 20–30 s','wide-stance'));
    for(const [id,title] of Object.entries(body.names))demo.add(new Option(title,id));
    glances.disabled=demo.disabled=!avatar.flow;
    demo.onchange=()=>{
      const kind=demo.value;demo.value='';
      if(!kind)return;
      avatar.studioHome();
      if(kind==='wide-stance')stance.preview(avatar);
      else body.preview(avatar,kind);
    };
    toggle.onchange=()=>{
      avatar.flow=toggle.checked;
      glances.disabled=demo.disabled=!avatar.flow;
      avatar.nextTalk=null;
      if(!avatar.performing)avatar.frame();
      body.end(avatar);
      if(avatar.flow && avatar.talkClip)avatar.stopTalkNow();
      try{settings.setItem('conversationMotion',avatar.flow?'on':'off');}catch{}
    };
  }
  const reset = document.querySelector('#hardreset');
  if (reset) reset.textContent='Reset beta only';
}
launch().catch(error=>{
  console.error(error);
  document.querySelector('#loading').textContent='Beta could not load. Reload this page in Safari.';
});
