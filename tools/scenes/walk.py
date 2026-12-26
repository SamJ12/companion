# python3 tools/scenes/walk.py beta/scenes/walk.json
# Standing, start, walk, stop: the recordings of Pool Night exactly as they are, laid one after the other. Nothing is generated and no foot
# is moved. The only question is where one hands over to the next: the moment is searched where both bodies look and move most alike.
import sys
from finish import *
FPS=30; FLIP=lambda b:b.replace('left','#').replace('right','left').replace('#','right')
def rec(c,mir=False,turns=0):
    m=mv[c]; q={b:np.array(m['q'][b],float).reshape(-1,4) for b in BN}; p=np.stack([m['x'],m['y'],m['z']],1).astype(float)
    for b in q:
        for i in range(1,len(p)):
            if q[b][i]@q[b][i-1]<0: q[b][i]*=-1
    if turns:   # the loop, unrolled: its last picture is its first
        L=len(p)-1; step=p[-1]*[0,0,1]-p[0]*[0,0,1]; q={b:np.concatenate([v[:L]]*turns) for b,v in q.items()}; p=np.concatenate([p[:L]+step*i for i in range(turns)])
        for b in q:
            for i in range(1,len(p)):
                if q[b][i]@q[b][i-1]<0: q[b][i]*=-1
    if mir: q={FLIP(b):v*[1,-1,-1,1] for b,v in q.items()}; p=p*[-1,1,1]
    return q,p
KEY=['hips','leftLowerLeg','rightLowerLeg','leftFoot','rightFoot','leftToes','rightToes','leftHand','rightHand','head']
def shape(c): _,P=fk(*c); return np.stack([P[b]-P['hips']*[1,0,1] for b in KEY],1)
def match(A,B,ra,rb,f):   # frames a of A and b of B from which both run alike for f frames
    X,Y=shape(A),shape(B); best=(9e9,)
    for a in ra:
        for b in rb:
            if a+f>=len(X) or b+f>=len(Y): continue
            x,y=X[a:a+f+1],Y[b:b+f+1]; e=np.abs(x-y).mean()+4*np.abs(np.diff(x,axis=0)-np.diff(y,axis=0)).mean()
            if e<best[0]: best=(e,a,b)
    return best
def join(A,B,a,b,f):   # A up to a, over f frames into B from b on; the hips keep the speed of both
    w=(np.arange(f+1)/f); w=w*w*w*(10+w*(6*w-15)); q={}
    for k in BN:
        x,y=A[0][k][a:a+f+1],B[0][k].copy(); y=y*(-1 if x[0]@y[b]<0 else 1); y2=y[b:b+f+1]; y2=y2*np.where((x*y2).sum(1)<0,-1,1)[:,None]; m=x*(1-w)[:,None]+y2*w[:,None]; q[k]=np.concatenate([A[0][k][:a],m/np.linalg.norm(m,axis=1,keepdims=True),y[b+f+1:]])
    va,vb=np.diff(A[1][a:a+f+1],axis=0),np.diff(B[1][b:b+f+1],axis=0); v=va*(1-w[1:])[:,None]+vb*w[1:][:,None]; mid=A[1][a]+np.concatenate([[[0,0,0]],np.cumsum(v,0)]); mid[:,:2]=(A[1][a:a+f+1]*(1-w)[:,None]+B[1][b:b+f+1]*w[:,None])[:,:2]
    rest=B[1][b+f+1:].copy(); rest[:,2]+=mid[-1,2]-B[1][b+f,2]; return q,np.concatenate([A[1][:a],mid,rest])
