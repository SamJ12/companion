// Smart Jiggle (src/flesh.js), one whole frame of it, step for step the same, compiled: frame() is its update().

typedef double f; typedef unsigned char u8; typedef signed char i8;
extern unsigned char __heap_base; static unsigned long top=0;
#define EXPORT(n) __attribute__((export_name(#n)))
EXPORT(alloc) void* alloc(unsigned long n){ if(!top)top=((unsigned long)&__heap_base+15)&~15ul; void*p=(void*)top; top=(top+n+15)&~15ul; unsigned long need=(top+65535)>>16,have=__builtin_wasm_memory_size(0); if(need>have)__builtin_wasm_memory_grow(0,need-have); return p; }
static inline f sq(f x){return __builtin_sqrt(x);} 
EXPORT(rest) void rest(int nT,const int*T,const f*t1,const f*vol,f*inv,u8*bad){
 for(int i=0;i<nT;i++){ int a=T[i*4]*3,b=T[i*4+1]*3,c=T[i*4+2]*3,d=T[i*4+3]*3; f m0=t1[b]-t1[a],m1=t1[c]-t1[a],m2=t1[d]-t1[a],m3=t1[b+1]-t1[a+1],m4=t1[c+1]-t1[a+1],m5=t1[d+1]-t1[a+1],m6=t1[b+2]-t1[a+2],m7=t1[c+2]-t1[a+2],m8=t1[d+2]-t1[a+2];
  f A=m4*m8-m5*m7,B=m5*m6-m3*m8,C=m3*m7-m4*m6,det=m0*A+m1*B+m2*C,D=__builtin_fabs(det); bad[i]=D<vol[i]*6*.22; if(bad[i])continue; f r=1/det; f*o=inv+i*9;
  o[0]=A*r;o[1]=(m2*m7-m1*m8)*r;o[2]=(m1*m5-m2*m4)*r;o[3]=B*r;o[4]=(m0*m8-m2*m6)*r;o[5]=(m2*m3-m0*m5)*r;o[6]=C*r;o[7]=(m1*m6-m0*m7)*r;o[8]=(m0*m4-m1*m3)*r; } }
