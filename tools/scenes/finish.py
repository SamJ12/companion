# The last pose: from the end of the recorded walk to one hand on her hip
from ask import *
mv=json.load(open(HERE+'../../beta/pool/moves.json'))
def stop_end():
    m=mv['stop']; q={b:np.array(m['q'][b]).reshape(-1,4)[-1] for b in BN}; return q,np.array([m['x'][-1],m['y'][-1],0.])
h=H
P1=dict(hips=(.045,h*.965,0),yaw=-6,roll=5,side=-7,twist=8,bend=-3,lf=(.075,-.03,14),rf=(-.12,.17,-24),rh=(-.178,.965,.01),re=(-1,-.1,-.7),rhand=((.28,-.50,.80),(.93,.15,-.25)),lh=(.31,.80,.02),le=(.6,-1,-.5),look=(.02,.85,1.7))
P2=dict(P1,look=(.10,.80,1.7),side=-9,roll=6)
keys=[(0.0,None),(1.2,P1),(2.8,P2),(4.4,P1)]
if __name__=='__main__':
    ks=[]
    for t,k in keys:
        q,p=stop_end() if k is None else pose(**k); ks.append({'t':t,'p':[round(float(x),4) for x in p],'q':{b:[round(float(x),4) for x in q[b]] for b in BN}})
    r=json.dumps({'id':'mfphip1','prompt':'A confident woman stops walking, shifts her weight onto one leg, puts one hand on her hip and looks down at someone.','seconds':4.6,'seed':5,'keys':ks},separators=(',',':'))
    subprocess.run(['gh','workflow','run','text-to-motion.yml','-R','SamJ12/companion','--ref','main','-f','request='+r])
