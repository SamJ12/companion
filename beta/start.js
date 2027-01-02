import * as smart from './smart-brain.js?v=61328';
import * as express from './expression.js?v=640';
import * as sceneStyle from './scene-style.js?v=650';
import * as brainSettings from './brain-settings.js?v=536';
import * as claude from './claude.js?v=536';
import { Voice as BaseVoice } from './voice.js?v=6724';
import { updateRollingCaption } from './captions.js?v=6712';
import * as welcome from './welcome.js?v=61328';
import {install as installWelcome} from './welcome-bridge.js?v=6630';
import * as contact from './contact.js?v=6501';
import * as stance from './stance.js?v=580';
import * as gestures from './gesture-bank.js?v=631';
import * as stanceFlow from './stance-flow.js?v=6724';
import * as body from './conversation.js?v=61013';
import * as motion from './performance.js?v=6450';
import './blow-kiss.js?v=61204';
import './kiss-sync.js?v=61204';
import './playful-no.js?v=6330';
import './hold-hands.js?v=6344';
import './hold-head.js?v=6344';
import './touch-soft.js?v=6634';
import './hold-sway.js?v=6349';
import { connect } from './keep.js?v=61205';
import './her-secret.js?v=6500';
import './browse.js?v=6708';
import './tips.js?v=6590';
import * as dev from './dev.js?v=6708';
import * as vault from './vault.js?v=6700';
import './daily.js?v=6650';
import './game-hub.js?v=6500';
import './together.js?v=6570';
import { consonants } from './articulation.js';
import { settings as smallStorage, records, openBrainStore } from './storage.js?v=535';
import { roomy } from './storage-room.js?v=61012';
let settings = smallStorage;
import { mount as redRoom } from './red-room.js?v=6708';
import { mount as firstPerson } from './scenes.js?v=6708';
import { create as danceFloor } from './dance-floor.js?v=6160';
import './tail.js?v=6708';   // V6.70.4: for everybody; its tools only in developer mode (dev.js)
import * as wardTags from './wardrobe-tags.js?v=6716';
import './top-pills.js?v=6150';
import './smart-circles.js?v=6104';
import './cloth-cover.js?v=6200';
import './classic-boost.js?v=6141';
import './hair-guard.js?v=6580';
import './smart-jiggle.js?v=6660';
import './hip-shape.js?v=62820';
import './workout.js?v=62820';
import './body-studio.js?v=6709';
import * as modelCheck from './model-check.js?v=6611';
import * as danceAhead from './dance-ahead.js?v=6660';
import * as noteCore from './note-core.js?v=6320';
import { songReady } from './song-ready.js?v=6320';
import * as songPress from './song-press.js?v=6320';
import * as partyLight from './party-light.js?v=6320';
import * as shotLater from './shot-later.js?v=6320';
import { again, askLess, install as smoothTaps } from './smooth-taps.js?v=6320';
window.__noteCore = noteCore; window.__songPress = songPress; window.__shotLater = shotLater; window.__songReady = songReady; window.__again = again; smoothTaps();
import './hero-keep.js?v=6633';
import './shape.js?v=6709';
import './profile.js?v=6660';
import './pool-host.js?v=6704';
import './smart-bubbles.js?v=6500';
import * as liveFace from './live-face.js?v=6581';
window.__betaWardrobe = (...a) => { queueMicrotask(() => window.__tail?.sync()); setTimeout(() => window.__bodyStudio?.named()); return wardTags.scan(...a); };   // V6.70.0: asked once for each character who arrives, so the tail hears of it too (tail.js)
window.__betaDanceFloor = danceFloor;

const Voice = motion.withReactions(BaseVoice);

