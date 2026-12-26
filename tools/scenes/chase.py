# python3 -B tools/scenes/chase.py mfpready6 beta/scenes/toss.json mfpstride1     (toss.json must be the one of grab.py ... throw)
# Puts it all in one take: the walk, the grab and the throw as they are, then the wide stance and the recorded walk up to the bed.
import sys
FAR=4.05   # how far she still has to go when she is in her stride, in hip heights
from ready import *
from grab import soft,reach
def fade(A,B,a,b,f):   # A up to a, over f frames into B from b on; both already lie in the same place
    w=np.arange(f+1)/f; w=w*w*w*(10+w*(6*w-15)); q={}
    for k in BN: x=A[0][k][a:a+f+1]; y=B[0][k][b:]; y=y*(-1 if x[0]@y[0]<0 else 1); m=x*(1-w)[:,None]+y[:f+1]*w[:,None]; q[k]=np.concatenate([A[0][k][:a],m/np.linalg.norm(m,axis=1,keepdims=True),y[f+1:]])
    return q,np.concatenate([A[1][:a],A[1][a:a+f+1]*(1-w)[:,None]+B[1][b:b+f+1]*w[:,None],B[1][b+f+1:]])
q,p,g0=before(); q={b:v/np.linalg.norm(v,axis=1,keepdims=True) for b,v in q.items()}; i0=g0+round(CUT*FPS); O=p[i0]*[1,0,1]
hold=[k for k in keys()[0] if 1<k[0]<2.7][1][1]
def made(name,out):
    rq,rp=load(name)
    for b in rq:
        for i in range(1,len(rp)):
            if rq[b][i]@rq[b][i-1]<0: rq[b][i]*=-1
        v=soft(rq[b],2 if 'Toes' in b or 'Foot' in b else 1); rq[b]=v/np.linalg.norm(v,axis=1,keepdims=True)
    # her hand really lies on her hip and the other one hangs straight, as in the key poses
    T=np.arange(len(rp))/FPS; st=lambda a,b:(lambda x:x*x*x*(10+x*(6*x-15)))(np.clip((T-a)/(b-a),0,1)); w=st(.65,1.2)*(1-st(*out))
    for b in('rightShoulder','rightUpperArm','rightLowerArm','rightHand','leftHand'):
        have=R.from_quat(rq[b]); rq[b]=(have*R.from_rotvec((have.inv()*R.from_quat(np.repeat(hold[b][None],len(rp),0))).as_rotvec()*w[:,None])).as_quat()
        for i in range(1,len(rp)):
            if rq[b][i]@rq[b][i-1]<0: rq[b][i]*=-1
    return rq,soft(rp)+O
rq,rp=fade(made(sys.argv[1],(2.60,3.0)),made(sys.argv[3],(2.55,3.25)),62,62,12)   # the pose as it was; from the middle of the pause on, the new way out of it
f1=6; b1=6; a1=i0+b1; J=fade((q,p),(rq,rp),a1,b1,f1); print('engine off by, cm',np.round((p[a1]-rp[b1])*H*100,1))
f2=7; t2=round(ARRIVE*FPS); a2=i0+t2; b2=IN; wq,wp=onward(IN,FAR); Y=E('y',YAW); wq=dict(wq); wq['hips']=(Y*R.from_quat(wq['hips'])).as_quat(); wp=Y.apply(wp)
_,P=fk({k:v[a2:a2+1] for k,v in J[0].items()},J[1][a2:a2+1]); _,PW=fk({k:v[b2:b2+1] for k,v in wq.items()},wp[b2:b2+1]); wp=wp+(P['rightToes'][0]-PW['rightToes'][0])*[1,0,1]; print('stride off by, cm',np.round((J[1][a2]-wp[b2])*H*100,1))
q,p=fade(J,(wq,wp),a2,b2,f2); n=len(p); end=a2+f2+1
for s in('left','right'):
    _,P=fk(q,p); t=P[s+'Toes']; v=np.linalg.norm(np.gradient(t[:,[0,2]],axis=0),axis=1)*FPS*H; still=(v<.28)&(t[:,1]*H<.058); run=[]; i=a1-8
    for j in range(1,n-1):
        if still[j-1] and still[j+1]: still[j]=True
    while i<end+10:
        if still[i]:
            j=i
            while j+1<n and still[j+1]: j+=1
            if j-i>=3: run.append([i,j])
            i=j
        i+=1
    D=np.zeros((n,3)); said=[]
    for i,j in run:
        spot=t[end:max(end+1,min(j,end+4))].mean(0) if j>end else t[i:min(j+1,a1)].mean(0) if i<a1-2 else t[i:j+1].mean(0); D[i:min(j,end)+1]=((spot-t[i:min(j,end)+1])*[1,0,1]); said.append((i,j,np.round(spot[[0,2]]*H*100).tolist()))
    for (_,x),(y,_) in zip(run,run[1:]): k=(np.arange(x+1,y)-x)/(y-x); k=k**3*(10+k*(6*k-15)); D[x+1:y]=D[x]*(1-k)[:,None]+D[y]*k[:,None]
    D[:a1-6]=0; D[end:]=0; D[a1-6:end+3]=soft(D)[a1-6:end+3]; q,p=reach(q,p,s,D); print(s,'stands',said,'moved at most cm',round(float(np.abs(D).max()*H*100),1))
_,P=fk(q,p)
for k in('leftFoot','rightFoot','leftHand','rightHand','head','hips'):
    j=np.linalg.norm(np.diff(P[k],n=2,axis=0),axis=1)*H*100; top=np.argsort(-j[i0:])[:4]+i0; print('  ',k,'kinks cm',[(int(i)+1,round(float(j[i]),1)) for i in top])
for k in('leftToes','rightToes'): d=np.abs(np.diff(P[k][:,[0,2]]*H*100,axis=0)).max(1); low=P[k][1:,1]*H<.05; print('  ',k,'slides while down, worst cm a frame around the joins',round(float(d[a1:end+12][low[a1:end+12]].max()),2))
d=json.load(open(HERE+'../../beta/scenes/toss.json')); t=d['takes']['walk']; t.update(n=n,ready=round((i0+1.0*FPS)/FPS-g0/FPS,3),go=round((i0+3.45*FPS)/FPS-g0/FPS,3),q={b:np.round(q[b]*1e4).astype(int).ravel().tolist() for b in BN},p=np.round(p*1e4).astype(int).ravel().tolist())
z=lambda i:(p[i,[0,2]]-p[round(t['meet']*FPS),[0,2]])*H+np.array([-.32,3.70]); print(n,'frames; stands ready at',z(i0+60).round(2),'ends at',z(n-1).round(2),'ready',t['ready'],'go',t['go'],'end',round((n-1-g0)/FPS,2)); json.dump(d,open(sys.argv[2],'w'),separators=(',',':'))
