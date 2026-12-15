import * as smart from './smart-brain.js?v=536';
import * as brainSettings from './brain-settings.js?v=536';
import * as claude from './claude.js?v=536';
import { Voice as BaseVoice } from './voice.js?v=551';
import { updateRollingCaption } from './captions.js?v=555';
import * as welcome from './welcome.js?v=welcome1';
import {install as installWelcome} from './welcome-bridge.js?v=welcome1';
import * as contact from './contact.js?v=flow52';
import * as stance from './stance.js?v=551';
import * as body from './conversation.js?v=551';
import * as motion from './performance.js?v=541';
import { consonants } from './articulation.js';
import { settings, records, openBrainStore } from './storage.js?v=535';

const Voice = motion.withReactions(BaseVoice);

// Pin the original build so unrelated production releases cannot change these integration points.
async function launch() {
  window.__betaBootStage='Downloading app engine';
  const response = await fetch(new URL('./base.js?v=554', import.meta.url),{cache:'no-store'});
  if(!response.ok)throw Error('Engine download failed');
  const bytes = await response.arrayBuffer();
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
    b => b.toString(16).padStart(2,'0')).join('');
  if (hash !== '698b7308d99105429cc31ee48c17d5fb8281a3c6c09a4c9bd6bbe2e88f4d821d') throw Error('Unexpected base build');
  window.__betaBootStage='Preparing app engine';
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
  // V5.4.4: keep every effect and musical layer; release per-note audio and reuse frame scratch storage.
  replace("this.noise=f}setTempo(e)","this.noise=f;this._danceBus=[this.out,n,this.filt,this.drums,this.duck,this.music,this.line,this.rev,a,l,this.dly,c,h,u,d];this._danceGroups=new Set();this._danceDead=false}setTempo(e)");
  replace("kill(){try{this.out.disconnect()}catch{}}_env(","kill(){if(this._danceDead)return;this._danceDead=true;for(const group of this._danceGroups)this._danceDispose(group,true);for(const node of this._danceBus){try{node.disconnect()}catch{}}this._danceBus.length=0;this.noise=null}_danceDispose(group,stop=false){if(group.disposed)return;group.disposed=true;this._danceGroups.delete(group);for(const node of group.nodes){if(stop&&typeof node.stop===\"function\"){try{node.stop()}catch{}}try{node.disconnect()}catch{}}group.nodes.length=0}_danceNode(node){const group=this._danceEvent;if(group){group.nodes.push(node);if(typeof node.stop===\"function\"){group.live++;node.addEventListener(\"ended\",()=>{if(--group.live===0)this._danceDispose(group)},{once:true})}}return node}_env(");
  replace("let a=this.ctx.createOscillator();return a.type=e","let a=this._danceNode(this.ctx.createOscillator());return a.type=e");
  replace("let r=this.ctx.createBufferSource();return r.buffer=this.noise","let r=this._danceNode(this.ctx.createBufferSource());return r.buffer=this.noise");
  replace("play(e,t){let n=this.ctx,r=e.k,s=e.v??1;","play(e,t){if(this._danceDead)return;const group={nodes:[],live:0,disposed:false};this._danceGroups.add(group);this._danceEvent=group;try{this._dancePlay(e,t)}catch(err){this._danceDispose(group,true);throw err}finally{this._danceEvent=null;if(!group.live)this._danceDispose(group)}}_dancePlay(e,t){let n=this.ctx,r=e.k,s=e.v??1;");
  replace("function k(){if(!n?.pick.classList.contains(\"on\")){x.raf=0;return}x.raf=requestAnimationFrame(k);let V=performance.now()","function k(){if(!n?.pick.classList.contains(\"on\")){x.raf=0;return}x.raf=requestAnimationFrame(k);const previous=x.pos;let V=performance.now()");
  replace("x.pos=x.target,x.vel=0)}R()}function M(V,q)","x.pos=x.target,x.vel=0)}if(x.pos!==previous||x.drag||x._drawn!==x.pos){R();x._drawn=x.pos}}function M(V,q)");
  replace("let ln=[];for(let Ce=Math.max(0,L-6)","let ln=r._visibleNotes||(r._visibleNotes=[]);ln.length=0;for(let Ce=Math.max(0,L-6)");
  replace("ut=(Ut,Mn)=>{let Gt=[],lt=[];for(let wn=0;wn<=it;wn++){let Ht=me*wn/it,Nn=ge(Ht),hr=ve(Ce,Nn.s),Jn=It*.38*Nn.s*Ut,ur=Math.pow(Math.min(1,(me-Ht)/.1),.6),vn=Math.min(1,Ht/.03+.4),wi=Math.sin(Ht*Ze-pt*Xe*2+Mn)*Ue*Nn.s,kr=Math.sin(Ht*Ze*.6-pt*Xe*1.3+Mn*1.7)*Ue*.45*Nn.s;Gt.push([hr-(Jn+kr)*ur*vn+wi,Nn.y]),lt.push([hr+(Jn+kr)*ur*vn+wi,Nn.y])}C.beginPath(),Gt.forEach(([wn,Ht],Nn)=>Nn?C.lineTo(wn,Ht):C.moveTo(wn,Ht));for(let wn=lt.length-1;wn>=0;wn--)C.lineTo(lt[wn][0],lt[wn][1]);C.closePath()}","scratch=r._holdGeometry||(r._holdGeometry=new Float64Array(45*9)),ut=(Ut,Mn)=>{C.beginPath();for(let wn=0;wn<=it;wn++){const idx=wn*9;if(Mn===0){let Ht=me*wn/it,Nn=ge(Ht);scratch[idx]=Ht;scratch[idx+1]=Nn.s;scratch[idx+2]=Nn.y;scratch[idx+3]=ve(Ce,Nn.s);scratch[idx+4]=Math.pow(Math.min(1,(me-Ht)/.1),.6);scratch[idx+5]=Math.min(1,Ht/.03+.4)}const Ht=scratch[idx],ss=scratch[idx+1],y=scratch[idx+2],hr=scratch[idx+3],Jn=It*.38*ss*Ut,ur=scratch[idx+4],vn=scratch[idx+5],wi=Math.sin(Ht*Ze-pt*Xe*2+Mn)*Ue*ss,kr=Math.sin(Ht*Ze*.6-pt*Xe*1.3+Mn*1.7)*Ue*.45*ss,left=hr-(Jn+kr)*ur*vn+wi;scratch[idx+6]=hr+(Jn+kr)*ur*vn+wi;wn?C.lineTo(left,y):C.moveTo(left,y)}for(let wn=it;wn>=0;wn--)C.lineTo(scratch[wn*9+6],scratch[wn*9+2]);C.closePath()}");
  replace("let q=new D,C=new D,re=new D,B=new D,G={leaving:0,w:0,init:!1,punch:0}","let q=new D,C=new D,re=new D,B=new D,crewQuat=new Ne,crewForward=new D,crewTarget=new D,crewPos=new D,crewGlideP=new D,crewGlideL=new D,crewLook=new D,crewFever=[[\"orbit\",2],[\"low\",2],[\"orbitR\",2],[\"lowL\",2]],G={leaving:0,w:0,init:!1,punch:0}");
  replace("getWorldQuaternion(new Ne),gt=xt?new D(0,0,1).applyQuaternion(xt):null","getWorldQuaternion(crewQuat),gt=xt?crewForward.set(0,0,1).applyQuaternion(xt):null");
  replace("ut=r.fever?[[\"orbit\",2],[\"low\",2],[\"orbitR\",2],[\"lowL\",2]]:V6[Nt.n]","ut=r.fever?crewFever:V6[Nt.n]");
  replace("pt=nt.head?new D(B.x,B.y-.04,B.z):new D(re.x*.7,Mt,re.z*.5)","pt=nt.head?crewTarget.set(B.x,B.y-.04,B.z):crewTarget.set(re.x*.7,Mt,re.z*.5)");
  replace("te=new D(Math.sin(dn)*Math.cos(Ce),Math.sin(Ce),Math.cos(dn)*Math.cos(Ce)).multiplyScalar(It).add(pt)","te=crewPos.set(Math.sin(dn)*Math.cos(Ce),Math.sin(Ce),Math.cos(dn)*Math.cos(Ce)).multiplyScalar(It).add(pt)");
  replace("fe=G.from.p.clone().lerp(te,it),me=G.from.l.clone().lerp(pt,it)","fe=crewGlideP.copy(G.from.p).lerp(te,it),me=crewGlideL.copy(G.from.l).lerp(pt,it)");
  replace("G.cur={p:fe.clone(),l:me.clone(),f:ae},G.w=","G.cur||(G.cur={p:new D,l:new D,f:0}),G.cur.p.copy(fe),G.cur.l.copy(me),G.cur.f=ae,G.w=");
  replace("let Ze=t.camLook.clone().lerp(me,Ue)","let Ze=crewLook.copy(t.camLook).lerp(me,Ue)");
  replace("Promise.race([Promise.all(ct),new Promise(nt=>setTimeout(nt,450))]).then(()=>{try{Me(Ee,He)","Promise.race([Promise.all(ct),new Promise(nt=>setTimeout(nt,450))]).then(()=>{if(r!==finishedRound)return;try{Me(Ee,He)");
  replace("if(r!==finishedRound||!r.over)return;n.root.classList.remove(\"on\")","if(r!==finishedRound||!r.over)return;n.cv.width=n.cv.height=1;n.root.classList.remove(\"on\")");
  replace("r.paused&&(i.voice.ctx?.resume?.(),t.paused=!1),r=null,n.root.classList.remove(\"on\")","r.paused&&(i.voice.ctx?.resume?.(),t.paused=!1),r.photo&&(r.photo.width=r.photo.height=1),n.cv.width=n.cv.height=1,r=null,n.root.classList.remove(\"on\")");
  // Instrument only the synthesizer's per-note allocations, not the shared AudioContext.
  {
    const begin=code.indexOf('_dancePlay(e,t){'),end=code.indexOf('missLine(e){',begin);
    if(begin<0||end<begin)throw Error('Dance synth missing');
    const original=code.slice(begin,end);
    const tracked=original.replace(/n\.create(?:Gain|BiquadFilter|BufferSource|Oscillator)\(\)/g,m=>'this._danceNode('+m+')');
    if(tracked===original)throw Error('Dance nodes missing');
    code=code.slice(0,begin)+tracked+code.slice(end);
  }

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
  // V5.4.7: independent lifted cover, deterministic cancellation and cohesive results controls.
  replace("<input type=\"file\" id=\"rhfile\" accept=\"audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac\" hidden>","<input type=\"file\" id=\"rhfile\" accept=\"audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac\" hidden>\n  <div class=\"rh-swipe-shade\" aria-hidden=\"true\"></div><div class=\"rh-drag-cover\" aria-hidden=\"true\" hidden></div>\n  <div class=\"rh-delete-hint\" aria-hidden=\"true\"><span class=\"rh-swipe-label\">Release to remove</span></div>\n  <dialog class=\"rh-delete\" aria-labelledby=\"rh-delete-title\" aria-describedby=\"rh-delete-detail\">\n    <div class=\"rh-delete-shade\" aria-hidden=\"true\"></div>\n    <div class=\"rh-delete-stage\"><div class=\"rh-delete-preview\" aria-hidden=\"true\"></div><div class=\"rh-delete-eyebrow\">YOUR MUSIC</div></div>\n    <section class=\"rh-delete-sheet\"><span class=\"rh-delete-grabber\" aria-hidden=\"true\"></span><div class=\"rh-delete-caption\">LIBRARY</div><h2 id=\"rh-delete-title\">Remove from library?</h2><p class=\"rh-delete-name\"></p><p class=\"rh-delete-detail\" id=\"rh-delete-detail\">The song and its scores will be removed. Your original audio file stays safe.</p><p class=\"rh-delete-error\" role=\"status\"></p><div class=\"rh-delete-actions\"><button type=\"button\" data-remove-confirm><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6m4-6v6\"/></svg>Remove song</button><button type=\"button\" data-remove-cancel autofocus>Keep song</button></div></section>\n  </dialog>");
  replace("let V=n.flow,q=null;V.addEventListener(\"pointerdown\",G=>{q={x:G.clientX,p:x.pos,t:performance.now(),v:0,lx:G.clientX,moved:0,el:G.target.closest(\".cv\")};try{V.setPointerCapture(G.pointerId)}catch{}}),V.addEventListener(\"pointermove\",G=>{if(!q)return;let $=performance.now(),J=G.clientX-q.x;q.moved=Math.max(q.moved,Math.abs(J)),x.drag=!0,x.pos=Math.max(-.4,Math.min(x.n-.6,q.p-J/90));let he=($-q.t)/1e3;he>0&&(q.v=.7*q.v+.3*(-(G.clientX-q.lx)/90/he)),q.lx=G.clientX,q.t=$});let C=G=>{if(!q)return;let $=q;if(q=null,x.drag=!1,$.moved<6){let J=$.el;J&&T(+J.dataset.i),x.target=Math.round(x.pos);return}x.vel=$.v,x.target=Math.max(0,Math.min(x.n-1,Math.round(x.pos+$.v*.22)))};V.addEventListener(\"pointerup\",C),V.addEventListener(\"pointercancel\",C),","let V=n.flow,q=null;\nV.addEventListener(\"pointerdown\",G=>{if(q||betaReturning||betaScene||betaDeleteBusy||n.pick.querySelector(\".rh-delete\")?.open)return;const el=G.target.closest(\".cv\"),song=el&&!el.classList.contains(\"busy\")?m()[+el.dataset.i]:null;q={id:G.pointerId,x:G.clientX,y:G.clientY,p:x.pos,t:performance.now(),v:0,lx:G.clientX,moved:0,el,song,axis:null};try{V.setPointerCapture(G.pointerId)}catch{}});\nV.addEventListener(\"pointermove\",G=>{if(!q||q.id!==G.pointerId)return;const dx=G.clientX-q.x,dy=G.clientY-q.y;q.moved=Math.max(q.moved,Math.hypot(dx,dy));if(!q.axis&&q.moved>=9){q.axis=Math.abs(dy)>Math.abs(dx)*1.15?(q.song?.user&&dy<0?\"delete\":\"vertical\"):\"horizontal\";x.drag=true;x.vel=0}if(q.axis===\"delete\"){betaUpdateLift(q,dy);return}if(q.axis!==\"horizontal\")return;let now=performance.now();x.pos=Math.max(-.4,Math.min(x.n-.6,q.p-dx/90));let dt=(now-q.t)/1e3;if(dt>0)q.v=.7*q.v+.3*(-(G.clientX-q.lx)/90/dt);q.lx=G.clientX;q.t=now});\nlet C=G=>{if(!q||q.id!==G.pointerId)return;const g=q;q=null;if(g.axis===\"delete\"){if(G.type===\"pointerup\"&&g.y-G.clientY>=88&&g.song?.user&&betaLift){betaAskRemove(g.song,g.el);return}betaReturnLift();return}x.drag=false;if(G.type===\"pointercancel\"||G.type===\"lostpointercapture\"||g.axis===\"vertical\"){betaThawFlow();return}if(g.moved<6){g.el&&T(+g.el.dataset.i);x.target=Math.round(x.pos);return}x.vel=g.v;x.target=Math.max(0,Math.min(x.n-1,Math.round(x.pos+g.v*.22)))};\nV.addEventListener(\"pointerup\",C),V.addEventListener(\"pointercancel\",C),V.addEventListener(\"lostpointercapture\",C),");
  replace("async function le(V){if(!V.classList.contains(\"sure\")){V.classList.add(\"sure\"),V.textContent=\"Remove?\",clearTimeout(V._t),V._t=setTimeout(()=>{V.classList.remove(\"sure\"),V.textContent=\"Remove\"},2600);return}let q=m()[a];if(!q?.user)return;l=l.filter(re=>re.id!==q.uid),i.store.set(\"rh_mine\",l),i.db.del(\"rh:\"+q.uid).catch(()=>{});let C=c();for(let re of Object.keys(C))re.startsWith(q.id+\":\")&&delete C[re];i.store.set(\"rh_best\",C),a=Math.max(0,a-1),S()}","let betaLift=null,betaReturning=false;\nfunction betaDragCleanup(keepHidden=false){if(!n)return;const overlay=n.pick.querySelector(\".rh-drag-cover\");if(overlay){overlay.getAnimations?.().forEach(anim=>anim.cancel());overlay.hidden=true;overlay.removeAttribute(\"style\");overlay.replaceChildren()}if(!keepHidden)for(const card of n.flow.querySelectorAll(\".swipe-origin,.swipe-delete,.swipe-ready\")){card.classList.remove(\"swipe-origin\",\"swipe-delete\",\"swipe-ready\");card.style.removeProperty(\"--delete-lift\");card.style.removeProperty(\"--delete-scale\");card.style.removeProperty(\"translate\");card.style.removeProperty(\"scale\")}n.pick.classList.remove(\"swipe-hint\",\"swipe-armed\");n.pick.style.removeProperty(\"--swipe-dim\");betaLift=null;betaReturning=false}\nfunction betaFreezeFlow(){x.drag=true;x.vel=0;x.target=x.pos}\nfunction betaThawFlow(){x.drag=false;x.vel=0;x.target=Math.max(0,Math.min(x.n-1,Math.round(x.pos)));if(n)R()}\nfunction betaStartLift(g){if(!g.el?.isConnected)return false;const rect=g.el.getBoundingClientRect(),overlay=n.pick.querySelector(\".rh-drag-cover\");if(!rect.width||!rect.height)return false;betaCloneCover(g.song,g.el,overlay);Object.assign(overlay.style,{left:rect.left+\"px\",top:rect.top+\"px\",width:rect.width+\"px\",height:rect.height+\"px\",transform:\"translate3d(0,0,0) scale(1)\"});overlay.hidden=false;g.el.classList.add(\"swipe-origin\");betaLift={source:g.el,overlay,rect,song:g.song};betaFreezeFlow();return true}\nfunction betaUpdateLift(g,dy){if(!betaLift&&!betaStartLift(g))return;const raw=Math.max(0,-dy),cap=Math.min(146,Math.max(92,innerHeight*.19)),lift=cap*(1-Math.exp(-raw/65)),progress=Math.min(1,raw/100);betaLift.overlay.style.transform=\"translate3d(0,\"+(-lift)+\"px,0) scale(\"+(1+.065*progress)+\")\";n.pick.style.setProperty(\"--swipe-dim\",String(.96*progress));n.pick.classList.add(\"swipe-hint\");n.pick.classList.toggle(\"swipe-armed\",raw>=88);n.pick.querySelector(\".rh-swipe-label\").textContent=raw>=88?\"Release to review\":\"\"}\nasync function betaReturnLift(){const scene=betaLift;if(!scene){betaDragCleanup();betaThawFlow();return}if(betaReturning)return;betaReturning=true;const overlay=scene.overlay,from=overlay.style.transform||\"none\",shade=n.pick.querySelector(\".rh-swipe-shade\");const dim=Number(n.pick.style.getPropertyValue(\"--swipe-dim\"))||0;try{await Promise.all([betaAnimate(overlay,[{transform:from},{transform:\"translate3d(0,5px,0) scale(.99)\",offset:.78},{transform:\"translate3d(0,0,0) scale(1)\"}],{duration:510,easing:\"cubic-bezier(.18,.8,.22,1)\",fill:\"forwards\"}),betaAnimate(shade,[{opacity:dim},{opacity:0}],{duration:430,easing:\"ease-out\",fill:\"forwards\"})])}finally{if(betaLift===scene){betaDragCleanup();shade.getAnimations?.().forEach(anim=>anim.cancel());betaThawFlow()}}}\nlet betaDeleteBusy=false,betaDeleteSong=null,betaScene=null,betaClosing=false;\nfunction betaReduced(){return window.matchMedia?.(\"(prefers-reduced-motion: reduce)\")?.matches===true}\nfunction betaAnimate(node,frames,options){if(!node||betaReduced()||typeof node.animate!==\"function\")return Promise.resolve();try{const animation=node.animate(frames,options);return new Promise(resolve=>{let timer=setTimeout(resolve,(Number(options.duration)||0)+100);animation.finished.then(()=>{clearTimeout(timer);resolve()},()=>{clearTimeout(timer);resolve()})})}catch{return Promise.resolve()}}\nfunction betaCover(song){const songs=m(),idx=songs.findIndex(item=>item.id===song.id);return idx<0?null:n.flow.children[idx]||null}\nfunction betaCloneCover(song,source,preview){const original=source?.querySelector(\".art\");preview.replaceChildren();if(original){const art=original.cloneNode(true),canvas=original.querySelector(\"canvas\"),copy=art.querySelector(\"canvas\");if(canvas&&copy){copy.width=canvas.width;copy.height=canvas.height;copy.getContext(\"2d\").drawImage(canvas,0,0)}preview.append(art)}else{const art=document.createElement(\"div\");art.className=\"art\";const title=document.createElement(\"span\");title.className=\"t\";title.textContent=song.title;art.append(title);preview.append(art)}}\nfunction betaTransform(from,to){if(!from||!to?.width||!to?.height)return \"scale(.85)\";return \"translate(\"+(from.left+from.width/2-to.left-to.width/2)+\"px,\"+(from.top+from.height/2-to.top-to.height/2)+\"px) scale(\"+from.width/to.width+\",\"+from.height/to.height+\")\"}\nfunction betaSceneClose(){if(!n)return;const dialog=n.pick.querySelector(\".rh-delete\"),scene=betaScene;betaScene=null;betaDeleteSong=null;betaClosing=false;betaDragCleanup();scene?.source?.classList.remove(\"swipe-origin\");if(dialog?.open)dialog.close();if(dialog){for(const node of dialog.querySelectorAll(\".rh-delete-preview,.rh-delete-sheet,.rh-delete-shade\"))node.getAnimations?.().forEach(anim=>anim.cancel());dialog.classList.remove(\"dismiss-out\");dialog.querySelector(\".rh-delete-preview\").replaceChildren()}n.pick.querySelector(\".rh-swipe-shade\")?.getAnimations?.().forEach(anim=>anim.cancel());betaThawFlow()}\nasync function betaCloseRemove(immediate=false){if(betaDeleteBusy)return;const scene=betaScene,dialog=n?.pick.querySelector(\".rh-delete\");if(immediate||!dialog?.open||!scene){betaSceneClose();return}if(betaClosing)return;betaClosing=true;const preview=dialog.querySelector(\".rh-delete-preview\"),sheet=dialog.querySelector(\".rh-delete-sheet\"),shade=dialog.querySelector(\".rh-delete-shade\");dialog.classList.add(\"dismiss-out\");const from=preview.getBoundingClientRect();for(const node of [preview,sheet,shade])node.getAnimations?.().forEach(anim=>anim.cancel());R();const target=scene.source?.isConnected?scene.source.getBoundingClientRect():scene.rect,to=preview.getBoundingClientRect(),start=betaTransform(from,to),finish=target?betaTransform(target,to):\"translateY(40px) scale(.85)\";try{await Promise.all([betaAnimate(preview,[{transform:start,opacity:1},{transform:finish,opacity:1}],{duration:540,easing:\"cubic-bezier(.16,.84,.24,1)\",fill:\"forwards\"}),betaAnimate(sheet,[{transform:\"translateY(0)\",opacity:1},{transform:\"translateY(90px)\",opacity:0}],{duration:320,easing:\"cubic-bezier(.32,.02,.6,.35)\",fill:\"forwards\"}),betaAnimate(shade,[{opacity:1},{opacity:0}],{duration:520,easing:\"ease-out\",fill:\"forwards\"})])}finally{if(betaScene===scene)betaSceneClose()}}\nfunction betaAskRemove(song,source=null){if(!song?.user||!l.some(item=>item.id===song.uid)||betaDeleteBusy||betaClosing){betaReturnLift();return}const dialog=n.pick.querySelector(\".rh-delete\");if(dialog.open)return;source=source||betaCover(song);const origin=betaLift?.overlay.getBoundingClientRect()||source?.getBoundingClientRect(),dim=Number(n.pick.style.getPropertyValue(\"--swipe-dim\"))||0;betaDeleteSong=song;dialog.querySelector(\".rh-delete-name\").textContent=song.title;dialog.querySelector(\".rh-delete-error\").textContent=\"\";if(typeof dialog.showModal!==\"function\"){betaDragCleanup();betaThawFlow();if(window.confirm('Remove \"'+song.title+'\" and its high scores from this beta?'))betaRemoveSong(song);else betaDeleteSong=null;return}const preview=dialog.querySelector(\".rh-delete-preview\"),shade=dialog.querySelector(\".rh-delete-shade\"),sheet=dialog.querySelector(\".rh-delete-sheet\");betaFreezeFlow();betaCloneCover(song,source,preview);dialog.classList.remove(\"dismiss-out\");source?.classList.add(\"swipe-origin\");const scene={source,rect:source?.getBoundingClientRect()};betaScene=scene;try{dialog.showModal()}catch(err){betaSceneClose();return}const target=preview.getBoundingClientRect(),start=betaTransform(origin,target);betaDragCleanup(true);betaAnimate(preview,[{transform:start,opacity:1,offset:0},{transform:\"translateY(-4px) scale(1.025)\",opacity:1,offset:.82},{transform:\"none\",opacity:1}],{duration:480,easing:\"cubic-bezier(.22,.82,.25,1)\"});betaAnimate(shade,[{opacity:Math.min(1,dim/.96)},{opacity:1}],{duration:300,easing:\"ease-out\"});betaAnimate(sheet,[{transform:\"translateY(74px) scale(.98)\",opacity:0},{transform:\"translateY(-4px) scale(1)\",opacity:1,offset:.82},{transform:\"none\",opacity:1}],{duration:480,easing:\"cubic-bezier(.18,.85,.25,1)\"});try{dialog.querySelector(\"[data-remove-cancel]\").focus({preventScroll:true})}catch{}}\nasync function betaRemoveSong(song){if(betaDeleteBusy||betaClosing||!song?.user||!l.some(item=>item.id===song.uid))return;const dialog=n.pick.querySelector(\".rh-delete\"),yes=dialog.querySelector(\"[data-remove-confirm]\"),no=dialog.querySelector(\"[data-remove-cancel]\"),scene=betaScene;betaDeleteBusy=true;yes.disabled=no.disabled=true;let removed=false;try{await i.db.del(\"rh:\"+song.uid);const selected=m()[a]?.id;l=l.filter(item=>item.id!==song.uid);i.store.set(\"rh_mine\",l);let scores=c();for(const key of Object.keys(scores))if(key.startsWith(song.id+\":\"))delete scores[key];i.store.set(\"rh_best\",scores);if(dialog.open){const preview=dialog.querySelector(\".rh-delete-preview\"),sheet=dialog.querySelector(\".rh-delete-sheet\"),shade=dialog.querySelector(\".rh-delete-shade\");const from=preview.getBoundingClientRect();for(const node of [preview,sheet,shade])node.getAnimations?.().forEach(anim=>anim.cancel());const start=betaTransform(from,preview.getBoundingClientRect());await Promise.all([betaAnimate(preview,[{transform:start,opacity:1},{transform:\"translateY(-32px) scale(.92)\",opacity:1,offset:.22},{transform:\"translateY(-70vh) scale(.48) rotate(-7deg)\",opacity:0}],{duration:440,easing:\"cubic-bezier(.45,0,.7,.3)\",fill:\"forwards\"}),betaAnimate(sheet,[{transform:\"none\",opacity:1},{transform:\"translateY(90px)\",opacity:0}],{duration:310,easing:\"ease-in\",fill:\"forwards\"}),betaAnimate(shade,[{opacity:1},{opacity:0}],{duration:440,easing:\"ease-out\",fill:\"forwards\"})])}const key=song.id+(song.p||\"\"),cover=w.get(key);w.delete(key);if(cover)cover.width=cover.height=1;const all=m(),idx=all.findIndex(item=>item.id===selected);a=idx>=0?idx:Math.max(0,Math.min(a,all.length-1));clearTimeout(n.infoT);S();clearTimeout(n.infoT);M(a,true);removed=true;i.toast(\"Song removed\")}catch(err){console.warn(\"Song removal\",err);dialog.querySelector(\".rh-delete-error\").textContent=\"Could not remove this song. Try again.\";if(!dialog.open)i.toast(\"Could not remove this song.\")}finally{betaDeleteBusy=false;yes.disabled=no.disabled=false;if(removed)betaSceneClose()}}\nfunction le(V){const song=m()[a];if(song?.user)betaAskRemove(song)}\n");
  replace("n.file.addEventListener(\"change\",()=>{let G=n.file.files?.[0];G&&Y(G)})","n.pick.querySelector(\".rh-delete\").addEventListener(\"click\",G=>{if(G.target.closest(\"[data-remove-cancel]\"))betaCloseRemove();else if(G.target.closest(\"[data-remove-confirm]\"))betaRemoveSong(betaDeleteSong);else if(G.target===n.pick.querySelector(\".rh-delete\")||G.target.classList.contains(\"rh-delete-shade\"))betaCloseRemove()}),n.pick.querySelector(\".rh-delete\").addEventListener(\"close\",()=>{if(betaScene)betaSceneClose()}),n.pick.querySelector(\".rh-delete\").addEventListener(\"cancel\",G=>{G.preventDefault();betaCloseRemove()}),n.file.addEventListener(\"change\",()=>{let G=n.file.files?.[0];G&&Y(G)})");
  replace("function K(){n?.pick.classList.remove(\"on\"),document.body.classList.remove(\"dancepick\")}","function K(){betaCloseRemove(true);n?.pick.classList.remove(\"on\"),document.body.classList.remove(\"dancepick\")}");
  replace("J.textContent=\"Remove\"}n.info.classList.remove(\"chg\")","J.textContent=\"Remove\"}n.info.classList.remove(\"chg\")");
  replace("<div class=\"rhbtns\"><button data-a=\"songs\">Songs</button><button data-a=\"again\" class=\"on\">Again!</button><button data-a=\"done\">Done</button></div>","<div class=\"rhbtns\"><button data-a=\"again\" class=\"on\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 11a8 8 0 1 0-2.4 6.4M20 4v7h-7\"/></svg><span>Play again</span></button><div class=\"rh-secondary\"><button data-a=\"songs\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><path d=\"M8 9h8M8 13h6M8 17h4\"/></svg><span>Song library</span></button><button data-a=\"done\"><span>Done</span><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button></div></div>");
  // Hook the original renderer directly; no MutationObserver is created.
  replace('kn=i=>{let e=U("#caption");if(!Ge.captions||!i){e.classList.add("off");return}e.innerHTML=i,e.classList.remove("off")}', 'kn=i=>{let e=U("#caption");if(!Ge.captions||!i){e.classList.add("off");betaCaption(e);return}e.innerHTML=i,e.classList.remove("off"),betaCaption(e)}');
  // Remove the old width/height animation altogether. One caption renderer owns layout.
  replace('let u=U("#caption"),d=!u.classList.contains("off")&&u.getBoundingClientRect();if(kn(`${Ev()}<span class="kara">${h}</span>`),d&&d.width&&u.animate){let f=u.getBoundingClientRect();(Math.abs(f.width-d.width)>2||Math.abs(f.height-d.height)>2)&&u.animate([{width:d.width+"px",height:d.height+"px"},{width:f.width+"px",height:f.height+"px"}],{duration:420,easing:"cubic-bezier(.22,1,.36,1)"})}', 'kn(`${Ev()}<span class="kara">${h}</span>`)');
  replace('(async()=>{await wC();let i=Be.get("loadingModel",null);','(async()=>{window.__betaBootStage="Reading saved characters";await wC();window.__betaBootStage="Loading selected character";let i=Be.get("loadingModel",null);');
  const shapes = Object.fromEntries(Object.keys(consonants).map(p=>['viseme_'+p,new RegExp('viseme_?'+p+'$','i')]));
  code = smart.install(code);
  window.__betaBootStage='Reading saved settings';
  const profile = await openBrainStore();
  window.__betaBootStage='Starting app';
  const url = URL.createObjectURL(new Blob(['export default function(localStorage,betaRecords,betaVoice,betaShapes,betaMotion,betaBody,betaStance,betaWelcome,betaContact,betaClaude,betaBrain,betaProfile,betaSmart,betaCaption){\n',code,'\n}'],{type:'text/javascript'}));
  try { (await import(url)).default(settings,records,Voice,shapes,motion,body,stance,welcome,contact,claude,brainSettings,profile,smart,updateRollingCaption); }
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
    const label=document.createElement('label');label.textContent='Gesture speed';
    const paceSelect=document.createElement('select');paceSelect.id='gesture-pace';
    for(const [value,title] of [['auto','Adaptive · follows speech'],['slow','Slow · relaxed'],['fast','Fast · expressive']])paceSelect.add(new Option(title,value));
    label.append(paceSelect);demo.closest('label').before(label);
    const version=document.querySelector('#app-version');if(version)version.textContent='Companion · V5.5.5 Gesture Harmony · Stable Captions';
    avatar.gesturePace=paceSelect.value=['auto','slow','fast'].includes(settings.getItem('gesturePace'))?settings.getItem('gesturePace'):'auto';
    paceSelect.onchange=()=>{avatar.gesturePace=paceSelect.value;try{settings.setItem('gesturePace',paceSelect.value);}catch{}};
    demo.add(new Option('Wide stance · 20–30 s','wide-stance'));
    for(const [id,title] of Object.entries(body.names))demo.add(new Option(title,id));
    glances.disabled=demo.disabled=!avatar.flow;
    demo.onchange=()=>{
      const kind=demo.value;demo.value='';
      if(!kind)return;
      avatar.studioHome();
      if(kind==='wide-stance')stance.preview(avatar);
      else body.preview(avatar,kind,avatar.gesturePace);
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
  window.__betaBootFailed=true;
  window.__betaBootReport?.();
});
