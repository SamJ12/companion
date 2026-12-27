"""Presses the built-in songs of the dancing game into beta/songs (see beta/song-press.js). Only needed again when a song or the
synthesizer in src/rhythm.js changes. From the project folder, after npm install:  python3 tools/songs/press.py   (needs Chrome, ffmpeg)"""
import asyncio, base64, http.server, os, shutil, subprocess, threading
from playwright.async_api import async_playwright
GAIN = 2   # the tracks are louder than a file can hold before the volume and the compressor: stored at half, played twice as loud
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
async def main():
    os.chdir(ROOT); os.makedirs('beta/songs', exist_ok=True)
    subprocess.run(['node_modules/.bin/esbuild', 'src/rhythm.js', '--bundle', '--format=esm', '--target=es2022', '--alias:module=./src/nodeshim.js', '--outfile=dev-rhythm.js', '--log-level=error'], check=True)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *a): super().__init__(*a, directory=ROOT)
        def log_message(s, *a): pass
    srv = http.server.ThreadingHTTPServer(('localhost', 0), Quiet); threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium')); pg = await b.new_page()
            await pg.goto(f'http://localhost:{srv.server_port}/tools/songs/press.html'); await pg.wait_for_function('window.ready===true')
            for i in range(3):
                r = await pg.evaluate('i=>press(i)', i); assert r['differenceDb'] < -100 and r['peak'] < GAIN, r['peak']
                for k, ch in (('all', 2), ('line', 1)):
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(r['rate']), '-ac', str(ch), '-i', '-', '-af', f'volume={1/GAIN},aresample=out_sample_fmt=s16:dither_method=triangular', '-c:a', 'flac', '-compression_level', '12', f"beta/songs/{r['id']}-{k}.flac"], input=base64.b64decode(r[k]), check=True)
                print(r['id'], f"{r['dur']:.3f} s", r['samples'], f"peak {r['peak']:.2f}", f"difference {r['differenceDb']:.0f} dB", [os.path.getsize(f"beta/songs/{r['id']}-{k}.flac") // 1000 for k in ('all', 'line')], 'kB', flush=True)
            await b.close()
    finally: srv.shutdown(); os.remove('dev-rhythm.js')
asyncio.run(main())
