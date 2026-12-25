# The dream, in the app's own measures: she stands at (0,0), the window is behind her. Light is worked out here and baked into two pictures.
import bpy, sys, math, time, json, numpy as np
from mathutils import Vector, noise
SPP=int(sys.argv[1]); bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; L=sc.collection.objects.link; sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
def mat(n,c):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); d=nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(c,c,c,1); nt.links.new(d.outputs[0],o.inputs[0]); return m,nt,d
def mesh(n,v,f,m,uv=None):
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(n,me); L(o); me.materials.append(m); me.polygons.foreach_set('use_smooth',[uv is not None and len(f)>20]*len(me.polygons))
    if uv:
        l=me.uv_layers.new(name='u')
        for p in me.polygons:
            for a,i in zip(p.loop_indices,range(len(p.vertices))): l.data[a].uv=uv(p.index,i,p.vertices[i])
    return o
def grid(n,nx,ny,fn,m,rect):
    x0,y0,w,h=rect; pad=.004; W=nx+1
    return mesh(n,[fn(i/nx,j/ny) for j in range(ny+1) for i in range(W)],[(j*W+i,j*W+i+1,(j+1)*W+i+1,(j+1)*W+i) for j in range(ny) for i in range(nx)],m,lambda p,i,v:(x0+pad+(w-2*pad)*((v%W)/nx),y0+pad+(h-2*pad)*((v//W)/ny)))
def box(n,x0,x1,y0,y1,z0,z1,m,rect=None):
    F=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]; q=[(0,0),(1,0),(1,1),(0,1)]
    uv=(lambda p,i,v:(rect[0]+rect[2]*((p%3)+.04+.92*q[i][0])/3,rect[1]+rect[3]*((p//3)+.04+.92*q[i][1])/2)) if rect else None
    return mesh(n,[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)],F,m,uv)
linen,_,_=mat('linen',.74); frame,_,_=mat('frame',.035); black,_,_=mat('black',.004); fm,nt,d=mat('floor',.3)
c=nt.nodes.new('ShaderNodeTexCoord'); k=nt.links.new; lay=[]
for s,det,lo,hi in((.9,8,.75,1.15),(5.,6,.88,1.10)):
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=det; r=nt.nodes.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.33; r.inputs['From Max'].default_value=.67; r.inputs['To Min'].default_value=lo; r.inputs['To Max'].default_value=hi; k(c.outputs['Object'],n.inputs[0]); k(n.outputs[0],r.inputs[0]); lay.append(r)
mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; k(lay[0].outputs[0],mu.inputs[0]); k(lay[1].outputs[0],mu.inputs[1]); m2=nt.nodes.new('ShaderNodeMath'); m2.operation='MULTIPLY'; m2.inputs[1].default_value=.32; k(mu.outputs[0],m2.inputs[0]); k(m2.outputs[0],d.inputs[0])
# bed
ang=math.radians(17); bx,by=-.66,2.75; bw,bl,top=1.62,2.08,.52; C,S=math.cos(ang),math.sin(ang); wp=lambda x,y,z:(bx+x*C-y*S,by+x*S+y*C,z)
def boxb(*a,**kw):
    o=box(*a,**kw)
    for v in o.data.vertices: v.co=wp(*v.co)
    return o
bed=[boxb('plinth',-bw/2-.08,bw/2+.08,-bl/2-.08,bl/2+.08,.10,.24,frame,rect=(.5,.75,.5,.25))]; boxb('foot',-bw/2+.2,bw/2-.2,-bl/2+.2,bl/2-.2,0,.10,black)
def matt(u,v):
    x,y=(u-.5)*bw,(v-.5)*bl; e=(1-abs(u*2-1)**9)*(1-abs(v*2-1)**9); d=.05*math.exp(-((x-.18)**2*8+(y+.02)**2*1.5)); wr=.016*noise.noise(Vector((x*5+y*2.2,y*2,1)))+.011*noise.noise(Vector((x*11-y*5,y*6,4)))+.028*abs(noise.noise(Vector(((x-.18)*3.2,y*1.4,9)))); q=max(e,0)**.22; return wp(x,y,.24+(top-.24)*q-(d-wr)*q)
bed.append(grid('mattress',72,84,matt,linen,(0,0,.5,.5)))
def pillow(cx,cy,rz,sd,rect):
    w,h,t=.70,.46,.125
    def f(u,v,s):
        a,b=u*2-1,v*2-1; g=max(0,(1-abs(a)**3.2)*(1-abs(b)**3.2))**.55; dent=.35*math.exp(-(a*a*3+b*b*4)) if s>0 else 0; n=.10*noise.noise(Vector((a*2.6+sd,b*2.6,sd)))+.06*abs(noise.noise(Vector((a*5,b*5+sd,2)))); x,y,z=a*w/2*(1-.07*(1-b*b)*a**4),b*h/2*(1-.07*(1-a*a)*b**4),s*t*g*(1-dent)*(1+n*2); c,q=math.cos(rz),math.sin(rz); X,Y=cx+x*c-y*q,cy+x*q+y*c; return wp(X,Y,top+t*.70+z+(Y-cy)*.36)
    for i,s in enumerate((1,-1)): bed.append(grid('pillow',28,22,lambda u,v:f(u,v,s),linen,(rect[0]+rect[2]*i/2,rect[1],rect[2]/2,rect[3])))
pillow(-.38,.70,.12,1.,(.5,.5,.25,.25)); pillow(.40,.73,-.15,5.,(.75,.5,.25,.25))
# the sheet: from the bed, over its edge, along the floor, to her
P=[Vector(p) for p in (wp(-.50,.10,0),wp(.05,-.12,0),wp(.55,-.30,0),wp(1.02,-.52,0),(.62,1.55,0),(.44,1.05,0),(.10,.72,0),(-.02,.40,0),(.10,.12,0))]
def path(t):
    t*=len(P)-1; i=min(int(t),len(P)-2); f=t-i; q=lambda j:P[max(0,min(len(P)-1,j))]; a,b,c,d=q(i-1),q(i),q(i+1),q(i+2); return .5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3)
def ground(x,y):
    X,Y=(x-bx)*C+(y-by)*S,-(x-bx)*S+(y-by)*C; o=max(abs(X)-bw/2-.05,abs(Y)-bl/2-.05); return (top+.03)*(1-sm(-.02,.17,o))+.008
fold=lambda p,s:math.sin(p*9+3*noise.noise(Vector((p*1.3,s*.8,1)))+s*.7)*.5+math.sin(p*19+4*noise.noise(Vector((p*2,s*.6,6)))-s*1.1)*.3
def sheet(u,v):
    c=path(v); n=path(min(1,v+.012))-path(max(0,v-.012)); n.normalize(); w=(1.25-.72*sm(.12,.6,v)+.08*math.sin(v*9))*(1-.55*sm(.86,1,v)); a=(u-.5)*w; p=c+Vector((n.y,-n.x,0))*a; am=(.038+.035*sm(.25,.5,v))*(1-.75*sm(.8,1,v)); return (p.x,p.y,ground(p.x,p.y)+am*(fold(a/w*1.5+.2,v*6)+.8)*(1-abs(u*2-1)**6*.8))
bed.append(grid('sheet',54,230,sheet,linen,(0,.5,.5,.5)))
FX0,FX1,FY0,FY1=-3.2,3.2,-6.6,7.4; floor=mesh('floor',[(FX0,FY0,0),(FX1,FY0,0),(FX1,FY1,0),(FX0,FY1,0)],[(0,1,2,3)],fm,lambda p,i,v:[(0,0),(1,0),(1,1),(0,1)][i])
# the window
Y,x0,x1,z0,z1=7.4,-.93,.93,1.10,4.30; B=.042
for a in((-14,x0,0,14),(x1,14,0,14),(x0,x1,0,z0),(x0,x1,z1,14)): box('v',a[0],a[1],Y,Y+.02,a[2],a[3],black)
for i in(1,2): x=x0+(x1-x0)*i/3; box('b',x-B,x+B,Y,Y+.02,z0,z1,black)
for i in(1,2,3): z=z0+(z1-z0)*i/4; box('b',x0,x1,Y,Y+.02,z-B,z+B,black)
box('roof',-14,14,Y,Y+.02,14,60,black)
su=bpy.data.lights.new('sun','SUN'); su.energy=math.pi*2; su.angle=math.radians(.75); so=bpy.data.objects.new('sun',su); L(so); so.rotation_euler=Vector((.03,-1,-.275)).to_track_quat('-Z','Y').to_euler()
ar=bpy.data.lights.new('sky','AREA'); ar.shape='RECTANGLE'; ar.size=2.; ar.size_y=3.; ar.energy=210; ao=bpy.data.objects.new('sky',ar); L(ao); ao.location=(0,Y-.05,2.7); ao.rotation_euler=Vector((0,-1,0)).to_track_quat('-Z','Y').to_euler()
sc.render.engine='CYCLES'; cy=sc.cycles; cy.samples=SPP; cy.max_bounces=4; cy.use_denoising=False; sc.render.bake.margin=6
def bake(objs,img):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True); m=o.data.materials[0]; nt=m.node_tree; t=nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage'); t.name='BK'; t.image=img; nt.nodes.active=t
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.bake(type='COMBINED'); a=np.empty(img.size[0]*img.size[1]*4,np.float32); img.pixels.foreach_get(a); return a.reshape(img.size[1],img.size[0],4)[::-1,:,0].copy()
import cv2
out={}
for name,objs,w,h in(('floor',[floor],1024,2048),('bed',bed,1024,1024)):
    ch=[]
    for lamp in('sun','sky'):
        so.hide_render=lamp!='sun'; ao.hide_render=lamp!='sky'; t=time.time(); img=bpy.data.images.new(name+lamp,w,h,float_buffer=True); a=bake(objs,img); print(name,lamp,round(time.time()-t),'s max',a.max(),'p99',np.percentile(a,99)); a=np.maximum(a,0); g=cv2.bilateralFilter(a,7,.12,2.2); ch.append(np.clip(np.sqrt(g/(1. if lamp=='sun' else .5)),0,1))
    im=np.zeros((h,w,3),np.float32); im[...,2]=ch[0]; im[...,1]=ch[1]; cv2.imwrite(f'/tmp/bl/{name}.webp',(im*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite(f'/tmp/bl/{name}.png',(im*255+.5).astype(np.uint8))
# the shape of the bed, small: positions in tenths of a millimetre
pos=[];uv=[];idx=[];seen={}
for o in bed:
    me=o.data; l=me.uv_layers[0].data; me.calc_loop_triangles()
    for t in me.loop_triangles:
        for v,lp in zip(t.vertices,t.loops):
            q=tuple(round(x,5) for x in l[lp].uv); key=(o.name,v,q)
            if key not in seen: seen[key]=len(pos); co=me.vertices[v].co; pos.append((co.x,co.z,-co.y)); uv.append(q)
            idx.append(seen[key])
P_=np.round(np.array(pos)*8000).astype('<i2'); U=np.round(np.array(uv)*65535).astype('<u2'); I=np.array(idx,'<u2'); print('verts',len(P_),'tris',len(I)//3); assert len(P_)<65536
open('/tmp/bl/bed.bin','wb').write(np.array([len(P_),len(I)],'<u4').tobytes()+P_.tobytes()+(b'\0'*(-P_.nbytes%4))+U.tobytes()+I.tobytes())