EXPORT(run) void run(int nn,int nT,int nTouch,int steps,const int*T,const int*touch,f*x,f*p,f*v,f*tp,const f*t0,const f*t1,const f*tv,const f*im,const f*inv,const f*vol,const f*mus,const u8*bad,
  f h,f damp,f keepK,f lam,f gx,f gy,f gz,f sx,f sy,f sz,f lim){
 f h2=h*h, G[3]={gx*h,gy*h,gz*h};
 for(int st=1;st<=steps;st++){ f fr=(f)st/steps;
  for(int i=0;i<nn;i++){ int o=i*3; for(int k=0;k<3;k++)tp[o+k]=t0[o+k]+(t1[o+k]-t0[o+k])*fr;
   if(im[i]==0){x[o]=tp[o];x[o+1]=tp[o+1];x[o+2]=tp[o+2];continue;}
   for(int k=0;k<3;k++){ v[o+k]=(v[o+k]-tv[o+k])*damp+tv[o+k]+G[k]; p[o+k]=x[o+k]; x[o+k]+=v[o+k]*h; x[o+k]=tp[o+k]+(x[o+k]-tp[o+k])*keepK; } }
  for(int i=0;i<nT;i++){ if(bad[i])continue; int I0=T[i*4],I1=T[i*4+1],I2=T[i*4+2],I3=T[i*4+3],a=I0*3,b=I1*3,c=I2*3,d=I3*3; f w0=im[I0],w1=im[I1],w2=im[I2],w3=im[I3],V0=vol[i],mu=mus[i]; const f*q=inv+i*9; f q0=q[0],q1=q[1],q2=q[2],q3=q[3],q4=q[4],q5=q[5],q6=q[6],q7=q[7],q8=q[8];
   for(int pass=0;pass<2;pass++){
    f s0=x[b]-x[a],s1=x[c]-x[a],s2=x[d]-x[a],s3=x[b+1]-x[a+1],s4=x[c+1]-x[a+1],s5=x[d+1]-x[a+1],s6=x[b+2]-x[a+2],s7=x[c+2]-x[a+2],s8=x[d+2]-x[a+2];
    f F0=s0*q0+s1*q3+s2*q6,F1=s0*q1+s1*q4+s2*q7,F2=s0*q2+s1*q5+s2*q8,F3=s3*q0+s4*q3+s5*q6,F4=s3*q1+s4*q4+s5*q7,F5=s3*q2+s4*q5+s5*q8,F6=s6*q0+s7*q3+s8*q6,F7=s6*q1+s7*q4+s8*q7,F8=s6*q2+s7*q5+s8*q8;
    f k0=F4*F8-F5*F7,k1=F5*F6-F3*F8,k2=F3*F7-F4*F6,k3=F2*F7-F1*F8,k4=F0*F8-F2*F6,k5=F1*F6-F0*F7,k6=F1*F5-F2*F4,k7=F2*F3-F0*F5,k8=F0*F4-F1*F3,J=F0*k0+F1*k1+F2*k2;
    f g0,g1,g2,g3,g4,g5,g6,g7,g8,C,al;
    if(pass){C=J-1;al=1/(lam*mu*V0*h2);g0=k0;g1=k1;g2=k2;g3=k3;g4=k4;g5=k5;g6=k6;g7=k7;g8=k8;}
    else{ f I=F0*F0+F1*F1+F2*F2+F3*F3+F4*F4+F5*F5+F6*F6+F7*F7+F8*F8,c2=I-3-2*(J-1); if(!(c2>1e-10))continue; C=sq(c2); f z=1/C; al=1/(mu*(1+3.5*c2)*V0*h2); g0=(F0-k0)*z;g1=(F1-k1)*z;g2=(F2-k2)*z;g3=(F3-k3)*z;g4=(F4-k4)*z;g5=(F5-k5)*z;g6=(F6-k6)*z;g7=(F7-k7)*z;g8=(F8-k8)*z; }
    f bx=g0*q0+g1*q1+g2*q2,by=g3*q0+g4*q1+g5*q2,bz=g6*q0+g7*q1+g8*q2,cx=g0*q3+g1*q4+g2*q5,cy=g3*q3+g4*q4+g5*q5,cz=g6*q3+g7*q4+g8*q5,dx=g0*q6+g1*q7+g2*q8,dy=g3*q6+g4*q7+g5*q8,dz=g6*q6+g7*q7+g8*q8,ax=-bx-cx-dx,ay=-by-cy-dy,az=-bz-cz-dz;
    f W=w0*(ax*ax+ay*ay+az*az)+w1*(bx*bx+by*by+bz*bz)+w2*(cx*cx+cy*cy+cz*cz)+w3*(dx*dx+dy*dy+dz*dz); if(!(W>0))continue; f l=-C/(W+al);
    x[a]+=ax*l*w0;x[a+1]+=ay*l*w0;x[a+2]+=az*l*w0;x[b]+=bx*l*w1;x[b+1]+=by*l*w1;x[b+2]+=bz*l*w1;x[c]+=cx*l*w2;x[c+1]+=cy*l*w2;x[c+2]+=cz*l*w2;x[d]+=dx*l*w3;x[d+1]+=dy*l*w3;x[d+2]+=dz*l*w3; } }
  for(int t=0;t<nTouch;t++){ int i=touch[t*2],j=touch[t*2+1],a=i*3,b=j*3; f g=(x[a]-x[b])*sx+(x[a+1]-x[b+1])*sy+(x[a+2]-x[b+2])*sz,r=(tp[a]-tp[b])*sx+(tp[a+1]-tp[b+1])*sy+(tp[a+2]-tp[b+2])*sz,m=(r<0?r:0)-g,w=im[i]+im[j];
   if(m>0&&w!=0){ f k=m/w; x[a]+=sx*k*im[i];x[a+1]+=sy*k*im[i];x[a+2]+=sz*k*im[i];x[b]-=sx*k*im[j];x[b+1]-=sy*k*im[j];x[b+2]-=sz*k*im[j]; } }
  for(int i=0;i<nn;i++){ if(im[i]==0)continue; int o=i*3; f dx=x[o]-tp[o],dy=x[o+1]-tp[o+1],dz=x[o+2]-tp[o+2],l=sq(dx*dx+dy*dy+dz*dz);
   if(!(l<lim)){ f r=(l>0&&l<1e300)?lim/l:0; x[o]=tp[o]+(r!=0?dx*r:0);x[o+1]=tp[o+1]+(r!=0?dy*r:0);x[o+2]=tp[o+2]+(r!=0?dz*r:0); }
   for(int k=0;k<3;k++)v[o+k]=(x[o+k]-p[o+k])/h; }
 } }

