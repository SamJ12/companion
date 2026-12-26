# Cleans the climb (climb.py): what touches something stays where it touches it, nothing sinks into the bed, and the push-off gets its time.
# python3 -B tools/scenes/settle.py mfpclimba11 out.json [60]
from climb import *
from scipy.ndimage import gaussian_filter1d as gs
from scipy.spatial.transform import Slerp
O=ST*[1,0,1]; TOP=.59; EDGE=-1.80
s5=lambda a,b,x:(lambda r:r**3*(10+r*(6*r-15)))(np.clip((x-a)/(b-a),0,1))
def plants(P,legs,lift,y=None):
    """a track that stands still between steps. legs: (from, to, place) ; between them it moves over in an arc"""
    n=len(P); T=P.copy(); 
    for (a,b,x),nx in zip(legs,legs[1:]+[None]):
        T[a:b+1]=x
        if nx: c=nx[0]; r=s5(b,c,np.arange(b,c+1))[:,None]; T[b:c+1]=x*(1-r)+nx[2]*r; T[b:c+1,1]+=lift*np.sin(np.pi*r[:,0])**1.0
    return T
def clean(id):
    q,p=load(id); n=len(p); f=np.arange(n)
    for b in q:
        for i in range(1,n):
            if q[b][i]@q[b][i-1]<0: q[b][i]*=-1
        v=gs(q[b],1.6 if 'Toes' in b or 'Foot' in b else 1.1,axis=0,mode='nearest'); q[b]=v/np.linalg.norm(v,axis=1,keepdims=True)
    p=gs(p,1.1,axis=0,mode='nearest'); W,P=fk(q,p); X={b:P[b]*H+O for b in BN}
    G=C_
    # 1 feet on the floor
    for s in('left','right'):
        D=np.zeros((n,3)); t=X[s+'Toes']; runs=G['floor'][s]
        for a,b in runs: D[a:b+1]=(np.median(t[a:b+1],0)-t[a:b+1])*[1,0,1]
        for (a,b),(c,d) in zip(runs,runs[1:]): r=s5(b,c,np.arange(b,c+1))[:,None]; D[b:c+1]=D[b]*(1-r)+D[c]*r
        b=runs[-1][1]; e=b+9; r=s5(b,e,np.arange(b,e+1))[:,None]; D[b:e+1]=D[b]*(1-r); D=gs(D,1.5,axis=0,mode='nearest'); q,p=reach(q,p,s,D/H)
    W,P=fk(q,p); X={b:P[b]*H+O for b in BN}
    # 2 knees on the mattress: where they stand, then the hips that fit
    end=n-4; kt={}; w={}
    for s in('left','right'):
        k=X[s+'LowerLeg']; g=G['knee'][s]; pl=[]
        for a,b in g: x=np.median(k[a:min(b,n-1)+1],0); x[1]=KN+.005; pl.append((a,min(b,n-1),x))
        kt[s]=plants(k,pl,.045); kt[s][:g[0][0]]=pl[0][2]; w[s]=s5(g[0][0]-G['land'],g[0][0],f)
    q0={b:v.copy() for b,v in q.items()}; hip=X['hips'].copy(); D=np.zeros((n,3)); l1=np.linalg.norm(L['leftLowerLeg'])
    for i in range(n):
        ww=[w['left'][i],w['right'][i]]
        if max(ww)<=0: continue
        d=np.zeros(3)
        for _ in range(60):
            for s,x in zip(('left','right'),ww):
                a=hip[i]+d+W['hips'][i].apply(L[s+'UpperLeg']); v=a-kt[s][i]; e=np.linalg.norm(v); d=d-v/e*(e-l1)*x*.5
        D[i]=d
    D=gs(D,2.2,axis=0,mode='nearest'); p=p+D/H; X={b:X[b]+D for b in BN}
    for s in('left','right'):
        for i in range(n):
            x=w[s][i]
            if x<=0: continue
            A=X[s+'UpperLeg'][i]; k0=X[s+'LowerLeg'][i]; kn=k0*(1-x)+kt[s][i]*x; kn=A+nz(kn-A)*l1
            U=W[s+'UpperLeg'][i]; al,_=R.align_vectors([nz(kn-A)],[nz(k0-A)]); U2=al*U; an=X[s+'Foot'][i]; l2=np.linalg.norm(L[s+'Foot'])
            Lw=W[s+'LowerLeg'][i]; d0=nz(Lw.apply(L[s+'Foot'])); a2=kn+d0*l2
            fl=TOP+.052; yy=fl+max(0,a2[1]-fl)*(1-x*G['flat'](i))
            if a2[2]<EDGE+.12 or a2[1]<fl: a2=kn+np.array([a2[0]-kn[0],0,a2[2]-kn[2]]); a2=kn+nz(V(a2[0]-kn[0],0,a2[2]-kn[2]))*np.sqrt(l2*l2-min(l2*.99,abs(yy-kn[1]))**2)+V(0,yy-kn[1],0) if x>=1 else kn+nz(d0*(1-x)+x*nz(nz(V(d0[0],0,d0[2]))*np.sqrt(max(1e-6,1-((yy-kn[1])/l2)**2))+V(0,(yy-kn[1])/l2,0)))*l2
            al,_=R.align_vectors([nz(a2-kn)],[d0]); L2=al*Lw; q[s+'UpperLeg'][i]=(W['hips'][i].inv()*U2).as_quat(); q[s+'LowerLeg'][i]=(U2.inv()*L2).as_quat()
            F=W[s+'Foot'][i]; toe=nz(F.apply(L[s+'Toes'])); want=nz(nz(a2-kn)+V(0,-.10,0)); y=x*G['flat'](i); al,_=R.align_vectors([want],[toe]); al=R.from_rotvec(al.as_rotvec()*y); q[s+'Foot'][i]=(L2.inv()*al*F).as_quat()
    # 3 hands
    W,P=fk(q,p); X={b:P[b]*H+O for b in BN}
    for s,sg in(('left',1),('right',-1)):
        h=X[s+'Hand']; g=G['hand'][s]; pl=[]
        for a,b in g: x=np.median(h[a:min(b,n-1)+1],0); x[1]=TOP+over_(x)+.035; pl.append((a,min(b,n-1),x))
        T=plants(h,pl,.04); a0=g[0][0]; r=s5(a0-14,a0,f)[:,None]; T=h*(1-r)+T*r; T[:,1]=np.where(f<a0,np.maximum(T[:,1],TOP+.05+.0*f),T[:,1]); T=gs(T,1.2,axis=0,mode='nearest')
        la,lb=np.linalg.norm(L[s+'LowerArm']),np.linalg.norm(L[s+'Hand'])
        for i in range(n):
            if i<a0-14: continue
            A=X[s+'UpperArm'][i]; K0=X[s+'LowerArm'][i]; K,E2=two(A,T[i],la,lb,K0-(A+h[i])/2); m1,_=R.align_vectors([nz(K-A)],[nz(K0-A)]); U=m1*W[s+'UpperArm'][i]; v=nz(h[i]-K0); m2,_=R.align_vectors([nz(E2-K)],[v]); Lw=m2*W[s+'LowerArm'][i]; hd=W[s+'Hand'][i]
            q[s+'UpperArm'][i]=(W[s+'Shoulder'][i].inv()*U).as_quat(); q[s+'LowerArm'][i]=(U.inv()*Lw).as_quat()
            fd=hd.apply([sg,0,0]); pd=hd.apply([0,-1,0]); rr=s5(a0-10,a0+2,i); fw=nz(FW+LF*(-.22*sg)+V(0,-.16,0)); pn=V(0,-1,0); tgt=aim(V(sg,0,0),V(0,-1,0),fw,pn-fw*(fw@pn)); al=(tgt*hd.inv()).as_rotvec(); q[s+'Hand'][i]=(Lw.inv()*R.from_rotvec(al*rr)*hd).as_quat()
    for b in q:
        for i in range(1,n):
            if q[b][i]@q[b][i-1]<0: q[b][i]*=-1
        v=gs(q[b],.9,axis=0,mode='nearest'); q[b]=v/np.linalg.norm(v,axis=1,keepdims=True)
    return q,p
