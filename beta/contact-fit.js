// Fit a small moving surface to the character once, in the import T-pose.
// Positions are world-space metres. The loader already aligns the humanoid
// axes and normalizes scale for VRM, GLB and converted skeletons.
const sides=['left','right'];
const skin=/skin(?!ned)|body|torso|flesh|naked|素体|肌|身体|からだ/i;
const exclude=/cloth|outfit|garment|jacket|shirt|sleeve|jean|trouser|pant|shorts|sock|stocking|tights|leggin|skirt|dress|gown|coat|suit|armou?r|bikini|underwear|bra(?:\b|_)|swim|shoe|boot|glove|vest|hoodie|belt|pouch|strap|accessor|hat\b|hair|wig|(?:^|[^r])face|head|eye|lash|corset|sweater|blouse|(?:^|[^a-z])(?:tops?|bottoms?)(?:[^a-z]|$)|ネクタイ|スカート|シャツ|靴|服|髪/i;
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));

// A single indexed geometry can be shared by skin, a skirt and a jacket.
// Walk only the material's indices. Clothing visibility never changes fit.
export function materialKind(mesh,material){
  const name=material?.name||'';
  if(/outline/i.test(name)||exclude.test(name))return 0;
  if(skin.test(name))return 2;
  const piece=mesh.name||'';
  if(exclude.test(piece))return 0;
  if(skin.test(piece))return 2;
  const parent=mesh.parent?.name||'';
  if(exclude.test(parent))return 0;
  return skin.test(parent)?2:1;
}

function directions(V,count,slopes){
  const out=[new V(0,1,0),new V(0,-1,0)];
  for(const slope of slopes)for(let i=0;i<count;i++){
    const a=2*Math.PI*i/count;
    out.push(new V(Math.cos(a),slope,Math.sin(a)).normalize());
  }
  return out;
}

// Keep the extremal skin vertices for each slice. Their skin weights are
// retained, so the back of a thigh bends with the pelvis and knee.
function envelope(points,dirs){
  const keep=new Set();
  for(const dir of dirs){
    let best=-Infinity,vertex;
    for(const v of points){
      const d=v.rest.dot(dir);
      if(d>best){best=d;vertex=v;}
    }
    if(vertex)keep.add(vertex);
  }
  return [...keep];
}

export function skinRanges(root){
  const parts=[];
  root.traverse(mesh=>{
    if(!mesh.isSkinnedMesh||!mesh.skeleton||!mesh.getVertexPosition)return;
    const g=mesh.geometry,attrs=g?.attributes;
    if(!attrs?.position||!attrs.skinWeight||!attrs.skinIndex)return;
    const mats=[].concat(mesh.material);
    const n=g.index?.count??attrs.position.count;
    const ranges=g.groups.length?g.groups:[{start:0,count:n,materialIndex:0}];
    for(const range of ranges){
      const kind=materialKind(mesh,mats[range.materialIndex]||mats[0]);
      if(kind)parts.push({mesh,kind,from:range.start,to:Math.min(n,range.start+range.count)});
    }
  });
  return parts;
}

function readBody(a,nodes,raw,V){
  const samples=new Map();
  const parts=skinRanges(a.vrm.scene);
  const links=new Map();
  const vertex=new V();
  // Cap the import work on dense models. The index ranges can also
  // contain repeated vertices shared across faces and outline passes.
  const budget=parts.reduce((sum,g)=>sum+g.to-g.from,0);
  for(const {mesh,kind,from,to} of parts){
    const stride=Math.max(1,Math.ceil(budget/68000),Math.ceil((to-from)/26000));
    const g=mesh.geometry,{skinIndex,skinWeight}=g.attributes;
    if(!links.has(mesh.skeleton)){
      links.set(mesh.skeleton,mesh.skeleton.bones.map(b=>{
        while(b&&!raw.has(b)){
          if(exclude.test(b.name))return;
          b=b.parent;
        }
        return raw.get(b);
      }));
    }
    const bones=links.get(mesh.skeleton);
    const seen=new Set();
    for(let j=from;j<to;j+=stride){
      const i=g.index?g.index.getX(j):j;
      if(seen.has(i))continue;
      seen.add(i);
      let primary,max=0;
      for(let k=0;k<4;k++){
        const w=skinWeight.getComponent(i,k),id=bones[skinIndex.getComponent(i,k)];
        if(id&&w>max){primary=id;max=w;}
      }
      if(!primary||/head|neck|Shoulder|Foot|Toes/.test(primary))continue;
      mesh.getVertexPosition(i,vertex).applyMatrix4(mesh.matrixWorld);
      if(!Number.isFinite(vertex.lengthSq()))continue;
      if(!samples.has(primary))samples.set(primary,[[],[]]);
      samples.get(primary)[kind-1].push({rest:vertex.clone(),mesh,i});
    }
  }
  // Convert just the selected vertices to normalized-bone local offsets.
  function bind(v){
    if(v.bind)return v;
    const {mesh,i}=v,g=mesh.geometry.attributes,bones=links.get(mesh.skeleton);
    v.bind=[];v.p=new V();
    let sum=0;
    for(let k=0;k<4;k++){
      const weight=g.skinWeight.getComponent(i,k);
      const joint=nodes.get(bones[g.skinIndex.getComponent(i,k)]);
      if(!joint||weight<=.001)continue;
      v.bind.push({joint,weight,local:v.rest.clone().applyMatrix4(joint.inv)});
      sum+=weight;
    }
    for(const b of v.bind)b.weight/=sum;
    delete v.mesh;
    return v;
  }
  return {points:name=>{
    const bins=samples.get(name);
    return bins?(bins[1].length?bins[1]:bins[0]):[];
  },bind};
}

