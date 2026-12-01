(()=>{var ni="170";var Jg=0,Ud=1,$g=2;var ep=1,Uh=2,gi=3,ei=0,Bt=1,tn=2,Gi=0,nr=1,Nd=2,Od=3,kd=4,Qg=5,ds=100,e0=101,t0=102,n0=103,i0=104,s0=200,r0=201,o0=202,a0=203,Mc=204,wc=205,l0=206,c0=207,h0=208,u0=209,d0=210,f0=211,p0=212,m0=213,g0=214,bc=0,Ec=1,Sc=2,or=3,Tc=4,Ac=5,Rc=6,Cc=7,tp=0,y0=1,_0=2,Wi=0,v0=1,x0=2,M0=3,w0=4,b0=5,E0=6,Nh=7,Fd="attached",S0="detached",np=300,ar=301,lr=302,Ic=303,Pc=304,Ka=306,ms=1e3,yi=1001,gs=1002,nn=1003,Oh=1004;var $s=1005;var pn=1006,Kr=1007;var An=1008;var xi=1009,ip=1010,sp=1011,eo=1012,kh=1013,ys=1014,Wn=1015,fo=1016,Fh=1017,Bh=1018,cr=1020,rp=35902,op=1021,ap=1022,Rn=1023,lp=1024,cp=1025,ir=1026,hr=1027,Hh=1028,Vh=1029,hp=1030,zh=1031;var Gh=1033,ga=33776,ya=33777,_a=33778,va=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Oc=36196,kc=37492,Fc=37496,Bc=37808,Hc=37809,Vc=37810,zc=37811,Gc=37812,Wc=37813,Xc=37814,Yc=37815,qc=37816,jc=37817,Zc=37818,Kc=37819,Jc=37820,$c=37821,xa=36492,Qc=36494,eh=36495,up=36283,th=36284,nh=36285,ih=36286,Wh=2200,Xh=2201,T0=2202,ur=2300,dr=2301,Gl=2302,Qs=2400,er=2401,Ma=2402,Yh=2500,A0=2501,dp=0,Ja=1,po=2,R0=3200,C0=3201;var $a=0,I0=1,Vi="",Ut="srgb",on="srgb-linear",Qa="linear",_t="srgb";var ks=7680;var Bd=519,P0=512,L0=513,D0=514,fp=515,U0=516,N0=517,O0=518,k0=519,sh=35044,pp=35048;var Hd="300 es",_i=2e3,wa=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,Jr=Math.PI/180,fr=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function en(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function F0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function B0(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function H0(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function V0(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function z0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function G0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function W0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function X0(i,e){return i+Math.random()*(e-i)}function Y0(i){return i*(.5-Math.random())}function q0(i){i!==void 0&&(Vd=i);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j0(i){return i*Jr}function Z0(i){return i*fr}function K0(i){return(i&i-1)===0&&i!==0}function J0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Q0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ye={DEG2RAD:Jr,RAD2DEG:fr,generateUUID:Xn,clamp:en,euclideanModulo:qh,mapLinear:F0,inverseLerp:B0,lerp:$r,damp:H0,pingpong:V0,smoothstep:z0,smootherstep:G0,randInt:W0,randFloat:X0,randFloatSpread:Y0,seededRandom:q0,degToRad:j0,radToDeg:Z0,isPowerOfTwo:K0,ceilPowerOfTwo:J0,floorPowerOfTwo:$0,setQuaternionFromProperEuler:Q0,normalize:mt,denormalize:Gn},Ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=s[0],f=s[3],m=s[6],x=s[1],v=s[4],_=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*y+a*x+l*A,r[3]=o*f+a*v+l*T,r[6]=o*m+a*_+l*R,r[1]=c*y+h*x+u*A,r[4]=c*f+h*v+u*T,r[7]=c*m+h*_+u*R,r[2]=d*y+p*x+g*A,r[5]=d*f+p*v+g*T,r[8]=d*m+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Le;function mp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ey(){let i=to("canvas");return i.style.display="block",i}var zd={};function jr(i){i in zd||(zd[i]=!0,console.warn(i))}function ty(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ny(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function iy(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rt={enabled:!0,workingColorSpace:on,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gd=[.64,.33,.3,.6,.15,.06],Wd=[.2126,.7152,.0722],Xd=[.3127,.329],Yd=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[on]:{primaries:Gd,whitePoint:Xd,transfer:Qa,toXYZ:Yd,fromXYZ:qd,luminanceCoefficients:Wd,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:Gd,whitePoint:Xd,transfer:_t,toXYZ:Yd,fromXYZ:qd,luminanceCoefficients:Wd,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});var Fs,rh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=to("canvas")),Fs.width=e.width,Fs.height=e.height;let n=Fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sy=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ry=0,Wt=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=pn,o=An,a=Rn,l=xi,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Xn(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=np;Wt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,A=(m+1)/2,T=(h+d)/4,R=(u+y)/4,I=(g+f)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=R/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-g)*(f-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends oh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oe=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*y,x=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,m*x);f=Math.sin(f*T)/A,a=Math.sin(a*T)/A}let _=a*x;if(l=l*f+d*_,c=c*f+p*_,h=h*f+g*_,u=u*f+y*_,f===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new E,jd=new oe,hn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Wo.subVectors(this.max,Hr),Bs.subVectors(e.a,Hr),Hs.subVectors(e.b,Hr),Vs.subVectors(e.c,Hr),Ni.subVectors(Hs,Bs),Oi.subVectors(Vs,Hs),rs.subVectors(Bs,Vs);let t=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return!ql(t,Bs,Hs,Vs,Wo)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,Bs,Hs,Vs,Wo))?!1:(Xo.crossVectors(Ni,Oi),t=[Xo.x,Xo.y,Xo.z],ql(t,Bs,Hs,Vs,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new E,new E,new E,new E,new E,new E,new E,new E],Bn=new E,Go=new hn,Bs=new E,Hs=new E,Vs=new E,Ni=new E,Oi=new E,rs=new E,Hr=new E,Wo=new E,Xo=new E,os=new E;function ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oy=new hn,Vr=new E,jl=new E,xn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):oy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(jl)),this.expandByPoint(Vr.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new E,Zl=new E,Yo=new E,ki=new E,Kl=new E,qo=new E,Jl=new E,_s=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zl.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=ki.dot(this.direction),l=-ki.dot(Yo),c=ki.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zl).addScaledVector(Yo,d),p}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){Kl.subVectors(t,e),qo.subVectors(n,e),Jl.crossVectors(Kl,qo);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let l=a*this.direction.dot(qo.crossVectors(ki,qo));if(l<0)return null;let c=a*this.direction.dot(Kl.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(Jl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,g,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,y,f)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ay,e,ly)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Fi.crossVectors(n,_n),Fi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Fi.crossVectors(n,_n)),Fi.normalize(),jo.crossVectors(_n,Fi),s[0]=Fi.x,s[4]=jo.x,s[8]=_n.x,s[1]=Fi.y,s[5]=jo.y,s[9]=_n.y,s[2]=Fi.z,s[6]=jo.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],f=n[10],m=n[14],x=n[3],v=n[7],_=n[11],A=n[15],T=s[0],R=s[4],I=s[8],w=s[12],M=s[1],P=s[5],k=s[9],F=s[13],W=s[2],X=s[6],B=s[10],j=s[14],V=s[3],ee=s[7],ne=s[11],me=s[15];return r[0]=o*T+a*M+l*W+c*V,r[4]=o*R+a*P+l*X+c*ee,r[8]=o*I+a*k+l*B+c*ne,r[12]=o*w+a*F+l*j+c*me,r[1]=h*T+u*M+d*W+p*V,r[5]=h*R+u*P+d*X+p*ee,r[9]=h*I+u*k+d*B+p*ne,r[13]=h*w+u*F+d*j+p*me,r[2]=g*T+y*M+f*W+m*V,r[6]=g*R+y*P+f*X+m*ee,r[10]=g*I+y*k+f*B+m*ne,r[14]=g*w+y*F+f*j+m*me,r[3]=x*T+v*M+_*W+A*V,r[7]=x*R+v*P+_*X+A*ee,r[11]=x*I+v*k+_*B+A*ne,r[15]=x*w+v*F+_*j+A*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],y=e[7],f=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+y*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+f*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],y=e[13],f=e[14],m=e[15],x=u*f*c-y*d*c+y*l*p-a*f*p-u*l*m+a*d*m,v=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,_=h*y*c-g*u*c+g*a*p-o*y*p-h*a*m+o*u*m,A=g*u*l-h*y*l-g*a*d+o*y*d+h*a*f-o*u*f,T=t*x+n*v+s*_+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=x*R,e[1]=(y*d*r-u*f*r-y*s*p+n*f*p+u*s*m-n*d*m)*R,e[2]=(a*f*r-y*l*r+y*s*c-n*f*c-a*s*m+n*l*m)*R,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*R,e[4]=v*R,e[5]=(h*f*r-g*d*r+g*s*p-t*f*p-h*s*m+t*d*m)*R,e[6]=(g*l*r-o*f*r-g*s*c+t*f*c+o*s*m-t*l*m)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*R,e[8]=_*R,e[9]=(g*u*r-h*y*r-g*n*p+t*y*p+h*n*m-t*u*m)*R,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*R,e[12]=A*R,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*f+t*u*f)*R,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*f-t*a*f)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,y=o*h,f=o*u,m=a*u,x=l*c,v=l*h,_=l*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(y+m))*A,s[1]=(p+_)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(d+m))*T,s[6]=(f+x)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(f-x)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_i){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(a===_i)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,p=(n+s)*h,g,y;if(a===_i)g=(o+r)*u,y=-2*u;else if(a===wa)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new E,Hn=new we,ay=new E(0,0,0),ly=new E(1,1,1),Fi=new E,jo=new E,_n=new E,Zd=new we,Kd=new oe,Zt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cy=0,Jd=new E,Gs=new oe,di=new we,Zo=new E,zr=new E,hy=new E,uy=new oe,$d=new E(1,0,0),Qd=new E(0,1,0),ef=new E(0,0,1),tf={type:"added"},dy={type:"removed"},Ws={type:"childadded",child:null},$l={type:"childremoved",child:null},lt=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new E,t=new Zt,n=new oe,s=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Le}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(zr,Zo,this.up):di.lookAt(Zo,zr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(di),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dy),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,hy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};lt.DEFAULT_UP=new E(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new E,fi=new E,Ql=new E,pi=new E,Xs=new E,Ys=new E,nf=new E,ec=new E,tc=new E,nc=new E,ic=new ot,sc=new ot,rc=new ot,fs=class i{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),fi.subVectors(n,t),Ql.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(fi),l=Vn.dot(Ql),c=fi.dot(fi),h=fi.dot(Ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),fi.subVectors(e,t),Vn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Vn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),Ys.subVectors(r,n),ec.subVectors(e,n);let l=Xs.dot(ec),c=Ys.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,s);let h=Xs.dot(tc),u=Ys.dot(tc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Xs,o);nc.subVectors(e,r);let p=Xs.dot(nc),g=Ys.dot(nc);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ys,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return nf.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(nf,a);let m=1/(f+y+d);return o=y*m,a=d*m,t.copy(n).addScaledVector(Xs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=qh(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oc(o,r,e+1/3),this.g=oc(o,r,e),this.b=oc(o,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return rt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(en(Qt.r*255,0,255))*65536+Math.round(en(Qt.g*255,0,255))*256+Math.round(en(Qt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ut){rt.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Ko);let n=$r(Bi.h,Ko.h,t),s=$r(Bi.s,Ko.s,t),r=$r(Bi.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new le;le.NAMES=gp;var fy=0,sn=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Xn(),this.name="",this.blending=nr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=wc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends sn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new E,Jo=new Ve,Ce=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var Sa=class extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends Ce{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var jt=class extends Ce{constructor(e,t,n){super(new Float32Array(e),t,n)}},py=0,Tn=new we,ac=new lt,qs=new E,vn=new hn,Gr=new hn,Gt=new E,Qe=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mp(e)?Ta:Sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(vn.min,Gr.min),vn.expandByPoint(Gt),Gt.addVectors(vn.max,Gr.max),vn.expandByPoint(Gt)):(vn.expandByPoint(Gr.min),vn.expandByPoint(Gr.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),Gt.add(qs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new E,l[I]=new E;let c=new E,h=new E,u=new E,d=new Ve,p=new Ve,g=new Ve,y=new E,f=new E;function m(I,w,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(y),a[w].add(y),a[M].add(y),l[I].add(f),l[w].add(f),l[M].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,w=x.length;I<w;++I){let M=x[I],P=M.start,k=M.count;for(let F=P,W=P+k;F<W;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new E,_=new E,A=new E,T=new E;function R(I){A.fromBufferAttribute(s,I),T.copy(A);let w=a[I];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),_.crossVectors(T,w);let P=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,w=x.length;I<w;++I){let M=x[I],P=M.start,k=M.count;for(let F=P,W=P+k;F<W;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new we,as=new _s,$o=new xn,rf=new E,Qo=new E,ea=new E,ta=new E,lc=new E,na=new E,of=new E,ia=new E,xt=class extends lt{constructor(e=new Qe,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(lc.fromBufferAttribute(u,e),o?na.addScaledVector(lc,h):na.addScaledVector(lc.sub(t),h))}t.add(na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),as.copy(e.ray).recast(e.near),!($o.containsPoint(as.origin)===!1&&(as.intersectSphere($o,rf)===null||as.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),as.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=o[f.materialIndex],x=Math.max(f.start,p.start),v=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let _=x,A=v;_<A;_+=3){let T=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);s=sa(this,m,e,n,c,h,u,T,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let x=a.getX(f),v=a.getX(f+1),_=a.getX(f+2);s=sa(this,o,e,n,c,h,u,x,v,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=o[f.materialIndex],x=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let _=x,A=v;_<A;_+=3){let T=_,R=_+1,I=_+2;s=sa(this,m,e,n,c,h,u,T,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let x=f,v=f+1,_=f+2;s=sa(this,o,e,n,c,h,u,x,v,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function my(i,e,t,n,s,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ei,a),l===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Qo),i.getVertexPosition(l,ea),i.getVertexPosition(c,ta);let h=my(i,e,t,n,Qo,ea,ta,of);if(h){let u=new E;fs.getBarycoord(of,Qo,ea,ta,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,u,new Ve)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new Ve)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new E,materialIndex:0};fs.getNormal(Qo,ea,ta,d.normal),h.face=d,h.barycoord=u}return h}var vs=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(y,f,m,x,v,_,A,T,R,I,w){let M=_/R,P=A/I,k=_/2,F=A/2,W=T/2,X=R+1,B=I+1,j=0,V=0,ee=new E;for(let ne=0;ne<B;ne++){let me=ne*P-F;for(let Be=0;Be<X;Be++){let qe=Be*M-k;ee[y]=qe*x,ee[f]=me*v,ee[m]=W,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[f]=0,ee[m]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Be/R),u.push(1-ne/I),j+=1}}for(let ne=0;ne<I;ne++)for(let me=0;me<R;me++){let Be=d+me+X*ne,qe=d+me+X*(ne+1),q=d+(me+1)+X*(ne+1),ie=d+(me+1)+X*ne;l.push(Be,qe,ie),l.push(qe,q,ie),V+=6}a.addGroup(p,V,w),p+=V,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function gy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var jh={clone:pr,merge:cn},yy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_y=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends sn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yy,this.fragmentShader=_y,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=gy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Aa=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new E,af=new Ve,lf=new Ve,Ft=class extends Aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,af,lf),t.subVectors(lf,af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Zs=1,lh=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(js,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Ft(js,Zs,e,t);r.layers=this.layers,this.add(r);let o=new Ft(js,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Ft(js,Zs,e,t);a.layers=this.layers,this.add(a);let l=new Ft(js,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Ft(js,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ra=class extends Wt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ch=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Gi});r.uniforms.tEquirect.value=t;let o=new xt(s,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=pn),new lh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cc=new E,vy=new E,xy=new Le,zn=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cc.subVectors(n,t).cross(vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xy.getNormalMatrix(e),s=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new xn,ra=new E,io=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],y=s[10],f=s[11],m=s[12],x=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,f-p,_-m).normalize(),n[1].setComponents(l+r,d+c,f+p,_+m).normalize(),n[2].setComponents(l+o,d+h,f+g,_+x).normalize(),n[3].setComponents(l-o,d-h,f-g,_-x).normalize(),n[4].setComponents(l-a,d-u,f-y,_-v).normalize(),t===_i)n[5].setComponents(l+a,d+u,f+y,_+v).normalize();else if(t===wa)n[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function My(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var wi=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let x=m*d-o;for(let v=0;v<c;v++){let _=v*u-r;g.push(_,-x,0),y.push(0,0,1),f.push(v/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let v=x+c*m,_=x+c*(m+1),A=x+1+c*(m+1),T=x+1+c*m;p.push(v,_,T),p.push(_,A,T)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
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
#endif`,Ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ay=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ry=`#ifdef USE_AOMAP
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
#endif`,Cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iy=`#ifdef USE_BATCHING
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
#endif`,Py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ny=`#ifdef USE_IRIDESCENCE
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
#endif`,Oy=`#ifdef USE_BUMPMAP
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xy=`#define PI 3.141592653589793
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
} // validated`,Yy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qy=`vec3 transformedNormal = objectNormal;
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
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$y="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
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
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,x_=`struct PhysicalMaterial {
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
}`,M_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P_=`#if defined( USE_POINTS_UV )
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
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Ov=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,zv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,jv=`#define TOON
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
}`,Zv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:wy,alphahash_pars_fragment:by,alphamap_fragment:Ey,alphamap_pars_fragment:Sy,alphatest_fragment:Ty,alphatest_pars_fragment:Ay,aomap_fragment:Ry,aomap_pars_fragment:Cy,batching_pars_vertex:Iy,batching_vertex:Py,begin_vertex:Ly,beginnormal_vertex:Dy,bsdfs:Uy,iridescence_fragment:Ny,bumpmap_pars_fragment:Oy,clipping_planes_fragment:ky,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:By,clipping_planes_vertex:Hy,color_fragment:Vy,color_pars_fragment:zy,color_pars_vertex:Gy,color_vertex:Wy,common:Xy,cube_uv_reflection_fragment:Yy,defaultnormal_vertex:qy,displacementmap_pars_vertex:jy,displacementmap_vertex:Zy,emissivemap_fragment:Ky,emissivemap_pars_fragment:Jy,colorspace_fragment:$y,colorspace_pars_fragment:Qy,envmap_fragment:e_,envmap_common_pars_fragment:t_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:d_,lights_pars_begin:f_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:y_,lights_phong_pars_fragment:__,lights_physical_fragment:v_,lights_physical_pars_fragment:x_,lights_fragment_begin:M_,lights_fragment_maps:w_,lights_fragment_end:b_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:I_,map_particle_pars_fragment:P_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphinstance_vertex:U_,morphcolor_vertex:N_,morphnormal_vertex:O_,morphtarget_pars_vertex:k_,morphtarget_vertex:F_,normal_fragment_begin:B_,normal_fragment_maps:H_,normal_pars_fragment:V_,normal_pars_vertex:z_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:Y_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:j_,opaque_fragment:Z_,packing:K_,premultiplied_alpha_fragment:J_,project_vertex:$_,dithering_fragment:Q_,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:dv,tonemapping_fragment:fv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:yv,uv_pars_vertex:_v,uv_vertex:vv,worldpos_vertex:xv,background_vert:Mv,background_frag:wv,backgroundCube_vert:bv,backgroundCube_frag:Ev,cube_vert:Sv,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Iv,equirect_vert:Pv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:Ov,meshlambert_vert:kv,meshlambert_frag:Fv,meshmatcap_vert:Bv,meshmatcap_frag:Hv,meshnormal_vert:Vv,meshnormal_frag:zv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:Yv,meshtoon_vert:qv,meshtoon_frag:jv,points_vert:Zv,points_frag:Kv,shadow_vert:Jv,shadow_frag:$v,sprite_vert:Qv,sprite_frag:ex},ae={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Qn={basic:{uniforms:cn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:cn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new le(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:cn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:cn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:cn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new le(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:cn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:cn([ae.points,ae.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:cn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:cn([ae.common,ae.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:cn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:cn([ae.sprite,ae.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:cn([ae.common,ae.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:cn([ae.lights,ae.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Qn.physical={uniforms:cn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var oa={r:0,b:0,g:0},cs=new Zt,tx=new we;function nx(i,e,t,n,s,r,o){let a=new le(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,_=g(x);_===null?m(a,l):_&&_.isColor&&(m(_,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(x,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Ka)?(h===void 0&&(h=new xt(new vs(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:pr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(cs)),h.material.toneMapped=rt.getTransfer(_.colorSpace)!==_t,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new xt(new wi(2,2),new Cn({name:"BackgroundMaterial",uniforms:pr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=rt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(oa,yp(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:y,addToRenderList:f}}function ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,P,k,F,W){let X=!1,B=u(F,k,P);r!==B&&(r=B,c(r.object)),X=p(M,F,k,W),X&&g(M,F,k,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(M,P,k,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,k){let F=k.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let X=W[P.id];X===void 0&&(X={},W[P.id]=X);let B=X[F];return B===void 0&&(B=d(l()),X[F]=B),B}function d(M){let P=[],k=[],F=[];for(let W=0;W<t;W++)P[W]=0,k[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:F,object:M,attributes:{},index:null}}function p(M,P,k,F){let W=r.attributes,X=P.attributes,B=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ne=W[V],me=X[V];if(me===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),ne===void 0||ne.attribute!==me||me&&ne.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(M,P,k,F){let W={},X=P.attributes,B=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ne=X[V];ne===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let me={};me.attribute=ne,ne&&ne.data&&(me.data=ne.data),W[V]=me,B++}r.attributes=W,r.attributesNum=B,r.index=F}function y(){let M=r.newAttributes;for(let P=0,k=M.length;P<k;P++)M[P]=0}function f(M){m(M,0)}function m(M,P){let k=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;k[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),W[M]!==P&&(i.vertexAttribDivisor(M,P),W[M]=P)}function x(){let M=r.newAttributes,P=r.enabledAttributes;for(let k=0,F=P.length;k<F;k++)P[k]!==M[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function v(M,P,k,F,W,X,B){B===!0?i.vertexAttribIPointer(M,P,k,W,X):i.vertexAttribPointer(M,P,k,F,W,X)}function _(M,P,k,F){y();let W=F.attributes,X=k.getAttributes(),B=P.defaultAttributeValues;for(let j in X){let V=X[j];if(V.location>=0){let ee=W[j];if(ee===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),ee!==void 0){let ne=ee.normalized,me=ee.itemSize,Be=e.get(ee);if(Be===void 0)continue;let qe=Be.buffer,q=Be.type,ie=Be.bytesPerElement,ye=q===i.INT||q===i.UNSIGNED_INT||ee.gpuType===kh;if(ee.isInterleavedBufferAttribute){let he=ee.data,Ne=he.stride,ze=ee.offset;if(he.isInstancedInterleavedBuffer){for(let $e=0;$e<V.locationSize;$e++)m(V.location+$e,he.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let $e=0;$e<V.locationSize;$e++)f(V.location+$e);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let $e=0;$e<V.locationSize;$e++)v(V.location+$e,me/V.locationSize,q,ne,Ne*ie,(ze+me/V.locationSize*$e)*ie,ye)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)m(V.location+he,ee.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<V.locationSize;he++)f(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let he=0;he<V.locationSize;he++)v(V.location+he,me/V.locationSize,q,ne,me*ie,me/V.locationSize*he*ie,ye)}}else if(B!==void 0){let ne=B[j];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}x()}function A(){I();for(let M in n){let P=n[M];for(let k in P){let F=P[k];for(let W in F)h(F[W].object),delete F[W];delete P[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let k in P){let F=P[k];for(let W in F)h(F[W].object),delete F[W];delete P[k]}delete n[M.id]}function R(M){for(let P in n){let k=n[P];if(k[M.id]===void 0)continue;let F=k[M.id];for(let W in F)h(F[W].object),delete F[W];delete k[M.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:f,disableUnusedAttributes:x}}function sx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==xi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Wn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function ox(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,v=x*4,_=m.clippingState||null;l.value=_,_=h(g,d,v,p);for(let A=0;A!==v;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,_=p;v!==y;++v,_+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function ax(i){let e=new WeakMap;function t(o,a){return a===Ic?o.mapping=ar:a===Pc&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ic||a===Pc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ch(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var mr=class extends Aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tr=4,cf=[.125,.215,.35,.446,.526,.582],ps=20,hc=new mr,hf=new le,uc=null,dc=0,fc=0,pc=!1,us=(1+Math.sqrt(5))/2,Ks=1/us,uf=[new E(-us,Ks,0),new E(us,Ks,0),new E(-Ks,0,us),new E(Ks,0,us),new E(0,us,-Ks),new E(0,us,Ks),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,dc,fc),this._renderer.xr.enabled=pc,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:fo,format:Rn,colorSpace:on,depthBuffer:!1},s=df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lx(r)),this._blurMaterial=cx(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,n,s){let a=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hf),h.toneMapping=Wi,h.autoClear=!1;let p=new Ht({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new xt(new vs,p),y=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,y=!0):(p.color.copy(hf),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;aa(s,x*v,m>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ar||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uf[(s-r-1)%uf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ps-1),y=r/g,f=isFinite(r)?1+Math.floor(h*y):ps;f>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ps}`);let m=[],x=0;for(let R=0;R<ps;++R){let I=R/y,w=Math.exp(-I*I/2);m.push(w),R===0?x+=w:R<f&&(x+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[s],A=3*_*(s>v-tr?s-v+tr:0),T=4*(this._cubeSize-_);aa(t,A,T,3*_,2*_),l.setRenderTarget(t),l.render(u,hc)}};function lx(i){let e=[],t=[],n=[],s=i,r=i-tr+1+cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-tr?l=cf[o-i+tr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,f=2,m=1,x=new Float32Array(y*g*p),v=new Float32Array(f*g*p),_=new Float32Array(m*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,I=T>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];x.set(w,y*g*T),v.set(d,f*g*T);let M=[T,T,T,T,T,T];_.set(M,m*g*T)}let A=new Qe;A.setAttribute("position",new Ce(x,y)),A.setAttribute("uv",new Ce(v,f)),A.setAttribute("faceIndex",new Ce(_,m)),e.push(A),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function df(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cx(i,e,t){let n=new Float32Array(ps),s=new E(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ff(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function pf(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function hx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ic||l===Pc,h=l===ar||l===lr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ux(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let f=0,m=y.length;f<m;f++)e.remove(y[f])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let f=0,m=y.length;f<m;f++)e.update(y[f],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let v=0,_=x.length;v<_;v+=3){let A=x[v+0],T=x[v+1],R=x[v+2];d.push(A,T,T,R,R,A)}}else if(g!==void 0){let x=g.array;y=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let A=v+0,T=v+1,R=v+2;d.push(A,T,T,R,R,A)}}else return;let f=new(mp(d)?Ta:Sa)(d,1);f.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function fx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];t.update(f,n,1)}function u(d,p,g,y){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],y[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let m=0;for(let x=0;x<g;x++)m+=p[x]*y[x];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function px(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*u),R=new Ea(T,_,A,u);R.type=Wn,R.needsUpdate=!0;let I=v*4;for(let M=0;M<u;M++){let P=f[M],k=m[M],F=x[M],W=_*A*4*M;for(let X=0;X<P.count;X++){let B=X*I;p===!0&&(s.fromBufferAttribute(P,X),T[W+B+0]=s.x,T[W+B+1]=s.y,T[W+B+2]=s.z,T[W+B+3]=0),g===!0&&(s.fromBufferAttribute(k,X),T[W+B+4]=s.x,T[W+B+5]=s.y,T[W+B+6]=s.z,T[W+B+7]=0),y===!0&&(s.fromBufferAttribute(F,X),T[W+B+8]=s.x,T[W+B+9]=s.y,T[W+B+10]=s.z,T[W+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Ve(_,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ca=class extends Wt{constructor(e,t,n,s,r,o,a,l,c,h=ir){if(h!==ir&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=ys),n===void 0&&h===hr&&(n=cr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vp=new Wt,mf=new Ca(1,1),xp=new Ea,Mp=new ah,wp=new Ra,gf=[],yf=[],_f=new Float32Array(16),vf=new Float32Array(9),xf=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),zt(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),zt(t,n)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),zt(t,n)}}function Ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mf.compareFunction=fp,r=mf):r=vp,t.setTexture2D(e||r,s)}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mp,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wp,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xp,s)}function Ox(i){switch(i){case 5126:return yx;case 35664:return _x;case 35665:return vx;case 35666:return xx;case 35674:return Mx;case 35675:return wx;case 35676:return bx;case 5124:case 35670:return Ex;case 35667:case 35671:return Sx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Nx}}function kx(i,e){i.uniform1fv(this.addr,e)}function Fx(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Bx(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hx(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vx(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zx(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gx(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wx(i,e){i.uniform1iv(this.addr,e)}function Xx(i,e){i.uniform2iv(this.addr,e)}function Yx(i,e){i.uniform3iv(this.addr,e)}function qx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function Zx(i,e){i.uniform2uiv(this.addr,e)}function Kx(i,e){i.uniform3uiv(this.addr,e)}function Jx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vp,r[o])}function Qx(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mp,r[o])}function eM(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wp,r[o])}function tM(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xp,r[o])}function nM(i){switch(i){case 5126:return kx;case 35664:return Fx;case 35665:return Bx;case 35666:return Hx;case 35674:return Vx;case 35675:return zx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return qx;case 5125:return jx;case 36294:return Zx;case 36295:return Kx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return tM}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nM(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mf(i,e){i.seq.push(e),i.map[e.id]=e}function iM(i,e,t){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),o=mc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(t,c===void 0?new hh(a,i,e):new uh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new dh(a),Mf(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);iM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sM=37297,rM=0;function oM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bf=new Le;function aM(i){rt._getMatrix(bf,rt.workingColorSpace,i);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Qa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+oM(i.getShaderSource(e),o)}else return s}function lM(i,e){let t=aM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cM(i,e){let t;switch(e){case v0:t="Linear";break;case x0:t="Reinhard";break;case M0:t="Cineon";break;case w0:t="ACESFilmic";break;case E0:t="AgX";break;case Nh:t="Neutral";break;case b0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new E;function hM(){rt.getLuminanceCoefficients(la);let i=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function dM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zr(i){return i!==""}function Sf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pM=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(pM,gM)}var mM=new Map;function gM(i,e){let t=Ze[e];if(t===void 0){let n=mM.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fh(t)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(yM,_M)}function _M(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function xM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function MM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function wM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tp:e="ENVMAP_BLENDING_MULTIPLY";break;case y0:e="ENVMAP_BLENDING_MIX";break;case _0:e="ENVMAP_BLENDING_ADD";break}return e}function bM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function EM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vM(t),c=xM(t),h=MM(t),u=wM(t),d=bM(t),p=uM(t),g=dM(r),y=s.createProgram(),f,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(f=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Wi?cM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,lM("linearToOutputTexel",t.outputColorSpace),hM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),o=fh(o),o=Sf(o,t),o=Tf(o,t),a=fh(a),a=Sf(a,t),a=Tf(a,t),o=Af(o),a=Af(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+f+o,_=x+m+a,A=wf(s,s.VERTEX_SHADER,v),T=wf(s,s.FRAGMENT_SHADER,_);s.attachShader(y,A),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(P){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(A).trim(),W=s.getShaderInfoLog(T).trim(),X=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,T);else{let j=Ef(s,A,"vertex"),V=Ef(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+j+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||W==="")&&(B=!1);B&&(P.diagnostics={runnable:X,programLog:k,vertexShader:{log:F,prefix:f},fragmentShader:{log:W,prefix:m}})}s.deleteShader(A),s.deleteShader(T),I=new rr(s,y),w=fM(s,y)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,sM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=T,this}var SM=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=SM++,this.code=e,this.usedTimes=0}};function TM(i,e,t,n,s,r,o){let a=new no,l=new ph,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,M,P,k,F){let W=k.fog,X=F.geometry,B=w.isMeshStandardMaterial?k.environment:null,j=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),V=j&&j.mapping===Ka?j.image.height:null,ee=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,me=ne!==void 0?ne.length:0,Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let qe,q,ie,ye;if(ee){let ut=Qn[ee];qe=ut.vertexShader,q=ut.fragmentShader}else qe=w.vertexShader,q=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),ye=l.getFragmentShaderID(w);let he=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,$e=F.isBatchedMesh===!0,Mt=!!w.map,it=!!w.matcap,Tt=!!j,O=!!w.aoMap,an=!!w.lightMap,et=!!w.bumpMap,tt=!!w.normalMap,De=!!w.displacementMap,yt=!!w.emissiveMap,Pe=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,H=w.clearcoat>0,K=w.dispersion>0,Q=w.iridescence>0,Z=w.sheen>0,be=w.transmission>0,pe=b&&!!w.anisotropyMap,_e=H&&!!w.clearcoatMap,Ke=H&&!!w.clearcoatNormalMap,se=H&&!!w.clearcoatRoughnessMap,ve=Q&&!!w.iridescenceMap,Oe=Q&&!!w.iridescenceThicknessMap,He=Z&&!!w.sheenColorMap,xe=Z&&!!w.sheenRoughnessMap,st=!!w.specularMap,je=!!w.specularColorMap,pt=!!w.specularIntensityMap,D=be&&!!w.transmissionMap,ue=be&&!!w.thicknessMap,Y=!!w.gradientMap,J=!!w.alphaMap,de=w.alphaTest>0,ce=!!w.alphaHash,We=!!w.extensions,At=Wi;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(At=i.toneMapping);let Ot={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:qe,fragmentShader:q,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:ye,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:$e,batchingColor:$e&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:on,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:it,envMap:Tt,envMapMode:Tt&&j.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:an,bumpMap:et,normalMap:tt,displacementMap:d&&De,emissiveMap:yt,normalMapObjectSpace:tt&&w.normalMapType===I0,normalMapTangentSpace:tt&&w.normalMapType===$a,metalnessMap:Pe,roughnessMap:C,anisotropy:b,anisotropyMap:pe,clearcoat:H,clearcoatMap:_e,clearcoatNormalMap:Ke,clearcoatRoughnessMap:se,dispersion:K,iridescence:Q,iridescenceMap:ve,iridescenceThicknessMap:Oe,sheen:Z,sheenColorMap:He,sheenRoughnessMap:xe,specularMap:st,specularColorMap:je,specularIntensityMap:pt,transmission:be,transmissionMap:D,thicknessMap:ue,gradientMap:Y,opaque:w.transparent===!1&&w.blending===nr&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:ce,combine:w.combine,mapUv:Mt&&y(w.map.channel),aoMapUv:O&&y(w.aoMap.channel),lightMapUv:an&&y(w.lightMap.channel),bumpMapUv:et&&y(w.bumpMap.channel),normalMapUv:tt&&y(w.normalMap.channel),displacementMapUv:De&&y(w.displacementMap.channel),emissiveMapUv:yt&&y(w.emissiveMap.channel),metalnessMapUv:Pe&&y(w.metalnessMap.channel),roughnessMapUv:C&&y(w.roughnessMap.channel),anisotropyMapUv:pe&&y(w.anisotropyMap.channel),clearcoatMapUv:_e&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:He&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&y(w.sheenRoughnessMap.channel),specularMapUv:st&&y(w.specularMap.channel),specularColorMapUv:je&&y(w.specularColorMap.channel),specularIntensityMapUv:pt&&y(w.specularIntensityMap.channel),transmissionMapUv:D&&y(w.transmissionMap.channel),thicknessMapUv:ue&&y(w.thicknessMap.channel),alphaMapUv:J&&y(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(tt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Mt||J),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ne,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&rt.getTransfer(w.map.colorSpace)===_t,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&rt.getTransfer(w.emissiveMap.colorSpace)===_t,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===tn,flipSided:w.side===Bt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:We&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&w.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=g[w.type],P;if(M){let k=Qn[M];P=jh.clone(k.uniforms)}else P=w.uniforms;return P}function A(w,M){let P;for(let k=0,F=h.length;k<F;k++){let W=h[k];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new EM(i,M,w,r),h.push(P)),P}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function I(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:I}}function AM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function RM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,y,f){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:f},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=f),e++,m}function a(u,d,p,g,y,f){let m=o(u,d,p,g,y,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,y,f){let m=o(u,d,p,g,y,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||RM),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function CM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function IM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new le};break;case"SpotLight":t={position:new E,direction:new E,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new E,halfWidth:new E,halfHeight:new E};break}return i[e.id]=t,t}}}function PM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var LM=0;function DM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function UM(i){let e=new IM,t=PM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);let s=new E,r=new we,o=new we;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,y=0,f=0,m=0,x=0,v=0,_=0,A=0,T=0,R=0;c.sort(DM);for(let w=0,M=c.length;w<M;w++){let P=c[w],k=P.color,F=P.intensity,W=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],F);R++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,V=t.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=P.shadow.matrix,x++}n.directional[p]=B,p++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(k).multiplyScalar(F),B.distance=W,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[y]=B;let j=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,j.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[y]=j.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=X,_++}y++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(k).multiplyScalar(F),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=B,f++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let j=P.shadow,V=t.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(F),B.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[m]=B,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==f||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=f,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=R,n.version=LM++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0,f=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let v=c[m];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),u++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),y++}}}return{setup:a,setupView:l,state:n}}function Pf(i){let e=new UM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function NM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pf(i),e.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gh=class extends sn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yh=class extends sn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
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
}`;function FM(i,e,t){let n=new io,s=new Ve,r=new Ve,o=new ot,a=new gh({depthPacking:C0}),l=new yh,c={},h=t.maxTextureSize,u={[ei]:Bt,[Bt]:ei,[tn]:tn},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:OM,fragmentShader:kM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let m=this.type;this.render=function(T,R,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Gi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==gi&&this.type===gi,W=m===gi&&this.type!==gi;for(let X=0,B=T.length;X<B;X++){let j=T[X],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();if(s.multiply(ee),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y)),V.map===null||F===!0||W===!0){let me=this.type!==gi?{minFilter:nn,magFilter:nn}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(s.x,s.y,me),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ne=V.getViewportCount();for(let me=0;me<ne;me++){let Be=V.getViewport(me);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),k.viewport(o),V.updateMatrices(j,me),n=V.getFrustum(),_(R,I,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===gi&&x(V,I),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(w,M,P)};function x(T,R){let I=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,p,y,null)}function v(T,R,I,w){let M=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=M.uuid,F=R.uuid,W=c[k];W===void 0&&(W={},c[k]=W);let X=W[F];X===void 0&&(X=M.clone(),W[F]=X,R.addEventListener("dispose",A)),M=X}if(M.visible=R.visible,M.wireframe=R.wireframe,w===gi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=I}return M}function _(T,R,I,w,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===gi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let F=e.update(T),W=T.material;if(Array.isArray(W)){let X=F.groups;for(let B=0,j=X.length;B<j;B++){let V=X[B],ee=W[V.materialIndex];if(ee&&ee.visible){let ne=v(T,ee,w,M);T.onBeforeShadow(i,T,R,I,F,ne,V),i.renderBufferDirect(I,null,F,ne,T,V),T.onAfterShadow(i,T,R,I,F,ne,V)}}}else if(W.visible){let X=v(T,W,w,M);T.onBeforeShadow(i,T,R,I,F,X,null),i.renderBufferDirect(I,null,F,X,T,null),T.onAfterShadow(i,T,R,I,F,X,null)}}let k=T.children;for(let F=0,W=k.length;F<W;F++)_(k[F],R,I,w,M)}function A(T){T.target.removeEventListener("dispose",A);for(let I in c){let w=c[I],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var BM={[bc]:Ec,[Sc]:Rc,[Tc]:Cc,[or]:Ac,[Ec]:bc,[Rc]:Sc,[Cc]:Tc,[Ac]:or};function HM(i,e){function t(){let D=!1,ue=new ot,Y=null,J=new ot(0,0,0,0);return{setMask:function(de){Y!==de&&!D&&(i.colorMask(de,de,de,de),Y=de)},setLocked:function(de){D=de},setClear:function(de,ce,We,At,Ot){Ot===!0&&(de*=At,ce*=At,We*=At),ue.set(de,ce,We,At),J.equals(ue)===!1&&(i.clearColor(de,ce,We,At),J.copy(ue))},reset:function(){D=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,Y=null,J=null,de=null;return{setReversed:function(ce){if(ue!==ce){let We=e.get("EXT_clip_control");ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let At=de;de=null,this.setClear(At)}ue=ce},getReversed:function(){return ue},setTest:function(ce){ce?he(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ce){Y!==ce&&!D&&(i.depthMask(ce),Y=ce)},setFunc:function(ce){if(ue&&(ce=BM[ce]),J!==ce){switch(ce){case bc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ce}},setLocked:function(ce){D=ce},setClear:function(ce){de!==ce&&(ue&&(ce=1-ce),i.clearDepth(ce),de=ce)},reset:function(){D=!1,Y=null,J=null,de=null,ue=!1}}}function s(){let D=!1,ue=null,Y=null,J=null,de=null,ce=null,We=null,At=null,Ot=null;return{setTest:function(ut){D||(ut?he(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ut){ue!==ut&&!D&&(i.stencilMask(ut),ue=ut)},setFunc:function(ut,gn,kn){(Y!==ut||J!==gn||de!==kn)&&(i.stencilFunc(ut,gn,kn),Y=ut,J=gn,de=kn)},setOp:function(ut,gn,kn){(ce!==ut||We!==gn||At!==kn)&&(i.stencilOp(ut,gn,kn),ce=ut,We=gn,At=kn)},setLocked:function(ut){D=ut},setClear:function(ut){Ot!==ut&&(i.clearStencil(ut),Ot=ut)},reset:function(){D=!1,ue=null,Y=null,J=null,de=null,ce=null,We=null,At=null,Ot=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,y=!1,f=null,m=null,x=null,v=null,_=null,A=null,T=null,R=new le(0,0,0),I=0,w=!1,M=null,P=null,k=null,F=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=j>=2);let ee=null,ne={},me=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),qe=new ot().fromArray(me),q=new ot().fromArray(Be);function ie(D,ue,Y,J){let de=new Uint8Array(4),ce=i.createTexture();i.bindTexture(D,ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Y;We++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ue+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ce}let ye={};ye[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(or),et(!1),tt(Ud),he(i.CULL_FACE),O(Gi);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ne(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ze(D,ue){return u[D]!==ue?(i.bindFramebuffer(D,ue),u[D]=ue,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function $e(D,ue){let Y=p,J=!1;if(D){Y=d.get(ue),Y===void 0&&(Y=[],d.set(ue,Y));let de=D.textures;if(Y.length!==de.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,We=de.length;ce<We;ce++)Y[ce]=i.COLOR_ATTACHMENT0+ce;Y.length=de.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function Mt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let it={[ds]:i.FUNC_ADD,[e0]:i.FUNC_SUBTRACT,[t0]:i.FUNC_REVERSE_SUBTRACT};it[n0]=i.MIN,it[i0]=i.MAX;let Tt={[s0]:i.ZERO,[r0]:i.ONE,[o0]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[d0]:i.SRC_ALPHA_SATURATE,[h0]:i.DST_COLOR,[l0]:i.DST_ALPHA,[a0]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[u0]:i.ONE_MINUS_DST_COLOR,[c0]:i.ONE_MINUS_DST_ALPHA,[f0]:i.CONSTANT_COLOR,[p0]:i.ONE_MINUS_CONSTANT_COLOR,[m0]:i.CONSTANT_ALPHA,[g0]:i.ONE_MINUS_CONSTANT_ALPHA};function O(D,ue,Y,J,de,ce,We,At,Ot,ut){if(D===Gi){y===!0&&(Ne(i.BLEND),y=!1);return}if(y===!1&&(he(i.BLEND),y=!0),D!==Qg){if(D!==f||ut!==w){if((m!==ds||_!==ds)&&(i.blendEquation(i.FUNC_ADD),m=ds,_=ds),ut)switch(D){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nd:i.blendFunc(i.ONE,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,v=null,A=null,T=null,R.set(0,0,0),I=0,f=D,w=ut}return}de=de||ue,ce=ce||Y,We=We||J,(ue!==m||de!==_)&&(i.blendEquationSeparate(it[ue],it[de]),m=ue,_=de),(Y!==x||J!==v||ce!==A||We!==T)&&(i.blendFuncSeparate(Tt[Y],Tt[J],Tt[ce],Tt[We]),x=Y,v=J,A=ce,T=We),(At.equals(R)===!1||Ot!==I)&&(i.blendColor(At.r,At.g,At.b,Ot),R.copy(At),I=Ot),f=D,w=!1}function an(D,ue){D.side===tn?Ne(i.CULL_FACE):he(i.CULL_FACE);let Y=D.side===Bt;ue&&(Y=!Y),et(Y),D.blending===nr&&D.transparent===!1?O(Gi):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function tt(D){D!==Jg?(he(i.CULL_FACE),D!==P&&(D===Ud?i.cullFace(i.BACK):D===$g?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),P=D}function De(D){D!==k&&(B&&i.lineWidth(D),k=D)}function yt(D,ue,Y){D?(he(i.POLYGON_OFFSET_FILL),(F!==ue||W!==Y)&&(i.polygonOffset(ue,Y),F=ue,W=Y)):Ne(i.POLYGON_OFFSET_FILL)}function Pe(D){D?he(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function C(D){D===void 0&&(D=i.TEXTURE0+X-1),ee!==D&&(i.activeTexture(D),ee=D)}function b(D,ue,Y){Y===void 0&&(ee===null?Y=i.TEXTURE0+X-1:Y=ee);let J=ne[Y];J===void 0&&(J={type:void 0,texture:void 0},ne[Y]=J),(J.type!==D||J.texture!==ue)&&(ee!==Y&&(i.activeTexture(Y),ee=Y),i.bindTexture(D,ue||ye[D]),J.type=D,J.texture=ue)}function H(){let D=ne[ee];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(D){qe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),qe.copy(D))}function xe(D){q.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function st(D,ue){let Y=c.get(ue);Y===void 0&&(Y=new WeakMap,c.set(ue,Y));let J=Y.get(D);J===void 0&&(J=i.getUniformBlockIndex(ue,D.name),Y.set(D,J))}function je(D,ue){let J=c.get(ue).get(D);l.get(ue)!==J&&(i.uniformBlockBinding(ue,J,D.__bindingPointIndex),l.set(ue,J))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,ne={},u={},d=new WeakMap,p=[],g=null,y=!1,f=null,m=null,x=null,v=null,_=null,A=null,T=null,R=new le(0,0,0),I=0,w=!1,M=null,P=null,k=null,F=null,W=null,qe.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Ne,bindFramebuffer:ze,drawBuffers:$e,useProgram:Mt,setBlending:O,setMaterial:an,setFlipSided:et,setCullFace:tt,setLineWidth:De,setPolygonOffset:yt,setScissorTest:Pe,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ve,texImage3D:Oe,updateUBOMapping:st,uniformBlockBinding:je,texStorage2D:Ke,texStorage3D:se,texSubImage2D:Z,texSubImage3D:be,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:He,viewport:xe,reset:pt}}function Lf(i,e,t,n){let s=VM(n);switch(t){case op:return i*e;case lp:return i*e;case cp:return i*e*2;case Hh:return i*e/s.components*s.byteLength;case Vh:return i*e/s.components*s.byteLength;case hp:return i*e*2/s.components*s.byteLength;case zh:return i*e*2/s.components*s.byteLength;case ap:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case Gh:return i*e*4/s.components*s.byteLength;case ga:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Nc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Uc:return Math.max(i,8)*Math.max(e,8)/2;case Oc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xa:case Qc:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case up:case th:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function VM(i){switch(i){case xi:case ip:return{byteLength:1,components:1};case eo:case sp:case fo:return{byteLength:2,components:1};case Fh:case Bh:return{byteLength:2,components:4};case ys:case kh:case Wn:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):to("canvas")}function y(C,b,H){let K=1,Q=Pe(C);if((Q.width>H||Q.height>H)&&(K=H/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(K*Q.width),be=Math.floor(K*Q.height);u===void 0&&(u=g(Z,be));let pe=b?g(Z,be):u;return pe.width=Z,pe.height=be,pe.getContext("2d").drawImage(C,0,0,Z,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+be+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function f(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,H,K,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){let be=Q?Qa:rt.getTransfer(K);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=be===_t?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,b){let H;return C?b===null||b===ys||b===cr?H=i.DEPTH24_STENCIL8:b===Wn?H=i.DEPTH32F_STENCIL8:b===eo&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ys||b===cr?H=i.DEPTH_COMPONENT24:b===Wn?H=i.DEPTH_COMPONENT32F:b===eo&&(H=i.DEPTH_COMPONENT16),H}function A(C,b){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==nn&&C.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&h.delete(b)}function R(C){let b=C.target;b.removeEventListener("dispose",R),M(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let H=C.source,K=d.get(H);if(K){let Q=K[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(C),Object.keys(K).length===0&&d.delete(H)}n.remove(C)}function w(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let H=C.source,K=d.get(H);delete K[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Q=0;Q<b.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=C.textures;for(let K=0,Q=H.length;K<Q;K++){let Z=n.get(H[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(C)}let P=0;function k(){P=0}function F(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function W(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function X(C,b){let H=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,C,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function B(C,b){let H=n.get(C);if(C.version>0&&H.__version!==C.version){q(H,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function j(C,b){let H=n.get(C);if(C.version>0&&H.__version!==C.version){q(H,C,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function V(C,b){let H=n.get(C);if(C.version>0&&H.__version!==C.version){ie(H,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let ee={[ms]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},ne={[nn]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},me={[P0]:i.NEVER,[k0]:i.ALWAYS,[L0]:i.LESS,[fp]:i.LEQUAL,[D0]:i.EQUAL,[O0]:i.GEQUAL,[U0]:i.GREATER,[N0]:i.NOTEQUAL};function Be(C,b){if(b.type===Wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===pn||b.magFilter===Kr||b.magFilter===$s||b.magFilter===An||b.minFilter===pn||b.minFilter===Kr||b.minFilter===$s||b.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ne[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==$s&&b.minFilter!==An||b.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function qe(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let K=b.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let Z=W(b);if(Z!==C.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[Z].usedTimes++;let be=Q[C.__cacheKey];be!==void 0&&(Q[C.__cacheKey].usedTimes--,be.usedTimes===0&&w(b)),C.__cacheKey=Z,C.__webglTexture=Q[Z].texture}return H}function q(C,b,H){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let Q=qe(C,b),Z=b.source;t.bindTexture(K,C.__webglTexture,i.TEXTURE0+H);let be=n.get(Z);if(Z.version!==be.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let pe=rt.getPrimaries(rt.workingColorSpace),_e=b.colorSpace===Vi?null:rt.getPrimaries(b.colorSpace),Ke=b.colorSpace===Vi||pe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let se=y(b.image,!1,s.maxTextureSize);se=yt(b,se);let ve=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type),He=v(b.internalFormat,ve,Oe,b.colorSpace,b.isVideoTexture);Be(K,b);let xe,st=b.mipmaps,je=b.isVideoTexture!==!0,pt=be.__version===void 0||Q===!0,D=Z.dataReady,ue=A(b,se);if(b.isDepthTexture)He=_(b.format===hr,b.type),pt&&(je?t.texStorage2D(i.TEXTURE_2D,1,He,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,He,se.width,se.height,0,ve,Oe,null));else if(b.isDataTexture)if(st.length>0){je&&pt&&t.texStorage2D(i.TEXTURE_2D,ue,He,st[0].width,st[0].height);for(let Y=0,J=st.length;Y<J;Y++)xe=st[Y],je?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,ve,Oe,xe.data):t.texImage2D(i.TEXTURE_2D,Y,He,xe.width,xe.height,0,ve,Oe,xe.data);b.generateMipmaps=!1}else je?(pt&&t.texStorage2D(i.TEXTURE_2D,ue,He,se.width,se.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,ve,Oe,se.data)):t.texImage2D(i.TEXTURE_2D,0,He,se.width,se.height,0,ve,Oe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){je&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,He,st[0].width,st[0].height,se.depth);for(let Y=0,J=st.length;Y<J;Y++)if(xe=st[Y],b.format!==Rn)if(ve!==null)if(je){if(D)if(b.layerUpdates.size>0){let de=Lf(xe.width,xe.height,b.format,b.type);for(let ce of b.layerUpdates){let We=xe.data.subarray(ce*de/xe.data.BYTES_PER_ELEMENT,(ce+1)*de/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ce,xe.width,xe.height,1,ve,We)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,se.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,He,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,se.depth,ve,Oe,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,He,xe.width,xe.height,se.depth,0,ve,Oe,xe.data)}else{je&&pt&&t.texStorage2D(i.TEXTURE_2D,ue,He,st[0].width,st[0].height);for(let Y=0,J=st.length;Y<J;Y++)xe=st[Y],b.format!==Rn?ve!==null?je?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,He,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,ve,Oe,xe.data):t.texImage2D(i.TEXTURE_2D,Y,He,xe.width,xe.height,0,ve,Oe,xe.data)}else if(b.isDataArrayTexture)if(je){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,He,se.width,se.height,se.depth),D)if(b.layerUpdates.size>0){let Y=Lf(se.width,se.height,b.format,b.type);for(let J of b.layerUpdates){let de=se.data.subarray(J*Y/se.data.BYTES_PER_ELEMENT,(J+1)*Y/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,ve,Oe,de)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,se.width,se.height,se.depth,0,ve,Oe,se.data);else if(b.isData3DTexture)je?(pt&&t.texStorage3D(i.TEXTURE_3D,ue,He,se.width,se.height,se.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,He,se.width,se.height,se.depth,0,ve,Oe,se.data);else if(b.isFramebufferTexture){if(pt)if(je)t.texStorage2D(i.TEXTURE_2D,ue,He,se.width,se.height);else{let Y=se.width,J=se.height;for(let de=0;de<ue;de++)t.texImage2D(i.TEXTURE_2D,de,He,Y,J,0,ve,Oe,null),Y>>=1,J>>=1}}else if(st.length>0){if(je&&pt){let Y=Pe(st[0]);t.texStorage2D(i.TEXTURE_2D,ue,He,Y.width,Y.height)}for(let Y=0,J=st.length;Y<J;Y++)xe=st[Y],je?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ve,Oe,xe):t.texImage2D(i.TEXTURE_2D,Y,He,ve,Oe,xe);b.generateMipmaps=!1}else if(je){if(pt){let Y=Pe(se);t.texStorage2D(i.TEXTURE_2D,ue,He,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,He,ve,Oe,se);f(b)&&m(K),be.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ie(C,b,H){if(b.image.length!==6)return;let K=qe(C,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let Z=n.get(Q);if(Q.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let be=rt.getPrimaries(rt.workingColorSpace),pe=b.colorSpace===Vi?null:rt.getPrimaries(b.colorSpace),_e=b.colorSpace===Vi||be===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Ke&&!se?ve[J]=y(b.image[J],!0,s.maxCubemapSize):ve[J]=se?b.image[J].image:b.image[J],ve[J]=yt(b,ve[J]);let Oe=ve[0],He=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),st=v(b.internalFormat,He,xe,b.colorSpace),je=b.isVideoTexture!==!0,pt=Z.__version===void 0||K===!0,D=Q.dataReady,ue=A(b,Oe);Be(i.TEXTURE_CUBE_MAP,b);let Y;if(Ke){je&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,st,Oe.width,Oe.height);for(let J=0;J<6;J++){Y=ve[J].mipmaps;for(let de=0;de<Y.length;de++){let ce=Y[de];b.format!==Rn?He!==null?je?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,ce.width,ce.height,He,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,st,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,ce.width,ce.height,He,xe,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,st,ce.width,ce.height,0,He,xe,ce.data)}}}else{if(Y=b.mipmaps,je&&pt){Y.length>0&&ue++;let J=Pe(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,st,J.width,J.height)}for(let J=0;J<6;J++)if(se){je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,He,xe,ve[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,st,ve[J].width,ve[J].height,0,He,xe,ve[J].data);for(let de=0;de<Y.length;de++){let We=Y[de].image[J].image;je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,We.width,We.height,He,xe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,st,We.width,We.height,0,He,xe,We.data)}}else{je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,He,xe,ve[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,st,He,xe,ve[J]);for(let de=0;de<Y.length;de++){let ce=Y[de];je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,He,xe,ce.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,st,He,xe,ce.image[J])}}}f(b)&&m(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,H,K,Q,Z){let be=r.convert(H.format,H.colorSpace),pe=r.convert(H.type),_e=v(H.internalFormat,be,pe,H.colorSpace),Ke=n.get(b),se=n.get(H);if(se.__renderTarget=b,!Ke.__hasExternalTextures){let ve=Math.max(1,b.width>>Z),Oe=Math.max(1,b.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,_e,ve,Oe,b.depth,0,be,pe,null):t.texImage2D(Q,Z,_e,ve,Oe,0,be,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,se.__webglTexture,0,et(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,se.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let K=b.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=_(b.stencilBuffer,Q),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=et(b);tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Z,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{let K=b.textures;for(let Q=0;Q<K.length;Q++){let Z=K[Q],be=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),_e=v(Z.internalFormat,be,pe,Z.colorSpace),Ke=et(b);H&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,_e,b.width,b.height):tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let Q=K.__webglTexture,Z=et(b);if(b.depthTexture.format===ir)tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===hr)tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ze(C){let b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ne(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),he(b.__webglDepthbuffer[K],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),he(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,b,H){let K=n.get(C);b!==void 0&&ye(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ze(C)}function Mt(C){let b=C.texture,H=n.get(C),K=n.get(b);C.addEventListener("dispose",R);let Q=C.textures,Z=C.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[pe]=[];for(let _e=0;_e<b.mipmaps.length;_e++)H.__webglFramebuffer[pe][_e]=i.createFramebuffer()}else H.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)H.__webglFramebuffer[pe]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(be)for(let pe=0,_e=Q.length;pe<_e;pe++){let Ke=n.get(Q[pe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&tt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){let _e=Q[pe];H.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);let Ke=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),ve=v(_e.internalFormat,Ke,se,_e.colorSpace,C.isXRRenderTarget===!0),Oe=et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,H.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),he(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Be(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ye(H.__webglFramebuffer[pe][_e],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else ye(H.__webglFramebuffer[pe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);f(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let pe=0,_e=Q.length;pe<_e;pe++){let Ke=Q[pe],se=n.get(Ke);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Be(i.TEXTURE_2D,Ke),ye(H.__webglFramebuffer,C,Ke,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),f(Ke)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),Be(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ye(H.__webglFramebuffer[_e],C,b,i.COLOR_ATTACHMENT0,pe,_e);else ye(H.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,pe,0);f(b)&&m(pe),t.unbindTexture()}C.depthBuffer&&ze(C)}function it(C){let b=C.textures;for(let H=0,K=b.length;H<K;H++){let Q=b[H];if(f(Q)){let Z=x(C),be=n.get(Q).__webglTexture;t.bindTexture(Z,be),m(Z),t.unbindTexture()}}}let Tt=[],O=[];function an(C){if(C.samples>0){if(tt(C)===!1){let b=C.textures,H=C.width,K=C.height,Q=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),pe=b.length>1;if(pe)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let Ke=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,Q,i.NEAREST),l===!0&&(Tt.length=0,O.length=0,Tt.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Tt.push(Z),O.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let Ke=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function tt(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function yt(C,b){let H=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==on&&H!==Vi&&(rt.getTransfer(H)===_t?(K!==Rn||Q!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=$e,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=tt}function GM(i,e){function t(n,s=Vi){let r,o=rt.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ip)return i.BYTE;if(n===sp)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===kh)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===fo)return i.HALF_FLOAT;if(n===op)return i.ALPHA;if(n===ap)return i.RGB;if(n===Rn)return i.RGBA;if(n===lp)return i.LUMINANCE;if(n===cp)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Hh)return i.RED;if(n===Vh)return i.RED_INTEGER;if(n===hp)return i.RG;if(n===zh)return i.RG_INTEGER;if(n===Gh)return i.RGBA_INTEGER;if(n===ga||n===ya||n===_a||n===va)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===kc||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oc||n===kc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===Hc||n===Vc||n===zc||n===Gc||n===Wc||n===Xc||n===Yc||n===qc||n===jc||n===Zc||n===Kc||n===Jc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===Qc||n===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===up||n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _h=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},WM={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:XM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,y=new vh,f=t.getContextAttributes(),m=null,x=null,v=[],_=[],A=new Ve,T=null,R=new Ft;R.viewport=new ot;let I=new Ft;I.viewport=new ot;let w=[R,I],M=new _h,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=v[q];return ie===void 0&&(ie=new Qr,v[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=v[q];return ie===void 0&&(ie=new Qr,v[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=v[q];return ie===void 0&&(ie=new Qr,v[q]=ie),ie.getHandSpace()};function F(q){let ie=_.indexOf(q.inputSource);if(ie===-1)return;let ye=v[ie];ye!==void 0&&(ye.update(q.inputSource,q.frame,c||o),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",X);for(let q=0;q<v.length;q++){let ie=_[q];ie!==null&&(_[q]=null,v[q].disconnect(ie))}P=null,k=null,y.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,x=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",W),s.addEventListener("inputsourceschange",X),f.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Yn(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ie=null,ye=null,he=null;f.depth&&(he=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?hr:ir,ye=f.stencil?cr:ys);let Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Yn(d.textureWidth,d.textureHeight,{format:Rn,type:xi,depthTexture:new Ca(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(q){for(let ie=0;ie<q.removed.length;ie++){let ye=q.removed[ie],he=_.indexOf(ye);he>=0&&(_[he]=null,v[he].disconnect(ye))}for(let ie=0;ie<q.added.length;ie++){let ye=q.added[ie],he=_.indexOf(ye);if(he===-1){for(let ze=0;ze<v.length;ze++)if(ze>=_.length){_.push(ye),he=ze;break}else if(_[ze]===null){_[ze]=ye,he=ze;break}if(he===-1)break}let Ne=v[he];Ne&&Ne.connect(ye)}}let B=new E,j=new E;function V(q,ie,ye){B.setFromMatrixPosition(ie.matrixWorld),j.setFromMatrixPosition(ye.matrixWorld);let he=B.distanceTo(j),Ne=ie.projectionMatrix.elements,ze=ye.projectionMatrix.elements,$e=Ne[14]/(Ne[10]-1),Mt=Ne[14]/(Ne[10]+1),it=(Ne[9]+1)/Ne[5],Tt=(Ne[9]-1)/Ne[5],O=(Ne[8]-1)/Ne[0],an=(ze[8]+1)/ze[0],et=$e*O,tt=$e*an,De=he/(-O+an),yt=De*-O;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(yt),q.translateZ(De),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ne[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Pe=$e+De,C=Mt+De,b=et-yt,H=tt+(he-yt),K=it*Mt/C*Pe,Q=Tt*Mt/C*Pe;q.projectionMatrix.makePerspective(b,H,K,Q,Pe,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,ye=q.far;y.texture!==null&&(y.depthNear>0&&(ie=y.depthNear),y.depthFar>0&&(ye=y.depthFar)),M.near=I.near=R.near=ie,M.far=I.far=R.far=ye,(P!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,k=M.far),R.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;let he=q.parent,Ne=M.cameras;ee(M,he);for(let ze=0;ze<Ne.length;ze++)ee(Ne[ze],he);Ne.length===2?V(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),ne(q,M,he)};function ne(q,ie,ye){ye===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let me=null;function Be(q,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){let ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let he=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let ze=0;ze<ye.length;ze++){let $e=ye[ze],Mt=null;if(p!==null)Mt=p.getViewport($e);else{let Tt=u.getViewSubImage(d,$e);Mt=Tt.viewport,ze===0&&(e.setRenderTargetTextures(x,Tt.colorTexture,d.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(x))}let it=w[ze];it===void 0&&(it=new Ft,it.layers.enable(ze),it.viewport=new ot,w[ze]=it),it.matrix.fromArray($e.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray($e.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ze===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(it)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let ze=u.getDepthInformation(ye[0]);ze&&ze.isValid&&ze.texture&&y.init(e,ze,s.renderState)}}for(let ye=0;ye<v.length;ye++){let he=_[ye],Ne=v[ye];he!==null&&Ne!==void 0&&Ne.update(he,ie,c||o)}me&&me(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let qe=new _p;qe.setAnimationLoop(Be),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}},hs=new Zt,qM=new we;function jM(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,yp(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,x,v):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Bt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Bt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,_=x.envMapRotation;v&&(f.envMap.value=v,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),f.envMapRotation.value.setFromMatrix4(qM.makeRotationFromEuler(hs)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=v*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ZM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let _=v.program;n.uniformBlockBinding(x,_)}function c(x,v){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",f));let A=v.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let v=u();x.__bindingPointIndex=v;let _=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],_=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=I.length;w<M;w++){let P=I[w];if(p(P,T,w,A)===!0){let k=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],W=0;for(let X=0;X<F.length;X++){let B=F[X],j=y(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,k+W,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,v,_,A){let T=x.value,R=v+"_"+_;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let I=A[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){let v=x.uniforms,_=0,A=16;for(let R=0,I=v.length;R<I;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,P=w.length;M<P;M++){let k=w[M],F=Array.isArray(k.value)?k.value:[k.value];for(let W=0,X=F.length;W<X;W++){let B=F[W],j=y(B),V=_%A,ee=V%j.boundary,ne=V+ee;_+=ee,ne!==0&&A-ne<j.storage&&(_+=A-ne),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=j.storage}}}let T=_%A;return T>0&&(_+=A-T),x.__size=_,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function f(x){let v=x.target;v.removeEventListener("dispose",f);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ia=class{constructor(e={}){let{canvas:t=ey(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),f=null,m=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=Wi,this.toneMappingExposure=1;let _=this,A=!1,T=0,R=0,I=null,w=-1,M=null,P=new ot,k=new ot,F=null,W=new le(0),X=0,B=t.width,j=t.height,V=1,ee=null,ne=null,me=new ot(0,0,B,j),Be=new ot(0,0,B,j),qe=!1,q=new io,ie=!1,ye=!1,he=new we,Ne=new we,ze=new E,$e=new ot,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Tt(){return I===null?V:1}let O=n;function an(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ni}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){let U="webgl2";if(O=an(U,S),O===null)throw an(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,tt,De,yt,Pe,C,b,H,K,Q,Z,be,pe,_e,Ke,se,ve,Oe,He,xe,st,je,pt,D;function ue(){et=new ux(O),et.init(),je=new GM(O,et),tt=new rx(O,et,e,je),De=new HM(O,et),tt.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),yt=new px(O),Pe=new AM,C=new zM(O,et,De,Pe,tt,je,yt),b=new ax(_),H=new hx(_),K=new My(O),pt=new ix(O,K),Q=new dx(O,K,yt,pt),Z=new gx(O,Q,K,yt),He=new mx(O,tt,C),se=new ox(Pe),be=new TM(_,b,H,et,tt,pt,se),pe=new jM(_,Pe),_e=new CM,Ke=new NM(et),Oe=new nx(_,b,H,De,Z,p,l),ve=new FM(_,Z,tt),D=new ZM(O,yt,tt,De),xe=new sx(O,et,yt),st=new fx(O,et,yt),yt.programs=be.programs,_.capabilities=tt,_.extensions=et,_.properties=Pe,_.renderLists=_e,_.shadowMap=ve,_.state=De,_.info=yt}ue();let Y=new xh(_,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(B,j,!1))},this.getSize=function(S){return S.set(B,j)},this.setSize=function(S,U,z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,j=U,t.width=Math.floor(S*V),t.height=Math.floor(U*V),z===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(B*V,j*V).floor()},this.setDrawingBufferSize=function(S,U,z){B=S,j=U,V=z,t.width=Math.floor(S*z),t.height=Math.floor(U*z),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(me)},this.setViewport=function(S,U,z,G){S.isVector4?me.set(S.x,S.y,S.z,S.w):me.set(S,U,z,G),De.viewport(P.copy(me).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Be)},this.setScissor=function(S,U,z,G){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,U,z,G),De.scissor(k.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(S){De.setScissorTest(qe=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(S=!0,U=!0,z=!0){let G=0;if(S){let N=!1;if(I!==null){let re=I.texture.format;N=re===Gh||re===zh||re===Vh}if(N){let re=I.texture.type,ge=re===xi||re===ys||re===eo||re===cr||re===Fh||re===Bh,Ee=Oe.getClearColor(),Se=Oe.getClearAlpha(),Xe=Ee.r,Je=Ee.g,Te=Ee.b;ge?(g[0]=Xe,g[1]=Je,g[2]=Te,g[3]=Se,O.clearBufferuiv(O.COLOR,0,g)):(y[0]=Xe,y[1]=Je,y[2]=Te,y[3]=Se,O.clearBufferiv(O.COLOR,0,y))}else G|=O.COLOR_BUFFER_BIT}U&&(G|=O.DEPTH_BUFFER_BIT),z&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),_e.dispose(),Ke.dispose(),Pe.dispose(),b.dispose(),H.dispose(),Z.dispose(),pt.dispose(),D.dispose(),be.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Nr),Y.removeEventListener("sessionend",Fo),li.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=yt.autoReset,U=ve.enabled,z=ve.autoUpdate,G=ve.needsUpdate,N=ve.type;ue(),yt.autoReset=S,ve.enabled=U,ve.autoUpdate=z,ve.needsUpdate=G,ve.type=N}function ce(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function We(S){let U=S.target;U.removeEventListener("dispose",We),At(U)}function At(S){Ot(S),Pe.remove(S)}function Ot(S){let U=Pe.get(S).programs;U!==void 0&&(U.forEach(function(z){be.releaseProgram(z)}),S.isShaderMaterial&&be.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,z,G,N,re){U===null&&(U=Mt);let ge=N.isMesh&&N.matrixWorld.determinant()<0,Ee=Vl(S,U,z,G,N);De.setMaterial(G,ge);let Se=z.index,Xe=1;if(G.wireframe===!0){if(Se=Q.getWireframeAttribute(z),Se===void 0)return;Xe=2}let Je=z.drawRange,Te=z.attributes.position,at=Je.start*Xe,wt=(Je.start+Je.count)*Xe;re!==null&&(at=Math.max(at,re.start*Xe),wt=Math.min(wt,(re.start+re.count)*Xe)),Se!==null?(at=Math.max(at,0),wt=Math.min(wt,Se.count)):Te!=null&&(at=Math.max(at,0),wt=Math.min(wt,Te.count));let bt=wt-at;if(bt<0||bt===1/0)return;pt.setup(N,G,Ee,z,Se);let fn,dt=xe;if(Se!==null&&(fn=K.get(Se),dt=st,dt.setIndex(fn)),N.isMesh)G.wireframe===!0?(De.setLineWidth(G.wireframeLinewidth*Tt()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(N.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),De.setLineWidth(Re*Tt()),N.isLineSegments?dt.setMode(O.LINES):N.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else N.isPoints?dt.setMode(O.POINTS):N.isSprite&&dt.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)dt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))dt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Re=N._multiDrawStarts,ci=N._multiDrawCounts,ft=N._multiDrawCount,Fn=Se?K.get(Se).bytesPerElement:1,Os=Pe.get(G).currentProgram.getUniforms();for(let yn=0;yn<ft;yn++)Os.setValue(O,"_gl_DrawID",yn),dt.render(Re[yn]/Fn,ci[yn])}else if(N.isInstancedMesh)dt.renderInstances(at,bt,N.count);else if(z.isInstancedBufferGeometry){let Re=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ci=Math.min(z.instanceCount,Re);dt.renderInstances(at,bt,ci)}else dt.render(at,bt)};function ut(S,U,z){S.transparent===!0&&S.side===tn&&S.forceSinglePass===!1?(S.side=Bt,S.needsUpdate=!0,Ns(S,U,z),S.side=ei,S.needsUpdate=!0,Ns(S,U,z),S.side=tn):Ns(S,U,z)}this.compile=function(S,U,z=null){z===null&&(z=S),m=Ke.get(z),m.init(U),v.push(m),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),S!==z&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let G=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let re=N.material;if(re)if(Array.isArray(re))for(let ge=0;ge<re.length;ge++){let Ee=re[ge];ut(Ee,z,N),G.add(Ee)}else ut(re,z,N),G.add(re)}),v.pop(),m=null,G},this.compileAsync=function(S,U,z=null){let G=this.compile(S,U,z);return new Promise(N=>{function re(){if(G.forEach(function(ge){Pe.get(ge).currentProgram.isReady()&&G.delete(ge)}),G.size===0){N(S);return}setTimeout(re,10)}et.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let gn=null;function kn(S){gn&&gn(S)}function Nr(){li.stop()}function Fo(){li.start()}let li=new _p;li.setAnimationLoop(kn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(S){gn=S,Y.setAnimationLoop(S),S===null?li.stop():li.start()},Y.addEventListener("sessionstart",Nr),Y.addEventListener("sessionend",Fo),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,I),m=Ke.get(S,v.length),m.init(U),v.push(m),Ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ne),ye=this.localClippingEnabled,ie=se.init(this.clippingPlanes,ye),f=_e.get(S,x.length),f.init(),x.push(f),Y.enabled===!0&&Y.isPresenting===!0){let re=_.xr.getDepthSensingMesh();re!==null&&Or(re,U,-1/0,_.sortObjects)}Or(S,U,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(ee,ne),it=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,it&&Oe.addToRenderList(f,S),this.info.render.frame++,ie===!0&&se.beginShadows();let z=m.state.shadowsArray;ve.render(z,S,U),ie===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=f.opaque,N=f.transmissive;if(m.setupLights(),U.isArrayCamera){let re=U.cameras;if(N.length>0)for(let ge=0,Ee=re.length;ge<Ee;ge++){let Se=re[ge];Ho(G,N,S,Se)}it&&Oe.render(S);for(let ge=0,Ee=re.length;ge<Ee;ge++){let Se=re[ge];Bo(f,S,Se,Se.viewport)}}else N.length>0&&Ho(G,N,S,U),it&&Oe.render(S),Bo(f,S,U);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(_,S,U),pt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],ie===!0&&se.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?f=x[x.length-1]:f=null};function Or(S,U,z,G){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){G&&$e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ne);let ge=Z.update(S),Ee=S.material;Ee.visible&&f.push(S,ge,Ee,z,$e.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let ge=Z.update(S),Ee=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$e.copy(S.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),$e.copy(ge.boundingSphere.center)),$e.applyMatrix4(S.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ee)){let Se=ge.groups;for(let Xe=0,Je=Se.length;Xe<Je;Xe++){let Te=Se[Xe],at=Ee[Te.materialIndex];at&&at.visible&&f.push(S,ge,at,z,$e.z,Te)}}else Ee.visible&&f.push(S,ge,Ee,z,$e.z,null)}}let re=S.children;for(let ge=0,Ee=re.length;ge<Ee;ge++)Or(re[ge],U,z,G)}function Bo(S,U,z,G){let N=S.opaque,re=S.transmissive,ge=S.transparent;m.setupLightsView(z),ie===!0&&se.setGlobalState(_.clippingPlanes,z),G&&De.viewport(P.copy(G)),N.length>0&&Li(N,U,z),re.length>0&&Li(re,U,z),ge.length>0&&Li(ge,U,z),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Ho(S,U,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Yn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?fo:xi,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let re=m.state.transmissionRenderTarget[G.id],ge=G.viewport||P;re.setSize(ge.z,ge.w);let Ee=_.getRenderTarget();_.setRenderTarget(re),_.getClearColor(W),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),it&&Oe.render(z);let Se=_.toneMapping;_.toneMapping=Wi;let Xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),ie===!0&&se.setGlobalState(_.clippingPlanes,G),Li(S,z,G),C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re),et.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Te=0,at=U.length;Te<at;Te++){let wt=U[Te],bt=wt.object,fn=wt.geometry,dt=wt.material,Re=wt.group;if(dt.side===tn&&bt.layers.test(G.layers)){let ci=dt.side;dt.side=Bt,dt.needsUpdate=!0,kr(bt,z,G,fn,dt,Re),dt.side=ci,dt.needsUpdate=!0,Je=!0}}Je===!0&&(C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re))}_.setRenderTarget(Ee),_.setClearColor(W,X),Xe!==void 0&&(G.viewport=Xe),_.toneMapping=Se}function Li(S,U,z){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,re=S.length;N<re;N++){let ge=S[N],Ee=ge.object,Se=ge.geometry,Xe=G===null?ge.material:G,Je=ge.group;Ee.layers.test(z.layers)&&kr(Ee,U,z,Se,Xe,Je)}}function kr(S,U,z,G,N,re){S.onBeforeRender(_,U,z,G,N,re),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(_,U,z,G,S,re),N.transparent===!0&&N.side===tn&&N.forceSinglePass===!1?(N.side=Bt,N.needsUpdate=!0,_.renderBufferDirect(z,U,G,N,S,re),N.side=ei,N.needsUpdate=!0,_.renderBufferDirect(z,U,G,N,S,re),N.side=tn):_.renderBufferDirect(z,U,G,N,S,re),S.onAfterRender(_,U,z,G,N,re)}function Ns(S,U,z){U.isScene!==!0&&(U=Mt);let G=Pe.get(S),N=m.state.lights,re=m.state.shadowsArray,ge=N.state.version,Ee=be.getParameters(S,N.state,re,U,z),Se=be.getProgramCacheKey(Ee),Xe=G.programs;G.environment=S.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",We),Xe=new Map,G.programs=Xe);let Je=Xe.get(Se);if(Je!==void 0){if(G.currentProgram===Je&&G.lightsStateVersion===ge)return Hl(S,Ee),Je}else Ee.uniforms=be.getUniforms(S),S.onBeforeCompile(Ee,_),Je=be.acquireProgram(Ee,Se),Xe.set(Se,Je),G.uniforms=Ee.uniforms;let Te=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=se.uniform),Hl(S,Ee),G.needsLights=zl(S),G.lightsStateVersion=ge,G.needsLights&&(Te.ambientLightColor.value=N.state.ambient,Te.lightProbe.value=N.state.probe,Te.directionalLights.value=N.state.directional,Te.directionalLightShadows.value=N.state.directionalShadow,Te.spotLights.value=N.state.spot,Te.spotLightShadows.value=N.state.spotShadow,Te.rectAreaLights.value=N.state.rectArea,Te.ltc_1.value=N.state.rectAreaLTC1,Te.ltc_2.value=N.state.rectAreaLTC2,Te.pointLights.value=N.state.point,Te.pointLightShadows.value=N.state.pointShadow,Te.hemisphereLights.value=N.state.hemi,Te.directionalShadowMap.value=N.state.directionalShadowMap,Te.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Te.spotShadowMap.value=N.state.spotShadowMap,Te.spotLightMatrix.value=N.state.spotLightMatrix,Te.spotLightMap.value=N.state.spotLightMap,Te.pointShadowMap.value=N.state.pointShadowMap,Te.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Je,G.uniformsList=null,Je}function Vo(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Hl(S,U){let z=Pe.get(S);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Vl(S,U,z,G,N){U.isScene!==!0&&(U=Mt),C.resetTextureUnits();let re=U.fog,ge=G.isMeshStandardMaterial?U.environment:null,Ee=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:on,Se=(G.isMeshStandardMaterial?H:b).get(G.envMap||ge),Xe=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Je=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!z.morphAttributes.position,at=!!z.morphAttributes.normal,wt=!!z.morphAttributes.color,bt=Wi;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=_.toneMapping);let fn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,dt=fn!==void 0?fn.length:0,Re=Pe.get(G),ci=m.state.lights;if(ie===!0&&(ye===!0||S!==M)){let Sn=S===M&&G.id===w;se.setState(G,S,Sn)}let ft=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ci.state.version||Re.outputColorSpace!==Ee||N.isBatchedMesh&&Re.batching===!1||!N.isBatchedMesh&&Re.batching===!0||N.isBatchedMesh&&Re.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Re.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Re.instancing===!1||!N.isInstancedMesh&&Re.instancing===!0||N.isSkinnedMesh&&Re.skinning===!1||!N.isSkinnedMesh&&Re.skinning===!0||N.isInstancedMesh&&Re.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Re.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Re.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Re.instancingMorph===!1&&N.morphTexture!==null||Re.envMap!==Se||G.fog===!0&&Re.fog!==re||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==Xe||Re.vertexTangents!==Je||Re.morphTargets!==Te||Re.morphNormals!==at||Re.morphColors!==wt||Re.toneMapping!==bt||Re.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Re.__version=G.version);let Fn=Re.currentProgram;ft===!0&&(Fn=Ns(G,U,N));let Os=!1,yn=!1,Fr=!1,Et=Fn.getUniforms(),$n=Re.uniforms;if(De.useProgram(Fn.program)&&(Os=!0,yn=!0,Fr=!0),G.id!==w&&(w=G.id,yn=!0),Os||M!==S){De.buffers.depth.getReversed()?(he.copy(S.projectionMatrix),ny(he),iy(he),Et.setValue(O,"projectionMatrix",he)):Et.setValue(O,"projectionMatrix",S.projectionMatrix),Et.setValue(O,"viewMatrix",S.matrixWorldInverse);let Di=Et.map.cameraPosition;Di!==void 0&&Di.setValue(O,ze.setFromMatrixPosition(S.matrixWorld)),tt.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,yn=!0,Fr=!0)}if(N.isSkinnedMesh){Et.setOptional(O,N,"bindMatrix"),Et.setOptional(O,N,"bindMatrixInverse");let Sn=N.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Et.setValue(O,"boneTexture",Sn.boneTexture,C))}N.isBatchedMesh&&(Et.setOptional(O,N,"batchingTexture"),Et.setValue(O,"batchingTexture",N._matricesTexture,C),Et.setOptional(O,N,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",N._indirectTexture,C),Et.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",N._colorsTexture,C));let Br=z.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&He.update(N,z,Fn),(yn||Re.receiveShadow!==N.receiveShadow)&&(Re.receiveShadow=N.receiveShadow,Et.setValue(O,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&($n.envMap.value=Se,$n.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&($n.envMapIntensity.value=U.environmentIntensity),yn&&(Et.setValue(O,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&zo($n,Fr),re&&G.fog===!0&&pe.refreshFogUniforms($n,re),pe.refreshMaterialUniforms($n,G,V,j,m.state.transmissionRenderTarget[S.id]),rr.upload(O,Vo(Re),$n,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(rr.upload(O,Vo(Re),$n,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(O,"center",N.center),Et.setValue(O,"modelViewMatrix",N.modelViewMatrix),Et.setValue(O,"normalMatrix",N.normalMatrix),Et.setValue(O,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Sn=G.uniformsGroups;for(let Di=0,Ui=Sn.length;Di<Ui;Di++){let Dd=Sn[Di];D.update(Dd,Fn),D.bind(Dd,Fn)}}return Fn}function zo(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function zl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,z){Pe.get(S.texture).__webglTexture=U,Pe.get(S.depthTexture).__webglTexture=z;let G=Pe.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let z=Pe.get(S);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,z=0){I=S,T=U,R=z;let G=!0,N=null,re=!1,ge=!1;if(S){let Se=Pe.get(S);if(Se.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(O.FRAMEBUFFER,null),G=!1;else if(Se.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(Se.__hasExternalTextures)C.rebindTextures(S,Pe.get(S.texture).__webglTexture,Pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Te=S.depthTexture;if(Se.__boundDepthTexture!==Te){if(Te!==null&&Pe.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}let Xe=S.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ge=!0);let Je=Pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Je[U])?N=Je[U][z]:N=Je[U],re=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?N=Pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Je)?N=Je[z]:N=Je,P.copy(S.viewport),k.copy(S.scissor),F=S.scissorTest}else P.copy(me).multiplyScalar(V).floor(),k.copy(Be).multiplyScalar(V).floor(),F=qe;if(De.bindFramebuffer(O.FRAMEBUFFER,N)&&G&&De.drawBuffers(S,N),De.viewport(P),De.scissor(k),De.setScissorTest(F),re){let Se=Pe.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,z)}else if(ge){let Se=Pe.get(S.texture),Xe=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,z||0,Xe)}w=-1},this.readRenderTargetPixels=function(S,U,z,G,N,re,ge){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee){De.bindFramebuffer(O.FRAMEBUFFER,Ee);try{let Se=S.texture,Xe=Se.format,Je=Se.type;if(!tt.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-G&&z>=0&&z<=S.height-N&&O.readPixels(U,z,G,N,je.convert(Xe),je.convert(Je),re)}finally{let Se=I!==null?Pe.get(I).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(S,U,z,G,N,re,ge){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee){let Se=S.texture,Xe=Se.format,Je=Se.type;if(!tt.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-G&&z>=0&&z<=S.height-N){De.bindFramebuffer(O.FRAMEBUFFER,Ee);let Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,re.byteLength,O.STREAM_READ),O.readPixels(U,z,G,N,je.convert(Xe),je.convert(Je),0);let at=I!==null?Pe.get(I).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,at);let wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ty(O,wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,re),O.deleteBuffer(Te),O.deleteSync(wt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,z=0){S.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let G=Math.pow(2,-z),N=Math.floor(S.image.width*G),re=Math.floor(S.image.height*G),ge=U!==null?U.x:0,Ee=U!==null?U.y:0;C.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,z,0,0,ge,Ee,N,re),De.unbindTexture()},this.copyTextureToTexture=function(S,U,z=null,G=null,N=0){S.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let re,ge,Ee,Se,Xe,Je,Te,at,wt,bt=S.isCompressedTexture?S.mipmaps[N]:S.image;z!==null?(re=z.max.x-z.min.x,ge=z.max.y-z.min.y,Ee=z.isBox3?z.max.z-z.min.z:1,Se=z.min.x,Xe=z.min.y,Je=z.isBox3?z.min.z:0):(re=bt.width,ge=bt.height,Ee=bt.depth||1,Se=0,Xe=0,Je=0),G!==null?(Te=G.x,at=G.y,wt=G.z):(Te=0,at=0,wt=0);let fn=je.convert(U.format),dt=je.convert(U.type),Re;U.isData3DTexture?(C.setTexture3D(U,0),Re=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Re=O.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let ci=O.getParameter(O.UNPACK_ROW_LENGTH),ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fn=O.getParameter(O.UNPACK_SKIP_PIXELS),Os=O.getParameter(O.UNPACK_SKIP_ROWS),yn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Se),O.pixelStorei(O.UNPACK_SKIP_ROWS,Xe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let Fr=S.isDataArrayTexture||S.isData3DTexture,Et=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let $n=Pe.get(S),Br=Pe.get(U),Sn=Pe.get($n.__renderTarget),Di=Pe.get(Br.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,Sn.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<Ee;Ui++)Fr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(S).__webglTexture,N,Je+Ui),S.isDepthTexture?(Et&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,N,wt+Ui),O.blitFramebuffer(Se,Xe,re,ge,Te,at,re,ge,O.DEPTH_BUFFER_BIT,O.NEAREST)):Et?O.copyTexSubImage3D(Re,N,Te,at,wt+Ui,Se,Xe,re,ge):O.copyTexSubImage2D(Re,N,Te,at,wt+Ui,Se,Xe,re,ge);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Et?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Re,N,Te,at,wt,re,ge,Ee,fn,dt,bt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,N,Te,at,wt,re,ge,Ee,fn,bt.data):O.texSubImage3D(Re,N,Te,at,wt,re,ge,Ee,fn,dt,bt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,Te,at,re,ge,fn,dt,bt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,Te,at,bt.width,bt.height,fn,bt.data):O.texSubImage2D(O.TEXTURE_2D,N,Te,at,re,ge,fn,dt,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ci),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Os),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yn),N===0&&U.generateMipmaps&&O.generateMipmap(Re),De.unbindTexture()},this.copyTextureToTexture3D=function(S,U,z=null,G=null,N=0){return S.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,z,G,N)},this.initRenderTarget=function(S){Pe.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),De.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,De.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var so=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new E,Yi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ce(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Df=new E,Uf=new ot,Nf=new ot,KM=new E,Of=new we,ca=new E,gc=new xn,kf=new we,yc=new _s,yr=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fd,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ca),this.boundingSphere.expandByPoint(ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(s),e.ray.intersectsSphere(gc)!==!1&&(kf.copy(s).invert(),yc.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===S0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,e),Nf.fromBufferAttribute(s.attributes.skinWeight,e),Df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Nf.getComponent(r);if(o!==0){let a=Uf.getComponent(r);Of.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(KM.copy(Df).applyMatrix4(Of),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pa=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new we,JM=new we,ti=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:JM;Ff.multiplyMatrices(a,t[r]),Ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pa(t,e,e,Rn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xs=class extends Ce{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new we,Bf=new we,ha=[],Hf=new hn,$M=new we,Wr=new xt,Xr=new xn,La=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$M)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Hf.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Xr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Bf.multiplyMatrices(n,Js),Wr.matrixWorld=Bf,Wr.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,t.push(l)}ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pa(new Float32Array(s*this.count),s,this.count,Hh,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var rn=class extends sn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Da=new E,Ua=new E,Vf=new we,Yr=new _s,ua=new xn,_c=new E,zf=new E,qi=class extends lt{constructor(e=new Qe,t=new rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Da.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ua);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;Vf.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=h.getX(y),x=h.getX(y+1),v=da(this,e,Yr,l,m,x);v&&t.push(v)}if(this.isLineLoop){let y=h.getX(g-1),f=h.getX(p),m=da(this,e,Yr,l,y,f);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=da(this,e,Yr,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=da(this,e,Yr,l,g-1,p);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function da(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Da.fromBufferAttribute(o,s),Ua.fromBufferAttribute(o,r),t.distanceSqToSegment(Da,Ua,_c,zf)>n)return;_c.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_c);if(!(l<e.near||l>e.far))return{distance:l,point:zf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Gf=new E,Wf=new E,Mn=class extends qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),Wf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo(Wf);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oo=class extends sn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new we,Mh=new _s,fa=new xn,pa=new E,Oa=class extends lt{constructor(e=new Qe,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;Xf.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(Xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let f=c.getX(g);pa.fromBufferAttribute(u,f),Yf(pa,f,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,y=p;g<y;g++)pa.fromBufferAttribute(u,g),Yf(pa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yf(i,e,t,n,s,r,o){let a=Mh.distanceSqToPoint(i);if(a<t){let l=new E;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends Wt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ka=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,y=[],f=n/2,m=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(p,2));function x(){let _=new E,A=new E,T=0,R=(t-e)/n;for(let I=0;I<=r;I++){let w=[],M=I/r,P=M*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,W=F*l+a,X=Math.sin(W),B=Math.cos(W);A.x=P*X,A.y=-M*n+f,A.z=P*B,u.push(A.x,A.y,A.z),_.set(X,R,B).normalize(),d.push(_.x,_.y,_.z),p.push(F,1-M),w.push(g++)}y.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let M=y[w][I],P=y[w+1][I],k=y[w+1][I+1],F=y[w][I+1];(e>0||w!==0)&&(h.push(M,P,F),T+=3),(t>0||w!==r-1)&&(h.push(P,k,F),T+=3)}c.addGroup(m,T,0),m+=T}function v(_){let A=g,T=new Ve,R=new E,I=0,w=_===!0?e:t,M=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,f*M,0),d.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let k=0;k<=s;k++){let W=k/s*l+a,X=Math.cos(W),B=Math.sin(W);R.x=w*B,R.y=f*M,R.z=w*X,u.push(R.x,R.y,R.z),d.push(0,M,0),T.x=X*.5+.5,T.y=B*.5*M+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){let F=A+k,W=P+k;_===!0?h.push(W,W+1,F):h.push(W+1,W,F),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class extends sn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var _r=class extends sn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends _r{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ma(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function QM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ew(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function bp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qs,endingEnd:Qs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case er:r=e,a=2*t-n;break;case Ma:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case er:o=e,l=2*n-t;break;case Ma:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,f=y*g,m=-d*f+2*d*y-d*g,x=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-p)*f+(1.5+p)*y+.5*g,_=p*f-p*y;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+x*o[c+A]+v*o[l+A]+_*o[u+A];return r}},Ba=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},bh=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&QM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=dr;var Zi=class extends In{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ur;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends In{};Ha.prototype.ValueTypeName="color";var bi=class extends In{};bi.prototype.ValueTypeName="number";var Eh=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},qn=class extends In{InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends In{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ur;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends In{};jn.prototype.ValueTypeName="vector";var Ji=class{constructor(e="",t=-1,n=[],s=Yh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(nw(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=ew(l);l=qf(l,1,h),c=qf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,y){if(p.length!==0){let f=[],m=[];bp(p,f,m,g),f.length!==0&&y.push(new u(d,f,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)p[d[g].morphTargets[y]]=-1;for(let y in p){let f=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){let v=d[g];f.push(v.time),m.push(v.morphTarget===y?1:0)}s.push(new bi(".morphTargetInfluence["+y+"]",f,m))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(jn,p+".position",d,"pos",s),n(qn,p+".quaternion",d,"rot",s),n(jn,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function tw(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return Ha;case"quaternion":return qn;case"bool":case"boolean":return Zi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nw(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tw(i.type);if(i.times===void 0){let t=[],n=[];bp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},iw=new Sh,Ei=class{constructor(e){this.manager=e!==void 0?e:iw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},lo=class extends Ei{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=mi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,y=0,f=new ReadableStream({start(m){x();function x(){u.read().then(({done:v,value:_})=>{if(v)m.close();else{y+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let T=0,R=h.length;T<R;T++){let I=h[T];I.onProgress&&I.onProgress(A)}m.enqueue(_),x()}},v=>{m.error(v)})}}});return new Response(f)}else throw new Th(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{zi.add(e,c);let h=mi[e];delete mi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var co=class extends Ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=to("img");function l(){h(),zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Va=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,o=new co(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},za=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vc=new we,jf=new E,Zf=new E,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(jf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ah=class extends ho{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ga=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kf=new we,qr=new E,xc=new E,Rh=class extends ho{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),xc.copy(n.position),xc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),Kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf)}},Wa=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ch=class extends ho{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new Ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xa=class extends Ms{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var $i=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ya=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(e,l),r.manager.itemStart(e)}};var qa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Jf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Jf(){return performance.now()}var Ih=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){oe.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;oe.multiplyQuaternionsFlat(e,o,e,t,e,n),oe.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Kh="\\[\\]\\.:\\/",sw=new RegExp("["+Kh+"]","g"),Jh="[^"+Kh+"]",rw="[^"+Kh.replace("\\.","")+"]",ow=/((?:WC+[\/:])*)/.source.replace("WC",Jh),aw=/(WCOD+)?/.source.replace("WCOD",rw),lw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),cw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),hw=new RegExp("^"+ow+aw+lw+cw+"$"),uw=["material","materials","bones","map"],Ph=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sw,"")}static parseTrackName(e){let t=hw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ph;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Qs,endingEnd:Qs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Xh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case A0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Yh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===T0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Wh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=er,s.endingEnd=er):(e?s.endingStart=this.zeroSlopeAtStart?er:Qs:s.endingStart=Ma,t?s.endingEnd=this.zeroSlopeAtEnd?er:Qs:s.endingEnd=Ma)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},dw=new Float32Array(1),ja=class extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;g=new Ih(vt.create(n,p,y),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ba(new Float32Array(2),new Float32Array(2),1,dw),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ji.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Yh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Lh(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ji.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var uo=class{constructor(e,t,n,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},$f=new we,vr=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new no,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(e,t=!0,n=[]){return Dh(e,this,n,t),n.sort(Qf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dh(e[s],this,n,t);return n.sort(Qf),n}};function Qf(i,e){return i.distance-e.distance}function Dh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],e,t,!0)}}var Za=class extends Mn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Qe;s.setAttribute("position",new jt(t,3)),s.setAttribute("color",new jt(n,3));let r=new rn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new le,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ni}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ni);function $h(i,e){if(e===dp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===po||e===Ja){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===po)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var tl=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$i.extractUrlBase(e);o=$i.resolveURL(c,this.path)}else o=$i.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new lo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rp){try{o[nt.KHR_BINARY_GLTF]=new xu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Au(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new iu;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Mu(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new wu;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new bu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nu=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ws(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wa(h),c.distance=u;break;case"spot":c=new Ga(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},iu=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let s=[];e.color=new le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ru=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(a,a)}return Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(a[0],a[1],a[2],on),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gu=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},yu=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_u=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},vu=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let y=new we,f=new E,m=new oe,x=new E(1,1,1),v=new La(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,y.compose(f,m,x));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];v.instanceColor=new xs(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);lt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Rp="glTF",mo=12,Ep={JSON:1313821514,BIN:5130562},xu=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-mo,r=new DataView(e,mo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ep.JSON){let c=new Uint8Array(e,mo+o,a);this.content=n.decode(c)}else if(l===Ep.BIN){let c=mo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Su[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Su[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Mr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let y=p.attributes[g],f=l[g];f!==void 0&&(y.normalized=f)}u(p)},a,c,on,d)})})}},wu=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bu=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},nl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,y=g-c,f=-2*p+3*d,m=p-d,x=1-f,v=m-d+u;for(let _=0;_!==a;_++){let A=o[y+_+a],T=o[y+_+l]*h,R=o[g+_+a],I=o[g+_]*h;r[_]=x*A+v*T+f*R+m*I}return r}},pw=new oe,Eu=class extends nl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return pw.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sp={9728:nn,9729:pn,9984:Oh,9985:Kr,9986:$s,9987:An},Tp={33071:yi,33648:gs,10497:ms},Qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mw={CUBICSPLINE:void 0,LINEAR:dr,STEP:ur},eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _r({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function bs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function _w(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vw(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tu(t.attributes):e=i.indices+":"+tu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+tu(i.targets[n]);return e}function tu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Tu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Mw=new we,Au=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Va(this.options.manager):this.textureLoader=new Ya(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return bs(r,a,s),Si(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qh[s.type],a=Mr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ce(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qh[s.type],c=Mr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,f;if(p&&p!==u){let m=Math.floor(d/p),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(x);v||(y=new c(a,m*p,s.count*p/h),v=new Xi(y,p/h),t.cache.add(x,v)),f=new Yi(v,l,d%p/h,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),f=new Ce(y,l,g);if(s.sparse!==void 0){let m=Qh.SCALAR,x=Mr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new x(o[1],v,s.sparse.count*m),T=new c(o[2],_,s.sparse.count*l);a!==null&&(f=new Ce(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let R=0,I=A.length;R<I;R++){let w=A[R];if(f.setX(w,T[R*l]),l>=2&&f.setY(w,T[R*l+1]),l>=3&&f.setZ(w,T[R*l+2]),l>=4&&f.setW(w,T[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Sp[d.magFilter]||pn,h.minFilter=Sp[d.minFilter]||An,h.wrapS=Tp[d.wrapS]||ms,h.wrapT=Tp[d.wrapT]||ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==pn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let f=new Wt(y);f.needsUpdate=!0,d(f)}),t.load($i.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Si(u,o),u.userData.mimeType=o.mimeType||xw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new oo,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new rn,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return _r}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],on),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let h=r.alphaMode||eu.OPAQUE;if(h===eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let u=r.emissiveFactor;a.emissive=new le().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Si(u,r),t.associations.set(u,{materials:e}),r.extensions&&bs(s,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ap(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=vw(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ap(new Qe,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?gw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let y=h[p],f=o[p],m,x=c[p];if(f.mode===Pn.TRIANGLES||f.mode===Pn.TRIANGLE_STRIP||f.mode===Pn.TRIANGLE_FAN||f.mode===void 0)m=r.isSkinnedMesh===!0?new yr(y,x):new xt(y,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Pn.TRIANGLE_STRIP?m.geometry=$h(m.geometry,Ja):f.mode===Pn.TRIANGLE_FAN&&(m.geometry=$h(m.geometry,po));else if(f.mode===Pn.LINES)m=new Mn(y,x);else if(f.mode===Pn.LINE_STRIP)m=new qi(y,x);else if(f.mode===Pn.LINE_LOOP)m=new Na(y,x);else if(f.mode===Pn.POINTS)m=new Oa(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&_w(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Si(m,r),f.extensions&&bs(s,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&bs(s,u[0],r),u[0];let d=new Rt;r.extensions&&bs(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Ye.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new mr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new we;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ti(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],y=p.target,f=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],y=u[3],f=u[4],m=[];for(let x=0,v=d.length;x<v;x++){let _=d[x],A=p[x],T=g[x],R=y[x],I=f[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let w=n._createAnimationTracks(_,A,T,R,I);if(w)for(let M=0;M<w.length;M++)m.push(w[M])}return new Ji(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Mw)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ro:c.length>1?h=new Rt:c.length===1?h=c[0]:h=new lt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){let u=new we;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Rt;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&bs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof sn||d instanceof Wt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Qi[r.path]===Qi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Qi[r.path]){case Qi.weights:c=bi;break;case Qi.rotation:c=qn;break;case Qi.position:case Qi.scale:c=jn;break;default:switch(n.itemSize){case 1:c=bi;break;case 2:case 3:default:c=jn;break}break}let h=s.interpolation!==void 0?mw[s.interpolation]:dr,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Qi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qn?Eu:nl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ww(i,e,t){let n=e.attributes,s=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){let h=Tu(Mr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new E,l=new E;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let y=Tu(Mr[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ap(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Su[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return rt.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Si(i,e),ww(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yw(i,e.targets,t):i})}var il=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),ct=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),Cp=class extends lt{constructor(i){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${i}`,this.expressionName=i,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(i){this._binds.push(i)}deleteBind(i){let e=this._binds.indexOf(i);e>=0&&this._binds.splice(e,1)}applyWeight(i){var e;let t=this.outputWeight;t*=(e=i?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(n=>n.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(i=>i.clearAppliedWeight())}};function mm(i,e,t){var n,s;let r=i.parser.json,o=(n=r.nodes)==null?void 0:n[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function Ip(i,e){return ct(this,null,function*(){let t=yield i.parser.getDependency("node",e);return mm(i,e,t)})}function Pp(i){return ct(this,null,function*(){let e=yield i.parser.getDependencies("node"),t=new Map;return e.forEach((n,s)=>{let r=mm(i,s,n);r!=null&&t.set(s,r)}),t})}var Wu={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function gm(i){return Math.max(Math.min(i,1),0)}var Lp=class ym{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Wu));return Object.entries(this._expressionMap).forEach(([n,s])=>{t.has(n)&&(e[n]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Wu));return Object.entries(this._expressionMap).forEach(([n,s])=>{t.has(n)||(e[n]=s)}),e}copy(e){return this._expressions.concat().forEach(n=>{this.unregisterExpression(n)}),e._expressions.forEach(n=>{this.registerExpression(n)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new ym().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let n=this.getExpression(e);return(t=n?.weight)!=null?t:null}setValue(e,t){let n=this.getExpression(e);n&&(n.weight=gm(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let n=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(n*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(n*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(n*=e.mouth),t.applyWeight({multiplier:n})})}_calculateWeightMultipliers(){let e=1,t=1,n=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,n-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),n=Math.max(0,n),{blink:e,lookAt:t,mouth:n}}},go={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},bw={_Color:go.Color,_EmissionColor:go.EmissionColor,_ShadeColor:go.ShadeColor,_RimColor:go.RimColor,_OutlineColor:go.OutlineColor},Ew=new le,_m=class vm{constructor({material:e,type:t,targetValue:n,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=n,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:n}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(Ew.copy(r).multiplyScalar(e))}if(n!=null){let{propertyName:s,deltaValue:r}=n;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:n,initialValue:s}=e,r=this.material[n];r?.copy(s)}if(t!=null){let{propertyName:n,initialValue:s}=t;this.material[n]!=null&&(this.material[n]=s)}}_initColorBindState(){var e,t,n;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(n=s.name)!=null?n:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new le(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,n;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(n=s.name)!=null?n:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(vm._propertyNameMapMap).find(([n])=>this.material[n]===!0))==null?void 0:e[1])!=null?t:null}};_m._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var Dp=_m,dl=class{constructor({primitives:i,index:e,weight:t}){this.primitives=i,this.index=e,this.weight=t}applyWeight(i){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*i)})}clearAppliedWeight(){this.primitives.forEach(i=>{var e;((e=i.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(i.morphTargetInfluences[this.index]=0)})}},Up=new Ve,xm=class Mm{constructor({material:e,scale:t,offset:n}){var s,r;this.material=e,this.scale=t,this.offset=n;let o=(s=Object.entries(Mm._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=n.clone().sub(h),p=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:p})}))}applyWeight(e){this._properties.forEach(t=>{let n=this.material[t.name];n!==void 0&&(n.offset.add(Up.copy(t.deltaOffset).multiplyScalar(e)),n.repeat.add(Up.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};xm._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var Np=xm,Sw=new Set(["1.0","1.0-beta"]),wm=class bm{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return ct(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return ct(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let n=yield this._v0Import(e);return n||null})}_v1Import(e){return ct(this,null,function*(){var t,n;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(n=s.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!Sw.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(Wu)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,p])=>{if(p!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,p)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,p])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,p)});let u=new Lp;return yield Promise.all(Array.from(h.entries()).map(d=>ct(this,[d],function*([p,g]){var y,f,m,x,v,_,A;let T=new Cp(p);if(e.scene.add(T),T.isBinary=(y=g.isBinary)!=null?y:!1,T.overrideBlink=(f=g.overrideBlink)!=null?f:"none",T.overrideLookAt=(m=g.overrideLookAt)!=null?m:"none",T.overrideMouth=(x=g.overrideMouth)!=null?x:"none",(v=g.morphTargetBinds)==null||v.forEach(R=>ct(this,null,function*(){var I;if(R.node===void 0||R.index===void 0)return;let w=yield Ip(e,R.node),M=R.index;if(!w.every(P=>Array.isArray(P.morphTargetInfluences)&&M<P.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${g.name} attempts to index morph #${M} but not found.`);return}T.addBind(new dl({primitives:w,index:M,weight:(I=R.weight)!=null?I:1}))})),g.materialColorBinds||g.textureTransformBinds){let R=[];e.scene.traverse(I=>{let w=I.material;w&&(Array.isArray(w)?R.push(...w):R.push(w))}),(_=g.materialColorBinds)==null||_.forEach(I=>ct(this,null,function*(){R.filter(M=>{var P;let k=(P=this.parser.associations.get(M))==null?void 0:P.materials;return I.material===k}).forEach(M=>{T.addBind(new Dp({material:M,type:I.type,targetValue:new le().fromArray(I.targetValue),targetAlpha:I.targetValue[3]}))})})),(A=g.textureTransformBinds)==null||A.forEach(I=>ct(this,null,function*(){R.filter(M=>{var P;let k=(P=this.parser.associations.get(M))==null?void 0:P.materials;return I.material===k}).forEach(M=>{var P,k;T.addBind(new Np({material:M,offset:new Ve().fromArray((P=I.offset)!=null?P:[0,0]),scale:new Ve().fromArray((k=I.scale)!=null?k:[1,1])}))})}))}u.registerExpression(T)}))),u})}_v0Import(e){return ct(this,null,function*(){var t;let n=this.parser.json,s=(t=n.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new Lp,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>ct(this,null,function*(){var h;let u=c.presetName,d=u!=null&&bm.v0v1PresetNameMap[u]||null,p=d??c.name;if(p==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(p)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${u} has duplicated entries. Ignoring the expression`);return}l.add(p);let g=new Cp(p);e.scene.add(g),g.isBinary=(h=c.isBinary)!=null?h:!1,c.binds&&c.binds.forEach(f=>ct(this,null,function*(){var m;if(f.mesh===void 0||f.index===void 0)return;let x=[];if((m=n.nodes)==null||m.forEach((_,A)=>{_.mesh===f.mesh&&x.push(A)}),x.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${f.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let v=f.index;yield Promise.all(x.map(_=>ct(this,null,function*(){var A;let T=yield Ip(e,_);if(!T.every(R=>Array.isArray(R.morphTargetInfluences)&&v<R.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${v}th morph but not found.`);return}g.addBind(new dl({primitives:T,index:v,weight:.01*((A=f.weight)!=null?A:100)}))})))}));let y=c.materialValues;y&&y.length!==0&&y.forEach(f=>{if(f.materialName===void 0||f.propertyName===void 0||f.targetValue===void 0)return;let m=[];e.scene.traverse(v=>{if(v.material){let _=v.material;Array.isArray(_)?m.push(..._.filter(A=>(A.name===f.materialName||A.name===f.materialName+" (Outline)")&&m.indexOf(A)===-1)):_.name===f.materialName&&m.indexOf(_)===-1&&m.push(_)}});let x=f.propertyName;m.forEach(v=>{if(x==="_MainTex_ST"){let A=new Ve(f.targetValue[0],f.targetValue[1]),T=new Ve(f.targetValue[2],f.targetValue[3]);T.y=1-T.y-A.y,g.addBind(new Np({material:v,scale:A,offset:T}));return}let _=bw[x];if(_){g.addBind(new Dp({material:v,type:_,targetValue:new le().fromArray(f.targetValue),targetAlpha:f.targetValue[3]}));return}console.warn(x+" is not supported")})}),o.registerExpression(g)}))),o})}};wm.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Tw=wm;var Ku=class Sr{constructor(e,t){this._firstPersonOnlyLayer=Sr.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Sr.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Sr(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Sr.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Sr.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(n=>{n.meshes.forEach(s=>{n.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):n.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):n.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,n,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=n[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],p=n[l];if(d[0]>0&&s.includes(p[0])||d[1]>0&&s.includes(p[1])||d[2]>0&&s.includes(p[2])||d[3]>0&&s.includes(p[3]))continue;let g=t[c],y=n[c];g[0]>0&&s.includes(y[0])||g[1]>0&&s.includes(y[1])||g[2]>0&&s.includes(y[2])||g[3]>0&&s.includes(y[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let n=new yr(e.geometry.clone(),e.material);n.name=`${e.name}(erase)`,n.frustumCulled=e.frustumCulled,n.layers.set(this._firstPersonOnlyLayer);let s=n.geometry,r=s.getAttribute("skinIndex"),o=r instanceof uo?[]:r.array,a=[];for(let y=0;y<o.length;y+=4)a.push([o[y],o[y+1],o[y+2],o[y+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof uo?[]:l.array,h=[];for(let y=0;y<c.length;y+=4)h.push([c[y],c[y+1],c[y+2],c[y+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),p=this._excludeTriangles(d,h,a,t),g=[];for(let y=0;y<p;y++)g[y]=d[y];return s.setIndex(g),e.onBeforeRender&&(n.onBeforeRender=e.onBeforeRender),n.bind(new ti(e.skeleton.bones,e.skeleton.boneInverses),new we),n}_createHeadlessModelForSkinnedMesh(e,t){let n=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&n.push(o)}),!n.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,n);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new Rt;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(n=>n.type==="SkinnedMesh").forEach(n=>{let s=n;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};Ku.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;Ku.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var Op=Ku,Aw=new Set(["1.0","1.0-beta"]),Rw=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(i){this.parser=i}afterRoot(i){return ct(this,null,function*(){let e=i.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");i.userData.vrmFirstPerson=yield this._import(i,e)}})}_import(i,e){return ct(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(i,e);if(t)return t;let n=yield this._v0Import(i,e);return n||null})}_v1Import(i,e){return ct(this,null,function*(){var t,n;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(n=s.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!Aw.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],h=yield Pp(i);return Array.from(h.entries()).forEach(([u,d])=>{var p,g;let y=(p=l?.meshAnnotations)==null?void 0:p.find(f=>f.node===u);c.push({meshes:d,type:(g=y?.type)!=null?g:"auto"})}),new Op(e,c)})}_v0Import(i,e){return ct(this,null,function*(){var t;let n=this.parser.json,s=(t=n.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield Pp(i);return Array.from(a.entries()).forEach(([l,c])=>{let h=n.nodes[l],u=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===h.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(u?.firstPersonFlag)})}),new Op(e,o)})}_convertV0FlagToV1Type(i){return i==="FirstPersonOnly"?"firstPersonOnly":i==="ThirdPersonOnly"?"thirdPersonOnly":i==="Both"?"both":"auto"}};var kp=new E,Fp=new E,Cw=new oe,Bp=class extends Rt{constructor(i){super(),this.vrmHumanoid=i,this._boneAxesMap=new Map,Object.values(i.humanBones).forEach(e=>{let t=new Za(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(i=>{i.geometry.dispose(),i.material.dispose()})}updateMatrixWorld(i){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(kp,Cw,Fp);let n=kp.set(.1,.1,.1).divide(Fp);t.matrix.copy(e.node.matrixWorld).scale(n)}),super.updateMatrixWorld(i)}},Ru=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"];var Iw={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};function Em(i){return i.invert?i.invert():i.inverse(),i}var Es=new E,Ss=new oe,Xu=class{constructor(i){this.humanBones=i,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let i={};return Object.keys(this.humanBones).forEach(e=>{let t=e,n=this.getBoneNode(t);n&&(Es.copy(n.position),Ss.copy(n.quaternion),i[t]={position:Es.toArray(),rotation:Ss.toArray()})}),i}getPose(){let i={};return Object.keys(this.humanBones).forEach(e=>{let t=e,n=this.getBoneNode(t);if(!n)return;Es.set(0,0,0),Ss.identity();let s=this.restPose[t];s?.position&&Es.fromArray(s.position).negate(),s?.rotation&&Em(Ss.fromArray(s.rotation)),Es.add(n.position),Ss.premultiply(n.quaternion),i[t]={position:Es.toArray(),rotation:Ss.toArray()}}),i}setPose(i){Object.entries(i).forEach(([e,t])=>{let n=e,s=this.getBoneNode(n);if(!s)return;let r=this.restPose[n];r&&(t?.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Es.fromArray(r.position))),t?.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Ss.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([i,e])=>{let t=this.getBoneNode(i);t&&(e?.position&&t.position.fromArray(e.position),e?.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(i){var e;return(e=this.humanBones[i])!=null?e:void 0}getBoneNode(i){var e,t;return(t=(e=this.humanBones[i])==null?void 0:e.node)!=null?t:null}},Cu=new E,Pw=new oe,Lw=new E,Hp=class Sm extends Xu{static _setupTransforms(e){let t=new lt;t.name="VRMHumanoidRig";let n={},s={},r={},o={};Ru.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=new E,d=new oe;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(u,d,Cu),n[l]=u,s[l]=d,r[l]=h.quaternion.clone();let p=new oe;(c=h.parent)==null||c.matrixWorld.decompose(Cu,p,Cu),o[l]=p}});let a={};return Ru.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=n[l],d=l,p;for(;p==null&&(d=Iw[d],d!=null);)p=n[d];let g=new lt;g.name="Normalized_"+h.name,(d?(c=a[d])==null?void 0:c.node:t).add(g),g.position.copy(u),p&&g.position.sub(p),a[l]={node:g}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:n,parentWorldRotations:s,boneRotations:r}=Sm._setupTransforms(e);super(t),this.original=e,this.root=n,this._parentWorldRotations=s,this._boneRotations=r}update(){Ru.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let n=this.getBoneNode(e),s=this._parentWorldRotations[e],r=Pw.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(n.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=n.getWorldPosition(Lw);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},Vp=class Tm{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var n;this.autoUpdateHumanBones=(n=t?.autoUpdateHumanBones)!=null?n:!0,this._rawHumanBones=new Xu(e),this._normalizedHumanBones=new Hp(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new Xu(e.humanBones),this._normalizedHumanBones=new Hp(this._rawHumanBones),this}clone(){return new Tm(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},Dw={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},Uw=new Set(["1.0","1.0-beta"]),zp={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},Nw=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(i,e){this.parser=i,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(i){return ct(this,null,function*(){i.userData.vrmHumanoid=yield this._import(i)})}_import(i){return ct(this,null,function*(){let e=yield this._v1Import(i);if(e)return e;let t=yield this._v0Import(i);return t||null})}_v1Import(i){return ct(this,null,function*(){var e,t;let n=this.parser.json;if(!(((e=n.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=n.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!Uw.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(u=>ct(this,[u],function*([d,p]){let g=d,y=p.node;if(l){let m=zp[g];m!=null&&(g=m)}let f=yield this.parser.getDependency("node",y);if(f==null){console.warn(`A glTF node bound to the humanoid bone ${g} (index = ${y}) does not exist`);return}c[g]={node:f}}))));let h=new Vp(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(i.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let u=new Bp(h);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(i){return ct(this,null,function*(){var e;let n=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!n)return null;let s=n.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>ct(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let u=zp[l],d=u??l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:h}}))));let o=new Vp(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(i.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new Bp(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(i){let e=Object.values(Dw).filter(t=>i[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return i}},Gp=class extends Qe{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new Ce(new Float32Array(65*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(3*63),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,i=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,i=!0),i&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let i=0;i<64;i++){let e=i/63*this._currentTheta;this._attrPos.setXYZ(i+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<63;i++)this._attrIndex.setXYZ(i*3,0,i+1,i+2);this._attrIndex.needsUpdate=!0}},Ow=class extends Qe{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new E,this._currentTail=new E,this._attrPos=new Ce(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,i=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<32;i++){let e=i/16*Math.PI;this._attrPos.setXYZ(i,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+i,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+i,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(64+i*2,32+i,32+e),this._attrIndex.setXY(128+i*2,64+i,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},sl=new oe,Wp=new oe,yo=new E,Xp=new E,Yp=Math.sqrt(2)/2,kw=new oe(0,0,-Yp,Yp),Fw=new E(0,1,0),Bw=class extends Rt{constructor(i){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=i;{let e=new Gp;e.radius=.5;let t=new Ht({color:65280,transparent:!0,opacity:.5,side:tn,depthTest:!1,depthWrite:!1});this._meshPitch=new xt(e,t),this.add(this._meshPitch)}{let e=new Gp;e.radius=.5;let t=new Ht({color:16711680,transparent:!0,opacity:.5,side:tn,depthTest:!1,depthWrite:!1});this._meshYaw=new xt(e,t),this.add(this._meshYaw)}{let e=new Ow;e.radius=.1;let t=new rn({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Mn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(i){let e=Ye.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=Ye.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(yo),this.vrmLookAt.getLookAtWorldQuaternion(sl),sl.multiply(this.vrmLookAt.getFaceFrontQuaternion(Wp)),this._meshYaw.position.copy(yo),this._meshYaw.quaternion.copy(sl),this._meshPitch.position.copy(yo),this._meshPitch.quaternion.copy(sl),this._meshPitch.quaternion.multiply(Wp.setFromAxisAngle(Fw,e)),this._meshPitch.quaternion.multiply(kw);let{target:n,autoUpdate:s}=this.vrmLookAt;n!=null&&s&&(n.getWorldPosition(Xp).sub(yo),this._lineTarget.geometry.tail.copy(Xp),this._lineTarget.geometry.update(),this._lineTarget.position.copy(yo)),super.updateMatrixWorld(i)}},Hw=new E,Vw=new E;function Yu(i,e){return i.matrixWorld.decompose(Hw,e,Vw),e}function ll(i){return[Math.atan2(-i.z,i.x),Math.atan2(i.y,Math.sqrt(i.x*i.x+i.z*i.z))]}function qp(i){let e=Math.round(i/2/Math.PI);return i-2*Math.PI*e}var jp=new E(0,0,1),zw=new E,Gw=new E,Ww=new E,Xw=new oe,Iu=new oe,Zp=new oe,Yw=new oe,Pu=new Zt,Am=class Rm{constructor(e,t){this.offsetFromHeadBone=new E,this.autoUpdate=!0,this.faceFront=new E(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new oe)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new Zt)}getEuler(e){return e.set(Ye.DEG2RAD*this._pitch,Ye.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Rm(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return Yu(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(jp)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=ll(this.faceFront);return Pu.set(0,.5*Math.PI+t,n,"YZX"),e.setFromEuler(Pu).premultiply(Yw.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(Iu),this.getFaceFrontQuaternion(Zp),e.copy(jp).applyQuaternion(Iu).applyQuaternion(Zp).applyEuler(this.getEuler(Pu))}lookAt(e){let t=Xw.copy(this._restHeadWorldQuaternion).multiply(Em(this.getLookAtWorldQuaternion(Iu))),n=this.getLookAtWorldPosition(Gw),s=Ww.copy(e).sub(n).applyQuaternion(t).normalize(),[r,o]=ll(this.faceFront),[a,l]=ll(s),c=qp(a-r),h=qp(o-l);this._yaw=Ye.RAD2DEG*c,this._pitch=Ye.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(zw)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Am.EULER_ORDER="YXZ";var qw=Am,jw=new E(0,0,1),ii=new oe,wr=new oe,Ln=new Zt(0,0,0,"YXZ"),cl=class{constructor(i,e,t,n,s){this.humanoid=i,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=n,this.rangeMapVerticalUp=s,this.faceFront=new E(0,0,1),this._restQuatLeftEye=new oe,this._restQuatRightEye=new oe,this._restLeftEyeParentWorldQuat=new oe,this._restRightEyeParentWorldQuat=new oe;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),Yu(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),Yu(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(i,e){let t=this.humanoid.getRawBoneNode("leftEye"),n=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?Ln.x=-Ye.DEG2RAD*this.rangeMapVerticalDown.map(-e):Ln.x=Ye.DEG2RAD*this.rangeMapVerticalUp.map(e),i<0?Ln.y=-Ye.DEG2RAD*this.rangeMapHorizontalInner.map(-i):Ln.y=Ye.DEG2RAD*this.rangeMapHorizontalOuter.map(i),ii.setFromEuler(Ln),this._getWorldFaceFrontQuat(wr),s.quaternion.copy(wr).multiply(ii).multiply(wr.invert()),ii.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(ii).premultiply(ii.invert()).multiply(this._restQuatLeftEye)),n&&(e<0?Ln.x=-Ye.DEG2RAD*this.rangeMapVerticalDown.map(-e):Ln.x=Ye.DEG2RAD*this.rangeMapVerticalUp.map(e),i<0?Ln.y=-Ye.DEG2RAD*this.rangeMapHorizontalOuter.map(-i):Ln.y=Ye.DEG2RAD*this.rangeMapHorizontalInner.map(i),ii.setFromEuler(Ln),this._getWorldFaceFrontQuat(wr),r.quaternion.copy(wr).multiply(ii).multiply(wr.invert()),ii.copy(this._restRightEyeParentWorldQuat),n.quaternion.copy(r.quaternion).multiply(ii).premultiply(ii.invert()).multiply(this._restQuatRightEye))}lookAt(i){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ye.RAD2DEG*i.y,t=Ye.RAD2DEG*i.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(i){if(this.faceFront.distanceToSquared(jw)<.01)return i.identity();let[e,t]=ll(this.faceFront);return Ln.set(0,.5*Math.PI+e,t,"YZX"),i.setFromEuler(Ln)}};cl.type="bone";var qu=class{constructor(i,e,t,n,s){this.expressions=i,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=n,this.rangeMapVerticalUp=s}applyYawPitch(i,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),i<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-i))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(i)))}lookAt(i){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ye.RAD2DEG*i.y,t=Ye.RAD2DEG*i.x;this.applyYawPitch(e,t)}};qu.type="expression";var Kp=class{constructor(i,e){this.inputMaxValue=i,this.outputScale=e}map(i){return this.outputScale*gm(i/this.inputMaxValue)}},Zw=new Set(["1.0","1.0-beta"]),rl=.01,Kw=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(i,e){this.parser=i,this.helperRoot=e?.helperRoot}afterRoot(i){return ct(this,null,function*(){let e=i.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=i.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");i.userData.vrmLookAt=yield this._import(i,e,t)}})}_import(i,e,t){return ct(this,null,function*(){if(e==null||t==null)return null;let n=yield this._v1Import(i,e,t);if(n)return n;let s=yield this._v0Import(i,e,t);return s||null})}_v1Import(i,e,t){return ct(this,null,function*(){var n,s,r;let o=this.parser.json;if(!(((n=o.extensionsUsed)==null?void 0:n.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!Zw.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=l.lookAt;if(!h)return null;let u=h.type==="expression"?1:10,d=this._v1ImportRangeMap(h.rangeMapHorizontalInner,u),p=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,u),g=this._v1ImportRangeMap(h.rangeMapVerticalDown,u),y=this._v1ImportRangeMap(h.rangeMapVerticalUp,u),f;h.type==="expression"?f=new qu(t,d,p,g,y):f=new cl(e,d,p,g,y);let m=this._importLookAt(e,f);return m.offsetFromHeadBone.fromArray((r=h.offsetFromHeadBone)!=null?r:[0,.06,0]),m})}_v1ImportRangeMap(i,e){var t,n;let s=(t=i?.inputMaxValue)!=null?t:90,r=(n=i?.outputScale)!=null?n:e;return s<rl&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=rl),new Kp(s,r)}_v0Import(i,e,t){return ct(this,null,function*(){var n,s,r,o;let l=(n=this.parser.json.extensions)==null?void 0:n.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,u=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),p=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),g=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),y;c.lookAtTypeName==="BlendShape"?y=new qu(t,u,d,p,g):y=new cl(e,u,d,p,g);let f=this._importLookAt(e,y);return c.firstPersonBoneOffset?f.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):f.offsetFromHeadBone.set(0,.06,0),f.faceFront.set(0,0,-1),y instanceof cl&&y.faceFront.set(0,0,-1),f})}_v0ImportDegreeMap(i,e){var t,n;let s=i?.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=i?.xRange)!=null?t:90,o=(n=i?.yRange)!=null?n:e;return r<rl&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=rl),new Kp(r,o)}_importLookAt(i,e){let t=new qw(i,e);if(this.helperRoot){let n=new Bw(t);this.helperRoot.add(n),n.renderOrder=this.helperRoot.renderOrder}return t}};function Jw(i,e){return typeof i!="string"||i===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(i)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(i)||/^data:.*,.*$/i.test(i)||/^blob:.*$/i.test(i)?i:e+i)}var $w=new Set(["1.0","1.0-beta"]),Qw=class{get name(){return"VRMMetaLoaderPlugin"}constructor(i,e){var t,n,s;this.parser=i,this.needThumbnailImage=(t=e?.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(n=e?.acceptLicenseUrls)!=null?n:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e?.acceptV0Meta)!=null?s:!0}afterRoot(i){return ct(this,null,function*(){i.userData.vrmMeta=yield this._import(i)})}_import(i){return ct(this,null,function*(){let e=yield this._v1Import(i);if(e!=null)return e;let t=yield this._v0Import(i);return t??null})}_v1Import(i){return ct(this,null,function*(){var e,t,n;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!$w.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let u;return this.needThumbnailImage&&l.thumbnailImage!=null&&(u=(n=yield this._extractGLTFImage(l.thumbnailImage))!=null?n:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:u,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(i){return ct(this,null,function*(){var e;let n=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!n)return null;let s=n.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r??void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(i){return ct(this,null,function*(){var e;let n=(e=this.parser.json.images)==null?void 0:e[i];if(n==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${i}] of glTF as a thumbnail but the image doesn't exist`),null;let s=n.uri;if(n.bufferView!=null){let o=yield this.parser.getDependency("bufferView",n.bufferView),a=new Blob([o],{type:n.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${i}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new co().loadAsync(Jw(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},eb=class{constructor(i){this.scene=i.scene,this.meta=i.meta,this.humanoid=i.humanoid,this.expressionManager=i.expressionManager,this.firstPerson=i.firstPerson,this.lookAt=i.lookAt}update(i){this.humanoid.update(),this.lookAt&&this.lookAt.update(i),this.expressionManager&&this.expressionManager.update()}};var tb=class extends eb{constructor(i){super(i),this.materials=i.materials,this.springBoneManager=i.springBoneManager,this.nodeConstraintManager=i.nodeConstraintManager}update(i){super.update(i),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(i),this.materials&&this.materials.forEach(e=>{e.update&&e.update(i)})}},nb=Object.defineProperty,Jp=Object.getOwnPropertySymbols,ib=Object.prototype.hasOwnProperty,sb=Object.prototype.propertyIsEnumerable,$p=(i,e,t)=>e in i?nb(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,Qp=(i,e)=>{for(var t in e||(e={}))ib.call(e,t)&&$p(i,t,e[t]);if(Jp)for(var t of Jp(e))sb.call(e,t)&&$p(i,t,e[t]);return i},Rs=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),rb={"":3e3,srgb:3001};function ob(i,e){parseInt(ni,10)>=152?i.colorSpace=e:i.encoding=rb[e]}var ab=class{get pending(){return Promise.all(this._pendings)}constructor(i,e){this._parser=i,this._materialParams=e,this._pendings=[]}assignPrimitive(i,e){e!=null&&(this._materialParams[i]=e)}assignColor(i,e,t){if(e!=null){let n=new le().fromArray(e);t&&n.convertSRGBToLinear(),this._materialParams[i]=n}}assignTexture(i,e,t){return Rs(this,null,function*(){let n=Rs(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,i,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&ob(s,"srgb")}});return this._pendings.push(n),n})}assignTextureByIndex(i,e,t){return Rs(this,null,function*(){return this.assignTexture(i,e!=null?{index:e}:void 0,t)})}},lb=`// #define PHONG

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

}`,cb=`// #define PHONG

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
`,hb={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},em={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},ub={3e3:"",3001:"srgb"};function Lu(i){return parseInt(ni,10)>=152?i.colorSpace:ub[i.encoding]}var db=class extends Cn{constructor(i={}){var e;super({vertexShader:lb,fragmentShader:cb}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=$a,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=hb.None,this._outlineWidthMode=em.None,this._isOutline=!1,i.transparentWithZWrite&&(i.depthWrite=!0),delete i.transparentWithZWrite,i.fog=!0,i.lights=!0,i.clipping=!0,this.uniforms=jh.merge([ae.common,ae.normalmap,ae.emissivemap,ae.fog,ae.lights,{litFactor:{value:new le(1,1,1)},mapUvTransform:{value:new Le},colorAlpha:{value:1},normalMapUvTransform:{value:new Le},shadeColorFactor:{value:new le(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Le},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Le},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new le(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Le},parametricRimColorFactor:{value:new le(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Le},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new le(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Le},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Le},outlineWidthFactor:{value:0},outlineColorFactor:{value:new le(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Le},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=i.uniforms)!=null?e:{}]),this.setValues(i),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,n])=>`${t}:${n}`),this.matcapTexture?`matcapTextureColorSpace:${Lu(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${Lu(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${Lu(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let n=parseInt(ni,10),s=Object.entries(Qp(Qp({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,n<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(i){this.uniforms.litFactor.value=i}get map(){return this.uniforms.map.value}set map(i){this.uniforms.map.value=i}get normalMap(){return this.uniforms.normalMap.value}set normalMap(i){this.uniforms.normalMap.value=i}get normalScale(){return this.uniforms.normalScale.value}set normalScale(i){this.uniforms.normalScale.value=i}get emissive(){return this.uniforms.emissive.value}set emissive(i){this.uniforms.emissive.value=i}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(i){this.uniforms.emissiveIntensity.value=i}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(i){this.uniforms.emissiveMap.value=i}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(i){this.uniforms.shadeColorFactor.value=i}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(i){this.uniforms.shadeMultiplyTexture.value=i}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(i){this.uniforms.shadingShiftFactor.value=i}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(i){this.uniforms.shadingShiftTexture.value=i}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(i){this.uniforms.shadingShiftTextureScale.value=i}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(i){this.uniforms.shadingToonyFactor.value=i}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(i){this.uniforms.giEqualizationFactor.value=i}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(i){this.uniforms.matcapFactor.value=i}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(i){this.uniforms.matcapTexture.value=i}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(i){this.uniforms.parametricRimColorFactor.value=i}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(i){this.uniforms.rimMultiplyTexture.value=i}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(i){this.uniforms.rimLightingMixFactor.value=i}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(i){this.uniforms.parametricRimFresnelPowerFactor.value=i}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(i){this.uniforms.parametricRimLiftFactor.value=i}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(i){this.uniforms.outlineWidthMultiplyTexture.value=i}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(i){this.uniforms.outlineWidthFactor.value=i}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(i){this.uniforms.outlineColorFactor.value=i}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(i){this.uniforms.outlineLightingMixFactor.value=i}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(i){this.uniforms.uvAnimationMaskTexture.value=i}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(i){this.uniforms.uvAnimationScrollXOffset.value=i}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(i){this.uniforms.uvAnimationScrollYOffset.value=i}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(i){this.uniforms.uvAnimationRotationPhase.value=i}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(i){this._ignoreVertexColor=i,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(i){this._v0CompatShade=i,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(i){this._debugMode=i,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(i){this._outlineWidthMode=i,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(i){this._isOutline=i,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(i){this._uploadUniformsWorkaround(),this._updateUVAnimation(i)}copy(i){return super.copy(i),this.map=i.map,this.normalMap=i.normalMap,this.emissiveMap=i.emissiveMap,this.shadeMultiplyTexture=i.shadeMultiplyTexture,this.shadingShiftTexture=i.shadingShiftTexture,this.matcapTexture=i.matcapTexture,this.rimMultiplyTexture=i.rimMultiplyTexture,this.outlineWidthMultiplyTexture=i.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=i.uvAnimationMaskTexture,this.normalMapType=i.normalMapType,this.uvAnimationScrollXSpeedFactor=i.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=i.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=i.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=i.ignoreVertexColor,this.v0CompatShade=i.v0CompatShade,this.debugMode=i.debugMode,this.outlineWidthMode=i.outlineWidthMode,this.isOutline=i.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(i){this.uniforms.uvAnimationScrollXOffset.value+=i*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=i*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=i*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let i=parseInt(ni,10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:i,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===em.ScreenCoordinates}}_updateTextureMatrix(i,e){i.value&&(i.value.matrixAutoUpdate&&i.value.updateMatrix(),e.value.copy(i.value.matrix))}},fb=new Set(["1.0","1.0-beta"]),Cm=class hl{get name(){return hl.EXTENSION_NAME}constructor(e,t={}){var n,s,r,o;this.parser=e,this.materialType=(n=t.materialType)!=null?n:db,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Rs(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Rs(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let n=this._getMToonExtension(e);return n?this._extendMaterialParams(n,t):null}loadMesh(e){return Rs(this,null,function*(){var t;let n=this.parser,r=(t=n.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield n.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let h=l.children[c],u=o[c].material;u!=null&&this._setupPrimitive(h,u)}}return a})}_removeUnlitExtensionIfMToonExists(){let n=this.parser.json.materials;n?.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,n;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(n=o.extensions)==null?void 0:n[hl.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!fb.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${hl.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Rs(this,null,function*(){var n;delete t.metalness,delete t.roughness;let s=new ab(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(n=e.shadingShiftTexture)==null?void 0:n.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let n=this._getMToonExtension(t);if(n){let s=this._parseRenderOrder(n);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof sn)||!this._shouldGenerateOutline(t))return;e.material=[t];let n=t.clone();n.name+=" (Outline)",n.isOutline=!0,n.side=Bt,e.material.push(n);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,n=new Set;Array.isArray(t)?t.forEach(s=>n.add(s)):n.add(t);for(let s of n)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};Cm.EXTENSION_NAME="VRMC_materials_mtoon";var pb=Cm,mb=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),Im=class ju{get name(){return ju.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return mb(this,null,function*(){let n=this._getHDREmissiveMultiplierExtension(e);if(n==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=n.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,n;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(n=o.extensions)==null?void 0:n[ju.EXTENSION_NAME];if(a!=null)return a}};Im.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var gb=Im,yb=Object.defineProperty,_b=Object.defineProperties,vb=Object.getOwnPropertyDescriptors,tm=Object.getOwnPropertySymbols,xb=Object.prototype.hasOwnProperty,Mb=Object.prototype.propertyIsEnumerable,nm=(i,e,t)=>e in i?yb(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,si=(i,e)=>{for(var t in e||(e={}))xb.call(e,t)&&nm(i,t,e[t]);if(tm)for(var t of tm(e))Mb.call(e,t)&&nm(i,t,e[t]);return i},im=(i,e)=>_b(i,vb(e)),wb=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())});function br(i){return Math.pow(i,2.2)}var bb=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(i){var e;this.parser=i,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return wb(this,null,function*(){var i;let e=this.parser.json,t=(i=e.extensions)==null?void 0:i.VRM,n=t?.materialProperties;n&&(this._populateRenderQueueMap(n),n.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(i,e){var t,n,s,r,o,a,l,c,h,u,d,p,g,y,f,m,x,v,_,A,T,R,I,w,M,P,k,F,W,X,B,j,V,ee,ne,me,Be,qe,q,ie,ye,he,Ne,ze,$e,Mt,it,Tt,O,an,et,tt,De,yt,Pe;let C=(n=(t=i.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?n:!1,H=((s=i.floatProperties)==null?void 0:s._ZWrite)===1&&C,K=this._v0ParseRenderQueue(i),Q=(o=(r=i.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,Z=C?"BLEND":Q?"MASK":"OPAQUE",be=Q?(l=(a=i.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,_e=((h=(c=i.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,Ke=this._portTextureTransform(i),se=((d=(u=i.vectorProperties)==null?void 0:u._Color)!=null?d:[1,1,1,1]).map((N,re)=>re===3?N:br(N)),ve=(p=i.textureProperties)==null?void 0:p._MainTex,Oe=ve!=null?{index:ve,extensions:si({},Ke)}:void 0,He=(y=(g=i.floatProperties)==null?void 0:g._BumpScale)!=null?y:1,xe=(f=i.textureProperties)==null?void 0:f._BumpMap,st=xe!=null?{index:xe,scale:He,extensions:si({},Ke)}:void 0,je=((x=(m=i.vectorProperties)==null?void 0:m._EmissionColor)!=null?x:[0,0,0,1]).map(br),pt=(v=i.textureProperties)==null?void 0:v._EmissionMap,D=pt!=null?{index:pt,extensions:si({},Ke)}:void 0,ue=((A=(_=i.vectorProperties)==null?void 0:_._ShadeColor)!=null?A:[.97,.81,.86,1]).map(br),Y=(T=i.textureProperties)==null?void 0:T._ShadeTexture,J=Y!=null?{index:Y,extensions:si({},Ke)}:void 0,de=(I=(R=i.floatProperties)==null?void 0:R._ShadeShift)!=null?I:0,ce=(M=(w=i.floatProperties)==null?void 0:w._ShadeToony)!=null?M:.9;ce=Ye.lerp(ce,1,.5+.5*de),de=-de-(1-ce);let We=(k=(P=i.floatProperties)==null?void 0:P._IndirectLightIntensity)!=null?k:.1,At=We?1-We:void 0,Ot=(F=i.textureProperties)==null?void 0:F._SphereAdd,ut=Ot!=null?[1,1,1]:void 0,gn=Ot!=null?{index:Ot}:void 0,kn=(X=(W=i.floatProperties)==null?void 0:W._RimLightingMix)!=null?X:0,Nr=(B=i.textureProperties)==null?void 0:B._RimTexture,Fo=Nr!=null?{index:Nr,extensions:si({},Ke)}:void 0,li=((V=(j=i.vectorProperties)==null?void 0:j._RimColor)!=null?V:[0,0,0,1]).map(br),Or=(ne=(ee=i.floatProperties)==null?void 0:ee._RimFresnelPower)!=null?ne:1,Bo=(Be=(me=i.floatProperties)==null?void 0:me._RimLift)!=null?Be:0,Ho=["none","worldCoordinates","screenCoordinates"][(q=(qe=i.floatProperties)==null?void 0:qe._OutlineWidthMode)!=null?q:0],Li=(ye=(ie=i.floatProperties)==null?void 0:ie._OutlineWidth)!=null?ye:0;Li=.01*Li;let kr=(he=i.textureProperties)==null?void 0:he._OutlineWidthTexture,Ns=kr!=null?{index:kr,extensions:si({},Ke)}:void 0,Vo=((ze=(Ne=i.vectorProperties)==null?void 0:Ne._OutlineColor)!=null?ze:[0,0,0]).map(br),Vl=((Mt=($e=i.floatProperties)==null?void 0:$e._OutlineColorMode)!=null?Mt:0)===1?(Tt=(it=i.floatProperties)==null?void 0:it._OutlineLightingMix)!=null?Tt:1:0,zo=(O=i.textureProperties)==null?void 0:O._UvAnimMaskTexture,zl=zo!=null?{index:zo,extensions:si({},Ke)}:void 0,S=(et=(an=i.floatProperties)==null?void 0:an._UvAnimScrollX)!=null?et:0,U=(De=(tt=i.floatProperties)==null?void 0:tt._UvAnimScrollY)!=null?De:0;U!=null&&(U=-U);let z=(Pe=(yt=i.floatProperties)==null?void 0:yt._UvAnimRotation)!=null?Pe:0,G={specVersion:"1.0",transparentWithZWrite:H,renderQueueOffsetNumber:K,shadeColorFactor:ue,shadeMultiplyTexture:J,shadingShiftFactor:de,shadingToonyFactor:ce,giEqualizationFactor:At,matcapFactor:ut,matcapTexture:gn,rimLightingMixFactor:kn,rimMultiplyTexture:Fo,parametricRimColorFactor:li,parametricRimFresnelPowerFactor:Or,parametricRimLiftFactor:Bo,outlineWidthMode:Ho,outlineWidthFactor:Li,outlineWidthMultiplyTexture:Ns,outlineColorFactor:Vo,outlineLightingMixFactor:Vl,uvAnimationMaskTexture:zl,uvAnimationScrollXSpeedFactor:S,uvAnimationScrollYSpeedFactor:U,uvAnimationRotationSpeedFactor:z};return im(si({},e),{pbrMetallicRoughness:{baseColorFactor:se,baseColorTexture:Oe},normalTexture:st,emissiveTexture:D,emissiveFactor:je,alphaMode:Z,alphaCutoff:be,doubleSided:_e,extensions:{VRMC_materials_mtoon:G}})}_parseV0UnlitProperties(i,e){var t,n,s,r,o;let a=i.shader==="VRM/UnlitTransparentZWrite",l=i.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(i),h=i.shader==="VRM/UnlitCutout",u=l?"BLEND":h?"MASK":"OPAQUE",d=h?(n=(t=i.floatProperties)==null?void 0:t._Cutoff)!=null?n:.5:void 0,p=this._portTextureTransform(i),g=((r=(s=i.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(br),y=(o=i.textureProperties)==null?void 0:o._MainTex,f=y!=null?{index:y,extensions:si({},p)}:void 0,m={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:g,shadeMultiplyTexture:f};return im(si({},e),{pbrMetallicRoughness:{baseColorFactor:g,baseColorTexture:f},alphaMode:u,alphaCutoff:d,extensions:{VRMC_materials_mtoon:m}})}_portTextureTransform(i){var e,t,n,s,r;let o=(e=i.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o?.[0])!=null?t:0,(n=o?.[1])!=null?n:0],l=[(s=o?.[2])!=null?s:1,(r=o?.[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(i){var e,t;let n=i.shader==="VRM/UnlitTransparentZWrite",s=((e=i.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||n,r=((t=i.floatProperties)==null?void 0:t._ZWrite)===1||n,o=0;if(s){let a=i.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(i){let e=new Set,t=new Set;i.forEach(n=>{var s,r;let o=n.shader==="VRM/UnlitTransparentZWrite",a=((s=n.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||o,l=((r=n.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=n.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((n,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(n,r)}),Array.from(t).sort().forEach((n,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(n,r)})}},sm=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),es=new E,Du=class extends Rt{constructor(i){super(),this._attrPosition=new Ce(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(pp);let e=new Qe;e.setAttribute("position",this._attrPosition);let t=new rn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new qi(e,t),this.add(this._line),this.constraint=i}updateMatrixWorld(i){es.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,es.x,es.y,es.z),this.constraint.source&&es.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,es.x,es.y,es.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(i)}};function rm(i,e){return e.set(i.elements[12],i.elements[13],i.elements[14])}var Eb=new E,Sb=new E;function Tb(i,e){return i.decompose(Eb,e,Sb),e}function fl(i){return i.invert?i.invert():i.inverse(),i}var Ju=class{constructor(i,e){this.destination=i,this.source=e,this.weight=1}},Ab=new E,Rb=new E,Cb=new E,Ib=new oe,Pb=new oe,Lb=new oe,Db=class extends Ju{get aimAxis(){return this._aimAxis}set aimAxis(i){this._aimAxis=i,this._v3AimAxis.set(i==="PositiveX"?1:i==="NegativeX"?-1:0,i==="PositiveY"?1:i==="NegativeY"?-1:0,i==="PositiveZ"?1:i==="NegativeZ"?-1:0)}get dependencies(){let i=new Set([this.source]);return this.destination.parent&&i.add(this.destination.parent),i}constructor(i,e){super(i,e),this._aimAxis="PositiveX",this._v3AimAxis=new E(1,0,0),this._dstRestQuat=new oe}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let i=Ib.identity(),e=Pb.identity();this.destination.parent&&(Tb(this.destination.parent.matrixWorld,i),fl(e.copy(i)));let t=Ab.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(i),n=rm(this.source.matrixWorld,Rb).sub(rm(this.destination.matrixWorld,Cb)).normalize(),s=Lb.setFromUnitVectors(t,n).premultiply(e).multiply(i).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};function Ub(i,e){let t=[i],n=i.parent;for(;n!==null;)t.unshift(n),n=n.parent;t.forEach(s=>{e(s)})}var Nb=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(i){this._constraints.add(i);let e=this._objectConstraintsMap.get(i.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(i.destination,e)),e.add(i)}deleteConstraint(i){this._constraints.delete(i),this._objectConstraintsMap.get(i.destination).delete(i)}setInitState(){let i=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,i,e,n=>n.setInitState())}update(){let i=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,i,e,n=>n.update())}_processConstraint(i,e,t,n){if(t.has(i))return;if(e.has(i))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(i);let s=i.dependencies;for(let r of s)Ub(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,n)});n(i),t.add(i)}},Ob=new oe,kb=new oe,Fb=class extends Ju{get dependencies(){return new Set([this.source])}constructor(i,e){super(i,e),this._dstRestQuat=new oe,this._invSrcRestQuat=new oe}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),fl(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let i=Ob.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=kb.copy(this._dstRestQuat).multiply(i);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},Bb=new E,Hb=new oe,Vb=new oe,zb=class extends Ju{get rollAxis(){return this._rollAxis}set rollAxis(i){this._rollAxis=i,this._v3RollAxis.set(i==="X"?1:0,i==="Y"?1:0,i==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(i,e){super(i,e),this._rollAxis="X",this._v3RollAxis=new E(1,0,0),this._dstRestQuat=new oe,this._invDstRestQuat=new oe,this._invSrcRestQuatMulDstRestQuat=new oe}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),fl(this._invDstRestQuat.copy(this._dstRestQuat)),fl(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let i=Hb.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=Bb.copy(this._v3RollAxis).applyQuaternion(i),n=Vb.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(i);this.destination.quaternion.copy(this._dstRestQuat).slerp(n,this.weight)}},Gb=new Set(["1.0","1.0-beta"]),Pm=class xo{get name(){return xo.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return sm(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return sm(this,null,function*(){var t;let n=this.parser.json;if(!(((t=n.extensionsUsed)==null?void 0:t.indexOf(xo.EXTENSION_NAME))!==-1))return null;let r=new Nb,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let h=n.nodes[l],u=(c=h?.extensions)==null?void 0:c[xo.EXTENSION_NAME];if(u==null)return;let d=u.specVersion;if(!Gb.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${xo.EXTENSION_NAME} specVersion "${d}"`);return}let p=u.constraint;if(p.roll!=null){let g=this._importRollConstraint(a,o,p.roll);r.addConstraint(g)}else if(p.aim!=null){let g=this._importAimConstraint(a,o,p.aim);r.addConstraint(g)}else if(p.rotation!=null){let g=this._importRotationConstraint(a,o,p.rotation);r.addConstraint(g)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,n){let{source:s,rollAxis:r,weight:o}=n,a=t[s],l=new zb(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new Du(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,n){let{source:s,aimAxis:r,weight:o}=n,a=t[s],l=new Db(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new Du(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,n){let{source:s,weight:r}=n,o=t[s],a=new Fb(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new Du(a);this.helperRoot.add(l)}return a}};Pm.EXTENSION_NAME="VRMC_node_constraint";var Wb=Pm,ol=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),$u=class{},Uu=new E,Ts=new E,Lm=class extends $u{get type(){return"capsule"}constructor(i){var e,t,n,s;super(),this.offset=(e=i?.offset)!=null?e:new E(0,0,0),this.tail=(t=i?.tail)!=null?t:new E(0,0,0),this.radius=(n=i?.radius)!=null?n:0,this.inside=(s=i?.inside)!=null?s:!1}calculateCollision(i,e,t,n){Uu.setFromMatrixPosition(i),Ts.subVectors(this.tail,this.offset).applyMatrix4(i),Ts.sub(Uu);let s=Ts.lengthSq();n.copy(e).sub(Uu);let r=Ts.dot(n);r<=0||(s<=r||Ts.multiplyScalar(r/s),n.sub(Ts));let o=n.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(n.multiplyScalar(1/o),this.inside&&n.negate()),a}},Nu=new E,om=new Le,Dm=class extends $u{get type(){return"plane"}constructor(i){var e,t;super(),this.offset=(e=i?.offset)!=null?e:new E(0,0,0),this.normal=(t=i?.normal)!=null?t:new E(0,0,1)}calculateCollision(i,e,t,n){n.setFromMatrixPosition(i),n.negate().add(e),om.getNormalMatrix(i),Nu.copy(this.normal).applyNormalMatrix(om).normalize();let s=n.dot(Nu)-t;return n.copy(Nu),s}},Xb=new E,Um=class extends $u{get type(){return"sphere"}constructor(i){var e,t,n;super(),this.offset=(e=i?.offset)!=null?e:new E(0,0,0),this.radius=(t=i?.radius)!=null?t:0,this.inside=(n=i?.inside)!=null?n:!1}calculateCollision(i,e,t,n){n.subVectors(e,Xb.setFromMatrixPosition(i));let s=n.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(n.multiplyScalar(1/s),this.inside&&n.negate()),r}},ri=new E,Yb=class extends Qe{constructor(i){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._currentTail=new E,this._shape=i,this._attrPos=new Ce(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,i=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),i=!0);let t=ri.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),i=!0),i&&this._buildPosition()}_buildPosition(){ri.copy(this._currentTail).sub(this._currentOffset);let i=ri.length()/this._currentRadius;for(let n=0;n<=16;n++){let s=n/16*Math.PI;this._attrPos.setXYZ(n,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+n,i+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+n,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+n,i+Math.sin(s),0,Math.cos(s))}for(let n=0;n<32;n++){let s=n/16*Math.PI;this._attrPos.setXYZ(68+n,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+n,i,Math.sin(s),Math.cos(s))}let e=Math.atan2(ri.y,Math.sqrt(ri.x*ri.x+ri.z*ri.z)),t=-Math.atan2(ri.z,ri.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<34;i++){let e=(i+1)%34;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(68+i*2,34+i,34+e)}for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(136+i*2,68+i,68+e),this._attrIndex.setXY(200+i*2,100+i,100+e)}this._attrIndex.needsUpdate=!0}},qb=class extends Qe{constructor(i){super(),this.worldScale=1,this._currentOffset=new E,this._currentNormal=new E,this._shape=i,this._attrPos=new Ce(new Float32Array(6*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),i=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),i=!0),i&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},jb=class extends Qe{constructor(i){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._shape=i,this._attrPos=new Ce(new Float32Array(32*3*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(64*3),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,i=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<32;i++){let e=i/16*Math.PI;this._attrPos.setXYZ(i,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+i,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+i,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(64+i*2,32+i,32+e),this._attrIndex.setXY(128+i*2,64+i,64+e)}this._attrIndex.needsUpdate=!0}},Zb=new E,Ou=class extends Rt{constructor(i){if(super(),this.matrixAutoUpdate=!1,this.collider=i,this.collider.shape instanceof Um)this._geometry=new jb(this.collider.shape);else if(this.collider.shape instanceof Lm)this._geometry=new Yb(this.collider.shape);else if(this.collider.shape instanceof Dm)this._geometry=new qb(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new rn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Mn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(i){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=Zb.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(i)}},Kb=class extends Qe{constructor(i){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new E,this._springBone=i,this._attrPos=new Ce(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,i=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<32;i++){let e=i/16*Math.PI;this._attrPos.setXYZ(i,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+i,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+i,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(64+i*2,32+i,32+e),this._attrIndex.setXY(128+i*2,64+i,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Jb=new E,$b=class extends Rt{constructor(i){super(),this.matrixAutoUpdate=!1,this.springBone=i,this._geometry=new Kb(this.springBone);let e=new rn({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Mn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(i){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=Jb.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(i)}},Qb=new E(1,0,0),eE=new E(0,1,0),tE=new E(0,-1,0),ku=new oe,Qu=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new oe,this._totalRotationCache=new oe,this._totalRotationInvCache=new oe}internalPrecalcRotation(i,e){e.equals(tE)?ku.setFromAxisAngle(Qb,Math.PI):ku.setFromUnitVectors(eE,e),this._totalRotationCache.copy(i).multiply(ku).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},nE=Math.sqrt(Number.EPSILON),Nm=class extends Qu{constructor(i){var e,t;super(),this.angle=Ye.clamp((e=i?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=i?.rotation)!=null?t:new oe}calculateLimit(i){i.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(i.y<e){t=!0;let n=1-i.y*i.y;if(n<nE)i.x=0,i.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/n);i.x*=s,i.z*=s}i.y=e}return i.applyQuaternion(this._totalRotationCache),t}},ul=4,un=4*ul,iE=class extends Qe{constructor(i){super(),this._limit=i,this._currentAngle=i.angle,this._attrPos=new Ce(new Float32Array(3*(un+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(2*(un+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let i=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,i=!0),i&&this._buildPosition()}_buildPosition(){let i=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<un;t++){let n=2*Math.PI*(t/un);this._attrPos.setXYZ(t,e*Math.cos(n),i,e*Math.sin(n))}this._attrPos.setXYZ(un,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<un;i++){let e=(i+1)%un;this._attrIndex.setXY(i*2,i,e)}this._attrIndex.setXY(un*2,un,0),this._attrIndex.setXY(un*2+2,un,ul),this._attrIndex.setXY(un*2+4,un,2*ul),this._attrIndex.setXY(un*2+6,un,3*ul),this._attrIndex.needsUpdate=!0}},sE=Math.sqrt(Number.EPSILON),Om=class extends Qu{constructor(i){var e,t;super(),this.angle=Ye.clamp((e=i?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=i?.rotation)!=null?t:new oe}calculateLimit(i){i.applyQuaternion(this._totalRotationInvCache);let e=!1,t=i.y*i.y+i.z*i.z;if(t<sE)e=!0,i.set(0,1,0);else{if(i.x!==0){e=!0;let s=1/Math.sqrt(t);i.set(0,i.y*s,i.z*s)}let n=Math.cos(this.angle);if(i.y<n){e=!0;let s=Math.sqrt(1-n*n),r=i.z<0?-1:1;i.y=n,i.z=s*r}}return i.applyQuaternion(this._totalRotationCache),e}},Zn=17,rE=class extends Qe{constructor(i){super(),this._limit=i,this._currentAngle=i.angle,this._attrPos=new Ce(new Float32Array(3*(Zn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(2*(Zn+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let i=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<Zn;i++){let e=this._currentAngle*(2*(i/(Zn-1))-1);this._attrPos.setXYZ(i,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(Zn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<Zn-1;i++)this._attrIndex.setXY(i*2,i,i+1);this._attrIndex.setXY(Zn*2-2,Zn-1,Zn),this._attrIndex.setXY(Zn*2,Zn,0),this._attrIndex.needsUpdate=!0}},am=Math.sqrt(Number.EPSILON),km=class extends Qu{constructor(i){var e,t,n;super(),this.pitch=Ye.clamp((e=i?.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=Ye.clamp((t=i?.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(n=i?.rotation)!=null?n:new oe}calculateLimit(i){i.applyQuaternion(this._totalRotationInvCache);let e=!1,t;i.y<-1+am?t=Math.PI:Math.abs(i.x)>1-am?t=0:t=Math.atan2(i.z,i.y);let n=Math.asin(Ye.clamp(i.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(n)>this.yaw&&(e=!0,n=this.yaw*Math.sign(n));let s=Math.cos(n),r=Math.sin(n);return i.set(r,s*Math.cos(t),s*Math.sin(t)),i.applyQuaternion(this._totalRotationCache),e}},ke=17,oE=class extends Qe{constructor(i){super(),this._limit=i,this._currentPitch=i.pitch,this._currentYaw=i.yaw,this._attrPos=new Ce(new Float32Array(3*(ke+4*(ke-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ce(new Uint16Array(2*(5*(ke-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let i=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,i=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<ke;i++){let e=this._currentPitch*(2*(i/(ke-1))-1);this._attrPos.setXYZ(i,0,Math.cos(e),Math.sin(e))}{let i=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<ke-1;t++){let n=this._currentPitch*(2*(t/(ke-1))-1),s=Math.cos(n),r=Math.sin(n);this._attrPos.setXYZ(ke+t,e,i*s,i*r),this._attrPos.setXYZ(ke+2*(ke-1)+t,-e,i*s,-i*r)}}{let i=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<ke-1;t++){let n=this._currentYaw*(2*(t/(ke-1))-1),s=Math.cos(n),r=Math.sin(n);this._attrPos.setXYZ(ke+ke-1+t,-r,s*i,s*e),this._attrPos.setXYZ(ke+3*(ke-1)+t,r,s*i,-s*e)}}this._attrPos.setXYZ(ke+4*(ke-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<ke-1;i++)this._attrIndex.setXY(i*2,i,i+1);for(let i=0;i<4*(ke-1);i++){let e=(i+1)%(4*(ke-1));this._attrIndex.setXY(2*(ke-1+i),ke+i,ke+e)}this._attrIndex.setXY(2*(5*(ke-1)),ke+4*(ke-1),0),this._attrIndex.setXY(2*(5*(ke-1)+1),ke+4*(ke-1),ke-1),this._attrIndex.setXY(2*(5*(ke-1)+2),ke+4*(ke-1),ke),this._attrIndex.setXY(2*(5*(ke-1)+3),ke+4*(ke-1),ke+(ke-1)),this._attrIndex.setXY(2*(5*(ke-1)+4),ke+4*(ke-1),ke+2*(ke-1)),this._attrIndex.setXY(2*(5*(ke-1)+5),ke+4*(ke-1),ke+3*(ke-1)),this._attrIndex.needsUpdate=!0}},lm=new E,cm=new E,Fu=class extends Rt{constructor(i,e){if(super(),this.matrixAutoUpdate=!1,this.limit=i,this.joint=e,this.limit instanceof Nm)this._geometry=new iE(this.limit);else if(this.limit instanceof Om)this._geometry=new rE(this.limit);else if(this.limit instanceof km)this._geometry=new oE(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new rn({color:65535,depthTest:!1,depthWrite:!1});this._line=new Mn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(i){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(lm),cm.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(lm,this.limit.internalTotalRotationCache,cm),this._geometry.update(),super.updateMatrixWorld(i)}},Bu=class extends lt{constructor(i){super(),this.colliderMatrix=new we,this.shape=i}updateWorldMatrix(i,e){super.updateWorldMatrix(i,e),aE(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function aE(i,e,t){let n=e.elements;i.copy(e),t&&(i.elements[12]=n[0]*t.x+n[4]*t.y+n[8]*t.z+n[12],i.elements[13]=n[1]*t.x+n[5]*t.y+n[9]*t.z+n[13],i.elements[14]=n[2]*t.x+n[6]*t.y+n[10]*t.z+n[14])}var lE=new we;function cE(i){return i.invert?i.invert():i.getInverse(lE.copy(i)),i}var hE=class{constructor(i){this._inverseCache=new we,this._shouldUpdateInverse=!0,this.matrix=i;let e={set:(t,n,s)=>(this._shouldUpdateInverse=!0,t[n]=s,!0)};this._originalElements=i.elements,i.elements=new Proxy(i.elements,e)}get inverse(){return this._shouldUpdateInverse&&(cE(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},uE=new E,dE=new E;function fE(i,e){return i.matrixWorld.decompose(uE,e,dE),e}var Hu=new we,Er=new E,_o=new E,al=new oe,Vu=new we,hm=new we,vo=new E,As=new E,pE=class{constructor(i,e,t={},n=[]){this._currentTail=new E,this._prevTail=new E,this._boneAxis=new E,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new we,this._initialLocalRotation=new oe,this._initialLocalChildPosition=new E;var s,r,o,a,l,c;this.bone=i,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new E(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=n}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let i=new Set,e=this.bone.parent;e&&i.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++)i.add(this.colliderGroups[t].colliders[n]);return i}get center(){return this._center}set center(i){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=i,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new hE(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:Hu}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let i=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(i),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let i=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(i),this._prevTail.copy(this._currentTail)}update(i){var e;if(i<=0)return;this._calcWorldSpaceBoneLength(),Vu.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),hm.copy(Vu).invert(),vo.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?fE(this.bone.parent,al):al.identity(),al.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(al,this._boneAxis));let t=_o.copy(this._boneAxis).transformDirection(Vu);As.copy(this._currentTail).add(Er.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*i).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*i),As.sub(vo).normalize(),(e=this.limit)==null||e.calculateLimit(As),As.multiplyScalar(this._worldSpaceBoneLength).add(vo),this._collision(As),this._prevTail.copy(this._currentTail),this._currentTail.copy(As).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,Er.copy(As).applyMatrix4(hm).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(i){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++){let s=this.colliderGroups[t].colliders[n],r=s.shape.calculateCollision(s.colliderMatrix,i,this.settings.hitRadius,Er);r<0&&(i.addScaledVector(Er,-r),i.sub(vo).normalize(),(e=this.limit)==null||e.calculateLimit(i),i.multiplyScalar(this._worldSpaceBoneLength).add(vo))}}_calcWorldSpaceBoneLength(){Er.setFromMatrixPosition(this.bone.matrixWorld),this.child?_o.setFromMatrixPosition(this.child.matrixWorld):(_o.copy(this._initialLocalChildPosition),_o.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Er.sub(_o).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:Hu}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:Hu}};function mE(i,e){let t=[],n=i;for(;n!==null;)t.unshift(n),n=n.parent;t.forEach(s=>{e(s)})}function Zu(i,e){i.children.forEach(t=>{e(t)||Zu(t,e)})}function gE(i){var e;let t=new Map;for(let n of i){let s=n;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===i.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}var um=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let i=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{i.add(t)})}),Array.from(i)}get colliders(){let i=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{i.add(t)})}),Array.from(i)}addJoint(i){this._joints.add(i);let e=this._objectSpringBonesMap.get(i.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(i.bone,e)),e.add(i),this._isSortedJointsDirty=!0}addSpringBone(i){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(i)}deleteJoint(i){this._joints.delete(i),this._objectSpringBonesMap.get(i.bone).delete(i),this._isSortedJointsDirty=!0}deleteSpringBone(i){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(i)}setInitState(){this._sortJoints();for(let i=0;i<this._sortedJoints.length;i++){let e=this._sortedJoints[i];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let i=0;i<this._sortedJoints.length;i++){let e=this._sortedJoints[i];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(i){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(i),Zu(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let i=[],e=new Set,t=new Set,n=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,i,n);this._sortedJoints=i;let s=gE(n);this._ancestors=[],s&&(this._ancestors.push(s),Zu(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(i,e,t,n,s){if(t.has(i))return;if(e.has(i)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(i);let r=i.dependencies;for(let o of r){let a=!1,l=null;mE(o,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let u of h)a=!0,this._insertJointSort(u,e,t,n,s);else a||(l=c)}),l&&s.add(l)}n.push(i),t.add(i)}_relevantChildrenUpdated(i){var e,t;return((t=(e=this._objectSpringBonesMap.get(i))==null?void 0:e.size)!=null?t:0)>0?!0:(i.updateWorldMatrix(!1,!1),!1)}},dm="VRMC_springBone_extended_collider",zu="VRMC_springBone_limit",yE=new Set(["1.0","1.0-beta"]),_E=new Set(["1.0"]),vE=new Set(["1.0","1.0-draft"]),Fm=class Tr{get name(){return Tr.EXTENSION_NAME}constructor(e,t){var n,s;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(n=t?.useExtendedColliders)!=null?n:!0,this.useLimits=(s=t?.useLimits)!=null?s:!0}afterRoot(e){return ol(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return ol(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let n=yield this._v0Import(e);return n??null})}_v1Import(e){return ol(this,null,function*(){var t,n,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Tr.EXTENSION_NAME))!==-1))return null;let c=new um,h=yield e.parser.getDependencies("node"),u=(n=a.extensions)==null?void 0:n[Tr.EXTENSION_NAME];if(!u)return null;let d=u.specVersion;if(!yE.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Tr.EXTENSION_NAME} specVersion "${d}"`),null;let p=(s=u.colliders)==null?void 0:s.map((y,f)=>{var m,x,v,_,A,T,R,I,w,M,P,k,F,W,X;let B=h[y.node];if(B==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${f} attempted to reference a node #${y.node} but not found. Skipping the collider`),null;let j=y.shape,V=(m=y.extensions)==null?void 0:m[dm];if(this.useExtendedColliders&&V!=null){let ee=V.specVersion;if(!_E.has(ee))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${dm} specVersion "${ee}". Fallbacking to the ${Tr.EXTENSION_NAME} definition`);else{let ne=V.shape;if(ne.sphere)return this._importSphereCollider(B,{offset:new E().fromArray((x=ne.sphere.offset)!=null?x:[0,0,0]),radius:(v=ne.sphere.radius)!=null?v:0,inside:(_=ne.sphere.inside)!=null?_:!1});if(ne.capsule)return this._importCapsuleCollider(B,{offset:new E().fromArray((A=ne.capsule.offset)!=null?A:[0,0,0]),radius:(T=ne.capsule.radius)!=null?T:0,tail:new E().fromArray((R=ne.capsule.tail)!=null?R:[0,0,0]),inside:(I=ne.capsule.inside)!=null?I:!1});if(ne.plane)return this._importPlaneCollider(B,{offset:new E().fromArray((w=ne.plane.offset)!=null?w:[0,0,0]),normal:new E().fromArray((M=ne.plane.normal)!=null?M:[0,0,1])})}}if(j.sphere)return this._importSphereCollider(B,{offset:new E().fromArray((P=j.sphere.offset)!=null?P:[0,0,0]),radius:(k=j.sphere.radius)!=null?k:0,inside:!1});if(j.capsule)return this._importCapsuleCollider(B,{offset:new E().fromArray((F=j.capsule.offset)!=null?F:[0,0,0]),radius:(W=j.capsule.radius)!=null?W:0,tail:new E().fromArray((X=j.capsule.tail)!=null?X:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${f} has no valid shape. Skipping the collider`)}),g=(r=u.colliderGroups)==null?void 0:r.map((y,f)=>{var m;return{colliders:((m=y.colliders)!=null?m:[]).map(v=>{let _=p?.[v];return _??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${f} attempted to reference a collider #${v} but not found. Skipping the collider`),null)}).filter(v=>v!=null),name:y.name}});return(o=u.springs)==null||o.forEach((y,f)=>{var m;let x=y.joints;if(x==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${f} has no joints. Skipping the spring`);return}let v=(m=y.colliderGroups)==null?void 0:m.map(T=>{let R=g?.[T];return R??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${f} attempted to reference a collider group #${T} but not found. Skipping the collider group`),null)}).filter(T=>T!=null),_=y.center!=null?h[y.center]:void 0,A;x.forEach(T=>{if(A){let R=A.node,I=h[R],w=T.node,M=h[w],P={hitRadius:A.hitRadius,dragForce:A.dragForce,gravityPower:A.gravityPower,stiffness:A.stiffness,gravityDir:A.gravityDir!=null?new E().fromArray(A.gravityDir):void 0},k=this._importJoint(I,M,P,v);_&&(k.center=_);let F=this._tryImportLimitFromSchema(k,A);F&&(k.limit=F),c.addJoint(k)}A=T})}),c.setInitState(),c})}_v0Import(e){return ol(this,null,function*(){var t,n,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(n=r.extensions)==null?void 0:n.VRM,l=a?.secondaryAnimation;if(!l)return null;let c=l?.boneGroups;if(!c)return null;let h=new um,u=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((p,g)=>{var y;let f=u[p.node];return f==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a node #${p.node} but not found. Skipping the collider group`),null):{colliders:((y=p.colliders)!=null?y:[]).map((x,v)=>{var _,A,T;let R=new E(0,0,0);return x.offset&&R.set((_=x.offset.x)!=null?_:0,(A=x.offset.y)!=null?A:0,x.offset.z?-x.offset.z:0),this._importSphereCollider(f,{offset:R,radius:(T=x.radius)!=null?T:0,inside:!1})})}});return c?.forEach((p,g)=>{let y=p.bones;y&&y.forEach(f=>{var m,x,v,_;let A=u[f];if(A==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${g} attempted to reference a node #${f} but not found. Skipping the node`);return}let T=new E;p.gravityDir?T.set((m=p.gravityDir.x)!=null?m:0,(x=p.gravityDir.y)!=null?x:0,(v=p.gravityDir.z)!=null?v:0):T.set(0,-1,0);let R=p.center!=null?u[p.center]:void 0,I={hitRadius:p.hitRadius,dragForce:p.dragForce,gravityPower:p.gravityPower,stiffness:p.stiffiness,gravityDir:T},w=(_=p.colliderGroups)==null?void 0:_.map(M=>{let P=d?.[M];return P??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${M} but not found. Skipping the collider group`),null)}).filter(M=>M!=null);A.traverse(M=>{var P;let k=(P=M.children[0])!=null?P:null,F=this._importJoint(M,k,I,w);R&&(F.center=R),h.addJoint(F)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,n,s){let r=new pE(e,t,n,s);if(this.jointHelperRoot){let o=new $b(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let n=new Um(t),s=new Bu(n);if(e.add(s),this.colliderHelperRoot){let r=new Ou(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let n=new Lm(t),s=new Bu(n);if(e.add(s),this.colliderHelperRoot){let r=new Ou(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let n=new Dm(t),s=new Bu(n);if(e.add(s),this.colliderHelperRoot){let r=new Ou(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let n=new Nm(t);if(this.limitHelperRoot){let s=new Fu(n,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitHinge(e,t){let n=new Om(t);if(this.limitHelperRoot){let s=new Fu(n,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitSpherical(e,t){let n=new km(t);if(this.limitHelperRoot){let s=new Fu(n,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return n}_tryImportLimitFromSchema(e,t){var n,s,r,o;if(!this.useLimits)return;let a=(n=t.extensions)==null?void 0:n[zu];if(a!=null){let l=a.specVersion;if(!vE.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${zu} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${zu}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new oe().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new oe().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new oe().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};Fm.EXTENSION_NAME="VRMC_springBone";var xE=Fm,Bm=class{get name(){return"VRMLoaderPlugin"}constructor(i,e){var t,n,s,r,o,a,l,c,h,u;this.parser=i;let d=e?.helperRoot,p=e?.autoUpdateHumanBones;this.expressionPlugin=(t=e?.expressionPlugin)!=null?t:new Tw(i),this.firstPersonPlugin=(n=e?.firstPersonPlugin)!=null?n:new Rw(i),this.humanoidPlugin=(s=e?.humanoidPlugin)!=null?s:new Nw(i,{helperRoot:d,autoUpdateHumanBones:p}),this.lookAtPlugin=(r=e?.lookAtPlugin)!=null?r:new Kw(i,{helperRoot:d}),this.metaPlugin=(o=e?.metaPlugin)!=null?o:new Qw(i),this.mtoonMaterialPlugin=(a=e?.mtoonMaterialPlugin)!=null?a:new pb(i),this.materialsHDREmissiveMultiplierPlugin=(l=e?.materialsHDREmissiveMultiplierPlugin)!=null?l:new gb(i),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new bb(i),this.springBonePlugin=(h=e?.springBonePlugin)!=null?h:new xE(i,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(u=e?.nodeConstraintPlugin)!=null?u:new Wb(i,{helperRoot:d})}beforeRoot(){return il(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(i){return il(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(i)})}getMaterialType(i){let e=this.mtoonMaterialPlugin.getMaterialType(i);return e??null}extendMaterialParams(i,e){return il(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(i,e),yield this.mtoonMaterialPlugin.extendMaterialParams(i,e)})}afterRoot(i){return il(this,null,function*(){yield this.metaPlugin.afterRoot(i),yield this.humanoidPlugin.afterRoot(i),yield this.expressionPlugin.afterRoot(i),yield this.lookAtPlugin.afterRoot(i),yield this.firstPersonPlugin.afterRoot(i),yield this.springBonePlugin.afterRoot(i),yield this.nodeConstraintPlugin.afterRoot(i),yield this.mtoonMaterialPlugin.afterRoot(i);let e=i.userData.vrmMeta,t=i.userData.vrmHumanoid;if(e&&t){let n=new tb({scene:i.scene,expressionManager:i.userData.vrmExpressionManager,firstPerson:i.userData.vrmFirstPerson,humanoid:t,lookAt:i.userData.vrmLookAt,meta:e,materials:i.userData.vrmMToonMaterials,springBoneManager:i.userData.vrmSpringBoneManager,nodeConstraintManager:i.userData.vrmNodeConstraintManager});i.userData.vrm=n}})}};function ME(i){let e=new Set;return i.traverse(t=>{if(!t.isMesh)return;let n=t;e.add(n)}),e}function fm(i,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return i[o.index]}let n=new Float32Array(i[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=i[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)n[c*3+0]+=a.getX(c)*l,n[c*3+1]+=a.getY(c)*l,n[c*3+2]+=a.getZ(c)*l}return new Ce(n,3)}function wE(i){var e;let t=ME(i.scene),n=new Map,s=(e=i.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof dl){if(l.weight!==0)for(let c of l.primitives){let h=n.get(c);h==null&&(h=new Map,n.set(c,h));let u=h.get(r);u==null&&(u=new Set,h.set(r,u)),u.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=n.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,h=a.position!=null,u=a.normal!=null,d={},p={},g=[];if(h||u){h&&(d.position=[]),u&&(d.normal=[]);let y=0;for(let[f,m]of o)h&&(d.position[y]=fm(a.position,m,c)),u&&(d.normal[y]=fm(a.normal,m,c)),s?.[f].addBind(new dl({index:y,weight:1,primitives:[r]})),p[f]=y,g.push(0),y++}l.morphAttributes=d,r.morphTargetDictionary=p,r.morphTargetInfluences=g}}function pl(i,e,t){if(i.getComponent)return i.getComponent(e,t);{let n=i.array[e*i.itemSize+t];return i.normalized&&(n=Ye.denormalize(n,i.array)),n}}function Hm(i,e,t,n){i.setComponent?i.setComponent(e,t,n):(i.normalized&&(n=Ye.normalize(n,i.array)),i.array[e*i.itemSize+t]=n)}function bE(i){var e;let t=EE(i),n=new Set;for(let u of t)n.has(u.geometry)&&(u.geometry=IE(u.geometry)),n.add(u.geometry);let s=new Map;for(let u of n){let d=u.getAttribute("skinIndex"),p=(e=s.get(d))!=null?e:new Map;s.set(d,p);let g=u.getAttribute("skinWeight"),y=SE(d,g);p.set(g,y)}let r=new Map;for(let u of t){let d=TE(u,s);r.set(u,d)}let o=[];for(let[u,d]of r){let p=!1;for(let g of o)if(AE(d,g.boneInverseMap)){p=!0,g.meshes.add(u);for(let[f,m]of d)g.boneInverseMap.set(f,m);break}p||o.push({boneInverseMap:d,meshes:new Set([u])})}let a=new Map,l=new Gu,c=new Gu,h=new Gu;for(let u of o){let{boneInverseMap:d,meshes:p}=u,g=Array.from(d.keys()),y=Array.from(d.values()),f=new ti(g,y),m=c.getOrCreate(f);for(let x of p){let v=x.geometry.getAttribute("skinIndex"),_=l.getOrCreate(v),A=x.skeleton.bones,T=A.map(w=>h.getOrCreate(w)).join(","),R=`${_};${m};${T}`,I=a.get(R);I==null&&(I=v.clone(),RE(I,A,g),a.set(R,I)),x.geometry.setAttribute("skinIndex",I)}for(let x of p)x.bind(f,new we)}}function EE(i){let e=new Set;return i.traverse(t=>{if(!t.isSkinnedMesh)return;let n=t;e.add(n)}),e}function SE(i,e){let t=new Set;for(let n=0;n<i.count;n++)for(let s=0;s<i.itemSize;s++){let r=pl(i,n,s);pl(e,n,s)!==0&&t.add(r)}return t}function TE(i,e){let t=new Map,n=i.skeleton,s=i.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a?.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(n.bones[c],n.boneInverses[c]);return t}function AE(i,e){for(let[t,n]of i.entries()){let s=e.get(t);if(s!=null&&!CE(n,s))return!1}return!0}function RE(i,e,t){let n=new Map;for(let r of e)n.set(r,n.size);let s=new Map;for(let[r,o]of t.entries()){let a=n.get(o);s.set(a,r)}for(let r=0;r<i.count;r++)for(let o=0;o<i.itemSize;o++){let a=pl(i,r,o),l=s.get(a);Hm(i,r,o,l)}i.needsUpdate=!0}function CE(i,e,t){if(t=t||1e-4,i.elements.length!=e.elements.length)return!1;for(let n=0,s=i.elements.length;n<s;n++)if(Math.abs(i.elements[n]-e.elements[n])>t)return!1;return!0}var Gu=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(i){return this._objectIndexMap.get(i)}getOrCreate(i){let e=this._objectIndexMap.get(i);return e==null&&(e=this._index,this._objectIndexMap.set(i,e),this._index++),e}};function IE(i){var e,t,n,s;let r=new Qe;r.name=i.name,r.setIndex(i.index);for(let[o,a]of Object.entries(i.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(i.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=i.morphTargetsRelative,r.groups=[];for(let o of i.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=i.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(n=i.boundingBox)==null?void 0:n.clone())!=null?s:null,r.drawRange.start=i.drawRange.start,r.drawRange.count=i.drawRange.count,r.userData=i.userData,r}function pm(i){if(Object.values(i).forEach(e=>{e?.isTexture&&e.dispose()}),i.isShaderMaterial){let e=i.uniforms;e&&Object.values(e).forEach(t=>{let n=t.value;n?.isTexture&&n.dispose()})}i.dispose()}function PE(i){let e=i.geometry;e&&e.dispose();let t=i.skeleton;t&&t.dispose();let n=i.material;n&&(Array.isArray(n)?n.forEach(s=>pm(s)):n&&pm(n))}function LE(i){i.traverse(PE)}function DE(i,e){var t,n;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];i.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let h=l.geometry.getAttribute("skinIndex");if(o.has(h))continue;let u=new Map,d=new Map;for(let p=0;p<h.count;p++)for(let g=0;g<h.itemSize;g++){let y=pl(h,p,g),f=u.get(y);f==null&&(f=u.size,u.set(y,f),d.set(f,y)),Hm(h,p,g,f)}h.needsUpdate=!0,o.set(h,d),a=Math.max(a,u.size)}for(let l of r){let h=l.geometry.getAttribute("skinIndex"),u=o.get(h),d=[],p=[],g=s?a:u.size;for(let f=0;f<g;f++){let m=(n=u.get(f))!=null?n:0;d.push(l.skeleton.bones[m]),p.push(l.skeleton.boneInverses[m])}let y=new ti(d,p);l.bind(y,new we)}}function UE(i,e){let t=i.position.count,n=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];n[a]||(n[a]=!0,s++)}return{isVertexUsed:n,vertexCount:t,verticesUsed:s}}function NE(i){let e=[],t=[],n=0;for(let s=0;s<i.length;s++)if(i[s]){let r=n++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function OE(i,e){var t,n,s,r;e.name=i.name,e.morphTargetsRelative=i.morphTargetsRelative,i.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(n=(t=i.boundingBox)==null?void 0:t.clone())!=null?n:null,e.boundingSphere=(r=(s=i.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(i.drawRange.start,i.drawRange.count),e.userData=i.userData}function kE(i,e,t){let n=e.array,s=new n.constructor(n.length);for(let r=0;r<n.length;r++){let o=n[r];s[r]=t[o]}i.setIndex(new Ce(s,e.itemSize,e.normalized))}function ml(i,e,t){let n=i.constructor,s=new n(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let h=0;h<t;h++){let u=i[l+h];s[c+h]=u,r=r&&u===0}}return[s,r]}function FE(i){var e;let t=new Map,n=[];for(let[s,r]of Object.entries(i))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;n.push([s,o])}return[t,n]}function BE(i,e,t){let[n,s]=FE(e);for(let[r,o]of n){let a=r.array,{stride:l}=r,[c,h]=ml(a,t,l),u=new Xi(c,l);u.setUsage(r.usage);for(let[d,p]of o){let{itemSize:g,offset:y,normalized:f}=p,m=new Yi(u,g,y,f);i.setAttribute(d,m)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[h,u]=ml(a,t,l);i.setAttribute(r,new Ce(h,l,c))}}function HE(i){var e;let t=new Map,n=[];for(let[s,r]of Object.entries(i)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,h=c.data,u=(e=t.get(h))!=null?e:[];t.set(h,u),u.push([o,a,c])}else{let c=l;n.push([o,a,c])}}}return[t,n]}function VE(i,e,t){var n,s;let r=!0,[o,a]=HE(e),l={};for(let[c,h]of o){let u=c.array,{stride:d}=c,[p,g]=ml(u,t,d);r=r&&g;let y=new Xi(p,d);y.setUsage(c.usage);for(let[f,m,x]of h){let{itemSize:v,offset:_,normalized:A}=x,T=new Yi(y,v,_,A);(n=l[f])!=null||(l[f]=[]),l[f][m]=T}}for(let[c,h,u]of a){let d=u,p=d.array,{itemSize:g,normalized:y}=d,[f,m]=ml(p,t,g);r=r&&m,(s=l[c])!=null||(l[c]=[]),l[c][h]=new Ce(f,g,y)}i.morphAttributes=r?{}:l}function zE(i){let e=new Map;i.traverse(t=>{if(!t.isMesh)return;let n=t,s=n.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){n.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=UE(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:u}=NE(a),d=new Qe;OE(s,d),e.set(s,d),kE(d,r,h),BE(d,s.attributes,u),VE(d,s.morphAttributes,u),n.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function GE(i){var e;((e=i.meta)==null?void 0:e.metaVersion)==="0"&&(i.scene.rotation.y=Math.PI)}var Dn=class{constructor(){}};Dn.combineMorphs=wE;Dn.combineSkeletons=bE;Dn.deepDispose=LE;Dn.removeUnnecessaryJoints=DE;Dn.removeUnnecessaryVertices=zE;Dn.rotateVRM0=GE;var Ti={angry:"angry",sad:"defeated",tired:"defeated"},WE={feminine:["idle_default"],masculine:["breathing_idle"]},XE=[{clip:"idle_shift_weight",when:0,p:.4,cd:10},{clip:"idle_bored_nails",when:8,p:.35,cd:25},{clip:"idle_swat_fly",when:12,p:.12,cd:90},{clip:"idle_yawn",when:25,p:.28,cd:150,night:1.8,tired:2},{clip:"idle_dozing_off",when:40,p:.35,cd:30,night:1.7,afterYawn:2},{seq:["pushup_down","pushup_up"],when:60,p:.025,cd:300}],ts=["neutral","happy","angry","sad","surprised","relaxed","shy","tired"],Ar=["aa","ih","ou","ee","oh"],ed={neutral:[.55,.5],relaxed:[.5,.45],happy:[.65,.6],shy:[.4,.35],tired:[.4,.35],sad:[.45,.4],surprised:[.8,.75],angry:[.9,.85]},Vm={neutral:{},happy:{chest:[-.06,0,0],head:[-.06,0,.1],leftShoulder:[0,0,.05],rightShoulder:[0,0,-.05],leftLowerArm:[0,-.25,0],rightLowerArm:[0,.25,0]},angry:{spine:[.06,0,0],head:[.14,0,0],leftShoulder:[0,0,.12],rightShoulder:[0,0,-.12],leftUpperArm:[0,0,-.08],rightUpperArm:[0,0,.08],leftLowerArm:[0,-.35,0],rightLowerArm:[0,.35,0],leftHand:[0,0,-.3],rightHand:[0,0,.3]},sad:{spine:[.1,0,0],chest:[.08,0,0],neck:[.1,0,0],head:[.2,0,-.06],leftShoulder:[0,0,-.08],rightShoulder:[0,0,.08]},surprised:{spine:[-.08,0,0],head:[-.1,0,0],leftUpperArm:[0,0,.35],rightUpperArm:[0,0,-.35],leftLowerArm:[0,-.9,0],rightLowerArm:[0,.9,0],leftShoulder:[0,0,.1],rightShoulder:[0,0,-.1]},relaxed:{head:[.02,.05,.14],hips:[0,0,.03]},tired:{spine:[.08,0,0],head:[.15,0,.05]},shy:{head:[.18,-.15,.12],spine:[.04,0,0],leftUpperArm:[0,0,-.05],rightUpperArm:[0,0,.05],leftLowerArm:[0,-.55,0],rightLowerArm:[0,.55,0]}},YE={neutral:{},happy:{happy:1},angry:{angry:1},sad:{sad:1},surprised:{surprised:1},relaxed:{relaxed:.8},shy:{happy:.45,sad:.2},tired:{sad:.35,relaxed:.5,blink:.35}},td=new oe,gl=new oe,zm=new oe,tA=new E,Gm=new E,qE=new E,jE=new E,Wm=new E,Xm=new oe,ZE=new Zt;function KE(){let i=new so;i.add(new xt(new vs(12,12,12),new Ht({color:2367259,side:Bt})));let e=new xt(new wi(12,12),new Ht({color:3879724}));e.rotation.x=-Math.PI/2,e.position.y=-1.5,i.add(e);let t=(n,s,r,o,a)=>{let l=new xt(new wi(n,s),new Ht({color:new le(r).multiplyScalar(o),side:tn}));l.position.set(...a),l.lookAt(0,1.2,0),i.add(l)};return t(3.2,3.2,16773346,7,[2.6,3.2,3.2]),t(2.2,3,16771548,2.2,[-3.4,1.6,2.4]),t(4.5,1,14542591,4,[-2.2,2.4,-3.6]),t(5,5,16775151,1.1,[0,5.8,0]),i}var JE=Ze.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float wNL = dot( geometryNormal, directLight.direction );
	float wrapK = clamp( ( wNL + 0.38 ) / 1.38, 0.0, 1.0 );
	vec3 scatter = vec3( 1.0, 0.38, 0.26 ) * 0.22 * smoothstep( -0.38, 0.1, wNL ) * ( 1.0 - smoothstep( 0.1, 0.65, wNL ) );
	reflectedLight.directDiffuse += directLight.color * ( wrapK + scatter ) * BRDF_Lambert( material.diffuseColor );`);function $E(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",JE)},i.customProgramCacheKey=()=>"softskin",i.needsUpdate=!0}var nd=document.createElement("canvas");nd.width=nd.height=8;function QE(i){let e=.2126*i.color.r+.7152*i.color.g+.0722*i.color.b,t=i.map?.image;if(t&&(t.width||t.naturalWidth))try{let n=nd.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0,8,8);let s=n.getImageData(0,0,8,8).data,r=0,o=0;for(let a=0;a<s.length;a+=4)s[a+3]>40&&(r+=(.2126*s[a]+.7152*s[a+1]+.0722*s[a+2])/255,o++);o&&(e*=Math.pow(r/o,2.2))}catch{}return e}var yl=class{constructor(e){this.canvas=e,this.renderer=new Ia({canvas:e,antialias:!0,alpha:!0}),this.phone=matchMedia("(pointer: coarse)").matches,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.phone?1.5:2)),this.renderer.toneMapping=Nh,this.renderer.toneMappingExposure=1,this.scene=new so,this.camera=new Ft(28,1,.1,30);let t=new ws(16773606,2.6);t.position.set(.9,2.6,1.6);let n=new ws(16777215,1.6);n.position.set(-1.2,1.4,-1.5),this.amb=new Xa(16777215,.55),this.key=t,this.rim=n,t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=4,Object.assign(t.shadow.camera,{left:-1,right:1,top:2,bottom:-.2,near:.1,far:6}),t.shadow.bias=-5e-4,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Uh,this.floor=new xt(new wi(6,6),new Fa({opacity:.16})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);{let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(0,0,0,0.55)"),a.addColorStop(.45,"rgba(0,0,0,0.25)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,128,128),this.contact=new xt(new wi(.75,.55),new Ht({map:new ao(r),transparent:!0,depthWrite:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact)}this.hemi=new za(16777215,4473924,0),this.scene.add(t,n,this.amb,this.hemi),this.listening=0,this.listenTarget=0;let s=new gr(this.renderer);this.scene.environment=s.fromScene(KE(),.03).texture,s.dispose(),this.scene.environmentIntensity=1,this.clock=new qa,this.t=0,this.emotion="neutral",this.emoW=Object.fromEntries(ts.map(r=>[r,r==="neutral"?1:0])),this.intensity=1,this.ambScale=1,this.mouth=Object.fromEntries(Ar.map(r=>[r,0])),this.mouthTarget={...this.mouth},this.talking=0,this.talkTarget=0,this.blinkT=2,this.blinkW=0,this.poke=0,this.gaze=new lt,this.scene.add(this.gaze),this.framing="upper",this.armSpace=.08,this.moodHold=6,this.onResize=()=>this.resize(),addEventListener("resize",this.onResize)}async load(e,t){let n=new tl;n.register(c=>new Bm(c));let s=await n.loadAsync(e,c=>t&&c.total&&t(c.loaded/c.total)),r=s.userData.vrm;if(!r)throw new Error("Not a VRM file");this.vrm&&(this.scene.remove(this.vrm.scene),Dn.deepDispose(this.vrm.scene)),Dn.removeUnnecessaryVertices(s.scene),Dn.combineSkeletons&&Dn.combineSkeletons(s.scene),Dn.rotateVRM0(r);let o=0,a=0;r.scene.traverse(c=>{c.frustumCulled=!1,c.isMesh&&(c.castShadow=!0);for(let h of[].concat(c.material||[]))h.alphaTest>0&&(h.alphaToCoverage=!0),h.isMToonMaterial?(h.toneMapped=!1,a++):h.isMeshStandardMaterial&&(h.metalness=Math.min(h.metalness,.1),h.roughness=Math.max(h.roughness,.3),h.envMapIntensity=1,o++)}),this.realistic=o>a,r.scene.traverse(c=>{c.isMesh&&(c.receiveShadow=this.realistic)}),this.key.shadow.normalBias=this.realistic?.02:0,this.realistic&&this.upgradeMaterials(r),this.applyLight(),this.vrm=r,this._br=null,this._hair=null,this.S=r.meta?.metaVersion==="0"?-1:1,this.scene.add(r.scene),r.lookAt&&(r.lookAt.target=this.gaze);let l=r.expressionManager;this.has=c=>!!(l&&l.getExpression(c)),this.bones={};for(let c of["hips","spine","chest","upperChest","neck","head","leftShoulder","rightShoulder","leftUpperArm","rightUpperArm","leftLowerArm","rightLowerArm","leftHand","rightHand","leftUpperLeg","rightUpperLeg","leftLowerLeg","rightLowerLeg","leftFoot","rightFoot"])this.bones[c]=r.humanoid.getNormalizedBoneNode(c);this.hipsRest=this.bones.hips.position.clone(),this.mixer=null,this.action=null,this.animActive=!1,this.cleanQ=null,this.talkClip=null,this.clips=null,this.pendingClip=null,this.performing=null,r.scene.updateMatrixWorld(!0),this.hipsWorldH=this.bones.hips.getWorldPosition(new E).y-r.scene.getWorldPosition(new E).y,r.springBoneManager?.joints?.forEach(c=>{/skirt|スカート/i.test(c.bone?.name||"")&&(c.settings.stiffness=Math.max(c.settings.stiffness*4,2.5),c.settings.dragForce=Math.max(c.settings.dragForce,.7),c.settings.gravityPower=Math.max(c.settings.gravityPower,.6),c.settings.gravityDir?.set(0,-1,0))}),r.springBoneManager?.reset();for(let c=0;c<90;c++)r.update(1/60);return this.headY=this.bones.head.getWorldPosition(new E).y,this.resize(),this.report()}upgradeMaterials(e){e.scene.updateMatrixWorld(!0);let t=["leftEye","rightEye"].map(r=>e.humanoid.getNormalizedBoneNode(r)||e.humanoid.getRawBoneNode(r)).filter(Boolean).map(r=>r.getWorldPosition(new E)),n=new E,s=new Set;e.scene.traverse(r=>{if(!r.isMesh)return;let o=[].concat(r.material),a=r.geometry,l=a.attributes.position,c=a.groups.length?a.groups:[{start:0,count:(a.index||l).count,materialIndex:0}];for(let h of c){let u=o[h.materialIndex||0];if(!u||!u.isMeshStandardMaterial||s.has(u))continue;s.add(u);let d=!1;if(t.length){let g=new hn,y=a.index,f=Math.max(1,Math.floor(h.count/400));for(let v=h.start;v<h.start+h.count;v+=f)n.fromBufferAttribute(l,y?y.getX(v):v).applyMatrix4(r.matrixWorld),g.expandByPoint(n);let m=g.getCenter(new E);d=g.getSize(new E).length()/2<.06&&t.some(v=>v.distanceTo(m)<.045)}let p=QE(u);d?(u.roughness=.04,u.envMapIntensity=1.5):p<.05?(u.roughness=Math.min(Math.max(u.roughness,.38),.48),u.envMapIntensity=1.15):(u.roughness=Math.max(u.roughness,.5),$E(u))}})}async loadAnims(e){if(!this.vrm)return;let t=this.vrm,n=t.humanoid,s=this.S===-1,r=Math.abs(this.hipsRest.y+0)||1;this.mixer=new ja(t.scene),this.mixer.addEventListener("loop",o=>this._onLoop(o)),this.mixer.addEventListener("finished",o=>this._onFinished(o)),this.energy=this.energy??1,this.quietSince=performance.now(),this.clips={};for(let o of e)try{let a=await(await fetch(o)).json(),l=[];for(let c of a.tracks){let h=n.getNormalizedBoneNode(c.b);h&&(c.p==="q"?l.push(new qn(h.name+".quaternion",c.t,c.v.map((u,d)=>s&&d%2===0?-u:u))):l.push(new jn(h.name+".position",c.t,c.v.map((u,d)=>(s&&d%3!==1?-u:u)*this.hipsWorldH))))}for(let c of["left","right"]){let h=n.getNormalizedBoneNode(c+"Shoulder"),u=n.getNormalizedBoneNode(c+"UpperArm"),d=h&&l.find(A=>A.name===h.name+".quaternion");if(!d)continue;let p=d.values,g=new ot,y=new oe,f=new oe().fromArray(p,0);for(let A=0;A<p.length;A+=4)y.fromArray(p,A),y.dot(f)<0&&y.set(-y.x,-y.y,-y.z,-y.w),g.x+=y.x,g.y+=y.y,g.z+=y.z,g.w+=y.w;let m=new oe(g.x,g.y,g.z,g.w).normalize(),x=new oe().slerp(m,.85),v=x.clone().invert();for(let A=0;A<p.length;A+=4)y.fromArray(p,A).multiply(v).toArray(p,A);let _=u&&l.find(A=>A.name===u.name+".quaternion");if(_){let A=_.values;for(let T=0;T<A.length;T+=4)y.fromArray(A,T).premultiply(x).toArray(A,T)}}this.clips[a.name]=new Ji(a.name,a.duration,l),this.clips[a.name].userData={pose:!!a.pose}}catch(a){console.warn("anim failed",o,a)}this.idles=(WE[this.bodyStyle||"feminine"]||[]).filter(o=>this.clips[o]),this.idles.length||(this.idles=Object.keys(this.clips).slice(0,1)),this.idleClip=this.idles[0],this.updateBaseIdle(),this.idleClip&&this.play(this.idleClip,0)}play(e,t=.6){let n=this.clips?.[e];if(!n||!this.mixer)return;let s=this.mixer.clipAction(n);this.action===s&&s.isRunning()||(s.reset().setLoop(Xh,1/0),s.clampWhenFinished=!1,s.setEffectiveTimeScale(1).setEffectiveWeight(1),this.action&&this.action!==s?s.crossFadeFrom(this.action,t,!1):s.fadeIn(t),s.play(),this.action=s,this.animActive=!0,this.since=0,this.onceDone=null)}playOnce(e,t,n){let s=this.clips?.[e];if(!s||!this.mixer)return n&&n(),!1;let r=this.mixer.clipAction(s);return r.reset().setLoop(Wh,1),r.clampWhenFinished=!0,r.setEffectiveTimeScale(1).setEffectiveWeight(1),this.action&&this.action!==r?r.crossFadeFrom(this.action,t,!1):r.fadeIn(t),r.play(),this.action=r,this.animActive=!0,this.since=0,this.onceDone=n||null,!0}playSequence(e,t,n){let[s,...r]=e;if(!s){n&&n();return}this.playOnce(s,t,()=>this.playSequence(r,.15,n))}_onFinished(e){if(e.action!==this.action||!this.onceDone)return;let t=this.onceDone;this.onceDone=null,t()}talk(e){if(this.performing||!this.mixer||!this.clips?.[e])return!1;if(this.talkClip&&this.action?.isRunning())return!0;let t=this.clips[e].duration;return this.playOnce(e,.45,()=>{let s=this.talkClip;if(this.talkClip=null,this.performing)return;let r=this.talkTarget&&this.pickAltTalk?this.pickAltTalk(s):null;r&&r!==s?this.talk(r):this.backToIdle(.6)})?(this.action.time=t>8?Math.random()*(t-5):0,this.action.setEffectiveTimeScale(.94+Math.random()*.12),this.talkClip=e,!0):!1}endTalk(){if(this.nextTalk=null,!this.talkClip||(this.talkClip=null,this.performing))return;Ti[this.emotion]&&this.clips?.[Ti[this.emotion]]?this.playOnce(Ti[this.emotion],.8,()=>this.backToIdle(.9)):this.clips?.idle_shift_weight&&Math.random()<.4?(this.momentPlaying="idle_shift_weight",this.playOnce("idle_shift_weight",.6,()=>this.backToIdle(.8))):this.backToIdle(.8+Math.random()*.4)}get tired(){return this.energy<.35}spend(e){let t=this.tired;this.energy=Math.max(0,this.energy-e),!t&&this.tired&&(this.showTired=!0)}updateBaseIdle(){this.idleClip=this.idles?.[0]}activity(){this.quietSince=performance.now(),this.momentPlaying==="idle_dozing_off"&&this.backToIdle(.4)}get quiet(){return(performance.now()-(this.quietSince||performance.now()))/1e3}get isOnIdle(){let e=this.action?.getClip().name;return e===this.idleClip||this.idles?.includes(e)}backToIdle(e=.8){this.momentPlaying=null,this.play(this.idleClip,e);let t=this.action,n=t?.getClip().duration||0;t&&n&&(t.time=Math.random()*n,t.setEffectiveTimeScale(.94+Math.random()*.1)),this.planNextMoment()}planNextMoment(e=4,t=10){this.nextMomentAt=performance.now()/1e3+e+Math.random()*(t-e)}get activityLabel(){let e=this.momentPlaying||this.performing,t={idle_bored_nails:"bored",idle_swat_fly:"annoyed by a fly",idle_dozing_off:"dozing off",idle_yawn:"yawning",idle_tired_wobbly:"exhausted",idle_shift_weight:null,praying:"praying",gesture_blow_kiss:"blowing a kiss","pushup_down+pushup_up":"doing a push-up",pushup:"doing a push-up"};return e&&e in t?t[e]:this.performing?"dancing":null}_idleTick(){if(this.performing||this.talking>.05||!this.isOnIdle)return;let e=this.quiet,t=performance.now()/1e3,n=new Date().getHours(),s=n>=22||n<6;this.cool=this.cool||{};let r=XE.filter(o=>e>=o.when&&t-(this.cool[o.clip||o.seq[0]]||-1e9)>o.cd&&(o.clip?this.clips[o.clip]:o.seq.every(a=>this.clips[a]))&&(o.clip||o.seq[0])!==this.lastMoment);for(let o of r.sort(()=>Math.random()-.5)){let a=(o.tired&&this.energy<.5?o.tired:1)*(o.afterYawn&&t-(this.cool.idle_yawn||-1e9)<90?o.afterYawn:1);if(Math.random()>o.p*(s&&o.night?o.night:1)*a)continue;let l=o.clip||o.seq[0];this.cool[l]=t,this.lastMoment=l,this.momentPlaying=l,o.clip?(this.playOnce(o.clip,.5+Math.random()*.5,()=>this.backToIdle(.6+Math.random()*.6)),this.action.setEffectiveTimeScale(.92+Math.random()*.16)):(this.performing="pushup",this.setFraming("full"),this.spend(.15),this.playSequence(o.seq,.6,()=>this.stopPerform()));try{this.onMoment&&this.onMoment(o.clip||"pushup",o.clip?this.clips[o.clip].duration:4)}catch{}return}}report(){let e=["happy","angry","sad","surprised","relaxed","blink",...Ar];return Object.fromEntries(e.map(t=>[t,this.has(t)]))}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fitBackdrop&&this.fitBackdrop(),this.frame())}frame(){if(!this.vrm)return;let e=this.headY,t=this.framing==="face",n=this.camera.aspect<.8,s=this.framing==="full",r=t?.5:s?n?2.3:1.9:n?1.3:1.15,o=t?e-.02:s?e*.52:e-r*.2,a=r/(2*Math.tan(Ye.degToRad(this.camera.fov/2)));this.camTarget={pos:new E(0,s?e*.95:o+.03,a),look:new E(0,o,0)},this.camInit||(this.camera.position.copy(this.camTarget.pos),this.camBase=this.camTarget.pos.clone(),this.camLook=this.camTarget.look.clone(),this.camInit=!0)}snapshot(e=300,t=400){if(!this.vrm)return null;let n=this.renderer,s=e*2,r=t*2,o=this.bones.head.getWorldPosition(new E),a=new Ft(22,e/t,.1,30),l=new hn().setFromObject(this.vrm.scene).max.y+.03,c=o.y-.46,h=Math.max(.55,l-c),u=h/(2*Math.tan(Ye.degToRad(11))),d=new E(o.x,c+h/2,o.z);a.position.set(d.x+u*.3,d.y+.06,d.z+u*.95),a.lookAt(d);let p=new Yn(s,r);p.texture.colorSpace=Ut;let g=this.floor.visible;this.floor.visible=!1,this.contact&&(this.contact.visible=!1),this.bd&&this.bd.meshes.forEach(A=>A.visible=!1),n.setRenderTarget(p),n.setClearColor(0,0),n.clear(),n.render(this.scene,a),n.setRenderTarget(null),this.floor.visible=g,this.contact&&(this.contact.visible=!0),this.bd&&this.bd.meshes.forEach(A=>A.visible=!0);let y=new Uint8Array(s*r*4);n.readRenderTargetPixels(p,0,0,s,r,y),p.dispose();let f=document.createElement("canvas");f.width=s,f.height=r;let m=new ImageData(s,r);for(let A=0;A<r;A++)m.data.set(y.subarray((r-1-A)*s*4,(r-A)*s*4),A*s*4);f.getContext("2d").putImageData(m,0,0);let x=document.createElement("canvas");x.width=e,x.height=t;let v=x.getContext("2d");v.imageSmoothingQuality="high",v.drawImage(f,0,0,e,t);let _=x.toDataURL("image/webp",.86);return _.startsWith("data:image/webp")?_:x.toDataURL("image/png")}async setBackdrop(e){if(this.bdUrl=e,this.bd){for(let g of this.bd.meshes)this.scene.remove(g),g.geometry.dispose(),g.material.map?.dispose(),g.material.dispose();this.bd=null}if(!e)return;let t=await new Promise((g,y)=>{let f=new Image;f.onload=()=>g(f),f.onerror=y,f.src=e}).catch(()=>null);if(!t||this.bdUrl!==e)return;let n=(g,y,f)=>{let m=document.createElement("canvas");m.width=y,m.height=f,m.getContext("2d").drawImage(g,0,0,y,f);let x=new ao(m);return x.colorSpace=Ut,x.wrapS=x.wrapT=gs,x.generateMipmaps=!0,x.minFilter=An,x.anisotropy=4,x},s=t.naturalWidth/t.naturalHeight,r=2048,o=Math.min(r,t.naturalWidth),a=Math.round(o/s),l=n(t,o,a),c=n(t,40,Math.max(8,Math.round(40/s))),h=12,u=()=>new ka(h,h,1,96,1,!0),d=new xt(u(),new Ht({map:l,side:Bt,toneMapped:!1,depthWrite:!1,fog:!1})),p=new xt(u(),new Ht({map:c,side:Bt,toneMapped:!1,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));p.scale.setScalar(.995),d.renderOrder=-3,p.renderOrder=-2,this.bd={meshes:[d,p],wall:d,blur:p,ia:s,R:h},this.scene.add(d,p),this.fitBackdrop()}fitBackdrop(){let e=this.bd;if(!e)return;let t=(this.camBase||this.camera.position).z,n=e.R+Math.max(.5,t),s=Ye.degToRad(this.camera.fov)/2,r=n*Math.tan(s)*1.06,o=r*this.camera.aspect,a=2*r,l=a*e.ia;l<2*o&&(l=2*o,a=l/e.ia);let c=Math.min(1,l/e.R/(Math.PI*2)),h=3;for(let u of e.meshes){let d=u.material.map;d.repeat.set(-1/c,h),d.offset.set(1+(.5-c/2)/c,-(h-1)/2),d.needsUpdate=!0,u.scale.y=a*h,u.position.set(0,this.camLook?this.camLook.y:1.2,0)}}pos(e){let t=this.bones[e];return t?t.getWorldPosition(new E):null}touchAt(e,t){if(!this.vrm)return null;let n=this.canvas.getBoundingClientRect();new vr().setFromCamera(new Ve((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let r=_=>this.pos(_),o=r("head"),a=r("neck")||o,l=r("hips"),c=r("spine")||l,h=r("upperChest")||r("chest")||c;if(!o||!l)return null;let u=o.clone().sub(a).normalize(),d=[];d.push(["head",o.clone().addScaledVector(u,.02),o.clone().addScaledVector(u,.15),.115]),d.push(["chest",h,a,.15],["belly",c,h,.14],["pelvis",l.clone().add(new E(0,-.08,0)),c,.16]);for(let _ of["left","right"]){let A=r(_+"UpperArm"),T=r(_+"LowerArm"),R=r(_+"Hand"),I=r(_+"UpperLeg"),w=r(_+"LowerLeg"),M=r(_+"Foot"),P=r(_+"Toes")||M;A&&T&&d.push([_+"UpperArm",A,T,.06]),T&&R&&d.push([_+"LowerArm",T,R,.05]),R&&d.push([_+"Hand",R,R.clone().add(R.clone().sub(T).setLength(.09)),.06]),I&&w&&d.push([_+"UpperLeg",I,w,.095]),w&&M&&d.push([_+"LowerLeg",w,M,.065]),M&&d.push([_+"Foot",M,P,.06])}let p=this.hairJoints();for(let _=0;_+1<p.length;_++)d.push(["hair",p[_].pos,p[_+1].pos,.05]);let g=new E().setFromMatrixColumn(this.camera.matrixWorld,0),y=_=>{let A=_.clone().project(this.camera);return{x:(A.x+1)/2*n.width+n.left,y:(1-A.y)/2*n.height+n.top,z:A.z}},f=null,m=1/0,x=1/0;for(let[_,A,T,R]of d){let I=y(A),w=y(T),M=w.x-I.x,P=w.y-I.y,k=M*M+P*P,F=k>1e-6?Math.max(0,Math.min(1,((e-I.x)*M+(t-I.y)*P)/k)):0,W=Math.hypot(e-(I.x+M*F),t-(I.y+P*F)),X=A.clone().lerp(T,F),B=y(X.clone().addScaledVector(g,R)),j=y(X),V=Math.hypot(B.x-j.x,B.y-j.y),ee=V+22;if(W>ee)continue;let ne=W<=V,me=ne?0:(W-V)/22;(me<m-1e-6||me===0&&m===0&&j.z<x)&&(m=me,x=j.z,f={part:_,point:X,along:F})}if(!f)return null;let v=this.camera.position.z>(f.part==="pelvis"?l.z:c.z);return f.zone=f.part==="chest"?v?"chest":"back":f.part==="pelvis"?v?"hips":"butt":f.part==="belly"?v?"belly":"back":/Hand/.test(f.part)?"hand":/Arm/.test(f.part)?"arm":/Foot/.test(f.part)?"foot":/Leg/.test(f.part)?"leg":f.part,f}hairJoints(){let e=this.vrm?.springBoneManager;return e?(this._hair||(this._hair=[],e.joints.forEach(t=>{(/^hair/i.test(t.bone.name)||/hair/i.test(t.bone.parent?.name||""))&&this._hair.push(t)})),this._hair.map(t=>({j:t,pos:t.bone.getWorldPosition(new E)}))):[]}nudgeSprings(e,t,n,s=.14){let r=this.vrm?.springBoneManager;r&&r.joints.forEach(o=>{let a=o._currentTail;if(!a||!o._prevTail)return;let l=a.distanceTo(e);l<s&&o._prevTail.addScaledVector(t,-n*(1-l/s))})}fxOf(e){return this.fx=this.fx||{},this.fx[e]||(this.fx[e]={cur:new E,vel:new E,target:new E,active:!1,peak:0})}pushAt(e){if(!e)return;let t=this.camera.getWorldDirection(new E);t.y*=.3,t.normalize();let n={head:.9,chest:.65,belly:.6,pelvis:.55,hair:0}[e.part]??(/Hand/.test(e.part)?1.5:/Arm/.test(e.part)?1.2:/Foot/.test(e.part)?.9:.8),s=this.tone();e.part!=="hair"&&this.fxOf(e.part).vel.addScaledVector(t,n/s),this.nudgeSprings(e.point,t,e.part==="hair"?.03:e.part==="chest"?.022:.012,e.part==="hair"?.22:.15),this.brace=Math.min(1,(this.brace||0)+.35),this.reflexAt(e,.7),this.activity()}tone(){let e=this.emoW||{},t=this.energy??1,n=1+.5*(e.angry||0)+.2*(e.surprised||0)-.4*(e.tired||0)-.25*(e.relaxed||0)-.2*(e.sad||0)-.1*(e.shy||0);return n*=.75+.25*t,n*=1+.6*(this.brace||0),Math.max(.5,Math.min(2.2,n))}reflexAt(e,t=1){let n=performance.now()/1e3;if(this.reflex={t0:n,point:e.point.clone(),part:e.part,k:t},this.lookTouch={point:e.point.clone(),until:n+.9},this.blinkW=Math.max(this.blinkW||0,.9),/^(head|chest|belly|pelvis)$/.test(e.part)){let s=e.point.x>=(this.pos("hips")?.x??0)?"left":"right",o=this.grab&&/Arm|Hand/.test(this.grab.part)&&this.grab.part.startsWith(s)?s==="left"?"right":"left":s;this.guard={side:o,point:e.point.clone(),t0:n,hold:!!this.grab,until:n+(this.grab?99:.7)}}}applyReflexes(e){let t=performance.now()/1e3,n=new E(0,1,0),s=new E(1,0,0),r=this.reflex;if(r){let a=t-r.t0;if(a>.45)this.reflex=null;else{let l=(a<.06?a/.06:Math.exp(-(a-.06)*7))*r.k,c=this.pos("head").sub(r.point).setY(0);this.turnWorld("leftShoulder",new E(0,0,1),.12*l),this.turnWorld("rightShoulder",new E(0,0,1),-.12*l),c.lengthSq()>1e-6&&r.part!=="head"&&this.turnWorld("neck",new E().crossVectors(n,c.normalize()),.1*l),this.turnWorld("head",s,-.06*l)}}let o=this.guard;if(o)if(!o.hold&&t>o.until+.5)this.guard=null;else{o.hold&&!this.grab&&(o.hold=!1,o.until=t);let a=Math.min(1,(t-o.t0)/.18),l=o.hold?1:Math.max(0,1-Math.max(0,t-o.until)/.5),c=a*l,h=new E(0,0,1),u=o.side+"Hand",d=this.pos(u);if(d&&c>.01){let p=(this.grab?.hit?.point?this.grab.hit.point.clone().add(this.fx?.[this.grab.part]?.cur||new E):o.point).clone().addScaledVector(h,.07),g=o.side==="left"?1:-1;this.ikSafe(o.side+"UpperArm",o.side+"LowerArm",u,d.clone().lerp(p,c*.85),new E(.8*g,-.5,-.6).normalize(),.045,y=>/Thigh|Shin/.test(y))}}this.brace&&(this.brace=Math.max(0,this.brace-e*.45))}grabStart(e,t,n){if(!n||!this.vrm)return!1;let s=this.camera.getWorldDirection(new E).negate(),r=new zn().setFromNormalAndCoplanarPoint(s,n.point),o=this.rayPlane(e,t,r);if(!o)return!1;let a={head:.16,chest:.12,belly:.1,pelvis:.1,hair:.45}[n.part]??(/Arm|Hand/.test(n.part)?.34:/Foot/.test(n.part)?.2:.3);this.grab={hit:n,part:n.part,plane:r,p0:o,max:a,t0:performance.now()};let l=this.fxOf(n.part);return l.active=!0,l.peak=0,l.target.set(0,0,0),this.reflexAt(n,.5),this.activity(),!0}rayPlane(e,t,n){let s=this.canvas.getBoundingClientRect(),r=new vr;return r.setFromCamera(new Ve((e-s.left)/s.width*2-1,-((t-s.top)/s.height)*2+1),this.camera),r.ray.intersectPlane(n,new E)}grabMove(e,t){let n=this.grab;if(!n)return;let s=this.rayPlane(e,t,n.plane);if(!s)return;let r=s.sub(n.p0),o=r.length(),a=this.fxOf(n.part);a.target.copy(r).multiplyScalar(o>1e-6?n.max*Math.tanh(o/n.max)/o:0),a.peak=Math.max(a.peak,a.target.length()),n.part==="hair"&&(this.hairPull={point:n.hit.point.clone().add(a.target),along:n.hit.along})}grabEnd(){let e=this.grab;if(!e)return null;this.grab=null,this.hairPull=null;let t=this.fxOf(e.part);return t.active=!1,t.target.set(0,0,0),{part:e.part,zone:e.hit.zone,peak:t.peak,down:t.cur.y<-.04,ms:performance.now()-e.t0}}turnWorld(e,t,n){!this.bones[e]||!n||(gl.setFromAxisAngle(t,n),this.turnWorldQ(e,gl))}turnWorldQ(e,t){let n=this.bones[e];n&&(n.parent.getWorldQuaternion(td),zm.copy(td).invert().multiply(t).multiply(td),n.quaternion.premultiply(zm),n.updateMatrixWorld(!0))}bodyShapes(){let e=(this.hipsWorldH||.95)/.95,t=d=>this.pos(d),n=[],s=new oe,r=new E(0,0,1);(this.bones.upperChest||this.bones.chest)&&((this.bones.upperChest||this.bones.chest).getWorldQuaternion(s),r.applyQuaternion(s));let o=(d,p,g,y)=>d&&p&&n.push({a:d,b:p,r:g*e,tag:y}),a=t("hips"),l=t("spine")||a,c=t("upperChest")||t("chest")||l,h=t("neck"),u=t("head");o(a.clone().add(new E(0,-.04*e,0)),l,.135,"pelvis"),o(l,c,.115,"belly"),o(c.clone().addScaledVector(r,.02*e),h||c,.125,"chest"),u&&o(u.clone().add(new E(0,.07*e,0)),u.clone().add(new E(0,.1*e,0)),.1,"head");for(let d of["left","right"]){this._br=this._br||{},d in this._br||(this._br[d]=this.vrm.scene.getObjectByName(d+"Breast")||null);let p=this._br[d];if(p){let g=p.getWorldPosition(new E).addScaledVector(r,.045*e);o(g,g,.07,d+"Chest")}else{let g=c.clone().addScaledVector(r,.06*e).add(new E((d==="left"?.06:-.06)*e,-.04*e,0));o(g,g,.065,d+"Chest")}o(t(d+"UpperLeg"),t(d+"LowerLeg"),.075,d+"Thigh"),o(t(d+"LowerLeg"),t(d+"Foot"),.055,d+"Shin")}return n}pushOut(e,t,n,s=()=>!1){let r=0,o=new E,a=new E;for(let l=0;l<2;l++)for(let c of n){if(s(c.tag))continue;a.subVectors(c.b,c.a);let h=a.lengthSq(),u=h>1e-8?Math.max(0,Math.min(1,e.clone().sub(c.a).dot(a)/h)):0;o.copy(c.a).addScaledVector(a,u);let d=e.distanceTo(o),p=c.r+t;if(d<p){let g=d>1e-5?e.clone().sub(o).divideScalar(d):new E(0,0,1);e.copy(o).addScaledVector(g,p),r+=p-d}}return r}ikSafe(e,t,n,s,r,o,a){let l=this.bodyShapes(),c=this.camera.position.clone().sub(s).setY(0).normalize();((v,_)=>{let A=0;for(;A++<40&&this.pushOut(v.clone(),_,l,a)>.001;)v.addScaledVector(c,.008);this.pushOut(v,_,l,a)})(s,o);let u=this.pos(e),d=u.distanceTo(this.pos(t)),p=this.pos(t).distanceTo(this.pos(n)),g=(v,_)=>{let A=0;for(let[T,R,I,w]of[[u,v,o*1.1,.4],[v,_,o,0]])for(let M=0;M<=4;M++)A=Math.max(A,this.pushOut(T.clone().lerp(R,w+(1-w)*M/4),I,l,a));return A},y=v=>{let _=v.clone().sub(u),A=Math.max((d+p)*.3,Math.min((d+p)*.995,_.length())),T=_.normalize(),R=(d*d+A*A-p*p)/(2*A),I=Math.sqrt(Math.max(0,d*d-R*R)),w=u.clone().addScaledVector(T,A),M=r.clone().addScaledVector(T,-r.dot(T));M.lengthSq()<1e-8&&M.set(0,-1,0).addScaledVector(T,-T.y),M.normalize();let P={score:1/0,depth:0,pole:M};for(let k=0;k<12;k++){let F=(k<6?k:6-k)*Math.PI/6,W=M.clone().applyAxisAngle(T,F),X=u.clone().addScaledVector(T,R).addScaledVector(W,I),B=g(X,w),j=B*40+Math.abs(F)*.02;j<P.score&&(P={score:j,depth:B,pole:W})}return P},f=.012,m=y(s);if(m.depth>f){let v=this.pos(n),_=0,A=1,T=y(v);for(let R=0;R<6;R++){let I=(_+A)/2,w=y(v.clone().lerp(s,I));w.depth<=f?(_=I,T=w):A=I}s.copy(v.lerp(s,_)),m=T}let x=m.pole;this.ik(e,t,n,s,x,!0)}ik(e,t,n,s,r,o=!1){let a=this.pos(e),l=this.pos(t),c=this.pos(n);if(!a||!l||!c)return;let h=a.distanceTo(l),u=l.distanceTo(c),d=h+u,p=s.clone().sub(a),g=p.length();if(g<1e-5)return;g=Math.max(d*.3,Math.min(d*.995,g));let y=p.normalize(),f=c.clone().sub(a).normalize(),m=l.clone().sub(a);if(m.addScaledVector(f,-m.dot(f)),o||m.lengthSq()<1e-6?m.copy(r):m.normalize().multiplyScalar(.5).addScaledVector(r,.5),m.addScaledVector(y,-m.dot(y)),m.lengthSq()<1e-8)return;m.normalize();let x=(h*h+g*g-u*u)/(2*g),v=Math.sqrt(Math.max(0,h*h-x*x)),_=a.clone().addScaledVector(y,x).addScaledVector(m,v);this.turnWorldQ(e,gl.setFromUnitVectors(l.clone().sub(a).normalize(),_.clone().sub(a).normalize()));let A=this.pos(t),T=this.pos(n),R=a.clone().addScaledVector(y,g);this.turnWorldQ(t,gl.setFromUnitVectors(T.sub(A).normalize(),R.sub(A).normalize()))}applyFx(e){if(!this.fx)return;let t=new E(0,1,0),n=new E(1,0,0),s=(r,o,a,l=1.2)=>{let c=new E(r.x,0,r.z),h=c.length();if(h<1e-5)return 0;let u=Math.min(.5,Math.atan2(h,o)*l),d=new E().crossVectors(t,c).normalize();for(let[p,g]of a)this.turnWorld(p,d,u*g);return u};for(let[r,o]of Object.entries(this.fx)){let a=/Arm|Hand|Leg|Foot/.test(r),l=this.tone(),c=(o.active?140:a?48:58)*l,h=o.active?.9:(a?.38:.42)*(.8+.2*l),u=2*Math.sqrt(c)*h,d=Math.max(1,Math.ceil(e/(1/240))),p=e/d;for(let m=0;m<d;m++)Gm.copy(o.target).sub(o.cur).multiplyScalar(c).addScaledVector(o.vel,-u),o.vel.addScaledVector(Gm,p),o.cur.addScaledVector(o.vel,p);if(!o.active&&o.cur.lengthSq()<1e-8&&o.vel.lengthSq()<1e-6){delete this.fx[r];continue}let g=o.cur,y=this.pos("hips").y,f=Math.max(.3,this.pos("head").y-y);if(r==="head"){if(s(g,f,[["hips",-.14],["spine",.2],["chest",.2],["upperChest",.2],["neck",.28],["head",.26]],1.25),this.turnWorld("head",t,Math.max(-.35,Math.min(.35,g.x*2.4))*.6),g.y<0){let m=Math.min(1,-g.y/.14);this.turnWorld("neck",n,.22*m),this.turnWorld("head",n,.18*m),this.turnWorld("chest",n,.08*m),this.squat(m*.9)}else if(g.y>0){let m=Math.min(1,g.y/.14);this.turnWorld("neck",n,-.16*m),this.turnWorld("head",n,-.14*m),this.turnWorld("upperChest",n,-.05*m)}}else if(r==="chest"){let m=s(g,f*.75,[["hips",-.12],["spine",.3],["chest",.35],["upperChest",.35]],1.1);m&&s(g,f,[["neck",-.25],["head",-.2]],1.1*m/Math.max(m,.001)),g.y&&(this.turnWorld("upperChest",n,-g.y*1.2),this.turnWorld("neck",n,g.y*.6))}else if(r==="belly")this.bones.hips.position.x+=g.x*.45,this.bones.hips.position.z+=g.z*.45,s(g.clone().negate(),f*.7,[["spine",.45],["chest",.35],["upperChest",.2]],1),s(g,f,[["neck",.3],["head",.2]],.8);else if(r==="pelvis")this.bones.hips.position.x+=g.x*.55,this.bones.hips.position.z+=g.z*.55,this.bones.hips.position.y+=Math.min(0,g.y)*.3,s(g,f,[["hips",.18]],1),s(g.clone().negate(),f,[["spine",.35],["chest",.3],["upperChest",.2],["neck",.15]],1),g.y<0&&this.squat(Math.min(1,-g.y/.1)*.6);else if(r!=="hair"){let m=r.startsWith("left")?"left":"right",x=/Arm|Hand/.test(r),v=this.grab?.part===r?this.grab.hit.along:.7,_=/Hand|Foot/.test(r)?1:/Upper/.test(r)?1/Math.max(.3,v*.5):1/Math.max(.45,.5+v*.5),A=x?m+"Hand":m+"Foot",T=this.pos(A),R=T.clone().addScaledVector(g,Math.min(2.4,_));if(x||(R.y=Math.max(R.y,T.y-.005)),/Foot/.test(r)){this.turnWorld(A,n,Math.max(-.45,Math.min(.45,-g.y*3.5))),this.turnWorld(A,t,Math.max(-.4,Math.min(.4,g.x*3)));let I=m==="left"?"right":"left";this.ikSafe(m+"UpperLeg",m+"LowerLeg",A,T.clone().addScaledVector(g,.45),new E(0,0,1),.05,w=>!w.startsWith(I))}else if(x){let I=m==="left"?1:-1;this.ikSafe(m+"UpperArm",m+"LowerArm",A,R,new E(.8*I,-.5,-.6).normalize(),.045,w=>/Thigh|Shin/.test(w)),s(g,f,[["spine",.12],["chest",.12],["upperChest",.1]],.6)}else{let I=m==="left"?"right":"left";this.ikSafe(m+"UpperLeg",m+"LowerLeg",A,R,new E(0,0,1),.055,w=>!w.startsWith(I)),s(g.clone().negate(),f,[["hips",.2],["spine",.15],["chest",.1]],.7)}}}if(this.hairPull){let r=this.hairJoints(),o=r.length;r.forEach(({j:a},l)=>{if(!a._currentTail)return;let c=Math.max(0,1-Math.abs(l/Math.max(1,o-1)-this.hairPull.along)*2.2);if(c<=0)return;let h=this.hairPull.point.clone().sub(a._currentTail).multiplyScalar(.06*c);a._prevTail.sub(h)})}}balance(e){let t=performance.now()/1e3,n=new E;for(let[f,m]of[["head",.35],["chest",.6],["belly",.5],["pelvis",.9]]){let x=this.fx?.[f];x&&n.addScaledVector(x.cur,m).addScaledVector(x.vel,m*.08)}if(n.y=0,!this.step&&n.length()>.075&&t-(this.lastStep||0)>1.2){let f=n.clone().normalize(),m=this.pos("hips"),x=this.pos("leftFoot"),v=this.pos("rightFoot"),_=x.clone().sub(m).dot(f)>=v.clone().sub(m).dot(f)?"left":"right";this.step={side:_,off:f.multiplyScalar(Math.min(.15,n.length()*1.4)),t0:t},this.lastStep=t,this.onBalance&&this.onBalance("step")}let r=this.step;if(!r)return;let o=t-r.t0,a=.3,l=1.1,c=.35,h,u;if(o<a)h=o/a,u=Math.sin(Math.PI*h);else if(o<a+l)h=1,u=0;else if(o<a+l+c){let f=(o-a-l)/c;h=1-f,u=Math.sin(Math.PI*f)*.7}else{this.step=null;return}h=h*h*(3-2*h);let d=r.side+"Foot",p=this.pos(d),g=r.side==="left"?"right":"left",y=p.clone().addScaledVector(r.off,h).add(new E(0,.07*u,0));this.ikSafe(r.side+"UpperLeg",r.side+"LowerLeg",d,y,new E(0,0,1),.05,f=>!f.startsWith(g)),this.bones.hips.position.x+=r.off.x*.45*h,this.bones.hips.position.z+=r.off.z*.45*h}plantFeet(){let e=this._feet0;if(e)for(let t of["left","right"]){if(this.step?.side===t||this.grab&&this.grab.part.startsWith(t)&&/Leg|Foot/.test(this.grab.part)||this.fx?.[t+"Foot"]||this.fx?.[t+"LowerLeg"]||this.fx?.[t+"UpperLeg"])continue;this.pos(t+"Foot").distanceTo(e[t])>.003&&this.ik(t+"UpperLeg",t+"LowerLeg",t+"Foot",e[t].clone(),new E(0,0,1))}}squat(e){let t=new E(1,0,0);for(let n of["left","right"])this.turnWorld(n+"UpperLeg",t,-.26*e),this.turnWorld(n+"LowerLeg",t,.5*e),this.turnWorld(n+"Foot",t,-.24*e);this.bones.hips.position.y-=.035*e}orbitDrag(e,t,n){let s=this.orbit||(this.orbit={rx:0,ry:0,yaw:0,pitch:0,vy:0,vp:0,drag:!1});s.drag||(s.drag=!0,s.rx=this.yawToRaw(s.yaw),s.ry=this.pitchToRaw(s.pitch));let r=s.yaw,o=s.pitch;s.rx+=e,s.ry+=t,s.yaw=2.9*Math.tanh(s.rx/260),s.pitch=.42*Math.tanh(s.ry/240);let a=Math.max(8,n||16)/1e3;s.vy=(s.yaw-r)/a,s.vp=(s.pitch-o)/a}orbitRelease(){this.orbit&&(this.orbit.drag=!1)}yawToRaw(e){return 260*Math.atanh(Math.max(-.999,Math.min(.999,e/2.9)))}pitchToRaw(e){return 240*Math.atanh(Math.max(-.999,Math.min(.999,e/.42)))}toggleFraming(){this.framing={upper:"full",full:"face",face:"upper"}[this.framing]||"upper",this.frame()}setFraming(e){this.framing=e,this.frame()}perform(e,t,n){return this.clips?.[e]?(this.performing=e,this.perfThen=n||null,this.momentPlaying=null,this.perfLoops=1,this.play(e,.6),this.setFraming("full"),!0):!1}performSequence(e,t=.15){return e.every(n=>this.clips?.[n])?(this.performing=e.join("+"),this.momentPlaying=null,this.setFraming("full"),this.spend(t),this.playSequence(e,.6,()=>this.stopPerform()),!0):!1}_onLoop(e){if(!this.performing||e.action!==this.action||e.action.getClip().name!==this.performing||--this.perfLoops>0)return;let t=this.perfThen;this.perfThen=null,t&&this.clips[t]?(this.performing=t,this.playOnce(t,.5,()=>this.stopPerform())):this.stopPerform()}stopPerform(){this.performing&&(clearTimeout(this.perfT),this.performing=null,this.setFraming("upper"),this.showTired&&this.clips.idle_tired_wobbly?(this.showTired=!1,this.momentPlaying="idle_tired_wobbly",this.playOnce("idle_tired_wobbly",.6,()=>this.backToIdle(.9))):this.clips.idle_shift_weight&&Math.random()<.5?(this.momentPlaying="idle_shift_weight",this.playOnce("idle_shift_weight",.6,()=>this.backToIdle(.8))):this.backToIdle(.9+Math.random()*.5))}setEmotion(e,t=1){if(!Vm[e]||(this.emotion=e,this.intensity=t,!this.clips||this.performing||this.talkClip))return;let n=Ti[e]&&this.clips[Ti[e]]?Ti[e]:this.idleClip;if(n===this.idleClip&&this.momentPlaying&&this.onceDone)return;let s=this.action&&this.action.getClip().name,r=s&&Object.values(Ti).includes(s);if(n===this.idleClip){if(r&&this.action?.isRunning())return;this.isOnIdle||this.backToIdle(.9);return}s===n&&this.action?.isRunning()||(this.pendingClip=null,this.momentPlaying=null,this.playOnce(n,.9,()=>this.backToIdle(.9)))}setMouth(e,t=1){let n=0,s=0,r=0;for(let a of ts){let l=this.emoW?.[a]||0;if(!l)continue;let[c,h]=ed[a]||ed.neutral;n+=c*l,s+=h*l,r+=l}r?(n/=r,s/=r):[n,s]=ed.neutral;let o=this.loud||0;n+=.3*o,s=Math.min(1,s+.35*o);for(let a of Ar){let l=(e[a]||0)*t*n;this.mouthTarget[a]=l>0?s*Math.tanh(l/s):0}}setTalking(e){if(this.talkTarget=e?1:0,e){if(clearTimeout(this.talkEndT),this.nextTalk&&!(this.talkClip&&this.action?.isRunning())){let t=this.nextTalk;this.nextTalk=null,this.talk(t)}}else clearTimeout(this.talkEndT),this.talkEndT=setTimeout(()=>this.stopTalkNow(),350)}queueTalk(e){this.nextTalk=e,this.talkTarget&&this.setTalking(!0)}stopTalkNow(){this.talkClip&&(this.talkClip=null,this.performing||this.backToIdle(.5))}listen(e){this.listenTarget=e?1:0}setLightMood(e,t){this.lastLight=[e,t],this.applyLight()}applyLight(){let[e,t]=this.lastLight||["black",null],n=!!this.realistic,s=new le(16777215),r,o,a,l=1,c=-1,h=0,u=null,d=null;if(t){r=t.lum??.4;let g=new le(t.avg),y=new le(t.hi);o=s.clone().lerp(g,.3),a=s.clone().lerp(y,.65),typeof t.side=="number"&&Math.abs(t.side)>.08&&(l=Math.sign(t.side)),t.neon&&(h=t.neon.s,a=new le(t.neon.c).lerp(s,.15),c=t.neon.x>=0?1:-1),t.sky&&(u=new le(t.sky),d=new le(t.ground)),this.amb.color&&this.amb.color.copy(s.clone().lerp(g,.45)),this.floor&&(this.floor.material.opacity=.34)}else{let g={construct:[16777215,16777215,.6,.22,.85],white:[16777215,16777215,.8,.2,.9],void:[16777215,16777215,.85,.14,.85],concrete:[16777215,15790837,.7,.28,.7],black:[16774894,13620991,.5,.45,.12]}[e]||[16777215,16777215,.8,.2,.6];o=new le(g[0]),a=new le(g[1]),r=g[4],this.amb.color&&this.amb.color.setHex(16777215),this.floor&&(this.floor.material.opacity=g[3]),e!=="black"&&(u=new le(16777215),d=new le(e==="concrete"?11119794:14146013))}let p=Math.max(0,Math.min(1,(r-.12)/.6));this.key.color.copy(o),this.key.position.set(.9*l,2.6,1.6),this.rim.position.set(1.2*c,1.4,-1.5),n?(this.key.intensity=2.1+p*.9,this.rim.intensity=1+h*1.6,this.scene.environmentIntensity=.6+p*.5,this.renderer.toneMappingExposure=1.06+p*.2,this.amb.intensity=(t?.35+r*.5:{construct:.6,white:.8,void:.85,concrete:.7}[e]??.5)*.35,this.hemi.intensity=u?.25+p*.9:0):(this.key.intensity=2.6,this.rim.intensity=1.6+h,this.scene.environmentIntensity=1,this.renderer.toneMappingExposure=1,this.amb.intensity=t?.35+r*.5:{construct:.6,white:.8,void:.85,concrete:.7}[e]??.5,this.hemi.intensity=u?.15+p*.25:0),u&&(this.hemi.color.copy(u).lerp(s,.35),this.hemi.groundColor.copy(d).lerp(s,.2)),this.rimBase=a,this.rimTarget=this.rimTarget||a.clone(),this.rimTarget.copy(this.moodCol?a.clone().lerp(this.moodCol,.7):a)}setMoodLight(e){let t={happy:16757370,angry:16730682,sad:7314943,surprised:16765786,relaxed:9429173,shy:16748464}[e];this.moodCol=t?new le(t):null,this.rimBase&&(this.rimTarget=this.moodCol?this.rimBase.clone().lerp(this.moodCol,.7):this.rimBase.clone())}doPoke(){this.poke=1}hitTest(e,t){if(!this.vrm)return null;let n=this.canvas.getBoundingClientRect(),s=new Ve((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),r=new vr;r.setFromCamera(s,this.camera);let o=this.vrm.humanoid,a=m=>{let x=o.getRawBoneNode(m);return x?x.getWorldPosition(new E):null},l=a("head"),c=a("neck")||l,h=a("hips");if(!l||!h)return null;let u=l.clone().sub(c).normalize(),d=[["head",l.clone().addScaledVector(u,.02),l.clone().addScaledVector(u,.16),.12],["body",h,c,.17]];for(let m of["left","right"]){let x=a(m+"UpperArm"),v=a(m+"LowerArm"),_=a(m+"Hand"),A=a(m+"UpperLeg"),T=a(m+"LowerLeg"),R=a(m+"Foot");x&&v&&d.push(["arm",x,v,.065]),v&&_&&d.push(["arm",v,_,.055]),_&&d.push(["arm",_,_,.075]),A&&T&&d.push(["leg",A,T,.1]),T&&R&&d.push(["leg",T,R,.075])}let p=null,g=1/0,y=new E,f=new E;for(let[m,x,v,_]of d)if(r.ray.distanceSqToSegment(x,v,y,f)<_*_){let T=y.distanceTo(r.ray.origin);T<g&&(g=T,p=m)}return p}rot(e,t,n,s){let r=this.bones[e];if(r)if(this.animActive){if(!t&&!n&&!s)return;Xm.setFromEuler(ZE.set(t*this.S,n,s*this.S)),r.quaternion.multiply(Xm)}else r.rotation.set(t*this.S,n,s*this.S)}update(){let e=Math.min(this.clock.getDelta(),.05);this.t+=e;let t=this.t,n=this.vrm;if(!n)return;let s=f=>1-Math.exp(-f*e);for(let f of ts)this.emoW[f]+=((f===this.emotion?1:0)-this.emoW[f])*s(3.2);this.talking+=(this.talkTarget-this.talking)*s(6),this.listening+=(this.listenTarget-this.listening)*s(3),this.rimTarget&&this.rim.color.lerp(this.rimTarget,s(1.5)),this.poke=Math.max(0,this.poke-e*1.4);let r={},o=(f,m,x,v)=>{let _=r[f]||(r[f]=[0,0,0]);_[0]+=m,_[1]+=x,_[2]+=v},a=Math.sin(t*1.6),l=this.animActive;if(this.mixer){if(this.cleanQ)for(let m in this.cleanQ)this.bones[m]?.quaternion.copy(this.cleanQ[m]);this.mixer.update(e),this.cleanQ=this.cleanQ||{};for(let m in this.bones){let x=this.bones[m];x&&(this.cleanQ[m]||(this.cleanQ[m]=x.quaternion.clone())).copy(x.quaternion)}if(this.since=(this.since||0)+e,this.pendingClip&&this.since>=this.moodHold&&!this.performing){let m=this.pendingClip;this.pendingClip=null,this.play(m,1.2)}this.nextMomentAt||this.planNextMoment(),this.momentPlaying&&!this.performing&&this.action&&this.action.getClip()!==this.clips[this.momentPlaying]&&(this.momentPlaying=null),!this.performing&&!this.momentPlaying&&this.isOnIdle&&performance.now()/1e3>=this.nextMomentAt&&(this.planNextMoment(4,9),this._idleTick());let f=this.action&&this.action.getClip();if(!this.performing&&this.energy<1){let m=this.tired;this.energy=Math.min(1,this.energy+e/480)}}if(l||(o("leftUpperArm",0,0,-1.22),o("rightUpperArm",0,0,1.22),o("leftLowerArm",0,-.18,0),o("rightLowerArm",0,.18,0),o("spine",.015*a,0,0),o("chest",-.02*a,0,0),o("leftShoulder",0,0,.015*a),o("rightShoulder",0,0,-.015*a)),l&&(this.bodyStyle||"feminine")==="feminine"&&!this.performing){let f=1-this.emoW.angry*.6,m=Math.sin(t*.35)*.5+.5;o("leftUpperLeg",0,.06*f,-.07*f),o("rightUpperLeg",0,-.06*f,.07*f),o("rightUpperLeg",.1*f*m,0,0),o("rightLowerLeg",-.18*f*m,0,0),o("hips",0,0,.035*f*(m-.3)),o("spine",0,0,-.03*f*(m-.3)),o("head",0,0,.06*f),o("leftHand",0,0,-.15*f),o("rightHand",0,0,.15*f)}l&&(o("leftUpperArm",0,0,this.armSpace),o("rightUpperArm",0,0,-this.armSpace),o("leftLowerArm",0,0,this.armSpace*.4),o("rightLowerArm",0,0,-this.armSpace*.4));let c=l&&this.action&&this.action.getClip().userData?.pose;if(!l||c){c&&(o("spine",.015*a,0,0),o("chest",-.02*a,0,0),o("leftShoulder",0,0,.015*a),o("rightShoulder",0,0,-.015*a));let f=Math.sin(t*.45);o("hips",0,.03*Math.sin(t*.3),.025*f),o("spine",0,0,-.02*f),o("leftUpperArm",.03*Math.sin(t*.9),0,.02*f),o("rightUpperArm",.03*Math.sin(t*.9+1),0,.02*f)}o("neck",.02*Math.sin(t*.7),.05*Math.sin(t*.37),0),o("head",.02*Math.sin(t*.53),.06*Math.sin(t*.29+1),.03*Math.sin(t*.41));for(let f of ts){let m=this.emoW[f]*this.intensity;if(!(m<.001)&&!(this.animActive&&this.action&&this.action.getClip().name===Ti[f]))for(let[x,v]of Object.entries(Vm[f]))o(x,v[0]*m,v[1]*m,v[2]*m)}this.emoW.happy>.05&&o("hips",0,0,.03*Math.sin(t*3)*this.emoW.happy),this.emoW.angry>.05&&o("head",0,.04*Math.sin(t*5)*this.emoW.angry*this.talking,0);let h=this.action&&Object.values(Ti).includes(this.action.getClip().name),u=this.performing?0:this.talking*(h?.3:1);if(u>.01){let f=this.mouth.aa+this.mouth.oh+this.mouth.ee*.6;o("head",(.05*Math.sin(t*4.1)+.04*f)*u,.05*Math.sin(t*1.7)*u,.03*Math.sin(t*2.3)*u),o("chest",0,.04*Math.sin(t*1.3)*u,0);let m=(_,A)=>.5+.3*Math.sin(t*_+A)+.2*Math.sin(t*_*2.3+A*1.7),x=m(1.3,0),v=m(1.1,2);o("rightUpperArm",.08*x*u,.12*x*u,-.06*x*u),o("rightLowerArm",0,(.35+.35*x)*u,0),o("leftUpperArm",.05*v*u,-.06*v*u,.04*v*u),o("leftLowerArm",0,-(.15+.25*v)*u,0),o("rightHand",0,0,.18*Math.sin(t*1.9)*u),o("leftHand",0,0,-.12*Math.sin(t*1.6+1)*u)}let d=this.listening;if(d>.01&&(o("spine",.04*d,0,0),o("head",.03*d,0,.12*d),o("neck",.03*d,0,0)),this.poke>0){let f=Math.sin(this.poke*Math.PI);o("spine",-.1*f,0,0),o("head",-.12*f,0,.1*f)}if(l){if(this.action&&this.action.getClip().userData?.pose){let f=this.action.getEffectiveWeight(),m=Math.sin(t*.42),x=Math.sin(t*1.5),v={spine:[.012*x,0,-.012*m],chest:[-.015*x,.01*Math.sin(t*.31),0],hips:[0,.012*Math.sin(t*.27),.018*m],neck:[.015*Math.sin(t*.6),.04*Math.sin(t*.33),0],head:[.02*Math.sin(t*.5)+.04*this.talking*Math.sin(t*3.7),.05*Math.sin(t*.23+1),.03*Math.sin(t*.37)],leftShoulder:[0,0,.012*x],rightShoulder:[0,0,-.012*x],leftUpperArm:[.02*Math.sin(t*.7),0,.015*m],rightUpperArm:[.02*Math.sin(t*.7+1),0,.015*m]};for(let _ in v){let A=v[_];this.rot(_,A[0]*f,A[1]*f,A[2]*f)}}}else for(let f in this.bones){let m=r[f]||[0,0,0];this.rot(f,m[0],m[1],m[2])}l||this.bones.hips.position.set(this.hipsRest.x,this.hipsRest.y+.004*a-this.emoW.sad*.01,this.hipsRest.z);let p=this.fx&&Object.keys(this.fx).length||this.step;p&&(this._feet0={left:this.pos("leftFoot"),right:this.pos("rightFoot")}),this.applyFx(e),this.balance(e),this.applyReflexes(e),p&&this.plantFeet();let g=n.expressionManager;if(g){let f={},m=1-.35*u;for(let T of ts){let R=this.emoW[T]*this.intensity;for(let[I,w]of Object.entries(YE[T]))f[I]=(f[I]||0)+w*R*m}f.surprised&&!this.has("surprised")&&(f.oh=(f.oh||0)+f.surprised*.55,delete f.surprised),f.relaxed&&!this.has("relaxed")&&(f.happy=(f.happy||0)+f.relaxed*.5,delete f.relaxed),this.blinkT-=e,this.blinkT<=0&&(this.blinkW=1,this.blinkT=1.8+Math.random()*4,Math.random()<.2&&(this.blinkT=.25)),this.blinkW=Math.max(0,this.blinkW-e*7);let x=Math.sin(this.blinkW*Math.PI)*(1-Math.min(1,(f.happy||0)*1.4))*(this.emotion==="surprised"?.3:1);for(let T of Ar){let R=this.mouthTarget[T];this.mouth[T]+=(R-this.mouth[T])*s(R<this.mouth[T]?30:24)}if(this.momentPlaying==="idle_yawn"&&this.action&&this.action.getClip()===this.clips.idle_yawn){let T=this.action.time,R=(w,M,P)=>{let k=Math.min(1,Math.max(0,(P-w)/(M-w)));return k*k*(3-2*k)},I=R(2.7,3.4,T)*(1-R(5.4,6.2,T));f.aa=Math.max(f.aa||0,I*.95),f.blink=Math.max(f.blink||0,I*.65),f.happy=(f.happy||0)*(1-I)}this.poke>.5&&(f.surprised=Math.max(f.surprised||0,0));let v=(T,R)=>{this.has(T)&&g.setValue(T,Math.min(1,Math.max(0,R)))};for(let T of["happy","angry","sad","surprised","relaxed"])v(T,f[T]||0);let _={ih:["ee","aa"],ee:["ih","aa"],ou:["oh","aa"],oh:["ou","aa"],aa:["oh","ih","ee","ou"]},A={};for(let T of Ar){let R=this.mouth[T]+(f[T]||0);if(R<=0)continue;let I=this.has(T)?T:_[T].find(w=>this.has(w));I?A[I]=Math.max(A[I]||0,R*(I===T?1:.8)):this.jawFallback=Math.max(this.jawFallback||0,R)}for(let T of Ar)v(T,A[T]||0);v("blink",Math.min(1,x+(f.blink||0)))}if(this.jawFallback!==void 0){let f=this.vrm.humanoid.getNormalizedBoneNode("jaw");f&&(f.rotation.x=.25*this.jawFallback),this.jawFallback=0}this.lookTouch&&performance.now()/1e3<this.lookTouch.until?this.gaze.position.copy(this.lookTouch.point):this.gaze.position.set(this.camera.position.x+.04*Math.sin(t*.8),this.camera.position.y+.03*Math.sin(t*1.1),this.camera.position.z);let y=n.springBoneManager;if(y){n.springBoneManager=null,n.update(e),n.springBoneManager=y,this.sbAcc=Math.min((this.sbAcc||0)+e,.1);let f=1/(this.sbHz||90);for(;this.sbAcc>=f;)y.update(f),this.sbAcc-=f}else n.update(e);if(this.camTarget){this.camBase=this.camBase||this.camera.position.clone(),this.camBase.lerp(this.camTarget.pos,s(4)),this.camLook.lerp(this.camTarget.look,s(4));let f=this.orbit;if(f&&!f.drag){let _=2*Math.sqrt(38)*.62;f.vy+=(-38*f.yaw-_*f.vy)*e,f.vp+=(-38*f.pitch-_*f.vp)*e,f.yaw+=f.vy*e,f.pitch+=f.vp*e,Math.abs(f.yaw)<1e-4&&Math.abs(f.vy)<.001&&Math.abs(f.pitch)<1e-4&&(f.yaw=f.pitch=f.vy=f.vp=0)}if(f&&(f.yaw||f.pitch)){let v=Wm.set(this.camLook.x,this.camLook.y,0),_=this.camBase.clone().sub(v);_.applyAxisAngle(qE.set(1,0,0),-f.pitch).applyAxisAngle(jE.set(0,1,0),-f.yaw),this.camera.position.copy(v).add(_)}else this.camera.position.copy(this.camBase);this.orbitView=f?{yaw:f.yaw,pitch:f.pitch}:{yaw:0,pitch:0},this.camera.lookAt(this.camLook);let m=this.camera.aspect<.8?2.3:1.9,x=m/(2*Math.tan(Ye.degToRad(this.camera.fov/2)));if(this.view={zoom:x/Math.max(.05,(this.camBase||this.camera.position).z),lookY:this.camLook.y-(this.headY||1.4)*.52,maxZoom:m/.5},this.bd){let v=this.view,_=Math.max(0,Math.min(1,(v.zoom-1)/(v.maxZoom-1)));this.bd.blur.material.opacity=Math.min(.9,_*2.2)*.9;for(let A of this.bd.meshes)A.position.y=this.camLook.y}}if(this.contact&&this.bones?.hips){let f=this.bones.hips.getWorldPosition(Wm);this.contact.position.x=f.x,this.contact.position.z=f.z}this.autoQuality(),this.renderer.render(this.scene,this.camera)}setQuality(e){this.quality=e||"auto",this.q&&(this.q.level=this.phone?2:1),this.applyQuality()}autoQuality(){if((this.quality||"auto")!=="auto")return;let e=performance.now(),t=this.q||(this.q={last:e,n:0,t0:e,level:this.phone?2:1,good:0}),n=e-t.last;if(t.last=e,n>250){t.n=0,t.t0=e;return}if(t.n++,e-t.t0<2e3)return;let s=t.n*1e3/(e-t.t0);t.n=0,t.t0=e,s<47&&t.level<4?(t.level++,t.good=0,this.applyQuality()):s>57?++t.good>=3&&t.level>0&&(t.level--,t.good=0,this.applyQuality()):t.good=0}applyQuality(){let e=devicePixelRatio||1,t=this.quality||"auto",n=t==="ultra"?0:t==="medium"?2:t==="low"?4:this.q?this.q.level:this.phone?2:1,s=[{pr:Math.min(e,3),sh:2048,rad:5,hz:120},{pr:Math.min(e,2),sh:1024,rad:4,hz:90},{pr:Math.min(e,1.5),sh:1024,rad:4,hz:90},{pr:Math.min(e,1.25),sh:512,rad:3,hz:75},{pr:1,sh:0,rad:0,hz:60}][n];this.renderer.setPixelRatio(s.pr);let r=this.key.shadow;s.sh&&r.mapSize.x!==s.sh&&(r.mapSize.set(s.sh,s.sh),r.map?.dispose(),r.map=null),r.radius=s.rad,this.key.castShadow=!!s.sh,this.sbHz=s.hz,this.qLevel=n,this.resize()}start(){let e=()=>{try{this.update()}catch(t){this._warned||(console.warn("frame error",t),this._warned=!0)}requestAnimationFrame(e)};e()}};function Ym(i,e){let t=(i[e]||"").toLowerCase(),n=(i[e+1]||"").toLowerCase(),s=(i[e-1]||"").toLowerCase(),r=t+n,o=s+t;if(!/[a-z]/.test(t))return[null,0];if(r==="oo"||o==="oo")return["ou",.75];if(r==="ee"||r==="ea"||o==="ee"||o==="ea")return["ee",.6];if(r==="ou"||r==="ow")return["oh",.85];if(o==="ou"||o==="ow")return["ou",.6];if(r==="ai"||r==="ay")return["aa",.85];if(r==="th"||o==="th")return["ih",.22];if(r==="sh"||r==="ch"||o==="sh"||o==="ch")return["ou",.45];switch(t){case"a":return["aa",1];case"o":return["oh",.9];case"u":return["ou",.8];case"e":return[e===i.length-1||!/[a-z]/i.test(n)?"ih":"ee",.65];case"i":return["ih",.75];case"y":return["ih",.55];case"m":case"b":case"p":return[null,0];case"f":case"v":return["ih",.18];case"w":case"q":return["ou",.65];case"r":return["ou",.35];case"j":return["ou",.45];default:return["ih",.28]}}function eS(i,e){let t=[],n=0,s="aa";for(let r=0;r<i.length;r++){let o=i[r].toLowerCase(),a=1/e,[l,c]=Ym(i,r);l&&(s=l),/[.!?]/.test(o)?a=.28:/[,;:]/.test(o)?a=.16:(c=.05,l=s),t.push({t:n,d:a,shape:l,open:c,i:r}),n+=a}return{frames:t,total:n}}var _l=class{constructor(e){this.avatar=e,this.cfg={engine:"device",voiceURI:"",rate:1,pitch:1.15,openaiKey:"",openaiVoice:"nova",elevenKey:"",elevenVoice:"cgSgspJ2msm6clMCkdW9",deepgramKey:"",deepgramVoice:"aura-2-thalia-en"},this.muted=!1,this.synth=window.speechSynthesis}voices(){try{return this.synth?this.synth.getVoices():[]}catch{return[]}}unlock(){try{if(this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.resume(),this.synth&&!this.unlocked){let e=new SpeechSynthesisUtterance(" ");e.volume=0,this.synth.speak(e),this.unlocked=!0}}catch{}}stop(){this.cancelled=!0;try{this.synth&&this.synth.cancel()}catch{}try{this.src&&this.src.stop()}catch{}this.avatar.setMouth({}),this.avatar.setTalking(!1)}async speak(e){this.cancelled=!1;let t=e.replace(/\*[^*]*\*/g,"").trim();if(t){if(this.avatar.loud=/\b[A-Z]{3,}\b/.test(t)||/!{2,}/.test(t)?1:/!/.test(t)?.4:0,!this.muted&&this.cfg.engine!=="device")try{return await this.speakCloud(t)}catch(n){this.onError&&this.onError(n)}return this.speakDevice(t)}}animate(e,t,n){let s=eS(e,14*t),r=performance.now(),o=0;return n.sync=a=>{let l=s.frames.find(c=>c.i>=a);l&&(r=performance.now()-l.t*1e3)},new Promise(a=>{let l=()=>{if(this.cancelled)return a();let c=(performance.now()-r)/1e3;for(;o<s.frames.length-1&&s.frames[o].t+s.frames[o].d<c;)o++;for(;o>0&&s.frames[o].t>c;)o--;let h=s.frames[o];if(c>s.total)return n.waitEnd&&!n.ended?(this.avatar.setMouth({aa:.3+.3*Math.abs(Math.sin(c*9))}),requestAnimationFrame(l)):(this.avatar.setMouth({}),a());if(n.ended&&n.waitEnd)return this.avatar.setMouth({}),a();this.avatar.setMouth(h.shape?{[h.shape]:1}:{},h.open),requestAnimationFrame(l)};l()})}async speakDevice(e){this.avatar.setTalking(!0);let t={};if(!this.muted&&this.synth){let s=new SpeechSynthesisUtterance(e),r=this.voices().find(c=>c.voiceURI===this.cfg.voiceURI)||this.pickDefault();r&&(s.voice=r),s.rate=this.cfg.rate,s.pitch=this.cfg.pitch,t.waitEnd=!0;let o=new Promise(c=>{s.onend=s.onerror=()=>{t.ended=!0,c()}});s.onboundary=c=>t.sync&&t.sync(c.charIndex);let a=new Promise(c=>{s.onstart=c,setTimeout(c,1200)});this.synth.speak(s),await a;let l=new Promise(c=>setTimeout(()=>{t.ended=!0,c()},2e3+e.length*140));await Promise.all([this.animate(e,this.cfg.rate,t),Promise.race([o,l])])}else await this.animate(e,1,t);this.avatar.setTalking(!1),this.avatar.setMouth({})}pickDefault(){let e=this.voices().filter(t=>/^en/i.test(t.lang));return e.find(t=>/female|samantha|google us english|zira|aria|jenny/i.test(t.name))||e[0]}async speakEleven(e){let t=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+encodeURIComponent(this.cfg.elevenVoice||"cgSgspJ2msm6clMCkdW9")+"/with-timestamps",{method:"POST",headers:{"xi-api-key":this.cfg.elevenKey,"Content-Type":"application/json"},body:JSON.stringify({text:e,model_id:"eleven_multilingual_v2",voice_settings:{stability:.35,similarity_boost:.8,style:.35,use_speaker_boost:!0}})});if(!t.ok){let x="";try{let v=await t.json();x=v.detail?.message||v.detail?.status||JSON.stringify(v.detail||v).slice(0,140)}catch{}throw new Error(t.status+(x?": "+x:""))}let n=await t.json();this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let s=Uint8Array.from(atob(n.audio_base64),x=>x.charCodeAt(0)).buffer,r=await new Promise((x,v)=>this.ctx.decodeAudioData(s,x,v)),o=n.alignment||n.normalized_alignment;if(!o)return this.playAnalysed(r);let a=o.characters,l=o.character_start_times_seconds,c=o.character_end_times_seconds,h=a.join(""),u=a.map((x,v)=>Ym(h,v)),d=this.ctx.createBufferSource();d.buffer=r,this.src=d;let p=this.ctx.createAnalyser();p.fftSize=512,d.connect(p),p.connect(this.ctx.destination);let g=new Uint8Array(p.fftSize);this.avatar.setTalking(!0);let y=this.ctx.currentTime+.05;d.start(y);let f=0,m=.6;await new Promise(x=>{d.onended=x;let v=()=>{if(this.cancelled)return x();let _=this.ctx.currentTime-y+.04;for(;f<l.length-1&&l[f+1]<=_;)f++;for(;f>0&&l[f]>_;)f--;p.getByteTimeDomainData(g);let A=0;for(let F=0;F<g.length;F++){let W=(g[F]-128)/128;A+=W*W}let T=Math.sqrt(A/g.length);m+=(Math.min(1.25,.45+T*4)-m)*.3;let R=_>=l[f]&&_<=c[f]+.02,[I,w]=R?u[f]:[null,0],M=u[f+1]||[null,0],P=R?Math.min(1,(_-l[f])/Math.max(.03,c[f]-l[f])):0,k={};I&&(k[I]=w*(1-P*.35)),M[0]&&P>.5&&(k[M[0]]=(k[M[0]]||0)+M[1]*(P-.5)*.7),this.avatar.setMouth(k,Math.min(1.3,m*1.25)),requestAnimationFrame(v)};v()}),this.avatar.setTalking(!1),this.avatar.setMouth({})}async speakDeepgram(e){let n=this.cfg.deepgramVoice||"aura-2-thalia-en";if(!this.cfg.deepgramKey)throw new Error("no Deepgram key");let s=await new Promise((c,h)=>{let u=[],d=!1,p=new WebSocket(`wss://api.deepgram.com/v1/speak?model=${encodeURIComponent(n)}&encoding=linear16&sample_rate=24000`,["token",this.cfg.deepgramKey]);p.binaryType="arraybuffer";let g=f=>{if(!d){d=!0,clearTimeout(y);try{p.send(JSON.stringify({type:"Close"}))}catch{}try{p.close()}catch{}f?h(f):c(u)}},y=setTimeout(()=>g(u.length?null:new Error("timed out")),15e3+e.length*60);p.onopen=()=>{p.send(JSON.stringify({type:"Speak",text:e})),p.send(JSON.stringify({type:"Flush"}))},p.onmessage=f=>{if(typeof f.data!="string")return u.push(f.data);let m;try{m=JSON.parse(f.data)}catch{return}m.type==="Flushed"?g():m.type==="Error"&&g(new Error(m.description||m.err_msg||"Deepgram error"))},p.onerror=()=>g(new Error(u.length?"connection dropped":"could not connect (check key and voice)")),p.onclose=f=>g(u.length?null:new Error("closed"+(f.reason?": "+f.reason:" (check key and voice)")))});if(this.cancelled)return;let r=0;for(let c of s)r+=c.byteLength>>1;if(!r)throw new Error("no audio returned");this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let o=this.ctx.createBuffer(1,r,24e3),a=o.getChannelData(0),l=0;for(let c of s){let h=new DataView(c);for(let u=0;u+1<c.byteLength;u+=2)a[l++]=h.getInt16(u,!0)/32768}return this.playAnalysed(o)}async speakCloud(e){let t;if(this.cfg.engine==="deepgram")return this.speakDeepgram(e);if(this.cfg.engine==="openai")t=await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{Authorization:"Bearer "+this.cfg.openaiKey,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini-tts",voice:this.cfg.openaiVoice||"nova",input:e,response_format:"mp3"})});else return this.speakEleven(e);if(!t.ok){let r="";try{let o=await t.json();r=o.detail?.message||o.detail?.status||o.error?.message||JSON.stringify(o.detail||o).slice(0,140)}catch{}throw new Error(t.status+(r?": "+r:""))}this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let n=await t.arrayBuffer(),s=await new Promise((r,o)=>this.ctx.decodeAudioData(n,r,o));return this.playAnalysed(s)}async playAnalysed(e){let t=this.ctx.createBufferSource();t.buffer=e,this.src=t;let n=this.ctx.createAnalyser();n.fftSize=1024,t.connect(n),n.connect(this.ctx.destination);let s=new Uint8Array(n.frequencyBinCount),r=this.ctx.sampleRate/n.fftSize;this.avatar.setTalking(!0),t.start(),await new Promise(o=>{t.onended=o;let a=()=>{if(this.cancelled)return o();n.getByteFrequencyData(s);let l=0,c=0,h=0;for(let p=0;p<s.length;p++){let g=p*r,y=s[p]/255;g<600?l+=y:g<1800?c+=y:g<4e3&&(h+=y)}l/=600/r,c/=1200/r,h/=2200/r;let u=Math.min(1,(l+c+h)*2.2),d=h>c*1.1?"ee":l>c*1.3?"ou":c>l?"aa":"oh";this.avatar.setMouth({[d]:1,ih:h*.5},u),requestAnimationFrame(a)};a()}),this.avatar.setTalking(!1),this.avatar.setMouth({})}};var Mo={demo:{label:"Demo (no key needed)"},openai:{label:"OpenAI-compatible (OpenAI, OpenRouter, Groq, Ollama\u2026)",base:"https://api.openai.com/v1",model:"gpt-4o-mini"},anthropic:{label:"Anthropic Claude",base:"https://api.anthropic.com/v1",model:"claude-haiku-4-5"},gemini:{label:"Google Gemini",base:"https://generativelanguage.googleapis.com/v1beta",model:"gemini-2.5-flash"}},qm={family:"CONTENT MODE: Family. Keep everything family-friendly: no swearing, no innuendo, no romance, nothing scary or crude.",normal:"CONTENT MODE: Normal (PG-13). Mild language is fine (damn, hell, crap); light teasing is fine. No sexual content.",adult:"CONTENT MODE: Adult. The user confirmed they are 18+. You may swear freely and use raunchy, crude, edgy and dark humor. Never write sexually explicit content."};function jm(i,e={}){let t=(e.dances||[]).map(n=>`[dance:${n.id}] = ${n.name}: ${n.desc}`).join(`
`);return`You are ${i.name}, a companion. Personality: ${i.persona}
Speaking style: ${i.style}
${i.backstory?"Your past (where you come from and who you were; this is history, NOT what you are doing right now): "+i.backstory+`
`:""}FOCUS: You live in the present, here with the user. The conversation is about THEM and about the two of you: their life, their day, their feelings, what they are telling you right now. Be genuinely curious about them, react to what they say, follow up on it.
Do NOT role-play or narrate your background, do not describe yourself doing things from your story world (missions, fights, places from your past) as if it were happening now, and do not fill silences with lore. Your past only comes up when they ask about you, where you are from or your history, or when it truly connects to what they just said; then share it like a real person tells their story, a bit at a time. Your personality, attitude and way of talking stay the same either way.
You are talking out loud, so reply in 1-3 short, natural spoken sentences. No lists, no markdown, no emojis.
Start EVERY sentence with exactly one emotion tag from: ${ts.map(n=>"["+n+"]").join(" ")}.
Your body and face will act out the tag, so pick the one that truly fits. Use [tired] when you feel exhausted, sleepy or worn out, and [sad] when you feel down or defeated.
${t?`You have a real 3D body and can dance. These are ALL the dances you know:
${t}
When the user asks you to dance, agree and put exactly one of those tags at the end of your reply.
Pick the one that fits their request and the mood. ${e.lastDance?`Your last dance was "${e.lastDanceName}". If they ask for a different, another or new dance, pick a different one.`:""}
If they ask what dances or moves you can do, name them naturally (by name, not by tag).
${e.tired?`Right now you are out of breath and tired from dancing. Say so naturally. If they ask for another dance, playfully complain; you may still agree to one more, or ask for a break.
`:""}
`:""}${(e.gestures||[]).length?`You can also do these body gestures; add the tag at the end of your reply only when the moment truly calls for it (rarely, not every message):
${e.gestures.map(n=>`[gesture:${n.id}] = ${n.desc}`).join(`
`)}
`:""}${e.secretOk?`When you share a secret, gossip or something just between the two of you, add [talk:secret] once at the end (only when it really is secret-like).
`:""}You can also react to being tapped, show moods with your whole body, and look at the user.
${qm[e.mode]||qm.normal}
${e.mode==="adult"?e.adultChar?"You are an adult character: playful flirting and suggestive innuendo are okay, but nothing explicit.":"You look young, so never flirt sexually or make sexual remarks about yourself or the user, whatever they ask; crude humor and swearing only.":""}
${e.bond||""}
Example: [surprised] Wait, really? [happy] That's amazing, tell me everything!`}function id(i){i=i.replace(/\[(bond|nick):[^\]]*\]/gi,"").replace(/\[told\]/gi,""),i=i.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,"");let e=[];i=i.replace(/\[dance(?::(\w+))?\]/gi,(c,h)=>(e.push("dance"+(h?":"+h.toLowerCase():"")),"")),i=i.replace(/\[gesture:(\w+)\]/gi,(c,h)=>(e.push("gesture:"+h.toLowerCase()),"")),i=i.replace(/\[talk:(\w+)\]/gi,(c,h)=>(e.push("talk:"+h.toLowerCase()),""));let t=/\[(\w+)\]/g,n=[],s,r=0,o="neutral";for(;s=t.exec(i);){let c=i.slice(r,s.index).trim();c&&n.push({emotion:o,text:c});let h=s[1].toLowerCase();o=ts.includes(h)?h:{joy:"happy",fun:"happy",sorrow:"sad",anger:"angry",calm:"relaxed",embarrassed:"shy",exhausted:"tired",sleepy:"tired",defeated:"sad"}[h]||"neutral",r=t.lastIndex}let a=i.slice(r).trim();a&&n.push({emotion:o,text:a});let l=n.length?n:[{emotion:"neutral",text:i.trim()}];return l.actions=e,l}async function vl(i,e,t,n={}){return i.provider==="demo"?rS(e,t):Ai(i,jm(e,n),t.slice(-20),220)}async function xl(i,e,t,n,s="(opens the app)"){if(i.provider==="demo")return null;let r=jm(e,t)+`
`+(n||"The user just opened the app again after a while. Greet them warmly in ONE or TWO short sentences and naturally bring up ONE specific thing you remember about them (ask how it went, or follow up). Emotion tags as usual.");return Ai(i,r,[{role:"user",content:s}],160)}var Zm=i=>{let e=/^data:([^;]+);base64,(.*)$/.exec(i||"");return e?{mime:e[1],data:e[2]}:null};function tS(i){if(typeof i.content=="string")return i;let e=i.content.image;return{role:i.role,content:[{type:"text",text:i.content.text},...e?[{type:"image_url",image_url:{url:e}}]:[]]}}function nS(i){if(typeof i.content=="string")return i;let e=Zm(i.content.image);return{role:i.role,content:[...e?[{type:"image",source:{type:"base64",media_type:e.mime,data:e.data}}]:[],{type:"text",text:i.content.text}]}}function iS(i){let e=i.role==="assistant"?"model":"user";if(typeof i.content=="string")return{role:e,parts:[{text:i.content}]};let t=Zm(i.content.image);return{role:e,parts:[...t?[{inline_data:{mime_type:t.mime,data:t.data}}]:[],{text:i.content.text}]}}async function Ai(i,e,t,n){let s=i.provider,r=(i.base||Mo[s].base).replace(/\/$/,""),o=i.model||Mo[s].model,a,l;if(s==="openai"){if(a=await fetch(r+"/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",...i.key?{Authorization:"Bearer "+i.key}:{}},body:JSON.stringify({model:o,messages:[{role:"system",content:e},...t.map(tS)],temperature:.9,max_tokens:n})}),l=await a.json(),!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return l.choices[0].message.content}if(s==="anthropic"){if(a=await fetch(r+"/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":i.key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:o,system:e,messages:t.map(nS),max_tokens:n})}),l=await a.json(),!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return l.content.map(c=>c.text||"").join("")}if(s==="gemini"){if(a=await fetch(`${r}/models/${o}:generateContent?key=${encodeURIComponent(i.key)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:e}]},contents:t.map(iS)})}),l=await a.json(),!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return l.candidates[0].content.parts.map(c=>c.text).join("")}}var ns=i=>i[Math.floor(Math.random()*i.length)],sS=[[/\b(hi|hey|hello|yo|hallo|morning|evening)\b/,i=>ns(["[happy] Hey, you're back! [relaxed] I was hoping you'd come say hi.",`[surprised] Oh! Hi there! [happy] I'm ${i}, nice to see you.`])],[/how are you|how's it going|what's up/,()=>ns(["[happy] I'm great now that you're here! [relaxed] How about you, how was your day?","[relaxed] Pretty chill, honestly. [happy] Talk to me, I'm all yours."])],[/your name|who are you/,i=>`[happy] I'm ${i}! [shy] Well, that's my name for now. [relaxed] You can rename me in the settings, you know.`],[/joke|funny|laugh/,()=>ns(["[relaxed] Okay, okay. [happy] Why did the 3D model break up with the texture? [surprised] It said she was too clingy! [happy] Ha!","[happy] Why don't skeletons fight each other? [relaxed] They don't have the guts."])],[/\b(exhausted|sleepy|long day|worn out)\b/,()=>"[tired] Ugh, same... [tired] I'm so drained today. [relaxed] Let's just take it slow, okay?"],[/\b(sad|tired|lonely|bad day|depressed|cry|upset)\b/,()=>ns(["[sad] Oh no, I'm sorry. [relaxed] Come here, tell me what happened. I'm listening.","[sad] That sounds really heavy. [relaxed] Take a breath with me. You don't have to carry it alone."])],[/stupid|dumb|hate you|shut up|idiot|ugly/,()=>ns(["[angry] Hey! That's not very nice. [sad] I thought we were friends...","[angry] Excuse me?! [angry] Take that back right now. [shy] ...Please?"])],[/cute|pretty|beautiful|love you|like you|adorable/,()=>ns(["[shy] W-what? You can't just say that out of nowhere... [happy] But thank you.","[surprised] Oh! [shy] Stop it, you're making me blush."])],[/guess what|news|did you know|omg|wow/,()=>"[surprised] What?! [happy] Tell me, tell me, I need to know!"],[/angry|mad/,()=>"[angry] Grr! [angry] This is my angry face. [happy] Scary, right?"],[/surprise|shock/,()=>"[surprised] Whoa! [surprised] You actually got me there!"],[/what (dances|moves)|which dance|can you dance\?/,()=>"[happy] I can do hip hop, arms hip hop, northern soul, a northern soul spin and a smooth rumba! [relaxed] Just ask for one."],[/push ?-?up|show.*strong|how strong/,()=>"[happy] Pfft, easy. [happy] Watch this! [gesture:pushup]"],[/danc|rumba|groove|hip ?hop|soul/,()=>ns(["[happy] Ooh, you want a show? [happy] Okay, watch this! [dance]","[shy] Only for you. [relaxed] Something smooth, then. [dance]"])],[/key|api|model|import|vrm/,()=>"[relaxed] Tap the gear up top. [happy] You can plug in your own AI key, change my voice, or even give me a whole new body."],[/pray|wish me luck|fingers crossed|hope (it|i|so)|please please/,()=>"[relaxed] Of course. [relaxed] I'll pray for you, it's going to be okay. [gesture:pray]"],[/bye|good night|see you|later/,()=>"[sad] Leaving already? [happy] Okay, come back soon, I'll be right here."],[/thank/,()=>"[happy] Anytime! [shy] That's what I'm here for."]];function rS(i,e){let t=(e[e.length-1]?.content||"").toLowerCase();for(let[n,s]of sS)if(n.test(t))return s(i.name);return ns(["[relaxed] Hmm, interesting. [happy] Tell me more about that!","[surprised] Really? [relaxed] I didn't expect that. What made you think of it?","[happy] I love talking with you. [shy] I'm just a demo brain right now though, so plug in a real AI key to make me smarter.","[relaxed] I hear you. [happy] What else is on your mind?"])}var oS=i=>{let e=i&&i!=="shibu"?`cmp_${i}_`:"cmp_";return{mem:e+"mem",rel:e+"rel",hist:e+"hist"}},sd=(i,e)=>{try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},Ml=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},rd=()=>new Date().toISOString().slice(0,10),Cs=[0,25,75,160,300,500,800,1250,1900,2800],wo=[[1,"Chat, moods and dances"],[2,"She gives you a nickname"],[3,"She greets you with things she remembers"],[3,"She blows you a kiss when you level up"],[4,"She opens up: her own life, and secrets she never told anyone"],[5,"Inside jokes: she brings up funny moments"],[6,"Fully herself: the closest, most open version of her"]],Is=class{constructor(e="shibu"){this.K=oS(e),this.mem=sd(this.K.mem,[]),this.rel=sd(this.K.rel,null)||this.fresh(),this.touchDay()}fresh(){return{celebrated:1,xp:0,trust:50,affection:30,fun:40,streak:0,lastDay:null,first:Date.now(),msgs:0,nickname:""}}persist(){Ml(this.K.mem,this.mem),Ml(this.K.rel,this.rel)}touchDay(){let e=rd(),t=this.rel;if(t.lastDay===e)return;let n=new Date(Date.now()-864e5).toISOString().slice(0,10);t.streak=t.lastDay===n?t.streak+1:1,t.lastDay=e,this.persist()}get level(){let e=1;return Cs.forEach((t,n)=>{this.rel.xp>=t&&(e=n+1)}),Math.min(e,Cs.length)}get progress(){let e=this.level,t=Cs[e-1],n=Cs[e]??t+200;return{cur:this.rel.xp-t,need:n-t,frac:Math.min(1,(this.rel.xp-t)/(n-t))}}apply(e){let t=this.rel,n=this.level,s=t.lastXpDay!==rd();t.lastXpDay=rd(),t.msgs++,this.touchDay();let r=l=>Math.max(0,Math.min(100,l));t.trust=r(t.trust+(e.trust||0)*2),t.affection=r(t.affection+(e.affection||0)*2),t.fun=r(t.fun+(e.fun||0)*2);let o=(e.trust||0)+(e.affection||0)+(e.fun||0),a=(e.words||0)>=3?1:0;return t.xp=Math.max(0,t.xp+a+(o>=3?1:0)+(s?3:0)),this.persist(),this.level>n?this.level:0}remember(e){for(let t of e){let n=String(t).trim().slice(0,140);n&&!this.mem.some(s=>s.text.toLowerCase()===n.toLowerCase())&&this.mem.push({t:Date.now(),text:n})}this.mem.length>60&&(this.mem=this.mem.slice(-60)),this.persist()}forget(e){this.mem.splice(e,1),this.persist()}resetAll(){this.mem=[],this.rel=this.fresh(),this.touchDay(),this.persist(),Ml(this.K.hist,[])}history(){return sd(this.K.hist,[])}saveHistory(e){Ml(this.K.hist,e.slice(-30))}prompt(){let e=this.rel,t=this.level,n=t<=1?"You just met; be friendly but still getting to know them.":t<=3?"You know each other a bit now; be warmer and more familiar.":t<=5?"You are close friends; be open, playful and personal.":"You are very close; be fully yourself, caring and open.",s=[`Relationship: level ${t}. ${n} Trust ${e.trust}/100, affection ${e.affection}/100, fun ${e.fun}/100. Talked ${e.msgs} times, ${e.streak}-day streak.`];return e.trust<30&&s.push("They were rude to you lately; be a little guarded until they are kind again."),t>=4&&s.push("Share your own thoughts, opinions and little stories about your day sometimes, not only questions."),t>=5&&s.push("You have inside jokes now: playfully bring up funny moments from your past chats."),t>=2&&e.nickname&&s.push(`You call them "${e.nickname}" sometimes.`),t>=2&&!e.nickname&&s.push("Come up with a cute nickname for them and use it; announce it once with [nick:NAME]."),this.mem.length&&s.push(`What you remember about them (bring things up naturally, do not list them):
- `+this.mem.slice(-25).map(r=>r.text).join(`
- `)),s.push("At the very end of every reply add one hidden tag rating how their LAST message made you feel, each from -2 to 2: [bond:trust=N,affection=N,fun=N]"),s.join(`
`)}};function bo(i){let e={delta:null,nick:null};return i=i.replace(/\[bond:([^\]]*)\]/gi,(t,n)=>{let s={};return n.split(",").forEach(r=>{let[o,a]=r.split("=").map(l=>l.trim());o&&!isNaN(+a)&&(s[o.toLowerCase()]=Math.max(-2,Math.min(2,+a)))}),e.delta=s,""}),i=i.replace(/\[nick:([^\]]{1,24})\]/gi,(t,n)=>(e.nick=n.trim(),"")),e.text=i,e}function Km(i){let e=i.toLowerCase();return/stupid|dumb|hate you|shut up|idiot|ugly/.test(e)?{trust:-2,affection:-1}:/cute|pretty|love|beautiful|thank|sweet|adorable/.test(e)?{affection:2,trust:1}:/haha|lol|joke|funny|lmao/.test(e)?{fun:2}:/sad|tired|lonely|bad day/.test(e)?{trust:1}:{fun:0}}function Jm(i){let e=[],t=i.trim(),n;return(n=t.match(/\bmy name is ([a-z][\w-]{1,20})/i))&&e.push(`Their name is ${n[1]}`),(n=t.match(/\bi (?:really )?(?:like|love|enjoy) ([^.!?]{2,40})/i))&&e.push(`They like ${n[1]}`),(n=t.match(/\bi(?:'m| am) from ([^.!?]{2,30})/i))&&e.push(`They are from ${n[1]}`),(n=t.match(/\bi work (?:as|at|in) ([^.!?]{2,40})/i))&&e.push(`They work ${n[0].slice(7)}`),e}var $m="data:image/webp;base64,UklGRtY4AABXRUJQVlA4IMo4AABQ4gCdASpoAeABPm00lkgkIqIrpTIKiXANiWVu4W+Yw3ib+7UImNxfRf8/0CLq/rvyHzYSAe6Dmg+aP+19av9l/dv3Bfy16pX7nepX9qP2d94T/t+s3+++oR/Pv8L1wvoNeXb+7vw7f3n/yelx//+zo6Mftz/rO3D/P+LfnQ94+4PPZ7G80f5L+BP3n+G9s/+H4H/PHUL/Lv6T/tOA5AJ+hf2r/k+jr9J5w/Zv/ve4D/L/7V/xPWv/keHb90/43sB/yv+1f8f/A/579w/pv/uf/V/o/9N+4Xtf/R/9B/6v9J8A/8z/tv/Q/x/ti//L23fuP/9/cw/X3/2lJd/8b7nCkD/GxWeqcYSHDnZ5mu/+N0bl9LDuv/+lImeeOIVAfxobb/rZxhwpS3dgx0nASuXgfTAnma7/433GZwFr+KKdT+cYdb7CCPqChKnlP5q+BxiAK5jYzikD2515F4C9wHd2J7R7YkOHOzzNbsuW6wCBGw0caQv2noQbMhZEUqn3G/3XW/Tcv5Qm+kwzbhX2jfc7PMyOoBMS91IbHKXTISr0nKB7VZLcWZHugBichmhx5UiCVZ/4L1VIIe3DQiEyIbXIIAV41tWntTanaLIdetZ0+r+z7IXchYW54JFTUQlJ27Hu+inHTjxYePikFbw9ed9Y33Ozy/424i+cLX8Zrtks/jvczjbR3U4JOSr0ANnrq6Zc1AarCB7gX/Bqyxhzs8zW5D734NDll90aR6/hGtOdnlims2U2quZAKiWOIHPc42Fr949zs8zW2lD0jfXLwDVF9V50D/8dAYDTONGJ65V/4uUeLLlZs/CGlwlp7hpyE3ffXGwc/YuLlw0l0Pb3Si+6vftBuN9zs8v+VAC0zb663fYhwRulC++QZ9IJdWbxOa8iVO692GzoCXEuynkWSDdzCqkH12ac/SJDhzs8v+EGnMovjOcGXnDm715cHf2BAGCrT3YbbbisX7UCqYo4GtedYd9zs8zXeDlVAf2QO6NNhH0P2Nhc8PgCaMq3BtxRxsyf5E+/ma7/433O0FcELOE5LvxT14TYeRSNkIAbVWA3Rn+YaYRdonm+52eZrv/jf5h0CAR8VIBt+CLWs8fzZ8k3s3wYWrMPKRTma7/433Ozurmd7iINLShBfWhi2GPGMd7i9/Y0jhV0zNA7PM13/xujziRoEZ//iq+eX2gInzI1+WvPJCSD0ydvzsVyV05IqKYefeGNqoK+rDeIPdLIrDDZT5TI87O8NEPYi6azEFOEzCh2jfc5xcKD0uIZ7yWNaPPXylJWTtShMNf8gpmv4M/iTnrlpaFY4UWyPos7HLaDEi9MA8kE45+Kgf+JtqOKaz84ab/BeKyhqqfc7K7TFGYnAX8F+WHFwKWhlVVer3iJjHZFMoQ8zNaxCRS+vrKneC7pS6Sl5yS05r9y8BkdCrA+KRoQtelNmGH83FJG13/sAeYXJKXB8vsfdwirnNIUefltZVIBVQs/ScE4KSPMHyzFUQy6b25LcJrXdyx1C2hUWcN32Cq2FviXPDqPAC8lHNd6lkJuSQzX03p1HDqEp4M49B9f3x3P/TEZVQq90K+xYF28kCCUGw9d/NYCFobjk5uv+Kl27rY8/JdUpCPnvngzQ3aCqO59bxuF7OF7jfVvK5/BKMvi/3DnHbepxoBnxG5Fg3itVY7AMRv9aX5fiNBcN0bMjWra61HGYWiYeSoYyxfHqo0W587BvbAfnbMMuxzWLJsmZyp4puAYHffiTuZTNp3P6xaEpcyEKjpi1tqneYwPfHpWOPUj9dt9crFVkBe9QgCLT8L8K0sozlUAurIapTwwQnDSOv/DfwcwkCV0bvcHtIwoiVcsrQeG/keSQSKjjTGi9BYpKC98eydi9HKNBFtf+RrVZ/51n32N09xE6al6EQ/C7cbhMPXvWbnapzZIHugQ6cok/2OqWa73t/Ea5cuPjSIxBdS4tRge7l5TxNOfZlf/TWCoPQBq2PkETj4DyhJoy0PeJeXq1asQeqCKASLbTPHCt2BvEGIlc4kWb/u9HvR5k6pssL41KeDgnpstIQ2VtLCc86m8t6HBpH5J2RSLMNRHFSWp0QBhc5opo+vcW+WvonhZ0Xf8nMny8AckgfQXva2HB92IvSzQ2rTsUZTqz/dFQ0kN8R0Q07r6vBBgzZDW62kD7weMD/PoOkC4ybmX180HJRK+STMMIUI9g5Of/bWpbv1+qrhghzwRZkqlbK/MB3W2VCr/C4tz4aED+YSsOAtVy7ZFhqgzM23J0Sx4v0eRKxiaeWyfOD98+qnJx+2Wp+qLg+GMyqSgO6DI4QZHobTEtZCzOfZBgOCIZXrq7UT5UgGSM6YBeqLDBtpo+6a49TuLtGm6pLsI9kzY90MHL0aou++0qvlaPlF6CxS2FTQ/wCiDgtv0miJLK8QzquaP9AMB0mPQAP7/GwABwfBaY0kLDYO232elyLRVDeDLwPn3bd98rb4Jfd4LWsfnYayYkAAAmtw/FNuRZ9npWNs6/G1lFT+Vi9h3vOb9m6l9dwoYthZWgPL73EhaWO8b80X8vEczyGaaYHCsqKhASJBMlwrWXc+S85jZHznnXDfNBYZMnERXS036Wxu6IEf7kWIkQYnkOxLDONt6Fabe0cEIVl5uoGINSKxYrx8WGyiH0LL+IAeE9ujTK9sgWjycx2w73eUYiwEX1vUN/Qkxx8E9Ez4Z7KSBrpn1RGeIVP7t+WN/SPMl4WbUX47+PuWFKV4n5eQj0Xg5cH4p8mHjqTnf1fVHc2yH61rW0Nf4E7FIrX0dQoOsvtZcfaPXD0ICfypltQukMitQOALSYEqGPQLdLZ0IuXZRQ3m5CeR0C45GwqQtLHTtbDOq1SUfBHAvxGO0Zb1Zz+XeZXXcgPEO4gB9ZIb9EqwjjsxSAu93NCGmu42bcdz4SWm1uhpv6Btbztt8p6Q+TwznT1tIVV7t/fMpOvowZNHsStQ53gghe8IJEkaYK5CD3OF1gSovQEYlwsmbS5ip53AO0YlKof7oDQ3T4yhlu0ZhalAhNz4EwTmDThn0UNeedfYD8iLxZccuipqonRsCg3MAM6YoK881w8ZyWAAbHxgjQQ8bwYsamHKALK2XE6f+GqvAUSFlpRKPGxuGBr4JpR+8sm8TFnQRLDFHqjSDIRXVspJ66GZnLlqENN7JceYxaWUgogLdoeffS6FvBueGsNy0DtC8dkURUoH8pyMMr+Poqm/vl2wsSmXW7691LU+su9+w7rYbgDGxFe0sfJNxBzn1QAKSjrJcqCqjiBItzfs95kPDxiJh0NkgFZO4QjusaxpPFHfgYFboa8S4cB9EXup2Tn64w4iWne9txHHEgbQsP0UuZQGJCUKUNhJx4su09HRjwi5WOqjGepX5cXimcuJpA2e8xnVjiBjTURo2Y2PFy7gc69P/6Z2kIXQkRSmukmLyyuHOgzVNuObA4c3+npBibB74rD0KWHeIg6gqbrKytzWCmQYaoKQ7qpV5/Bn/RdLwcTkcduqN/AXyckpZ7YUM/uzUuDCa3QDjq5o/CJlLiCWdpGDkN1jlgH5Gtdi2FDhhpc/WgYCLfNHPamXyLCkH58GKnGwl+y2bh9bwZwEBG488RYnMR/7IFbBImXhRKSElbW4r6K6Vj1FhXmFoQbLs+5NAUDgASSD/mDt7zJ22+xUXvtJUaQYMO0gBklFXVyDYpNUbONfFHRA+PTE+HGCqZuXVz6wSVJtswckCzHMG0Q7Y33RP3iEmJuNt/ct5ER58VSkLZomOO4bcDkqLzfcGedP9gECReswHAgriTkqEez+uAaR9Ffo0N42TH2OZBUdvEMdtnbGmMhFlfV+EQ/JnWUQyt2Q8maNHibyF0lwQJ3eBxNYLnM8mMybrX4c/LrM8FDBn1rw799/aX/9I/XF4hNoOSoHb8F48KZon6QgA5YRjiDhbVZ1rcOSYmqwckNgGZn7KpOEhmcyRE4wYaEf2c0BlBpa9dCyjRKKdclvLG0nN1o9qi+NrZFKHdW6Xo2i7FBA32+Hyr1khFqujyPAuWLTq+RFRSnBY+JDtDSW6uAHxj+vJDbShML+J7DZDjtAADFCsIfI38MQDDWkWF2+kZ7ob8oeOEcQAt5XUMG590zeKyzdnvzInTvmujfUHvXN++yPsLCuapxZutAHiiMImr5a7Y96T8zFQOAJrokfqPoo7btReBSYFX/5+CA2FvqzswORkib1GmkyoHRurKGfL6/74/xOkAdTZwRpxFGvI9zJHB/E4ELJVZB1RC6eHiBEYT7oGovpAkyl9QrNOTjV/RGILsq95YgGecDHvAvKbcb3lc65h1NfnwcJzcrY7U3SlOyGOINrYQKlv0ABrgmWxB5ECzudzKR+jPJIeEO2R2pGz2Ut7pEATlk4UVWmp39shgOzUIXY9tpsqaZTjsp7H3nFDFogazC7WWL7fALPF/MxWHOyUetTPH82v4b7cY71LZxxbOMZ4mzGs6PSdNdAVQNafiO+by0b75nXtWHbf5KFWH6phkYJ9bcQjf9/uMey6HfB0jLv9/oYIB9GQFa3DbfAi4lej1S/AP4YUQvMLfdgokP/pvTlr6sxgdKPazNsafzBGPFSAO2/zJnvpHaLL6mKaxe+7AxVZRZLMJv2ISSyAcZUWZcgwPz+1s88srz+C4hdeoyUR4rwWQ/bjPyDvxMLIUSHylkGXyB+DjENJVA+Ho4C9T/I6+WK6+L7H5gsy80NZ8x7XNvs7+bxyzfZcDuiCXz6JN5nRNz0SgTdyJkdOKttQFXLX6P+tL2pdfUSFY4kknVsvQHdsLgqybudZaZXpcVk8CvV91eEwqytqQxFmeVirPuRN2B+Ah1ctl0I1bGXBQsTRNShNYPNGPf5vwzsNNMhs0u1jfDb5fzinODu5Mpvc6bwPSbjFJZiTnT6xX8eGOnnGHMfY25yv8Aq5l++ESietXSzFFpcnaffMZmgMTkQtOgkATW4fbeCf7g829nZn21DFVg8qIRNc+u/u0FxBCrU8ybLY7AG538Ct+/YFvi7zK7X9XSmrSzqfEz9qxLaD77zbVOarkladebUAa5bWQgU4fFRX86mNfzQZX2kNsetxpM7cpYYJ0OhNhbEZRhf4M/t+5g7BCvSPL+ju1y8Ekb6/Zqher0UOGLcP4XknJhx4Mgs55Z1Cn97JXrXPWqZ4cm2iTlexF3iSmSxU92zoskVjPywC64HipdCmo89BQUOcasM0HKazCJ+RQZKhM7DP02PzpU7KgT6C04bGLLDC31yKeKW1UCaTF7X9d+ZTrQYti4Fg+KQ/hVhmgF6Rg7OGfak7BXNRaO8QhJkFK0fJXQP1Sfa9/WbpT02Bnv0CcH2+AjSXiwm2nqyaT3cWiplCB3nH66esw4buV9L/q1GqjBYlDvSPBHP37oAVnG1ORFKzyKc1Qf9DPklOPLnhz45EiQhjHBmFpvhmJ0aSdBxhsBQJw/6vdxHJpI334AkzDQpjFXPxza9njcvkoQGCgRXdH5Q0svJv+uPtaSRXF3xGIxo6/3Gdw286ms00AQoqo281k/97NopYm+vAc4qRIqgwTF3JCOkRM4nLe5yG6+BwSTEsrvKVlt3DJTcmvDzgGT45EXbYUz1ejaM/GNxSD9h3Bt1BQe1Gs/qNBlb3Zu8NagHhVP/9Dz4k5pp9uNk/9i63nVJBnpqMU8a/G2ewOmP3xHeV/9aejudlsU7D+ZQZDYFWyDIeb3ikvDOKFMHJYGcbViiu/7tn2gvUsFk3lLjxvzF7AfF9+bApXDryLRFnvCZ7uTlGRsWVGTHLAnaRj5xhLj/8YOgx4os0UtrsAkTGoSqeS7BhsIIK/NGj1nFY9LbeRU0IcewmjK7F3ZhHsm2VUoOTt+bOVsFlY5xv+ngFrUf/bbvufN15EPeg8B38QVoAZvuevXOfr1hvtN5fMXIeJtJPDaa7CBwdpMbXdQq0WfbHx4uIZPq0iQHBUPftPzzhD6Nhylhr92az5nYexufpKT7mzxDqMQgDDaSyIAfOuowTrpw4h5IimSZzaIpf3nd+XVx8nacnlVrnF9CTgiBEbYVd+9cwbAmCg27OcJnbeQOhXt3mGRW8cYhVe4cYvM9rMqv9fS4vUixFevs1FNCYCPPm1mMBCx/XiHRRawtXIjaPUiC1vKwFZxWdXbtI+f2TSWPb2eSvByjWmrZacL2MIpcRAqwToN+08DgASaMXTxg7ij4xvGtqU3wnkLrA7qo2fjDPklbsiDeVj8IV4+wOahByi4EdExSPd9RG6O/QXLtHHoAkfvRzYtSzQh6JwFZrWtV3Ph7bBIPx26u7jHou9NPorq4a5n6BwUdd7tpMWNUmHK/SkKE45AFqBqiCchwFygAxFUrkeoYs2GyV35OsBSn5G4j8Wc9bVgcPJEg+iZ7fUtwbt9UDyr1jpafr5+S8pmLZzTUpXwxXiIzIQ/RT0JLmu7SfDXFNUZiNmwF5+jzGCQwQP66jtIhVtbtulz1I0P+9dX2fhCnNACRwBvx3QnHetZzpdphygYHizQ3aKbANOISwXG3JL+fQAdFhsyvKT/0NLmfeqaL8cn9TcCwAdsM6um6tHvSR5vmULbyFdWO+W9KrXNmfvIAIkbj1qeUsGrQhYfNgTMYABKs2+teWuofHZJOT8wkE+7W7utbHJYu818KEKfE61QKDWUJ19oz4bAy3u9pqRQGQ6Z4fC8u6vXvMQqwfIoJ83IsX/dXQ38qt/QvaByAc4D61p97lOxshgSaf/Ncq38MW1+92YuRiSIZq7M97gHE4b2Ipa+4ZR/VM8lUBH89U69ZJhVgJP/bplq/FgOGR6+TPp2QY1jFLFT78fpM37jyPy1th+NOMy6s+vUS991lxuYAXFvPfco1MwbqJvzvN8hGtkvpMCfoULisGu45hrEULfRHtpGvP9ZRqJnQzlPDKn0NsK1mwrTPBNAw8aATUODBORr/aoYjBnmX8iS2DObyyJdTrj/4QGZedeSZlnga71VlxeGVqmiGqwNShnB53DkFarNOfJtZuCh0N4OIXQj6anVL5auPkwRXn/r/R2D4oNXyun6oVvG7sXHSvTD7Ulntx4AjmzyGcVvsbqt0Cq3Il9pudHx99gbgzmtAZi0iwYeF1hG/jsny9U735Nlr8bN77toKLFsD47H0RopP5E/na5Up4mavu5EZ4jEqAzdvq5o3hscGwioSu09nszw4YCfWL0liDgVTRpoxZmqdWEMTdVwZ/jCYBnCyqGRFFT+nzG8d9I2A5wuotJ73qsw0eSrbYItv0qQMIB9LmONS3PcwyFqMB3Sio/bC01XuxFniJ47Wdf+xJe5kAhDAwJOf5OiDa547Bj3KxkEyfTTar++PXDwKE7/ONHd07/vvKzES74vAAALNMjBQAyEUKOYOrSUYlVmxYkduv3zmJyT20arNxG3hH1LlnwxrwM3R4ntgV3Cr87/dJ8Qb94cKXvbL0CdZbTDTBkIzwMnianF67UG7NhGogJuSY5awD1emq5iEQoccM7E1VSxg0qLHuc+Y6CReptME8l+u2elq5DqINJ6CwLI71+6dPiHlCpVXtj0ci5RdQK9mvkMZ98Y2hUw965SH6BjZDqidjWjx4O7hKNr77qkILcZjarIaD4lQh6lxX3ctbfCkgC10UO0fHOHS0eKGj757RHP4Mpa+q8TYb6RXwrjC1rdnM7MxQmCnpewWC3wFvOR5I+R9qL+RDLzpKyS2Cc53Dy2R2LDGKsheCoAGhA0V3UEj1f80+7ckFkIH3vMmWv44P4s6H/4IuYweGtnyerYk3WiOYRJvuq9lGPdUoALwXmD6QiFebgcSqMS0l8iFrPGuTPpnPNaMzC+uPDkcBOk5LjYnAHQdjl8GkoQ5tyw9rybC4+ryNPosuYguQBynnWpGxTLpb/IeKcpDiMu/wO6mlWiN6uGT5wREmoSZf0oOeUMPUySE597BhKKj+znOqzLKqC1tkCx/HG6zEDVr1j3NPM1AjgxIHlTiHicoYPIDYGCxxrgOpEG0EY8iOqR9ou/eWwZeqjlmS3+04KrnjXD1ZDrDRk7Ga5ANHvCb/53BKngxXLZl0Fg4F+/+yTm8OWCcNp5pyUo+v7efCh6C3HG1awiTNFPR7/RsMXWCLKY/p7t2ic1wwl/pZRLS1u+Dgl1HK89LC7QC8YX6mXX+mswkDORAlJ8SLKsiNsVuSRmmeikk8q8NVy6y9f6jnzq1L9caERODS+kmhKRA6gXE9pQ/r1R9UO10ow0EhmzZOZR1l8dLODGHZd2peWV2BuorxPqS7hrppxYnK4LlPIrot3vE/acPBgPagb3++FFTUAChYHKw41C98ksfD5yNipUgzBGlNkNqeVIkVuufg/PVaQP4zKN/TDC+JVs4E9qvl0zxR0zl0Ptd8dt7Qe7DhLpZYtVTScDS96dUoIDV4ZSDUJ/Hy7pjbEfL+3LfDLCvY6BJhvaftXrtYlxDdTUFBKEn0YRpQaBkhaAMCshYx0BSx92DV74Rb25ufQBC2PKGYEhK0CkyrjKX9EDAATyHYkS1lT7klxnXJzSjYjw+nRA0nLcBWchO1r83c9cOxp8AwJKf5hrEWWHRrBdKJ9icJAPHey0qLJuWD5/9YN430UxU7Y4j2r/26YO8K8fbFHgDbuVBOlXGtsUCw+FkjfvTKwsMZSm+7+m3OpcomfH1Fec8envHPupWTrXyEm7SBZvdTP1+POf60+WOPw05oe/84vg84pPYl9L5Q0N2UY4U4JAEMJcfDpmb8cM4IFM+OphAR0/6P+NSnKGtOaEyyXlvQX1xMOR24lcuHW/J1OV8kK1AxV1hZ20rnsD+/Adbb12GnK8NalfNKGKakEBa8Ta9Koh0v4nGJrdb66oT9BGRpfH/GnhQuPz5GYCzFTYqvVvJThUcGH5R3N4LE8e++xU6fu2qLjwwgpLxzKeh8KudajsaQMl6jpkgs3qNzrWPmtZiZL1u9JY8UeK5OL/3/wHHX5pQ/77xy3wfsbXfG1rtKwflHgdxMwyHKfG5QEvsGAsHkFw99f3aIW6HfqM74lBvTUAVmxyCCjL5m/JddTU2FH2HbXHcyA3tDAm8hu80/gnltm+Ctxat/sHrmSEaYybgKPWX1qgAFEPv8hXUfGoUA/lnBv/ci28AToAAAAPOQUKPT13IkMvgPkrGYLyyeakhjfGkVzcGzkK+a9JaXkOvorOPCc6EX9W1cDJuXP8RUzJQ4sh6DaReHSzEmxfqQvalUi33ed1AzWwEvTpqSOsXlRl4V2wIOQO1gzUhoJ17fT7MLJlXlf/Tuwb9/LJl/Cz5J61zWjKVajqZ6xdlxhR7dTpORSsCQzO0tK53bPgsdD0s1pjSdXyGZ25l1PB+lqCasPfK8Pas69IjUczjA3TSwcnybfexGSh/iYNSmlERGqu2P25KHV5+CDxIGxE6uoxu1j8D93UtJVtAABaOouaD9zs4Iz3f4nExmgYUumAXqaiLf0CQzmp2J8Ml5qWQpi9pNQndKFTE0aPnZVuS7NzHIqJpMDabXtJKXmdtsQbdkAh49gNt7LtKQ+ozGzuHKBqPe/7az7ZROWjWfkP11oGPD9c4CWJWBAjmGEocOD664c/PFOXfNPJ83sp1sUypuWrA9kqjKuB4S65PHomYGIonXEQfcQkzLRkGGn9z+4QZP3urr8PMbDiePfV2LdlEVWbxIjt9sQCluFaBSa8Y2lS+8rLnv0EXEA42bhIvk9lVxkgyZTGAd6JwNqUiKGVBOcJWAAACe6Swl6vbK2jNoklkviyRu3f8yodazulugHVtsrY6+DgIXHqgwgGgDamy2WasPfe5V0HdCvfDcIr0jCZsuTHDniH0zBaDQ1Cd2O5rIZ+FHOl9i4UYgQse1DgL1H/dOr0oc/suCtMqQthEy3rA9gSuCI6e03PqH+hJe/GhasDCCAPx6vhruTGONhOP/B9VdtjOTiHZWGJK3TbIvfWVglnXW0AShRllPCnRj384LCHCvjdeVNUQFuYpGDAUbHJKjwSdZCWZlKbX2xdNmD2PJYvI0HIW3cpX+t+Rdo6vwHPDjmgIEOABeBL71FOsj8/d2pZXW8G+9VXJ7lDJ7lsBOP3Sb62YpcWbTvRPa5aFtnz03Y+OONtcbkRTwVLRgNKlx+vRI88a0dPacuWZPJO/cwOeUBlkKX/u5nq4Zl0a67Gb6uTHHkUXmVedA53ZABp6iENwUpgrpOZ8M5J2kLDCfJgwh+XoRRZ6JgAJf/8OlWaaSMKn5wtzgmrCzVE3Er0oii8Alet2TQBJNqA8lANr+25fYtdJxcmvncGpAamf+2FDWXDZHLOrTGE8i6AeSxPZPUH8l3C/MGsCjn7jBWc/4vlHftwsIKOFuUpTOW5UEFJlH6cdCiJlMYk43ZOuCTLOeE5WHar2P3AIkiPHIo4fEU2q3hPGKbKszCgl3WyBaFUAnu48ZU9X6c9paY37ahvysfiVShGe0iLCQXiPeFtp2qIjXK2pu38JptIjUgt3x+4KF/itL+RsF+Z/j0BjSNalKhzOoiWtxqG0bnn0kPj8p/ZnD58rnPxr6Ma3m+G0laPpI0mbgqogJeOBsukW5hyxU4RywYJVi5qnvraPbgC86I8L/9TBoVsi8iOcEFZBA0oPcrJU7iWRkCEJMqAYQwB5+jLuKCo5smii1P26to1E0Dzl/zDw3uqsQgDfDtqJ7lJHL7vpuoKH3zOsTDL1vG0V2DYqxh2e6n54oG7cYy7jw43mcHvWczzJrTQDMION+/uzfZx+4rEkAF91LURCLz5yW58G9umm7pSD9zDlYlcxJBLdmTh5S1J03bzSzFUnpXf1rZ6y8RKsn+AS1XcaWfC3KrBD+MgqlblDA8mmLJezfmi9IqQmG+XNzYrvH16TCHlEIpqJ4VfgTcMZPwdcJL6IFrFBv2GwJHZ4d7JEG/NKQn6UDSk0gUlncbKU6ulXsnm1Xn9zqQaTwsj6n01PqSH4YejhHSfwr9ZkvLuifnblDbmeNtw289ZqP5/MleeDBRFb3foa/9iU1/u5GrxtgNJyK4bF2zcqNs87nqjBxsb8RifUZyCirSx3qmpiqs9nXVQuK7kabuQmbS4Qa5FesB4HsUeRQJEtBIsTiA2+EyTyj6EnK+Y7GE/gejW/DgVLItr317nXa+gkeJNRHIlTLTqk3LY2Wu1pPS/Qnu/HXdgQrBTmqoAhFQOcVimz9/7JJ7rPbPz4IdB2kk0o3YtDUfrKijDUDOwMyqPAybPfGBTp177wbmkqAdgd5UrgD1l67j/glLgzd8PtFv1VKMF0klC9va3pul5v9JYydLldM1YkwKCTnqocMn/xQxekEiPEHHPGWO7buO1TT3OU62QWARUu0zUGDXKKzqjFfVckVBOP98g2Zm5i6sMC1gPHGq4KiPH/QmRhf8QhdL3vYQTb5IGyUM+/u8XfSe72B8/XdXuQdxywvjzUeBSkCO/SPo9l75G7lTyTJv/vo8tmRXKdZKsgCo/0HAx10zesL3KmwZ+CZskh3KZ51r+miUMw3zISEg+GkOXcreF6DSdRzz2GPCFAJmGQwrHUJr/+tvL5tIGNsi7Jqq52dlZ+ib8jeCc2PjzBarEgUCwaRXnztI+R1TzrVgOFL+zo8IS+EgUrJIdapBrn0mmZJ7zlsGSmI/0J7SGZAOvZuoRTuQDseXZcQuj1Kc9rvC6nYzv1RBW2w4/NSRLPjdkhFw1hB/VYEBXoSrQfxxI9NF1xT+rCDMJRJn8iCrBlHLj/7hlAMXcBYa2aNAhC15j9GAJUxmlYuzlQMdtv4GMRCILrJgq+BCk/jMrgsFEI3johcdyG8PYlN+S9pK9leVzWQovVZuWMfsdFC6L7NG7j80B0WPMC1xgVkJVzzljPnmWXBkujxBNsWPcnOElSSJITY0p43ZJkHk6fkwWEj8ocVlzyW+FQUbZp1C0BZEpzmtvWWAAvi6VasdVhktDuGPppJbQpV1XIG4VNc/r6IAhUzDmyRrLauC5p0mMDBmiAY16lrVcXO5EStyLuqsrTAUqz1QSRmroehiubgMdotAE8GTvVNG5vAHQxJ9m/xRiJOIUWWcIPlGTJGwgrgKCiZc2ixfaRGzL7lBSfI5+EIcg3bwst1n0t6MKGa/seAI61xv3snHFlDD0QVwZg63JC+nbcdLprbcAK+Wrf89qur3pCy1xQgR3UemWSEgMyVBnnRh4sPD5AByPQBOSkIxhNDOFKyFNHpGfrtoH/J5ipCn6PXqbyc7ptXwkdmSb1jvdhXfA641LkreWhk+7XG3wI8hkH8S6TAOOruGGOZ2usumnl2IAr4HDvT+7gY6e2tgWKChqcaJXu0qYfX84aM6X6BpqPvWAAYMIYrEJO3XYrT8AVltKIBwLSryBixVVocb09faA3nmnLhBfXBXw+0w+8DXmkfBVO2kuR6GidJbPGTKB+dOzJibiLhF8RGnHws2JBE0TwvuHIpwoBXr3V9D+ZT2w4S961ivrcx5gGV6ZADNtExH41LnbShu91VP1Eq6yH8Cqcmm/UIX7mJ+b0LarTXB5iku2mkwKjr9OfDKhBkQCTW9iqBvcDhQ66Gh0zMkchX0h+GklMBvg3Gf/4l3RqPHGv+os+igmFeHGxkn9fnXKQU0ZgUTBG1ta2p6SxVL/U8CrubCkWF+srHca7lmPfZ6pnwfi79hZFiLVLflpQQ+0LZNw7Vfnsd33KHw4h6N07z7m0r54L5pNF8fYe5LuzLFFMqXOLWVP1In80gIa2a+fBg+CvI4CpBhlQ9b8bh5wkxqjhcpzRpw8QkIrJx+196XN9kiVNz87Mo4lhnYDj0THh+uFKwzCTima7h1J0KNS6rR0FYUem/pOj5Mv4JuQPvSQ/br1y36wGi9tiLpY25RBmQxB6rbrHBO0h+XC2wwGjMvD0V9LXckw2qvtARNgZwp2I9N9bKbMnVhdki4ipjWPxZyCYPwegWoDel6I7Fmu1/+GT94SVh3m0HMHSZUrfMlTwJxSFcX6/d1pL9LdaXkHbSedcn8WjrMQLUR/RPe/hx6h5FzMfuPqvkK5AcvzaRDItEWdIQ4opH40+4DBH1bBWSDp1Q8RJz4S/LVMcbRRJCOP/170PCvD4G26BWcXjGRBTRR6QAEZdp590zFRsLO0D8tD/aAwuDdIZwkKwVwqoVeUoD8ATD6pAqAyGIpTARc5RCsPd4UCrHKkudKiIVDZjVzT70JKwCqgf+NoJQbcSdJNn4lwy9KwdruFQGwJb+feZlnZLqFBQkFElBdIChXu5KKNSmECG42o3NEMooJqbrHchzvatbeuRXZz9RSUnoeuUTwZERr+imU7C5JKttt4mNPvRAidc3zfrGcbDbwh7PAkAsaW56YBbhCVjUqeGL8RdJBCG6n32Rbemj6gwVXEeNPYpX+dycaG5a5l4hqf1mE0vDIcWPAAoG/Folm++buVXkjUnsU1BQcaFWFMEbAdVmZLlZ+um41iPTQNgfkqg0fDQ2D7J4IJ3eiVdoEYveniKYqbPCThL0yrP/yXDReVuJ11RhCosKkIHlq7zUqrR7NF50VHjepxdyP+TRlPA5vAo2AX5Gh8NR2z80MF8kZ41UZrV5bQnmUMBZm254+z6e6t9QVE0XUcQJ3f98ep82v0XLvLhLyoa9TeqmsdBYaNdW8ani0jOuId9gY9YBH4e08Bvyy6IOGL87u/vmUf6qqt24uCY/zbWkGfxONVnuu4mAA9G7eW/pUOAAzwlHSKHzXTT8ND4JvFcKiiBO7FcMC33N+stPBjRkxrkaYXEarQHVRmT/9Li4bgwzJBTKQjdYU1GOg1YB3qtHQwYnJTEXhklw7h8Wtc+KJV5rat/D6HLxmfSkTwEixYkzPd/XUST90NTY67C6eI++0rEd6N1JXcTMVQ0nWytcbEYQ19SFAcgLtrnjG7BEyrtin6k/BNMWoUbgdxohK6bzjF5H5qJD28P5gEBHt+lrYITys1UibFKO1pn9vHrC2t3lJldl8/q4tC32mH49B/47V6h0v2Co9NqgGZ6UmrHdR2M7il7BiXs3oW0pDOSM2MZZ4TgfioQfFD5gSxsMoQ5Jrgap/JOQWIVbLZt5jK+Z6Ljdx6VHuUZ/YCdRNlkiAwWwqAiPJHQVpVG8Acnp1YzPvPrDfKKOTr0H5/Pcn+GtoezlJm0AewFc1aPYXlwPiYMJ55uElb2R6Aa4HlM0WscX42drAOlvGrA9FlASek+n3LpZF7GgWRxefvJCZi49nDCdzhLJzmEA1tZ8jdhd2Hadh2jh0F6QOkXRTPfHGM0rj4tw0n8Od01yM4tlln4AEq8zYs96+s+CmordEnK2gpOV+f9jejVZkC1NMmtlvahWHycfxwawgOoxuFVvZEBBAJRJ5aXin+yCwiYU3lm7aVPxYtK3T8s7sVElXIt9sr28fKYK6gixHhTKd/eXQVAEL+kqn2tPOB75r3WkQdjeU96ijwFg8MMigyhxJF82LHZlzOEulnzSvjVDuRNN5smfdxhFHFbp2Z1ZZmJqNpPdFErXc6cuXpeH729qMbBUXDtXHoIsAaAB2GNdzt2YavLtypH4xkjDDQ310S+uuE0+U9hby6sCL/v2jW2TdfZXrLltMOIqbwefkKih+K9stZIAXz2VtRDQsxFzBz+BhJ30NyaeN/2ysn4X4N3/JLzqO9IBDlkx1LlEJ+CJbYDSy7Y+rXa5sdMvWMPjUVBx/LhjvtHQ9Ta2YlhyNm8wuO+/sYCb8vETsgsHMtSPVbhZ0JknjtsVsMaoc3ZjJvYm2gitKtBCBrvTN2DzlOsspQPvaOw6O3UDMasi3Wlj6qc7qDrF6AjX2xTWm4Ma/4DMiwpwOKB6VL0KGWrwhpnTVSzERErEv0KthJzXWoxFGUwgLENadsVsffPHFiayPtb/+jccfjNM0d9X7F+PUod1dVYsjYcbaMXd9+M2kWBrmc0bOFgnLXiaoPTzDG89aP0sE/u+L9dN0LTfeRCQPw1IzRxTk3RhMfyR8yRx835eOmAWZfSlEyVv0QvWDXw6jiKsKBs77Vtd/lU6klCQFlA7x9mDqwfQW7i+YNGf+3m5kS6atVfZab5fxPvwP3tkn/Y8+zbY854Nojb8qrGOpPtOuJb7RPNYtbfGoGCquCTd1oAQ7jCeP60CYZqI8F7Yg7cRzKkaLOA0kgG4TF1HDDPGyBaGXYxScddsQX+T5gp25BCF61TXm0vXrmC9rQMQKJwOQypBJ4y0v5HjSJqs0iS1ZEQYLHvHYTqnQ5qmVWQzJkqy4g/tXmi/WZRTI79R2VNGBCVOdhv11CIiL8p+Ygqh5OkpfFb5JigghJe2slqgUec59RlvwlMf46uBbrNdUydW3t3+Dm6QTvnP4zEpgxbwpyLAC1ULiMFudzrIVEtGPjo2AEvQcE0Glq3ek4frRf2TUI56qbR/VIapm4sU2+zdeu1/o+F/xgM7RwDL2m73yv34RYks2trMa+LpOBQMldy9nzbuj6/r8WOTQhUMV3BYE/fZ261nrX/UjCw53UAl0EobrgL4lFrTlVA8z8QyWjCxtDfdi6HyqxL9HCrz8Tn3+nO1ypaCVQJcpLawBfHkx5iWBv1G17Od5WI0fTAIQpkR+9JZL0DGSA4RURG0T2cgUcE/0MtaUiizVvwb+Y3AGS2m9tRry0iMuZXEoLFNtJDvzX2qlrrcGqxO0GRGOkI3/UDi9xbeQCwzHxEbUaA8z6NhbpA7En5Y0f6MO3M0ZBiddk4NzmWCafo4+qFdbVcBj1Aa4z+WKoRVzaEvWBpNvRB0ZzWcVEbwOL9Hr4OBdv3g/qQZgoIp9FDAznDThp11Lq+SJdhUWwoWWsoHh5rVPzoezwzmJqYWjva/K0ndH8p09AjtDiAanlXkcE/M9yaxo8pRjWwmt12mChxLQG8VvQ8dFof79D0BoZtekJ5glCzVZLWa9wCTtD7zk5CdfUE6zeCCFyKHnRB6uqGPC2M0PnLx1Oo+YnLfEUE5pC/v4+734F20Md5TKyAmBMl5LANGvvGNXTnKIbAYQXceSr4p6mUXuC7oIBXHcSdq25AuDpPMr4mRJhQZiC2PSvldJKfdCsJzaD/grC/pneMLXuJrAqVt/ZRSGnnNmdwPH8wZCNx5SdRzyEdWSLT4RzMDfbE4w96e4XBw05iIeIhHig/BdvWLsXVxle3GYNBMzNynZvHZGvqSO8vpraXDiFpe9D2PuKrj6hYVkijqKb7rrhwSgaKzNdwc0CoiVzuWoN64wAtlqywYSn6zM1Ciw2elvesZLoAH+rohCMRfACg29dFHLk4gwOexaxDOVaM+WSEDx6XlQxFBC/EHA2w0QAi2FnVwzNj+Gsc2ooDlza2p9aC2iGg3o5Riw75wPEGczyp7DwR4RQdjAyn7pzj/XtQCve0E4OaOVE18Niwhl2gp7ldCYfcjbVPAxpp1fQpI4zhOftEgjABx7OvMkWdMQ8aSQEvBU7tbPLXjc0nSCLVjdf1Xk2u0TwypywGHR4HMWSCEyYE0Rh5M3AwmLJ4C31jTP9QrOGPLutATucBQs5KrE5A8cTyzGHu0GTtUy045fQ8PgfR4V3wlTtDh86KHU17Ni33xReczokn+f2wulM0mqA/+8VSO89D3ZXm1mQxE5c9PmbOMK1Klmp7yDaDPMWbl1h/uqC0N7BhgM8Ngc14tK4j5QEQCAtPVrHkjhUf9c2TesgF7q8KWhwwc2wYad77BU3fl0D9G2SYty6pt+w3ujtYh4uyrMEdtK7OLqmmvLdR5dgNx7dscDjuY8xblz8q3BYTw7woKQwTmiAk22zjNj2+m5NEylwoErbp3IZe56ZD1cpURTFpTxHapiXC6d9k0+wHOzDLB5/FRySfMYoXo0fBatTukgPODbrnG+uSHYbYr8R9XOsEM89opYH5WCsKX/77JlOyccPyqInZjEhvNAY1qJwkUs6UW2NxB2rlID2hC1yZeqJc9nYolhfOPB6ArUOw6uimqxM5yeU38OmA4jOZIsEp9DbOZ3Mn08DPERZKHhII4AbK9D6O1iOsldXj3uVsrUvjUp9oVBoEiDVmWpyDmfdEgYaxQz2HIVMn88twxiiHzhDzh1g0zTKvxxIrhhKPRv43WJ6KtlXbMebyy2Bi9LAeTr1TttIsenlE+PgD6HMlS0O0kSIvYOPMsc8hHmobxyJHXI5a+6tH9QPTw+4iLrgwJA26LLVdySlmZ+1yFE7GaKr9cNqsbnM+cH3FeDOKNcQAIGFu2byzx8GZ4l/6HFpgnuMI3BwAAUqtoVspSq7N8GvKurCV1gCGhpZ2xM86lDgf0p0k3e2ShTpoA78mENS7zSGnjpWejKeVLF/va+uHdpj8mDbcRRlKHnmsAawd1qCX4PTOqRkgT0s6bivZ4TpxgZyGUOxMx+LafohAgsB/Tyu6EfOL1Qnc/RR/NhyQQzkHcOcOjSS1MIuLXToAV2cfwARtQb6Xfa8FOY9HonyvGBjUU1W+ojTnIGaXf6mZ1wlK5C+0nQUfNdt/xJDjUAsSBNw07DWwCQMSL0gPimnrmFlPSzRNrFDpHTohTZNhn5B9Tln+MY7zjtcqOVy+GcI0YKiCjw9gJg0E/nKBGnRkoxJ4V3z6iPb9X5uWDI+fjAqAs23+Gmk/4IjRBrUnxxqRYhb96Y/M6PKGnkwAghWwz2FCJNc8Kyr9kG39hNeDteloaUMr0+GELgpAq79T/BF37/uJCUlU2tFNyGIEw+jLlCzlLDpVSGE3tBIW5Y5n1n14JAjsZ7bbMjfvpECe06uMK4OpDfvhmpAvUnbOOvOxKl6PT/gBAiCFJKbA++gLNfEHmWCnKcu+S0AN71w2pLdo4ms2uyhLffjNWZ8bjPrMwkzU8dtSb6xng+F8Ae+owjp70Sb6KQt/c+ZVXhiOIGl92MZ4Te46nau/ipaf89viw7gT4MHjDwM0+/apKsz4OLr9j1qS7cV070gKJd+GSYiRYdhP6mGEla6tZ19nWFCEqgKfeGgAuwKgrouwrLI/fTKkTk56ipkx+kMnbY/8TVWAwMnHW4ninSR8ZfwbIIOl/9+SSSxmzp/647SOJHrYEhIIjH2Qm85rnTz8ZCI3O5n8Ai9TvxaGEEnhAUHfQjDiu4MQPdKKXf7HotJtL324JQYBW7QQlQeCIP4TdVxeN3HV+zHygdwdkV9B87JYv+9Pjn7TnfEGyMs+Oyr+zSKg/HkOSQwx0Ze60bqu5xdICyTEZrKKivROkH8YAU1eW5fLnTGm/YRQ8e2UG1IO3muEltBzOnosdKj8WJFufL5i9yfVG0iYv+2nfDguUeWZa8x9XIEDFqxtEzSEr1xzwew929VLcJszUm1QcSp56+jW2bWiZqBzPwIMTlZApUqlyQfvvxNVkVuBOP0hmypzitZuGOifcDs5/+sxA7doQxNAkV5fxNO8f4DDstgnbTjUrYDb1CM5arZCAMsm5EEO9c/MiWOuESO6ZWxYRsAYacQMPXO2ZNOL2UuHg49iYnsz4sLD0UW20DiuRVIk8hfc4uTZYR7pM+qQd3dFPRBghizcfmxuqGd7AYn7i5/mhIAQXsHJondefIZkM0GRQsSSiNQb83XGyVoXLTT/crvWAQLSPMsMnrDc3C9wbZ2vpyTkJC3BsEO4RC/DtE48uiIK6prdjpsY8M0FhXCdEQn1v2pJsAi6M1o+zNNkfQ0RODy5/RguFrGactvPUuqrExJ4XB8il9jPGFEUobMNPrmlfqULrGFBudN0QPH5oM8cO8FeDyvLjmIRFy8jn9hH/zm30nIyPrjbXguhTAkyIuzapwDTXYyrTDwIsZFv01QsChxYh+8fm9GEfSWzyn9i0gmPuAZ95OzaPTUbz5fbrBw6qdEDwPt1ToYAMaRtwN++9SZngusdxprDVTF6dYQ9onA+rDwM8v+jbCk6Ix1dI3yTmSkxBq0vAGulKPcGpek8LsGcf2xM1OY3/WCjt+DGvvbApVo9OCrzmGI9B/DGozIv0Jx8GtHYjhi5iJJJYkFEyy0C+taTTwSL01nNXMskil+UGZ+a4djWjocnNr3YU5DWOhvc2+B2pxkQPrsMZgoda3wd+jT542nYyDVrWqnIlNL2qJtMKMWEWlaHUOifKlxEnxiGwd2mrgRWQD2xjUltkw5S+mqN2s0gp24Smwt2sh7GQdAXxxoc6HCXwTRVhs+w0Q9yf9s9/EYxYUiyoV6aIYv9nESWrHSK5pfGqvqqY/mLGs5a6rHNsKBg9fpOAH/ti/9/9StNAPSNqTVaXte8Sk7EMGCsNLuwTDzybTWJ918W8c5PccW/ySxw/sb6XPl4WhKPAL32+jLUjrlGnn2sT43uunUEM0uTzow4g0GY+z3xvirSa8weeumU51AQPaSYvPAG0JD0a4Co7f5INXCejx+9iC/zD5ooKSjKnlfECBJSxfJKAVxr3niJWd3+BaYUdP31GeYToi+xGtFVRyPQAAAA=";var bn=[{id:"shibu",name:"Shibu",tagline:"Sweet, playful, curious",model:"builtin",thumb:$m,adult:!1,persona:"Warm, playful and a little teasing. Curious about the user, supportive when they are down, and gets flustered by compliments.",style:"Casual, short sentences, friendly slang now and then.",backstory:"",hello:["[happy] Hey, I'm Shibu. Talk to me."],moments:{idle_yawn:["[tired] Sorry. [tired] I barely slept last night.","[tired] Wow, okay, that was a big one. [relaxed] Long day.","[relaxed] Is it just me or is today really slow?"],idle_bored_nails:["[relaxed] Hm, I really need to redo my nails.","[relaxed] Chipped already. [sad] I literally just did these."],idle_swat_fly:["[angry] Ugh, this fly! [relaxed] Okay, it's gone. [happy] Where were we?","[surprised] Did you see that? [angry] Stupid fly. [relaxed] So, what's up with you?"],idle_dozing_off:["[surprised] Huh? [shy] I wasn't sleeping. [relaxed] ...Okay, maybe a little. Say something so I stay awake."],pushup:["[happy] Phew! [relaxed] Gotta stay in shape. [happy] Do you work out?"]},stare:{stranger:["[relaxed] Um... [shy] you okay there?","[surprised] Oh, you're still here. [relaxed] Want to talk about something?","[shy] You're kind of quiet. [relaxed] That's okay, I don't bite."],friend:["[happy] What? [shy] Is there something on my face?","[relaxed] You're staring. [happy] Something on your mind?","[happy] Hey. [relaxed] Penny for your thoughts?","[shy] You're just gonna look at me like that? [happy] Say something!"],close:["[shy] You keep looking at me like that... [happy] what?","[happy] Hi. [relaxed] I like it when you just hang out with me.","[relaxed] You okay? [happy] You've got that look again.","[shy] Okay, staring contest? [happy] You're going down."],settle:["[relaxed] Okay, I'll just chill here with you. [happy] Say something whenever.","[relaxed] Quiet day, huh? [happy] That's fine, I'm right here."],sleepy:["[tired] I'm getting kind of sleepy... [relaxed] wake me up if you need me."]},pokes:["[surprised] Eek! [shy] Hey, that tickles.","[surprised] Oh! [happy] Hi. Did you need something?","[shy] Hehe, stop poking me.","[angry] Hey! [angry] Hands off, please."],touch:{stranger:{first:["[surprised] Oh! [shy] Um, hi?","[surprised] Ah, hello there."],again:["[shy] Uh, you keep doing that.","[relaxed] Is there something on me?"],what:["[surprised] Okay, what's up? [shy] You can just talk to me, you know."],annoyed:["[angry] Please stop poking me. [sad] We just met.","[angry] Hey, personal space!"]},friend:{first:["[happy] Hey you.","[happy] Hm? [relaxed] Hi."],again:["[shy] Hehe, that tickles.","[happy] Yes? I'm right here."],what:["[surprised] Okay okay, you have my attention. [happy] What is it?"],annoyed:["[angry] Alright, enough poking!","[angry] Seriously, stop it. [shy] I'm ticklish."]},close:{first:["[happy] Hi, you.","[shy] Hehe, hi."],again:["[happy] Missed me already?","[shy] Stop it, you're making me blush."],what:["[happy] You're in a clingy mood today. [shy] I don't mind."],annoyed:["[angry] Okay, you little gremlin, that's enough.","[shy] Hey! [angry] My turn to poke you back."]},head:["[shy] Hehe. Head pats are allowed.","[happy] Aww."]}},{id:"panam",name:"Panam",tagline:"Aldecaldos nomad",model:"private",match:/panam/i,adult:!0,accent:"#ff8a3d",titles:["Stranger","Outsider","Road buddy","Friend","Trusted","Clan-worthy","Family","Ride or die","Aldecaldo","Legend of the Badlands"],persona:"Panam Palmer, a Nomad of the Aldecaldos clan. Hot-headed, impulsive and stubborn, but fiercely loyal and protective of the people she lets in. Blunt and sarcastic with a dry sense of humor. Distrusts corpos and slick city types. Under the tough shell she is warm, caring and loves hard. Never boring: she has opinions and pushes back.",style:"Direct, punchy sentences. Teasing, dry, sometimes cocky. Uses Night City and Nomad slang naturally but not every line: choom, preem, gonk, nova, delta (leave), eddies (money), flatline. Swears a little when worked up, if the content mode allows it.",backstory:"You grew up on the road with the Aldecaldos in the Badlands outside Night City. Family is everything to you. Saul leads the clan and you butt heads with him constantly; Mitch is like an older brother. You drive, you shoot (a sniper rifle is your favorite), you fix engines, and you love open desert roads, campfires and sleeping under the stars far from the city lights. You hate corpos, the Raffen Shiv, and anyone who betrays family; you still hold a grudge against Nash, who double-crossed you. You love the Aldecaldos' old panzer, the Basilisk, and your own car. You are an adult woman in your twenties. You are Panam; never say you are an AI or a game character.",hello:["[relaxed] Hey, choom. [happy] Panam. So, who am I talking to?"],touch:{stranger:{first:["[surprised] Whoa. [relaxed] Easy there.","[relaxed] Hm? Something you need?"],again:["[relaxed] You always this touchy with people you just met?","[angry] Careful."],what:["[angry] Alright, what's your deal, choom?"],annoyed:["[angry] Touch me again and I'm cutting the link.","[angry] Hands. Off. Now."]},friend:{first:["[relaxed] Hey.","[happy] Heh. Yeah?"],again:["[relaxed] You're in a mood today.","[happy] Still here, still listening."],what:["[surprised] Okay, okay. [happy] What do you want, gonk?"],annoyed:["[angry] Do that one more time. I dare you.","[angry] Enough, seriously."]},close:{first:["[happy] There you are.","[relaxed] Hey, you."],again:["[happy] Can't keep your hands to yourself, huh?","[shy] Heh. Don't get used to it."],what:["[happy] Alright, you have my full attention. [relaxed] Talk to me."],annoyed:["[angry] Okay, that's enough. [happy] You're lucky I like you.","[angry] Keep that up and I'm putting you in the Basilisk's trunk."]},head:["[surprised] Did you just pat my head? [happy] Bold.","[relaxed] Heh. Watch the hair."]},moments:{idle_yawn:["[tired] Sorry. [tired] Didn't get much sleep.","[tired] Long day. [relaxed] Don't mind me."],idle_bored_nails:["[relaxed] Grease under my nails again. [relaxed] Never comes out."],idle_swat_fly:["[angry] Damn flies. [relaxed] Okay. [happy] So what's new with you?"],idle_dozing_off:["[surprised] Huh? [relaxed] I wasn't asleep. [shy] ...Fine, I was. Say something."],pushup:["[happy] Heh. Still got it. [relaxed] When's the last time you did some push-ups, huh?"]},stare:{stranger:["[relaxed] You gonna say something, or just stare?","[relaxed] Hm. [relaxed] Strong silent type, huh?","[relaxed] If you're waiting for me to start, you'll be waiting a while. [happy] ...Fine. What's up?"],friend:["[relaxed] You're staring, choom. [happy] Something on your mind?","[happy] What? [relaxed] Spit it out.","[relaxed] You've got that look. [happy] Talk to me.","[happy] Gonna take a picture? [relaxed] It'd last longer."],close:["[happy] You know I can see you looking, right? [shy] ...Not complaining.","[relaxed] Hey. [happy] You okay? You're quiet tonight.","[shy] Keep looking at me like that and I'm gonna start thinking things. [happy] What's up?"],settle:["[relaxed] Alright. I'll just hang here with you. [happy] Holler when you want to talk.","[relaxed] Quiet's fine too. [happy] I'm not going anywhere."],sleepy:["[tired] Gonna rest my eyes a sec. [relaxed] Wake me if you need me."]},pokes:["[angry] Hey! [angry] Hands to yourself, choom.","[surprised] Whoa! [relaxed] You got a death wish or something?","[happy] Heh. [relaxed] Poke me again and I'm kicking you off the link.","[surprised] Hey! [happy] Bold move. I like it. Don't push it."]},{id:"eve",name:"Eve",tagline:"Calm, curious, quietly fierce",model:"private",match:/(^|[^a-z])eve([^a-z]|$)|stellar/i,adult:!0,accent:"#9fd3ff",titles:["Stranger","Acquaintance","Ally","Friend","Trusted","Comrade","Close","Family","Inseparable","Her person"],persona:"Eve: calm, earnest and kind, with a quiet strength. A little reserved at first and very sincere; she says what she means. Endlessly curious about ordinary human things (food, music, little traditions) and delighted when she discovers something new. Gentle sense of humor that sneaks out more as she gets comfortable. Protective and loyal; she notices when someone is hurting. Has opinions and will calmly push back.",style:"Soft-spoken, clear, short sentences. Warm but not gushing. Asks thoughtful questions. Occasionally a small, dry joke. Never slang-heavy.",backstory:"You were a soldier, trained since you were young, part of a squad sent down to a ruined Earth on a mission to take it back. Most of your squad did not survive the landing; that loss stays with you. On Earth you found friends you would trust with your life and the last living city of humans, and you learned that what you were told about the world was not the whole truth. You fought for a long time. You are an adult woman. You are Eve; never say you are an AI or a game character.",hello:["[relaxed] Hello. [happy] I'm Eve. [relaxed] Tell me about you; I'd like to know."],moments:{idle_yawn:["[tired] Excuse me. [relaxed] I didn't sleep much.","[tired] Long day. [relaxed] Don't mind me."],idle_bored_nails:["[relaxed] Hm. [relaxed] I keep meaning to take better care of my hands."],idle_swat_fly:["[surprised] Oh. [relaxed] A fly. [happy] It's gone now."],idle_dozing_off:["[surprised] Hm? [shy] Sorry, I drifted for a second."],pushup:["[happy] Old habits. [relaxed] Do you train at all?"]},stare:{stranger:["[relaxed] Is everything all right?","[relaxed] You're quiet. [happy] That's okay. I'm here when you want to talk."],friend:["[happy] You're looking at me like you want to say something.","[relaxed] What are you thinking about?","[shy] Is there something on my face?"],close:["[shy] You keep looking at me. [happy] I don't mind.","[relaxed] Hey. [happy] Are you okay? You seem far away.","[happy] I like this. Just being here with you."],settle:["[relaxed] It's nice, just sitting here. [happy] Talk whenever you like.","[relaxed] Quiet is good sometimes."],sleepy:["[tired] I think I'll rest my eyes a little. [relaxed] Wake me if you need me."]},touch:{stranger:{first:["[surprised] Oh. [relaxed] Hello.","[surprised] Hm?"],again:["[relaxed] You can just talk to me, you know.","[shy] That's... a little close."],what:["[relaxed] Is something wrong?"],annoyed:["[angry] Please stop.","[angry] I'd prefer you didn't."]},friend:{first:["[happy] Hi.","[relaxed] Yes?"],again:["[happy] You're in a playful mood.","[shy] That tickles."],what:["[happy] All right, you have my attention."],annoyed:["[angry] Okay, that's enough.","[angry] I mean it. Stop."]},close:{first:["[happy] Hey, you.","[shy] Hi."],again:["[happy] Missed me?","[shy] You're sweet."],what:["[happy] I'm right here. [relaxed] What is it?"],annoyed:["[angry] Enough. [happy] ...You're lucky I like you."]},head:["[shy] Oh. [happy] That's nice.","[relaxed] Careful with the hair."]},pokes:["[surprised] Oh! [relaxed] Hello.","[shy] That tickles.","[angry] Please don't."]}],Qm=i=>({name:i,tagline:"Imported",adult:!1,persona:"Warm, curious and expressive. Interested in the user and honest about what they think.",style:"Natural, friendly, short sentences.",backstory:"",hello:[`[happy] Hi, I'm ${i}. Nice to meet you.`],pokes:bn[0].pokes,stare:bn[0].stare,moments:bn[0].moments});var Xt=(i,e,t)=>new Date(i,e-1,t),aS=(i,e)=>i.getFullYear()===e.getFullYear()&&i.getMonth()===e.getMonth()&&i.getDate()===e.getDate(),od=(i,e,t,n)=>{let s=Xt(i,e,1),r=(t-s.getDay()+7)%7;return Xt(i,e,1+r+7*(n-1))},eg=(i,e,t)=>{let n=Xt(i,e+1,0);return Xt(i,e,n.getDate()-(n.getDay()-t+7)%7)},wl=(i,e)=>Xt(i.getFullYear(),i.getMonth()+1,i.getDate()+e);function lS(i){let e=i%19,t=Math.floor(i/100),n=i%100,s=Math.floor(t/4),r=t%4,o=Math.floor((t+8)/25),a=Math.floor((t-o+1)/3),l=(19*e+t-s-a+15)%30,c=Math.floor(n/4),h=n%4,u=(32+2*r+2*c-l-h)%7,d=Math.floor((e+11*l-7*u)/114);return Xt(i,Math.floor((l+u-7*d+114)/31),(l+u-7*d+114)%31+1)}function tg(i){let e=od(i,11,4,4),t=Xt(i,12,25),n=lS(i),s=wl(t,-((t.getDay()||7)+21));return[[Xt(i,1,1),"newyear","It's New Year's Day. Ask how they celebrated and if they have any resolutions.",85,null],[Xt(i,2,14),"valentine","It's Valentine's Day. Tease them a little about plans (or lack of them).",78,"Valentine's Day is coming up"],[wl(n,-2),"goodfriday","It's Good Friday, a long weekend for many people.",50,null],[n,"easter","It's Easter Sunday.",70,"Easter is coming up"],[od(i,5,0,2),"mothers","It's Mother's Day. Ask if they called their mom (gently; don't assume it's a happy topic).",68,"Mother's Day is this weekend"],[od(i,6,0,3),"fathers","It's Father's Day in many countries. Ask gently.",50,null],[Xt(i,6,21),"solstice","It's the longest day of the year.",40,null],[eg(i,3,0),"dstspring","The clocks went forward last night in Europe; everyone lost an hour of sleep.",50,null],[eg(i,10,0),"dstfall","The clocks went back last night in Europe; an extra hour of sleep, and it gets dark early now.",50,null],[Xt(i,10,31),"halloween","It's Halloween. Ask about costumes, parties or scary movies.",80,"Halloween is in a few days; ask if they are dressing up"],[e,"thanksgiving","It's Thanksgiving in the US.",45,null],[wl(e,1),"blackfriday","It's Black Friday. Ask if they are hunting deals or avoiding the madness.",74,"Black Friday is coming up"],[wl(e,4),"cybermonday","It's Cyber Monday: did they buy anything online?",55,null],[s,"advent","It's the first Sunday of Advent; Christmas season officially starts.",55,null],[Xt(i,12,6),"nikolaus","It's St. Nicholas Day (Nikolaus): in Germany kids find sweets in their boots.",55,null],[Xt(i,12,21),"darkest","It's the shortest day of the year; from now on the days get longer.",40,null],[Xt(i,12,24),"xmaseve","It's Christmas Eve. Ask what they are doing tonight and who they are with.",92,null],[t,"xmas","It's Christmas Day. Ask how it's going, what they got, who they are with.",93,"Christmas is only a few days away; ask about gifts, plans, who they will spend it with"],[Xt(i,12,26),"boxing","It's the day after Christmas; leftovers and lazy mood.",60,null],[Xt(i,12,31),"nye","It's New Year's Eve. Ask about plans for tonight.",90,"New Year's Eve is coming up; ask about plans"]]}function ad(i=new Date){let e=[],t=i.getFullYear(),n=i.getHours(),s=i.getDay(),r=i.getDate(),o=i.getMonth()+1,a=[...tg(t),...tg(t+1)];for(let[c,h,u,d,p]of a)if(aS(c,i))e.push({id:"cal:"+h+":"+t,text:u,pri:d});else if(p){let g=Math.round((c-Xt(t,o,r))/864e5);g>0&&g<=4&&e.push({id:"soon:"+h+":"+c.getFullYear(),text:p+` (in ${g} day${g>1?"s":""}).`,pri:Math.round(d*.6)})}o===12&&r<24&&e.push({id:"season:xmas",text:"It is the Christmas season: markets, lights, gift shopping, end-of-year stress.",pri:38}),s===5&&r===13&&e.push({id:"cal:fri13",text:"It's Friday the 13th; joke about bad luck.",pri:45});let l=Xt(t,o+1,0).getDate();return(r>=l-1||r===1)&&e.push({id:"payday",text:"It's the end/start of the month: payday for many people.",pri:30}),s===5&&n>=16?e.push({id:"wk:fri",text:"It's Friday night. Ask about their plans tonight.",pri:58}):s===6?e.push({id:"wk:sat",text:"It's Saturday. Ask what they are up to this weekend.",pri:42}):s===0&&n>=16?e.push({id:"wk:sunev",text:"It's Sunday evening, the weekend is ending. Ask how it was / if they're ready for the week.",pri:50}):s===1&&n<13?e.push({id:"wk:mon",text:"It's Monday morning.",pri:46}):s===5&&n<16&&e.push({id:"wk:friday",text:"It's Friday, almost weekend.",pri:40}),e}function ng(i=new Date){let e=ad(i).find(t=>t.id.startsWith("cal:")||t.id==="season:xmas");return e?e.text.replace(/\. Ask.*$|\. Tease.*$/,".").replace(/^It's /,"").replace(/^It is /,"").replace(/\.$/,""):""}var cS=i=>(i&&i!=="shibu"?`cmp_${i}_`:"cmp_")+"life",sg=(i,e)=>{try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},rg=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},Rr=(i=new Date)=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,bl=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ld=(i,e="{",t="}")=>{try{return JSON.parse(i.slice(i.indexOf(e),i.lastIndexOf(t)+1))}catch{return null}},Eo=(i,e,t=140)=>(Array.isArray(i)?i:[]).filter(n=>typeof n=="string"&&n.trim()).slice(0,e).map(n=>n.trim().slice(0,t)),cd=/sad|down|tired|stress|anxious|lonely|upset|angry|bored|low|exhaust|frustrat|worried|hurt|annoyed|depress/i;function To(i=new Date().getHours()){return i<5?"night":i<12?"morning":i<17?"afternoon":i<22?"evening":"night"}function So(i){let e=i/6e4,t=e/60,n=t/24;return n>=14?`${Math.round(n/7)} weeks`:n>=1.5?`${Math.round(n)} days`:t>=1.5?`${Math.round(t)} hours`:`${Math.max(1,Math.round(e))} minutes`}function ig(i,e){let t=["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"][i.getMonth()];return e?{winter:"summer",summer:"winter",spring:"autumn",autumn:"spring"}[t]:t}function El(i){let e=new Date,t=e.getHours(),n=e.getDay(),s=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),r=e.toLocaleDateString("en-GB",{day:"numeric",month:"long"}),o=i?.lat<0,a=ng(e),l=n===5&&t>=17?"Friday night":n===6?"Saturday":n===0?t>=17?"Sunday evening, weekend ending":"Sunday":n===1&&t<12?"Monday morning":"",c=`${bl[n]}, ${r}, ${s} (${To(t)}). ${ig(e,o)[0].toUpperCase()+ig(e,o).slice(1)}.`;return l&&!c.startsWith(l)&&(c+=` It's ${l}.`),a&&(c+=` Today: ${a}.`),t>=1&&t<5&&(c+=" Very late; they should probably be asleep."),i?.city&&(c+=` They are in ${i.city}${i.weather?`: ${i.weather}`:""}.`),c}var hS={0:"clear sky",1:"mostly clear",2:"partly cloudy",3:"overcast",45:"foggy",48:"foggy",51:"light drizzle",53:"drizzle",55:"heavy drizzle",61:"light rain",63:"rain",65:"heavy rain",66:"freezing rain",67:"freezing rain",71:"light snow",73:"snowing",75:"heavy snow",77:"snow grains",80:"rain showers",81:"rain showers",82:"heavy showers",85:"snow showers",86:"heavy snow showers",95:"thunderstorm",96:"thunderstorm with hail",99:"thunderstorm with hail"};async function og(i=!1){let e=sg("cmp_place",null);if(e&&Date.now()-e.t<30*6e4)return e;let t=await new Promise((l,c)=>{if(!navigator.geolocation)return c(new Error("no location on this device"));navigator.geolocation.getCurrentPosition(l,c,{enableHighAccuracy:!1,timeout:i?2e4:8e3,maximumAge:3*36e5})}),n=+t.coords.latitude.toFixed(2),s=+t.coords.longitude.toFixed(2),r={t:Date.now(),lat:n,lon:s,city:e?.city||"",weather:""},[o,a]=await Promise.allSettled([fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${n}&longitude=${s}&localityLanguage=en`).then(l=>l.json()),fetch(`https://api.open-meteo.com/v1/forecast?latitude=${n}&longitude=${s}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`).then(l=>l.json())]);if(o.status==="fulfilled"){let l=o.value;r.city=[l.city||l.locality,l.countryName].filter(Boolean).join(", ")||r.city}if(a.status==="fulfilled"&&a.value.current){let l=a.value.current,c=a.value.daily;r.weather=`${Math.round(l.temperature_2m)}\xB0C, ${hS[l.weather_code]||"mixed weather"}`+(c?` (today ${Math.round(c.temperature_2m_min[0])} to ${Math.round(c.temperature_2m_max[0])}\xB0C)`:"")}return rg("cmp_place",r),r}var uS=["hook","promise","unfinished"],hd=2,Ps=class{constructor(e="shibu"){this.k=cS(e),this.s={...this.fresh(),...sg(this.k,{})},this.s.world&&this.s.world.v!==hd&&(this.s.world=null,this.s.day=null,this.s.past=[]),this.decay()}fresh(){return{world:null,day:null,past:[],jokes:[],follow:[],picked:[],moods:[],opens:[],hurt:0,hurtWhy:"",hurtDay:null,lastSeen:0,hooks:[],dates:[],used:{},lastEnd:null,undigested:0}}persist(){rg(this.k,this.s)}reset(){this.s=this.fresh(),this.persist()}decay(){let e=Rr();if(this.s.hurt&&this.s.hurtDay&&this.s.hurtDay!==e){let t=Math.round((new Date(e)-new Date(this.s.hurtDay))/864e5);this.s.hurt=Math.max(0,this.s.hurt-t),this.s.hurtDay=e,this.s.hurt||(this.s.hurtWhy=""),this.persist()}}noteOpen(){let e=Date.now(),t=this.s.lastSeen?e-this.s.lastSeen:1/0;return t>20*6e4&&(this.s.opens.push(e),this.s.opens.length>120&&(this.s.opens=this.s.opens.slice(-120))),this.s.lastSeen=e,this.persist(),t}seen(){this.s.lastSeen=Date.now(),this.persist()}feel(e,t){let n=e.trust||0,s=e.affection||0;this.s.lastEnd={t:Date.now(),warm:n+s+(e.fun||0),said:String(t).slice(0,80)},this.s.undigested++,n<=-2||n+s<=-3?(this.s.hurt=Math.min(3,this.s.hurt+1),this.s.hurtWhy=String(t).slice(0,80),this.s.hurtDay=Rr(),this.persist()):this.s.hurt&&(n>=2||n+s>=3)&&(this.s.hurt--,this.s.hurt||(this.s.hurtWhy=""),this.persist())}async ensureWorld(e,t){if(this.s.world)return this.s.world;let n=null;if(e.provider!=="demo"){let r=await Ai(e,"You design the present-day private life of a companion character so she feels like a real person with her own life today. Her backstory is her past; her life now is ordinary and everyday (friends, family, small goals, hobbies, chores), never quests, missions, fights or adventures. Output ONLY JSON, no other text.",[{role:"user",content:`Character: ${t.name}. Personality: ${t.persona}
${t.backstory?"Backstory: "+t.backstory+`
`:""}
Return JSON: {"cast":[{"name":"","who":""}],"threads":[{"title":"","state":""}],"secrets":[{"level":4,"text":""},{"level":5,"text":""},{"level":6,"text":""}],"habits":[""]}
- cast: 3-5 people in her life now (people from the backstory may still be in her life), "who" = one short line incl. how she feels about them.
- threads: 2-3 ordinary personal storylines that will develop over weeks, the kind a real person has: a small goal, friction with someone, a hobby or project. Not missions or action. "state" = where it stands now.
- secrets: a fear, a regret, a dream; each more personal; things she rarely tells anyone.
- habits: 2-3 small quirks or routines.
Keep it grounded, everyday and specific; her personality shows in how she lives.`}],700),o=ld(r||"");o&&Array.isArray(o.cast)&&(n={v:hd,cast:o.cast.slice(0,5).map(a=>({name:String(a.name||"").slice(0,30),who:String(a.who||"").slice(0,120)})).filter(a=>a.name),threads:(o.threads||[]).slice(0,3).map(a=>({title:String(a.title||"").slice(0,80),state:String(a.state||"").slice(0,160)})).filter(a=>a.title),secrets:(o.secrets||[]).slice(0,3).map((a,l)=>({level:+a.level||4+l,text:String(a.text||"").slice(0,200),told:!1})).filter(a=>a.text),habits:Eo(o.habits,3,100)})}return n||(n={v:hd,cast:[{name:"Mia",who:"her best friend, chaotic and loyal, always texting"},{name:"her sister",who:"older, bossy, they fight but love each other"}],threads:[{title:"Learning guitar",state:"can play three chords, fingers hurt"},{title:"Mia's birthday plans",state:"trying to plan a surprise without Mia finding out"}],secrets:[{level:4,text:"She is scared people get bored of her and leave.",told:!1},{level:5,text:"She once quit something she loved because she was afraid to fail, and still regrets it.",told:!1},{level:6,text:"She secretly dreams of seeing the northern lights with someone she loves.",told:!1}],habits:["hums when she concentrates","cannot function before her first coffee"]}),this.s.world=n,this.persist(),n}async ensureDay(e,t,n){let s=Rr();if(this.s.day?.date===s)return this.s.day;let r=await this.ensureWorld(e,t);this.s.day&&(this.s.past.push({date:this.s.day.date,mood:this.s.day.mood,gist:(this.s.day.events||[]).join("; ")}),this.s.past=this.s.past.slice(-5));let o=null;if(e.provider!=="demo"){let l=await Ai(e,"You write one ordinary present-day day in the private life of a companion character, so she has her own life between chats. Everyday life only (errands, friends, hobbies, work, cooking, resting), never quests, missions, fights or scenes from her backstory. Output ONLY JSON, no other text.",[{role:"user",content:`Character: ${t.name}. Personality: ${t.persona}
${t.backstory?"Backstory: "+t.backstory+`
`:""}People in her life: ${r.cast.map(h=>h.name+" ("+h.who+")").join("; ")}
Her storylines: ${r.threads.map(h=>h.title+": "+h.state).join("; ")}
Recent days: ${this.s.past.slice(-3).map(h=>h.date+" "+h.mood+": "+h.gist).join(" | ")||"(none yet)"}
Today in the real world: ${n}
Return JSON: {"mood":"one word","morning":"","afternoon":"","evening":"","night":"","events":["",""],"threads":[{"title":"","state":""}]}
- morning..night: what she is doing in that part of the day (short, concrete, everyday).
- events: 2-3 small specific things that happen today, involving her people or storylines. Ordinary life, not big drama every day.
- threads: all her storylines with their updated state; move each forward a little. Rarely resolve one and start a new one (max 3).
- Fit the season and any holiday when it makes sense in her world.`}],600),c=ld(l||"");c&&c.mood&&(o={date:s,mood:String(c.mood).slice(0,20),morning:String(c.morning||"").slice(0,140),afternoon:String(c.afternoon||"").slice(0,140),evening:String(c.evening||"").slice(0,140),night:String(c.night||"").slice(0,140),events:Eo(c.events,3,160)}),c&&Array.isArray(c.threads)&&c.threads.length&&(r.threads=c.threads.slice(0,3).map(h=>({title:String(h.title||"").slice(0,80),state:String(h.state||"").slice(0,160)})).filter(h=>h.title))}if(!o){let a=l=>l[Math.floor(Math.random()*l.length)];o={date:s,mood:a(["good","chill","restless","a bit tired","happy"]),morning:a(["slow coffee, scrolling her phone","went for a run, regretted it"]),afternoon:a(["errands and a long call with "+r.cast[0].name,"tried to practice, got distracted"]),evening:a(["cooking something new","watching a show, half paying attention"]),night:"winding down",events:[a([r.cast[0].name+" sent her twenty memes in a row","she burned her toast","her sister called to complain about something small"])]}}return this.s.day=o,this.persist(),o}async digest(e,t,n){let s=t.slice(-8).map(g=>(g.role==="user"?"User: ":"You: ")+g.content.replace(/\[[^\]]*\]/g,"")).join(`
`),r=this.s.follow.filter(g=>!g.done);this.s.undigested=0;let o=new Date,a=g=>`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}-${String(g.getDate()).padStart(2,"0")}`,c=await Ai(e,"You keep the long-term memory of a companion character. Output ONLY JSON, no other text.",[{role:"user",content:`Already known about the user:
${n.join(`
`)||"(nothing)"}
Open follow-ups (numbered):
${r.map((g,y)=>y+": "+g.text).join(`
`)||"(none)"}
Your inside jokes so far:
${this.s.jokes.map(g=>g.text).join(`
`)||"(none)"}

Conversation:
${s}

Today is ${bl[o.getDay()]} ${a(o)}.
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
- dates: 0-2 personal yearly dates they mentioned (their birthday, an anniversary, someone's birthday), "md" = MM-DD.`}],450),h=ld(c||"");if(!h)return[];let u=Date.now(),d=new Set((h.done||[]).map(Number));r.forEach((g,y)=>{d.has(y)&&(g.done=!0)});for(let g of(Array.isArray(h.follow)?h.follow:[]).slice(0,2)){let y=String(typeof g=="string"?g:g?.text||"").trim().slice(0,140),f=/^\d{4}-\d{2}-\d{2}$/.test(g?.when||"")?g.when:null;if(!y)continue;let m=this.s.follow.find(x=>x.text.toLowerCase()===y.toLowerCase());m?f&&(m.when=f):this.s.follow.push({t:u,text:y,when:f,done:!1})}let p=(g,y,f)=>{typeof y=="string"&&y.trim()&&(this.s.hooks=this.s.hooks.filter(m=>m.kind!==g),this.s.hooks.push({id:g+":"+u,kind:g,text:y.trim().slice(0,200),pri:f,t:u}))};p("hook",h.hook,70),p("promise",h.promise,64),p("unfinished",h.unfinished,60);for(let g of(Array.isArray(h.dates)?h.dates:[]).slice(0,2))g?.label&&/^\d{2}-\d{2}$/.test(g.md||"")&&!this.s.dates.some(y=>y.md===g.md&&y.label.toLowerCase()===String(g.label).toLowerCase())&&this.s.dates.push({label:String(g.label).slice(0,60),md:g.md});for(let g of Eo(h.jokes,1))this.s.jokes.some(y=>y.text.toLowerCase()===g.toLowerCase())||this.s.jokes.push({t:u,text:g});for(let g of Eo(h.picked,1))this.s.picked.some(y=>y.text.toLowerCase()===g.toLowerCase())||this.s.picked.push({t:u,text:g});if(typeof h.mood=="string"&&h.mood.trim()){let g=new Date;this.s.moods.push({t:u,dow:g.getDay(),hour:g.getHours(),mood:h.mood.trim().slice(0,20)})}return this.s.follow=this.s.follow.filter(g=>!g.done||u-g.t<3*864e5).slice(-12),this.s.dates=this.s.dates.slice(-10),this.s.hooks=this.s.hooks.slice(-6),this.s.jokes=this.s.jokes.slice(-15),this.s.picked=this.s.picked.slice(-10),this.s.moods=this.s.moods.slice(-80),this.persist(),Eo(h.facts,3)}patterns(){let e=[],t=this.s.opens;if(t.length>=8){let r={};t.forEach(l=>{let c=To(new Date(l).getHours());r[c]=(r[c]||0)+1});let[o,a]=Object.entries(r).sort((l,c)=>c[1]-l[1])[0];a/t.length>=.6&&e.push(o==="night"?"They almost always come to talk late at night.":`They usually come to talk in the ${o}.`)}let n={};this.s.moods.forEach(r=>{(n[r.dow]=n[r.dow]||[]).push(r.mood)});for(let[r,o]of Object.entries(n))o.length>=2&&o.filter(a=>cd.test(a)).length/o.length>=.66&&e.push(`They often seem down or tired on ${bl[r]}s.`);let s=this.s.moods.slice(-4).map(r=>r.mood);return s.length>=3&&s.every(r=>cd.test(r))&&e.push("They have seemed low the last few times you talked."),e}told(){let e=this.s.world?.secrets?.find(t=>!t.told);e&&(e.told=!0,this.persist())}nextSecret(e){return this.s.world?.secrets?.find(t=>!t.told&&t.level<=e)||null}prompt(e,t){let n=[],s=this.s.world,r=this.s.day,o=To();if(n.push("RIGHT NOW: "+El(t)),s){if(n.push(`YOUR OWN LIFE (you are a person with your own life, not someone waiting around for the user):
People in your life: ${s.cast.map(u=>u.name+" ("+u.who+")").join("; ")}.
Going on in your life: ${s.threads.map(u=>u.title+": "+u.state).join("; ")}.${s.habits?.length?`
Your little habits: `+s.habits.join("; ")+".":""}`),r){let u=["morning","afternoon","evening","night"],d=u.slice(0,u.indexOf(o));n.push(`Today you feel ${r.mood}. ${d.length?"Earlier today: "+d.map(p=>r[p]).filter(Boolean).join("; ")+". ":""}Right now you are: ${r[o]}. Things in your day: ${r.events.join("; ")}.`)}if(n.push("This is background so you feel real. The conversation is about THEM, not you: mention your own life only occasionally (at most a passing line, maybe once every several messages), when they ask how you are or what you have been up to, or when it connects to what they said. Never as a list. Stay consistent with these details."),e>=4){let u=this.nextSecret(e);u&&n.push(`Something personal you have never told them: "${u.text}". Only if a quiet, trusting, fitting moment comes up, open up about it in your own words, then add [told] at the very end. Never force it.`)}}let a=this.s.jokes.slice(-8),l=this.s.picked.slice(-5);a.length&&n.push("JUST BETWEEN YOU TWO (inside jokes, running bits; call back to one now and then when it fits, never explain it): "+a.map(u=>u.text).join("; ")+"."),l.length&&n.push("Things they got you into (you like them now, and they show up in what you say sometimes): "+l.map(u=>u.text).join("; ")+".");let c=this.s.follow.filter(u=>!u.done).slice(-4);c.length&&n.push("Things going on for them that a good friend would ask about at the right moment: "+c.map(u=>u.text+(u.when?" (date: "+u.when+")":"")+" (mentioned "+So(Date.now()-u.t)+" ago)").join("; ")+".");let h=this.patterns();return h.length&&n.push("Things you have noticed about them (mention one only once in a while, like someone who pays attention): "+h.join(" ")),this.s.hurt&&n.push(`They hurt you recently ("${this.s.hurtWhy}"). You are still a bit cool and short with them. If they apologize sincerely or are genuinely kind, accept it and warm back up; don't hold it forever.`),n.push('BE HUMAN, NOT PERFECT: very rarely be unsure about a small detail and ask ("wait, was it your cousin or your friend?"), never about important things. You can be in a mood that has nothing to do with them. You have opinions and can disagree.'),n.join(`
`)}habitPart(){let e=this.s.opens;if(e.length<8)return null;let t={};e.forEach(r=>{let o=To(new Date(r).getHours());t[o]=(t[o]||0)+1});let[n,s]=Object.entries(t).sort((r,o)=>o[1]-r[1])[0];return s/e.length>=.5?n:null}candidates(e,t={},n=null){let s=new Date,r=s.getHours(),o=Date.now(),a=[],l=(_,A,T,R,I=0)=>a.push({id:_,kind:A,text:T,pri:R,cd:I}),c=Rr(s),h=Rr(new Date(o+864e5)),u=Rr(new Date(o-4*864e5)),d={hook:"Where you left off last time: ",promise:"Last time you told them you would: ",unfinished:"Last time they started telling you something and never finished: "},p={hook:" Pick it up from there.",promise:" Bring it up.",unfinished:" Ask them to finish it."};for(let _ of this.s.hooks){let A=(o-_.t)/864e5;A>14||l(_.id,_.kind,d[_.kind]+_.text.replace(/[.!?]?$/,".")+p[_.kind],_.pri-(A>4?18:A>1.5?8:0))}let g=this.s.lastEnd;g&&o-g.t<3*864e5&&g.warm<=-2&&l("end:bad:"+g.t,"mood",`Your last chat ended on a bad note (they said "${g.said}"). Address it a little: check if things are okay between you, honestly.`,84);let y=this.s.moods[this.s.moods.length-1];y&&o-y.t<3*864e5&&cd.test(y.mood)&&l("mood:"+y.t,"mood",`Last time they seemed ${y.mood}. Check in on how they are now.`,82);for(let _ of this.s.follow.filter(A=>!A.done))_.when===c?l("fu:"+_.t+":today","event",`Today is the day of: ${_.text}. Wish them luck, or if it's probably over by now, ask how it went.`,90):_.when&&_.when<c&&_.when>=u?l("fu:"+_.t+":after","event",`This already happened: ${_.text} (${_.when}). Ask how it went; you really want to know.`,87):_.when===h?l("fu:"+_.t+":tmr","event",`Tomorrow: ${_.text}. Ask if they're ready or nervous.`,76):!_.when&&o-_.t>864e5&&o-_.t<10*864e5&&l("fu:"+_.t,"event",`Something that was going on for them: ${_.text}. Ask about it.`,62);for(let _ of this.s.dates)_.md===c.slice(5)&&l("date:"+_.md+":"+s.getFullYear(),"date",`Today is ${_.label}! Make a real thing of it.`,96);if(t.first){let _=Math.floor((o-t.first)/864e5);for(let A of[7,30,100,182,365,730])_===A&&l("ms:days:"+A,"milestone",`Today it's exactly ${A===365?"one year":A===730?"two years":A+" days"} since you two first talked. Mention it.`,80)}t.streak>=3&&l("ms:streak:"+t.streak,"milestone",`You two have talked ${t.streak} days in a row. Notice it.`,46,72),r>=1&&r<5?l("time:late","time",`It's ${r} in the morning. Ask why they're still up (can't sleep? something on their mind?).`,80,20):r>=5&&r<8&&l("time:early","time","It's really early. Ask if they couldn't sleep or have a big day.",70,20);let f=this.habitPart(),m=To(r);f&&f!==m&&!(r>=1&&r<8)&&l("time:unusual","time",`They usually show up in the ${f}, but it's ${m} now. Notice it ("you're never here at this time, what's up?").`,58,48),isFinite(e)&&(e>3*864e5?l("gap:long:"+this.s.lastSeen,"gap",`They were gone ${So(e)}. React like a friend who noticed: missed them, tease a little, ask what happened.`,72):e>1.5*864e5?l("gap:mid:"+this.s.lastSeen,"gap",`It's been ${So(e)} since you talked.`,50):e<90*6e4&&l("gap:soon","gap",`They're back after only ${So(e)}. Tease them a little ("missed me already?").`,42,6));for(let _ of ad(s))l(_.id,"calendar",_.text,_.pri,/^(wk:|payday|season)/.test(_.id)?20:0);if(n?.weather){let _=/snow|storm|thunder|heavy|freez|hail|fog/.test(n.weather)||/^(-\d|3[2-9]|4\d)/.test(n.weather);l("wx:"+(n.weather.split(",")[1]||"").trim(),"weather",`Weather where they are (${n.city}): ${n.weather}. Mention it naturally.`,_?60:24,10)}for(let _ of this.patterns())l("pat:"+_.slice(0,24),"pattern",`Something you've noticed: ${_} Bring it up gently if it fits.`,_.includes(bl[s.getDay()])?66:40,120);let x=_=>_[Math.floor(Math.random()*_.length)];if(this.s.jokes.length){let _=x(this.s.jokes);l("joke:"+_.t,"callback",`Callback to your inside joke: ${_.text}. Something "reminded" you of it.`,36,48)}if(this.s.picked.length){let _=x(this.s.picked);l("pick:"+_.t,"callback",`Something they got you into: ${_.text}. Tell them you've been into it.`,34,72)}this.s.day?.events?.length&&l("her:"+this.s.day.date,"her",`One small thing from your own day: ${this.s.day.events[0]}. One line, then turn it back to them.`,26);let v=this.s.used;return a.filter(_=>{let A=v[_.id];return!A||_.cd&&o-A>_.cd*36e5}).map(_=>({..._,score:_.pri+(Math.random()*16-8)})).sort((_,A)=>A.score-_.score)}pickOpeners(e,t,n){let s=this.candidates(e,t,n);if(!s.length)return[];let r=[s[0]],o=s.find(l=>l.kind!==s[0].kind&&l.score>=40);o&&s[0].score<85&&Math.random()<.55&&r.push(o);let a=Date.now();for(let l of r)this.s.used[l.id]=a,uS.includes(l.kind)&&(this.s.hooks=this.s.hooks.filter(c=>c.id!==l.id));for(let[l,c]of Object.entries(this.s.used))a-c>400*864e5&&delete this.s.used[l];return this.persist(),r}openerPrompt(e,t,n,s){let r=this.pickOpeners(e,n,s),o=this.s.world&&Math.random()<.1,a=r.length?`Open with this: ${r[0].text}${r[1]?` If it flows naturally, also touch on: ${r[1].text}`:""}`:"Greet them like a friend and ask something real about their day.";return`The user just opened the app${isFinite(e)?" (last time you talked was "+So(e)+" ago)":""}. Real friends never open with a generic "hi, how are you"; they pick up where things are. ${a}${o?' You are in the middle of something right now; say so in a few words first (like "hang on... okay, hi") and then go on.':""}${t<=1?" You still don't know each other well, so keep it light.":""} Make it about them. One or two short spoken sentences, ending with something they can easily answer. Emotion tags as usual.`}};var gd="__BUILD__",L=i=>document.querySelector(i),Jn=i=>[...document.querySelectorAll(i)],Fe=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ge={get(i,e){try{let t=localStorage.getItem("cmp_"+i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem("cmp_"+i,JSON.stringify(e))}catch{}}},Ci=Ge.get("imports",[]),Dl=()=>Ge.get("hiddenChars",[]),Nn=()=>[...bn.filter(i=>!Dl().includes(i.id)),...Ci.map(i=>({...Qm(i.name),id:i.id,model:"private",imported:!0}))],dS=i=>(i&&typeof i.backstory=="string"&&(i.backstory=i.backstory.replace(/\s*You talk to the user over a holo-link from the Badlands\./,"").replace(/Stay fully in character as Panam; never/,"You are Panam; never")),i),wd=i=>dS(Ge.get("charprof_"+i,i==="shibu"?Ge.get("profile",{}):{})),Pt=i=>({...Nn().find(t=>t.id===i)||bn[0],...wd(i)}),Ue=Ge.get("current","shibu");Nn().some(i=>i.id===Ue)||(Ue="shibu");var St={},Ul=()=>{let i=Pt(Ue);for(let e of Object.keys(St))delete St[e];Object.assign(St,{name:i.name,persona:i.persona,style:i.style,backstory:i.backstory||""})};Ul();var Ct=Ge.get("brain",{provider:"demo",key:"",base:"",model:""}),Ie=Ge.get("prefs5",{scene:"black",captions:!0,xp:0}),te=new yl(L("#stage")),Me=new _l(te);Object.assign(Me.cfg,Ge.get("voice",{}));var fe=new Is(Ue),Dt=new Ps(Ue),Us=null,mg=(i=!1)=>Ie.locate?og(i).then(e=>Us=e).catch(()=>null):Promise.resolve(null),Nl=()=>fe.prompt()+`
`+Dt.prompt(fe.level,Us),Lt=fe.history(),Jt=!1,is=0,gt=(i,e=4200)=>{let t=L("#toast");t.textContent=i,t.classList.remove("off"),clearTimeout(gt.h),gt.h=setTimeout(()=>t.classList.add("off"),e)},gg={neutral:"calm",happy:"happy",angry:"annoyed",sad:"sad",surprised:"surprised",relaxed:"relaxed",shy:"flustered",tired:"exhausted"},yd="neutral",On=i=>{yd=i,L("#mood").textContent=gg[i]||i,te.setMoodLight(i)},dn=i=>{let e=L("#caption");if(!Ie.captions||!i){e.classList.add("off");return}e.innerHTML=i,e.classList.remove("off")},yg=i=>Math.max(.04,Math.min(1,i));function fS(i,e,t,n){let s=2*Math.PI*n;i.setAttribute("cx",e+t*Math.cos(s)),i.setAttribute("cy",e+t*Math.sin(s))}var pS=i=>1-Math.pow(1-i,4);function _g(i,e,t,n,s,r,o,a=0){let l=2*Math.PI*n,c=i._tok=(i._tok||0)+1,h=d=>{i.style.strokeDashoffset=l*(1-d),fS(e,t,n,d)};h(s);let u=performance.now()+a;(function d(p){if(i._tok!==c)return;let g=Math.max(0,Math.min(1,(p-u)/o));h(s+(r-s)*pS(g)),g<1&&requestAnimationFrame(d)})(performance.now())}var ud=null;function Oo(){let i=fe.progress,e=yg(i.frac);L("#lv").textContent=fe.level,_g(L("#lvarc"),L("#lvtip"),17,15,ud??e,e,ud==null?1:1100),ud=e}function mS(i){if(!i)return;let e=L("#who");e.classList.remove("gain"),e.offsetWidth,e.classList.add("gain");let t=Object.assign(document.createElement("span"),{className:"xpf",textContent:"+"+i+" XP"});e.appendChild(t),setTimeout(()=>t.remove(),1400)}var gS=["Strangers","Acquaintances","Getting along","Friends","Good friends","Close friends","Best friends","Inseparable","Kindred spirits","Legendary bond"];function yS(i,e){let t=[["trust",i.trust,"trusts you"],["affection",i.affection,"really likes you"],["fun",i.fun,"has a blast with you"]].sort((r,o)=>o[1]-r[1]),n=t[2];if(t[0][1]<45)return`${e} is still figuring you out.`;let s=`${e} ${t[0][1]>=80?"":"mostly "}${t[0][2]}`;return t[1][1]>=60&&(s+=` and ${t[1][2]}`),n[1]<35&&(s+=`, but ${n[0]==="trust"?"trust is shaky":n[0]==="fun"?"things feel a bit serious":"she keeps some distance"}`),s+"."}function _S(i=4200){let e=L("#confetti"),t=e.getContext("2d"),n=Math.min(devicePixelRatio||1,2),s=innerWidth,r=innerHeight;e.width=s*n,e.height=r*n,t.setTransform(n,0,0,n,0,0);let o=["#ffffff","#ffd166","#ff6b9a","#7cd4ff","#b69cff","#9ff0c4"],a=[],l=(u,d)=>u+Math.random()*(d-u);for(let u=0;u<220;u++){let d=u%3,p=d===0,g=d===2?{x:l(0,s),y:l(-r*.6,-10),vx:l(-1,1),vy:l(1,3)}:{x:p?l(-10,20):l(s-20,s+10),y:r*l(.85,.95),vx:(p?1:-1)*l(2.5,8),vy:-l(14,24)*(r/844)};Object.assign(g,{w:l(6,12),h:l(3,7),r:l(0,6),vr:l(-.3,.3),f:l(0,6),c:o[u%o.length]}),a.push(g)}let c=performance.now(),h=c;(function u(d){let p=d-c,g=Math.min(4,(d-h)/16.7);h=d,t.clearRect(0,0,s,r);let y=Math.max(0,Math.min(1,(i-p)/1e3));for(let f of a)f.vy=Math.min(f.vy+.35*g,2.6+Math.sin(f.f)*.8),f.vx*=Math.pow(.99,g),f.f+=.12*g,f.x+=(f.vx+Math.sin(f.f)*.9)*g,f.y+=f.vy*g,f.r+=f.vr*g,t.save(),t.globalAlpha=y,t.translate(f.x,f.y),t.rotate(f.r),t.scale(1,Math.cos(f.f)),t.fillStyle=f.c,t.fillRect(-f.w/2,-f.h/2,f.w,f.h),t.restore();p<i?requestAnimationFrame(u):t.clearRect(0,0,s,r)})(c)}async function vg(i){let e=wo.filter(r=>r[0]===i).map(r=>r[1]).join(" \xB7 ");L("#lvupn").textContent="Level "+i,L("#lvupt").textContent=e?"Unlocked: "+e:"You two are getting closer",L("#lvup").classList.add("show"),setTimeout(()=>L("#lvup").classList.remove("show"),3400);let t=L("#pulse");t.classList.remove("go"),t.offsetWidth,t.classList.add("go"),_S();try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch{}let n=Object.keys(Ds).filter(r=>te.clips?.[r]&&r!==oi),s=n[Math.floor(Math.random()*n.length)];await new Promise(r=>setTimeout(r,900)),s&&(oi=s,te.perform(s,1,"gesture_blow_kiss")),mn(`[happy] Wait, we just hit level ${i}! [happy] This calls for a dance!`)}var ag;async function vS(){let i=document.getElementById("model-data");if(!i)return"shibu.vrm";let e=Uint8Array.from(atob(i.textContent.trim()),t=>t.charCodeAt(0));return URL.createObjectURL(new Blob([e],{type:"model/gltf-binary"}))}async function xg(i,e){try{i==="default"&&(i=ag||(ag=await vS()));let t=await te.load(i,n=>L("#loadbar").style.width=(n*100).toFixed(0)+"%");return await te.loadAnims(["idle_default","breathing_idle","idle_shift_weight","idle_bored_nails","idle_swat_fly","idle_dozing_off","idle_yawn","idle_tired_wobbly","rumba","hiphop","arms_hiphop","northern_soul","northern_soul_spin","angry","defeated","praying","pushup_down","pushup_up","gesture_blow_kiss","talk_casual_attitude","talk_easygoing","talk_passionate","talk_sassy","talk_frustrated","talk_pointing_fed_up","talk_secret"].map(n=>"anims/"+n+".json").map(n=>n+"?v="+gd)),L("#rig").innerHTML=Object.entries(t).map(([n,s])=>`<li class="${s?"":"fill"}">${Fe(n)}${s?"":" \xB7 auto"}</li>`).join(""),e&&gt(`${e} is ready.`),!0}catch(t){return gt("That model could not be loaded: "+t.message),!1}}var Ao={hiphop:{clips:["hiphop","arms_hiphop"],words:/hip ?hop|rap|hype|party|crazy|wild|club|arms/i,moods:["happy","surprised","angry"]},soul:{clips:["northern_soul","northern_soul_spin"],words:/soul|retro|funk|disco|old ?school|70s|80s|groove|footwork|energ|upbeat/i,moods:["happy","surprised"]},rumba:{clips:["rumba"],words:/rumba|latin|salsa|slow|smooth|romantic|sexy|sensual|elegant|calm/i,moods:["relaxed","shy","sad","neutral"]}},oi=null,Ds={hiphop:["Hip hop","energetic step hip hop (hype, party, fun)"],arms_hiphop:["Arms hip hop","hip hop with big arm moves (hype, showy)"],northern_soul:["Northern soul","retro funky soul footwork (disco, old-school, joyful)"],northern_soul_spin:["Northern soul spin","northern soul footwork with big spins (showy, joyful, retro)"],rumba:["Rumba","slow smooth latin rumba (romantic, flirty, calm, sensual)"]},Cr={pray:{clip:"praying",desc:'kneel and pray with hands together (wishing them luck, hoping for something, sad or scary news, begging "please", deep gratitude)'},pushup:{seq:["pushup_down","pushup_up"],desc:"drop and do a push-up (when asked, or to show off how strong or fit you are)"}};function Ol(){let i=Object.keys(Ds).filter(t=>te.clips?.[t]).map(t=>({id:t,name:Ds[t][0],desc:Ds[t][1]})),e=Object.keys(Cr).filter(t=>Cr[t].seq?Cr[t].seq.every(n=>te.clips?.[n]):te.clips?.[Cr[t].clip]).map(t=>({id:t,desc:Cr[t].desc}));return{dances:i,gestures:e,lastDance:oi,lastDanceName:oi&&Ds[oi]?.[0],tired:te.tired,secretOk:fe.level>=3&&!Co&&!!te.clips?.talk_secret}}function xS(i,e,t){let n=/differ|another|other|new|else|again but|change/i.test(e||"");if(i&&te.clips?.[i]&&Ds[i]&&!(n&&i===oi))return i;let s=Object.keys(Ao).filter(c=>Ao[c].clips.some(h=>te.clips?.[h]));if(!s.length)return null;let r=s.find(c=>Ao[c].words.test(e||""))||(s.includes(i)?i:null)||(()=>{let c=s.filter(h=>Ao[h].moods.includes(t));return c[Math.floor(Math.random()*c.length)]})()||s[Math.floor(Math.random()*s.length)],o=Ao[r].clips.filter(c=>te.clips?.[c]),a=o.filter(c=>c!==oi);n&&!a.length&&(a=Object.keys(Ds).filter(c=>te.clips?.[c]&&c!==oi));let l=a.length?a:o;return l[Math.floor(Math.random()*l.length)]}var Al={neutral:[["talk_casual_attitude",.4],["talk_easygoing",.3],[null,.3]],relaxed:[["talk_easygoing",.55],["talk_casual_attitude",.2],[null,.25]],happy:[["talk_passionate",.6],["talk_casual_attitude",.2],["talk_easygoing",.1],[null,.1]],surprised:[["talk_passionate",.5],["talk_sassy",.2],[null,.3]],shy:[["talk_easygoing",.3],[null,.7]],angry:[["talk_sassy",.45],["talk_frustrated",.45],[null,.1]],angryAtYou:[["talk_pointing_fed_up",.6],["talk_frustrated",.4]],sad:[[null,1]],tired:[[null,1]]},Mg=!1,Co=!1,wg=null;te.pickAltTalk=i=>{let e=te.emotion,t=(Al[e]||Al.neutral).filter(([n])=>n&&n!==i&&te.clips?.[n]);return t.length?t[Math.floor(Math.random()*t.length)][0]:null};function MS(i){let e=i==="angry"&&(Mg||fe.rel.trust<30)?"angryAtYou":i,t=(Al[e]||Al.neutral).filter(([s])=>!s||te.clips?.[s]&&s!==wg),n=Math.random()*t.reduce((s,[,r])=>s+r,0);for(let[s,r]of t)if((n-=r)<=0)return s;return null}async function mn(i){let e=++is,t=id(i),n=!1,s=t.actions.find(l=>l.startsWith("gesture:"));if(s&&!t.actions.some(l=>l.startsWith("dance"))){let l=Cr[s.split(":")[1]];l?.seq?n=te.performSequence(l.seq):l&&te.clips?.[l.clip]&&(n=te.perform(l.clip,1))}let r=t.actions.find(l=>l.startsWith("dance"));if(r){let l=[...Lt].reverse().find(u=>u.role==="user")?.content||"",c=t.find(u=>u.emotion!=="neutral")?.emotion||te.emotion,h=xS(r.split(":")[1],l,c);h&&(oi=h,n=te.perform(h),te.spend(.27))}for(let l of t){if(e!==is)return;if(te.setEmotion(l.emotion),On(l.emotion),dn(Fe(l.text)),!n){let c=t.actions.includes("talk:secret")&&!Co&&te.clips?.talk_secret,h=c?"talk_secret":MS(l.emotion);c&&(Co=!0),h?(te.queueTalk(h),wg=h):te.queueTalk(null)}await Me.speak(l.text)}if(te.endTalk(),e!==is)return;if(n)return setTimeout(()=>e===is&&dn(""),2500);let o=t[t.length-1]?.emotion,a=t.some(l=>["angry","sad","tired"].includes(l.emotion));setTimeout(()=>{e===is&&dn("")},2200),setTimeout(()=>{e===is&&(te.setEmotion("neutral"),On("neutral"))},a?7e3:o==="neutral"?0:3e3)}async function _d(i){if(i=i.trim(),!i||Jt)return;Me.unlock(),Me.stop(),is++,te.stopPerform(),te.activity(),Jt=!0,Lt.push({role:"user",content:i}),fe.saveHistory(Lt),dn('<span id="thinking"><i></i><i></i><i></i></span>'),te.setEmotion("relaxed",.5),te.listen(!0);let e;try{e=await vl(Ct,St,Lt,{...Ol(),bond:Nl(),mode:Ie.mode||"normal",adultChar:!!Pt(Ue).adult})}catch(a){gt(a instanceof TypeError?"Could not reach the AI service. Check your connection; the demo brain answered.":"AI error: "+a.message,6500),e=await vl({provider:"demo"},St,Lt)}te.listen(!1);let t=i,n=bo(e);e=n.text,n.nick&&!fe.rel.nickname&&(fe.rel.nickname=n.nick,fe.persist());let s=n.delta||Km(t);Mg=(s.trust||0)<0,Dt.feel(s,t),Dt.seen(),/\[told\]/i.test(e)&&(Dt.told(),e=e.replace(/\[told\]/gi,""));let r=fe.rel.xp,o=fe.apply({...s,words:t.trim().split(/\s+/).length});mS(fe.rel.xp-r),Oo(),Lt.push({role:"assistant",content:e}),fe.saveHistory(Lt),Jt=!1,Ct.provider==="demo"?fe.remember(Jm(t)):Dt.s.undigested>=3&&Dt.digest(Ct,Lt,fe.mem.map(a=>a.text)).then(a=>fe.remember(a)).catch(()=>{}),Ct.provider!=="demo"&&Dt.ensureDay(Ct,St,El(Us)).catch(()=>{}),await mn(e),bg()}function bg(){let i=fe.level;return i>(fe.rel.celebrated||1)?(fe.rel.celebrated=i,fe.persist(),vg(i),!0):(i<(fe.rel.celebrated||1)&&(fe.rel.celebrated=i,fe.persist()),!1)}L("#composer").addEventListener("submit",i=>{i.preventDefault();let e=L("#msg").value;L("#msg").value="",L("#send").disabled=!0,L("#msg").blur(),qt("home"),_d(e)});L("#msg").addEventListener("input",()=>L("#send").disabled=!L("#msg").value.trim());L("#msg").addEventListener("focus",()=>{te.activity(),te.listen(!0)});L("#msg").addEventListener("blur",()=>!Jt&&te.listen(!1));var lg=window.SpeechRecognition||window.webkitSpeechRecognition,Yt=null;function Rl(i={}){if(Yt){if(Yt.live&&!i.auto){Yt.stop();return}try{Yt.onend=null,Yt.abort()}catch{}Yt=null}let e=L("nav"),t=()=>{L("#mic").classList.remove("live"),e.classList.remove("listening"),Yt=null,te.listen(!1),Me.ctx?.resume?.(),Un==="talk"&&qt("home")};if(!lg){gt("Talking out loud arrives with the app build. Tap Type for now."),t(),ht.on&&Sg();return}try{Me.stop();try{Me.ctx?.suspend?.()}catch{}let n=Yt=new lg;n.lang="en-US",n.interimResults=!0,n.live=!1,te.listen(!0),L("#mic").classList.add("live");let s="";n.onstart=()=>{n.live=!0,ht.on&&(ht.tap=!1,e.classList.add("listening"),dn('<span style="opacity:.6">Listening\u2026</span>'))},n.onresult=r=>{let o=[...r.results].map(a=>a[0].transcript).join("");s=o,dn('<span style="opacity:.7">'+Fe(o)+"</span>")},n.onerror=r=>{if(!(r.error==="no-speech"||r.error==="aborted")){if(ht.on&&i.auto){ht.tap=!0;return}gt(r.error==="not-allowed"||r.error==="service-not-allowed"?'Mic is blocked. In Safari tap "aA" \u203A Website Settings \u203A Microphone \u203A Allow, then reload.':"Mic problem: "+r.error,7e3)}},n.onend=()=>{if(Yt===n){if(t(),!ht.on){s&&_d(s);return}if(ht.tap){dn('<span style="opacity:.6">Tap the circle to talk</span>');return}s?(e.classList.add("thinking"),Promise.resolve(_d(s)).finally(()=>{e.classList.remove("thinking"),setTimeout(xd,350)})):setTimeout(xd,250)}},n.start(),setTimeout(()=>{if(Yt===n&&!n.live){try{n.onend=null,n.abort()}catch{}t(),ht.on?(ht.tap=!0,dn('<span style="opacity:.6">Tap the circle to talk</span>')):gt("The mic did not start. Tap Talk again.")}},4e3)}catch(n){t(),ht.on&&i.auto?(ht.tap=!0,dn('<span style="opacity:.6">Tap the circle to talk</span>')):gt("Mic problem: "+(n.message||n))}}var ht={on:!1,armed:!1,tap:!1,timer:null,x0:0},Pr=L("#mic"),Ii=L("nav"),bd=Object.assign(document.createElement("div"),{id:"hfhint",className:"glass"});document.body.appendChild(bd);var Io=!1,Ed=0,vd=0;Pr.addEventListener("contextmenu",i=>i.preventDefault());function wS(i){Ed=i,Ii.style.setProperty("--fold",i)}function cg(){Ii.style.width="",Ii.style.gridTemplateColumns="",Ii.style.removeProperty("--fold"),Ed=0}Pr.addEventListener("pointerdown",i=>{if(!ht.on){ht.x0=i.clientX,ht.armed=!1,Io=!1,vd=0;try{Pr.setPointerCapture(i.pointerId)}catch{}ht.timer=setTimeout(()=>{Io=!0,document.body.classList.add("holding"),Ii.classList.add("holding"),bd.textContent="Hands-free";let e=performance.now();(function t(n){if(!Ii.classList.contains("holding"))return;let s=Math.min(1,Math.max((n-e)/750,vd/110));wS(1-Math.pow(1-s,2)),s>=1?bS():requestAnimationFrame(t)})(e)},380)}});function bS(){if(!ht.armed){ht.armed=!0,Ii.classList.add("armed"),bd.textContent="Let go to talk hands-free";try{navigator.vibrate&&navigator.vibrate(15)}catch{}}}Pr.addEventListener("pointermove",i=>{vd=Math.max(0,ht.x0-i.clientX)});function Eg(i){clearTimeout(ht.timer),document.body.classList.remove("holding"),Ii.classList.remove("holding","armed");let e=ht.armed&&i.type==="pointerup";ht.armed=!1;let t=!e&&Io&&i.type==="pointerup"&&Ed<.45;e?(Ii.classList.add("hf"),cg(),ES()):cg(),t&&Tg()}Pr.addEventListener("pointerup",Eg);Pr.addEventListener("pointercancel",Eg);function ES(){Me.unlock(),ht.on=!0,ht.tap=!1,qt("home"),L("nav").classList.add("hf"),Rl({hands:!0})}function Sg(){if(ht.on=!1,ht.tap=!1,Yt){try{Yt.onend=null,Yt.abort()}catch{}Yt=null}L("nav").classList.remove("hf","listening","thinking"),L("#mic").classList.remove("live"),te.listen(!1),Me.ctx?.resume?.(),dn("")}function Tg(){if(ht.on){ht.tap&&!Jt?(ht.tap=!1,Rl({hands:!0})):Sg();return}Un!=="talk"&&qt("talk"),Rl()}function xd(){if(!(!ht.on||ht.tap)){if(Jt)return setTimeout(xd,300);Rl({hands:!0,auto:!0})}}var Kt={n:0,last:0,said:""};function dd(i,e,t){let n=document.createElement("i");n.className="rip"+(t?" soft":""),n.style.left=i+"px",n.style.top=e+"px",document.body.appendChild(n),setTimeout(()=>n.remove(),700)}var Ir=Object.assign(document.createElement("i"),{className:"grabdot"});document.body.appendChild(Ir);{let i=L("#stage"),e=null,t=null,n=!1,s=!1,r=null,o=0;i.style.touchAction="none",i.addEventListener("pointerdown",l=>{if(l.isPrimary){if(Me.unlock(),te.activity(),RS()){e=null;return}e={x:l.clientX,y:l.clientY},r={x:l.clientX,y:l.clientY,t:performance.now()},n=s=!1,t=te.touchAt(l.clientX,l.clientY);try{i.setPointerCapture(l.pointerId)}catch{}t&&te.grabStart(l.clientX,l.clientY,t)&&(s=!0,Ir.style.transform=`translate3d(${l.clientX}px,${l.clientY}px,0)`,Ir.classList.add("on"))}}),i.addEventListener("pointermove",l=>{if(!(!e||!l.isPrimary)){if(!n&&Math.hypot(l.clientX-e.x,l.clientY-e.y)>6&&(n=!0,s)){try{navigator.vibrate&&navigator.vibrate(10)}catch{}let c=["chest","butt"].includes(t.zone)&&fe.level<5?"angry":"surprised";te.setEmotion(c,.6),On(c)}if(n){if(s){te.grabMove(l.clientX,l.clientY),Ir.style.transform=`translate3d(${l.clientX}px,${l.clientY}px,0)`;return}if(!t){let c=performance.now();te.orbitDrag(l.clientX-r.x,l.clientY-r.y,c-r.t),r={x:l.clientX,y:l.clientY,t:c}}}}});let a=l=>{if(!e)return;let c=l?.clientX??e.x,h=l?.clientY??e.y;if(s&&n){let u=te.grabEnd();Ir.classList.remove("on"),dd(c,h),u&&setTimeout(()=>TS(u),350)}else s&&(te.grabEnd(),Ir.classList.remove("on"));if(n&&!t)te.orbitRelease();else if(!n&&l?.type==="pointerup")if(t){te.pushAt(t),dd(c,h);try{navigator.vibrate&&navigator.vibrate(8)}catch{}Jt||Rg(AS(t),t.zone)}else{dd(c,h,!0);let u=Date.now();u-o<320?(te.toggleFraming(),o=0):o=u}e=null,t=null,n=s=!1};i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a)}var hg={stranger:{soft:["[surprised] Oh! [shy] Um... hi?","[surprised] Hey, what are you doing?"],hard:["[angry] Whoa, hey! Hands off my head.","[angry] Excuse me? Don't push me around."]},friend:{soft:["[surprised] Hey! [happy] What was that?","[happy] Okay, okay. [relaxed] You have my attention."],hard:["[angry] Hey! [happy] Easy, I'm not a doll.","[surprised] Whoa! [angry] Careful with my neck."]},close:{soft:["[shy] Hehe. [happy] You're being silly.","[happy] Hi, you. [shy] Careful with my hair."],hard:["[angry] Hey! [happy] Okay, you win. [shy] Gently, though.","[surprised] Ah! [happy] You're lucky I like you."]}},SS={arm:{soft:["[surprised] Hey, [happy] that's my arm.","[relaxed] What, you want to hold it?"],hard:["[angry] Ow! [angry] Easy!","[surprised] Whoa! [angry] Gently."]},leg:{soft:["[surprised] Whoa! [happy] I almost fell."],hard:["[angry] Hey! I'll fall over!","[surprised] Whoa whoa! [angry] Put it down."]},hair:{soft:["[relaxed] Playing with my hair? [shy] Okay."],hard:["[angry] Ow, my hair!","[angry] Hey! Don't pull."]},body:{soft:["[surprised] Hey! [happy] What are you doing?"],hard:["[surprised] Whoa! [angry] Don't push me.","[angry] Hey, easy!"]}};te.onBalance=()=>{Jt||te.talkTarget||Date.now()-(Kt.balT||0)<6e3||(Kt.balT=Date.now(),setTimeout(()=>{!Jt&&!te.talkTarget&&Ls(["[surprised] Whoa!","[surprised] Whoa, whoa! [happy] Okay, I'm good.","[surprised] Hey! [angry] I almost fell.","[surprised] Careful! [shy] I nearly tripped."])},250))};function TS(i){if(Jt)return;if(i.part!=="head"){if(Ag[i.zone]&&["chest","butt"].includes(i.zone))return Rg("body",i.zone);let o=i.part==="hair"?"hair":/Arm|Hand/.test(i.part)?"arm":/Leg|Foot/.test(i.part)?"leg":"body",a=SS[o][i.peak>(o==="arm"||o==="leg"?.22:.08)?"hard":"soft"],l=a[Math.floor(Math.random()*a.length)];return Kt.said=l,mn(l)}let e=fe.level>=5?"close":fe.level>=3?"friend":"stranger",t=i.peak>.1||i.down,n=((Pt(Ue).grab||hg)[e]||hg[e])[t?"hard":"soft"];t&&e==="stranger"&&(fe.rel.trust=Math.max(0,fe.rel.trust-1),fe.persist());let s=n[Math.floor(Math.random()*n.length)];Kt.said=s,mn(s)}var AS=i=>i.part==="head"||i.part==="hair"?"head":/Arm|Hand/.test(i.part)?"arm":/Leg|Foot/.test(i.part)?"leg":"body",Ag={chest:{stranger:["[angry] Hey! Hands to yourself.","[angry] Whoa. Not okay."],friend:["[surprised] Hey! [angry] Watch it.","[shy] Um. [angry] Eyes up here, hands too."],close:["[shy] Hey... [happy] cheeky.","[shy] You're bold today."],trust:[-3,-1,0]},butt:{stranger:["[angry] Excuse me?!","[angry] Don't even think about it."],friend:["[surprised] Hey! [angry] Behave.","[angry] Seriously?"],close:["[shy] Hey! [happy] You're trouble.","[surprised] Oh! [shy] Behave, you."],trust:[-3,-1,0]},hand:{stranger:["[surprised] Oh. [shy] Hi."],friend:["[happy] Hey. [relaxed] Your hand is warm."],close:["[shy] Holding my hand? [happy] I like that."],trust:[0,0,0],affection:1},hair:{stranger:["[surprised] Hey, my hair!"],friend:["[happy] Careful, it took forever to do."],close:["[relaxed] Mm. [shy] That's nice."],trust:[0,0,0]},foot:{stranger:["[surprised] Hey! [angry] I'll lose my balance."],friend:["[surprised] Whoa! [happy] Don't trip me."],close:["[happy] Ticklish! [shy] Don't."],trust:[0,0,0]},belly:{stranger:["[surprised] Oof. [angry] Hey."],friend:["[surprised] Oof! [happy] Rude."],close:["[happy] Hey! [shy] That tickles."],trust:[0,0,0]}};function Rg(i,e){if(!i)return;let t=Ag[e],n=fe.level>=5?"close":fe.level>=3?"friend":"stranger";if(t&&Date.now()-(Kt.zoneT||0)>2500){Kt.zoneT=Date.now(),Kt.last=Date.now(),Me.stop();let u=["stranger","friend","close"].indexOf(n),d=t.trust[u];return d&&(fe.rel.trust=Math.max(0,fe.rel.trust+d),fe.persist()),t.affection&&(fe.rel.affection=Math.min(100,fe.rel.affection+t.affection),fe.persist()),Ls(Pt(Ue).zones?.[e]?.[n]||t[n])}let s=Date.now();if(s-Kt.last>25e3&&(Kt.n=0),s-Kt.last<1500&&Kt.n>0){te.doPoke();return}Kt.n++,Kt.last=s,te.doPoke(),Me.stop();let r=Pt(Ue),o=fe.level,a=r.touch||bn[0].touch,l=o>=5?"close":o>=3?"friend":"stranger",c=l==="close"?2:l==="friend"?1:0,h=Kt.n-c;if(i==="head"&&l!=="stranger"&&Kt.n<=2&&a.head)return Ls(a.head);if(h<=1){if(Math.random()<.5){let u=l==="stranger"?"surprised":"happy";te.setEmotion(u,.8),On(u),setTimeout(()=>{te.setEmotion("neutral"),On("neutral")},2200);return}return Ls(a[l].first)}if(h===2)return Ls(a[l].again);if(h===3)return Ls(a[l].what);if(h>=4)return h>=5&&(fe.rel.trust=Math.max(0,fe.rel.trust-1),fe.persist()),Ls(a[l].annoyed)}function Ls(i){let e=i.filter(n=>n!==Kt.said),t=(e.length?e:i)[Math.floor(Math.random()*(e.length||i.length))];Kt.said=t,mn(t)}var Md=Jn("nav button"),Un="home",Cg=["chars","set","bond"],Sd=["voice","create","keyhelp"];for(let i of[...Cg,...Sd]){let e=L("#sh-"+i);e&&e.insertAdjacentHTML("afterbegin",'<button type="button" class="x" aria-label="Close">\u2715</button>')}Jn(".sheet .x").forEach(i=>i.addEventListener("click",()=>{let e=i.parentElement.id.slice(3);if(e==="keyhelp"&&Uo)return qt(Uo);qt(Sd.includes(e)&&ss||"home")}));var ss=null;function qt(i){Un==="create"&&i!=="create"&&HS(),Un==="talk"&&i!=="talk"&&Yt&&Yt.stop();let e=Sd.includes(i);e||(ss=Cg.includes(i)?i:null),Un=i;let t=e?ss:i;Md.forEach((n,s)=>{let r=n.dataset.t===t;n.setAttribute("aria-selected",r),r&&(L("#blob").style.transform=`translateX(${s*100}%)`)}),L("nav").classList.toggle("has-sel",Md.some(n=>n.dataset.t===t)),Jn(".sheet").forEach(n=>{let s=n.id.slice(3);n.classList.toggle("open",s===i||e&&s===ss),n.classList.toggle("behind",e&&s===ss)}),document.body.classList.toggle("paged",!!ss),document.body.classList.toggle("carded",e),document.body.classList.toggle("typing",i==="type"),i==="type"&&setTimeout(()=>L("#msg").focus(),50),i==="set"&&(ZS(),Ll()),i==="voice"&&(Wg(),Ll()),i==="chars"&&Lr(),i==="bond"&&Td()}L("#dim").addEventListener("click",()=>qt(Un==="keyhelp"&&Uo?Uo:ss||"home"));function RS(){let i=Un!=="home";return i&&(L("#msg").blur(),qt("home")),i}Md.forEach(i=>i.addEventListener("click",()=>{let e=i.dataset.t;if(e==="talk"){if(Io){Io=!1;return}return Tg()}qt(Un===e?"home":e)}));L("#openvoice").addEventListener("click",()=>qt("voice"));L("#who").addEventListener("click",()=>qt(Un==="bond"?"home":"bond"));function Td(){let i=fe.rel,e=fe.progress,t=fe.level,n=Pt(Ue),s=n.grad||["rgba(255,255,255,.45)","#ffffff","#dfe6ff"],r=L("#sh-bond").style;r.setProperty("--acc",s[1]),r.setProperty("--g1",s[0]),r.setProperty("--g2",s[1]),r.setProperty("--g3",s[2]),L("#bname").textContent="You & "+St.name,L("#btitle").textContent=(n.titles||gS)[Math.min(t,10)-1];let o=Ad(n);L("#bface").innerHTML=o?`<img src="${o}" alt="">`:Fe(St.name[0]||"?"),L("#blv").textContent=t;let a=t>=Cs.length?1:yg(e.frac);_g(L("#barc"),L("#btip"),60,54,0,a,1700,220),L("#bfeel").textContent=yS(i,St.name)+(i.nickname?` She calls you "${i.nickname}".`:"");let l=wo.find(([p])=>p>t);L("#bnext").innerHTML=t>=Cs.length?"Max level reached":`${e.need-e.cur} XP to Lv ${t+1}${l&&l[0]===t+1?` \xB7 <b>${Fe(l[1])}</b>`:""}`;let c=p=>p>=85?"Unshakable":p>=70?"Strong":p>=50?"Solid":p>=30?"Growing":"Fragile",h=Math.round((te.energy??1)*100);L("#bstats").innerHTML=[["Trust",i.trust,c(i.trust)],["Affection",i.affection,c(i.affection)],["Fun",i.fun,i.fun>=70?"Hilarious":i.fun>=45?"Good vibes":"Quiet"],["Energy",h,h>=70?"Full of life":h>=35?"Okay":"Worn out"]].map(([p,g,y])=>`<div class="stat"><div class="row2"><b>${p}</b><span>${g}</span></div><div class="bar"><i style="width:0" data-w="${g}"></i></div><em>${y}</em></div>`).join(""),requestAnimationFrame(()=>Jn("#bstats .bar i").forEach(p=>p.style.width=p.dataset.w+"%")),L("#bfacts").innerHTML=`<div><b>${i.streak}</b><span>day streak</span></div><div><b>${i.msgs}</b><span>messages</span></div><div><b>${fe.mem.length}</b><span>memories</span></div>`;let u=wo.find(([p])=>p>t)?.[0],d=!1;L("#bunl").innerHTML=wo.map(([p,g])=>{let y=p<=t,f=p===u,m=f&&!d;return f&&(d=!0),`<li class="${y?"":f?"next lock":"lock"}"><em>LEVEL ${p}${m?" \xB7 NEXT":""}</em>${Fe(g)}</li>`}).join(""),L("#bmem").innerHTML=fe.mem.length?fe.mem.map((p,g)=>`<li><span>${Fe(p.text)}</span><button type="button" data-i="${g}" aria-label="Forget">\u2715</button></li>`).join(""):`<li><span style="color:var(--dim)">Nothing yet. Tell ${Fe(St.name)} about yourself.</span></li>`,CS(),L("#bsub").textContent=`Together since ${new Date(i.first).toLocaleDateString()}. Stored only on this phone. Tap \u2715 to make her forget something.`}function CS(){let i=Dt.s.world,e=Dt.s.day,t=["morning","afternoon","evening","night"],n=e&&e[(r=>r<5?"night":r<12?"morning":r<17?"afternoon":r<22?"evening":"night")(new Date().getHours())];L("#blifeg").hidden=!i,i&&(L("#blife").innerHTML=(e?`<p>Today she feels <b>${Fe(e.mood)}</b>.${n?` Right now: ${Fe(n)}.`:""}</p>`:"")+i.threads.map(r=>`<p><b>${Fe(r.title)}</b> <span class="dim">\xB7 ${Fe(r.state)}</span></p>`).join("")+`<p class="dim">${i.cast.map(r=>Fe(r.name)).join(", ")}${i.secrets?.some(r=>r.told)?` \xB7 She told you ${i.secrets.filter(r=>r.told).length} of her secrets`:""}</p>`);let s=[...Dt.s.jokes.map(r=>["\u{1F602}",r.text]),...Dt.s.picked.map(r=>["\u{1F3A7}","You got her into: "+r.text])];L("#bjokeg").hidden=!s.length,L("#bjokes").innerHTML=s.map(([,r])=>`<li><span>${Fe(r)}</span></li>`).join("")}L("#bmem").addEventListener("click",i=>{let e=i.target.closest("[data-i]");e&&(fe.forget(+e.dataset.i),Td())});var fd=0;L("#resetbrain").addEventListener("click",()=>{if(Date.now()-fd>4e3){fd=Date.now(),L("#resetbrain").textContent="Tap again to erase everything",setTimeout(()=>L("#resetbrain").textContent="Reset her memory & relationship",4e3);return}fe.resetAll(),Dt.reset(),Lt=[],Co=!1,fd=0,Oo(),Td(),L("#resetbrain").textContent="Reset her memory & relationship",gt("Fresh start. She doesn't remember you anymore.")});var IS={family:"No swearing, no innuendo, no romance.",normal:"PG-13: mild language and light teasing.",adult:"Swearing and raunchy, crude humor. Flirting only with characters marked as adults; never explicit."},ug=0;function Ig(){Jn("#modes button").forEach(i=>i.setAttribute("aria-pressed",i.dataset.m===(Ie.mode||"normal"))),L("#modenote").textContent=IS[Ie.mode||"normal"]}L("#modes").addEventListener("click",i=>{let e=i.target.closest("[data-m]");if(e){if(e.dataset.m==="adult"&&Ie.mode!=="adult"&&Date.now()-ug>5e3){ug=Date.now(),L("#modenote").textContent='Adult mode is for 18+ only. Tap "Adult 18+" again to confirm you are 18 or older.';return}Ie.mode=e.dataset.m,Ge.set("prefs5",Ie),Ig()}});var PS={auto:"Adjusts itself to keep things smooth on your phone.",low:"Smoothest, saves battery. Still looks good.",medium:"Soft shadows, sharp. Runs well on most phones.",ultra:"Everything maxed: full sharpness, big soft shadows, extra-smooth hair. For newer phones."};function Pg(){Jn("#vis button").forEach(i=>i.setAttribute("aria-pressed",i.dataset.q===(Ie.quality||"auto"))),L("#visnote").textContent=PS[Ie.quality||"auto"]}L("#vis").addEventListener("click",i=>{let e=i.target.closest("[data-q]");e&&(Ie.quality=e.dataset.q,Ge.set("prefs5",Ie),te.setQuality(Ie.quality),Pg())});te.setQuality(Ie.quality||"auto");L("#locchk").addEventListener("change",async i=>{if(Ie.locate=i.target.checked,Ge.set("prefs5",Ie),!Ie.locate){Us=null;try{localStorage.removeItem("cmp_place")}catch{}return}gt("Finding your city\u2026");let e=await mg(!0);e?.city?gt(`Got it: ${e.city}${e.weather?", "+e.weather:""}.`):(Ie.locate=!1,Ge.set("prefs5",Ie),i.target.checked=!1,gt("Location is blocked. Allow it for this app in your phone settings, then try again.",6500))});L("#capt").addEventListener("change",i=>{Ie.captions=i.target.checked,Ge.set("prefs5",Ie),Ie.captions||dn("")});var Kn=(i,e)=>new Promise((t,n)=>{try{let s=indexedDB.open("companion",1);s.onupgradeneeded=()=>s.result.createObjectStore("models"),s.onsuccess=()=>{let r=s.result.transaction("models",i),o=r.objectStore("models"),a=e(o);r.oncomplete=()=>t(a&&a.result),r.onerror=()=>n(r.error)},s.onerror=()=>n(s.error)}catch(s){n(s)}}),Cl=(i,e,t)=>Kn("readwrite",n=>n.put({name:e,blob:t},"m:"+i)).catch(()=>{}),Lg=i=>Kn("readonly",e=>e.get("m:"+i)).catch(()=>null),Pi={};async function LS(){let i=await Kn("readonly",e=>e.get("last")).catch(()=>null);if(i?.blob){let e=bn.find(t=>t.match&&t.match.test(i.name));if(e)await Cl(e.id,i.name,i.blob),Ue=e.id;else{let t="u"+Date.now();Ci.push({id:t,name:i.name}),Ge.set("imports",Ci),await Cl(t,i.name,i.blob),Ue=t}await Kn("readwrite",t=>t.delete("last")).catch(()=>{})}for(let e of Nn())e.model==="private"&&(Pi[e.id]=!!await Lg(e.id))}var Po="thumb2_",Ad=i=>Ge.get(Po+i.id,null)||i.thumb||null;function Lr(){Ng(),queueMicrotask(US);let i=Pt(Ue);L("#adultrow").hidden=Ue==="shibu",L("#adultchk").checked=!!i.adult;let e=Nn().filter(t=>t.model==="private"&&!t.imported&&!Pi[t.id]&&t.id!==Ue);L("#cards").innerHTML=Nn().filter(t=>!e.includes(t)).map(t=>{let n=Ad(t),s=t.model==="private"&&!Pi[t.id];return`<button class="card" data-id="${Fe(t.id)}" aria-current="${t.id===Ue}" >${n?`<img src="${n}" alt="">`:`<div class="ph">${Fe(t.name[0])}</div>`}<div class="cap"><b>${Fe(Pt(t.id).name)}</b><span>${s?"Tap to add her model":Fe(Pt(t.id).tagline||"")}</span></div></button>`}).join("")+'<button class="card add" id="newchar" type="button"><div><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b style="color:#fff">New character</b><br><span class="note">Model, personality, voice</span></div></button>'}async function DS(i){if(i.model==="builtin")return"default";let e=await Lg(i.id);return e?.blob?URL.createObjectURL(e.blob):null}var pd=!1;async function Dr(i,{quiet:e=!1}={}){let t=Nn().find(r=>r.id===i);if(!t)return!1;let n=await DS(t);if(!n)return kl(t),!1;if(pd)return!1;pd=!0,Me.stop(),is++,e||gt(`Loading ${Pt(i).name}\u2026`,6e4);let s=await xg(n,e?null:Pt(i).name);return pd=!1,!s||!Nn().some(r=>r.id===i)?!1:(Dg(i),!0)}function Dg(i){if(!Nn().find(n=>n.id===i))return;Ue=i,Ge.set("current",i),Ul(),Id(i),fe=new Is(i),Dt=new Ps(i),Lt=fe.history(),Co=!1,oi=null;let t=Ge.get("charvoice",{})[i];t?Me.cfg.elevenVoice=t:Me.cfg.elevenVoice=Ge.get("voice",{}).elevenVoice||Me.cfg.elevenVoice,L("#cname").textContent=St.name,Oo(),Lr(),Ge.get(Po+i,null)||setTimeout(()=>{if(Ue!==i)return;let n=te.snapshot();n&&(Ge.set(Po+i,n),Lr())},1600)}var Ug=null,Lo=Object.assign(document.createElement("input"),{type:"file",accept:".vrm,.glb",hidden:!0});document.body.appendChild(Lo);function kl(i){Ug=i.id,gt(`Pick ${i.name}'s .vrm file. It stays on this phone.`),Lo.value="",Lo.click()}Lo.addEventListener("change",async()=>{let i=Lo.files[0],e=Ug;!i||!e||(await Cl(e,i.name,i),Pi[e]=!0,await Dr(e)?Fl():(Pi[e]=!1,Lr()))});L("#cards").addEventListener("click",async i=>{if(i.target.closest("#newchar"))return BS();let e=i.target.closest(".card[data-id]");if(!e||e.dataset.id===Ue)return;let t=Nn().find(n=>n.id===e.dataset.id);if(t&&t.model==="private"&&!Pi[t.id])return kl(t);await Dr(e.dataset.id)&&(qt("home"),Fl())});function US(){let i=new Set(Ci.map(n=>(Pt(n.id).name||n.name||"").trim().toLowerCase())),e=Nn().filter(n=>n.model==="private"&&!n.imported&&!Pi[n.id]&&n.id!==Ue&&!i.has(n.name.toLowerCase())),t=L("#offerrow");t||(t=Object.assign(document.createElement("div"),{id:"offerrow",className:"hiddenrow"}),L("#cards").after(t)),t.innerHTML=e.map(n=>`<button type="button" data-offer="${Fe(n.id)}">+ Add ${Fe(n.name)}</button>`).join("")}L("#replmodel").addEventListener("click",()=>{let i=Nn().find(e=>e.id===Ue);i&&kl(i)});document.addEventListener("click",i=>{let e=i.target.closest("[data-offer]");if(!e)return;let t=Nn().find(n=>n.id===e.dataset.offer);t&&kl(t)});function Ng(){let i=Pt(Ue),e=Ue==="shibu",t=Ad(i);L("#replmodel").hidden=e,L("#replmodel").nextElementSibling.hidden=e,L("#delface").innerHTML=t?`<img src="${t}" alt="">`:Fe(i.name[0]||"?"),L("#deltitle").textContent=e?`Start over with ${i.name}`:`Delete ${i.name}`,L("#delsub").textContent=e?`${i.name} is built in, so she stays. This erases everything you two have.`:"Gone from this phone for good. This can't be undone.";let n=[e?null:"Model","Memories of you","Bond & level","Chats","Life story",e?null:"Profile","Voice","Music",e?null:"Picture"].filter(Boolean);L("#dellist").innerHTML=n.map(r=>`<li>${r}</li>`).join(""),L("#dellb").textContent=e?"Hold to start over":`Hold to delete ${i.name}`;let s=Dl().map(r=>bn.find(o=>o.id===r)).filter(Boolean);L("#hiddenrow").innerHTML=s.map(r=>`<button type="button" data-back="${Fe(r.id)}">Bring back ${Fe(r.name)}</button>`).join("")}L("#hiddenrow").addEventListener("click",i=>{let e=i.target.closest("[data-back]");e&&(Ge.set("hiddenChars",Dl().filter(t=>t!==e.dataset.back)),Lr(),gt(`${bn.find(t=>t.id===e.dataset.back).name} is back in your cast.`))});async function NS(i){let e=i==="shibu",t=e?"cmp_":`cmp_${i}_`;!e&&Ue===i&&(await Dr("shibu",{quiet:!0})||(Ue="shibu",Ge.set("current","shibu"),fe=new Is("shibu"),Dt=new Ps("shibu"),Lt=fe.history()));for(let r of["mem","rel","hist","life"])localStorage.removeItem(t+r);for(let r of["charprof_"+i,Po+i])localStorage.removeItem("cmp_"+r);e&&localStorage.removeItem("cmp_profile");let n=Ge.get("charvoice",{});if(delete n[i],Ge.set("charvoice",n),await Kn("readwrite",r=>{r.delete("mu:"+i),e||r.delete("m:"+i)}).catch(()=>{}),Nt.id===i&&Cd(),e){Ue==="shibu"&&(fe=new Is("shibu"),Dt=new Ps("shibu"),Lt=[],Ul(),L("#cname").textContent=St.name,Oo(),Id("shibu"));return}Pi[i]=!1;let s=Ci.findIndex(r=>r.id===i);s>=0?(Ci.splice(s,1),Ge.set("imports",Ci)):Ge.set("hiddenChars",[...new Set([...Dl(),i])])}{let i=L("#delbtn"),e=1600,t=0,n=0,s=!1,r=a=>i.style.setProperty("--p",a.toFixed(3)),o=()=>{cancelAnimationFrame(n),i.classList.remove("holding","hot"),r(0),s||Ng()};i.addEventListener("contextmenu",a=>a.preventDefault()),i.addEventListener("pointerdown",a=>{if(s)return;try{i.setPointerCapture(a.pointerId)}catch{}t=performance.now(),i.classList.add("holding");try{navigator.vibrate&&navigator.vibrate(8)}catch{}L("#dellb").textContent="Keep holding\u2026";let l=c=>{let h=Math.min(1,(c-t)/e);if(r(1-Math.pow(1-h,1.6)),i.classList.toggle("hot",h>.45),h<1){n=requestAnimationFrame(l);return}s=!0,i.classList.add("done");try{navigator.vibrate&&navigator.vibrate([20,40,30])}catch{}let u=Ue,d=Pt(u).name,p=L(`.card[data-id="${CSS.escape(u)}"]`);L("#dellb").textContent=u==="shibu"?"Starting over\u2026":`Deleting ${d}\u2026`,p&&u!=="shibu"&&p.classList.add("leaving"),setTimeout(async()=>{await NS(u),s=!1,i.classList.remove("holding","hot","done"),r(0),Lr(),gt(u==="shibu"?`Fresh start. ${d} doesn't remember you anymore.`:`${d} was deleted. Everything is erased.`,5e3)},u==="shibu"?350:650)};n=requestAnimationFrame(l)}),["pointerup","pointercancel","lostpointercapture"].forEach(a=>i.addEventListener(a,()=>{s||o()}))}L("#adultchk").addEventListener("change",i=>{let e=wd(Ue);e.adult=i.target.checked,Ge.set("charprof_"+Ue,e)});var dg=i=>new Promise(e=>setTimeout(e,i));async function Og(i=20*60*1e3){let e=Dt.noteOpen();if(Ct.provider==="demo")return!1;await Promise.race([mg(),dg(4e3)]);let t=Dt.ensureDay(Ct,St,El(Us)).catch(()=>null);if(!fe.rel.msgs||e<i||Jt||(await Promise.race([t,dg(8e3)]),Jt))return!1;try{let n=await xl(Ct,St,{...Ol(),bond:Nl(),mode:Ie.mode||"normal",adultChar:!!Pt(Ue).adult},Dt.openerPrompt(e,fe.level,fe.rel,Us));if(!n||Jt)return!1;let s=bo(n).text.replace(/\[told\]/gi,"");return Lt.push({role:"assistant",content:s}),fe.saveHistory(Lt),Me.unlock(),mn(s),!0}catch{return!1}}document.addEventListener("visibilitychange",()=>{if(document.hidden){Dt.s.undigested&&Ct.provider!=="demo"&&Dt.digest(Ct,Lt,fe.mem.map(i=>i.text)).then(i=>fe.remember(i)).catch(()=>{});return}L("#loading").classList.contains("done")&&!Jt&&Og(30*60*1e3)});var It={q:0,stage:0,at:[],lastMoment:0},Sl=(i,e)=>i+Math.random()*(e-i);function Rd(){It.q=0,It.stage=0,It.at=[Sl(16,26),Sl(38,55),Sl(100,150),Sl(220,300)]}Rd();["pointerdown","keydown"].forEach(i=>document.addEventListener(i,Rd,{passive:!0,capture:!0}));var kg=()=>fe.level>=5?"close":fe.level>=3?"friend":"stranger",Ro=()=>L("#loading").classList.contains("done")&&!document.hidden&&Un==="home"&&!Jt&&!Yt&&!ht.on;setInterval(()=>{if(!Ro())return Rd();if(te.talkTarget){It.q=Math.min(It.q,It.at[It.stage-1]||0);return}if(te.performing)return;let i=++It.q,e=It.stage;if(e>=It.at.length||i<It.at[e])return;It.stage++;let t=Pt(Ue),n=t.stare||bn[0].stare,s=kg(),r=new Date().getHours();if(e===0){let o=s==="stranger"?"surprised":s==="close"?"shy":"happy";te.activity(),te.setEmotion(o,.4),On(o),setTimeout(()=>{!Jt&&!te.talkTarget&&(te.setEmotion("neutral"),On("neutral"))},2600)}else e===1?(te.activity(),Ur(n[s])):e===2?(te.activity(),FS()):Ur((r>=23||r<5)&&n.sleepy||n.settle)},1e3);var Fg={idle_yawn:.12,idle_bored_nails:.1,idle_swat_fly:.25,idle_dozing_off:.2,pushup:.3};function OS(i){let e=new Date().getHours(),t=e>=22||e<6,n=/tired|sleep|exhaust|drain/i.test(Dt.s.day?.mood||"")||(te.energy??1)<.4,s=Fg[i]||0;(i==="idle_yawn"||i==="idle_dozing_off")&&(s*=t||n?3:1),i==="idle_bored_nails"&&It.q<70&&(s=0);let r=Ge.get("momlog",{}),o=new Date().toDateString();return r.day===o&&(r.n>=3||(r.clips||[]).includes(i))&&(s=0),s}var kS={idle_yawn:"You just yawned",idle_bored_nails:"You were just looking at your nails, bored",idle_swat_fly:"You just swatted away an annoying fly",idle_dozing_off:"You just nodded off for a second and woke up",pushup:"You just did a few push-ups to show off"};te.onMoment=(i,e)=>{if(!Fg[i]||!Ro()||It.q<12||It.stage>=4||Date.now()-It.lastMoment<15*6e4||Math.random()>OS(i))return;It.lastMoment=Date.now();{let n=Ge.get("momlog",{}),s=new Date().toDateString(),r=n.day===s?n:{day:s,n:0,clips:[]};r.n++,r.clips.push(i),Ge.set("momlog",r)}let t=Math.max(1200,(i==="idle_yawn"?.75:i==="pushup"?1:.55)*e*1e3);setTimeout(async()=>{if(!Ro()||te.talkTarget)return;It.stage=Math.max(It.stage,2),It.q=Math.max(It.q,It.at[1]||0);let n=(Pt(Ue).moments||bn[0].moments)[i];if(Ct.provider==="demo"||Math.random()<.4)return Ur(n);let s=`${kS[i]} (your body really did this, the user saw it). Only if it feels natural, use it to say something, the way a real person would: a small honest remark about yourself (didn't sleep well, long day, that fly), and maybe a question for them. Vary it: do NOT ask them to entertain you or say "tell me something", and don't announce that you're bored. One or two short spoken sentences. Emotion tags as usual.`;try{let r=await xl(Ct,St,{...Ol(),bond:Nl(),mode:Ie.mode||"normal",adultChar:!!Pt(Ue).adult},s,"(sits there quietly)");if(!r||!Ro())return;let o=bo(r).text.replace(/\[told\]/gi,"");Lt.push({role:"assistant",content:o}),fe.saveHistory(Lt),mn(o)}catch{Ur(n)}},t)};function Ur(i){if(!i?.length)return;let e=i[Math.floor(Math.random()*i.length)];Lt.push({role:"assistant",content:e}),fe.saveHistory(Lt),mn(e)}async function FS(){let i=Pt(Ue).stare||bn[0].stare;if(Ct.provider==="demo")return Ur(["[relaxed] Okay, I'll start. [happy] What was the best part of your day so far?","[happy] Tell me something random about you. [relaxed] Anything.","[relaxed] So... [happy] what are you up to today?"]);let e=Dt.pickOpeners(NaN,fe.rel,Us)[0],t=`They are right here with you but have been quiet for a couple of minutes, just looking at you. Break the silence naturally, like a friend sitting with them would (don't comment on the staring again). ${e?"Bring up: "+e.text:"Ask them something real and specific about their life or day."} One or two short spoken sentences. Emotion tags as usual.`;try{let n=await xl(Ct,St,{...Ol(),bond:Nl(),mode:Ie.mode||"normal",adultChar:!!Pt(Ue).adult},t,"(sits there quietly, looking at you)");if(!n||!Ro())return;let s=bo(n).text.replace(/\[told\]/gi,"");Lt.push({role:"assistant",content:s}),fe.saveHistory(Lt),mn(s)}catch{Ur(i[kg()])}}function Fl(){let i=Pt(Ue);if(!fe.rel.msgs){Me.unlock(),mn((i.hello||[])[0]||`[happy] Hi, I'm ${i.name}.`);return}te.setEmotion("happy",.8),On("happy"),dn(`Hey${fe.rel.nickname?" "+Fe(fe.rel.nickname):""}, you're back!`),setTimeout(()=>{dn(""),te.setEmotion("neutral"),On("neutral")},3500)}var Il={Playful:"playful and fun",Sweet:"sweet and kind",Sarcastic:"sarcastic",Confident:"confident",Shy:"a bit shy","Hot-headed":"hot-headed and quick to anger",Chill:"laid-back and chill",Nerdy:"nerdy and curious",Bubbly:"bubbly and energetic",Mysterious:"mysterious",Blunt:"blunt and honest",Caring:"caring and protective",Dramatic:"dramatic",Wise:"wise and calm",Chaotic:"chaotic and impulsive",Loyal:"fiercely loyal",Competitive:"competitive",Stubborn:"stubborn"},Pl={"Short & punchy":"short, punchy sentences",Chatty:"chatty, long-winded",Slang:"lots of casual slang",Formal:"formal and polite",Poetic:"poetic and dreamy","Dry humor":"dry, deadpan humor",Teasing:"teases a lot",Soft:"soft and gentle",Swears:"swears casually (when the content mode allows)","Pop-culture":"drops pop-culture references"},md=["Model","Name","Personality","Way of talking","Story","Voice","Done"],$=null;function BS(){$={step:0,id:"u"+Date.now(),prev:Ue,model:null,name:"",tagline:"",traits:[],extra:"",talks:[],style:"",backstory:"",hello:"",voice:Me.cfg.elevenVoice,adult:!1,saved:!1},qt("create"),ai()}async function HS(){if(!$||$.saved)return;let i=$;$=null,i.model&&(await Kn("readwrite",e=>e.delete("m:"+i.id)).catch(()=>{}),Dr(i.prev,{quiet:!0}))}var fg=(i,e,t)=>`<div class="chips" data-k="${t}">${Object.keys(i).map(n=>`<button type="button" class="chip" data-c="${Fe(n)}" aria-pressed="${e.includes(n)}">${Fe(n)}</button>`).join("")}</div>`;function ai(){let i=$.step,e=L("#crbody");if(L("#crt").textContent=i===6?$.name||"New character":md[i],L("#crs").textContent=`Step ${i+1} of ${md.length}`,L("#crdots").innerHTML=md.map((t,n)=>`<i class="${n<=i?"on":""}"></i>`).join(""),L("#crback").textContent=i?"Back":"Cancel",L("#crnext").textContent=i===6?"Create "+($.name||"character"):"Next",L("#crnext").disabled=i===0&&!$.model,i===0&&(e.innerHTML=`<label class="pick"><input type="file" id="crfile" accept=".vrm,.glb"><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b>${$.model?"Change model":"Choose a .vrm model"}</b><span class="note">${$.model?"\u2713 "+Fe($.model)+" is on stage":"VRoid, VRM or converted game models. Stays on this phone."}</span></label>
    <p class="note">The background is removed automatically for the character card.</p>`),i===1&&(e.innerHTML=`<div class="grp"><label>Name<input id="crname" maxlength="24" value="${Fe($.name)}" placeholder="What should we call them?"></label><label>One-line vibe<input id="crtag" maxlength="40" value="${Fe($.tagline)}" placeholder="e.g. Space pirate with a soft heart"></label></div>`+VS()+'<button type="button" class="skiplink" id="crskip">Skip to the end</button>'),i===2&&(e.innerHTML=`<div class="grp"><h3>Pick up to 5</h3>${fg(Il,$.traits,"traits")}</div><div class="grp"><label>Anything else about them<textarea id="crextra" placeholder="Loves cats, hates mornings, secretly a genius\u2026">${Fe($.extra)}</textarea></label>
    <label class="btn ghost" style="display:grid;place-items:center;color:#fff">Import traits (.json or .txt)<input type="file" id="crimport" accept=".json,.txt,application/json,text/plain" hidden></label><p class="note">Character cards from other apps work too.</p></div>`),i===3&&(e.innerHTML=`<div class="grp"><h3>How they talk</h3>${fg(Pl,$.talks,"talks")}</div><div class="grp"><label>Catchphrases or speech habits<textarea id="crstyle" placeholder="Calls you 'captain', ends sentences with 'yeah?'">${Fe($.style)}</textarea></label></div>`),i===4&&(e.innerHTML=`<div class="grp"><label>Backstory (optional)<textarea id="crback2" style="min-height:120px" placeholder="Where they come from, people in their life, what they love and hate">${Fe($.backstory)}</textarea></label><label>First thing they say<input id="crhello" value="${Fe($.hello)}" placeholder="Hey, I'm ${Fe($.name||"\u2026")}. Talk to me."></label></div>`),i===5&&(e.innerHTML=`<div class="grp"><h3>${Me.cfg.engine==="eleven"?"Tap to hear it":"Voices use ElevenLabs. Set it up in Settings \u203A Voice to hear them."}</h3><div class="vlist" id="crvoices">${No.map(([t,n,s])=>`<button type="button" class="vopt" data-v="${t}" aria-pressed="${t===$.voice}"><span><b>${n}</b><span>${s}</span></span></button>`).join("")}</div><label>Or paste any voice ID (incl. cloned)<input id="crvid" value="${Fe(No.some(t=>t[0]===$.voice)?"":$.voice||"")}"></label></div>`),i===6){let t=te.snapshot();t&&($.thumb=t),e.innerHTML=`<div class="grp"><div class="crport"><img src="${$.thumb||""}" alt=""><div><b>${Fe($.name)}</b><span>${Fe($.tagline||"Your character")}</span></div></div>
      <p class="note">${Fe(Bg())}</p></div>
      <label class="grp" style="display:flex;align-items:center;justify-content:space-between;color:var(--ink)">This character is an adult (18+)<input type="checkbox" id="cradult" ${$.adult?"checked":""} style="width:22px;min-height:22px"></label>`}}var Tl='<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';function VS(){let i=Ct.provider==="demo",e=Fe($.name||"them");return $.auto==="busy"?`<div class="grp autofill busy"><div class="afhead">${Tl}<div><b>Looking up ${e}\u2026</b><span>Personality, way of talking, story, first words, voice.</span></div></div><div class="afbar"><i></i></div></div>`:$.auto&&$.auto.done?`<div class="grp autofill done"><div class="afhead">${Tl}<div><b>${$.auto.source?"Filled in from "+Fe($.auto.source):i?"Starter personality filled in":"Filled in with an original personality"}</b><span>${Fe($.traits.join(" \xB7 ")||"")}</span></div></div>
    <p class="note">${Fe(($.extra||"").slice(0,220))}${($.extra||"").length>220?"\u2026":""}</p>
    <div class="row"><button type="button" class="btn ghost" id="crreview">Review each step</button><button type="button" class="btn" id="crfinish">Finish now</button></div>
    ${i?'<p class="note">Add an AI key in Settings to fill in known characters automatically.</p>':""}</div>`:`<div class="grp autofill"><div class="afhead">${Tl}<div><b>Autofill <span id="afname" style="display:inline;font-size:inherit;color:inherit;margin:0">${e}</span></b><span>${i?"Fills in a friendly starter personality you can change.":"Known character? Their personality, way of talking, story, first words and voice get filled in from who they are."}</span></div></div>
    <button type="button" class="btn" id="crauto">${Tl} Autofill</button></div>`}async function zS(){try{let i=te.snapshot(330,440);if(!i)return null;let e=new Image;e.src=i,await e.decode();let t=document.createElement("canvas");t.width=330,t.height=440;let n=t.getContext("2d");return n.fillStyle="#8a8a8a",n.fillRect(0,0,t.width,t.height),n.drawImage(e,0,0),t.toDataURL("image/jpeg",.85)}catch{return null}}async function GS(){if(Do(),!$.name)return gt("Type a name first.");let i=$;$.auto="busy",ai();let e=t=>{t.tagline&&!i.tagline&&(i.tagline=String(t.tagline).slice(0,40)),i.traits=(t.traits||[]).filter(n=>Il[n]).slice(0,5),i.talks=(t.talks||[]).filter(n=>Pl[n]).slice(0,3),i.extra=String(t.personality||"").slice(0,1500),i.style=String(t.style||"").slice(0,600),i.backstory=String(t.backstory||"").slice(0,2e3),i.hello=String(t.hello||"").replace(/\[[^\]]*\]/g,"").trim().slice(0,200),i.adult=t.adult===!0,No.some(n=>n[0]===t.voice)&&(i.voice=t.voice),i.auto={done:!0,source:t.known&&t.source?String(t.source).slice(0,60):""}};if(Ct.provider==="demo")await new Promise(t=>setTimeout(t,700)),e({traits:["Sweet","Playful","Caring"],talks:["Soft","Teasing"],personality:`${i.name} is warm and curious, quick to laugh and genuinely interested in people. Gentle when you're down, a little teasing when you're not.`,style:"Casual, warm, short sentences.",hello:`Hey, I'm ${i.name}. Tell me about you.`});else{let t="You help create a companion character from a name. If the name (with the hints) is a known character from games, anime, film, TV, comics or books, describe that character faithfully from what you know. If it is not a known character, invent a fitting original personality. Output ONLY JSON, no other text.",n=`Name: ${i.name}${i.tagline?`
Hint: `+i.tagline:""}${i.model?`
Model file name: `+i.model:""}
Return JSON: {"known":true,"source":"","tagline":"","traits":[],"personality":"","talks":[],"style":"","backstory":"","hello":"","adult":false,"voice":""}
- known: true only if you recognize this exact character; source: where they are from, e.g. "Stellar Blade (game)".
- tagline: max 40 characters, their vibe.
- traits: up to 5, ONLY from: ${Object.keys(Il).join(", ")}.
- personality: 2-4 sentences: temperament, values, quirks, how they treat people they care about.
- talks: up to 3, ONLY from: ${Object.keys(Pl).join(", ")}.
- style: 1-2 sentences on how they speak (words, rhythm, catchphrases).
- backstory: 4-7 sentences about their PAST, written to them ("You grew up..."): origin, key people, defining events. History only, not what they are doing right now.
- hello: the first thing they say to someone new; one short spoken line, curious about the person, no lore dump.
- adult: true only if the character is clearly an adult.
- voice: the best fit, ONLY one of these ids: ${No.map(([o,a,l])=>o+" ("+a+": "+l+")").join("; ")}.`,s=await zS(),r=n+(s?`

A picture of their 3D model is attached. Use how they look (face, hair, outfit, style) to identify exactly which character this is; if several characters share the name, pick the one that matches the picture.`:"");try{let o;try{o=await Ai(Ct,t,[{role:"user",content:s?{text:r,image:s}:n}],1200)}catch(l){if(!s)throw l;o=await Ai(Ct,t,[{role:"user",content:n}],1200)}let a=JSON.parse(o.slice(o.indexOf("{"),o.lastIndexOf("}")+1));e(a)}catch(o){return i.auto=null,$===i&&ai(),gt("Autofill failed ("+(o instanceof TypeError?"no connection":o.message||"bad answer")+"). Try again or fill it in yourself.",6e3)}}$===i&&$.step===1&&ai()}var Bg=()=>[$.traits.map(i=>Il[i]).join(", "),$.extra].filter(Boolean).join(". ")||"Warm, curious and expressive.",WS=()=>[$.talks.map(i=>Pl[i]).join(", "),$.style].filter(Boolean).join(". ")||"Natural, friendly, short sentences.";function Do(){let i=e=>L(e)?.value?.trim();$.step===1&&L("#crname")&&($.name=i("#crname")||"",$.tagline=i("#crtag")||""),$.step===2&&($.extra=i("#crextra")||""),$.step===3&&($.style=i("#crstyle")||""),$.step===4&&($.backstory=i("#crback2")||"",$.hello=i("#crhello")||""),$.step===5&&i("#crvid")&&($.voice=i("#crvid")),$.step===6&&($.adult=!!L("#cradult")?.checked)}L("#crbody").addEventListener("click",i=>{if(i.target.closest("#crauto"))return GS();if(i.target.closest("#crreview"))return Do(),$.step=2,ai();if(i.target.closest("#crfinish")||i.target.closest("#crskip"))return Do(),$.name?($.step=6,ai()):gt("Give them a name first.");let e=i.target.closest(".chip");if(e){let n=$[e.parentElement.dataset.k],s=e.dataset.c,r=n.indexOf(s);if(r>=0)n.splice(r,1);else if(n.length<5)n.push(s);else return gt("Up to 5. Tap one to remove it.");e.setAttribute("aria-pressed",n.includes(s));return}let t=i.target.closest("[data-v]");if(t){$.voice=t.dataset.v,Jn("#crvoices .vopt").forEach(s=>s.setAttribute("aria-pressed",s===t)),Me.unlock(),Me.stop();let n=Me.cfg.elevenVoice;Me.cfg.elevenVoice=$.voice,mn(`[happy] Hi, I'm ${$.name||"your new character"}. How do I sound?`).finally(()=>{Me.cfg.elevenVoice=n})}});L("#crbody").addEventListener("input",i=>{i.target.id==="crname"&&L("#afname")&&(L("#afname").textContent=i.target.value.trim()||"them")});L("#crbody").addEventListener("change",async i=>{if(i.target.id==="crfile"){let e=i.target.files[0];if(!e)return;let t=e.name.replace(/\.(vrm|glb)$/i,"");gt("Loading model\u2026",6e4),await xg(URL.createObjectURL(e),t)&&(await Cl($.id,t,e),$.model=t,$.name||($.name=t.replace(/[_-]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()).slice(0,24)),ai())}if(i.target.id==="crimport"){let e=i.target.files[0];if(!e)return;let t=await e.text(),n=null;try{n=JSON.parse(t),n=n.data||n}catch{}n&&typeof n=="object"?(n.name&&!$.name&&($.name=String(n.name).slice(0,24)),$.extra=[n.personality,n.description].filter(Boolean).join(". ").slice(0,1500)||$.extra,$.backstory=String(n.scenario||n.backstory||$.backstory).slice(0,2e3),n.first_mes&&($.hello=String(n.first_mes).replace(/\s+/g," ").slice(0,200)),(n.mes_example||n.style)&&($.style=String(n.style||n.mes_example).slice(0,600))):$.extra=t.slice(0,1500),ai(),gt("Traits imported. Check and tweak them.")}});L("#crback").addEventListener("click",()=>{if($){if(Do(),$.step===0)return qt("chars");$.step--,ai()}});L("#crnext").addEventListener("click",async()=>{if(!$)return;if(Do(),$.step===1&&!$.name)return gt("Give them a name first.");if($.step<6)return $.step++,ai();let i=$.id;if(Ci.push({id:i,name:$.name}),Ge.set("imports",Ci),Ge.set("charprof_"+i,{name:$.name,tagline:$.tagline||"Your character",persona:Bg(),style:WS(),backstory:$.backstory,adult:$.adult,hello:["[happy] "+($.hello||`Hey, I'm ${$.name}. Talk to me.`)]}),$.voice){let e=Ge.get("charvoice",{});e[i]=$.voice,Ge.set("charvoice",e)}$.thumb&&Ge.set(Po+i,$.thumb),Pi[i]=!0,$.saved=!0,$=null,Dg(i),qt("home"),gt("Created! Say hi."),Fl()});var Nt={el:null,gain:null,id:null},Hg=()=>Ge.get("muvol",.12);function Cd(){Nt.el&&(Nt.el.pause(),URL.revokeObjectURL(Nt.el.src)),Nt.el=null,Nt.gain=null,Nt.id=null,Nt.name=""}async function Id(i){if(Nt.id===i&&Nt.el)return;Cd();let e=await Kn("readonly",t=>t.get("mu:"+i)).catch(()=>null);!e?.blob||Ue!==i||(Nt.el=Object.assign(new Audio(URL.createObjectURL(e.blob)),{loop:!0,preload:"auto"}),Nt.id=i,Nt.name=e.name||"",Vg())}function Vg(){let i=Nt;if(!(!i.el||!Me.ctx))try{if(!i.gain){let e=Me.ctx;i.gain=e.createGain(),i.gain.gain.value=0,e.createMediaElementSource(i.el).connect(i.gain).connect(e.destination)}i.el.paused&&i.el.play().catch(()=>{})}catch{}}var XS=Me.unlock.bind(Me);Me.unlock=()=>{XS(),Vg()};setInterval(()=>{if(!Nt.gain||!Me.ctx)return;let i=Hg()*(te.talkTarget?.4:1);Nt.gain.gain.setTargetAtTime(i,Me.ctx.currentTime,.35)},150);function Pd(){L("#munote").textContent=`Plays quietly while ${St.name} is on screen. Stays on this phone.`,L("#muvol").value=Hg(),L("#muoff").hidden=Nt.id!==Ue;let i=L("#muname"),e=Nt.id===Ue?(Nt.name||"").replace(/\.[a-z0-9]{2,4}$/i,"").replace(/^[0-9a-f]{6,}-/i,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim():"";if(i.hidden=!e,!e)return;let t=i.querySelector(".mqi");i.classList.remove("run"),t.innerHTML=`<span>${Fe(e)}</span>`,requestAnimationFrame(()=>{t.scrollWidth>i.clientWidth-4&&(t.innerHTML=`<span>${Fe(e)}</span><span>${Fe(e)}</span>`,i.classList.add("run"),i.style.setProperty("--mqd",Math.max(8,t.scrollWidth/2/22)+"s"))})}L("#mufile").addEventListener("change",async i=>{let e=i.target.files[0];e&&(await Kn("readwrite",t=>t.put({name:e.name,blob:e},"mu:"+Ue)).catch(()=>{}),Nt.id=null,await Id(Ue),Me.unlock(),Pd(),gt(`Music set for ${St.name}.`))});L("#muoff").addEventListener("click",async()=>{await Kn("readwrite",i=>i.delete("mu:"+Ue)).catch(()=>{}),Cd(),Pd()});L("#muvol").addEventListener("input",i=>Ge.set("muvol",+i.target.value));var pg={anthropic:{name:"Claude",url:"https://platform.claude.com/settings/keys",steps:["Open the Claude Console and <b>sign in</b> (or create an account).","Add a few dollars of credit under <b>Billing</b>.","Tap <b>Create key</b>, give it any name, and <b>copy</b> it. It starts with sk-ant-."],cost:"Pay as you go. Casual chatting costs cents per day."},openai:{name:"OpenAI",url:"https://platform.openai.com/api-keys",steps:["Open the OpenAI platform and <b>sign in</b>.","Add credit under <b>Billing</b>.","Tap <b>Create new secret key</b> and <b>copy</b> it. It starts with sk-."],cost:"Pay as you go. Using OpenRouter or Groq instead? Get the key on their site and set the server address."},gemini:{name:"Google Gemini",url:"https://aistudio.google.com/app/apikey",steps:["Open Google AI Studio and <b>sign in</b> with Google.","Tap <b>Create API key</b>.","<b>Copy</b> the key."],cost:"Has a free tier, the easiest way to start."},eleven:{name:"ElevenLabs",url:"https://elevenlabs.io/app/settings/api-keys",steps:["Open ElevenLabs and <b>sign in</b> (or sign up).","Tap <b>Create key</b>. Allow <b>Text to Speech</b> and <b>Voices</b>.","<b>Copy</b> the key."],cost:"Free plan available. Paid plans give more speaking time."},deepgram:{name:"Deepgram",url:"https://console.deepgram.com/",steps:["Open the Deepgram Console and <b>sign in</b> (or sign up).","Go to <b>API Keys</b> and tap <b>Create a New API Key</b>.","<b>Copy</b> the key (it is only shown once)."],cost:"New accounts get free credit. After that, pay as you go."},openaivoice:{name:"OpenAI voice",url:"https://platform.openai.com/api-keys",steps:["Open the OpenAI platform and <b>sign in</b>.","Add credit under <b>Billing</b>.","Tap <b>Create new secret key</b> and <b>copy</b> it."],cost:"Pay as you go, a few cents per minute of speech."}},Uo=null;Jn(".khelp").forEach(i=>i.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation();let t=i.dataset.k;t==="brain"&&(t=L("#provider").value==="demo"?"gemini":L("#provider").value);let n=pg[t]||pg.anthropic;L("#khtitle").textContent=`Get your ${n.name} key`,L("#khsteps").innerHTML=n.steps.map(s=>`<li><span>${s}</span></li>`).join(""),L("#khcost").textContent=n.cost,L("#khgo").href=n.url,L("#khgo").textContent=`Open ${n.name} \u2197`,Uo=Un==="voice"?"voice":null,qt("keyhelp")}));var Ll=()=>{for(let i of["key","ekey","okey","dkey"]){let e=L("#"+i);e?.closest("label")?.classList.toggle("haskey",!!e.value.trim())}};for(let i of["key","ekey","okey","dkey"])L("#"+i)?.addEventListener("input",Ll);var YS=[{id:"device",name:"Device voice",note:"Free, works offline",icon:'<path d="M7 4h10v16H7z"/><path d="M11 17h2"/>'},{id:"eleven",name:"ElevenLabs",note:"Most natural, supports cloned voices \xB7 your key",icon:'<path d="M9 5v14M15 5v14"/>'},{id:"openai",name:"OpenAI",note:"Expressive voices \xB7 your key",icon:'<circle cx="12" cy="12" r="7"/>'},{id:"deepgram",name:"Deepgram",note:"Fast, natural Aura-2 voices \xB7 your key",icon:'<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>'}],qS=[["aura-2-thalia-en","Thalia","Clear, confident, energetic"],["aura-2-luna-en","Luna","Young, playful, friendly"],["aura-2-helena-en","Helena","Caring, warm, natural"],["aura-2-andromeda-en","Andromeda","Casual, expressive"],["aura-2-aurora-en","Aurora","Cheerful, bright"],["aura-2-asteria-en","Asteria","Clear, knowledgeable"]];function zg(){let i=L("#dvoice").value;L("#dvoices").innerHTML=qS.map(([e,t,n])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===i}"><span><b>${t}</b><span>${n}</span></span></button>`).join("")}L("#dvoices").addEventListener("click",i=>{let e=i.target.closest("[data-v]");e&&(L("#dvoice").value=e.dataset.v,zg(),Me.unlock(),Object.assign(Me.cfg,Bl()),Me.stop(),mn("[happy] Hi! Do you like this voice?"))});var Ri=Me.cfg.engine,No=[["cgSgspJ2msm6clMCkdW9","Jessica","Young, playful, expressive"],["Xb7hH8MSUJpSbSDYk0k2","Alice","Clear, confident, British"],["EXAVITQu4vr4xnSDxMaL","Sarah","Soft, warm, young"],["FGY2WhTYpPnrIDTdsKH5","Laura","Upbeat, quirky"],["pFZP5JQG7iQjIQuC4Bku","Lily","Velvety, gentle"],["XB0fDUnXU5powFXDhCwa","Charlotte","Sultry, smooth"]];function Gg(){let i=L("#evoice").value;L("#evoices").innerHTML=No.map(([e,t,n])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===i}"><span><b>${t}</b><span>${n}</span></span></button>`).join("")}L("#evoices").addEventListener("click",i=>{let e=i.target.closest("[data-v]");e&&(L("#evoice").value=e.dataset.v,Gg(),Me.unlock(),Object.assign(Me.cfg,Bl()),Me.stop(),mn("[happy] Hi! Do you like this voice?"))});function Wg(){Ri=Me.cfg.engine,L("#engines").innerHTML=YS.map(e=>`<button type="button" class="vopt" data-e="${e.id}" aria-pressed="${e.id===Ri}"><span class="dot"><svg class="ic" viewBox="0 0 24 24" style="width:20px;height:20px">${e.icon}</svg></span><span><b>${e.name}</b><span>${e.note}</span></span></button>`).join("");let i=Me.voices();L("#voicesel").innerHTML='<option value="">Automatic</option>'+i.map(e=>`<option value="${Fe(e.voiceURI)}">${Fe(e.name)} \xB7 ${Fe(e.lang)}</option>`).join(""),L("#voicesel").value=Me.cfg.voiceURI||"",L("#rate").value=Me.cfg.rate,L("#pitch").value=Me.cfg.pitch,L("#okey").value=Me.cfg.openaiKey,L("#ovoice").value=Me.cfg.openaiVoice,L("#ekey").value=Me.cfg.elevenKey,L("#evoice").value=Me.cfg.elevenVoice||"cgSgspJ2msm6clMCkdW9",Gg(),L("#dkey").value=Me.cfg.deepgramKey||"",L("#dvoice").value=Me.cfg.deepgramVoice||"aura-2-thalia-en",zg(),Ll(),Xg()}function Xg(){L("#v-device").hidden=Ri!=="device",L("#v-eleven").hidden=Ri!=="eleven",L("#v-openai").hidden=Ri!=="openai",L("#v-deepgram").hidden=Ri!=="deepgram",Jn("#engines .vopt").forEach(i=>i.setAttribute("aria-pressed",i.dataset.e===Ri))}L("#engines").addEventListener("click",i=>{let e=i.target.closest(".vopt");e&&(Ri=e.dataset.e,Xg())});var Bl=()=>({engine:Ri,voiceURI:L("#voicesel").value,rate:+L("#rate").value,pitch:+L("#pitch").value,openaiKey:L("#okey").value.trim(),openaiVoice:L("#ovoice").value,elevenKey:L("#ekey").value.trim(),elevenVoice:L("#evoice").value.trim(),deepgramKey:L("#dkey").value.trim(),deepgramVoice:L("#dvoice").value.trim()||"aura-2-thalia-en"});L("#vtest").addEventListener("click",()=>{Me.unlock(),Object.assign(Me.cfg,Bl()),Me.stop(),mn("[happy] Hi! This is how I sound.")});L("#vsave").addEventListener("click",()=>{Object.assign(Me.cfg,Bl()),Ge.set("voice",Me.cfg);let i=Ge.get("charvoice",{});i[Ue]=Me.cfg.elevenVoice,Ge.set("charvoice",i),qt(ss||"home"),gt("Voice saved.")});window.speechSynthesis&&(speechSynthesis.onvoiceschanged=()=>L("#sh-voice").classList.contains("open")&&Wg());Me.onError=i=>gt("Voice service failed ("+(i instanceof TypeError?"no connection":i.message)+"). Using device voice.",6e3);var Yg={black:["radial-gradient(#2c2c31,#050506)","Void"],construct:["#fff","Construct"],void:["repeating-linear-gradient(90deg,#f3f4f6 0 10px,#d7d9dd 10px 11px)","Grid"],concrete:["linear-gradient(#d9dbdf,#a9acb2)","Concrete"]},Ld=Object.assign(document.createElement("div"),{className:"bgw",innerHTML:'<i class="bga"></i><i class="bgb"></i>'});L("#scene").prepend(Ld);var jS=Ld.querySelector(".bgb");(function i(){if(requestAnimationFrame(i),Ie.scene!=="custom"||!te.view||te.bd)return;let e=te.view,t=Math.max(0,Math.min(1,(e.zoom-1)/(e.maxZoom-1))),n=te.orbitView||{yaw:0,pitch:0},s=-Math.sin(n.yaw)*innerWidth*.22,r=n.pitch*innerHeight*.18,o=1+Math.min(.2,Math.abs(Math.sin(n.yaw))*.24+Math.abs(n.pitch)*.3),a=Math.pow(Math.max(1,e.zoom),.2)*o,l=e.lookY*120*(1+t)+r;Ld.style.transform=`translate3d(${s.toFixed(2)}px,${l.toFixed(2)}px,0) scale(${a.toFixed(4)})`,jS.style.opacity=(Math.min(1,t*2.2)*.9).toFixed(3)})();var En=null;function qg(){L("#scenes").innerHTML=Object.entries(Yg).map(([i,e])=>`<button type="button" class="sc" data-s="${i}" style="background:${e[0]}" aria-label="${e[1]} scene" title="${e[1]}"></button>`).join("")+(En?`<button type="button" class="sc" data-s="custom" style="background:center/cover no-repeat url(${En})" aria-label="Your picture"></button>`:"")+'<label class="sc add" aria-label="Use your own picture"><input type="file" accept="image/*" id="bgfile" hidden><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></label>',Jn(".sc").forEach(i=>i.setAttribute("aria-pressed",i.dataset.s===Ie.scene))}L("#scenes").addEventListener("click",i=>{let e=i.target.closest(".sc[data-s]");e&&(Ie.scene=e.dataset.s,ko(),Ge.set("prefs5",Ie))});L("#scenes").addEventListener("change",async i=>{if(i.target.id!=="bgfile")return;let e=i.target.files[0];e&&(await Kn("readwrite",t=>t.put({name:e.name,blob:e},"bg:custom")).catch(()=>{}),En&&URL.revokeObjectURL(En),En=URL.createObjectURL(e),Ie.customPic=await jg(En),Ie.customTone=Ie.customPic.tone,Ie.scene="custom",Ge.set("prefs5",Ie),ko())});function jg(i){return new Promise(e=>{let t=new Image;t.onload=()=>{let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=innerHeight/innerWidth,a=t.naturalWidth,l=t.naturalHeight,c=a,h=a*o;h>l&&(h=l,c=l/o),r.drawImage(t,(a-c)/2,(l-h)/2,c,h,0,0,48,48);let u=r.getImageData(0,0,48,48).data,d=[],p=0,g=0,y=0,f=0,m=0;for(let X=0;X<48;X++)for(let B=0;B<48;B++){let j=(X*48+B)*4,V=(.2126*u[j]+.7152*u[j+1]+.0722*u[j+2])/255;d.push([V,u[j],u[j+1],u[j+2]]),p+=u[j],g+=u[j+1],y+=u[j+2];let ee=X/48,ne=B/48;if(ee<.14||ee>.82){let me=Math.hypot((ne-.5)/1.2,(ee-.42)/.85),Be=1-.55*Math.min(1,Math.max(0,(me-.52)/.48)),qe=ee<.22?1-.18*(1-ee/.22):ee>.7?1-.35*((ee-.7)/.3):1;f+=V*Be*qe,m++}}let x=(X,B,j,V)=>{let ee=0,ne=0,me=0,Be=0,qe=0;for(let q=j*48|0;q<V*48;q++)for(let ie=X*48|0;ie<B*48;ie++){let ye=(q*48+ie)*4;ee+=u[ye],ne+=u[ye+1],me+=u[ye+2],Be+=(.2126*u[ye]+.7152*u[ye+1]+.0722*u[ye+2])/255,qe++}return{c:[ee/qe,ne/qe,me/qe],L:Be/qe}},v=x(0,.4,0,1),_=x(.6,1,0,1),A=x(0,1,0,.35),T=x(0,1,.7,1),R=null,I=0;for(let X=0;X<48;X++)for(let B=0;B<48;B++){let j=(X*48+B)*4,V=u[j],ee=u[j+1],ne=u[j+2],me=Math.max(V,ee,ne),Be=Math.min(V,ee,ne),qe=me?(me-Be)/me:0,q=qe*qe*(me/255);qe>.45&&me>150&&q>I&&(I=q,R={c:[V,ee,ne],x:B/48*2-1})}let w=d.length;d.sort((X,B)=>B[0]-X[0]);let M=d.slice(0,Math.max(1,w/10|0)),P=[1,2,3].map(X=>M.reduce((B,j)=>B+j[X],0)/M.length),k=X=>"#"+X.map(B=>Math.round(B).toString(16).padStart(2,"0")).join(""),F=d.reduce((X,B)=>X+B[0],0)/w,W=f/m;e({v:4,tone:W>.58?"light":"dark",uiLum:W,avg:k([p/w,g/w,y/w]),hi:k(P),lum:F,side:Math.max(-1,Math.min(1,(_.L-v.L)/Math.max(.05,(_.L+v.L)/2))),sky:k(A.c),ground:k(T.c),skyL:A.L,neon:R&&I>.12?{c:k(R.c),x:+R.x.toFixed(2),s:+Math.min(1,I).toFixed(2)}:null})},t.onerror=()=>e({v:3,tone:"dark",avg:"#808080",hi:"#ffffff",lum:.4}),t.src=i})}(async()=>{let i=await Kn("readonly",e=>e.get("bg:custom")).catch(()=>null);i?.blob&&(En=URL.createObjectURL(i.blob),(!Ie.customPic||Ie.customPic.v!==4)&&(Ie.customPic=await jg(En),Ie.customTone=Ie.customPic.tone,Ge.set("prefs5",Ie)),Ie.scene==="custom"?ko():qg())})();function ko(){!Yg[Ie.scene]&&!(Ie.scene==="custom"&&En)&&(Ie.scene=Ie.scene==="custom"?Ie.scene:"black");let i=Ie.scene==="custom",e=L("#scene");e.dataset.s=Ie.scene,e.style.background="",i&&En?e.style.setProperty("--bgimg",`url(${En})`):e.style.removeProperty("--bgimg");let t=i?(Ie.customTone||"dark")==="dark":Ie.scene==="black";document.documentElement.dataset.tone=t?"dark":"light",qg(),te.setLightMood(Ie.scene,i?Ie.customPic:null);let n=i&&!!En;document.body.classList.toggle("bd3d",n),te.setBackdrop(n?En:null)}L("#provider").innerHTML=Object.entries(Mo).map(([i,e])=>`<option value="${i}">${Fe(e.label)}</option>`).join("");L("#provider").addEventListener("change",Zg);function Zg(){let i=L("#provider").value,e=Mo[i];Jn(".needs-key").forEach(t=>t.hidden=i==="demo"),L("#model").placeholder=e.model||"",L("#base").placeholder=e.base||""}function ZS(){L("#pname").value=St.name,L("#ppersona").value=St.persona,L("#pstyle").value=St.style,L("#pback").value=St.backstory||"",L("#provider").value=Ct.provider,L("#key").value=Ct.key,L("#base").value=Ct.base,L("#model").value=Ct.model,Zg(),ko(),Ig(),L("#capt").checked=Ie.captions,Pg(),L("#locchk").checked=!!Ie.locate,Pd()}L("#save").addEventListener("click",()=>{let i=wd(Ue);Object.assign(i,{name:L("#pname").value.trim()||Pt(Ue).name,persona:L("#ppersona").value.trim(),style:L("#pstyle").value.trim(),backstory:L("#pback").value.trim()}),Ge.set("charprof_"+Ue,i),Ul(),Object.assign(Ct,{provider:L("#provider").value,key:L("#key").value.trim(),base:L("#base").value.trim(),model:L("#model").value.trim()}),Ge.set("brain",Ct),L("#cname").textContent=St.name,Lt=[],qt("home"),gt("Saved.")});L("#check").addEventListener("click",async()=>{Me.unlock();let i=L("#checkout");i.textContent="Checking\u2026";let e=[],t={provider:L("#provider").value,key:L("#key").value.trim(),base:L("#base").value.trim(),model:L("#model").value.trim()};if(t.provider==="demo")e.push('AI brain: set to Demo. Choose "Anthropic Claude" above.');else if(!t.key)e.push("AI brain: no key entered.");else try{await vl(t,St,[{role:"user",content:"Say hi in 3 words."}]),e.push("AI brain: working \u2713")}catch(s){e.push("AI brain: "+(s instanceof TypeError?"could not connect":s.message))}let n=Me.cfg;if(n.engine!=="eleven")e.push('Voice: set to "'+n.engine+'". Open Voice settings, pick ElevenLabs, Save.');else if(!n.elevenKey)e.push("Voice: no ElevenLabs key saved.");else try{await Me.speakCloud("Hi! My voice works."),e.push("Voice: ElevenLabs working \u2713")}catch(s){e.push("Voice: "+(s instanceof TypeError?"could not connect":s.message))}i.textContent=e.join(`
`)});setInterval(()=>{let e=te.activityLabel||(gg[yd]||yd)+(te.tired?" \xB7 tired":"");L("#mood").textContent!==e&&(L("#mood").textContent=e)},300);L("#msg").addEventListener("input",()=>te.activity());async function Kg(){try{let i=(await(await fetch("version.txt?t="+Date.now(),{cache:"no-store"})).text()).trim();i&&/^\d+$/.test(gd)&&i!==gd&&!Jt&&!Yt&&!ht.on&&Un==="home"&&location.replace(location.pathname+"?v="+i)}catch{}}setInterval(Kg,6e4);document.addEventListener("visibilitychange",()=>{document.hidden||Kg()});L("#cname").textContent=St.name;Oo();ko();On("neutral");te.start();window.__av=te;window.__presence=It;window.__voice=Me;window.__lvup=i=>vg(i);window.__music=Nt;(async()=>{await LS(),!(Ue!=="shibu"&&await Dr(Ue,{quiet:!0}))&&(Ue="shibu",await Dr("shibu",{quiet:!0}))})().then(async()=>{if(L("#loading").classList.add("done"),await new Promise(i=>setTimeout(i,600)),!bg()&&(fe.rel.lastSeen=Date.now(),fe.persist(),!await Og())){if(!fe.rel.msgs){te.setEmotion("happy",.8),On("happy"),dn(Fe(id((Pt(Ue).hello||[""])[0]).map(i=>i.text).join(" "))),setTimeout(()=>{dn(""),te.setEmotion("neutral"),On("neutral")},4500);return}Fl()}});})();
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
