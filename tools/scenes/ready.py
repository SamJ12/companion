# After the throw: up into a wide, ready stance, a pause, and one small step together into the first moment of the recorded walk.
# python3 -B tools/scenes/ready.py ask      sends it to the engine (mfpready3, 4); the clip comes back on the branch `motions`
import sys
from walk import *
CUT=4.0; YAW=182.0   # seconds of the grab from which the engine takes over; the way she walks afterwards
def before():
    d=json.load(open(HERE+'../../beta/scenes/toss.json'))['takes']['walk']; q={b:np.array(d['q'][b]).reshape(-1,4)/1e4 for b in BN}; return q,np.array(d['p']).reshape(-1,3)/1e4,round(d['grab']*FPS)
def frame_at(q,p,i,O): return {b:q[b][i]/np.linalg.norm(q[b][i]) for b in BN},p[i]-O
def keys():
    q,p,g0=before(); i=g0+round(CUT*FPS); O=p[i]*[1,0,1]; ks=[(t,*frame_at(q,p,i+round(t*FPS),O)) for t in(0,.2,.4)]
    a,b=frame_at(q,p,i+round(.5*FPS),O); W,P=fk({k:v[None] for k,v in a.items()},b[None]); r=(P['rightToes'][0]*H)   # her right foot stands here and stays
    f=lambda x,z:(r[0]+x,r[2]+z); toe=L['rightToes'][2]
    R_=dict(rf=(*f(0,toe),190)); c=f(-.21,.06)   # middle between her feet
    base=dict(yaw=170,pitch=0,twist=4,bend=3,lf=(*f(-.43,.26),158),**R_)
    P1=dict(hips=(c[0],H*.925,c[1]+.02),rh=(c[0]+.30,.99,c[1]-.17),lh=(c[0]-.29,1.0,c[1]-.10),re=np.array([1.,-.25,.5]),le=np.array([-1.,-.25,.5]),rhand=((-.25,-.55,-.8),(-.95,.1,.2)),lhand=((.25,-.55,-.8),(.95,.1,.2)),look=(c[0]-.3,.95,-6),**base)
    P2=dict(P1,hips=(c[0]+.015,H*.915,c[1]),bend=5)
    ks+=[(t,*pose(**(P2 if i%2 else P1))) for i,t in enumerate((1.05,1.35,1.65,1.95,2.25,2.55))]   # close together, or the engine fills the pause with gestures
    m=rec('start'); sq={b:m[0][b][3].copy() for b in BN}; sq['hips']=(E('y',YAW)*R.from_quat(sq['hips'])).as_quat(); sp=E('y',YAW).apply(m[1][3]*[1,1,0]); _,P=fk({k:v[None] for k,v in sq.items()},sp[None]); sp=sp+(r/H-P['rightToes'][0])*[1,0,1]; ks.append((3.45,sq,sp)); return ks,O
if __name__=='__main__':
    ks,O=keys()
    if len(sys.argv)>1:
        from ask import subprocess
        for i,(pr,s) in enumerate([("A woman straightens up, stands completely still with her feet wide apart, then steps her feet together.",3),("A person stands still in a wide stance, arms relaxed at the sides, not moving, then brings the feet together.",8)]):
            req=json.dumps({'id':f'mfpready{i+3}','prompt':pr,'seconds':3.6,'seed':s,'keys':[{'t':t,'p':[round(float(x),4) for x in p],'q':{b:[round(float(x),4) for x in q[b]] for b in BN}} for t,q,p in ks]},separators=(',',':'))
            print(subprocess.run(['gh','workflow','run','text-to-motion.yml','-R','SamJ12/companion','--ref','main','-f','request='+req],capture_output=True,text=True))
    else: json.dump({'tracks':[{'b':b,'p':'q','v':np.array([k[1][b] for k in ks]).ravel().tolist()} for b in BN]+[{'b':'hips','p':'p','v':np.array([k[2] for k in ks]).ravel().tolist()}]},open('/tmp/w/rk.json','w'))
