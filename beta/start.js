import { Voice as BaseVoice } from './voice.js?v=flow4';
import * as welcome from './welcome.js?v=welcome1';
import {install as installWelcome} from './welcome-bridge.js?v=welcome1';
import * as contact from './contact.js?v=flow52';
import * as stance from './stance.js?v=flow51';
import * as body from './conversation.js?v=flow4';
import * as motion from './performance.js?v=expressions1';
import { consonants } from './articulation.js';
import { settings, records } from './storage.js';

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
  replace('this.mixer.update(e),this.cleanQ=', 'betaStance.restore(this),betaBody.restore(this),this.mixer.update(e),this.cleanQ=');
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
  const url = URL.createObjectURL(new Blob(['export default function(localStorage,betaRecords,betaVoice,betaShapes,betaMotion,betaBody,betaStance,betaWelcome,betaContact){\n',code,'\n}'],{type:'text/javascript'}));
  try { (await import(url)).default(settings,records,Voice,shapes,motion,body,stance,welcome,contact); }
  finally { URL.revokeObjectURL(url); }
  const avatar=window.__av, toggle=document.querySelector('#flow-mode');
  if(avatar && toggle){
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
    demo.disabled=!avatar.flow;
    demo.onchange=()=>{
      const kind=demo.value;demo.value='';
      if(!kind)return;
      avatar.studioHome();
      if(kind==='wide-stance')stance.preview(avatar);
      else body.preview(avatar,kind);
    };
    toggle.onchange=()=>{
      avatar.flow=toggle.checked;
      demo.disabled=!avatar.flow;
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
