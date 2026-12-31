from playwright.sync_api import sync_playwright
O='/home/claude/work/g2/'
A=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); g=b.new_page(viewport=dict(width=390,height=760),device_scale_factor=2); g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    g.goto('http://localhost:8139/beta/index.html?safe=1',timeout=90000); g.wait_for_function("document.querySelector('#loading')?.classList.contains('done')",timeout=150000); g.wait_for_timeout(2500)
    for i,l in enumerate(['easy','normal','hard']):
        g.evaluate("[...document.querySelectorAll('button')].find(b=>/Dance Floor/.test(b.textContent)&&b.textContent.length<60).click()"); g.wait_for_timeout(5000)
        g.evaluate("i=>document.querySelectorAll('#rhpick .df-seg button')[i].click()",i); g.wait_for_timeout(900)
        if i==0:
            g.screenshot(path=O+'d_shelf.jpg',type='jpeg',quality=90)
        g.evaluate("document.querySelector('#rhpick [data-go]').click()"); g.evaluate("()=>{let on=0;window.__t=setInterval(()=>{on^=1;for(const c of ['KeyD','KeyF','KeyJ','KeyK'])for(const t of [window])t.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:c,key:c[3].toLowerCase(),bubbles:true}))},70)}")
        for n,w in enumerate([32000,1300,1300,1300]): g.wait_for_timeout(w); g.screenshot(path=f'{O}h_{l}{n}.jpg',type='jpeg',quality=92)
        g.evaluate("clearInterval(__t)")
        print(l,g.evaluate("()=>[...document.querySelectorAll('#rh button')].map(b=>b.className+'|'+(b.getAttribute('aria-label')||b.textContent).slice(0,20)).join(' ; ')"))
        g.evaluate("()=>{const b=[...document.querySelectorAll('#rh button')].find(b=>/close|leave|stop|quit|exit|✕|×/i.test((b.getAttribute('aria-label')||'')+b.textContent+b.className));b?.click()}"); g.wait_for_timeout(2500); g.evaluate("()=>{const b=[...document.querySelectorAll('#rh button,#rhend button')].find(b=>b.offsetParent&&/leave|quit|done|not now|stop|end/i.test(b.textContent));b?.click()}"); g.wait_for_timeout(3000)