#ifdef __wasm_simd128__
// Four pieces at a time, in single precision. They are ordered (flesh-kernel.js) so that no four in a row share a corner.
#include <wasm_simd128.h>
typedef v128_t V4;
#define ADD wasm_f32x4_add
#define SUB wasm_f32x4_sub
#define MUL wasm_f32x4_mul
#define DIV wasm_f32x4_div
#define K4 wasm_f32x4_splat
#define M3(a,b,c,d,e,f_) ADD(ADD(MUL(a,b),MUL(c,d)),MUL(e,f_))
#define DET(a,b,c,d) SUB(MUL(a,b),MUL(c,d))
static inline void get(const float*X,const int*I,V4*x,V4*y,V4*z){ V4 a=wasm_v128_load(X+I[0]*4),b=wasm_v128_load(X+I[4]*4),c=wasm_v128_load(X+I[8]*4),d=wasm_v128_load(X+I[12]*4);
 V4 p=wasm_i32x4_shuffle(a,b,0,4,1,5),q=wasm_i32x4_shuffle(c,d,0,4,1,5),r=wasm_i32x4_shuffle(a,b,2,6,3,7),s=wasm_i32x4_shuffle(c,d,2,6,3,7); *x=wasm_i64x2_shuffle(p,q,0,2);*y=wasm_i64x2_shuffle(p,q,1,3);*z=wasm_i64x2_shuffle(r,s,0,2); }
static inline void move(float*X,const int*I,V4 x,V4 y,V4 z){ V4 o=K4(0),p=wasm_i32x4_shuffle(x,y,0,4,1,5),q=wasm_i32x4_shuffle(z,o,0,4,1,5),r=wasm_i32x4_shuffle(x,y,2,6,3,7),s=wasm_i32x4_shuffle(z,o,2,6,3,7);
 V4 a=wasm_i64x2_shuffle(p,q,0,2),b=wasm_i64x2_shuffle(p,q,1,3),c=wasm_i64x2_shuffle(r,s,0,2),d=wasm_i64x2_shuffle(r,s,1,3);
 wasm_v128_store(X+I[0]*4,ADD(wasm_v128_load(X+I[0]*4),a));wasm_v128_store(X+I[4]*4,ADD(wasm_v128_load(X+I[4]*4),b));wasm_v128_store(X+I[8]*4,ADD(wasm_v128_load(X+I[8]*4),c));wasm_v128_store(X+I[12]*4,ADD(wasm_v128_load(X+I[12]*4),d)); }
