# After the throw: up into a wide stance, one hand on her hip, a pause; the hand drops as she steps into the recorded walk.
# python3 -B tools/scenes/ready.py ask           the pose (mfpready6); ... ask stride: the way out of it (mfpstride1..). They come back on the branch `motions`
import sys
from walk import *
CUT=4.0; YAW=182.0; K=12; END=3.5   # K: the picture of the recorded start she arrives in, just before the first foot lifts
# CUT: seconds of the grab from which the engine takes over; YAW: the way she walks afterwards
def before():
    d=json.load(open(HERE+'../../beta/scenes/toss.json'))['takes']['walk']; q={b:np.array(d['q'][b]).reshape(-1,4)/1e4 for b in BN}; return q,np.array(d['p']).reshape(-1,3)/1e4,round(d['grab']*FPS)
def frame_at(q,p,i,O): return {b:q[b][i]/np.linalg.norm(q[b][i]) for b in BN},p[i]-O
def keys():
    q,p,g0=before(); i=g0+round(CUT*FPS); O=p[i]*[1,0,1]; ks=[(t,*frame_at(q,p,i+round(t*FPS),O)) for t in(0,.2,.4)]
    a,b=frame_at(q,p,i+round(.5*FPS),O); W,P=fk({k:v[None] for k,v in a.items()},b[None]); r=(P['rightToes'][0]*H)   # her right foot stands here and stays
    f=lambda x,z:(r[0]+x,r[2]+z); toe=L['rightToes'][2]
    R_=dict(rf=(*f(0,toe),190)); c=f(-.21,.06)   # middle between her feet
    T_=lambda v,y=172: E('y',y).apply(V(*v)); at=lambda v,h: tuple(T_(v)+V(h[0],0,h[1]))   # places and directions as she sees them
    base=dict(yaw=172,twist=6,lf=(*f(-.40,.20),160),le=(.6,-1,-.5),re=(-1,-.1,-.7),rhand=(T_((.28,-.50,.80)),T_((.93,.15,-.25))),look=(c[0]-.3,1.0,-6),**R_)
    h1=(c[0]+.03,c[1]+.02); h2=(c[0]+.04,c[1]+.015)   # her weight a little on the right leg, that hand on her hip, the other arm just hangs
    P1=dict(base,hips=(h1[0],H*.945,h1[1]),roll=-3,side=4,bend=-1,rh=at((-.190,.955,.015),h1),lh=at((.31,.785,.03),h1))
    P2=dict(base,hips=(h2[0],H*.942,h2[1]),roll=-4,side=5,bend=-3,rh=at((-.190,.952,.015),h2),lh=at((.315,.785,.02),h2))
    ks+=[(t,*pose(**(P2 if i%2 else P1))) for i,t in enumerate((1.15,1.45,1.75,2.05,2.35,2.6))]   # close together, or the engine fills the pause with gestures
    m=rec('start'); sq={b:m[0][b][K].copy() for b in BN}; sq['hips']=(E('y',YAW)*R.from_quat(sq['hips'])).as_quat(); sp=E('y',YAW).apply(m[1][K]*[1,1,0]); _,P=fk({k:v[None] for k,v in sq.items()},sp[None]); sp=sp+(r/H-P['rightToes'][0])*[1,0,1]; ks.append((END,sq,sp)); return ks,O
# The way out of the pose: no standing to attention in between. Her weight is on the right leg already, so the left foot, which stands behind,
# swings straight through into a full stride of the recorded walk: IN is the picture of the loop she arrives in, at ARRIVE seconds.
IN=6; ARRIVE=3.62
def stride():
    ks,O=keys(); r=None; a,b=ks[3][1],ks[3][2]; _,P=fk({k:v[None] for k,v in a.items()},b[None]); r=P['rightToes'][0]; W=rec('walk',turns=2); Y=E('y',YAW); wq=dict(W[0]); wq['hips']=(Y*R.from_quat(wq['hips'])).as_quat(); wp=Y.apply(W[1])
    _,P=fk({k:v[IN:IN+1] for k,v in wq.items()},wp[IN:IN+1]); off=(r-P['rightToes'][0])*[1,0,1]
    return ks[:-1]+[(ARRIVE+d,*frame_at(wq,wp+off,IN+round(d*FPS),np.zeros(3))) for d in(0,.2,.4)],O
if __name__=='__main__':
    walkaway='stride' in sys.argv; ks,O=stride() if walkaway else keys()
    if 'ask' in sys.argv:
        from ask import subprocess
        P_=[("A confident woman stands with one hand on her hip, then lets the hand drop and walks forward in one smooth flowing motion.",3),("A woman posing with her hand on her hip shifts her weight and strolls forward gracefully, arms swinging naturally.",8),("A model stands with a hand on her hip and walks off elegantly without stopping.",21)] if walkaway else [("A woman stands with her feet apart and one hand on her hip, the other arm hanging loose, then starts to walk.",8)]
        for i,(pr,s) in enumerate(P_):
            req=json.dumps({'id':f'mfpstride{i+1}' if walkaway else 'mfpready6','prompt':pr,'seconds':round(ks[-1][0]+.1,2),'seed':s,'keys':[{'t':t,'p':[round(float(x),4) for x in p],'q':{b:[round(float(x),4) for x in q[b]] for b in BN}} for t,q,p in ks]},separators=(',',':'))
            print(subprocess.run(['gh','workflow','run','text-to-motion.yml','-R','SamJ12/companion','--ref','main','-f','request='+req],capture_output=True,text=True))
    else: json.dump({'tracks':[{'b':b,'p':'q','v':np.array([k[1][b] for k in ks]).ravel().tolist()} for b in BN]+[{'b':'hips','p':'p','v':np.array([k[2] for k in ks]).ravel().tolist()}]},open('/tmp/w/rk.json','w'))
