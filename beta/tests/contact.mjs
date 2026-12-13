// Run with node --test beta/tests/contact.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {skinRanges,materialKind} from '../contact-fit.js';
import {impact} from '../contact.js';

test('skin and garments sharing one geometry use separate index ranges',()=>{
  const names=['Jacket','Body_00_SKIN','Body_00_SKIN (Outline)','Skirt','Boots','Body_01_SKIN'];
  const mesh={name:'Bodybaked',isSkinnedMesh:true,skeleton:{},getVertexPosition(){},
    geometry:{index:{count:180},attributes:{position:{count:72},skinIndex:{},skinWeight:{}},
      groups:names.map((_,i)=>({materialIndex:i,start:i*30,count:30}))},
    material:names.map(name=>({name}))};
  const scan=()=>skinRanges({traverse:visit=>visit(mesh)}).map(g=>[g.from,g.to]);
  assert.deepEqual(scan(),[[30,60],[150,180]]);
  mesh.material[0].visible=false;mesh.material[3].visible=false;
  assert.deepEqual(scan(),[[30,60],[150,180]]);
});

test('reject garment labels even on a mesh named Body and keep unnamed rigs eligible',()=>{
  for(const name of ['Tops_01','bottoms','Dress','Shorts','Body_Cloth','Belt','Hoodie','スカート'])
    assert.equal(materialKind({name:'Body'},{name}),0,name);
  assert.equal(materialKind({name:'SkinnedMesh'},{}),1);
  assert.equal(materialKind({name:'Body'},{name:'Material.001'}),2);
  assert.equal(materialKind({name:'Plane',parent:{name:'Coat'}},{}),0);
});

function trial(fps,speed,size){
  const arm={bounce:0,speed:0,cooldown:0,lastGap:.02*size};
  const dt=1/fps;
  let gap=arm.lastGap,peak=0;
  for(let i=0;i<2*fps;i++){
    gap=Math.max(0,gap-speed*size*dt);
    impact(arm,gap,dt,size);
    peak=Math.max(arm.bounce/size,peak);
  }
  assert.ok(Math.abs(arm.bounce)<1e-8);
  return peak;
}
test('rest and slow contact produce no rebound, a quick approach settles after one impulse',()=>{
  for(const fps of [30,60,120])for(const scale of [.65,1,1.35]){
    assert.equal(trial(fps,.13,scale),0);
    const peak=trial(fps,.86,scale);
    assert.ok(peak>.002&&peak<.011);
  }
});
