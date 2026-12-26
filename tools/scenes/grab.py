# python3 -B tools/scenes/grab.py beta/scenes/grab.json          the grab and the lift
# python3 -B tools/scenes/grab.py beta/scenes/toss.json throw    and on: she turns and throws you, to the end of the move
# "Walk to me" and, just before her last recorded moment, the grab and the lift of mfphero3 (NVIDIA Kimodo through key poses). Both her feet
# are on the floor where one goes over into the other, so both stay exactly where they are until she steps in.
import sys
from walk import *
from scipy.spatial.transform import Slerp
def soft(a,n=1):
    g=np.array([.06,.24,.4,.24,.06])
    for _ in range(n): x=np.concatenate([a[:1]]*2+[a]+[a[-1:]]*2); a=sum(x[k:len(x)-4+k]*g[k] for k in range(5))
    return a
def grab():
    q,p=load('mfphero3'); q={b:v.copy() for b,v in q.items()}
    for b in q:
        for i in range(1,len(p)):
            if q[b][i]@q[b][i-1]<0: q[b][i]*=-1
        v=soft(q[b],3 if 'Toes' in b or 'Foot' in b else 1); q[b]=v/np.linalg.norm(v,axis=1,keepdims=True)
    p=soft(p); W,_=fk(q,p); T=np.arange(len(p))/FPS; ts=[];rs=[]   # her palm stays on you, as in the key poses
    for t,k in SCENE:
        if .9<t<3.7: a,b=pose(**k); ts.append(t); rs.append(fk({x:a[x][None] for x in BN},b[None])[0]['rightHand'][0].as_quat())
    g=Slerp(ts,R.from_quat(rs))(np.clip(T,ts[0],ts[-1])).as_quat(); g=np.array([np.average(g[max(0,i-3):i+4],axis=0) for i in range(len(g))]); want=W['rightLowerArm'].inv()*R.from_quat(g); st=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((T-a)/(b-a),0,1)); w=st(.62,.98)*(1-st(3.55,3.95))
    have=R.from_quat(q['rightHand']); q['rightHand']=(have*R.from_rotvec((have.inv()*want).as_rotvec()*w[:,None])).as_quat(); return q,p
def reach(q,p,s,D):   # carry a foot by D (hip heights); the knee keeps its direction, the foot its angle
    W,P=fk(q,p); q=dict(q); U,L_,F=[q[s+x].copy() for x in('UpperLeg','LowerLeg','Foot')]
    for i in np.flatnonzero(np.linalg.norm(D,axis=1)>1e-5):
        A,K,E_=P[s+'UpperLeg'][i],P[s+'LowerLeg'][i],P[s+'Foot'][i]; T=E_+D[i]; e0=nz(E_-A); d=nz(T-A); turn=R.align_vectors(d[None],e0[None])[0]; pole=turn.apply(K-A); K1,T1=two(A,T,np.linalg.norm(K-A),np.linalg.norm(E_-K),pole)
        wu=R.align_vectors(nz(K1-A)[None],nz(K-A)[None])[0]*W[s+'UpperLeg'][i]; lo=W[s+'LowerLeg'][i]; wl=R.align_vectors(nz(T1-K1)[None],nz(E_-K)[None])[0]*lo
        U[i]=(W['hips'][i].inv()*wu).as_quat(); L_[i]=(wu.inv()*wl).as_quat(); F[i]=(wl.inv()*W[s+'Foot'][i]).as_quat()
    q[s+'UpperLeg'],q[s+'LowerLeg'],q[s+'Foot']=U,L_,F; return q,p