// Pin the original build so unrelated production releases cannot change these integration points.
async function launch() {
  if (vault.waiting()) { connect(await roomy(smallStorage, records)); if (await vault.boot()) return; }   // V6.59.0: a recovery key was typed in: everything comes back first, then the page starts again
  await window.__boot?.gate;   // V6.63.0: only waits where the intro has to be drawn on the page itself (boot.js)
  window.__betaBootStage='Downloading app engine';
  const response = await fetch(new URL('./base.js?v=567', import.meta.url),{cache:'no-store'});
  if(!response.ok)throw Error('Engine download failed');
  const bytes = await response.arrayBuffer();
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
    b => b.toString(16).padStart(2,'0')).join('');
  if (hash !== 'f89e8504a6107a0e66f38229d27a6971c7e4061af8720b72663bc4fdea53024a') throw Error('Unexpected base build');
  window.__betaBootStage='Preparing app engine';
  let code = installWelcome(new TextDecoder().decode(bytes));
  const replace = (before,after) => {
    if (!code.includes(before)) throw Error('Incompatible beta build');
    code = code.replace(before,()=>after);
  };
  // V6.61.1 Any Provider (model-check.js): known companies by their real address, everything else is allowed and the model is asked once
  window.__modelCheck = modelCheck;
  replace('let e=i.provider;if(e==="openrouter")return!0;','return window.__modelCheck.allowed(i);let e=i.provider;');
  replace('U("#modenote").textContent=t}','(e==="adult"||e==="ultra")&&i&&(t+=window.__modelCheck.note({...cf(),model:U("#model").value.trim()},Be)),U("#modenote").textContent=t}');
  replace('Ge.mode=e.dataset.m,Be.set("prefs5",Ge),_f()','Ge.mode=e.dataset.m,Be.set("prefs5",Ge),_f(),t&&window.__modelCheck.check({...cf(),key:U("#key").value.trim(),model:U("#model").value.trim()},Be,ui,_f)');
  replace('dt=Be.get("brain",{provider:"demo",key:"",base:"",model:""})','dt=betaBrain.load(betaProfile)');
  // V6.8.0 Smart Jiggle: chest/glute physics runs after her pose is set, before the hair and cloth springs (smart-jiggle.js)
  // V6.14.1 Dance Ahead: a prepared dance is read back here instead of being worked out (dance-ahead.js)
  replace('this._helpers(n),this.sbAcc=Math.min','this._helpers(n);if(window.__danceAhead?.play(this,e))this.sbAcc=0;else{window.__softJig?.tick(this,e),window.__danceAhead?.live(this,e),this.sbAcc=Math.min');
  // V6.28.12 Hip Shape and the test moves (hip-shape.js, workout.js): right after her pose is set.
  // Characters without a single hair, chest or cloth bone used to skip this step completely: no body physics, and the studio's cameras stood still
  replace('this._helpers(n);if(window.__danceAhead?.play(this,e))','this._helpers(n);window.__hipShape?.tick(this);window.__bodyStudio?.tick(this,e);window.__freeCam?.tick(this,e);if(window.__danceAhead?.play(this,e))');
  replace('else n.update(e),this._helpers(n);','else n.update(e),this._helpers(n),window.__hipShape?.tick(this),window.__bodyStudio?.tick(this,e),window.__freeCam?.tick(this,e),window.__danceAhead?.play(this,e)||(window.__softJig?.tick(this,e),window.__danceAhead?.live(this,e));window.__workout?.tick(this,e);');
  replace('performing?"dancing":null','performing?/^move_/.test(this.performing)?"training":"dancing":null');
  // V6.13.8: the classic chest and butt springs swing twice as far (classic-boost.js)
  replace('m.update(b),this.sbAcc-=b}else','m.update(b),this.sbAcc-=b;window.__classicBoost?.(this,e)}}else');
  // V6.58.0 Hair Guard: while she loads, long hair learns where her back is (hair-guard.js)
  replace('a.springBoneManager?.reset();for(let d=0;d<90;d++)a.update(1/60)','window.__hairGuard?.(a),a.springBoneManager?.reset();for(let d=0;d<90;d++)a.update(1/60)');
  // V6.8.2: the Firm/Soft knob stays inside the panel at both ends, so the finger maps to the same inset track
  replace('(h.clientX-d.left)/d.width))*100)/100;Be.set("jiggle_"','(h.clientX-d.left-14)/(d.width-28)))*100)/100;Be.set("jiggle_"');
  // V6.8.9: her profile picture is kept in the beta's database (hero-keep.js), so the last full-quality one always
  // shows instead of the small Cast thumbnail; and the day's picture can be made in the background.
  replace('function tC(i){let e="hero5_"+i','window.__heroShot=i=>tC(i);function tC(i){let e="hero5_"+i');
  // V6.18.0 Cover Story: the relationship page is drawn by profile.js from the engine's own data. If it can't, the engine's page comes as before.
  replace('function q2(){let i=Le.rel,e=Le.progress', 'window.__shotTarget=Zi;window.__modelFile=async()=>{let t=vi().find(s=>s.id===Zr),u=t&&await j2(t);return u==="default"?(a2||(a2=await AR())):u};window.__profileData=()=>{let P=co(),adult=Yn(),c=Ct(_e),p=n4()[0];return{id:_e,loaded:Zr,switching:Rr,name:bt.name,color:Qr(_e),titles:c.titles||rf,thumb:Mh(c),bond:Le,levels:Ui.length,energy:Math.round((we.energy??1)*100),feeling:Rv(Le.rel,bt.name),paths:P,PATHS:so,gates:Oc,ways:P.open(adult),quest:P.quest(Le.stage,adult),life:un.s,diary:p&&{text:p.text||p.title,when:e4(p.date)},ids:Zv().map(x=>x.id),pic:k=>Be.get(k,null),tr:Ni,person:{name:bt.name,persona:bt.persona,style:bt.style},lang:fl(Wn()),recent:on.slice(-6),lastTalk:Be.get("lastTalk_"+_e,0),ask:dt.provider==="demo"?null:(sys,msg,n)=>ui(dt,sys,[{role:"user",content:msg}],n),peek:i=>{let c=Ct(i),x=(Be.get(i==="shibu"?"rel":i+"_rel",null)||{}).xp||0,l=1;Ui.forEach((t,n)=>{x>=t&&(l=n+1)});l=Math.min(l,Ui.length);return{id:i,name:c.name,color:Qr(i),level:l,title:(c.titles||rf)[Math.max(1,Math.min(10,Math.round(1+(l-1)*9/18)))-1]||"",thumb:Mh(c)}}}};function q2(){if(window.__profile?.show())return;let i=Le.rel,e=Le.progress');
  // A character you just made is the one on stage: the app went on thinking it was the one before, and leaving the profile showed the wrong model
  replace('function Cs(){y4(),queueMicrotask(g4);', 'function Cs(){y4();');   // V6.51.4: no more "+ Add Panam / Eve" under the characters, Browse does that now
  // V6.53.0 Tips: the mood pill is the light bulb now. The engine goes on building, sizing and opening it; tips.js only gives it its words, and gets the mood's own words for the Tips page
  replace('mn.style.setProperty("--mq",s?"#c9d2e3":t.color);let u=`', 'window.__tips?.mood({l,c,h,color:s?"#8f9bb3":t.color,icon:zR[e.done?"done":s?"unknown":e.need]});mn.style.setProperty("--mq",window.__tips?.bulb()?"#ffb91f":s?"#c9d2e3":t.color);let u=window.__tips?.html()||`');
  replace('d=e.need+e.done+e.revealed+e.diff;', 'd=window.__tips?.key()||e.need+e.done+e.revealed+e.diff;');
  // V6.51.0 Browse: the one door between the engine's characters and browse.js, and the choice at the end of "New character"
  replace('window.__perform=i=>Fn(i);', 'window.__perform=i=>Fn(i);window.__castDoor={now:()=>_e,loaded:()=>Zr,has:i=>vi().some(c=>c.id===i),all:()=>vi().filter(c=>c.model==="private"&&Cr[c.id]).map(c=>({id:c.id,name:Ct(c.id).name,thumb:Mh(c)})),one:i=>Ct(i),get:(k,d)=>Be.get(k,d),set:(k,v)=>Be.set(k,v),voice:()=>Af(De.cfg),voiceKey:e=>!!String(De.cfg[e+"Key"]||"").trim(),revoice:()=>D4(_e),file:i=>Mf(i),pieces:()=>Un?.length||0,go:i=>ra(i,{quiet:!0}),veil:(i,on)=>{let n=U("#charveil");if(on){U("#charveil b").textContent=Ct(i).name;n.style.setProperty("--vc",Qr(i))}n.classList.toggle("on",on)},greet:()=>Eh(),pill:()=>ta(),ring:()=>oa(),steps:()=>({id:_e,tier:Le.rel.paths?.tier,P:so,adult:Yn()}),color:i=>Qr(i),redraw:()=>Cs(),say:t=>Tt(t),sheet:i=>Rn(i),add:async(i,name,file,blob)=>{await Sn("readwrite",n=>n.put({name:file,blob,at:Date.now()},"m:"+i));Ss.push({id:i,name});Be.set("imports",Ss);Cr[i]=!0;Cs()},arrived:i=>{Cr[i]=!0;Cs()}};');
  replace('She opens up as your bond grows, never all at once.</p></div>`}}', 'She opens up as your bond grows, never all at once.</p></div>`+(window.__browse?.choice()||"")}}');
  // V6.63.3 First Picture (hero-keep.js): whoever comes on stage without a picture of her own gets it right there, still covered by the loading.
  // Only then she is uncovered and says hello. Four ways in: new character, Cast and Browse and the start of the app (ra), leaving her page (nC)
  replace('Tt("Created! Say hi."),Eh()', 'window.__browse?.created(i)||window.__firstPicture(i).then(()=>{Tt("Created! Say hi.");Eh()})');
  replace('let r=await wf(n,e?null:Ct(i).name);return Rr=!1', 'window.__firstPicture.cover(i);let r=await wf(n,e?null:Ct(i).name);r||window.__firstPicture.uncover();return Rr=!1');
  replace('(Zr=i,Ef(i),_4(i),!0)', '(Zr=i,Ef(i),await window.__firstPicture(i),_4(i),!0)');
  replace('r&&(Zr=i,Ef(i),Eh())', 'r&&(Zr=i,Ef(i),await window.__firstPicture(i),Eh())');
  // a model with one broken texture still gets its picture
  replace('if(!this.vrm||!this.texOK)return null;let o=this.vrm.humanoid,a=[]', 'if(!this.vrm||this.ctxLost||!this.texOK&&!(this.texFail>0))return null;let o=this.vrm.humanoid,a=[]');
  replace('Fe.saved=!0,Fe=null,Ef(i),Rn("home")', 'Fe.saved=!0,Fe=null,Zr=i,Ef(i),Rn("home")');
  // ...and how her pictures are framed and finished can be set for one shot (avatar.shotFrame)
  replace('b=p.y+.3*y,x=v.y-.02*y', 'b=p.y+(this.shotFrame?.top??.3)*y,x=v.y-(this.shotFrame?.low??.02)*y');
  replace('of[[0,0,t*.14,0],[t,0,t*.86,0],[0,0,0,n*.1],[0,n,0,n*.9]])', 'of this.shotFrame?.edges(t,n)||[[0,0,t*.14,0],[t,0,t*.86,0],[0,0,0,n*.1],[0,n,0,n*.9]])');
  // V6.22.2: her photographer (cover-shot.js) brings an angle of its own, the face's muscles, and reads how her surface is turned
  replace('m.lookAt(S);let R=this.gaze.position.clone();this.gaze.position.copy(m.position)','m.lookAt(S);this.shotFrame?.camera?.(m);let R=this.gaze.position.clone();this.gaze.position.copy(this.shotFrame?.eyes||m.position)');
  // V6.23.0: her photographer takes the picture off the graphics chip herself, without making the page wait (shotFrame.late)
  replace('let Re=new Uint8Array(j*ie*4);z.readRenderTargetPixels(ge,0,0,j,ie,Re),ge.dispose();','let late=this.shotFrame?.late,Re=late?null:new Uint8Array(j*ie*4);late||(z.readRenderTargetPixels(ge,0,0,j,ie,Re),ge.dispose());');
  replace('u&&d.forEach((ue,ke)=>u.setValue(ue,f[ke])),this.vrm.update(0);let oe=','u&&d.forEach((ue,ke)=>u.setValue(ue,f[ke])),this.vrm.update(0);if(late)return ge;let oe=');
  replace('z.render(this.scene,m),z.setRenderTarget(null)','(this.shotFrame?.around||(f=>f()))(()=>z.render(this.scene,m)),this.shotFrame?.light?.(z,this.scene,m,li,Zi),z.setRenderTarget(null)');
  replace('ne.globalAlpha=.55', 'ne.globalAlpha=this.shotFrame?.finish?0:.55');
  replace('return ne.globalCompositeOperation="source-over",se.toDataURL("image/webp",.92)', 'return ne.globalCompositeOperation="source-over",(this.shotFrame?.finish?.(se)||se).toDataURL("image/webp",.92)');
  replace('for(let o of[Ml,"thumb4_","thumb3_","thumb2_","hero5_","hero4_","hero3_"])', 'for(let o of(window.__profile?.forget(e),[Ml,"thumb4_","thumb3_","thumb2_","hero5_","hero4_","hero3_"]))');
  // V6.8.8.9: every line she says outside a game becomes part of the conversation, so when you answer an opener,
  // a hello, or anything she said on her own, she knows what you're answering. (Lines already saved, like her
  // replies and welcomes, are recognised and not added twice; voice samples in Settings are left out.)
  replace('async function Fn(i,betaValid,betaPrepared=false){if(_l()&&!xl||','async function Fn(i,betaValid,betaPrepared=false){try{if(!xl&&typeof i=="string"&&!/Do you like this voice|This is how I sound|How do I sound/i.test(i)){let k=a=>String(a||"").replace(/\\[[^\\]]*\\]/g," ").replace(/\\s+/g," ").trim().toLowerCase(),c=k(i);c&&!on.slice(-6).some(m=>m.role==="assistant"&&k(typeof m.content=="string"?m.content:m.content?.text).includes(c))&&(on.push({role:"assistant",content:i}),Le.saveHistory(on))}}catch{}if(_l()&&!xl||');
  // V6.8.5: when the phone's storage is full, writes failed silently and every setting snapped back. Settings now
  // take effect in memory first (as text, so nobody shares an object by accident); saving is best effort.
  replace('Be={get(i,e){try{let t=localStorage.getItem("cmp_"+i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem("cmp_"+i,JSON.stringify(e))}catch{}}}','Be={get(i,e){try{let m=window.__betaMem,t=m&&m.has(i)?m.get(i):localStorage.getItem("cmp_"+i);return t?JSON.parse(t):e}catch{return e}},set(i,e){let s=JSON.stringify(e);(window.__betaMem||(window.__betaMem=new Map)).set(i,s);window.__saves=(window.__saves||0)+1;try{localStorage.setItem("cmp_"+i,s)}catch{}if(/^jig/.test(i))window.__softJig?.save?.();if(/^hero5_/.test(i))window.__heroKeep?.(i,s)}}');
  // V6.8.3: testing: the Jiggle physics panel always opens, for every character (no lock)
  replace('n.classList.toggle("none",!t)','n.classList.toggle("none",!1)');
  replace('t.addEventListener("click",()=>{if(e.classList.contains("none"))return;let h=!e.classList.contains("open")','t.addEventListener("click",()=>{let h=!e.classList.contains("open")');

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
  replace("if(!r?.over)return;n.root.classList.remove(\"on\")","if(r!==finishedRound||!r?.over)return;n.root.classList.remove(\"on\")");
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
  replace("kill(){try{this.out.disconnect()}catch{}}_env(","kill(){if(this._danceDead)return;this._danceDead=true;window.__songPress.kill(this);for(const group of this._danceGroups)this._danceDispose(group,true);for(const node of this._danceBus){try{node.disconnect()}catch{}}this._danceBus.length=0;this.noise=null}_danceDispose(group,stop=false){if(group.disposed)return;group.disposed=true;this._danceGroups.delete(group);for(const node of group.nodes){if(stop&&typeof node.stop===\"function\"){try{node.stop()}catch{}}try{node.disconnect()}catch{}}group.nodes.length=0}_danceNode(node){const group=this._danceEvent;if(group){group.nodes.push(node);if(typeof node.stop===\"function\"){group.live++;node.addEventListener(\"ended\",()=>{if(--group.live===0)this._danceDispose(group)},{once:true})}}return node}_env(");
  // V6.32.0: the built-in songs are played from a record (song-press.js); a miss and a hit turn its melody as well
  replace("missLine(e){let t=this.line.gain;","missLine(e){window.__songPress.miss(this,e);let t=this.line.gain;");
  replace("hitLine(e){let t=this.line.gain;","hitLine(e){if(!window.__songPress.hit(this,e))return;let t=this.line.gain;");
  replace('n.root.classList.add("on");let B=r;','n.root.classList.add("on"),window.__songPress.ahead(V,C,q);let B=r;');
  replace("r.synth.fadeIn(r.t0),r.sched=","r.synth.fadeIn(r.t0),window.__songPress.play(r.synth,r,q),r.sched=");
  // V6.32.0: the bar of the song moves in steps as fine as the screen, not finer
  replace('n.wave.children[C]?.style.setProperty("--f",(V*q-C).toFixed(2));return','const wf=(Math.floor((V*q-C)*12)/12).toFixed(2);wf!==r.waveF&&(r.waveF=wf,n.wave.children[C]?.style.setProperty("--f",wf));return');
  replace("let a=this.ctx.createOscillator();return a.type=e","let a=this._danceNode(this.ctx.createOscillator());return a.type=e");
  replace("let r=this.ctx.createBufferSource();return r.buffer=this.noise","let r=this._danceNode(this.ctx.createBufferSource());return r.buffer=this.noise");
  replace("play(e,t){let n=this.ctx,r=e.k,s=e.v??1;","play(e,t){if(this._danceDead||window.__songPress.skip(this,e))return;const group={nodes:[],live:0,disposed:false};this._danceGroups.add(group);this._danceEvent=group;try{this._dancePlay(e,t)}catch(err){this._danceDispose(group,true);throw err}finally{this._danceEvent=null;if(!group.live)this._danceDispose(group)}}_dancePlay(e,t){let n=this.ctx,r=e.k,s=e.v??1;");
  replace("function k(){if(!n?.pick.classList.contains(\"on\")){x.raf=0;return}x.raf=requestAnimationFrame(k);let V=performance.now()","function k(){if(!n?.pick.classList.contains(\"on\")){x.raf=0;return}x.raf=requestAnimationFrame(k);const previous=x.pos;let V=performance.now()");
  replace("x.pos=x.target,x.vel=0)}R()}function M(V,q)","x.pos=x.target,x.vel=0)}if(x.pos!==previous||x.drag||x._drawn!==x.pos){R();x._drawn=x.pos}}function M(V,q)");
  replace("let ln=[];for(let Ce=Math.max(0,L-6)","let ln=r._visibleNotes||(r._visibleNotes=[]);ln.length=0;for(let Ce=Math.max(0,L-6)");
  replace("ut=(Ut,Mn)=>{let Gt=[],lt=[];for(let wn=0;wn<=it;wn++){let Ht=me*wn/it,Nn=ge(Ht),hr=ve(Ce,Nn.s),Jn=It*.38*Nn.s*Ut,ur=Math.pow(Math.min(1,(me-Ht)/.1),.6),vn=Math.min(1,Ht/.03+.4),wi=Math.sin(Ht*Ze-pt*Xe*2+Mn)*Ue*Nn.s,kr=Math.sin(Ht*Ze*.6-pt*Xe*1.3+Mn*1.7)*Ue*.45*Nn.s;Gt.push([hr-(Jn+kr)*ur*vn+wi,Nn.y]),lt.push([hr+(Jn+kr)*ur*vn+wi,Nn.y])}C.beginPath(),Gt.forEach(([wn,Ht],Nn)=>Nn?C.lineTo(wn,Ht):C.moveTo(wn,Ht));for(let wn=lt.length-1;wn>=0;wn--)C.lineTo(lt[wn][0],lt[wn][1]);C.closePath()}","scratch=r._holdGeometry||(r._holdGeometry=new Float64Array(45*9)),ut=(Ut,Mn)=>{C.beginPath();for(let wn=0;wn<=it;wn++){const idx=wn*9;if(Mn===0){let Ht=me*wn/it,Nn=ge(Ht);scratch[idx]=Ht;scratch[idx+1]=Nn.s;scratch[idx+2]=Nn.y;scratch[idx+3]=ve(Ce,Nn.s);scratch[idx+4]=Math.pow(Math.min(1,(me-Ht)/.1),.6);scratch[idx+5]=Math.min(1,Ht/.03+.4)}const Ht=scratch[idx],ss=scratch[idx+1],y=scratch[idx+2],hr=scratch[idx+3],Jn=It*.38*ss*Ut,ur=scratch[idx+4],vn=scratch[idx+5],wi=Math.sin(Ht*Ze-pt*Xe*2+Mn)*Ue*ss,kr=Math.sin(Ht*Ze*.6-pt*Xe*1.3+Mn*1.7)*Ue*.45*ss,left=hr-(Jn+kr)*ur*vn+wi;scratch[idx+6]=hr+(Jn+kr)*ur*vn+wi;wn?C.lineTo(left,y):C.moveTo(left,y)}for(let wn=it;wn>=0;wn--)C.lineTo(scratch[wn*9+6],scratch[wn*9+2]);C.closePath()}");
  replace("let q=new D,C=new D,re=new D,B=new D,G={leaving:0,w:0,init:!1,punch:0}","let q=new D,C=new D,re=new D,B=new D,crewQuat=new Ne,crewForward=new D,crewTarget=new D,crewPos=new D,crewGlideP=new D,crewGlideL=new D,crewLook=new D,crewFever=[[\"orbit\",2],[\"low\",2],[\"backR\",2],[\"orbitR\",2],[\"lowL\",2],[\"backL\",2]],G={leaving:0,w:0,init:!1,punch:0}");
  replace("getWorldQuaternion(new Ne),gt=xt?new D(0,0,1).applyQuaternion(xt):null","getWorldQuaternion(crewQuat),gt=xt?crewForward.set(0,0,1).applyQuaternion(xt):null");
  replace("ut=r.fever?[[\"orbit\",2],[\"low\",2],[\"orbitR\",2],[\"lowL\",2]]:V6[Nt.n]","ut=r.fever?crewFever:V6[Nt.n]");
  // V6.7.4 Back Shots: five new dance cameras behind her, woven between the existing ones (every existing shot is unchanged).
  // Behind = yaw around 180 deg from where she faces; she keeps turning, the camera follows her as before.
  // Never a glide into or out of a back shot from the front (a glide moves in a straight line and would pass through her): cuts only.
  // No camera below her hips from behind (pitch stays positive).
  replace('face:{yaw:[10,4],pitch:[2,2],dist:[.3,.27],look:[.93,.93],fov:30,head:!0}}',
    'face:{yaw:[10,4],pitch:[2,2],dist:[.3,.27],look:[.93,.93],fov:30,head:!0},'+
    'back:{yaw:[174,186],pitch:[8,6],dist:[.95,.88],look:[.5,.52],fov:28},'+
    'backR:{yaw:[-148,-160],pitch:[5,6],dist:[.72,.67],look:[.66,.68],fov:29},'+
    'backL:{yaw:[150,162],pitch:[4,5],dist:[.74,.69],look:[.62,.64],fov:30},'+
    'backOrbit:{yaw:[196,118],pitch:[6,8],dist:[.86,.84],look:[.54,.55],fov:29},'+
    'craneBack:{yaw:[204,176],pitch:[30,17],dist:[1.06,.94],look:[.45,.52],fov:28}}');
  replace('V6={intro:[["crane",4,!1]],verse:[["mid",2],["low",2],["orbit",4],["midR",2],["lowL",2]],build:[["wide",2],["face",2,!0]],chorus:[["low",2],["orbitR",2],["mid",2],["crane",2],["lowL",2],["orbit",2],["midR",2],["wide",2]],break:[["face",2],["orbit",2,!0]],outro:[["wide",2],["crane",2,!0]]}',
    'V6={intro:[["crane",4,!1]],verse:[["mid",2],["low",2],["orbit",4],["back",2],["midR",2],["lowL",2]],build:[["wide",2],["face",2,!0]],chorus:[["low",2],["orbitR",2],["mid",2],["backR",2],["crane",2],["lowL",2],["orbit",2],["backL",2],["midR",2],["wide",2]],break:[["face",2],["backOrbit",2],["orbit",2,!0]],outro:[["craneBack",2],["wide",2],["crane",2,!0]]}');
  replace("pt=nt.head?new D(B.x,B.y-.04,B.z):new D(re.x*.7,Mt,re.z*.5)","pt=nt.head?crewTarget.set(B.x,B.y-.04,B.z):crewTarget.set(re.x*.7,Mt,re.z*.5)");
  replace("te=new D(Math.sin(dn)*Math.cos(Ce),Math.sin(Ce),Math.cos(dn)*Math.cos(Ce)).multiplyScalar(It).add(pt)","te=crewPos.set(Math.sin(dn)*Math.cos(Ce),Math.sin(Ce),Math.cos(dn)*Math.cos(Ce)).multiplyScalar(It).add(pt)");
  replace("fe=G.from.p.clone().lerp(te,it),me=G.from.l.clone().lerp(pt,it)","fe=crewGlideP.copy(G.from.p).lerp(te,it),me=crewGlideL.copy(G.from.l).lerp(pt,it)");
  replace("G.cur={p:fe.clone(),l:me.clone(),f:ae},G.w=","G.cur||(G.cur={p:new D,l:new D,f:0}),G.cur.p.copy(fe),G.cur.l.copy(me),G.cur.f=ae,G.w=");
  replace("let Ze=t.camLook.clone().lerp(me,Ue)","let Ze=crewLook.copy(t.camLook).lerp(me,Ue)");
  replace("Promise.race([Promise.all(ct),new Promise(nt=>setTimeout(nt,450))]).then(()=>{try{Me(Ee,He)","Promise.race([Promise.all(ct),new Promise(nt=>setTimeout(nt,450))]).then(()=>{if(r!==finishedRound)return;try{Me(Ee,He)");
  replace("if(r!==finishedRound||!r?.over)return;n.root.classList.remove(\"on\")","if(r!==finishedRound||!r?.over)return;n.cv.width=n.cv.height=1;n.root.classList.remove(\"on\")");
  // V6.15.0 The notes on a core of their own (note-core.js). st() stays as the engine's own way for phones that can't
  replace('r.L={W:C,H:re,dpr:q,hw:$,hitY:J,farY:he,cx:C/2,SF:.33}}','r.L={W:C,H:re,dpr:q,hw:$,hitY:J,farY:he,cx:C/2,SF:.33};r.core=__noteCore.layout(r,V,{sprites:z,tr:Ni,font:$6,now:Re,lanes:je})}');
  replace('function st(V){let q=r.L,','function st(V){if(r.core&&__noteCore.sync(r))return;let q=r.L,');
  replace('r.paused=V;let q=i.voice.ctx','r.paused=V,__noteCore.pause(V);let q=i.voice.ctx');
  // V6.25.0 The combo and the score are painted there too (note-paint.js). While they are, the page only keeps them in mind
  replace('function pe(V){let q=d(V);','function pe(V){if(__noteCore.still(r,V,O))return;let q=d(V);');
  replace('let q=n.cb,C=r.combo,re=n.cbn;if(V){','if(__noteCore.combo(r,V)){V?r.lastCombo=0:r.lastCombo=r.combo;return}let q=n.cb,C=r.combo,re=n.cbn;if(V){');
  replace('r.tension=Math.max(0,(r.tension||0)-(r.dt||.016)*.55),n.aura','__noteCore.board(r)||(r.tension=Math.max(0,(r.tension||0)-(r.dt||.016)*.55),n.aura');
  replace('n.aura.style.setProperty("--s",(.75+.55*r.tension).toFixed(3));{let G=r.combo>=3?','n.aura.style.setProperty("--s",(.75+.55*r.tension).toFixed(3)));if(!__noteCore.board(r)){let G=r.combo>=3?');
  replace('q[C].style.setProperty("--f",re.toFixed(2))','re.toFixed(2)!==q[C].__f&&q[C].style.setProperty("--f",q[C].__f=re.toFixed(2))');
  // V6.15.0 A tap no longer makes the phone lay out the whole page, up to six times (smooth-taps.js): the same animations, started another way
  replace('n.gain.classList.remove("go"),n.gain.offsetWidth,n.gain.classList.add("go")','__again(n.gain,"go")');
  replace('n.mx.classList.remove("pop"),n.mx.offsetWidth,n.mx.classList.add("pop")','__again(n.mx,"pop")');
  replace('G.e.classList.remove("roll"),G.e.offsetWidth,G.e.classList.add("roll")','__again(G.e,"roll")');
  replace('q.classList.remove("enter"),q.offsetWidth,q.classList.add("enter")','__again(q,"enter")');
  replace('re.classList.remove("hit"),re.offsetWidth,re.classList.add("hit")','__again(re,"hit")');
  replace('n.powI.classList.remove("hit"),n.powB.classList.remove("hit"),n.powI.offsetWidth,n.powI.classList.add("hit"),n.powB.classList.add("hit")','__again(n.powI,"hit"),__again(n.powB,"hit")');
  replace('q.classList.remove("jolt"),q.offsetWidth,q.classList.add("jolt")','__again(q,"jolt")');
  replace('n.count.offsetWidth,n.count.classList.add("on")','__again(n.count,"on")');
  replace('a=o.clientWidth||innerWidth,l=o.clientHeight||innerHeight','a=__size(o)[0],l=__size(o)[1]');
  // V6.25.0 Before the song starts everything it needs is ready: nothing is loaded or drawn for the first time in the middle of it (song-ready.js)
  replace('r===B){if(V.user)','r===B&&await __songReady(r,t),r===B){if(V.user)');
  replace("r.paused&&(i.voice.ctx?.resume?.(),t.paused=!1),r=null,n.root.classList.remove(\"on\")","r.paused&&(i.voice.ctx?.resume?.(),t.paused=!1),r.photo&&(r.photo.width=r.photo.height=1),n.cv.width=n.cv.height=1,__noteCore.release(),window.__songPress.done(),window.__shotLater.drop(),r=null,n.root.classList.remove(\"on\")");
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
  replace('window.__av=we;', 'window.__av=we;we.kit={Mesh:nn,Plane:Gi,Shader:li,Geo:Dt,Attr:Et,Points:Vs,Std:Ur,Tex:Ei,Env:Ya,Scene:tc};we.studioId=()=>_e;we.studioHome=()=>Rn("home");we.studioLoading=()=>Rr;');
  replace('var m2="1797109190"','var m2="beta-1"');
  // V6.12.4: Sam's own blown kiss (blow-kiss.js): the clip, her hands fitted to her face, and the pucker on its own moment
  replace('.map(r=>"anims/"+r+".json")', '.map(r=>r==="gesture_blow_kiss"?"beta/gestures/blow-kiss.json":r==="gesture_no"?"beta/gestures/no.json":"anims/"+r+".json")');
  // V6.33.0 Playful No (playful-no.js): tapped too often, she kicks; who knows you well (level 8 and up) only wags her finger
  replace('"test_kiss_cam","test_kick_cam"].map(', '"test_kiss_cam","test_kick_cam","gesture_no"].map(');
  replace('gesture_blow_kiss:"blowing a kiss"', 'gesture_blow_kiss:"blowing a kiss",gesture_no:"saying no"');
  replace('Qo("anger").v=0,Le.persist(),lh="anger",ar.n=0;', 'Qo("anger").v=0,Le.persist(),ar.n=0;if(s==="close"&&window.__playfulNo)return window.__playfulNo(Fn);lh="anger";');
  replace('function ZR(i){if(_l()||', 'function ZR(i){if(window.__playfulNoOn||_l()||');
  replace('this.updateBaseIdle(),this.idleClip&&this.play(this.idleClip,0)', 'window.__blowKiss?.fit(this),this.updateBaseIdle(),this.idleClip&&this.play(this.idleClip,0)');
  replace('I=T(.18,.32,M)*(1-T(.5,.62,M)),F=T(.55,.7,M)*(1-T(.85,1,M))', 'I=T(.03,.13,M)*(1-T(.24,.34,M)),F=T(.32,.44,M)*(1-T(.85,1,M))');
  // V6.32.5: in the two big kisses her eyes close while the camera is on its way, not when it is already at her face. Where it goes dark
  // (closeCam) the camera sets off a second before her movement; where she takes the camera, her hands have it from about .6 s. They open as before.
  replace('K=M?I(1.8,2.6,T)*(1-I(3.35,3.7,T)):0', 'K=M?(this.closeCam?I(.2,.85,T):I(.5,1.1,T))*(1-I(3.35,3.7,T)):0');
  // V6.32.6: the kiss where it goes dark has her "Mwah" too, the moment it is black (.94: a sound takes a few hundredths to come out).
  // It is loaded when the kiss begins, so nothing has to wait; without one in her voice it is the soft smack, as in the other kiss.
  replace('r||GC()', 'GC()');
  replace('i>.97?p2=!0:p2&&i<.85', 'i<.1?we.betaMwah=!1:i>.94&&!we.betaMwah&&aa==="kiss close"&&(we.betaMwah=!0,pf?De.playNow(pf):De.smack()),i>.97?p2=!0:p2&&i<.85');
  // V6.6 In Sync: the kiss sound comes from the animation's own clock, and big moments never cut each other off.
  replace('De=new Nd(we);','De=new Nd(we);window.__voice=De;');
  replace('var Ms=null;function Bv(){','window.__reply=Fn;window.__levelUp=O2;var Ms=null;function Bv(){');
  // a kiss in a reply: the voice starts when her hand reaches her lips (she holds the pucker if the audio is late);
  // the reply no longer waits 75% of the kiss before even asking for the voice
  replace('De.gate=new Promise(v=>setTimeout(v,p*.42*1e3)),$n(Yn()?"hearts":"sparkles",{force:!0,delay:p*.5*1e3})',
    'De.gate=window.__kiss.moment(),window.__kiss.hold(/^\\W*m+[wu]+a+h/i.test(t[0]?.text||"")),window.__kiss.onMoment(()=>$n(Yn()?"hearts":"sparkles",{force:!0}),.15)');
  replace('if(f?.clip==="gesture_blow_kiss"&&n&&(await new Promise(p=>setTimeout(p,Math.min(3200,(we.clips[f.clip].duration||3)*750))),e!==Cn))return',
    'if(f?.clip==="gesture_blow_kiss"&&n&&e!==Cn)return');
  // a reply waits for a level-up celebration to finish instead of cutting it off
  replace('async function Fn(i,betaValid,betaPrepared=false){','async function Fn(i,betaValid,betaPrepared=false){for(let k=0;k<80&&window.__kiss?.busy;k++)await new Promise(d=>setTimeout(d,250));');
  // level up: the celebration waits for a calm moment (her sentence, a reply, a mini game, a stage moment), then:
  // her level lines while she dances, and "Mwah" exactly on the kiss that ends the dance
  replace('De.stop();let r=++Cn,[s,o,a]=kv(i),l=Object.keys(Zo).filter(d=>we.clips?.[d]&&d!==Xr),c=we.clips?.northern_soul_spin?"northern_soul_spin":l[Math.floor(Math.random()*l.length)];we.setEmotion("happy",1),Yi("happy"),c&&(Xr=c,we.perform(c,1,"gesture_blow_kiss"));let h=c?we.clips[c].duration||4:0,u=we.clips.gesture_blow_kiss?.duration||3;$n("sparkles",{force:!0,delay:2600}),c&&setTimeout(()=>{r===Cn&&($n(Yn()?"hearts":"sparkles",{force:!0}),vl(a),De.speak(a).then(()=>{r===Cn&&kn("")}))},(h+u*.42)*1e3),setTimeout(()=>{r===Cn&&(we.setEmotion("neutral"),Yi("neutral")),Lv()},(h+u)*1e3+500),await new Promise(d=>setTimeout(d,500)),r===Cn&&(vl(s),await De.speak(s),r===Cn&&(vl(o),await De.speak(o),r===Cn&&kn("")))}',
    'for(let k=0;k<100&&(Tn||v2!==-1&&v2===Cn||_l()||aa||Tl.on||Date.now()-(window.__betaLeaveAt||0)<2600||we.performing||we.talking>.05);k++)await new Promise(d=>setTimeout(d,250));window.__kiss.busy=!0;try{De.stop();let nk=Date.now()-(window.__betaKissAt||0)<9e4,r=++Cn,[s,o,a]=kv(i),l=Object.keys(Zo).filter(d=>we.clips?.[d]&&d!==Xr),c=we.clips?.northern_soul_spin?"northern_soul_spin":l[Math.floor(Math.random()*l.length)];we.setEmotion("happy",1),Yi("happy"),nk&&(a="Best dance partner ever.");c&&(Xr=c,we.perform(c,1,nk?null:"gesture_blow_kiss"));let h=c?we.clips[c].duration||4:0,u=nk?0:we.clips.gesture_blow_kiss?.duration||3;$n("sparkles",{force:!0,delay:2600}),setTimeout(()=>{r===Cn&&(we.setEmotion("neutral"),Yi("neutral")),Lv()},(h+u)*1e3+2500),await new Promise(d=>setTimeout(d,500));if(r!==Cn)return;vl(s),await De.speak(s);if(r!==Cn)return;vl(o),await De.speak(o);if(r!==Cn)return;if(c&&nk){vl(a);await De.speak(a)}else if(c){let g=window.__kiss.moment();window.__kiss.onMoment(()=>{r===Cn&&($n(Yn()?"hearts":"sparkles",{force:!0}),vl(a))});window.__kiss.hold(!0);De.gate=g;await De.speak(a)}r===Cn&&kn("")}finally{window.__kiss.busy=!1}}');
  // V6.7.1 Game Hub: posed cut-outs of the current character for the hub cards (any model), and today's challenge for its card.
  replace('}posedShot(e,t=720,n=900,r={happy:.7},s="#ffffff"){', '}hubShot(name,at,w=360,h=560){if(!this.vrm||!this.texOK||this.ctxLost)return null;let clip=this.clips&&this.clips[name];if(!clip)return null;let root=this.vrm.scene,hum=this.vrm.humanoid,saved=[];for(let tr of clip.tracks){let k=tr.name.lastIndexOf("."),node=root.getObjectByName(tr.name.slice(0,k)),prop=tr.name.slice(k+1);if(!node||!node[prop]||!node[prop].fromArray)continue;saved.push([node,prop,node[prop].clone()]);node[prop].fromArray(tr.createInterpolant().evaluate(Math.min(at,clip.duration)))}let em=this.vrm.expressionManager,names=em?em.expressions.map(x=>x.expressionName):[],prev=names.map(x=>em.getValue(x));if(em){names.forEach(x=>em.setValue(x,0));names.includes("happy")&&em.setValue("happy",.45)}hum.update();root.updateMatrixWorld(!0);let P=n=>{let b=hum.getNormalizedBoneNode(n);return b?b.getWorldPosition(new D):null},head=P("head"),hips=P("hips")||head;if(!head){for(let[a,b,c]of saved)a[b].copy(c);return null}let unit=Math.max(.2,(head.y-hips.y)/.62),top=head.y+.22*unit;for(let n of["leftHand","rightHand"]){let q=P(n);q&&(top=Math.max(top,q.y+.14*unit))}let bottom=hips.y-.8*unit,mid=(top+bottom)/2,half=(top-bottom)/2+.08*unit,fov=24,t=Math.tan(fov*Math.PI/360),dist=half/t,halfW=.3*unit;for(let n of["leftHand","rightHand","leftLowerArm","rightLowerArm","leftUpperArm","rightUpperArm"]){let q=P(n);q&&(halfW=Math.max(halfW,Math.abs(q.x-hips.x)+.12*unit))}dist=Math.max(dist,halfW/(t*w/h))*1.04;let cam=new Ln(fov,w/h,.05,40);cam.position.set(hips.x,mid+dist*.42,hips.z+dist*.9),cam.lookAt(hips.x,mid,hips.z);let g=this.gaze.position.clone();this.gaze.position.copy(cam.position),this.gaze.updateMatrixWorld(),this.vrm.update(0);let T=!this.realistic,grp=new Xt,L1=new Pi(16774378,T?.9:2.2);L1.position.set(cam.position.x+.8,cam.position.y+.6,cam.position.z);let L2=new Pi(15265535,T?.4:1);L2.position.set(cam.position.x-1.2,cam.position.y-.2,cam.position.z*.8);for(let l of[L1,L2])l.target.position.set(hips.x,mid,hips.z),grp.add(l,l.target);let keep=[[this.key,this.key.intensity],[this.rim,this.rim.intensity],[this.amb,this.amb.intensity],[this.hemi,this.hemi.intensity]];this.key.intensity*=.3,this.rim.intensity*=.5,this.amb.intensity=T?.35:.45,this.hemi.intensity*=.5,this.scene.add(grp);let z=this.renderer,W=w*2,H=h*2,rt=new Zi(W,H,{samples:4});rt.texture.colorSpace=Bt;let fv=this.floor.visible;this.floor.visible=!1,this.contact&&(this.contact.visible=!1),this.bd&&this.bd.meshes.forEach(m=>m.visible=!1);let px=new Uint8Array(W*H*4);try{z.setRenderTarget(rt),z.setClearColor(0,0),z.clear(),z.render(this.scene,cam),z.readRenderTargetPixels(rt,0,0,W,H,px)}finally{z.setRenderTarget(null),rt.dispose(),this.scene.remove(grp);for(let[l,v]of keep)l.intensity=v;this.floor.visible=fv,this.contact&&(this.contact.visible=!0),this.bd&&this.bd.meshes.forEach(m=>m.visible=!0);for(let[a,b,c]of saved)a[b].copy(c);this.gaze.position.copy(g),em&&names.forEach((x,i)=>em.setValue(x,prev[i])),this.vrm.update(0)}let cv=document.createElement("canvas");cv.width=W,cv.height=H;let id=new ImageData(W,H);for(let y=0;y<H;y++)id.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);cv.getContext("2d").putImageData(id,0,0);return cv}posedShot(e,t=720,n=900,r={happy:.7},s="#ffffff"){');
  // V6.12.3 Today: each reply passes the daily tasks (beta/daily.js) before it is spoken, her challenge is the day's first talking task.
  replace('let a=co().parse(e,{adult:Yn()});e=a.text', 'e=window.__daily?.reply(e,r,o,!!n)??e;let a=co().parse(e,{adult:Yn()});e=a.text');
  replace('a.questDone&&setTimeout(()=>Tt("Challenge complete! Bonus bond points.",3500),2500)', 'a.questDone&&!window.__daily&&setTimeout(()=>Tt("Challenge complete! Bonus bond points.",3500),2500)');
  replace('quest(e,t){let n=this.s;', 'quest(e,t){let n=this.s,D=window.__daily?.main?.(t);if(D){if(n.quest?.id!==D.id)n.quest={id:D.id,day:Ud(),path:D.path,text:D.text,done:D.done},this.bond.persist();return n.quest}');
  replace('function H2(){', 'function H2(){window.__daily?.event({kind:"herday"});');
  // V6.10.8 Pool Night: at the table she is still herself. Nothing in the app talks over the game, but what you say to her,
  // and what she says there, runs through the same brain, voice and memory. No kiss or kick scenes while the table is open.
  replace('_l=()=>!!wl?.on||!!Tl?.on', '_l=()=>!!wl?.on||!!Tl?.on||!!window.__poolOn||document.body.classList.contains("kara-on")||!!window.__fp?.on');   // V6.13.28: and nothing talks over a duet
  replace('try{await NR(i)}catch(e){console.warn(e),Tn=!1,kn("")}finally{if(Tn=!1', 'let betaPool=!!window.__poolOn;betaPool&&(xl=!0);try{await NR(i)}catch(e){console.warn(e),Tn=!1,kn("")}finally{betaPool&&(xl=!1);if(Tn=!1');
  replace('function U2(i,e){return new Promise(', 'function U2(i,e){if(window.__poolOn)return Promise.resolve();return new Promise(');
  // V6.39.6: nothing starts the background music while a section plays its own song; and two calls at once no longer make two players
  replace('function S4(){let i=an;','function S4(){if(window.__betaSolo?.())return;let i=an;');
  replace('!e?.blob||_e!==i||(an.el=','!e?.blob||_e!==i||an.el||(an.el=');
  replace('e=M4()*(we.talkTarget', 'e=M4()*(window.__poolMute?0:1)*(window.__betaHush?.()??1)*(we.talkTarget');   // V6.39.5: __betaHush, a scene with its own song (heart-song.js)
  // V6.13.34: __betaAsk is a plain question to the brain chosen in Settings, without her character (karaoke-lyrics.js)
  replace('window.__game=wl;', 'window.__game=wl;window.__betaAsk=(sys,text,n)=>dt.provider==="demo"?Promise.reject(Error("no brain")):ui(dt,sys,[{role:"user",content:text}],n);window.__betaXP=i=>_h(i);window.__betaGlad=n=>{let l=oi.s?.need,c=oi.bump(n*(["fun","share","tease"].includes(l)?1:.5));c&&ta(!0);c==="done"&&H2();Le.rel.affection=Math.min(100,(Le.rel.affection||0)+1);Le.persist()};window.__poolApp={heard:()=>{const txt=m=>typeof m?.content==="string"?m.content:m?.content?.text||"",u=on.filter(m=>m.role==="user"),h=on.filter(m=>m.role==="assistant");return{n:u.length,text:txt(u.at(-1)),her:txt(h.at(-1)),fresh:Date.now()-Be.get("lastTalk_"+_e,0)<36e5*3}},topics:()=>{const s=un.s,o=[],ok=betaWelcome.usable,now=Date.now(),add=(k,t,lead)=>{t=String(t||"").replace(/\s+/g," ").trim().slice(0,200);if(t&&ok(t))o.push({id:k+":"+t.toLowerCase().slice(0,60),text:lead+t+(/[.!?]$/.test(t)?"":".")})};const u=on.filter(m=>m.role==="user").map(m=>typeof m.content==="string"?m.content:m.content?.text||"").filter(t=>t.split(" ").length>4);for(const t of u.slice(-7,-1).reverse())add("chat",t,"earlier they told you: ");for(const x of (s.hooks||[]).slice(-4))if(now-x.t<14*864e5)add("hook",x.text,"from an earlier talk: ");for(const x of (s.jokes||[]).slice(-6).reverse())add("joke",x.text,"a joke you two share: ");for(const x of (s.picked||[]).slice(-4).reverse())add("pick",x.text,"something they introduced you to: ");for(const x of (s.follow||[]).filter(f=>!f.done).slice(-3))add("plan",x.text,"something they have going on: ");for(const x of (Le.mem||[]).slice(-14).reverse())add("know",x.text,"something you know about them: ");return o},think:ev=>Sd(dt,bt,[...on,{role:"user",content:ev}],{...la(),bond:sa(),mode:cr(),adultChar:!!Ct(_e).adult}),say:async t=>{xl=!0;try{await Fn(t)}finally{xl=!1}},send:t=>ea(t),mic:()=>G2(),home:()=>Rn("home"),brain:()=>dt.provider,busy:()=>Tn,music:()=>an,stopMic:()=>{try{bn==="talk"&&Rn("home")}catch{}}};window.__betaQuest=()=>{try{return co().quest(Le.stage,Yn())}catch{return null}};');
  // V6.7.11 Together: games feed her train of thought (beta/together.js). The transcript and character for it, the dance
  // result with its percentage, first time and new best, and the Mind Cards result.
  // V6.48.0: these were read from the phone's storage and unpacked again several times in EVERY picture: who is 18+ (the whole cast each time, once for every
  // feature that asks) and the rhythm setting. Now the answer is kept until something is saved (__saves), at most a second.
  replace('G=i.store.get("rh_off",0)/1e3;','G=(i.offN===(window.__saves||0)?i.offV:(i.offN=window.__saves||0,i.offV=i.store.get("rh_off",0)))/1e3;');
  replace('vi=()=>[...Fi.filter(i=>!gf().includes(i.id)),','vi=()=>[...Fi.filter((h=>i=>!h.includes(i.id))(gf())),');
  // the graphics chip was asked after every new program whether it had made a mistake, and the page stood still until it answered
  replace('this.domElement=t,this.debug={checkShaderErrors:!0,','this.domElement=t,this.debug={checkShaderErrors:!1,');
  // V6.70.0 Fox Tail (tail.js): reads a model file with the engine's own loader, and the engine's building blocks for it. The button to the wardrobe is there without clothes too
  replace('U("#wardbtn").hidden=!Un.length', 'U("#wardbtn").hidden=!Un.length&&!window.__tail?.allowed');
  replace('window.__dance=Tl;', `window.__dance=Tl;window.__tailKit={V3:D,M4:Qe,Quat:Ne,Group:Xt,Bone:Ji,Skeleton:Li,Skin:Or,Geo:Dt,Attr:Et,
load:async blob=>{let url=URL.createObjectURL(blob),r={ok:0,fail:0,total:0,tick(){}},o;try{o=(await e6(url,d=>{let f=new $u(d);f.register(p=>new Sy(p));we.phone&&f.register(p=>({name:"lite",beforeRoot:()=>{p.textureLoader=_A(we.texCap().map,r)}}));return f},null,null)).gltf}finally{URL.revokeObjectURL(url)}
let s=o.scene;s.userData.person=!!o.userData.vrm?.humanoid;we.phone&&we.lighten(s);s.traverse(d=>{for(let f of[].concat(d.material||[])){if(f.alphaTest>0)f.alphaToCoverage=!0;if(f.isMToonMaterial)f.toneMapped=!1;else if(f.isMeshStandardMaterial)f.metalness=Math.min(f.metalness,.1),f.roughness=Math.max(f.roughness,.3),f.envMapIntensity=1;try{we.keyArtPatch(f)}catch{}}});return s},
drop:e=>{e.removeFromParent();e.traverse(t=>{for(let n of[].concat(t.material||[]))for(let k in n){let s=n[k];if(s&&s.isTexture)try{s.image?.close?.()}catch{}}});rr.deepDispose(e);we.renderer.renderLists?.dispose?.()}};`);
  // V6.49.0 NPC (experiment): a second character in Heartbeat (heartbeat.js, `bring`). Only for characters marked 18+, never Shibu; read with the engine's own loader,
  // V6.68.1: 'app:' and an address is the one Sam saved into the app; __bodyFile is the file he sends there (heart-moves.js, `save`)
  // but apart from the avatar: nothing of the one on stage is touched. __dropBody gives the memory back
  replace('window.__dance=Tl;', `window.__dance=Tl;window.__betaRomance=()=>Yn()&&window.__betaAdult()?co().s.tier.romance||1:0;window.__betaCast=()=>vi().filter(c=>window.__betaAdult(c.id)).map(c=>({id:c.id,name:Ct(c.id).name}));
window.__bodyFile=async id=>vi().some(c=>c.id===id)&&window.__betaAdult(id)?(await Mf(id))?.blob||null:null;
window.__loadBody=async id=>{let app=id.startsWith("app:"),c=vi().find(s=>s.id===id);if(!app&&(!c||!window.__betaAdult(id)))return null;let url=app?id.slice(4):await j2(c);if(!url||url==="default")return null;let r={ok:0,fail:0,total:0,tick(){}},o;
try{o=(await e6(url,d=>{let f=new $u(d);f.register(p=>new Sy(p));we.phone&&f.register(p=>({name:"lite",beforeRoot:()=>{p.textureLoader=_A(we.texCap().map,r)}}));return f},null,null)).gltf}finally{URL.revokeObjectURL(url)}
let a=o.userData.vrm;if(!a||!a.humanoid)a=Cy(o).vrm;if(/shibu/i.test((a.meta?.title||"")+(a.meta?.name||""))){rr.deepDispose(a.scene);return null}rr.removeUnnecessaryVertices(o.scene);o.userData.vrm&&rr.combineSkeletons&&rr.combineSkeletons(o.scene);rr.rotateVRM0(a);we.phone&&we.lighten(a.scene);
a.scene.traverse(d=>{d.frustumCulled=!1;if(d.isMesh)d.castShadow=d.receiveShadow=!0;for(let f of[].concat(d.material||[])){if(f.alphaTest>0)f.alphaToCoverage=!0;if(f.isMToonMaterial)f.toneMapped=!1;else if(f.isMeshStandardMaterial)f.metalness=Math.min(f.metalness,.1),f.roughness=Math.max(f.roughness,.3),f.envMapIntensity=1;try{we.keyArtPatch(f)}catch{}}});if(a.lookAt)a.lookAt.target=null;return a};
window.__dropBody=a=>{let e=a.scene;e.removeFromParent();e.traverse(t=>{for(let n of[].concat(t.material||[]))for(let k in n){let s=n[k];if(s&&s.isTexture)try{s.image?.close?.()}catch{}}});rr.deepDispose(e);we.renderer.renderLists?.dispose?.()};`);
  replace('window.__dance=Tl;', 'window.__dance=Tl;window.__betaTranscript=()=>on;window.__betaSaveHistory=()=>Le.saveHistory(on);window.__betaChar=()=>_e;window.__betaAdult=(()=>{let was=null,at=-1,t=-1,yes=!1;return(id=_e)=>{let n=performance.now(),s=window.__saves||0;if(id===was&&s===at&&n-t<1000)return yes;let c=Ct(id);was=id;at=s;t=n;return yes=id!=="shibu"&&c.model!=="builtin"&&c.adult===!0}})();window.__betaName=()=>Ct(_e).name||"";');
  replace('i.reward?.({diff:o,grade:re,title:r.song.title,best:J})', 'i.reward?.({diff:o,grade:re,title:r.song.title,best:J}),window.__together?.dance({diff:o,grade:re,title:r.song.title,best:J,first:!$,pct:Math.round(C*100),miss:V.miss})');
  replace('i.remember([`Played Mind Cards', 'window.__together?.cards({winner:ke,you:ye,her:ue}),i.remember([`Played Mind Cards');
  // V6.7.19 Level Once: a level reached through XP is marked celebrated right away, so reopening the app doesn't replay it.
  replace('Le.level>t&&setTimeout(()=>O2(Le.level),2600)', 'Le.level>t&&(Le.rel.celebrated=Le.level,Le.persist(),setTimeout(()=>O2(Le.level),2600))');
  // the dance thank-you kiss comes first, then the level-up dance without a second blow kiss
  replace('function W4(){let i=mf;return mf=0,i?(setTimeout(async()=>{', 'function W4(){let i=mf;return mf=0,i?(window.__betaLeaveAt=Date.now(),setTimeout(async()=>{');
  replace('Fn("[happy] That was so much fun! You were great.");return}', 'Fn("[happy] That was so much fun! You were great.");return}window.__betaKissAt=Date.now();');
  // V6.13.9: the dance's two big kisses no longer wait for romance or level, only the grade counts. Still only for characters
  // marked as adult, never in family mode (W4 checks that first), and at most one big kiss every 10 minutes.
  replace('i===3&&xf()?"grab":i===2&&Pv()?"close":0', 'i===3?"grab":i===2?"close":0');
  // V6.52.4: no yawning and no dozing off anymore. They didn't fit every body, some characters looked deformed in them. Neither played nor downloaded.
  replace('{clip:"idle_yawn",when:25,p:.28,cd:150,night:1.8,tired:2},{clip:"idle_dozing_off",when:40,p:.35,cd:30,night:1.7,afterYawn:2},','');
  replace('"idle_dozing_off","idle_yawn","idle_tired_wobbly"','"idle_tired_wobbly"');
  // V5.9: while she says one line, the next line's voice is already being fetched (no pause between lines).
  // V6.4: the next line is fetched with its own expression (delivery), not the current line's; the first line's
  // fetch starts at once too (no device lookup in front of it).
  replace('for(let f of t){if(e!==Cn)return;we.setEmotion(f.emotion),Yi(f.emotion);',
    'for(const [betaLine,f] of t.entries()){if(e!==Cn)return;De.flirty=cr()!=="family"&&Yn();for(const next of betaLine?[t[betaLine+1]]:[f,t[1]])next&&De.prefetch?.(next.text,next.emotion||"neutral",next.expr);we.setEmotion(f.emotion,f.expr?.intensity??1),Yi(f.emotion);');
  // V6.4: the expression layer reads every reply: feeling, delivery, sounds and pauses per line; tags never spoken.
  replace('let t=E3(i),n=!1', 'let t=betaExpress.lines(E3(betaExpress.pre(i))),n=!1');
  replace('De.tone=f.emotion||"neutral",De.flirty=cr()!=="family"&&Yn();', 'De.tone=f.emotion||"neutral",De.expr=f.expr||null,De.flirty=cr()!=="family"&&Yn();');
  replace(',De.tone=null,!p&&e===Cn', ',De.tone=null,De.expr=null,!p&&e===Cn');
  // V6.5: AI backgrounds in the art style of the character's world (anime, game, pixel, cartoon, comic, realistic);
  // no extra AI request. The old photo-only prompt builder stays unused below.
  replace('async function AC(i){', 'async function AC(i){return(await betaScene.prompt(i,{person:{...Ct(_e),...bt},avatar:we,id:_e,ask:dt.provider==="demo"?null:(sys,msg,n)=>ui(dt,sys,[{role:"user",content:msg}],n)})).prompt}async function photoOnlyAC(i){');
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
  replace('this.mixer.update(e),this.cleanQ=', 'window.__hold?.undo(),window.__holdSway?.undo(),window.__karaoke?.undo?.(),window.__fp?.undo(),betaStance.restore(this),betaBody.restore(this),this.mixer.update(e),this.cleanQ=');
  // Keep the pinned rig's coordinate transforms and neck/head split.
  // Compute one continuous camera correction after every animation layer.
  replace('t.getWorldQuaternion(c);let f=l.clone().invert()',
    't.getWorldQuaternion(c);betaBody.settleClip(this,e,s,c,h);let f=l.clone().invert()');
  replace('d=this.talking>.05||this.sfx?.on?1:.6','d=.6+.4*this.talking');
  // V6.9.1: while the pose editor is open it draws every frame itself (pose-editor.js)
  replace('update(){if(this.studioDraft?.frozen','update(){if(window.__poseEdit?.on)return window.__poseEdit.frame(this);if(this.studioDraft?.frozen');
  replace(',x=Math.abs(p),w=x<.9?1:x>1.3?0:1-(x-.9)/.4,E=(T,I)=>Math.max(-I,Math.min(I,T)),S=(E(p,.52)-m)*d*w,R=(E(v,.3)-b)*d*w,k=1-Math.exp(-e*3.2);if(s.y+=(E(S,.7)-s.y)*k,s.p+=(E(R,.4)-s.p)*k,Math.abs(s.y)<1e-4&&Math.abs(s.p)<1e-4)return;',
    ';a.set(0,1,0).applyQuaternion(f);betaBody.track(this,e,s,p,v,m,b,d,Math.atan2(-a.x,a.y));if(Math.abs(s.y)+Math.abs(s.p)+Math.abs(s.r)<1e-6)return;');
  replace('new gn(-s.p*I,s.y*I,0,"YXZ")','new gn(-s.p*I,s.y*I,s.r*I,"YXZ")');
  replace('this.performing&&(d=.15),(this.kickCam','this.flow&&!this.studioDraft&&(d*=.68),this.performing&&(d=window.__karaoke?.look??.15),(this.kickCam');
  replace('s=t?.5:r?n?2.3:1.9:n?1.3:1.15','s=t?.5:r?n?2.3:1.9:n?(this.flow?Math.min(1.86,Math.max(1.53,e*1.12)):1.3):1.15');
  replace('queueTalk(e){this.nextTalk=e', 'queueTalk(e){if(this.flow)return;this.nextTalk=e');
  replace('this.emotion=e,this.intensity=t,!this.clips','this.emotion=e,this.intensity=t,this.flow||!this.clips');
  replace('if(u>.01){let b=this.mouth','if(!this.flow&&u>.01){let b=this.mouth');
  replace('this.planNextMoment(4,9),this._idleTick()', 'this.planNextMoment(4,9),this.flow&&(this.talkTarget||this.listenTarget)||this._idleTick()');
  replace('this._lookAtYou(e);let f=n.expressionManager','betaStance.update(this,e),betaMotion.animate(this,e,o),betaBody.update(this,e),window.__holdSway?.frame(this,e),window.__hold?.frame(this,e),betaContact.update(this,e),this._lookAtYou(e),window.__holdHead?.frame(this,e),window.__karaoke?.frame(e),window.__fp?.frame(e);let f=n.expressionManager');
  replace('this.blinkT-=e,this.blinkT<=0','betaMotion.expression(this,b),window.__hold?.face(this,b),window.__holdHead?.face(this,b),this.blinkT-=e,this.blinkT<=0');
  replace('this.gazeOff&&this.gaze.position.add(this.gazeOff)','betaMotion.gaze(this),betaBody.gaze(this),this.gazeOff&&this.gaze.position.add(this.gazeOff),window.__holdHead?.gaze(this)');
  replace('this.renderer.render(this.scene,this.camera)}setQuality','window.__covered?(this.scene.updateMatrixWorld(),this.q&&(this.q.n=0,this.q.good=0,this.q.t0=performance.now())):betaMotion.draw(this,(cam=this.camera)=>this.renderer.render(this.scene,cam))}setQuality');
  const begin = code.indexOf('var Sn=(i,e)=>new Promise');
  const end = code.indexOf(';De.store=',begin);
  if (begin < 0 || end < 0) throw Error('Storage adapter missing');
  code = code.slice(0,begin)+'var Sn=betaRecords'+code.slice(end);
  replace('indexedDB.deleteDatabase("companion")','indexedDB.deleteDatabase("companion-beta")');
  replace('localStorage.clear(),sessionStorage.clear()','localStorage.clear()');
  replace('await caches.keys()','[]');
  // V6.13.2 · Record Shelf: the song picker and the results are drawn by dance-floor.js. The engine's own picker code (from
  // painting the covers to removing a song) is swapped for a thin adapter; the dance itself is untouched.
  {
    const cut=(from,to,after)=>{const i=code.indexOf(from),j=code.indexOf(to,i);if(i<0||j<0||code.indexOf(from,i+1)>=0)throw Error('Dance floor adapter: '+from.slice(0,40));code=code.slice(0,i)+after+code.slice(j)};
    cut('n.pick.addEventListener("click",G=>{let $=G.target.closest("[data-d]")','n.file.addEventListener("change"','');
    cut('function E(V,q){let C=V.id+(V.p||"");','let z={},de=["#ff5fae"',`let betaDF=window.__betaDanceFloor({voice:i.voice,db:i.db,store:i.store,say:V=>i.say(V),confetti:V=>i.confetti?.(V),quiet:()=>i.musicOff(),music:()=>{document.body.classList.contains("dance")||i.musicOn()},flow:()=>x,ui:()=>(n||b(),n),avatar:t,pat:gR,rnd:mR,hash:Z6,mmss:f,toast:i.toast,songs:m,best:c,count:()=>l.length,
cur:V=>V===undefined?a:(a=V),diff:V=>(V&&(o=V,i.store.set("rh_diff",V)),o),begin:V=>oe(V),leave:()=>{document.body.classList.contains("dance")?vt(!0):(K(),t.setStage(!1),t.setFraming(betaDF.view()))},unlock:()=>{i.voice.unlock();Q6(i.voice.ctx)},
read:async(V,name,step)=>{const an=await W6(V,step);if(an.dur<20)throw new Error("short");an.clip=i2(an);const id=Date.now().toString(36);await i.db.put("rh:"+id,{name,blob:V,an});const song={id,name,bpm:an.bpm,dur:an.clip.len,feel:yR(an),at:Date.now()};l.push(song);i.store.set("rh_mine",l);return v(song)},
erase:async song=>{await i.db.del("rh:"+song.uid);l=l.filter(item=>item.id!==song.uid);i.store.set("rh_mine",l);const scores=c();for(const key of Object.keys(scores))if(key.startsWith(song.id+":"))delete scores[key];i.store.set("rh_best",scores)}});
function F(){b();betaDF.open()}function K(){n&&betaDF.close()}function Y(V){return betaDF.add(V)}`);
    cut('let he=n.end.querySelector(".ph"),','clearInterval(r.sched),r.run=!1','window.__shotLater.develop();betaDF.result({song:r.song,diff:o,grade:re,score:r.score,counts:{...V},pct:Math.round(C*100),prev:$,isNew:J,photo:r.photo,photoHi:r.photoHi,fx:r.photoFx&&(meta=>cv=>Me(cv,meta))({...r.photoFx,score:r.score,perfect:V.perfect,miss:V.miss})});');
    replace('clearInterval(r.sched),r.run=!1,cancelAnimationFrame(r.raf);let gt=r.score;','clearInterval(r.sched),r.run=!1,cancelAnimationFrame(r.raf);');
    cut('n.end.classList.add("on");let ct=performance.now(),nt=1100,','},600),(re==="S"','betaDF.show()');
    replace('jt=n.end.querySelector(".rsay");jt.textContent="",jt.classList.remove("on"),setTimeout(()=>{','jt=n.end;setTimeout(()=>{');
    replace('jt.textContent=Yt.replace(/\\[[a-z]+\\]\\s*/g,""),jt.classList.add("on"),i.say(Yt)','betaDF.line(Yt.replace(/\\[[a-z]+\\]\\s*/g,"")),i.say(Yt)');
    // V6.13.3: the record's moment comes first, so her words and the confetti wait for it; your own zoom comes back afterwards
    replace('betaDF.line(Yt.replace(/\\[[a-z]+\\]\\s*/g,"")),i.say(Yt)},1600)','betaDF.line(Yt.replace(/\\[[a-z]+\\]\\s*/g,"")),i.say(Yt)},4300)');
    replace('i.confetti?.(3e3)},1300)','i.confetti?.(3e3)},3550)');
    replace('t.setStage(!1),t.setFraming("upper"),t.setEmotion("neutral"),document.body.classList.remove("dance")','t.setStage(!1),t.setFraming(betaDF.view()),t.setEmotion("neutral"),document.body.classList.remove("dance")');
    // her photo twice as sharp, for the full-width results
    replace('at.drawImage(q,ht,dn,L,ln,0,0,ct,nt);','let betaHi=document.createElement("canvas");betaHi.width=Math.min(1080,Math.max(480,Math.round(L)));betaHi.height=Math.round(betaHi.width*1.25);r.photoHi=betaHi;if(!window.__shotLater.keep(V,Oe,betaHi,ht,dn,L,ln)){at.drawImage(q,ht,dn,L,ln,0,0,ct,nt);betaHi.getContext("2d").drawImage(q,ht,dn,L,ln,0,0,betaHi.width,betaHi.height)}');
    replace('xt.updateMatrixWorld(),V.render(t.scene,xt);let ct=480','xt.updateMatrixWorld();const sm=V.shadowMap,was=[sm.autoUpdate,sm.needsUpdate];sm.autoUpdate=sm.needsUpdate=false;try{V.render(t.scene,xt)}finally{[sm.autoUpdate,sm.needsUpdate]=was}let ct=480');   // her shadow is the one of the picture just drawn
  }
  // Hook the original renderer directly; no MutationObserver is created.
  replace('kn=i=>{let e=U("#caption");if(!Ge.captions||!i){e.classList.add("off");return}e.innerHTML=i,e.classList.remove("off")}', 'kn=i=>{let e=U("#caption");if(!Ge.captions||!i){e.classList.add("off");betaCaption(e);return}e.innerHTML=i,e.classList.remove("off"),betaCaption(e)}');
  // Remove the old width/height animation altogether. One caption renderer owns layout.
  replace('let u=U("#caption"),d=!u.classList.contains("off")&&u.getBoundingClientRect();if(kn(`${Ev()}<span class="kara">${h}</span>`),d&&d.width&&u.animate){let f=u.getBoundingClientRect();(Math.abs(f.width-d.width)>2||Math.abs(f.height-d.height)>2)&&u.animate([{width:d.width+"px",height:d.height+"px"},{width:f.width+"px",height:f.height+"px"}],{duration:420,easing:"cubic-bezier(.22,1,.36,1)"})}', 'kn(`${Ev()}<span class="kara">${h}</span>`)');
  // V6.7.17 Tidy Top: let the mood pill be measured again from outside (see top-pills.js).
  replace('function $i(){if(mn.classList.contains("closed"))return;','window.__mqSize=()=>$i();function $i(){if(mn.classList.contains("closed"))return;');
  // V6.7.16 Wardrobe Tags: tags inside the model file, stacked body sets found by shape, pieces that start off, a Body area.
  replace('function Pf(i,e){let t=new Map;','function Pf(i,e){return window.__betaWardrobe?window.__betaWardrobe(i,e,Pf0):Pf0(i,e)}function Pf0(i,e){let t=new Map;');
  replace('ia=i=>Be.get("ward_"+i,{})','ia=i=>Be.get("ward_"+i,null)??{...(window.__betaWardDefaults||{})}');
  replace('["Head","Top","Bottom","Underwear","Legs","Feet","Accessories","Other"]','["Body","Head","Top","Bottom","Underwear","Legs","Feet","Accessories","Other"]');
  replace('(async()=>{await wC();let i=Be.get("loadingModel",null);','(async()=>{window.__betaBootStage="Reading saved characters";await wC();window.__betaBootStage="Loading selected character";let i=Be.get("loadingModel",null);');
  // V6.7.22 Skin Rim Light: soft-skin shading keeps the key-art rim patch instead of replacing it (PBR skin catches the rim lights)
  replace("function wA(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(\"#include <lights_physical_pars_fragment>\",vA)},i.customProgramCacheKey=()=>\"softskin\",i.needsUpdate=!0}","function wA(i){let e=i.onBeforeCompile?i.onBeforeCompile.bind(i):null,t=i.customProgramCacheKey?i.customProgramCacheKey.bind(i):()=>\"\";i.onBeforeCompile=(n,r)=>{n.fragmentShader=n.fragmentShader.replace(\"#include <lights_physical_pars_fragment>\",vA),e&&e(n,r)},i.customProgramCacheKey=()=>t()+\"softskin\",i.needsUpdate=!0}");
  // V6.13.0 Live Face: speech shapes fitted to her face once, while she loads (live-face.js); her frame waits while she is measured
  replace('.y,betaContact.prepare(this),this.resize()','.y,await window.__liveFace.onLoad(this,n),betaContact.prepare(this),this.resize()');
  replace('update(){if(window.__poseEdit?.on)','update(){if(window.__liveFace.busy)return;if(window.__poseEdit?.on)');
  // V6.63.0 First Light: the loading screen hears how far she is (boot.js)
  replace('let n=(d,f)=>{try{this.onStage?.(d,f)}catch{}}','let n=(d,f)=>{try{window.__boot?.model(d)}catch{}try{this.onStage?.(d,f)}catch{}}');
  replace('await we.loadAnims(["idle_default"','window.__boot?.step("moves"),await we.loadAnims(["idle_default"');
  const shapes = Object.fromEntries(Object.keys(consonants).map(p=>['viseme_'+p,new RegExp('viseme_?'+p+'$','i')]));
  code = smart.install(code);
  // V6.10.7 Smart Bubbles: one director decides which bubbles show and when (smart-bubbles.js). The old starters (right after
  // launch, and after 20 s of quiet) are off; every line and every tap goes through it.
  replace('async function qv(){if(b2===_e)return;','async function qv(){if(window.__betaBub)return;if(b2===_e)return;');
  replace('function YR(){if(','function YR(){if(window.__betaBub)return!1;if(');
  replace('function bh(i=1400){clearTimeout(Jo),na(),','function bh(i=1400){if(window.__bubbles){clearTimeout(Jo);na();window.__bubbles.wake();return}clearTimeout(Jo),na(),');
  replace('e=betaWelcome.reply(betaContext(),i,e),','e=betaWelcome.reply(betaContext(),i,e),e=window.__bubbles?window.__bubbles.read(e):e,');
  replace('async function ea(i){if(i=i.trim(),!!i&&!Tl?.on){','async function ea(i){if(i=i.trim(),!!i&&!Tl?.on){if(!wl?.on&&!Tn&&!window.__poolOn&&window.__bubbles?.said(i)){kn("");return}');
  replace('e.classList.add("chosen"),e.dataset.act&&(Jc=e.dataset.act),','e.classList.add("chosen");{let a=e.dataset.act||"",done=window.__bubbles?.tap(a,e.dataset.say,e.dataset.k);if(done){Zn.classList.add("leaving");setTimeout(()=>{Zn.classList.remove("leaving"),na()},440);return}if(a.startsWith("bb:"))delete e.dataset.act}e.dataset.act&&(Jc=e.dataset.act),');
  replace('window.__dance=Tl;','window.__dance=Tl;window.__betaBub={id:()=>_e,place:()=>(bn==="home"||bn==="talk")&&U("#loading").classList.contains("done")&&!Rr,home:()=>bn==="home"&&U("#loading").classList.contains("done")&&!Rr,busy:()=>Tn||fo()||!!we.performing||we.talkTarget>0||!!qn||!!Es,hands:()=>sn.on,playing:()=>_l(),typing:()=>document.activeElement===U("#msg")||!!U("#msg")?.value?.trim(),show:of,hide:na,history:()=>on,asked:()=>jr?.a,choices:()=>Ts,moves:()=>sh,suggest:()=>l6(dt,bt,{mode:cr()},betaWelcome.choiceContext(betaContext())),pool:()=>$R(),need:()=>oi.s&&!oi.s.done?oi.s.need:null,fit:(n,k)=>J3(_e,n,k),demo:()=>dt.provider==="demo",lang:()=>Wn(),level:()=>Le.stage,romance:()=>Yn(),tired:()=>!!we.tired,low:()=>/sad|down|tired|exhaust|sleep|drain|grump|angry|hurt|upset|lonely/i.test(un.s.day?.mood||""),speak:i=>Fn(i)};');

  window.__betaBootStage='Reading saved settings';
  settings = await roomy(smallStorage, records);   // V6.10.12: what doesn't fit in the small storage goes to the database
  liveFace.connect(settings);
  connect(settings);   // V6.12.5: the daily tasks, games menu, scores and bubbles save through it too (keep.js)
  const profile = await openBrainStore();
  window.__betaBootStage='Starting app';
  const url = URL.createObjectURL(new Blob(['export default function(localStorage,betaRecords,betaVoice,betaShapes,betaMotion,betaBody,betaStance,betaWelcome,betaContact,betaClaude,betaBrain,betaProfile,betaSmart,betaCaption,betaExpress,betaScene){\n',code,'\n}'],{type:'text/javascript'}));
  try { (await import(url)).default(settings,records,Voice,shapes,motion,body,stance,welcome,contact,claude,brainSettings,profile,smart,updateRollingCaption,express,sceneStyle); }
  finally { URL.revokeObjectURL(url); }
  const avatar=window.__av, engine=document.querySelector('#anim-engine');
  if(avatar && engine){
    const glances=document.querySelector('#idle-glances');
    glances.checked=avatar.idleGlances=settings.getItem('idleGlances')!=='off';
    glances.onchange=()=>{
      avatar.idleGlances=glances.checked;
      try{settings.setItem('idleGlances',glances.checked?'on':'off');}catch{}
    };
    liveFace.mount(avatar);
    const contactToggle=document.querySelector('#body-contact');
    contactToggle.checked=avatar.bodyContact=settings.getItem('bodyContact')!=='off';
    contactToggle.onchange=()=>{
      avatar.bodyContact=contactToggle.checked;
      try{settings.setItem('bodyContact',avatar.bodyContact?'on':'off');}catch{}
    };
    // One engine picker. Speech-to-gesture (V5.8), reference poses and natural gestures run on the
    // conversational layer; original animations turn that layer off.
    const savedEngine=settings.getItem('animationEngine');
    // V5.8: speech-to-gesture is the default (saved choices are kept, the removed V5.7.2 test engine is not).
    // V6.3: one built-in animation engine (the V6.2 two-state engine); earlier engines live in milestones/v6.2.0
    const engineValue='stance62';
    engine.value=engineValue;
    const applyEngine=value=>{
      avatar.flow=value!=='original';
      const g=value==='gesture'||value==='gesture583'||value==='stance62'||value==='stance6'||value==='stance60';
      if(avatar.gestureProfile==='v62'&&value!=='stance62')stanceFlow.stop(avatar);
      avatar.gestureSet=g?'gesture':value==='reference'?'reference':'natural';
      avatar.gestureProfile=value==='gesture583'?'v583':value==='stance62'?'v62':value==='stance6'?'v6':value==='stance60'?'v60':'v591';
      if(value==='stance62')stanceFlow.preload();else if(g)gestures.preload(value==='gesture583'?['calm','happy']:gestures.MOODS);else gestures.stop(avatar);
    };
    applyEngine(engineValue);
    // Play a short sample of the gesture engine without speech.
    const sampleButton=document.createElement('button');sampleButton.type='button';sampleButton.className='btn ghost';sampleButton.id='gesture-sample';
    sampleButton.textContent='Play a gesture sample';
    sampleButton.onclick=()=>{if(avatar.gestureSet!=='gesture'||!avatar.flow)return;avatar.studioHome();if(avatar.gestureProfile==='v62')stanceFlow.preview(avatar);else gestures.preview(avatar);};
    engine.closest('label').after(sampleButton);sampleButton.hidden=avatar.gestureSet!=='gesture';
    // V5.9.2: pool tour — plays every clip of the speech-to-gesture pool in turn, each tagged with its name.
    const tourButton=document.createElement('button');tourButton.type='button';tourButton.className='btn ghost';tourButton.id='gesture-tour';
    tourButton.textContent='Play all clips in the pool';sampleButton.after(tourButton);sampleButton.hidden=tourButton.hidden=true;sampleButton.style.display=tourButton.style.display='none';
    const tour={list:null,i:0,timer:null,tick:null,box:null,secs:10,left:0};
    const tourStyle=document.createElement('style');tourStyle.textContent=`#pool-tour{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 64px);transform:translateX(-50%);z-index:9999;background:rgba(0,0,0,.72);color:#fff;border-radius:14px;padding:8px 10px;font:600 13px/1.3 system-ui;display:flex;align-items:center;gap:8px;max-width:94vw;backdrop-filter:blur(8px)}#pool-tour .t{display:flex;flex-direction:column;min-width:0}#pool-tour .n{font-weight:400;font-size:11px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pool-tour button{all:unset;cursor:pointer;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.16);text-align:center;line-height:32px;font-size:15px;flex:none}`;
    document.head.append(tourStyle);
    const tourStop=()=>{clearTimeout(tour.timer);clearInterval(tour.tick);tour.box?.remove();tour.box=null;tour.list=null;gestures.stopTour(avatar);};
    const tourShow=()=>{const e=tour.list[tour.i];tour.box.querySelector('.m').textContent=`${tour.i+1}/${tour.list.length} · ${e.mood} ${String(e.index).padStart(2,'0')} of ${e.count} · ${tour.left}s`;tour.box.querySelector('.n').textContent=e.id;};
    const tourPlay=i=>{
      if(!tour.list)return;tour.i=(i+tour.list.length)%tour.list.length;const e=tour.list[tour.i];
      clearTimeout(tour.timer);gestures.playTake(avatar,e,tour.secs);tour.left=tour.secs;tourShow();
      tour.timer=setTimeout(()=>tourPlay(tour.i+1),tour.secs*1000);
    };
    tourButton.onclick=async()=>{
      if(avatar.gestureSet!=='gesture'||!avatar.flow)return;
      tourStop();avatar.studioHome();avatar.planNextMoment?.(9999,9999);
      tour.box=document.createElement('div');tour.box.id='pool-tour';
      tour.box.innerHTML='<button data-k="prev" aria-label="Previous clip">◀</button><div class="t"><span class="m">Loading the pool…</span><span class="n"></span></div><button data-k="next" aria-label="Next clip">▶</button><button data-k="stop" aria-label="Stop">■</button>';
      tour.box.onclick=ev=>{const k=ev.target.closest('button')?.dataset.k;if(k==='stop')tourStop();else if(k==='next')tourPlay(tour.i+1);else if(k==='prev')tourPlay(tour.i-1);};
      document.body.append(tour.box);
      tour.list=await gestures.catalog();tour.tick=setInterval(()=>{if(tour.list&&tour.left>0){tour.left--;tourShow();}},1000);
      tourPlay(0);
    };
    const demo=document.querySelector('#gesture-demo');
    const label=document.createElement('label');label.textContent='Gesture speed';
    const paceSelect=document.createElement('select');paceSelect.id='gesture-pace';
    for(const [value,title] of [['auto','Adaptive · follows speech'],['slow','Slow · relaxed'],['fast','Fast · expressive']])paceSelect.add(new Option(title,value));
    label.append(paceSelect);demo.closest('label').before(label);label.hidden=true;
    // V6.5: the on-screen animation state label (V6.3, testing) is removed.
    const version=document.querySelector('#app-version');if(version)version.textContent='Companion · V6.70.8 · Her Own Body';try{window.__redRoom=redRoom(avatar)}catch(e){console.warn('Red room',e)}try{firstPerson(avatar,window.__redRoom)}catch(e){console.warn('First person',e)}danceAhead.mount(settings,contact);partyLight.install(avatar);askLess();vault.mount();dev.mount();
    avatar.gesturePace=paceSelect.value=['auto','slow','fast'].includes(settings.getItem('gesturePace'))?settings.getItem('gesturePace'):'auto';
    paceSelect.onchange=()=>{avatar.gesturePace=paceSelect.value;try{settings.setItem('gesturePace',paceSelect.value);}catch{}};
    const engineNote=document.querySelector('#anim-engine-note');
    const notes={stance62:'V6.2: state 1 = her idle, upper-body gestures while talking (one hand for calm lines, both when intense). State 2 = Ubisoft full body after a while of talking or on an intense line; between lines her own idle in the wider stance. Back to state 1 when the talk calms down or after 10 s of quiet.',stance60:'V6.0 as first shipped: model-generated listening loops, weight-shift return.',stance6:'V6.1: starts with upper-body gestures on her idle; after a few moments of talking she switches to full-body Ubisoft recordings (legs included), listens between lines on Ubisoft listening loops, and settles back to her idle when the talk goes quiet.',gesture583:'V5.8.3: the same recordings, played softer (upper body turned down, arm cap always on).',gesture:'Full-body gestures recorded from real people talking (Ubisoft ZeroEGGS), fitted to each character. They follow her mood: calm, happy, thinking, sad, angry. Face and lips stay as they are.',reference:'Natural poses from real conversation, with expressive fingers: each finger curls on its own, the thumb sits out, the wrist bends back. Hands stay in play while she talks.',
      natural:'Procedural gestures generated from her words (V5.3–V5.6).',original:'The original recorded animations.'};
    const fillDemo=()=>{
      for(const option of [...demo.options])if(option.value)option.remove();
      demo.add(new Option('Wide stance · 20–30 s','wide-stance'));
      const list=avatar.gestureSet==='reference'?body.referenceNames:avatar.gestureSet==='gesture'?{}:body.names;
      for(const [id,title] of Object.entries(list))demo.add(new Option(title,id));
      if(engineNote)engineNote.textContent=notes[engine.value];
    };
    fillDemo();
    glances.disabled=demo.disabled=!avatar.flow;
    demo.onchange=()=>{
      const kind=demo.value;demo.value='';
      if(!kind)return;
      avatar.studioHome();
      if(kind==='wide-stance')stance.preview(avatar);
      else body.preview(avatar,kind,avatar.gesturePace);
    };
    engine.onchange=()=>{
      applyEngine(engine.value);sampleButton.hidden=tourButton.hidden=avatar.gestureSet!=='gesture';
      fillDemo();
      glances.disabled=demo.disabled=!avatar.flow;
      avatar.nextTalk=null;
      if(!avatar.performing)avatar.frame();
      body.end(avatar);
      if(avatar.flow && avatar.talkClip)avatar.stopTalkNow();
      try{settings.setItem('conversationMotion',avatar.flow?'on':'off');settings.setItem('animationEngine',engine.value);}catch{}
    };
  }
  window.__betaEngine={body,gestures};
  const reset = document.querySelector('#hardreset');
  if (reset) reset.textContent='Reset beta only';
}
launch().catch(error=>{
  console.error(error);
  window.__betaBootFailed=true;
  window.__betaBootReport?.();
});
