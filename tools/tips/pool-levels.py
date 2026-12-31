import sys
from playwright.sync_api import sync_playwright
O='/home/claude/work/g2/'
CLOCK=open('/home/claude/work/pool.py').read().split('CLOCK="""')[1].split('"""')[0]
A=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); g=b.new_page(viewport=dict(width=432,height=768),device_scale_factor=2); g.on('pageerror',lambda e:print('ERR',str(e)[:200])); g.add_init_script(CLOCK)
    g.goto('http://localhost:8139/beta/pool/index.html',timeout=90000); g.wait_for_timeout(14000)
    g.locator('button:has-text("Start"):visible').first.click(); g.wait_for_timeout(20000); g.evaluate("window.__hold=1")
    print(g.evaluate("()=>JSON.stringify({A:__pool.A,b:Object.keys(__pool.balls[3]),view:__pool.setView.toString().slice(0,300)})"))
    # a table a few shots into the game
    g.evaluate("""()=>{const P=__pool,at={0:[.35,.12],3:[-.35,-.2],9:[-.62,.33],2:[.1,.4],11:[-.95,-.1],14:[-.2,.36],6:[.8,-.35],8:[-.7,.02]};P.S.brk=false;P.S.hand=false;P.S.groups={you:'solids',her:'stripes'};for(const b of P.balls){const p=at[b.n];if(p){b.x=p[0];b.z=p[1]}else{b.s=2}}}""")
    def tick(n):
        for _ in range(n): g.evaluate("()=>__tick(40)")
    for v in ['first','top']:
        g.evaluate("v=>__pool.setView(v)",v); tick(30)
        for l in (0,1,2):
            g.evaluate("""l=>{const P=__pool,c=P.balls[0],o=P.balls.find(b=>b.n===3),px=-1.25,pz=-.62,R=.0286,dx=px-o.x,dz=pz-o.z,d=Math.hypot(dx,dz),gx=o.x-dx/d*2*R,gz=o.z-dz/d*2*R;P.O.level=l;P.A.aim=P.A.want=Math.atan2(gz-c.z,gx-c.x);if('to' in P.A)P.A.to=P.A.aim}""",l); tick(25); g.screenshot(path=f'{O}p_{v}{l}.jpg',type='jpeg',quality=90)
    print(g.evaluate("()=>__pool.balls.map(b=>[b.n,b.x.toFixed(2),b.z.toFixed(2),b.s]).join(' | ')"))
    g.evaluate("()=>document.querySelector('#gear').click()"); tick(25); g.wait_for_timeout(600); g.screenshot(path=O+'p_set.jpg',type='jpeg',quality=90)
