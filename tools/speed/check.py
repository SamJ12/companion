#!/usr/bin/env python3
"""Speed check: is the app as light as before your change?

    python3 tools/speed/check.py                       your files against origin/main
    python3 tools/speed/check.py --against <branch>    against another version
    python3 tools/speed/check.py --do "<javascript>"   also measure your new feature: the code that starts it
    python3 tools/speed/check.py --slow                script at the speed of Sam's phone (no JIT); takes longer

Both versions run in the same browser on the same machine, in turns, so the comparison holds on any computer. It opens the app
with the built-in character and measures her standing, the song shelf, and a dance on Low and on Ultra.

What it can't see: the phone's graphics chip and its heat. There is no graphics chip here, so the pictures per second mean nothing
and are not shown. Draw calls and triangles are listed instead. The last word is Sam's phone.
Needs: Chrome, and `pip install playwright`.
"""
import argparse, asyncio, functools, glob, http.server, os, shutil, subprocess, sys, tempfile, threading

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
LIMIT, FLOOR = 1.15, .5      # a scene fails when it costs over 15 % and over half a millisecond a picture more
SHELF = "[...document.querySelectorAll('button')].find(b=>/Dance Floor/.test(b.textContent)&&b.textContent.length<60).click()"
SCENES = [
    ('standing',     "__av.setQuality('low')", 3, 8, None),
    ('song shelf',   SHELF, 0, 5, None),
    ('dance, Low',   "document.querySelector('#rhpick [data-go]').click()", 8, 12, None),
    ('dance, Ultra', "__av.setQuality('ultra')", 3, 12, None),
]
# counts the pictures and how long the page's own code takes for each
PROBE = """(()=>{const R=requestAnimationFrame.bind(window);let at=-1,sum=0;const P=window.__speed={f:[],on:false};
window.requestAnimationFrame=f=>R(t=>{if(P.on&&t!==at){if(at>=0)P.f.push(sum);at=t;sum=0}const a=performance.now();try{return f(t)}finally{sum+=performance.now()-a}});
P.start=()=>{P.f=[];at=-1;sum=0;P.on=true};P.stop=()=>{P.on=false;return P.f}})()"""
INFO = "(()=>{const i=__av.renderer.info;return{calls:i.render.calls,tris:i.render.triangles,textures:i.memory.textures,geometries:i.memory.geometries}})()"


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()


def serve(folder):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=folder))
    threading.Thread(target=s.serve_forever, daemon=True).start(); return s.server_address[1]


def chrome():
    for n in ('google-chrome', 'chromium', 'chromium-browser', 'chrome'):
        if shutil.which(n): return shutil.which(n)
    found = glob.glob('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'); return found[0] if found else None


async def run(p, port, a):
    flags = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] + (['--js-flags=--jitless'] if a.slow else [])
    b = await p.chromium.launch(executable_path=chrome(), args=flags); out, bad = {}, []
    try:
        c = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True); pg = await c.new_page()
        pg.on('pageerror', lambda e: bad.append(str(e)[:200])); await pg.add_init_script(PROBE)
        await pg.goto(f'http://127.0.0.1:{port}/beta/index.html?safe=1')
        try: await pg.wait_for_function('window.__danceAhead && window.__av?.vrm', timeout=180000)
        except Exception: return {}, bad + ['the app did not start: ' + str(await pg.evaluate("document.querySelector('#boot-stage')?.textContent"))]
        await asyncio.sleep(20 if a.slow else 12); cdp = await c.new_cdp_session(pg); await cdp.send('Performance.enable', {'timeDomain': 'threadTicks'})   # processor time of the page itself: other work on this computer doesn't count
        async def count():
            m = {x['name']: x['value'] for x in (await cdp.send('Performance.getMetrics'))['metrics']}; return m['LayoutCount'], m['RecalcStyleCount'], m['JSHeapUsedSize'], m['TaskDuration']
        for name, js, settle, secs, _ in SCENES + ([('your feature', a.do, 2, 10, None)] if a.do else []):
            if name == 'your feature':
                await pg.reload(); await pg.wait_for_function('window.__danceAhead && window.__av?.vrm', timeout=180000); await asyncio.sleep(12)
            try: await pg.evaluate('js=>{(0,eval)(js)}', js)
            except Exception as e: bad.append(f'{name}: {str(e)[:160]}'); continue
            await asyncio.sleep(settle); l0, s0, _h, t0 = await count(); await pg.evaluate('__speed.start()'); await asyncio.sleep(secs)
            f = await pg.evaluate('__speed.stop()'); l1, s1, heap, t1 = await count(); n = max(1, len(f)); info = await pg.evaluate(INFO)
            f.sort(); out[name] = dict(ms=(t1 - t0) * 1000 / n, peak=f[int(n * .95) - 1] if f else 0, layouts=(l1 - l0) / n, styles=(s1 - s0) / n, heap=heap / 1e6, **info)
    finally: await b.close()
    return out, bad


async def main():
    q = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    q.add_argument('--against', default='origin/main'); q.add_argument('--do'); q.add_argument('--slow', action='store_true'); q.add_argument('--rounds', type=int, default=2); a = q.parse_args()
    from playwright.async_api import async_playwright
    old = tempfile.mkdtemp(prefix='speed-'); subprocess.run(['git', 'worktree', 'add', '--detach', '-f', old, a.against], cwd=ROOT, check=True, capture_output=True)
    ports, got, bad = (serve(old), serve(ROOT)), ([], []), ([], [])
    try:
        async with async_playwright() as p:
            for r in range(a.rounds):
                for k in ((0, 1) if r % 2 == 0 else (1, 0)):
                    print(f'round {r + 1}: {("before", "now")[k]} ...', file=sys.stderr, flush=True); o, e = await run(p, ports[k], a); got[k].append(o); bad[k].extend(e)
    finally: subprocess.run(['git', 'worktree', 'remove', '--force', old], cwd=ROOT, capture_output=True)
    best = lambda k, n, f: min((o[n][f] for o in got[k] if n in o), default=None); fail = False
    print(f'\n{"":14}{"ms per picture":>20}{"slowest 5%":>18}{"layouts":>14}{"styles":>14}{"draw calls":>14}{"triangles":>20}{"textures":>12}{"memory MB":>14}')
    for n in [s[0] for s in SCENES] + (['your feature'] if a.do else []):
        def pair(f, d=0):
            x, y = best(0, n, f), best(1, n, f); t = lambda v: '-' if v is None else f'{v:.{d}f}'; return f'{t(x)} > {t(y)}'
        x, y = best(0, n, 'ms'), best(1, n, 'ms'); slow = x is not None and y is not None and y > x * LIMIT and y - x > FLOOR; gone = x is not None and y is None; fail |= slow or gone
        print(f'{n:14}{pair("ms", 1):>20}{pair("peak", 1):>18}{pair("layouts", 1):>14}{pair("styles", 1):>14}{pair("calls"):>14}{pair("tris"):>20}{pair("textures"):>12}{pair("heap"):>14}  {"SLOWER" if slow else "BROKEN" if gone else "ok"}')
    new = [e for e in dict.fromkeys(bad[1]) if e not in bad[0]]
    for e in new: print('new error:', e)
    print('\nNOT READY: find what got heavier or broke before you release.' if fail or new else '\nOK here. Now it needs Sam\'s phone.'); sys.exit(1 if fail or new else 0)

asyncio.run(main())
