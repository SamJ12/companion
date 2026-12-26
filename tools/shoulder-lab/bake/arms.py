from mhr_eval import *
from scipy.optimize import least_squares
D=np.pi/180
def quat_rot(q,v):   # xyzw
    u=q[:3];return v+2*np.cross(u,np.cross(u,v)+q[3]*v)
REST=ev([{}])[1][0]
def solve(d,fore,rhythm=True):
    """d: which way the left upper arm points, fore: which way the forearm points (character looks to +z, left is +x)"""
    d=np.array(d,float);d/=np.linalg.norm(d);fore=np.array(fore,float);fore/=np.linalg.norm(fore);high=np.degrees(np.arccos(np.clip(-d[1],-1,1)))
    # scapulohumeral rhythm: after the first 30 degrees about one third of the lift comes from the girdle; the clavicle takes up to ~30
    ry=np.clip((high-30)/3*.75,0,28)*D if rhythm else 0;rz=np.clip(d[2],-.3,1)*np.clip((high-20)/70,0,1)*15*D*(1 if high<120 else max(0,(180-high)/60)) if rhythm else 0
    bend=np.arccos(np.clip(d@fore,-1,1));K=['l_uparm_twist','l_uparm_ry','l_uparm_rz','l_elbow_bend']
    def f(x):
        p={k:float(a) for k,a in zip(K,x)};p.update(l_clavicle_ry=float(ry),l_clavicle_rz=float(rz));s=ev([p],corr=False)[1][0];g=lambda n:s[JN.index(n)][:3]
        a=g('l_lowarm')-g('l_uparm');b=g('l_wrist')-g('l_lowarm');return np.concatenate([a/np.linalg.norm(a)-d,(b/np.linalg.norm(b)-fore),1e-3*x])
    best=None
    for x0 in([0,0,0,.4],[0,.8,1.2,.4],[.8,0,1.5,.4],[-.8,.5,.8,.4]):
        r=least_squares(f,x0,diff_step=1e-3)
        if best is None or r.cost<best.cost:best=r
    p={k:float(a) for k,a in zip(K,best.x)};p.update(l_clavicle_ry=float(ry),l_clavicle_rz=float(rz));return p,best.cost
def both(p):q=dict(p);q.update({k.replace('l_','r_',1):v for k,v in p.items()});return q