import re
PROFILE=[[.16,.10,.10],[.24,.20,.17],[.40,.215,.205],[.60,.185,.180],[.80,.175,.165],[.98,.195,.17],[1.10,.195,.14],[1.30,.18,.11],[1.45,.16,.02]]
def over_(x): s=float((x-EY)@D); return float(np.interp(s,[a[0] for a in PROFILE],[a[2] for a in PROFILE]))
C_=dict(floor={'left':[(0,37)],'right':[(0,17),(25,33)]},knee={'right':[(50,63),(80,200)],'left':[(56,72),(90,200)]},land=13,flat=lambda i:float(s5(54,72,i)),
        hand={'right':[(38,58),(70,200)],'left':[(44,66),(80,200)]})
RATE=lambda x:1-.36*np.exp(-((x-41)/8.5)**2)-.0*x     # the push-off takes its time
def warp(q,p,fps):
    n=len(p); t=[4.]; 
    while t[-1]<n-5: t.append(t[-1]+30/fps*RATE(t[-1]))
    t=np.array(t[:-1]); m=np.arange(n); from scipy.interpolate import CubicSpline
    Q={b:Slerp(m,R.from_quat(q[b]))(t).as_quat() for b in q}; return Q,CubicSpline(m,p)(t),t
if __name__=='__main__':
    q,p=clean(sys.argv[1]); fps=int(sys.argv[3]) if len(sys.argv)>3 else 60; Q,P1,t=warp(q,p,fps); W,P=fk(Q,P1)
    json.dump([{'P':{b:(P[b][i]*H+O).round(4).tolist() for b in BN},'W':{b:W[b][i].as_quat().round(4).tolist() for b in BN}} for i in range(len(P1))],open(sys.argv[2],'w')); print(len(P1)/fps,'s')
    for b in('hips','head','rightLowerLeg','leftLowerLeg','rightFoot','leftFoot','rightHand','leftHand','rightLowerArm','leftLowerArm'):
        x=P[b]*H; j=np.linalg.norm(np.diff(x,n=2,axis=0),axis=1)*100*(fps/60)**2; k=np.argsort(-j)[:3]; print(b.ljust(14),'lowest',round(float(x[len(x)//2:,1].min()),2),'kinks',[(int(t[i+1]),round(float(j[i]),2)) for i in k])
    # into the scene: she goes on from exactly where she stands. `touch`: what touches what and when, in seconds from there; scene-contact.js fits it to other bodies
    if len(sys.argv)>4 and sys.argv[4]=='join':
        T_,k,a,p0=source(HERE+'../../beta/scenes/toss.json'); stay=len(p0); Y=P1+(p0[-1]-P1[0])*[1,0,1]; f=8; fw=s5(0,f,np.arange(f+1)); O2=O; out={}
        for b in BN:
            y=Q[b].copy(); x=a[b][-1:]
            for i in range(len(y)):
                if y[i]@(x[0] if i==0 else y[i-1])<0: y[i]*=-1
            m=x*(1-fw)[:,None]+y[:f+1]*fw[:,None]; out[b]=np.concatenate([a[b][:-1],m/np.linalg.norm(m,axis=1,keepdims=True),y[f+1:]])
        Pn=np.concatenate([p0[:-1],p0[-1:]*(1-fw)[:,None]+Y[:f+1]*fw[:,None],Y[f+1:]]); sec=lambda g:round(float(np.interp(g,t,np.arange(len(t))/fps)),3); _,PP=fk(q,p); XX={b:PP[b]*H+O for b in BN}
        def places(bone,runs):
            r=[]
            for a_,b_ in runs: m=min(b_,len(p)-5); x=np.median(XX[bone][a_:m+1],0)-EY; r.append([sec(a_),sec(m) if b_<150 else 99,round(float(x@D),3),round(float(-(x@LF)),3)])
            return r
        k['touch']={'knee':{s:places(s+'LowerLeg',C_['knee'][s]) for s in('left','right')},'hand':{s:places(s+'Hand',C_['hand'][s]) for s in('left','right')},'land':[round(sec(C_['knee'][s][0][0])-sec(C_['knee'][s][0][0]-C_['land']),3) for s in('left','right')],'flat':[sec(54),sec(72)],'lift':[1.0,1.5]}
        for r in k['touch']['hand'].values(): r[0][3],r[1][3]=np.sign(r[0][3])*.125,np.sign(r[0][3])*.105   # on you, not beside you
        k['touch']['hand']['left'][0][::2]=[1.7,.80]; k['touch']['hand']['right'][0][::2]=[1.42,.90]   # they land when every body can reach that far
        k.update(n=len(Pn),stay=stay,q={b:np.round(out[b]*1e4).astype(int).ravel().tolist() for b in BN},p=np.round(Pn*1e4).astype(int).ravel().tolist()); json.dump(T_,open(HERE+'../../beta/scenes/toss.json','w'),separators=(',',':')); print(k['n'],stay,json.dumps(k['touch']))
