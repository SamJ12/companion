# python3 tools/scenes/bake.py mfphero3 mfphip1 beta/scenes/throw.json
# Joins the recorded walk and the generated moves into one long take. Everything in hip heights around the spot where she stands at the end.
import sys
from finish import *
THROW,FIN=sys.argv[1],sys.argv[2]; FPS=30
FLIP=lambda b:b.replace('left','#').replace('right','left').replace('#','right')
def onhip(clip):   # the resting hand really lies on her hip, as in the key pose
    q,p=clip; a,x=pose(**P1); T=np.arange(len(p))/FPS; w=np.clip((T-.75)/.55,0,1); w=w*w*(3-2*w)
    for k in('rightShoulder','rightUpperArm','rightLowerArm','rightHand'):
        have=R.from_quat(q[k]); d=(have.inv()*R.from_quat(np.repeat(a[k][None],len(p),0))).as_rotvec(); q[k]=(have*R.from_rotvec(d*(w*(1 if k=='rightHand' else .75))[:,None])).as_quat()
    return q,p
def rec(c,mir=False):
    m=mv[c]; q={b:np.array(m['q'][b],float).reshape(-1,4) for b in BN}; p=np.stack([m['x'],m['y'],m['z']],1).astype(float)
    if mir: q={FLIP(b):v*[1,-1,-1,1] for b,v in q.items()}; p=p*[-1,1,1]
    return q,p
def gen(i): q,p=load(i); return q,p.copy()
def palm(clip):   # the grabbing hand keeps its palm on you all the way, exactly as in the key poses
    from scipy.spatial.transform import Slerp
    q,p=clip; W,_=fk(q,p); ts=[];rs=[]
    for t,k in SCENE:
        if .9<t<3.7: a,b=pose(**k); ts.append(t); rs.append(fk({x:a[x][None] for x in BN},b[None])[0]['rightHand'][0].as_quat())
    T=np.arange(len(p))/FPS; g=Slerp(ts,R.from_quat(rs))(np.clip(T,ts[0],ts[-1])).as_quat(); g=np.array([np.average(g[max(0,i-3):i+4],axis=0) for i in range(len(g))]); want=W['rightLowerArm'].inv()*R.from_quat(g)
    st=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((T-a)/(b-a),0,1)); w=st(.62,.98)*(1-st(3.52,3.85)); have=R.from_quat(q['rightHand']); d=(have.inv()*want).as_rotvec(); q['rightHand']=(have*R.from_rotvec(d*w[:,None])).as_quat(); print('wrist bend',np.degrees(want.magnitude())[27:108:9].round()); return q,p
def smooth(q,p,toes=2):   # the engine's numbers are rounded and tremble a little
    g=np.array([.06,.24,.4,.24,.06]); pad=lambda a:np.concatenate([a[:1]]*2+[a]+[a[-1:]]*2)
    def f(a): a=pad(a); return sum(a[k:len(a)-4+k]*g[k] for k in range(5))
    def fq(a):
        a=a.copy()
        for i in range(1,len(a)):
            if a[i]@a[i-1]<0: a[i]*=-1
        a=f(a); return a/np.linalg.norm(a,axis=1,keepdims=True)
    q={b:fq(v) for b,v in q.items()}
    for _ in range(toes):
        for b in('leftToes','rightToes','leftFoot','rightFoot'): q[b]=fq(q[b])
    return q,f(p)
class Take:
    def __init__(s): s.q=None
    def add(s,clip,a,b,yaw=0,at=None,fade=6,loop=0):
        """frames a..b of a clip, turned by yaw, laid so that her hips go on from where they are; fade: frames over which one becomes the other"""
        q,p=clip; a,b=round(a*FPS),round(b*FPS); ix=np.arange(a,min(b,len(p)-1)+1); Y=E('y',yaw); Q={k:v[ix].copy() for k,v in q.items()}; Q['hips']=(Y*R.from_quat(Q['hips'])).as_quat(); Pn=Y.apply(p[ix]*[1,1,1])
        if s.q is None: Pn=Pn-Pn[0]*[1,0,1]+(np.array(at) if at is not None else 0); s.q,s.p=Q,Pn; return s
        n=len(s.p); f=fade; J=n-f   # the new piece begins f frames before the end of the old one
        mid=f//2; off=(s.p[J+mid]-Pn[mid])*[1,0,1]
        if at=='feet':
            Wa,Pa=fk({k:v[J+mid:J+mid+1] for k,v in s.q.items()},s.p[J+mid:J+mid+1]); Wb,Pb=fk({k:v[mid:mid+1] for k,v in Q.items()},Pn[mid:mid+1]); off=np.mean([Pa[x][0]-Pb[x][0] for x in('leftFoot','rightFoot')],0)*[1,0,1]
        Pn=Pn+off; N=J+len(Pn); q2={}; w=np.clip((np.arange(len(Pn))+.5)/f,0,1); w=w*w*(3-2*w); 
        for k in BN:
            A=np.concatenate([s.q[k],np.repeat(s.q[k][-1:],max(0,N-n),0)])[J:N].copy(); B=Q[k]; sg=np.sign((A*B).sum(1)); sg[sg==0]=1; m=A*(1-w)[:,None]+B*(sg*w)[:,None]; q2[k]=np.concatenate([s.q[k][:J],m/np.linalg.norm(m,axis=1,keepdims=True)])
        v=s.p[-1]-s.p[-2]; ext=np.array([s.p[-1]+v*(i+1) for i in range(max(0,N-n))]).reshape(-1,3); A=np.concatenate([s.p,ext])[J:N]; s.p=np.concatenate([s.p[:J],A*(1-w)[:,None]+Pn*w[:,None]]); s.q=q2; return s
    @property
    def t(s): return (len(s.p)-1)/FPS
