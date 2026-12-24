"""Makes a test song: a sample voice (or none) over a made-up backing. testsong.py VOICE OUT.wav [TIMES]"""
import numpy as np, librosa, soundfile as sf, sys
sr=44100
v=np.zeros(sr*20) if sys.argv[1]=="none" else librosa.load(sys.argv[1],sr=sr)[0]; v=v/(np.abs(v).max()+1e-9)*.6
v=np.tile(np.pad(v,(0,sr*2)),int(sys.argv[3])) if len(sys.argv)>3 else v
lead=int(sr*2.0); n=len(v)+lead+sr*2; t=np.arange(n)/sr; L=np.zeros(n); R=np.zeros(n)
rng=np.random.default_rng(1); beat=60/100
for k in range(int(n/sr/beat)):
    i=int(k*beat*sr); m=min(n-i,int(.25*sr)); q=np.arange(m)/sr
    d=np.sin(2*np.pi*(50*q+18*(1-np.exp(-q*30))/1))*np.exp(-q*14)*.6 if k%2==0 else rng.normal(size=m)*np.exp(-q*25)*.25
    L[i:i+m]+=d; R[i:i+m]+=d
ch=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]]
for k in range(int(n/sr/(4*beat))+1):
    i=int(k*4*beat*sr); m=min(n-i,int(4*beat*sr)); 
    if m<=0: break
    q=np.arange(m)/sr
    for j,f in enumerate(ch[k%4]):
        s=sum(np.sin(2*np.pi*f*h*q)/h for h in (1,2,3,4))*.05*np.exp(-q*.6); L[i:i+m]+=s*(1+.3*(j-1)); R[i:i+m]+=s*(1-.3*(j-1))
    L[i:i+m]+=.12*np.sin(2*np.pi*ch[k%4][0]/4*q); R[i:i+m]+=.12*np.sin(2*np.pi*ch[k%4][0]/4*q)
L[lead:lead+len(v)]+=v; R[lead:lead+len(v)]+=v
x=np.stack([L,R],1); sf.write(sys.argv[2],x/np.abs(x).max()*.9,sr); tr=np.zeros(n); tr[lead:lead+len(v)]=v; sf.write(sys.argv[2][:-4]+'_true.wav',tr,sr)
