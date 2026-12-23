import numpy as np, json, base64, gzip, heapq
z=np.load('gnm_shapes.npz'); V=z['V'];T=z['T'];D=z['D'];keys=z['keys'].tolist()
d=np.load('gnm_head.npz'); G=dict(zip(d['vertex_group_names'].tolist(),d['vertex_groups']>0.5))
mag=np.linalg.norm(D,axis=2).max(0)
reg=G['skin']&(V[:,1]>.165)&(V[:,1]<.300)&(V[:,2]>.03)
ids=np.where(reg)[0]; nb=[[] for _ in V]
for a,b,c in T:
  for p,q in((a,b),(b,c),(c,a)): nb[p].append(q); nb[q].append(p)
def dij(seed):
  D0=np.full(len(V),1e9);h=[(0.,int(s)) for s in seed]
  for s in seed:D0[s]=0
  heapq.heapify(h)
  while h:
    x,i=heapq.heappop(h)
    if x>D0[i]:continue
    for j in nb[i]:
      y=x+np.linalg.norm(V[i]-V[j])
      if y<D0[j]-1e-12:D0[j]=y;heapq.heappush(h,(y,j))
  return D0
lab=np.where(dij(np.where(G['upper_lip'])[0])<dij(np.where(G['lower_lip'])[0]),1,-1)
# keep every lip/inner-mouth vertex, thin the rest to ~3.5 mm
c=np.array([0,.232,.125]); near=(np.linalg.norm((V-c)*[1,1.5,.6],axis=1)<.034)
keep=[i for i in ids if near[i]]; cell=set()
for i in ids:
  if near[i]:continue
  k=tuple((V[i]//.0035).astype(int))
  if k in cell:continue
  cell.add(k);keep.append(i)
keep=np.array(keep)
L=np.loadtxt('gnm/shape/data/landmarks/head_sparse_68.txt'); lm=(V[L[:,::2].astype(int)]*L[:,1::2][...,None]).sum(1)
lt=G['lower_teeth_and_gums']; q=lambda a,s:base64.b64encode(np.round(a*s).astype('<i2').tobytes()).decode()
pk=dict(source='google/GNM head v3.0, Apache-2.0',n=len(keep),keys=keys,pos=q(V[keep],1e5),lab=base64.b64encode(lab[keep].astype('i1').tobytes()).decode(),d=q(D[:,keep],1e6),jaw=[D[i][lt].mean(0).tolist() for i in range(len(keys))],lm=lm.round(6).tolist())
s=json.dumps(pk,separators=(',',':'));open('speech-pack.json','w').write(s);print(len(keep),'verts',len(s)//1024,'KB, gz',len(gzip.compress(s.encode()))//1024,'KB')
