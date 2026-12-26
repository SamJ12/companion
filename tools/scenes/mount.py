# The pin: from where she stops at the bed she climbs on, swings a leg over you, drops her weight and holds you down with both hands.
# python3 -B tools/scenes/mount.py ask                                 key poses to the engine (mfpmount10..), back on the branch `motions`
# python3 -B tools/scenes/mount.py join mfpmount11 beta/scenes/toss.json   (after chase.py)
import sys
from ready import *
from grab import soft,reach
WORLD=lambda t,p,i:(p[i]-p[round(t['meet']*FPS)]*[1,0,1])*H+np.array([-.32,0,3.70])   # clip -> metres of the room
BEDTOP=.60; EYE=V(-.755,.76,-2.86); TOFOOT=nz(V(.292,0,.956)); FACE=-TOFOOT; YA=np.degrees(np.arctan2(FACE[0],FACE[2])); LEFT=E('y',YA).apply(V(1,0,0)); RIGHT=-LEFT
SEAT=EYE*[1,0,1]+TOFOOT*.66   # under her: your stomach
def kneel(q,W,P,s,knee,back,point=.9):
    """thigh to a knee on the bed, shin along `back`, the foot stretched"""
    A=P[s+'UpperLeg']; l1=np.linalg.norm(L[s+'LowerLeg']); d=nz(V(*knee)-A); K=A+d*l1; b=nz(V(*back)); ax=np.cross(d,b); ax=nz(ax)
    U=aim(L[s+'LowerLeg'],V(1,0,0),d,ax); Lw=aim(L[s+'Foot'],V(1,0,0),b,ax); W[s+'UpperLeg']=U; W[s+'LowerLeg']=Lw; F=Lw*E('x',55*point); P[s+'LowerLeg']=K; P[s+'Foot']=K+Lw.apply(L[s+'Foot'])
    q[s+'UpperLeg']=(W['hips'].inv()*U).as_quat(); q[s+'LowerLeg']=(U.inv()*Lw).as_quat(); q[s+'Foot']=(Lw.inv()*F).as_quat(); q[s+'Toes']=E('x',8).as_quat(); return K
def full(k):
    k=dict(k); kn={s:k.pop(s,None) for s in('kl','kr')}; dummy=dict(rf=(.1,0,180),lf=(-.1,0,180)); q,p=pose(**{**dummy,**k}); W,P=fk({b:v[None] for b,v in q.items()},p[None]); W={b:w[0] for b,w in W.items()}; P={b:x[0]*H for b,x in P.items()}
    for s,n in(('left','kl'),('right','kr')):
        if kn[n]: got=kneel(q,W,P,s,*kn[n]); 
        if kn[n]: k[n]=np.linalg.norm(got-V(*kn[n][0]))
    return q,p,{n:round(float(k[n])*100,1) for n in('kl','kr') if n in k}
