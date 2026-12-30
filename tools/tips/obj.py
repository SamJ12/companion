import sys,os; sys.path.insert(0,'/home/claude/work')
from rig import *
O='/home/claude/work/film/obj/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=b.new_page(viewport=dict(width=400,height=400))
    g.on('console',lambda m:print(m.text[:200]) if m.type=='error' else 0); g.goto('http://localhost:8139/beta/CHANGELOG.md')
    g.evaluate("""async()=>{const m=await import('/beta/hub/objects.js?v=6480');const c=document.createElement('canvas');const w=m.createWorld(c,2,false);await w.ready();w.warm();w.size(640,640);window.m=m;window.w=w;window.cv=c;window.o2=document.createElement('canvas');o2.width=o2.height=640}""")
    print(g.evaluate("()=>w.items.map(i=>i?Object.keys(i).join():'-').join(' | ')"))
    for i,n in enumerate(['ball','disco','cards','heart','mic']):
        os.makedirs(O+n,exist_ok=True); N=72
        for f in range(N):
            d=g.evaluate("""([i,f,N])=>{w.items.forEach((z,k)=>{if(z){z.g.visible=k===i;if(z.shadow)z.shadow.visible=false}});const z=w.items[i],a=f/N*Math.PI*2;w.put(z,320,320,0,250);w.dim(z,1);
             const Q=m.Quaternion,V=m.Vector3,y=new Q().setFromAxisAngle(new V(0,1,0),i===1?a/3:Math.sin(a)*(i===0?.7:.45)),x=new Q().setFromAxisAngle(new V(1,0,0),i===1?.25:Math.cos(a)*.14);z.g.quaternion.copy(x.multiply(y).multiply(z.rest));if(i===3){try{z.fill.value=.75}catch(e){}}if(i===2){}w.draw();const X=o2.getContext('2d');X.clearRect(0,0,640,640);X.drawImage(cv,0,0,640,640);return o2.toDataURL('image/webp',.95)}""",[i,f,N])
            open(f'{O}{n}/{f:03d}.webp','wb').write(base64.b64decode(d.split(',')[1]))
    from PIL import Image
    o=Image.new('RGB',(5*300,600),'#30303a')
    for x,n in enumerate(['ball','disco','cards','heart','mic']):
        for y,f in enumerate([0,20]): im=Image.open(f'{O}{n}/{f:03d}.webp').convert('RGBA').resize((300,300)); o.paste(im,(x*300,y*300),im)
    o.save('/home/claude/work/film/obj.png')
