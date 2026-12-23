# Run inside a clone of github.com/google/GNM with gnm_head.npz (v3.0) beside it: build_pack.py, then pack_out.py.
"""GNM head -> compact speech pack. Mouth goals are given in mm; GNM's face statistics fill in lips, cheeks and chin."""
import numpy as np, json
from scipy.optimize import lsq_linear
d=np.load('gnm_head.npz')
V=d['template_vertex_positions'].astype(float); E=d['expression_basis'].astype(float); T=d['triangles']
G=dict(zip(d['vertex_group_names'].tolist(),d['vertex_groups']>0.5)); mir=d['mirror_indices']
names=d['expression_names'].tolist(); lf=[i for i,n in enumerate(names) if n.startswith('lower_face')]
L=np.loadtxt('gnm/shape/data/landmarks/head_sparse_68.txt'); LI=L[:,::2].astype(int); LW=L[:,1::2]
lm=lambda X:(X[LI]*LW[...,None]).sum(1)
B=np.stack([lm(E[i]) for i in lf])*1000            # k,68,3 mm
J=np.stack([E[i][G['lower_teeth_and_gums']].mean(0) for i in lf])*1000
P=lm(V)*1000
print('mouth width',P[54,0]-P[48,0],'corners',P[48],P[54],'inner',P[62],P[66],'chin',P[8])
# jaw, inner-up y, inner-low y, up z, low z, corner out, corner y, corner z
S=dict(
 aa =(-13, 1.5,-16, 0, 0,-1.5,-3, -1),
 ee =(-6,  2.0, -8.5, 0, 0, 3.0,-.5,-1.5),
 ih =(-3.5,2.2, -5.5, -.3,-.3, 4.5,.5,-2),
 oh =(-8,  1.5,-10, 4, 4,-7.5,-2, 2),
 ou =(-3.5,.6,  -4.2, 7, 7,-11, -.5,4),
 PP =(.5, -1.0, 1.0,-1.0,-1.0,.5, 0,-.5),
 FF =(-.8, 2.6, 1.5, .3,-4.0, 1.0,.3,-.5),
 TH =(-3.5,1.5, -5.0, 0, 0, .8, 0, 0),
 DD =(-3,  1.6, -5.0, 0, 0, 1.5, 0,-.5),
 kk =(-5,  1.5, -6.5, 0, 0, .5,-.3, 0),
 CH =(-1.2,3.2, -4.5, 5, 5,-6.0, 0, 2.5),
 SS =(-.6, 2.2, -3.2, 0, 0, 3.5,.3,-1.5),
 nn =(-3,  1.2, -4.2, 0, 0, .8, 0, 0),
 RR =(-2.5,1.6, -4.2, 3.5,3.5,-5.0,-.3, 2),
 smile=(0, .3, .3,-1.5,-1.5, 7.5,6.0,-4),
 frown=(0,-.3,-.3, 0, 0,-1.0,-5.0,-.5))
out={}
for k,(jaw,uy,ly,uz,lz,cx,cy,cz) in S.items():
  A=[];b=[]
  def goal(l,ax,v,w): A.append(B[:,l,ax]*w); b.append(v*w)
  for l,f in((61,.8),(62,1),(63,.8)): goal(l,1,uy*f,2); goal(l,2,uz,1.5); goal(l,0,(cx*.35)*(-1 if l==61 else 1 if l==63 else 0),.7)
  for l,f in((67,.85),(66,1),(65,.85)): goal(l,1,ly*f,2); goal(l,2,lz,1.5); goal(l,0,(cx*.35)*(-1 if l==67 else 1 if l==65 else 0),.7)
  for l,s in((48,-1),(54,1),(60,-1),(64,1)): goal(l,0,s*cx,1.5); goal(l,1,cy,1.2); goal(l,2,cz,1)
  goal(8,1,jaw,1.5); A.append(J[:,1]*1.5); b.append(jaw*.9*1.5); A.append(J[:,0]); b.append(0)
  for l in range(27,36): 
    for ax in range(3): goal(l,ax,0,.6)
  A=np.array(A);b=np.array(b); lam=.35
  r=lsq_linear(np.vstack([A,lam*np.eye(len(lf))]),np.r_[b,np.zeros(len(lf))],bounds=(-3,3))
  D=np.tensordot(r.x,E[lf],1); Dm=D[mir]*[-1,1,1]; D=(D+Dm)/2
  out[k]=D; q=lm(D)*1000
  print(k,'|w|max %.2f'%abs(r.x).max(),'up',q[62,1:].round(1),'low',q[66,1:].round(1),'corner',q[54].round(1),'chin',q[8,1].round(1),'jaw',(D[G['lower_teeth_and_gums']].mean(0)*1000).round(1))
np.savez('gnm_shapes.npz',V=V,T=T,keys=list(out),D=np.stack(list(out.values())))
