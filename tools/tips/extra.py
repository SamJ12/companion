import sys,os; sys.path.insert(0,'/home/claude/work')
import rig; rig.JS=rig.JS.replace("W=432,H=768","W=576,H=1024").replace("W*1.5,H*1.5","W,H")
from rig import *
O='/home/claude/work/film/x/'; os.makedirs(O,exist_ok=True)
with sync_playwright() as p:
    b,g=start(p,(576,1024))
    print(g.evaluate("()=>{const w=__scanW(__av.vrm.scene,false);window.W0=w;return JSON.stringify(w.map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,typeof v=='object'?(Array.isArray(v)?'arr'+v.length+':'+Object.keys(v[0]||{}).slice(0,12):Object.keys(v||{}).slice(0,12).join()):String(v).slice(0,60)]))))}")[:1500])
    g.evaluate("()=>{const a=__av;a.emotion='happy';a.perform('talk_sassy',99);for(let i=0;i<18;i++)rig.step(.05);a.action.time=.3;rig.step(.01);rig.step(.01);if(a.contact)a.contact.visible=false;if(a.floor)a.floor.visible=false;a.key.color.set('#fff4ea');a.rim.intensity=3}")
    for bow in (1,0):
        for sh in (1,0):
            g.evaluate("""([b,s])=>{for(const w of W0){const v=/shoe/i.test(w.name||w.key||w.label)?s:b;for(const t of w.targets){const o=typeof t.mat=='number'?[].concat(t.mesh.material)[t.mat]:t.mat||t.mesh;o.visible=!!v}}rig.shoot({p:[.5,.75,3.7],t:[0,.70,0],fov:26})}""",[bow,sh]); save(g,f'{O}d{bow}{sh}.png')
