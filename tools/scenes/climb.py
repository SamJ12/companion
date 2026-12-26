# She gets onto the bed the way people do: leans in, hands on the mattress, one knee, the other knee, crawls up and settles, both hands holding.
# python3 -B tools/scenes/climb.py look | ask        a few key poses; the NVIDIA engine makes everything between them
import sys
from mount import *
from scipy.optimize import minimize
D=V(.2922,0,.9564); EY=V(-.835,0,-3.155); LF=E('y',90).apply(-D); LF=-LF if LF@LEFT<0 else LF; FW=-D; YW=np.degrees(np.arctan2(FW[0],FW[2]))%360
P_=lambda s,l,y=0:EY+D*s+LF*l+V(0,y,0)      # s: from your eyes toward your feet, l: to her left, y: height
KN=.59+.05; ST=V(-.243,H*.985,-1.035); LOOK=tuple(P_(.12,0,.86)); BK=tuple(D+V(0,-.05,0))
flat=lambda: (FW+V(0,-.12,0),V(0,-1,0)); chest=lambda s:(FW*.9+LF*(-.25*s)+V(0,-.15,0),FW*.1+V(0,-1,0))
def fit(k):
    """hips where both thighs reach the knees"""
    k=dict(k); h0=V(*k['hips']); f=lambda d:sum(v*v for v in full(dict(k,hips=tuple(h0+d)))[2].values())+400*(d[0]**2+d[2]**2)+20*d[1]**2
    d=minimize(f,[0,0,0],method='Nelder-Mead',options=dict(xatol=1e-4,fatol=1e-4)).x; k['hips']=tuple(h0+d); return k
hand=dict(re=(-.6,-.6,-.6),le=(.6,-.6,-.6))
K={ 'knee1':(1.30,dict(hips=tuple(P_(1.50,-.05,.98)),yaw=YW,pitch=38,bend=22,kr=(tuple(P_(1.28,-.25,KN)),BK),lf=(P_(1.98,.12)[0],P_(1.98,.12)[2],YW,34),rh=tuple(P_(.93,-.30,.66)),lh=tuple(P_(.93,.30,.66)),look=LOOK,rhand=flat(),lhand=flat(),**hand)),
 'four':(1.95,dict(hips=tuple(P_(1.30,0,1.03)),yaw=YW,pitch=48,bend=16,kr=(tuple(P_(1.26,-.25,KN)),BK),kl=(tuple(P_(1.20,.25,KN)),BK),rh=tuple(P_(.80,-.30,.66)),lh=tuple(P_(.74,.29,.66)),look=LOOK,rhand=flat(),lhand=flat(),**hand)),
 'up':(2.60,dict(hips=tuple(P_(1.04,0,1.0)),yaw=YW,pitch=34,bend=20,kr=(tuple(P_(.94,-.27,KN)),BK),kl=(tuple(P_(1.00,.27,KN)),BK),rh=tuple(P_(.58,-.13,.85)),lh=tuple(P_(.60,.13,.85)),look=LOOK,rhand=chest(-1),lhand=chest(1),**hand)),
 'sit':(3.35,dict(hips=tuple(P_(.99,0,.89)),yaw=YW,pitch=20,bend=22,kr=(tuple(P_(.86,-.27,KN)),BK),kl=(tuple(P_(.86,.27,KN)),BK),rh=tuple(P_(.60,-.12,.84)),lh=tuple(P_(.60,.12,.84)),look=LOOK,rhand=chest(-1),lhand=chest(1),**hand))}
SETS={'a':['knee1','four','up'],'b':['four'],'c':[]}
PR={'a':'A person climbs onto a bed on hands and knees, crawls forward smoothly and settles down kneeling with both hands pressing down.','b':'A person leans down, crawls onto a bed on hands and knees, then kneels and presses both hands down.','c':'A person climbs onto a high bed, one knee after the other, crawls forward and kneels with both hands down.'}
if __name__=='__main__':
    _,k,q,p=source(HERE+'../../beta/scenes/toss.json'); O=ST*[1,0,1]; first=(0.,{b:v[-1] for b,v in q.items()},V(0,p[-1][1],0)); F={}
    for n,(t,d) in K.items(): a,b,off=full(fit(d)); F[n]=(t,a,b-O/H); print(n,t,'knees off cm',off,'hips',(b*H).round(2))
    H1=F['sit']
    if sys.argv[1]=='ask':
        from ask import subprocess
        for v in SETS:
            for s in (3,11):
                ks=[first]+[F[n] for n in SETS[v]]+[H1,(3.8,)+H1[1:],(4.3,)+H1[1:]]
                r=json.dumps({'id':f'mfpclimb{v}{s}','prompt':PR[v],'seconds':4.4,'seed':s,'keys':[{'t':t,'p':[round(float(x),4) for x in b],'q':{c:[round(float(x),4) for x in a[c]] for c in BN}} for t,a,b in ks]},separators=(',',':'))
                print(v,s,subprocess.run(['gh','workflow','run','text-to-motion.yml','-R','SamJ12/companion','--ref','main','-f','request='+r],capture_output=True,text=True).returncode)