at=lambda f=0,l=0,y=0:SEAT+FACE*f+LEFT*l+V(0,y,0)   # places as she sits: ahead (to your head), to her left, up
CH=at(.33,.155,.81); CR=at(.33,-.155,.81); SEEN=EYE+V(-.075,.09,-.235)   # her hands on your shoulders; where your eyes are by then
KNEE=BEDTOP+.045
PRESS=dict(re=(-.75,-.3,-.35),le=(.75,-.3,-.35),rhand=(FACE*.8+V(0,-.30,0)+LEFT*.12,FACE*.25+V(0,-1,0)),lhand=(FACE*.8+V(0,-.30,0)-LEFT*.12,FACE*.25+V(0,-1,0)))
def plan(z0):
    """z0: where her hips are when she stands (metres)"""
    x0=z0[0]; look=tuple(SEEN)
    back=TOFOOT*1+V(0,-.06,0)
    A=[(.55,dict(hips=(x0+.04,H*.955,-1.24),yaw=186,bend=8,rf=(x0+.12,-1.12,186,16),lf=(x0-.05,-1.42,190),rh=(x0+.32,.86,-1.30),lh=(x0-.24,.92,-1.46),look=look)),
     (1.10,dict(hips=(x0+.09,H*.985,-1.60),yaw=190,pitch=10,bend=24,kr=((x0+.13,.80,-1.97),(.05,-1,.30)),rf=(0,0,180),lf=(x0-.03,-1.44,190,28),rh=(x0+.30,.86,-2.0),lh=(x0-.18,.92,-1.98),look=look)),
     (1.55,dict(hips=(x0+.07,.905,-1.80),yaw=192,pitch=26,bend=30,kr=((x0+.10,KNEE,-2.03),back),lf=(x0-.04,-1.50,190,48),rh=(x0+.16,.69,-2.34),lh=tuple(at(.16,.10,.86)),look=look,rhand=(FACE*.8+V(0,-.1,0),V(0,-1,0)),lhand=(FACE*.8+V(0,-.2,0),V(0,-1,0)))),
     (2.05,dict(hips=tuple(at(-.16,-.13,.975)),yaw=YA+12,pitch=30,roll=20,bend=26,kr=(tuple(at(-.06,-.27,KNEE)),back),kl=(tuple(at(-.10,.36,1.07)),TOFOOT*.75+LEFT*.35+V(0,-.18,0)),rh=tuple(at(.34,-.26,.69)),lh=tuple(CH),look=look,rhand=(FACE,V(0,-1,0)),lhand=(FACE*.8+V(0,-.35,0),FACE*.2+V(0,-1,0)))),
     (2.45,dict(hips=tuple(at(-.05,-.02,.985)),yaw=YA+3,pitch=22,roll=2,bend=24,kr=(tuple(at(.0,-.23,KNEE)),back),kl=(tuple(at(.0,.25,KNEE+.05)),back),rh=tuple(CR+V(0,.09,0)),lh=tuple(CH),look=look,**PRESS)),
     (2.75,dict(hips=tuple(at(0,0,.875)),yaw=YA,pitch=18,bend=34,kr=(tuple(at(.10,-.25,KNEE)),back),kl=(tuple(at(.10,.25,KNEE)),back),rh=tuple(CR),lh=tuple(CH),look=look,**PRESS))]
    H1=dict(hips=tuple(at(0,0,.885)),yaw=YA,pitch=17,bend=31,kr=(tuple(at(.10,-.25,KNEE)),back),kl=(tuple(at(.10,.25,KNEE)),back),rh=tuple(CR),lh=tuple(CH),look=look,**PRESS)
    H2=dict(H1,hips=tuple(at(0,.004,.889)),bend=29.5)
    return A+[(3.2,H1),(3.6,H2),(4.0,H1),(4.4,H2),(4.8,H1)]
def source(f):
    t=json.load(open(f)); k=t['takes']['walk']; q={b:np.array(k['q'][b]).reshape(-1,4)/1e4 for b in BN}; q={b:v/np.linalg.norm(v,axis=1,keepdims=True) for b,v in q.items()}; p=np.array(k['p']).reshape(-1,3)/1e4
    n=k.get('stay',len(p)); return t,k,{b:v[:n] for b,v in q.items()},p[:n]
