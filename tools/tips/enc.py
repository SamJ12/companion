import glob,subprocess,os
from PIL import Image,ImageChops
import numpy as np
F='/home/claude/work/film/';M='/home/claude/companion/beta/tips/m/'
def pack(name,files,size,fps,xf=6,crf=23,still=0):
    A=[np.asarray(Image.open(f).convert('RGBA').resize(size,Image.LANCZOS)).astype('float32') for f in files]
    A=[np.dstack([a[...,:3]*a[...,3:]/255,a[...,3]]) for a in A]
    if xf<0: A=A+A[::-1][1:-1]   # back and forth: no seam, no ghost
    if xf>0:   # the end melts into the beginning
        n=len(A)-xf
        for i in range(xf): k=(i+1)/(xf+1); A[i]=A[n+i]*(1-k)+A[i]*k
        A=A[:n]
    A=A[still:]+A[:still]; a=A[0]; al=a[...,3:]; Image.fromarray(np.dstack([np.where(al>0,a[...,:3]*255/np.maximum(al,1),0),al]).clip(0,255).astype('uint8')).save(M+name+'.webp',quality=86)
    w,h=size; p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w*2}x{h}','-r',str(fps),'-i','-','-c:v','libx264','-profile:v','high','-pix_fmt','yuv420p','-crf',str(crf),'-preset','veryfast','-g','24','-movflags','+faststart','-an',M+name+'.mp4'],stdin=subprocess.PIPE)
    for a in A: p.stdin.write(np.hstack([a[...,:3],np.repeat(a[...,3:],3,2)]).clip(0,255).astype('uint8').tobytes())
    p.stdin.close(); p.wait(); print(name,len(A),os.path.getsize(M+name+'.mp4')//1024,'KB')
S=lambda d:sorted(glob.glob(F+d+'/*.webp'))
import sys
for n in ['dance','dance2','talk','sing','secret','kiss','no','dress','sunny','nighty','snowy','f_happy','f_sad','f_angry','f_shy']:
    f=S('her/'+n)
    if f: pack(n,f,(540,960),18,0 if n=='dance' else -1,still={'dance':70,'dance2':45,'kiss':30}.get(n,8))
for n,src in [('cards','cards'),('heart','heart'),('mic','mic')]: pack(n,S('obj/'+src),(480,480),24,0 if n!='disco' else 0)
P=sorted(glob.glob(F+'pool/b*.jpg'))
ims=[]
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','648x1152','-r','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','22','-preset','veryfast','-movflags','+faststart',M+'pool.mp4'],stdin=subprocess.PIPE)
yy,xx=np.mgrid[0:1152,0:648]; vg=(1-.75*np.clip((np.hypot((xx-330)/420,(yy-500)/560)-.45),0,1))[...,None]
for i,f in enumerate(P):
    im=Image.open(f); im=im.crop((0,0,432,768)).resize((648,1152),Image.LANCZOS); a=np.asarray(im).astype('float32')*vg; a=np.uint8(a.clip(0,255)); p.stdin.write(a.tobytes())
    if i==14: Image.fromarray(a).save(M+'pool.webp',quality=86)
p.stdin.close(); p.wait()
t=Image.open(F+'pool/n031.jpg').resize((648,1152),Image.LANCZOS); Image.fromarray(np.uint8(np.asarray(t)*vg)).save(M+'table.webp',quality=86)
for k,(d,i) in dict(a=('dance',20),b=('dance2',40),c=('dress',40),d=('dress',10),e=('kiss',5)).items():
    f=S('her/'+d)
    if not f: continue
    im=Image.open(f[min(i,len(f)-1)]).convert('RGBA'); im=im.crop(im.getbbox()); im.thumbnail((500,760)); im.save(M+f'who-{k}.webp',quality=84)
for k in ['11','10','01','00']:
    try: Image.open(F+f'x/d{k}.png').save(M+f'd{k}.webp',quality=86)
    except Exception as e: print(k,e)