// X: 4 floats per node. W: per four pieces, 9 of the rest shape, 4 of the masses, 1/(mu V h2), 1/(lam mu V h2)
static void tissue4(int n4,const int*T,float*X,const float*W){
 const V4 one=K4(1),two=K4(2),three=K4(3),tiny=K4(1e-7f),stiff=K4(3.5f),zero=K4(0);
 for(int g=0;g<n4;g++){ const int*I=T+g*16; const float*w=W+g*60; V4 q[9],m[4],al0=wasm_v128_load(w+52),al1=wasm_v128_load(w+56); for(int k=0;k<9;k++)q[k]=wasm_v128_load(w+k*4); for(int k=0;k<4;k++)m[k]=wasm_v128_load(w+36+k*4);
  V4 x[4],y[4],z[4]; for(int k=0;k<4;k++)get(X,I+k,&x[k],&y[k],&z[k]); V4 X0[4],Y0[4],Z0[4]; for(int k=0;k<4;k++){X0[k]=x[k];Y0[k]=y[k];Z0[k]=z[k];}
  for(int pass=0;pass<2;pass++){
   V4 s0=SUB(x[1],x[0]),s1=SUB(x[2],x[0]),s2=SUB(x[3],x[0]),s3=SUB(y[1],y[0]),s4=SUB(y[2],y[0]),s5=SUB(y[3],y[0]),s6=SUB(z[1],z[0]),s7=SUB(z[2],z[0]),s8=SUB(z[3],z[0]);
   V4 F0=M3(s0,q[0],s1,q[3],s2,q[6]),F1=M3(s0,q[1],s1,q[4],s2,q[7]),F2=M3(s0,q[2],s1,q[5],s2,q[8]),F3=M3(s3,q[0],s4,q[3],s5,q[6]),F4=M3(s3,q[1],s4,q[4],s5,q[7]),F5=M3(s3,q[2],s4,q[5],s5,q[8]),F6=M3(s6,q[0],s7,q[3],s8,q[6]),F7=M3(s6,q[1],s7,q[4],s8,q[7]),F8=M3(s6,q[2],s7,q[5],s8,q[8]);
   V4 k0=DET(F4,F8,F5,F7),k1=DET(F5,F6,F3,F8),k2=DET(F3,F7,F4,F6),k3=DET(F2,F7,F1,F8),k4=DET(F0,F8,F2,F6),k5=DET(F1,F6,F0,F7),k6=DET(F1,F5,F2,F4),k7=DET(F2,F3,F0,F5),k8=DET(F0,F4,F1,F3),J=M3(F0,k0,F1,k1,F2,k2),C,al,go=wasm_i32x4_splat(-1);
   V4 g0=k0,g1=k1,g2=k2,g3=k3,g4=k4,g5=k5,g6=k6,g7=k7,g8=k8;
   if(pass){C=SUB(J,one);al=al1;}
   else{ // the shape, written as squares of (F - its cofactors), which stays exact near rest: |F|^2 - 3 - 2(J-1) = (|F-K|^2 ... ) is not, so it is summed around 1
    V4 d0=SUB(F0,one),d4=SUB(F4,one),d8=SUB(F8,one); V4 off=ADD(ADD(ADD(MUL(F1,F1),MUL(F2,F2)),ADD(MUL(F3,F3),MUL(F5,F5))),ADD(MUL(F6,F6),MUL(F7,F7))),dia=ADD(ADD(MUL(d0,d0),MUL(d4,d4)),MUL(d8,d8)),tr=ADD(ADD(d0,d4),d8);
    // J-1 without the 1s: tr + (d0d4+d4d8+d0d8 - F1F3 - F2F6 - F5F7) + d0d4d8 + F1F5F6 + F2F3F7 - d0F5F7 - d4F2F6 - d8F1F3
    V4 e2=SUB(ADD(ADD(MUL(d0,d4),MUL(d4,d8)),MUL(d0,d8)),ADD(ADD(MUL(F1,F3),MUL(F2,F6)),MUL(F5,F7))),e3=SUB(ADD(ADD(MUL(MUL(d0,d4),d8),MUL(MUL(F1,F5),F6)),MUL(MUL(F2,F3),F7)),ADD(ADD(MUL(d0,MUL(F5,F7)),MUL(d4,MUL(F2,F6))),MUL(d8,MUL(F1,F3))));
    V4 c2=SUB(ADD(off,dia),MUL(two,ADD(e2,e3))); (void)tr; (void)three; go=wasm_f32x4_gt(c2,tiny); c2=wasm_f32x4_pmax(c2,tiny); C=wasm_f32x4_sqrt(c2); V4 zz=DIV(one,C); al=DIV(al0,ADD(one,MUL(stiff,c2)));
    g0=MUL(SUB(F0,k0),zz);g1=MUL(SUB(F1,k1),zz);g2=MUL(SUB(F2,k2),zz);g3=MUL(SUB(F3,k3),zz);g4=MUL(SUB(F4,k4),zz);g5=MUL(SUB(F5,k5),zz);g6=MUL(SUB(F6,k6),zz);g7=MUL(SUB(F7,k7),zz);g8=MUL(SUB(F8,k8),zz); }
   V4 bx=M3(g0,q[0],g1,q[1],g2,q[2]),by=M3(g3,q[0],g4,q[1],g5,q[2]),bz=M3(g6,q[0],g7,q[1],g8,q[2]),cx=M3(g0,q[3],g1,q[4],g2,q[5]),cy=M3(g3,q[3],g4,q[4],g5,q[5]),cz=M3(g6,q[3],g7,q[4],g8,q[5]),dx=M3(g0,q[6],g1,q[7],g2,q[8]),dy=M3(g3,q[6],g4,q[7],g5,q[8]),dz=M3(g6,q[6],g7,q[7],g8,q[8]),ax=SUB(zero,ADD(ADD(bx,cx),dx)),ay=SUB(zero,ADD(ADD(by,cy),dy)),az=SUB(zero,ADD(ADD(bz,cz),dz));
   V4 S_=ADD(ADD(MUL(m[0],M3(ax,ax,ay,ay,az,az)),MUL(m[1],M3(bx,bx,by,by,bz,bz))),ADD(MUL(m[2],M3(cx,cx,cy,cy,cz,cz)),MUL(m[3],M3(dx,dx,dy,dy,dz,dz)))); go=wasm_v128_and(go,wasm_f32x4_gt(S_,zero));
   V4 l=wasm_v128_and(go,DIV(SUB(zero,C),ADD(S_,al))),l0=MUL(l,m[0]),l1=MUL(l,m[1]),l2=MUL(l,m[2]),l3=MUL(l,m[3]);
   x[0]=ADD(x[0],MUL(ax,l0));y[0]=ADD(y[0],MUL(ay,l0));z[0]=ADD(z[0],MUL(az,l0));x[1]=ADD(x[1],MUL(bx,l1));y[1]=ADD(y[1],MUL(by,l1));z[1]=ADD(z[1],MUL(bz,l1));x[2]=ADD(x[2],MUL(cx,l2));y[2]=ADD(y[2],MUL(cy,l2));z[2]=ADD(z[2],MUL(cz,l2));x[3]=ADD(x[3],MUL(dx,l3));y[3]=ADD(y[3],MUL(dy,l3));z[3]=ADD(z[3],MUL(dz,l3)); }
  for(int k=0;k<4;k++)move(X,I+k,SUB(x[k],X0[k]),SUB(y[k],Y0[k]),SUB(z[k],Z0[k])); }
}
// run(), but on the movement away from her pose's centre and in single precision
static void run4(int nn,int nT,int nTouch,int steps,const int*T,const int*touch,f*x,f*p,f*v,f*tp,const f*t0,const f*t1,const f*tv,const f*im,const f*inv,const f*vol,const f*mus,const u8*bad,float*B,
  f h,f damp,f keepK,f lam,f gx,f gy,f gz,f sx,f sy,f sz,f lim){
 // B: scratch. nodes: X,P,V,A(tp),A0,DA,TV 4 floats each; then the weights
 int n4=nT/4; float*X=B,*P=X+nn*4,*Vv=P+nn*4,*A=Vv+nn*4,*A0=A+nn*4,*DA=A0+nn*4,*TV=DA+nn*4,*IM=TV+nn*4,*W=IM+nn*4; f ox=t1[0],oy=t1[1],oz=t1[2],O[3]={ox,oy,oz};
 for(int i=0;i<nn;i++){ for(int k=0;k<3;k++){ X[i*4+k]=(float)(x[i*3+k]-O[k]); Vv[i*4+k]=(float)v[i*3+k]; A0[i*4+k]=(float)(t0[i*3+k]-O[k]); DA[i*4+k]=(float)((t1[i*3+k]-t0[i*3+k])/steps); TV[i*4+k]=(float)tv[i*3+k]; } X[i*4+3]=Vv[i*4+3]=A0[i*4+3]=DA[i*4+3]=TV[i*4+3]=0; for(int k=0;k<4;k++)IM[i*4+k]=im[i]==0?0:-__builtin_nanf(""); for(int k=0;k<4;k++)((int*)IM)[i*4+k]=im[i]==0?0:-1; }
 f h2=h*h; for(int g=0;g<n4;g++){ float*w=W+g*60; for(int j=0;j<4;j++){ int i=g*4+j,b=bad[i]; for(int k=0;k<9;k++)w[k*4+j]=b?0:(float)inv[i*9+k]; for(int k=0;k<4;k++)w[36+k*4+j]=b?0:(float)im[T[i*4+k]]; f a=1/(mus[i]*vol[i]*h2); w[52+j]=(float)a; w[56+j]=(float)(a/lam); } }
 V4 G=wasm_f32x4_make(gx*h,gy*h,gz*h,0),H=K4(h),iH=K4(1/h),DM=K4(damp),KK=K4(keepK);
 for(int st=1;st<=steps;st++){ V4 fr=K4(st);
  for(int i=0;i<nn;i++){ int o=i*4; V4 a=ADD(wasm_v128_load(A0+o),MUL(wasm_v128_load(DA+o),fr)),m=wasm_v128_load(IM+o),x0=wasm_v128_load(X+o),t=wasm_v128_load(TV+o); wasm_v128_store(A+o,a);
   V4 vv=ADD(ADD(MUL(SUB(wasm_v128_load(Vv+o),t),DM),t),G),xn=ADD(x0,MUL(vv,H)); xn=ADD(a,MUL(SUB(xn,a),KK)); wasm_v128_store(P+o,x0); wasm_v128_store(X+o,wasm_v128_bitselect(xn,a,m)); }
  tissue4(n4,T,X,W);
  for(int q=0;q<nTouch;q++){ int i=touch[q*2],j=touch[q*2+1],a=i*4,b=j*4; f g=(X[a]-X[b])*sx+(X[a+1]-X[b+1])*sy+(X[a+2]-X[b+2])*sz,r=(A[a]-A[b])*sx+(A[a+1]-A[b+1])*sy+(A[a+2]-A[b+2])*sz,m=(r<0?r:0)-g,w=im[i]+im[j];
   if(m>0&&w!=0){ f k=m/w; X[a]+=sx*k*im[i];X[a+1]+=sy*k*im[i];X[a+2]+=sz*k*im[i];X[b]-=sx*k*im[j];X[b+1]-=sy*k*im[j];X[b+2]-=sz*k*im[j]; } }
  for(int i=0;i<nn;i++){ if(im[i]==0)continue; int o=i*4; V4 a=wasm_v128_load(A+o),xx=wasm_v128_load(X+o),d=SUB(xx,a),e=MUL(d,d); float l2=wasm_f32x4_extract_lane(e,0)+wasm_f32x4_extract_lane(e,1)+wasm_f32x4_extract_lane(e,2);
   if(!(l2<lim*lim)){ f l=sq(l2),r=(l>0&&l<1e18)?lim/l:0; xx=r!=0?ADD(a,MUL(d,K4(r))):a; wasm_v128_store(X+o,xx); } wasm_v128_store(Vv+o,MUL(SUB(xx,wasm_v128_load(P+o)),iH)); }
 }
 for(int i=0;i<nn;i++)for(int k=0;k<3;k++){ x[i*3+k]=X[i*4+k]+O[k]; v[i*3+k]=Vv[i*4+k]; }
}
EXPORT(four) int four(void){return 1;}
#endif
// ---- the whole frame. Everything lives in one block, filled once by flesh-kernel.js
typedef struct { int nn,nT,nTouch,ready; int bH,bL,bR,pad; f L,ex,soft; f upH[3],sideH[3],thL[3],thR[3];
 const int*T;const int*touch;f*x,*p,*v,*tp,*t0,*t1,*tv;const f*im;f*inv;const f*vol,*mu;f*mus;u8*bad;const i8*side;const u8*butt;
 const int*nOff,*nBone;const f*nW,*nP;            // tissue nodes: which bones carry them
 const int*gOff,*gBone;const f*gW,*gP,*gN,*gU;    // the 48 guide points: place, outwards, up
 const int*eOff,*eIdx;const f*eW; const int*rOff,*rIdx;const f*rW; const int*gSide,*gRow,*gButt;
 f*gt,*gd; const f*M; float*out; float*scratch; } S;