def walk(T,style,k,yaw,first,last=None):
    L=mv[style]['dur']; H0,H1=(.7,.03+L) if style=='sexy' else (.52,.04+L)
    T.add(rec('start'),first,1.8667,yaw,at=None,fade=10 if T.q is not None else 6)
    for i in range(k): a,b=(H1-L,H0) if i%2 else (H0,H1); T.add(rec(style),a,b+.1,yaw)
    T.add(rec('stop',k%2==1),0,last or 1.8667,yaw); return T
def build(style):
    T=Take(); thr=palm(smooth(*gen(THROW))); fin=onhip(smooth(*gen(FIN))); cue={}
    walk(T,style,2,0,.12,1.55); cue['throw']=T.t-.4      # she reaches while her last step settles
    T.add(thr,.10,4.9,0,at='feet',fade=12); cue['throw']=round(T.t-4.8,3); cue['walk2']=round(T.t,3)
    walk(T,style,3,182.5,.42,1.45); T.add(fin,.05,4.4,182.5,at='feet',fade=12); cue['stand']=round(T.t-4.35,3); cue['loop']=[round(T.t-3.15,3),round(T.t,3)]
    q,p=T.q,T.p; end=p[-60:].mean(0)*[1,0,1]; p=p-end; q,p=smooth(q,p,0)
    # feet: find when each stands, keep it in one place for that long, and let the steps in between make up the difference
    W,P=fk(q,p); foot={}; n=len(p); rep=[]
    for s in('left','right'):
        a=P[s+'Foot']; toe=P[s+'Toes']; mid=(a+toe)/2; v=np.linalg.norm(np.gradient(mid[:,[0,2]],axis=0),axis=1)*FPS; low=np.percentile(toe[:,1],20)
        still=(v<.45)&(toe[:,1]<low+.05)
        for i in range(1,n-1): 
            if still[i-1] and still[i+1]: still[i]=True
        runs=[];i=0
        while i<n:
            if still[i]:
                j=i
                while j+1<n and still[j+1]: j+=1
                if j-i>=3: runs.append([i,j])
                i=j
            i+=1
        if runs[0][0]>0: runs.insert(0,[0,0])
        if runs[-1][1]<n-1: runs.append([n-1,n-1])
        # the ball of the foot is what stays; the heel may lift and turn over it
        spots=[toe[i:j+1].mean(0) for i,j in runs]; D=np.zeros((n,3))
        for (i,j),sp in zip(runs,spots): D[i:j+1]=sp-toe[i:j+1]
        for (r0,r1) in zip(runs,runs[1:]):
            x,y=r0[1],r1[0]
            if y-x>1:
                k=(np.arange(x+1,y)-x)/(y-x); k=k**3*(10+k*(6*k-15)); D[x+1:y]=D[x]*(1-k)[:,None]+D[y]*k[:,None]
        g=np.array([.06,.24,.4,.24,.06]); pad=np.concatenate([D[:1]]*2+[D]+[D[-1:]]*2); D=sum(pad[k:n+k]*g[k] for k in range(5)); foot[s]=(toe+D)[:,[0,2]]
        rep.append((s,len(runs),'max pull cm',round(float(np.abs(D[:,[0,2]]).max()*H*100),1)))
    cue['end']=round((n-1)/FPS,3)
    return q,p,foot,cue,rep
if __name__=='__main__':
    out={'by':'Walk: recorded steps from beta/pool/moves.json. Grab, throw and last pose: NVIDIA Kimodo through key poses, tools/scenes','fps':FPS,'bones':BN,'takes':{}}
    for style in('sexy','walk'):
        q,p,foot,cue,rep=build(style); print(style,len(p),cue,rep,'start',np.round(p[0]*H,2),'throw',np.round(p[round(cue['throw']*30)]*H,2))
        for b in BN:
            for i in range(1,len(p)):
                if q[b][i]@q[b][i-1]<0: q[b][i]*=-1
        out['takes']['walk' if style=='walk' else 'extra']={'n':len(p),'cue':cue,'q':{b:np.round(q[b]*1e4).astype(int).ravel().tolist() for b in BN},'p':np.round(p*1e4).astype(int).ravel().tolist(),'feet':{s:np.round(foot[s]*1e4).astype(int).ravel().tolist() for s in foot}}
    import os; f=sys.argv[3]; json.dump(out,open(f,'w'),separators=(',',':')); print(os.path.getsize(f))
