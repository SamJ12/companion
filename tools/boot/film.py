"""Films the intro (beta/boot/film.json) anew: her outline, 60 times a second, from the app's own animations.

    python3 -m http.server 8139            in the repository, in a second window
    python3 tools/boot/film.py             Needs: Chrome, pip install playwright opencv-python-headless pillow numpy fonttools

Takes the words "Talk. Sing. Dance." from Inter ExtraBold as shapes, because the film runs without the page's fonts (--font <file>)."""
import base64, io, json, os, struct, sys
import cv2, numpy as np
from PIL import Image
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); sys.path.insert(0, os.path.join(ROOT, 'tools', 'tips'))
import rig
rig.JS = rig.JS.replace('W=432,H=768', 'W=620,H=1100').replace('W*1.5,H*1.5', 'W,H')
CLIPS = [('talk', 'talk_sassy', .3, 100), ('sing', 'talk_passionate', .6, 100), ('dance', 'hiphop', 1.5, 130)]
CAM = "(()=>{const a=__av,h=window.HH||(window.HH=a.bones.head.getWorldPosition(a.camera.position.clone()).y);return {p:[0,h*.75,4.5*h/1.35],t:[0,h*.56,0],fov:25}})()"
SET = "([clip,t])=>{const a=__av;a.emotion='happy';a.stopPerform?.();for(let i=0;i<30;i++)rig.step(.05);a.perform(clip,99);for(let i=0;i<20;i++)rig.step(.05);a.action.time=t;for(let i=0;i<12;i++)rig.step(1/60)}"
def grab(g):
    d = g.evaluate("()=>{const a=__av;if(a.contact)a.contact.visible=false;if(a.floor)a.floor.visible=false;rig.step(1/60);rig.shoot(" + CAM + ");return rig.c.toDataURL('image/png')}")
    return np.asarray(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA'))[..., 3]
def trace(A):
    A = cv2.GaussianBlur(cv2.resize(A, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC), (0, 0), 1.6); m = (A > 127).astype('uint8'); out = []
    for c in cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0]:
        q = cv2.approxPolyDP(c, 1.0, True)[:, 0]
        if cv2.contourArea(c) >= 60 and len(q) > 2: out.append(q.tolist())
    out.sort(key=lambda c: -len(c)); ys, xs = np.nonzero(m); top = int(ys.min()); return out, [int(xs[ys < top + 130].mean()), top + 75]
def pack(frames):
    b, H = bytearray(), []
    for cs, head in frames:
        H += head; b.append(len(cs))
        for c in cs:
            x0 = y0 = 0; b += struct.pack('<H', len(c))
            for x, y in c:
                for d in (x - x0, y - y0):
                    z = d * 2 if d >= 0 else -d * 2 - 1
                    while z > 127: b.append(z & 127 | 128); z >>= 7
                    b.append(z)
                x0, y0 = x, y
    return dict(n=len(frames), h=H, d=base64.b64encode(bytes(b)).decode())
def words(file):
    f = TTFont(file); gs, cm, U, out = f.getGlyphSet(), f.getBestCmap(), f['head'].unitsPerEm, {}
    for w in ('Talk.', 'Sing.', 'Dance.'):
        L, x = [], 0
        for i, c in enumerate(w):
            p = SVGPathPen(gs, ntos=lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')); gs[cm[ord(c)]].draw(TransformPen(p, (100 / U, 0, 0, -100 / U, 0, 0))); L.append([round(x, 2), p.getCommands()]); x += gs[cm[ord(c)]].width * 100 / U - (12 if w[i:i + 2] == 'Ta' else 5)
        out[w] = dict(w=round(x + 5, 2), l=L)
    return out
if __name__ == '__main__':
    font = sys.argv[sys.argv.index('--font') + 1] if '--font' in sys.argv else '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'; film = {}
    with sync_playwright() as p:
        b, g = rig.start(p, (600, 1000))
        for name, clip, at, n in CLIPS: g.evaluate(SET, [clip, at]); film[name] = pack([trace(grab(g)) for _ in range(n)]); print(name, n)
        b.close()
    film['words'] = words(font); json.dump(film, open(os.path.join(ROOT, 'beta/boot/film.json'), 'w'), separators=(',', ':'))
