# Key poses of the scene, built with small limb solvers. Metres of a body whose hips stand at H; canonical: +Z ahead, her left is +X.
import sys,json,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from fk import *
V=lambda *a:np.array(a,float); nz=lambda v:v/np.linalg.norm(v)
E=lambda s,*a:R.from_euler(s,a if len(a)>1 else a[0],degrees=True)
L={b:OFF[b]*H for b in BN}
def frame(x,y):   # rotation taking rest axes (x0=bone dir) handled by callers
    x=nz(x); z=nz(np.cross(x,y)); y=np.cross(z,x); return np.stack([x,y,z],1)
def two(A,T,l1,l2,pole):
    d=T-A; n=np.linalg.norm(d); m=min(n,(l1+l2)*.997); d=d/n; c=(l1*l1+m*m-l2*l2)/(2*l1*m); p=nz(pole-d*(pole@d)); K=A+d*c*l1+p*np.sqrt(max(0,1-c*c))*l1; return K,A+d*m
def aim(rest,restpole,to,pole):
    a=frame(rest,restpole); b=frame(to,pole); return R.from_matrix(b@a.T)
def pose(hips,yaw,pitch=0,roll=0,twist=0,bend=0,side=0,rf=None,lf=None,rh=None,lh=None,re=(-.5,-1,-.3),le=(.5,-1,-.3),look=None,rhand=None,lhand=None):
    """hips x,y,z; rf/lf: (x,z,yaw,heel lift deg, height); rh/lh: wrist targets; re/le: where the elbows point; world coordinates"""
    W={};P={}; W['hips']=E('YXZ',yaw,pitch,roll); P['hips']=V(*hips)
    for b,k in(('spine',.25),('chest',.35),('upperChest',.4)):
        W[b]=W[PAR[b]]*E('YXZ',twist*k,bend*k,side*k); P[b]=P[PAR[b]]+W[PAR[b]].apply(L[b])
    P['neck']=P['upperChest']+W['upperChest'].apply(L['neck'])
    if look is None: W['neck']=W['upperChest']*E('x',-bend*.3);W['head']=W['neck']*E('x',-bend*.3)
    else:
        d=W['upperChest'].inv().apply(nz(V(*look)-(P['neck']+V(0,.12,0)))); y=np.degrees(np.arctan2(d[0],d[2])); x=-np.degrees(np.arcsin(d[1])); y=np.clip(y,-75,75); x=np.clip(x,-40,40)
        W['neck']=W['upperChest']*E('YX',y*.45,x*.4); W['head']=W['neck']*E('YX',y*.55,x*.6)
    P['head']=P['neck']+W['neck'].apply(L['head'])
    F=W['upperChest']
    for s,T,pl,hd,sg in(('left',lh,le,lhand,1),('right',rh,re,rhand,-1)):
        S=s+'Shoulder'; P[S]=P['upperChest']+F.apply(L[S]); A0=P[S]+F.apply(L[s+'UpperArm']); T=V(*T)
        d=F.inv().apply(T-A0); el=np.degrees(np.arctan2(d[1],np.hypot(d[0],d[2]))); W[S]=F*E('z',sg*np.clip(el+20,0,60)*.22)*E('y',-sg*np.clip(d[2],0,.45)*30)
        P[s+'UpperArm']=P[S]+W[S].apply(L[s+'UpperArm']); A=P[s+'UpperArm']; l1=np.linalg.norm(L[s+'LowerArm']);l2=np.linalg.norm(L[s+'Hand']); K,T2=two(A,T,l1,l2,F.apply(V(*pl)) if not isinstance(pl,np.ndarray) else pl)
        P[s+'LowerArm']=K;P[s+'Hand']=T2; bn=np.cross(K-A,T2-K)
        if np.linalg.norm(bn)<1e-5: bn=V(0,1,0)
        # rest: arm along sg*X; elbows fold forward (+Z) in rest, so the fold axis is +Y*-sg
        ax=nz(bn); r0=V(sg,0,0); rp=V(0,-sg,0)
        W[s+'UpperArm']=aim(r0,rp,K-A,ax); W[s+'LowerArm']=aim(r0,rp,T2-K,ax)
        if hd is None: W[s+'Hand']=W[s+'LowerArm']
        else: f,n=map(lambda v:V(*v),hd); W[s+'Hand']=aim(r0,V(0,-1,0),f,n-nz(f)*(n@nz(f)))   # fingers, palm
    for s,ft in(('left',lf),('right',rf)):
        x,z,fy,heel,up=(list(ft)+[0,0])[:5]; A=P['hips']+W['hips'].apply(L[s+'UpperLeg']); P[s+'UpperLeg']=A; Fq=E('YX',fy,heel); W[s+'Foot']=Fq
        toe=L[s+'Toes']; ay=-(L[s+'UpperLeg']+L[s+'LowerLeg']+L[s+'Foot'])[1]; ground=H-ay   # height of the ankle standing
        ball=V(x,0,z)+E('y',fy).apply(V(toe[0],0,toe[2])); ball[1]=ground+toe[1]+up; T=ball-Fq.apply(toe)
        l1=np.linalg.norm(L[s+'LowerLeg']);l2=np.linalg.norm(L[s+'Foot']); pole=E('y',fy*.6+yaw*.4 if abs(fy-yaw)<120 else fy).apply(V(0,0,1)); K,T2=two(A,T,l1,l2,pole); P[s+'LowerLeg']=K;P[s+'Foot']=T2
        ax=np.cross(K-A,T2-K); ax=nz(ax) if np.linalg.norm(ax)>1e-6 else W['hips'].apply(V(1,0,0)); r0=V(0,-1,0); rp=V(1,0,0)
        W[s+'UpperLeg']=aim(L[s+'LowerLeg'],rp,K-A,ax);W[s+'LowerLeg']=aim(L[s+'Foot'],rp,T2-K,ax); W[s+'Toes']=Fq*E('x',-heel)
    q={b:(W[PAR[b]].inv()*W[b] if PAR[b] else W[b]).as_quat() for b in BN}
    return q,V(*hips)/H
