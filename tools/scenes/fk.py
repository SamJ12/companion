# The skeleton the scenes are built on (body.json: the built-in character's bones), and where every joint is in a clip
import json,os,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
from scipy.spatial.transform import Rotation as R
ref=json.load(open(HERE+'body.json')); S=-1
O=ref['o']; BN=['hips','spine','chest','upperChest','neck','head']+[s+b for s in('left','right') for b in('Shoulder','UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot','Toes')]
H=O['hips'][1][1]
OFF={b:np.array(O[b][1])*[-1,1,-1]/H for b in BN}  # canonical facing +Z, left on +X, hip heights
PAR={b:O[b][0] for b in BN}
def load(i):
    c=json.load(open(HERE+i+'.json')); q={t['b']:np.array(t['v']).reshape(-1,4) for t in c['tracks'] if t['p']=='q'}; p=[np.array(t['v']).reshape(-1,3) for t in c['tracks'] if t['p']=='p'][0]; return q,p
def fk(q,p):
    W={};P={}
    for b in BN:
        r=R.from_quat(q[b]); k=PAR[b]
        if k is None: W[b]=r;P[b]=p.copy()
        else: W[b]=W[k]*r;P[b]=P[k]+W[k].apply(OFF[b])
    return W,P
