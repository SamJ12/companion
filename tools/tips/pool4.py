import sys,os,time; sys.path.insert(0,'/home/claude/work')
src=open('/home/claude/work/pool.py').read(); CLOCK=src.split('CLOCK="""')[1].split('"""')[0]
from rig import *
os.makedirs('/home/claude/work/film/pool',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=b.new_page(viewport=dict(width=432,height=768)); g.on('pageerror',lambda e:print('ERR',str(e)[:200])); g.add_init_script(CLOCK)
    g.goto('http://localhost:8139/beta/pool/index.html',timeout=90000); g.wait_for_timeout(14000)
    g.locator('button:has-text("Start"):visible').first.click(); g.wait_for_timeout(22000); g.evaluate("window.__hold=1")
    print(g.evaluate("""()=>{const P=__pool,c=document.createElement('canvas');c.width=432;c.height=768;const x=c.getContext('2d');window.c=c;
     window.snap=(cam)=>{const C=P.cam,s=[C.position.clone(),C.quaternion.clone(),C.fov];if(cam){C.position.set(...cam.p);C.lookAt(...cam.t);C.fov=cam.f||40;C.updateProjectionMatrix();C.updateMatrixWorld(true)}P.renderer.render(P.scene,C);x.fillStyle='#0b0b0f';x.fillRect(0,0,432,768);x.drawImage(P.renderer.domElement,0,0,432,768);C.position.copy(s[0]);C.quaternion.copy(s[1]);C.fov=s[2];C.updateProjectionMatrix();return c.toDataURL('image/jpeg',.93)};
     const h=P.her;return JSON.stringify({cam:P.cam.position.toArray(),f:P.cam.fov,phase:P.phase,S:Object.keys(P.S).join(),balls:Object.keys(P.balls[0]).join()+JSON.stringify(P.balls.map(b=>[b.x,b.z])),her:h&&Object.keys(h).join().slice(0,300),fr:P.frame.toString().slice(0,1500),A:Object.keys(P.A).join(),O:Object.keys(P.O).join(),shoot:P.shoot.toString().slice(0,500)})}"""))
    def fr(n,cam):
        d=g.evaluate("c=>snap(c)",cam); open(f'/home/claude/work/film/pool/{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    BR=dict(p=[-.02,1.02,.33],t=[-.7,.8,0],f=42)
    g.evaluate("()=>{__pool.shoot(Math.PI,1,0,0)}")
    print(g.evaluate("()=>__pool.phase"))
    for k in range(75):
        e=k/75; g.evaluate("()=>__pool.frame(%f)"%((1/30) if k<9 else 1/42)); fr(f'b{k:03d}',dict(p=[.02-.1*e,1.0+.12*e,.36-.1*e],t=[-.7,.8,0],f=42))
    for k in range(48):
        for j in range(6): g.evaluate("()=>__tick(100)")
        fr(f'n{k:03d}',None)
        if k%8==0: print(k,g.evaluate("()=>__pool.phase+' '+__pool.S.turn+' '+__pool.cine"))
