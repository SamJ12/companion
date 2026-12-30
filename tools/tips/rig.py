import base64, sys, json
from playwright.sync_api import sync_playwright
JS="""()=>{const a=__av;a.paused=true;const W=432,H=768;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
window.rig={W,H,c,x,a,step(dt){const R=a.renderer,r=R.render;R.render=()=>{};try{a.__step(dt)}finally{R.render=r}},
 shoot(cam,bg){const C=a.camera,s={p:C.position.clone(),q:C.quaternion.clone(),f:C.fov,as:C.aspect};C.clearViewOffset();C.fov=cam.fov||26;C.aspect=W/H;C.position.set(...cam.p);C.lookAt(...cam.t);if(cam.roll)C.rotateZ(cam.roll);C.updateProjectionMatrix();C.updateMatrixWorld(true);
  const sz=[a.renderer.domElement.width,a.renderer.domElement.height,a.renderer.getPixelRatio()];a.renderer.setPixelRatio(1);a.renderer.setSize(W*1.5,H*1.5,false);a.renderer.setRenderTarget(null);a.renderer.clear();a.renderer.render(a.scene,C);
  x.clearRect(0,0,W,H);if(bg)bg(x,W,H);x.imageSmoothingQuality='high';x.drawImage(a.renderer.domElement,0,0,W,H);
  C.position.copy(s.p);C.quaternion.copy(s.q);C.fov=s.f;C.aspect=s.as;C.updateProjectionMatrix();return c}};}"""
def start(p,vp=(432,768)):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=b.new_page(viewport=dict(width=vp[0],height=vp[1])); g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    g.goto('http://localhost:8139/beta/index.html?safe=1',timeout=90000); g.wait_for_function("document.querySelector('#loading')?.classList.contains('done')",timeout=150000); g.wait_for_timeout(3000); g.evaluate(JS); return b,g
def save(g,path,expr="rig.c",typ='image/png'):
    d=g.evaluate(f"()=>{expr}.toDataURL('{typ}',.92)"); open(path,'wb').write(base64.b64decode(d.split(',')[1]))
