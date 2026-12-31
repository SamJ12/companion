from playwright.sync_api import sync_playwright
import json,sys
O='/home/claude/work/g3/'
A=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']
LAB="""()=>[...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.width>8&&h&&(e.contains(h)||h.contains(e))}).map(e=>{const r=e.getBoundingClientRect();return (e.id||String(e.className).slice(0,10))+'='+(e.getAttribute('aria-label')||e.textContent).trim().slice(0,26)+'@'+Math.round((r.left+r.width/2)/3.9)+','+Math.round((r.top+r.height/2)/7.6)}).join(' ; ')"""
F=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
    def boot():
        g=b.new_page(viewport=dict(width=390,height=760),device_scale_factor=2); g.on('pageerror',lambda e:print('ERR',str(e)[:160]))
        g.goto('http://localhost:8139/beta/index.html?safe=1',timeout=90000); g.wait_for_function("document.querySelector('#loading')?.classList.contains('done')",timeout=150000); g.wait_for_timeout(3000); return g
    g=boot()
    def s(n,lab=0):
        g.screenshot(path=O+n+'.jpg',type='jpeg',quality=90); F.append(n)
        if lab: print(n,g.evaluate(LAB)[:900])
    CARDS=[('a','Nova','Sings while she cooks.','Luna Park',4.8,212,'sunny'),('b','Mira','Quiet, until you ask about stars.','Studio Ten',4.6,96,'talk'),('c','Shibu','Sweet, playful, curious.','Sam',4.9,341,'f_happy'),('d','Juno','Always up for a dance.','Luna Park',4.5,58,'kiss')]
    g.evaluate("()=>{for(const i of ['redbtn','fpbtn'])document.getElementById(i)?.style.setProperty('display','none','important')}")
    def leave(k,n,w=1800,lab=0):
        g.evaluate("k=>{__tips.show();setTimeout(()=>__tips.leave(k),300)}",k); g.wait_for_timeout(1000+w); s(n,lab)
    g.evaluate("window.__castDoor.sheet('home')"); g.wait_for_timeout(1500); s('main')
    for k,n in [('fit','cast'),('place','scene'),('quality','visuals'),('brain','brain'),('voice','voice'),('music','music'),('subs','subs'),('mode','mode')]:
        leave(k,n); g.evaluate("window.__castDoor.sheet('home')"); g.wait_for_timeout(700)
    leave('mood','bond',2500)
    for q,n in [(520,'bond2'),(1100,'bond3'),(1700,'bond4')]:
        g.evaluate("y=>{const e=[...document.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+200&&/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.offsetParent&&e.textContent.includes('Moments')).pop();if(e)e.scrollTop=y}",q); g.wait_for_timeout(1200); s(n)
    print('BOND',g.evaluate("document.querySelector('#sh-bond')?.innerText.replace(/\\s+/g,' ').slice(0,1600)"))
    g.evaluate("document.querySelector('#bthoughts')?.click()"); g.wait_for_timeout(1800); s('thoughts'); g.close(); g=boot()
    g.evaluate("window.__castDoor.sheet('chars')"); g.wait_for_timeout(900); g.evaluate("document.querySelector('#newchar').click()"); g.wait_for_timeout(1800); s('newchar')
    print('NEW',g.evaluate("[...document.querySelectorAll('h2,h3')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()).join('|')")); g.close(); g=boot()
    # the store, with sample characters
    import re
    def route(r):
        u=r.request.url
        if '/f/' in u:
            m=re.search('/f/(.)/',u); f=[c for c in CARDS if c[0]==m[1]][0][6]
            im=Image.open('/home/claude/companion/beta/tips/m/'+f+'.webp').convert('RGBA'); bg=Image.new('RGBA',im.size,{'a':'#8a5a3a','b':'#3a5a7a','c':'#6a3a5a','d':'#4a6a4a'}[m[1]]); bg.alpha_composite(im); bg.convert('RGB').save('/tmp/c.jpg',quality=90)
            return r.fulfill(status=200,content_type='image/jpeg',body=open('/tmp/c.jpg','rb').read(),headers={'access-control-allow-origin':'*'})
        L=[dict(id=c[0],name=c[1],about=c[2],maker=dict(id='m'+c[0],name=c[3]),by=c[3],stars=c[4],rating=c[4],sum=round(c[4]*20),count=20,ratings=20,downloads=c[5],topics=['Anime','Original'],shots=['1.jpg','2.jpg','3.jpg'],photos=['1.jpg','2.jpg','3.jpg'],model='m.vrm',bytes=21000000,at=1766900000000+i*86400000,created=1766900000000,adult=False,**{'from':'Original'}) for i,c in enumerate(CARDS)]
        b=L if u.endswith('/list') else next((x for x in L if '/c/'+x['id'] in u),{})
        r.fulfill(status=200,content_type='application/json',body=json.dumps(b),headers={'access-control-allow-origin':'*','access-control-allow-headers':'*'})
    from PIL import Image
    g.route('**/companion-browse.*/**',route); g.evaluate("__browse.show()"); g.wait_for_timeout(4500); s('browse')
    try: g.evaluate("document.querySelector('#brw [data-one],#brw .c,#brw [data-c]')?.click()"); g.wait_for_timeout(2500); s('browse2')
    except Exception as e: print(e)
    print('BRW',g.evaluate("document.querySelector('#brw')?.innerText.slice(0,700)")); g.close(); g=boot()
    for nm,xy in [('Mind Cards',(290,420)),('Karaoke',(100,640))]:
        g.evaluate("window.__hub?.open()"); g.wait_for_timeout(4000); g.mouse.click(*xy); g.wait_for_timeout(3000); g.evaluate("[...document.querySelectorAll('.gh-cta')].find(e=>e.offsetParent)?.click()"); n=nm.split()[0].lower()
        for t in range(3): g.wait_for_timeout(5000); s(n+'_'+str(t),t==2)
        if n=='mind':
            g.evaluate("[...document.querySelectorAll('#gpick button')].filter(e=>e.offsetParent).pop()?.click()"); g.wait_for_timeout(9000); s('mind_3',1)
        g.close(); g=boot()
from PIL import Image
c=9; o=Image.new('RGB',(c*212,((len(F)+c-1)//c)*414))
for i,n in enumerate(F): o.paste(Image.open(O+n+'.jpg').resize((208,406)),(i%c*212,i//c*414))
o.save(O+'s.png'); print(list(enumerate(F)))
