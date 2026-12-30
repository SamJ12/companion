import sys,os,time; sys.path.insert(0,'/home/claude/work')
import rig; rig.JS=rig.JS.replace("W=432,H=768","W=576,H=1024").replace("W*1.5,H*1.5","W,H")
from rig import *
O='/home/claude/work/film/her/'; TEST='test' in sys.argv; only=[a for a in sys.argv[1:] if a!='test']
# name: clip, start, frames, cam p,t,fov, key, rim, amb, emotion, mouth
def cam(p,t,f=26): return dict(p=p,t=t,fov=f)
L=dict(party=('#ffd0ea','#ff2fa8',1),gold=('#ffe2bd','#ff8a2a',1),night=('#b9c6ff','#4d6bff',1),clean=('#fff4ea','#ffffff',1),red=('#ffd6c8','#ff3b2f',1),sun=('#ffc99a','#ff7a2f',1),snow=('#c4d2ea','#ffffff',1),mint=('#e6fff4','#38e0a0',1))
S={
 'dance':('hiphop',0,187,cam([.25,.45,3.3],[0,.80,0]),'party','happy',0),
 'dance2':('arms_hiphop',6,120,cam([-.2,.5,3.5],[.02,.80,0]),'party','happy',0),
 'talk':('talk_sassy',0,125,cam([.12,1.2,1.85],[0,1.2,0]),'gold','happy',1),
 'sing':('talk_passionate',.5,120,cam([-.3,1.05,1.85],[0,1.2,0]),'red','happy',2),
 'secret':('talk_secret',2,110,cam([-.1,1.2,2.0],[-.2,1.16,0]),'night','relaxed',1),
 'kiss':('gesture_blow_kiss',0,96,cam([0,1.2,1.9],[0,1.2,0]),'party','happy',0),
 'no':('gesture_no',0,80,cam([0,1.15,2.1],[0,1.1,0]),'gold','happy',0),
 'dress':('talk_easygoing',0,90,cam([.9,.7,3.5],[0,.80,0]),'clean','happy',0),
 'sunny':('idle_shift_weight',0,70,cam([.5,.9,2.7],[0,1.0,0]),'sun','happy',0),
 'nighty':('idle_shift_weight',0,70,cam([.5,.9,2.7],[0,1.0,0]),'night','relaxed',0),
 'snowy':('idle_shift_weight',0,70,cam([.5,.9,2.7],[0,1.0,0]),'snow','happy',0),
 'f_happy':('breathing_idle',0,48,cam([.15,1.25,1.05],[0,1.36,0]),'gold','happy',0),
 'f_sad':('breathing_idle',0,48,cam([-.15,1.3,1.05],[0,1.36,0]),'night','sad',0),
 'f_angry':('breathing_idle',0,48,cam([.05,1.15,1.05],[0,1.36,0]),'red','angry',0),
 'f_shy':('breathing_idle',0,48,cam([.2,1.32,1.05],[0,1.36,0]),'party','shy',0),
}
with sync_playwright() as p:
    b,g=start(p,(576,1024))
    print(g.evaluate("()=>{const a=__av;const l=k=>a[k]?.isLight?k+':'+a[k].type+' '+a[k].intensity.toFixed(2)+' #'+a[k].color.getHexString():0;return ['amb','key','rim','heroK1','heroK2','heroFill','faceFill','hemi','contact'].map(l).join(' | ')+' poke '+a.doPoke.toString().slice(0,300)+' emo '+a.setEmotion.toString().slice(0,200)}"))
    for n,(clip,t0,N,c,l,emo,mouth) in S.items():
        if only and n not in only: continue
        os.makedirs(O+n,exist_ok=True); k,r,_=L[l]; t=time.time()
        g.evaluate("""([clip,t0,emo])=>{const a=__av;a.stopPerform?.();a.setTalking?.(false);a.emotion=emo;for(let i=0;i<4;i++)rig.step(.05);a.perform(clip,99);if(a.action)a.action.setLoop(2201,1/0);a.perfEnd=0;for(let i=0;i<18;i++)rig.step(.05);if(a.action)a.action.time=t0;rig.step(.01);rig.step(.01);
          if(a.contact)a.contact.visible=false;if(a.floor)a.floor.visible=false;rig.t=0}""",[clip,t0,emo])
        for i in (range(4) if TEST else range(int(N*18/24))):
            d=g.evaluate("""([c,k,r,emo,mouth,dt,n,floorOff])=>{const a=__av;a.emotion=emo;for(let i=0;i<n;i++){rig.t+=dt;if(mouth){const v=Math.max(0,Math.sin(rig.t*(mouth>1?7:15))*.5+Math.sin(rig.t*(mouth>1?3.1:6.3))*.5);a.setMouth({aa:v*.85,ih:Math.max(0,.3-v)*.4,ou:mouth>1?Math.max(0,Math.sin(rig.t*2.3))*.35*v:0,ee:0,oh:mouth>1?v*.3:0})}rig.step(dt)}
              if(a.contact)a.contact.visible=false;if(a.floor)a.floor.visible=false;
              const sv=[a.key.color.clone(),a.rim.color.clone(),a.rim.intensity];a.key.color.set(k);a.rim.color.set(r);a.rim.intensity=Math.max(3,a.rim.intensity*2);
              rig.shoot(c);a.key.color.copy(sv[0]);a.rim.color.copy(sv[1]);a.rim.intensity=sv[2];return rig.c.toDataURL('image/webp',.95)}""",[c,k,r,emo,mouth,1/18,(max(1,N//4) if TEST else 1),0])
            open(f'{O}{n}/{i:03d}.webp','wb').write(base64.b64decode(d.split(',')[1]))
        print(n,round(time.time()-t))
if TEST:
    from PIL import Image
    ns=[n for n in S if not only or n in only]; o=Image.new('RGB',(len(ns)*150,4*268),'#30303a')
    for x,n in enumerate(ns):
        for y in range(4):
            im=Image.open(f'{O}{n}/{y:03d}.webp').convert('RGBA').resize((150,267)); o.paste(im,(x*150,y*268),im)
    o.save('/home/claude/work/film/her.png')
