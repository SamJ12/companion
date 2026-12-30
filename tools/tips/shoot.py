#!/usr/bin/env python3
"""Photos for the Tips page (beta/tips/*.webp): the built-in character in the app's own photo studio, in warm light.

    python3 tools/tips/shoot.py

Run it again when the main character changes. Needs Chrome and playwright."""
import base64, functools, http.server, os, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); POSES = ['wave', 'talk', 'easy', 'laugh', 'open', 'offer', 'invite', 'back', 'shoulder']
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    g = b.new_page(viewport=dict(width=390, height=844)); g.goto(f'http://127.0.0.1:{srv.server_port}/beta/index.html?safe=1', timeout=90000)
    g.wait_for_function("document.querySelector('#loading')?.classList.contains('done')", timeout=150000); g.wait_for_timeout(4000)
    for n in POSES:
        d = g.evaluate("""async n => { const a = __av; a.paused = true; const u = [...document.querySelectorAll('script[src*="start.js"]')].length && '/beta/cover-shot.js?v=6450', S = await import(u), f = await S.take(a, n, '#ffb347', null), b = await createImageBitmap(f), c = document.createElement('canvas'); c.width = c.height = 720; c.getContext('2d').drawImage(b, 0, 0, 720, 720); return c.toDataURL('image/webp', .82); }""", n)
        out = os.path.join(ROOT, 'beta/tips', n + '.webp'); open(out, 'wb').write(base64.b64decode(d.split(',')[1])); print(n, os.path.getsize(out) // 1024, 'KB')
