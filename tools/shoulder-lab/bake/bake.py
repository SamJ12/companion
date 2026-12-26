from arms import *
from scipy.spatial.transform import Rotation as Ro
import scipy.sparse as sp,json
L=np.load('MHR/assets/lod1.npz');SI,SW=L['skin_indices'],L['skin_weights'];X=L['base_shape']/100;F=L['faces']
A0=np.zeros((3000,750),np.float32);ix=R['0.sparse_indices'];A0[ix[0],ix[1]]=R['0.sparse_weight']
B=L['corrective_blendshapes']/100   # metres
J=['l_clavicle','l_uparm']+[f'l_uparm_twist{k}_proc' for k in range(5)];cols=np.concatenate([np.arange(6)+(JN.index(j)-2)*6 for j in J]);A=A0[:,cols];act=np.nonzero(np.abs(A).max(1)>0)[0];A=A[act];Bz=B[act];print('neurons',len(act))
def feat(cr,cz,tw,ry,rz):
    out=[]
    for e in [(0,cr,cz),(tw,ry,rz)]+[(-(1-.25*k)*tw,0,0) for k in range(5)]:
        M_=Ro.from_euler('xyz',e).as_matrix();out+=list(np.concatenate([M_[:,0],M_[:,1]])-np.array([1,0,0,0,1,0]))
    return np.array(out)
# does it equal the original network?
p={'l_clavicle_ry':.4,'l_clavicle_rz':.1,'l_uparm_twist':.7,'l_uparm_ry':.8,'l_uparm_rz':1.2}
c=np.einsum('i,ijk->jk',np.maximum(A@feat(.4,.1,.7,.8,1.2),0),Bz)
import torch
P=torch.zeros(1,204+117);
for k,v in p.items():P[0,PN.index(k)]=v
o=M.pose_correctives_model(M.character_torch.model_parameters_to_joint_parameters(P))[0].numpy()/100
print('difference to the original network, mm',np.abs(c-o).max()*1e3,'size mm',np.linalg.norm(o,axis=1).max()*1e3)
np.savez('bake0.npz',A=A,act=act)
# ---- samples over everything an arm can do
rng=np.random.default_rng(1);G0=lambda **p:Ro.from_quat(ev([p],corr=False)[1][0][JN.index('l_uparm')][3:7])
t0,_=solve([1,0,0],[1,0,.12],rhythm=False);GT=G0(**t0)
S=ev([{}])[1][0];gq=lambda n:Ro.from_quat(S[JN.index(n)][3:7]);gp=lambda n:S[JN.index(n)][:3]/100
pre=lambda n:Ro.from_quat(R['joint_prerotations'][JN.index(n)])
Gs=gq('c_spine3')
def clav(d):
    high=np.degrees(np.arccos(np.clip(-d[1],-1,1)));return np.clip((high-30)/4,0,28)*D,np.clip(d[2],-.3,1)*np.clip((high-20)/70,0,1)*15*D*(1 if high<120 else max(0,(180-high)/60))
def angles(G,cr,cz):   # world turn of the upper arm -> her local angles
    return ((Gs*pre('l_clavicle')*Ro.from_euler('xyz',[0,cr,cz])*pre('l_uparm')).inv()*G).as_euler('xyz')
FE=[];E=[]
while len(FE)<1500:
    d=rng.normal(size=3);d/=np.linalg.norm(d)
    if d[0]<-.45 or d[2]<-.75 or (d[1]>0 and d[2]<-.35):continue
    q=Ro.align_vectors([d],[[1,0,0]])[0];G=Ro.from_rotvec(d*rng.uniform(-1.5,1.2))*q*GT;cr,cz=clav(d);e=angles(G,cr,cz)
    if abs(e[1])>1.45:continue
    FE.append(feat(cr,cz,*e));E.append(e)