if __name__=='__main__':
    q,p,cue=build('walk'); n0=len(p); G=grab(); f=16; a=n0-1-f-round(.05*n0)+4; b=3; ALL=len(sys.argv)>2; END=len(G[1])-1 if ALL else 78   # a: where the grab begins to come in, before her last 5 %
    # her hips: the grab is laid so that her two feet are where they are
    _,P0=fk({k:v[-1:] for k,v in q.items()},p[-1:]); _,P1=fk({k:v[b:b+1] for k,v in G[0].items()},G[1][b:b+1]); off=np.mean([P0[x][0]-P1[x][0] for x in('leftToes','rightToes')],0)*[1,0,1]
    print('feet apart where they meet, cm',{x:np.round((P0[x][0]-P1[x][0]-off)*H*100,1).tolist() for x in('leftToes','rightToes')})
    g=(G[0],G[1]+off); w=np.arange(f+1)/f; w=w*w*w*(10+w*(6*w-15)); A={}
    for k in BN:
        x=q[k][a:a+f+1]; y=g[0][k][b:END+1]; y=y*(-1 if x[0]@y[0]<0 else 1); m=x*(1-w)[:,None]+y[:f+1]*w[:,None]; A[k]=np.concatenate([q[k][:a],m/np.linalg.norm(m,axis=1,keepdims=True),y[f+1:]])
    hp=np.concatenate([p[:a],p[a:a+f+1]*(1-w)[:,None]+g[1][b:b+f+1]*w[:,None],g[1][b+f+1:END+1]]); q,p=A,hp; n=len(p); _,P=fk(q,p)
    for s in('left','right'):
        t=P[s+'Toes']; v=np.linalg.norm(np.gradient(t[:,[0,2]],axis=0),axis=1)*FPS*H; low=t[:,1]*H; run=[];i=a
        still=(v<.30)&(low<.055); first=next(i for i in range(a,n) if v[i]<.12 and low[i]); still[a:first]=False; still[first:a+f-2]=True   # her last step still comes to rest by itself
        while i<n:
            if still[i]:
                j=i
                while j+1<n and still[j+1]: j+=1
                if j-i>=3: run.append([i,j])
                i=j
            i+=1
        if s=='left': turnend=a-b+round(4.02*FPS); run=[[first,min(n-1,turnend)]]+[x for x in run if x[0]>turnend+2]   # this one stays where it is and only turns on its toes
        run[-1][1]=n-1 if n-1-run[-1][1]<4 else run[-1][1]; D=np.zeros((n,3)); where=[]
        for k,(i,j) in enumerate(run): spot=t[first] if k==0 else t[i:j+1].mean(0); where.append((i,j)); D[i:j+1]=(spot-t[i:j+1])*[1,0,1]
        for (_,x),(y,_) in zip(run,run[1:]): k=(np.arange(x+1,y)-x)/(y-x); k=k**3*(10+k*(6*k-15)); D[x+1:y]=D[x]*(1-k)[:,None]+D[y]*k[:,None]
        if run[-1][1]<n-1: D[run[-1][1]+1:]=D[run[-1][1]]
        D[a:]=soft(D)[a:]; D[first-3:first]=D[first-3:first]*np.array([.25,.5,.75])[:,None]; D[:first-3]=0; q,p=reach(q,p,s,D); print(s,'stands',where,'moved at most cm',round(float(np.abs(D).max()*H*100),1))
    W,P=fk(q,p)
    for k in('leftToes','rightToes'):
        t=P[k]*H*100; print(k,'x',np.round(t[a:n:6,0],1).tolist(),'z',np.round((t[a:n:6,2]-t[a,2]),1).tolist())
    for k in('leftFoot','rightFoot','rightHand','head','hips'):
        j=np.linalg.norm(np.diff(P[k],n=2,axis=0),axis=1)*H*100; top=np.argsort(-j[a-4:])[:3]+a-4; print('  ',k,'kinks cm',[(int(i)+1,round(float(j[i]),1)) for i in top])
    if ALL:
        v=np.gradient(P['rightHand'],axis=0)*FPS*H
        for g_ in np.arange(3.1,3.95,.067): i=a-b+round(g_*FPS); print('   hand at',round(float(g_),2),'pos',np.round((P['rightHand'][i]-P['hips'][a+f])*H,2),'speed m/s',np.round(v[i],1))
    cue={'walk':cue,'grab':round((a-b)/FPS,4),'meet':round((a+f)/FPS,4)}; h=P['rightHand'][:,1]*H; print(n,'frames',cue,'hand height at the neck',round(float(h[a-b+42]),2),'lifted to',round(float(h[-1]),2))
    json.dump({'by':'Walk: recorded. Grab: NVIDIA Kimodo. Joined by tools/scenes/grab.py','fps':FPS,'bones':BN,'takes':{'walk':{'n':n,'cue':[cue['walk'][0],cue['walk'][1]],'grab':cue['grab'],'meet':cue['meet'],'q':{b:np.round(q[b]*1e4).astype(int).ravel().tolist() for b in BN},'p':np.round(p*1e4).astype(int).ravel().tolist()}}},open(sys.argv[1],'w'),separators=(',',':'))