h=H
SCENE=[ # time, pose. The wall of the camera is at +z; the bed is at -z
 (0.0,dict(hips=(0,h*.985,0),yaw=0,rf=(-.09,0,-8),lf=(.09,-.02,8),rh=(-.30,.80,.06),lh=(.30,.80,.05),look=(0,1.5,1.5))),
 (0.55,dict(hips=(-.03,h*.955,-.03),yaw=-14,twist=-22,bend=4,rf=(-.09,0,-8),lf=(.09,-.02,8),rh=(-.42,.98,-.06),lh=(.24,.88,.24),re=(-1,-.2,-1),look=(0,1.5,1.5))),
 (0.98,dict(hips=(-.02,h*.945,.09),yaw=0,twist=4,bend=4,rf=(-.08,.20,-4,-8,.05),lf=(.10,-.04,14,6),rh=(-.19,1.27,.44),lh=(.33,.88,.10),re=(-.8,-1,0),look=(0,1.5,1.5),rhand=((.05,.97,.18),(.12,-.1,.97)))),
 (1.34,dict(hips=(-.01,h*.93,.22),yaw=12,twist=22,bend=4,rf=(-.08,.42,-4),lf=(.10,-.06,18,18),rh=(-.05,1.33,.70),lh=(.38,.90,-.02),re=(-.7,-1,0),look=(0,1.5,1.5),rhand=((.08,.90,.42),(.05,-.35,.93)))),
 (1.99,dict(hips=(0,h*.975,.27),yaw=14,twist=20,bend=-7,rf=(-.08,.42,-4),lf=(.11,.02,22,12),rh=(-.04,1.56,.66),lh=(.40,.86,.12),re=(-.6,-1,0),look=(0,1.78,1.0),rhand=((.10,.85,.5),(.05,-.45,.9)))),
 (2.69,dict(hips=(0,h*.98,.28),yaw=11,twist=20,bend=-8,rf=(-.08,.42,-4),lf=(.11,.02,22,10),rh=(-.03,1.60,.64),lh=(.40,.84,.14),re=(-.6,-1,0),look=(0,1.8,1.0),rhand=((.10,.85,.5),(.05,-.45,.9)))),
 (3.14,dict(hips=(-.02,h*.92,.24),yaw=-16,twist=-24,bend=2,side=-6,rf=(-.08,.42,-20),lf=(.11,.02,14,8),rh=(-.40,1.42,.56),lh=(.36,1.05,.38),re=(-.8,-1,-.3),look=(-.4,1.6,1.0),rhand=((-.3,.85,.5),(-.2,-.45,.9)))),
 (3.56,dict(hips=(.10,h*.93,.12),yaw=78,twist=24,bend=2,side=5,rf=(.18,.40,60,28,.06),lf=(.10,0,70,10),rh=(.70,1.52,.18),lh=(-.30,1.10,.15),re=np.array([0.,-1,.6]),look=(.6,1.6,-1.0),rhand=((.85,.5,-.2),(.6,-.5,-.7)))),
 (3.96,dict(hips=(.12,h*.84,-.16),yaw=158,twist=48,bend=26,side=0,rf=(.20,-.50,172),lf=(.06,.04,140,30),rh=(-.34,.92,-.52),lh=(.02,1.02,.42),re=np.array([.3,-.6,-1.]),look=(-.2,.9,-6))),
 (4.7,dict(hips=(.08,h*.92,-.26),yaw=172,twist=14,bend=10,rf=(.20,-.50,176),lf=(-.03,-.10,165,16),rh=(.10,.86,-.62),lh=(-.28,.84,-.22),re=np.array([1.,-.4,-.2]),look=(-.2,.9,-6))),
 (5.55,dict(hips=(.10,h*.985,-.46),yaw=180,rf=(.19,-.50,186),lf=(.01,-.46,174),rh=(.40,.80,-.52),lh=(-.20,.80,-.51),look=(-.2,1.1,-6))),
]