if __name__=='__main__':
    T_,k,q,p=source(HERE+'../../beta/scenes/toss.json'); w=WORLD(k,p,-1); O=w*[1,0,1]   # the engine always begins at its own zero
    ks=[(0.,{b:v[-1] for b,v in q.items()},(w-O)/H)]
    for t,d in plan(w): a,b,off=full(d); ks.append((t,a,b-O/H)); print(t,'knees off cm',off)
    if sys.argv[1]=='ask':
        from ask import subprocess
        for i,(pr,s) in enumerate([("A fighter climbs onto a bed on one knee, swings the other leg over a lying opponent, sits down on top and pins the opponent's shoulders with both hands.",3),("A person kneels up onto a platform, throws a leg over like getting on a bike, sits down heavily and presses both hands down on someone.",8),("A wrestler mounts an opponent lying on the ground and holds both shoulders down with straight arms.",21)]):
            req=json.dumps({'id':f'mfpmount{i+10}','prompt':pr,'seconds':4.9,'seed':s,'keys':[{'t':t,'p':[round(float(x),4) for x in b],'q':{c:[round(float(x),4) for x in a[c]] for c in BN}} for t,a,b in ks]},separators=(',',':'))
            print(subprocess.run(['gh','workflow','run','text-to-motion.yml','-R','SamJ12/companion','--ref','main','-f','request='+req],capture_output=True,text=True).returncode)
    elif sys.argv[1]=='look': json.dump({'tracks':[{'b':b,'p':'q','v':np.array([x[1][b] for x in ks]).ravel().tolist()} for b in BN]+[{'b':'hips','p':'p','v':np.array([x[2] for x in ks]).ravel().tolist()}]},open('/tmp/w/mk.json','w'))
    elif sys.argv[1]=='join':
        mq,mp=load(sys.argv[2]); stay=len(p)
        for b in mq:
            for i in range(1,len(mp)):
                if mq[b][i]@mq[b][i-1]<0: mq[b][i]*=-1
            v=soft(mq[b],2 if 'Toes' in b or 'Foot' in b else 1); mq[b]=v/np.linalg.norm(v,axis=1,keepdims=True)
        mp=soft(mp); mp=mp+(p[-1]-mp[2])*[1,0,1]+[0,0,0]   # she goes on from exactly where she stands
        f=8; fw=np.arange(f+1)/f; fw=fw**3*(10+fw*(6*fw-15)); Q={}
        for b in BN: y=mq[b][2:]; x=q[b][-1:]; y=y*(-1 if x[0]@y[0]<0 else 1); m=x*(1-fw)[:,None]+y[:f+1]*fw[:,None]; Q[b]=np.concatenate([q[b][:-1],m/np.linalg.norm(m,axis=1,keepdims=True),y[f+1:]])
        y=mp[2:]; P_=np.concatenate([p[:-1],p[-1:]*(1-fw)[:,None]+y[:f+1]*fw[:,None],y[f+1:]]); n=len(P_)
        for s in('left','right'):   # a foot that stands on the floor stays where it is until it leaves it
            _,P=fk(Q,P_); t=P[s+'Toes']; v=np.linalg.norm(np.gradient(t[:,[0,2]],axis=0),axis=1)*FPS*H; still=(v<.55)&(t[:,1]*H<.085); a=stay-1; e=stay+round(1.5*FPS); run=[]; i=a
            while i<e:
                if still[i] or i<a+6:
                    j=i
                    while j+1<e and (still[j+1] or j+1<a+6): j+=1
                    if j-i>=3: run.append([i,j])
                    i=j
                i+=1
            D=np.zeros((n,3))
            for c,(i,j) in enumerate(run): D[i:j+1]=((t[a] if c==0 else t[i:j+1].mean(0))-t[i:j+1])*[1,0,1]
            for (_,x),(z,_) in zip(run,run[1:]): r=(np.arange(x+1,z)-x)/(z-x); r=r**3*(10+r*(6*r-15)); D[x+1:z]=D[x]*(1-r)[:,None]+D[z]*r[:,None]
            x=run[-1][1]; g_=min(n-1,x+12); r=(np.arange(x+1,g_)-x)/(g_-x); D[x+1:g_]=D[x]*(1-r**3*(10+r*(6*r-15)))[:,None]; D[a:]=soft(D)[a:]; Q,P_=reach(Q,P_,s,D); print(s,'stands on the floor',[(i-a,j-a) for i,j in run],'moved at most cm',round(float(np.abs(D).max()*H*100),1))
        k.update(n=n,stay=stay,q={b:np.round(Q[b]*1e4).astype(int).ravel().tolist() for b in BN},p=np.round(P_*1e4).astype(int).ravel().tolist()); _,P=fk(Q,P_)
        for b in('hips','head','leftHand','rightHand','leftFoot','rightFoot'): j=np.linalg.norm(np.diff(P[b],n=2,axis=0),axis=1)*H*100; top=np.argsort(-j[stay-6:])[:3]+stay-6; print('  ',b,'kinks cm',[(int(i)+1-stay,round(float(j[i]),1)) for i in top])
        print(n,'frames, stays standing until',stay,'sits at',WORLD(k,P_,-1).round(3)); json.dump(T_,open(sys.argv[3],'w'),separators=(',',':'))
