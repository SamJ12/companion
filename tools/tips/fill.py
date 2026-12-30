import sys,io; sys.path.insert(0,'/home/claude/work')
from rig import *
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=b.new_page(viewport=dict(width=400,height=400)); g.goto('http://localhost:8139/beta/CHANGELOG.md')
    g.evaluate("""async()=>{const m=await import('/beta/hub/objects.js?v=6480');const c=document.createElement('canvas');const w=m.createWorld(c,2,false);await w.ready();w.warm();w.size(720,720);window.w=w;window.cv=c;window.o2=document.createElement('canvas');o2.width=o2.height=360}""")
    o=Image.new('RGBA',(6*360,4*360))
    for f in range(24):
        d=g.evaluate("""f=>{w.items.forEach((z,k)=>{if(z){z.g.visible=k===3;if(z.shadow)z.shadow.visible=false}});const z=w.items[3];w.put(z,360,360,0,285);w.dim(z,1);z.g.quaternion.copy(z.rest);z.fill.value=.04+f/23*.96;z.wave.value=f*.5;w.draw();const X=o2.getContext('2d');X.clearRect(0,0,360,360);X.imageSmoothingQuality='high';X.drawImage(cv,0,0,360,360);return o2.toDataURL()}""",f)
        o.paste(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))),(f%6*360,f//6*360))
    o.save('/home/claude/work/show/m/fill.webp',quality=88)
