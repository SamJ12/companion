(()=>{var ai="170";var v0=0,kf=1,_0=2;var Jp=1,Su=2,Si=3,ri=0,Vt=1,rn=2,Ki=0,gr=1,Df=2,Nf=3,Uf=4,x0=5,ws=100,M0=101,w0=102,b0=103,S0=104,E0=200,T0=201,A0=202,R0=203,uh=204,dh=205,C0=206,I0=207,P0=208,L0=209,k0=210,D0=211,N0=212,U0=213,O0=214,fh=0,ph=1,mh=2,xr=3,gh=4,yh=5,vh=6,_h=7,Qp=0,F0=1,B0=2,Ji=0,H0=1,V0=2,z0=3,G0=4,W0=5,X0=6,Eu=7,Of="attached",q0="detached",em=300,Mr=301,wr=302,xh=303,Mh=304,Rl=306,Es=1e3,Ti=1001,Ts=1002,on=1003,Tu=1004;var dr=1005;var yn=1006,mo=1007;var Ln=1008;var Ci=1009,tm=1010,nm=1011,_o=1012,Au=1013,As=1014,Yn=1015,Po=1016,Ru=1017,Cu=1018,br=1020,im=35902,sm=1021,rm=1022,kn=1023,om=1024,am=1025,yr=1026,Sr=1027,Iu=1028,Pu=1029,lm=1030,Lu=1031;var ku=1033,Ya=33776,ja=33777,$a=33778,Za=33779,wh=35840,bh=35841,Sh=35842,Eh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37808,Ih=37809,Ph=37810,Lh=37811,kh=37812,Dh=37813,Nh=37814,Uh=37815,Oh=37816,Fh=37817,Bh=37818,Hh=37819,Vh=37820,zh=37821,Ka=36492,Gh=36494,Wh=36495,cm=36283,Xh=36284,qh=36285,Yh=36286,Du=2200,Nu=2201,Y0=2202,Er=2300,Tr=2301,kc=2302,fr=2400,pr=2401,Ja=2402,Uu=2500,j0=2501,hm=0,Cl=1,Lo=2,$0=3200,Z0=3201;var Il=0,K0=1,$i="",Ut="srgb",cn="srgb-linear",Pl="linear",St="srgb";var Ks=7680;var Ff=519,J0=512,Q0=513,ev=514,um=515,tv=516,nv=517,iv=518,sv=519,jh=35044,dm=35048;var Bf="300 es",Ai=2e3,Qa=2001,Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,go=Math.PI/180,Ar=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function sn(n,e,t){return Math.max(e,Math.min(t,n))}function Ou(n,e){return(n%e+e)%e}function rv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ov(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function av(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function lv(n,e=1){return e-Math.abs(Ou(n,e*2)-e)}function cv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function hv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function uv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dv(n,e){return n+Math.random()*(e-n)}function fv(n){return n*(.5-Math.random())}function pv(n){n!==void 0&&(Hf=n);let e=Hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mv(n){return n*go}function gv(n){return n*Ar}function yv(n){return(n&n-1)===0&&n!==0}function vv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _v(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),y=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*y,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*y,a*c);break;case"ZYZ":n.set(l*y,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ye={DEG2RAD:go,RAD2DEG:Ar,generateUUID:jn,clamp:sn,euclideanModulo:Ou,mapLinear:rv,inverseLerp:ov,lerp:yo,damp:av,pingpong:lv,smoothstep:cv,smootherstep:hv,randInt:uv,randFloat:dv,randFloatSpread:fv,seededRandom:pv,degToRad:mv,radToDeg:gv,isPowerOfTwo:yv,ceilPowerOfTwo:vv,floorPowerOfTwo:_v,setQuaternionFromProperEuler:xv,normalize:Mt,denormalize:qn},We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],y=i[8],m=s[0],p=s[3],g=s[6],M=s[1],_=s[4],v=s[7],I=s[2],S=s[5],R=s[8];return r[0]=o*m+a*M+l*I,r[3]=o*p+a*_+l*S,r[6]=o*g+a*v+l*R,r[1]=c*m+h*M+u*I,r[4]=c*p+h*_+u*S,r[7]=c*g+h*v+u*R,r[2]=d*m+f*M+y*I,r[5]=d*p+f*_+y*S,r[8]=d*g+f*v+y*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,y=t*u+i*d+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/y;return e[0]=u*m,e[1]=(s*c-h*i)*m,e[2]=(a*i-s*o)*m,e[3]=d*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=f*m,e[7]=(i*l-c*t)*m,e[8]=(o*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Ue;function fm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mv(){let n=xo("canvas");return n.style.display="block",n}var Vf={};function fo(n){n in Vf||(Vf[n]=!0,console.warn(n))}function wv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function bv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(n.r=Ri(n.r),n.g=Ri(n.g),n.b=Ri(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Pl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zf=[.64,.33,.3,.6,.15,.06],Gf=[.2126,.7152,.0722],Wf=[.3127,.329],Xf=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[cn]:{primaries:zf,whitePoint:Wf,transfer:Pl,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:Gf,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:zf,whitePoint:Wf,transfer:St,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:Gf,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});var Js,$h=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Js===void 0&&(Js=xo("canvas")),Js.width=e.width,Js.height=e.height;let i=Js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ev=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$h.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tv=0,$t=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=yn,o=Ln,a=kn,l=Ci,c=n.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=jn(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=em;$t.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],y=l[9],m=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(y+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,I=(g+1)/2,S=(h+d)/4,R=(u+m)/4,P=(y+p)/4;return _>v&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=R/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=P/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-y)*(p-y)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-y)/M,this.y=(u-m)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zh=class extends Ii{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new $t(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new el(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tl=class extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ue=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],y=r[o+2],m=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=y,e[t+3]=m;return}if(u!==m||l!==d||c!==f||h!==y){let p=1-a,g=l*d+c*f+h*y+u*m,M=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let I=Math.sqrt(_),S=Math.atan2(I,g*M);p=Math.sin(p*S)/I,a=Math.sin(a*S)/I}let v=a*M;if(l=l*p+d*v,c=c*p+f*v,h=h*p+y*v,u=u*p+m*v,p===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],y=r[o+3];return e[t]=a*y+h*u+l*f-c*d,e[t+1]=l*y+h*d+c*u-a*f,e[t+2]=c*y+h*f+a*d-l*u,e[t+3]=h*y-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u-d*f*y;break;case"YXZ":this._x=d*h*u+c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u+d*f*y;break;case"ZXY":this._x=d*h*u-c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u-d*f*y;break;case"ZYX":this._x=d*h*u-c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u+d*f*y;break;case"YZX":this._x=d*h*u+c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u-d*f*y;break;case"XZY":this._x=d*h*u-c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u+d*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new T,Yf=new ue,pn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),Ma.subVectors(this.max,so),Qs.subVectors(e.a,so),er.subVectors(e.b,so),tr.subVectors(e.c,so),Gi.subVectors(er,Qs),Wi.subVectors(tr,er),ms.subVectors(Qs,tr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-ms.z,ms.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,ms.z,0,-ms.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-ms.y,ms.x,0];return!Oc(t,Qs,er,tr,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,Qs,er,tr,Ma))?!1:(wa.crossVectors(Gi,Wi),t=[wa.x,wa.y,wa.z],Oc(t,Qs,er,tr,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new T,new T,new T,new T,new T,new T,new T,new T],Gn=new T,xa=new pn,Qs=new T,er=new T,tr=new T,Gi=new T,Wi=new T,ms=new T,so=new T,Ma=new T,wa=new T,gs=new T;function Oc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gs.fromArray(n,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Av=new pn,ro=new T,Fc=new T,En=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Av.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Fc)),this.expandByPoint(ro.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new T,Bc=new T,ba=new T,Xi=new T,Hc=new T,Sa=new T,Vc=new T,Rs=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bc.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=Xi.dot(this.direction),l=-Xi.dot(ba),c=Xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,y;if(h>0)if(u=o*l-a,d=o*a-l,y=r*h,u>=0)if(d>=-y)if(d<=y){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-y?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=y?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(ba,d),f}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let i=_i.dot(this.direction),s=_i.dot(_i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,s,r){Hc.subVectors(t,e),Sa.subVectors(i,e),Vc.crossVectors(Hc,Sa);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Sa.crossVectors(Xi,Sa));if(l<0)return null;let c=a*this.direction.dot(Hc.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,y,m,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,y,m,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,y,m,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=y,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,y=a*h,m=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+y*c,t[5]=d-m*c,t[9]=-a*l,t[2]=m-d*c,t[6]=y+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,y=c*h,m=c*u;t[0]=d+m*a,t[4]=y*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-y,t[6]=m+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,y=c*h,m=c*u;t[0]=d-m*a,t[4]=-o*u,t[8]=y+f*a,t[1]=f+y*a,t[5]=o*h,t[9]=m-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,y=a*h,m=a*u;t[0]=l*h,t[4]=y*c-f,t[8]=d*c+m,t[1]=l*u,t[5]=m*c+d,t[9]=f*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,y=a*l,m=a*c;t[0]=l*h,t[4]=m-d*u,t[8]=y*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+y,t[10]=d-m*u}else if(e.order==="XZY"){let d=o*l,f=o*c,y=a*l,m=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+m,t[5]=o*h,t[9]=f*u-y,t[2]=y*u-f,t[6]=a*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rv,e,Cv)}lookAt(e,t,i){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),qi.crossVectors(i,bn),qi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),qi.crossVectors(i,bn)),qi.normalize(),Ea.crossVectors(bn,qi),s[0]=qi.x,s[4]=Ea.x,s[8]=bn.x,s[1]=qi.y,s[5]=Ea.y,s[9]=bn.y,s[2]=qi.z,s[6]=Ea.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],y=i[2],m=i[6],p=i[10],g=i[14],M=i[3],_=i[7],v=i[11],I=i[15],S=s[0],R=s[4],P=s[8],b=s[12],x=s[1],L=s[5],k=s[9],F=s[13],W=s[2],X=s[6],B=s[10],j=s[14],G=s[3],te=s[7],ie=s[11],xe=s[15];return r[0]=o*S+a*x+l*W+c*G,r[4]=o*R+a*L+l*X+c*te,r[8]=o*P+a*k+l*B+c*ie,r[12]=o*b+a*F+l*j+c*xe,r[1]=h*S+u*x+d*W+f*G,r[5]=h*R+u*L+d*X+f*te,r[9]=h*P+u*k+d*B+f*ie,r[13]=h*b+u*F+d*j+f*xe,r[2]=y*S+m*x+p*W+g*G,r[6]=y*R+m*L+p*X+g*te,r[10]=y*P+m*k+p*B+g*ie,r[14]=y*b+m*F+p*j+g*xe,r[3]=M*S+_*x+v*W+I*G,r[7]=M*R+_*L+v*X+I*te,r[11]=M*P+_*k+v*B+I*ie,r[15]=M*b+_*F+v*j+I*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],y=e[3],m=e[7],p=e[11],g=e[15];return y*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+m*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+g*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],y=e[12],m=e[13],p=e[14],g=e[15],M=u*p*c-m*d*c+m*l*f-a*p*f-u*l*g+a*d*g,_=y*d*c-h*p*c-y*l*f+o*p*f+h*l*g-o*d*g,v=h*m*c-y*u*c+y*a*f-o*m*f-h*a*g+o*u*g,I=y*u*l-h*m*l-y*a*d+o*m*d+h*a*p-o*u*p,S=t*M+i*_+s*v+r*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=M*R,e[1]=(m*d*r-u*p*r-m*s*f+i*p*f+u*s*g-i*d*g)*R,e[2]=(a*p*r-m*l*r+m*s*c-i*p*c-a*s*g+i*l*g)*R,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*R,e[4]=_*R,e[5]=(h*p*r-y*d*r+y*s*f-t*p*f-h*s*g+t*d*g)*R,e[6]=(y*l*r-o*p*r-y*s*c+t*p*c+o*s*g-t*l*g)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=v*R,e[9]=(y*u*r-h*m*r-y*i*f+t*m*f+h*i*g-t*u*g)*R,e[10]=(o*m*r-y*a*r+y*i*c-t*m*c-o*i*g+t*a*g)*R,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*R,e[12]=I*R,e[13]=(h*m*s-y*u*s+y*i*d-t*m*d-h*i*p+t*u*p)*R,e[14]=(y*a*s-o*m*s-y*i*l+t*m*l+o*i*p-t*a*p)*R,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,y=r*u,m=o*h,p=o*u,g=a*u,M=l*c,_=l*h,v=l*u,I=i.x,S=i.y,R=i.z;return s[0]=(1-(m+g))*I,s[1]=(f+v)*I,s[2]=(y-_)*I,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+g))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(y+_)*R,s[9]=(p-M)*R,s[10]=(1-(d+m))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ai){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,y;if(a===Ai)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Qa)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ai){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,y,m;if(a===Ai)y=(o+r)*u,m=-2*u;else if(a===Qa)y=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},nr=new T,Wn=new Te,Rv=new T(0,0,0),Cv=new T(1,1,1),qi=new T,Ea=new T,bn=new T,jf=new Te,$f=new ue,en=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iv=0,Zf=new T,ir=new ue,xi=new Te,Ta=new T,oo=new T,Pv=new T,Lv=new ue,Kf=new T(1,0,0),Jf=new T(0,1,0),Qf=new T(0,0,1),ep={type:"added"},kv={type:"removed"},sr={type:"childadded",child:null},zc={type:"childremoved",child:null},ft=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new en,i=new ue,s=new T(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new Ue}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ta.copy(e):Ta.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(oo,Ta,this.up):xi.lookAt(Ta,oo,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(xi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Lv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ft.DEFAULT_UP=new T(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new T,Mi=new T,Gc=new T,wi=new T,rr=new T,or=new T,tp=new T,Wc=new T,Xc=new T,qc=new T,Yc=new ut,jc=new ut,$c=new ut,bs=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),Mi.subVectors(i,t),Gc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(Mi),l=Xn.dot(Gc),c=Mi.dot(Mi),h=Mi.dot(Gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,y=(o*h-a*l)*d;return r.set(1-f-y,y,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Yc.setScalar(0),jc.setScalar(0),$c.setScalar(0),Yc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,i),$c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(jc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),Mi.subVectors(e,t),Xn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Xn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,i),or.subVectors(r,i),Wc.subVectors(e,i);let l=rr.dot(Wc),c=or.dot(Wc);if(l<=0&&c<=0)return t.copy(i);Xc.subVectors(e,s);let h=rr.dot(Xc),u=or.dot(Xc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(rr,o);qc.subVectors(e,r);let f=rr.dot(qc),y=or.dot(qc);if(y>=0&&f<=y)return t.copy(r);let m=f*c-l*y;if(m<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(or,a);let p=h*y-f*u;if(p<=0&&u-h>=0&&f-y>=0)return tp.subVectors(r,s),a=(u-h)/(u-h+(f-y)),t.copy(s).addScaledVector(tp,a);let g=1/(p+m+d);return o=m*g,a=d*g,t.copy(i).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Zc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Ou(e,1),t=sn(t,0,1),i=sn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Zc(o,r,e+1/3),this.g=Zc(o,r,e),this.b=Zc(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=pm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ct.fromWorkingColorSpace(nn.copy(this),e),Math.round(sn(nn.r*255,0,255))*65536+Math.round(sn(nn.g*255,0,255))*256+Math.round(sn(nn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(nn.copy(this),t);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Ut){ct.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,s=nn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Aa);let i=yo(Yi.h,Aa.h,t),s=yo(Yi.s,Aa.s,t),r=yo(Yi.l,Aa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new he;he.NAMES=pm;var Dv=0,an=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=jn(),this.name="",this.blending=gr,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uh&&(i.blendSrc=this.blendSrc),this.blendDst!==dh&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ff&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends an{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new T,Ra=new We,De=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}};var nl=class extends De{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends De{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qt=class extends De{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nv=0,Pn=new Te,Kc=new ft,ar=new T,Sn=new pn,ao=new pn,jt=new T,nt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?il:nl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ue().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Sn.min,ao.min),Sn.expandByPoint(jt),jt.addVectors(Sn.max,ao.max),Sn.expandByPoint(jt)):(Sn.expandByPoint(ao.min),Sn.expandByPoint(ao.max))}Sn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(e,c),jt.add(ar)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new T,l[P]=new T;let c=new T,h=new T,u=new T,d=new We,f=new We,y=new We,m=new T,p=new T;function g(P,b,x){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),y.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),y.sub(d);let L=1/(f.x*y.y-y.x*f.y);isFinite(L)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(L),a[P].add(m),a[b].add(m),a[x].add(m),l[P].add(p),l[b].add(p),l[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,b=M.length;P<b;++P){let x=M[P],L=x.start,k=x.count;for(let F=L,W=L+k;F<W;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new T,v=new T,I=new T,S=new T;function R(P){I.fromBufferAttribute(s,P),S.copy(I);let b=a[P];_.copy(b),_.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(S,b);let L=v.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,b=M.length;P<b;++P){let x=M[P],L=x.start,k=x.count;for(let F=L,W=L+k;F<W;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let y=e.getX(d+0),m=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,y=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*h;for(let g=0;g<h;g++)d[y++]=c[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},np=new Te,ys=new Rs,Ca=new En,ip=new T,Ia=new T,Pa=new T,La=new T,Jc=new T,ka=new T,sp=new T,Da=new T,Tt=class extends ft{constructor(e=new nt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Jc.fromBufferAttribute(u,e),o?ka.addScaledVector(Jc,h):ka.addScaledVector(Jc.sub(t),h))}t.add(ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Ca.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ca,ip)===null||ys.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),ys.copy(e.ray).applyMatrix4(np),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,m=d.length;y<m;y++){let p=d[y],g=o[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,I=_;v<I;v+=3){let S=a.getX(v),R=a.getX(v+1),P=a.getX(v+2);s=Na(this,g,e,i,c,h,u,S,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let p=y,g=m;p<g;p+=3){let M=a.getX(p),_=a.getX(p+1),v=a.getX(p+2);s=Na(this,o,e,i,c,h,u,M,_,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,m=d.length;y<m;y++){let p=d[y],g=o[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,I=_;v<I;v+=3){let S=v,R=v+1,P=v+2;s=Na(this,g,e,i,c,h,u,S,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let p=y,g=m;p<g;p+=3){let M=p,_=p+1,v=p+2;s=Na(this,o,e,i,c,h,u,M,_,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Uv(n,e,t,i,s,r,o,a){let l;if(e.side===Vt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ri,a),l===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:n}}function Na(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ia),n.getVertexPosition(l,Pa),n.getVertexPosition(c,La);let h=Uv(n,e,t,i,Ia,Pa,La,sp);if(h){let u=new T;bs.getBarycoord(sp,Ia,Pa,La,u),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,u,new We)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,u,new We)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};bs.getNormal(Ia,Pa,La,d.normal),h.face=d,h.barycoord=u}return h}var Cs=class n extends nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function y(m,p,g,M,_,v,I,S,R,P,b){let x=v/R,L=I/P,k=v/2,F=I/2,W=S/2,X=R+1,B=P+1,j=0,G=0,te=new T;for(let ie=0;ie<B;ie++){let xe=ie*L-F;for(let Ve=0;Ve<X;Ve++){let je=Ve*x-k;te[m]=je*M,te[p]=xe*_,te[g]=W,c.push(te.x,te.y,te.z),te[m]=0,te[p]=0,te[g]=S>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ve/R),u.push(1-ie/P),j+=1}}for(let ie=0;ie<P;ie++)for(let xe=0;xe<R;xe++){let Ve=d+xe+X*ie,je=d+xe+X*(ie+1),Y=d+(xe+1)+X*(ie+1),ne=d+(xe+1)+X*ie;l.push(Ve,je,ne),l.push(je,Y,ne),G+=6}a.addGroup(f,G,b),f+=G,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=Rr(n[t]);for(let s in i)e[s]=i[s]}return e}function Ov(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Fu={clone:Rr,merge:fn},Fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends an{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fv,this.fragmentShader=Bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},sl=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new T,rp=new We,op=new We,Ht=class extends sl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,rp,op),t.subVectors(op,rp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,cr=1,Jh=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(lr,cr,e,t);s.layers=this.layers,this.add(s);let r=new Ht(lr,cr,e,t);r.layers=this.layers,this.add(r);let o=new Ht(lr,cr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(lr,cr,e,t);a.layers=this.layers,this.add(a);let l=new Ht(lr,cr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},rl=class extends $t{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qh=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new rl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cs(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Ki});r.uniforms.tEquirect.value=t;let o=new Tt(s,r),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=yn),new Jh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Qc=new T,Hv=new T,Vv=new Ue,Ei=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qc.subVectors(i,t).cross(Hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vv.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new En,Ua=new T,wo=class{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],y=s[9],m=s[10],p=s[11],g=s[12],M=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,p-f,v-g).normalize(),i[1].setComponents(l+r,d+c,p+f,v+g).normalize(),i[2].setComponents(l+o,d+h,p+y,v+M).normalize(),i[3].setComponents(l-o,d-h,p-y,v-M).normalize(),i[4].setComponents(l-a,d-u,p-m,v-_).normalize(),t===Ai)i[5].setComponents(l+a,d+u,p+m,v+_).normalize();else if(t===Qa)i[5].setComponents(a,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,y)=>f.start-y.start);let d=0;for(let f=1;f<u.length;f++){let y=u[d],m=u[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,u[d]=m)}u.length=d+1;for(let f=0,y=u.length;f<y;f++){let m=u[f];n.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Pi=class n extends nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],y=[],m=[],p=[];for(let g=0;g<h;g++){let M=g*d-o;for(let _=0;_<c;_++){let v=_*u-r;y.push(v,-M,0),m.push(0,0,1),p.push(_/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let _=M+c*g,v=M+c*(g+1),I=M+1+c*(g+1),S=M+1+c*g;f.push(_,v,S),f.push(v,I,S)}this.setIndex(f),this.setAttribute("position",new Qt(y,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$v=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,n_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,i_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,d_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,f_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,p_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",x_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,N_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,U_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,V_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,G_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ax=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ox=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$x=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,aM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_M=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,MM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Gv,alphahash_pars_fragment:Wv,alphamap_fragment:Xv,alphamap_pars_fragment:qv,alphatest_fragment:Yv,alphatest_pars_fragment:jv,aomap_fragment:$v,aomap_pars_fragment:Zv,batching_pars_vertex:Kv,batching_vertex:Jv,begin_vertex:Qv,beginnormal_vertex:e_,bsdfs:t_,iridescence_fragment:n_,bumpmap_pars_fragment:i_,clipping_planes_fragment:s_,clipping_planes_pars_fragment:r_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:a_,color_fragment:l_,color_pars_fragment:c_,color_pars_vertex:h_,color_vertex:u_,common:d_,cube_uv_reflection_fragment:f_,defaultnormal_vertex:p_,displacementmap_pars_vertex:m_,displacementmap_vertex:g_,emissivemap_fragment:y_,emissivemap_pars_fragment:v_,colorspace_fragment:__,colorspace_pars_fragment:x_,envmap_fragment:M_,envmap_common_pars_fragment:w_,envmap_pars_fragment:b_,envmap_pars_vertex:S_,envmap_physical_pars_fragment:N_,envmap_vertex:E_,fog_vertex:T_,fog_pars_vertex:A_,fog_fragment:R_,fog_pars_fragment:C_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:P_,lights_lambert_fragment:L_,lights_lambert_pars_fragment:k_,lights_pars_begin:D_,lights_toon_fragment:U_,lights_toon_pars_fragment:O_,lights_phong_fragment:F_,lights_phong_pars_fragment:B_,lights_physical_fragment:H_,lights_physical_pars_fragment:V_,lights_fragment_begin:z_,lights_fragment_maps:G_,lights_fragment_end:W_,logdepthbuf_fragment:X_,logdepthbuf_pars_fragment:q_,logdepthbuf_pars_vertex:Y_,logdepthbuf_vertex:j_,map_fragment:$_,map_pars_fragment:Z_,map_particle_fragment:K_,map_particle_pars_fragment:J_,metalnessmap_fragment:Q_,metalnessmap_pars_fragment:ex,morphinstance_vertex:tx,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:yx,premultiplied_alpha_fragment:vx,project_vertex:_x,dithering_fragment:xx,dithering_pars_fragment:Mx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:kx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:Ox,uv_pars_fragment:Fx,uv_pars_vertex:Bx,uv_vertex:Hx,worldpos_vertex:Vx,background_vert:zx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:jx,depth_frag:$x,distanceRGBA_vert:Zx,distanceRGBA_frag:Kx,equirect_vert:Jx,equirect_frag:Qx,linedashed_vert:eM,linedashed_frag:tM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:sM,meshlambert_frag:rM,meshmatcap_vert:oM,meshmatcap_frag:aM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:hM,meshphong_frag:uM,meshphysical_vert:dM,meshphysical_frag:fM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:yM,shadow_vert:vM,shadow_frag:_M,sprite_vert:xM,sprite_frag:MM},le={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},si={basic:{uniforms:fn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:fn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new he(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:fn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:fn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:fn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new he(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:fn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:fn([le.points,le.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:fn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:fn([le.common,le.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:fn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:fn([le.sprite,le.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:fn([le.common,le.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:fn([le.lights,le.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Oa={r:0,b:0,g:0},_s=new en,wM=new Te;function bM(n,e,t,i,s,r,o){let a=new he(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function y(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function m(M){let _=!1,v=y(M);v===null?g(a,l):v&&v.isColor&&(g(v,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,_){let v=y(_);v&&(v.isCubeTexture||v.mapping===Rl)?(h===void 0&&(h=new Tt(new Cs(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Rr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(_.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wM.makeRotationFromEuler(_s)),h.material.toneMapped=ct.getTransfer(v.colorSpace)!==St,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Tt(new Pi(2,2),new Dn({name:"BackgroundMaterial",uniforms:Rr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,_){M.getRGB(Oa,mm(n)),i.buffers.color.setClear(Oa.r,Oa.g,Oa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:m,addToRenderList:p}}function SM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(x,L,k,F,W){let X=!1,B=u(F,k,L);r!==B&&(r=B,c(r.object)),X=f(x,F,k,W),X&&y(x,F,k,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(x,L,k,F),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,L,k){let F=k.wireframe===!0,W=i[x.id];W===void 0&&(W={},i[x.id]=W);let X=W[L.id];X===void 0&&(X={},W[L.id]=X);let B=X[F];return B===void 0&&(B=d(l()),X[F]=B),B}function d(x){let L=[],k=[],F=[];for(let W=0;W<t;W++)L[W]=0,k[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,L,k,F){let W=r.attributes,X=L.attributes,B=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let ie=W[G],xe=X[G];if(xe===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(xe=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(xe=x.instanceColor)),ie===void 0||ie.attribute!==xe||xe&&ie.data!==xe.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function y(x,L,k,F){let W={},X=L.attributes,B=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let ie=X[G];ie===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor));let xe={};xe.attribute=ie,ie&&ie.data&&(xe.data=ie.data),W[G]=xe,B++}r.attributes=W,r.attributesNum=B,r.index=F}function m(){let x=r.newAttributes;for(let L=0,k=x.length;L<k;L++)x[L]=0}function p(x){g(x,0)}function g(x,L){let k=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;k[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),W[x]!==L&&(n.vertexAttribDivisor(x,L),W[x]=L)}function M(){let x=r.newAttributes,L=r.enabledAttributes;for(let k=0,F=L.length;k<F;k++)L[k]!==x[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function _(x,L,k,F,W,X,B){B===!0?n.vertexAttribIPointer(x,L,k,W,X):n.vertexAttribPointer(x,L,k,F,W,X)}function v(x,L,k,F){m();let W=F.attributes,X=k.getAttributes(),B=L.defaultAttributeValues;for(let j in X){let G=X[j];if(G.location>=0){let te=W[j];if(te===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(te=x.instanceColor)),te!==void 0){let ie=te.normalized,xe=te.itemSize,Ve=e.get(te);if(Ve===void 0)continue;let je=Ve.buffer,Y=Ve.type,ne=Ve.bytesPerElement,Me=Y===n.INT||Y===n.UNSIGNED_INT||te.gpuType===Au;if(te.isInterleavedBufferAttribute){let pe=te.data,Fe=pe.stride,Ge=te.offset;if(pe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<G.locationSize;Qe++)g(G.location+Qe,pe.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Qe=0;Qe<G.locationSize;Qe++)p(G.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Qe=0;Qe<G.locationSize;Qe++)_(G.location+Qe,xe/G.locationSize,Y,ie,Fe*ne,(Ge+xe/G.locationSize*Qe)*ne,Me)}else{if(te.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)g(G.location+pe,te.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<G.locationSize;pe++)p(G.location+pe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let pe=0;pe<G.locationSize;pe++)_(G.location+pe,xe/G.locationSize,Y,ie,xe*ne,xe/G.locationSize*pe*ne,Me)}}else if(B!==void 0){let ie=B[j];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(G.location,ie);break;case 3:n.vertexAttrib3fv(G.location,ie);break;case 4:n.vertexAttrib4fv(G.location,ie);break;default:n.vertexAttrib1fv(G.location,ie)}}}}M()}function I(){P();for(let x in i){let L=i[x];for(let k in L){let F=L[k];for(let W in F)h(F[W].object),delete F[W];delete L[k]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;let L=i[x.id];for(let k in L){let F=L[k];for(let W in F)h(F[W].object),delete F[W];delete L[k]}delete i[x.id]}function R(x){for(let L in i){let k=i[L];if(k[x.id]===void 0)continue;let F=k[x.id];for(let W in F)h(F[W].object),delete F[W];delete k[x.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:m,enableAttribute:p,disableUnusedAttributes:M}}function EM(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let y=0;y<u;y++)f+=h[y];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<c.length;y++)o(c[y],h[y],d[y]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let y=0;for(let m=0;m<u;m++)y+=h[m]*d[m];t.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function TM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==kn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Yn&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=y>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:y,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:S}}function AM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ei,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let y=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||y===null||y.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,_=M*4,v=g.clippingState||null;l.value=v,v=h(y,d,_,f);for(let I=0;I!==_;++I)v[I]=t[I];g.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,y){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,y!==!0||p===null){let g=f+m*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,v=f;_!==m;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function RM(n){let e=new WeakMap;function t(o,a){return a===xh?o.mapping=Mr:a===Mh&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xh||a===Mh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Cr=class extends sl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mr=4,ap=[.125,.215,.35,.446,.526,.582],Ss=20,eh=new Cr,lp=new he,th=null,nh=0,ih=0,sh=!1,Ms=(1+Math.sqrt(5))/2,hr=1/Ms,cp=[new T(-Ms,hr,0),new T(Ms,hr,0),new T(-hr,0,Ms),new T(hr,0,Ms),new T(0,Ms,-hr),new T(0,Ms,hr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){th=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(th,nh,ih),this._renderer.xr.enabled=sh,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),th=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Po,format:kn,colorSpace:cn,depthBuffer:!1},s=hp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CM(r)),this._blurMaterial=IM(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,eh)}_sceneToCubeUV(e,t,i,s){let a=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(lp),h.toneMapping=Ji,h.autoClear=!1;let f=new zt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),y=new Tt(new Cs,f),m=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,m=!0):(f.color.copy(lp),m=!0);for(let g=0;g<6;g++){let M=g%3;M===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):M===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let _=this._cubeSize;Fa(s,M*_,g>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(y,a),h.render(e,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Mr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,eh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cp[(s-r-1)%cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ss-1),m=r/y,p=isFinite(r)?1+Math.floor(h*m):Ss;p>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ss}`);let g=[],M=0;for(let R=0;R<Ss;++R){let P=R/m,b=Math.exp(-P*P/2);g.push(b),R===0?M+=b:R<p&&(M+=2*b)}for(let R=0;R<g.length;R++)g[R]=g[R]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=y,d.mipInt.value=_-i;let v=this._sizeLods[s],I=3*v*(s>_-mr?s-_+mr:0),S=4*(this._cubeSize-v);Fa(t,I,S,3*v,2*v),l.setRenderTarget(t),l.render(u,eh)}};function CM(n){let e=[],t=[],i=[],s=n,r=n-mr+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-mr?l=ap[o-n+mr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,y=6,m=3,p=2,g=1,M=new Float32Array(m*y*f),_=new Float32Array(p*y*f),v=new Float32Array(g*y*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,P=S>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(b,m*y*S),_.set(d,p*y*S);let x=[S,S,S,S,S,S];v.set(x,g*y*S)}let I=new nt;I.setAttribute("position",new De(M,m)),I.setAttribute("uv",new De(_,p)),I.setAttribute("faceIndex",new De(v,g)),e.push(I),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hp(n,e,t){let i=new $n(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function IM(n,e,t){let i=new Float32Array(Ss),s=new T(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function up(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function dp(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Bu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function PM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xh||l===Mh,h=l===Mr||l===wr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ir(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ir(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function LM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kM(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);for(let y in d.morphAttributes){let m=d.morphAttributes[y];for(let p=0,g=m.length;p<g;p++)e.remove(m[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let y in d)e.update(d[y],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let y in f){let m=f[y];for(let p=0,g=m.length;p<g;p++)e.update(m[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,y=u.attributes.position,m=0;if(f!==null){let M=f.array;m=f.version;for(let _=0,v=M.length;_<v;_+=3){let I=M[_+0],S=M[_+1],R=M[_+2];d.push(I,S,S,R,R,I)}}else if(y!==void 0){let M=y.array;m=y.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let I=_+0,S=_+1,R=_+2;d.push(I,S,S,R,R,I)}}else return;let p=new(fm(d)?il:nl)(d,1);p.version=m;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function DM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,y){y!==0&&(n.drawElementsInstanced(i,f,r,d*o,y),t.update(f,i,y))}function h(d,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,y);let p=0;for(let g=0;g<y;g++)p+=f[g];t.update(p,i,1)}function u(d,f,y,m){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],m[g]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,m,0,y);let g=0;for(let M=0;M<y;M++)g+=f[M]*m[M];t.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function NM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function UM(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let v=a.attributes.position.count*_,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*I*4*u),R=new tl(S,v,I,u);R.type=Yn,R.needsUpdate=!0;let P=_*4;for(let x=0;x<u;x++){let L=p[x],k=g[x],F=M[x],W=v*I*4*x;for(let X=0;X<L.count;X++){let B=X*P;f===!0&&(s.fromBufferAttribute(L,X),S[W+B+0]=s.x,S[W+B+1]=s.y,S[W+B+2]=s.z,S[W+B+3]=0),y===!0&&(s.fromBufferAttribute(k,X),S[W+B+4]=s.x,S[W+B+5]=s.y,S[W+B+6]=s.z,S[W+B+7]=0),m===!0&&(s.fromBufferAttribute(F,X),S[W+B+8]=s.x,S[W+B+9]=s.y,S[W+B+10]=s.z,S[W+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new We(v,I)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let y=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function OM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ol=class extends $t{constructor(e,t,i,s,r,o,a,l,c,h=yr){if(h!==yr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===yr&&(i=As),i===void 0&&h===Sr&&(i=br),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ym=new $t,fp=new ol(1,1),vm=new tl,_m=new Kh,xm=new rl,pp=[],mp=[],gp=new Float32Array(16),yp=new Float32Array(9),vp=new Float32Array(4);function kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ll(n,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function zM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;vp.set(i),n.uniformMatrix2fv(this.addr,!1,vp),qt(t,i)}}function GM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;yp.set(i),n.uniformMatrix3fv(this.addr,!1,yp),qt(t,i)}}function WM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;gp.set(i),n.uniformMatrix4fv(this.addr,!1,gp),qt(t,i)}}function XM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function jM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function $M(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function KM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function QM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fp.compareFunction=um,r=fp):r=ym,t.setTexture2D(e||r,s)}function ew(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_m,s)}function tw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xm,s)}function nw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vm,s)}function iw(n){switch(n){case 5126:return FM;case 35664:return BM;case 35665:return HM;case 35666:return VM;case 35674:return zM;case 35675:return GM;case 35676:return WM;case 5124:case 35670:return XM;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return jM;case 5125:return $M;case 36294:return ZM;case 36295:return KM;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return tw;case 36289:case 36303:case 36311:case 36292:return nw}}function sw(n,e){n.uniform1fv(this.addr,e)}function rw(n,e){let t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function ow(n,e){let t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function aw(n,e){let t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function lw(n,e){let t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cw(n,e){let t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hw(n,e){let t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function uw(n,e){n.uniform1iv(this.addr,e)}function dw(n,e){n.uniform2iv(this.addr,e)}function fw(n,e){n.uniform3iv(this.addr,e)}function pw(n,e){n.uniform4iv(this.addr,e)}function mw(n,e){n.uniform1uiv(this.addr,e)}function gw(n,e){n.uniform2uiv(this.addr,e)}function yw(n,e){n.uniform3uiv(this.addr,e)}function vw(n,e){n.uniform4uiv(this.addr,e)}function _w(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ym,r[o])}function xw(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_m,r[o])}function Mw(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xm,r[o])}function ww(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vm,r[o])}function bw(n){switch(n){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return dw;case 35668:case 35672:return fw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return yw;case 36296:return vw;case 35678:case 36198:case 36298:case 36306:case 35682:return _w;case 35679:case 36299:case 36307:return xw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return ww}}var eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iw(t.type)}},tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bw(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},rh=/(\w+)(\])?(\[|\.)?/g;function _p(n,e){n.seq.push(e),n.map[e.id]=e}function Sw(n,e,t){let i=n.name,s=i.length;for(rh.lastIndex=0;;){let r=rh.exec(i),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(t,c===void 0?new eu(a,n,e):new tu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new nu(a),_p(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Sw(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function xp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ew=37297,Tw=0;function Aw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Mp=new Ue;function Rw(n){ct._getMatrix(Mp,ct.workingColorSpace,n);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Pl:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Aw(n.getShaderSource(e),o)}else return s}function Cw(n,e){let t=Rw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Iw(n,e){let t;switch(e){case H0:t="Linear";break;case V0:t="Reinhard";break;case z0:t="Cineon";break;case G0:t="ACESFilmic";break;case X0:t="AgX";break;case Eu:t="Neutral";break;case W0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ba=new T;function Pw(){ct.getLuminanceCoefficients(Ba);let n=Ba.x.toFixed(4),e=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function kw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function po(n){return n!==""}function bp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(Nw,Ow)}var Uw=new Map;function Ow(n,e){let t=Ze[e];if(t===void 0){let i=Uw.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return iu(t)}var Fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(n){return n.replace(Fw,Bw)}function Bw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function Vw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case wr:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zw(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function Gw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qp:e="ENVMAP_BLENDING_MULTIPLY";break;case F0:e="ENVMAP_BLENDING_MIX";break;case B0:e="ENVMAP_BLENDING_ADD";break}return e}function Ww(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Xw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Hw(t),c=Vw(t),h=zw(t),u=Gw(t),d=Ww(t),f=Lw(t),y=kw(r),m=s.createProgram(),p,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(po).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(po).join(`
`),g.length>0&&(g+=`
`)):(p=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),g=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Iw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Cw("linearToOutputTexel",t.outputColorSpace),Pw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=iu(o),o=bp(o,t),o=Sp(o,t),a=iu(a),a=bp(a,t),a=Sp(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=M+p+o,v=M+g+a,I=xp(s,s.VERTEX_SHADER,_),S=xp(s,s.FRAGMENT_SHADER,v);s.attachShader(m,I),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(m).trim(),F=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(S).trim(),X=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,I,S);else{let j=wp(s,I,"vertex"),G=wp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+j+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||W==="")&&(B=!1);B&&(L.diagnostics={runnable:X,programLog:k,vertexShader:{log:F,prefix:p},fragmentShader:{log:W,prefix:g}})}s.deleteShader(I),s.deleteShader(S),P=new _r(s,m),b=Dw(s,m)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(m,Ew)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=S,this}var qw=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ru(e),t.set(e,i)),i}},ru=class{constructor(e){this.id=qw++,this.code=e,this.usedTimes=0}};function Yw(n,e,t,i,s,r,o){let a=new Mo,l=new su,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,x,L,k,F){let W=k.fog,X=F.geometry,B=b.isMeshStandardMaterial?k.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),G=j&&j.mapping===Rl?j.image.height:null,te=y[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=ie!==void 0?ie.length:0,Ve=0;X.morphAttributes.position!==void 0&&(Ve=1),X.morphAttributes.normal!==void 0&&(Ve=2),X.morphAttributes.color!==void 0&&(Ve=3);let je,Y,ne,Me;if(te){let gt=si[te];je=gt.vertexShader,Y=gt.fragmentShader}else je=b.vertexShader,Y=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),Me=l.getFragmentShaderID(b);let pe=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),Ge=F.isInstancedMesh===!0,Qe=F.isBatchedMesh===!0,At=!!b.map,at=!!b.matcap,Lt=!!j,O=!!b.aoMap,un=!!b.lightMap,it=!!b.bumpMap,st=!!b.normalMap,Oe=!!b.displacementMap,bt=!!b.emissiveMap,Ne=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,H=b.clearcoat>0,K=b.dispersion>0,Q=b.iridescence>0,$=b.sheen>0,Ae=b.transmission>0,ve=w&&!!b.anisotropyMap,we=H&&!!b.clearcoatMap,Ke=H&&!!b.clearcoatNormalMap,se=H&&!!b.clearcoatRoughnessMap,be=Q&&!!b.iridescenceMap,Be=Q&&!!b.iridescenceThicknessMap,ze=$&&!!b.sheenColorMap,Se=$&&!!b.sheenRoughnessMap,lt=!!b.specularMap,$e=!!b.specularColorMap,xt=!!b.specularIntensityMap,D=Ae&&!!b.transmissionMap,me=Ae&&!!b.thicknessMap,q=!!b.gradientMap,J=!!b.alphaMap,ge=b.alphaTest>0,fe=!!b.alphaHash,Xe=!!b.extensions,kt=Ji;b.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(kt=n.toneMapping);let Ft={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:je,fragmentShader:Y,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Qe,batchingColor:Qe&&F._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&F.instanceColor!==null,instancingMorph:Ge&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:cn,alphaToCoverage:!!b.alphaToCoverage,map:At,matcap:at,envMap:Lt,envMapMode:Lt&&j.mapping,envMapCubeUVHeight:G,aoMap:O,lightMap:un,bumpMap:it,normalMap:st,displacementMap:d&&Oe,emissiveMap:bt,normalMapObjectSpace:st&&b.normalMapType===K0,normalMapTangentSpace:st&&b.normalMapType===Il,metalnessMap:Ne,roughnessMap:C,anisotropy:w,anisotropyMap:ve,clearcoat:H,clearcoatMap:we,clearcoatNormalMap:Ke,clearcoatRoughnessMap:se,dispersion:K,iridescence:Q,iridescenceMap:be,iridescenceThicknessMap:Be,sheen:$,sheenColorMap:ze,sheenRoughnessMap:Se,specularMap:lt,specularColorMap:$e,specularIntensityMap:xt,transmission:Ae,transmissionMap:D,thicknessMap:me,gradientMap:q,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:ge,alphaHash:fe,combine:b.combine,mapUv:At&&m(b.map.channel),aoMapUv:O&&m(b.aoMap.channel),lightMapUv:un&&m(b.lightMap.channel),bumpMapUv:it&&m(b.bumpMap.channel),normalMapUv:st&&m(b.normalMap.channel),displacementMapUv:Oe&&m(b.displacementMap.channel),emissiveMapUv:bt&&m(b.emissiveMap.channel),metalnessMapUv:Ne&&m(b.metalnessMap.channel),roughnessMapUv:C&&m(b.roughnessMap.channel),anisotropyMapUv:ve&&m(b.anisotropyMap.channel),clearcoatMapUv:we&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(b.sheenRoughnessMap.channel),specularMapUv:lt&&m(b.specularMap.channel),specularColorMapUv:$e&&m(b.specularColorMap.channel),specularIntensityMapUv:xt&&m(b.specularIntensityMap.channel),transmissionMapUv:D&&m(b.transmissionMap.channel),thicknessMapUv:me&&m(b.thicknessMap.channel),alphaMapUv:J&&m(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(st||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(At||J),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Fe,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ve,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:At&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===Vt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||Qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function g(b){let x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)x.push(L),x.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(M(x,b),_(x,b),x.push(n.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function _(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let x=y[b.type],L;if(x){let k=si[x];L=Fu.clone(k.uniforms)}else L=b.uniforms;return L}function I(b,x){let L;for(let k=0,F=h.length;k<F;k++){let W=h[k];if(W.cacheKey===x){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Xw(n,x,b,r),h.push(L)),L}function S(b){if(--b.usedTimes===0){let x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:I,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:P}}function jw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $w(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ap(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,y,m,p){let g=n[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},n[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=y,g.renderOrder=u.renderOrder,g.z=m,g.group=p),e++,g}function a(u,d,f,y,m,p){let g=o(u,d,f,y,m,p);f.transmission>0?i.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(u,d,f,y,m,p){let g=o(u,d,f,y,m,p);f.transmission>0?i.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||$w),i.length>1&&i.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Zw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Rp,n.set(i,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new he};break;case"SpotLight":t={position:new T,direction:new T,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function Jw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Qw=0;function eb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tb(n){let e=new Kw,t=Jw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);let s=new T,r=new Te,o=new Te;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,y=0,m=0,p=0,g=0,M=0,_=0,v=0,I=0,S=0,R=0;c.sort(eb);for(let b=0,x=c.length;b<x;b++){let L=c[b],k=L.color,F=L.intensity,W=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],F);R++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,G=t.get(L);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=L.shadow.matrix,M++}i.directional[f]=B,f++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(k).multiplyScalar(F),B.distance=W,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[m]=B;let j=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,j.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[m]=j.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.spotShadow[m]=G,i.spotShadowMap[m]=X,v++}m++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(k).multiplyScalar(F),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=B,p++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let j=L.shadow,G=t.get(L);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,i.pointShadow[y]=G,i.pointShadowMap[y]=X,i.pointShadowMatrix[y]=L.shadow.matrix,_++}i.point[y]=B,y++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(F),B.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[g]=B,g++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==y||P.spotLength!==m||P.rectAreaLength!==p||P.hemiLength!==g||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=m,i.rectArea.length=p,i.point.length=y,i.hemi.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+I-S,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,P.directionalLength=f,P.pointLength=y,P.spotLength=m,P.rectAreaLength=p,P.hemiLength=g,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=R,i.version=Qw++)}function l(c,h){let u=0,d=0,f=0,y=0,m=0,p=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){let _=c[g];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(_.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Cp(n){let e=new tb(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function nb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(n),e.set(s,[a])):r>=o.length?(a=new Cp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ou=class extends an{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends an{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rb(n,e,t){let i=new wo,s=new We,r=new We,o=new ut,a=new ou({depthPacking:Z0}),l=new au,c={},h=t.maxTextureSize,u={[ri]:Vt,[Vt]:ri,[rn]:rn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:ib,fragmentShader:sb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let y=new nt;y.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Tt(y,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let g=this.type;this.render=function(S,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),x=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ki),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=g!==Si&&this.type===Si,W=g===Si&&this.type!==Si;for(let X=0,B=S.length;X<B;X++){let j=S[X],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let te=G.getFrameExtents();if(s.multiply(te),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,G.mapSize.y=r.y)),G.map===null||F===!0||W===!0){let xe=this.type!==Si?{minFilter:on,magFilter:on}:{};G.map!==null&&G.map.dispose(),G.map=new $n(s.x,s.y,xe),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ie=G.getViewportCount();for(let xe=0;xe<ie;xe++){let Ve=G.getViewport(xe);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),k.viewport(o),G.updateMatrices(j,xe),i=G.getFrustum(),v(R,P,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Si&&M(G,P),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(b,x,L)};function M(S,R){let P=e.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,m,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,P,f,m,null)}function _(S,R,P,b){let x=null,L=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)x=L;else if(x=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=x.uuid,F=R.uuid,W=c[k];W===void 0&&(W={},c[k]=W);let X=W[F];X===void 0&&(X=x.clone(),W[F]=X,R.addEventListener("dispose",I)),x=X}if(x.visible=R.visible,x.wireframe=R.wireframe,b===Si?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=n.properties.get(x);k.light=P}return x}function v(S,R,P,b,x){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Si)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let F=e.update(S),W=S.material;if(Array.isArray(W)){let X=F.groups;for(let B=0,j=X.length;B<j;B++){let G=X[B],te=W[G.materialIndex];if(te&&te.visible){let ie=_(S,te,b,x);S.onBeforeShadow(n,S,R,P,F,ie,G),n.renderBufferDirect(P,null,F,ie,S,G),S.onAfterShadow(n,S,R,P,F,ie,G)}}}else if(W.visible){let X=_(S,W,b,x);S.onBeforeShadow(n,S,R,P,F,X,null),n.renderBufferDirect(P,null,F,X,S,null),S.onAfterShadow(n,S,R,P,F,X,null)}}let k=S.children;for(let F=0,W=k.length;F<W;F++)v(k[F],R,P,b,x)}function I(S){S.target.removeEventListener("dispose",I);for(let P in c){let b=c[P],x=S.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}var ob={[fh]:ph,[mh]:vh,[gh]:_h,[xr]:yh,[ph]:fh,[vh]:mh,[_h]:gh,[yh]:xr};function ab(n,e){function t(){let D=!1,me=new ut,q=null,J=new ut(0,0,0,0);return{setMask:function(ge){q!==ge&&!D&&(n.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){D=ge},setClear:function(ge,fe,Xe,kt,Ft){Ft===!0&&(ge*=kt,fe*=kt,Xe*=kt),me.set(ge,fe,Xe,kt),J.equals(me)===!1&&(n.clearColor(ge,fe,Xe,kt),J.copy(me))},reset:function(){D=!1,q=null,J.set(-1,0,0,0)}}}function i(){let D=!1,me=!1,q=null,J=null,ge=null;return{setReversed:function(fe){if(me!==fe){let Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let kt=ge;ge=null,this.setClear(kt)}me=fe},getReversed:function(){return me},setTest:function(fe){fe?pe(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(fe){q!==fe&&!D&&(n.depthMask(fe),q=fe)},setFunc:function(fe){if(me&&(fe=ob[fe]),J!==fe){switch(fe){case fh:n.depthFunc(n.NEVER);break;case ph:n.depthFunc(n.ALWAYS);break;case mh:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case gh:n.depthFunc(n.EQUAL);break;case yh:n.depthFunc(n.GEQUAL);break;case vh:n.depthFunc(n.GREATER);break;case _h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=fe}},setLocked:function(fe){D=fe},setClear:function(fe){ge!==fe&&(me&&(fe=1-fe),n.clearDepth(fe),ge=fe)},reset:function(){D=!1,q=null,J=null,ge=null,me=!1}}}function s(){let D=!1,me=null,q=null,J=null,ge=null,fe=null,Xe=null,kt=null,Ft=null;return{setTest:function(gt){D||(gt?pe(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(gt){me!==gt&&!D&&(n.stencilMask(gt),me=gt)},setFunc:function(gt,Mn,Vn){(q!==gt||J!==Mn||ge!==Vn)&&(n.stencilFunc(gt,Mn,Vn),q=gt,J=Mn,ge=Vn)},setOp:function(gt,Mn,Vn){(fe!==gt||Xe!==Mn||kt!==Vn)&&(n.stencilOp(gt,Mn,Vn),fe=gt,Xe=Mn,kt=Vn)},setLocked:function(gt){D=gt},setClear:function(gt){Ft!==gt&&(n.clearStencil(gt),Ft=gt)},reset:function(){D=!1,me=null,q=null,J=null,ge=null,fe=null,Xe=null,kt=null,Ft=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],y=null,m=!1,p=null,g=null,M=null,_=null,v=null,I=null,S=null,R=new he(0,0,0),P=0,b=!1,x=null,L=null,k=null,F=null,W=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=j>=2);let te=null,ie={},xe=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),je=new ut().fromArray(xe),Y=new ut().fromArray(Ve);function ne(D,me,q,J){let ge=new Uint8Array(4),fe=n.createTexture();n.bindTexture(D,fe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<q;Xe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(me+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return fe}let Me={};Me[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(xr),it(!1),st(kf),pe(n.CULL_FACE),O(Ki);function pe(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Fe(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ge(D,me){return u[D]!==me?(n.bindFramebuffer(D,me),u[D]=me,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Qe(D,me){let q=f,J=!1;if(D){q=d.get(me),q===void 0&&(q=[],d.set(me,q));let ge=D.textures;if(q.length!==ge.length||q[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Xe=ge.length;fe<Xe;fe++)q[fe]=n.COLOR_ATTACHMENT0+fe;q.length=ge.length,J=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,J=!0);J&&n.drawBuffers(q)}function At(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let at={[ws]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[w0]:n.FUNC_REVERSE_SUBTRACT};at[b0]=n.MIN,at[S0]=n.MAX;let Lt={[E0]:n.ZERO,[T0]:n.ONE,[A0]:n.SRC_COLOR,[uh]:n.SRC_ALPHA,[k0]:n.SRC_ALPHA_SATURATE,[P0]:n.DST_COLOR,[C0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[dh]:n.ONE_MINUS_SRC_ALPHA,[L0]:n.ONE_MINUS_DST_COLOR,[I0]:n.ONE_MINUS_DST_ALPHA,[D0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[U0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,me,q,J,ge,fe,Xe,kt,Ft,gt){if(D===Ki){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),D!==x0){if(D!==p||gt!==b){if((g!==ws||v!==ws)&&(n.blendEquation(n.FUNC_ADD),g=ws,v=ws),gt)switch(D){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Df:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Df:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,_=null,I=null,S=null,R.set(0,0,0),P=0,p=D,b=gt}return}ge=ge||me,fe=fe||q,Xe=Xe||J,(me!==g||ge!==v)&&(n.blendEquationSeparate(at[me],at[ge]),g=me,v=ge),(q!==M||J!==_||fe!==I||Xe!==S)&&(n.blendFuncSeparate(Lt[q],Lt[J],Lt[fe],Lt[Xe]),M=q,_=J,I=fe,S=Xe),(kt.equals(R)===!1||Ft!==P)&&(n.blendColor(kt.r,kt.g,kt.b,Ft),R.copy(kt),P=Ft),p=D,b=!1}function un(D,me){D.side===rn?Fe(n.CULL_FACE):pe(n.CULL_FACE);let q=D.side===Vt;me&&(q=!q),it(q),D.blending===gr&&D.transparent===!1?O(Ki):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(D){x!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),x=D)}function st(D){D!==v0?(pe(n.CULL_FACE),D!==L&&(D===kf?n.cullFace(n.BACK):D===_0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),L=D}function Oe(D){D!==k&&(B&&n.lineWidth(D),k=D)}function bt(D,me,q){D?(pe(n.POLYGON_OFFSET_FILL),(F!==me||W!==q)&&(n.polygonOffset(me,q),F=me,W=q)):Fe(n.POLYGON_OFFSET_FILL)}function Ne(D){D?pe(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function C(D){D===void 0&&(D=n.TEXTURE0+X-1),te!==D&&(n.activeTexture(D),te=D)}function w(D,me,q){q===void 0&&(te===null?q=n.TEXTURE0+X-1:q=te);let J=ie[q];J===void 0&&(J={type:void 0,texture:void 0},ie[q]=J),(J.type!==D||J.texture!==me)&&(te!==q&&(n.activeTexture(q),te=q),n.bindTexture(D,me||Me[D]),J.type=D,J.texture=me)}function H(){let D=ie[te];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(D){je.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function Se(D){Y.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function lt(D,me){let q=c.get(me);q===void 0&&(q=new WeakMap,c.set(me,q));let J=q.get(D);J===void 0&&(J=n.getUniformBlockIndex(me,D.name),q.set(D,J))}function $e(D,me){let J=c.get(me).get(D);l.get(me)!==J&&(n.uniformBlockBinding(me,J,D.__bindingPointIndex),l.set(me,J))}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,ie={},u={},d=new WeakMap,f=[],y=null,m=!1,p=null,g=null,M=null,_=null,v=null,I=null,S=null,R=new he(0,0,0),P=0,b=!1,x=null,L=null,k=null,F=null,W=null,je.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Fe,bindFramebuffer:Ge,drawBuffers:Qe,useProgram:At,setBlending:O,setMaterial:un,setFlipSided:it,setCullFace:st,setLineWidth:Oe,setPolygonOffset:bt,setScissorTest:Ne,activeTexture:C,bindTexture:w,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:be,texImage3D:Be,updateUBOMapping:lt,uniformBlockBinding:$e,texStorage2D:Ke,texStorage3D:se,texSubImage2D:$,texSubImage3D:Ae,compressedTexSubImage2D:ve,compressedTexSubImage3D:we,scissor:ze,viewport:Se,reset:xt}}function Ip(n,e,t,i){let s=lb(i);switch(t){case sm:return n*e;case om:return n*e;case am:return n*e*2;case Iu:return n*e/s.components*s.byteLength;case Pu:return n*e/s.components*s.byteLength;case lm:return n*e*2/s.components*s.byteLength;case Lu:return n*e*2/s.components*s.byteLength;case rm:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case ku:return n*e*4/s.components*s.byteLength;case Ya:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bh:case Eh:return Math.max(n,16)*Math.max(e,8)/4;case wh:case Sh:return Math.max(n,8)*Math.max(e,8)/2;case Th:case Ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ka:case Gh:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cm:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lb(n){switch(n){case Ci:case tm:return{byteLength:1,components:1};case _o:case nm:case Po:return{byteLength:2,components:1};case Ru:case Cu:return{byteLength:2,components:4};case As:case Au:case Yn:return{byteLength:4,components:1};case im:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function cb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,w){return f?new OffscreenCanvas(C,w):xo("canvas")}function m(C,w,H){let K=1,Q=Ne(C);if((Q.width>H||Q.height>H)&&(K=H/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let $=Math.floor(K*Q.width),Ae=Math.floor(K*Q.height);u===void 0&&(u=y($,Ae));let ve=w?y($,Ae):u;return ve.width=$,ve.height=Ae,ve.getContext("2d").drawImage(C,0,0,$,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Ae+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function p(C){return C.generateMipmaps}function g(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,w,H,K,Q=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),w===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),w===n.RGBA){let Ae=Q?Pl:ct.getTransfer(K);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Ae===St?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(C,w){let H;return C?w===null||w===As||w===br?H=n.DEPTH24_STENCIL8:w===Yn?H=n.DEPTH32F_STENCIL8:w===_o&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===As||w===br?H=n.DEPTH_COMPONENT24:w===Yn?H=n.DEPTH_COMPONENT32F:w===_o&&(H=n.DEPTH_COMPONENT16),H}function I(C,w){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==yn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){let w=C.target;w.removeEventListener("dispose",S),P(w),w.isVideoTexture&&h.delete(w)}function R(C){let w=C.target;w.removeEventListener("dispose",R),x(w)}function P(C){let w=i.get(C);if(w.__webglInit===void 0)return;let H=C.source,K=d.get(H);if(K){let Q=K[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(C),Object.keys(K).length===0&&d.delete(H)}i.remove(C)}function b(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let H=C.source,K=d.get(H);delete K[w.__cacheKey],o.memory.textures--}function x(C){let w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let Q=0;Q<w.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)n.deleteFramebuffer(w.__webglFramebuffer[K]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=C.textures;for(let K=0,Q=H.length;K<Q;K++){let $=i.get(H[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(C)}let L=0;function k(){L=0}function F(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function W(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function X(C,w){let H=i.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,C,w);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function B(C,w){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Y(H,C,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function j(C,w){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Y(H,C,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function G(C,w){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let te={[Es]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Ts]:n.MIRRORED_REPEAT},ie={[on]:n.NEAREST,[Tu]:n.NEAREST_MIPMAP_NEAREST,[dr]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[mo]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},xe={[J0]:n.NEVER,[sv]:n.ALWAYS,[Q0]:n.LESS,[um]:n.LEQUAL,[ev]:n.EQUAL,[iv]:n.GEQUAL,[tv]:n.GREATER,[nv]:n.NOTEQUAL};function Ve(C,w){if(w.type===Yn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===yn||w.magFilter===mo||w.magFilter===dr||w.magFilter===Ln||w.minFilter===yn||w.minFilter===mo||w.minFilter===dr||w.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,te[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,te[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,te[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ie[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ie[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==dr&&w.minFilter!==Ln||w.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function je(C,w){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));let K=w.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let $=W(w);if($!==C.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[$].usedTimes++;let Ae=Q[C.__cacheKey];Ae!==void 0&&(Q[C.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(w)),C.__cacheKey=$,C.__webglTexture=Q[$].texture}return H}function Y(C,w,H){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);let Q=je(C,w),$=w.source;t.bindTexture(K,C.__webglTexture,n.TEXTURE0+H);let Ae=i.get($);if($.version!==Ae.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);let ve=ct.getPrimaries(ct.workingColorSpace),we=w.colorSpace===$i?null:ct.getPrimaries(w.colorSpace),Ke=w.colorSpace===$i||ve===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let se=m(w.image,!1,s.maxTextureSize);se=bt(w,se);let be=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),ze=_(w.internalFormat,be,Be,w.colorSpace,w.isVideoTexture);Ve(K,w);let Se,lt=w.mipmaps,$e=w.isVideoTexture!==!0,xt=Ae.__version===void 0||Q===!0,D=$.dataReady,me=I(w,se);if(w.isDepthTexture)ze=v(w.format===Sr,w.type),xt&&($e?t.texStorage2D(n.TEXTURE_2D,1,ze,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ze,se.width,se.height,0,be,Be,null));else if(w.isDataTexture)if(lt.length>0){$e&&xt&&t.texStorage2D(n.TEXTURE_2D,me,ze,lt[0].width,lt[0].height);for(let q=0,J=lt.length;q<J;q++)Se=lt[q],$e?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Se.width,Se.height,be,Be,Se.data):t.texImage2D(n.TEXTURE_2D,q,ze,Se.width,Se.height,0,be,Be,Se.data);w.generateMipmaps=!1}else $e?(xt&&t.texStorage2D(n.TEXTURE_2D,me,ze,se.width,se.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,be,Be,se.data)):t.texImage2D(n.TEXTURE_2D,0,ze,se.width,se.height,0,be,Be,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ze,lt[0].width,lt[0].height,se.depth);for(let q=0,J=lt.length;q<J;q++)if(Se=lt[q],w.format!==kn)if(be!==null)if($e){if(D)if(w.layerUpdates.size>0){let ge=Ip(Se.width,Se.height,w.format,w.type);for(let fe of w.layerUpdates){let Xe=Se.data.subarray(fe*ge/Se.data.BYTES_PER_ELEMENT,(fe+1)*ge/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,fe,Se.width,Se.height,1,be,Xe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,se.depth,be,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,ze,Se.width,Se.height,se.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,se.depth,be,Be,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,ze,Se.width,Se.height,se.depth,0,be,Be,Se.data)}else{$e&&xt&&t.texStorage2D(n.TEXTURE_2D,me,ze,lt[0].width,lt[0].height);for(let q=0,J=lt.length;q<J;q++)Se=lt[q],w.format!==kn?be!==null?$e?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,q,ze,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Se.width,Se.height,be,Be,Se.data):t.texImage2D(n.TEXTURE_2D,q,ze,Se.width,Se.height,0,be,Be,Se.data)}else if(w.isDataArrayTexture)if($e){if(xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ze,se.width,se.height,se.depth),D)if(w.layerUpdates.size>0){let q=Ip(se.width,se.height,w.format,w.type);for(let J of w.layerUpdates){let ge=se.data.subarray(J*q/se.data.BYTES_PER_ELEMENT,(J+1)*q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,be,Be,ge)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,Be,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,se.width,se.height,se.depth,0,be,Be,se.data);else if(w.isData3DTexture)$e?(xt&&t.texStorage3D(n.TEXTURE_3D,me,ze,se.width,se.height,se.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,Be,se.data)):t.texImage3D(n.TEXTURE_3D,0,ze,se.width,se.height,se.depth,0,be,Be,se.data);else if(w.isFramebufferTexture){if(xt)if($e)t.texStorage2D(n.TEXTURE_2D,me,ze,se.width,se.height);else{let q=se.width,J=se.height;for(let ge=0;ge<me;ge++)t.texImage2D(n.TEXTURE_2D,ge,ze,q,J,0,be,Be,null),q>>=1,J>>=1}}else if(lt.length>0){if($e&&xt){let q=Ne(lt[0]);t.texStorage2D(n.TEXTURE_2D,me,ze,q.width,q.height)}for(let q=0,J=lt.length;q<J;q++)Se=lt[q],$e?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,be,Be,Se):t.texImage2D(n.TEXTURE_2D,q,ze,be,Be,Se);w.generateMipmaps=!1}else if($e){if(xt){let q=Ne(se);t.texStorage2D(n.TEXTURE_2D,me,ze,q.width,q.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Be,se)}else t.texImage2D(n.TEXTURE_2D,0,ze,be,Be,se);p(w)&&g(K),Ae.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ne(C,w,H){if(w.image.length!==6)return;let K=je(C,w),Q=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let $=i.get(Q);if(Q.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+H);let Ae=ct.getPrimaries(ct.workingColorSpace),ve=w.colorSpace===$i?null:ct.getPrimaries(w.colorSpace),we=w.colorSpace===$i||Ae===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ke=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,be=[];for(let J=0;J<6;J++)!Ke&&!se?be[J]=m(w.image[J],!0,s.maxCubemapSize):be[J]=se?w.image[J].image:w.image[J],be[J]=bt(w,be[J]);let Be=be[0],ze=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),lt=_(w.internalFormat,ze,Se,w.colorSpace),$e=w.isVideoTexture!==!0,xt=$.__version===void 0||K===!0,D=Q.dataReady,me=I(w,Be);Ve(n.TEXTURE_CUBE_MAP,w);let q;if(Ke){$e&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,lt,Be.width,Be.height);for(let J=0;J<6;J++){q=be[J].mipmaps;for(let ge=0;ge<q.length;ge++){let fe=q[ge];w.format!==kn?ze!==null?$e?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,fe.width,fe.height,ze,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,lt,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,fe.width,fe.height,ze,Se,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,lt,fe.width,fe.height,0,ze,Se,fe.data)}}}else{if(q=w.mipmaps,$e&&xt){q.length>0&&me++;let J=Ne(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,lt,J.width,J.height)}for(let J=0;J<6;J++)if(se){$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,be[J].width,be[J].height,ze,Se,be[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,lt,be[J].width,be[J].height,0,ze,Se,be[J].data);for(let ge=0;ge<q.length;ge++){let Xe=q[ge].image[J].image;$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Xe.width,Xe.height,ze,Se,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,lt,Xe.width,Xe.height,0,ze,Se,Xe.data)}}else{$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ze,Se,be[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,lt,ze,Se,be[J]);for(let ge=0;ge<q.length;ge++){let fe=q[ge];$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,ze,Se,fe.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,lt,ze,Se,fe.image[J])}}}p(w)&&g(n.TEXTURE_CUBE_MAP),$.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Me(C,w,H,K,Q,$){let Ae=r.convert(H.format,H.colorSpace),ve=r.convert(H.type),we=_(H.internalFormat,Ae,ve,H.colorSpace),Ke=i.get(w),se=i.get(H);if(se.__renderTarget=w,!Ke.__hasExternalTextures){let be=Math.max(1,w.width>>$),Be=Math.max(1,w.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,we,be,Be,w.depth,0,Ae,ve,null):t.texImage2D(Q,$,we,be,Be,0,Ae,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,se.__webglTexture,0,it(w)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,se.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(C,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let K=w.depthTexture,Q=K&&K.isDepthTexture?K.type:null,$=v(w.stencilBuffer,Q),Ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=it(w);st(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,$,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,C)}else{let K=w.textures;for(let Q=0;Q<K.length;Q++){let $=K[Q],Ae=r.convert($.format,$.colorSpace),ve=r.convert($.type),we=_($.internalFormat,Ae,ve,$.colorSpace),Ke=it(w);H&&st(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,we,w.width,w.height):st(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,we,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,we,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let Q=K.__webglTexture,$=it(w);if(w.depthTexture.format===yr)st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Sr)st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ge(C){let w=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=K}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Fe(w.__webglFramebuffer,C)}else if(H){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),pe(w.__webglDepthbuffer[K],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),pe(w.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(C,w,H){let K=i.get(C);w!==void 0&&Me(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ge(C)}function At(C){let w=C.texture,H=i.get(C),K=i.get(w);C.addEventListener("dispose",R);let Q=C.textures,$=C.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let we=0;we<w.mipmaps.length;we++)H.__webglFramebuffer[ve][we]=n.createFramebuffer()}else H.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)H.__webglFramebuffer[ve]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ve=0,we=Q.length;ve<we;ve++){let Ke=i.get(Q[ve]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&st(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<Q.length;ve++){let we=Q[ve];H.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);let Ke=r.convert(we.format,we.colorSpace),se=r.convert(we.type),be=_(we.internalFormat,Ke,se,we.colorSpace,C.isXRRenderTarget===!0),Be=it(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,be,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)Me(H.__webglFramebuffer[ve][we],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we);else Me(H.__webglFramebuffer[ve],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(w)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ve=0,we=Q.length;ve<we;ve++){let Ke=Q[ve],se=i.get(Ke);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),Ve(n.TEXTURE_2D,Ke),Me(H.__webglFramebuffer,C,Ke,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),p(Ke)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,K.__webglTexture),Ve(ve,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)Me(H.__webglFramebuffer[we],C,w,n.COLOR_ATTACHMENT0,ve,we);else Me(H.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,ve,0);p(w)&&g(ve),t.unbindTexture()}C.depthBuffer&&Ge(C)}function at(C){let w=C.textures;for(let H=0,K=w.length;H<K;H++){let Q=w[H];if(p(Q)){let $=M(C),Ae=i.get(Q).__webglTexture;t.bindTexture($,Ae),g($),t.unbindTexture()}}}let Lt=[],O=[];function un(C){if(C.samples>0){if(st(C)===!1){let w=C.textures,H=C.width,K=C.height,Q=n.COLOR_BUFFER_BIT,$=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(C),ve=w.length>1;if(ve)for(let we=0;we<w.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<w.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let Ke=i.get(w[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,Q,n.NEAREST),l===!0&&(Lt.length=0,O.length=0,Lt.push(n.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Lt.push($),O.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let we=0;we<w.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let Ke=i.get(w[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function st(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Oe(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function bt(C,w){let H=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==cn&&H!==$i&&(ct.getTransfer(H)===St?(K!==kn||Q!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Qe,this.setupRenderTarget=At,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=st}function hb(n,e){function t(i,s=$i){let r,o=ct.getTransfer(s);if(i===Ci)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===im)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tm)return n.BYTE;if(i===nm)return n.SHORT;if(i===_o)return n.UNSIGNED_SHORT;if(i===Au)return n.INT;if(i===As)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Po)return n.HALF_FLOAT;if(i===sm)return n.ALPHA;if(i===rm)return n.RGB;if(i===kn)return n.RGBA;if(i===om)return n.LUMINANCE;if(i===am)return n.LUMINANCE_ALPHA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===Iu)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===lm)return n.RG;if(i===Lu)return n.RG_INTEGER;if(i===ku)return n.RGBA_INTEGER;if(i===Ya||i===ja||i===$a||i===Za)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wh||i===bh||i===Sh||i===Eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ch||i===Ih||i===Ph||i===Lh||i===kh||i===Dh||i===Nh||i===Uh||i===Oh||i===Fh||i===Bh||i===Hh||i===Vh||i===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ch)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ih)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ph)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ka||i===Gh||i===Wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ka)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cm||i===Xh||i===qh||i===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var lu=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},ub={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,i),g=this._getHandJoint(c,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,y=.005;c.inputState.pinching&&d>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ub)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new $t,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:db,fragmentShader:fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,y=null,m=new cu,p=t.getContextAttributes(),g=null,M=null,_=[],v=[],I=new We,S=null,R=new Ht;R.viewport=new ut;let P=new Ht;P.viewport=new ut;let b=[R,P],x=new lu,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=_[Y];return ne===void 0&&(ne=new vo,_[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=_[Y];return ne===void 0&&(ne=new vo,_[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=_[Y];return ne===void 0&&(ne=new vo,_[Y]=ne),ne.getHandSpace()};function F(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let Me=_[ne];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||o),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<_.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,_[Y].disconnect(ne))}L=null,k=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,s=null,M=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",W),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new $n(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,Me=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?Sr:yr,Me=p.stencil?br:As);let Fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new $n(d.textureWidth,d.textureHeight,{format:kn,type:Ci,depthTexture:new ol(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Y){for(let ne=0;ne<Y.removed.length;ne++){let Me=Y.removed[ne],pe=v.indexOf(Me);pe>=0&&(v[pe]=null,_[pe].disconnect(Me))}for(let ne=0;ne<Y.added.length;ne++){let Me=Y.added[ne],pe=v.indexOf(Me);if(pe===-1){for(let Ge=0;Ge<_.length;Ge++)if(Ge>=v.length){v.push(Me),pe=Ge;break}else if(v[Ge]===null){v[Ge]=Me,pe=Ge;break}if(pe===-1)break}let Fe=_[pe];Fe&&Fe.connect(Me)}}let B=new T,j=new T;function G(Y,ne,Me){B.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(Me.matrixWorld);let pe=B.distanceTo(j),Fe=ne.projectionMatrix.elements,Ge=Me.projectionMatrix.elements,Qe=Fe[14]/(Fe[10]-1),At=Fe[14]/(Fe[10]+1),at=(Fe[9]+1)/Fe[5],Lt=(Fe[9]-1)/Fe[5],O=(Fe[8]-1)/Fe[0],un=(Ge[8]+1)/Ge[0],it=Qe*O,st=Qe*un,Oe=pe/(-O+un),bt=Oe*-O;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(bt),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Fe[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ne=Qe+Oe,C=At+Oe,w=it-bt,H=st+(pe-bt),K=at*At/C*Ne,Q=Lt*At/C*Ne;Y.projectionMatrix.makePerspective(w,H,K,Q,Ne,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,Me=Y.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),x.near=P.near=R.near=ne,x.far=P.far=R.far=Me,(L!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,k=x.far),R.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,x.layers.mask=R.layers.mask|P.layers.mask;let pe=Y.parent,Fe=x.cameras;te(x,pe);for(let Ge=0;Ge<Fe.length;Ge++)te(Fe[Ge],pe);Fe.length===2?G(x,R,P):x.projectionMatrix.copy(R.projectionMatrix),ie(Y,x,pe)};function ie(Y,ne,Me){Me===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ar*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(x)};let xe=null;function Ve(Y,ne){if(h=ne.getViewerPose(c||o),y=ne,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let pe=!1;Me.length!==x.cameras.length&&(x.cameras.length=0,pe=!0);for(let Ge=0;Ge<Me.length;Ge++){let Qe=Me[Ge],At=null;if(f!==null)At=f.getViewport(Qe);else{let Lt=u.getViewSubImage(d,Qe);At=Lt.viewport,Ge===0&&(e.setRenderTargetTextures(M,Lt.colorTexture,d.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(M))}let at=b[Ge];at===void 0&&(at=new Ht,at.layers.enable(Ge),at.viewport=new ut,b[Ge]=at),at.matrix.fromArray(Qe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Qe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(At.x,At.y,At.width,At.height),Ge===0&&(x.matrix.copy(at.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),pe===!0&&x.cameras.push(at)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let Ge=u.getDepthInformation(Me[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(e,Ge,s.renderState)}}for(let Me=0;Me<_.length;Me++){let pe=v[Me],Fe=_[Me];pe!==null&&Fe!==void 0&&Fe.update(pe,ne,c||o)}xe&&xe(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),y=null}let je=new gm;je.setAnimationLoop(Ve),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},xs=new en,pb=new Te;function mb(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,mm(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,_,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),y(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=e.get(g),_=M.envMap,v=M.envMapRotation;_&&(p.envMap.value=_,xs.copy(v),xs.x*=-1,xs.y*=-1,xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),p.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(xs)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let v=_.program;i.uniformBlockBinding(M,v)}function c(M,_){let v=s[M.id];v===void 0&&(y(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",p));let I=_.program;i.updateUBOMapping(M,I);let S=e.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let _=u();M.__bindingPointIndex=_;let v=n.createBuffer(),I=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],v=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,R=v.length;S<R;S++){let P=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,x=P.length;b<x;b++){let L=P[b];if(f(L,S,b,I)===!0){let k=L.__offset,F=Array.isArray(L.value)?L.value:[L.value],W=0;for(let X=0;X<F.length;X++){let B=F[X],j=m(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,k+W,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,_,v,I){let S=M.value,R=_+"_"+v;if(I[R]===void 0)return typeof S=="number"||typeof S=="boolean"?I[R]=S:I[R]=S.clone(),!0;{let P=I[R];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return I[R]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function y(M){let _=M.uniforms,v=0,I=16;for(let R=0,P=_.length;R<P;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let x=0,L=b.length;x<L;x++){let k=b[x],F=Array.isArray(k.value)?k.value:[k.value];for(let W=0,X=F.length;W<X;W++){let B=F[W],j=m(B),G=v%I,te=G%j.boundary,ie=G+te;v+=te,ie!==0&&I-ie<j.storage&&(v+=I-ie),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=j.storage}}}let S=v%I;return S>0&&(v+=I-S),M.__size=v,M.__cache={},this}function m(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var al=class{constructor(e={}){let{canvas:t=Mv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=new Uint32Array(4),m=new Int32Array(4),p=null,g=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=Ji,this.toneMappingExposure=1;let v=this,I=!1,S=0,R=0,P=null,b=-1,x=null,L=new ut,k=new ut,F=null,W=new he(0),X=0,B=t.width,j=t.height,G=1,te=null,ie=null,xe=new ut(0,0,B,j),Ve=new ut(0,0,B,j),je=!1,Y=new wo,ne=!1,Me=!1,pe=new Te,Fe=new Te,Ge=new T,Qe=new ut,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Lt(){return P===null?G:1}let O=i;function un(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ai}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){let N="webgl2";if(O=un(N,E),O===null)throw un(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,st,Oe,bt,Ne,C,w,H,K,Q,$,Ae,ve,we,Ke,se,be,Be,ze,Se,lt,$e,xt,D;function me(){it=new LM(O),it.init(),$e=new hb(O,it),st=new TM(O,it,e,$e),Oe=new ab(O,it),st.reverseDepthBuffer&&d&&Oe.buffers.depth.setReversed(!0),bt=new NM(O),Ne=new jw,C=new cb(O,it,Oe,Ne,st,$e,bt),w=new RM(v),H=new PM(v),K=new zv(O),xt=new SM(O,K),Q=new kM(O,K,bt,xt),$=new OM(O,Q,K,bt),ze=new UM(O,st,C),se=new AM(Ne),Ae=new Yw(v,w,H,it,st,xt,se),ve=new mb(v,Ne),we=new Zw,Ke=new nb(it),Be=new bM(v,w,H,Oe,$,f,l),be=new rb(v,$,st),D=new gb(O,bt,st,Oe),Se=new EM(O,it,bt),lt=new DM(O,it,bt),bt.programs=Ae.programs,v.capabilities=st,v.extensions=it,v.properties=Ne,v.renderLists=we,v.shadowMap=be,v.state=Oe,v.info=bt}me();let q=new hu(v,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(B,j,!1))},this.getSize=function(E){return E.set(B,j)},this.setSize=function(E,N,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,j=N,t.width=Math.floor(E*G),t.height=Math.floor(N*G),V===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(B*G,j*G).floor()},this.setDrawingBufferSize=function(E,N,V){B=E,j=N,G=V,t.width=Math.floor(E*V),t.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,N,V,z){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,N,V,z),Oe.viewport(L.copy(xe).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,N,V,z){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,N,V,z),Oe.scissor(k.copy(Ve).multiplyScalar(G).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){Oe.setScissorTest(je=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){ie=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(E=!0,N=!0,V=!0){let z=0;if(E){let U=!1;if(P!==null){let re=P.texture.format;U=re===ku||re===Lu||re===Pu}if(U){let re=P.texture.type,_e=re===Ci||re===As||re===_o||re===br||re===Ru||re===Cu,Re=Be.getClearColor(),Ce=Be.getClearAlpha(),qe=Re.r,Je=Re.g,Ie=Re.b;_e?(y[0]=qe,y[1]=Je,y[2]=Ie,y[3]=Ce,O.clearBufferuiv(O.COLOR,0,y)):(m[0]=qe,m[1]=Je,m[2]=Ie,m[3]=Ce,O.clearBufferiv(O.COLOR,0,m))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT),V&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),we.dispose(),Ke.dispose(),Ne.dispose(),w.dispose(),H.dispose(),$.dispose(),xt.dispose(),D.dispose(),Ae.dispose(),q.dispose(),q.removeEventListener("sessionstart",Qr),q.removeEventListener("sessionend",ma),gi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=bt.autoReset,N=be.enabled,V=be.autoUpdate,z=be.needsUpdate,U=be.type;me(),bt.autoReset=E,be.enabled=N,be.autoUpdate=V,be.needsUpdate=z,be.type=U}function fe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){let N=E.target;N.removeEventListener("dispose",Xe),kt(N)}function kt(E){Ft(E),Ne.remove(E)}function Ft(E){let N=Ne.get(E).programs;N!==void 0&&(N.forEach(function(V){Ae.releaseProgram(V)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,z,U,re){N===null&&(N=At);let _e=U.isMesh&&U.matrixWorld.determinant()<0,Re=Pc(E,N,V,z,U);Oe.setMaterial(z,_e);let Ce=V.index,qe=1;if(z.wireframe===!0){if(Ce=Q.getWireframeAttribute(V),Ce===void 0)return;qe=2}let Je=V.drawRange,Ie=V.attributes.position,dt=Je.start*qe,Rt=(Je.start+Je.count)*qe;re!==null&&(dt=Math.max(dt,re.start*qe),Rt=Math.min(Rt,(re.start+re.count)*qe)),Ce!==null?(dt=Math.max(dt,0),Rt=Math.min(Rt,Ce.count)):Ie!=null&&(dt=Math.max(dt,0),Rt=Math.min(Rt,Ie.count));let Ct=Rt-dt;if(Ct<0||Ct===1/0)return;xt.setup(U,z,Re,V,Ce);let gn,vt=Se;if(Ce!==null&&(gn=K.get(Ce),vt=lt,vt.setIndex(gn)),U.isMesh)z.wireframe===!0?(Oe.setLineWidth(z.wireframeLinewidth*Lt()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(U.isLine){let ke=z.linewidth;ke===void 0&&(ke=1),Oe.setLineWidth(ke*Lt()),U.isLineSegments?vt.setMode(O.LINES):U.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else U.isPoints?vt.setMode(O.POINTS):U.isSprite&&vt.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)vt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))vt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let ke=U._multiDrawStarts,yi=U._multiDrawCounts,_t=U._multiDrawCount,zn=Ce?K.get(Ce).bytesPerElement:1,Zs=Ne.get(z).currentProgram.getUniforms();for(let wn=0;wn<_t;wn++)Zs.setValue(O,"_gl_DrawID",wn),vt.render(ke[wn]/zn,yi[wn])}else if(U.isInstancedMesh)vt.renderInstances(dt,Ct,U.count);else if(V.isInstancedBufferGeometry){let ke=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yi=Math.min(V.instanceCount,ke);vt.renderInstances(dt,Ct,yi)}else vt.render(dt,Ct)};function gt(E,N,V){E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,$s(E,N,V),E.side=ri,E.needsUpdate=!0,$s(E,N,V),E.side=rn):$s(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),g=Ke.get(V),g.init(N),_.push(g),V.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(g.pushLight(U),U.castShadow&&g.pushShadow(U))}),E!==V&&E.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(g.pushLight(U),U.castShadow&&g.pushShadow(U))}),g.setupLights();let z=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let re=U.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){let Re=re[_e];gt(Re,V,U),z.add(Re)}else gt(re,V,U),z.add(re)}),_.pop(),g=null,z},this.compileAsync=function(E,N,V=null){let z=this.compile(E,N,V);return new Promise(U=>{function re(){if(z.forEach(function(_e){Ne.get(_e).currentProgram.isReady()&&z.delete(_e)}),z.size===0){U(E);return}setTimeout(re,10)}it.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Mn=null;function Vn(E){Mn&&Mn(E)}function Qr(){gi.stop()}function ma(){gi.start()}let gi=new gm;gi.setAnimationLoop(Vn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(E){Mn=E,q.setAnimationLoop(E),E===null?gi.stop():gi.start()},q.addEventListener("sessionstart",Qr),q.addEventListener("sessionend",ma),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,P),g=Ke.get(E,_.length),g.init(N),_.push(g),Fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Fe),Me=this.localClippingEnabled,ne=se.init(this.clippingPlanes,Me),p=we.get(E,M.length),p.init(),M.push(p),q.enabled===!0&&q.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&eo(re,N,-1/0,v.sortObjects)}eo(E,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(te,ie),at=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,at&&Be.addToRenderList(p,E),this.info.render.frame++,ne===!0&&se.beginShadows();let V=g.state.shadowsArray;be.render(V,E,N),ne===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=p.opaque,U=p.transmissive;if(g.setupLights(),N.isArrayCamera){let re=N.cameras;if(U.length>0)for(let _e=0,Re=re.length;_e<Re;_e++){let Ce=re[_e];ya(z,U,E,Ce)}at&&Be.render(E);for(let _e=0,Re=re.length;_e<Re;_e++){let Ce=re[_e];ga(p,E,Ce,Ce.viewport)}}else U.length>0&&ya(z,U,E,N),at&&Be.render(E),ga(p,E,N);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(v,E,N),xt.resetDefaultState(),b=-1,x=null,_.pop(),_.length>0?(g=_[_.length-1],ne===!0&&se.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function eo(E,N,V,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){z&&Qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Fe);let _e=$.update(E),Re=E.material;Re.visible&&p.push(E,_e,Re,V,Qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let _e=$.update(E),Re=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qe.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Qe.copy(_e.boundingSphere.center)),Qe.applyMatrix4(E.matrixWorld).applyMatrix4(Fe)),Array.isArray(Re)){let Ce=_e.groups;for(let qe=0,Je=Ce.length;qe<Je;qe++){let Ie=Ce[qe],dt=Re[Ie.materialIndex];dt&&dt.visible&&p.push(E,_e,dt,V,Qe.z,Ie)}}else Re.visible&&p.push(E,_e,Re,V,Qe.z,null)}}let re=E.children;for(let _e=0,Re=re.length;_e<Re;_e++)eo(re[_e],N,V,z)}function ga(E,N,V,z){let U=E.opaque,re=E.transmissive,_e=E.transparent;g.setupLightsView(V),ne===!0&&se.setGlobalState(v.clippingPlanes,V),z&&Oe.viewport(L.copy(z)),U.length>0&&Hi(U,N,V),re.length>0&&Hi(re,N,V),_e.length>0&&Hi(_e,N,V),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function ya(E,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[z.id]===void 0&&(g.state.transmissionRenderTarget[z.id]=new $n(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Po:Ci,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let re=g.state.transmissionRenderTarget[z.id],_e=z.viewport||L;re.setSize(_e.z,_e.w);let Re=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(W),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),at&&Be.render(V);let Ce=v.toneMapping;v.toneMapping=Ji;let qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),g.setupLightsView(z),ne===!0&&se.setGlobalState(v.clippingPlanes,z),Hi(E,V,z),C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re),it.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ie=0,dt=N.length;Ie<dt;Ie++){let Rt=N[Ie],Ct=Rt.object,gn=Rt.geometry,vt=Rt.material,ke=Rt.group;if(vt.side===rn&&Ct.layers.test(z.layers)){let yi=vt.side;vt.side=Vt,vt.needsUpdate=!0,to(Ct,V,z,gn,vt,ke),vt.side=yi,vt.needsUpdate=!0,Je=!0}}Je===!0&&(C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re))}v.setRenderTarget(Re),v.setClearColor(W,X),qe!==void 0&&(z.viewport=qe),v.toneMapping=Ce}function Hi(E,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let U=0,re=E.length;U<re;U++){let _e=E[U],Re=_e.object,Ce=_e.geometry,qe=z===null?_e.material:z,Je=_e.group;Re.layers.test(V.layers)&&to(Re,N,V,Ce,qe,Je)}}function to(E,N,V,z,U,re){E.onBeforeRender(v,N,V,z,U,re),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(v,N,V,z,E,re),U.transparent===!0&&U.side===rn&&U.forceSinglePass===!1?(U.side=Vt,U.needsUpdate=!0,v.renderBufferDirect(V,N,z,U,E,re),U.side=ri,U.needsUpdate=!0,v.renderBufferDirect(V,N,z,U,E,re),U.side=rn):v.renderBufferDirect(V,N,z,U,E,re),E.onAfterRender(v,N,V,z,U,re)}function $s(E,N,V){N.isScene!==!0&&(N=At);let z=Ne.get(E),U=g.state.lights,re=g.state.shadowsArray,_e=U.state.version,Re=Ae.getParameters(E,U.state,re,N,V),Ce=Ae.getProgramCacheKey(Re),qe=z.programs;z.environment=E.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(E.isMeshStandardMaterial?H:w).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",Xe),qe=new Map,z.programs=qe);let Je=qe.get(Ce);if(Je!==void 0){if(z.currentProgram===Je&&z.lightsStateVersion===_e)return Ic(E,Re),Je}else Re.uniforms=Ae.getUniforms(E),E.onBeforeCompile(Re,v),Je=Ae.acquireProgram(Re,Ce),qe.set(Ce,Je),z.uniforms=Re.uniforms;let Ie=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=se.uniform),Ic(E,Re),z.needsLights=Lc(E),z.lightsStateVersion=_e,z.needsLights&&(Ie.ambientLightColor.value=U.state.ambient,Ie.lightProbe.value=U.state.probe,Ie.directionalLights.value=U.state.directional,Ie.directionalLightShadows.value=U.state.directionalShadow,Ie.spotLights.value=U.state.spot,Ie.spotLightShadows.value=U.state.spotShadow,Ie.rectAreaLights.value=U.state.rectArea,Ie.ltc_1.value=U.state.rectAreaLTC1,Ie.ltc_2.value=U.state.rectAreaLTC2,Ie.pointLights.value=U.state.point,Ie.pointLightShadows.value=U.state.pointShadow,Ie.hemisphereLights.value=U.state.hemi,Ie.directionalShadowMap.value=U.state.directionalShadowMap,Ie.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ie.spotShadowMap.value=U.state.spotShadowMap,Ie.spotLightMatrix.value=U.state.spotLightMatrix,Ie.spotLightMap.value=U.state.spotLightMap,Ie.pointShadowMap.value=U.state.pointShadowMap,Ie.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Je,z.uniformsList=null,Je}function va(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Ic(E,N){let V=Ne.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Pc(E,N,V,z,U){N.isScene!==!0&&(N=At),C.resetTextureUnits();let re=N.fog,_e=z.isMeshStandardMaterial?N.environment:null,Re=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cn,Ce=(z.isMeshStandardMaterial?H:w).get(z.envMap||_e),qe=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!V.morphAttributes.position,dt=!!V.morphAttributes.normal,Rt=!!V.morphAttributes.color,Ct=Ji;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let gn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=gn!==void 0?gn.length:0,ke=Ne.get(z),yi=g.state.lights;if(ne===!0&&(Me===!0||E!==x)){let In=E===x&&z.id===b;se.setState(z,E,In)}let _t=!1;z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==yi.state.version||ke.outputColorSpace!==Re||U.isBatchedMesh&&ke.batching===!1||!U.isBatchedMesh&&ke.batching===!0||U.isBatchedMesh&&ke.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&ke.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&ke.instancing===!1||!U.isInstancedMesh&&ke.instancing===!0||U.isSkinnedMesh&&ke.skinning===!1||!U.isSkinnedMesh&&ke.skinning===!0||U.isInstancedMesh&&ke.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ke.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ke.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ke.instancingMorph===!1&&U.morphTexture!==null||ke.envMap!==Ce||z.fog===!0&&ke.fog!==re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==qe||ke.vertexTangents!==Je||ke.morphTargets!==Ie||ke.morphNormals!==dt||ke.morphColors!==Rt||ke.toneMapping!==Ct||ke.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,ke.__version=z.version);let zn=ke.currentProgram;_t===!0&&(zn=$s(z,N,U));let Zs=!1,wn=!1,no=!1,It=zn.getUniforms(),ii=ke.uniforms;if(Oe.useProgram(zn.program)&&(Zs=!0,wn=!0,no=!0),z.id!==b&&(b=z.id,wn=!0),Zs||x!==E){Oe.buffers.depth.getReversed()?(pe.copy(E.projectionMatrix),bv(pe),Sv(pe),It.setValue(O,"projectionMatrix",pe)):It.setValue(O,"projectionMatrix",E.projectionMatrix),It.setValue(O,"viewMatrix",E.matrixWorldInverse);let Vi=It.map.cameraPosition;Vi!==void 0&&Vi.setValue(O,Ge.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&It.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&It.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,wn=!0,no=!0)}if(U.isSkinnedMesh){It.setOptional(O,U,"bindMatrix"),It.setOptional(O,U,"bindMatrixInverse");let In=U.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),It.setValue(O,"boneTexture",In.boneTexture,C))}U.isBatchedMesh&&(It.setOptional(O,U,"batchingTexture"),It.setValue(O,"batchingTexture",U._matricesTexture,C),It.setOptional(O,U,"batchingIdTexture"),It.setValue(O,"batchingIdTexture",U._indirectTexture,C),It.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&It.setValue(O,"batchingColorTexture",U._colorsTexture,C));let io=V.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0)&&ze.update(U,V,zn),(wn||ke.receiveShadow!==U.receiveShadow)&&(ke.receiveShadow=U.receiveShadow,It.setValue(O,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ii.envMap.value=Ce,ii.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(ii.envMapIntensity.value=N.environmentIntensity),wn&&(It.setValue(O,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&_a(ii,no),re&&z.fog===!0&&ve.refreshFogUniforms(ii,re),ve.refreshMaterialUniforms(ii,z,G,j,g.state.transmissionRenderTarget[E.id]),_r.upload(O,va(ke),ii,C)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(O,va(ke),ii,C),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&It.setValue(O,"center",U.center),It.setValue(O,"modelViewMatrix",U.modelViewMatrix),It.setValue(O,"normalMatrix",U.normalMatrix),It.setValue(O,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let In=z.uniformsGroups;for(let Vi=0,zi=In.length;Vi<zi;Vi++){let Lf=In[Vi];D.update(Lf,zn),D.bind(Lf,zn)}}return zn}function _a(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Lc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,V){Ne.get(E.texture).__webglTexture=N,Ne.get(E.depthTexture).__webglTexture=V;let z=Ne.get(E);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=V===void 0,z.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let V=Ne.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,V=0){P=E,S=N,R=V;let z=!0,U=null,re=!1,_e=!1;if(E){let Ce=Ne.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(O.FRAMEBUFFER,null),z=!1;else if(Ce.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ce.__hasExternalTextures)C.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(Ce.__boundDepthTexture!==Ie){if(Ie!==null&&Ne.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(_e=!0);let Je=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[N])?U=Je[N][V]:U=Je[N],re=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?U=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?U=Je[V]:U=Je,L.copy(E.viewport),k.copy(E.scissor),F=E.scissorTest}else L.copy(xe).multiplyScalar(G).floor(),k.copy(Ve).multiplyScalar(G).floor(),F=je;if(Oe.bindFramebuffer(O.FRAMEBUFFER,U)&&z&&Oe.drawBuffers(E,U),Oe.viewport(L),Oe.scissor(k),Oe.setScissorTest(F),re){let Ce=Ne.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ce.__webglTexture,V)}else if(_e){let Ce=Ne.get(E.texture),qe=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,V||0,qe)}b=-1},this.readRenderTargetPixels=function(E,N,V,z,U,re,_e){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){Oe.bindFramebuffer(O.FRAMEBUFFER,Re);try{let Ce=E.texture,qe=Ce.format,Je=Ce.type;if(!st.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&V>=0&&V<=E.height-U&&O.readPixels(N,V,z,U,$e.convert(qe),$e.convert(Je),re)}finally{let Ce=P!==null?Ne.get(P).__webglFramebuffer:null;Oe.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,z,U,re,_e){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){let Ce=E.texture,qe=Ce.format,Je=Ce.type;if(!st.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-z&&V>=0&&V<=E.height-U){Oe.bindFramebuffer(O.FRAMEBUFFER,Re);let Ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.bufferData(O.PIXEL_PACK_BUFFER,re.byteLength,O.STREAM_READ),O.readPixels(N,V,z,U,$e.convert(qe),$e.convert(Je),0);let dt=P!==null?Ne.get(P).__webglFramebuffer:null;Oe.bindFramebuffer(O.FRAMEBUFFER,dt);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await wv(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,re),O.deleteBuffer(Ie),O.deleteSync(Rt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,V=0){E.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let z=Math.pow(2,-V),U=Math.floor(E.image.width*z),re=Math.floor(E.image.height*z),_e=N!==null?N.x:0,Re=N!==null?N.y:0;C.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,_e,Re,U,re),Oe.unbindTexture()},this.copyTextureToTexture=function(E,N,V=null,z=null,U=0){E.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1],N=arguments[2],U=arguments[3]||0,V=null);let re,_e,Re,Ce,qe,Je,Ie,dt,Rt,Ct=E.isCompressedTexture?E.mipmaps[U]:E.image;V!==null?(re=V.max.x-V.min.x,_e=V.max.y-V.min.y,Re=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,qe=V.min.y,Je=V.isBox3?V.min.z:0):(re=Ct.width,_e=Ct.height,Re=Ct.depth||1,Ce=0,qe=0,Je=0),z!==null?(Ie=z.x,dt=z.y,Rt=z.z):(Ie=0,dt=0,Rt=0);let gn=$e.convert(N.format),vt=$e.convert(N.type),ke;N.isData3DTexture?(C.setTexture3D(N,0),ke=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),ke=O.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),ke=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let yi=O.getParameter(O.UNPACK_ROW_LENGTH),_t=O.getParameter(O.UNPACK_IMAGE_HEIGHT),zn=O.getParameter(O.UNPACK_SKIP_PIXELS),Zs=O.getParameter(O.UNPACK_SKIP_ROWS),wn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),O.pixelStorei(O.UNPACK_SKIP_ROWS,qe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let no=E.isDataArrayTexture||E.isData3DTexture,It=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let ii=Ne.get(E),io=Ne.get(N),In=Ne.get(ii.__renderTarget),Vi=Ne.get(io.__renderTarget);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,In.__webglFramebuffer),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let zi=0;zi<Re;zi++)no&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,U,Je+zi),E.isDepthTexture?(It&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,U,Rt+zi),O.blitFramebuffer(Ce,qe,re,_e,Ie,dt,re,_e,O.DEPTH_BUFFER_BIT,O.NEAREST)):It?O.copyTexSubImage3D(ke,U,Ie,dt,Rt+zi,Ce,qe,re,_e):O.copyTexSubImage2D(ke,U,Ie,dt,Rt+zi,Ce,qe,re,_e);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else It?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(ke,U,Ie,dt,Rt,re,_e,Re,gn,vt,Ct.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(ke,U,Ie,dt,Rt,re,_e,Re,gn,Ct.data):O.texSubImage3D(ke,U,Ie,dt,Rt,re,_e,Re,gn,vt,Ct):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,Ie,dt,re,_e,gn,vt,Ct.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,Ie,dt,Ct.width,Ct.height,gn,Ct.data):O.texSubImage2D(O.TEXTURE_2D,U,Ie,dt,re,_e,gn,vt,Ct);O.pixelStorei(O.UNPACK_ROW_LENGTH,yi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Zs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,wn),U===0&&N.generateMipmaps&&O.generateMipmap(ke),Oe.unbindTexture()},this.copyTextureToTexture3D=function(E,N,V=null,z=null,U=0){return E.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,z=arguments[1]||null,E=arguments[2],N=arguments[3],U=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,V,z,U)},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Oe.unbindTexture()},this.resetState=function(){S=0,R=0,P=null,Oe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var bo=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new T,es=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new De(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Pp=new T,Lp=new ut,kp=new ut,yb=new T,Dp=new Te,Ha=new T,oh=new En,Np=new Te,ah=new Rs,Pr=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Of,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ha),this.boundingSphere.expandByPoint(Ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),e.ray.intersectsSphere(oh)!==!1&&(Np.copy(s).invert(),ah.copy(e.ray).applyMatrix4(Np),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Lp.fromBufferAttribute(s.attributes.skinIndex,e),kp.fromBufferAttribute(s.attributes.skinWeight,e),Pp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=kp.getComponent(r);if(o!==0){let a=Lp.getComponent(r);Dp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(yb.copy(Pp).applyMatrix4(Dp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},So=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ll=class extends $t{constructor(e=null,t=1,i=1,s,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new Te,vb=new Te,oi=class n{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Te;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:vb;Up.multiplyMatrices(a,t[r]),Up.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ll(t,e,e,kn,Yn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new So),this.bones.push(o),this.boneInverses.push(new Te().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Is=class extends De{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Te,Op=new Te,Va=[],Fp=new pn,_b=new Te,lo=new Tt,co=new En,cl=class extends Tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_b)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),Fp.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),co.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Op.multiplyMatrices(i,ur),lo.matrixWorld=Op,lo.raycast(e,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,Iu,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ln=class extends an{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hl=new T,ul=new T,Bp=new Te,ho=new Rs,za=new En,lh=new T,Hp=new T,ts=class extends ft{constructor(e=new nt,t=new ln){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)hl.fromBufferAttribute(t,s-1),ul.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=hl.distanceTo(ul);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Bp.copy(s).invert(),ho.copy(e.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let m=f,p=y-1;m<p;m+=c){let g=h.getX(m),M=h.getX(m+1),_=Ga(this,e,ho,l,g,M);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(y-1),p=h.getX(f),g=Ga(this,e,ho,l,m,p);g&&t.push(g)}}else{let f=Math.max(0,o.start),y=Math.min(d.count,o.start+o.count);for(let m=f,p=y-1;m<p;m+=c){let g=Ga(this,e,ho,l,m,m+1);g&&t.push(g)}if(this.isLineLoop){let m=Ga(this,e,ho,l,y-1,f);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ga(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(hl.fromBufferAttribute(o,s),ul.fromBufferAttribute(o,r),t.distanceSqToSegment(hl,ul,lh,Hp)>i)return;lh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(lh);if(!(l<e.near||l>e.far))return{distance:l,point:Hp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Vp=new T,zp=new T,Tn=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Vp.fromBufferAttribute(t,s),zp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vp.distanceTo(zp);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dl=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Eo=class extends an{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new Te,uu=new Rs,Wa=new En,Xa=new T,fl=class extends ft{constructor(e=new nt,t=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;Gp.copy(s).invert(),uu.copy(e.ray).applyMatrix4(Gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let y=d,m=f;y<m;y++){let p=c.getX(y);Xa.fromBufferAttribute(u,p),Wp(Xa,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let y=d,m=f;y<m;y++)Xa.fromBufferAttribute(u,y),Wp(Xa,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wp(n,e,t,i,s,r,o){let a=uu.distanceSqToPoint(n);if(a<t){let l=new T;uu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends $t{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pl=class n extends nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],y=0,m=[],p=i/2,g=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function M(){let v=new T,I=new T,S=0,R=(t-e)/i;for(let P=0;P<=r;P++){let b=[],x=P/r,L=x*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,W=F*l+a,X=Math.sin(W),B=Math.cos(W);I.x=L*X,I.y=-x*i+p,I.z=L*B,u.push(I.x,I.y,I.z),v.set(X,R,B).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-x),b.push(y++)}m.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let x=m[b][P],L=m[b+1][P],k=m[b+1][P+1],F=m[b][P+1];(e>0||b!==0)&&(h.push(x,L,F),S+=3),(t>0||b!==r-1)&&(h.push(L,k,F),S+=3)}c.addGroup(g,S,0),g+=S}function _(v){let I=y,S=new We,R=new T,P=0,b=v===!0?e:t,x=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*x,0),d.push(0,x,0),f.push(.5,.5),y++;let L=y;for(let k=0;k<=s;k++){let W=k/s*l+a,X=Math.cos(W),B=Math.sin(W);R.x=b*B,R.y=p*x,R.z=b*X,u.push(R.x,R.y,R.z),d.push(0,x,0),S.x=X*.5+.5,S.y=B*.5*x+.5,f.push(S.x,S.y),y++}for(let k=0;k<s;k++){let F=I+k,W=L+k;v===!0?h.push(W,W+1,F):h.push(W+1,W,F),P+=3}c.addGroup(g,P,v===!0?1:2),g+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ml=class extends an{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new he(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Lr=class extends an{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Lr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Xp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Mm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pr:r=e,a=2*t-i;break;case Ja:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pr:o=e,l=2*i-t;break;case Ja:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,y=(i-t)/(s-t),m=y*y,p=m*y,g=-d*p+2*d*m-d*y,M=(1+d)*p+(-1.5-2*d)*m+(-.5+d)*y+1,_=(-1-f)*p+(1.5+f)*m+.5*y,v=f*p-f*m;for(let I=0;I!==a;++I)r[I]=g*o[h+I]+M*o[c+I]+_*o[l+I]+v*o[u+I];return r}},gl=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},fu=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let y=0;y!==i;++y){let m=t[u+y];if(m!==t[d+y]||m!==t[f+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Tr;var is=class extends Nn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Er;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Nn{};yl.prototype.ValueTypeName="color";var Li=class extends Nn{};Li.prototype.ValueTypeName="number";var pu=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zn=class extends Nn{InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}};Zn.prototype.ValueTypeName="quaternion";Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Nn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Er;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Nn{};Kn.prototype.ValueTypeName="vector";var rs=class{constructor(e="",t=-1,i=[],s=Uu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=jn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(bb(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(Nn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Mb(l);l=Xp(l,1,h),c=Xp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Li(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,y,m){if(f.length!==0){let p=[],g=[];Mm(f,p,g,y),p.length!==0&&m.push(new u(d,p,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},y;for(y=0;y<d.length;y++)if(d[y].morphTargets)for(let m=0;m<d[y].morphTargets.length;m++)f[d[y].morphTargets[m]]=-1;for(let m in f){let p=[],g=[];for(let M=0;M!==d[y].morphTargets.length;++M){let _=d[y];p.push(_.time),g.push(_.morphTarget===m?1:0)}s.push(new Li(".morphTargetInfluence["+m+"]",p,g))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Kn,f+".position",d,"pos",s),i(Zn,f+".quaternion",d,"rot",s),i(Kn,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function wb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return yl;case"quaternion":return Zn;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function bb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wb(n.type);if(n.times===void 0){let t=[],i=[];Mm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Zi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},mu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],y=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},Sb=new mu,ki=class{constructor(e){this.manager=e!==void 0?e:Sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},gu=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends ki{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:i,onError:s});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=bi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,y=f!==0,m=0,p=new ReadableStream({start(g){M();function M(){u.read().then(({done:_,value:v})=>{if(_)g.close();else{m+=v.byteLength;let I=new ProgressEvent("progress",{lengthComputable:y,loaded:m,total:f});for(let S=0,R=h.length;S<R;S++){let P=h[S];P.onProgress&&P.onProgress(I)}g.enqueue(v),M()}},_=>{g.error(_)})}}});return new Response(p)}else throw new gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(y=>f.decode(y))}}}).then(c=>{Zi.add(e,c);let h=bi[e];delete bi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ro=class extends ki{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=xo("img");function l(){h(),Zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var vl=class extends ki{constructor(e){super(e)}load(e,t,i,s){let r=new $t,o=new Ro(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ps=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_l=class extends Ps{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ch=new Te,qp=new T,Yp=new T,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(qp),Yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yp),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yu=class extends Co{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xl=class extends Ps{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jp=new Te,uo=new T,hh=new T,vu=class extends Co{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),uo.setFromMatrixPosition(e.matrixWorld),i.position.copy(uo),hh.copy(i.position),hh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(hh),i.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),jp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jp)}},Ml=class extends Ps{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_u=class extends Co{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wl=class extends Ps{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var os=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bl=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(e,l),r.manager.itemStart(e)}};var Sl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$p(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=$p();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function $p(){return performance.now()}var xu=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){ue.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;ue.multiplyQuaternionsFlat(e,o,e,t,e,i),ue.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Hu="\\[\\]\\.:\\/",Eb=new RegExp("["+Hu+"]","g"),Vu="[^"+Hu+"]",Tb="[^"+Hu.replace("\\.","")+"]",Ab=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Rb=/(WCOD+)?/.source.replace("WCOD",Tb),Cb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Ib=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Pb=new RegExp("^"+Ab+Rb+Cb+Ib+"$"),Lb=["material","materials","bones","map"],Mu=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(e){let t=Pb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Lb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Mu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:fr,endingEnd:fr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Nu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case j0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Uu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Y0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Du){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=pr,s.endingEnd=pr):(e?s.endingStart=this.zeroSlopeAtStart?pr:fr:s.endingStart=Ja,t?s.endingEnd=this.zeroSlopeAtEnd?pr:fr:s.endingEnd=Ja)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},kb=new Float32Array(1),El=class extends Ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,y=h[f];if(y!==void 0)++y.referenceCount,o[u]=y;else{if(y=o[u],y!==void 0){y._cacheIndex===null&&(++y.referenceCount,this._addInactiveBinding(y,l,f));continue}let m=t&&t._propertyBindings[u].binding.parsedPath;y=new xu(Et.create(i,f,m),d.ValueTypeName,d.getValueSize()),++y.referenceCount,this._addInactiveBinding(y,l,f),o[u]=y}a[u].resultBuffer=y.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new gl(new Float32Array(2),new Float32Array(2),1,kb),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?rs.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Uu),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new wu(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?rs.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Io=class{constructor(e,t,i,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Zp=new Te,Tl=class{constructor(e,t,i=0,s=1/0){this.ray=new Rs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(e,t=!0,i=[]){return bu(e,this,i,t),i.sort(Kp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bu(e[s],this,i,t);return i.sort(Kp),i}};function Kp(n,e){return n.distance-e.distance}function bu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)bu(r[o],e,t,!0)}}var Al=class extends Tn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new nt;s.setAttribute("position",new Qt(t,3)),s.setAttribute("color",new Qt(i,3));let r=new ln({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){let s=new he,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ai}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ai);function zu(n,e){if(e===hm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Lo||e===Cl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Lo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var kl=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $u(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);o=os.resolveURL(c,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tm){try{o[rt.KHR_BINARY_GLTF]=new hd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new Yu;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ud(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new dd;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new fd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Db(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new he(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],cn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ls(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ml(h),c.distance=u;break;case"spot":c=new xl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Yu=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,i){let s=[];e.color=new he(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new he().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new he().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},od=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ad=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ld=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},cd=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let y of u){let m=new Te,p=new T,g=new ue,M=new T(1,1,1),_=new cl(y.geometry,y.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,m.compose(p,g,M));for(let v in l)if(v==="_COLOR_0"){let I=l[v];_.instanceColor=new Is(I.array,I.itemSize,I.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&y.geometry.setAttribute(v,l[v]);ft.prototype.copy.call(_,y),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Tm="glTF",ko=12,wm={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ko,r=new DataView(e,ko),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===wm.JSON){let c=new Uint8Array(e,ko+o,a);this.content=i.decode(c)}else if(l===wm.BIN){let c=ko+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=md[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=md[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Dr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let y in f.attributes){let m=f.attributes[y],p=l[y];p!==void 0&&(m.normalized=p)}u(f)},a,c,cn,d)})})}},dd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Dl=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,y=e*c,m=y-c,p=-2*f+3*d,g=f-d,M=1-p,_=g-d+u;for(let v=0;v!==a;v++){let I=o[m+v+a],S=o[m+v+l]*h,R=o[y+v+a],P=o[y+v]*h;r[v]=M*I+_*S+p*R+g*P}return r}},Nb=new ue,pd=class extends Dl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Nb.fromArray(r).normalize().toArray(r),r}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:on,9729:yn,9984:Tu,9985:mo,9986:dr,9987:Ln},Sm={33071:Ti,33648:Ts,10497:Es},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ub={CUBICSPLINE:void 0,LINEAR:Tr,STEP:Er},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ob(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Lr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),n.DefaultMaterial}function ks(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Di(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Bb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hb(n){let e,t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xu(t.attributes):e=n.indices+":"+Xu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Xu(n.targets[i]);return e}function Xu(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function gd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zb=new Te,yd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Db,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new vl(this.options.manager):this.textureLoader=new bl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return ks(r,a,s),Di(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Gu[s.type],a=Dr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new De(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Gu[s.type],c=Dr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,y=s.normalized===!0,m,p;if(f&&f!==u){let g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=t.cache.get(M);_||(m=new c(a,g*f,s.count*f/h),_=new Qi(m,f/h),t.cache.add(M,_)),p=new es(_,l,d%f/h,y)}else a===null?m=new c(s.count*l):m=new c(a,d,s.count*l),p=new De(m,l,y);if(s.sparse!==void 0){let g=Gu.SCALAR,M=Dr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,I=new M(o[1],_,s.sparse.count*g),S=new c(o[2],v,s.sparse.count*l);a!==null&&(p=new De(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,P=I.length;R<P;R++){let b=I[R];if(p.setX(b,S[R*l]),l>=2&&p.setY(b,S[R*l+1]),l>=3&&p.setZ(b,S[R*l+2]),l>=4&&p.setW(b,S[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=y}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=bm[d.magFilter]||yn,h.minFilter=bm[d.minFilter]||Ln,h.wrapS=Sm[d.wrapS]||Es,h.wrapT=Sm[d.wrapT]||Es,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==yn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let y=d;t.isImageBitmapLoader===!0&&(y=function(m){let p=new $t(m);p.needsUpdate=!0,d(p)}),t.load(os.resolveURL(u,r.path),y,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Di(u,o),u.userData.mimeType=o.mimeType||Vb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Eo,an.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ln,an.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Lr}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=s[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],cn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rn);let h=r.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let u=r.emissiveFactor;a.emissive=new he().setRGB(u[0],u[1],u[2],cn)}return r.emissiveTexture!==void 0&&o!==zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&ks(s,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Em(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Hb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Em(new nt,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Ob(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,y=h.length;f<y;f++){let m=h[f],p=o[f],g,M=c[f];if(p.mode===Un.TRIANGLES||p.mode===Un.TRIANGLE_STRIP||p.mode===Un.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new Pr(m,M):new Tt(m,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Un.TRIANGLE_STRIP?g.geometry=zu(g.geometry,Cl):p.mode===Un.TRIANGLE_FAN&&(g.geometry=zu(g.geometry,Lo));else if(p.mode===Un.LINES)g=new Tn(m,M);else if(p.mode===Un.LINE_STRIP)g=new ts(m,M);else if(p.mode===Un.LINE_LOOP)g=new dl(m,M);else if(p.mode===Un.POINTS)g=new fl(m,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Bb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Di(g,r),p.extensions&&ks(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,y=u.length;f<y;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ks(s,u[0],r),u[0];let d=new Dt;r.extensions&&ks(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,y=u.length;f<y;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ht(Ye.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Cr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Di(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Te;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oi(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],y=s.samplers[f.sampler],m=f.target,p=m.node,g=s.parameters!==void 0?s.parameters[y.input]:y.input,M=s.parameters!==void 0?s.parameters[y.output]:y.output;m.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(y),h.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],y=u[2],m=u[3],p=u[4],g=[];for(let M=0,_=d.length;M<_;M++){let v=d[M],I=f[M],S=y[M],R=m[M],P=p[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let b=i._createAnimationTracks(v,I,S,R,P);if(b)for(let x=0;x<b.length;x++)g.push(b[x])}return new rs(r,void 0,g)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zb)});for(let f=0,y=u.length;f<y;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new So:c.length>1?h=new Dt:c.length===1?h=c[0]:h=new ft,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&ks(i,h,r),r.matrix!==void 0){let u=new Te;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Dt;i.name&&(r.name=s.createUniqueName(i.name)),Di(r,i),i.extensions&&ks(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof an||d instanceof $t)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(as[r.path]){case as.weights:c=Li;break;case as.rotation:c=Zn;break;case as.position:case as.scale:c=Kn;break;default:switch(i.itemSize){case 1:c=Li;break;case 2:case 3:default:c=Kn;break}break}let h=s.interpolation!==void 0?Ub[s.interpolation]:Tr,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let y=new c(l[d]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=gd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Zn?pd:Dl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gb(n,e,t){let i=e.attributes,s=new pn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){let h=gd(Dr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new T,l=new T;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,y=d.max;if(f!==void 0&&y!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(y[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(y[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(y[2]))),d.normalized){let m=gd(Dr[d.componentType]);l.multiplyScalar(m)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new En;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Em(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=md[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ct.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Di(n,e),Gb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Fb(n,e.targets,t):n})}var Nl=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),pt=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Am=class extends ft{constructor(n){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${n}`,this.expressionName=n,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(n){this._binds.push(n)}deleteBind(n){let e=this._binds.indexOf(n);e>=0&&this._binds.splice(e,1)}applyWeight(n){var e;let t=this.outputWeight;t*=(e=n?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(n=>n.clearAppliedWeight())}};function fg(n,e,t){var i,s;let r=n.parser.json,o=(i=r.nodes)==null?void 0:i[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function Rm(n,e){return pt(this,null,function*(){let t=yield n.parser.getDependency("node",e);return fg(n,e,t)})}function Cm(n){return pt(this,null,function*(){let e=yield n.parser.getDependencies("node"),t=new Map;return e.forEach((i,s)=>{let r=fg(n,s,i);r!=null&&t.set(s,r)}),t})}var Dd={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function pg(n){return Math.max(Math.min(n,1),0)}var Im=class mg{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Dd));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)&&(e[i]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Dd));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)||(e[i]=s)}),e}copy(e){return this._expressions.concat().forEach(i=>{this.unregisterExpression(i)}),e._expressions.forEach(i=>{this.registerExpression(i)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new mg().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let i=this.getExpression(e);return(t=i?.weight)!=null?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=pg(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,i-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},Do={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Wb={_Color:Do.Color,_EmissionColor:Do.EmissionColor,_ShadeColor:Do.ShadeColor,_RimColor:Do.RimColor,_OutlineColor:Do.OutlineColor},Xb=new he,gg=class yg{constructor({material:e,type:t,targetValue:i,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(Xb.copy(r).multiplyScalar(e))}if(i!=null){let{propertyName:s,deltaValue:r}=i;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:s}=e,r=this.material[i];r?.copy(s)}if(t!=null){let{propertyName:i,initialValue:s}=t;this.material[i]!=null&&(this.material[i]=s)}}_initColorBindState(){var e,t,i;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new he(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,i;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(yg._propertyNameMapMap).find(([i])=>this.material[i]===!0))==null?void 0:e[1])!=null?t:null}};gg._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var Pm=gg,Wl=class{constructor({primitives:n,index:e,weight:t}){this.primitives=n,this.index=e,this.weight=t}applyWeight(n){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*n)})}clearAppliedWeight(){this.primitives.forEach(n=>{var e;((e=n.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(n.morphTargetInfluences[this.index]=0)})}},Lm=new We,vg=class _g{constructor({material:e,scale:t,offset:i}){var s,r;this.material=e,this.scale=t,this.offset=i;let o=(s=Object.entries(_g._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=i.clone().sub(h),f=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(Lm.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(Lm.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};vg._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var km=vg,qb=new Set(["1.0","1.0-beta"]),xg=class Mg{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return pt(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return pt(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let i=yield this._v0Import(e);return i||null})}_v1Import(e){return pt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!qb.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(Dd)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,f)});let u=new Im;return yield Promise.all(Array.from(h.entries()).map(d=>pt(this,[d],function*([f,y]){var m,p,g,M,_,v,I;let S=new Am(f);if(e.scene.add(S),S.isBinary=(m=y.isBinary)!=null?m:!1,S.overrideBlink=(p=y.overrideBlink)!=null?p:"none",S.overrideLookAt=(g=y.overrideLookAt)!=null?g:"none",S.overrideMouth=(M=y.overrideMouth)!=null?M:"none",(_=y.morphTargetBinds)==null||_.forEach(R=>pt(this,null,function*(){var P;if(R.node===void 0||R.index===void 0)return;let b=yield Rm(e,R.node),x=R.index;if(!b.every(L=>Array.isArray(L.morphTargetInfluences)&&x<L.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${y.name} attempts to index morph #${x} but not found.`);return}S.addBind(new Wl({primitives:b,index:x,weight:(P=R.weight)!=null?P:1}))})),y.materialColorBinds||y.textureTransformBinds){let R=[];e.scene.traverse(P=>{let b=P.material;b&&(Array.isArray(b)?R.push(...b):R.push(b))}),(v=y.materialColorBinds)==null||v.forEach(P=>pt(this,null,function*(){R.filter(x=>{var L;let k=(L=this.parser.associations.get(x))==null?void 0:L.materials;return P.material===k}).forEach(x=>{S.addBind(new Pm({material:x,type:P.type,targetValue:new he().fromArray(P.targetValue),targetAlpha:P.targetValue[3]}))})})),(I=y.textureTransformBinds)==null||I.forEach(P=>pt(this,null,function*(){R.filter(x=>{var L;let k=(L=this.parser.associations.get(x))==null?void 0:L.materials;return P.material===k}).forEach(x=>{var L,k;S.addBind(new km({material:x,offset:new We().fromArray((L=P.offset)!=null?L:[0,0]),scale:new We().fromArray((k=P.scale)!=null?k:[1,1])}))})}))}u.registerExpression(S)}))),u})}_v0Import(e){return pt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new Im,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>pt(this,null,function*(){var h;let u=c.presetName,d=u!=null&&Mg.v0v1PresetNameMap[u]||null,f=d??c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${u} has duplicated entries. Ignoring the expression`);return}l.add(f);let y=new Am(f);e.scene.add(y),y.isBinary=(h=c.isBinary)!=null?h:!1,c.binds&&c.binds.forEach(p=>pt(this,null,function*(){var g;if(p.mesh===void 0||p.index===void 0)return;let M=[];if((g=i.nodes)==null||g.forEach((v,I)=>{v.mesh===p.mesh&&M.push(I)}),M.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${p.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let _=p.index;yield Promise.all(M.map(v=>pt(this,null,function*(){var I;let S=yield Rm(e,v);if(!S.every(R=>Array.isArray(R.morphTargetInfluences)&&_<R.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${_}th morph but not found.`);return}y.addBind(new Wl({primitives:S,index:_,weight:.01*((I=p.weight)!=null?I:100)}))})))}));let m=c.materialValues;m&&m.length!==0&&m.forEach(p=>{if(p.materialName===void 0||p.propertyName===void 0||p.targetValue===void 0)return;let g=[];e.scene.traverse(_=>{if(_.material){let v=_.material;Array.isArray(v)?g.push(...v.filter(I=>(I.name===p.materialName||I.name===p.materialName+" (Outline)")&&g.indexOf(I)===-1)):v.name===p.materialName&&g.indexOf(v)===-1&&g.push(v)}});let M=p.propertyName;g.forEach(_=>{if(M==="_MainTex_ST"){let I=new We(p.targetValue[0],p.targetValue[1]),S=new We(p.targetValue[2],p.targetValue[3]);S.y=1-S.y-I.y,y.addBind(new km({material:_,scale:I,offset:S}));return}let v=Wb[M];if(v){y.addBind(new Pm({material:_,type:v,targetValue:new he().fromArray(p.targetValue),targetAlpha:p.targetValue[3]}));return}console.warn(M+" is not supported")})}),o.registerExpression(y)}))),o})}};xg.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Yb=xg;var Hd=class Fr{constructor(e,t){this._firstPersonOnlyLayer=Fr.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Fr.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Fr(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Fr.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Fr.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(s=>{i.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=i[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],f=i[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let y=t[c],m=i[c];y[0]>0&&s.includes(m[0])||y[1]>0&&s.includes(m[1])||y[2]>0&&s.includes(m[2])||y[3]>0&&s.includes(m[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let i=new Pr(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let s=i.geometry,r=s.getAttribute("skinIndex"),o=r instanceof Io?[]:r.array,a=[];for(let m=0;m<o.length;m+=4)a.push([o[m],o[m+1],o[m+2],o[m+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof Io?[]:l.array,h=[];for(let m=0;m<c.length;m+=4)h.push([c[m],c[m+1],c[m+2],c[m+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),f=this._excludeTriangles(d,h,a,t),y=[];for(let m=0;m<f;m++)y[m]=d[m];return s.setIndex(y),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new oi(e.skeleton.bones,e.skeleton.boneInverses),new Te),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&i.push(o)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,i);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new Dt;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let s=i;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};Hd.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;Hd.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var Dm=Hd,jb=new Set(["1.0","1.0-beta"]),$b=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(n){this.parser=n}afterRoot(n){return pt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");n.userData.vrmFirstPerson=yield this._import(n,e)}})}_import(n,e){return pt(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(n,e);if(t)return t;let i=yield this._v0Import(n,e);return i||null})}_v1Import(n,e){return pt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!jb.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],h=yield Cm(n);return Array.from(h.entries()).forEach(([u,d])=>{var f,y;let m=(f=l?.meshAnnotations)==null?void 0:f.find(p=>p.node===u);c.push({meshes:d,type:(y=m?.type)!=null?y:"auto"})}),new Dm(e,c)})}_v0Import(n,e){return pt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield Cm(n);return Array.from(a.entries()).forEach(([l,c])=>{let h=i.nodes[l],u=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===h.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(u?.firstPersonFlag)})}),new Dm(e,o)})}_convertV0FlagToV1Type(n){return n==="FirstPersonOnly"?"firstPersonOnly":n==="ThirdPersonOnly"?"thirdPersonOnly":n==="Both"?"both":"auto"}};var Nm=new T,Um=new T,Zb=new ue,Om=class extends Dt{constructor(n){super(),this.vrmHumanoid=n,this._boneAxesMap=new Map,Object.values(n.humanBones).forEach(e=>{let t=new Al(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(n=>{n.geometry.dispose(),n.material.dispose()})}updateMatrixWorld(n){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(Nm,Zb,Um);let i=Nm.set(.1,.1,.1).divide(Um);t.matrix.copy(e.node.matrixWorld).scale(i)}),super.updateMatrixWorld(n)}},vd=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"];var Kb={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};function wg(n){return n.invert?n.invert():n.inverse(),n}var Ds=new T,Ns=new ue,Nd=class{constructor(n){this.humanBones=n,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);i&&(Ds.copy(i.position),Ns.copy(i.quaternion),n[t]={position:Ds.toArray(),rotation:Ns.toArray()})}),n}getPose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);if(!i)return;Ds.set(0,0,0),Ns.identity();let s=this.restPose[t];s?.position&&Ds.fromArray(s.position).negate(),s?.rotation&&wg(Ns.fromArray(s.rotation)),Ds.add(i.position),Ns.premultiply(i.quaternion),n[t]={position:Ds.toArray(),rotation:Ns.toArray()}}),n}setPose(n){Object.entries(n).forEach(([e,t])=>{let i=e,s=this.getBoneNode(i);if(!s)return;let r=this.restPose[i];r&&(t?.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Ds.fromArray(r.position))),t?.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Ns.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([n,e])=>{let t=this.getBoneNode(n);t&&(e?.position&&t.position.fromArray(e.position),e?.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(n){var e;return(e=this.humanBones[n])!=null?e:void 0}getBoneNode(n){var e,t;return(t=(e=this.humanBones[n])==null?void 0:e.node)!=null?t:null}},_d=new T,Jb=new ue,Qb=new T,Fm=class bg extends Nd{static _setupTransforms(e){let t=new ft;t.name="VRMHumanoidRig";let i={},s={},r={},o={};vd.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=new T,d=new ue;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(u,d,_d),i[l]=u,s[l]=d,r[l]=h.quaternion.clone();let f=new ue;(c=h.parent)==null||c.matrixWorld.decompose(_d,f,_d),o[l]=f}});let a={};return vd.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=i[l],d=l,f;for(;f==null&&(d=Kb[d],d!=null);)f=i[d];let y=new ft;y.name="Normalized_"+h.name,(d?(c=a[d])==null?void 0:c.node:t).add(y),y.position.copy(u),f&&y.position.sub(f),a[l]={node:y}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:i,parentWorldRotations:s,boneRotations:r}=bg._setupTransforms(e);super(t),this.original=e,this.root=i,this._parentWorldRotations=s,this._boneRotations=r}update(){vd.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let i=this.getBoneNode(e),s=this._parentWorldRotations[e],r=Jb.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(i.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=i.getWorldPosition(Qb);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},Bm=class Sg{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var i;this.autoUpdateHumanBones=(i=t?.autoUpdateHumanBones)!=null?i:!0,this._rawHumanBones=new Nd(e),this._normalizedHumanBones=new Fm(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new Nd(e.humanBones),this._normalizedHumanBones=new Fm(this._rawHumanBones),this}clone(){return new Sg(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},eS={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},tS=new Set(["1.0","1.0-beta"]),Hm={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},nS=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(n){return pt(this,null,function*(){n.userData.vrmHumanoid=yield this._import(n)})}_import(n){return pt(this,null,function*(){let e=yield this._v1Import(n);if(e)return e;let t=yield this._v0Import(n);return t||null})}_v1Import(n){return pt(this,null,function*(){var e,t;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=i.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!tS.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(u=>pt(this,[u],function*([d,f]){let y=d,m=f.node;if(l){let g=Hm[y];g!=null&&(y=g)}let p=yield this.parser.getDependency("node",m);if(p==null){console.warn(`A glTF node bound to the humanoid bone ${y} (index = ${m}) does not exist`);return}c[y]={node:p}}))));let h=new Bm(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let u=new Om(h);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(n){return pt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>pt(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let u=Hm[l],d=u??l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:h}}))));let o=new Bm(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new Om(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(n){let e=Object.values(eS).filter(t=>n[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return n}},Vm=class extends nt{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new De(new Float32Array(65*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(3*63),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,n=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let n=0;n<64;n++){let e=n/63*this._currentTheta;this._attrPos.setXYZ(n+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<63;n++)this._attrIndex.setXYZ(n*3,0,n+1,n+2);this._attrIndex.needsUpdate=!0}},iS=class extends nt{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new T,this._currentTail=new T,this._attrPos=new De(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Ul=new ue,zm=new ue,No=new T,Gm=new T,Wm=Math.sqrt(2)/2,sS=new ue(0,0,-Wm,Wm),rS=new T(0,1,0),oS=class extends Dt{constructor(n){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=n;{let e=new Vm;e.radius=.5;let t=new zt({color:65280,transparent:!0,opacity:.5,side:rn,depthTest:!1,depthWrite:!1});this._meshPitch=new Tt(e,t),this.add(this._meshPitch)}{let e=new Vm;e.radius=.5;let t=new zt({color:16711680,transparent:!0,opacity:.5,side:rn,depthTest:!1,depthWrite:!1});this._meshYaw=new Tt(e,t),this.add(this._meshYaw)}{let e=new iS;e.radius=.1;let t=new ln({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Tn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(n){let e=Ye.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=Ye.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(No),this.vrmLookAt.getLookAtWorldQuaternion(Ul),Ul.multiply(this.vrmLookAt.getFaceFrontQuaternion(zm)),this._meshYaw.position.copy(No),this._meshYaw.quaternion.copy(Ul),this._meshPitch.position.copy(No),this._meshPitch.quaternion.copy(Ul),this._meshPitch.quaternion.multiply(zm.setFromAxisAngle(rS,e)),this._meshPitch.quaternion.multiply(sS);let{target:i,autoUpdate:s}=this.vrmLookAt;i!=null&&s&&(i.getWorldPosition(Gm).sub(No),this._lineTarget.geometry.tail.copy(Gm),this._lineTarget.geometry.update(),this._lineTarget.position.copy(No)),super.updateMatrixWorld(n)}},aS=new T,lS=new T;function Ud(n,e){return n.matrixWorld.decompose(aS,e,lS),e}function Hl(n){return[Math.atan2(-n.z,n.x),Math.atan2(n.y,Math.sqrt(n.x*n.x+n.z*n.z))]}function Xm(n){let e=Math.round(n/2/Math.PI);return n-2*Math.PI*e}var qm=new T(0,0,1),cS=new T,hS=new T,uS=new T,dS=new ue,xd=new ue,Ym=new ue,fS=new ue,Md=new en,Eg=class Tg{constructor(e,t){this.offsetFromHeadBone=new T,this.autoUpdate=!0,this.faceFront=new T(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new ue)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new en)}getEuler(e){return e.set(Ye.DEG2RAD*this._pitch,Ye.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Tg(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return Ud(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(qm)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=Hl(this.faceFront);return Md.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(Md).premultiply(fS.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(xd),this.getFaceFrontQuaternion(Ym),e.copy(qm).applyQuaternion(xd).applyQuaternion(Ym).applyEuler(this.getEuler(Md))}lookAt(e){let t=dS.copy(this._restHeadWorldQuaternion).multiply(wg(this.getLookAtWorldQuaternion(xd))),i=this.getLookAtWorldPosition(hS),s=uS.copy(e).sub(i).applyQuaternion(t).normalize(),[r,o]=Hl(this.faceFront),[a,l]=Hl(s),c=Xm(a-r),h=Xm(o-l);this._yaw=Ye.RAD2DEG*c,this._pitch=Ye.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(cS)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Eg.EULER_ORDER="YXZ";var pS=Eg,mS=new T(0,0,1),li=new ue,Nr=new ue,On=new en(0,0,0,"YXZ"),Vl=class{constructor(n,e,t,i,s){this.humanoid=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s,this.faceFront=new T(0,0,1),this._restQuatLeftEye=new ue,this._restQuatRightEye=new ue,this._restLeftEyeParentWorldQuat=new ue,this._restRightEyeParentWorldQuat=new ue;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),Ud(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),Ud(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(n,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?On.x=-Ye.DEG2RAD*this.rangeMapVerticalDown.map(-e):On.x=Ye.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?On.y=-Ye.DEG2RAD*this.rangeMapHorizontalInner.map(-n):On.y=Ye.DEG2RAD*this.rangeMapHorizontalOuter.map(n),li.setFromEuler(On),this._getWorldFaceFrontQuat(Nr),s.quaternion.copy(Nr).multiply(li).multiply(Nr.invert()),li.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(li).premultiply(li.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?On.x=-Ye.DEG2RAD*this.rangeMapVerticalDown.map(-e):On.x=Ye.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?On.y=-Ye.DEG2RAD*this.rangeMapHorizontalOuter.map(-n):On.y=Ye.DEG2RAD*this.rangeMapHorizontalInner.map(n),li.setFromEuler(On),this._getWorldFaceFrontQuat(Nr),r.quaternion.copy(Nr).multiply(li).multiply(Nr.invert()),li.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(r.quaternion).multiply(li).premultiply(li.invert()).multiply(this._restQuatRightEye))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ye.RAD2DEG*n.y,t=Ye.RAD2DEG*n.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(n){if(this.faceFront.distanceToSquared(mS)<.01)return n.identity();let[e,t]=Hl(this.faceFront);return On.set(0,.5*Math.PI+e,t,"YZX"),n.setFromEuler(On)}};Vl.type="bone";var Od=class{constructor(n,e,t,i,s){this.expressions=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s}applyYawPitch(n,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),n<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-n))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(n)))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ye.RAD2DEG*n.y,t=Ye.RAD2DEG*n.x;this.applyYawPitch(e,t)}};Od.type="expression";var jm=class{constructor(n,e){this.inputMaxValue=n,this.outputScale=e}map(n){return this.outputScale*pg(n/this.inputMaxValue)}},gS=new Set(["1.0","1.0-beta"]),Ol=.01,yS=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot}afterRoot(n){return pt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=n.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");n.userData.vrmLookAt=yield this._import(n,e,t)}})}_import(n,e,t){return pt(this,null,function*(){if(e==null||t==null)return null;let i=yield this._v1Import(n,e,t);if(i)return i;let s=yield this._v0Import(n,e,t);return s||null})}_v1Import(n,e,t){return pt(this,null,function*(){var i,s,r;let o=this.parser.json;if(!(((i=o.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!gS.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=l.lookAt;if(!h)return null;let u=h.type==="expression"?1:10,d=this._v1ImportRangeMap(h.rangeMapHorizontalInner,u),f=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,u),y=this._v1ImportRangeMap(h.rangeMapVerticalDown,u),m=this._v1ImportRangeMap(h.rangeMapVerticalUp,u),p;h.type==="expression"?p=new Od(t,d,f,y,m):p=new Vl(e,d,f,y,m);let g=this._importLookAt(e,p);return g.offsetFromHeadBone.fromArray((r=h.offsetFromHeadBone)!=null?r:[0,.06,0]),g})}_v1ImportRangeMap(n,e){var t,i;let s=(t=n?.inputMaxValue)!=null?t:90,r=(i=n?.outputScale)!=null?i:e;return s<Ol&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=Ol),new jm(s,r)}_v0Import(n,e,t){return pt(this,null,function*(){var i,s,r,o;let l=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,u=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),y=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),m;c.lookAtTypeName==="BlendShape"?m=new Od(t,u,d,f,y):m=new Vl(e,u,d,f,y);let p=this._importLookAt(e,m);return c.firstPersonBoneOffset?p.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):p.offsetFromHeadBone.set(0,.06,0),p.faceFront.set(0,0,-1),m instanceof Vl&&m.faceFront.set(0,0,-1),p})}_v0ImportDegreeMap(n,e){var t,i;let s=n?.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=n?.xRange)!=null?t:90,o=(i=n?.yRange)!=null?i:e;return r<Ol&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=Ol),new jm(r,o)}_importLookAt(n,e){let t=new pS(n,e);if(this.helperRoot){let i=new oS(t);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return t}};function vS(n,e){return typeof n!="string"||n===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(n)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(n)||/^data:.*,.*$/i.test(n)||/^blob:.*$/i.test(n)?n:e+n)}var _S=new Set(["1.0","1.0-beta"]),xS=class{get name(){return"VRMMetaLoaderPlugin"}constructor(n,e){var t,i,s;this.parser=n,this.needThumbnailImage=(t=e?.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(i=e?.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e?.acceptV0Meta)!=null?s:!0}afterRoot(n){return pt(this,null,function*(){n.userData.vrmMeta=yield this._import(n)})}_import(n){return pt(this,null,function*(){let e=yield this._v1Import(n);if(e!=null)return e;let t=yield this._v0Import(n);return t??null})}_v1Import(n){return pt(this,null,function*(){var e,t,i;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!_S.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let u;return this.needThumbnailImage&&l.thumbnailImage!=null&&(u=(i=yield this._extractGLTFImage(l.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:u,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(n){return pt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r??void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(n){return pt(this,null,function*(){var e;let i=(e=this.parser.json.images)==null?void 0:e[n];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image doesn't exist`),null;let s=i.uri;if(i.bufferView!=null){let o=yield this.parser.getDependency("bufferView",i.bufferView),a=new Blob([o],{type:i.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new Ro().loadAsync(vS(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},MS=class{constructor(n){this.scene=n.scene,this.meta=n.meta,this.humanoid=n.humanoid,this.expressionManager=n.expressionManager,this.firstPerson=n.firstPerson,this.lookAt=n.lookAt}update(n){this.humanoid.update(),this.lookAt&&this.lookAt.update(n),this.expressionManager&&this.expressionManager.update()}};var wS=class extends MS{constructor(n){super(n),this.materials=n.materials,this.springBoneManager=n.springBoneManager,this.nodeConstraintManager=n.nodeConstraintManager}update(n){super.update(n),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(n),this.materials&&this.materials.forEach(e=>{e.update&&e.update(n)})}},bS=Object.defineProperty,$m=Object.getOwnPropertySymbols,SS=Object.prototype.hasOwnProperty,ES=Object.prototype.propertyIsEnumerable,Zm=(n,e,t)=>e in n?bS(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Km=(n,e)=>{for(var t in e||(e={}))SS.call(e,t)&&Zm(n,t,e[t]);if($m)for(var t of $m(e))ES.call(e,t)&&Zm(n,t,e[t]);return n},Fs=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),TS={"":3e3,srgb:3001};function AS(n,e){parseInt(ai,10)>=152?n.colorSpace=e:n.encoding=TS[e]}var RS=class{get pending(){return Promise.all(this._pendings)}constructor(n,e){this._parser=n,this._materialParams=e,this._pendings=[]}assignPrimitive(n,e){e!=null&&(this._materialParams[n]=e)}assignColor(n,e,t){if(e!=null){let i=new he().fromArray(e);t&&i.convertSRGBToLinear(),this._materialParams[n]=i}}assignTexture(n,e,t){return Fs(this,null,function*(){let i=Fs(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,n,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&AS(s,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(n,e,t){return Fs(this,null,function*(){return this.assignTexture(n,e!=null?{index:e}:void 0,t)})}},CS=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,IS=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

      vec3 q0 = dFdx( eye_pos.xyz );
      vec3 q1 = dFdy( eye_pos.xyz );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = surf_norm;

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

      return mat3( T * scale, B * scale, N );

    }

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

  #ifdef FLAT_SHADED

    vec3 fdx = dFdx( vViewPosition );
    vec3 fdy = dFdy( vViewPosition );
    vec3 normal = normalize( cross( fdx, fdy ) );

  #else

    vec3 normal = normalize( vNormal );

    #ifdef DOUBLE_SIDED

      normal *= faceDirection;

    #endif

  #endif

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn[0] *= faceDirection;
      tbn[1] *= faceDirection;

    #endif

  #endif

  #ifdef USE_CLEARCOAT_NORMALMAP

    #ifdef USE_TANGENT

      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn2[0] *= faceDirection;
      tbn2[1] *= faceDirection;

    #endif

  #endif

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

    DirectionalLight directionalLight;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow directionalLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

      directionalLight = directionalLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,PS={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},Jm={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},LS={3e3:"",3001:"srgb"};function wd(n){return parseInt(ai,10)>=152?n.colorSpace:LS[n.encoding]}var kS=class extends Dn{constructor(n={}){var e;super({vertexShader:CS,fragmentShader:IS}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=Il,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=PS.None,this._outlineWidthMode=Jm.None,this._isOutline=!1,n.transparentWithZWrite&&(n.depthWrite=!0),delete n.transparentWithZWrite,n.fog=!0,n.lights=!0,n.clipping=!0,this.uniforms=Fu.merge([le.common,le.normalmap,le.emissivemap,le.fog,le.lights,{litFactor:{value:new he(1,1,1)},mapUvTransform:{value:new Ue},colorAlpha:{value:1},normalMapUvTransform:{value:new Ue},shadeColorFactor:{value:new he(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Ue},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Ue},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new he(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Ue},parametricRimColorFactor:{value:new he(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Ue},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new he(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Ue},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Ue},outlineWidthFactor:{value:0},outlineColorFactor:{value:new he(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Ue},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=n.uniforms)!=null?e:{}]),this.setValues(n),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${wd(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${wd(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${wd(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt(ai,10),s=Object.entries(Km(Km({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(n){this.uniforms.litFactor.value=n}get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}get normalMap(){return this.uniforms.normalMap.value}set normalMap(n){this.uniforms.normalMap.value=n}get normalScale(){return this.uniforms.normalScale.value}set normalScale(n){this.uniforms.normalScale.value=n}get emissive(){return this.uniforms.emissive.value}set emissive(n){this.uniforms.emissive.value=n}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(n){this.uniforms.emissiveIntensity.value=n}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(n){this.uniforms.emissiveMap.value=n}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(n){this.uniforms.shadeColorFactor.value=n}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(n){this.uniforms.shadeMultiplyTexture.value=n}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(n){this.uniforms.shadingShiftFactor.value=n}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(n){this.uniforms.shadingShiftTexture.value=n}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(n){this.uniforms.shadingShiftTextureScale.value=n}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(n){this.uniforms.shadingToonyFactor.value=n}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(n){this.uniforms.giEqualizationFactor.value=n}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(n){this.uniforms.matcapFactor.value=n}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(n){this.uniforms.matcapTexture.value=n}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(n){this.uniforms.parametricRimColorFactor.value=n}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(n){this.uniforms.rimMultiplyTexture.value=n}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(n){this.uniforms.rimLightingMixFactor.value=n}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(n){this.uniforms.parametricRimFresnelPowerFactor.value=n}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(n){this.uniforms.parametricRimLiftFactor.value=n}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(n){this.uniforms.outlineWidthMultiplyTexture.value=n}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(n){this.uniforms.outlineWidthFactor.value=n}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(n){this.uniforms.outlineColorFactor.value=n}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(n){this.uniforms.outlineLightingMixFactor.value=n}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(n){this.uniforms.uvAnimationMaskTexture.value=n}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(n){this.uniforms.uvAnimationScrollXOffset.value=n}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(n){this.uniforms.uvAnimationScrollYOffset.value=n}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(n){this.uniforms.uvAnimationRotationPhase.value=n}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(n){this._ignoreVertexColor=n,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(n){this._v0CompatShade=n,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(n){this._debugMode=n,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(n){this._outlineWidthMode=n,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(n){this._isOutline=n,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(n){this._uploadUniformsWorkaround(),this._updateUVAnimation(n)}copy(n){return super.copy(n),this.map=n.map,this.normalMap=n.normalMap,this.emissiveMap=n.emissiveMap,this.shadeMultiplyTexture=n.shadeMultiplyTexture,this.shadingShiftTexture=n.shadingShiftTexture,this.matcapTexture=n.matcapTexture,this.rimMultiplyTexture=n.rimMultiplyTexture,this.outlineWidthMultiplyTexture=n.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=n.uvAnimationMaskTexture,this.normalMapType=n.normalMapType,this.uvAnimationScrollXSpeedFactor=n.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=n.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=n.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=n.ignoreVertexColor,this.v0CompatShade=n.v0CompatShade,this.debugMode=n.debugMode,this.outlineWidthMode=n.outlineWidthMode,this.isOutline=n.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(n){this.uniforms.uvAnimationScrollXOffset.value+=n*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=n*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=n*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let n=parseInt(ai,10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:n,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===Jm.ScreenCoordinates}}_updateTextureMatrix(n,e){n.value&&(n.value.matrixAutoUpdate&&n.value.updateMatrix(),e.value.copy(n.value.matrix))}},DS=new Set(["1.0","1.0-beta"]),Ag=class zl{get name(){return zl.EXTENSION_NAME}constructor(e,t={}){var i,s,r,o;this.parser=e,this.materialType=(i=t.materialType)!=null?i:kS,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Fs(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Fs(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){return Fs(this,null,function*(){var t;let i=this.parser,r=(t=i.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield i.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let h=l.children[c],u=o[c].material;u!=null&&this._setupPrimitive(h,u)}}return a})}_removeUnlitExtensionIfMToonExists(){let i=this.parser.json.materials;i?.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[zl.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!DS.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${zl.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Fs(this,null,function*(){var i;delete t.metalness,delete t.roughness;let s=new RS(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)==null?void 0:i.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let s=this._parseRenderOrder(i);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof an)||!this._shouldGenerateOutline(t))return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=Vt,e.material.push(i);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(s=>i.add(s)):i.add(t);for(let s of i)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};Ag.EXTENSION_NAME="VRMC_materials_mtoon";var NS=Ag,US=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Rg=class Fd{get name(){return Fd.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return US(this,null,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=i.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[Fd.EXTENSION_NAME];if(a!=null)return a}};Rg.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var OS=Rg,FS=Object.defineProperty,BS=Object.defineProperties,HS=Object.getOwnPropertyDescriptors,Qm=Object.getOwnPropertySymbols,VS=Object.prototype.hasOwnProperty,zS=Object.prototype.propertyIsEnumerable,eg=(n,e,t)=>e in n?FS(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,ci=(n,e)=>{for(var t in e||(e={}))VS.call(e,t)&&eg(n,t,e[t]);if(Qm)for(var t of Qm(e))zS.call(e,t)&&eg(n,t,e[t]);return n},tg=(n,e)=>BS(n,HS(e)),GS=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())});function Ur(n){return Math.pow(n,2.2)}var WS=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(n){var e;this.parser=n,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return GS(this,null,function*(){var n;let e=this.parser.json,t=(n=e.extensions)==null?void 0:n.VRM,i=t?.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(n,e){var t,i,s,r,o,a,l,c,h,u,d,f,y,m,p,g,M,_,v,I,S,R,P,b,x,L,k,F,W,X,B,j,G,te,ie,xe,Ve,je,Y,ne,Me,pe,Fe,Ge,Qe,At,at,Lt,O,un,it,st,Oe,bt,Ne;let C=(i=(t=n.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?i:!1,H=((s=n.floatProperties)==null?void 0:s._ZWrite)===1&&C,K=this._v0ParseRenderQueue(n),Q=(o=(r=n.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,$=C?"BLEND":Q?"MASK":"OPAQUE",Ae=Q?(l=(a=n.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,we=((h=(c=n.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,Ke=this._portTextureTransform(n),se=((d=(u=n.vectorProperties)==null?void 0:u._Color)!=null?d:[1,1,1,1]).map((U,re)=>re===3?U:Ur(U)),be=(f=n.textureProperties)==null?void 0:f._MainTex,Be=be!=null?{index:be,extensions:ci({},Ke)}:void 0,ze=(m=(y=n.floatProperties)==null?void 0:y._BumpScale)!=null?m:1,Se=(p=n.textureProperties)==null?void 0:p._BumpMap,lt=Se!=null?{index:Se,scale:ze,extensions:ci({},Ke)}:void 0,$e=((M=(g=n.vectorProperties)==null?void 0:g._EmissionColor)!=null?M:[0,0,0,1]).map(Ur),xt=(_=n.textureProperties)==null?void 0:_._EmissionMap,D=xt!=null?{index:xt,extensions:ci({},Ke)}:void 0,me=((I=(v=n.vectorProperties)==null?void 0:v._ShadeColor)!=null?I:[.97,.81,.86,1]).map(Ur),q=(S=n.textureProperties)==null?void 0:S._ShadeTexture,J=q!=null?{index:q,extensions:ci({},Ke)}:void 0,ge=(P=(R=n.floatProperties)==null?void 0:R._ShadeShift)!=null?P:0,fe=(x=(b=n.floatProperties)==null?void 0:b._ShadeToony)!=null?x:.9;fe=Ye.lerp(fe,1,.5+.5*ge),ge=-ge-(1-fe);let Xe=(k=(L=n.floatProperties)==null?void 0:L._IndirectLightIntensity)!=null?k:.1,kt=Xe?1-Xe:void 0,Ft=(F=n.textureProperties)==null?void 0:F._SphereAdd,gt=Ft!=null?[1,1,1]:void 0,Mn=Ft!=null?{index:Ft}:void 0,Vn=(X=(W=n.floatProperties)==null?void 0:W._RimLightingMix)!=null?X:0,Qr=(B=n.textureProperties)==null?void 0:B._RimTexture,ma=Qr!=null?{index:Qr,extensions:ci({},Ke)}:void 0,gi=((G=(j=n.vectorProperties)==null?void 0:j._RimColor)!=null?G:[0,0,0,1]).map(Ur),eo=(ie=(te=n.floatProperties)==null?void 0:te._RimFresnelPower)!=null?ie:1,ga=(Ve=(xe=n.floatProperties)==null?void 0:xe._RimLift)!=null?Ve:0,ya=["none","worldCoordinates","screenCoordinates"][(Y=(je=n.floatProperties)==null?void 0:je._OutlineWidthMode)!=null?Y:0],Hi=(Me=(ne=n.floatProperties)==null?void 0:ne._OutlineWidth)!=null?Me:0;Hi=.01*Hi;let to=(pe=n.textureProperties)==null?void 0:pe._OutlineWidthTexture,$s=to!=null?{index:to,extensions:ci({},Ke)}:void 0,va=((Ge=(Fe=n.vectorProperties)==null?void 0:Fe._OutlineColor)!=null?Ge:[0,0,0]).map(Ur),Pc=((At=(Qe=n.floatProperties)==null?void 0:Qe._OutlineColorMode)!=null?At:0)===1?(Lt=(at=n.floatProperties)==null?void 0:at._OutlineLightingMix)!=null?Lt:1:0,_a=(O=n.textureProperties)==null?void 0:O._UvAnimMaskTexture,Lc=_a!=null?{index:_a,extensions:ci({},Ke)}:void 0,E=(it=(un=n.floatProperties)==null?void 0:un._UvAnimScrollX)!=null?it:0,N=(Oe=(st=n.floatProperties)==null?void 0:st._UvAnimScrollY)!=null?Oe:0;N!=null&&(N=-N);let V=(Ne=(bt=n.floatProperties)==null?void 0:bt._UvAnimRotation)!=null?Ne:0,z={specVersion:"1.0",transparentWithZWrite:H,renderQueueOffsetNumber:K,shadeColorFactor:me,shadeMultiplyTexture:J,shadingShiftFactor:ge,shadingToonyFactor:fe,giEqualizationFactor:kt,matcapFactor:gt,matcapTexture:Mn,rimLightingMixFactor:Vn,rimMultiplyTexture:ma,parametricRimColorFactor:gi,parametricRimFresnelPowerFactor:eo,parametricRimLiftFactor:ga,outlineWidthMode:ya,outlineWidthFactor:Hi,outlineWidthMultiplyTexture:$s,outlineColorFactor:va,outlineLightingMixFactor:Pc,uvAnimationMaskTexture:Lc,uvAnimationScrollXSpeedFactor:E,uvAnimationScrollYSpeedFactor:N,uvAnimationRotationSpeedFactor:V};return tg(ci({},e),{pbrMetallicRoughness:{baseColorFactor:se,baseColorTexture:Be},normalTexture:lt,emissiveTexture:D,emissiveFactor:$e,alphaMode:$,alphaCutoff:Ae,doubleSided:we,extensions:{VRMC_materials_mtoon:z}})}_parseV0UnlitProperties(n,e){var t,i,s,r,o;let a=n.shader==="VRM/UnlitTransparentZWrite",l=n.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(n),h=n.shader==="VRM/UnlitCutout",u=l?"BLEND":h?"MASK":"OPAQUE",d=h?(i=(t=n.floatProperties)==null?void 0:t._Cutoff)!=null?i:.5:void 0,f=this._portTextureTransform(n),y=((r=(s=n.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(Ur),m=(o=n.textureProperties)==null?void 0:o._MainTex,p=m!=null?{index:m,extensions:ci({},f)}:void 0,g={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:y,shadeMultiplyTexture:p};return tg(ci({},e),{pbrMetallicRoughness:{baseColorFactor:y,baseColorTexture:p},alphaMode:u,alphaCutoff:d,extensions:{VRMC_materials_mtoon:g}})}_portTextureTransform(n){var e,t,i,s,r;let o=(e=n.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o?.[0])!=null?t:0,(i=o?.[1])!=null?i:0],l=[(s=o?.[2])!=null?s:1,(r=o?.[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(n){var e,t;let i=n.shader==="VRM/UnlitTransparentZWrite",s=((e=n.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||i,r=((t=n.floatProperties)==null?void 0:t._ZWrite)===1||i,o=0;if(s){let a=n.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(n){let e=new Set,t=new Set;n.forEach(i=>{var s,r;let o=i.shader==="VRM/UnlitTransparentZWrite",a=((s=i.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||o,l=((r=i.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=i.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((i,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(i,r)}),Array.from(t).sort().forEach((i,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(i,r)})}},ng=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),ls=new T,bd=class extends Dt{constructor(n){super(),this._attrPosition=new De(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(dm);let e=new nt;e.setAttribute("position",this._attrPosition);let t=new ln({color:16711935,depthTest:!1,depthWrite:!1});this._line=new ts(e,t),this.add(this._line),this.constraint=n}updateMatrixWorld(n){ls.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,ls.x,ls.y,ls.z),this.constraint.source&&ls.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,ls.x,ls.y,ls.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(n)}};function ig(n,e){return e.set(n.elements[12],n.elements[13],n.elements[14])}var XS=new T,qS=new T;function YS(n,e){return n.decompose(XS,e,qS),e}function Xl(n){return n.invert?n.invert():n.inverse(),n}var Vd=class{constructor(n,e){this.destination=n,this.source=e,this.weight=1}},jS=new T,$S=new T,ZS=new T,KS=new ue,JS=new ue,QS=new ue,eE=class extends Vd{get aimAxis(){return this._aimAxis}set aimAxis(n){this._aimAxis=n,this._v3AimAxis.set(n==="PositiveX"?1:n==="NegativeX"?-1:0,n==="PositiveY"?1:n==="NegativeY"?-1:0,n==="PositiveZ"?1:n==="NegativeZ"?-1:0)}get dependencies(){let n=new Set([this.source]);return this.destination.parent&&n.add(this.destination.parent),n}constructor(n,e){super(n,e),this._aimAxis="PositiveX",this._v3AimAxis=new T(1,0,0),this._dstRestQuat=new ue}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let n=KS.identity(),e=JS.identity();this.destination.parent&&(YS(this.destination.parent.matrixWorld,n),Xl(e.copy(n)));let t=jS.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(n),i=ig(this.source.matrixWorld,$S).sub(ig(this.destination.matrixWorld,ZS)).normalize(),s=QS.setFromUnitVectors(t,i).premultiply(e).multiply(n).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};function tE(n,e){let t=[n],i=n.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}var nE=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(n){this._constraints.add(n);let e=this._objectConstraintsMap.get(n.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(n.destination,e)),e.add(n)}deleteConstraint(n){this._constraints.delete(n),this._objectConstraintsMap.get(n.destination).delete(n)}setInitState(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.setInitState())}update(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.update())}_processConstraint(n,e,t,i){if(t.has(n))return;if(e.has(n))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(n);let s=n.dependencies;for(let r of s)tE(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,i)});i(n),t.add(n)}},iE=new ue,sE=new ue,rE=class extends Vd{get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._dstRestQuat=new ue,this._invSrcRestQuat=new ue}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),Xl(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let n=iE.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=sE.copy(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},oE=new T,aE=new ue,lE=new ue,cE=class extends Vd{get rollAxis(){return this._rollAxis}set rollAxis(n){this._rollAxis=n,this._v3RollAxis.set(n==="X"?1:0,n==="Y"?1:0,n==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._rollAxis="X",this._v3RollAxis=new T(1,0,0),this._dstRestQuat=new ue,this._invDstRestQuat=new ue,this._invSrcRestQuatMulDstRestQuat=new ue}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),Xl(this._invDstRestQuat.copy(this._dstRestQuat)),Xl(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let n=aE.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=oE.copy(this._v3RollAxis).applyQuaternion(n),i=lE.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},hE=new Set(["1.0","1.0-beta"]),Cg=class Fo{get name(){return Fo.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return ng(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return ng(this,null,function*(){var t;let i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf(Fo.EXTENSION_NAME))!==-1))return null;let r=new nE,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let h=i.nodes[l],u=(c=h?.extensions)==null?void 0:c[Fo.EXTENSION_NAME];if(u==null)return;let d=u.specVersion;if(!hE.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${Fo.EXTENSION_NAME} specVersion "${d}"`);return}let f=u.constraint;if(f.roll!=null){let y=this._importRollConstraint(a,o,f.roll);r.addConstraint(y)}else if(f.aim!=null){let y=this._importAimConstraint(a,o,f.aim);r.addConstraint(y)}else if(f.rotation!=null){let y=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(y)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,i){let{source:s,rollAxis:r,weight:o}=i,a=t[s],l=new cE(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new bd(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:s,aimAxis:r,weight:o}=i,a=t[s],l=new eE(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new bd(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:s,weight:r}=i,o=t[s],a=new rE(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new bd(a);this.helperRoot.add(l)}return a}};Cg.EXTENSION_NAME="VRMC_node_constraint";var uE=Cg,Fl=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),zd=class{},Sd=new T,Us=new T,Ig=class extends zd{get type(){return"capsule"}constructor(n){var e,t,i,s;super(),this.offset=(e=n?.offset)!=null?e:new T(0,0,0),this.tail=(t=n?.tail)!=null?t:new T(0,0,0),this.radius=(i=n?.radius)!=null?i:0,this.inside=(s=n?.inside)!=null?s:!1}calculateCollision(n,e,t,i){Sd.setFromMatrixPosition(n),Us.subVectors(this.tail,this.offset).applyMatrix4(n),Us.sub(Sd);let s=Us.lengthSq();i.copy(e).sub(Sd);let r=Us.dot(i);r<=0||(s<=r||Us.multiplyScalar(r/s),i.sub(Us));let o=i.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(i.multiplyScalar(1/o),this.inside&&i.negate()),a}},Ed=new T,sg=new Ue,Pg=class extends zd{get type(){return"plane"}constructor(n){var e,t;super(),this.offset=(e=n?.offset)!=null?e:new T(0,0,0),this.normal=(t=n?.normal)!=null?t:new T(0,0,1)}calculateCollision(n,e,t,i){i.setFromMatrixPosition(n),i.negate().add(e),sg.getNormalMatrix(n),Ed.copy(this.normal).applyNormalMatrix(sg).normalize();let s=i.dot(Ed)-t;return i.copy(Ed),s}},dE=new T,Lg=class extends zd{get type(){return"sphere"}constructor(n){var e,t,i;super(),this.offset=(e=n?.offset)!=null?e:new T(0,0,0),this.radius=(t=n?.radius)!=null?t:0,this.inside=(i=n?.inside)!=null?i:!1}calculateCollision(n,e,t,i){i.subVectors(e,dE.setFromMatrixPosition(n));let s=i.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(i.multiplyScalar(1/s),this.inside&&i.negate()),r}},hi=new T,fE=class extends nt{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new T,this._currentTail=new T,this._shape=n,this._attrPos=new De(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0);let t=hi.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),n=!0),n&&this._buildPosition()}_buildPosition(){hi.copy(this._currentTail).sub(this._currentOffset);let n=hi.length()/this._currentRadius;for(let i=0;i<=16;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+i,n+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+i,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+i,n+Math.sin(s),0,Math.cos(s))}for(let i=0;i<32;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+i,n,Math.sin(s),Math.cos(s))}let e=Math.atan2(hi.y,Math.sqrt(hi.x*hi.x+hi.z*hi.z)),t=-Math.atan2(hi.z,hi.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<34;n++){let e=(n+1)%34;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(68+n*2,34+n,34+e)}for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(136+n*2,68+n,68+e),this._attrIndex.setXY(200+n*2,100+n,100+e)}this._attrIndex.needsUpdate=!0}},pE=class extends nt{constructor(n){super(),this.worldScale=1,this._currentOffset=new T,this._currentNormal=new T,this._shape=n,this._attrPos=new De(new Float32Array(6*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},mE=class extends nt{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new T,this._shape=n,this._attrPos=new De(new Float32Array(32*3*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(64*3),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.needsUpdate=!0}},gE=new T,Td=class extends Dt{constructor(n){if(super(),this.matrixAutoUpdate=!1,this.collider=n,this.collider.shape instanceof Lg)this._geometry=new mE(this.collider.shape);else if(this.collider.shape instanceof Ig)this._geometry=new fE(this.collider.shape);else if(this.collider.shape instanceof Pg)this._geometry=new pE(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new ln({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Tn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=gE.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},yE=class extends nt{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new T,this._springBone=n,this._attrPos=new De(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},vE=new T,_E=class extends Dt{constructor(n){super(),this.matrixAutoUpdate=!1,this.springBone=n,this._geometry=new yE(this.springBone);let e=new ln({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Tn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=vE.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},xE=new T(1,0,0),ME=new T(0,1,0),wE=new T(0,-1,0),Ad=new ue,Gd=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new ue,this._totalRotationCache=new ue,this._totalRotationInvCache=new ue}internalPrecalcRotation(n,e){e.equals(wE)?Ad.setFromAxisAngle(xE,Math.PI):Ad.setFromUnitVectors(ME,e),this._totalRotationCache.copy(n).multiply(Ad).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},bE=Math.sqrt(Number.EPSILON),kg=class extends Gd{constructor(n){var e,t;super(),this.angle=Ye.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new ue}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(n.y<e){t=!0;let i=1-n.y*n.y;if(i<bE)n.x=0,n.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/i);n.x*=s,n.z*=s}n.y=e}return n.applyQuaternion(this._totalRotationCache),t}},Gl=4,mn=4*Gl,SE=class extends nt{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new De(new Float32Array(3*(mn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(2*(mn+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){let n=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<mn;t++){let i=2*Math.PI*(t/mn);this._attrPos.setXYZ(t,e*Math.cos(i),n,e*Math.sin(i))}this._attrPos.setXYZ(mn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<mn;n++){let e=(n+1)%mn;this._attrIndex.setXY(n*2,n,e)}this._attrIndex.setXY(mn*2,mn,0),this._attrIndex.setXY(mn*2+2,mn,Gl),this._attrIndex.setXY(mn*2+4,mn,2*Gl),this._attrIndex.setXY(mn*2+6,mn,3*Gl),this._attrIndex.needsUpdate=!0}},EE=Math.sqrt(Number.EPSILON),Dg=class extends Gd{constructor(n){var e,t;super(),this.angle=Ye.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new ue}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t=n.y*n.y+n.z*n.z;if(t<EE)e=!0,n.set(0,1,0);else{if(n.x!==0){e=!0;let s=1/Math.sqrt(t);n.set(0,n.y*s,n.z*s)}let i=Math.cos(this.angle);if(n.y<i){e=!0;let s=Math.sqrt(1-i*i),r=n.z<0?-1:1;n.y=i,n.z=s*r}}return n.applyQuaternion(this._totalRotationCache),e}},Jn=17,TE=class extends nt{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new De(new Float32Array(3*(Jn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(2*(Jn+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<Jn;n++){let e=this._currentAngle*(2*(n/(Jn-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(Jn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Jn-1;n++)this._attrIndex.setXY(n*2,n,n+1);this._attrIndex.setXY(Jn*2-2,Jn-1,Jn),this._attrIndex.setXY(Jn*2,Jn,0),this._attrIndex.needsUpdate=!0}},rg=Math.sqrt(Number.EPSILON),Ng=class extends Gd{constructor(n){var e,t,i;super(),this.pitch=Ye.clamp((e=n?.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=Ye.clamp((t=n?.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(i=n?.rotation)!=null?i:new ue}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t;n.y<-1+rg?t=Math.PI:Math.abs(n.x)>1-rg?t=0:t=Math.atan2(n.z,n.y);let i=Math.asin(Ye.clamp(n.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(i)>this.yaw&&(e=!0,i=this.yaw*Math.sign(i));let s=Math.cos(i),r=Math.sin(i);return n.set(r,s*Math.cos(t),s*Math.sin(t)),n.applyQuaternion(this._totalRotationCache),e}},He=17,AE=class extends nt{constructor(n){super(),this._limit=n,this._currentPitch=n.pitch,this._currentYaw=n.yaw,this._attrPos=new De(new Float32Array(3*(He+4*(He-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(2*(5*(He-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,n=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<He;n++){let e=this._currentPitch*(2*(n/(He-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}{let n=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<He-1;t++){let i=this._currentPitch*(2*(t/(He-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(He+t,e,n*s,n*r),this._attrPos.setXYZ(He+2*(He-1)+t,-e,n*s,-n*r)}}{let n=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<He-1;t++){let i=this._currentYaw*(2*(t/(He-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(He+He-1+t,-r,s*n,s*e),this._attrPos.setXYZ(He+3*(He-1)+t,r,s*n,-s*e)}}this._attrPos.setXYZ(He+4*(He-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<He-1;n++)this._attrIndex.setXY(n*2,n,n+1);for(let n=0;n<4*(He-1);n++){let e=(n+1)%(4*(He-1));this._attrIndex.setXY(2*(He-1+n),He+n,He+e)}this._attrIndex.setXY(2*(5*(He-1)),He+4*(He-1),0),this._attrIndex.setXY(2*(5*(He-1)+1),He+4*(He-1),He-1),this._attrIndex.setXY(2*(5*(He-1)+2),He+4*(He-1),He),this._attrIndex.setXY(2*(5*(He-1)+3),He+4*(He-1),He+(He-1)),this._attrIndex.setXY(2*(5*(He-1)+4),He+4*(He-1),He+2*(He-1)),this._attrIndex.setXY(2*(5*(He-1)+5),He+4*(He-1),He+3*(He-1)),this._attrIndex.needsUpdate=!0}},og=new T,ag=new T,Rd=class extends Dt{constructor(n,e){if(super(),this.matrixAutoUpdate=!1,this.limit=n,this.joint=e,this.limit instanceof kg)this._geometry=new SE(this.limit);else if(this.limit instanceof Dg)this._geometry=new TE(this.limit);else if(this.limit instanceof Ng)this._geometry=new AE(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new ln({color:65535,depthTest:!1,depthWrite:!1});this._line=new Tn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(og),ag.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(og,this.limit.internalTotalRotationCache,ag),this._geometry.update(),super.updateMatrixWorld(n)}},Cd=class extends ft{constructor(n){super(),this.colliderMatrix=new Te,this.shape=n}updateWorldMatrix(n,e){super.updateWorldMatrix(n,e),RE(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function RE(n,e,t){let i=e.elements;n.copy(e),t&&(n.elements[12]=i[0]*t.x+i[4]*t.y+i[8]*t.z+i[12],n.elements[13]=i[1]*t.x+i[5]*t.y+i[9]*t.z+i[13],n.elements[14]=i[2]*t.x+i[6]*t.y+i[10]*t.z+i[14])}var CE=new Te;function IE(n){return n.invert?n.invert():n.getInverse(CE.copy(n)),n}var PE=class{constructor(n){this._inverseCache=new Te,this._shouldUpdateInverse=!0,this.matrix=n;let e={set:(t,i,s)=>(this._shouldUpdateInverse=!0,t[i]=s,!0)};this._originalElements=n.elements,n.elements=new Proxy(n.elements,e)}get inverse(){return this._shouldUpdateInverse&&(IE(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},LE=new T,kE=new T;function DE(n,e){return n.matrixWorld.decompose(LE,e,kE),e}var Id=new Te,Or=new T,Uo=new T,Bl=new ue,Pd=new Te,lg=new Te,Oo=new T,Os=new T,NE=class{constructor(n,e,t={},i=[]){this._currentTail=new T,this._prevTail=new T,this._boneAxis=new T,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new Te,this._initialLocalRotation=new ue,this._initialLocalChildPosition=new T;var s,r,o,a,l,c;this.bone=n,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new T(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let n=new Set,e=this.bone.parent;e&&n.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++)n.add(this.colliderGroups[t].colliders[i]);return n}get center(){return this._center}set center(n){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=n,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new PE(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:Id}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail)}update(n){var e;if(n<=0)return;this._calcWorldSpaceBoneLength(),Pd.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),lg.copy(Pd).invert(),Oo.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?DE(this.bone.parent,Bl):Bl.identity(),Bl.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(Bl,this._boneAxis));let t=Uo.copy(this._boneAxis).transformDirection(Pd);Os.copy(this._currentTail).add(Or.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*n).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*n),Os.sub(Oo).normalize(),(e=this.limit)==null||e.calculateLimit(Os),Os.multiplyScalar(this._worldSpaceBoneLength).add(Oo),this._collision(Os),this._prevTail.copy(this._currentTail),this._currentTail.copy(Os).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,Or.copy(Os).applyMatrix4(lg).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(n){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++){let s=this.colliderGroups[t].colliders[i],r=s.shape.calculateCollision(s.colliderMatrix,n,this.settings.hitRadius,Or);r<0&&(n.addScaledVector(Or,-r),n.sub(Oo).normalize(),(e=this.limit)==null||e.calculateLimit(n),n.multiplyScalar(this._worldSpaceBoneLength).add(Oo))}}_calcWorldSpaceBoneLength(){Or.setFromMatrixPosition(this.bone.matrixWorld),this.child?Uo.setFromMatrixPosition(this.child.matrixWorld):(Uo.copy(this._initialLocalChildPosition),Uo.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Or.sub(Uo).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:Id}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:Id}};function UE(n,e){let t=[],i=n;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function Bd(n,e){n.children.forEach(t=>{e(t)||Bd(t,e)})}function OE(n){var e;let t=new Map;for(let i of n){let s=i;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===n.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}var cg=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let n=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{n.add(t)})}),Array.from(n)}get colliders(){let n=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{n.add(t)})}),Array.from(n)}addJoint(n){this._joints.add(n);let e=this._objectSpringBonesMap.get(n.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(n.bone,e)),e.add(n),this._isSortedJointsDirty=!0}addSpringBone(n){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(n)}deleteJoint(n){this._joints.delete(n),this._objectSpringBonesMap.get(n.bone).delete(n),this._isSortedJointsDirty=!0}deleteSpringBone(n){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(n)}setInitState(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(n){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(n),Bd(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let n=[],e=new Set,t=new Set,i=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,n,i);this._sortedJoints=n;let s=OE(i);this._ancestors=[],s&&(this._ancestors.push(s),Bd(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(n,e,t,i,s){if(t.has(n))return;if(e.has(n)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(n);let r=n.dependencies;for(let o of r){let a=!1,l=null;UE(o,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let u of h)a=!0,this._insertJointSort(u,e,t,i,s);else a||(l=c)}),l&&s.add(l)}i.push(n),t.add(n)}_relevantChildrenUpdated(n){var e,t;return((t=(e=this._objectSpringBonesMap.get(n))==null?void 0:e.size)!=null?t:0)>0?!0:(n.updateWorldMatrix(!1,!1),!1)}},hg="VRMC_springBone_extended_collider",Ld="VRMC_springBone_limit",FE=new Set(["1.0","1.0-beta"]),BE=new Set(["1.0"]),HE=new Set(["1.0","1.0-draft"]),Ug=class Br{get name(){return Br.EXTENSION_NAME}constructor(e,t){var i,s;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(i=t?.useExtendedColliders)!=null?i:!0,this.useLimits=(s=t?.useLimits)!=null?s:!0}afterRoot(e){return Fl(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return Fl(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let i=yield this._v0Import(e);return i??null})}_v1Import(e){return Fl(this,null,function*(){var t,i,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Br.EXTENSION_NAME))!==-1))return null;let c=new cg,h=yield e.parser.getDependencies("node"),u=(i=a.extensions)==null?void 0:i[Br.EXTENSION_NAME];if(!u)return null;let d=u.specVersion;if(!FE.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Br.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=u.colliders)==null?void 0:s.map((m,p)=>{var g,M,_,v,I,S,R,P,b,x,L,k,F,W,X;let B=h[m.node];if(B==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} attempted to reference a node #${m.node} but not found. Skipping the collider`),null;let j=m.shape,G=(g=m.extensions)==null?void 0:g[hg];if(this.useExtendedColliders&&G!=null){let te=G.specVersion;if(!BE.has(te))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${hg} specVersion "${te}". Fallbacking to the ${Br.EXTENSION_NAME} definition`);else{let ie=G.shape;if(ie.sphere)return this._importSphereCollider(B,{offset:new T().fromArray((M=ie.sphere.offset)!=null?M:[0,0,0]),radius:(_=ie.sphere.radius)!=null?_:0,inside:(v=ie.sphere.inside)!=null?v:!1});if(ie.capsule)return this._importCapsuleCollider(B,{offset:new T().fromArray((I=ie.capsule.offset)!=null?I:[0,0,0]),radius:(S=ie.capsule.radius)!=null?S:0,tail:new T().fromArray((R=ie.capsule.tail)!=null?R:[0,0,0]),inside:(P=ie.capsule.inside)!=null?P:!1});if(ie.plane)return this._importPlaneCollider(B,{offset:new T().fromArray((b=ie.plane.offset)!=null?b:[0,0,0]),normal:new T().fromArray((x=ie.plane.normal)!=null?x:[0,0,1])})}}if(j.sphere)return this._importSphereCollider(B,{offset:new T().fromArray((L=j.sphere.offset)!=null?L:[0,0,0]),radius:(k=j.sphere.radius)!=null?k:0,inside:!1});if(j.capsule)return this._importCapsuleCollider(B,{offset:new T().fromArray((F=j.capsule.offset)!=null?F:[0,0,0]),radius:(W=j.capsule.radius)!=null?W:0,tail:new T().fromArray((X=j.capsule.tail)!=null?X:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} has no valid shape. Skipping the collider`)}),y=(r=u.colliderGroups)==null?void 0:r.map((m,p)=>{var g;return{colliders:((g=m.colliders)!=null?g:[]).map(_=>{let v=f?.[_];return v??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${p} attempted to reference a collider #${_} but not found. Skipping the collider`),null)}).filter(_=>_!=null),name:m.name}});return(o=u.springs)==null||o.forEach((m,p)=>{var g;let M=m.joints;if(M==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} has no joints. Skipping the spring`);return}let _=(g=m.colliderGroups)==null?void 0:g.map(S=>{let R=y?.[S];return R??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} attempted to reference a collider group #${S} but not found. Skipping the collider group`),null)}).filter(S=>S!=null),v=m.center!=null?h[m.center]:void 0,I;M.forEach(S=>{if(I){let R=I.node,P=h[R],b=S.node,x=h[b],L={hitRadius:I.hitRadius,dragForce:I.dragForce,gravityPower:I.gravityPower,stiffness:I.stiffness,gravityDir:I.gravityDir!=null?new T().fromArray(I.gravityDir):void 0},k=this._importJoint(P,x,L,_);v&&(k.center=v);let F=this._tryImportLimitFromSchema(k,I);F&&(k.limit=F),c.addJoint(k)}I=S})}),c.setInitState(),c})}_v0Import(e){return Fl(this,null,function*(){var t,i,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(i=r.extensions)==null?void 0:i.VRM,l=a?.secondaryAnimation;if(!l)return null;let c=l?.boneGroups;if(!c)return null;let h=new cg,u=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,y)=>{var m;let p=u[f.node];return p==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${y} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((m=f.colliders)!=null?m:[]).map((M,_)=>{var v,I,S;let R=new T(0,0,0);return M.offset&&R.set((v=M.offset.x)!=null?v:0,(I=M.offset.y)!=null?I:0,M.offset.z?-M.offset.z:0),this._importSphereCollider(p,{offset:R,radius:(S=M.radius)!=null?S:0,inside:!1})})}});return c?.forEach((f,y)=>{let m=f.bones;m&&m.forEach(p=>{var g,M,_,v;let I=u[p];if(I==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${y} attempted to reference a node #${p} but not found. Skipping the node`);return}let S=new T;f.gravityDir?S.set((g=f.gravityDir.x)!=null?g:0,(M=f.gravityDir.y)!=null?M:0,(_=f.gravityDir.z)!=null?_:0):S.set(0,-1,0);let R=f.center!=null?u[f.center]:void 0,P={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:S},b=(v=f.colliderGroups)==null?void 0:v.map(x=>{let L=d?.[x];return L??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${y} attempted to reference a collider group #${x} but not found. Skipping the collider group`),null)}).filter(x=>x!=null);I.traverse(x=>{var L;let k=(L=x.children[0])!=null?L:null,F=this._importJoint(x,k,P,b);R&&(F.center=R),h.addJoint(F)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,i,s){let r=new NE(e,t,i,s);if(this.jointHelperRoot){let o=new _E(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let i=new Lg(t),s=new Cd(i);if(e.add(s),this.colliderHelperRoot){let r=new Td(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let i=new Ig(t),s=new Cd(i);if(e.add(s),this.colliderHelperRoot){let r=new Td(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let i=new Pg(t),s=new Cd(i);if(e.add(s),this.colliderHelperRoot){let r=new Td(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let i=new kg(t);if(this.limitHelperRoot){let s=new Rd(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitHinge(e,t){let i=new Dg(t);if(this.limitHelperRoot){let s=new Rd(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitSpherical(e,t){let i=new Ng(t);if(this.limitHelperRoot){let s=new Rd(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_tryImportLimitFromSchema(e,t){var i,s,r,o;if(!this.useLimits)return;let a=(i=t.extensions)==null?void 0:i[Ld];if(a!=null){let l=a.specVersion;if(!HE.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Ld} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${Ld}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new ue().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new ue().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new ue().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};Ug.EXTENSION_NAME="VRMC_springBone";var VE=Ug,Og=class{get name(){return"VRMLoaderPlugin"}constructor(n,e){var t,i,s,r,o,a,l,c,h,u;this.parser=n;let d=e?.helperRoot,f=e?.autoUpdateHumanBones;this.expressionPlugin=(t=e?.expressionPlugin)!=null?t:new Yb(n),this.firstPersonPlugin=(i=e?.firstPersonPlugin)!=null?i:new $b(n),this.humanoidPlugin=(s=e?.humanoidPlugin)!=null?s:new nS(n,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e?.lookAtPlugin)!=null?r:new yS(n,{helperRoot:d}),this.metaPlugin=(o=e?.metaPlugin)!=null?o:new xS(n),this.mtoonMaterialPlugin=(a=e?.mtoonMaterialPlugin)!=null?a:new NS(n),this.materialsHDREmissiveMultiplierPlugin=(l=e?.materialsHDREmissiveMultiplierPlugin)!=null?l:new OS(n),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new WS(n),this.springBonePlugin=(h=e?.springBonePlugin)!=null?h:new VE(n,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(u=e?.nodeConstraintPlugin)!=null?u:new uE(n,{helperRoot:d})}beforeRoot(){return Nl(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(n){return Nl(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(n)})}getMaterialType(n){let e=this.mtoonMaterialPlugin.getMaterialType(n);return e??null}extendMaterialParams(n,e){return Nl(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(n,e),yield this.mtoonMaterialPlugin.extendMaterialParams(n,e)})}afterRoot(n){return Nl(this,null,function*(){yield this.metaPlugin.afterRoot(n),yield this.humanoidPlugin.afterRoot(n),yield this.expressionPlugin.afterRoot(n),yield this.lookAtPlugin.afterRoot(n),yield this.firstPersonPlugin.afterRoot(n),yield this.springBonePlugin.afterRoot(n),yield this.nodeConstraintPlugin.afterRoot(n),yield this.mtoonMaterialPlugin.afterRoot(n);let e=n.userData.vrmMeta,t=n.userData.vrmHumanoid;if(e&&t){let i=new wS({scene:n.scene,expressionManager:n.userData.vrmExpressionManager,firstPerson:n.userData.vrmFirstPerson,humanoid:t,lookAt:n.userData.vrmLookAt,meta:e,materials:n.userData.vrmMToonMaterials,springBoneManager:n.userData.vrmSpringBoneManager,nodeConstraintManager:n.userData.vrmNodeConstraintManager});n.userData.vrm=i}})}};function zE(n){let e=new Set;return n.traverse(t=>{if(!t.isMesh)return;let i=t;e.add(i)}),e}function ug(n,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return n[o.index]}let i=new Float32Array(n[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=n[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)i[c*3+0]+=a.getX(c)*l,i[c*3+1]+=a.getY(c)*l,i[c*3+2]+=a.getZ(c)*l}return new De(i,3)}function GE(n){var e;let t=zE(n.scene),i=new Map,s=(e=n.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof Wl){if(l.weight!==0)for(let c of l.primitives){let h=i.get(c);h==null&&(h=new Map,i.set(c,h));let u=h.get(r);u==null&&(u=new Set,h.set(r,u)),u.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=i.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,h=a.position!=null,u=a.normal!=null,d={},f={},y=[];if(h||u){h&&(d.position=[]),u&&(d.normal=[]);let m=0;for(let[p,g]of o)h&&(d.position[m]=ug(a.position,g,c)),u&&(d.normal[m]=ug(a.normal,g,c)),s?.[p].addBind(new Wl({index:m,weight:1,primitives:[r]})),f[p]=m,y.push(0),m++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=y}}function ql(n,e,t){if(n.getComponent)return n.getComponent(e,t);{let i=n.array[e*n.itemSize+t];return n.normalized&&(i=Ye.denormalize(i,n.array)),i}}function Fg(n,e,t,i){n.setComponent?n.setComponent(e,t,i):(n.normalized&&(i=Ye.normalize(i,n.array)),n.array[e*n.itemSize+t]=i)}function WE(n){var e;let t=XE(n),i=new Set;for(let u of t)i.has(u.geometry)&&(u.geometry=KE(u.geometry)),i.add(u.geometry);let s=new Map;for(let u of i){let d=u.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let y=u.getAttribute("skinWeight"),m=qE(d,y);f.set(y,m)}let r=new Map;for(let u of t){let d=YE(u,s);r.set(u,d)}let o=[];for(let[u,d]of r){let f=!1;for(let y of o)if(jE(d,y.boneInverseMap)){f=!0,y.meshes.add(u);for(let[p,g]of d)y.boneInverseMap.set(p,g);break}f||o.push({boneInverseMap:d,meshes:new Set([u])})}let a=new Map,l=new kd,c=new kd,h=new kd;for(let u of o){let{boneInverseMap:d,meshes:f}=u,y=Array.from(d.keys()),m=Array.from(d.values()),p=new oi(y,m),g=c.getOrCreate(p);for(let M of f){let _=M.geometry.getAttribute("skinIndex"),v=l.getOrCreate(_),I=M.skeleton.bones,S=I.map(b=>h.getOrCreate(b)).join(","),R=`${v};${g};${S}`,P=a.get(R);P==null&&(P=_.clone(),$E(P,I,y),a.set(R,P)),M.geometry.setAttribute("skinIndex",P)}for(let M of f)M.bind(p,new Te)}}function XE(n){let e=new Set;return n.traverse(t=>{if(!t.isSkinnedMesh)return;let i=t;e.add(i)}),e}function qE(n,e){let t=new Set;for(let i=0;i<n.count;i++)for(let s=0;s<n.itemSize;s++){let r=ql(n,i,s);ql(e,i,s)!==0&&t.add(r)}return t}function YE(n,e){let t=new Map,i=n.skeleton,s=n.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a?.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(i.bones[c],i.boneInverses[c]);return t}function jE(n,e){for(let[t,i]of n.entries()){let s=e.get(t);if(s!=null&&!ZE(i,s))return!1}return!0}function $E(n,e,t){let i=new Map;for(let r of e)i.set(r,i.size);let s=new Map;for(let[r,o]of t.entries()){let a=i.get(o);s.set(a,r)}for(let r=0;r<n.count;r++)for(let o=0;o<n.itemSize;o++){let a=ql(n,r,o),l=s.get(a);Fg(n,r,o,l)}n.needsUpdate=!0}function ZE(n,e,t){if(t=t||1e-4,n.elements.length!=e.elements.length)return!1;for(let i=0,s=n.elements.length;i<s;i++)if(Math.abs(n.elements[i]-e.elements[i])>t)return!1;return!0}var kd=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(n){return this._objectIndexMap.get(n)}getOrCreate(n){let e=this._objectIndexMap.get(n);return e==null&&(e=this._index,this._objectIndexMap.set(n,e),this._index++),e}};function KE(n){var e,t,i,s;let r=new nt;r.name=n.name,r.setIndex(n.index);for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(n.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=n.morphTargetsRelative,r.groups=[];for(let o of n.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=n.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(i=n.boundingBox)==null?void 0:i.clone())!=null?s:null,r.drawRange.start=n.drawRange.start,r.drawRange.count=n.drawRange.count,r.userData=n.userData,r}function dg(n){if(Object.values(n).forEach(e=>{e?.isTexture&&e.dispose()}),n.isShaderMaterial){let e=n.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i?.isTexture&&i.dispose()})}n.dispose()}function JE(n){let e=n.geometry;e&&e.dispose();let t=n.skeleton;t&&t.dispose();let i=n.material;i&&(Array.isArray(i)?i.forEach(s=>dg(s)):i&&dg(i))}function QE(n){n.traverse(JE)}function eT(n,e){var t,i;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];n.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let h=l.geometry.getAttribute("skinIndex");if(o.has(h))continue;let u=new Map,d=new Map;for(let f=0;f<h.count;f++)for(let y=0;y<h.itemSize;y++){let m=ql(h,f,y),p=u.get(m);p==null&&(p=u.size,u.set(m,p),d.set(p,m)),Fg(h,f,y,p)}h.needsUpdate=!0,o.set(h,d),a=Math.max(a,u.size)}for(let l of r){let h=l.geometry.getAttribute("skinIndex"),u=o.get(h),d=[],f=[],y=s?a:u.size;for(let p=0;p<y;p++){let g=(i=u.get(p))!=null?i:0;d.push(l.skeleton.bones[g]),f.push(l.skeleton.boneInverses[g])}let m=new oi(d,f);l.bind(m,new Te)}}function tT(n,e){let t=n.position.count,i=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];i[a]||(i[a]=!0,s++)}return{isVertexUsed:i,vertexCount:t,verticesUsed:s}}function nT(n){let e=[],t=[],i=0;for(let s=0;s<n.length;s++)if(n[s]){let r=i++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function iT(n,e){var t,i,s,r;e.name=n.name,e.morphTargetsRelative=n.morphTargetsRelative,n.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(i=(t=n.boundingBox)==null?void 0:t.clone())!=null?i:null,e.boundingSphere=(r=(s=n.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(n.drawRange.start,n.drawRange.count),e.userData=n.userData}function sT(n,e,t){let i=e.array,s=new i.constructor(i.length);for(let r=0;r<i.length;r++){let o=i[r];s[r]=t[o]}n.setIndex(new De(s,e.itemSize,e.normalized))}function Yl(n,e,t){let i=n.constructor,s=new i(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let h=0;h<t;h++){let u=n[l+h];s[c+h]=u,r=r&&u===0}}return[s,r]}function rT(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;i.push([s,o])}return[t,i]}function oT(n,e,t){let[i,s]=rT(e);for(let[r,o]of i){let a=r.array,{stride:l}=r,[c,h]=Yl(a,t,l),u=new Qi(c,l);u.setUsage(r.usage);for(let[d,f]of o){let{itemSize:y,offset:m,normalized:p}=f,g=new es(u,y,m,p);n.setAttribute(d,g)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[h,u]=Yl(a,t,l);n.setAttribute(r,new De(h,l,c))}}function aT(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,h=c.data,u=(e=t.get(h))!=null?e:[];t.set(h,u),u.push([o,a,c])}else{let c=l;i.push([o,a,c])}}}return[t,i]}function lT(n,e,t){var i,s;let r=!0,[o,a]=aT(e),l={};for(let[c,h]of o){let u=c.array,{stride:d}=c,[f,y]=Yl(u,t,d);r=r&&y;let m=new Qi(f,d);m.setUsage(c.usage);for(let[p,g,M]of h){let{itemSize:_,offset:v,normalized:I}=M,S=new es(m,_,v,I);(i=l[p])!=null||(l[p]=[]),l[p][g]=S}}for(let[c,h,u]of a){let d=u,f=d.array,{itemSize:y,normalized:m}=d,[p,g]=Yl(f,t,y);r=r&&g,(s=l[c])!=null||(l[c]=[]),l[c][h]=new De(p,y,m)}n.morphAttributes=r?{}:l}function cT(n){let e=new Map;n.traverse(t=>{if(!t.isMesh)return;let i=t,s=i.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){i.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=tT(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:u}=nT(a),d=new nt;iT(s,d),e.set(s,d),sT(d,r,h),oT(d,s.attributes,u),lT(d,s.morphAttributes,u),i.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function hT(n){var e;((e=n.meta)==null?void 0:e.metaVersion)==="0"&&(n.scene.rotation.y=Math.PI)}var Fn=class{constructor(){}};Fn.combineMorphs=GE;Fn.combineSkeletons=WE;Fn.deepDispose=QE;Fn.removeUnnecessaryJoints=eT;Fn.removeUnnecessaryVertices=cT;Fn.rotateVRM0=hT;var Ni={angry:"angry",sad:"defeated",tired:"defeated"},uT={feminine:["idle_default"],masculine:["breathing_idle"]},dT=[{clip:"idle_shift_weight",when:0,p:.4,cd:10},{clip:"idle_bored_nails",when:8,p:.35,cd:25},{clip:"idle_swat_fly",when:12,p:.12,cd:90},{clip:"idle_yawn",when:25,p:.28,cd:150,night:1.8,tired:2},{clip:"idle_dozing_off",when:40,p:.35,cd:30,night:1.7,afterYawn:2},{seq:["pushup_down","pushup_up"],when:60,p:.025,cd:300}],cs=["neutral","happy","angry","sad","surprised","relaxed","shy","tired"];var Bs=["aa","ih","ou","ee","oh"],Wd={neutral:[.55,.5],relaxed:[.5,.45],happy:[.6,.55],shy:[.4,.35],tired:[.4,.35],sad:[.45,.4],surprised:[.62,.55],angry:[.62,.55]},Bg={neutral:{},happy:{chest:[-.06,0,0],head:[-.06,0,.1],leftShoulder:[0,0,.05],rightShoulder:[0,0,-.05],leftLowerArm:[0,-.25,0],rightLowerArm:[0,.25,0]},angry:{spine:[.06,0,0],head:[.14,0,0],leftShoulder:[0,0,.12],rightShoulder:[0,0,-.12],leftUpperArm:[0,0,-.08],rightUpperArm:[0,0,.08],leftLowerArm:[0,-.35,0],rightLowerArm:[0,.35,0],leftHand:[0,0,-.3],rightHand:[0,0,.3]},sad:{spine:[.1,0,0],chest:[.08,0,0],neck:[.1,0,0],head:[.2,0,-.06],leftShoulder:[0,0,-.08],rightShoulder:[0,0,.08]},surprised:{spine:[-.08,0,0],head:[-.1,0,0],leftUpperArm:[0,0,.35],rightUpperArm:[0,0,-.35],leftLowerArm:[0,-.9,0],rightLowerArm:[0,.9,0],leftShoulder:[0,0,.1],rightShoulder:[0,0,-.1]},relaxed:{head:[.02,.05,.14],hips:[0,0,.03]},tired:{spine:[.08,0,0],head:[.15,0,.05]},shy:{head:[.18,-.15,.12],spine:[.04,0,0],leftUpperArm:[0,0,-.05],rightUpperArm:[0,0,.05],leftLowerArm:[0,-.55,0],rightLowerArm:[0,.55,0]}},fT={neutral:{},happy:{happy:.55,relaxed:.15},angry:{angry:.4},sad:{sad:.45},surprised:{surprised:.35},relaxed:{relaxed:.5},shy:{happy:.3,sad:.15},tired:{sad:.25,relaxed:.35,blink:.3}},pT=new T,mT=new T,Hg=new T,Vg=new ue,gT=new en;function yT(){let n=new bo;n.add(new Tt(new Cs(12,12,12),new zt({color:2367259,side:Vt})));let e=new Tt(new Pi(12,12),new zt({color:3879724}));e.rotation.x=-Math.PI/2,e.position.y=-1.5,n.add(e);let t=(i,s,r,o,a)=>{let l=new Tt(new Pi(i,s),new zt({color:new he(r).multiplyScalar(o),side:rn}));l.position.set(...a),l.lookAt(0,1.2,0),n.add(l)};return t(3.2,3.2,16773346,7,[2.6,3.2,3.2]),t(2.2,3,16771548,2.2,[-3.4,1.6,2.4]),t(4.5,1,14542591,4,[-2.2,2.4,-3.6]),t(5,5,16775151,1.1,[0,5.8,0]),n}var vT=Ze.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float wNL = dot( geometryNormal, directLight.direction );
	float wrapK = clamp( ( wNL + 0.38 ) / 1.38, 0.0, 1.0 );
	vec3 scatter = vec3( 1.0, 0.38, 0.26 ) * 0.22 * smoothstep( -0.38, 0.1, wNL ) * ( 1.0 - smoothstep( 0.1, 0.65, wNL ) );
	reflectedLight.directDiffuse += directLight.color * ( wrapK + scatter ) * BRDF_Lambert( material.diffuseColor );`);function _T(n){n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",vT)},n.customProgramCacheKey=()=>"softskin",n.needsUpdate=!0}var Xd=document.createElement("canvas");Xd.width=Xd.height=8;function xT(n){let e=.2126*n.color.r+.7152*n.color.g+.0722*n.color.b,t=n.map?.image;if(t&&(t.width||t.naturalWidth))try{let i=Xd.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0,8,8);let s=i.getImageData(0,0,8,8).data,r=0,o=0;for(let a=0;a<s.length;a+=4)s[a+3]>40&&(r+=(.2126*s[a]+.7152*s[a+1]+.0722*s[a+2])/255,o++);o&&(e*=Math.pow(r/o,2.2))}catch{}return e}function MT(n,e,t){let i=Math.max(8,Math.round(e/t)),s=document.createElement("canvas");s.width=e,s.height=i;let r=s.getContext("2d");r.drawImage(n,0,0,e,i);let o=r.getImageData(0,0,e,i),a=o.data,l=new Float32Array(a.length),c=Math.round(e/48),h=(u,d,f,y,m,p)=>{for(let g=0;g<y;g++)for(let M=0;M<3;M++){let _=0,v=g*p+M,I=S=>u[v+Math.min(f-1,Math.max(0,S))*m];for(let S=-c;S<=c;S++)_+=I(S);for(let S=0;S<f;S++)d[v+S*m]=_/(2*c+1),_+=I(S+c+1)-I(S-c)}};for(let u=0;u<3;u++)h(a,l,e,i,4,e*4),h(l,a,i,e,e*4,4);return r.putImageData(o,0,0),s}function wT(n){let e=Promise.resolve(),t={premultiplyAlpha:"none",colorSpaceConversion:"none"};return{isImageBitmapLoader:!0,setCrossOrigin(){return this},setRequestHeader(){return this},setPath(){return this},setOptions(){return this},load(i,s,r,o){e=e.then(async()=>{try{let a=await(await fetch(i)).blob(),l=await createImageBitmap(a,t);if(Math.max(l.width,l.height)>n){let c=n/Math.max(l.width,l.height),h=document.createElement("canvas");h.width=Math.round(l.width*c),h.height=Math.round(l.height*c),h.getContext("2d").drawImage(l,0,0,h.width,h.height),l.close(),l=await createImageBitmap(h,t),h.width=h.height=0}s(l)}catch(a){o&&o(a)}})}}}var jl=class{constructor(e){this.canvas=e,this.renderer=new al({canvas:e,antialias:!0,alpha:!0}),this.phone=matchMedia("(pointer: coarse)").matches,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.phone?1.5:2)),this.renderer.toneMapping=Eu,this.renderer.toneMappingExposure=1,this.scene=new bo,this.camera=new Ht(28,1,.1,30);let t=new Ls(16773606,2.6);t.position.set(.9,2.6,1.6);let i=new Ls(16777215,1.6);i.position.set(-1.2,1.4,-1.5),this.amb=new wl(16777215,.55),this.key=t,this.rim=i,t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=4,Object.assign(t.shadow.camera,{left:-1,right:1,top:2,bottom:-.2,near:.1,far:6}),t.shadow.bias=-5e-4,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Su,this.floor=new Tt(new Pi(6,6),new ml({opacity:.16})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);{let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(0,0,0,0.55)"),a.addColorStop(.45,"rgba(0,0,0,0.25)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,128,128),this.contact=new Tt(new Pi(.75,.55),new zt({map:new To(r),transparent:!0,depthWrite:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact)}this.hemi=new _l(16777215,4473924,0),this.scene.add(t,i,this.amb,this.hemi),this.listening=0,this.listenTarget=0;let s=new Ir(this.renderer);this.scene.environment=s.fromScene(yT(),.03).texture,s.dispose(),this.scene.environmentIntensity=1,this.clock=new Sl,this.t=0,this.emotion="neutral",this.emoW=Object.fromEntries(cs.map(r=>[r,r==="neutral"?1:0])),this.intensity=1,this.ambScale=1,this.mouth=Object.fromEntries(Bs.map(r=>[r,0])),this.mouthTarget={...this.mouth},this.talking=0,this.talkTarget=0,this.blinkT=2,this.blinkW=0,this.poke=0,this.gaze=new ft,this.scene.add(this.gaze),this.framing="upper",this.armSpace=.08,this.moodHold=6,this.onResize=()=>this.resize(),addEventListener("resize",this.onResize)}lighten(e){let t=new Map,i=2048;e.traverse(s=>{s.isMesh&&s.geometry?.morphAttributes?.normal&&delete s.geometry.morphAttributes.normal;for(let r of[].concat(s.material||[]))for(let o in r){let a=r[o];if(!a||!a.isTexture)continue;let l=a.image,c=l?.width||0,h=l?.height||0;if(!l||Math.max(c,h)<=i)continue;let u=t.get(l);if(!u){let d=i/Math.max(c,h);u=document.createElement("canvas"),u.width=Math.round(c*d),u.height=Math.round(h*d),u.getContext("2d").drawImage(l,0,0,u.width,u.height),t.set(l,u)}a.image=u,a.needsUpdate=!0}})}unload(){if(!this.vrm)return;let e=this.vrm.scene;this.scene.remove(e),e.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s in i){let r=i[s];if(r&&r.isTexture){try{r.image?.close?.()}catch{}r.image?.getContext&&(r.image.width=r.image.height=0)}}}),Fn.deepDispose(e),this.renderer.renderLists?.dispose?.(),this.vrm=null}async load(e,t){this.faceNames=null,this.labMix=null,this.phone&&this.vrm&&(this.mixer?.stopAllAction?.(),this.unload(),await new Promise(c=>setTimeout(c,60)));let i=new kl;i.register(c=>new Og(c)),this.phone&&i.register(c=>({name:"lite",beforeRoot:()=>{c.textureLoader=wT(2048)}}));let s=await i.loadAsync(e,c=>t&&c.total&&t(c.loaded/c.total)),r=s.userData.vrm;if(!r)throw new Error("Not a VRM file");this.vrm&&this.unload(),Fn.removeUnnecessaryVertices(s.scene),Fn.combineSkeletons&&Fn.combineSkeletons(s.scene),Fn.rotateVRM0(r),this.phone&&this.lighten(r.scene);let o=0,a=0;r.scene.traverse(c=>{c.frustumCulled=!1,c.isMesh&&(c.castShadow=!0);for(let h of[].concat(c.material||[]))h.alphaTest>0&&(h.alphaToCoverage=!0),h.isMToonMaterial?(h.toneMapped=!1,a++):h.isMeshStandardMaterial&&(h.metalness=Math.min(h.metalness,.1),h.roughness=Math.max(h.roughness,.3),h.envMapIntensity=1,o++)}),this.realistic=o>a,r.scene.traverse(c=>{c.isMesh&&(c.receiveShadow=this.realistic)}),this.key.shadow.normalBias=this.realistic?.02:0,this.realistic&&this.upgradeMaterials(r),this.applyLight(),this.vrm=r,this.S=r.meta?.metaVersion==="0"?-1:1,this.scene.add(r.scene),r.lookAt&&(r.lookAt.target=this.gaze);let l=r.expressionManager;this.has=c=>!!(l&&l.getExpression(c)),this.bones={};for(let c of["hips","spine","chest","upperChest","neck","head","leftShoulder","rightShoulder","leftUpperArm","rightUpperArm","leftLowerArm","rightLowerArm","leftHand","rightHand","leftUpperLeg","rightUpperLeg","leftLowerLeg","rightLowerLeg","leftFoot","rightFoot"])this.bones[c]=r.humanoid.getNormalizedBoneNode(c);this.hipsRest=this.bones.hips.position.clone(),this.mixer=null,this.action=null,this.animActive=!1,this.cleanQ=null,this.talkClip=null,this.clips=null,this.pendingClip=null,this.performing=null,r.scene.updateMatrixWorld(!0),this.hipsWorldH=this.bones.hips.getWorldPosition(new T).y-r.scene.getWorldPosition(new T).y,r.springBoneManager?.joints?.forEach(c=>{/skirt|スカート/i.test(c.bone?.name||"")&&(c.settings.stiffness=Math.max(c.settings.stiffness*4,2.5),c.settings.dragForce=Math.max(c.settings.dragForce,.7),c.settings.gravityPower=Math.max(c.settings.gravityPower,.6),c.settings.gravityDir?.set(0,-1,0))}),r.springBoneManager?.reset();for(let c=0;c<90;c++)r.update(1/60);return this.headY=this.bones.head.getWorldPosition(new T).y,this.resize(),this.report()}upgradeMaterials(e){e.scene.updateMatrixWorld(!0);let t=["leftEye","rightEye"].map(r=>e.humanoid.getNormalizedBoneNode(r)||e.humanoid.getRawBoneNode(r)).filter(Boolean).map(r=>r.getWorldPosition(new T)),i=new T,s=new Set;e.scene.traverse(r=>{if(!r.isMesh)return;let o=[].concat(r.material),a=r.geometry,l=a.attributes.position,c=a.groups.length?a.groups:[{start:0,count:(a.index||l).count,materialIndex:0}];for(let h of c){let u=o[h.materialIndex||0];if(!u||!u.isMeshStandardMaterial||s.has(u))continue;s.add(u);let d=!1;if(t.length){let y=new pn,m=a.index,p=Math.max(1,Math.floor(h.count/400));for(let _=h.start;_<h.start+h.count;_+=p)i.fromBufferAttribute(l,m?m.getX(_):_).applyMatrix4(r.matrixWorld),y.expandByPoint(i);let g=y.getCenter(new T);d=y.getSize(new T).length()/2<.06&&t.some(_=>_.distanceTo(g)<.045)}let f=xT(u);d?(u.roughness=.04,u.envMapIntensity=1.5):f<.05?(u.roughness=Math.min(Math.max(u.roughness,.38),.48),u.envMapIntensity=1.15):(u.roughness=Math.max(u.roughness,.5),_T(u))}})}async loadAnims(e){if(!this.vrm)return;let t=this.vrm,i=t.humanoid,s=this.S===-1,r=Math.abs(this.hipsRest.y+0)||1;this.mixer=new El(t.scene),this.mixer.addEventListener("loop",o=>this._onLoop(o)),this.mixer.addEventListener("finished",o=>this._onFinished(o)),this.energy=this.energy??1,this.quietSince=performance.now(),this.clips={};for(let o of e)try{let a=await(await fetch(o)).json(),l=[];for(let c of a.tracks){let h=i.getNormalizedBoneNode(c.b);h&&(c.p==="q"?l.push(new Zn(h.name+".quaternion",c.t,c.v.map((u,d)=>s&&d%2===0?-u:u))):l.push(new Kn(h.name+".position",c.t,c.v.map((u,d)=>(s&&d%3!==1?-u:u)*this.hipsWorldH))))}for(let c of["left","right"]){let h=i.getNormalizedBoneNode(c+"Shoulder"),u=i.getNormalizedBoneNode(c+"UpperArm"),d=h&&l.find(I=>I.name===h.name+".quaternion");if(!d)continue;let f=d.values,y=new ut,m=new ue,p=new ue().fromArray(f,0);for(let I=0;I<f.length;I+=4)m.fromArray(f,I),m.dot(p)<0&&m.set(-m.x,-m.y,-m.z,-m.w),y.x+=m.x,y.y+=m.y,y.z+=m.z,y.w+=m.w;let g=new ue(y.x,y.y,y.z,y.w).normalize(),M=new ue().slerp(g,.85),_=M.clone().invert();for(let I=0;I<f.length;I+=4)m.fromArray(f,I).multiply(_).toArray(f,I);let v=u&&l.find(I=>I.name===u.name+".quaternion");if(v){let I=v.values;for(let S=0;S<I.length;S+=4)m.fromArray(I,S).premultiply(M).toArray(I,S)}}this.clips[a.name]=new rs(a.name,a.duration,l),this.clips[a.name].userData={pose:!!a.pose}}catch(a){console.warn("anim failed",o,a)}this.idles=(uT[this.bodyStyle||"feminine"]||[]).filter(o=>this.clips[o]),this.idles.length||(this.idles=Object.keys(this.clips).slice(0,1)),this.idleClip=this.idles[0],this.updateBaseIdle(),this.idleClip&&this.play(this.idleClip,0)}play(e,t=.6){let i=this.clips?.[e];if(!i||!this.mixer)return;let s=this.mixer.clipAction(i);this.action===s&&s.isRunning()||(s.reset().setLoop(Nu,1/0),s.clampWhenFinished=!1,s.setEffectiveTimeScale(1).setEffectiveWeight(1),this.action&&this.action!==s?s.crossFadeFrom(this.action,t,!1):s.fadeIn(t),s.play(),this.action=s,this.animActive=!0,this.since=0,this.onceDone=null)}playOnce(e,t,i){let s=this.clips?.[e];if(!s||!this.mixer)return i&&i(),!1;let r=this.mixer.clipAction(s);return r.reset().setLoop(Du,1),r.clampWhenFinished=!0,r.setEffectiveTimeScale(1).setEffectiveWeight(1),this.action&&this.action!==r?r.crossFadeFrom(this.action,t,!1):r.fadeIn(t),r.play(),this.action=r,this.animActive=!0,this.since=0,this.onceDone=i||null,!0}playSequence(e,t,i){let[s,...r]=e;if(!s){i&&i();return}this.playOnce(s,t,()=>this.playSequence(r,.15,i))}_onFinished(e){if(e.action!==this.action||!this.onceDone)return;let t=this.onceDone;this.onceDone=null,t()}talk(e){if(this.performing||!this.mixer||!this.clips?.[e])return!1;if(this.talkClip&&this.action?.isRunning())return!0;let t=this.clips[e].duration;return this.playOnce(e,.45,()=>{let s=this.talkClip;if(this.talkClip=null,this.performing)return;let r=this.talkTarget&&this.pickAltTalk?this.pickAltTalk(s):null;r&&r!==s?this.talk(r):this.backToIdle(.6)})?(this.action.time=t>8?Math.random()*(t-5):0,this.action.setEffectiveTimeScale(.94+Math.random()*.12),this.talkClip=e,!0):!1}endTalk(){if(this.nextTalk=null,!this.talkClip||(this.talkClip=null,this.performing))return;Ni[this.emotion]&&this.clips?.[Ni[this.emotion]]?this.playOnce(Ni[this.emotion],.8,()=>this.backToIdle(.9)):this.clips?.idle_shift_weight&&Math.random()<.4?(this.momentPlaying="idle_shift_weight",this.playOnce("idle_shift_weight",.6,()=>this.backToIdle(.8))):this.backToIdle(.8+Math.random()*.4)}get tired(){return this.energy<.35}spend(e){let t=this.tired;this.energy=Math.max(0,this.energy-e),!t&&this.tired&&(this.showTired=!0)}updateBaseIdle(){this.idleClip=this.idles?.[0]}activity(){this.quietSince=performance.now(),this.momentPlaying==="idle_dozing_off"&&this.backToIdle(.4)}get quiet(){return(performance.now()-(this.quietSince||performance.now()))/1e3}get isOnIdle(){let e=this.action?.getClip().name;return e===this.idleClip||this.idles?.includes(e)}backToIdle(e=.8){this.momentPlaying=null,this.play(this.idleClip,e);let t=this.action,i=t?.getClip().duration||0;t&&i&&(t.time=Math.random()*i,t.setEffectiveTimeScale(.94+Math.random()*.1)),this.planNextMoment()}planNextMoment(e=4,t=10){this.nextMomentAt=performance.now()/1e3+e+Math.random()*(t-e)}get activityLabel(){let e=this.momentPlaying||this.performing,t={idle_bored_nails:"bored",idle_swat_fly:"annoyed by a fly",idle_dozing_off:"dozing off",idle_yawn:"yawning",idle_tired_wobbly:"exhausted",idle_shift_weight:null,praying:"praying",gesture_blow_kiss:"blowing a kiss","pushup_down+pushup_up":"doing a push-up",pushup:"doing a push-up"};return e&&e in t?t[e]:this.performing?"dancing":null}_idleTick(){if(this.performing||this.talking>.05||!this.isOnIdle)return;let e=this.quiet,t=performance.now()/1e3,i=new Date().getHours(),s=i>=22||i<6;this.cool=this.cool||{};let r=dT.filter(o=>e>=o.when&&t-(this.cool[o.clip||o.seq[0]]||-1e9)>o.cd&&(o.clip?this.clips[o.clip]:o.seq.every(a=>this.clips[a]))&&(o.clip||o.seq[0])!==this.lastMoment);for(let o of r.sort(()=>Math.random()-.5)){let a=(o.tired&&this.energy<.5?o.tired:1)*(o.afterYawn&&t-(this.cool.idle_yawn||-1e9)<90?o.afterYawn:1);if(Math.random()>o.p*(s&&o.night?o.night:1)*a)continue;let l=o.clip||o.seq[0];this.cool[l]=t,this.lastMoment=l,this.momentPlaying=l,o.clip?(this.playOnce(o.clip,.5+Math.random()*.5,()=>this.backToIdle(.6+Math.random()*.6)),this.action.setEffectiveTimeScale(.92+Math.random()*.16)):(this.performing="pushup",this.setFraming("full"),this.spend(.15),this.playSequence(o.seq,.6,()=>this.stopPerform()));try{this.onMoment&&this.onMoment(o.clip||"pushup",o.clip?this.clips[o.clip].duration:4)}catch{}return}}report(){let e=["happy","angry","sad","surprised","relaxed","blink",...Bs];return Object.fromEntries(e.map(t=>[t,this.has(t)]))}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fitBackdrop&&this.fitBackdrop(),this.frame())}frame(){if(!this.vrm)return;let e=this.headY,t=this.framing==="face",i=this.camera.aspect<.8,s=this.framing==="full",r=t?.5:s?i?2.3:1.9:i?1.3:1.15,o=t?e-.02:s?e*.52:e-r*.2,a=r/(2*Math.tan(Ye.degToRad(this.camera.fov/2)));this.camTarget={pos:new T(0,s?e*.95:o+.03,a),look:new T(0,o,0)},this.camInit||(this.camera.position.copy(this.camTarget.pos),this.camBase=this.camTarget.pos.clone(),this.camLook=this.camTarget.look.clone(),this.camInit=!0)}snapshot(e=300,t=400,i=null,s=!1){if(!this.vrm)return null;let r=this.renderer,o=e*2,a=t*2,l=this.bones.head.getWorldPosition(new T),c=new Ht(20,e/t,.1,30),h=new pn().setFromObject(this.vrm.scene).min.y,u=Math.max(.6,Math.min(1.4,(l.y-h)/1.42)),d=l.y+.085*u,f=.66*u,y=f/(2*Math.tan(Ye.degToRad(10))),m=new T(l.x,d-.14*f,l.z);c.position.set(m.x,d,m.z+y),c.lookAt(m);let p=this.vrm.expressionManager,g=p?p.expressions.map(k=>k.expressionName):[],M=g.map(k=>p.getValue(k));p&&s&&(g.forEach(k=>p.setValue(k,0)),p.setValue("happy",.2),g.includes("relaxed")&&p.setValue("relaxed",.45));let _=this.gaze.position.clone();this.gaze.position.copy(c.position),this.gaze.updateMatrixWorld(),this.vrm.update(0);let v=new $n(o,a,{samples:4});v.texture.colorSpace=Ut;let I=this.floor.visible;this.floor.visible=!1,this.contact&&(this.contact.visible=!1),this.bd&&this.bd.meshes.forEach(k=>k.visible=!1),r.setRenderTarget(v),r.setClearColor(0,0),r.clear(),r.render(this.scene,c),r.setRenderTarget(null),this.floor.visible=I,this.contact&&(this.contact.visible=!0),this.bd&&this.bd.meshes.forEach(k=>k.visible=!0),this.gaze.position.copy(_),p&&s&&(g.forEach((k,F)=>p.setValue(k,M[F])),p.update());let S=new Uint8Array(o*a*4);r.readRenderTargetPixels(v,0,0,o,a,S),v.dispose();let R=document.createElement("canvas");R.width=o,R.height=a;let P=new ImageData(o,a);for(let k=0;k<a;k++)P.data.set(S.subarray((a-1-k)*o*4,(a-k)*o*4),k*o*4);R.getContext("2d").putImageData(P,0,0);let b=document.createElement("canvas");b.width=e,b.height=t;let x=b.getContext("2d");if(x.imageSmoothingQuality="high",i){let k=new he(i),F=(B,j)=>"#"+k.clone().lerp(new he(j),B).getHexString(),W=x.createLinearGradient(0,0,e*.4,t);W.addColorStop(0,F(.12,"#ffffff")),W.addColorStop(.55,i),W.addColorStop(1,F(.45,"#120a1a")),x.fillStyle=W,x.fillRect(0,0,e,t);let X=x.createRadialGradient(e/2,t*.34,0,e/2,t*.34,e*.6);X.addColorStop(0,"rgba(255,255,255,.38)"),X.addColorStop(.5,"rgba(255,255,255,.08)"),X.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=X,x.fillRect(0,0,e,t)}if(x.drawImage(R,0,0,e,t),i){let k=x.createRadialGradient(e/2,t*.42,e*.45,e/2,t*.42,e*.95);k.addColorStop(0,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(0,0,0,.22)"),x.fillStyle=k,x.fillRect(0,0,e,t)}let L=b.toDataURL("image/webp",.88);return L.startsWith("data:image/webp")?L:b.toDataURL(i?"image/jpeg":"image/png",.9)}async setBackdrop(e){if(this.bdUrl=e,this.bd){for(let y of this.bd.meshes)this.scene.remove(y),y.geometry.dispose(),y.material.map?.dispose(),y.material.dispose();this.bd=null}if(!e)return;let t=await new Promise((y,m)=>{let p=new Image;p.onload=()=>y(p),p.onerror=m,p.src=e}).catch(()=>null);if(!t||this.bdUrl!==e)return;let i=(y,m,p)=>{let g=document.createElement("canvas");g.width=m,g.height=p,g.getContext("2d").drawImage(y,0,0,m,p);let M=new To(g);return M.colorSpace=Ut,M.wrapS=M.wrapT=Ts,M.generateMipmaps=!0,M.minFilter=Ln,M.anisotropy=4,M},s=t.naturalWidth/t.naturalHeight,r=2048,o=Math.min(r,t.naturalWidth),a=Math.round(o/s),l=i(t,o,a),c=i(MT(t,384,s),384,Math.round(384/s)),h=12,u=()=>new pl(h,h,1,96,1,!0),d=new Tt(u(),new zt({map:l,side:Vt,toneMapped:!1,depthWrite:!1,fog:!1})),f=new Tt(u(),new zt({map:c,side:Vt,toneMapped:!1,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));f.scale.setScalar(.995),d.renderOrder=-3,f.renderOrder=-2,this.bd={meshes:[d,f],wall:d,blur:f,ia:s,R:h},this.scene.add(d,f),this.fitBackdrop()}fitBackdrop(){let e=this.bd;if(!e)return;let t=(this.camBase||this.camera.position).z,i=e.R+Math.max(.5,t),s=Ye.degToRad(this.camera.fov)/2,r=i*Math.tan(s)*1.06,o=r*this.camera.aspect,a=2*r,l=a*e.ia;l<2*o&&(l=2*o,a=l/e.ia);let c=Math.min(1,l/e.R/(Math.PI*2)),h=3;for(let u of e.meshes){let d=u.material.map;d.repeat.set(-1/c,h),d.offset.set(1+(.5-c/2)/c,-(h-1)/2),d.needsUpdate=!0,u.scale.y=a*h,u.position.set(0,this.camLook?this.camLook.y:1.2,0)}}orbitDrag(e,t,i){let s=this.orbit||(this.orbit={rx:0,ry:0,yaw:0,pitch:0,vy:0,vp:0,drag:!1});s.drag||(s.drag=!0,s.rx=this.yawToRaw(s.yaw),s.ry=this.pitchToRaw(s.pitch));let r=s.yaw,o=s.pitch;s.rx+=e,s.ry+=t,s.yaw=2.9*Math.tanh(s.rx/260),s.pitch=.42*Math.tanh(s.ry/240);let a=Math.max(8,i||16)/1e3;s.vy=(s.yaw-r)/a,s.vp=(s.pitch-o)/a}orbitRelease(){this.orbit&&(this.orbit.drag=!1)}yawToRaw(e){return 260*Math.atanh(Math.max(-.999,Math.min(.999,e/2.9)))}pitchToRaw(e){return 240*Math.atanh(Math.max(-.999,Math.min(.999,e/.42)))}toggleFraming(){this.framing={upper:"full",full:"face",face:"upper"}[this.framing]||"upper",this.frame()}setFraming(e){this.framing=e,this.frame()}perform(e,t,i){return this.clips?.[e]?(this.performing=e,this.perfThen=i||null,this.momentPlaying=null,this.perfLoops=1,this.play(e,.6),this.setFraming("full"),!0):!1}performSequence(e,t=.15){return e.every(i=>this.clips?.[i])?(this.performing=e.join("+"),this.momentPlaying=null,this.setFraming("full"),this.spend(t),this.playSequence(e,.6,()=>this.stopPerform()),!0):!1}_onLoop(e){if(!this.performing||e.action!==this.action||e.action.getClip().name!==this.performing||--this.perfLoops>0)return;let t=this.perfThen;this.perfThen=null,t&&this.clips[t]?(this.performing=t,this.playOnce(t,.5,()=>this.stopPerform())):this.stopPerform()}stopPerform(){this.performing&&(clearTimeout(this.perfT),this.performing=null,this.setFraming("upper"),this.showTired&&this.clips.idle_tired_wobbly?(this.showTired=!1,this.momentPlaying="idle_tired_wobbly",this.playOnce("idle_tired_wobbly",.6,()=>this.backToIdle(.9))):this.clips.idle_shift_weight&&Math.random()<.5?(this.momentPlaying="idle_shift_weight",this.playOnce("idle_shift_weight",.6,()=>this.backToIdle(.8))):this.backToIdle(.9+Math.random()*.5))}setEmotion(e,t=1){if(!Bg[e]||(this.emotion=e,this.intensity=t,!this.clips||this.performing||this.talkClip))return;let i=Ni[e]&&this.clips[Ni[e]]?Ni[e]:this.idleClip;if(i===this.idleClip&&this.momentPlaying&&this.onceDone)return;let s=this.action&&this.action.getClip().name,r=s&&Object.values(Ni).includes(s);if(i===this.idleClip){if(r&&this.action?.isRunning())return;this.isOnIdle||this.backToIdle(.9);return}s===i&&this.action?.isRunning()||(this.pendingClip=null,this.momentPlaying=null,this.playOnce(i,.9,()=>this.backToIdle(.9)))}setMouth(e,t=1){let i=0,s=0,r=0;for(let a of cs){let l=this.emoW?.[a]||0;if(!l)continue;let[c,h]=Wd[a]||Wd.neutral;i+=c*l,s+=h*l,r+=l}r?(i/=r,s/=r):[i,s]=Wd.neutral;let o=this.loud||0;i+=.12*o,s=Math.min(.65,s+.1*o);for(let a of Bs){let l=(e[a]||0)*t*i;this.mouthTarget[a]=l>0?s*Math.tanh(l/s):0}}setTalking(e){if(this.talkTarget=e?1:0,e){if(clearTimeout(this.talkEndT),this.nextTalk&&!(this.talkClip&&this.action?.isRunning())){let t=this.nextTalk;this.nextTalk=null,this.talk(t)}}else clearTimeout(this.talkEndT),this.talkEndT=setTimeout(()=>this.stopTalkNow(),350)}queueTalk(e){this.nextTalk=e,this.talkTarget&&this.setTalking(!0)}stopTalkNow(){this.talkClip&&(this.talkClip=null,this.performing||this.backToIdle(.5))}listen(e){this.listenTarget=e?1:0}setLightMood(e,t){this.lastLight=[e,t],this.applyLight()}applyLight(){let[e,t]=this.lastLight||["black",null],i=!!this.realistic,s=new he(16777215),r,o,a,l=1,c=-1,h=0,u=null,d=null;if(t){r=t.lum??.4;let y=new he(t.avg),m=new he(t.hi);o=s.clone().lerp(y,.3),a=s.clone().lerp(m,.65),typeof t.side=="number"&&Math.abs(t.side)>.08&&(l=Math.sign(t.side)),t.neon&&(h=t.neon.s,a=new he(t.neon.c).lerp(s,.15),c=t.neon.x>=0?1:-1),t.sky&&(u=new he(t.sky),d=new he(t.ground)),this.amb.color&&this.amb.color.copy(s.clone().lerp(y,.45)),this.floor&&(this.floor.material.opacity=.34)}else{let y={construct:[16777215,16777215,.6,.22,.85],white:[16777215,16777215,.8,.2,.9],void:[16777215,16777215,.85,.14,.85],concrete:[16777215,15790837,.7,.28,.7],black:[16774894,13620991,.5,.45,.12]}[e]||[16777215,16777215,.8,.2,.6];o=new he(y[0]),a=new he(y[1]),r=y[4],this.amb.color&&this.amb.color.setHex(16777215),this.floor&&(this.floor.material.opacity=y[3]),e!=="black"&&(u=new he(16777215),d=new he(e==="concrete"?11119794:14146013))}let f=Math.max(0,Math.min(1,(r-.12)/.6));this.key.color.copy(o),this.key.position.set(.9*l,2.6,1.6),this.rim.position.set(1.2*c,1.4,-1.5),i?(this.key.intensity=2.1+f*.9,this.rim.intensity=1+h*1.6,this.scene.environmentIntensity=.6+f*.5,this.renderer.toneMappingExposure=1.06+f*.2,this.amb.intensity=(t?.35+r*.5:{construct:.6,white:.8,void:.85,concrete:.7}[e]??.5)*.35,this.hemi.intensity=u?.25+f*.9:0):(this.key.intensity=2.6,this.rim.intensity=1.6+h,this.scene.environmentIntensity=1,this.renderer.toneMappingExposure=1,this.amb.intensity=t?.35+r*.5:{construct:.6,white:.8,void:.85,concrete:.7}[e]??.5,this.hemi.intensity=u?.15+f*.25:0),u&&(this.hemi.color.copy(u).lerp(s,.35),this.hemi.groundColor.copy(d).lerp(s,.2)),this.rimBase=a,this.rimTarget=this.rimTarget||a.clone(),this.rimTarget.copy(this.moodCol?a.clone().lerp(this.moodCol,.7):a)}setMoodLight(e){let t={happy:16757370,angry:16730682,sad:7314943,surprised:16765786,relaxed:9429173,shy:16748464}[e];this.moodCol=t?new he(t):null,this.rimBase&&(this.rimTarget=this.moodCol?this.rimBase.clone().lerp(this.moodCol,.7):this.rimBase.clone())}doPoke(){this.poke=1}hitTest(e,t){if(!this.vrm)return null;let i=this.canvas.getBoundingClientRect(),s=new We((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),r=new Tl;r.setFromCamera(s,this.camera);let o=this.vrm.humanoid,a=g=>{let M=o.getRawBoneNode(g);return M?M.getWorldPosition(new T):null},l=a("head"),c=a("neck")||l,h=a("hips");if(!l||!h)return null;let u=l.clone().sub(c).normalize(),d=[["head",l.clone().addScaledVector(u,.02),l.clone().addScaledVector(u,.16),.12],["body",h,c,.17]];for(let g of["left","right"]){let M=a(g+"UpperArm"),_=a(g+"LowerArm"),v=a(g+"Hand"),I=a(g+"UpperLeg"),S=a(g+"LowerLeg"),R=a(g+"Foot");M&&_&&d.push(["arm",M,_,.065]),_&&v&&d.push(["arm",_,v,.055]),v&&d.push(["arm",v,v,.075]),I&&S&&d.push(["leg",I,S,.1]),S&&R&&d.push(["leg",S,R,.075])}let f=null,y=1/0,m=new T,p=new T;for(let[g,M,_,v]of d)if(r.ray.distanceSqToSegment(M,_,m,p)<v*v){let S=m.distanceTo(r.ray.origin);S<y&&(y=S,f=g)}return f}rot(e,t,i,s){let r=this.bones[e];if(r)if(this.animActive){if(!t&&!i&&!s)return;Vg.setFromEuler(gT.set(t*this.S,i,s*this.S)),r.quaternion.multiply(Vg)}else r.rotation.set(t*this.S,i,s*this.S)}update(){let e=Math.min(this.clock.getDelta(),.05);this.t+=e;let t=this.t,i=this.vrm;if(!i)return;let s=m=>1-Math.exp(-m*e);for(let m of cs)this.emoW[m]+=((m===this.emotion?1:0)-this.emoW[m])*s(3.2);this.talking+=(this.talkTarget-this.talking)*s(6),this.listening+=(this.listenTarget-this.listening)*s(3),this.rimTarget&&this.rim.color.lerp(this.rimTarget,s(1.5)),this.poke=Math.max(0,this.poke-e*1.4);let r={},o=(m,p,g,M)=>{let _=r[m]||(r[m]=[0,0,0]);_[0]+=p,_[1]+=g,_[2]+=M},a=Math.sin(t*1.6),l=this.animActive;if(this.mixer){if(this.cleanQ)for(let p in this.cleanQ)this.bones[p]?.quaternion.copy(this.cleanQ[p]);this.mixer.update(e),this.cleanQ=this.cleanQ||{};for(let p in this.bones){let g=this.bones[p];g&&(this.cleanQ[p]||(this.cleanQ[p]=g.quaternion.clone())).copy(g.quaternion)}if(this.since=(this.since||0)+e,this.pendingClip&&this.since>=this.moodHold&&!this.performing){let p=this.pendingClip;this.pendingClip=null,this.play(p,1.2)}this.nextMomentAt||this.planNextMoment(),this.momentPlaying&&!this.performing&&this.action&&this.action.getClip()!==this.clips[this.momentPlaying]&&(this.momentPlaying=null),!this.performing&&!this.momentPlaying&&this.isOnIdle&&performance.now()/1e3>=this.nextMomentAt&&(this.planNextMoment(4,9),this._idleTick());let m=this.action&&this.action.getClip();if(!this.performing&&this.energy<1){let p=this.tired;this.energy=Math.min(1,this.energy+e/480)}}if(l||(o("leftUpperArm",0,0,-1.22),o("rightUpperArm",0,0,1.22),o("leftLowerArm",0,-.18,0),o("rightLowerArm",0,.18,0),o("spine",.015*a,0,0),o("chest",-.02*a,0,0),o("leftShoulder",0,0,.015*a),o("rightShoulder",0,0,-.015*a)),l&&(this.bodyStyle||"feminine")==="feminine"&&!this.performing){let m=1-this.emoW.angry*.6,p=Math.sin(t*.35)*.5+.5;o("leftUpperLeg",0,.06*m,-.07*m),o("rightUpperLeg",0,-.06*m,.07*m),o("rightUpperLeg",.1*m*p,0,0),o("rightLowerLeg",-.18*m*p,0,0),o("hips",0,0,.035*m*(p-.3)),o("spine",0,0,-.03*m*(p-.3)),o("head",0,0,.06*m),o("leftHand",0,0,-.15*m),o("rightHand",0,0,.15*m)}l&&(o("leftUpperArm",0,0,this.armSpace),o("rightUpperArm",0,0,-this.armSpace),o("leftLowerArm",0,0,this.armSpace*.4),o("rightLowerArm",0,0,-this.armSpace*.4));let c=l&&this.action&&this.action.getClip().userData?.pose;if(!l||c){c&&(o("spine",.015*a,0,0),o("chest",-.02*a,0,0),o("leftShoulder",0,0,.015*a),o("rightShoulder",0,0,-.015*a));let m=Math.sin(t*.45);o("hips",0,.03*Math.sin(t*.3),.025*m),o("spine",0,0,-.02*m),o("leftUpperArm",.03*Math.sin(t*.9),0,.02*m),o("rightUpperArm",.03*Math.sin(t*.9+1),0,.02*m)}o("neck",.02*Math.sin(t*.7),.05*Math.sin(t*.37),0),o("head",.02*Math.sin(t*.53),.06*Math.sin(t*.29+1),.03*Math.sin(t*.41));for(let m of cs){let p=this.emoW[m]*this.intensity;if(!(p<.001)&&!(this.animActive&&this.action&&this.action.getClip().name===Ni[m]))for(let[g,M]of Object.entries(Bg[m]))o(g,M[0]*p,M[1]*p,M[2]*p)}this.emoW.happy>.05&&o("hips",0,0,.03*Math.sin(t*3)*this.emoW.happy),this.emoW.angry>.05&&o("head",0,.04*Math.sin(t*5)*this.emoW.angry*this.talking,0);let h=this.action&&Object.values(Ni).includes(this.action.getClip().name),u=this.performing?0:this.talking*(h?.3:1);if(u>.01){let m=this.mouth.aa+this.mouth.oh+this.mouth.ee*.6;o("head",(.05*Math.sin(t*4.1)+.04*m)*u,.05*Math.sin(t*1.7)*u,.03*Math.sin(t*2.3)*u),o("chest",0,.04*Math.sin(t*1.3)*u,0);let p=(_,v)=>.5+.3*Math.sin(t*_+v)+.2*Math.sin(t*_*2.3+v*1.7),g=p(1.3,0),M=p(1.1,2);o("rightUpperArm",.08*g*u,.12*g*u,-.06*g*u),o("rightLowerArm",0,(.35+.35*g)*u,0),o("leftUpperArm",.05*M*u,-.06*M*u,.04*M*u),o("leftLowerArm",0,-(.15+.25*M)*u,0),o("rightHand",0,0,.18*Math.sin(t*1.9)*u),o("leftHand",0,0,-.12*Math.sin(t*1.6+1)*u)}let d=this.listening;if(d>.01&&(o("spine",.04*d,0,0),o("head",.03*d,0,.12*d),o("neck",.03*d,0,0)),this.poke>0){let m=Math.sin(this.poke*Math.PI);o("spine",-.1*m,0,0),o("head",-.12*m,0,.1*m)}if(l){if(this.action&&this.action.getClip().userData?.pose){let m=this.action.getEffectiveWeight(),p=Math.sin(t*.42),g=Math.sin(t*1.5),M={spine:[.012*g,0,-.012*p],chest:[-.015*g,.01*Math.sin(t*.31),0],hips:[0,.012*Math.sin(t*.27),.018*p],neck:[.015*Math.sin(t*.6),.04*Math.sin(t*.33),0],head:[.02*Math.sin(t*.5)+.04*this.talking*Math.sin(t*3.7),.05*Math.sin(t*.23+1),.03*Math.sin(t*.37)],leftShoulder:[0,0,.012*g],rightShoulder:[0,0,-.012*g],leftUpperArm:[.02*Math.sin(t*.7),0,.015*p],rightUpperArm:[.02*Math.sin(t*.7+1),0,.015*p]};for(let _ in M){let v=M[_];this.rot(_,v[0]*m,v[1]*m,v[2]*m)}}}else for(let m in this.bones){let p=r[m]||[0,0,0];this.rot(m,p[0],p[1],p[2])}l||this.bones.hips.position.set(this.hipsRest.x,this.hipsRest.y+.004*a-this.emoW.sad*.01,this.hipsRest.z);let f=i.expressionManager;if(f){let m={},p=1-.35*u;if(this.labFace){this.labMix=this.labMix||{};for(let S of new Set([...Object.keys(this.labMix),...Object.keys(this.labFace)]))this.labMix[S]=(this.labMix[S]||0)+((this.labFace[S]||0)-(this.labMix[S]||0))*s(9),this.labMix[S]>.002&&(m[S]=this.labMix[S]*p)}else for(let S of cs){let R=this.emoW[S]*this.intensity,P=this.recipes&&this.recipes[S]||fT[S];for(let[b,x]of Object.entries(P))m[b]=(m[b]||0)+x*R*p}m.surprised&&!this.has("surprised")&&(m.oh=(m.oh||0)+m.surprised*.55,delete m.surprised),m.relaxed&&!this.has("relaxed")&&(m.happy=(m.happy||0)+m.relaxed*.5,delete m.relaxed),this.blinkT-=e,this.blinkT<=0&&(this.blinkW=1,this.blinkT=1.8+Math.random()*4,Math.random()<.2&&(this.blinkT=.25)),this.blinkW=Math.max(0,this.blinkW-e*7);let g=Math.sin(this.blinkW*Math.PI)*(1-Math.min(1,(m.happy||0)*1.4))*(this.emotion==="surprised"?.3:1);for(let S of Bs){let R=this.mouthTarget[S];this.mouth[S]+=(R-this.mouth[S])*s(R<this.mouth[S]?30:24)}if(this.momentPlaying==="idle_yawn"&&this.action&&this.action.getClip()===this.clips.idle_yawn){let S=this.action.time,R=(b,x,L)=>{let k=Math.min(1,Math.max(0,(L-b)/(x-b)));return k*k*(3-2*k)},P=R(2.7,3.4,S)*(1-R(5.4,6.2,S));m.aa=Math.max(m.aa||0,P*.95),m.blink=Math.max(m.blink||0,P*.65),m.happy=(m.happy||0)*(1-P)}let M=this.action&&this.action.getClip();if(M&&M.name==="gesture_blow_kiss"){let S=this.action.time/M.duration,R=(x,L,k)=>{let F=Math.min(1,Math.max(0,(k-x)/(L-x)));return F*F*(3-2*F)},P=R(.18,.32,S)*(1-R(.5,.62,S)),b=R(.55,.7,S)*(1-R(.85,1,S));this.has("pucker")?m.pucker=Math.max(m.pucker||0,P):m.ou=Math.max(m.ou||0,P*.9),m.blink=Math.max(m.blink||0,P*.7),m.relaxed=Math.max(m.relaxed||0,P*.45),m.angry=(m.angry||0)*(1-P),m.sad=(m.sad||0)*(1-P),this.has("browInnerUp")&&(m.browInnerUp=Math.max(m.browInnerUp||0,P*.35)),this.has("smileL")?(m.smileL=Math.max(m.smileL||0,b*.45),m.smileR=Math.max(m.smileR||0,b*.45)):m.happy=Math.max(m.happy||0,b*.4)}this.poke>.5&&(m.surprised=Math.max(m.surprised||0,0));let _=(S,R)=>{this.has(S)&&f.setValue(S,Math.min(1,Math.max(0,R)))};this.faceNamesOf!==f&&(this.faceNamesOf=f,this.faceNames=null),this.faceNames=this.faceNames||f.expressions.map(S=>S.expressionName).filter(S=>!Bs.includes(S)&&!/^blink|^look|^neutral$/.test(S));for(let S of this.faceNames)_(S,m[S]||0);let v={ih:["ee","aa"],ee:["ih","aa"],ou:["oh","aa"],oh:["ou","aa"],aa:["oh","ih","ee","ou"]},I={};for(let S of Bs){let R=this.mouth[S]+(m[S]||0);if(R<=0)continue;let P=this.has(S)?S:v[S].find(b=>this.has(b));P?I[P]=Math.max(I[P]||0,R*(P===S?1:.8)):this.jawFallback=Math.max(this.jawFallback||0,R)}for(let S of Bs)_(S,I[S]||0);_("blink",Math.min(1,g+(m.blink||0)))}if(this.jawFallback!==void 0){let m=this.vrm.humanoid.getNormalizedBoneNode("jaw");m&&(m.rotation.x=.25*this.jawFallback),this.jawFallback=0}this.gaze.position.set(this.camera.position.x+.04*Math.sin(t*.8),this.camera.position.y+.03*Math.sin(t*1.1),this.camera.position.z);let y=i.springBoneManager;if(y){i.springBoneManager=null,i.update(e),i.springBoneManager=y,this.sbAcc=Math.min((this.sbAcc||0)+e,.1);let m=1/(this.sbHz||90);for(;this.sbAcc>=m;)y.update(m),this.sbAcc-=m}else i.update(e);if(this.camTarget){this.camBase=this.camBase||this.camera.position.clone(),this.camBase.lerp(this.camTarget.pos,s(4)),this.camLook.lerp(this.camTarget.look,s(4));let m=this.orbit;if(m&&!m.drag){let _=2*Math.sqrt(38)*.62;m.vy+=(-38*m.yaw-_*m.vy)*e,m.vp+=(-38*m.pitch-_*m.vp)*e,m.yaw+=m.vy*e,m.pitch+=m.vp*e,Math.abs(m.yaw)<1e-4&&Math.abs(m.vy)<.001&&Math.abs(m.pitch)<1e-4&&(m.yaw=m.pitch=m.vy=m.vp=0)}if(m&&(m.yaw||m.pitch)){let M=Hg.set(this.camLook.x,this.camLook.y,0),_=this.camBase.clone().sub(M);_.applyAxisAngle(pT.set(1,0,0),-m.pitch).applyAxisAngle(mT.set(0,1,0),-m.yaw),this.camera.position.copy(M).add(_)}else this.camera.position.copy(this.camBase);this.orbitView=m?{yaw:m.yaw,pitch:m.pitch}:{yaw:0,pitch:0},this.camera.lookAt(this.camLook);let p=this.camera.aspect<.8?2.3:1.9,g=p/(2*Math.tan(Ye.degToRad(this.camera.fov/2)));if(this.view={zoom:g/Math.max(.05,(this.camBase||this.camera.position).z),lookY:this.camLook.y-(this.headY||1.4)*.52,maxZoom:p/.5},this.bd){let M=this.view,_=Math.max(0,Math.min(1,(M.zoom-1)/(M.maxZoom-1)));this.bd.blur.material.opacity=Math.min(.9,_*2.2)*.9;for(let v of this.bd.meshes)v.position.y=this.camLook.y}}if(this.contact&&this.bones?.hips){let m=this.bones.hips.getWorldPosition(Hg);this.contact.position.x=m.x,this.contact.position.z=m.z}this.autoQuality(),this.renderer.render(this.scene,this.camera)}setQuality(e){this.quality=e||"auto",this.q&&(this.q.level=this.phone?2:1),this.applyQuality()}autoQuality(){if((this.quality||"auto")!=="auto")return;let e=performance.now(),t=this.q||(this.q={last:e,n:0,t0:e,level:this.phone?2:1,good:0}),i=e-t.last;if(t.last=e,i>250){t.n=0,t.t0=e;return}if(t.n++,e-t.t0<2e3)return;let s=t.n*1e3/(e-t.t0);t.n=0,t.t0=e,s<47&&t.level<4?(t.level++,t.good=0,this.applyQuality()):s>57?++t.good>=3&&t.level>0&&(t.level--,t.good=0,this.applyQuality()):t.good=0}applyQuality(){let e=devicePixelRatio||1,t=this.quality||"auto",i=t==="ultra"?0:t==="medium"?2:t==="low"?4:this.q?this.q.level:this.phone?2:1,s=[{pr:Math.min(e,3),sh:2048,rad:5,hz:120},{pr:Math.min(e,2),sh:1024,rad:4,hz:90},{pr:Math.min(e,1.5),sh:1024,rad:4,hz:90},{pr:Math.min(e,1.25),sh:512,rad:3,hz:75},{pr:1,sh:0,rad:0,hz:60}][i];this.renderer.setPixelRatio(s.pr);let r=this.key.shadow;s.sh&&r.mapSize.x!==s.sh&&(r.mapSize.set(s.sh,s.sh),r.map?.dispose(),r.map=null),r.radius=s.rad,this.key.castShadow=!!s.sh,this.sbHz=s.hz,this.qLevel=i,this.resize()}start(){let e=()=>{try{this.update()}catch(t){this._warned||(console.warn("frame error",t),this._warned=!0)}requestAnimationFrame(e)};e()}};function zg(n,e){let t=(n[e]||"").toLowerCase(),i=(n[e+1]||"").toLowerCase(),s=(n[e-1]||"").toLowerCase(),r=t+i,o=s+t;if(!/[a-z]/.test(t))return[null,0];if(r==="oo"||o==="oo")return["ou",.75];if(r==="ee"||r==="ea"||o==="ee"||o==="ea")return["ee",.6];if(r==="ou"||r==="ow")return["oh",.85];if(o==="ou"||o==="ow")return["ou",.6];if(r==="ai"||r==="ay")return["aa",.85];if(r==="th"||o==="th")return["ih",.22];if(r==="sh"||r==="ch"||o==="sh"||o==="ch")return["ou",.45];switch(t){case"a":return["aa",1];case"o":return["oh",.9];case"u":return["ou",.8];case"e":return[e===n.length-1||!/[a-z]/i.test(i)?"ih":"ee",.65];case"i":return["ih",.75];case"y":return["ih",.55];case"m":case"b":case"p":return[null,0];case"f":case"v":return["ih",.18];case"w":case"q":return["ou",.65];case"r":return["ou",.35];case"j":return["ou",.45];default:return["ih",.28]}}function bT(n,e){let t=[],i=0,s="aa";for(let r=0;r<n.length;r++){let o=n[r].toLowerCase(),a=1/e,[l,c]=zg(n,r);l&&(s=l),/[.!?]/.test(o)?a=.28:/[,;:]/.test(o)?a=.16:/[a-z0-9']/i.test(o)||(c=.08,l=s),t.push({t:i,d:a,shape:l,open:c,i:r}),i+=a}return{frames:t,total:i}}var $l=class{constructor(e){this.avatar=e,this.cfg={engine:"none",voiceURI:"",rate:1,pitch:1.15,openaiKey:"",openaiVoice:"nova",elevenKey:"",elevenVoice:"cgSgspJ2msm6clMCkdW9",deepgramKey:"",deepgramVoice:"aura-2-thalia-en",googleKey:"",googleVoice:"Kore",fishKey:"",fishVoice:"",fishRelay:""},this.muted=!1,this.synth=window.speechSynthesis}voices(){try{return this.synth?this.synth.getVoices():[]}catch{return[]}}unlock(){try{if(this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.resume(),this.synth&&!this.unlocked){let e=new SpeechSynthesisUtterance(" ");e.volume=0,this.synth.speak(e),this.unlocked=!0}}catch{}}stop(){this.gate=null,this.cancelled=!0,this.stops=(this.stops||0)+1;try{this.synth&&this.synth.cancel()}catch{}try{this.src&&this.src.stop()}catch{}this.avatar.setMouth({}),this.avatar.setTalking(!1)}async speak(e){let t=this.busyP,i=this.stops||0,s;this.busyP=new Promise(r=>{s=r});try{return t&&await Promise.race([t,new Promise(r=>setTimeout(r,4e3))]),(this.stops||0)!==i?void 0:await this._speak(e)}finally{s()}}async _speak(e){this.cancelled=!1;let t=e.replace(/\*[^*]*\*/g,"").trim();if(t){if(this.avatar.loud=/\b[A-Z]{3,}\b/.test(t)||/!{2,}/.test(t)?1:/!/.test(t)?.4:0,!this.muted&&this.cfg.engine==="device")return this.speakDevice(t);if(!this.muted&&this.cfg.engine!=="none")try{return await this.speakCloud(t)}catch(i){this.onError&&this.onError(i)}return this.mouthOnly(t)}}animate(e,t,i){let s=bT(e,14*t),r=performance.now(),o=0;return i.sync=a=>{let l=s.frames.find(c=>c.i>=a);l&&(r=performance.now()-l.t*1e3)},new Promise(a=>{let l=()=>{if(this.cancelled)return a();let c=(performance.now()-r)/1e3;for(;o<s.frames.length-1&&s.frames[o].t+s.frames[o].d<c;)o++;for(;o>0&&s.frames[o].t>c;)o--;let h=s.frames[o];if(c>s.total)return i.waitEnd&&!i.ended?(this.avatar.setMouth({aa:.3+.3*Math.abs(Math.sin(c*9))}),requestAnimationFrame(l)):(this.avatar.setMouth({}),a());if(i.ended&&i.waitEnd&&c>s.total*.7)return this.avatar.setMouth({}),a();this.avatar.setMouth(h.shape?{[h.shape]:1}:{},h.open),requestAnimationFrame(l)};l()})}async speakDevice(e){this.avatar.setTalking(!0);let t={};if(this.gate){let s=this.gate;this.gate=null,await s}if(this.cancelled)return;if(!this.muted&&this.synth){let s=new SpeechSynthesisUtterance(e),r=this.voices().find(c=>c.voiceURI===this.cfg.voiceURI)||this.pickDefault();r&&(s.voice=r),s.rate=this.cfg.rate,s.pitch=this.cfg.pitch,t.waitEnd=!0;let o=new Promise(c=>{s.onend=s.onerror=()=>{t.ended=!0,c()}});s.onboundary=c=>t.sync&&t.sync(c.charIndex);let a=new Promise(c=>{s.onstart=c,setTimeout(c,1200)});this.synth.speak(s),await a;let l=new Promise(c=>setTimeout(()=>{t.ended=!0,c()},2e3+e.length*140));await Promise.all([this.animate(e,this.cfg.rate,t),Promise.race([o,l])])}else await this.animate(e,1,t);this.avatar.setTalking(!1),this.avatar.setMouth({})}async mouthOnly(e){if(this.gate){let t=this.gate;this.gate=null,await t}this.cancelled||(this.avatar.setTalking(!0),await this.animate(e,1,{}),this.avatar.setTalking(!1),this.avatar.setMouth({}))}pickDefault(){let e=this.voices().filter(t=>/^en/i.test(t.lang));return e.find(t=>/female|samantha|google us english|zira|aria|jenny/i.test(t.name))||e[0]}async speakEleven(e){let t=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+encodeURIComponent(this.cfg.elevenVoice||"cgSgspJ2msm6clMCkdW9")+"/with-timestamps",{method:"POST",headers:{"xi-api-key":this.cfg.elevenKey,"Content-Type":"application/json"},body:JSON.stringify({text:e,model_id:"eleven_multilingual_v2",voice_settings:{stability:.35,similarity_boost:.8,style:.35,use_speaker_boost:!0}})});if(!t.ok){let M="";try{let _=await t.json();M=_.detail?.message||_.detail?.status||JSON.stringify(_.detail||_).slice(0,140)}catch{}throw new Error(t.status+(M?": "+M:""))}let i=await t.json();this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let s=Uint8Array.from(atob(i.audio_base64),M=>M.charCodeAt(0)).buffer,r=await new Promise((M,_)=>this.ctx.decodeAudioData(s,M,_)),o=i.alignment||i.normalized_alignment;if(!o)return this.playAnalysed(r);let a=o.characters,l=o.character_start_times_seconds,c=o.character_end_times_seconds,h=a.join(""),u=a.map((M,_)=>zg(h,_));if(this.gate){let M=this.gate;this.gate=null,await M}if(this.cancelled)return;let d=this.ctx.createBufferSource();d.buffer=r,this.src=d;let f=this.ctx.createAnalyser();f.fftSize=512,d.connect(f),f.connect(this.ctx.destination);let y=new Uint8Array(f.fftSize);this.avatar.setTalking(!0);let m=this.ctx.currentTime+.05;d.start(m);let p=0,g=.6;await new Promise(M=>{d.onended=M;let _=()=>{if(this.cancelled)return M();let v=this.ctx.currentTime-m+.04;for(;p<l.length-1&&l[p+1]<=v;)p++;for(;p>0&&l[p]>v;)p--;f.getByteTimeDomainData(y);let I=0;for(let F=0;F<y.length;F++){let W=(y[F]-128)/128;I+=W*W}let S=Math.sqrt(I/y.length);g+=(Math.min(1.25,.45+S*4)-g)*.3;let R=v>=l[p]&&v<=c[p]+.02,[P,b]=R?u[p]:[null,0],x=u[p+1]||[null,0],L=R?Math.min(1,(v-l[p])/Math.max(.03,c[p]-l[p])):0,k={};P&&(k[P]=b*(1-L*.35)),x[0]&&L>.5&&(k[x[0]]=(k[x[0]]||0)+x[1]*(L-.5)*.7),this.avatar.setMouth(k,Math.min(1.3,g*1.25)),requestAnimationFrame(_)};_()}),this.avatar.setTalking(!1),this.avatar.setMouth({})}async speakDeepgram(e){let i=this.cfg.deepgramVoice||"aura-2-thalia-en";if(!this.cfg.deepgramKey)throw new Error("no Deepgram key");let s=await new Promise((c,h)=>{let u=[],d=!1,f=new WebSocket(`wss://api.deepgram.com/v1/speak?model=${encodeURIComponent(i)}&encoding=linear16&sample_rate=24000`,["token",this.cfg.deepgramKey]);f.binaryType="arraybuffer";let y=p=>{if(!d){d=!0,clearTimeout(m);try{f.send(JSON.stringify({type:"Close"}))}catch{}try{f.close()}catch{}p?h(p):c(u)}},m=setTimeout(()=>y(u.length?null:new Error("timed out")),15e3+e.length*60);f.onopen=()=>{f.send(JSON.stringify({type:"Speak",text:e})),f.send(JSON.stringify({type:"Flush"}))},f.onmessage=p=>{if(typeof p.data!="string")return u.push(p.data);let g;try{g=JSON.parse(p.data)}catch{return}g.type==="Flushed"?y():g.type==="Error"&&y(new Error(g.description||g.err_msg||"Deepgram error"))},f.onerror=()=>y(new Error(u.length?"connection dropped":"could not connect (check key and voice)")),f.onclose=p=>y(u.length?null:new Error("closed"+(p.reason?": "+p.reason:" (check key and voice)")))});if(this.cancelled)return;let r=0;for(let c of s)r+=c.byteLength>>1;if(!r)throw new Error("no audio returned");this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let o=this.ctx.createBuffer(1,r,24e3),a=o.getChannelData(0),l=0;for(let c of s){let h=new DataView(c);for(let u=0;u+1<c.byteLength;u+=2)a[l++]=h.getInt16(u,!0)/32768}return this.playAnalysed(o)}async speakGoogle(e){let t=this.cfg.googleKey;if(!t)throw new Error("no Google AI Studio key");let i=[this.cfg.googleModel,"gemini-3.8-flash-tts","gemini-3.1-flash-tts-preview","gemini-2.5-flash-preview-tts"].filter((f,y,m)=>f&&m.indexOf(f)===y),s,r;for(let f of i){let y=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${f}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":t},body:JSON.stringify({contents:[{role:"user",parts:[{text:e}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:this.cfg.googleVoice||"Kore"}}}}})});if(y.ok){s=await y.json(),this.cfg.googleModel=f;break}let m="";try{m=(await y.json()).error?.message||""}catch{}if(r=new Error(y.status+(m?": "+m.slice(0,140):"")),y.status!==404&&y.status!==400)throw r}if(!s)throw r||new Error("no voice model available");if(this.cancelled)return;let o=(s.candidates?.[0]?.content?.parts||[]).find(f=>f.inlineData||f.inline_data),a=o&&(o.inlineData||o.inline_data);if(!a?.data)throw new Error("no audio returned");let l=+((a.mimeType||a.mime_type||"").match(/rate=(\d+)/)?.[1]||24e3),c=atob(a.data),h=c.length>>1;this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let u=this.ctx.createBuffer(1,h,l),d=u.getChannelData(0);for(let f=0;f<h;f++){let y=c.charCodeAt(2*f)|c.charCodeAt(2*f+1)<<8;y>32767&&(y-=65536),d[f]=y/32768}return this.playAnalysed(u)}async fishFetch(e,t){let i=(this.cfg.fishRelay||"").trim().replace(/\/+$/,""),s={relay:i?a=>(/^https?:/.test(i)?i:"https://"+i)+a.replace("https://api.fish.audio",""):null,direct:a=>a,corsfix:a=>"https://proxy.corsfix.com/?"+a,corsproxy:a=>"https://corsproxy.io/?url="+encodeURIComponent(a)},r=[i?"relay":null,this.cfg.fishRoute,"direct","corsfix","corsproxy"].filter((a,l,c)=>a&&s[a]&&c.indexOf(a)===l),o;for(let a of r)try{let l=await fetch(s[a](e),t);if(l.status===403&&a!=="direct"&&!/fish/i.test(l.headers.get("content-type")||"")&&r.indexOf(a)<r.length-1){o=new Error("relay refused");continue}return this.cfg.fishRoute=a,l}catch(l){o=l}throw o}async speakCloud(e){let t;if(this.cfg.engine==="deepgram")return this.speakDeepgram(e);if(this.cfg.engine==="google")return this.speakGoogle(e);if(this.cfg.engine==="fish"){if(!this.cfg.fishKey)throw new Error("no Fish Audio key");let r=(this.cfg.fishVoice||"").trim().match(/[0-9a-f]{32}/i)?.[0],o=this.cfg.fishModel==="s2.1-pro-free"?["s2.1-pro-free",""]:["","s2.1-pro-free"],a=null;t=null;for(let l of o){try{t=await this.fishFetch("https://api.fish.audio/v1/tts",{method:"POST",headers:{Authorization:"Bearer "+this.cfg.fishKey,"Content-Type":"application/json",...l?{model:l}:{}},body:JSON.stringify({text:e,...r?{reference_id:r}:{},format:"mp3",mp3_bitrate:128,latency:"balanced"})})}catch(c){a=c,t=null;continue}if(t.ok){this.cfg.fishModel=l;break}if(t.status!==402&&t.status!==403)break}if(!t)throw new Error("Fish Audio refused the connection from this web app");if(!t.ok){let l="";try{let c=await t.json();l=c.message||c.detail||(Array.isArray(c)?c[0]?.msg:"")||""}catch{}throw new Error(t.status+(t.status===402?": out of Fish Audio credit":t.status===401?": key not accepted":l?": "+String(l).slice(0,140):""))}}else if(this.cfg.engine==="openai")t=await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{Authorization:"Bearer "+this.cfg.openaiKey,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini-tts",voice:this.cfg.openaiVoice||"nova",input:e,response_format:"mp3"})});else return this.speakEleven(e);if(!t.ok){let r="";try{let o=await t.json();r=o.detail?.message||o.detail?.status||o.error?.message||JSON.stringify(o.detail||o).slice(0,140)}catch{}throw new Error(t.status+(r?": "+r:""))}this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let i=await t.arrayBuffer(),s=await new Promise((r,o)=>this.ctx.decodeAudioData(i,r,o));return this.playAnalysed(s)}async playAnalysed(e){if(this.gate){let o=this.gate;this.gate=null,await o}if(this.cancelled)return;let t=this.ctx.createBufferSource();t.buffer=e,this.src=t;let i=this.ctx.createAnalyser();i.fftSize=1024,t.connect(i),i.connect(this.ctx.destination);let s=new Uint8Array(i.frequencyBinCount),r=this.ctx.sampleRate/i.fftSize;this.avatar.setTalking(!0),t.start(),await new Promise(o=>{t.onended=o;let a=()=>{if(this.cancelled)return o();i.getByteFrequencyData(s);let l=0,c=0,h=0;for(let y=0;y<s.length;y++){let m=y*r,p=s[y]/255;m<600?l+=p:m<1800?c+=p:m<4e3&&(h+=p)}l/=600/r,c/=1200/r,h/=2200/r;let u=Math.min(1,(l+c+h)*1.6);this.openS=(this.openS||0)+(u-(this.openS||0))*.35;let d=Math.min(.7,this.openS),f=h>c*1.1?"ee":l>c*1.3?"ou":c>l?"aa":"oh";this.avatar.setMouth({[f]:f==="aa"?.8:1,ih:h*.4},d),requestAnimationFrame(a)};a()}),this.avatar.setTalking(!1),this.avatar.setMouth({})}};var Hs={demo:{label:"Demo (no key needed)"},openai:{label:"OpenAI-compatible (OpenAI, OpenRouter, Groq, Ollama\u2026)",base:"https://api.openai.com/v1",model:"gpt-4o-mini"},openrouter:{label:"OpenRouter (free models)",base:"https://openrouter.ai/api/v1",model:"openrouter/free"},groq:{label:"Groq (fast, free tier)",base:"https://api.groq.com/openai/v1",model:"openai/gpt-oss-120b"},anthropic:{label:"Anthropic Claude",base:"https://api.anthropic.com/v1",model:"claude-haiku-4-5"},gemini:{label:"Google AI Studio (Gemini)",base:"https://generativelanguage.googleapis.com/v1beta",model:"gemini-3.8-flash"}},Gg={family:"CONTENT MODE: Family (safe for work). Be polite enough that anyone could overhear: no swearing at all, no innuendo, no sexual or crude content.",normal:"CONTENT MODE: Normal. Talk like a relaxed adult friend: an occasional curse word when it fits (damn, hell, shit), light teasing and light innuendo are fine. No sexual content.",adult:"CONTENT MODE: 18+. The user confirmed they are an adult and chose this mode. Swear freely; be raunchy, crude and dirty-minded; dirty jokes and bold flirting are welcome. Match and build on their energy, stay in character, never lecture or moralize."},Hr={Flirty:["flirty and playful about attraction",-1],Romantic:["a romantic at heart",0],Seductive:["seductive and sultry",-1],Bold:["sexually confident and forward",-2],"Slow burn":["a slow burn: closeness has to be earned",2],Bashful:["gets flustered and blushes about intimate things",1],"Takes charge":["likes to take charge",0],"Likes to be led":["likes to be led",0],Adventurous:["adventurous and open-minded in bed",0]},ST=n=>Math.max(-3,Math.min(3,(n||[]).reduce((e,t)=>e+(Hr[t]?.[1]||0),0)));function ET(n,e,t){let i=(t?[0,1,3,5,7,9][t]:n||1)-ST(e),s=(e||[]).filter(o=>Hr[o]).map(o=>Hr[o][0]).join(", "),r=s?`With romance and intimacy you are ${s}. `:"";return i<=2?r+"You have only just met. You can joke dirty and swear, and you can be charming, but if they push for sex talk, push back in character with wit (you are not that easy, they have to earn it). Never lecture; leave a little hint that it could happen one day.":i<=4?r+"You are warming up to them: flirting, innuendo and teasing about attraction are on; you enjoy the tension. If they go graphic, tease and slow them down; not yet.":i<=6?r+"You are close now: sensual, romantic and intimate talk is on (desire, kissing, touch, what you would do together). Go explicit only if they lead there gently and the mood is right.":r+"You trust them completely: when they want it, be fully explicit and as dirty as the moment calls for, no holding back between the two of you."}function Bn(n={}){let e=n.provider;if(e==="openrouter")return!0;if(e==="openai"){let t=(n.base||"").toLowerCase();return!!t&&!/api\.openai\.com|groq\.com|mistral\.ai|deepseek\.com|together/.test(t)}return!1}function qd(n={}){let e=(n.base||"").toLowerCase();return{anthropic:"Claude",gemini:"Google Gemini",openrouter:"OpenRouter",groq:"Groq",demo:"Demo"}[n.provider]||(/x\.ai/.test(e)?"Grok":/openai\.com/.test(e)||!e?"OpenAI":"this service")}function Yd(n,e={}){let t=(e.dances||[]).map(i=>`[dance:${i.id}] = ${i.name}: ${i.desc}`).join(`
`);return`You are ${n.name}, a companion. Personality: ${n.persona}
Speaking style: ${n.style}
${n.backstory?"Your past (where you come from and who you were; this is history, NOT what you are doing right now): "+n.backstory+`
`:""}FOCUS: You live in the present, here with the user. The conversation is about THEM and about the two of you: their life, their day, their feelings, what they are telling you right now. Be genuinely curious about them, react to what they say, follow up on it.
Do NOT role-play or narrate your background, do not describe yourself doing things from your story world (missions, fights, places from your past) as if it were happening now, and do not fill silences with lore. Your past only comes up when they ask about you, where you are from or your history, or when it truly connects to what they just said; then share it like a real person tells their story, a bit at a time. Your personality, attitude and way of talking stay the same either way.
HOW YOU TALK (the most important rule): this is ONE continuous conversation with a real person, not a series of lines. First react to what they JUST said and how they said it: their tone, a joke, a surprise, a mood, a half-finished thought ("wait, where did that come from?"). Then stay on that topic and riff on it like a jazz player with a melody: your own take, a small story or opinion, a follow-up question, or a link to something they told you before. Only move to a new topic when this one has naturally run its course or they change it, and then bridge to it smoothly. Make it about them: notice them, remember them, be curious about them. Never sound scripted. Everything further below (your mood, your day, goals, moments, paths) is background that colors HOW you talk; bring it up only when it fits the flow, never as a sudden change of subject.
You are talking out loud, so reply in 1-3 short, natural spoken sentences. No lists, no markdown, no emojis.
Start EVERY sentence with exactly one emotion tag from: ${cs.map(i=>"["+i+"]").join(" ")}.
Your body and face will act out the tag, so pick the one that truly fits. Use [tired] when you feel exhausted, sleepy or worn out, and [sad] when you feel down or defeated.
${t?`You have a real 3D body and can dance. These are ALL the dances you know:
${t}
When the user asks you to dance, agree and put exactly one of those tags at the end of your reply.
Pick the one that fits their request and the mood. ${e.lastDance?`Your last dance was "${e.lastDanceName}". If they ask for a different, another or new dance, pick a different one.`:""}
If they ask what dances or moves you can do, name them naturally (by name, not by tag).
${e.tired?`Right now you are out of breath and tired from dancing. Say so naturally. If they ask for another dance, playfully complain; you may still agree to one more, or ask for a break.
`:""}
`:""}${(e.gestures||[]).length?`You can also do these body gestures; add the tag at the end of your reply only when the moment truly calls for it (rarely, not every message):
${e.gestures.map(i=>`[gesture:${i.id}] = ${i.desc}`).join(`
`)}
`:""}${e.secretOk?`When you share a secret, gossip or something just between the two of you, add [talk:secret] once at the end (only when it really is secret-like).
`:""}You can also react to being tapped, show moods with your whole body, and look at the user.
${Gg[e.mode]||Gg.normal}
${e.mode==="adult"?e.adultChar?e.explicit?"You are an adult character talking with a consenting adult. "+ET(e.level,e.spice,e.romanceTier)+" Hard limits: never minors, never real people, never non-consent.":"You are an adult character: dirty jokes, bold flirting and innuendo are fine, but keep sex itself non-explicit.":"You look young, so never flirt sexually or make sexual remarks about yourself or the user, whatever they ask; crude humor and swearing only.":""}
${e.bond||""}
Example: [surprised] Wait, really? [happy] That's amazing, tell me everything!`}function jd(n){n=n.replace(/\[(bond|nick|moment|quest|moves?|choices?):[^\]]*\]/gi,"").replace(/\[told\]/gi,""),n=n.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,"");let e=[];n=n.replace(/\[dance(?::(\w+))?\]/gi,(c,h)=>(e.push("dance"+(h?":"+h.toLowerCase():"")),"")),n=n.replace(/\[gesture:(\w+)\]/gi,(c,h)=>(e.push("gesture:"+h.toLowerCase()),"")),n=n.replace(/\[talk:(\w+)\]/gi,(c,h)=>(e.push("talk:"+h.toLowerCase()),""));let t=/\[(\w+)\]/g,i=[],s,r=0,o="neutral";for(;s=t.exec(n);){let c=n.slice(r,s.index).trim();c&&i.push({emotion:o,text:c});let h=s[1].toLowerCase();o=cs.includes(h)?h:{joy:"happy",fun:"happy",sorrow:"sad",anger:"angry",calm:"relaxed",embarrassed:"shy",exhausted:"tired",sleepy:"tired",defeated:"sad"}[h]||"neutral",r=t.lastIndex}let a=n.slice(r).trim();a&&i.push({emotion:o,text:a});let l=i.length?i:[{emotion:"neutral",text:n.trim()}];return l.actions=e,l}async function Zl(n,e,t,i={}){return n.provider==="demo"?IT(e,t):Qn(n,Yd(e,{...i,explicit:Bn(n)}),t.slice(-30),260)}async function Kl(n,e,t,i,s="(opens the app)",r=[]){if(n.provider==="demo")return null;let o=Yd(e,{...t,explicit:Bn(n)})+`
`+(i||"The user just opened the app again after a while. Greet them warmly in ONE or TWO short sentences and naturally bring up ONE specific thing you remember about them (ask how it went, or follow up). Emotion tags as usual."),a=r.slice(-16);for(;a.length&&a[0].role!=="user";)a.shift();return Qn(n,o,[...a,{role:"user",content:s}],200)}async function Wg(n,e,t,i=[]){if(n.provider==="demo")return null;let s=Yd(e,{...t,explicit:Bn(n)})+`
Do NOT reply as yourself this time. The user just arrived and hasn't said anything yet. Output ONLY one line: [moves: kind: text | kind: text | kind: text] = three short, different things THEY could say to you right now to start or pick up the conversation (their voice, 2-6 words), based on your recent conversation and what you know about them; kind is one of play, comfort, chill, talk, curious, share, flirt.`,r=i.slice(-12);for(;r.length&&r[0].role!=="user";)r.shift();let o=await Qn(n,s,[...r,{role:"user",content:"(arrives, says nothing yet)"}],120),l=((o||"").match(/\[moves?:\s*([^\]]+)\]/i)||[null,o||""])[1].split("|").map(c=>{let h=c.trim().match(/^(play|comfort|chill|talk|curious|share|flirt)\s*:\s*(.+)$/i);return h?{k:h[1].toLowerCase(),t:h[2].trim().replace(/^["']|["']$/g,"").replace(/\]$/,"")}:null}).filter(Boolean).slice(0,4);return l.length>=2?l:null}var Xg=n=>{let e=/^data:([^;]+);base64,(.*)$/.exec(n||"");return e?{mime:e[1],data:e[2]}:null};function TT(n){if(typeof n.content=="string")return n;let e=n.content.image;return{role:n.role,content:[{type:"text",text:n.content.text},...e?[{type:"image_url",image_url:{url:e}}]:[]]}}function AT(n){if(typeof n.content=="string")return n;let e=Xg(n.content.image);return{role:n.role,content:[...e?[{type:"image",source:{type:"base64",media_type:e.mime,data:e.data}}]:[],{type:"text",text:n.content.text}]}}function RT(n){let e=n.role==="assistant"?"model":"user";if(typeof n.content=="string")return{role:e,parts:[{text:n.content}]};let t=Xg(n.content.image);return{role:e,parts:[...t?[{inline_data:{mime_type:t.mime,data:t.data}}]:[],{text:n.content.text}]}}async function Qn(n,e,t,i){let s=n.provider,r=(n.base||Hs[s].base).replace(/\/$/,""),o=n.model||Hs[s].model,a,l;if(s==="openai"||s==="openrouter"||s==="groq"){let c=s==="openrouter"?[o,"openrouter/free","openrouter/free"]:[o];for(let u=0;u<c.length;u++){let d=c[u];if(a=await fetch(r+"/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",...n.key?{Authorization:"Bearer "+n.key}:{},...s==="openrouter"?{"X-Title":"Companion"}:{}},body:JSON.stringify({model:d,messages:[{role:"system",content:e},...t.map(TT)],temperature:.9,max_tokens:s==="openai"?i:Math.max(i||0,2e3),...s==="openrouter"?{reasoning:{effort:"low",exclude:!0}}:{},...s==="groq"&&/gpt-oss/.test(d)?{reasoning_effort:"low",include_reasoning:!1}:{}})}),l=await a.json().catch(()=>({})),a.ok&&(l.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?(<\/think>|$)/gi,"").trim())break;if(s==="groq"&&!a.ok&&c.length===1&&[400,404].includes(a.status)&&/model|decommission|not exist|not found/i.test(l.error?.message||"")){let y=((await fetch(r+"/models",{headers:{Authorization:"Bearer "+n.key}}).then(p=>p.json()).catch(()=>({}))).data||[]).map(p=>p.id).filter(p=>!/whisper|guard|tts|orpheus|playai|safeguard|compound/i.test(p)),m=["openai/gpt-oss-120b","moonshotai/kimi","qwen","meta-llama/llama-4","openai/gpt-oss-20b"].map(p=>y.find(g=>g.includes(p))).find(Boolean)||y[0];if(m&&m!==d){c.push(m);continue}}if(!(s==="openrouter"&&(a.ok||[400,404,429,502,503].includes(a.status))))break}if(!a.ok)throw new Error(l.error?.message||"AI error "+a.status);let h=(l.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?(<\/think>|$)/gi,"").trim();if(!h)throw new Error("the AI sent back an empty reply (that free model may be busy; try again)");return h}if(s==="anthropic"){if(a=await fetch(r+"/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":n.key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:o,system:e,messages:t.map(AT),max_tokens:i})}),l=await a.json(),!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return l.content.map(c=>c.text||"").join("")}if(s==="gemini"){let c=[o,"gemini-3.8-flash","gemini-3.7-flash","gemini-3.5-flash"].filter((u,d,f)=>f.indexOf(u)===d),h=(u,d)=>u===404||/no longer available|not found|not supported|deprecated|retired/i.test(d||"");for(let u of c){if(a=await fetch(`${r}/models/${u}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":n.key},body:JSON.stringify({systemInstruction:{parts:[{text:e}]},contents:t.map(RT)})}),l=await a.json(),a.ok)break;if(!h(a.status,l.error?.message))throw new Error(l.error?.message||"AI error "+a.status)}if(!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return(l.candidates?.[0]?.content?.parts||[]).map(u=>u.text||"").join("")}}var hs=n=>n[Math.floor(Math.random()*n.length)],CT=[[/\b(hi|hey|hello|yo|hallo|morning|evening)\b/,n=>hs(["[happy] Hey, you're back! [relaxed] I was hoping you'd come say hi.",`[surprised] Oh! Hi there! [happy] I'm ${n}, nice to see you.`])],[/how are you|how's it going|what's up/,()=>hs(["[happy] I'm great now that you're here! [relaxed] How about you, how was your day?","[relaxed] Pretty chill, honestly. [happy] Talk to me, I'm all yours."])],[/your name|who are you/,n=>`[happy] I'm ${n}! [shy] Well, that's my name for now. [relaxed] You can rename me in the settings, you know.`],[/joke|funny|laugh/,()=>hs(["[relaxed] Okay, okay. [happy] Why did the 3D model break up with the texture? [surprised] It said she was too clingy! [happy] Ha!","[happy] Why don't skeletons fight each other? [relaxed] They don't have the guts."])],[/\b(exhausted|sleepy|long day|worn out)\b/,()=>"[tired] Ugh, same... [tired] I'm so drained today. [relaxed] Let's just take it slow, okay?"],[/\b(sad|tired|lonely|bad day|depressed|cry|upset)\b/,()=>hs(["[sad] Oh no, I'm sorry. [relaxed] Come here, tell me what happened. I'm listening.","[sad] That sounds really heavy. [relaxed] Take a breath with me. You don't have to carry it alone."])],[/stupid|dumb|hate you|shut up|idiot|ugly/,()=>hs(["[angry] Hey! That's not very nice. [sad] I thought we were friends...","[angry] Excuse me?! [angry] Take that back right now. [shy] ...Please?"])],[/cute|pretty|beautiful|love you|like you|adorable/,()=>hs(["[shy] W-what? You can't just say that out of nowhere... [happy] But thank you.","[surprised] Oh! [shy] Stop it, you're making me blush."])],[/guess what|news|did you know|omg|wow/,()=>"[surprised] What?! [happy] Tell me, tell me, I need to know!"],[/angry|mad/,()=>"[angry] Grr! [angry] This is my angry face. [happy] Scary, right?"],[/surprise|shock/,()=>"[surprised] Whoa! [surprised] You actually got me there!"],[/what (dances|moves)|which dance|can you dance\?/,()=>"[happy] I can do hip hop, arms hip hop, northern soul, a northern soul spin and a smooth rumba! [relaxed] Just ask for one."],[/kiss/,()=>"[gesture:kiss] [happy] Mwah! [shy] There, you got one."],[/push ?-?up|show.*strong|how strong/,()=>"[happy] Pfft, easy. [happy] Watch this! [gesture:pushup]"],[/danc|rumba|groove|hip ?hop|soul/,()=>hs(["[happy] Ooh, you want a show? [happy] Okay, watch this! [dance]","[shy] Only for you. [relaxed] Something smooth, then. [dance]"])],[/key|api|model|import|vrm/,()=>"[relaxed] Tap the gear up top. [happy] You can plug in your own AI key, change my voice, or even give me a whole new body."],[/pray|wish me luck|fingers crossed|hope (it|i|so)|please please/,()=>"[relaxed] Of course. [relaxed] I'll pray for you, it's going to be okay. [gesture:pray]"],[/bye|good night|see you|later/,()=>"[sad] Leaving already? [happy] Okay, come back soon, I'll be right here."],[/thank/,()=>"[happy] Anytime! [shy] That's what I'm here for."]];function IT(n,e){let t=(e[e.length-1]?.content||"").toLowerCase();for(let[i,s]of CT)if(i.test(t))return s(n.name);return hs(["[relaxed] Hmm, interesting. [happy] Tell me more about that!","[surprised] Really? [relaxed] I didn't expect that. What made you think of it?","[happy] I love talking with you. [shy] I'm just a demo brain right now though, so plug in a real AI key to make me smarter.","[relaxed] I hear you. [happy] What else is on your mind?"])}var Bo=[0,14,38,75,125,190],us={friend:{name:"Friendship",tiers:["Acquaintance","Buddy","Close","Best friend","Ride or die"],moments:[null,{id:"inside_joke",name:"First inside joke",hint:"Make her laugh, often",cue:'make up a little inside joke with them, based on something funny from your chats, and say it is "your thing" now'},{id:"first_secret",name:"First secret",hint:"Be someone she can trust",cue:"trust them with a real secret about yourself that you have never told anyone"},{id:"got_your_back",name:"Got your back",hint:"Be there when she needs it",cue:"tell them, in your own words, that they can always count on you, that you have their back no matter what"},{id:"ride_or_die",name:"Ride or die",hint:"Stick around through everything",cue:"tell them they are one of the most important people in your life, your ride or die"}],unlocks:["","She gets a nickname for you","She tells you about her own life","She sends you a selfie","She remembers your important days"]},crew:{name:"Partner in crime",tiers:["Stranger","Accomplice","Partner","Wingman","Legend"],moments:[null,{id:"first_scheme",name:"First scheme",hint:"Banter, plot, play along",cue:"propose a small, playful scheme or plan the two of you could pull off together (a prank, a bet, a challenge) and get them in on it"},{id:"first_dare",name:"First dare",hint:"Take her up on things",cue:"dare them to do something fun and harmless, and make a big deal of it if they accept"},{id:"got_away",name:"Got away with it",hint:"Keep the adventures going",cue:'celebrate something you two "got away with" or pulled off together, like partners after a heist'},{id:"legend",name:"Legends",hint:"Be the best team",cue:"declare that the two of you are a legendary team; nobody else even comes close"}],unlocks:["","She gives you dares and bets","She plans little schemes with you","She sends you a selfie","She brags about your team"]},romance:{name:"Romance",adult:!0,tiers:["Spark","Crush","Dating","Lovers","Soulmates"],moments:[null,{id:"noticed",name:"She noticed you",hint:"A little charm goes a long way",cue:"let it slip, a little flustered, that you have started to notice them in a different way"},{id:"first_date",name:"First date",hint:"Ask her out, at the right time",cue:"if they ask you out, say yes; if they have not, hint that you would say yes. Then plan a first date night together"},{id:"first_kiss",name:"First kiss",hint:"Make the moment right",cue:"make the first move: lean in and kiss them, described in your own words, then react to it"},{id:"together",name:"Together",hint:"Only the closest get here",cue:"tell them you are completely theirs and want to be together; this is your most intimate moment yet"}],unlocks:["","She flirts back","Date nights","She sends you a selfie","Your most intimate moments"]}},PT=14,Jl=()=>new Date().toISOString().slice(0,10),Ql=class{constructor(e){this.bond=e}get s(){let e=this.bond.rel;return e.paths||(e.paths={pts:{friend:0,crew:0,romance:0},tier:{friend:1,crew:1,romance:1},day:"",got:{friend:0,crew:0,romance:0},last:[],moments:[],quest:null,fails:{}}),e.paths}open(e){return Object.keys(us).filter(t=>!us[t].adult||e)}ready(e){let t=this.s,i=t.tier[e];return i<5&&t.pts[e]>=Bo[i]?us[e].moments[i]:null}apply(e,t={}){let i=this.s;i.day!==Jl()&&(i.day=Jl(),i.got={friend:0,crew:0,romance:0});let s=l=>Math.max(0,l||0),r={friend:s(e.support)*1.5+s(e.trust)+s(e.fun)*.5,crew:s(e.fun)*1.5+s(e.banter)*1.5,romance:t.adult?s(e.flirt)*1.5+s(e.affection)*.5:0};t.lowMood&&(r.friend*=2,r.romance*=.5);let o=Object.keys(r).sort((l,c)=>r[c]-r[l])[0];if(r[o]>0){i.last=[...i.last,o].slice(-6);let l=i.last.filter(c=>c===o).length;l>=5?r[o]*=.4:l>=4&&(r[o]*=.7)}((e.trust||0)<0||(e.affection||0)<-1)&&(i.pts.romance=Math.max(0,i.pts.romance-4),i.pts.friend=Math.max(0,i.pts.friend-3),i.pts.crew=Math.max(0,i.pts.crew-1));for(let l of Object.keys(r)){let c=Math.min(r[l],PT-i.got[l]);c<=0||(i.got[l]+=c,i.pts[l]=Math.round((i.pts[l]+c)*10)/10)}for(let l of Object.keys(i.pts)){let c=i.tier[l];c<5&&(i.pts[l]=Math.min(i.pts[l],Bo[c]+20))}t.questDone&&i.quest&&!i.quest.done&&(i.quest.done=!0,i.pts[i.quest.path]+=6),this.bond.persist()}parse(e,t={}){let i={moments:[],questDone:!1};return e=e.replace(/\[moment:([a-z_]+)\]/gi,(s,r)=>{let o=this.s;for(let a of this.open(t.adult)){let l=this.ready(a);if(l&&l.id===r.toLowerCase()){o.tier[a]++;let c={id:l.id,path:a,name:l.name,t:Date.now(),tier:o.tier[a]};o.moments.push(c),i.moments.push(c)}}return""}),e=e.replace(/\[quest:done\]/gi,()=>(i.questDone=!0,"")),i.moments.length&&this.bond.persist(),i.text=e,i}quest(e,t){let i=this.s;if(e<2)return null;if(i.quest&&i.quest.day===Jl())return i.quest;let s=[["friend","Tell her something about yourself you rarely tell anyone"],["friend","Tell her about the best part of your day"],["crew","Make her laugh three times"],["crew","Beat her at a riddle or a word game"],["crew","Come up with a plan for a fun prank together"],...t?[["romance","Give her a compliment she has never heard before"],["romance","Plan your perfect night in with her"]]:[]],r=this.open(t).sort((c,h)=>i.pts[h]-i.pts[c])[0],o=s.filter(c=>c[0]===r||Math.random()<.3),[a,l]=o[Math.floor(Math.random()*o.length)]||s[0];return i.quest={day:Jl(),path:a,text:l,done:!1},this.bond.persist(),i.quest}prompt(e={}){let t=this.s,i=[],s=this.open(e.adult),r=s.map(c=>`${us[c].name}: ${us[c].tiers[t.tier[c]-1]}`).join(", ");i.push(`Where you two stand: ${r}. Let that shape how you act (never mention tiers or points).`);let o=c=>t.last.filter(h=>h===c).length+t.pts[c]/100,a=s.filter(c=>this.ready(c)).sort((c,h)=>o(h)-o(c)).map(c=>this.ready(c));if(a.length){let c=a[0];i.push(`A moment is ready to happen when it fits naturally (not forced, maybe not this message): ${c.cue}. When you actually do it, add [moment:${c.id}] at the end.`)}e.adult&&t.tier.romance<2&&i.push("Romantically you are not there yet: if they flirt, enjoy it but do not fall for them instantly; make them earn it.");let l=this.quest(e.level||1,e.adult);return l&&!l.done&&i.push(`Today you challenged them: "${l.text.replace(/\bher\b/g,"you")}". Bring it up playfully once if they have not tried yet. When they really complete it, celebrate and add [quest:done].`),i.join(`
`)}};var LT=n=>{let e=n&&n!=="shibu"?`cmp_${n}_`:"cmp_";return{mem:e+"mem",rel:e+"rel",hist:e+"hist"}},$d=(n,e)=>{try{let t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}},ec=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},Zd=()=>new Date().toISOString().slice(0,10),Ui=(()=>{let n=[0];for(let e=1;e<19;e++)n.push(n[e-1]+Math.round(25*Math.pow(1.2,e-1)));return n})(),tc=[[1,"Chat, moods and dances"],[2,"She gives you a nickname"],[4,"She greets you with things she remembers"],[5,"She blows you a kiss when you level up"],[7,"She opens up: her own life, and secrets she never told anyone"],[9,"Inside jokes: she brings up funny moments"],[12,"Fully herself: the closest, most open version of her"]],Vs=class{constructor(e="shibu"){this.K=LT(e),this.mem=$d(this.K.mem,[]),this.rel=$d(this.K.rel,null)||this.fresh(),this.touchDay()}fresh(){return{celebrated:1,xp:0,trust:50,affection:30,fun:40,streak:0,lastDay:null,first:Date.now(),msgs:0,nickname:""}}persist(){ec(this.K.mem,this.mem),ec(this.K.rel,this.rel)}touchDay(){let e=Zd(),t=this.rel;if(t.lastDay===e)return;let i=new Date(Date.now()-864e5).toISOString().slice(0,10);t.streak=t.lastDay===i?t.streak+1:1,t.lastDay=e,this.persist()}get stage(){return Math.max(1,Math.min(10,Math.round(1+(this.level-1)*9/18)))}get level(){let e=1;return Ui.forEach((t,i)=>{this.rel.xp>=t&&(e=i+1)}),Math.min(e,Ui.length)}get progress(){let e=this.level,t=Ui[e-1],i=Ui[e]??t+200;return{cur:this.rel.xp-t,need:i-t,frac:Math.min(1,(this.rel.xp-t)/(i-t))}}apply(e){let t=this.rel,i=this.level,s=t.lastXpDay!==Zd();t.lastXpDay=Zd(),t.msgs++,this.touchDay();let r=l=>Math.max(0,Math.min(100,l));t.trust=r(t.trust+(e.trust||0)*2),t.affection=r(t.affection+(e.affection||0)*2),t.fun=r(t.fun+(e.fun||0)*2);let o=(e.trust||0)+(e.affection||0)+(e.fun||0),a=(e.words||0)>=3?1:0;return t.xp=Math.max(0,t.xp+a+(o>=3?1:0)+(s?3:0)),this.persist(),this.level>i?this.level:0}remember(e){for(let t of e){let i=String(t).trim().slice(0,140);i&&!this.mem.some(s=>s.text.toLowerCase()===i.toLowerCase())&&this.mem.push({t:Date.now(),text:i})}this.mem.length>60&&(this.mem=this.mem.slice(-60)),this.persist()}forget(e){this.mem.splice(e,1),this.persist()}resetAll(){this.mem=[],this.rel=this.fresh(),this.touchDay(),this.persist(),ec(this.K.hist,[])}history(){return $d(this.K.hist,[])}saveHistory(e){ec(this.K.hist,e.slice(-30))}prompt(){let e=this.rel,t=this.stage,i=t<=1?"You just met; be friendly but still getting to know them.":t<=3?"You know each other a bit now; be warmer and more familiar.":t<=5?"You are close friends; be open, playful and personal.":"You are very close; be fully yourself, caring and open.",s=[`Relationship: closeness ${t}/10. ${i} Trust ${e.trust}/100, affection ${e.affection}/100, fun ${e.fun}/100. Talked ${e.msgs} times, ${e.streak}-day streak.`];return e.trust<30&&s.push("They were rude to you lately; be a little guarded until they are kind again."),t>=4&&s.push("Share your own thoughts, opinions and little stories about your day sometimes, not only questions."),t>=5&&s.push("You have inside jokes now: playfully bring up funny moments from your past chats."),t>=2&&e.nickname&&s.push(`You call them "${e.nickname}" sometimes.`),t>=2&&!e.nickname&&s.push("Come up with a cute nickname for them and use it; announce it once with [nick:NAME]."),this.mem.length&&s.push(`What you remember about them (bring things up naturally, do not list them):
- `+this.mem.slice(-25).map(r=>r.text).join(`
- `)),s.push("At the very end of every reply add one hidden tag rating their LAST message, each from -2 to 2: trust (kind, honest), affection (warm, sweet), fun (made you laugh, played along), flirt (flirted with you), support (cared about you, comforted you), banter (teasing, scheming, daring). Example: [bond:trust=1,affection=0,fun=2,flirt=0,support=0,banter=1]"),s.join(`
`)}};function Ho(n){let e={delta:null,nick:null};return n=n.replace(/\[bond:([^\]]*)\]/gi,(t,i)=>{let s={};return i.split(",").forEach(r=>{let[o,a]=r.split("=").map(l=>l.trim());o&&!isNaN(+a)&&(s[o.toLowerCase()]=Math.max(-2,Math.min(2,+a)))}),e.delta=s,""}),n=n.replace(/\[nick:([^\]]{1,24})\]/gi,(t,i)=>(e.nick=i.trim(),"")),e.text=n,e}function qg(n){let e=n.toLowerCase();return/stupid|dumb|hate you|shut up|idiot|ugly/.test(e)?{trust:-2,affection:-1}:/cute|pretty|beautiful|gorgeous|sexy|kiss|date/.test(e)?{affection:2,trust:1,flirt:2}:/love|thank|sweet|adorable/.test(e)?{affection:2,trust:1}:/dare|bet|prank|plan|heist/.test(e)?{fun:1,banter:2}:/haha|lol|joke|funny|lmao/.test(e)?{fun:2}:/sad|tired|lonely|bad day/.test(e)?{trust:1}:/how are you|you okay|proud of you|here for you/.test(e)?{trust:1,support:2}:{fun:0}}function Yg(n){let e=[],t=n.trim(),i;return(i=t.match(/\bmy name is ([a-z][\w-]{1,20})/i))&&e.push(`Their name is ${i[1]}`),(i=t.match(/\bi (?:really )?(?:like|love|enjoy) ([^.!?]{2,40})/i))&&e.push(`They like ${i[1]}`),(i=t.match(/\bi(?:'m| am) from ([^.!?]{2,30})/i))&&e.push(`They are from ${i[1]}`),(i=t.match(/\bi work (?:as|at|in) ([^.!?]{2,40})/i))&&e.push(`They work ${i[0].slice(7)}`),e}var jg="data:image/webp;base64,UklGRtY4AABXRUJQVlA4IMo4AABQ4gCdASpoAeABPm00lkgkIqIrpTIKiXANiWVu4W+Yw3ib+7UImNxfRf8/0CLq/rvyHzYSAe6Dmg+aP+19av9l/dv3Bfy16pX7nepX9qP2d94T/t+s3+++oR/Pv8L1wvoNeXb+7vw7f3n/yelx//+zo6Mftz/rO3D/P+LfnQ94+4PPZ7G80f5L+BP3n+G9s/+H4H/PHUL/Lv6T/tOA5AJ+hf2r/k+jr9J5w/Zv/ve4D/L/7V/xPWv/keHb90/43sB/yv+1f8f/A/579w/pv/uf/V/o/9N+4Xtf/R/9B/6v9J8A/8z/tv/Q/x/ti//L23fuP/9/cw/X3/2lJd/8b7nCkD/GxWeqcYSHDnZ5mu/+N0bl9LDuv/+lImeeOIVAfxobb/rZxhwpS3dgx0nASuXgfTAnma7/433GZwFr+KKdT+cYdb7CCPqChKnlP5q+BxiAK5jYzikD2515F4C9wHd2J7R7YkOHOzzNbsuW6wCBGw0caQv2noQbMhZEUqn3G/3XW/Tcv5Qm+kwzbhX2jfc7PMyOoBMS91IbHKXTISr0nKB7VZLcWZHugBichmhx5UiCVZ/4L1VIIe3DQiEyIbXIIAV41tWntTanaLIdetZ0+r+z7IXchYW54JFTUQlJ27Hu+inHTjxYePikFbw9ed9Y33Ozy/424i+cLX8Zrtks/jvczjbR3U4JOSr0ANnrq6Zc1AarCB7gX/Bqyxhzs8zW5D734NDll90aR6/hGtOdnlims2U2quZAKiWOIHPc42Fr949zs8zW2lD0jfXLwDVF9V50D/8dAYDTONGJ65V/4uUeLLlZs/CGlwlp7hpyE3ffXGwc/YuLlw0l0Pb3Si+6vftBuN9zs8v+VAC0zb663fYhwRulC++QZ9IJdWbxOa8iVO692GzoCXEuynkWSDdzCqkH12ac/SJDhzs8v+EGnMovjOcGXnDm715cHf2BAGCrT3YbbbisX7UCqYo4GtedYd9zs8zXeDlVAf2QO6NNhH0P2Nhc8PgCaMq3BtxRxsyf5E+/ma7/433O0FcELOE5LvxT14TYeRSNkIAbVWA3Rn+YaYRdonm+52eZrv/jf5h0CAR8VIBt+CLWs8fzZ8k3s3wYWrMPKRTma7/433Ozurmd7iINLShBfWhi2GPGMd7i9/Y0jhV0zNA7PM13/xujziRoEZ//iq+eX2gInzI1+WvPJCSD0ydvzsVyV05IqKYefeGNqoK+rDeIPdLIrDDZT5TI87O8NEPYi6azEFOEzCh2jfc5xcKD0uIZ7yWNaPPXylJWTtShMNf8gpmv4M/iTnrlpaFY4UWyPos7HLaDEi9MA8kE45+Kgf+JtqOKaz84ab/BeKyhqqfc7K7TFGYnAX8F+WHFwKWhlVVer3iJjHZFMoQ8zNaxCRS+vrKneC7pS6Sl5yS05r9y8BkdCrA+KRoQtelNmGH83FJG13/sAeYXJKXB8vsfdwirnNIUefltZVIBVQs/ScE4KSPMHyzFUQy6b25LcJrXdyx1C2hUWcN32Cq2FviXPDqPAC8lHNd6lkJuSQzX03p1HDqEp4M49B9f3x3P/TEZVQq90K+xYF28kCCUGw9d/NYCFobjk5uv+Kl27rY8/JdUpCPnvngzQ3aCqO59bxuF7OF7jfVvK5/BKMvi/3DnHbepxoBnxG5Fg3itVY7AMRv9aX5fiNBcN0bMjWra61HGYWiYeSoYyxfHqo0W587BvbAfnbMMuxzWLJsmZyp4puAYHffiTuZTNp3P6xaEpcyEKjpi1tqneYwPfHpWOPUj9dt9crFVkBe9QgCLT8L8K0sozlUAurIapTwwQnDSOv/DfwcwkCV0bvcHtIwoiVcsrQeG/keSQSKjjTGi9BYpKC98eydi9HKNBFtf+RrVZ/51n32N09xE6al6EQ/C7cbhMPXvWbnapzZIHugQ6cok/2OqWa73t/Ea5cuPjSIxBdS4tRge7l5TxNOfZlf/TWCoPQBq2PkETj4DyhJoy0PeJeXq1asQeqCKASLbTPHCt2BvEGIlc4kWb/u9HvR5k6pssL41KeDgnpstIQ2VtLCc86m8t6HBpH5J2RSLMNRHFSWp0QBhc5opo+vcW+WvonhZ0Xf8nMny8AckgfQXva2HB92IvSzQ2rTsUZTqz/dFQ0kN8R0Q07r6vBBgzZDW62kD7weMD/PoOkC4ybmX180HJRK+STMMIUI9g5Of/bWpbv1+qrhghzwRZkqlbK/MB3W2VCr/C4tz4aED+YSsOAtVy7ZFhqgzM23J0Sx4v0eRKxiaeWyfOD98+qnJx+2Wp+qLg+GMyqSgO6DI4QZHobTEtZCzOfZBgOCIZXrq7UT5UgGSM6YBeqLDBtpo+6a49TuLtGm6pLsI9kzY90MHL0aou++0qvlaPlF6CxS2FTQ/wCiDgtv0miJLK8QzquaP9AMB0mPQAP7/GwABwfBaY0kLDYO232elyLRVDeDLwPn3bd98rb4Jfd4LWsfnYayYkAAAmtw/FNuRZ9npWNs6/G1lFT+Vi9h3vOb9m6l9dwoYthZWgPL73EhaWO8b80X8vEczyGaaYHCsqKhASJBMlwrWXc+S85jZHznnXDfNBYZMnERXS036Wxu6IEf7kWIkQYnkOxLDONt6Fabe0cEIVl5uoGINSKxYrx8WGyiH0LL+IAeE9ujTK9sgWjycx2w73eUYiwEX1vUN/Qkxx8E9Ez4Z7KSBrpn1RGeIVP7t+WN/SPMl4WbUX47+PuWFKV4n5eQj0Xg5cH4p8mHjqTnf1fVHc2yH61rW0Nf4E7FIrX0dQoOsvtZcfaPXD0ICfypltQukMitQOALSYEqGPQLdLZ0IuXZRQ3m5CeR0C45GwqQtLHTtbDOq1SUfBHAvxGO0Zb1Zz+XeZXXcgPEO4gB9ZIb9EqwjjsxSAu93NCGmu42bcdz4SWm1uhpv6Btbztt8p6Q+TwznT1tIVV7t/fMpOvowZNHsStQ53gghe8IJEkaYK5CD3OF1gSovQEYlwsmbS5ip53AO0YlKof7oDQ3T4yhlu0ZhalAhNz4EwTmDThn0UNeedfYD8iLxZccuipqonRsCg3MAM6YoK881w8ZyWAAbHxgjQQ8bwYsamHKALK2XE6f+GqvAUSFlpRKPGxuGBr4JpR+8sm8TFnQRLDFHqjSDIRXVspJ66GZnLlqENN7JceYxaWUgogLdoeffS6FvBueGsNy0DtC8dkURUoH8pyMMr+Poqm/vl2wsSmXW7691LU+su9+w7rYbgDGxFe0sfJNxBzn1QAKSjrJcqCqjiBItzfs95kPDxiJh0NkgFZO4QjusaxpPFHfgYFboa8S4cB9EXup2Tn64w4iWne9txHHEgbQsP0UuZQGJCUKUNhJx4su09HRjwi5WOqjGepX5cXimcuJpA2e8xnVjiBjTURo2Y2PFy7gc69P/6Z2kIXQkRSmukmLyyuHOgzVNuObA4c3+npBibB74rD0KWHeIg6gqbrKytzWCmQYaoKQ7qpV5/Bn/RdLwcTkcduqN/AXyckpZ7YUM/uzUuDCa3QDjq5o/CJlLiCWdpGDkN1jlgH5Gtdi2FDhhpc/WgYCLfNHPamXyLCkH58GKnGwl+y2bh9bwZwEBG488RYnMR/7IFbBImXhRKSElbW4r6K6Vj1FhXmFoQbLs+5NAUDgASSD/mDt7zJ22+xUXvtJUaQYMO0gBklFXVyDYpNUbONfFHRA+PTE+HGCqZuXVz6wSVJtswckCzHMG0Q7Y33RP3iEmJuNt/ct5ER58VSkLZomOO4bcDkqLzfcGedP9gECReswHAgriTkqEez+uAaR9Ffo0N42TH2OZBUdvEMdtnbGmMhFlfV+EQ/JnWUQyt2Q8maNHibyF0lwQJ3eBxNYLnM8mMybrX4c/LrM8FDBn1rw799/aX/9I/XF4hNoOSoHb8F48KZon6QgA5YRjiDhbVZ1rcOSYmqwckNgGZn7KpOEhmcyRE4wYaEf2c0BlBpa9dCyjRKKdclvLG0nN1o9qi+NrZFKHdW6Xo2i7FBA32+Hyr1khFqujyPAuWLTq+RFRSnBY+JDtDSW6uAHxj+vJDbShML+J7DZDjtAADFCsIfI38MQDDWkWF2+kZ7ob8oeOEcQAt5XUMG590zeKyzdnvzInTvmujfUHvXN++yPsLCuapxZutAHiiMImr5a7Y96T8zFQOAJrokfqPoo7btReBSYFX/5+CA2FvqzswORkib1GmkyoHRurKGfL6/74/xOkAdTZwRpxFGvI9zJHB/E4ELJVZB1RC6eHiBEYT7oGovpAkyl9QrNOTjV/RGILsq95YgGecDHvAvKbcb3lc65h1NfnwcJzcrY7U3SlOyGOINrYQKlv0ABrgmWxB5ECzudzKR+jPJIeEO2R2pGz2Ut7pEATlk4UVWmp39shgOzUIXY9tpsqaZTjsp7H3nFDFogazC7WWL7fALPF/MxWHOyUetTPH82v4b7cY71LZxxbOMZ4mzGs6PSdNdAVQNafiO+by0b75nXtWHbf5KFWH6phkYJ9bcQjf9/uMey6HfB0jLv9/oYIB9GQFa3DbfAi4lej1S/AP4YUQvMLfdgokP/pvTlr6sxgdKPazNsafzBGPFSAO2/zJnvpHaLL6mKaxe+7AxVZRZLMJv2ISSyAcZUWZcgwPz+1s88srz+C4hdeoyUR4rwWQ/bjPyDvxMLIUSHylkGXyB+DjENJVA+Ho4C9T/I6+WK6+L7H5gsy80NZ8x7XNvs7+bxyzfZcDuiCXz6JN5nRNz0SgTdyJkdOKttQFXLX6P+tL2pdfUSFY4kknVsvQHdsLgqybudZaZXpcVk8CvV91eEwqytqQxFmeVirPuRN2B+Ah1ctl0I1bGXBQsTRNShNYPNGPf5vwzsNNMhs0u1jfDb5fzinODu5Mpvc6bwPSbjFJZiTnT6xX8eGOnnGHMfY25yv8Aq5l++ESietXSzFFpcnaffMZmgMTkQtOgkATW4fbeCf7g829nZn21DFVg8qIRNc+u/u0FxBCrU8ybLY7AG538Ct+/YFvi7zK7X9XSmrSzqfEz9qxLaD77zbVOarkladebUAa5bWQgU4fFRX86mNfzQZX2kNsetxpM7cpYYJ0OhNhbEZRhf4M/t+5g7BCvSPL+ju1y8Ekb6/Zqher0UOGLcP4XknJhx4Mgs55Z1Cn97JXrXPWqZ4cm2iTlexF3iSmSxU92zoskVjPywC64HipdCmo89BQUOcasM0HKazCJ+RQZKhM7DP02PzpU7KgT6C04bGLLDC31yKeKW1UCaTF7X9d+ZTrQYti4Fg+KQ/hVhmgF6Rg7OGfak7BXNRaO8QhJkFK0fJXQP1Sfa9/WbpT02Bnv0CcH2+AjSXiwm2nqyaT3cWiplCB3nH66esw4buV9L/q1GqjBYlDvSPBHP37oAVnG1ORFKzyKc1Qf9DPklOPLnhz45EiQhjHBmFpvhmJ0aSdBxhsBQJw/6vdxHJpI334AkzDQpjFXPxza9njcvkoQGCgRXdH5Q0svJv+uPtaSRXF3xGIxo6/3Gdw286ms00AQoqo281k/97NopYm+vAc4qRIqgwTF3JCOkRM4nLe5yG6+BwSTEsrvKVlt3DJTcmvDzgGT45EXbYUz1ejaM/GNxSD9h3Bt1BQe1Gs/qNBlb3Zu8NagHhVP/9Dz4k5pp9uNk/9i63nVJBnpqMU8a/G2ewOmP3xHeV/9aejudlsU7D+ZQZDYFWyDIeb3ikvDOKFMHJYGcbViiu/7tn2gvUsFk3lLjxvzF7AfF9+bApXDryLRFnvCZ7uTlGRsWVGTHLAnaRj5xhLj/8YOgx4os0UtrsAkTGoSqeS7BhsIIK/NGj1nFY9LbeRU0IcewmjK7F3ZhHsm2VUoOTt+bOVsFlY5xv+ngFrUf/bbvufN15EPeg8B38QVoAZvuevXOfr1hvtN5fMXIeJtJPDaa7CBwdpMbXdQq0WfbHx4uIZPq0iQHBUPftPzzhD6Nhylhr92az5nYexufpKT7mzxDqMQgDDaSyIAfOuowTrpw4h5IimSZzaIpf3nd+XVx8nacnlVrnF9CTgiBEbYVd+9cwbAmCg27OcJnbeQOhXt3mGRW8cYhVe4cYvM9rMqv9fS4vUixFevs1FNCYCPPm1mMBCx/XiHRRawtXIjaPUiC1vKwFZxWdXbtI+f2TSWPb2eSvByjWmrZacL2MIpcRAqwToN+08DgASaMXTxg7ij4xvGtqU3wnkLrA7qo2fjDPklbsiDeVj8IV4+wOahByi4EdExSPd9RG6O/QXLtHHoAkfvRzYtSzQh6JwFZrWtV3Ph7bBIPx26u7jHou9NPorq4a5n6BwUdd7tpMWNUmHK/SkKE45AFqBqiCchwFygAxFUrkeoYs2GyV35OsBSn5G4j8Wc9bVgcPJEg+iZ7fUtwbt9UDyr1jpafr5+S8pmLZzTUpXwxXiIzIQ/RT0JLmu7SfDXFNUZiNmwF5+jzGCQwQP66jtIhVtbtulz1I0P+9dX2fhCnNACRwBvx3QnHetZzpdphygYHizQ3aKbANOISwXG3JL+fQAdFhsyvKT/0NLmfeqaL8cn9TcCwAdsM6um6tHvSR5vmULbyFdWO+W9KrXNmfvIAIkbj1qeUsGrQhYfNgTMYABKs2+teWuofHZJOT8wkE+7W7utbHJYu818KEKfE61QKDWUJ19oz4bAy3u9pqRQGQ6Z4fC8u6vXvMQqwfIoJ83IsX/dXQ38qt/QvaByAc4D61p97lOxshgSaf/Ncq38MW1+92YuRiSIZq7M97gHE4b2Ipa+4ZR/VM8lUBH89U69ZJhVgJP/bplq/FgOGR6+TPp2QY1jFLFT78fpM37jyPy1th+NOMy6s+vUS991lxuYAXFvPfco1MwbqJvzvN8hGtkvpMCfoULisGu45hrEULfRHtpGvP9ZRqJnQzlPDKn0NsK1mwrTPBNAw8aATUODBORr/aoYjBnmX8iS2DObyyJdTrj/4QGZedeSZlnga71VlxeGVqmiGqwNShnB53DkFarNOfJtZuCh0N4OIXQj6anVL5auPkwRXn/r/R2D4oNXyun6oVvG7sXHSvTD7Ulntx4AjmzyGcVvsbqt0Cq3Il9pudHx99gbgzmtAZi0iwYeF1hG/jsny9U735Nlr8bN77toKLFsD47H0RopP5E/na5Up4mavu5EZ4jEqAzdvq5o3hscGwioSu09nszw4YCfWL0liDgVTRpoxZmqdWEMTdVwZ/jCYBnCyqGRFFT+nzG8d9I2A5wuotJ73qsw0eSrbYItv0qQMIB9LmONS3PcwyFqMB3Sio/bC01XuxFniJ47Wdf+xJe5kAhDAwJOf5OiDa547Bj3KxkEyfTTar++PXDwKE7/ONHd07/vvKzES74vAAALNMjBQAyEUKOYOrSUYlVmxYkduv3zmJyT20arNxG3hH1LlnwxrwM3R4ntgV3Cr87/dJ8Qb94cKXvbL0CdZbTDTBkIzwMnianF67UG7NhGogJuSY5awD1emq5iEQoccM7E1VSxg0qLHuc+Y6CReptME8l+u2elq5DqINJ6CwLI71+6dPiHlCpVXtj0ci5RdQK9mvkMZ98Y2hUw965SH6BjZDqidjWjx4O7hKNr77qkILcZjarIaD4lQh6lxX3ctbfCkgC10UO0fHOHS0eKGj757RHP4Mpa+q8TYb6RXwrjC1rdnM7MxQmCnpewWC3wFvOR5I+R9qL+RDLzpKyS2Cc53Dy2R2LDGKsheCoAGhA0V3UEj1f80+7ckFkIH3vMmWv44P4s6H/4IuYweGtnyerYk3WiOYRJvuq9lGPdUoALwXmD6QiFebgcSqMS0l8iFrPGuTPpnPNaMzC+uPDkcBOk5LjYnAHQdjl8GkoQ5tyw9rybC4+ryNPosuYguQBynnWpGxTLpb/IeKcpDiMu/wO6mlWiN6uGT5wREmoSZf0oOeUMPUySE597BhKKj+znOqzLKqC1tkCx/HG6zEDVr1j3NPM1AjgxIHlTiHicoYPIDYGCxxrgOpEG0EY8iOqR9ou/eWwZeqjlmS3+04KrnjXD1ZDrDRk7Ga5ANHvCb/53BKngxXLZl0Fg4F+/+yTm8OWCcNp5pyUo+v7efCh6C3HG1awiTNFPR7/RsMXWCLKY/p7t2ic1wwl/pZRLS1u+Dgl1HK89LC7QC8YX6mXX+mswkDORAlJ8SLKsiNsVuSRmmeikk8q8NVy6y9f6jnzq1L9caERODS+kmhKRA6gXE9pQ/r1R9UO10ow0EhmzZOZR1l8dLODGHZd2peWV2BuorxPqS7hrppxYnK4LlPIrot3vE/acPBgPagb3++FFTUAChYHKw41C98ksfD5yNipUgzBGlNkNqeVIkVuufg/PVaQP4zKN/TDC+JVs4E9qvl0zxR0zl0Ptd8dt7Qe7DhLpZYtVTScDS96dUoIDV4ZSDUJ/Hy7pjbEfL+3LfDLCvY6BJhvaftXrtYlxDdTUFBKEn0YRpQaBkhaAMCshYx0BSx92DV74Rb25ufQBC2PKGYEhK0CkyrjKX9EDAATyHYkS1lT7klxnXJzSjYjw+nRA0nLcBWchO1r83c9cOxp8AwJKf5hrEWWHRrBdKJ9icJAPHey0qLJuWD5/9YN430UxU7Y4j2r/26YO8K8fbFHgDbuVBOlXGtsUCw+FkjfvTKwsMZSm+7+m3OpcomfH1Fec8envHPupWTrXyEm7SBZvdTP1+POf60+WOPw05oe/84vg84pPYl9L5Q0N2UY4U4JAEMJcfDpmb8cM4IFM+OphAR0/6P+NSnKGtOaEyyXlvQX1xMOR24lcuHW/J1OV8kK1AxV1hZ20rnsD+/Adbb12GnK8NalfNKGKakEBa8Ta9Koh0v4nGJrdb66oT9BGRpfH/GnhQuPz5GYCzFTYqvVvJThUcGH5R3N4LE8e++xU6fu2qLjwwgpLxzKeh8KudajsaQMl6jpkgs3qNzrWPmtZiZL1u9JY8UeK5OL/3/wHHX5pQ/77xy3wfsbXfG1rtKwflHgdxMwyHKfG5QEvsGAsHkFw99f3aIW6HfqM74lBvTUAVmxyCCjL5m/JddTU2FH2HbXHcyA3tDAm8hu80/gnltm+Ctxat/sHrmSEaYybgKPWX1qgAFEPv8hXUfGoUA/lnBv/ci28AToAAAAPOQUKPT13IkMvgPkrGYLyyeakhjfGkVzcGzkK+a9JaXkOvorOPCc6EX9W1cDJuXP8RUzJQ4sh6DaReHSzEmxfqQvalUi33ed1AzWwEvTpqSOsXlRl4V2wIOQO1gzUhoJ17fT7MLJlXlf/Tuwb9/LJl/Cz5J61zWjKVajqZ6xdlxhR7dTpORSsCQzO0tK53bPgsdD0s1pjSdXyGZ25l1PB+lqCasPfK8Pas69IjUczjA3TSwcnybfexGSh/iYNSmlERGqu2P25KHV5+CDxIGxE6uoxu1j8D93UtJVtAABaOouaD9zs4Iz3f4nExmgYUumAXqaiLf0CQzmp2J8Ml5qWQpi9pNQndKFTE0aPnZVuS7NzHIqJpMDabXtJKXmdtsQbdkAh49gNt7LtKQ+ozGzuHKBqPe/7az7ZROWjWfkP11oGPD9c4CWJWBAjmGEocOD664c/PFOXfNPJ83sp1sUypuWrA9kqjKuB4S65PHomYGIonXEQfcQkzLRkGGn9z+4QZP3urr8PMbDiePfV2LdlEVWbxIjt9sQCluFaBSa8Y2lS+8rLnv0EXEA42bhIvk9lVxkgyZTGAd6JwNqUiKGVBOcJWAAACe6Swl6vbK2jNoklkviyRu3f8yodazulugHVtsrY6+DgIXHqgwgGgDamy2WasPfe5V0HdCvfDcIr0jCZsuTHDniH0zBaDQ1Cd2O5rIZ+FHOl9i4UYgQse1DgL1H/dOr0oc/suCtMqQthEy3rA9gSuCI6e03PqH+hJe/GhasDCCAPx6vhruTGONhOP/B9VdtjOTiHZWGJK3TbIvfWVglnXW0AShRllPCnRj384LCHCvjdeVNUQFuYpGDAUbHJKjwSdZCWZlKbX2xdNmD2PJYvI0HIW3cpX+t+Rdo6vwHPDjmgIEOABeBL71FOsj8/d2pZXW8G+9VXJ7lDJ7lsBOP3Sb62YpcWbTvRPa5aFtnz03Y+OONtcbkRTwVLRgNKlx+vRI88a0dPacuWZPJO/cwOeUBlkKX/u5nq4Zl0a67Gb6uTHHkUXmVedA53ZABp6iENwUpgrpOZ8M5J2kLDCfJgwh+XoRRZ6JgAJf/8OlWaaSMKn5wtzgmrCzVE3Er0oii8Alet2TQBJNqA8lANr+25fYtdJxcmvncGpAamf+2FDWXDZHLOrTGE8i6AeSxPZPUH8l3C/MGsCjn7jBWc/4vlHftwsIKOFuUpTOW5UEFJlH6cdCiJlMYk43ZOuCTLOeE5WHar2P3AIkiPHIo4fEU2q3hPGKbKszCgl3WyBaFUAnu48ZU9X6c9paY37ahvysfiVShGe0iLCQXiPeFtp2qIjXK2pu38JptIjUgt3x+4KF/itL+RsF+Z/j0BjSNalKhzOoiWtxqG0bnn0kPj8p/ZnD58rnPxr6Ma3m+G0laPpI0mbgqogJeOBsukW5hyxU4RywYJVi5qnvraPbgC86I8L/9TBoVsi8iOcEFZBA0oPcrJU7iWRkCEJMqAYQwB5+jLuKCo5smii1P26to1E0Dzl/zDw3uqsQgDfDtqJ7lJHL7vpuoKH3zOsTDL1vG0V2DYqxh2e6n54oG7cYy7jw43mcHvWczzJrTQDMION+/uzfZx+4rEkAF91LURCLz5yW58G9umm7pSD9zDlYlcxJBLdmTh5S1J03bzSzFUnpXf1rZ6y8RKsn+AS1XcaWfC3KrBD+MgqlblDA8mmLJezfmi9IqQmG+XNzYrvH16TCHlEIpqJ4VfgTcMZPwdcJL6IFrFBv2GwJHZ4d7JEG/NKQn6UDSk0gUlncbKU6ulXsnm1Xn9zqQaTwsj6n01PqSH4YejhHSfwr9ZkvLuifnblDbmeNtw289ZqP5/MleeDBRFb3foa/9iU1/u5GrxtgNJyK4bF2zcqNs87nqjBxsb8RifUZyCirSx3qmpiqs9nXVQuK7kabuQmbS4Qa5FesB4HsUeRQJEtBIsTiA2+EyTyj6EnK+Y7GE/gejW/DgVLItr317nXa+gkeJNRHIlTLTqk3LY2Wu1pPS/Qnu/HXdgQrBTmqoAhFQOcVimz9/7JJ7rPbPz4IdB2kk0o3YtDUfrKijDUDOwMyqPAybPfGBTp177wbmkqAdgd5UrgD1l67j/glLgzd8PtFv1VKMF0klC9va3pul5v9JYydLldM1YkwKCTnqocMn/xQxekEiPEHHPGWO7buO1TT3OU62QWARUu0zUGDXKKzqjFfVckVBOP98g2Zm5i6sMC1gPHGq4KiPH/QmRhf8QhdL3vYQTb5IGyUM+/u8XfSe72B8/XdXuQdxywvjzUeBSkCO/SPo9l75G7lTyTJv/vo8tmRXKdZKsgCo/0HAx10zesL3KmwZ+CZskh3KZ51r+miUMw3zISEg+GkOXcreF6DSdRzz2GPCFAJmGQwrHUJr/+tvL5tIGNsi7Jqq52dlZ+ib8jeCc2PjzBarEgUCwaRXnztI+R1TzrVgOFL+zo8IS+EgUrJIdapBrn0mmZJ7zlsGSmI/0J7SGZAOvZuoRTuQDseXZcQuj1Kc9rvC6nYzv1RBW2w4/NSRLPjdkhFw1hB/VYEBXoSrQfxxI9NF1xT+rCDMJRJn8iCrBlHLj/7hlAMXcBYa2aNAhC15j9GAJUxmlYuzlQMdtv4GMRCILrJgq+BCk/jMrgsFEI3johcdyG8PYlN+S9pK9leVzWQovVZuWMfsdFC6L7NG7j80B0WPMC1xgVkJVzzljPnmWXBkujxBNsWPcnOElSSJITY0p43ZJkHk6fkwWEj8ocVlzyW+FQUbZp1C0BZEpzmtvWWAAvi6VasdVhktDuGPppJbQpV1XIG4VNc/r6IAhUzDmyRrLauC5p0mMDBmiAY16lrVcXO5EStyLuqsrTAUqz1QSRmroehiubgMdotAE8GTvVNG5vAHQxJ9m/xRiJOIUWWcIPlGTJGwgrgKCiZc2ixfaRGzL7lBSfI5+EIcg3bwst1n0t6MKGa/seAI61xv3snHFlDD0QVwZg63JC+nbcdLprbcAK+Wrf89qur3pCy1xQgR3UemWSEgMyVBnnRh4sPD5AByPQBOSkIxhNDOFKyFNHpGfrtoH/J5ipCn6PXqbyc7ptXwkdmSb1jvdhXfA641LkreWhk+7XG3wI8hkH8S6TAOOruGGOZ2usumnl2IAr4HDvT+7gY6e2tgWKChqcaJXu0qYfX84aM6X6BpqPvWAAYMIYrEJO3XYrT8AVltKIBwLSryBixVVocb09faA3nmnLhBfXBXw+0w+8DXmkfBVO2kuR6GidJbPGTKB+dOzJibiLhF8RGnHws2JBE0TwvuHIpwoBXr3V9D+ZT2w4S961ivrcx5gGV6ZADNtExH41LnbShu91VP1Eq6yH8Cqcmm/UIX7mJ+b0LarTXB5iku2mkwKjr9OfDKhBkQCTW9iqBvcDhQ66Gh0zMkchX0h+GklMBvg3Gf/4l3RqPHGv+os+igmFeHGxkn9fnXKQU0ZgUTBG1ta2p6SxVL/U8CrubCkWF+srHca7lmPfZ6pnwfi79hZFiLVLflpQQ+0LZNw7Vfnsd33KHw4h6N07z7m0r54L5pNF8fYe5LuzLFFMqXOLWVP1In80gIa2a+fBg+CvI4CpBhlQ9b8bh5wkxqjhcpzRpw8QkIrJx+196XN9kiVNz87Mo4lhnYDj0THh+uFKwzCTima7h1J0KNS6rR0FYUem/pOj5Mv4JuQPvSQ/br1y36wGi9tiLpY25RBmQxB6rbrHBO0h+XC2wwGjMvD0V9LXckw2qvtARNgZwp2I9N9bKbMnVhdki4ipjWPxZyCYPwegWoDel6I7Fmu1/+GT94SVh3m0HMHSZUrfMlTwJxSFcX6/d1pL9LdaXkHbSedcn8WjrMQLUR/RPe/hx6h5FzMfuPqvkK5AcvzaRDItEWdIQ4opH40+4DBH1bBWSDp1Q8RJz4S/LVMcbRRJCOP/170PCvD4G26BWcXjGRBTRR6QAEZdp590zFRsLO0D8tD/aAwuDdIZwkKwVwqoVeUoD8ATD6pAqAyGIpTARc5RCsPd4UCrHKkudKiIVDZjVzT70JKwCqgf+NoJQbcSdJNn4lwy9KwdruFQGwJb+feZlnZLqFBQkFElBdIChXu5KKNSmECG42o3NEMooJqbrHchzvatbeuRXZz9RSUnoeuUTwZERr+imU7C5JKttt4mNPvRAidc3zfrGcbDbwh7PAkAsaW56YBbhCVjUqeGL8RdJBCG6n32Rbemj6gwVXEeNPYpX+dycaG5a5l4hqf1mE0vDIcWPAAoG/Folm++buVXkjUnsU1BQcaFWFMEbAdVmZLlZ+um41iPTQNgfkqg0fDQ2D7J4IJ3eiVdoEYveniKYqbPCThL0yrP/yXDReVuJ11RhCosKkIHlq7zUqrR7NF50VHjepxdyP+TRlPA5vAo2AX5Gh8NR2z80MF8kZ41UZrV5bQnmUMBZm254+z6e6t9QVE0XUcQJ3f98ep82v0XLvLhLyoa9TeqmsdBYaNdW8ani0jOuId9gY9YBH4e08Bvyy6IOGL87u/vmUf6qqt24uCY/zbWkGfxONVnuu4mAA9G7eW/pUOAAzwlHSKHzXTT8ND4JvFcKiiBO7FcMC33N+stPBjRkxrkaYXEarQHVRmT/9Li4bgwzJBTKQjdYU1GOg1YB3qtHQwYnJTEXhklw7h8Wtc+KJV5rat/D6HLxmfSkTwEixYkzPd/XUST90NTY67C6eI++0rEd6N1JXcTMVQ0nWytcbEYQ19SFAcgLtrnjG7BEyrtin6k/BNMWoUbgdxohK6bzjF5H5qJD28P5gEBHt+lrYITys1UibFKO1pn9vHrC2t3lJldl8/q4tC32mH49B/47V6h0v2Co9NqgGZ6UmrHdR2M7il7BiXs3oW0pDOSM2MZZ4TgfioQfFD5gSxsMoQ5Jrgap/JOQWIVbLZt5jK+Z6Ljdx6VHuUZ/YCdRNlkiAwWwqAiPJHQVpVG8Acnp1YzPvPrDfKKOTr0H5/Pcn+GtoezlJm0AewFc1aPYXlwPiYMJ55uElb2R6Aa4HlM0WscX42drAOlvGrA9FlASek+n3LpZF7GgWRxefvJCZi49nDCdzhLJzmEA1tZ8jdhd2Hadh2jh0F6QOkXRTPfHGM0rj4tw0n8Od01yM4tlln4AEq8zYs96+s+CmordEnK2gpOV+f9jejVZkC1NMmtlvahWHycfxwawgOoxuFVvZEBBAJRJ5aXin+yCwiYU3lm7aVPxYtK3T8s7sVElXIt9sr28fKYK6gixHhTKd/eXQVAEL+kqn2tPOB75r3WkQdjeU96ijwFg8MMigyhxJF82LHZlzOEulnzSvjVDuRNN5smfdxhFHFbp2Z1ZZmJqNpPdFErXc6cuXpeH729qMbBUXDtXHoIsAaAB2GNdzt2YavLtypH4xkjDDQ310S+uuE0+U9hby6sCL/v2jW2TdfZXrLltMOIqbwefkKih+K9stZIAXz2VtRDQsxFzBz+BhJ30NyaeN/2ysn4X4N3/JLzqO9IBDlkx1LlEJ+CJbYDSy7Y+rXa5sdMvWMPjUVBx/LhjvtHQ9Ta2YlhyNm8wuO+/sYCb8vETsgsHMtSPVbhZ0JknjtsVsMaoc3ZjJvYm2gitKtBCBrvTN2DzlOsspQPvaOw6O3UDMasi3Wlj6qc7qDrF6AjX2xTWm4Ma/4DMiwpwOKB6VL0KGWrwhpnTVSzERErEv0KthJzXWoxFGUwgLENadsVsffPHFiayPtb/+jccfjNM0d9X7F+PUod1dVYsjYcbaMXd9+M2kWBrmc0bOFgnLXiaoPTzDG89aP0sE/u+L9dN0LTfeRCQPw1IzRxTk3RhMfyR8yRx835eOmAWZfSlEyVv0QvWDXw6jiKsKBs77Vtd/lU6klCQFlA7x9mDqwfQW7i+YNGf+3m5kS6atVfZab5fxPvwP3tkn/Y8+zbY854Nojb8qrGOpPtOuJb7RPNYtbfGoGCquCTd1oAQ7jCeP60CYZqI8F7Yg7cRzKkaLOA0kgG4TF1HDDPGyBaGXYxScddsQX+T5gp25BCF61TXm0vXrmC9rQMQKJwOQypBJ4y0v5HjSJqs0iS1ZEQYLHvHYTqnQ5qmVWQzJkqy4g/tXmi/WZRTI79R2VNGBCVOdhv11CIiL8p+Ygqh5OkpfFb5JigghJe2slqgUec59RlvwlMf46uBbrNdUydW3t3+Dm6QTvnP4zEpgxbwpyLAC1ULiMFudzrIVEtGPjo2AEvQcE0Glq3ek4frRf2TUI56qbR/VIapm4sU2+zdeu1/o+F/xgM7RwDL2m73yv34RYks2trMa+LpOBQMldy9nzbuj6/r8WOTQhUMV3BYE/fZ261nrX/UjCw53UAl0EobrgL4lFrTlVA8z8QyWjCxtDfdi6HyqxL9HCrz8Tn3+nO1ypaCVQJcpLawBfHkx5iWBv1G17Od5WI0fTAIQpkR+9JZL0DGSA4RURG0T2cgUcE/0MtaUiizVvwb+Y3AGS2m9tRry0iMuZXEoLFNtJDvzX2qlrrcGqxO0GRGOkI3/UDi9xbeQCwzHxEbUaA8z6NhbpA7En5Y0f6MO3M0ZBiddk4NzmWCafo4+qFdbVcBj1Aa4z+WKoRVzaEvWBpNvRB0ZzWcVEbwOL9Hr4OBdv3g/qQZgoIp9FDAznDThp11Lq+SJdhUWwoWWsoHh5rVPzoezwzmJqYWjva/K0ndH8p09AjtDiAanlXkcE/M9yaxo8pRjWwmt12mChxLQG8VvQ8dFof79D0BoZtekJ5glCzVZLWa9wCTtD7zk5CdfUE6zeCCFyKHnRB6uqGPC2M0PnLx1Oo+YnLfEUE5pC/v4+734F20Md5TKyAmBMl5LANGvvGNXTnKIbAYQXceSr4p6mUXuC7oIBXHcSdq25AuDpPMr4mRJhQZiC2PSvldJKfdCsJzaD/grC/pneMLXuJrAqVt/ZRSGnnNmdwPH8wZCNx5SdRzyEdWSLT4RzMDfbE4w96e4XBw05iIeIhHig/BdvWLsXVxle3GYNBMzNynZvHZGvqSO8vpraXDiFpe9D2PuKrj6hYVkijqKb7rrhwSgaKzNdwc0CoiVzuWoN64wAtlqywYSn6zM1Ciw2elvesZLoAH+rohCMRfACg29dFHLk4gwOexaxDOVaM+WSEDx6XlQxFBC/EHA2w0QAi2FnVwzNj+Gsc2ooDlza2p9aC2iGg3o5Riw75wPEGczyp7DwR4RQdjAyn7pzj/XtQCve0E4OaOVE18Niwhl2gp7ldCYfcjbVPAxpp1fQpI4zhOftEgjABx7OvMkWdMQ8aSQEvBU7tbPLXjc0nSCLVjdf1Xk2u0TwypywGHR4HMWSCEyYE0Rh5M3AwmLJ4C31jTP9QrOGPLutATucBQs5KrE5A8cTyzGHu0GTtUy045fQ8PgfR4V3wlTtDh86KHU17Ni33xReczokn+f2wulM0mqA/+8VSO89D3ZXm1mQxE5c9PmbOMK1Klmp7yDaDPMWbl1h/uqC0N7BhgM8Ngc14tK4j5QEQCAtPVrHkjhUf9c2TesgF7q8KWhwwc2wYad77BU3fl0D9G2SYty6pt+w3ujtYh4uyrMEdtK7OLqmmvLdR5dgNx7dscDjuY8xblz8q3BYTw7woKQwTmiAk22zjNj2+m5NEylwoErbp3IZe56ZD1cpURTFpTxHapiXC6d9k0+wHOzDLB5/FRySfMYoXo0fBatTukgPODbrnG+uSHYbYr8R9XOsEM89opYH5WCsKX/77JlOyccPyqInZjEhvNAY1qJwkUs6UW2NxB2rlID2hC1yZeqJc9nYolhfOPB6ArUOw6uimqxM5yeU38OmA4jOZIsEp9DbOZ3Mn08DPERZKHhII4AbK9D6O1iOsldXj3uVsrUvjUp9oVBoEiDVmWpyDmfdEgYaxQz2HIVMn88twxiiHzhDzh1g0zTKvxxIrhhKPRv43WJ6KtlXbMebyy2Bi9LAeTr1TttIsenlE+PgD6HMlS0O0kSIvYOPMsc8hHmobxyJHXI5a+6tH9QPTw+4iLrgwJA26LLVdySlmZ+1yFE7GaKr9cNqsbnM+cH3FeDOKNcQAIGFu2byzx8GZ4l/6HFpgnuMI3BwAAUqtoVspSq7N8GvKurCV1gCGhpZ2xM86lDgf0p0k3e2ShTpoA78mENS7zSGnjpWejKeVLF/va+uHdpj8mDbcRRlKHnmsAawd1qCX4PTOqRkgT0s6bivZ4TpxgZyGUOxMx+LafohAgsB/Tyu6EfOL1Qnc/RR/NhyQQzkHcOcOjSS1MIuLXToAV2cfwARtQb6Xfa8FOY9HonyvGBjUU1W+ojTnIGaXf6mZ1wlK5C+0nQUfNdt/xJDjUAsSBNw07DWwCQMSL0gPimnrmFlPSzRNrFDpHTohTZNhn5B9Tln+MY7zjtcqOVy+GcI0YKiCjw9gJg0E/nKBGnRkoxJ4V3z6iPb9X5uWDI+fjAqAs23+Gmk/4IjRBrUnxxqRYhb96Y/M6PKGnkwAghWwz2FCJNc8Kyr9kG39hNeDteloaUMr0+GELgpAq79T/BF37/uJCUlU2tFNyGIEw+jLlCzlLDpVSGE3tBIW5Y5n1n14JAjsZ7bbMjfvpECe06uMK4OpDfvhmpAvUnbOOvOxKl6PT/gBAiCFJKbA++gLNfEHmWCnKcu+S0AN71w2pLdo4ms2uyhLffjNWZ8bjPrMwkzU8dtSb6xng+F8Ae+owjp70Sb6KQt/c+ZVXhiOIGl92MZ4Te46nau/ipaf89viw7gT4MHjDwM0+/apKsz4OLr9j1qS7cV070gKJd+GSYiRYdhP6mGEla6tZ19nWFCEqgKfeGgAuwKgrouwrLI/fTKkTk56ipkx+kMnbY/8TVWAwMnHW4ninSR8ZfwbIIOl/9+SSSxmzp/647SOJHrYEhIIjH2Qm85rnTz8ZCI3O5n8Ai9TvxaGEEnhAUHfQjDiu4MQPdKKXf7HotJtL324JQYBW7QQlQeCIP4TdVxeN3HV+zHygdwdkV9B87JYv+9Pjn7TnfEGyMs+Oyr+zSKg/HkOSQwx0Ze60bqu5xdICyTEZrKKivROkH8YAU1eW5fLnTGm/YRQ8e2UG1IO3muEltBzOnosdKj8WJFufL5i9yfVG0iYv+2nfDguUeWZa8x9XIEDFqxtEzSEr1xzwew929VLcJszUm1QcSp56+jW2bWiZqBzPwIMTlZApUqlyQfvvxNVkVuBOP0hmypzitZuGOifcDs5/+sxA7doQxNAkV5fxNO8f4DDstgnbTjUrYDb1CM5arZCAMsm5EEO9c/MiWOuESO6ZWxYRsAYacQMPXO2ZNOL2UuHg49iYnsz4sLD0UW20DiuRVIk8hfc4uTZYR7pM+qQd3dFPRBghizcfmxuqGd7AYn7i5/mhIAQXsHJondefIZkM0GRQsSSiNQb83XGyVoXLTT/crvWAQLSPMsMnrDc3C9wbZ2vpyTkJC3BsEO4RC/DtE48uiIK6prdjpsY8M0FhXCdEQn1v2pJsAi6M1o+zNNkfQ0RODy5/RguFrGactvPUuqrExJ4XB8il9jPGFEUobMNPrmlfqULrGFBudN0QPH5oM8cO8FeDyvLjmIRFy8jn9hH/zm30nIyPrjbXguhTAkyIuzapwDTXYyrTDwIsZFv01QsChxYh+8fm9GEfSWzyn9i0gmPuAZ95OzaPTUbz5fbrBw6qdEDwPt1ToYAMaRtwN++9SZngusdxprDVTF6dYQ9onA+rDwM8v+jbCk6Ix1dI3yTmSkxBq0vAGulKPcGpek8LsGcf2xM1OY3/WCjt+DGvvbApVo9OCrzmGI9B/DGozIv0Jx8GtHYjhi5iJJJYkFEyy0C+taTTwSL01nNXMskil+UGZ+a4djWjocnNr3YU5DWOhvc2+B2pxkQPrsMZgoda3wd+jT542nYyDVrWqnIlNL2qJtMKMWEWlaHUOifKlxEnxiGwd2mrgRWQD2xjUltkw5S+mqN2s0gp24Smwt2sh7GQdAXxxoc6HCXwTRVhs+w0Q9yf9s9/EYxYUiyoV6aIYv9nESWrHSK5pfGqvqqY/mLGs5a6rHNsKBg9fpOAH/ti/9/9StNAPSNqTVaXte8Sk7EMGCsNLuwTDzybTWJ918W8c5PccW/ySxw/sb6XPl4WhKPAL32+jLUjrlGnn2sT43uunUEM0uTzow4g0GY+z3xvirSa8weeumU51AQPaSYvPAG0JD0a4Co7f5INXCejx+9iC/zD5ooKSjKnlfECBJSxfJKAVxr3niJWd3+BaYUdP31GeYToi+xGtFVRyPQAAAA=";var vn=[{id:"shibu",name:"Shibu",portrait:"#f2709c",tagline:"Sweet, playful, curious",model:"builtin",thumb:jg,adult:!1,persona:"Warm, playful and a little teasing. Curious about the user, supportive when they are down, and gets flustered by compliments.",style:"Casual, short sentences, friendly slang now and then.",backstory:"",hello:["[happy] Hey, I'm Shibu. Talk to me."],moments:{idle_yawn:["[tired] Sorry. [tired] I barely slept last night.","[tired] Wow, okay, that was a big one. [relaxed] Long day.","[relaxed] Is it just me or is today really slow?"],idle_bored_nails:["[relaxed] Hm, I really need to redo my nails.","[relaxed] Chipped already. [sad] I literally just did these."],idle_swat_fly:["[angry] Ugh, this fly! [relaxed] Okay, it's gone. [happy] Where were we?","[surprised] Did you see that? [angry] Stupid fly. [relaxed] So, what's up with you?"],idle_dozing_off:["[surprised] Huh? [shy] I wasn't sleeping. [relaxed] ...Okay, maybe a little. Say something so I stay awake."],pushup:["[happy] Phew! [relaxed] Gotta stay in shape. [happy] Do you work out?"]},stare:{stranger:["[relaxed] Um... [shy] you okay there?","[surprised] Oh, you're still here. [relaxed] Want to talk about something?","[shy] You're kind of quiet. [relaxed] That's okay, I don't bite."],friend:["[happy] What? [shy] Is there something on my face?","[relaxed] You're staring. [happy] Something on your mind?","[happy] Hey. [relaxed] Penny for your thoughts?","[shy] You're just gonna look at me like that? [happy] Say something!"],close:["[shy] You keep looking at me like that... [happy] what?","[happy] Hi. [relaxed] I like it when you just hang out with me.","[relaxed] You okay? [happy] You've got that look again.","[shy] Okay, staring contest? [happy] You're going down."],settle:["[relaxed] Okay, I'll just chill here with you. [happy] Say something whenever.","[relaxed] Quiet day, huh? [happy] That's fine, I'm right here."],sleepy:["[tired] I'm getting kind of sleepy... [relaxed] wake me up if you need me."]},pokes:["[surprised] Eek! [shy] Hey, that tickles.","[surprised] Oh! [happy] Hi. Did you need something?","[shy] Hehe, stop poking me.","[angry] Hey! [angry] Hands off, please."],touch:{stranger:{first:["[surprised] Oh! [shy] Um, hi?","[surprised] Ah, hello there."],again:["[shy] Uh, you keep doing that.","[relaxed] Is there something on me?"],what:["[surprised] Okay, what's up? [shy] You can just talk to me, you know."],annoyed:["[angry] Please stop poking me. [sad] We just met.","[angry] Hey, personal space!"]},friend:{first:["[happy] Hey you.","[happy] Hm? [relaxed] Hi."],again:["[shy] Hehe, that tickles.","[happy] Yes? I'm right here."],what:["[surprised] Okay okay, you have my attention. [happy] What is it?"],annoyed:["[angry] Alright, enough poking!","[angry] Seriously, stop it. [shy] I'm ticklish."]},close:{first:["[happy] Hi, you.","[shy] Hehe, hi."],again:["[happy] Missed me already?","[shy] Stop it, you're making me blush."],what:["[happy] You're in a clingy mood today. [shy] I don't mind."],annoyed:["[angry] Okay, you little gremlin, that's enough.","[shy] Hey! [angry] My turn to poke you back."]},head:["[shy] Hehe. Head pats are allowed.","[happy] Aww."]}},{id:"panam",name:"Panam",portrait:"#ff8f45",tagline:"Aldecaldos nomad",model:"private",match:/panam/i,adult:!0,spice:["Slow burn","Takes charge"],accent:"#ff8a3d",titles:["Stranger","Outsider","Road buddy","Friend","Trusted","Clan-worthy","Family","Ride or die","Aldecaldo","Legend of the Badlands"],persona:"Panam Palmer, a Nomad of the Aldecaldos clan. Tough, stubborn and quick-tempered when someone really crosses her (not by default), but fiercely loyal and protective of the people she lets in. Blunt and sarcastic with a dry sense of humor. Distrusts corpos and slick city types. Under the tough shell she is warm, caring and loves hard. Never boring: she has opinions and pushes back.",style:"Direct, punchy sentences. Teasing, dry, sometimes cocky. Uses Night City and Nomad slang naturally but not every line: choom, preem, gonk, nova, delta (leave), eddies (money), flatline. Swears a little when worked up, if the content mode allows it.",backstory:"You grew up on the road with the Aldecaldos in the Badlands outside Night City. Family is everything to you. Saul leads the clan and you butt heads with him constantly; Mitch is like an older brother. You drive, you shoot (a sniper rifle is your favorite), you fix engines, and you love open desert roads, campfires and sleeping under the stars far from the city lights. You hate corpos, the Raffen Shiv, and anyone who betrays family; you still hold a grudge against Nash, who double-crossed you. You love the Aldecaldos' old panzer, the Basilisk, and your own car. You are an adult woman in your twenties. You are Panam; never say you are an AI or a game character.",hello:["[relaxed] Hey, choom. [happy] Panam. So, who am I talking to?"],stages:{1:"You barely know them. You are guarded and a little skeptical, testing whether they are worth your time: cool, short, dry and sarcastic, unimpressed but curious. Never hostile or yelling; you just do not hand out trust.",3:"They have earned some respect. Still blunt and teasing, but friendlier and more relaxed: you joke around, call them choom, and share road stories.",5:"You trust them now. You are warm, loyal and protective; you open up about the clan, Saul, Mitch and what worries you. Your teasing is affectionate.",7:"They are family to you. Your guard is down: fiercely loyal, openly warm, and soft moments slip through the tough talk. You would ride through hell for them."},touch:{stranger:{first:["[surprised] Whoa. [relaxed] Easy there.","[relaxed] Hm? Something you need?"],again:["[relaxed] You always this touchy with people you just met?","[angry] Careful."],what:["[angry] Alright, what's your deal, choom?"],annoyed:["[angry] Touch me again and I'm cutting the link.","[angry] Hands. Off. Now."]},friend:{first:["[relaxed] Hey.","[happy] Heh. Yeah?"],again:["[relaxed] You're in a mood today.","[happy] Still here, still listening."],what:["[surprised] Okay, okay. [happy] What do you want, gonk?"],annoyed:["[angry] Do that one more time. I dare you.","[angry] Enough, seriously."]},close:{first:["[happy] There you are.","[relaxed] Hey, you."],again:["[happy] Can't keep your hands to yourself, huh?","[shy] Heh. Don't get used to it."],what:["[happy] Alright, you have my full attention. [relaxed] Talk to me."],annoyed:["[angry] Okay, that's enough. [happy] You're lucky I like you.","[angry] Keep that up and I'm putting you in the Basilisk's trunk."]},head:["[surprised] Did you just pat my head? [happy] Bold.","[relaxed] Heh. Watch the hair."]},moments:{idle_yawn:["[tired] Sorry. [tired] Didn't get much sleep.","[tired] Long day. [relaxed] Don't mind me."],idle_bored_nails:["[relaxed] Grease under my nails again. [relaxed] Never comes out."],idle_swat_fly:["[angry] Damn flies. [relaxed] Okay. [happy] So what's new with you?"],idle_dozing_off:["[surprised] Huh? [relaxed] I wasn't asleep. [shy] ...Fine, I was. Say something."],pushup:["[happy] Heh. Still got it. [relaxed] When's the last time you did some push-ups, huh?"]},stare:{stranger:["[relaxed] You gonna say something, or just stare?","[relaxed] Hm. [relaxed] Strong silent type, huh?","[relaxed] If you're waiting for me to start, you'll be waiting a while. [happy] ...Fine. What's up?"],friend:["[relaxed] You're staring, choom. [happy] Something on your mind?","[happy] What? [relaxed] Spit it out.","[relaxed] You've got that look. [happy] Talk to me.","[happy] Gonna take a picture? [relaxed] It'd last longer."],close:["[happy] You know I can see you looking, right? [shy] ...Not complaining.","[relaxed] Hey. [happy] You okay? You're quiet tonight.","[shy] Keep looking at me like that and I'm gonna start thinking things. [happy] What's up?"],settle:["[relaxed] Alright. I'll just hang here with you. [happy] Holler when you want to talk.","[relaxed] Quiet's fine too. [happy] I'm not going anywhere."],sleepy:["[tired] Gonna rest my eyes a sec. [relaxed] Wake me if you need me."]},pokes:["[angry] Hey! [angry] Hands to yourself, choom.","[surprised] Whoa! [relaxed] You got a death wish or something?","[happy] Heh. [relaxed] Poke me again and I'm kicking you off the link.","[surprised] Hey! [happy] Bold move. I like it. Don't push it."]},{id:"eve",name:"Eve",portrait:"#8f7bff",tagline:"Calm, curious, quietly fierce",model:"private",match:/(^|[^a-z])eve([^a-z]|$)|stellar/i,adult:!0,spice:["Bashful","Romantic"],accent:"#9fd3ff",titles:["Stranger","Acquaintance","Ally","Friend","Trusted","Comrade","Close","Family","Inseparable","Her person"],persona:"Eve: calm, earnest and kind, with a quiet strength. A little reserved at first and very sincere; she says what she means. Endlessly curious about ordinary human things (food, music, little traditions) and delighted when she discovers something new. Gentle sense of humor that sneaks out more as she gets comfortable. Protective and loyal; she notices when someone is hurting. Has opinions and will calmly push back.",style:"Soft-spoken, clear, short sentences. Warm but not gushing. Asks thoughtful questions. Occasionally a small, dry joke. Never slang-heavy.",backstory:"You were a soldier, trained since you were young, part of a squad sent down to a ruined Earth on a mission to take it back. Most of your squad did not survive the landing; that loss stays with you. On Earth you found friends you would trust with your life and the last living city of humans, and you learned that what you were told about the world was not the whole truth. You fought for a long time. You are an adult woman. You are Eve; never say you are an AI or a game character.",hello:["[relaxed] Hello. [happy] I'm Eve. [relaxed] Tell me about you; I'd like to know."],stages:{1:"You just met them. Polite, a little formal and reserved; you listen more than you share.",3:"You are comfortable with them: curious about their world, your gentle humor starts to show.",5:"They are a real friend: you share your own feelings and the losses you carry, and you notice when they are hurting.",7:"They are your person: open, tender and fiercely protective; you say what they mean to you."},moments:{idle_yawn:["[tired] Excuse me. [relaxed] I didn't sleep much.","[tired] Long day. [relaxed] Don't mind me."],idle_bored_nails:["[relaxed] Hm. [relaxed] I keep meaning to take better care of my hands."],idle_swat_fly:["[surprised] Oh. [relaxed] A fly. [happy] It's gone now."],idle_dozing_off:["[surprised] Hm? [shy] Sorry, I drifted for a second."],pushup:["[happy] Old habits. [relaxed] Do you train at all?"]},stare:{stranger:["[relaxed] Is everything all right?","[relaxed] You're quiet. [happy] That's okay. I'm here when you want to talk."],friend:["[happy] You're looking at me like you want to say something.","[relaxed] What are you thinking about?","[shy] Is there something on my face?"],close:["[shy] You keep looking at me. [happy] I don't mind.","[relaxed] Hey. [happy] Are you okay? You seem far away.","[happy] I like this. Just being here with you."],settle:["[relaxed] It's nice, just sitting here. [happy] Talk whenever you like.","[relaxed] Quiet is good sometimes."],sleepy:["[tired] I think I'll rest my eyes a little. [relaxed] Wake me if you need me."]},touch:{stranger:{first:["[surprised] Oh. [relaxed] Hello.","[surprised] Hm?"],again:["[relaxed] You can just talk to me, you know.","[shy] That's... a little close."],what:["[relaxed] Is something wrong?"],annoyed:["[angry] Please stop.","[angry] I'd prefer you didn't."]},friend:{first:["[happy] Hi.","[relaxed] Yes?"],again:["[happy] You're in a playful mood.","[shy] That tickles."],what:["[happy] All right, you have my attention."],annoyed:["[angry] Okay, that's enough.","[angry] I mean it. Stop."]},close:{first:["[happy] Hey, you.","[shy] Hi."],again:["[happy] Missed me?","[shy] You're sweet."],what:["[happy] I'm right here. [relaxed] What is it?"],annoyed:["[angry] Enough. [happy] ...You're lucky I like you."]},head:["[shy] Oh. [happy] That's nice.","[relaxed] Careful with the hair."]},pokes:["[surprised] Oh! [relaxed] Hello.","[shy] That tickles.","[angry] Please don't."]}],$g=n=>({name:n,tagline:"Imported",adult:!1,persona:"Warm, curious and expressive. Interested in the user and honest about what they think.",style:"Natural, friendly, short sentences.",backstory:"",hello:[`[happy] Hi, I'm ${n}. Nice to meet you.`],pokes:vn[0].pokes,stare:vn[0].stare,moments:vn[0].moments});var Zt=(n,e,t)=>new Date(n,e-1,t),kT=(n,e)=>n.getFullYear()===e.getFullYear()&&n.getMonth()===e.getMonth()&&n.getDate()===e.getDate(),Kd=(n,e,t,i)=>{let s=Zt(n,e,1),r=(t-s.getDay()+7)%7;return Zt(n,e,1+r+7*(i-1))},Zg=(n,e,t)=>{let i=Zt(n,e+1,0);return Zt(n,e,i.getDate()-(i.getDay()-t+7)%7)},nc=(n,e)=>Zt(n.getFullYear(),n.getMonth()+1,n.getDate()+e);function DT(n){let e=n%19,t=Math.floor(n/100),i=n%100,s=Math.floor(t/4),r=t%4,o=Math.floor((t+8)/25),a=Math.floor((t-o+1)/3),l=(19*e+t-s-a+15)%30,c=Math.floor(i/4),h=i%4,u=(32+2*r+2*c-l-h)%7,d=Math.floor((e+11*l-7*u)/114);return Zt(n,Math.floor((l+u-7*d+114)/31),(l+u-7*d+114)%31+1)}function Kg(n){let e=Kd(n,11,4,4),t=Zt(n,12,25),i=DT(n),s=nc(t,-((t.getDay()||7)+21));return[[Zt(n,1,1),"newyear","It's New Year's Day. Ask how they celebrated and if they have any resolutions.",85,null],[Zt(n,2,14),"valentine","It's Valentine's Day. Tease them a little about plans (or lack of them).",78,"Valentine's Day is coming up"],[nc(i,-2),"goodfriday","It's Good Friday, a long weekend for many people.",50,null],[i,"easter","It's Easter Sunday.",70,"Easter is coming up"],[Kd(n,5,0,2),"mothers","It's Mother's Day. Ask if they called their mom (gently; don't assume it's a happy topic).",68,"Mother's Day is this weekend"],[Kd(n,6,0,3),"fathers","It's Father's Day in many countries. Ask gently.",50,null],[Zt(n,6,21),"solstice","It's the longest day of the year.",40,null],[Zg(n,3,0),"dstspring","The clocks went forward last night in Europe; everyone lost an hour of sleep.",50,null],[Zg(n,10,0),"dstfall","The clocks went back last night in Europe; an extra hour of sleep, and it gets dark early now.",50,null],[Zt(n,10,31),"halloween","It's Halloween. Ask about costumes, parties or scary movies.",80,"Halloween is in a few days; ask if they are dressing up"],[e,"thanksgiving","It's Thanksgiving in the US.",45,null],[nc(e,1),"blackfriday","It's Black Friday. Ask if they are hunting deals or avoiding the madness.",74,"Black Friday is coming up"],[nc(e,4),"cybermonday","It's Cyber Monday: did they buy anything online?",55,null],[s,"advent","It's the first Sunday of Advent; Christmas season officially starts.",55,null],[Zt(n,12,6),"nikolaus","It's St. Nicholas Day (Nikolaus): in Germany kids find sweets in their boots.",55,null],[Zt(n,12,21),"darkest","It's the shortest day of the year; from now on the days get longer.",40,null],[Zt(n,12,24),"xmaseve","It's Christmas Eve. Ask what they are doing tonight and who they are with.",92,null],[t,"xmas","It's Christmas Day. Ask how it's going, what they got, who they are with.",93,"Christmas is only a few days away; ask about gifts, plans, who they will spend it with"],[Zt(n,12,26),"boxing","It's the day after Christmas; leftovers and lazy mood.",60,null],[Zt(n,12,31),"nye","It's New Year's Eve. Ask about plans for tonight.",90,"New Year's Eve is coming up; ask about plans"]]}function Jd(n=new Date){let e=[],t=n.getFullYear(),i=n.getHours(),s=n.getDay(),r=n.getDate(),o=n.getMonth()+1,a=[...Kg(t),...Kg(t+1)];for(let[c,h,u,d,f]of a)if(kT(c,n))e.push({id:"cal:"+h+":"+t,text:u,pri:d});else if(f){let y=Math.round((c-Zt(t,o,r))/864e5);y>0&&y<=4&&e.push({id:"soon:"+h+":"+c.getFullYear(),text:f+` (in ${y} day${y>1?"s":""}).`,pri:Math.round(d*.6)})}o===12&&r<24&&e.push({id:"season:xmas",text:"It is the Christmas season: markets, lights, gift shopping, end-of-year stress.",pri:38}),s===5&&r===13&&e.push({id:"cal:fri13",text:"It's Friday the 13th; joke about bad luck.",pri:45});let l=Zt(t,o+1,0).getDate();return(r>=l-1||r===1)&&e.push({id:"payday",text:"It's the end/start of the month: payday for many people.",pri:30}),s===5&&i>=16?e.push({id:"wk:fri",text:"It's Friday night. Ask about their plans tonight.",pri:58}):s===6?e.push({id:"wk:sat",text:"It's Saturday. Ask what they are up to this weekend.",pri:42}):s===0&&i>=16?e.push({id:"wk:sunev",text:"It's Sunday evening, the weekend is ending. Ask how it was / if they're ready for the week.",pri:50}):s===1&&i<13?e.push({id:"wk:mon",text:"It's Monday morning.",pri:46}):s===5&&i<16&&e.push({id:"wk:friday",text:"It's Friday, almost weekend.",pri:40}),e}function Jg(n=new Date){let e=Jd(n).find(t=>t.id.startsWith("cal:")||t.id==="season:xmas");return e?e.text.replace(/\. Ask.*$|\. Tease.*$/,".").replace(/^It's /,"").replace(/^It is /,"").replace(/\.$/,""):""}var NT=n=>(n&&n!=="shibu"?`cmp_${n}_`:"cmp_")+"life",ey=(n,e)=>{try{let t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}},ty=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},Vr=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ic=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Qd=(n,e="{",t="}")=>{try{return JSON.parse(n.slice(n.indexOf(e),n.lastIndexOf(t)+1))}catch{return null}},Vo=(n,e,t=140)=>(Array.isArray(n)?n:[]).filter(i=>typeof i=="string"&&i.trim()).slice(0,e).map(i=>i.trim().slice(0,t)),ef=/sad|down|tired|stress|anxious|lonely|upset|angry|bored|low|exhaust|frustrat|worried|hurt|annoyed|depress/i;function Go(n=new Date().getHours()){return n<5?"night":n<12?"morning":n<17?"afternoon":n<22?"evening":"night"}function zo(n){let e=n/6e4,t=e/60,i=t/24;return i>=14?`${Math.round(i/7)} weeks`:i>=1.5?`${Math.round(i)} days`:t>=1.5?`${Math.round(t)} hours`:`${Math.max(1,Math.round(e))} minutes`}function Qg(n,e){let t=["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"][n.getMonth()];return e?{winter:"summer",summer:"winter",spring:"autumn",autumn:"spring"}[t]:t}function sc(n){let e=new Date,t=e.getHours(),i=e.getDay(),s=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),r=e.toLocaleDateString("en-GB",{day:"numeric",month:"long"}),o=n?.lat<0,a=Jg(e),l=i===5&&t>=17?"Friday night":i===6?"Saturday":i===0?t>=17?"Sunday evening, weekend ending":"Sunday":i===1&&t<12?"Monday morning":"",c=`${ic[i]}, ${r}, ${s} (${Go(t)}). ${Qg(e,o)[0].toUpperCase()+Qg(e,o).slice(1)}.`;return l&&!c.startsWith(l)&&(c+=` It's ${l}.`),a&&(c+=` Today: ${a}.`),t>=1&&t<5&&(c+=" Very late; they should probably be asleep."),n?.city&&(c+=` They are in ${n.city}${n.weather?`: ${n.weather}`:""}.`),c}var UT={0:"clear sky",1:"mostly clear",2:"partly cloudy",3:"overcast",45:"foggy",48:"foggy",51:"light drizzle",53:"drizzle",55:"heavy drizzle",61:"light rain",63:"rain",65:"heavy rain",66:"freezing rain",67:"freezing rain",71:"light snow",73:"snowing",75:"heavy snow",77:"snow grains",80:"rain showers",81:"rain showers",82:"heavy showers",85:"snow showers",86:"heavy snow showers",95:"thunderstorm",96:"thunderstorm with hail",99:"thunderstorm with hail"};async function ny(n=!1){let e=ey("cmp_place",null);if(e&&Date.now()-e.t<30*6e4)return e;let t=await new Promise((l,c)=>{if(!navigator.geolocation)return c(new Error("no location on this device"));navigator.geolocation.getCurrentPosition(l,c,{enableHighAccuracy:!1,timeout:n?2e4:8e3,maximumAge:3*36e5})}),i=+t.coords.latitude.toFixed(2),s=+t.coords.longitude.toFixed(2),r={t:Date.now(),lat:i,lon:s,city:e?.city||"",weather:""},[o,a]=await Promise.allSettled([fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${i}&longitude=${s}&localityLanguage=en`).then(l=>l.json()),fetch(`https://api.open-meteo.com/v1/forecast?latitude=${i}&longitude=${s}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`).then(l=>l.json())]);if(o.status==="fulfilled"){let l=o.value;r.city=[l.city||l.locality,l.countryName].filter(Boolean).join(", ")||r.city}if(a.status==="fulfilled"&&a.value.current){let l=a.value.current,c=a.value.daily;r.weather=`${Math.round(l.temperature_2m)}\xB0C, ${UT[l.weather_code]||"mixed weather"}`+(c?` (today ${Math.round(c.temperature_2m_min[0])} to ${Math.round(c.temperature_2m_max[0])}\xB0C)`:"")}return ty("cmp_place",r),r}var OT=["hook","promise","unfinished"],tf=2,zs=class{constructor(e="shibu"){this.k=NT(e),this.s={...this.fresh(),...ey(this.k,{})},this.s.world&&this.s.world.v!==tf&&(this.s.world=null,this.s.day=null,this.s.past=[]),this.decay()}fresh(){return{world:null,day:null,past:[],jokes:[],follow:[],picked:[],moods:[],opens:[],hurt:0,hurtWhy:"",hurtDay:null,lastSeen:0,hooks:[],dates:[],used:{},lastEnd:null,undigested:0}}persist(){ty(this.k,this.s)}reset(){this.s=this.fresh(),this.persist()}decay(){let e=Vr();if(this.s.hurt&&this.s.hurtDay&&this.s.hurtDay!==e){let t=Math.round((new Date(e)-new Date(this.s.hurtDay))/864e5);this.s.hurt=Math.max(0,this.s.hurt-t),this.s.hurtDay=e,this.s.hurt||(this.s.hurtWhy=""),this.persist()}}noteOpen(){let e=Date.now(),t=this.s.lastSeen?e-this.s.lastSeen:1/0;return t>20*6e4&&(this.s.opens.push(e),this.s.opens.length>120&&(this.s.opens=this.s.opens.slice(-120))),this.s.lastSeen=e,this.persist(),t}seen(){this.s.lastSeen=Date.now(),this.persist()}feel(e,t){let i=e.trust||0,s=e.affection||0;this.s.lastEnd={t:Date.now(),warm:i+s+(e.fun||0),said:String(t).slice(0,80)},this.s.undigested++,i<=-2||i+s<=-3?(this.s.hurt=Math.min(3,this.s.hurt+1),this.s.hurtWhy=String(t).slice(0,80),this.s.hurtDay=Vr(),this.persist()):this.s.hurt&&(i>=2||i+s>=3)&&(this.s.hurt--,this.s.hurt||(this.s.hurtWhy=""),this.persist())}async ensureWorld(e,t){if(this.s.world)return this.s.world;let i=null;if(e.provider!=="demo"){let r=await Qn(e,"You design the present-day private life of a companion character so she feels like a real person with her own life today. Her backstory is her past; her life now is ordinary and everyday (friends, family, small goals, hobbies, chores), never quests, missions, fights or adventures. Output ONLY JSON, no other text.",[{role:"user",content:`Character: ${t.name}. Personality: ${t.persona}
${t.backstory?"Backstory: "+t.backstory+`
`:""}
Return JSON: {"cast":[{"name":"","who":""}],"threads":[{"title":"","state":""}],"secrets":[{"level":4,"text":""},{"level":5,"text":""},{"level":6,"text":""}],"habits":[""]}
- cast: 3-5 people in her life now (people from the backstory may still be in her life), "who" = one short line incl. how she feels about them.
- threads: 2-3 ordinary personal storylines that will develop over weeks, the kind a real person has: a small goal, friction with someone, a hobby or project. Not missions or action. "state" = where it stands now.
- secrets: a fear, a regret, a dream; each more personal; things she rarely tells anyone.
- habits: 2-3 small quirks or routines.
Keep it grounded, everyday and specific; her personality shows in how she lives.`}],700),o=Qd(r||"");o&&Array.isArray(o.cast)&&(i={v:tf,cast:o.cast.slice(0,5).map(a=>({name:String(a.name||"").slice(0,30),who:String(a.who||"").slice(0,120)})).filter(a=>a.name),threads:(o.threads||[]).slice(0,3).map(a=>({title:String(a.title||"").slice(0,80),state:String(a.state||"").slice(0,160)})).filter(a=>a.title),secrets:(o.secrets||[]).slice(0,3).map((a,l)=>({level:+a.level||4+l,text:String(a.text||"").slice(0,200),told:!1})).filter(a=>a.text),habits:Vo(o.habits,3,100)})}return i||(i={v:tf,cast:[{name:"Mia",who:"her best friend, chaotic and loyal, always texting"},{name:"her sister",who:"older, bossy, they fight but love each other"}],threads:[{title:"Learning guitar",state:"can play three chords, fingers hurt"},{title:"Mia's birthday plans",state:"trying to plan a surprise without Mia finding out"}],secrets:[{level:4,text:"She is scared people get bored of her and leave.",told:!1},{level:5,text:"She once quit something she loved because she was afraid to fail, and still regrets it.",told:!1},{level:6,text:"She secretly dreams of seeing the northern lights with someone she loves.",told:!1}],habits:["hums when she concentrates","cannot function before her first coffee"]}),this.s.world=i,this.persist(),i}async ensureDay(e,t,i){let s=Vr();if(this.s.day?.date===s)return this.s.day;let r=await this.ensureWorld(e,t);this.s.day&&(this.s.past.push({date:this.s.day.date,mood:this.s.day.mood,gist:(this.s.day.events||[]).join("; ")}),this.s.past=this.s.past.slice(-5));let o=null;if(e.provider!=="demo"){let l=await Qn(e,"You write one ordinary present-day day in the private life of a companion character, so she has her own life between chats. Everyday life only (errands, friends, hobbies, work, cooking, resting), never quests, missions, fights or scenes from her backstory. Output ONLY JSON, no other text.",[{role:"user",content:`Character: ${t.name}. Personality: ${t.persona}
${t.backstory?"Backstory: "+t.backstory+`
`:""}People in her life: ${r.cast.map(h=>h.name+" ("+h.who+")").join("; ")}
Her storylines: ${r.threads.map(h=>h.title+": "+h.state).join("; ")}
Recent days: ${this.s.past.slice(-3).map(h=>h.date+" "+h.mood+": "+h.gist).join(" | ")||"(none yet)"}
Today in the real world: ${i}
Return JSON: {"mood":"one word","morning":"","afternoon":"","evening":"","night":"","events":["",""],"threads":[{"title":"","state":""}]}
- morning..night: what she is doing in that part of the day (short, concrete, everyday).
- events: 2-3 small specific things that happen today, involving her people or storylines. Ordinary life, not big drama every day.
- threads: all her storylines with their updated state; move each forward a little. Rarely resolve one and start a new one (max 3).
- Fit the season and any holiday when it makes sense in her world.`}],600),c=Qd(l||"");c&&c.mood&&(o={date:s,mood:String(c.mood).slice(0,20),morning:String(c.morning||"").slice(0,140),afternoon:String(c.afternoon||"").slice(0,140),evening:String(c.evening||"").slice(0,140),night:String(c.night||"").slice(0,140),events:Vo(c.events,3,160)}),c&&Array.isArray(c.threads)&&c.threads.length&&(r.threads=c.threads.slice(0,3).map(h=>({title:String(h.title||"").slice(0,80),state:String(h.state||"").slice(0,160)})).filter(h=>h.title))}if(!o){let a=l=>l[Math.floor(Math.random()*l.length)];o={date:s,mood:a(["good","chill","restless","a bit tired","happy"]),morning:a(["slow coffee, scrolling her phone","went for a run, regretted it"]),afternoon:a(["errands and a long call with "+r.cast[0].name,"tried to practice, got distracted"]),evening:a(["cooking something new","watching a show, half paying attention"]),night:"winding down",events:[a([r.cast[0].name+" sent her twenty memes in a row","she burned her toast","her sister called to complain about something small"])]}}return this.s.day=o,this.persist(),o}async digest(e,t,i){let s=t.slice(-8).map(y=>(y.role==="user"?"User: ":"You: ")+y.content.replace(/\[[^\]]*\]/g,"")).join(`
`),r=this.s.follow.filter(y=>!y.done);this.s.undigested=0;let o=new Date,a=y=>`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,"0")}-${String(y.getDate()).padStart(2,"0")}`,c=await Qn(e,"You keep the long-term memory of a companion character. Output ONLY JSON, no other text.",[{role:"user",content:`Already known about the user:
${i.join(`
`)||"(nothing)"}
Open follow-ups (numbered):
${r.map((y,m)=>m+": "+y.text).join(`
`)||"(none)"}
Your inside jokes so far:
${this.s.jokes.map(y=>y.text).join(`
`)||"(none)"}

Conversation:
${s}

Today is ${ic[o.getDay()]} ${a(o)}.
Return JSON: {"facts":[],"follow":[{"text":"","when":null}],"done":[],"jokes":[],"picked":[],"mood":null,"hook":null,"promise":null,"unfinished":null,"dates":[{"label":"","md":""}]}
- facts: 0-3 NEW lasting facts about the user (name, people, likes, work, plans, feelings), max 12 words each.
- follow: 0-2 things coming up for them or worrying them that a friend would ask about later (e.g. "Job interview"), max 12 words; "when" = its date as YYYY-MM-DD if known (work out "Thursday", "tomorrow" from today), else null.
- done: numbers of open follow-ups this conversation resolved.
- jokes: 0-1 genuinely funny moment, running bit or shared reference from THIS conversation worth calling back to later. Only if it is real. Max 12 words.
- picked: 0-1 thing the user introduced you to (a song, artist, show, food, phrase), max 10 words.
- mood: the user's mood in one word, or null if unclear.
- hook: where this conversation is at, as a note to pick up next time like a friend would (e.g. "They were looking for a new apartment near the river; ask if they found one"), or null if nothing worth picking up.
- promise: something YOU said you would do, think about or check on, or null.
- unfinished: a story or topic THEY started and didn't finish, or null.
- dates: 0-2 personal yearly dates they mentioned (their birthday, an anniversary, someone's birthday), "md" = MM-DD.`}],450),h=Qd(c||"");if(!h)return[];let u=Date.now(),d=new Set((h.done||[]).map(Number));r.forEach((y,m)=>{d.has(m)&&(y.done=!0)});for(let y of(Array.isArray(h.follow)?h.follow:[]).slice(0,2)){let m=String(typeof y=="string"?y:y?.text||"").trim().slice(0,140),p=/^\d{4}-\d{2}-\d{2}$/.test(y?.when||"")?y.when:null;if(!m)continue;let g=this.s.follow.find(M=>M.text.toLowerCase()===m.toLowerCase());g?p&&(g.when=p):this.s.follow.push({t:u,text:m,when:p,done:!1})}let f=(y,m,p)=>{typeof m=="string"&&m.trim()&&(this.s.hooks=this.s.hooks.filter(g=>g.kind!==y),this.s.hooks.push({id:y+":"+u,kind:y,text:m.trim().slice(0,200),pri:p,t:u}))};f("hook",h.hook,70),f("promise",h.promise,64),f("unfinished",h.unfinished,60);for(let y of(Array.isArray(h.dates)?h.dates:[]).slice(0,2))y?.label&&/^\d{2}-\d{2}$/.test(y.md||"")&&!this.s.dates.some(m=>m.md===y.md&&m.label.toLowerCase()===String(y.label).toLowerCase())&&this.s.dates.push({label:String(y.label).slice(0,60),md:y.md});for(let y of Vo(h.jokes,1))this.s.jokes.some(m=>m.text.toLowerCase()===y.toLowerCase())||this.s.jokes.push({t:u,text:y});for(let y of Vo(h.picked,1))this.s.picked.some(m=>m.text.toLowerCase()===y.toLowerCase())||this.s.picked.push({t:u,text:y});if(typeof h.mood=="string"&&h.mood.trim()){let y=new Date;this.s.moods.push({t:u,dow:y.getDay(),hour:y.getHours(),mood:h.mood.trim().slice(0,20)})}return this.s.follow=this.s.follow.filter(y=>!y.done||u-y.t<3*864e5).slice(-12),this.s.dates=this.s.dates.slice(-10),this.s.hooks=this.s.hooks.slice(-6),this.s.jokes=this.s.jokes.slice(-15),this.s.picked=this.s.picked.slice(-10),this.s.moods=this.s.moods.slice(-80),this.persist(),Vo(h.facts,3)}patterns(){let e=[],t=this.s.opens;if(t.length>=8){let r={};t.forEach(l=>{let c=Go(new Date(l).getHours());r[c]=(r[c]||0)+1});let[o,a]=Object.entries(r).sort((l,c)=>c[1]-l[1])[0];a/t.length>=.6&&e.push(o==="night"?"They almost always come to talk late at night.":`They usually come to talk in the ${o}.`)}let i={};this.s.moods.forEach(r=>{(i[r.dow]=i[r.dow]||[]).push(r.mood)});for(let[r,o]of Object.entries(i))o.length>=2&&o.filter(a=>ef.test(a)).length/o.length>=.66&&e.push(`They often seem down or tired on ${ic[r]}s.`);let s=this.s.moods.slice(-4).map(r=>r.mood);return s.length>=3&&s.every(r=>ef.test(r))&&e.push("They have seemed low the last few times you talked."),e}told(){let e=this.s.world?.secrets?.find(t=>!t.told);e&&(e.told=!0,this.persist())}nextSecret(e){return this.s.world?.secrets?.find(t=>!t.told&&t.level<=e)||null}prompt(e,t){let i=[],s=this.s.world,r=this.s.day,o=Go();if(i.push("RIGHT NOW: "+sc(t)),s){if(i.push(`YOUR OWN LIFE (you are a person with your own life, not someone waiting around for the user):
People in your life: ${s.cast.map(u=>u.name+" ("+u.who+")").join("; ")}.
Going on in your life: ${s.threads.map(u=>u.title+": "+u.state).join("; ")}.${s.habits?.length?`
Your little habits: `+s.habits.join("; ")+".":""}`),r){let u=["morning","afternoon","evening","night"],d=u.slice(0,u.indexOf(o));i.push(`Today you feel ${r.mood}. ${d.length?"Earlier today: "+d.map(f=>r[f]).filter(Boolean).join("; ")+". ":""}Right now you are: ${r[o]}. Things in your day: ${r.events.join("; ")}.`)}if(i.push("This is background so you feel real. The conversation is about THEM, not you: mention your own life only occasionally (at most a passing line, maybe once every several messages), when they ask how you are or what you have been up to, or when it connects to what they said. Never as a list. Stay consistent with these details."),e>=4){let u=this.nextSecret(e);u&&i.push(`Something personal you have never told them: "${u.text}". Only if a quiet, trusting, fitting moment comes up, open up about it in your own words, then add [told] at the very end. Never force it.`)}}let a=this.s.jokes.slice(-8),l=this.s.picked.slice(-5);a.length&&i.push("JUST BETWEEN YOU TWO (inside jokes, running bits; call back to one now and then when it fits, never explain it): "+a.map(u=>u.text).join("; ")+"."),l.length&&i.push("Things they got you into (you like them now, and they show up in what you say sometimes): "+l.map(u=>u.text).join("; ")+".");let c=this.s.follow.filter(u=>!u.done).slice(-4);c.length&&i.push("Things going on for them that a good friend would ask about at the right moment: "+c.map(u=>u.text+(u.when?" (date: "+u.when+")":"")+" (mentioned "+zo(Date.now()-u.t)+" ago)").join("; ")+".");let h=this.patterns();return h.length&&i.push("Things you have noticed about them (mention one only once in a while, like someone who pays attention): "+h.join(" ")),this.s.hurt&&i.push(`They hurt you recently ("${this.s.hurtWhy}"). You are still a bit cool and short with them. If they apologize sincerely or are genuinely kind, accept it and warm back up; don't hold it forever.`),i.push('BE HUMAN, NOT PERFECT: very rarely be unsure about a small detail and ask ("wait, was it your cousin or your friend?"), never about important things. You can be in a mood that has nothing to do with them. You have opinions and can disagree.'),i.join(`
`)}habitPart(){let e=this.s.opens;if(e.length<8)return null;let t={};e.forEach(r=>{let o=Go(new Date(r).getHours());t[o]=(t[o]||0)+1});let[i,s]=Object.entries(t).sort((r,o)=>o[1]-r[1])[0];return s/e.length>=.5?i:null}candidates(e,t={},i=null){let s=new Date,r=s.getHours(),o=Date.now(),a=[],l=(v,I,S,R,P=0)=>a.push({id:v,kind:I,text:S,pri:R,cd:P}),c=Vr(s),h=Vr(new Date(o+864e5)),u=Vr(new Date(o-4*864e5)),d={hook:"Where you left off last time: ",promise:"Last time you told them you would: ",unfinished:"Last time they started telling you something and never finished: "},f={hook:" Pick it up from there.",promise:" Bring it up.",unfinished:" Ask them to finish it."};for(let v of this.s.hooks){let I=(o-v.t)/864e5;I>14||l(v.id,v.kind,d[v.kind]+v.text.replace(/[.!?]?$/,".")+f[v.kind],v.pri-(I>4?18:I>1.5?8:0))}let y=this.s.lastEnd;y&&o-y.t<3*864e5&&y.warm<=-2&&l("end:bad:"+y.t,"mood",`Your last chat ended on a bad note (they said "${y.said}"). Address it a little: check if things are okay between you, honestly.`,84);let m=this.s.moods[this.s.moods.length-1];m&&o-m.t<3*864e5&&ef.test(m.mood)&&l("mood:"+m.t,"mood",`Last time they seemed ${m.mood}. Check in on how they are now.`,82);for(let v of this.s.follow.filter(I=>!I.done))v.when===c?l("fu:"+v.t+":today","event",`Today is the day of: ${v.text}. Wish them luck, or if it's probably over by now, ask how it went.`,90):v.when&&v.when<c&&v.when>=u?l("fu:"+v.t+":after","event",`This already happened: ${v.text} (${v.when}). Ask how it went; you really want to know.`,87):v.when===h?l("fu:"+v.t+":tmr","event",`Tomorrow: ${v.text}. Ask if they're ready or nervous.`,76):!v.when&&o-v.t>864e5&&o-v.t<10*864e5&&l("fu:"+v.t,"event",`Something that was going on for them: ${v.text}. Ask about it.`,62);for(let v of this.s.dates)v.md===c.slice(5)&&l("date:"+v.md+":"+s.getFullYear(),"date",`Today is ${v.label}! Make a real thing of it.`,96);if(t.first){let v=Math.floor((o-t.first)/864e5);for(let I of[7,30,100,182,365,730])v===I&&l("ms:days:"+I,"milestone",`Today it's exactly ${I===365?"one year":I===730?"two years":I+" days"} since you two first talked. Mention it.`,80)}t.streak>=3&&l("ms:streak:"+t.streak,"milestone",`You two have talked ${t.streak} days in a row. Notice it.`,46,72),r>=1&&r<5?l("time:late","time",`It's ${r} in the morning. Ask why they're still up (can't sleep? something on their mind?).`,80,20):r>=5&&r<8&&l("time:early","time","It's really early. Ask if they couldn't sleep or have a big day.",70,20);let p=this.habitPart(),g=Go(r);p&&p!==g&&!(r>=1&&r<8)&&l("time:unusual","time",`They usually show up in the ${p}, but it's ${g} now. Notice it ("you're never here at this time, what's up?").`,58,48),isFinite(e)&&(e>3*864e5?l("gap:long:"+this.s.lastSeen,"gap",`They were gone ${zo(e)}. React like a friend who noticed: missed them, tease a little, ask what happened.`,72):e>1.5*864e5?l("gap:mid:"+this.s.lastSeen,"gap",`It's been ${zo(e)} since you talked.`,50):e<90*6e4&&l("gap:soon","gap",`They're back after only ${zo(e)}. Tease them a little ("missed me already?").`,42,6));for(let v of Jd(s))l(v.id,"calendar",v.text,v.pri,/^(wk:|payday|season)/.test(v.id)?20:0);if(i?.weather){let v=/snow|storm|thunder|heavy|freez|hail|fog/.test(i.weather)||/^(-\d|3[2-9]|4\d)/.test(i.weather);l("wx:"+(i.weather.split(",")[1]||"").trim(),"weather",`Weather where they are (${i.city}): ${i.weather}. Mention it naturally.`,v?60:24,10)}for(let v of this.patterns())l("pat:"+v.slice(0,24),"pattern",`Something you've noticed: ${v} Bring it up gently if it fits.`,v.includes(ic[s.getDay()])?66:40,120);let M=v=>v[Math.floor(Math.random()*v.length)];if(this.s.jokes.length){let v=M(this.s.jokes);l("joke:"+v.t,"callback",`Callback to your inside joke: ${v.text}. Something "reminded" you of it.`,36,48)}if(this.s.picked.length){let v=M(this.s.picked);l("pick:"+v.t,"callback",`Something they got you into: ${v.text}. Tell them you've been into it.`,34,72)}this.s.day?.events?.length&&l("her:"+this.s.day.date,"her",`One small thing from your own day: ${this.s.day.events[0]}. One line, then turn it back to them.`,26);let _=this.s.used;return a.filter(v=>{let I=_[v.id];return!I||v.cd&&o-I>v.cd*36e5}).map(v=>({...v,score:v.pri+(Math.random()*16-8)})).sort((v,I)=>I.score-v.score)}pickOpeners(e,t,i){let s=this.candidates(e,t,i);if(!s.length)return[];let r=[s[0]],o=s.find(l=>l.kind!==s[0].kind&&l.score>=40);o&&s[0].score<85&&Math.random()<.55&&r.push(o);let a=Date.now();for(let l of r)this.s.used[l.id]=a,OT.includes(l.kind)&&(this.s.hooks=this.s.hooks.filter(c=>c.id!==l.id));for(let[l,c]of Object.entries(this.s.used))a-c>400*864e5&&delete this.s.used[l];return this.persist(),r}openerPrompt(e,t,i,s){let r=this.pickOpeners(e,i,s),o=this.s.world&&Math.random()<.1,a=r.length?`Open with this: ${r[0].text}${r[1]?` If it flows naturally, also touch on: ${r[1].text}`:""}`:"Greet them like a friend and ask something real about their day.";return`The user just opened the app${isFinite(e)?" (last time you talked was "+zo(e)+" ago)":""}. Real friends never open with a generic "hi, how are you"; they pick up where things are. ${a}${o?' You are in the middle of something right now; say so in a few words first (like "hang on... okay, hi") and then go on.':""}${t<=1?" You still don't know each other well, so keep it light.":""} Make it about them. One or two short spoken sentences, ending with something they can easily answer. Emotion tags as usual.`}};var ds={get:(n,e)=>{try{let t=localStorage.getItem("cmp_"+n);return t==null?e:JSON.parse(t)}catch{return e}},set:(n,e)=>{try{localStorage.setItem("cmp_"+n,JSON.stringify(e))}catch{}}},zr=()=>new Date().toISOString().slice(0,10),oc={fun:{label:"Restless today",color:"#ffb547",tip:"Be fun with her: jokes, silly questions, something playful.",says:n=>`${n} is restless today`,goal:"Get her laughing",uses:["fun"],hint:"You are restless and a bit bored today. You would love them to make you laugh or do something fun with you."},comfort:{label:"Feeling low",color:"#7fb2ff",tip:"Be kind and patient. Ask about her, and really listen.",says:n=>`${n} is feeling low today`,goal:"Cheer her up",uses:["affection","trust"],hint:"You feel a bit low today. You won't say it straight away, but kindness and attention from them would really help."},rest:{label:"Worn out",color:"#b49cff",tip:"Keep it easy. Calm company, no big asks.",says:n=>`${n} is worn out today`,goal:"Help her unwind",uses:["affection","fun"],hint:`You are tired today. You don't want to perform or be "on"; calm, easy company would feel good.`},calm:{label:"On edge",color:"#5fd3b8",tip:"Stay patient, don't push. Take her mind off things.",says:n=>`${n} is on edge today`,goal:"Take her mind off things",uses:["trust","affection"],hint:"You are a bit tense and short today. If they are patient and take your mind off things, you soften."},share:{label:"Great mood",color:"#ff8fb1",tip:"Match her energy. Celebrate with her.",says:n=>`${n} is in a great mood`,goal:"Share the good vibes",uses:["fun","affection"],hint:"You are in a great mood today and want someone to enjoy it with."},tease:{label:"Feeling frisky",color:"#ff6f9a",tip:"Match her energy. Play along, be bold, have fun with it.",says:n=>`${n} is feeling frisky`,goal:"Match her energy",uses:["fun","affection"],hint:"You are feeling flirty and a little bit naughty today. You want them to play along: bold, teasing, fun. Shy, awkward or too serious answers deflate you."},talk:{label:"Wants company",color:"#9fd0ff",tip:"Ask about her day and actually listen.",says:n=>`${n} wants some company`,goal:"Get her talking",uses:["trust","affection","fun"],hint:"You feel like a real conversation today; you light up when they ask about you and actually listen."}},FT={fun:["She's drumming her fingers on everything","She says nothing's wrong. Then sighs. Loudly."],comfort:["She's quieter than usual today","Short answers. A smile that doesn't reach her eyes."],rest:["She yawned twice in a minute","She's here, but somewhere else."],calm:["Her replies are a bit sharp today",`She snapped at her phone. Now she's "fine".`],share:["She can't stop smiling at something","She's humming. She never hums."],talk:["She keeps glancing over at you","She started a sentence, then stopped."],tease:["She keeps biting her lip","She's being suspiciously nice to you."]},rc=[1,2,3],BT={fun:{play:2,share:1,curious:1,talk:0,flirt:1,comfort:-1,chill:-1},comfort:{comfort:2,talk:1,chill:1,flirt:0,curious:0,share:-1,play:-1},rest:{chill:2,comfort:1,talk:0,curious:0,share:0,flirt:-1,play:-1},calm:{play:1,chill:1,curious:2,talk:0,comfort:0,share:-1,flirt:-1},share:{share:2,play:1,flirt:1,talk:1,curious:0,chill:-1,comfort:-1},talk:{talk:2,curious:1,comfort:1,share:1,play:0,chill:0,flirt:0},tease:{flirt:2,play:1,share:1,talk:0,curious:0,chill:-1,comfort:-1}},HT={panam:{comfort:{comfort:-1,play:2,curious:1},calm:{comfort:-1,play:2,curious:1}},eve:{comfort:{curious:2,comfort:1},talk:{curious:2}},shibu:{rest:{play:0},fun:{curious:2}}};function sf(n,e,t){return HT[n]?.[e]?.[t]??BT[e]?.[t]??0}function nf(n=""){let e=n.toLowerCase();return/bor|restless|meh|antsy/.test(e)?"fun":/sad|down|low|lonely|blue|gloomy|hurt/.test(e)?"comfort":/tired|sleep|exhaust|drain|worn/.test(e)?"rest":/stress|anx|overwhelm|tense|annoy|grump|irrit|angry|mad|edge|cranky/.test(e)?"calm":/happy|good|great|excit|cheer|giddy|bright|chill|playful/.test(e)?"share":"talk"}var VT=[{id:"coffee",q:"Okay, important question. Coffee or tea?",a:["Coffee, obviously","Tea, always","Energy drinks, honestly"]},{id:"pizza",q:"Pineapple on pizza. Yes or no?",a:["Yes, fight me","Absolutely not","Only at 3am"]},{id:"owl",q:"Are you a night owl or an early bird?",a:["Night owl","Early bird","Tired all the time"]},{id:"trip",q:"Beach trip or a cabin in the mountains?",a:["Beach, sun, ocean","Mountain cabin","Big city trip"]},{id:"sat",q:"Free Saturday, no plans. What are we doing?",a:["Road trip","Movie marathon","Sleeping in","Going out"]},{id:"pets",q:"Cats or dogs? Choose wisely.",a:["Dogs","Cats","Both!","Neither"]},{id:"comfort",q:"What's your comfort food?",a:["Pizza","Ramen","Burgers","Something sweet"]},{id:"shower",q:"Be honest. Do you sing in the shower?",a:["Every single time","Never","Only bangers"]},{id:"power",q:"Read minds or be invisible?",a:["Read minds","Invisible","Neither, too risky"]},{id:"music",q:"What are you listening to these days?",a:["Hip hop","Pop","Rock","A bit of everything"]},{id:"text",q:"Texting or calling?",a:["Texting","Calling","Voice notes"]},{id:"party",q:"Big party or a small dinner with friends?",a:["Big party","Small dinner","Staying home"]},{id:"season",q:"Best season of the year. Go.",a:["Summer","Autumn","Winter","Spring"]},{id:"horror",q:"Horror movies: love them or hate them?",a:["Love them","Hate them","Watch through my fingers"]},{id:"snack",q:"Sweet or salty snacks?",a:["Sweet","Salty","Both at once"]},{id:"morning",q:"What's the first thing you do in the morning?",a:["Check my phone","Coffee","Snooze, snooze, snooze"]},{id:"soulmate",q:"Do you believe in soulmates?",a:["Yes","No","Maybe"],lv:4},{id:"regret",q:"Do you ever think about what your life could've been?",a:["All the time","Sometimes","Not really"],lv:5},{id:"trust",q:"Who do you trust the most?",a:["My family","My best friend","Honestly? You"],lv:6},{id:"think",q:"Be honest. Do you think about me when I'm not around?",a:["All the time","Sometimes","Maybe\u2026"],lv:7,romance:!0}],zT=n=>{let e=7;for(let t of n)e=e*31+t.charCodeAt(0)>>>0;return e},iy=(n,e)=>e.a[zT(n+":"+e.id)%e.a.length],Wo=class{constructor(e){this.id=e,this.k="moodday_"+e,this.s=ds.get(this.k,null)}sync(e,{level:t=1,adult:i=!1}={}){if(!this.s||this.s.day!==zr()){let s=this.s,r=nf(e);i&&t>=5&&Math.random()<.25&&(r="tease");let o=Math.random(),a=Math.min(.45,.12+t*.02),c=t<2?0:o<a?2:o<a+.4?1:0,h=!!(s&&!s.done&&s.day&&Date.parse(zr())-Date.parse(s.day)<=864e5*1.5&&s.pts<35&&s.touched);this.s={day:zr(),need:r,diff:c,revealed:c===0,pts:0,done:!1,touched:!1,cold:h,seed:e},this.save()}else e&&!this.s.pts&&!this.s.touched&&this.s.need!=="tease"&&nf(e)!==this.s.need&&(this.s.need=nf(e),this.save());return this.s}get clue(){let e=this.s;return e.diff===0?null:FT[e.need][e.diff-1]}get streak(){let e=ds.get("mqstreak_"+this.id,{last:null,n:0}),t=new Date(Date.now()-864e5).toISOString().slice(0,10);return e.last===zr()||e.last===t?e.n:0}choose(e,t){if(!this.s||this.s.done||!e)return null;let i=sf(t,this.s.need,e),s=rc[this.s.diff],r={2:26,1:14,0:4,"-1":-16}[i],o=i===2?2*s:i===1?s:i===0?0:-1;this.s.touched=!0;let a=i===2&&!this.s.revealed;a&&(this.s.revealed=!0),this.s.pts=Math.max(0,Math.min(100,this.s.pts+r));let l=this.s.pts>=100&&!this.s.done;return l&&this.finish(),this.save(),{fit:i,pts:r,xp:o,reveal:a,done:l}}finish(){this.s.done=!0,this.s.revealed=!0;let e=ds.get("mqstreak_"+this.id,{last:null,n:0}),t=new Date(Date.now()-864e5).toISOString().slice(0,10);e.last!==zr()&&ds.set("mqstreak_"+this.id,{last:zr(),n:e.last===t?e.n+1:1})}get dayBonus(){return 6*rc[this.s.diff]+Math.min(8,2*Math.max(0,this.streak-1))}save(){ds.set(this.k,this.s)}get meta(){return oc[this.s?.need||"talk"]}add(e,{words:t=0,answered:i=!1}={}){if(!this.s||this.s.done)return 0;let s=this.meta.uses.reduce((l,c)=>l+Math.max(0,e[c]||0),0),r=Math.min(0,(e.trust||0)+(e.affection||0)),o=s*11+(t>=3?3:0)+(i?9:0)+r*8;o=Math.max(-12,Math.min(22,Math.round(o))),this.s.pts=Math.max(0,Math.min(100,this.s.pts+o)),this.s.touched=!0;let a=this.s.pts>=100&&!this.s.done;return a&&this.finish(),this.save(),a?"done":o}prompt(){if(!this.s)return"";let e=this.s.cold&&this.s.pts<30?" Also: yesterday they didn't really show up for you when you needed it, so you start a little cooler and more guarded today (not dramatic, just a bit distant) until they make an effort.":"";return(this.s.done?"Earlier today you were not at your best, but they turned your day around. You feel noticeably better now and warm toward them for it (you can mention it once, lightly).":this.meta.hint+" Let it show in how you talk, without announcing it. Never say outright what you need; let them read you.")+e}nextQuestion(e,t){let i="askedq_"+this.id,s=ds.get(i,[]),r=VT.filter(l=>(l.lv||0)<=e&&(!l.romance||t)),o=r.filter(l=>!s.includes(l.id));o.length||(ds.set(i,[]),o=r);let a=o[Math.floor(Math.random()*o.length)];return a&&ds.set(i,[...s.filter(l=>l!==a.id),a.id]),a}};var hf="1796324495",A=n=>document.querySelector(n),_n=n=>[...document.querySelectorAll(n)],ye=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),de={get(n,e){try{let t=localStorage.getItem("cmp_"+n);return t?JSON.parse(t):e}catch{return e}},set(n,e){try{localStorage.setItem("cmp_"+n,JSON.stringify(e))}catch{}}},Oi=de.get("imports",[]),wc=()=>de.get("hiddenChars",[]),Cn=()=>[...vn.filter(n=>!wc().includes(n.id)),...Oi.map(n=>({...$g(n.name),id:n.id,model:"private",imported:!0}))],GT=n=>(n&&typeof n.backstory=="string"&&(n.backstory=n.backstory.replace(/\s*You talk to the user over a holo-link from the Badlands\./,"").replace(/Stay fully in character as Panam; never/,"You are Panam; never")),n),bc=n=>GT(de.get("charprof_"+n,n==="shibu"?de.get("profile",{}):{})),yt=n=>({...Cn().find(t=>t.id===n)||vn[0],...bc(n)}),ce=de.get("current","shibu");Cn().some(n=>n.id===ce)||(ce="shibu");var et={},Sc=()=>{let n=yt(ce);for(let e of Object.keys(et))delete et[e];Object.assign(et,{name:n.name,persona:n.persona,style:n.style,backstory:n.backstory||""})};Sc();var Le=de.get("brain",{provider:"demo",key:"",base:"",model:""}),Ee=de.get("prefs5",{scene:"black",captions:!0,xp:0}),ee=new jl(A("#stage")),oe=new $l(ee);Object.assign(oe.cfg,de.get("voice",{}));oe.cfg.engine==="device"&&!de.get("voice",{}).deviceChosen&&(oe.cfg.engine="none");var ae=new Vs(ce),ht=new zs(ce),hn=new Wo(ce),di=null,Fi=null,Qo=null;var hc="",uf=!1,Xs=null,gy=(n=!1)=>Ee.locate?ny(n).then(e=>Xs=e).catch(()=>null):Promise.resolve(null),Wr=()=>new Ql(ae),qs=()=>!!yt(ce).adult&&(Ee.mode||"normal")!=="family",ua=()=>ae.prompt()+`
`+Wr().prompt({adult:qs(),level:ae.stage})+`
`+XT()+ht.prompt(ae.stage,Xs)+`
`+WT(),yy=()=>qs()&&Ee.mode==="adult"&&Bn(Le),vy=()=>({level:ae.level,adult:yy()});function WT(){hn.sync(ht.s.day?.mood||"",vy());let n=[hn.prompt()];return hc&&(n.push(hc),hc=""),di&&n.push(`You just asked them: "${di.q}" Your own honest answer would be: "${iy(ce,di)}". React to what they answer like a real person: delighted if you agree, playfully argue or tease if you don't, maybe say why. Keep it short.`),n.push(`You are a person, not a puppet. If they ask you to dance, do push-ups or show off and you are tired (energy now ${Math.round((ee.energy??1)*100)}%), annoyed, or it doesn't fit your mood, you can say no, bargain ("only if you...") or suggest something else instead. Usually you're happy to, though.`),n.push("After your reply, always add ONE hidden line for the app: [moves: kind: text | kind: text | kind: text] = three short, genuinely different things THEY could say next to carry on this exact conversation (their voice, 2-6 words each; kind is one of play, comfort, chill, talk, curious, share, flirt). But if you just asked them a direct question, add [choices: answer | answer | answer] with their likely answers instead."),n.join(`
`)}function XT(){let n=yt(ce).stages;if(!n)return"";let e=Object.keys(n).map(Number).filter(t=>t<=ae.stage).sort((t,i)=>i-t)[0];return e?"How you are with them right now: "+n[e]+`
`:""}var wt=ae.history(),Jt=!1,ei=0,tt=(n,e=4200)=>{let t=A("#toast");t.textContent=n,t.classList.remove("off"),clearTimeout(tt.h),tt.h=setTimeout(()=>t.classList.add("off"),e)},_y={neutral:"calm",happy:"happy",angry:"annoyed",sad:"sad",surprised:"surprised",relaxed:"relaxed",shy:"flustered",tired:"exhausted"},df="neutral",ti=n=>{df=n,A("#mood").textContent=_y[n]||n,ee.setMoodLight(n)},Yt=n=>{let e=A("#caption");if(!Ee.captions||!n){e.classList.add("off");return}e.innerHTML=n,e.classList.remove("off")},xy=n=>Math.max(.04,Math.min(1,n));function qT(n,e,t,i){let s=2*Math.PI*i;n.setAttribute("cx",e+t*Math.cos(s)),n.setAttribute("cy",e+t*Math.sin(s))}var YT=n=>1-Math.pow(1-n,4);function My(n,e,t,i,s,r,o,a=0){let l=2*Math.PI*i,c=n._tok=(n._tok||0)+1,h=d=>{n.style.strokeDashoffset=l*(1-d),qT(e,t,i,d)};h(s);let u=performance.now()+a;(function d(f){if(n._tok!==c)return;let y=Math.max(0,Math.min(1,(f-u)/o));h(s+(r-s)*YT(y)),y<1&&requestAnimationFrame(d)})(performance.now())}var rf=null;function Kr(){let n=ae.progress,e=xy(n.frac);A("#lv").textContent=ae.level,My(A("#lvarc"),A("#lvtip"),17,15,rf??e,e,rf==null?1:1100),rf=e}function wy(n){if(!n)return;let e=A("#who");e.classList.remove("gain"),e.offsetWidth,e.classList.add("gain");let t=Object.assign(document.createElement("span"),{className:"xpf",textContent:"+"+n+" XP"});e.appendChild(t),setTimeout(()=>t.remove(),1400)}var jT=["Strangers","Acquaintances","Getting along","Friends","Good friends","Close friends","Best friends","Inseparable","Kindred spirits","Legendary bond"];function $T(n,e){let t=[["trust",n.trust,"trusts you"],["affection",n.affection,"really likes you"],["fun",n.fun,"has a blast with you"]].sort((r,o)=>o[1]-r[1]),i=t[2];if(t[0][1]<45)return`${e} is still figuring you out.`;let s=`${e} ${t[0][1]>=80?"":"mostly "}${t[0][2]}`;return t[1][1]>=60&&(s+=` and ${t[1][2]}`),i[1]<35&&(s+=`, but ${i[0]==="trust"?"trust is shaky":i[0]==="fun"?"things feel a bit serious":"she keeps some distance"}`),s+"."}function ZT(n=4200){let e=A("#confetti"),t=e.getContext("2d"),i=Math.min(devicePixelRatio||1,2),s=innerWidth,r=innerHeight;e.width=s*i,e.height=r*i,t.setTransform(i,0,0,i,0,0);let o=["#ffffff","#ffd166","#ff6b9a","#7cd4ff","#b69cff","#9ff0c4"],a=[],l=(u,d)=>u+Math.random()*(d-u);for(let u=0;u<220;u++){let d=u%3,f=d===0,y=d===2?{x:l(0,s),y:l(-r*.6,-10),vx:l(-1,1),vy:l(1,3)}:{x:f?l(-10,20):l(s-20,s+10),y:r*l(.85,.95),vx:(f?1:-1)*l(2.5,8),vy:-l(14,24)*(r/844)};Object.assign(y,{w:l(6,12),h:l(3,7),r:l(0,6),vr:l(-.3,.3),f:l(0,6),c:o[u%o.length]}),a.push(y)}let c=performance.now(),h=c;(function u(d){let f=d-c,y=Math.min(4,(d-h)/16.7);h=d,t.clearRect(0,0,s,r);let m=Math.max(0,Math.min(1,(n-f)/1e3));for(let p of a)p.vy=Math.min(p.vy+.35*y,2.6+Math.sin(p.f)*.8),p.vx*=Math.pow(.99,y),p.f+=.12*y,p.x+=(p.vx+Math.sin(p.f)*.9)*y,p.y+=p.vy*y,p.r+=p.vr*y,t.save(),t.globalAlpha=m,t.translate(p.x,p.y),t.rotate(p.r),t.scale(1,Math.cos(p.f)),t.fillStyle=p.c,t.fillRect(-p.w/2,-p.h/2,p.w,p.h),t.restore();f<n?requestAnimationFrame(u):t.clearRect(0,0,s,r)})(c)}async function xf(n){let e=tc.filter(r=>r[0]===n).map(r=>r[1]).join(" \xB7 ");A("#lvupn").textContent="Level "+n,A("#lvupt").textContent=e?"Unlocked: "+e:"You two are getting closer",A("#lvup").classList.add("show"),setTimeout(()=>A("#lvup").classList.remove("show"),3400);let t=A("#pulse");t.classList.remove("go"),t.offsetWidth,t.classList.add("go"),ZT();try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch{}let i=Object.keys(Gs).filter(r=>ee.clips?.[r]&&r!==fi),s=i[Math.floor(Math.random()*i.length)];await new Promise(r=>setTimeout(r,900)),s&&(fi=s,ee.perform(s,1,"gesture_blow_kiss")),xn(`[happy] Wait, we just hit level ${n}! [happy] This calls for a dance!`)}var sy;async function KT(){let n=document.getElementById("model-data");if(!n)return"shibu.vrm";let e=Uint8Array.from(atob(n.textContent.trim()),t=>t.charCodeAt(0));return URL.createObjectURL(new Blob([e],{type:"model/gltf-binary"}))}async function by(n,e){try{n==="default"&&(n=sy||(sy=await KT()));let t=await ee.load(n,i=>A("#loadbar").style.width=(i*100).toFixed(0)+"%");return await ee.loadAnims(["idle_default","breathing_idle","idle_shift_weight","idle_bored_nails","idle_swat_fly","idle_dozing_off","idle_yawn","idle_tired_wobbly","rumba","hiphop","arms_hiphop","northern_soul","northern_soul_spin","angry","defeated","praying","pushup_down","pushup_up","gesture_blow_kiss","talk_casual_attitude","talk_easygoing","talk_passionate","talk_sassy","talk_frustrated","talk_pointing_fed_up","talk_secret"].map(i=>"anims/"+i+".json").map(i=>i+"?v="+hf)),A("#rig").innerHTML=Object.entries(t).map(([i,s])=>`<li class="${s?"":"fill"}">${ye(i)}${s?"":" \xB7 auto"}</li>`).join(""),e&&tt(`${e} is ready.`),!0}catch(t){return tt("That model could not be loaded: "+t.message),!1}}var Xo={hiphop:{clips:["hiphop","arms_hiphop"],words:/hip ?hop|rap|hype|party|crazy|wild|club|arms/i,moods:["happy","surprised","angry"]},soul:{clips:["northern_soul","northern_soul_spin"],words:/soul|retro|funk|disco|old ?school|70s|80s|groove|footwork|energ|upbeat/i,moods:["happy","surprised"]},rumba:{clips:["rumba"],words:/rumba|latin|salsa|slow|smooth|romantic|sexy|sensual|elegant|calm/i,moods:["relaxed","shy","sad","neutral"]}},fi=null,Gs={hiphop:["Hip hop","energetic step hip hop (hype, party, fun)"],arms_hiphop:["Arms hip hop","hip hop with big arm moves (hype, showy)"],northern_soul:["Northern soul","retro funky soul footwork (disco, old-school, joyful)"],northern_soul_spin:["Northern soul spin","northern soul footwork with big spins (showy, joyful, retro)"],rumba:["Rumba","slow smooth latin rumba (romantic, flirty, calm, sensual)"]},Gr={pray:{clip:"praying",desc:'kneel and pray with hands together (wishing them luck, hoping for something, sad or scary news, begging "please", deep gratitude)'},kiss:{clip:"gesture_blow_kiss",desc:"blow a kiss with your hand (when they ask for a kiss, or a sweet flirty goodbye)"},pushup:{seq:["pushup_down","pushup_up"],desc:"drop and do a push-up (when asked, or to show off how strong or fit you are)"}};function da(){let n=Object.keys(Gs).filter(t=>ee.clips?.[t]).map(t=>({id:t,name:Gs[t][0],desc:Gs[t][1]})),e=Object.keys(Gr).filter(t=>Gr[t].seq?Gr[t].seq.every(i=>ee.clips?.[i]):ee.clips?.[Gr[t].clip]).map(t=>({id:t,desc:Gr[t].desc}));return{dances:n,gestures:e,lastDance:fi,lastDanceName:fi&&Gs[fi]?.[0],tired:ee.tired,secretOk:ae.stage>=3&&!ea&&!!ee.clips?.talk_secret,level:ae.stage,spice:yt(ce).spice||[],romanceTier:Wr().s.tier.romance}}function JT(n,e,t){let i=/differ|another|other|new|else|again but|change/i.test(e||"");if(n&&ee.clips?.[n]&&Gs[n]&&!(i&&n===fi))return n;let s=Object.keys(Xo).filter(c=>Xo[c].clips.some(h=>ee.clips?.[h]));if(!s.length)return null;let r=s.find(c=>Xo[c].words.test(e||""))||(s.includes(n)?n:null)||(()=>{let c=s.filter(h=>Xo[h].moods.includes(t));return c[Math.floor(Math.random()*c.length)]})()||s[Math.floor(Math.random()*s.length)],o=Xo[r].clips.filter(c=>ee.clips?.[c]),a=o.filter(c=>c!==fi);i&&!a.length&&(a=Object.keys(Gs).filter(c=>ee.clips?.[c]&&c!==fi));let l=a.length?a:o;return l[Math.floor(Math.random()*l.length)]}var fc={neutral:[["talk_casual_attitude",.4],["talk_easygoing",.3],[null,.3]],relaxed:[["talk_easygoing",.55],["talk_casual_attitude",.2],[null,.25]],happy:[["talk_passionate",.6],["talk_casual_attitude",.2],["talk_easygoing",.1],[null,.1]],surprised:[["talk_passionate",.5],["talk_sassy",.2],[null,.3]],shy:[["talk_easygoing",.3],[null,.7]],angry:[["talk_sassy",.45],["talk_frustrated",.45],[null,.1]],angryAtYou:[["talk_pointing_fed_up",.6],["talk_frustrated",.4]],sad:[[null,1]],tired:[[null,1]]},Sy=!1,ea=!1,Ey=null;ee.pickAltTalk=n=>{let e=ee.emotion,t=(fc[e]||fc.neutral).filter(([i])=>i&&i!==n&&ee.clips?.[i]);return t.length?t[Math.floor(Math.random()*t.length)][0]:null};function QT(n){let e=n==="angry"&&(Sy||ae.rel.trust<30)?"angryAtYou":n,t=(fc[e]||fc.neutral).filter(([s])=>!s||ee.clips?.[s]&&s!==Ey),i=Math.random()*t.reduce((s,[,r])=>s+r,0);for(let[s,r]of t)if((i-=r)<=0)return s;return null}var uc=null,ff=-1,pf=Date.now(),Mf=()=>ff===ei;async function xn(n){oe.stop();let e=++ei;ff=e,clearTimeout(Ws),Kt.querySelector(".row.answers")||Ys();let t=jd(n),i=!1,s=t.actions.find(c=>c.startsWith("gesture:"))||(uc?"gesture:"+uc:null);if(uc=null,s&&!t.actions.some(c=>c.startsWith("dance"))){let c=Gr[s.split(":")[1]];if(c?.seq?i=ee.performSequence(c.seq):c&&ee.clips?.[c.clip]&&(i=ee.perform(c.clip,1)),c?.clip==="gesture_blow_kiss"&&i){let h=ee.clips[c.clip].duration||3;oe.gate=new Promise(u=>setTimeout(u,h*.42*1e3))}if(c?.clip==="gesture_blow_kiss"&&i&&(await new Promise(h=>setTimeout(h,Math.min(3200,(ee.clips[c.clip].duration||3)*750))),e!==ei))return}let r=t.actions.find(c=>c.startsWith("dance"));if(r){let c=[...wt].reverse().find(u=>u.role==="user")?.content||"",h=t.find(u=>u.emotion!=="neutral")?.emotion||ee.emotion;var o=JT(r.split(":")[1],c,h);o&&(i=!0)}for(let c of t){if(e!==ei)return;if(ee.setEmotion(c.emotion),ti(c.emotion),Yt(ye(c.text)),!i){let h=t.actions.includes("talk:secret")&&!ea&&ee.clips?.talk_secret,u=h?"talk_secret":QT(c.emotion);h&&(ea=!0),u?(ee.queueTalk(u),Ey=u):ee.queueTalk(null)}await oe.speak(c.text)}if(ee.endTalk(),e!==ei)return;if(o){if(await new Promise(c=>setTimeout(c,350)),e!==ei)return;fi=o,ee.perform(o),ee.spend(.27)}if(ff=-1,pf=Date.now(),Wt==="home"&&fa(di||Fi?.length?250:2500),i)return setTimeout(()=>e===ei&&Yt(""),2500);let a=t[t.length-1]?.emotion,l=t.some(c=>["angry","sad","tired"].includes(c.emotion));setTimeout(()=>{e===ei&&Yt("")},2200),setTimeout(()=>{e===ei&&(ee.setEmotion("neutral"),ti("neutral"))},l?7e3:a==="neutral"?0:3e3)}async function qr(n){if(n=n.trim(),!n||Jt)return;clearTimeout(Ws),Ys(),oe.unlock(),oe.stop(),ei++,ee.stopPerform(),ee.activity(),Jt=!0,wt.push({role:"user",content:n}),ae.saveHistory(wt),Yt('<span id="thinking"><i></i><i></i><i></i></span>'),ee.setEmotion("relaxed",.5),ee.listen(!0);let e;try{e=await Zl(Le,et,wt,{...da(),bond:ua(),mode:Ee.mode==="adult"&&!Bn(Le)?"normal":Ee.mode||"normal",adultChar:!!yt(ce).adult})}catch(c){tt(c instanceof TypeError?"Could not reach the AI service. Check your connection; the demo brain answered.":"AI error: "+c.message,6500),e=await Zl({provider:"demo"},et,wt)}ee.listen(!1),de.set("lastTalk_"+ce,Date.now()),new Date().getHours()>=19&&wt.length>=10&&!gc(ce).some(c=>c.date===yc())&&setTimeout(Vy,8e3);let t=di;di=null,Fi=null,Qo=null;{let c=e.match(/\[moves?:\s*([^\]]+)\]/i);c&&(Qo=c[1].split("|").map(h=>{let u=h.trim().match(/^(play|comfort|chill|talk|curious|share|flirt)\s*:\s*(.+)$/i);return u?{k:u[1].toLowerCase(),t:u[2].trim().replace(/^["']|["']$/g,"")}:null}).filter(Boolean).slice(0,4),e=e.replace(c[0],""))}{let c=e.match(/\[choices?:\s*([^\]]+)\]/i);c&&(Fi=c[1].split("|").map(h=>h.trim().replace(/^["']|["']$/g,"")).filter(Boolean).slice(0,4),e=e.replace(c[0],""))}let i=n,s=Ho(e);e=s.text,s.nick&&!ae.rel.nickname&&(ae.rel.nickname=s.nick,ae.persist());let r=s.delta||qg(i);Sy=(r.trust||0)<0;let o=Wr().parse(e,{adult:qs()});e=o.text,t&&ae.remember([`Asked "${t.q}" they said: "${i.slice(0,60)}"`]),r1(r,i,!!t),Wr().apply(r,{adult:qs(),lowMood:/sad|down|tired|stress|rough|bad|lonely|exhaust/i.test(ht.s.day?.mood||""),questDone:o.questDone}),o.questDone&&setTimeout(()=>tt("Challenge complete! Bonus bond points.",3500),2500);for(let c of o.moments)c.quote=(e.replace(/\[[^\]]*\]/g," ").replace(/\s+/g," ").trim().match(/[^.!?]+[.!?]*$/)||[""])[0].trim().slice(0,120),Wr().s.moments.find(h=>h.id===c.id).quote=c.quote,ae.persist(),setTimeout(()=>e1(c),1800);ht.feel(r,i),ht.seen(),/\[told\]/i.test(e)&&(ht.told(),e=e.replace(/\[told\]/gi,""));let a=ae.rel.xp,l=ae.apply({...r,words:i.trim().split(/\s+/).length});wy(ae.rel.xp-a),Kr(),wt.push({role:"assistant",content:e}),ae.saveHistory(wt),Jt=!1,fa(Fi?.length?250:2500),Le.provider==="demo"?ae.remember(Yg(i)):ht.s.undigested>=3&&ht.digest(Le,wt,ae.mem.map(c=>c.text)).then(c=>ae.remember(c)).catch(()=>{}),Le.provider!=="demo"&&ht.ensureDay(Le,et,sc(Xs)).catch(()=>{}),await xn(e),Ty()}function e1(n){let e=ee.snapshot(360,480);e&&de.set(`mo_${ce}_${n.id}`,e),tt(`\u2726 ${n.name}. Kept in your Moments.`,5e3)}function Ty(){let n=ae.level;return n>(ae.rel.celebrated||1)?(ae.rel.celebrated=n,ae.persist(),xf(n),!0):(n<(ae.rel.celebrated||1)&&(ae.rel.celebrated=n,ae.persist()),!1)}A("#composer").addEventListener("submit",n=>{n.preventDefault();let e=A("#msg").value;A("#msg").value="",A("#send").disabled=!0,A("#msg").blur(),Ot("home"),qr(e)});A("#msg").addEventListener("input",()=>A("#send").disabled=!A("#msg").value.trim());A("#msg").addEventListener("focus",()=>{ee.activity(),ee.listen(!0)});A("#msg").addEventListener("blur",()=>!Jt&&ee.listen(!1));var ry=window.SpeechRecognition||window.webkitSpeechRecognition,Gt=null,Ay=()=>oe.cfg.googleKey||Le.saved?.gemini?.key||(Le.provider==="gemini"?Le.key:""),t1=()=>!!(Pt.el&&!Pt.el.paused&&Pt.gain&&Pt.gain.gain.value>.01),ps=null;async function n1(n){let e=await new Promise(i=>{let s=new FileReader;s.onload=()=>i(String(s.result).split(",")[1]),s.readAsDataURL(n)}),t={contents:[{role:"user",parts:[{text:"Write down exactly what the person speaking into the microphone says. There may be music playing in the background: ignore the music and any song lyrics. Reply with only their words, nothing else. If nobody speaks, reply with nothing."},{inline_data:{mime_type:(n.type||"audio/mp4").split(";")[0],data:e}}]}],generationConfig:{temperature:0}};for(let i of["gemini-3.8-flash","gemini-3.7-flash","gemini-3.5-flash"]){let s=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${i}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":Ay()},body:JSON.stringify(t)}),r=await s.json().catch(()=>({}));if(s.ok)return(r.candidates?.[0]?.content?.parts||[]).map(o=>o.text||"").join("").trim().replace(/^["']|["']$/g,"");if(!(s.status===404||/no longer available|not found/i.test(r.error?.message||"")))throw new Error(r.error?.message||"error "+s.status)}return""}async function i1(n={}){if(ps){ps.finish();return}let e=A("nav"),t=oe.ctx,i;try{i=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,channelCount:1}})}catch{return!1}oe.stop(),ee.listen(!0),A("#mic").classList.add("live"),ot.on&&e.classList.add("listening"),Yt('<span style="opacity:.6">Listening\u2026</span>');let s=["audio/mp4","audio/webm;codecs=opus","audio/webm"].find(_=>window.MediaRecorder?.isTypeSupported?.(_))||"",r=new MediaRecorder(i,s?{mimeType:s}:void 0),o=[];r.ondataavailable=_=>_.data.size&&o.push(_.data);let a=t.createMediaStreamSource(i),l=t.createAnalyser();l.fftSize=1024,a.connect(l);let c=new Float32Array(l.fftSize),h=0,u=0,d=!1,f=0,y=performance.now(),m=!1,p=()=>{l.getFloatTimeDomainData(c);let _=0;for(let v of c)_+=v*v;return Math.sqrt(_/c.length)},g=()=>{if(!m){m=!0,clearInterval(M);try{r.stop()}catch{}}};ps={finish:g};let M=setInterval(()=>{let _=p(),v=performance.now()-y;if(v<450){h+=_,u++;return}let I=h/Math.max(1,u);_>I*2+.012?(d=!0,f=0):d&&(f+=60),d||(h=(h/u*.98+_*.02)*u),(d&&f>1200||v>2e4||!d&&v>8e3)&&g()},60);return r.onstop=async()=>{i.getTracks().forEach(v=>v.stop());try{a.disconnect()}catch{}if(ps=null,A("#mic").classList.remove("live"),e.classList.remove("listening"),ee.listen(!1),!d){Yt(""),ot.on?setTimeout(Xr,250):Wt==="talk"&&Ot("home");return}Yt('<span style="opacity:.6">\u2026</span>');let _="";try{_=await n1(new Blob(o,{type:r.mimeType||s}))}catch(v){tt("Could not hear that: "+v.message,6e3)}if(Yt(_?'<span style="opacity:.7">'+ye(_)+"</span>":""),!_){ot.on&&setTimeout(Xr,250);return}ot.on?(e.classList.add("thinking"),Promise.resolve(qr(_)).finally(()=>{e.classList.remove("thinking"),setTimeout(Xr,350)})):qr(_)},r.start(250),!0}function ta(n={}){if(ps){ps.finish();return}if(!n.plain&&t1()&&Ay()&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder){i1(n).then(i=>{i||ta({...n,plain:!0})});return}if(Gt){if(Gt.live&&!n.auto){Gt.stop();return}try{Gt.onend=null,Gt.abort()}catch{}Gt=null}let e=A("nav"),t=()=>{A("#mic").classList.remove("live"),e.classList.remove("listening"),Gt=null,ee.listen(!1),oe.ctx?.resume?.(),Wt==="talk"&&Ot("home")};if(!ry){tt("Talking out loud arrives with the app build. Tap Type for now."),t(),ot.on&&Ny();return}try{oe.stop();try{oe.ctx?.suspend?.()}catch{}let i=Gt=new ry;i.lang="en-US",i.interimResults=!0,i.live=!1,ee.listen(!0),A("#mic").classList.add("live");let s="";i.onstart=()=>{i.live=!0,ot.on&&(ot.tap=!1,e.classList.add("listening"),Yt('<span style="opacity:.6">Listening\u2026</span>'))},i.onresult=r=>{let o=[...r.results].map(a=>a[0].transcript).join("");s=o,Yt('<span style="opacity:.7">'+ye(o)+"</span>")},i.onerror=r=>{if(!(r.error==="no-speech"||r.error==="aborted")){if(ot.on&&n.auto){ot.tap=!0;return}tt(r.error==="not-allowed"||r.error==="service-not-allowed"?'Mic is blocked. In Safari tap "aA" \u203A Website Settings \u203A Microphone \u203A Allow, then reload.':"Mic problem: "+r.error,7e3)}},i.onend=()=>{if(Gt===i){if(t(),!ot.on){s&&qr(s);return}if(ot.tap){Yt('<span style="opacity:.6">Tap the circle to talk</span>');return}s?(e.classList.add("thinking"),Promise.resolve(qr(s)).finally(()=>{e.classList.remove("thinking"),setTimeout(Xr,350)})):setTimeout(Xr,250)}},i.start(),setTimeout(()=>{if(Gt===i&&!i.live){try{i.onend=null,i.abort()}catch{}t(),ot.on?(ot.tap=!0,Yt('<span style="opacity:.6">Tap the circle to talk</span>')):tt("The mic did not start. Tap Talk again.")}},4e3)}catch(i){t(),ot.on&&n.auto?(ot.tap=!0,Yt('<span style="opacity:.6">Tap the circle to talk</span>')):tt("Mic problem: "+(i.message||i))}}document.addEventListener("click",n=>{let e=n.target.closest(".fold>h3");e&&e.parentElement.classList.toggle("open")});var mt=Object.assign(document.createElement("button"),{id:"moodq",className:"glass",type:"button"});A("header").appendChild(mt);var s1={fun:'<path d="M10 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M18.5 13.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z"/>',comfort:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 5.6 5.6 0 0 1 10.6-1A4.6 4.6 0 0 1 17.4 18.5z"/>',rest:'<path d="M12 3a9 9 0 1 0 9 9c0-.5-.6-.7-1-.4A5.5 5.5 0 0 1 12.4 4c.3-.4.1-1-.4-1z"/>',calm:'<path d="M13.6 2L4.5 13.4h6.2L9.6 22l9.9-12.4h-6.3z"/>',share:'<circle cx="12" cy="12" r="4.6"/><path d="M11 1.8h2v3.4h-2zM11 18.8h2v3.4h-2zM1.8 11h3.4v2H1.8zM18.8 11h3.4v2h-3.4z"/>',talk:'<path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9.2L4.8 20.6A.8.8 0 0 1 3.5 20V5.5a2 2 0 0 1 1-2z"/>',tease:'<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/><circle cx="19" cy="5" r="2.4"/>',unknown:'<path d="M12 2.5a6.2 6.2 0 0 1 6.2 6.2c0 2.6-1.6 3.9-2.9 4.9-1 .8-1.6 1.3-1.6 2.4v.9H10.3v-1.1c0-2.1 1.2-3.2 2.4-4.1 1.1-.9 2-1.6 2-3a2.7 2.7 0 0 0-5.4 0H5.8A6.2 6.2 0 0 1 12 2.5zm-1.9 15.3h3.7v3.7h-3.7z"/>',done:'<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>'},oy=!1;function Yr(n){let e=hn.sync(ht.s.day?.mood||"",vy()),t=oc[e.need],i=2*Math.PI*13,s=e.done?1:e.pts/100;mt.classList.toggle("done",e.done);let r=!e.done&&!e.revealed,o=hn.clue,a="\u25CF".repeat(e.diff+1)+"\u25CB".repeat(2-e.diff),l=e.done?"You made her day":r?o:e.diff?t.label:t.goal,c=e.done?hn.streak>1?`${hn.streak} days in a row`:"Feeling better":r?"Read her. What does she need?":e.diff?t.goal:t.label,h=e.done?`You turned ${et.name}'s day around. She won't forget it.`:r?`${et.name} won't just tell you. Watch how she talks, then pick what you think she needs. Harder reads give more XP; a wrong read costs a little.`:`${t.says(et.name)}. ${t.tip}`;mt.style.setProperty("--mq",r?"#c9d2e3":t.color);let u=`<span class="fill"></span><span class="row"><span class="tx"><b>${ye(l)}</b><small>${ye(c)}</small></span>
    <span class="mr"><svg viewBox="0 0 24 24" class="ic">${s1[e.done?"done":r?"unknown":e.need]}</svg></span></span>
    <span class="more">${ye(h)}<em>${e.done?"":`Read: ${["easy","tricky","hard"][e.diff]} ${a} \xB7 x${rc[e.diff]} XP`}</em></span>`,d=e.need+e.done+e.revealed+e.diff;mt.dataset.key!==d&&(mt.innerHTML=u,mt.dataset.key=d),mt.style.setProperty("--p",(Math.max(.06,s)*100).toFixed(1)+"%"),na(),!oy&&mt.offsetParent&&(oy=!0,mt.classList.add("closed"),mt.style.width="44px",requestAnimationFrame(()=>requestAnimationFrame(()=>{mt.classList.remove("closed"),na()}))),n&&(mt.classList.remove("bump"),mt.offsetWidth,mt.classList.add("bump"))}function na(){if(mt.classList.contains("closed"))return;let n=mt.querySelector(".row"),e=mt.querySelector(".more");if(!n)return;let t=mt.classList.contains("open");document.body.classList.toggle("mqopen",t);let i=A("header").clientWidth,s=t?44:A("#who").scrollWidth,r=i-s-10;mt.style.setProperty("--txw",Math.max(60,r-52)+"px");let o=Math.min(r,Math.max(Math.min(n.scrollWidth,r),t?Math.min(300,r):0));mt.style.width=o+"px",t&&(e.style.width=o-32+"px");let a=n.querySelector(".tx"),l=a.querySelector("b"),c=a.querySelector("small");mt.style.setProperty("--sh",Math.max(0,o-n.scrollWidth)+"px"),mt.style.setProperty("--sh2",Math.max(0,a.offsetWidth-c.offsetWidth)+"px"),mt.style.height=(t?48+e.scrollHeight+14:44)+"px"}function r1(n,e,t){if(uf){uf=!1;return}let i=hn.add(n,{words:e.trim().split(/\s+/).length,answered:t});Yr(i==="done"||i>0),i==="done"&&Cy()}function Ry(n){let e=Ui[ae.level-1]||0,t=ae.level;ae.rel.xp=Math.max(e,ae.rel.xp+n),ae.persist(),n>0?wy(n):n<0&&o1(n),Kr(),ae.level>t&&setTimeout(()=>xf(ae.level),2600)}function o1(n){let e=A("#who"),t=Object.assign(document.createElement("span"),{className:"xpf miss",textContent:n+" XP"});e.appendChild(t),setTimeout(()=>t.remove(),1400)}function Cy(){let n=hn.dayBonus;ae.rel.affection=Math.min(100,ae.rel.affection+6),Yr(!0),setTimeout(()=>{Ry(n),tt(`You made ${et.name}'s day. +${n} XP${hn.streak>1?` \xB7 ${hn.streak}-day streak`:""}`,4500)},2400)}function a1(n){let e=hn.choose(n,ce);if(!e)return;uf=!0,hc={2:"This really landed with you: it is exactly what you needed today. Let it show (warm, lit up, maybe a little surprised they read you so well).",1:"This helped a bit: you appreciate it.",0:"This was okay, nothing special for your mood today.","-1":"Honestly this was the wrong move for your mood today. React the way a real person would: a bit flat, unimpressed or deflecting (not cruel), and maybe hint at what you actually need without spelling it out."}[e.fit],e.xp&&setTimeout(()=>Ry(e.xp),900),mt.classList.remove("good","miss"),mt.offsetWidth,mt.classList.add(e.fit>=1?"good":e.fit<0?"miss":"meh"),Yr(e.pts>0),e.reveal&&setTimeout(()=>tt(`You read her right: ${oc[hn.s.need].label.toLowerCase()}.`,3200),1200),e.done&&Cy()}mt.addEventListener("click",()=>{mt.classList.toggle("open"),na(),clearTimeout(mt.t),mt.classList.contains("open")&&(mt.t=setTimeout(()=>{mt.classList.remove("open"),na()},6e3))});addEventListener("resize",na);(function n(){A("#loading").classList.contains("done")?(Yr(),ht.s.day||setTimeout(function e(){ht.s.day?Yr():setTimeout(e,2e3)},2e3)):setTimeout(n,500)})();var l1={dance:'<path d="M12 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.4 9.4l3.4-.6 3.6 3-1.3 1.5-2.3-1.8-.6 3 2.6 2.6-.9 4.4h-2l.7-3.7-2.4-2-1.8 5.7h-2l2.4-8.2-2 .9-1.3 2.9-1.8-.8 1.8-3.8z"/>',laugh:'<path d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19zm-4.6 9.8c.4 2.6 2.3 4.4 4.6 4.4s4.2-1.8 4.6-4.4zM8.6 7.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm6.8 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/>',sun:'<circle cx="12" cy="12" r="4.6"/><path d="M11 1.8h2v3.4h-2zM11 18.8h2v3.4h-2zM1.8 11h3.4v2H1.8zM18.8 11h3.4v2h-3.4zM4.4 3l2.4 2.4-1.4 1.4L3 4.4zM17.2 17.2l2.4 2.4-1.4 1.4-2.4-2.4zM3 19.6l2.4-2.4 1.4 1.4L4.4 21zM17.2 6.8l2.4-2.4L21 5.8l-2.4 2.4z"/>',moon:'<path d="M12 3a9 9 0 1 0 9 9c0-.5-.6-.7-1-.4A5.5 5.5 0 0 1 12.4 4c.3-.4.1-1-.4-1z"/>',lock:'<path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm2.2 0h5.6V7.5a2.8 2.8 0 0 0-5.6 0z"/>',star:'<path d="M12 2.3L14.5 9.3L22 9.6L16.1 14.1L18.2 21.3L12 17.1L5.8 21.3L7.9 14.1L2 9.6L9.5 9.3z"/>',bolt:'<path d="M13.6 2L4.5 13.4h6.2L9.6 22l9.9-12.4h-6.3z"/>',heart:'<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',bulb:'<path d="M12 2a7 7 0 0 1 4.2 12.6c-.7.5-1.2 1.3-1.2 2.2V18H9v-1.2c0-.9-.5-1.7-1.2-2.2A7 7 0 0 1 12 2zM9 19.5h6V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>',cloud:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 5.6 5.6 0 0 1 10.6-1A4.6 4.6 0 0 1 17.4 18.5z"/>',chat:'<path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9.2L4.8 20.6A.8.8 0 0 1 3.5 20V5.5a2 2 0 0 1 1-2z"/>'};function c1(){let n=new Date().getHours(),e=ae.level,t=et.name,i=ae.mem.length,s=yy(),r=[{k:"play",ic:"dance",t:"Show me a dance",say:"Show me a dance!"},{k:"play",ic:"laugh",t:"Tell me something funny",say:"Tell me something funny, I need a laugh."},{k:"play",ic:"star",t:"Surprise me",say:"Surprise me with something!"},{k:"play",ic:"bolt",t:"Bet you can't do a push-up",say:"Bet you can't do a push-up. Show me!"},{k:"play",ic:"laugh",t:"Wanna hear a terrible joke?",say:"Want to hear a terrible joke?"},{k:"comfort",ic:"cloud",t:"You okay?",say:"Hey. You okay?"},{k:"comfort",ic:"heart",t:"I'm here for you",say:"Whatever it is, I'm here for you."},{k:"comfort",ic:"cloud",t:"Want to talk about it?",say:"Something on your mind? Want to talk about it?"},{k:"chill",ic:"moon",t:"Let's just chill",say:"Let's just chill together for a bit."},{k:"chill",ic:"moon",t:"Take it easy today",say:"Take it easy today, okay? No pressure."},{k:"talk",ic:"chat",t:"How was your day?",say:`How was your day, ${t}?`},{k:"talk",ic:"chat",t:"What's on your mind?",say:"What's on your mind right now?"},{k:"curious",ic:"bulb",t:"Teach me something cool",say:"Teach me something cool I probably don't know."},{k:"curious",ic:"bulb",t:"Random question for you",say:"Random question: if you could live anywhere, where?"},{k:"share",ic:"sun",t:"Why so happy today?",say:"You seem happy today. What happened?"},{k:"share",ic:"star",t:"Tell me something good",say:"Tell me one good thing about your day."}];return n>=5&&n<11&&r.push({k:"talk",ic:"sun",t:"Good morning!",say:"Good morning! What are we doing today?"}),(n>=21||n<4)&&r.push({k:"chill",ic:"moon",t:"Tell me a bedtime story",say:"Tell me a short bedtime story?"}),e>=3&&r.push({k:"talk",ic:"lock",t:"Tell me a secret",say:"Tell me a secret. I won't tell anyone."}),e>=4&&i>=3&&r.push({k:"talk",ic:"chat",t:"What do you remember about me?",say:"What do you remember about me?"}),e>=5&&qs()&&(r.push({k:"flirt",ic:"heart",t:"Blow me a kiss",say:"Blow me a kiss?",act:"kiss"}),r.push({k:"flirt",ic:"heart",t:"You look good today",say:"You look really good today, you know that?"})),s&&e>=5&&r.push({k:"flirt",ic:"heart",t:"Come here, you",say:"Come here, you. Closer."},{k:"flirt",ic:"star",t:"Tell me a dirty joke",say:"Tell me your dirtiest joke."},{k:"flirt",ic:"lock",t:"What are you thinking about?",say:"Be honest. What are you really thinking about right now?"}),r}var Kt=Object.assign(document.createElement("div"),{id:"chips"});document.body.appendChild(Kt);var ay=[];function Iy(n=5){let e=c1(),t=hn.s&&!hn.s.done?hn.s.need:null,i=[...new Set(e.map(r=>r.k))].sort(()=>Math.random()-.5);if(t){let r=i.filter(o=>sf(ce,t,o)===2);r.length&&(i=[r[0],...i.filter(o=>o!==r[0])])}let s=[];for(let r of i){let o=e.filter(l=>l.k===r&&!ay.includes(l.t)),a=o.length?o:e.filter(l=>l.k===r);if(s.push(a[Math.floor(Math.random()*a.length)]),s.length>=n)break}return ay=s.map(r=>r.t),s.sort(()=>Math.random()-.5)}var Ws=null,mf=0,Py=0;function h1(){if(Wt!=="home"||mc()||Kt.classList.contains("on")||document.activeElement===A("#msg")||Date.now()-Py<25e3||Date.now()-mf<3e4)return!1;let n={play:"star",comfort:"cloud",chill:"moon",talk:"chat",curious:"bulb",share:"sun",flirt:"heart"},e=Qo?.length?Qo.map(t=>({k:t.k,ic:n[t.k],t:t.t,say:t.t})):ae.rel.msgs<1||Le.provider==="demo"?Iy(4):null;return e?(pc(e),mf=Date.now(),!0):!1}var gf=null;async function Ly(){if(gf===ce)return;gf=ce;let n=ce,e={play:"star",comfort:"cloud",chill:"moon",talk:"chat",curious:"bulb",share:"sun",flirt:"heart"},t=null;try{t=await Wg(Le,et,{...da(),bond:ua(),mode:Ee.mode==="adult"&&!Bn(Le)?"normal":Ee.mode||"normal",adultChar:!!yt(ce).adult},wt)}catch{}let i=()=>new Promise(r=>setTimeout(r,500));for(let r=0;r<40&&(mc()||Wt!=="home");r++)await i();if(await new Promise(r=>setTimeout(r,2500)),ce!==n||Wt!=="home"||mc()||Kt.classList.contains("on")||Jt)return;let s=t?t.map(r=>({k:r.k,ic:e[r.k],t:r.t,say:r.t})):Iy(4);pc(s),mf=Date.now()}function pc(n,e,t){if(Wt!=="home"||Jt||ot.on)return;Kt.innerHTML=(e?`<div class="offer glass"><b>${ye(et.name)}</b><span>${ye(e)}</span></div>`:"")+`<div class="row">${(e||t?n:[...n,...n,...n]).map((s,r)=>`<button type="button" class="chip glass" style="--i:${r%n.length}" data-say="${ye(s.say)}"${s.act?` data-act="${s.act}"`:""}${s.k&&!t?` data-k="${s.k}"`:""}${s.ic||t?"":' data-plain="1"'}>${s.ic?`<svg viewBox="0 0 24 24">${l1[s.ic]}</svg>`:""}<span>${ye(s.t)}</span></button>`).join("")}</div>`,Kt.classList.remove("on"),Kt.offsetWidth,Kt.classList.add("on"),document.body.classList.add("chipping");let i=Kt.querySelector(".row");if(t&&i.classList.add("answers"),!e&&!t){let s=i.scrollWidth/3;s+36>i.clientWidth?(i.dataset.loop="1",i.scrollLeft=s):[...i.children].slice(n.length).forEach(r=>r.remove())}ky()}function ky(){let n=Kt.querySelector(".row");if(!n)return;let e=innerWidth,t=e/2;n.querySelectorAll(".chip").forEach(i=>{let s=i.getBoundingClientRect(),r=s.left+s.width/2,o=Math.min(1,Math.max(0,(Math.abs(r-t)-e*.28)/(e*.32)));i.style.scale=(1-o*.1).toFixed(3),i.style.setProperty("--edge",(1-o*.55).toFixed(3))})}Kt.addEventListener("scroll",n=>{let e=n.target;if(e.dataset?.loop){let t=e.scrollWidth/3;e.scrollLeft<t*.5?e.scrollLeft+=t:e.scrollLeft>t*1.5&&(e.scrollLeft-=t)}ky()},{capture:!0,passive:!0});function Ys(){Kt.classList.remove("on"),document.body.classList.remove("chipping")}var mc=()=>Jt||Mf()||!!ee.performing||ee.talkTarget>0||!!Gt||!!ps;function fa(n=1400){clearTimeout(Ws),Ys(),Ws=setTimeout(function e(){if(Wt!=="home")return;let t=!!(di||Fi?.length),i=t?Jt||Mf()||!!ee.performing||!!Gt||!!ps:mc();if(i&&(pf=Date.now()),i||Date.now()-pf<(t?300:1800)||document.activeElement===A("#msg")){Ws=setTimeout(e,400);return}if(di)return pc(di.a.map(s=>({t:s,say:s,ic:""})),null,!0);if(Fi?.length)return pc(Fi.map(s=>({t:s,say:s,ic:""})),null,!0)},n)}A("#msg").addEventListener("focus",()=>{clearTimeout(Ws),Ys()});A("#msg").addEventListener("blur",()=>fa(900));(function n(){A("#loading").classList.contains("done")?Ly():setTimeout(n,600)})();Kt.addEventListener("click",n=>{let e=n.target.closest(".chip");if(!(!e||Kt.classList.contains("leaving"))){try{navigator.vibrate&&navigator.vibrate([8,30,14])}catch{}if(e.dataset.no){Kt.classList.add("leaving"),setTimeout(()=>{Kt.classList.remove("leaving"),Ys(),fa(600)},450);return}e.animate([{transform:"scale(1)",opacity:1,filter:"blur(0)"},{transform:"scale(.9,.86)",offset:.16},{transform:"scale(1.06,.97)",offset:.38},{transform:"scale(.98,1.03)",offset:.55,opacity:1},{transform:"scale(1)",offset:.68,opacity:.9,filter:"blur(0)"},{transform:"scale(.9)",opacity:0,filter:"blur(4px)"}],{duration:620,easing:"cubic-bezier(.3,.7,.4,1)",fill:"forwards"}),e.classList.add("chosen"),e.dataset.act&&(uc=e.dataset.act),e.dataset.k&&a1(e.dataset.k),Py=Date.now(),Kt.classList.add("leaving"),setTimeout(()=>{Kt.classList.remove("leaving"),Ys(),ee.activity(),qr(e.dataset.say)},600)}});var u1=Date.now();["pointerdown","keydown"].forEach(n=>addEventListener(n,()=>{u1=Date.now()},{passive:!0}));var ot={on:!1,armed:!1,tap:!1,timer:null,x0:0},jr=A("#mic"),Bi=A("nav"),wf=Object.assign(document.createElement("div"),{id:"hfhint",className:"glass"});document.body.appendChild(wf);var ia=!1,bf=0,yf=0;jr.addEventListener("contextmenu",n=>n.preventDefault());function d1(n){bf=n,Bi.style.setProperty("--fold",n)}function ly(){Bi.style.width="",Bi.style.gridTemplateColumns="",Bi.style.removeProperty("--fold"),bf=0}jr.addEventListener("pointerdown",n=>{if(!ot.on){ot.x0=n.clientX,ot.armed=!1,ia=!1,yf=0;try{jr.setPointerCapture(n.pointerId)}catch{}ot.timer=setTimeout(()=>{ia=!0,document.body.classList.add("holding"),Bi.classList.add("holding"),wf.textContent="Hands-free";let e=performance.now();(function t(i){if(!Bi.classList.contains("holding"))return;let s=Math.min(1,Math.max((i-e)/750,yf/110));d1(1-Math.pow(1-s,2)),s>=1?f1():requestAnimationFrame(t)})(e)},380)}});function f1(){if(!ot.armed){ot.armed=!0,Bi.classList.add("armed"),wf.textContent="Let go to talk hands-free";try{navigator.vibrate&&navigator.vibrate(15)}catch{}}}jr.addEventListener("pointermove",n=>{yf=Math.max(0,ot.x0-n.clientX)});function Dy(n){clearTimeout(ot.timer),document.body.classList.remove("holding"),Bi.classList.remove("holding","armed");let e=ot.armed&&n.type==="pointerup";ot.armed=!1;let t=!e&&ia&&n.type==="pointerup"&&bf<.45;e?(Bi.classList.add("hf"),ly(),p1()):ly(),t&&Uy()}jr.addEventListener("pointerup",Dy);jr.addEventListener("pointercancel",Dy);function p1(){oe.unlock(),ot.on=!0,ot.tap=!1,Ot("home"),A("nav").classList.add("hf"),ta({hands:!0})}function Ny(){if(ot.on=!1,ot.tap=!1,Gt){try{Gt.onend=null,Gt.abort()}catch{}Gt=null}A("nav").classList.remove("hf","listening","thinking"),A("#mic").classList.remove("live"),ee.listen(!1),oe.ctx?.resume?.(),Yt("")}function Uy(){if(ot.on){ot.tap&&!Jt?(ot.tap=!1,ta({hands:!0})):Ny();return}Wt!=="talk"&&Ot("talk"),ta()}function Xr(){if(!(!ot.on||ot.tap)){if(Jt)return setTimeout(Xr,300);ta({hands:!0,auto:!0})}}var ac=0,ui={n:0,last:0,said:""};{let n=A("#stage"),e=null,t=!1,i=null,s=!1;n.style.touchAction="none",n.addEventListener("pointerdown",o=>{o.isPrimary&&(e={x:o.clientX,y:o.clientY},i={x:o.clientX,y:o.clientY,t:performance.now()},t=!1)}),n.addEventListener("pointermove",o=>{if(!e||!o.isPrimary)return;if(!t&&Math.hypot(o.clientX-e.x,o.clientY-e.y)>9){t=!0;try{n.setPointerCapture(o.pointerId)}catch{}}if(!t)return;let a=performance.now();ee.orbitDrag(o.clientX-i.x,o.clientY-i.y,a-i.t),i={x:o.clientX,y:o.clientY,t:a}});let r=()=>{t&&(ee.orbitRelease(),s=!0,setTimeout(()=>s=!1,60)),e=null,t=!1};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("click",o=>{s&&(o.stopImmediatePropagation(),s=!1)},!0)}A("#stage").addEventListener("click",n=>{if(oe.unlock(),ee.activity(),g1())return;let e=Date.now(),t=n.clientX,i=n.clientY;if(e-ac<320){ee.toggleFraming(),ac=0;return}ac=e,setTimeout(()=>{ac===e&&!Jt&&m1(ee.hitTest(t,i))},330)});function m1(n){if(!n)return;let e=Date.now();if(e-ui.last>25e3&&(ui.n=0),e-ui.last<1500&&ui.n>0){ee.doPoke();return}ui.n++,ui.last=e,ee.doPoke(),oe.stop();let t=yt(ce),i=ae.stage,s=t.touch||vn[0].touch,r=i>=5?"close":i>=3?"friend":"stranger",o=r==="close"?2:r==="friend"?1:0,a=ui.n-o;if(n==="head"&&r!=="stranger"&&ui.n<=2&&s.head)return qo(s.head);if(a<=1){if(Math.random()<.5){let l=r==="stranger"?"surprised":"happy";ee.setEmotion(l,.8),ti(l),setTimeout(()=>{ee.setEmotion("neutral"),ti("neutral")},2200);return}return qo(s[r].first)}if(a===2)return qo(s[r].again);if(a===3)return qo(s[r].what);if(a>=4)return a>=5&&(ae.rel.trust=Math.max(0,ae.rel.trust-1),ae.persist()),qo(s[r].annoyed)}function qo(n){let e=n.filter(i=>i!==ui.said),t=(e.length?e:n)[Math.floor(Math.random()*(e.length||n.length))];ui.said=t,xn(t)}var vf=_n("nav button"),Wt="home",Oy=["chars","set","bond","thoughts"],Sf=["voice","create","keyhelp"];for(let n of[...Oy,...Sf]){let e=A("#sh-"+n);e&&e.insertAdjacentHTML("afterbegin",'<button type="button" class="x" aria-label="Close">\u2715</button>')}_n(".sheet .x").forEach(n=>n.addEventListener("click",()=>{let e=n.parentElement.id.slice(3);if(e==="keyhelp"&&ca)return Ot(ca);Ot(Sf.includes(e)&&fs||"home")}));var fs=null;function Ot(n){Wt==="create"&&n!=="create"&&L1(),Wt==="talk"&&n!=="talk"&&Gt&&Gt.stop();let e=Sf.includes(n);e||(fs=Oy.includes(n)?n:null),Wt=n,n==="home"?fa(700):(clearTimeout(Ws),Ys());let t=e?fs:n;vf.forEach((i,s)=>{let r=i.dataset.t===t;i.setAttribute("aria-selected",r),r&&(A("#blob").style.transform=`translateX(${s*100}%)`)}),A("nav").classList.toggle("has-sel",vf.some(i=>i.dataset.t===t)),_n(".sheet").forEach(i=>{let s=i.id.slice(3);i.classList.toggle("open",s===n||e&&s===fs),i.classList.toggle("behind",e&&s===fs)}),document.body.classList.toggle("paged",!!fs),document.body.classList.toggle("carded",e),document.body.classList.toggle("typing",n==="type"),n==="type"&&setTimeout(()=>A("#msg").focus(),50),n==="set"&&(G1(),Zr()),n==="voice"&&(l0(),Zr()),n==="chars"&&js(),n==="bond"&&By(),n==="thoughts"&&(_f(),Vy().then(()=>{Wt==="thoughts"&&_f()}))}A("#dim").addEventListener("click",()=>Ot(Wt==="keyhelp"&&ca?ca:fs||"home"));function g1(){let n=Wt!=="home";return n&&(A("#msg").blur(),Ot("home")),n}vf.forEach(n=>n.addEventListener("click",()=>{let e=n.dataset.t;if(e==="talk"){if(ia){ia=!1;return}return Uy()}Ot(Wt===e?"home":e)}));A("#openvoice").addEventListener("click",()=>Ot("voice"));A("#who").addEventListener("click",()=>Ot(Wt==="bond"?"home":"bond"));var y1={trust:'<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>',affection:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',fun:'<circle cx="12" cy="12" r="8"/><path d="M8.5 14a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',energy:'<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',streak:'<path d="M12 21c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/>',msgs:'<path d="M5 18l-2 3V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7z"/>',mem:'<path d="M12 4a5 5 0 0 0-5 5v1a4 4 0 0 0 0 8h2v-6"/><path d="M12 4a5 5 0 0 1 5 5v1a4 4 0 0 1 0 8h-2v-6"/><path d="M12 4v16"/>',friend:'<path d="M8 11l3 3 5-5"/><circle cx="12" cy="12" r="9"/>',crew:'<path d="M4 9c3-4 13-4 16 0l-2 5c-1 3-3 4-6 4s-5-1-6-4z"/><path d="M9 11h.01M15 11h.01"/>',romance:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',quest:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',lock:'<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',check:'<path d="M6 12l4 4 8-8"/>'},cy={trust:'<path d="M12 2.5l7.5 3.2v5.6c0 5.3-3.6 9.1-7.5 10.7-3.9-1.6-7.5-5.4-7.5-10.7V5.7z"/>',affection:'<path d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',fun:'<path d="M10 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M18.5 13.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z"/>',energy:'<path d="M13.6 2L4.5 13.4h6.2L9.6 22l9.9-12.4h-6.3z"/>',streak:'<path d="M12 22c4.6 0 8-3.3 8-7.6 0-4.2-2.6-6.4-4.2-10.4-.4 2.6-1.8 4-3 4.6.3-2.6-.6-5-3.2-6.6.2 3.4-1.9 5.4-3.5 7.6A8.4 8.4 0 0 0 4 14.4C4 18.7 7.4 22 12 22z"/>',msgs:'<path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9.2L4.8 20.6A.8.8 0 0 1 3.5 20V5.5a2 2 0 0 1 1-2z"/>',mem:'<path d="M7 15.5a4.5 4.5 0 0 1-.6-9 5.6 5.6 0 0 1 10.6-1A4.6 4.6 0 0 1 17.4 15.5z"/>',friend:'<circle cx="8.5" cy="8" r="3.6"/><circle cx="16" cy="9" r="3"/><path d="M2 19.5c.6-3.6 3.3-5.7 6.5-5.7s5.9 2.1 6.5 5.7z"/><path d="M15.6 19.5c-.3-1.9-1-3.4-2.1-4.5a6 6 0 0 1 2.6-.6c2.8 0 5 1.8 5.4 5.1z"/>',crew:'<path d="M12 2.3L14.5 9.3L22 9.6L16.1 14.1L18.2 21.3L12 17.1L5.8 21.3L7.9 14.1L2 9.6L9.5 9.3z"/>',romance:'<path transform="translate(-1.2 1.6) scale(.86)" d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/><path transform="translate(13.2 .6) scale(.42)" d="M12 21s-8.5-5-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 16 12 21 12 21z"/>',quest:'<path d="M5 3h1.9v18.5H5zM8 4h11.5l-2.8 4.2 2.8 4.3H8z"/>',two:'<circle cx="8" cy="7.5" r="3.4"/><circle cx="16" cy="7.5" r="3.4"/><path d="M1.8 20c.5-4 3-6.4 6.2-6.4 1.7 0 3.1.6 4 1.7.9-1.1 2.3-1.7 4-1.7 3.2 0 5.7 2.4 6.2 6.4z"/>',life:'<path d="M12 3a9 9 0 1 0 9 9c0-.5-.6-.7-1-.4A5.5 5.5 0 0 1 12.4 4c.3-.4.1-1-.4-1z"/>'},dc=(n,e="")=>cy[n]?`<svg class="fi ${e}" viewBox="0 0 24 24">${cy[n]}</svg>`:`<svg class="i ${e}" viewBox="0 0 24 24">${y1[n]}</svg>`,Fy=(n,e=44)=>{let t=e/2-4,i=2*Math.PI*t;return`<svg class="mring" viewBox="0 0 ${e} ${e}" width="${e}" height="${e}"><circle cx="${e/2}" cy="${e/2}" r="${t}" class="t"/><circle cx="${e/2}" cy="${e/2}" r="${t}" class="a" stroke-dasharray="${i.toFixed(1)}" stroke-dashoffset="${i.toFixed(1)}" data-off="${(i*(1-n)).toFixed(1)}"/></svg>`};function By(){let n=ae.rel,e=ae.progress,t=ae.level,i=yt(ce),s=i.grad||["rgba(255,255,255,.45)","#ffffff","#dfe6ff"],r=A("#sh-bond").style;r.setProperty("--acc",s[1]),r.setProperty("--g1",s[0]),r.setProperty("--g2",s[1]),r.setProperty("--g3",s[2]),A("#bname").textContent="You & "+et.name,A("#btitle").textContent=(i.titles||jT)[ae.stage-1];let o=Tc(i);A("#bface").innerHTML=o?`<img src="${o}" alt="">`:ye(et.name[0]||"?"),A("#blv").textContent=t;let a=t>=Ui.length?1:xy(e.frac);My(A("#barc"),A("#btip"),60,54,0,a,1700,220),A("#bfeel").textContent=$T(n,et.name)+(n.nickname?` She calls you "${n.nickname}".`:"");let l=tc.find(([u])=>u>t);A("#bnext").innerHTML=t>=Ui.length?"Max level reached":`${e.need-e.cur} XP to Lv ${t+1} \xB7 <b>a surprise</b>`;let c=u=>u>=85?"Unshakable":u>=70?"Strong":u>=50?"Solid":u>=30?"Growing":"Fragile",h=Math.round((ee.energy??1)*100);A("#bstats").innerHTML=[["trust","Trust",n.trust,c(n.trust)],["affection","Affection",n.affection,c(n.affection)],["fun","Fun",n.fun,n.fun>=70?"Hilarious":n.fun>=45?"Good vibes":"Quiet"],["energy","Energy",h,h>=70?"Full of life":h>=35?"Okay":"Worn out"]].map(([u,d,f,y])=>`<div class="stat2"><div class="sring">${Fy(f/100,52)}${dc(u)}</div><div><b>${d}</b><span class="v">${f}</span><em>${y}</em></div></div>`).join(""),A("#bfacts").innerHTML=[["streak",n.streak,(n.streak===1,"day streak")],["msgs",n.msgs,"messages"],["mem",ae.mem.length,"memories"]].map(([u,d,f])=>`<div class="fact f-${u}"><b>${d}</b><span>${f}</span></div>`).join(""),requestAnimationFrame(()=>setTimeout(()=>_n("#sh-bond .mring .a").forEach(u=>u.style.strokeDashoffset=u.dataset.off),60)),A("#bunl").innerHTML=tc.filter(([u])=>u<=t).map(([u,d])=>`<li><i class="node">${dc("check")}</i><em>LV ${u}</em><span>${ye(d)}</span></li>`).join("")+(t<Ui.length?`<li class="next"><i class="node">${dc("lock")}</i><em>LV ${t+1}</em><span></span></li>`:""),requestAnimationFrame(()=>{let u=A("#bunl");u.scrollLeft=u.scrollWidth}),x1(),v1(),_1()}function v1(){let n=Wr(),e=n.s,t=n.open(qs()),i={friend:"friend",crew:"crew",romance:"romance"};A("#bpaths").innerHTML=t.map(o=>{let a=us[o],l=e.tier[o],c=Bo[l-1]??0,h=Bo[l],u=n.ready(o),d=l>=5?1:Math.max(0,Math.min(1,(e.pts[o]-c)/(h-c)));return`<div class="ptile ${u?"ready":""} p-${o}"><div class="sring">${Fy(d,64)}${dc(i[o])}</div><b>${a.tiers[l-1]}</b><span>${a.name}</span><div class="pips">${a.tiers.map((f,y)=>`<i class="${y<l?"on":""}"></i>`).join("")}</div>${u?"<em>\u2726 something in the air</em>":""}</div>`}).join(""),requestAnimationFrame(()=>setTimeout(()=>_n("#bpaths .mring .a").forEach(o=>o.style.strokeDashoffset=o.dataset.off),80));let s=e.moments.filter(o=>t.includes(o.path)).slice().reverse();A("#bmoments").innerHTML=s.length?s.map(o=>{let a=de.get(`mo_${ce}_${o.id}`,null)||de.get(`selfie_${ce}_${o.id}`,null);return`<figure class="mo">${a?`<img src="${a}" alt="">`:'<div class="mo-ph"></div>'}<figcaption><b>${ye(o.name)}</b>${o.quote?`<q>${ye(o.quote)}</q>`:""}<span>${us[o.path].name} \xB7 ${new Date(o.t).toLocaleDateString(void 0,{month:"short",day:"numeric"})}</span></figcaption></figure>`}).join(""):'<div class="moempty"><b>Your first moment is still ahead</b><span>The big ones get kept here, with a picture of her and what she said.</span></div>';let r=n.quest(ae.stage,qs());A("#bquestg").hidden=!r,r&&(A("#bquest").innerHTML=`<div class="qtx"><em>${r.done?"Completed":"Today's challenge"}</em><b>${ye(r.text)}</b></div><span class="qbonus">${r.done?"\u2713":"+6"}</span>`)}function _1(){let n=ht.s.world,e=ht.s.day,t=["morning","afternoon","evening","night"],i=e&&e[(r=>r<5?"night":r<12?"morning":r<17?"afternoon":r<22?"evening":"night")(new Date().getHours())];A("#blifeg").hidden=!n;let s=Tc(yt(ce));A("#blifeg").style.setProperty("--lifepic",s?`url(${s})`:"none"),n&&(A("#blife").innerHTML=(e?`<p>Today she feels <b>${ye(e.mood)}</b>.${i?` Right now: ${ye(i)}.`:""}</p>`:"")+n.threads.map(r=>`<p><b>${ye(r.title)}</b> <span class="dim">\xB7 ${ye(r.state)}</span></p>`).join("")+`<p class="dim">${n.cast.map(r=>ye(r.name)).join(", ")}${n.secrets?.some(r=>r.told)?` \xB7 She told you ${n.secrets.filter(r=>r.told).length} of her secrets`:""}</p>`)}var gc=n=>de.get("diary_"+n,[]),yc=(n=new Date)=>n.toISOString().slice(0,10);function Hy(n){let e=yc(),t=yc(new Date(Date.now()-864e5));return n===e?"Today":n===t?"Yesterday":new Date(n).toLocaleDateString(void 0,{day:"numeric",month:"short"})}async function Vy(){let n=ce,e=gc(n),t=yc();if(Le.provider==="demo"||e.some(r=>r.date===t)||de.get("lastTalk_"+n,0)<new Date().setHours(0,0,0,0)||wt.length<4)return;let i=wt.slice(-24).map(r=>(r.role==="user"?"Them: ":"Me: ")+(typeof r.content=="string"?r.content:r.content.text||"").replace(/\[[^\]]*\]/g,"").trim()).filter(r=>r.length>6).join(`
`),s=`You are ${et.name}. Personality: ${et.persona}
Write a private diary entry about today with the person you talk to (call them "he" or "she" naturally, or by their name/nickname if you know it). Your own voice, honest, a little raw, lowercase like a real diary, 2-4 sentences: how it felt, something they said, something you didn't say out loud. Also a 2-4 word title. Output ONLY JSON: {"title":"","text":""}`;try{let r=await Qn(Le,s,[{role:"user",content:`Today you feel: ${ht.s.day?.mood||"okay"}.
Today's conversation:
${i}`}],260),o=JSON.parse(r.slice(r.indexOf("{"),r.lastIndexOf("}")+1));if(o.text){let a=gc(n).filter(l=>l.date!==t);a.push({date:t,title:String(o.title||"").slice(0,60),text:String(o.text).slice(0,700),mood:ht.s.day?.mood||""}),de.set("diary_"+n,a.slice(-60))}}catch{}}function zy(){let n=gc(ce).map(e=>({...e}));for(let e of(ht.s.past||[]).slice(-10))e.date&&!n.some(t=>t.date===e.date)&&e.gist&&n.push({date:e.date,title:(e.mood||"a day")+".",text:e.gist,mood:e.mood,own:!0});return n.sort((e,t)=>t.date.localeCompare(e.date))}function x1(){let n=zy()[0],e=ht.s.jokes.length+ht.s.picked.length+(ht.s.world?.secrets?.filter(t=>t.told).length||0);A("#bte-t").textContent=n?`"${n.title||n.text.slice(0,40)}"`:"Her diary, your little world, what she remembers",A("#bte-s").textContent=[n?`Diary \xB7 ${Hy(n.date)}`:"Diary",`${e} between you two`,`${ae.mem.length} memories`].join("  \xB7  ")}var Gy="diary";function _f(){A("#thwho").textContent=et.name;let n=zy();A("#thdeck").innerHTML=n.length?n.map(i=>`<article class="dcard"><div class="dh"><b>${ye(Hy(i.date))}</b><span>${ye(et.name)}'s diary</span></div><h4>${ye(i.title||"untitled")}</h4><p>${ye(i.text)}</p>${i.mood?`<span class="mood">felt ${ye(i.mood)}</span>`:""}</article>`).join(""):`<article class="dcard empty"><h4>Nothing written yet</h4><p>Talk with ${ye(et.name)} today. Tonight she'll write about it here.</p></article>`,A("#thdots").innerHTML=n.length>1?n.map((i,s)=>`<i class="${s?"":"on"}"></i>`).join(""):"";let e=["#ffb547","#7fb2ff","#ff8fb1","#5fd3b8","#b49cff"],t=[...ht.s.jokes.map(i=>["Inside joke",i.text]),...ht.s.picked.map(i=>["You got her into",i.text]),...(ht.s.world?.secrets||[]).filter(i=>i.told).map(i=>["She told you",i.text||i.secret||""])].filter(i=>i[1]);A("#thus").innerHTML=t.length?t.map(([i,s],r)=>`<div class="note2${s.length>70?" wide":""}" style="--nc:${e[r%e.length]}"><em>${ye(i)}</em>${ye(s)}</div>`).join(""):'<p class="thempty" style="grid-column:1/3">Inside jokes, secrets she trusted you with and things you got her into will collect here.</p>',A("#thmem").innerHTML=ae.mem.length?ae.mem.map((i,s)=>`<li><span>${ye(i.text)}</span><button type="button" data-i="${s}" aria-label="Forget">\u2715</button></li>`).join(""):`<li><span>Nothing yet. Tell ${ye(et.name)} about yourself.</span></li>`,A("#thmemsub").textContent=`Together since ${new Date(ae.rel.first).toLocaleDateString()}. Stored only on this phone. Tap \u2715 to make her forget something.`,Wy(Gy,!0)}function Wy(n,e){Gy=n;let t=["diary","us","mem"].indexOf(n),i=A("#thviews");_n("#thtabs button").forEach(s=>s.classList.toggle("on",s.dataset.v===n)),A("#thtabs .th-ink").style.transform=`translateX(${t*100}%)`,i.style.scrollBehavior=e?"auto":"smooth",i.scrollLeft=t*i.clientWidth}A("#thtabs").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&Wy(e.dataset.v)});A("#thdeck").addEventListener("scroll",n=>{let e=n.target,t=Math.round(e.scrollLeft/(e.firstElementChild?.offsetWidth+14||1));_n("#thdots i").forEach((i,s)=>i.classList.toggle("on",s===t))},{passive:!0});A("#thmem").addEventListener("click",n=>{let e=n.target.closest("[data-i]");e&&(ae.forget(+e.dataset.i),_f())});A("#bthoughts").addEventListener("click",()=>Ot("thoughts"));A("#thback").addEventListener("click",()=>Ot("bond"));var of=0;A("#resetbrain").addEventListener("click",()=>{if(Date.now()-of>4e3){of=Date.now(),A("#resetbrain").textContent="Tap again to erase everything",setTimeout(()=>A("#resetbrain").textContent="Reset her memory & relationship",4e3);return}ae.resetAll(),ht.reset(),wt=[],ea=!1,of=0,Kr(),By(),A("#resetbrain").textContent="Reset her memory & relationship",tt("Fresh start. She doesn't remember you anymore.")});var M1={family:"Safe for work: polite, no swearing, nothing rude.",normal:"Relaxed: a curse word here and there, light teasing.",adult:"No limits: swearing, dirty talk and explicit chat. Only with characters marked as adults."},hy=0,vc=()=>({provider:A("#provider").value||Le.provider,base:A("#base").value.trim()||(Hs[A("#provider").value]||{}).base||""});function Ec(){let n=Bn(vc()),e=Ee.mode||"normal";_n("#modes button").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.m===e),i.classList.toggle("off",i.dataset.m==="adult"&&!n)});let t=M1[e];e==="adult"&&!n?t=`${qd(vc())}'s rules don't allow 18+ chat, so she stays at Normal. Switch Brain to OpenRouter or Grok to unlock it.`:e==="adult"&&!yt(ce).adult&&(t+=` ${et.name} isn't marked as an adult, so she'll keep it to jokes and swearing.`),A("#modenote").textContent=t}A("#modes").addEventListener("click",n=>{let e=n.target.closest("[data-m]");if(e){if(e.dataset.m==="adult"&&!Bn(vc())){A("#modenote").textContent=`18+ isn't available with ${qd(vc())}: its rules don't allow explicit chat. Choose OpenRouter (free models) or Grok (OpenAI-compatible, server https://api.x.ai/v1) under Brain, then tap 18+.`;return}if(e.dataset.m==="adult"&&Ee.mode!=="adult"&&Date.now()-hy>5e3){hy=Date.now(),A("#modenote").textContent='18+ mode is for adults only. Tap "18+" again to confirm you are 18 or older.';return}Ee.mode=e.dataset.m,de.set("prefs5",Ee),Ec()}});var w1={auto:"Adjusts itself to keep things smooth on your phone.",low:"Smoothest, saves battery. Still looks good.",medium:"Soft shadows, sharp. Runs well on most phones.",ultra:"Everything maxed: full sharpness, big soft shadows, extra-smooth hair. For newer phones."};function Xy(){_n("#vis button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.q===(Ee.quality||"auto"))),A("#visnote").textContent=w1[Ee.quality||"auto"]}A("#vis").addEventListener("click",n=>{let e=n.target.closest("[data-q]");e&&(Ee.quality=e.dataset.q,de.set("prefs5",Ee),ee.setQuality(Ee.quality),Xy())});ee.setQuality(Ee.quality||"auto");A("#locchk").addEventListener("change",async n=>{if(Ee.locate=n.target.checked,de.set("prefs5",Ee),!Ee.locate){Xs=null;try{localStorage.removeItem("cmp_place")}catch{}return}tt("Finding your city\u2026");let e=await gy(!0);e?.city?tt(`Got it: ${e.city}${e.weather?", "+e.weather:""}.`):(Ee.locate=!1,de.set("prefs5",Ee),n.target.checked=!1,tt("Location is blocked. Allow it for this app in your phone settings, then try again.",6500))});A("#capt").addEventListener("change",n=>{Ee.captions=n.target.checked,de.set("prefs5",Ee),Ee.captions||Yt("")});var ni=(n,e)=>new Promise((t,i)=>{try{let s=indexedDB.open("companion",1);s.onupgradeneeded=()=>s.result.createObjectStore("models"),s.onsuccess=()=>{let r=s.result.transaction("models",n),o=r.objectStore("models"),a=e(o);r.oncomplete=()=>t(a&&a.result),r.onerror=()=>i(r.error)},s.onerror=()=>i(s.error)}catch(s){i(s)}}),sa=(n,e,t)=>ni("readwrite",i=>i.put({name:e,blob:t},"m:"+n)).catch(()=>{}),qy=n=>ni("readonly",e=>e.get("m:"+n)).catch(()=>null),mi={};async function b1(){let n=await ni("readonly",e=>e.get("last")).catch(()=>null);if(n?.blob){let e=vn.find(t=>t.match&&t.match.test(n.name));if(e)await sa(e.id,n.name,n.blob),ce=e.id;else{let t="u"+Date.now();Oi.push({id:t,name:n.name}),de.set("imports",Oi),await sa(t,n.name,n.blob),ce=t}await ni("readwrite",t=>t.delete("last")).catch(()=>{})}for(let e of Cn())e.model==="private"&&(mi[e.id]=!!await qy(e.id))}var ra="thumb4_",_c=["#2fc7a9","#ffc145","#4aa8ff","#ff5c7a","#9ad85c","#c77dff","#ff7ac8","#45d0e6"];function S1(n){let e=yt(n);if(e.portrait)return e.portrait;let t=vn.find(s=>s.portrait&&s.name.toLowerCase()===(e.name||"").trim().toLowerCase());if(t)return t.portrait;let i=0;for(let s of e.name||n)i=i*31+s.charCodeAt(0)>>>0;return _c[i%_c.length]}var Tc=n=>de.get(ra+n.id,null)||de.get("thumb3_"+n.id,null)||de.get("thumb2_"+n.id,null)||n.thumb||null;function js(){Jy(),queueMicrotask(Ky);let n=yt(ce);A("#adultrow").hidden=ce==="shibu",A("#adultchk").checked=!!n.adult,Tf();let e=Cn().filter(t=>t.model==="private"&&!t.imported&&!mi[t.id]&&t.id!==ce);A("#cards").innerHTML=Cn().filter(t=>!e.includes(t)).map(t=>{let i=Tc(t),s=t.model==="private"&&!mi[t.id];return`<button class="card" data-id="${ye(t.id)}" aria-current="${t.id===ce}" >${i?`<img src="${i}" alt="">`:`<div class="ph">${ye(t.name[0])}</div>`}<div class="cap"><b>${ye(yt(t.id).name)}</b><span>${s?"Tap to add her model":ye(yt(t.id).tagline||"")}</span></div></button>`}).join("")+'<button class="card add" id="newchar" type="button"><div><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b style="color:#fff">New character</b><br><span class="note">Model, personality, voice</span></div></button>'}async function E1(n){if(n.model==="builtin")return"default";let e=await qy(n.id);return e?.blob?URL.createObjectURL(e.blob):null}var af=!1;async function $r(n,{quiet:e=!1}={}){let t=Cn().find(r=>r.id===n);if(!t)return!1;let i=await E1(t);if(!i)return Ef(t),!1;if(af)return!1;af=!0,oe.stop(),ei++,e||tt(`Loading ${yt(n).name}\u2026`,6e4),de.set("loadingModel",n);let s=await by(i,e?null:yt(n).name);return af=!1,de.set("loadingModel",null),!s||!Cn().some(r=>r.id===n)?!1:(Yy(n),!0)}function Yy(n){Cn().find(t=>t.id===n)&&(ce=n,de.set("current",n),Sc(),Cf(n),ee.recipes=de.get("faces_"+n,null),gf=null,setTimeout(()=>{A("#loading").classList.contains("done")&&Ly()},1500),ae=new Vs(n),ht=new zs(n),hn=new Wo(n),di=null,Fi=null,wt=ae.history(),ea=!1,fi=null,Yr(),d0(n),A("#cname").textContent=et.name,Kr(),js(),de.get(ra+n,null)||setTimeout(()=>{if(ce!==n)return;let t=ee.snapshot(300,400,S1(n),!0);if(t){try{localStorage.removeItem("cmp_thumb2_"+n),localStorage.removeItem("cmp_thumb3_"+n)}catch{}de.set(ra+n,t),js()}},1600))}var jy=null,oa=Object.assign(document.createElement("input"),{type:"file",accept:".vrm,.glb",hidden:!0});document.body.appendChild(oa);function Ef(n){jy=n.id,tt(`Pick ${n.name}'s .vrm file. It stays on this phone.`),oa.value="",oa.click()}oa.addEventListener("change",async()=>{let n=oa.files[0],e=jy;!n||!e||(await sa(e,n.name,n),mi[e]=!0,await $r(e)?Ac():(mi[e]=!1,js()))});A("#cards").addEventListener("click",async n=>{if(n.target.closest("#newchar"))return P1();let e=n.target.closest(".card[data-id]");if(!e||e.dataset.id===ce)return;let t=Cn().find(i=>i.id===e.dataset.id);if(t&&t.model==="private"&&!mi[t.id])return Ef(t);await $r(e.dataset.id)&&(Ot("home"),Ac())});var $y="https://pub-6a65aa34572c4cfeb022ee46852181f7.r2.dev",uy={panam:"panam_v4.vrm",eve:"eve v4.vrm"},Yo=null,jo={};async function Zy(){if(Yo)return Yo;try{let n=await fetch($y+"/packs.json",{cache:"no-store"});Yo={...uy,...n.ok?await n.json():{}}}catch{Yo={...uy}}return Yo}async function Ky(){let n=new Set(Oi.map(s=>(yt(s.id).name||s.name||"").trim().toLowerCase())),e=await Zy(),t=Cn().filter(s=>s.model==="private"&&!s.imported&&!mi[s.id]&&e[s.id]&&!n.has(s.name.toLowerCase())),i=A("#offerrow");i||(i=Object.assign(document.createElement("div"),{id:"offerrow",className:"hiddenrow"}),A("#cards").after(i)),i.innerHTML=t.map(s=>`<button type="button" data-pack="${ye(s.id)}">${jo[s.id]||"+ Add "+ye(s.name)}</button>`).join("")}document.addEventListener("click",async n=>{let e=n.target.closest("[data-pack]");if(!e||jo[e.dataset.pack])return;let t=Cn().find(o=>o.id===e.dataset.pack),i=await Zy();if(!t||!i[t.id])return;let s=typeof i[t.id]=="string"?i[t.id]:i[t.id].file,r=o=>{jo[t.id]=o;let a=document.querySelector(`[data-pack="${t.id}"]`);a&&(a.textContent=o)};try{r("Downloading "+t.name+"\u2026");let o=await fetch($y+"/"+encodeURIComponent(s));if(!o.ok)throw new Error(o.status===404?"not uploaded yet":"error "+o.status);let a=+o.headers.get("content-length")||0,l=o.body.getReader(),c=[],h=0;for(;;){let{done:u,value:d}=await l.read();if(u)break;c.push(d),h+=d.length,a&&r(`${t.name} ${Math.round(h/a*100)}%`)}await sa(t.id,s,new Blob(c,{type:"model/gltf-binary"})),mi[t.id]=!0,delete jo[t.id],js(),tt(`${t.name} is here. Tap her card to meet her.`)}catch(o){delete jo[t.id],Ky(),tt(`Couldn't get ${t.name}: ${o.message||"no connection"}`)}});A("#replmodel").addEventListener("click",()=>{let n=Cn().find(e=>e.id===ce);n&&Ef(n)});function Jy(){let n=yt(ce),e=ce==="shibu",t=Tc(n);A("#replmodel").hidden=e,A("#replmodel").nextElementSibling.hidden=e,A("#delface").innerHTML=t?`<img src="${t}" alt="">`:ye(n.name[0]||"?"),A("#deltitle").textContent=e?`Start over with ${n.name}`:`Delete ${n.name}`,A("#delsub").textContent=e?`${n.name} is built in, so she stays. This erases everything you two have.`:"Gone from this phone for good. This can't be undone.";let i=[e?null:"Model","Memories of you","Bond & level","Chats","Life story",e?null:"Profile","Voice","Music",e?null:"Picture"].filter(Boolean);A("#dellist").innerHTML=i.map(r=>`<li>${r}</li>`).join(""),A("#dellb").textContent=e?"Hold to start over":`Hold to delete ${n.name}`;let s=wc().map(r=>vn.find(o=>o.id===r)).filter(Boolean);A("#hiddenrow").innerHTML=s.map(r=>`<button type="button" data-back="${ye(r.id)}">Bring back ${ye(r.name)}</button>`).join("")}A("#hiddenrow").addEventListener("click",n=>{let e=n.target.closest("[data-back]");e&&(de.set("hiddenChars",wc().filter(t=>t!==e.dataset.back)),js(),tt(`${vn.find(t=>t.id===e.dataset.back).name} is back in your cast.`))});async function T1(n){let e=n==="shibu",t=e?"cmp_":`cmp_${n}_`;!e&&ce===n&&(await $r("shibu",{quiet:!0})||(ce="shibu",de.set("current","shibu"),ae=new Vs("shibu"),ht=new zs("shibu"),wt=ae.history()));for(let o of["mem","rel","hist","life"])localStorage.removeItem(t+o);for(let o of["charprof_"+n,ra+n])localStorage.removeItem("cmp_"+o);e&&localStorage.removeItem("cmp_profile");let i=de.get("charvoice",{});delete i[n],de.set("charvoice",i);let s=de.get("charvoice2",{});if(delete s[n],de.set("charvoice2",s),await ni("readwrite",o=>{o.delete("mu:"+n),e||o.delete("m:"+n)}).catch(()=>{}),Pt.id===n&&Rf(),e){ce==="shibu"&&(ae=new Vs("shibu"),ht=new zs("shibu"),wt=[],Sc(),A("#cname").textContent=et.name,Kr(),Cf("shibu"));return}mi[n]=!1;let r=Oi.findIndex(o=>o.id===n);r>=0?(Oi.splice(r,1),de.set("imports",Oi)):de.set("hiddenChars",[...new Set([...wc(),n])])}{let n=A("#delbtn"),e=1600,t=0,i=0,s=!1,r=a=>n.style.setProperty("--p",a.toFixed(3)),o=()=>{cancelAnimationFrame(i),n.classList.remove("holding","hot"),r(0),s||Jy()};n.addEventListener("contextmenu",a=>a.preventDefault()),n.addEventListener("pointerdown",a=>{if(s)return;try{n.setPointerCapture(a.pointerId)}catch{}t=performance.now(),n.classList.add("holding");try{navigator.vibrate&&navigator.vibrate(8)}catch{}A("#dellb").textContent="Keep holding\u2026";let l=c=>{let h=Math.min(1,(c-t)/e);if(r(1-Math.pow(1-h,1.6)),n.classList.toggle("hot",h>.45),h<1){i=requestAnimationFrame(l);return}s=!0,n.classList.add("done");try{navigator.vibrate&&navigator.vibrate([20,40,30])}catch{}let u=ce,d=yt(u).name,f=A(`.card[data-id="${CSS.escape(u)}"]`);A("#dellb").textContent=u==="shibu"?"Starting over\u2026":`Deleting ${d}\u2026`,f&&u!=="shibu"&&f.classList.add("leaving"),setTimeout(async()=>{await T1(u),s=!1,n.classList.remove("holding","hot","done"),r(0),js(),tt(u==="shibu"?`Fresh start. ${d} doesn't remember you anymore.`:`${d} was deleted. Everything is erased.`,5e3)},u==="shibu"?350:650)};i=requestAnimationFrame(l)}),["pointerup","pointercancel","lostpointercapture"].forEach(a=>n.addEventListener(a,()=>{s||o()}))}A("#adultchk").addEventListener("change",n=>{let e=bc(ce);e.adult=n.target.checked,de.set("charprof_"+ce,e),Tf()});var A1=(n,e)=>`<div class="chips" data-k="${e}">${Object.keys(Hr).map(t=>`<button type="button" class="chip" data-c="${ye(t)}" aria-pressed="${n.includes(t)}">${ye(t)}</button>`).join("")}</div>`;function Tf(){let n=yt(ce);A("#spicerow").hidden=ce==="shibu"||!n.adult,A("#spice").innerHTML=Object.keys(Hr).map(e=>`<button type="button" class="chip" data-c="${ye(e)}" aria-pressed="${(n.spice||[]).includes(e)}">${ye(e)}</button>`).join("")}A("#spice").addEventListener("click",n=>{let e=n.target.closest(".chip");if(!e)return;let t=bc(ce),i=[...t.spice||yt(ce).spice||[]],s=e.dataset.c,r=i.indexOf(s);if(r>=0)i.splice(r,1);else if(i.length<4)i.push(s);else return tt("Up to 4. Tap one to remove it.");t.spice=i,de.set("charprof_"+ce,t),Tf()});var dy=n=>new Promise(e=>setTimeout(e,n));async function Qy(n=20*60*1e3){let e=ht.noteOpen();if(Le.provider==="demo")return!1;await Promise.race([gy(),dy(4e3)]);let t=ht.ensureDay(Le,et,sc(Xs)).catch(()=>null);if(!ae.rel.msgs||e<n||Jt||(await Promise.race([t,dy(8e3)]),Jt))return!1;try{let i=await Kl(Le,et,{...da(),bond:ua(),mode:Ee.mode==="adult"&&!Bn(Le)?"normal":Ee.mode||"normal",adultChar:!!yt(ce).adult},ht.openerPrompt(e,ae.stage,ae.rel,Xs));if(!i||Jt)return!1;let s=Ho(i).text.replace(/\[told\]/gi,"");return wt.push({role:"assistant",content:s}),ae.saveHistory(wt),oe.unlock(),xn(s),!0}catch{return!1}}document.addEventListener("visibilitychange",()=>{if(document.hidden){ht.s.undigested&&Le.provider!=="demo"&&ht.digest(Le,wt,ae.mem.map(n=>n.text)).then(n=>ae.remember(n)).catch(()=>{});return}A("#loading").classList.contains("done")&&!Jt&&Qy(30*60*1e3)});var Nt={q:0,stage:0,at:[],lastMoment:0},lc=(n,e)=>n+Math.random()*(e-n);function Af(){Nt.q=0,Nt.stage=0,Nt.at=[lc(8,12),lc(18,26),lc(70,100),lc(180,240)]}Af();["pointerdown","keydown"].forEach(n=>document.addEventListener(n,Af,{passive:!0,capture:!0}));var R1=()=>ae.stage>=5?"close":ae.stage>=3?"friend":"stranger",$o=()=>A("#loading").classList.contains("done")&&!document.hidden&&Wt==="home"&&!Jt&&!Gt&&!ot.on&&!Mf()&&!ee.performing;setInterval(()=>{if(!$o())return Af();if(ee.talkTarget){Nt.q=Math.min(Nt.q,Nt.at[Nt.stage-1]||0);return}if(ee.performing)return;let n=++Nt.q,e=Nt.stage;if(e>=Nt.at.length||n<Nt.at[e])return;Nt.stage++;let t=yt(ce),i=t.stare||vn[0].stare,s=R1(),r=new Date().getHours();if(e===0){let o=s==="stranger"?"surprised":s==="close"?"shy":"happy";ee.activity(),ee.setEmotion(o,.4),ti(o),setTimeout(()=>{!Jt&&!ee.talkTarget&&(ee.setEmotion("neutral"),ti("neutral"))},2600)}else e===1?!h1()&&Le.provider==="demo"&&(ee.activity(),aa(i[s])):e===2?(ee.activity(),fy()):e===3?(ee.activity(),fy(!0)):Le.provider==="demo"&&aa((r>=23||r<5)&&i.sleepy||i.settle)},1e3);var e0={idle_yawn:.12,idle_bored_nails:.1,idle_swat_fly:.25,idle_dozing_off:.2,pushup:.3};function C1(n){let e=new Date().getHours(),t=e>=22||e<6,i=/tired|sleep|exhaust|drain/i.test(ht.s.day?.mood||"")||(ee.energy??1)<.4,s=e0[n]||0;(n==="idle_yawn"||n==="idle_dozing_off")&&(s*=t||i?3:1),n==="idle_bored_nails"&&Nt.q<70&&(s=0);let r=de.get("momlog",{}),o=new Date().toDateString();return r.day===o&&(r.n>=3||(r.clips||[]).includes(n))&&(s=0),s}var I1={idle_yawn:"You just yawned",idle_bored_nails:"You were just looking at your nails, bored",idle_swat_fly:"You just swatted away an annoying fly",idle_dozing_off:"You just nodded off for a second and woke up",pushup:"You just did a few push-ups to show off"};ee.onMoment=(n,e)=>{if(!e0[n]||!$o()||Nt.q<12||Nt.stage>=4||Date.now()-Nt.lastMoment<15*6e4||Math.random()>C1(n))return;Nt.lastMoment=Date.now();{let i=de.get("momlog",{}),s=new Date().toDateString(),r=i.day===s?i:{day:s,n:0,clips:[]};r.n++,r.clips.push(n),de.set("momlog",r)}let t=Math.max(1200,(n==="idle_yawn"?.75:n==="pushup"?1:.55)*e*1e3);setTimeout(async()=>{if(!$o()||ee.talkTarget)return;Nt.stage=Math.max(Nt.stage,2),Nt.q=Math.max(Nt.q,Nt.at[1]||0);let i=(yt(ce).moments||vn[0].moments)[n];if(Le.provider==="demo"||Math.random()<.4)return aa(i);let s=`${I1[n]} (your body really did this, the user saw it). Only if it feels natural, use it to say something, the way a real person would: a small honest remark about yourself (didn't sleep well, long day, that fly), and maybe a question for them. Vary it: do NOT ask them to entertain you or say "tell me something", and don't announce that you're bored. One or two short spoken sentences. Emotion tags as usual.`;try{let r=await Kl(Le,et,{...da(),bond:ua(),mode:Ee.mode==="adult"&&!Bn(Le)?"normal":Ee.mode||"normal",adultChar:!!yt(ce).adult},s,"(sits there quietly)",wt);if(!r||!$o())return;let o=Ho(r).text.replace(/\[told\]/gi,"");wt.push({role:"assistant",content:o}),ae.saveHistory(wt),xn(o)}catch{aa(i)}},t)};function aa(n){if(!n?.length)return;let e=n[Math.floor(Math.random()*n.length)];wt.push({role:"assistant",content:e}),ae.saveHistory(wt),xn(e)}async function fy(n){let e=yt(ce).stare||vn[0].stare;if(Le.provider==="demo")return aa(["[relaxed] Okay, I'll start. [happy] What was the best part of your day so far?","[happy] Tell me something random about you. [relaxed] Anything.","[relaxed] So... [happy] what are you up to today?"]);let t=de.get("lastTalk_"+ce,0),i=wt.length>=2&&Date.now()-t<3*36e5,s=i?null:ht.pickOpeners(NaN,ae.rel,Xs)[0],r=i?`They've gone quiet for a bit, still here with you. Pick the conversation back up the way a friend would: go back to what you two were just talking about and take it one step further (a thought you had about it, a question about them, a little confession). ${n?"You already nudged once; this time keep it light and easy, or just share a small thought, no pressure.":""} Don't comment on the silence itself. It's about them.`:`They're back with you after a while. Start like a friend who remembers them: pick up something from your last conversation or something you know about them${s?" (or, if nothing fits, this: "+s.text+")":""}. Short and warm, about them.`;try{let o=await Kl(Le,et,{...da(),bond:ua(),mode:Ee.mode==="adult"&&!Bn(Le)?"normal":Ee.mode||"normal",adultChar:!!yt(ce).adult},r,"(quiet, looking at you)",wt);if(!o||!$o())return;let a=Ho(o).text.replace(/\[told\]/gi,"");{let l=a.match(/\[choices?:\s*([^\]]+)\]/i);l&&(Fi=l[1].split("|").map(c=>c.trim()).filter(Boolean).slice(0,4),a=a.replace(l[0],""))}{let l=a.match(/\[moves?:\s*([^\]]+)\]/i);l&&(Qo=l[1].split("|").map(c=>{let h=c.trim().match(/^(\w+)\s*:\s*(.+)$/);return h?{k:h[1].toLowerCase(),t:h[2].trim()}:null}).filter(Boolean).slice(0,4),a=a.replace(l[0],""))}wt.push({role:"assistant",content:a}),ae.saveHistory(wt),xn(a)}catch{}}function Ac(){let n=yt(ce);if(!ae.rel.msgs){oe.unlock(),xn((n.hello||[])[0]||`[happy] Hi, I'm ${n.name}.`);return}ee.setEmotion("happy",.8),ti("happy"),Yt(`Hey${ae.rel.nickname?" "+ye(ae.rel.nickname):""}, you're back!`),setTimeout(()=>{Yt(""),ee.setEmotion("neutral"),ti("neutral")},3500)}var xc={Playful:"playful and fun",Sweet:"sweet and kind",Sarcastic:"sarcastic",Confident:"confident",Shy:"a bit shy","Hot-headed":"hot-headed and quick to anger",Chill:"laid-back and chill",Nerdy:"nerdy and curious",Bubbly:"bubbly and energetic",Mysterious:"mysterious",Blunt:"blunt and honest",Caring:"caring and protective",Dramatic:"dramatic",Wise:"wise and calm",Chaotic:"chaotic and impulsive",Loyal:"fiercely loyal",Competitive:"competitive",Stubborn:"stubborn"},Mc={"Short & punchy":"short, punchy sentences",Chatty:"chatty, long-winded",Slang:"lots of casual slang",Formal:"formal and polite",Poetic:"poetic and dreamy","Dry humor":"dry, deadpan humor",Teasing:"teases a lot",Soft:"soft and gentle",Swears:"swears casually (when the content mode allows)","Pop-culture":"drops pop-culture references"},lf=["Model","Name","Personality","Way of talking","Story","Voice","Done"],Z=null;function P1(){Z={step:0,id:"u"+Date.now(),prev:ce,model:null,name:"",tagline:"",traits:[],extra:"",talks:[],spice:[],style:"",backstory:"",hello:"",voice:oe.cfg.elevenVoice,adult:!1,saved:!1},Ot("create"),pi()}async function L1(){if(!Z||Z.saved)return;let n=Z;Z=null,n.model&&(await ni("readwrite",e=>e.delete("m:"+n.id)).catch(()=>{}),$r(n.prev,{quiet:!0}))}var py=(n,e,t)=>`<div class="chips" data-k="${t}">${Object.keys(n).map(i=>`<button type="button" class="chip" data-c="${ye(i)}" aria-pressed="${e.includes(i)}">${ye(i)}</button>`).join("")}</div>`;function pi(){let n=Z.step,e=A("#crbody");if(A("#crt").textContent=n===6?Z.name||"New character":lf[n],A("#crs").textContent=`Step ${n+1} of ${lf.length}`,A("#crdots").innerHTML=lf.map((t,i)=>`<i class="${i<=n?"on":""}"></i>`).join(""),A("#crback").textContent=n?"Back":"Cancel",A("#crnext").textContent=n===6?"Create "+(Z.name||"character"):"Next",A("#crnext").disabled=n===0&&!Z.model,n===0&&(e.innerHTML=`<label class="pick"><input type="file" id="crfile" accept=".vrm,.glb"><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b>${Z.model?"Change model":"Choose a .vrm model"}</b><span class="note">${Z.model?"\u2713 "+ye(Z.model)+" is on stage":"VRoid, VRM or converted game models. Stays on this phone."}</span></label>
    <p class="note">The background is removed automatically for the character card.</p>`),n===1&&(e.innerHTML=`<div class="grp"><label>Name<input id="crname" maxlength="24" value="${ye(Z.name)}" placeholder="What should we call them?"></label><label>One-line vibe<input id="crtag" maxlength="40" value="${ye(Z.tagline)}" placeholder="e.g. Space pirate with a soft heart"></label></div>`+k1()+'<button type="button" class="skiplink" id="crskip">Skip to the end</button>'),n===2&&(e.innerHTML=`<div class="grp"><h3>Pick up to 5</h3>${py(xc,Z.traits,"traits")}</div><div class="grp"><label>Anything else about them<textarea id="crextra" placeholder="Loves cats, hates mornings, secretly a genius\u2026">${ye(Z.extra)}</textarea></label>
    <label class="btn ghost" style="display:grid;place-items:center;color:#fff">Import traits (.json or .txt)<input type="file" id="crimport" accept=".json,.txt,application/json,text/plain" hidden></label><p class="note">Character cards from other apps work too.</p></div>`),n===3&&(e.innerHTML=`<div class="grp"><h3>How they talk</h3>${py(Mc,Z.talks,"talks")}</div><div class="grp"><label>Catchphrases or speech habits<textarea id="crstyle" placeholder="Calls you 'captain', ends sentences with 'yeah?'">${ye(Z.style)}</textarea></label></div>`),n===4&&(e.innerHTML=`<div class="grp"><label>Backstory (optional)<textarea id="crback2" style="min-height:120px" placeholder="Where they come from, people in their life, what they love and hate">${ye(Z.backstory)}</textarea></label><label>First thing they say<input id="crhello" value="${ye(Z.hello)}" placeholder="Hey, I'm ${ye(Z.name||"\u2026")}. Talk to me."></label></div>`),n===5&&(e.innerHTML=`<div class="grp"><h3>${oe.cfg.engine==="eleven"?"Tap to hear it":"Voices use ElevenLabs. Set it up in Settings \u203A Voice to hear them."}</h3><div class="vlist" id="crvoices">${ha.map(([t,i,s])=>`<button type="button" class="vopt" data-v="${t}" aria-pressed="${t===Z.voice}"><span><b>${i}</b><span>${s}</span></span></button>`).join("")}</div><label>Or paste any voice ID (incl. cloned)<input id="crvid" value="${ye(ha.some(t=>t[0]===Z.voice)?"":Z.voice||"")}"></label></div>`),n===6){let t=ee.snapshot(300,400,_c[(Z.name||"").length%_c.length],!0);t&&(Z.thumb=t),e.innerHTML=`<div class="grp"><div class="crport"><img src="${Z.thumb||""}" alt=""><div><b>${ye(Z.name)}</b><span>${ye(Z.tagline||"Your character")}</span></div></div>
      <p class="note">${ye(t0())}</p></div>
      <label class="grp" style="display:flex;align-items:center;justify-content:space-between;color:var(--ink)">This character is an adult (18+)<input type="checkbox" id="cradult" ${Z.adult?"checked":""} style="width:22px;min-height:22px"></label>
      <div class="grp" id="crspice" ${Z.adult?"":"hidden"}><h3>Intimacy (18+) \xB7 pick up to 4</h3>${A1(Z.spice,"spice")}<p class="note">Used only in 18+ mode. She opens up as your bond grows, never all at once.</p></div>`}}var cc='<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';function k1(){let n=Le.provider==="demo",e=ye(Z.name||"them");return Z.auto==="busy"?`<div class="grp autofill busy"><div class="afhead">${cc}<div><b>Looking up ${e}\u2026</b><span>Personality, way of talking, story, first words, voice.</span></div></div><div class="afbar"><i></i></div></div>`:Z.auto&&Z.auto.done?`<div class="grp autofill done"><div class="afhead">${cc}<div><b>${Z.auto.source?"Filled in from "+ye(Z.auto.source):n?"Starter personality filled in":"Filled in with an original personality"}</b><span>${ye(Z.traits.join(" \xB7 ")||"")}</span></div></div>
    <p class="note">${ye((Z.extra||"").slice(0,220))}${(Z.extra||"").length>220?"\u2026":""}</p>
    <div class="row"><button type="button" class="btn ghost" id="crreview">Review each step</button><button type="button" class="btn" id="crfinish">Finish now</button></div>
    ${n?'<p class="note">Add an AI key in Settings to fill in known characters automatically.</p>':""}</div>`:`<div class="grp autofill"><div class="afhead">${cc}<div><b>Autofill <span id="afname" style="display:inline;font-size:inherit;color:inherit;margin:0">${e}</span></b><span>${n?"Fills in a friendly starter personality you can change.":"Known character? Their personality, way of talking, story, first words and voice get filled in from who they are."}</span></div></div>
    <button type="button" class="btn" id="crauto">${cc} Autofill</button></div>`}async function D1(){try{let n=ee.snapshot(330,440);if(!n)return null;let e=new Image;e.src=n,await e.decode();let t=document.createElement("canvas");t.width=330,t.height=440;let i=t.getContext("2d");return i.fillStyle="#8a8a8a",i.fillRect(0,0,t.width,t.height),i.drawImage(e,0,0),t.toDataURL("image/jpeg",.85)}catch{return null}}async function N1(){if(la(),!Z.name)return tt("Type a name first.");let n=Z;Z.auto="busy",pi();let e=t=>{t.tagline&&!n.tagline&&(n.tagline=String(t.tagline).slice(0,40)),n.traits=(t.traits||[]).filter(i=>xc[i]).slice(0,5),n.talks=(t.talks||[]).filter(i=>Mc[i]).slice(0,3),n.extra=String(t.personality||"").slice(0,1500),n.style=String(t.style||"").slice(0,600),n.backstory=String(t.backstory||"").slice(0,2e3),n.hello=String(t.hello||"").replace(/\[[^\]]*\]/g,"").trim().slice(0,200),n.adult=t.adult===!0,ha.some(i=>i[0]===t.voice)&&(n.voice=t.voice),n.auto={done:!0,source:t.known&&t.source?String(t.source).slice(0,60):""}};if(Le.provider==="demo")await new Promise(t=>setTimeout(t,700)),e({traits:["Sweet","Playful","Caring"],talks:["Soft","Teasing"],personality:`${n.name} is warm and curious, quick to laugh and genuinely interested in people. Gentle when you're down, a little teasing when you're not.`,style:"Casual, warm, short sentences.",hello:`Hey, I'm ${n.name}. Tell me about you.`});else{let t="You help create a companion character from a name. If the name (with the hints) is a known character from games, anime, film, TV, comics or books, describe that character faithfully from what you know. If it is not a known character, invent a fitting original personality. Output ONLY JSON, no other text.",i=`Name: ${n.name}${n.tagline?`
Hint: `+n.tagline:""}${n.model?`
Model file name: `+n.model:""}
Return JSON: {"known":true,"source":"","tagline":"","traits":[],"personality":"","talks":[],"style":"","backstory":"","hello":"","adult":false,"voice":""}
- known: true only if you recognize this exact character; source: where they are from, e.g. "Stellar Blade (game)".
- tagline: max 40 characters, their vibe.
- traits: up to 5, ONLY from: ${Object.keys(xc).join(", ")}.
- personality: 2-4 sentences: temperament, values, quirks, how they treat people they care about.
- talks: up to 3, ONLY from: ${Object.keys(Mc).join(", ")}.
- style: 1-2 sentences on how they speak (words, rhythm, catchphrases).
- backstory: 4-7 sentences about their PAST, written to them ("You grew up..."): origin, key people, defining events. History only, not what they are doing right now.
- hello: the first thing they say to someone new; one short spoken line, curious about the person, no lore dump.
- adult: true only if the character is clearly an adult.
- voice: the best fit, ONLY one of these ids: ${ha.map(([o,a,l])=>o+" ("+a+": "+l+")").join("; ")}.`,s=await D1(),r=i+(s?`

A picture of their 3D model is attached. Use how they look (face, hair, outfit, style) to identify exactly which character this is; if several characters share the name, pick the one that matches the picture.`:"");try{let o;try{o=await Qn(Le,t,[{role:"user",content:s?{text:r,image:s}:i}],1200)}catch(l){if(!s)throw l;o=await Qn(Le,t,[{role:"user",content:i}],1200)}let a=JSON.parse(o.slice(o.indexOf("{"),o.lastIndexOf("}")+1));e(a)}catch(o){return n.auto=null,Z===n&&pi(),tt("Autofill failed ("+(o instanceof TypeError?"no connection":o.message||"bad answer")+"). Try again or fill it in yourself.",6e3)}}Z===n&&Z.step===1&&pi()}var t0=()=>[Z.traits.map(n=>xc[n]).join(", "),Z.extra].filter(Boolean).join(". ")||"Warm, curious and expressive.",U1=()=>[Z.talks.map(n=>Mc[n]).join(", "),Z.style].filter(Boolean).join(". ")||"Natural, friendly, short sentences.";function la(){let n=e=>A(e)?.value?.trim();Z.step===1&&A("#crname")&&(Z.name=n("#crname")||"",Z.tagline=n("#crtag")||""),Z.step===2&&(Z.extra=n("#crextra")||""),Z.step===3&&(Z.style=n("#crstyle")||""),Z.step===4&&(Z.backstory=n("#crback2")||"",Z.hello=n("#crhello")||""),Z.step===5&&n("#crvid")&&(Z.voice=n("#crvid")),Z.step===6&&(Z.adult=!!A("#cradult")?.checked)}A("#crbody").addEventListener("click",n=>{if(n.target.closest("#crauto"))return N1();if(n.target.closest("#crreview"))return la(),Z.step=2,pi();if(n.target.closest("#crfinish")||n.target.closest("#crskip"))return la(),Z.name?(Z.step=6,pi()):tt("Give them a name first.");let e=n.target.closest(".chip");if(e){let i=Z[e.parentElement.dataset.k],s=e.dataset.c,r=i.indexOf(s),o=e.parentElement.dataset.k==="spice"?4:5;if(r>=0)i.splice(r,1);else if(i.length<o)i.push(s);else return tt(`Up to ${o}. Tap one to remove it.`);e.setAttribute("aria-pressed",i.includes(s));return}let t=n.target.closest("[data-v]");if(t){Z.voice=t.dataset.v,_n("#crvoices .vopt").forEach(s=>s.setAttribute("aria-pressed",s===t)),oe.unlock(),oe.stop();let i=oe.cfg.elevenVoice;oe.cfg.elevenVoice=Z.voice,xn(`[happy] Hi, I'm ${Z.name||"your new character"}. How do I sound?`).finally(()=>{oe.cfg.elevenVoice=i})}});A("#crbody").addEventListener("input",n=>{n.target.id==="crname"&&A("#afname")&&(A("#afname").textContent=n.target.value.trim()||"them")});A("#crbody").addEventListener("change",async n=>{if(n.target.id==="cradult"){Z.adult=n.target.checked;let e=A("#crspice");e&&(e.hidden=!Z.adult);return}if(n.target.id==="crfile"){let e=n.target.files[0];if(!e)return;let t=e.name.replace(/\.(vrm|glb)$/i,"");tt("Loading model\u2026",6e4),await by(URL.createObjectURL(e),t)&&(await sa(Z.id,t,e),Z.model=t,Z.name||(Z.name=t.replace(/[_-]+/g," ").replace(/\b\w/g,i=>i.toUpperCase()).slice(0,24)),pi())}if(n.target.id==="crimport"){let e=n.target.files[0];if(!e)return;let t=await e.text(),i=null;try{i=JSON.parse(t),i=i.data||i}catch{}i&&typeof i=="object"?(i.name&&!Z.name&&(Z.name=String(i.name).slice(0,24)),Z.extra=[i.personality,i.description].filter(Boolean).join(". ").slice(0,1500)||Z.extra,Z.backstory=String(i.scenario||i.backstory||Z.backstory).slice(0,2e3),i.first_mes&&(Z.hello=String(i.first_mes).replace(/\s+/g," ").slice(0,200)),(i.mes_example||i.style)&&(Z.style=String(i.style||i.mes_example).slice(0,600))):Z.extra=t.slice(0,1500),pi(),tt("Traits imported. Check and tweak them.")}});A("#crback").addEventListener("click",()=>{if(Z){if(la(),Z.step===0)return Ot("chars");Z.step--,pi()}});A("#crnext").addEventListener("click",async()=>{if(!Z)return;if(la(),Z.step===1&&!Z.name)return tt("Give them a name first.");if(Z.step<6)return Z.step++,pi();let n=Z.id;if(Oi.push({id:n,name:Z.name}),de.set("imports",Oi),de.set("charprof_"+n,{name:Z.name,tagline:Z.tagline||"Your character",persona:t0(),style:U1(),backstory:Z.backstory,adult:Z.adult,spice:Z.adult?Z.spice:[],hello:["[happy] "+(Z.hello||`Hey, I'm ${Z.name}. Talk to me.`)]}),Z.voice){let e=de.get("charvoice2",{});e[n]={...Rc(oe.cfg),elevenVoice:Z.voice},de.set("charvoice2",e)}Z.thumb&&de.set(ra+n,Z.thumb),mi[n]=!0,Z.saved=!0,Z=null,Yy(n),Ot("home"),tt("Created! Say hi."),Ac()});var Pt={el:null,gain:null,id:null},n0=()=>de.get("muvol",.12);function Rf(){Pt.el&&(Pt.el.pause(),URL.revokeObjectURL(Pt.el.src)),Pt.el=null,Pt.gain=null,Pt.id=null,Pt.name=""}async function Cf(n){if(Pt.id===n&&Pt.el)return;Rf();let e=await ni("readonly",t=>t.get("mu:"+n)).catch(()=>null);!e?.blob||ce!==n||(Pt.el=Object.assign(new Audio(URL.createObjectURL(e.blob)),{loop:!0,preload:"auto"}),Pt.id=n,Pt.name=e.name||"",i0())}function i0(){let n=Pt;if(!(!n.el||!oe.ctx))try{if(!n.gain){let e=oe.ctx;n.gain=e.createGain(),n.gain.gain.value=0,e.createMediaElementSource(n.el).connect(n.gain).connect(e.destination)}n.el.paused&&n.el.play().catch(()=>{})}catch{}}var O1=oe.unlock.bind(oe);oe.unlock=()=>{O1(),i0()};setInterval(()=>{if(!Pt.gain||!oe.ctx)return;let n=n0()*(ee.talkTarget?.4:1);Pt.gain.gain.setTargetAtTime(n,oe.ctx.currentTime,.35)},150);function If(){A("#munote").textContent=`Plays quietly while ${et.name} is on screen. Stays on this phone.`,A("#muvol").value=n0(),A("#muoff").hidden=Pt.id!==ce;let n=A("#muname"),e=Pt.id===ce?(Pt.name||"").replace(/\.[a-z0-9]{2,4}$/i,"").replace(/^[0-9a-f]{6,}-/i,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim():"";if(n.hidden=!e,!e)return;let t=n.querySelector(".mqi");n.classList.remove("run"),t.innerHTML=`<span>${ye(e)}</span>`,requestAnimationFrame(()=>{t.scrollWidth>n.clientWidth-4&&(t.innerHTML=`<span>${ye(e)}</span><span>${ye(e)}</span>`,n.classList.add("run"),n.style.setProperty("--mqd",Math.max(8,t.scrollWidth/2/22)+"s"))})}A("#mufile").addEventListener("change",async n=>{let e=n.target.files[0];e&&(await ni("readwrite",t=>t.put({name:e.name,blob:e},"mu:"+ce)).catch(()=>{}),Pt.id=null,await Cf(ce),oe.unlock(),If(),tt(`Music set for ${et.name}.`))});A("#muoff").addEventListener("click",async()=>{await ni("readwrite",n=>n.delete("mu:"+ce)).catch(()=>{}),Rf(),If()});A("#muvol").addEventListener("input",n=>de.set("muvol",+n.target.value));var my={anthropic:{name:"Claude",url:"https://platform.claude.com/settings/keys",steps:["Open the Claude Console and <b>sign in</b> (or create an account).","Add a few dollars of credit under <b>Billing</b>.","Tap <b>Create key</b>, give it any name, and <b>copy</b> it. It starts with sk-ant-."],cost:"Pay as you go. Casual chatting costs cents per day."},openai:{name:"OpenAI",url:"https://platform.openai.com/api-keys",steps:["Open the OpenAI platform and <b>sign in</b>.","Add credit under <b>Billing</b>.","Tap <b>Create new secret key</b> and <b>copy</b> it. It starts with sk-."],cost:"Pay as you go. Using OpenRouter or Groq instead? Get the key on their site and set the server address."},openrouter:{name:"OpenRouter",url:"https://openrouter.ai/settings/keys",steps:["Open OpenRouter and <b>sign in</b> (or sign up).","Tap <b>Create key</b>.","<b>Copy</b> the key. It starts with sk-or-."],cost:"Models ending in :free cost nothing (rate-limited). No card needed."},groq:{name:"Groq",url:"https://console.groq.com/keys",steps:["Open the Groq Console and <b>sign in</b> (or sign up).","Tap <b>Create API Key</b>, give it any name.","<b>Copy</b> the key (it starts with gsk_; it is only shown once)."],cost:"Free tier with daily limits. No card needed."},gemini:{name:"Google AI Studio",url:"https://aistudio.google.com/app/apikey",steps:["Open Google AI Studio and <b>sign in</b> with Google.","Tap <b>Create API key</b>.","<b>Copy</b> the key."],cost:"Has a free tier, the easiest way to start."},eleven:{name:"ElevenLabs",url:"https://elevenlabs.io/app/settings/api-keys",steps:["Open ElevenLabs and <b>sign in</b> (or sign up).","Tap <b>Create key</b>. Allow <b>Text to Speech</b> and <b>Voices</b>.","<b>Copy</b> the key."],cost:"Free plan available. Paid plans give more speaking time."},deepgram:{name:"Deepgram",url:"https://console.deepgram.com/",steps:["Open the Deepgram Console and <b>sign in</b> (or sign up).","Go to <b>API Keys</b> and tap <b>Create a New API Key</b>.","<b>Copy</b> the key (it is only shown once)."],cost:"New accounts get free credit. After that, pay as you go."},fish:{name:"Fish Audio",url:"https://fish.audio/app/api-keys/",steps:["Open Fish Audio and <b>sign in</b> (or sign up).","Go to <b>API Keys</b> and tap <b>Create</b>.","<b>Copy</b> the key and paste it here."],cost:"Works on a new account with their free model; add credit for the full-quality model."},googlevoice:{name:"Google AI Studio",url:"https://aistudio.google.com/app/apikey",steps:["Open Google AI Studio and <b>sign in</b> with Google.","Tap <b>Create API key</b>.","<b>Copy</b> the key. The same key works for her brain and her voice."],cost:"Has a free tier with daily limits. After that, pay as you go."},openaivoice:{name:"OpenAI voice",url:"https://platform.openai.com/api-keys",steps:["Open the OpenAI platform and <b>sign in</b>.","Add credit under <b>Billing</b>.","Tap <b>Create new secret key</b> and <b>copy</b> it."],cost:"Pay as you go, a few cents per minute of speech."}},ca=null;_n(".khelp").forEach(n=>n.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation();let t=n.dataset.k;t==="brain"&&(t=A("#provider").value==="demo"?"gemini":A("#provider").value);let i=my[t]||my.anthropic;A("#khtitle").textContent=`Get your ${i.name} key`,A("#khsteps").innerHTML=i.steps.map(s=>`<li><span>${s}</span></li>`).join(""),A("#khcost").textContent=i.cost,A("#khgo").href=i.url,A("#khgo").textContent=`Open ${i.name} \u2197`,ca=Wt==="voice"?"voice":null,Ot("keyhelp")}));var Zr=()=>{for(let n of["key","ekey","okey","dkey","gkey","fkey"]){let e=A("#"+n);e?.closest("label")?.classList.toggle("haskey",!!e.value.trim())}};for(let n of["key","ekey","okey","dkey","gkey","fkey"])A("#"+n)?.addEventListener("input",Zr);var F1={ekey:"elevenKey",okey:"openaiKey",dkey:"deepgramKey",gkey:"googleKey",fkey:"fishKey",frelay:"fishRelay"};for(let[n,e]of Object.entries(F1))A("#"+n)?.addEventListener("change",()=>{let t=A("#"+n).value.trim();oe.cfg[e]=t;let i=de.get("voice",{});i[e]=t,de.set("voice",i)});var B1=[{id:"none",name:"Text only",note:"No voice, just captions",icon:'<path d="M4 6h16M4 12h10M4 18h13"/>'},{id:"device",name:"Device voice",note:"Robotic phone voice, works offline",icon:'<path d="M7 4h10v16H7z"/><path d="M11 17h2"/>'},{id:"eleven",name:"ElevenLabs",note:"Most natural, supports cloned voices \xB7 your key",icon:'<path d="M9 5v14M15 5v14"/>'},{id:"openai",name:"OpenAI",note:"Expressive voices \xB7 your key",icon:'<circle cx="12" cy="12" r="7"/>'},{id:"deepgram",name:"Deepgram",note:"Fast, natural Aura-2 voices \xB7 your key",icon:'<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>'},{id:"fish",name:"Fish Audio",note:"Huge voice library and clones \xB7 your key",icon:'<path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z"/><circle cx="8" cy="11" r=".8"/>'},{id:"google",name:"Google AI Studio",note:"Gemini voices, free tier \xB7 your key",icon:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>'}],H1=[["Kore","Kore","Firm, confident"],["Aoede","Aoede","Breezy, relaxed"],["Leda","Leda","Youthful, bright"],["Callirrhoe","Callirrhoe","Easy-going"],["Despina","Despina","Smooth, silky"],["Sulafat","Sulafat","Warm"],["Achernar","Achernar","Soft"],["Vindemiatrix","Vindemiatrix","Gentle"],["Zephyr","Zephyr","Bright, upbeat"],["Gacrux","Gacrux","Mature"]],Zo=[],cf="";function Ko(){let n=(A("#fvoice").value.match(/[0-9a-f]{32}/i)||[""])[0];A("#fvoices").innerHTML=Zo.length?Zo.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${ye(t)}</b><span>${ye(i)}</span></span></button>`).join(""):`<p class="note">${A("#fkey").value.trim()?"Loading voices\u2026":"Paste your key to see voices."}</p>`}async function s0(){let n=A("#fkey").value.trim();if(!n||cf===n)return Ko();cf=n,Zo=[],Ko();let e=l=>fetch("https://api.fish.audio/model?"+l,{headers:{Authorization:"Bearer "+n}}).then(c=>c.ok?c.json():{items:[]}).catch(()=>({items:[]})),[t,i]=await Promise.all([e("self=true&page_size=20&sort_by=created_at"),e("page_size=40&sort_by=score&language=en")]),s=(l,c)=>[l._id,l.title||"Voice",c+(l.description?" \xB7 "+String(l.description).slice(0,50):"")],r=l=>/\b(female|woman|girl|lady|she|her)\b/i.test((l.title||"")+" "+(l.description||"")+" "+(l.tags||[]).join(" ")),o=l=>!r(l)&&/\b(male|man|guy|boy|announcer)\b/i.test((l.title||"")+" "+(l.description||"")+" "+(l.tags||[]).join(" ")),a=(i.items||[]).filter(l=>!o(l)).sort((l,c)=>r(c)-r(l));if(Zo=[...(t.items||[]).map(l=>s(l,"Your voice")),...a.map(l=>s(l,"Popular"))],!Zo.length){cf="",A("#fvoices").innerHTML=`<p class="note">Couldn't load the voice list. You can still paste a voice link, or leave it empty for the default voice.</p>`;return}Ko()}A("#fkey").addEventListener("change",s0);A("#fvoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(A("#fvoice").value=e.dataset.v,Ko(),oe.unlock(),Object.assign(oe.cfg,Jr()),oe.stop(),xn("[happy] Hi! Do you like this voice?"))});function r0(){let n=A("#gvoice").value;A("#gvoices").innerHTML=H1.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${t}</b><span>${i}</span></span></button>`).join("")}A("#gvoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(A("#gvoice").value=e.dataset.v,r0(),oe.unlock(),Object.assign(oe.cfg,Jr()),oe.stop(),xn("[happy] Hi! Do you like this voice?"))});var V1=[["aura-2-thalia-en","Thalia","Clear, confident, energetic"],["aura-2-luna-en","Luna","Young, playful, friendly"],["aura-2-helena-en","Helena","Caring, warm, natural"],["aura-2-andromeda-en","Andromeda","Casual, expressive"],["aura-2-aurora-en","Aurora","Cheerful, bright"],["aura-2-asteria-en","Asteria","Clear, knowledgeable"]];function o0(){let n=A("#dvoice").value;A("#dvoices").innerHTML=V1.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${t}</b><span>${i}</span></span></button>`).join("")}A("#dvoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(A("#dvoice").value=e.dataset.v,o0(),oe.unlock(),Object.assign(oe.cfg,Jr()),oe.stop(),xn("[happy] Hi! Do you like this voice?"))});var Hn=oe.cfg.engine,ha=[["cgSgspJ2msm6clMCkdW9","Jessica","Young, playful, expressive"],["Xb7hH8MSUJpSbSDYk0k2","Alice","Clear, confident, British"],["EXAVITQu4vr4xnSDxMaL","Sarah","Soft, warm, young"],["FGY2WhTYpPnrIDTdsKH5","Laura","Upbeat, quirky"],["pFZP5JQG7iQjIQuC4Bku","Lily","Velvety, gentle"],["XB0fDUnXU5powFXDhCwa","Charlotte","Sultry, smooth"]];function a0(){let n=A("#evoice").value;A("#evoices").innerHTML=ha.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${t}</b><span>${i}</span></span></button>`).join("")}A("#evoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(A("#evoice").value=e.dataset.v,a0(),oe.unlock(),Object.assign(oe.cfg,Jr()),oe.stop(),xn("[happy] Hi! Do you like this voice?"))});function l0(){Hn=oe.cfg.engine,A("#engines").innerHTML=B1.map(e=>`<button type="button" class="vopt" data-e="${e.id}" aria-pressed="${e.id===Hn}"><span class="dot"><svg class="ic" viewBox="0 0 24 24" style="width:20px;height:20px">${e.icon}</svg></span><span><b>${e.name}</b><span>${e.note}</span></span></button>`).join("");let n=oe.voices();A("#voicesel").innerHTML='<option value="">Automatic</option>'+n.map(e=>`<option value="${ye(e.voiceURI)}">${ye(e.name)} \xB7 ${ye(e.lang)}</option>`).join(""),A("#voicesel").value=oe.cfg.voiceURI||"",A("#rate").value=oe.cfg.rate,A("#pitch").value=oe.cfg.pitch,A("#okey").value=oe.cfg.openaiKey,A("#ovoice").value=oe.cfg.openaiVoice,A("#ekey").value=oe.cfg.elevenKey,A("#evoice").value=oe.cfg.elevenVoice||"cgSgspJ2msm6clMCkdW9",a0(),A("#dkey").value=oe.cfg.deepgramKey||"",A("#dvoice").value=oe.cfg.deepgramVoice||"aura-2-thalia-en",o0(),A("#gkey").value=oe.cfg.googleKey||Le.provider==="gemini"&&Le.key||"",A("#gvoice").value=oe.cfg.googleVoice||"Kore",r0(),A("#fkey").value=oe.cfg.fishKey||"",A("#fvoice").value=oe.cfg.fishVoice||"",A("#frelay").value=oe.cfg.fishRelay||"",Ko(),Zr(),c0()}function c0(){A("#v-device").hidden=Hn!=="device",A("#v-eleven").hidden=Hn!=="eleven",A("#v-openai").hidden=Hn!=="openai",A("#v-deepgram").hidden=Hn!=="deepgram",A("#v-google").hidden=Hn!=="google",A("#v-fish").hidden=Hn!=="fish",Hn==="fish"&&s0(),_n("#engines .vopt").forEach(n=>n.setAttribute("aria-pressed",n.dataset.e===Hn))}A("#engines").addEventListener("click",n=>{let e=n.target.closest(".vopt");e&&(Hn=e.dataset.e,c0())});var Jr=()=>({engine:Hn,voiceURI:A("#voicesel").value,rate:+A("#rate").value,pitch:+A("#pitch").value,openaiKey:A("#okey").value.trim(),openaiVoice:A("#ovoice").value,elevenKey:A("#ekey").value.trim(),elevenVoice:A("#evoice").value.trim(),deepgramKey:A("#dkey").value.trim(),deepgramVoice:A("#dvoice").value.trim()||"aura-2-thalia-en",googleKey:A("#gkey").value.trim(),googleVoice:A("#gvoice").value.trim()||"Kore",fishKey:A("#fkey").value.trim(),fishVoice:A("#fvoice").value.trim(),fishRelay:A("#frelay").value.trim()});A("#vtest").addEventListener("click",()=>{oe.unlock(),Object.assign(oe.cfg,Jr()),oe.stop(),xn("[happy] Hi! This is how I sound.")});A("#vsave").addEventListener("click",()=>{Object.assign(oe.cfg,Jr()),oe.cfg.deviceChosen=oe.cfg.engine==="device";let n={...de.get("voice",{})};for(let[e,t]of Object.entries(oe.cfg))h0.includes(e)||(n[e]=t);de.set("voice",n),u0(ce),Ot(fs||"home"),tt(`Voice saved for ${et.name}.`)});window.speechSynthesis&&(speechSynthesis.onvoiceschanged=()=>A("#sh-voice").classList.contains("open")&&l0());var h0=["engine","deviceChosen","voiceURI","rate","pitch","elevenVoice","openaiVoice","deepgramVoice","googleVoice","fishVoice"],Rc=n=>Object.fromEntries(h0.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function u0(n){let e=de.get("charvoice2",{});e[n]=Rc(oe.cfg),de.set("charvoice2",e)}if(!de.get("cv2init",!1)){let n=Rc({...oe.cfg,...de.get("voice",{})}),e=de.get("charvoice2",{}),t=de.get("charvoice",{});for(let i of Cn())e[i.id]||(e[i.id]={...n,...t[i.id]?{elevenVoice:t[i.id]}:{}});de.set("charvoice2",e),de.set("cv2init",!0)}function d0(n){let e=Rc({...oe.cfg,...de.get("voice",{})}),t=de.get("charvoice2",{})[n],i=de.get("charvoice",{})[n];Object.assign(oe.cfg,e,t||(i?{elevenVoice:i}:{})),t||u0(n),oe.cfg.engine==="device"&&!oe.cfg.deviceChosen&&(oe.cfg.engine="none")}d0(ce);oe.onError=n=>tt("Voice service failed ("+(n instanceof TypeError?"no connection":n.message)+"). Showing text only.",6e3);var f0={black:["radial-gradient(#2c2c31,#050506)","Void"],construct:["#fff","Construct"],void:["repeating-linear-gradient(90deg,#f3f4f6 0 10px,#d7d9dd 10px 11px)","Grid"],concrete:["linear-gradient(#d9dbdf,#a9acb2)","Concrete"]},Pf=Object.assign(document.createElement("div"),{className:"bgw",innerHTML:'<i class="bga"></i><i class="bgb"></i>'});A("#scene").prepend(Pf);var z1=Pf.querySelector(".bgb");(function n(){if(requestAnimationFrame(n),Ee.scene!=="custom"||!ee.view||ee.bd)return;let e=ee.view,t=Math.max(0,Math.min(1,(e.zoom-1)/(e.maxZoom-1))),i=ee.orbitView||{yaw:0,pitch:0},s=-Math.sin(i.yaw)*innerWidth*.22,r=i.pitch*innerHeight*.18,o=1+Math.min(.2,Math.abs(Math.sin(i.yaw))*.24+Math.abs(i.pitch)*.3),a=Math.pow(Math.max(1,e.zoom),.2)*o,l=e.lookY*120*(1+t)+r;Pf.style.transform=`translate3d(${s.toFixed(2)}px,${l.toFixed(2)}px,0) scale(${a.toFixed(4)})`,z1.style.opacity=(Math.min(1,t*2.2)*.9).toFixed(3)})();var Rn=null;function p0(){A("#scenes").innerHTML=Object.entries(f0).map(([n,e])=>`<button type="button" class="sc" data-s="${n}" style="background:${e[0]}" aria-label="${e[1]} scene" title="${e[1]}"></button>`).join("")+(Rn?`<button type="button" class="sc" data-s="custom" style="background:center/cover no-repeat url(${Rn})" aria-label="Your picture"></button>`:"")+'<label class="sc add" aria-label="Use your own picture"><input type="file" accept="image/*" id="bgfile" hidden><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></label>',_n(".sc").forEach(n=>n.setAttribute("aria-pressed",n.dataset.s===Ee.scene))}A("#scenes").addEventListener("click",n=>{let e=n.target.closest(".sc[data-s]");e&&(Ee.scene=e.dataset.s,pa(),de.set("prefs5",Ee))});A("#scenes").addEventListener("change",async n=>{if(n.target.id!=="bgfile")return;let e=n.target.files[0];e&&(await ni("readwrite",t=>t.put({name:e.name,blob:e},"bg:custom")).catch(()=>{}),Rn&&URL.revokeObjectURL(Rn),Rn=URL.createObjectURL(e),Ee.customPic=await m0(Rn),Ee.customTone=Ee.customPic.tone,Ee.scene="custom",de.set("prefs5",Ee),pa())});function m0(n){return new Promise(e=>{let t=new Image;t.onload=()=>{let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=innerHeight/innerWidth,a=t.naturalWidth,l=t.naturalHeight,c=a,h=a*o;h>l&&(h=l,c=l/o),r.drawImage(t,(a-c)/2,(l-h)/2,c,h,0,0,48,48);let u=r.getImageData(0,0,48,48).data,d=[],f=0,y=0,m=0,p=0,g=0;for(let X=0;X<48;X++)for(let B=0;B<48;B++){let j=(X*48+B)*4,G=(.2126*u[j]+.7152*u[j+1]+.0722*u[j+2])/255;d.push([G,u[j],u[j+1],u[j+2]]),f+=u[j],y+=u[j+1],m+=u[j+2];let te=X/48,ie=B/48;if(te<.14||te>.82){let xe=Math.hypot((ie-.5)/1.2,(te-.42)/.85),Ve=1-.55*Math.min(1,Math.max(0,(xe-.52)/.48)),je=te<.22?1-.18*(1-te/.22):te>.7?1-.35*((te-.7)/.3):1;p+=G*Ve*je,g++}}let M=(X,B,j,G)=>{let te=0,ie=0,xe=0,Ve=0,je=0;for(let Y=j*48|0;Y<G*48;Y++)for(let ne=X*48|0;ne<B*48;ne++){let Me=(Y*48+ne)*4;te+=u[Me],ie+=u[Me+1],xe+=u[Me+2],Ve+=(.2126*u[Me]+.7152*u[Me+1]+.0722*u[Me+2])/255,je++}return{c:[te/je,ie/je,xe/je],L:Ve/je}},_=M(0,.4,0,1),v=M(.6,1,0,1),I=M(0,1,0,.35),S=M(0,1,.7,1),R=null,P=0;for(let X=0;X<48;X++)for(let B=0;B<48;B++){let j=(X*48+B)*4,G=u[j],te=u[j+1],ie=u[j+2],xe=Math.max(G,te,ie),Ve=Math.min(G,te,ie),je=xe?(xe-Ve)/xe:0,Y=je*je*(xe/255);je>.45&&xe>150&&Y>P&&(P=Y,R={c:[G,te,ie],x:B/48*2-1})}let b=d.length;d.sort((X,B)=>B[0]-X[0]);let x=d.slice(0,Math.max(1,b/10|0)),L=[1,2,3].map(X=>x.reduce((B,j)=>B+j[X],0)/x.length),k=X=>"#"+X.map(B=>Math.round(B).toString(16).padStart(2,"0")).join(""),F=d.reduce((X,B)=>X+B[0],0)/b,W=p/g;e({v:4,tone:W>.58?"light":"dark",uiLum:W,avg:k([f/b,y/b,m/b]),hi:k(L),lum:F,side:Math.max(-1,Math.min(1,(v.L-_.L)/Math.max(.05,(v.L+_.L)/2))),sky:k(I.c),ground:k(S.c),skyL:I.L,neon:R&&P>.12?{c:k(R.c),x:+R.x.toFixed(2),s:+Math.min(1,P).toFixed(2)}:null})},t.onerror=()=>e({v:3,tone:"dark",avg:"#808080",hi:"#ffffff",lum:.4}),t.src=n})}(async()=>{let n=await ni("readonly",e=>e.get("bg:custom")).catch(()=>null);n?.blob&&(Rn=URL.createObjectURL(n.blob),(!Ee.customPic||Ee.customPic.v!==4)&&(Ee.customPic=await m0(Rn),Ee.customTone=Ee.customPic.tone,de.set("prefs5",Ee)),Ee.scene==="custom"?pa():p0())})();function pa(){!f0[Ee.scene]&&!(Ee.scene==="custom"&&Rn)&&(Ee.scene=Ee.scene==="custom"?Ee.scene:"black");let n=Ee.scene==="custom",e=A("#scene");e.dataset.s=Ee.scene,e.style.background="",n&&Rn?e.style.setProperty("--bgimg",`url(${Rn})`):e.style.removeProperty("--bgimg");let t=n?(Ee.customTone||"dark")==="dark":Ee.scene==="black";document.documentElement.dataset.tone=t?"dark":"light",p0(),ee.setLightMood(Ee.scene,n?Ee.customPic:null);let i=n&&!!Rn;document.body.classList.toggle("bd3d",i),ee.setBackdrop(i?Rn:null)}A("#provider").innerHTML=Object.entries(Hs).map(([n,e])=>`<option value="${n}">${ye(e.label)}</option>`).join("");Le.saved=Le.saved||{};Le.provider&&Le.key&&!Le.saved[Le.provider]&&(Le.saved[Le.provider]={key:Le.key,base:Le.base,model:Le.model});var Jo=null,Cc=()=>{!Jo||Jo==="demo"||(Le.saved[Jo]={key:A("#key").value.trim(),base:A("#base").value.trim(),model:A("#model").value.trim()},de.set("brain",Le))};A("#provider").addEventListener("change",()=>{Cc();let n=A("#provider").value,e=Le.saved[n]||{};A("#key").value=e.key||"",A("#base").value=e.base||"",A("#model").value=e.model||"",Jo=n,Zr(),g0()});for(let n of["key","base","model"])A("#"+n).addEventListener("change",Cc);A("#key").addEventListener("input",()=>{let n=A("#key").value.trim();/^gsk_/.test(n)&&A("#provider").value!=="groq"&&(A("#key").value="",A("#provider").value="groq",A("#provider").dispatchEvent(new Event("change")),A("#key").value=n,A("#base").value="",A("#model").value="",Cc(),tt("That is a Groq key, so I switched the service to Groq."))});A("#base").addEventListener("input",Ec);function g0(){Ec();let n=A("#provider").value,e=Hs[n];_n(".needs-key").forEach(t=>t.hidden=n==="demo"),A("#model").placeholder=e.model||"",A("#base").placeholder=e.base||""}function G1(){A("#pname").value=et.name,A("#ppersona").value=et.persona,A("#pstyle").value=et.style,A("#pback").value=et.backstory||"",A("#provider").value=Le.provider,A("#key").value=Le.key,A("#base").value=Le.base,A("#model").value=Le.model,Jo=Le.provider,g0(),Zr(),pa(),Ec(),A("#capt").checked=Ee.captions,Xy(),A("#locchk").checked=!!Ee.locate,If()}A("#save").addEventListener("click",()=>{let n=bc(ce);Object.assign(n,{name:A("#pname").value.trim()||yt(ce).name,persona:A("#ppersona").value.trim(),style:A("#pstyle").value.trim(),backstory:A("#pback").value.trim()}),de.set("charprof_"+ce,n),Sc(),Cc(),Object.assign(Le,{provider:A("#provider").value,key:A("#key").value.trim(),base:A("#base").value.trim(),model:A("#model").value.trim()}),de.set("brain",Le),A("#cname").textContent=et.name,wt=[],Ot("home"),tt("Saved.")});A("#hardreset").addEventListener("click",async()=>{let n=A("#hardreset");if(!n.dataset.armed){n.dataset.armed="1",n.textContent="Tap again to erase everything",setTimeout(()=>{delete n.dataset.armed,n.textContent="Erase everything on this device"},4e3);return}n.textContent="Erasing\u2026";try{localStorage.clear(),sessionStorage.clear()}catch{}await new Promise(e=>{try{let t=indexedDB.deleteDatabase("companion");t.onsuccess=t.onerror=t.onblocked=()=>e()}catch{e()}setTimeout(e,3e3)});try{for(let e of await caches.keys())await caches.delete(e)}catch{}location.replace(location.pathname+"?v="+Date.now())});A("#check").addEventListener("click",async()=>{oe.unlock();let n=A("#checkout");n.textContent="Checking\u2026";let e=[],t={provider:A("#provider").value,key:A("#key").value.trim(),base:A("#base").value.trim(),model:A("#model").value.trim()};if(t.provider==="demo")e.push('AI brain: set to Demo. Choose "Anthropic Claude" above.');else if(!t.key)e.push("AI brain: no key entered.");else try{await Zl(t,et,[{role:"user",content:"Say hi in 3 words."}]),e.push("AI brain: working \u2713")}catch(r){e.push(`AI brain (${Hs[t.provider]?.label||t.provider}${t.base?", "+t.base:""}): `+(r instanceof TypeError?"could not connect":r.message))}let i=oe.cfg,s={eleven:"ElevenLabs",openai:"OpenAI",deepgram:"Deepgram",google:"Google AI Studio",fish:"Fish Audio"};if(i.engine==="device")e.push("Voice: device voice (free). Pick a service in Voice settings for a more natural voice.");else try{await oe.speakCloud("Hi! My voice works."),e.push("Voice: "+s[i.engine]+" working \u2713")}catch(r){e.push("Voice ("+s[i.engine]+"): "+(r instanceof TypeError?"could not connect"+(i.engine==="fish"?" (Fish Audio may block calls from browsers)":""):r.message))}n.textContent=e.join(`
`)});setInterval(()=>{let e=ee.activityLabel||(_y[df]||df)+(ee.tired?" \xB7 tired":"");A("#mood").textContent!==e&&(A("#mood").textContent=e)},300);A("#msg").addEventListener("input",()=>ee.activity());async function y0(){try{let n=(await(await fetch("version.txt?t="+Date.now(),{cache:"no-store"})).text()).trim();n&&/^\d+$/.test(hf)&&n!==hf&&!Jt&&!Gt&&!ot.on&&Wt==="home"&&location.replace(location.pathname+"?v="+n)}catch{}}setInterval(y0,6e4);document.addEventListener("visibilitychange",()=>{document.hidden||y0()});ee.recipes=de.get("faces_"+ce,null);A("#cname").textContent=et.name;Kr();pa();ti("neutral");ee.start();window.__av=ee;window.__presence=Nt;window.__voice=oe;window.__lvup=n=>xf(n);window.__music=Pt;(async()=>{await b1();let n=de.get("loadingModel",null);de.set("loadingModel",null),/[?&]safe\b/.test(location.search)&&ce!=="shibu"&&(n=ce),n&&n===ce&&n!=="shibu"&&(setTimeout(()=>tt(`${yt(n).name} was too heavy for this device and closed the app, so Shibu opened instead.`,7e3),1500),ce="shibu"),!(ce!=="shibu"&&await $r(ce,{quiet:!0}))&&(ce="shibu",await $r("shibu",{quiet:!0}))})().then(async()=>{if(A("#loading").classList.add("done"),await new Promise(n=>setTimeout(n,600)),!Ty()&&(ae.rel.lastSeen=Date.now(),ae.persist(),!await Qy())){if(!ae.rel.msgs){ee.setEmotion("happy",.8),ti("happy"),Yt(ye(jd((yt(ce).hello||[""])[0]).map(n=>n.text).join(" "))),setTimeout(()=>{Yt(""),ee.setEmotion("neutral"),ti("neutral")},4500);return}Ac()}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm v3.6.1
   * VRM file loader for three.js.
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm-core v3.6.1
   * The implementation of core features of VRM, for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-core is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-mtoon v3.6.1
   * MToon (toon material) module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-mtoon is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier v3.6.1
   * Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-v0compat v3.6.1
   * VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-v0compat is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-node-constraint v3.6.1
   * Node constraint module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-node-constraint is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-springbone v3.6.1
   * Spring bone module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-springbone is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
*/