H=np.maximum(np.array(FE)@A.T,0)        # samples x neurons
# region: everything on the left half of the upper body
W=np.zeros((len(X),8));idx={'l_clavicle':1,'l_lowarm':7,'l_wrist':7,'l_wrist_twist':7};idx.update({f'l_uparm_twist{k}_proc':2+k for k in range(5)});idx['l_uparm']=2;idx.update({f'l_lowarm_twist{k}_proc':7 for k in range(1,5)})
hand=[n for n in JN if n.startswith('l_') and any(t in n for t in('pinky','ring','middle','index','thumb'))];bad=np.zeros(len(X));other=np.zeros(len(X))
for i in range(8):
    for v in range(len(X)):
        n=JN[SI[v,i]];w=SW[v,i]
        if w<=0:continue
        if n in hand:bad[v]+=w
        elif n.startswith('r_') or 'leg' in n:other[v]+=w;W[v,0]+=w
        elif n in('c_head','c_jaw','l_eye','r_eye') or 'tongue' in n or 'teeth' in n:bad[v]+=w
        else:W[v,idx.get(n,0)]+=w
sizeV=np.linalg.norm(np.einsum('si,ijk->sjk',H[:150],Bz),axis=2).max(0)
hip=S[JN.index('c_spine0')][1]/100-.02
keep=(bad<.2)&(X[:,0]>-.19)&(X[:,1]>hip-.06)&(X[:,0]<S[JN.index('l_lowarm')][0]/100+.1)
print('strongest correction outside the region, mm',(sizeV*~keep).max()*1e3,'inside',(sizeV*keep).max()*1e3);keep|=(sizeV>.0015)&(bad<.2)
ids=np.nonzero(keep)[0];print('region points',len(ids))
Bk=Bz[:,ids].reshape(len(act),-1)                      # neurons x 3n
U,s,Vt=np.linalg.svd(np.diag(H.std(0)+H.mean(0)+1e-6)@Bk,full_matrices=False)
for K in(20,):
    P_=Vt[:K];C=Bk@P_.T;er=(H@C)@P_-H@Bk;print(K,'shapes: error mm mean %.2f worst %.2f'%(np.linalg.norm(er.reshape(-1,3),axis=1).mean()*1e3,np.linalg.norm(er.reshape(-1,3),axis=1).max()*1e3))
K=20;P_=Vt[:K];C=Bk@P_.T                                # coefficients = relu(A f) @ C
sc=np.abs(P_).max(1);P8=np.round(P_/sc[:,None]*32767).astype('<i2');C=C*sc
nr=np.zeros_like(X);fn=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]])
for i in range(3):np.add.at(nr,F[:,i],fn)
nr/=np.linalg.norm(nr,axis=1)[:,None]+1e-12
import base64;b=lambda a,t:base64.b64encode(np.ascontiguousarray(a).astype(t).tobytes()).decode()
qs=lambda r:[round(float(x),6) for x in r.as_quat()]
rnd=lambda a:[round(float(x),5) for x in a]
out=dict(note='Shoulder part of Meta MHR (Momentum Human Rig, github.com/facebookresearch/MHR), Copyright (c) Meta Platforms, Inc. and affiliates, Apache License 2.0. Changed: cut to one shoulder, reduced to %d shapes.'%K,n=len(ids),k=K,neurons=len(act),pos=b(X[ids],'<f4'),nor=b(np.round(nr[ids]*127),'i1'),w=b(np.round(W[ids]*255),'u1'),shapes=b(P8.reshape(K,-1),'<i2'),A=b(A,'<f4'),C=b(C,'<f4'),
 chest=qs(Gs),preClav=qs(pre('l_clavicle')),preArm=qs(pre('l_uparm')),preTwist=[qs(pre(f'l_uparm_twist{k}_proc')) for k in range(5)],GT=qs(GT),clav=rnd(gp('l_clavicle')),arm=rnd(gp('l_uparm')),elbow=rnd(gp('l_lowarm')),hip=rnd(gp('c_spine0')),spine3=rnd(gp('c_spine3')))
json.dump(out,open('shoulder.json','w'));import os;print('file KB',os.path.getsize('shoulder.json')//1024)
print('preTwist',out['preTwist'][0],'lowarm off',R['joint_offsets'][JN.index('l_lowarm')])
# for the app: what the page needs in every picture, and what only the fit needs
core={k:out[k] for k in('note','k','neurons','A','C','chest','preClav','preArm','GT','clav','arm','elbow','hip')};shape={k:out[k] for k in('note','n','pos','nor','w','shapes')}
json.dump(core,open('core.json','w'));json.dump(shape,open('shape.json','w'));print('core KB',os.path.getsize('core.json')//1024,'shape KB',os.path.getsize('shape.json')//1024)
