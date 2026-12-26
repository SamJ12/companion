import sys,torch,numpy as np
sys.path.insert(0,'/home/claude/ref/MHR')
from mhr import MHR
torch.set_grad_enabled(False)
M=MHR.from_files(folder='/home/claude/ref/MHR/assets',device='cpu',lod=1)
R=np.load('/home/claude/ref/MHR/assets/rig.npz');PN=[str(x) for x in R['parameter_names']];JN=[str(x) for x in R['joint_names']];F=np.load('/home/claude/ref/MHR/assets/lod1.npz')['faces']
def ev(ps,ident=None,corr=True):
    P=torch.zeros(len(ps),204)
    for i,p in enumerate(ps):
        for k,v in p.items():P[i,PN.index(k)]=v
    I=torch.zeros(1,45) if ident is None else torch.tensor(ident,dtype=torch.float32)[None]
    v,s=M(I,P,None,apply_correctives=corr);return v.numpy(),s.numpy()