function fallback(center,radii,anchor,dirs,V){
  return dirs.map(d=>{
    const rest=d.clone().multiply(radii).add(center);
    return {p:new V(),bind:[{joint:anchor,weight:1,local:rest.applyMatrix4(anchor.inv)}]};
  });
}

export function fit(a){
  const h=a.vrm.humanoid,root=a.vrm.scene,V=root.position.constructor;
  root.updateMatrixWorld(true);
  const nodes=new Map(),raw=new Map();
  const names=['hips','spine','chest','upperChest','neck','head'];
  for(const side of sides){
    for(const part of ['UpperLeg','LowerLeg','Foot','Shoulder','UpperArm','LowerArm','Hand'])names.push(side+part);
    for(const finger of ['Thumb','Index','Middle','Ring','Little'])
      for(const part of ['Metacarpal','Proximal','Intermediate','Distal'])names.push(side+finger+part);
  }
  for(const name of names){
    const bone=h.getNormalizedBoneNode(name),source=h.getRawBoneNode(name);
    if(!bone||!source)continue;
    raw.set(source,name);
    nodes.set(name,{bone,rest:bone.getWorldPosition(new V()),inv:bone.matrixWorld.clone().invert()});
  }
  const pos=k=>nodes.get(k)?.rest;
  const hip=pos('hips'),head=pos('head');
  if(!hip||!head||!(head.y>hip.y))return;
  const size=(head.y-hip.y)/.5;
  const dirs=directions(V,16,[-1.85,-.68,0,.68,1.85]);
  const small=directions(V,8,[-.8,0,.8]);
  const {points,bind}=readBody(a,nodes,raw,V);
  const volumes=[],arms=[];
  function hull(name,anchor,cloud,center,radii){
    const joint=nodes.get(anchor);
    if(!joint)return;
    // A few stray vertices at a cut seam cannot define a closed solid.
    const corners=envelope(cloud,dirs);
    const measured=corners.length>=8&&corners.some(v=>v.rest.y>center.y+.32*radii.y)
      &&corners.some(v=>v.rest.y<center.y-.32*radii.y)
      &&corners.some(v=>v.rest.z>center.z+.32*radii.z)
      &&corners.some(v=>v.rest.z<center.z-.32*radii.z);
    const vertices=measured?corners.map(bind):fallback(center,radii,joint,dirs,V);
    const planes=dirs.map(d=>({local:d.clone().transformDirection(joint.inv),n:new V(),limit:0}));
    // Include the six world-space bounds in the same surface. Otherwise
    // changing the search margin can change the contact near a corner.
    for(const axis of ['x','y','z'])for(const sign of [-1,1]){
      const n=new V();n[axis]=sign;
      planes.push({n,limit:0});
    }
    volumes.push({name,joint,measured,vertices,min:new V(),max:new V(),planes});
  }
  const torso=['hips','spine','chest','upperChest'].flatMap(points);
  const pelvis=torso.slice();
  const legWidth=pos('leftUpperLeg')&&pos('rightUpperLeg')?
    clamp(pos('leftUpperLeg').distanceTo(pos('rightUpperLeg'))*.5,.064*size,.135*size):.09*size;
  const shoulders=pos('leftUpperArm')&&pos('rightUpperArm')?
    pos('leftUpperArm').distanceTo(pos('rightUpperArm'))*.5:.14*size;
  const width=clamp(shoulders,.105*size,.2*size);
  for(const side of sides){
    const key=side+'UpperLeg',lower=side+'LowerLeg';
    const u=pos(key),l=pos(lower),f=pos(side+'Foot');
    if(!u||!l)continue;
    const thigh=points(key),shin=points(lower),length=u.distanceTo(l);
    pelvis.push(...thigh.filter(v=>v.rest.y>u.y-.21*length));
    const thighRadius=clamp(legWidth*.91,.06*size,.106*size);
    const sameSide=v=>(v.rest.x-hip.x)*(u.x-hip.x)>0;
    const top=points('hips').filter(v=>sameSide(v)&&v.rest.y<u.y+.075*length);
    hull(key,key,thigh.concat(top,shin.filter(v=>v.rest.y>l.y-.03*length)),
      u.clone().lerp(l,.46),new V(thighRadius,length*.63,thighRadius*1.1));
    if(f)hull(lower,lower,shin.concat(thigh.filter(v=>v.rest.y<l.y+.03*length)),
      l.clone().lerp(f,.47),new V(.057*size,l.distanceTo(f)*.59,.061*size));
  }
  const band=(cloud,lo,hi)=>cloud.filter(v=>v.rest.y>=hip.y+lo*size&&v.rest.y<=hip.y+hi*size);
  hull('pelvis','hips',band(pelvis,-.15,.12),hip.clone().add(new V(0,-.015*size,0)),
    new V(legWidth+.077*size,.145*size,.12*size));
  hull('waist','spine',band(torso,.06,.265),hip.clone().add(new V(0,.16*size,0)),
    new V(width*.83,.143*size,.095*size));
  const chest=nodes.has('upperChest')?'upperChest':nodes.has('chest')?'chest':'spine';
  hull('chest',chest,band(torso,.18,.41),hip.clone().add(new V(0,.29*size,.012*size)),
    new V(width,.145*size,.123*size));
  for(const side of sides){
    const u=pos(side+'UpperArm'),e=pos(side+'LowerArm'),w=pos(side+'Hand');
    if(!u||!e||!w)continue;
    const length=e.distanceTo(w),reach=u.distanceTo(e)+length;
    if(length<.025||u.distanceTo(e)<.025)continue;
    const probes=[];
    const along=w.clone().sub(e).normalize(),forearm=points(side+'LowerArm');
    const radii=forearm.map(v=>{
      const r=v.rest.clone().sub(e),t=r.dot(along);
      return {t:t/length,d:r.addScaledVector(along,-t).length()};
    });
    function radius(t){
      const values=radii.filter(v=>Math.abs(v.t-t)<.152).map(v=>v.d).sort((a,b)=>a-b);
      return values.length>=6?clamp(values[Math.floor(.92*values.length)],size*.015,size*.067):
        size*(.038-.016*t);
    }
    probes.push({part:0,t:.82,radius:radius(0)});
    for(let i=0;i<=7;i++)probes.push({part:1,t:i/7,radius:radius(i/7)});
    const hand=points(side+'Hand');
    const skinPoints=new Set(envelope(hand,small));
    for(const finger of ['Thumb','Index','Middle','Ring','Little']){
      const k=side+finger;
      for(const joint of ['Metacarpal','Proximal','Intermediate','Distal']){
        for(const v of envelope(points(k+joint),small))skinPoints.add(v);
      }
    }
    for(const v of skinPoints)probes.push({part:2,v:bind(v),radius:.002*size});
    // Cover the middle of the palm, and fingers on unlabelled/partial rigs.
    const handBone=nodes.get(side+'Hand');
    const knuckle=pos(side+'MiddleProximal');
    const palm=knuckle?.distanceTo(w)||reach*.145;
    for(const t of [.38,.78]){
      const local=w.clone().addScaledVector(along,t*palm).applyMatrix4(handBone.inv);
      probes.push({part:2,local,radius:.018*size});
    }
    if(skinPoints.size<20){
      let fingers=0;
      for(const f of ['Thumb','Index','Middle','Ring','Little']){
        for(const j of ['Proximal','Intermediate','Distal']){
          const node=nodes.get(side+f+j);
          if(node){probes.push({part:2,node,radius:size*.012});fingers++;}
        }
      }
      if(!fingers)for(const t of [1.1,1.48,1.87])
        probes.push({part:2,local:w.clone().addScaledVector(along,palm*t).applyMatrix4(handBone.inv),radius:size*.019});
    }
    for(const p of probes)p.p=new V();
    arms.push({side,reach,probes,bones:['UpperArm','LowerArm','Hand'].map(k=>nodes.get(side+k).bone)});
  }
  return {size,volumes,arms};
}