def lock(J,a,f):
    # While one recording fades into the next, the foot she stands on must not move: her hips go where that foot allows. What this shifts
    # her sideways stays for the rest of the way, so nothing slides back later.
    q,p=J; _,P=fk(q,p); n=a+f+1; toe={s:P[s+'Toes'] for s in('left','right')}; s=min(toe,key=lambda k:np.abs(np.diff(toe[k][a:n],axis=0)).sum()); d=np.diff(toe[s],axis=0)*[1,0,1]
    o='left' if s=='right' else 'right'; n=next(i for i in range(a+2,a+3*f) if toe[o][i,1]<toe[s][i,1])   # from here the other foot carries her
    w=np.zeros(len(p)-1); w[a-1:n-2]=1; w[a-3:a-1]=[.33,.67]; w[n-2]=.5; off=np.concatenate([[[0,0,0]],np.cumsum(-d*w[:,None],0)]); return q,p+off
def onward(a,far):   # already walking: the loop from its picture a on, and to a stop after about `far` hip heights
    f=8; W=rec('walk',turns=7); X=(W[0],W[1]); L=len(mv['walk']['x'])-1; best=None
    for m in(False,True):
        for h in range(1,9):
            lo=a+f+6+(h-1)*(L//2)
            if lo+L//2>=len(X[1])-f-1: continue
            e,c,d=match(X,rec('stop',m),range(lo,lo+L//2),range(0,26),f)
            z=X[1][c,2]-X[1][a,2]+mv['stop']['z'][-1]-mv['stop']['z'][d]; k=e+.05*abs(z-far)
            if best is None or k<best[0]: best=(k,e,c,d,m,z)
    k,e,c,d,m,z=best; print('  onward>stop',round(e,4),c,d,m,'goes',round(z,2)); S=rec('stop',m); S[1][:,0]+=W[1][:,0].mean()-S[1][:,0].mean(); return join(X,S,c,d,f)
def build(style,more=.6,room=.75):
    f=8; L=len(mv[style]['x'])-1; S=rec('start'); W=rec(style,turns=5); e,a,b=match(S,W,range(30,len(S[1])-f),range(L//4,L//4+L),f); J=lock(join(S,W,a,b,f),a,f); print(style,'start>walk',round(e,4),a,b)
    lo=a+f+round(L*(1.4 if style=='sexy' else more)); best=min((match(J,rec('stop',m),range(lo,lo+round(L*room)),range(0,26),f)+(m,) for m in(False,True)),key=lambda x:x[0]); e,c,d,m=best; print('  walk>stop',round(e,4),c,d,m)
    side=J[1][-1,0]-W[1][-1,0]; X=rec('stop',m); X[1][:,0]+=side; q,p=join(J,X,c,d,f); p=p-[side,0,0]; p[:,2]-=p[0,2]; return q,p,[a/FPS,c/FPS]
if __name__=='__main__':
    out={'by':'Recorded steps of beta/pool/moves.json, joined by tools/scenes/walk.py','fps':FPS,'bones':BN,'takes':{}}
    for style in('walk',):
        q,p,cue=build(style); W,P=fk(q,p)
        # how far the standing foot really carries her on this body, against how far the recording says
        t=[P[s+'Toes'] for s in('left','right')]; lo=np.where(t[0][:,1]<t[1][:,1],0,1); g=[t[lo[i]][i]-t[lo[i]][i-1] for i in range(1,len(p))]; print('  frames',len(p),'goes',round(p[-1,2],2),'standing toe drifts, cm a frame: median',round(float(np.median([abs(x[2]) for x in g])*H*100),2),'worst',round(float(max(abs(x[2]) for x in g)*H*100),2))
        for k in('leftFoot','rightFoot','leftHand','rightHand','head','hips'):
            j=np.linalg.norm(np.diff(P[k],n=2,axis=0),axis=1)*H*100; top=np.argsort(-j)[:3]; print('   ',k,'kinks cm',[(int(i)+1,round(float(j[i]),1)) for i in top])
        out['takes'][style]={'n':len(p),'cue':cue,'q':{b:np.round(q[b]*1e4).astype(int).ravel().tolist() for b in BN},'p':np.round(p*1e4).astype(int).ravel().tolist()}
    json.dump(out,open(sys.argv[1],'w'),separators=(',',':'))