static inline void dir(const f*m,const f*a,f*o){ f x=m[0]*a[0]+m[4]*a[1]+m[8]*a[2],y=m[1]*a[0]+m[5]*a[1]+m[9]*a[2],z=m[2]*a[0]+m[6]*a[1]+m[10]*a[2],l=sq(x*x+y*y+z*z); if(l==0)l=1; o[0]=x/l;o[1]=y/l;o[2]=z/l; }
static inline void pt(const f*m,const f*a,f w,f*o){ o[0]+=w*(m[0]*a[0]+m[4]*a[1]+m[8]*a[2]+m[12]); o[1]+=w*(m[1]*a[0]+m[5]*a[1]+m[9]*a[2]+m[13]); o[2]+=w*(m[2]*a[0]+m[6]*a[1]+m[10]*a[2]+m[14]); }
static inline f dot(const f*a,const f*b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
static inline f clamp(f x,f a,f b){return x<a?a:x>b?b:x;}
EXPORT(size) int size(void){return sizeof(S);}
EXPORT(frame) void frame(S*s,f dt,f c2,f damp60,f keepHold,f slide,f shape,f maxd){   // c2: stiffness, damp60: drag per second, keepHold: (2 pi hold)^2
 int nn=s->nn,nT=s->nT; f L=s->L; const f*M=s->M;
 for(int g=0;g<48;g++){ f*t=s->gt+g*3; t[0]=t[1]=t[2]=0; for(int k=s->gOff[g];k<s->gOff[g+1];k++)pt(M+s->gBone[k]*16,s->gP+k*3,s->gW[k],t); }
 for(int i=0;i<nn;i++){ f*t=s->t1+i*3; t[0]=t[1]=t[2]=0; for(int k=s->nOff[i];k<s->nOff[i+1];k++)pt(M+s->nBone[k]*16,s->nP+k*3,s->nW[k],t); }
 f jump=0; if(s->ready)for(int i=0;i<nn;i+=17){ f a=s->t1[i*3]-s->t0[i*3],b=s->t1[i*3+1]-s->t0[i*3+1],c=s->t1[i*3+2]-s->t0[i*3+2],l=sq(a*a+b*b+c*c); if(l>jump)jump=l; }
 if(!s->ready||jump>.9*L||dt>.4){ for(int i=0;i<nn*3;i++){s->x[i]=s->t0[i]=s->t1[i];s->v[i]=0;} s->ready=1; }
 if(dt>.1)dt=.1; int steps=(int)__builtin_ceil(dt*300-1e-9); if(steps<1)steps=1; if(steps>10)steps=10; f h=dt/steps;
 for(int i=0;i<nn*3;i++)s->tv[i]=(s->t1[i]-s->t0[i])/dt;
 rest(nT,s->T,s->t1,s->vol,s->inv,s->bad);
 f up[3],sd[3],fw[3],th[3],firm[2]; dir(M+s->bH*16,s->upH,up); dir(M+s->bH*16,s->sideH,sd); fw[0]=sd[1]*up[2]-sd[2]*up[1];fw[1]=sd[2]*up[0]-sd[0]*up[2];fw[2]=sd[0]*up[1]-sd[1]*up[0];
 for(int i=0;i<2;i++){ dir(M+(i?s->bR:s->bL)*16,i?s->thR:s->thL,th); firm[i]=1+.8*clamp((1-dot(th,up))*.9,0,1)+1.1*clamp(dot(th,fw)*2.2,0,1); }
 for(int i=0;i<nT;i++)s->mus[i]=c2*s->mu[i]*(s->butt[i]?firm[s->side[i]>0?0:1]:1);
 // damp60 comes as the exponent per second: e^-(a h), by squaring a small step (no math library here)
 f a=damp60*h/64,e=1-a+a*a/2-a*a*a/6; for(int i=0;i<6;i++)e*=e;
#ifdef __wasm_simd128__
 run4(nn,nT,s->nTouch,steps,s->T,s->touch,s->x,s->p,s->v,s->tp,s->t0,s->t1,s->tv,s->im,s->inv,s->vol,s->mus,s->bad,s->scratch,h,e,1/(1+keepHold*h*h),14,9.81*up[0],9.81*(up[1]-1),9.81*up[2],sd[0],sd[1],sd[2],.45*L);
#else
 run(nn,nT,s->nTouch,steps,s->T,s->touch,s->x,s->p,s->v,s->tp,s->t0,s->t1,s->tv,s->im,s->inv,s->vol,s->mus,s->bad,h,e,1/(1+keepHold*h*h),14,9.81*up[0],9.81*(up[1]-1),9.81*up[2],sd[0],sd[1],sd[2],.45*L);
#endif
 for(int i=0;i<nn*3;i++)s->t0[i]=s->t1[i];
 f mean[2][3]={{0,0,0},{0,0,0}};
 for(int g=0;g<48;g++){ f*d=s->gd+g*3; d[0]=d[1]=d[2]=0; for(int k=s->eOff[g];k<s->eOff[g+1];k++){ int q=s->eIdx[k]*3; for(int j=0;j<3;j++)d[j]+=(s->x[q+j]-s->t1[q+j])*s->eW[k]; } if(s->gButt[g])for(int j=0;j<3;j++)mean[s->gSide[g]>0?0:1][j]+=d[j]/16; }
 for(int g=0;g<48;g++){ f*d=s->gd+g*3,*m=mean[s->gSide[g]>0?0:1],k=(slide-shape)*(s->gButt[g]?1:s->gRow[g]==4?.5:0); for(int j=0;j<3;j++)d[j]=d[j]*shape+m[j]*k; f l=sq(dot(d,d))/maxd,q=1/sq(sq(1+l*l*l*l)); for(int j=0;j<3;j++)d[j]*=q; }
 f lam=L*.12*L*.12;
 for(int i=0;i<48;i++){ const f*nt=s->gt+i*3,*nd=s->gd+i*3; f A=0,Bb=0,Cc=0,D=0,E=0,F=0,W=0,m[9]={0,0,0,0,0,0,0,0,0};
  for(int k=s->rOff[i];k<s->rOff[i+1];k++){ int o=s->rIdx[k]*3; f w=s->rW[k],x=s->gt[o]-nt[0],y=s->gt[o+1]-nt[1],z=s->gt[o+2]-nt[2],u=(s->gd[o]-nd[0])*w,v=(s->gd[o+1]-nd[1])*w,q=(s->gd[o+2]-nd[2])*w;
   A+=w*x*x;Bb+=w*x*y;Cc+=w*x*z;D+=w*y*y;E+=w*y*z;F+=w*z*z;W+=w; m[0]+=u*x;m[1]+=u*y;m[2]+=u*z;m[3]+=v*x;m[4]+=v*y;m[5]+=v*z;m[6]+=q*x;m[7]+=q*y;m[8]+=q*z; }
  A+=lam*W;D+=lam*W;F+=lam*W; f c0=D*F-E*E,c1=Cc*E-Bb*F,c3=Bb*E-Cc*D,c4=A*F-Cc*Cc,c5=Bb*Cc-A*E,c8=A*D-Bb*Bb,det=A*c0+Bb*c1+Cc*c3,r=det>1e-20?1/det:0; float*o=s->out+i*12;
  o[0]=nd[0];o[1]=nd[1];o[2]=nd[2]; for(int k=0;k<3;k++){ f x=m[k*3],y=m[k*3+1],z=m[k*3+2]; o[3+k*3]=(x*c0+y*c1+z*c3)*r;o[4+k*3]=(x*c1+y*c4+z*c5)*r;o[5+k*3]=(x*c3+y*c5+z*c8)*r; } }
}
