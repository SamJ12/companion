// Fits the GNM speech pack to any humanoid face, once, when a character is loaded.
import { Box3, Matrix3, Matrix4, PerspectiveCamera, Ray, Vector2, Vector3, BufferAttribute } from 'three';
const THREE = { Box3, Matrix3, Matrix4, PerspectiveCamera, Ray, Vector2, Vector3, BufferAttribute };
// face finder (MediaPipe) index for each of the 68 standard face points
const MP=[162,234,93,58,172,136,149,148,152,377,378,365,397,288,323,454,389,71,63,105,66,107,336,296,334,293,301,168,197,5,4,75,97,2,326,305,33,160,158,133,153,144,362,385,387,263,373,380,61,39,37,0,267,269,291,405,314,17,84,181,78,82,13,312,308,317,14,87];
const INNER_UP=[78,191,80,81,82,13,312,311,310,415,308], INNER_LO=[78,95,88,178,87,14,317,402,318,324,308];
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export function unpack(p){const f=(s,k)=>Float32Array.from(new Int16Array(b64(s).buffer),x=>x/k);return {...p,P:f(p.pos,1e5),D:f(p.d,1e6),L:new Int8Array(b64(p.lab).buffer)};}
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);};

// every mesh vertex in world space at rest, plus the matrix that brings a world movement back into the mesh
function bake(mesh){
  const g=mesh.geometry,p=g.attributes.position,n=p.count,out=new Float32Array(n*3),inv=new Array(n);
  mesh.updateWorldMatrix(true,false);
  const M=new THREE.Matrix4(),S=new THREE.Matrix4(),v=new THREE.Vector3(),si=g.attributes.skinIndex,sw=g.attributes.skinWeight,cache=new Map();
  for(let i=0;i<n;i++){
    let mat=mesh.matrixWorld,key='r';
    if(mesh.isSkinnedMesh){
      const e=new Float32Array(16);key='';
      for(let k=0;k<4;k++){const w=sw.getComponent(i,k);if(!w)continue;const b=si.getComponent(i,k);key+=b+':'+w.toFixed(3)+' ';
        M.multiplyMatrices(mesh.skeleton.bones[b].matrixWorld,mesh.skeleton.boneInverses[b]);for(let q=0;q<16;q++)e[q]+=M.elements[q]*w;}
      if(cache.has(key))mat=cache.get(key).mat;
      else{S.fromArray(e);mat=mesh.matrixWorld.clone().multiply(mesh.bindMatrixInverse).multiply(S).multiply(mesh.bindMatrix);}
    }
    if(!cache.has(key))cache.set(key,{mat,inv:new THREE.Matrix3().setFromMatrix4(mat).invert()});
    inv[i]=cache.get(key).inv;
    v.fromBufferAttribute(p,i).applyMatrix4(mat);out[i*3]=v.x;out[i*3+1]=v.y;out[i*3+2]=v.z;
  }
  return {mesh,W:out,inv,n};
}
// snap(camera) gives a canvas; detect(canvas) gives face points; preset = points kept from an earlier fit of this same model
export async function fit({root,head,eyes,pack,detect,snap,preset}){
  const T0=performance.now();root.updateMatrixWorld(true);
  const hp=head.getWorldPosition(new THREE.Vector3());
  // face the character: camera in front of the head, looking along -Z of the head's facing (+Z world after the app's own setup)
  const box=new THREE.Box3().setFromObject(root),H=box.max.y-box.min.y;
  let eye=eyes&&eyes[0]&&eyes[1]?eyes[0].getWorldPosition(new THREE.Vector3()).add(eyes[1].getWorldPosition(new THREE.Vector3())).multiplyScalar(.5):hp.clone().add(new THREE.Vector3(0,H*.045,0));
  const cam=new THREE.PerspectiveCamera(20,1,.01,50);
  let found=null,view=null;
  const span=H*.075;
  outer:for(const zoom of preset?[preset.zoom]:[2.1,1.5,2.9,4])for(const dy of preset?[preset.dy]:[-.35,0,-.8,.5]){
    const dist=span*zoom/Math.tan(10*Math.PI/180);
    cam.position.set(eye.x,eye.y+dy*span,eye.z+dist+span);cam.lookAt(eye.x,eye.y+dy*span,eye.z);cam.updateMatrixWorld(true);
    if(preset)found=Object.fromEntries(Object.entries(preset.points).map(([i,p])=>[i,{x:p[0],y:p[1]}]));else found=await detect(snap(cam));
    if(found){view={zoom,dy};break outer;}
  }
  if(!found)return {ok:false,why:'no face found'};
  const T1=performance.now(),seen=found;found=Object.assign({},seen);   // the chin point may be moved below
  // all head-attached meshes, baked
  const parts=[];root.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry?.attributes?.position){const mats=[].concat(o.material);if(mats.some(m=>m&&m.visible!==false))parts.push(o);}});
  const baked=parts.map(bake);
  // each face point -> the first surface under it
  const pt=i=>new THREE.Vector2(found[i].x*2-1,1-found[i].y*2);
  const tris=[];const near=span*2.4;
  for(const b of baked){const ix=b.mesh.geometry.index,cnt=ix?ix.count:b.n,at=i=>ix?ix.getX(i):i;
    const hair=/hair|lash|brow|eyeline|highlight|glass/i.test([].concat(b.mesh.material).map(m=>m?.name||'').join()+b.mesh.name);if(hair)continue;
    const r=b.mesh.geometry.drawRange,s=r.start||0,e=Math.min(cnt,r.count===Infinity?cnt:s+r.count);
    for(let i=s;i<e;i+=3){const a=at(i),c=at(i+1),d=at(i+2);if(Math.abs(b.W[a*3]-eye.x)<near&&Math.abs(b.W[a*3+1]-eye.y)<near&&b.W[a*3+2]>hp.z-span)tris.push(b,a,c,d);}}
  const ray=new THREE.Ray(),A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),hitP=new THREE.Vector3();
  const cast=i=>{const q=pt(i),o=cam.position,dir=new THREE.Vector3(q.x,q.y,.5).unproject(cam).sub(o).normalize();ray.set(o,dir);let best=null,bd=1e9;
    for(let t=0;t<tris.length;t+=4){const W=tris[t].W;A.fromArray(W,tris[t+1]*3);B.fromArray(W,tris[t+2]*3);C.fromArray(W,tris[t+3]*3);
      if(ray.intersectTriangle(A,B,C,false,hitP)){const d=hitP.distanceTo(o);if(d<bd){bd=d;best={p:hitP.clone(),b:tris[t],v:tris[t+1]};}}}return best;};
  const want=[...new Set([...MP,...INNER_UP,...INNER_LO])],hit={};const keep={...view,points:Object.fromEntries(want.map(i=>[i,[+seen[i].x.toFixed(5),+seen[i].y.toFixed(5)]]))};for(const i of want)hit[i]=cast(i);
  {const lip=hit[17]||hit[14],mwd=hit[61]&&hit[291]?hit[61].p.distanceTo(hit[291].p):span;if(lip)for(let t=0;t<=.4;t+=.05){const o=found[152],l=found[17];found[152]={x:o.x+(l.x-o.x)*(t?.06:0),y:o.y+(l.y-o.y)*(t?.06:0),z:0};const h=cast(152);if(h&&h.p.z>lip.p.z-mwd*.45){hit[152]=h;break;}hit[152]=null;}}
  const votes=new Map();for(const i of MP.slice(17))if(hit[i])votes.set(hit[i].b,(votes.get(hit[i].b)||0)+1);
  if(!votes.size)return {ok:false,why:'face points missed the mesh'};
  // paired points: GNM -> this face. Lower face counts most.
  const src=[],dst=[],wt=[];MP.forEach((m,k)=>{if(!hit[m]||k<17&&k!==8)return;src.push(pack.lm[k]);dst.push(hit[m].p.toArray());wt.push(k>=48?3:k===8?2:1);});
  const mw=hit[61]&&hit[291]?hit[61].p.distanceTo(hit[291].p):0;if(!mw)return {ok:false,why:'mouth corners missed'};
  const mean=(X,ax)=>{let s=0,w=0;X.forEach((x,i)=>{s+=x[ax]*wt[i];w+=wt[i];});return s/w;};
  const sc=[0,1,2].map(ax=>{const a=mean(src,ax),b=mean(dst,ax);let n=0,d=0;src.forEach((x,i)=>{n+=wt[i]*(x[ax]-a)*(dst[i][ax]-b);d+=wt[i]*(x[ax]-a)**2;});return [n/d,a,b];});
  const eyeS=hit[33].p.distanceTo(hit[263].p)/.0895;
  if(!(sc[0][0]>0&&sc[1][0]>0))return {ok:false,why:'bad fit'};
  sc[2][0]=Math.min(1.3*sc[1][0],Math.max(.5*sc[1][0],sc[2][0]));sc[2][2]-=0;
  const aff=p=>[0,1,2].map(a=>(p[a]-sc[a][1])*sc[a][0]+sc[a][2]);
  // thin-plate (|r|) correction so every landmark lands exactly
  const N=src.length,PS=src.map(aff),Q=[];for(let i=0;i<N;i++){Q.push([]);for(let j=0;j<N;j++)Q[i][j]=Math.exp(-(((PS[i][0]-PS[j][0])**2+(PS[i][1]-PS[j][1])**2+(PS[i][2]-PS[j][2])**2))/(2*(mw*.55)**2))+(i===j?.02:0);}
  const R=PS.map((p,i)=>p.map((x,a)=>dst[i][a]-x));
  for(let c=0;c<N;c++){let pv=c;for(let r=c+1;r<N;r++)if(Math.abs(Q[r][c])>Math.abs(Q[pv][c]))pv=r;[Q[c],Q[pv]]=[Q[pv],Q[c]];[R[c],R[pv]]=[R[pv],R[c]];
    for(let r=c+1;r<N;r++){const f=Q[r][c]/Q[c][c];if(!f)continue;for(let k=c;k<N;k++)Q[r][k]-=f*Q[c][k];for(let a=0;a<3;a++)R[r][a]-=f*R[c][a];}}
  for(let c=N-1;c>=0;c--)for(let a=0;a<3;a++){let s=R[c][a];for(let k=c+1;k<N;k++)s-=Q[c][k]*R[k][a];R[c][a]=s/Q[c][c];}
  const n=pack.n,SP=new Float32Array(n*3);
  for(let i=0;i<n;i++){const p=aff([pack.P[i*3],pack.P[i*3+1],pack.P[i*3+2]]),o=p.slice();for(let j=0;j<N;j++){const e=Math.exp(-((p[0]-PS[j][0])**2+(p[1]-PS[j][1])**2+(p[2]-PS[j][2])**2)/(2*(mw*.55)**2));for(let a=0;a<3;a++)o[a]+=e*R[j][a];}SP.set(o,i*3);}
  const mwS=mw/Math.hypot(...[0,1,2].map(a=>pack.lm[54][a]-pack.lm[48][a]));
  const chinS=hit[152]&&hit[13]?(hit[13].p.y-hit[152].p.y)/(pack.lm[62][1]-pack.lm[8][1]):mwS;
  // movement scale: mouth width sideways, lip-to-chin height vertically, never wildly apart
  const sx=mwS,sy=Math.min(1.35*mwS,Math.max(.7*mwS,chinS)),sz=(sx+sy)/2;
  // the seam between the lips
  const seam=INNER_UP.map((u,i)=>[(hit[u]?.p.x??0)/2+(hit[INNER_LO[i]]?.p.x??0)/2,((hit[u]?.p.y??0)+(hit[INNER_LO[i]]?.p.y??0))/2,((hit[u]?.p.z??0)+(hit[INNER_LO[i]]?.p.z??0))/2]).sort((a,b)=>a[0]-b[0]);
  const seamAt=(x,c)=>{if(x<=seam[0][0])return seam[0][c];for(let i=1;i<seam.length;i++)if(x<=seam[i][0]){const t=(x-seam[i-1][0])/(seam[i][0]-seam[i-1][0]||1);return seam[i-1][c]*(1-t)+seam[i][c]*t;}return seam.at(-1)[c];},seamY=x=>seamAt(x,1),seamZ=x=>seamAt(x,2);
  const mc=hit[13].p.clone().add(hit[14].p).multiplyScalar(.5),half=mw/2;
  // vertices welded across split meshes, so skin that was cut into pieces still moves as one
  const cell=mw*4e-4,ids=new Map(),W=[],refs=[],own=[];
  for(const b of baked)b.id=new Int32Array(b.n).fill(-1);
  const cand=baked.filter(b=>{const nm=[].concat(b.mesh.material).map(m=>m?.name||'').join()+' '+b.mesh.name;if(/hair|glass|hat|cloth|shoe|ear|nail|highlight|iris|pupil|sclera|eyewhite|wolf3d_eye/i.test(nm)&&!/tooth|teeth|tongue|mouth|skin/i.test(nm)&&!votes.has(b))return false;return true;});
  for(const b of cand)for(let i=0;i<b.n;i++){const x=b.W[i*3],y=b.W[i*3+1],z=b.W[i*3+2];
    if(Math.abs(x-mc.x)>mw*2||y>mc.y+mw*1.6||y<mc.y-mw*1.6||z<mc.z-mw*2)continue;
    const k=Math.round(x/cell)+'_'+Math.round(y/cell)+'_'+Math.round(z/cell);let id=ids.get(k);if(id===undefined){id=W.length/3;ids.set(k,id);W.push(x,y,z);refs.push([]);own.push(b);}
    b.id[i]=id;refs[id].push(b);}
  const m=W.length/3,adj=Array.from({length:m},()=>[]);
  for(const b of cand){const ix=b.mesh.geometry.index,cnt=ix?ix.count:b.n;for(let i=0;i<cnt;i+=3){const t=[0,1,2].map(k=>b.id[ix?ix.getX(i+k):i+k]);for(let k=0;k<3;k++){const p=t[k],q=t[(k+1)%3];if(p>=0&&q>=0&&p!==q){adj[p].push(q);adj[q].push(p);}}}}
  // connected pieces; the skin is the one under the face points
  const comp=new Int32Array(m).fill(-1);let cn=0;for(let s=0;s<m;s++){if(comp[s]>=0)continue;const st=[s];comp[s]=cn;while(st.length){const x=st.pop();for(const y of adj[x])if(comp[y]<0){comp[y]=cn;st.push(y);}}cn++;}
  const skin=new Set();for(const i of MP.slice(48).concat(MP[8],MP[33])){const h=hit[i];if(h&&h.b.id[h.v]>=0)skin.add(comp[h.b.id[h.v]]);}
  // upper or lower lip: decided along the surface, not by height alone
  const dist=(seeds)=>{const D=new Float64Array(m).fill(1e9),h=[];const push=(d,i)=>{let c=h.push([d,i])-1;while(c){const p=c-1>>1;if(h[p][0]<=h[c][0])break;[h[p],h[c]]=[h[c],h[p]];c=p;}};
    const pop=()=>{const t=h[0],l=h.pop();if(h.length){h[0]=l;let c=0;for(;;){let q=2*c+1;if(q>=h.length)break;if(q+1<h.length&&h[q+1][0]<h[q][0])q++;if(h[c][0]<=h[q][0])break;[h[c],h[q]]=[h[q],h[c]];c=q;}}return t;};
    for(const s of seeds){D[s]=0;push(0,s);}while(h.length){const [d,i]=pop();if(d>D[i])continue;for(const j of adj[i]){const e=d+Math.hypot(W[i*3]-W[j*3],W[i*3+1]-W[j*3+1],W[i*3+2]-W[j*3+2]);if(e<D[j]-1e-9){D[j]=e;push(e,j);}}}return D;};
  const up=[],lo=[];for(let i=0;i<m;i++){if(!skin.has(comp[i]))continue;const x=W[i*3]-mc.x,y=W[i*3+1]-seamY(W[i*3]),z=W[i*3+2]-mc.z;if(Math.abs(x)>half*.8||z<-mw*.22)continue;if(y>mw*.055&&y<mw*.2)up.push(i);if(y<-mw*.055&&y>-mw*.24)lo.push(i);}
  const DU=dist(up),DL=dist(lo);
  // 0 = follows the upper lip, 1 = follows the lower lip; soft inside the mouth corners, by height away from the lips
  const low=new Float32Array(m);for(let i=0;i<m;i++){let t=smooth(.36,.64,DU[i]/(DU[i]+DL[i]+1e-9));const y=W[i*3+1]-seamY(W[i*3]),f=smooth(mw*.13,mw*.26,Math.abs(y))*smooth(-mw*.45,-mw*.25,(W[i*3+2]-mc.z)+Math.max(0,Math.abs(W[i*3]-mc.x)-half*.5)*.9);const far=smooth(mw*.3,mw*.45,Math.abs(y));const q=Math.max(f,far);low[i]=t*(1-q)+(y<0?1:0)*q;}
  // painted mouth: the way from upper to lower lip along the skin is short when there is no opening to go around
  let way=1e9;for(const i of lo)if(Math.abs(W[i*3]-mc.x)<half*.35)way=Math.min(way,DU[i]/mw);const sealed=way<.24;
  // movement for every point: blend of the closest GNM skin points on the same side of the mouth
  const K=pack.keys.length,out=new Float32Array(K*m*3);
  // per sound: how far the lips part and how much the corners come in (fractions of this mouth)
  const near1=(l)=>{let b=0,bd=1e9;for(let j=0;j<n;j++){const d=(pack.P[j*3]-l[0])**2+(pack.P[j*3+1]-l[1])**2+(pack.P[j*3+2]-l[2])**2;if(d<bd){bd=d;b=j;}}return b;},jU=near1(pack.lm[62]),jL=near1(pack.lm[66]),jC=near1(pack.lm[54]);
  const open=pack.keys.map((_,k)=>Math.max(0,pack.D[(k*n+jU)*3+1]-pack.D[(k*n+jL)*3+1])/.0175),inw=pack.keys.map((_,k)=>Math.max(0,-pack.D[(k*n+jC)*3])/.025);
  const cy=new Float32Array(cn),cz=new Float32Array(cn).fill(-1e9),cc=new Float32Array(cn);for(let i=0;i<m;i++){cy[comp[i]]+=W[i*3+1];cc[comp[i]]++;cz[comp[i]]=Math.max(cz[comp[i]],W[i*3+2]);}
  let inner=0;
  for(let i=0;i<m;i++){
    const x=W[i*3],y=W[i*3+1],z=W[i*3+2],c=comp[i];
    const nm=[].concat(own[i].mesh.material).map(q=>q?.name||'').join()+own[i].mesh.name;
    const isSkin=skin.has(c);
    if(!isSkin){ // teeth and tongue: lower ones ride the jaw, upper ones stay
      const inMouth=Math.abs(x-mc.x)<mw*.8&&Math.abs(y-mc.y)<mw*.5&&Math.abs(cy[c]/cc[c]-mc.y)<mw*.32&&z<mc.z+mw*.02&&cz[c]<mc.z+mw*.04&&!/glass|lens|frame/i.test(nm);
      if(!inMouth)continue;inner++;
      for(let k=0;k<K;k++){out[(k*m+i)*3]=-(x-mc.x)*inw[k]*.75;out[(k*m+i)*3+2]=-mw*.015*inw[k];}
      const low=/tongue/i.test(nm)||cy[c]/cc[c]<seamY(x)+mw*.01;if(!low)continue;
      for(let k=0;k<K;k++){const J=pack.jaw[k];out[(k*m+i)*3+1]=J[1]*sy;out[(k*m+i)*3+2]+=J[2]*sz;}continue;}
    const strict=1-smooth(half*.9,half*1.3,Math.abs(x-mc.x));
    const rad=1-smooth(mw*1.15,mw*1.6,Math.hypot((x-mc.x)*.9,y-mc.y));if(rad<=0)continue;
    for(const [side,part] of [[1,1-low[i]],[-1,low[i]]]){if(part<.002)continue;
      const q=[];let far=1e9;for(let j=0;j<n;j++){const ax=SP[j*3]-x,ay=SP[j*3+1]-y,az=(SP[j*3+2]-z)*.7;let d2=ax*ax+ay*ay+az*az;if(d2>=far*far)continue;let d=Math.sqrt(d2);if(pack.L[j]!==side)d+=strict*mw*.6;if(d>=far)continue;
        let p=q.length;q.push([d,j]);while(p&&q[p-1][0]>d){q[p]=q[p-1];p--;}q[p]=[d,j];if(q.length>10)q.pop();if(q.length===10)far=q[9][0];}
      const d0=q[0][0],s=Math.max(mw*.022,d0*.6+q.at(-1)[0]*.25);
      let sw=0;for(const e of q){e[2]=Math.exp(-((e[0]-d0)**2)/(2*s*s));sw+=e[2];}
      const fade=(1-smooth(mw*.3,mw*.75,Math.min(d0,mw*.75)-(d0>mw*.55?0:0)))*rad*part;if(fade<=0)continue;
      for(let k=0;k<K;k++)for(let a=0;a<3;a++){let v=0;for(const e of q)v+=e[2]*pack.D[(k*n+e[1])*3+a];out[(k*m+i)*3+a]+=v/sw*fade*(a===0?sx:a===1?sy:sz);}}
  }
  // the lining behind the lips steps aside as the mouth opens, so it never hangs across the corners like a curtain
  let lw=Float32Array.from(low);for(let it=0;it<5;it++){const o=lw.slice();for(let i=0;i<m;i++){if(!adj[i].length)continue;let a=0;for(const j of adj[i])a+=o[j];lw[i]=.4*o[i]+.6*a/adj[i].length;}}
  for(let i=0;i<m;i++){if(!skin.has(comp[i]))continue;const dx=W[i*3]-mc.x,u=Math.abs(dx)/half;if(u>1.05||Math.abs(W[i*3+1]-seamY(W[i*3]))>mw*.4)continue;
    const back=smooth(mw*.05,mw*.13,seamZ(W[i*3])-W[i*3+2]);if(!back)continue;const e=back*smooth(.2,.55,u)*Math.min(1,8*lw[i]*(1-lw[i]));
    for(let k=0;k<K;k++){const t=(k*m+i)*3,o=Math.min(1,open[k]*1.4);out[t]+=Math.sign(dx)*o*e*Math.max(0,1.02-u)*half*.75;out[t+2]-=o*e*mw*.1;}}
  // light smoothing along the skin, never across the lips
  const side=new Int8Array(m);for(let i=0;i<m;i++)side[i]=low[i]<.5?1:-1;
  for(let it=0;it<2;it++)for(let k=0;k<K;k++){const o=out.slice(k*m*3,(k+1)*m*3);for(let i=0;i<m;i++){if(!skin.has(comp[i]))continue;const st=Math.abs(W[i*3]-mc.x)<half*.95;let cnt=0,a0=0,a1=0,a2=0;for(const j of adj[i]){if(st&&Math.abs(low[j]-low[i])>.5)continue;a0+=o[j*3];a1+=o[j*3+1];a2+=o[j*3+2];cnt++;}if(cnt<3)continue;const t=(k*m+i)*3;out[t]=o[i*3]*.6+a0/cnt*.4;out[t+1]=o[i*3+1]*.6+a1/cnt*.4;out[t+2]=o[i*3+2]*.6+a2/cnt*.4;}}
  // write as ordinary face shapes
  const made=[],v=new THREE.Vector3();
  for(const b of cand){let any=false;const arr=[],least=mw*.006;for(let k=0;k<K;k++){const a=new Float32Array(b.n*3);for(let i=0;i<b.n;i++){const id=b.id[i];if(id<0)continue;const t=(k*m+id)*3;if(!out[t]&&!out[t+1]&&!out[t+2])continue;if(Math.abs(out[t])+Math.abs(out[t+1])+Math.abs(out[t+2])>least)any=true;v.set(out[t],out[t+1],out[t+2]).applyMatrix3(b.inv[i]);a[i*3]=v.x;a[i*3+1]=v.y;a[i*3+2]=v.z;}arr.push(a);}
    if(any)made.push({mesh:b.mesh,arr});}
  const ms={find:Math.round(T1-T0),fit:Math.round(performance.now()-T1)};
  return {ok:true,made,keys:pack.keys,ms,keep,info:{mw,scale:[sx,sy],points:src.length,skinVerts:m,pieces:cn,way:+way.toFixed(3),sealed,inner,up:up.length,lo:lo.length}};
}
// Add the shapes to the meshes in place; what the model already has stays as it is.
export function apply(res,root,prefix='gnm_'){
  const users=new Map();root.traverse(o=>{if(o.isMesh)(users.get(o.geometry)||users.set(o.geometry,[]).get(o.geometry)).push(o);});
  const done=[];
  for(const {mesh,arr} of res.made){const g=mesh.geometry,old=g.morphAttributes.position||[];
    if(old.length&&!g.morphTargetsRelative)continue;g.morphTargetsRelative=true;
    g.morphAttributes.position=[...old,...arr.map(a=>new BufferAttribute(a,3))];
    for(const k of Object.keys(g.morphAttributes))if(k!=='position'){const l=g.morphAttributes[k],zero=new BufferAttribute(new Float32Array(mesh.geometry.attributes.position.count*(l[0]?.itemSize||3)),l[0]?.itemSize||3);g.morphAttributes[k]=[...l,...arr.map(()=>zero)];}
    for(const o of users.get(g)||[mesh]){o.morphTargetDictionary||={};const inf=o.morphTargetInfluences||=[];while(inf.length<old.length)inf.push(0);res.keys.forEach((k,i)=>{o.morphTargetDictionary[prefix+k]=old.length+i;inf[old.length+i]=0;});}
    done.push({mesh,start:old.length});}
  return done;
}
