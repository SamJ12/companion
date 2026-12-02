(()=>{var ni="170";var py=0,Qd=1,my=2;var _p=1,$h=2,yi=3,ei=0,Bt=1,Qt=2,Wi=0,sr=1,ef=2,tf=3,nf=4,gy=5,ms=100,yy=101,vy=102,_y=103,xy=104,My=200,wy=201,by=202,Ey=203,Uc=204,Oc=205,Sy=206,Ty=207,Ay=208,Ry=209,Cy=210,Iy=211,Py=212,Ly=213,Dy=214,Fc=0,Bc=1,Hc=2,lr=3,Vc=4,zc=5,Gc=6,Wc=7,xp=0,ky=1,Ny=2,Xi=0,Uy=1,Oy=2,Fy=3,By=4,Hy=5,Vy=6,Zh=7,sf="attached",zy="detached",Mp=300,cr=301,hr=302,Xc=303,Yc=304,ol=306,vs=1e3,_i=1001,_s=1002,en=1003,Kh=1004;var er=1005;var fn=1006,eo=1007;var Tn=1008;var wi=1009,wp=1010,bp=1011,so=1012,Jh=1013,xs=1014,zn=1015,yo=1016,Qh=1017,eu=1018,ur=1020,Ep=35902,Sp=1021,Tp=1022,An=1023,Ap=1024,Rp=1025,rr=1026,dr=1027,tu=1028,nu=1029,Cp=1030,iu=1031;var su=1033,Sa=33776,Ta=33777,Aa=33778,Ra=33779,qc=35840,jc=35841,$c=35842,Zc=35843,Kc=36196,Jc=37492,Qc=37496,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,lh=37816,ch=37817,hh=37818,uh=37819,dh=37820,fh=37821,Ca=36492,ph=36494,mh=36495,Ip=36283,gh=36284,yh=36285,vh=36286,ru=2200,ou=2201,Gy=2202,fr=2300,pr=2301,sc=2302,tr=2400,nr=2401,Ia=2402,au=2500,Wy=2501,Pp=0,al=1,vo=2,Xy=3200,Yy=3201;var ll=0,qy=1,zi="",kt="srgb",sn="srgb-linear",cl="linear",_t="srgb";var Bs=7680;var rf=519,jy=512,$y=513,Zy=514,Lp=515,Ky=516,Jy=517,Qy=518,e0=519,_h=35044,Dp=35048;var of="300 es",xi=2e3,Pa=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,to=Math.PI/180,mr=180/Math.PI;function Gn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Jt(n,e,t){return Math.max(e,Math.min(t,n))}function lu(n,e){return(n%e+e)%e}function t0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function n0(n,e,t){return n!==e?(t-n)/(e-n):0}function no(n,e,t){return(1-t)*n+t*e}function i0(n,e,t,i){return no(n,e,1-Math.exp(-t*i))}function s0(n,e=1){return e-Math.abs(lu(n,e*2)-e)}function r0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function o0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function a0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function l0(n,e){return n+Math.random()*(e-n)}function c0(n){return n*(.5-Math.random())}function h0(n){n!==void 0&&(af=n);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u0(n){return n*to}function d0(n){return n*mr}function f0(n){return(n&n-1)===0&&n!==0}function p0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function m0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function g0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qe={DEG2RAD:to,RAD2DEG:mr,generateUUID:Gn,clamp:Jt,euclideanModulo:lu,mapLinear:t0,inverseLerp:n0,lerp:no,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:d0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:m0,setQuaternionFromProperEuler:g0,normalize:yt,denormalize:Vn},We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],p=s[3],m=s[6],M=s[1],w=s[4],v=s[7],R=s[2],S=s[5],A=s[8];return r[0]=o*y+a*M+l*R,r[3]=o*p+a*w+l*S,r[6]=o*m+a*v+l*A,r[1]=c*y+h*M+u*R,r[4]=c*p+h*w+u*S,r[7]=c*m+h*v+u*A,r[2]=d*y+f*M+g*R,r[5]=d*p+f*w+g*S,r[8]=d*m+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Ne;function kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){let n=ro("canvas");return n.style.display="block",n}var lf={};function Jr(n){n in lf||(lf[n]=!0,console.warn(n))}function v0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function _0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function x0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=or(n.r),n.g=or(n.g),n.b=or(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zi?cl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cf=[.64,.33,.3,.6,.15,.06],hf=[.2126,.7152,.0722],uf=[.3127,.329],df=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[sn]:{primaries:cf,whitePoint:uf,transfer:cl,toXYZ:df,fromXYZ:ff,luminanceCoefficients:hf,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:cf,whitePoint:uf,transfer:_t,toXYZ:df,fromXYZ:ff,luminanceCoefficients:hf,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});var Hs,xh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=ro("canvas")),Hs.width=e.width,Hs.height=e.height;let i=Hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M0=0,La=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,Xt=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=fn,o=Tn,a=An,l=wi,c=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Gn(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Mp;Xt.DEFAULT_ANISOTROPY=1;var at=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(f+1)/2,R=(m+1)/2,S=(h+d)/4,A=(u+y)/4,L=(g+p)/4;return w>v&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=A/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=L/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=L/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mh=class extends bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Xt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new La(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Mh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wh=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ae=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*y,M=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let R=Math.sqrt(w),S=Math.atan2(R,m*M);p=Math.sin(p*S)/R,a=Math.sin(a*S)/R}let v=a*M;if(l=l*p+d*v,c=c*p+f*v,h=h*p+g*v,u=u*p+y*v,p===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new T,pf=new ae,ln=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Qo.subVectors(this.max,Wr),Vs.subVectors(e.a,Wr),zs.subVectors(e.b,Wr),Gs.subVectors(e.c,Wr),Ui.subVectors(zs,Vs),Oi.subVectors(Gs,zs),ls.subVectors(Vs,Gs);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-ls.z,ls.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,ls.z,0,-ls.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-ls.y,ls.x,0];return!lc(t,Vs,zs,Gs,Qo)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,Vs,zs,Gs,Qo))?!1:(ea.crossVectors(Ui,Oi),t=[ea.x,ea.y,ea.z],lc(t,Vs,zs,Gs,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ui=[new T,new T,new T,new T,new T,new T,new T,new T],Fn=new T,Jo=new ln,Vs=new T,zs=new T,Gs=new T,Ui=new T,Oi=new T,ls=new T,Wr=new T,Qo=new T,ea=new T,cs=new T;function lc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var b0=new ln,Xr=new T,cc=new T,_n=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Xr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(cc)),this.expandByPoint(Xr.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new T,hc=new T,ta=new T,Fi=new T,uc=new T,na=new T,dc=new T,Ms=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hc.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=Fi.dot(this.direction),l=-Fi.dot(ta),c=Fi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(ta,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){uc.subVectors(t,e),na.subVectors(i,e),dc.crossVectors(uc,na);let o=this.direction.dot(dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let l=a*this.direction.dot(na.crossVectors(Fi,na));if(l<0)return null;let c=a*this.direction.dot(uc.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,y,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,S0)}lookAt(e,t,i){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Bi.crossVectors(i,yn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Bi.crossVectors(i,yn)),Bi.normalize(),ia.crossVectors(yn,Bi),s[0]=Bi.x,s[4]=ia.x,s[8]=yn.x,s[1]=Bi.y,s[5]=ia.y,s[9]=yn.y,s[2]=Bi.z,s[6]=ia.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],p=i[10],m=i[14],M=i[3],w=i[7],v=i[11],R=i[15],S=s[0],A=s[4],L=s[8],x=s[12],_=s[1],P=s[5],F=s[9],O=s[13],W=s[2],Y=s[6],H=s[10],$=s[14],G=s[3],ee=s[7],ne=s[11],ge=s[15];return r[0]=o*S+a*_+l*W+c*G,r[4]=o*A+a*P+l*Y+c*ee,r[8]=o*L+a*F+l*H+c*ne,r[12]=o*x+a*O+l*$+c*ge,r[1]=h*S+u*_+d*W+f*G,r[5]=h*A+u*P+d*Y+f*ee,r[9]=h*L+u*F+d*H+f*ne,r[13]=h*x+u*O+d*$+f*ge,r[2]=g*S+y*_+p*W+m*G,r[6]=g*A+y*P+p*Y+m*ee,r[10]=g*L+y*F+p*H+m*ne,r[14]=g*x+y*O+p*$+m*ge,r[3]=M*S+w*_+v*W+R*G,r[7]=M*A+w*P+v*Y+R*ee,r[11]=M*L+w*F+v*H+R*ne,r[15]=M*x+w*O+v*$+R*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=u*p*c-y*d*c+y*l*f-a*p*f-u*l*m+a*d*m,w=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,v=h*y*c-g*u*c+g*a*f-o*y*f-h*a*m+o*u*m,R=g*u*l-h*y*l-g*a*d+o*y*d+h*a*p-o*u*p,S=t*M+i*w+s*v+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=M*A,e[1]=(y*d*r-u*p*r-y*s*f+i*p*f+u*s*m-i*d*m)*A,e[2]=(a*p*r-y*l*r+y*s*c-i*p*c-a*s*m+i*l*m)*A,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*A,e[4]=w*A,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*A,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=v*A,e[9]=(g*u*r-h*y*r-g*i*f+t*y*f+h*i*m-t*u*m)*A,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*A,e[12]=R*A,e[13]=(h*y*s-g*u*s+g*i*d-t*y*d-h*i*p+t*u*p)*A,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,p=o*u,m=a*u,M=l*c,w=l*h,v=l*u,R=i.x,S=i.y,A=i.z;return s[0]=(1-(y+m))*R,s[1]=(f+v)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(g+w)*A,s[9]=(p-M)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let c=1/r,h=1/o,u=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=xi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===xi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=xi){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,g,y;if(a===xi)g=(o+r)*u,y=-2*u;else if(a===Pa)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ws=new T,Bn=new be,E0=new T(0,0,0),S0=new T(1,1,1),Bi=new T,ia=new T,yn=new T,mf=new be,gf=new ae,$t=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,yf=new T,Xs=new ae,fi=new be,sa=new T,Yr=new T,A0=new T,R0=new ae,vf=new T(1,0,0),_f=new T(0,1,0),xf=new T(0,0,1),Mf={type:"added"},C0={type:"removed"},Ys={type:"childadded",child:null},fc={type:"childremoved",child:null},ht=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new $t,i=new ae,s=new T(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Ne}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sa.copy(e):sa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Yr,sa,this.up):fi.lookAt(sa,Yr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(fi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ht.DEFAULT_UP=new T(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new T,pi=new T,pc=new T,mi=new T,qs=new T,js=new T,wf=new T,mc=new T,gc=new T,yc=new T,vc=new at,_c=new at,xc=new at,gs=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),pi.subVectors(i,t),pc.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(pi),l=Hn.dot(pc),c=pi.dot(pi),h=pi.dot(pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return vc.setScalar(0),_c.setScalar(0),xc.setScalar(0),vc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),pi.subVectors(e,t),Hn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,i),js.subVectors(r,i),mc.subVectors(e,i);let l=qs.dot(mc),c=js.dot(mc);if(l<=0&&c<=0)return t.copy(i);gc.subVectors(e,s);let h=qs.dot(gc),u=js.dot(gc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(qs,o);yc.subVectors(e,r);let f=qs.dot(yc),g=js.dot(yc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(js,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return wf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(wf,a);let m=1/(p+y+d);return o=y*m,a=d*m,t.copy(i).addScaledVector(qs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=lu(e,1),t=Jt(t,0,1),i=Jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mc(o,r,e+1/3),this.g=Mc(o,r,e),this.b=Mc(o,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=Np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ot.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Jt(Kt.r*255,0,255))*65536+Math.round(Jt(Kt.g*255,0,255))*256+Math.round(Jt(Kt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=kt){ot.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(ra);let i=no(Hi.h,ra.h,t),s=no(Hi.s,ra.s,t),r=no(Hi.l,ra.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new ce;ce.NAMES=Np;var I0=0,tn=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Gn(),this.name="",this.blending=sr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==Oc&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends tn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new T,oa=new We,De=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_h,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_h&&(e.usage=this.usage),e}};var ka=class extends De{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends De{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var jt=class extends De{constructor(e,t,i){super(new Float32Array(e),t,i)}},P0=0,Sn=new be,wc=new ht,$s=new T,vn=new ln,qr=new ln,Wt=new T,et=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?Na:ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(vn.min,qr.min),vn.expandByPoint(Wt),Wt.addVectors(vn.max,qr.max),vn.expandByPoint(Wt)):(vn.expandByPoint(qr.min),vn.expandByPoint(qr.max))}vn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),Wt.add($s)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new T,l[L]=new T;let c=new T,h=new T,u=new T,d=new We,f=new We,g=new We,y=new T,p=new T;function m(L,x,_){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(y),a[x].add(y),a[_].add(y),l[L].add(p),l[x].add(p),l[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,x=M.length;L<x;++L){let _=M[L],P=_.start,F=_.count;for(let O=P,W=P+F;O<W;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let w=new T,v=new T,R=new T,S=new T;function A(L){R.fromBufferAttribute(s,L),S.copy(R);let x=a[L];w.copy(x),w.sub(R.multiplyScalar(R.dot(x))).normalize(),v.crossVectors(S,x);let P=v.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,P)}for(let L=0,x=M.length;L<x;++L){let _=M[L],P=_.start,F=_.count;for(let O=P,W=P+F;O<W;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new be,hs=new Ms,aa=new _n,Ef=new T,la=new T,ca=new T,ha=new T,bc=new T,ua=new T,Sf=new T,da=new T,Mt=class extends ht{constructor(e=new et,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,e),o?ua.addScaledVector(bc,h):ua.addScaledVector(bc.sub(t),h))}t.add(ua)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(aa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(aa,Ef)===null||hs.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(bf.copy(r).invert(),hs.copy(e.ray).applyMatrix4(bf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,R=w;v<R;v+=3){let S=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);s=fa(this,m,e,i,c,h,u,S,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=a.getX(p),w=a.getX(p+1),v=a.getX(p+2);s=fa(this,o,e,i,c,h,u,M,w,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,R=w;v<R;v+=3){let S=v,A=v+1,L=v+2;s=fa(this,m,e,i,c,h,u,S,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=p,w=p+1,v=p+2;s=fa(this,o,e,i,c,h,u,M,w,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function L0(n,e,t,i,s,r,o,a){let l;if(e.side===Bt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ei,a),l===null)return null;da.copy(a),da.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:n}}function fa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,la),n.getVertexPosition(l,ca),n.getVertexPosition(c,ha);let h=L0(n,e,t,i,la,ca,ha,Sf);if(h){let u=new T;gs.getBarycoord(Sf,la,ca,ha,u),s&&(h.uv=gs.getInterpolatedAttribute(s,a,l,c,u,new We)),r&&(h.uv1=gs.getInterpolatedAttribute(r,a,l,c,u,new We)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};gs.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}var ws=class n extends et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(y,p,m,M,w,v,R,S,A,L,x){let _=v/A,P=R/L,F=v/2,O=R/2,W=S/2,Y=A+1,H=L+1,$=0,G=0,ee=new T;for(let ne=0;ne<H;ne++){let ge=ne*P-O;for(let He=0;He<Y;He++){let je=He*_-F;ee[y]=je*M,ee[p]=ge*w,ee[m]=W,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[p]=0,ee[m]=S>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(He/A),u.push(1-ne/L),$+=1}}for(let ne=0;ne<L;ne++)for(let ge=0;ge<A;ge++){let He=d+ge+Y*ne,je=d+ge+Y*(ne+1),q=d+(ge+1)+Y*(ne+1),te=d+(ge+1)+Y*ne;l.push(He,je,te),l.push(je,q,te),G+=6}a.addGroup(f,G,x),f+=G,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function D0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Up(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var cu={clone:gr,merge:an},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends tn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=D0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new T,Tf=new We,Af=new We,Ft=class extends Ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Ks=1,bh=class extends ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Zs,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Zs,Ks,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Zs,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Zs,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Zs,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Zs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oa=class extends Xt{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:cr,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eh=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:Wi});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Tn&&(t.minFilter=fn),new bh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ec=new T,U0=new T,O0=new Ne,vi=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ec.subVectors(i,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ec),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||O0.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new _n,pa=new T,ao=class{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],p=s[11],m=s[12],M=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,p-f,v-m).normalize(),i[1].setComponents(l+r,d+c,p+f,v+m).normalize(),i[2].setComponents(l+o,d+h,p+g,v+M).normalize(),i[3].setComponents(l-o,d-h,p-g,v-M).normalize(),i[4].setComponents(l-a,d-u,p-y,v-w).normalize(),t===xi)i[5].setComponents(l+a,d+u,p+y,v+w).normalize();else if(t===Pa)i[5].setComponents(a,u,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Op(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function F0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ei=class n extends et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*d-o;for(let w=0;w<c;w++){let v=w*u-r;g.push(v,-M,0),y.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let w=M+c*m,v=M+c*(m+1),R=M+1+c*(m+1),S=M+1+c*m;f.push(w,v,S),f.push(v,R,S)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,cv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hv=`vec3 transformedNormal = objectNormal;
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
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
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
}`,Av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uv=`PhysicalMaterial material;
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
#endif`,Ov=`struct PhysicalMaterial {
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
}`,Fv=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:B0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:z0,alphatest_fragment:G0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:Y0,batching_pars_vertex:q0,batching_vertex:j0,begin_vertex:$0,beginnormal_vertex:Z0,bsdfs:K0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:ev,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:ov,color_vertex:av,common:lv,cube_uv_reflection_fragment:cv,defaultnormal_vertex:hv,displacementmap_pars_vertex:uv,displacementmap_vertex:dv,emissivemap_fragment:fv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:yv,envmap_common_pars_fragment:vv,envmap_pars_fragment:_v,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Pv,envmap_vertex:Mv,fog_vertex:wv,fog_pars_vertex:bv,fog_fragment:Ev,fog_pars_fragment:Sv,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Av,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Cv,lights_pars_begin:Iv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Dv,lights_phong_fragment:kv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Uv,lights_physical_pars_fragment:Ov,lights_fragment_begin:Fv,lights_fragment_maps:Bv,lights_fragment_end:Hv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Wv,map_fragment:Xv,map_pars_fragment:Yv,map_particle_fragment:qv,map_particle_pars_fragment:jv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Kv,morphcolor_vertex:Jv,morphnormal_vertex:Qv,morphtarget_pars_vertex:e_,morphtarget_vertex:t_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:o_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:d_,packing:f_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:y_,roughnessmap_fragment:v_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:M_,shadowmap_vertex:w_,shadowmask_pars_fragment:b_,skinbase_vertex:E_,skinning_pars_vertex:S_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:I_,tonemapping_pars_fragment:P_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:k_,uv_pars_vertex:N_,uv_vertex:U_,worldpos_vertex:O_,background_vert:F_,background_frag:B_,backgroundCube_vert:H_,backgroundCube_frag:V_,cube_vert:z_,cube_frag:G_,depth_vert:W_,depth_frag:X_,distanceRGBA_vert:Y_,distanceRGBA_frag:q_,equirect_vert:j_,equirect_frag:$_,linedashed_vert:Z_,linedashed_frag:K_,meshbasic_vert:J_,meshbasic_frag:Q_,meshlambert_vert:ex,meshlambert_frag:tx,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:yx},oe={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Qn={basic:{uniforms:an([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:an([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:an([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:an([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:an([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:an([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:an([oe.points,oe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:an([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:an([oe.common,oe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:an([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:an([oe.sprite,oe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:an([oe.common,oe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:an([oe.lights,oe.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Qn.physical={uniforms:an([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ma={r:0,b:0,g:0},ds=new $t,vx=new be;function _x(n,e,t,i,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?t:e).get(w)),w}function y(M){let w=!1,v=g(M);v===null?m(a,l):v&&v.isColor&&(m(v,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===ol)?(h===void 0&&(h=new Mt(new ws(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:gr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(w.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(ds)),h.material.toneMapped=ot.getTransfer(v.colorSpace)!==_t,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Mt(new Ei(2,2),new Rn({name:"BackgroundMaterial",uniforms:gr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ot.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,w){M.getRGB(ma,Up(n)),i.buffers.color.setClear(ma.r,ma.g,ma.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),l=w,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:y,addToRenderList:p}}function xx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,P,F,O,W){let Y=!1,H=u(O,F,P);r!==H&&(r=H,c(r.object)),Y=f(_,O,F,W),Y&&g(_,O,F,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(_,P,F,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,P,F){let O=F.wireframe===!0,W=i[_.id];W===void 0&&(W={},i[_.id]=W);let Y=W[P.id];Y===void 0&&(Y={},W[P.id]=Y);let H=Y[O];return H===void 0&&(H=d(l()),Y[O]=H),H}function d(_){let P=[],F=[],O=[];for(let W=0;W<t;W++)P[W]=0,F[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,P,F,O){let W=r.attributes,Y=P.attributes,H=0,$=F.getAttributes();for(let G in $)if($[G].location>=0){let ne=W[G],ge=Y[G];if(ge===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor)),ne===void 0||ne.attribute!==ge||ge&&ne.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(_,P,F,O){let W={},Y=P.attributes,H=0,$=F.getAttributes();for(let G in $)if($[G].location>=0){let ne=Y[G];ne===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor));let ge={};ge.attribute=ne,ne&&ne.data&&(ge.data=ne.data),W[G]=ge,H++}r.attributes=W,r.attributesNum=H,r.index=O}function y(){let _=r.newAttributes;for(let P=0,F=_.length;P<F;P++)_[P]=0}function p(_){m(_,0)}function m(_,P){let F=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;F[_]=1,O[_]===0&&(n.enableVertexAttribArray(_),O[_]=1),W[_]!==P&&(n.vertexAttribDivisor(_,P),W[_]=P)}function M(){let _=r.newAttributes,P=r.enabledAttributes;for(let F=0,O=P.length;F<O;F++)P[F]!==_[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function w(_,P,F,O,W,Y,H){H===!0?n.vertexAttribIPointer(_,P,F,W,Y):n.vertexAttribPointer(_,P,F,O,W,Y)}function v(_,P,F,O){y();let W=O.attributes,Y=F.getAttributes(),H=P.defaultAttributeValues;for(let $ in Y){let G=Y[$];if(G.location>=0){let ee=W[$];if(ee===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let ne=ee.normalized,ge=ee.itemSize,He=e.get(ee);if(He===void 0)continue;let je=He.buffer,q=He.type,te=He.bytesPerElement,ye=q===n.INT||q===n.UNSIGNED_INT||ee.gpuType===Jh;if(ee.isInterleavedBufferAttribute){let ue=ee.data,Oe=ue.stride,Ge=ee.offset;if(ue.isInstancedInterleavedBuffer){for(let Qe=0;Qe<G.locationSize;Qe++)m(G.location+Qe,ue.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Qe=0;Qe<G.locationSize;Qe++)p(G.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Qe=0;Qe<G.locationSize;Qe++)w(G.location+Qe,ge/G.locationSize,q,ne,Oe*te,(Ge+ge/G.locationSize*Qe)*te,ye)}else{if(ee.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue,ee.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<G.locationSize;ue++)p(G.location+ue);n.bindBuffer(n.ARRAY_BUFFER,je);for(let ue=0;ue<G.locationSize;ue++)w(G.location+ue,ge/G.locationSize,q,ne,ge*te,ge/G.locationSize*ue*te,ye)}}else if(H!==void 0){let ne=H[$];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(G.location,ne);break;case 3:n.vertexAttrib3fv(G.location,ne);break;case 4:n.vertexAttrib4fv(G.location,ne);break;default:n.vertexAttrib1fv(G.location,ne)}}}}M()}function R(){L();for(let _ in i){let P=i[_];for(let F in P){let O=P[F];for(let W in O)h(O[W].object),delete O[W];delete P[F]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let P=i[_.id];for(let F in P){let O=P[F];for(let W in O)h(O[W].object),delete O[W];delete P[F]}delete i[_.id]}function A(_){for(let P in i){let F=i[P];if(F[_.id]===void 0)continue;let O=F[_.id];for(let W in O)h(O[W].object),delete O[W];delete F[_.id]}}function L(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function Mx(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==An&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!L)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:R,maxSamples:S}}function bx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new vi,a=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,w=M*4,v=m.clippingState||null;l.value=v,v=h(g,d,w,f);for(let R=0;R!==w;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,v=f;w!==y;++w,v+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Ex(n){let e=new WeakMap;function t(o,a){return a===Xc?o.mapping=cr:a===Yc&&(o.mapping=hr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xc||a===Yc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Eh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var yr=class extends Ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ir=4,Rf=[.125,.215,.35,.446,.526,.582],ys=20,Sc=new yr,Cf=new ce,Tc=null,Ac=0,Rc=0,Cc=!1,ps=(1+Math.sqrt(5))/2,Js=1/ps,If=[new T(-ps,Js,0),new T(ps,Js,0),new T(-Js,0,ps),new T(Js,0,ps),new T(0,ps,-Js),new T(0,ps,Js),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ac,Rc),this._renderer.xr.enabled=Cc,e.scissorTest=!1,ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:yo,format:An,colorSpace:sn,depthBuffer:!1},s=Pf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=Tx(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Sc)}_sceneToCubeUV(e,t,i,s){let a=new Ft(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Cf),h.toneMapping=Xi,h.autoClear=!1;let f=new Ht({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Mt(new ws,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(Cf),y=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let w=this._cubeSize;ga(s,M*w,m>2?w:0,w,w),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===cr||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ga(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Sc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=If[(s-r-1)%If.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ys-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):ys;p>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ys}`);let m=[],M=0;for(let A=0;A<ys;++A){let L=A/y,x=Math.exp(-L*L/2);m.push(x),A===0?M+=x:A<p&&(M+=2*x)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-i;let v=this._sizeLods[s],R=3*v*(s>w-ir?s-w+ir:0),S=4*(this._cubeSize-v);ga(t,R,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Sc)}};function Sx(n){let e=[],t=[],i=[],s=n,r=n-ir+1+Rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ir?l=Rf[o-n+ir-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,p=2,m=1,M=new Float32Array(y*g*f),w=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,L=S>2?0:-1,x=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];M.set(x,y*g*S),w.set(d,p*g*S);let _=[S,S,S,S,S,S];v.set(_,m*g*S)}let R=new et;R.setAttribute("position",new De(M,y)),R.setAttribute("uv",new De(w,p)),R.setAttribute("faceIndex",new De(v,m)),e.push(R),s>ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pf(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ga(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Tx(n,e,t){let i=new Float32Array(ys),s=new T(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Lf(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Df(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function Ax(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xc||l===Yc,h=l===cr||l===hr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vr(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new vr(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Rx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Jr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cx(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let M=f.array;y=f.version;for(let w=0,v=M.length;w<v;w+=3){let R=M[w+0],S=M[w+1],A=M[w+2];d.push(R,S,S,A,A,R)}}else if(g!==void 0){let M=g.array;y=g.version;for(let w=0,v=M.length/3-1;w<v;w+=3){let R=w+0,S=w+1,A=w+2;d.push(R,S,S,A,A,R)}}else return;let p=new(kp(d)?Na:ka)(d,1);p.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ix(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function u(d,f,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,y,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*y[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,e,t){let i=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let x=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let v=a.attributes.position.count*w,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*R*4*u),A=new Da(S,v,R,u);A.type=zn,A.needsUpdate=!0;let L=w*4;for(let _=0;_<u;_++){let P=p[_],F=m[_],O=M[_],W=v*R*4*_;for(let Y=0;Y<P.count;Y++){let H=Y*L;f===!0&&(s.fromBufferAttribute(P,Y),S[W+H+0]=s.x,S[W+H+1]=s.y,S[W+H+2]=s.z,S[W+H+3]=0),g===!0&&(s.fromBufferAttribute(F,Y),S[W+H+4]=s.x,S[W+H+5]=s.y,S[W+H+6]=s.z,S[W+H+7]=0),y===!0&&(s.fromBufferAttribute(O,Y),S[W+H+8]=s.x,S[W+H+9]=s.y,S[W+H+10]=s.z,S[W+H+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new We(v,R)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Dx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fa=class extends Xt{constructor(e,t,i,s,r,o,a,l,c,h=rr){if(h!==rr&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rr&&(i=xs),i===void 0&&h===dr&&(i=ur),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fp=new Xt,kf=new Fa(1,1),Bp=new Da,Hp=new wh,Vp=new Oa,Nf=[],Uf=[],Of=new Float32Array(16),Ff=new Float32Array(9),Bf=new Float32Array(4);function Mr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hl(n,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,i))return;Bf.set(i),n.uniformMatrix2fv(this.addr,!1,Bf),zt(t,i)}}function Bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),zt(t,i)}}function Hx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,i))return;Of.set(i),n.uniformMatrix4fv(this.addr,!1,Of),zt(t,i)}}function Vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function $x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kf.compareFunction=Lp,r=kf):r=Fp,t.setTexture2D(e||r,s)}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hp,s)}function Kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vp,s)}function Jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bp,s)}function Qx(n){switch(n){case 5126:return kx;case 35664:return Nx;case 35665:return Ux;case 35666:return Ox;case 35674:return Fx;case 35675:return Bx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return zx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return Yx;case 36295:return qx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}function eM(n,e){n.uniform1fv(this.addr,e)}function tM(n,e){let t=Mr(e,this.size,2);n.uniform2fv(this.addr,t)}function nM(n,e){let t=Mr(e,this.size,3);n.uniform3fv(this.addr,t)}function iM(n,e){let t=Mr(e,this.size,4);n.uniform4fv(this.addr,t)}function sM(n,e){let t=Mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rM(n,e){let t=Mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oM(n,e){let t=Mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function aM(n,e){n.uniform1iv(this.addr,e)}function lM(n,e){n.uniform2iv(this.addr,e)}function cM(n,e){n.uniform3iv(this.addr,e)}function hM(n,e){n.uniform4iv(this.addr,e)}function uM(n,e){n.uniform1uiv(this.addr,e)}function dM(n,e){n.uniform2uiv(this.addr,e)}function fM(n,e){n.uniform3uiv(this.addr,e)}function pM(n,e){n.uniform4uiv(this.addr,e)}function mM(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fp,r[o])}function gM(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hp,r[o])}function yM(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vp,r[o])}function vM(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bp,r[o])}function _M(n){switch(n){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return vM}}var Sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qx(t.type)}},Th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_M(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function xM(n,e,t){let i=n.name,s=i.length;for(Ic.lastIndex=0;;){let r=Ic.exec(i),o=Ic.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(t,c===void 0?new Sh(a,n,e):new Th(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ah(a),Hf(t,u)),t=u}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Vf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var MM=37297,wM=0;function bM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zf=new Ne;function EM(n){ot._getMatrix(zf,ot.workingColorSpace,n);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case cl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bM(n.getShaderSource(e),o)}else return s}function SM(n,e){let t=EM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TM(n,e){let t;switch(e){case Uy:t="Linear";break;case Oy:t="Reinhard";break;case Fy:t="Cineon";break;case By:t="ACESFilmic";break;case Vy:t="AgX";break;case Zh:t="Neutral";break;case Hy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new T;function AM(){ot.getLuminanceCoefficients(ya);let n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function CM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function IM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qr(n){return n!==""}function Wf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(PM,DM)}var LM=new Map;function DM(n,e){let t=Ze[e];if(t===void 0){let i=LM.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(n){return n.replace(kM,NM)}function NM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function UM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$h?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function OM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case hr:e="ENVMAP_TYPE_CUBE";break;case ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function BM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xp:e="ENVMAP_BLENDING_MULTIPLY";break;case ky:e="ENVMAP_BLENDING_MIX";break;case Ny:e="ENVMAP_BLENDING_ADD";break}return e}function HM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function VM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=UM(t),c=OM(t),h=FM(t),u=BM(t),d=HM(t),f=RM(t),g=CM(r),y=s.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(p=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Xi?TM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,SM("linearToOutputTexel",t.outputColorSpace),AM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Rh(o),o=Wf(o,t),o=Xf(o,t),a=Rh(a),a=Wf(a,t),a=Xf(a,t),o=Yf(o),a=Yf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=M+p+o,v=M+m+a,R=Vf(s,s.VERTEX_SHADER,w),S=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,R),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(S).trim(),Y=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,S);else{let $=Gf(s,R,"vertex"),G=Gf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+$+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||W==="")&&(H=!1);H&&(P.diagnostics={runnable:Y,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:W,prefix:m}})}s.deleteShader(R),s.deleteShader(S),L=new ar(s,y),x=IM(s,y)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,MM)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=S,this}var zM=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ih(e),t.set(e,i)),i}},Ih=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function GM(n,e,t,i,s,r,o){let a=new oo,l=new Ch,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,_,P,F,O){let W=F.fog,Y=O.geometry,H=x.isMeshStandardMaterial?F.environment:null,$=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),G=$&&$.mapping===ol?$.image.height:null,ee=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ge=ne!==void 0?ne.length:0,He=0;Y.morphAttributes.position!==void 0&&(He=1),Y.morphAttributes.normal!==void 0&&(He=2),Y.morphAttributes.color!==void 0&&(He=3);let je,q,te,ye;if(ee){let ft=Qn[ee];je=ft.vertexShader,q=ft.fragmentShader}else je=x.vertexShader,q=x.fragmentShader,l.update(x),te=l.getVertexShaderID(x),ye=l.getFragmentShaderID(x);let ue=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),Ge=O.isInstancedMesh===!0,Qe=O.isBatchedMesh===!0,bt=!!x.map,st=!!x.matcap,Rt=!!$,U=!!x.aoMap,rn=!!x.lightMap,tt=!!x.bumpMap,nt=!!x.normalMap,Ue=!!x.displacementMap,vt=!!x.emissiveMap,ke=!!x.metalnessMap,C=!!x.roughnessMap,b=x.anisotropy>0,B=x.clearcoat>0,K=x.dispersion>0,Q=x.iridescence>0,j=x.sheen>0,Ee=x.transmission>0,pe=b&&!!x.anisotropyMap,_e=B&&!!x.clearcoatMap,Ke=B&&!!x.clearcoatNormalMap,ie=B&&!!x.clearcoatRoughnessMap,xe=Q&&!!x.iridescenceMap,Fe=Q&&!!x.iridescenceThicknessMap,Ve=j&&!!x.sheenColorMap,Me=j&&!!x.sheenRoughnessMap,rt=!!x.specularMap,$e=!!x.specularColorMap,gt=!!x.specularIntensityMap,D=Ee&&!!x.transmissionMap,de=Ee&&!!x.thicknessMap,X=!!x.gradientMap,J=!!x.alphaMap,fe=x.alphaTest>0,he=!!x.alphaHash,Xe=!!x.extensions,Ct=Xi;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Ut={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:q,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Qe,batchingColor:Qe&&O._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&O.instanceColor!==null,instancingMorph:Ge&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:sn,alphaToCoverage:!!x.alphaToCoverage,map:bt,matcap:st,envMap:Rt,envMapMode:Rt&&$.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:rn,bumpMap:tt,normalMap:nt,displacementMap:d&&Ue,emissiveMap:vt,normalMapObjectSpace:nt&&x.normalMapType===qy,normalMapTangentSpace:nt&&x.normalMapType===ll,metalnessMap:ke,roughnessMap:C,anisotropy:b,anisotropyMap:pe,clearcoat:B,clearcoatMap:_e,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ie,dispersion:K,iridescence:Q,iridescenceMap:xe,iridescenceThicknessMap:Fe,sheen:j,sheenColorMap:Ve,sheenRoughnessMap:Me,specularMap:rt,specularColorMap:$e,specularIntensityMap:gt,transmission:Ee,transmissionMap:D,thicknessMap:de,gradientMap:X,opaque:x.transparent===!1&&x.blending===sr&&x.alphaToCoverage===!1,alphaMap:J,alphaTest:fe,alphaHash:he,combine:x.combine,mapUv:bt&&y(x.map.channel),aoMapUv:U&&y(x.aoMap.channel),lightMapUv:rn&&y(x.lightMap.channel),bumpMapUv:tt&&y(x.bumpMap.channel),normalMapUv:nt&&y(x.normalMap.channel),displacementMapUv:Ue&&y(x.displacementMap.channel),emissiveMapUv:vt&&y(x.emissiveMap.channel),metalnessMapUv:ke&&y(x.metalnessMap.channel),roughnessMapUv:C&&y(x.roughnessMap.channel),anisotropyMapUv:pe&&y(x.anisotropyMap.channel),clearcoatMapUv:_e&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(x.sheenRoughnessMap.channel),specularMapUv:rt&&y(x.specularMap.channel),specularColorMapUv:$e&&y(x.specularColorMap.channel),specularIntensityMapUv:gt&&y(x.specularIntensityMap.channel),transmissionMapUv:D&&y(x.transmissionMap.channel),thicknessMapUv:de&&y(x.thicknessMap.channel),alphaMapUv:J&&y(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(nt||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(bt||J),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Oe,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:He,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:vt&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qt,flipSided:x.side===Bt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||Qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function m(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)_.push(P),_.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(M(_,x),w(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function M(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function w(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let _=g[x.type],P;if(_){let F=Qn[_];P=cu.clone(F.uniforms)}else P=x.uniforms;return P}function R(x,_){let P;for(let F=0,O=h.length;F<O;F++){let W=h[F];if(W.cacheKey===_){P=W,++P.usedTimes;break}}return P===void 0&&(P=new VM(n,_,x,r),h.push(P)),P}function S(x){if(--x.usedTimes===0){let _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function A(x){l.remove(x)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:L}}function WM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function XM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function jf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $f(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,y,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=p),e++,m}function a(u,d,f,g,y,p){let m=o(u,d,f,g,y,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,g,y,p){let m=o(u,d,f,g,y,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||XM),i.length>1&&i.sort(d||jf),s.length>1&&s.sort(d||jf)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function YM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $f,n.set(i,[o])):s>=r.length?(o=new $f,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ce};break;case"SpotLight":t={position:new T,direction:new T,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function jM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $M=0;function ZM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function KM(n){let e=new qM,t=jM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);let s=new T,r=new be,o=new be;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,M=0,w=0,v=0,R=0,S=0,A=0;c.sort(ZM);for(let x=0,_=c.length;x<_;x++){let P=c[x],F=P.color,O=P.intensity,W=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],O);A++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,G=t.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=P.shadow.matrix,M++}i.directional[f]=H,f++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(O),H.distance=W,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[y]=H;let $=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[y]=$.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=Y,v++}y++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(F).multiplyScalar(O),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=H,p++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let $=P.shadow,G=t.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=H,g++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(O),H.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[m]=H,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==M||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=v+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,L.directionalLength=f,L.pointLength=g,L.spotLength=y,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=M,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=A,i.version=$M++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,p=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let w=c[m];if(w.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(w.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(w.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:i}}function Zf(n){let e=new KM(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function JM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zf(n),e.set(s,[a])):r>=o.length?(a=new Zf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ph=class extends tn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lh=class extends tn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},QM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ew=`uniform sampler2D shadow_pass;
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
}`;function tw(n,e,t){let i=new ao,s=new We,r=new We,o=new at,a=new Ph({depthPacking:Yy}),l=new Lh,c={},h=t.maxTextureSize,u={[ei]:Bt,[Bt]:ei,[Qt]:Qt},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:QM,fragmentShader:ew}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_p;let m=this.type;this.render=function(S,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let x=n.getRenderTarget(),_=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Wi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=m!==yi&&this.type===yi,W=m===yi&&this.type!==yi;for(let Y=0,H=S.length;Y<H;Y++){let $=S[Y],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();if(s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y)),G.map===null||O===!0||W===!0){let ge=this.type!==yi?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new Wn(s.x,s.y,ge),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ne=G.getViewportCount();for(let ge=0;ge<ne;ge++){let He=G.getViewport(ge);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),F.viewport(o),G.updateMatrices($,ge),i=G.getFrustum(),v(A,L,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===yi&&M(G,L),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,_,P)};function M(S,A){let L=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,L,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,L,f,y,null)}function w(S,A,L,x){let _=null,P=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)_=P;else if(_=L.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=_.uuid,O=A.uuid,W=c[F];W===void 0&&(W={},c[F]=W);let Y=W[O];Y===void 0&&(Y=_.clone(),W[O]=Y,A.addEventListener("dispose",R)),_=Y}if(_.visible=A.visible,_.wireframe=A.wireframe,x===yi?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=n.properties.get(_);F.light=L}return _}function v(S,A,L,x,_){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===yi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let O=e.update(S),W=S.material;if(Array.isArray(W)){let Y=O.groups;for(let H=0,$=Y.length;H<$;H++){let G=Y[H],ee=W[G.materialIndex];if(ee&&ee.visible){let ne=w(S,ee,x,_);S.onBeforeShadow(n,S,A,L,O,ne,G),n.renderBufferDirect(L,null,O,ne,S,G),S.onAfterShadow(n,S,A,L,O,ne,G)}}}else if(W.visible){let Y=w(S,W,x,_);S.onBeforeShadow(n,S,A,L,O,Y,null),n.renderBufferDirect(L,null,O,Y,S,null),S.onAfterShadow(n,S,A,L,O,Y,null)}}let F=S.children;for(let O=0,W=F.length;O<W;O++)v(F[O],A,L,x,_)}function R(S){S.target.removeEventListener("dispose",R);for(let L in c){let x=c[L],_=S.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var nw={[Fc]:Bc,[Hc]:Gc,[Vc]:Wc,[lr]:zc,[Bc]:Fc,[Gc]:Hc,[Wc]:Vc,[zc]:lr};function iw(n,e){function t(){let D=!1,de=new at,X=null,J=new at(0,0,0,0);return{setMask:function(fe){X!==fe&&!D&&(n.colorMask(fe,fe,fe,fe),X=fe)},setLocked:function(fe){D=fe},setClear:function(fe,he,Xe,Ct,Ut){Ut===!0&&(fe*=Ct,he*=Ct,Xe*=Ct),de.set(fe,he,Xe,Ct),J.equals(de)===!1&&(n.clearColor(fe,he,Xe,Ct),J.copy(de))},reset:function(){D=!1,X=null,J.set(-1,0,0,0)}}}function i(){let D=!1,de=!1,X=null,J=null,fe=null;return{setReversed:function(he){if(de!==he){let Xe=e.get("EXT_clip_control");de?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let Ct=fe;fe=null,this.setClear(Ct)}de=he},getReversed:function(){return de},setTest:function(he){he?ue(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(he){X!==he&&!D&&(n.depthMask(he),X=he)},setFunc:function(he){if(de&&(he=nw[he]),J!==he){switch(he){case Fc:n.depthFunc(n.NEVER);break;case Bc:n.depthFunc(n.ALWAYS);break;case Hc:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Vc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case Gc:n.depthFunc(n.GREATER);break;case Wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=he}},setLocked:function(he){D=he},setClear:function(he){fe!==he&&(de&&(he=1-he),n.clearDepth(he),fe=he)},reset:function(){D=!1,X=null,J=null,fe=null,de=!1}}}function s(){let D=!1,de=null,X=null,J=null,fe=null,he=null,Xe=null,Ct=null,Ut=null;return{setTest:function(ft){D||(ft?ue(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(ft){de!==ft&&!D&&(n.stencilMask(ft),de=ft)},setFunc:function(ft,mn,Un){(X!==ft||J!==mn||fe!==Un)&&(n.stencilFunc(ft,mn,Un),X=ft,J=mn,fe=Un)},setOp:function(ft,mn,Un){(he!==ft||Xe!==mn||Ct!==Un)&&(n.stencilOp(ft,mn,Un),he=ft,Xe=mn,Ct=Un)},setLocked:function(ft){D=ft},setClear:function(ft){Ut!==ft&&(n.clearStencil(ft),Ut=ft)},reset:function(){D=!1,de=null,X=null,J=null,fe=null,he=null,Xe=null,Ct=null,Ut=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,M=null,w=null,v=null,R=null,S=null,A=new ce(0,0,0),L=0,x=!1,_=null,P=null,F=null,O=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=$>=2);let ee=null,ne={},ge=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),je=new at().fromArray(ge),q=new at().fromArray(He);function te(D,de,X,J){let fe=new Uint8Array(4),he=n.createTexture();n.bindTexture(D,he),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<X;Xe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(de+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return he}let ye={};ye[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(lr),tt(!1),nt(Qd),ue(n.CULL_FACE),U(Wi);function ue(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Oe(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ge(D,de){return u[D]!==de?(n.bindFramebuffer(D,de),u[D]=de,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Qe(D,de){let X=f,J=!1;if(D){X=d.get(de),X===void 0&&(X=[],d.set(de,X));let fe=D.textures;if(X.length!==fe.length||X[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Xe=fe.length;he<Xe;he++)X[he]=n.COLOR_ATTACHMENT0+he;X.length=fe.length,J=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,J=!0);J&&n.drawBuffers(X)}function bt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let st={[ms]:n.FUNC_ADD,[yy]:n.FUNC_SUBTRACT,[vy]:n.FUNC_REVERSE_SUBTRACT};st[_y]=n.MIN,st[xy]=n.MAX;let Rt={[My]:n.ZERO,[wy]:n.ONE,[by]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Cy]:n.SRC_ALPHA_SATURATE,[Ay]:n.DST_COLOR,[Sy]:n.DST_ALPHA,[Ey]:n.ONE_MINUS_SRC_COLOR,[Oc]:n.ONE_MINUS_SRC_ALPHA,[Ry]:n.ONE_MINUS_DST_COLOR,[Ty]:n.ONE_MINUS_DST_ALPHA,[Iy]:n.CONSTANT_COLOR,[Py]:n.ONE_MINUS_CONSTANT_COLOR,[Ly]:n.CONSTANT_ALPHA,[Dy]:n.ONE_MINUS_CONSTANT_ALPHA};function U(D,de,X,J,fe,he,Xe,Ct,Ut,ft){if(D===Wi){y===!0&&(Oe(n.BLEND),y=!1);return}if(y===!1&&(ue(n.BLEND),y=!0),D!==gy){if(D!==p||ft!==x){if((m!==ms||v!==ms)&&(n.blendEquation(n.FUNC_ADD),m=ms,v=ms),ft)switch(D){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ef:n.blendFunc(n.ONE,n.ONE);break;case tf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ef:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,w=null,R=null,S=null,A.set(0,0,0),L=0,p=D,x=ft}return}fe=fe||de,he=he||X,Xe=Xe||J,(de!==m||fe!==v)&&(n.blendEquationSeparate(st[de],st[fe]),m=de,v=fe),(X!==M||J!==w||he!==R||Xe!==S)&&(n.blendFuncSeparate(Rt[X],Rt[J],Rt[he],Rt[Xe]),M=X,w=J,R=he,S=Xe),(Ct.equals(A)===!1||Ut!==L)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Ut),A.copy(Ct),L=Ut),p=D,x=!1}function rn(D,de){D.side===Qt?Oe(n.CULL_FACE):ue(n.CULL_FACE);let X=D.side===Bt;de&&(X=!X),tt(X),D.blending===sr&&D.transparent===!1?U(Wi):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(D){_!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),_=D)}function nt(D){D!==py?(ue(n.CULL_FACE),D!==P&&(D===Qd?n.cullFace(n.BACK):D===my?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),P=D}function Ue(D){D!==F&&(H&&n.lineWidth(D),F=D)}function vt(D,de,X){D?(ue(n.POLYGON_OFFSET_FILL),(O!==de||W!==X)&&(n.polygonOffset(de,X),O=de,W=X)):Oe(n.POLYGON_OFFSET_FILL)}function ke(D){D?ue(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function C(D){D===void 0&&(D=n.TEXTURE0+Y-1),ee!==D&&(n.activeTexture(D),ee=D)}function b(D,de,X){X===void 0&&(ee===null?X=n.TEXTURE0+Y-1:X=ee);let J=ne[X];J===void 0&&(J={type:void 0,texture:void 0},ne[X]=J),(J.type!==D||J.texture!==de)&&(ee!==X&&(n.activeTexture(X),ee=X),n.bindTexture(D,de||ye[D]),J.type=D,J.texture=de)}function B(){let D=ne[ee];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ve(D){je.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function Me(D){q.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function rt(D,de){let X=c.get(de);X===void 0&&(X=new WeakMap,c.set(de,X));let J=X.get(D);J===void 0&&(J=n.getUniformBlockIndex(de,D.name),X.set(D,J))}function $e(D,de){let J=c.get(de).get(D);l.get(de)!==J&&(n.uniformBlockBinding(de,J,D.__bindingPointIndex),l.set(de,J))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,ne={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,M=null,w=null,v=null,R=null,S=null,A=new ce(0,0,0),L=0,x=!1,_=null,P=null,F=null,O=null,W=null,je.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Oe,bindFramebuffer:Ge,drawBuffers:Qe,useProgram:bt,setBlending:U,setMaterial:rn,setFlipSided:tt,setCullFace:nt,setLineWidth:Ue,setPolygonOffset:vt,setScissorTest:ke,activeTexture:C,bindTexture:b,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:xe,texImage3D:Fe,updateUBOMapping:rt,uniformBlockBinding:$e,texStorage2D:Ke,texStorage3D:ie,texSubImage2D:j,texSubImage3D:Ee,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:Ve,viewport:Me,reset:gt}}function Kf(n,e,t,i){let s=sw(i);switch(t){case Sp:return n*e;case Ap:return n*e;case Rp:return n*e*2;case tu:return n*e/s.components*s.byteLength;case nu:return n*e/s.components*s.byteLength;case Cp:return n*e*2/s.components*s.byteLength;case iu:return n*e*2/s.components*s.byteLength;case Tp:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case su:return n*e*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:case Zc:return Math.max(n,16)*Math.max(e,8)/4;case qc:case $c:return Math.max(n,8)*Math.max(e,8)/2;case Kc:case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ca:case ph:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ip:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sw(n){switch(n){case wi:case wp:return{byteLength:1,components:1};case so:case bp:case yo:return{byteLength:2,components:1};case Qh:case eu:return{byteLength:2,components:4};case xs:case Jh:case zn:return{byteLength:4,components:1};case Ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function rw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):ro("canvas")}function y(C,b,B){let K=1,Q=ke(C);if((Q.width>B||Q.height>B)&&(K=B/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(K*Q.width),Ee=Math.floor(K*Q.height);u===void 0&&(u=g(j,Ee));let pe=b?g(j,Ee):u;return pe.width=j,pe.height=Ee,pe.getContext("2d").drawImage(C,0,0,j,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Ee+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function p(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,b,B,K,Q=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=b;if(b===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),b===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),b===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),b===n.RGBA){let Ee=Q?cl:ot.getTransfer(K);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Ee===_t?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,b){let B;return C?b===null||b===xs||b===ur?B=n.DEPTH24_STENCIL8:b===zn?B=n.DEPTH32F_STENCIL8:b===so&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xs||b===ur?B=n.DEPTH_COMPONENT24:b===zn?B=n.DEPTH_COMPONENT32F:b===so&&(B=n.DEPTH_COMPONENT16),B}function R(C,b){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function S(C){let b=C.target;b.removeEventListener("dispose",S),L(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),_(b)}function L(C){let b=i.get(C);if(b.__webglInit===void 0)return;let B=C.source,K=d.get(B);if(K){let Q=K[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&x(C),Object.keys(K).length===0&&d.delete(B)}i.remove(C)}function x(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let B=C.source,K=d.get(B);delete K[b.__cacheKey],o.memory.textures--}function _(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Q=0;Q<b.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=C.textures;for(let K=0,Q=B.length;K<Q;K++){let j=i.get(B[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(B[K])}i.remove(C)}let P=0;function F(){P=0}function O(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function W(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){let B=i.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,C,b);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function H(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){q(B,C,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function $(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){q(B,C,b);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function G(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){te(B,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let ee={[vs]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[_s]:n.MIRRORED_REPEAT},ne={[en]:n.NEAREST,[Kh]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[eo]:n.LINEAR_MIPMAP_NEAREST,[Tn]:n.LINEAR_MIPMAP_LINEAR},ge={[jy]:n.NEVER,[e0]:n.ALWAYS,[$y]:n.LESS,[Lp]:n.LEQUAL,[Zy]:n.EQUAL,[Qy]:n.GEQUAL,[Ky]:n.GREATER,[Jy]:n.NOTEQUAL};function He(C,b){if(b.type===zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===eo||b.magFilter===er||b.magFilter===Tn||b.minFilter===fn||b.minFilter===eo||b.minFilter===er||b.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ee[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ee[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ee[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ne[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==er&&b.minFilter!==Tn||b.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function je(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",S));let K=b.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let j=W(b);if(j!==C.__cacheKey){Q[j]===void 0&&(Q[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[j].usedTimes++;let Ee=Q[C.__cacheKey];Ee!==void 0&&(Q[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&x(b)),C.__cacheKey=j,C.__webglTexture=Q[j].texture}return B}function q(C,b,B){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);let Q=je(C,b),j=b.source;t.bindTexture(K,C.__webglTexture,n.TEXTURE0+B);let Ee=i.get(j);if(j.version!==Ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+B);let pe=ot.getPrimaries(ot.workingColorSpace),_e=b.colorSpace===zi?null:ot.getPrimaries(b.colorSpace),Ke=b.colorSpace===zi||pe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ie=y(b.image,!1,s.maxTextureSize);ie=vt(b,ie);let xe=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),Ve=w(b.internalFormat,xe,Fe,b.colorSpace,b.isVideoTexture);He(K,b);let Me,rt=b.mipmaps,$e=b.isVideoTexture!==!0,gt=Ee.__version===void 0||Q===!0,D=j.dataReady,de=R(b,ie);if(b.isDepthTexture)Ve=v(b.format===dr,b.type),gt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ve,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ve,ie.width,ie.height,0,xe,Fe,null));else if(b.isDataTexture)if(rt.length>0){$e&&gt&&t.texStorage2D(n.TEXTURE_2D,de,Ve,rt[0].width,rt[0].height);for(let X=0,J=rt.length;X<J;X++)Me=rt[X],$e?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Me.width,Me.height,xe,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,X,Ve,Me.width,Me.height,0,xe,Fe,Me.data);b.generateMipmaps=!1}else $e?(gt&&t.texStorage2D(n.TEXTURE_2D,de,Ve,ie.width,ie.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,xe,Fe,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,ie.width,ie.height,0,xe,Fe,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$e&&gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ve,rt[0].width,rt[0].height,ie.depth);for(let X=0,J=rt.length;X<J;X++)if(Me=rt[X],b.format!==An)if(xe!==null)if($e){if(D)if(b.layerUpdates.size>0){let fe=Kf(Me.width,Me.height,b.format,b.type);for(let he of b.layerUpdates){let Xe=Me.data.subarray(he*fe/Me.data.BYTES_PER_ELEMENT,(he+1)*fe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,he,Me.width,Me.height,1,xe,Xe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Me.width,Me.height,ie.depth,xe,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ve,Me.width,Me.height,ie.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Me.width,Me.height,ie.depth,xe,Fe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ve,Me.width,Me.height,ie.depth,0,xe,Fe,Me.data)}else{$e&&gt&&t.texStorage2D(n.TEXTURE_2D,de,Ve,rt[0].width,rt[0].height);for(let X=0,J=rt.length;X<J;X++)Me=rt[X],b.format!==An?xe!==null?$e?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Me.width,Me.height,xe,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ve,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Me.width,Me.height,xe,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,X,Ve,Me.width,Me.height,0,xe,Fe,Me.data)}else if(b.isDataArrayTexture)if($e){if(gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ve,ie.width,ie.height,ie.depth),D)if(b.layerUpdates.size>0){let X=Kf(ie.width,ie.height,b.format,b.type);for(let J of b.layerUpdates){let fe=ie.data.subarray(J*X/ie.data.BYTES_PER_ELEMENT,(J+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,xe,Fe,fe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,Fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,ie.width,ie.height,ie.depth,0,xe,Fe,ie.data);else if(b.isData3DTexture)$e?(gt&&t.texStorage3D(n.TEXTURE_3D,de,Ve,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,Fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,ie.width,ie.height,ie.depth,0,xe,Fe,ie.data);else if(b.isFramebufferTexture){if(gt)if($e)t.texStorage2D(n.TEXTURE_2D,de,Ve,ie.width,ie.height);else{let X=ie.width,J=ie.height;for(let fe=0;fe<de;fe++)t.texImage2D(n.TEXTURE_2D,fe,Ve,X,J,0,xe,Fe,null),X>>=1,J>>=1}}else if(rt.length>0){if($e&&gt){let X=ke(rt[0]);t.texStorage2D(n.TEXTURE_2D,de,Ve,X.width,X.height)}for(let X=0,J=rt.length;X<J;X++)Me=rt[X],$e?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,xe,Fe,Me):t.texImage2D(n.TEXTURE_2D,X,Ve,xe,Fe,Me);b.generateMipmaps=!1}else if($e){if(gt){let X=ke(ie);t.texStorage2D(n.TEXTURE_2D,de,Ve,X.width,X.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ve,xe,Fe,ie);p(b)&&m(K),Ee.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function te(C,b,B){if(b.image.length!==6)return;let K=je(C,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let j=i.get(Q);if(Q.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+B);let Ee=ot.getPrimaries(ot.workingColorSpace),pe=b.colorSpace===zi?null:ot.getPrimaries(b.colorSpace),_e=b.colorSpace===zi||Ee===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,xe=[];for(let J=0;J<6;J++)!Ke&&!ie?xe[J]=y(b.image[J],!0,s.maxCubemapSize):xe[J]=ie?b.image[J].image:b.image[J],xe[J]=vt(b,xe[J]);let Fe=xe[0],Ve=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),rt=w(b.internalFormat,Ve,Me,b.colorSpace),$e=b.isVideoTexture!==!0,gt=j.__version===void 0||K===!0,D=Q.dataReady,de=R(b,Fe);He(n.TEXTURE_CUBE_MAP,b);let X;if(Ke){$e&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,rt,Fe.width,Fe.height);for(let J=0;J<6;J++){X=xe[J].mipmaps;for(let fe=0;fe<X.length;fe++){let he=X[fe];b.format!==An?Ve!==null?$e?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,he.width,he.height,Ve,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,rt,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,he.width,he.height,Ve,Me,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,rt,he.width,he.height,0,Ve,Me,he.data)}}}else{if(X=b.mipmaps,$e&&gt){X.length>0&&de++;let J=ke(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,rt,J.width,J.height)}for(let J=0;J<6;J++)if(ie){$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xe[J].width,xe[J].height,Ve,Me,xe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,rt,xe[J].width,xe[J].height,0,Ve,Me,xe[J].data);for(let fe=0;fe<X.length;fe++){let Xe=X[fe].image[J].image;$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Xe.width,Xe.height,Ve,Me,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,rt,Xe.width,Xe.height,0,Ve,Me,Xe.data)}}else{$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ve,Me,xe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,rt,Ve,Me,xe[J]);for(let fe=0;fe<X.length;fe++){let he=X[fe];$e?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Ve,Me,he.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,rt,Ve,Me,he.image[J])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),j.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,B,K,Q,j){let Ee=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),_e=w(B.internalFormat,Ee,pe,B.colorSpace),Ke=i.get(b),ie=i.get(B);if(ie.__renderTarget=b,!Ke.__hasExternalTextures){let xe=Math.max(1,b.width>>j),Fe=Math.max(1,b.height>>j);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,_e,xe,Fe,b.depth,0,Ee,pe,null):t.texImage2D(Q,j,_e,xe,Fe,0,Ee,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),nt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,ie.__webglTexture,0,tt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,ie.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(C,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let K=b.depthTexture,Q=K&&K.isDepthTexture?K.type:null,j=v(b.stencilBuffer,Q),Ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=tt(b);nt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,j,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,C)}else{let K=b.textures;for(let Q=0;Q<K.length;Q++){let j=K[Q],Ee=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),_e=w(j.internalFormat,Ee,pe,j.colorSpace),Ke=tt(b);B&&nt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,_e,b.width,b.height):nt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,_e,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,_e,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let Q=K.__webglTexture,j=tt(b);if(b.depthTexture.format===rr)nt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===dr)nt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ge(C){let b=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Oe(b.__webglFramebuffer,C)}else if(B){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),ue(b.__webglDepthbuffer[K],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ue(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(C,b,B){let K=i.get(C);b!==void 0&&ye(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ge(C)}function bt(C){let b=C.texture,B=i.get(C),K=i.get(b);C.addEventListener("dispose",A);let Q=C.textures,j=C.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,o.memory.textures++),j){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let _e=0;_e<b.mipmaps.length;_e++)B.__webglFramebuffer[pe][_e]=n.createFramebuffer()}else B.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)B.__webglFramebuffer[pe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let pe=0,_e=Q.length;pe<_e;pe++){let Ke=i.get(Q[pe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&nt(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){let _e=Q[pe];B.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let Ke=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),xe=w(_e.internalFormat,Ke,ie,_e.colorSpace,C.isXRRenderTarget===!0),Fe=tt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),He(n.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ye(B.__webglFramebuffer[pe][_e],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else ye(B.__webglFramebuffer[pe],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(b)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let pe=0,_e=Q.length;pe<_e;pe++){let Ke=Q[pe],ie=i.get(Ke);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),He(n.TEXTURE_2D,Ke),ye(B.__webglFramebuffer,C,Ke,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),p(Ke)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),He(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ye(B.__webglFramebuffer[_e],C,b,n.COLOR_ATTACHMENT0,pe,_e);else ye(B.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,pe,0);p(b)&&m(pe),t.unbindTexture()}C.depthBuffer&&Ge(C)}function st(C){let b=C.textures;for(let B=0,K=b.length;B<K;B++){let Q=b[B];if(p(Q)){let j=M(C),Ee=i.get(Q).__webglTexture;t.bindTexture(j,Ee),m(j),t.unbindTexture()}}}let Rt=[],U=[];function rn(C){if(C.samples>0){if(nt(C)===!1){let b=C.textures,B=C.width,K=C.height,Q=n.COLOR_BUFFER_BIT,j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(C),pe=b.length>1;if(pe)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);let Ke=i.get(b[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,Q,n.NEAREST),l===!0&&(Rt.length=0,U.length=0,Rt.push(n.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Rt.push(j),U.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);let Ke=i.get(b[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function tt(C){return Math.min(s.maxSamples,C.samples)}function nt(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function vt(C,b){let B=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==sn&&B!==zi&&(ot.getTransfer(B)===_t?(K!==An||Q!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Qe,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=nt}function ow(n,e){function t(i,s=zi){let r,o=ot.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===Qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ep)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wp)return n.BYTE;if(i===bp)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===Jh)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===yo)return n.HALF_FLOAT;if(i===Sp)return n.ALPHA;if(i===Tp)return n.RGB;if(i===An)return n.RGBA;if(i===Ap)return n.LUMINANCE;if(i===Rp)return n.LUMINANCE_ALPHA;if(i===rr)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===nu)return n.RED_INTEGER;if(i===Cp)return n.RG;if(i===iu)return n.RG_INTEGER;if(i===su)return n.RGBA_INTEGER;if(i===Sa||i===Ta||i===Aa||i===Ra)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===jc||i===$c||i===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===Jc||i===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===Jc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ca||i===ph||i===mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ca)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ip||i===gh||i===yh||i===vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Dh=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},aw={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cw=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rn({vertexShader:lw,fragmentShader:cw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=new kh,p=t.getContextAttributes(),m=null,M=null,w=[],v=[],R=new We,S=null,A=new Ft;A.viewport=new at;let L=new Ft;L.viewport=new at;let x=[A,L],_=new Dh,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=w[q];return te===void 0&&(te=new io,w[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=w[q];return te===void 0&&(te=new io,w[q]=te),te.getGripSpace()},this.getHand=function(q){let te=w[q];return te===void 0&&(te=new io,w[q]=te),te.getHandSpace()};function O(q){let te=v.indexOf(q.inputSource);if(te===-1)return;let ye=w[te];ye!==void 0&&(ye.update(q.inputSource,q.frame,c||o),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<w.length;q++){let te=v[q];te!==null&&(v[q]=null,w[q].disconnect(te))}P=null,F=null,y.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,M=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Wn(f.framebufferWidth,f.framebufferHeight,{format:An,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,ye=null,ue=null;p.depth&&(ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?dr:rr,ye=p.stencil?ur:xs);let Oe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Wn(d.textureWidth,d.textureHeight,{format:An,type:wi,depthTexture:new Fa(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(q){for(let te=0;te<q.removed.length;te++){let ye=q.removed[te],ue=v.indexOf(ye);ue>=0&&(v[ue]=null,w[ue].disconnect(ye))}for(let te=0;te<q.added.length;te++){let ye=q.added[te],ue=v.indexOf(ye);if(ue===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=v.length){v.push(ye),ue=Ge;break}else if(v[Ge]===null){v[Ge]=ye,ue=Ge;break}if(ue===-1)break}let Oe=w[ue];Oe&&Oe.connect(ye)}}let H=new T,$=new T;function G(q,te,ye){H.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);let ue=H.distanceTo($),Oe=te.projectionMatrix.elements,Ge=ye.projectionMatrix.elements,Qe=Oe[14]/(Oe[10]-1),bt=Oe[14]/(Oe[10]+1),st=(Oe[9]+1)/Oe[5],Rt=(Oe[9]-1)/Oe[5],U=(Oe[8]-1)/Oe[0],rn=(Ge[8]+1)/Ge[0],tt=Qe*U,nt=Qe*rn,Ue=ue/(-U+rn),vt=Ue*-U;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(vt),q.translateZ(Ue),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Oe[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ke=Qe+Ue,C=bt+Ue,b=tt-vt,B=nt+(ue-vt),K=st*bt/C*ke,Q=Rt*bt/C*ke;q.projectionMatrix.makePerspective(b,B,K,Q,ke,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let te=q.near,ye=q.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(ye=y.depthFar)),_.near=L.near=A.near=te,_.far=L.far=A.far=ye,(P!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,F=_.far),A.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,_.layers.mask=A.layers.mask|L.layers.mask;let ue=q.parent,Oe=_.cameras;ee(_,ue);for(let Ge=0;Ge<Oe.length;Ge++)ee(Oe[Ge],ue);Oe.length===2?G(_,A,L):_.projectionMatrix.copy(A.projectionMatrix),ne(q,_,ue)};function ne(q,te,ye){ye===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=mr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ge=null;function He(q,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ue=!1;ye.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let Ge=0;Ge<ye.length;Ge++){let Qe=ye[Ge],bt=null;if(f!==null)bt=f.getViewport(Qe);else{let Rt=u.getViewSubImage(d,Qe);bt=Rt.viewport,Ge===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,d.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(M))}let st=x[Ge];st===void 0&&(st=new Ft,st.layers.enable(Ge),st.viewport=new at,x[Ge]=st),st.matrix.fromArray(Qe.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Qe.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(bt.x,bt.y,bt.width,bt.height),Ge===0&&(_.matrix.copy(st.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(st)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let Ge=u.getDepthInformation(ye[0]);Ge&&Ge.isValid&&Ge.texture&&y.init(e,Ge,s.renderState)}}for(let ye=0;ye<w.length;ye++){let ue=v[ye],Oe=w[ye];ue!==null&&Oe!==void 0&&Oe.update(ue,te,c||o)}ge&&ge(q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let je=new Op;je.setAnimationLoop(He),this.setAnimationLoop=function(q){ge=q},this.dispose=function(){}}},fs=new $t,hw=new be;function uw(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Up(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,w,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Bt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Bt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),w=M.envMap,v=M.envMapRotation;w&&(p.envMap.value=w,fs.copy(v),fs.x*=-1,fs.y*=-1,fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),p.envMapRotation.value.setFromMatrix4(hw.makeRotationFromEuler(fs)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){let v=w.program;i.uniformBlockBinding(M,v)}function c(M,w){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",p));let R=w.program;i.updateUBOMapping(M,R);let S=e.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let w=u();M.__bindingPointIndex=w;let v=n.createBuffer(),R=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let w=s[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,A=v.length;S<A;S++){let L=Array.isArray(v[S])?v[S]:[v[S]];for(let x=0,_=L.length;x<_;x++){let P=L[x];if(f(P,S,x,R)===!0){let F=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],W=0;for(let Y=0;Y<O.length;Y++){let H=O[Y],$=y(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,F+W,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,W),W+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,v,R){let S=M.value,A=w+"_"+v;if(R[A]===void 0)return typeof S=="number"||typeof S=="boolean"?R[A]=S:R[A]=S.clone(),!0;{let L=R[A];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return R[A]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(M){let w=M.uniforms,v=0,R=16;for(let A=0,L=w.length;A<L;A++){let x=Array.isArray(w[A])?w[A]:[w[A]];for(let _=0,P=x.length;_<P;_++){let F=x[_],O=Array.isArray(F.value)?F.value:[F.value];for(let W=0,Y=O.length;W<Y;W++){let H=O[W],$=y(H),G=v%R,ee=G%$.boundary,ne=G+ee;v+=ee,ne!==0&&R-ne<$.storage&&(v+=R-ne),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=$.storage}}}let S=v%R;return S>0&&(v+=R-S),M.__size=v,M.__cache={},this}function y(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function p(M){let w=M.target;w.removeEventListener("dispose",p);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ba=class{constructor(e={}){let{canvas:t=y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),p=null,m=null,M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=Xi,this.toneMappingExposure=1;let v=this,R=!1,S=0,A=0,L=null,x=-1,_=null,P=new at,F=new at,O=null,W=new ce(0),Y=0,H=t.width,$=t.height,G=1,ee=null,ne=null,ge=new at(0,0,H,$),He=new at(0,0,H,$),je=!1,q=new ao,te=!1,ye=!1,ue=new be,Oe=new be,Ge=new T,Qe=new at,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Rt(){return L===null?G:1}let U=i;function rn(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ni}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let k="webgl2";if(U=rn(k,E),U===null)throw rn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,nt,Ue,vt,ke,C,b,B,K,Q,j,Ee,pe,_e,Ke,ie,xe,Fe,Ve,Me,rt,$e,gt,D;function de(){tt=new Rx(U),tt.init(),$e=new ow(U,tt),nt=new wx(U,tt,e,$e),Ue=new iw(U,tt),nt.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),vt=new Px(U),ke=new WM,C=new rw(U,tt,Ue,ke,nt,$e,vt),b=new Ex(v),B=new Ax(v),K=new F0(U),gt=new xx(U,K),Q=new Cx(U,K,vt,gt),j=new Dx(U,Q,K,vt),Ve=new Lx(U,nt,C),ie=new bx(ke),Ee=new GM(v,b,B,tt,nt,gt,ie),pe=new uw(v,ke),_e=new YM,Ke=new JM(tt),Fe=new _x(v,b,B,Ue,j,f,l),xe=new tw(v,j,nt),D=new dw(U,vt,nt,Ue),Me=new Mx(U,tt,vt),rt=new Ix(U,tt,vt),vt.programs=Ee.programs,v.capabilities=nt,v.extensions=tt,v.properties=ke,v.renderLists=_e,v.shadowMap=xe,v.state=Ue,v.info=vt}de();let X=new Nh(v,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,$,!1))},this.getSize=function(E){return E.set(H,$)},this.setSize=function(E,k,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,$=k,t.width=Math.floor(E*G),t.height=Math.floor(k*G),V===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(H*G,$*G).floor()},this.setDrawingBufferSize=function(E,k,V){H=E,$=k,G=V,t.width=Math.floor(E*V),t.height=Math.floor(k*V),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,k,V,z){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,k,V,z),Ue.viewport(P.copy(ge).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,k,V,z){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,k,V,z),Ue.scissor(F.copy(He).multiplyScalar(G).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){Ue.setScissorTest(je=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,k=!0,V=!0){let z=0;if(E){let N=!1;if(L!==null){let re=L.texture.format;N=re===su||re===iu||re===nu}if(N){let re=L.texture.type,me=re===wi||re===xs||re===so||re===ur||re===Qh||re===eu,Se=Fe.getClearColor(),Te=Fe.getClearAlpha(),Ye=Se.r,Je=Se.g,Ae=Se.b;me?(g[0]=Ye,g[1]=Je,g[2]=Ae,g[3]=Te,U.clearBufferuiv(U.COLOR,0,g)):(y[0]=Ye,y[1]=Je,y[2]=Ae,y[3]=Te,U.clearBufferiv(U.COLOR,0,y))}else z|=U.COLOR_BUFFER_BIT}k&&(z|=U.DEPTH_BUFFER_BIT),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),_e.dispose(),Ke.dispose(),ke.dispose(),b.dispose(),B.dispose(),j.dispose(),gt.dispose(),D.dispose(),Ee.dispose(),X.dispose(),X.removeEventListener("sessionstart",Br),X.removeEventListener("sessionend",qo),ci.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=vt.autoReset,k=xe.enabled,V=xe.autoUpdate,z=xe.needsUpdate,N=xe.type;de(),vt.autoReset=E,xe.enabled=k,xe.autoUpdate=V,xe.needsUpdate=z,xe.type=N}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){let k=E.target;k.removeEventListener("dispose",Xe),Ct(k)}function Ct(E){Ut(E),ke.remove(E)}function Ut(E){let k=ke.get(E).programs;k!==void 0&&(k.forEach(function(V){Ee.releaseProgram(V)}),E.isShaderMaterial&&Ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,V,z,N,re){k===null&&(k=bt);let me=N.isMesh&&N.matrixWorld.determinant()<0,Se=nc(E,k,V,z,N);Ue.setMaterial(z,me);let Te=V.index,Ye=1;if(z.wireframe===!0){if(Te=Q.getWireframeAttribute(V),Te===void 0)return;Ye=2}let Je=V.drawRange,Ae=V.attributes.position,ct=Je.start*Ye,Et=(Je.start+Je.count)*Ye;re!==null&&(ct=Math.max(ct,re.start*Ye),Et=Math.min(Et,(re.start+re.count)*Ye)),Te!==null?(ct=Math.max(ct,0),Et=Math.min(Et,Te.count)):Ae!=null&&(ct=Math.max(ct,0),Et=Math.min(Et,Ae.count));let Tt=Et-ct;if(Tt<0||Tt===1/0)return;gt.setup(N,z,Se,V,Te);let dn,pt=Me;if(Te!==null&&(dn=K.get(Te),pt=rt,pt.setIndex(dn)),N.isMesh)z.wireframe===!0?(Ue.setLineWidth(z.wireframeLinewidth*Rt()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(N.isLine){let Pe=z.linewidth;Pe===void 0&&(Pe=1),Ue.setLineWidth(Pe*Rt()),N.isLineSegments?pt.setMode(U.LINES):N.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else N.isPoints?pt.setMode(U.POINTS):N.isSprite&&pt.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)pt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))pt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pe=N._multiDrawStarts,hi=N._multiDrawCounts,mt=N._multiDrawCount,On=Te?K.get(Te).bytesPerElement:1,Fs=ke.get(z).currentProgram.getUniforms();for(let gn=0;gn<mt;gn++)Fs.setValue(U,"_gl_DrawID",gn),pt.render(Pe[gn]/On,hi[gn])}else if(N.isInstancedMesh)pt.renderInstances(ct,Tt,N.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,hi=Math.min(V.instanceCount,Pe);pt.renderInstances(ct,Tt,hi)}else pt.render(ct,Tt)};function ft(E,k,V){E.transparent===!0&&E.side===Qt&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,Os(E,k,V),E.side=ei,E.needsUpdate=!0,Os(E,k,V),E.side=Qt):Os(E,k,V)}this.compile=function(E,k,V=null){V===null&&(V=E),m=Ke.get(V),m.init(k),w.push(m),V.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),E!==V&&E.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let z=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let re=N.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){let Se=re[me];ft(Se,V,N),z.add(Se)}else ft(re,V,N),z.add(re)}),w.pop(),m=null,z},this.compileAsync=function(E,k,V=null){let z=this.compile(E,k,V);return new Promise(N=>{function re(){if(z.forEach(function(me){ke.get(me).currentProgram.isReady()&&z.delete(me)}),z.size===0){N(E);return}setTimeout(re,10)}tt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let mn=null;function Un(E){mn&&mn(E)}function Br(){ci.stop()}function qo(){ci.start()}let ci=new Op;ci.setAnimationLoop(Un),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(E){mn=E,X.setAnimationLoop(E),E===null?ci.stop():ci.start()},X.addEventListener("sessionstart",Br),X.addEventListener("sessionend",qo),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(k),k=X.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,k,L),m=Ke.get(E,w.length),m.init(k),w.push(m),Oe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(Oe),ye=this.localClippingEnabled,te=ie.init(this.clippingPlanes,ye),p=_e.get(E,M.length),p.init(),M.push(p),X.enabled===!0&&X.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&Hr(re,k,-1/0,v.sortObjects)}Hr(E,k,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ee,ne),st=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,st&&Fe.addToRenderList(p,E),this.info.render.frame++,te===!0&&ie.beginShadows();let V=m.state.shadowsArray;xe.render(V,E,k),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=p.opaque,N=p.transmissive;if(m.setupLights(),k.isArrayCamera){let re=k.cameras;if(N.length>0)for(let me=0,Se=re.length;me<Se;me++){let Te=re[me];$o(z,N,E,Te)}st&&Fe.render(E);for(let me=0,Se=re.length;me<Se;me++){let Te=re[me];jo(p,E,Te,Te.viewport)}}else N.length>0&&$o(z,N,E,k),st&&Fe.render(E),jo(p,E,k);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,k),gt.resetDefaultState(),x=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],te===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Hr(E,k,V,z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){z&&Qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Oe);let me=j.update(E),Se=E.material;Se.visible&&p.push(E,me,Se,V,Qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){let me=j.update(E),Se=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qe.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Qe.copy(me.boundingSphere.center)),Qe.applyMatrix4(E.matrixWorld).applyMatrix4(Oe)),Array.isArray(Se)){let Te=me.groups;for(let Ye=0,Je=Te.length;Ye<Je;Ye++){let Ae=Te[Ye],ct=Se[Ae.materialIndex];ct&&ct.visible&&p.push(E,me,ct,V,Qe.z,Ae)}}else Se.visible&&p.push(E,me,Se,V,Qe.z,null)}}let re=E.children;for(let me=0,Se=re.length;me<Se;me++)Hr(re[me],k,V,z)}function jo(E,k,V,z){let N=E.opaque,re=E.transmissive,me=E.transparent;m.setupLightsView(V),te===!0&&ie.setGlobalState(v.clippingPlanes,V),z&&Ue.viewport(P.copy(z)),N.length>0&&Di(N,k,V),re.length>0&&Di(re,k,V),me.length>0&&Di(me,k,V),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function $o(E,k,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Wn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?yo:wi,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let re=m.state.transmissionRenderTarget[z.id],me=z.viewport||P;re.setSize(me.z,me.w);let Se=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(W),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),st&&Fe.render(V);let Te=v.toneMapping;v.toneMapping=Xi;let Ye=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),te===!0&&ie.setGlobalState(v.clippingPlanes,z),Di(E,V,z),C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ae=0,ct=k.length;Ae<ct;Ae++){let Et=k[Ae],Tt=Et.object,dn=Et.geometry,pt=Et.material,Pe=Et.group;if(pt.side===Qt&&Tt.layers.test(z.layers)){let hi=pt.side;pt.side=Bt,pt.needsUpdate=!0,Vr(Tt,V,z,dn,pt,Pe),pt.side=hi,pt.needsUpdate=!0,Je=!0}}Je===!0&&(C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re))}v.setRenderTarget(Se),v.setClearColor(W,Y),Ye!==void 0&&(z.viewport=Ye),v.toneMapping=Te}function Di(E,k,V){let z=k.isScene===!0?k.overrideMaterial:null;for(let N=0,re=E.length;N<re;N++){let me=E[N],Se=me.object,Te=me.geometry,Ye=z===null?me.material:z,Je=me.group;Se.layers.test(V.layers)&&Vr(Se,k,V,Te,Ye,Je)}}function Vr(E,k,V,z,N,re){E.onBeforeRender(v,k,V,z,N,re),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(v,k,V,z,E,re),N.transparent===!0&&N.side===Qt&&N.forceSinglePass===!1?(N.side=Bt,N.needsUpdate=!0,v.renderBufferDirect(V,k,z,N,E,re),N.side=ei,N.needsUpdate=!0,v.renderBufferDirect(V,k,z,N,E,re),N.side=Qt):v.renderBufferDirect(V,k,z,N,E,re),E.onAfterRender(v,k,V,z,N,re)}function Os(E,k,V){k.isScene!==!0&&(k=bt);let z=ke.get(E),N=m.state.lights,re=m.state.shadowsArray,me=N.state.version,Se=Ee.getParameters(E,N.state,re,k,V),Te=Ee.getProgramCacheKey(Se),Ye=z.programs;z.environment=E.isMeshStandardMaterial?k.environment:null,z.fog=k.fog,z.envMap=(E.isMeshStandardMaterial?B:b).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",Xe),Ye=new Map,z.programs=Ye);let Je=Ye.get(Te);if(Je!==void 0){if(z.currentProgram===Je&&z.lightsStateVersion===me)return tc(E,Se),Je}else Se.uniforms=Ee.getUniforms(E),E.onBeforeCompile(Se,v),Je=Ee.acquireProgram(Se,Te),Ye.set(Te,Je),z.uniforms=Se.uniforms;let Ae=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=ie.uniform),tc(E,Se),z.needsLights=ic(E),z.lightsStateVersion=me,z.needsLights&&(Ae.ambientLightColor.value=N.state.ambient,Ae.lightProbe.value=N.state.probe,Ae.directionalLights.value=N.state.directional,Ae.directionalLightShadows.value=N.state.directionalShadow,Ae.spotLights.value=N.state.spot,Ae.spotLightShadows.value=N.state.spotShadow,Ae.rectAreaLights.value=N.state.rectArea,Ae.ltc_1.value=N.state.rectAreaLTC1,Ae.ltc_2.value=N.state.rectAreaLTC2,Ae.pointLights.value=N.state.point,Ae.pointLightShadows.value=N.state.pointShadow,Ae.hemisphereLights.value=N.state.hemi,Ae.directionalShadowMap.value=N.state.directionalShadowMap,Ae.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ae.spotShadowMap.value=N.state.spotShadowMap,Ae.spotLightMatrix.value=N.state.spotLightMatrix,Ae.spotLightMap.value=N.state.spotLightMap,Ae.pointShadowMap.value=N.state.pointShadowMap,Ae.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Je,z.uniformsList=null,Je}function Zo(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=ar.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function tc(E,k){let V=ke.get(E);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function nc(E,k,V,z,N){k.isScene!==!0&&(k=bt),C.resetTextureUnits();let re=k.fog,me=z.isMeshStandardMaterial?k.environment:null,Se=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:sn,Te=(z.isMeshStandardMaterial?B:b).get(z.envMap||me),Ye=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!V.morphAttributes.position,ct=!!V.morphAttributes.normal,Et=!!V.morphAttributes.color,Tt=Xi;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let dn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=dn!==void 0?dn.length:0,Pe=ke.get(z),hi=m.state.lights;if(te===!0&&(ye===!0||E!==_)){let En=E===_&&z.id===x;ie.setState(z,E,En)}let mt=!1;z.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==hi.state.version||Pe.outputColorSpace!==Se||N.isBatchedMesh&&Pe.batching===!1||!N.isBatchedMesh&&Pe.batching===!0||N.isBatchedMesh&&Pe.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pe.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pe.instancing===!1||!N.isInstancedMesh&&Pe.instancing===!0||N.isSkinnedMesh&&Pe.skinning===!1||!N.isSkinnedMesh&&Pe.skinning===!0||N.isInstancedMesh&&Pe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pe.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pe.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pe.instancingMorph===!1&&N.morphTexture!==null||Pe.envMap!==Te||z.fog===!0&&Pe.fog!==re||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==Ye||Pe.vertexTangents!==Je||Pe.morphTargets!==Ae||Pe.morphNormals!==ct||Pe.morphColors!==Et||Pe.toneMapping!==Tt||Pe.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Pe.__version=z.version);let On=Pe.currentProgram;mt===!0&&(On=Os(z,k,N));let Fs=!1,gn=!1,zr=!1,At=On.getUniforms(),Jn=Pe.uniforms;if(Ue.useProgram(On.program)&&(Fs=!0,gn=!0,zr=!0),z.id!==x&&(x=z.id,gn=!0),Fs||_!==E){Ue.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),_0(ue),x0(ue),At.setValue(U,"projectionMatrix",ue)):At.setValue(U,"projectionMatrix",E.projectionMatrix),At.setValue(U,"viewMatrix",E.matrixWorldInverse);let ki=At.map.cameraPosition;ki!==void 0&&ki.setValue(U,Ge.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&At.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,gn=!0,zr=!0)}if(N.isSkinnedMesh){At.setOptional(U,N,"bindMatrix"),At.setOptional(U,N,"bindMatrixInverse");let En=N.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),At.setValue(U,"boneTexture",En.boneTexture,C))}N.isBatchedMesh&&(At.setOptional(U,N,"batchingTexture"),At.setValue(U,"batchingTexture",N._matricesTexture,C),At.setOptional(U,N,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",N._indirectTexture,C),At.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",N._colorsTexture,C));let Gr=V.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&Ve.update(N,V,On),(gn||Pe.receiveShadow!==N.receiveShadow)&&(Pe.receiveShadow=N.receiveShadow,At.setValue(U,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Jn.envMap.value=Te,Jn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&k.environment!==null&&(Jn.envMapIntensity.value=k.environmentIntensity),gn&&(At.setValue(U,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&Ko(Jn,zr),re&&z.fog===!0&&pe.refreshFogUniforms(Jn,re),pe.refreshMaterialUniforms(Jn,z,G,$,m.state.transmissionRenderTarget[E.id]),ar.upload(U,Zo(Pe),Jn,C)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ar.upload(U,Zo(Pe),Jn,C),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&At.setValue(U,"center",N.center),At.setValue(U,"modelViewMatrix",N.modelViewMatrix),At.setValue(U,"normalMatrix",N.normalMatrix),At.setValue(U,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let En=z.uniformsGroups;for(let ki=0,Ni=En.length;ki<Ni;ki++){let Jd=En[ki];D.update(Jd,On),D.bind(Jd,On)}}return On}function Ko(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function ic(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,k,V){ke.get(E.texture).__webglTexture=k,ke.get(E.depthTexture).__webglTexture=V;let z=ke.get(E);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=V===void 0,z.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let V=ke.get(E);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,V=0){L=E,S=k,A=V;let z=!0,N=null,re=!1,me=!1;if(E){let Te=ke.get(E);if(Te.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(Te.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Te.__hasExternalTextures)C.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&ke.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(me=!0);let Je=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?N=Je[k][V]:N=Je[k],re=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?N=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?N=Je[V]:N=Je,P.copy(E.viewport),F.copy(E.scissor),O=E.scissorTest}else P.copy(ge).multiplyScalar(G).floor(),F.copy(He).multiplyScalar(G).floor(),O=je;if(Ue.bindFramebuffer(U.FRAMEBUFFER,N)&&z&&Ue.drawBuffers(E,N),Ue.viewport(P),Ue.scissor(F),Ue.setScissorTest(O),re){let Te=ke.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,V)}else if(me){let Te=ke.get(E.texture),Ye=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,V||0,Ye)}x=-1},this.readRenderTargetPixels=function(E,k,V,z,N,re,me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){Ue.bindFramebuffer(U.FRAMEBUFFER,Se);try{let Te=E.texture,Ye=Te.format,Je=Te.type;if(!nt.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-z&&V>=0&&V<=E.height-N&&U.readPixels(k,V,z,N,$e.convert(Ye),$e.convert(Je),re)}finally{let Te=L!==null?ke.get(L).__webglFramebuffer:null;Ue.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,k,V,z,N,re,me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){let Te=E.texture,Ye=Te.format,Je=Te.type;if(!nt.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-z&&V>=0&&V<=E.height-N){Ue.bindFramebuffer(U.FRAMEBUFFER,Se);let Ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ae),U.bufferData(U.PIXEL_PACK_BUFFER,re.byteLength,U.STREAM_READ),U.readPixels(k,V,z,N,$e.convert(Ye),$e.convert(Je),0);let ct=L!==null?ke.get(L).__webglFramebuffer:null;Ue.bindFramebuffer(U.FRAMEBUFFER,ct);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await v0(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,re),U.deleteBuffer(Ae),U.deleteSync(Et),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,V=0){E.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let z=Math.pow(2,-V),N=Math.floor(E.image.width*z),re=Math.floor(E.image.height*z),me=k!==null?k.x:0,Se=k!==null?k.y:0;C.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,me,Se,N,re),Ue.unbindTexture()},this.copyTextureToTexture=function(E,k,V=null,z=null,N=0){E.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1],k=arguments[2],N=arguments[3]||0,V=null);let re,me,Se,Te,Ye,Je,Ae,ct,Et,Tt=E.isCompressedTexture?E.mipmaps[N]:E.image;V!==null?(re=V.max.x-V.min.x,me=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Ye=V.min.y,Je=V.isBox3?V.min.z:0):(re=Tt.width,me=Tt.height,Se=Tt.depth||1,Te=0,Ye=0,Je=0),z!==null?(Ae=z.x,ct=z.y,Et=z.z):(Ae=0,ct=0,Et=0);let dn=$e.convert(k.format),pt=$e.convert(k.type),Pe;k.isData3DTexture?(C.setTexture3D(k,0),Pe=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Pe=U.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Pe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let hi=U.getParameter(U.UNPACK_ROW_LENGTH),mt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),On=U.getParameter(U.UNPACK_SKIP_PIXELS),Fs=U.getParameter(U.UNPACK_SKIP_ROWS),gn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);let zr=E.isDataArrayTexture||E.isData3DTexture,At=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Jn=ke.get(E),Gr=ke.get(k),En=ke.get(Jn.__renderTarget),ki=ke.get(Gr.__renderTarget);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,En.__webglFramebuffer),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Ni=0;Ni<Se;Ni++)zr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,N,Je+Ni),E.isDepthTexture?(At&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,N,Et+Ni),U.blitFramebuffer(Te,Ye,re,me,Ae,ct,re,me,U.DEPTH_BUFFER_BIT,U.NEAREST)):At?U.copyTexSubImage3D(Pe,N,Ae,ct,Et+Ni,Te,Ye,re,me):U.copyTexSubImage2D(Pe,N,Ae,ct,Et+Ni,Te,Ye,re,me);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else At?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Pe,N,Ae,ct,Et,re,me,Se,dn,pt,Tt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,N,Ae,ct,Et,re,me,Se,dn,Tt.data):U.texSubImage3D(Pe,N,Ae,ct,Et,re,me,Se,dn,pt,Tt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,Ae,ct,re,me,dn,pt,Tt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,Ae,ct,Tt.width,Tt.height,dn,Tt.data):U.texSubImage2D(U.TEXTURE_2D,N,Ae,ct,re,me,dn,pt,Tt);U.pixelStorei(U.UNPACK_ROW_LENGTH,hi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,On),U.pixelStorei(U.UNPACK_SKIP_ROWS,Fs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gn),N===0&&k.generateMipmaps&&U.generateMipmap(Pe),Ue.unbindTexture()},this.copyTextureToTexture3D=function(E,k,V=null,z=null,N=0){return E.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,z=arguments[1]||null,E=arguments[2],k=arguments[3],N=arguments[4]||0),Jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,V,z,N)},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Ue.unbindTexture()},this.resetState=function(){S=0,A=0,L=null,Ue.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var lo=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_h,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new T,qi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new De(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Jf=new T,Qf=new at,ep=new at,fw=new T,tp=new be,va=new T,Pc=new _n,np=new be,Lc=new Ms,_r=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,va),this.boundingSphere.expandByPoint(va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(s),e.ray.intersectsSphere(Pc)!==!1&&(np.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(np),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zy?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Qf.fromBufferAttribute(s.attributes.skinIndex,e),ep.fromBufferAttribute(s.attributes.skinWeight,e),Jf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ep.getComponent(r);if(o!==0){let a=Qf.getComponent(r);tp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(fw.copy(Jf).applyMatrix4(tp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},co=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ha=class extends Xt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new be,pw=new be,ti=class n{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:pw;ip.multiplyMatrices(a,t[r]),ip.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ha(t,e,e,An,zn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new co),this.bones.push(o),this.boneInverses.push(new be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},bs=class extends De{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new be,sp=new be,_a=[],rp=new ln,mw=new be,jr=new Mt,$r=new _n,Va=class extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),rp.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),$r.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(i),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),sp.multiplyMatrices(i,Qs),jr.matrixWorld=sp,jr.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,tu,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var nn=class extends tn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new T,Ga=new T,op=new be,Zr=new Ms,xa=new _n,Dc=new T,ap=new T,ji=class extends ht{constructor(e=new et,t=new nn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)za.fromBufferAttribute(t,s-1),Ga.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=za.distanceTo(Ga);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;op.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(op);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),w=Ma(this,e,Zr,l,m,M);w&&t.push(w)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Ma(this,e,Zr,l,y,p);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=Ma(this,e,Zr,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Ma(this,e,Zr,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Ga.fromBufferAttribute(o,r),t.distanceSqToSegment(za,Ga,Dc,ap)>i)return;Dc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Dc);if(!(l<e.near||l>e.far))return{distance:l,point:ap.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var lp=new T,cp=new T,xn=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)lp.fromBufferAttribute(t,s),cp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+lp.distanceTo(cp);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ho=class extends tn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hp=new be,Uh=new Ms,wa=new _n,ba=new T,Xa=class extends ht{constructor(e=new et,t=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;hp.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let p=c.getX(g);ba.fromBufferAttribute(u,p),up(ba,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,y=f;g<y;g++)ba.fromBufferAttribute(u,g),up(ba,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(n,e,t,i,s,r,o){let a=Uh.distanceSqToPoint(n);if(a<t){let l=new T;Uh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var uo=class extends Xt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ya=class n extends et{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],p=i/2,m=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function M(){let v=new T,R=new T,S=0,A=(t-e)/i;for(let L=0;L<=r;L++){let x=[],_=L/r,P=_*(t-e)+e;for(let F=0;F<=s;F++){let O=F/s,W=O*l+a,Y=Math.sin(W),H=Math.cos(W);R.x=P*Y,R.y=-_*i+p,R.z=P*H,u.push(R.x,R.y,R.z),v.set(Y,A,H).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-_),x.push(g++)}y.push(x)}for(let L=0;L<s;L++)for(let x=0;x<r;x++){let _=y[x][L],P=y[x+1][L],F=y[x+1][L+1],O=y[x][L+1];(e>0||x!==0)&&(h.push(_,P,O),S+=3),(t>0||x!==r-1)&&(h.push(P,F,O),S+=3)}c.addGroup(m,S,0),m+=S}function w(v){let R=g,S=new We,A=new T,L=0,x=v===!0?e:t,_=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let W=F/s*l+a,Y=Math.cos(W),H=Math.sin(W);A.x=x*H,A.y=p*_,A.z=x*Y,u.push(A.x,A.y,A.z),d.push(0,_,0),S.x=Y*.5+.5,S.y=H*.5*_+.5,f.push(S.x,S.y),g++}for(let F=0;F<s;F++){let O=R+F,W=P+F;v===!0?h.push(W,W+1,O):h.push(W+1,W,O),L+=3}c.addGroup(m,L,v===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qa=class extends tn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new ce(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var xr=class extends tn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends xr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ea(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gw(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yw(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function dp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function zp(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var $i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oh=class extends $i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=e,a=2*t-i;break;case Ia:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=e,l=2*i-t;break;case Ia:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,M=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*y+.5*g,v=f*p-f*y;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+M*o[c+R]+w*o[l+R]+v*o[u+R];return r}},ja=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Fh=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gw(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=pr;var Zi=class extends Cn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=fr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Cn{};$a.prototype.ValueTypeName="color";var Si=class extends Cn{};Si.prototype.ValueTypeName="number";var Bh=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xn=class extends Cn{InterpolantFactoryMethodLinear(e){return new Bh(this.times,this.values,this.getValueSize(),e)}};Xn.prototype.ValueTypeName="quaternion";Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Cn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=fr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends Cn{};Yn.prototype.ValueTypeName="vector";var Ji=class{constructor(e="",t=-1,i=[],s=au){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(_w(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(Cn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=yw(l);l=dp(l,1,h),c=dp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Si(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,y){if(f.length!==0){let p=[],m=[];zp(f,p,m,g),p.length!==0&&y.push(new u(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let p=[],m=[];for(let M=0;M!==d[g].morphTargets.length;++M){let w=d[g];p.push(w.time),m.push(w.morphTarget===y?1:0)}s.push(new Si(".morphTargetInfluence["+y+"]",p,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Yn,f+".position",d,"pos",s),i(Xn,f+".quaternion",d,"rot",s),i(Yn,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vw(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Yn;case"color":return $a;case"quaternion":return Xn;case"bool":case"boolean":return Zi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function _w(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vw(n.type);if(n.times===void 0){let t=[],i=[];zp(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Gi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Hh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},xw=new Hh,Ti=class{constructor(e){this.manager=e!==void 0?e:xw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},Vh=class extends Error{constructor(e,t){super(e),this.response=t}},fo=class extends Ti{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:i,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,p=new ReadableStream({start(m){M();function M(){u.read().then(({done:w,value:v})=>{if(w)m.close();else{y+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let S=0,A=h.length;S<A;S++){let L=h[S];L.onProgress&&L.onProgress(R)}m.enqueue(v),M()}},w=>{m.error(w)})}}});return new Response(p)}else throw new Vh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Gi.add(e,c);let h=gi[e];delete gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var po=class extends Ti{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ro("img");function l(){h(),Gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Za=class extends Ti{constructor(e){super(e)}load(e,t,i,s){let r=new Xt,o=new po(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Es=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ka=class extends Es{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kc=new be,fp=new T,pp=new T,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(fp),pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pp),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=class extends mo{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ja=class extends Es{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mp=new be,Kr=new T,Nc=new T,Gh=class extends mo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Kr),Nc.copy(i.position),Nc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Nc),i.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),mp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mp)}},Qa=class extends Es{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wh=class extends mo{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},el=class extends Es{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Qi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tl=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(e,l),r.manager.itemStart(e)}};var nl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function gp(){return performance.now()}var Xh=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){ae.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;ae.multiplyQuaternionsFlat(e,o,e,t,e,i),ae.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},uu="\\[\\]\\.:\\/",Mw=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",ww="[^"+uu.replace("\\.","")+"]",bw=/((?:WC+[\/:])*)/.source.replace("WC",du),Ew=/(WCOD+)?/.source.replace("WCOD",ww),Sw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Tw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),Aw=new RegExp("^"+bw+Ew+Sw+Tw+"$"),Rw=["material","materials","bones","map"],Yh=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mw,"")}static parseTrackName(e){let t=Aw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Yh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qh=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:tr,endingEnd:tr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ou,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Wy:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case au:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Gy;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===ru){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=nr,s.endingEnd=nr):(e?s.endingStart=this.zeroSlopeAtStart?nr:tr:s.endingStart=Ia,t?s.endingEnd=this.zeroSlopeAtEnd?nr:tr:s.endingEnd=Ia)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},Cw=new Float32Array(1),il=class extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;g=new Xh(xt.create(i,f,y),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ja(new Float32Array(2),new Float32Array(2),1,Cw),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ji.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=au),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new qh(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Ji.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var go=class{constructor(e,t,i,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},yp=new be,sl=class{constructor(e,t,i=0,s=1/0){this.ray=new Ms(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(e,t=!0,i=[]){return jh(e,this,i,t),i.sort(vp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)jh(e[s],this,i,t);return i.sort(vp),i}};function vp(n,e){return n.distance-e.distance}function jh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)jh(r[o],e,t,!0)}}var rl=class extends xn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new et;s.setAttribute("position",new jt(t,3)),s.setAttribute("color",new jt(i,3));let r=new nn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){let s=new ce,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ni}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ni);function fu(n,e){if(e===Pp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===vo||e===al){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===vo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var ul=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new ku(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);o=Qi.resolveURL(c,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new fo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qp){try{o[it.KHR_BINARY_GLTF]=new Nu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new zu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new vu;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new Uu(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new Ou;break;case it.KHR_MESH_QUANTIZATION:o[u]=new Fu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Iw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yu=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],sn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qa(h),c.distance=u;break;case"spot":c=new Ja(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},vu=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,i){let s=[];e.color=new ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},_u=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Au=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Pu=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lu=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Du=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},ku=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let y=new be,p=new T,m=new ae,M=new T(1,1,1),w=new Va(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),w.setMatrixAt(v,y.compose(p,m,M));for(let v in l)if(v==="_COLOR_0"){let R=l[v];w.instanceColor=new bs(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);ht.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qp="glTF",_o=12,Gp={JSON:1313821514,BIN:5130562},Nu=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_o,r=new DataView(e,_o),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Gp.JSON){let c=new Uint8Array(e,_o+o,a);this.content=i.decode(c)}else if(l===Gp.BIN){let c=_o+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Hu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Hu[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=wr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],p=l[g];p!==void 0&&(y.normalized=p)}u(f)},a,c,sn,d)})})}},Ou=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fu=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},dl=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*c,y=g-c,p=-2*f+3*d,m=f-d,M=1-p,w=m-d+u;for(let v=0;v!==a;v++){let R=o[y+v+a],S=o[y+v+l]*h,A=o[g+v+a],L=o[g+v]*h;r[v]=M*R+w*S+p*A+m*L}return r}},Pw=new ae,Bu=class extends dl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Pw.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wp={9728:en,9729:fn,9984:Kh,9985:eo,9986:er,9987:Tn},Xp={33071:_i,33648:_s,10497:vs},pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lw={CUBICSPLINE:void 0,LINEAR:pr,STEP:fr},mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Dw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),n.DefaultMaterial}function Ts(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ai(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kw(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Nw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Uw(n){let e,t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gu(t.attributes):e=n.indices+":"+gu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+gu(n.targets[i]);return e}function gu(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Vu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ow(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Fw=new be,zu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Iw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Za(this.options.manager):this.textureLoader=new tl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Ts(r,a,s),Ai(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pu[s.type],a=wr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new De(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pu[s.type],c=wr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(f&&f!==u){let m=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(M);w||(y=new c(a,m*f,s.count*f/h),w=new Yi(y,f/h),t.cache.add(M,w)),p=new qi(w,l,d%f/h,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),p=new De(y,l,g);if(s.sparse!==void 0){let m=pu.SCALAR,M=wr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new M(o[1],w,s.sparse.count*m),S=new c(o[2],v,s.sparse.count*l);a!==null&&(p=new De(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,L=R.length;A<L;A++){let x=R[A];if(p.setX(x,S[A*l]),l>=2&&p.setY(x,S[A*l+1]),l>=3&&p.setZ(x,S[A*l+2]),l>=4&&p.setW(x,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wp[d.magFilter]||fn,h.minFilter=Wp[d.minFilter]||Tn,h.wrapS=Xp[d.wrapS]||vs,h.wrapT=Xp[d.wrapT]||vs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==en&&h.minFilter!==fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let p=new Xt(y);p.needsUpdate=!0,d(p)}),t.load(Qi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ai(u,o),u.userData.mimeType=o.mimeType||Ow(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ho,tn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new nn,tn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return xr}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let u=s[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],sn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Qt);let h=r.alphaMode||mu.OPAQUE;if(h===mu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===mu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let u=r.emissiveFactor;a.emissive=new ce().setRGB(u[0],u[1],u[2],sn)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ts(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Yp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Uw(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Yp(new et,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Dw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],p=o[f],m,M=c[f];if(p.mode===In.TRIANGLES||p.mode===In.TRIANGLE_STRIP||p.mode===In.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new _r(y,M):new Mt(y,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===In.TRIANGLE_STRIP?m.geometry=fu(m.geometry,al):p.mode===In.TRIANGLE_FAN&&(m.geometry=fu(m.geometry,vo));else if(p.mode===In.LINES)m=new xn(y,M);else if(p.mode===In.LINE_STRIP)m=new ji(y,M);else if(p.mode===In.LINE_LOOP)m=new Wa(y,M);else if(p.mode===In.POINTS)m=new Xa(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Nw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ai(m,r),p.extensions&&Ts(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ts(s,u[0],r),u[0];let d=new It;r.extensions&&Ts(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ft(qe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new yr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ai(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ti(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],y=f.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],y=u[3],p=u[4],m=[];for(let M=0,w=d.length;M<w;M++){let v=d[M],R=f[M],S=g[M],A=y[M],L=p[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let x=i._createAnimationTracks(v,R,S,A,L);if(x)for(let _=0;_<x.length;_++)m.push(x[_])}return new Ji(r,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Fw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new co:c.length>1?h=new It:c.length===1?h=c[0]:h=new ht,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&Ts(i,h,r),r.matrix!==void 0){let u=new be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new It;i.name&&(r.name=s.createUniqueName(i.name)),Ai(r,i),i.extensions&&Ts(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof tn||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];es[r.path]===es.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(es[r.path]){case es.weights:c=Si;break;case es.rotation:c=Xn;break;case es.position:case es.scale:c=Yn;break;default:switch(i.itemSize){case 1:c=Si;break;case 2:case 3:default:c=Yn;break}break}let h=s.interpolation!==void 0?Lw[s.interpolation]:pr,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+es[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Vu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Xn?Bu:dl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Bw(n,e,t){let i=e.attributes,s=new ln;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){let h=Vu(wr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new T,l=new T;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Vu(wr[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Yp(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Hu[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ot.workingColorSpace!==sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ai(n,e),Bw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kw(n,e.targets,t):n})}var fl=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),ut=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),jp=class extends ht{constructor(n){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${n}`,this.expressionName=n,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(n){this._binds.push(n)}deleteBind(n){let e=this._binds.indexOf(n);e>=0&&this._binds.splice(e,1)}applyWeight(n){var e;let t=this.outputWeight;t*=(e=n?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(n=>n.clearAppliedWeight())}};function km(n,e,t){var i,s;let r=n.parser.json,o=(i=r.nodes)==null?void 0:i[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function $p(n,e){return ut(this,null,function*(){let t=yield n.parser.getDependency("node",e);return km(n,e,t)})}function Zp(n){return ut(this,null,function*(){let e=yield n.parser.getDependencies("node"),t=new Map;return e.forEach((i,s)=>{let r=km(n,s,i);r!=null&&t.set(s,r)}),t})}var rd={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function Nm(n){return Math.max(Math.min(n,1),0)}var Kp=class Um{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(rd));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)&&(e[i]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(rd));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)||(e[i]=s)}),e}copy(e){return this._expressions.concat().forEach(i=>{this.unregisterExpression(i)}),e._expressions.forEach(i=>{this.registerExpression(i)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new Um().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let i=this.getExpression(e);return(t=i?.weight)!=null?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=Nm(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,i-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},xo={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Hw={_Color:xo.Color,_EmissionColor:xo.EmissionColor,_ShadeColor:xo.ShadeColor,_RimColor:xo.RimColor,_OutlineColor:xo.OutlineColor},Vw=new ce,Om=class Fm{constructor({material:e,type:t,targetValue:i,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(Vw.copy(r).multiplyScalar(e))}if(i!=null){let{propertyName:s,deltaValue:r}=i;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:s}=e,r=this.material[i];r?.copy(s)}if(t!=null){let{propertyName:i,initialValue:s}=t;this.material[i]!=null&&(this.material[i]=s)}}_initColorBindState(){var e,t,i;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new ce(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,i;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(Fm._propertyNameMapMap).find(([i])=>this.material[i]===!0))==null?void 0:e[1])!=null?t:null}};Om._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var Jp=Om,wl=class{constructor({primitives:n,index:e,weight:t}){this.primitives=n,this.index=e,this.weight=t}applyWeight(n){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*n)})}clearAppliedWeight(){this.primitives.forEach(n=>{var e;((e=n.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(n.morphTargetInfluences[this.index]=0)})}},Qp=new We,Bm=class Hm{constructor({material:e,scale:t,offset:i}){var s,r;this.material=e,this.scale=t,this.offset=i;let o=(s=Object.entries(Hm._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=i.clone().sub(h),f=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(Qp.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(Qp.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};Bm._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var em=Bm,zw=new Set(["1.0","1.0-beta"]),Vm=class zm{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return ut(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return ut(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let i=yield this._v0Import(e);return i||null})}_v1Import(e){return ut(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!zw.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(rd)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,f)});let u=new Kp;return yield Promise.all(Array.from(h.entries()).map(d=>ut(this,[d],function*([f,g]){var y,p,m,M,w,v,R;let S=new jp(f);if(e.scene.add(S),S.isBinary=(y=g.isBinary)!=null?y:!1,S.overrideBlink=(p=g.overrideBlink)!=null?p:"none",S.overrideLookAt=(m=g.overrideLookAt)!=null?m:"none",S.overrideMouth=(M=g.overrideMouth)!=null?M:"none",(w=g.morphTargetBinds)==null||w.forEach(A=>ut(this,null,function*(){var L;if(A.node===void 0||A.index===void 0)return;let x=yield $p(e,A.node),_=A.index;if(!x.every(P=>Array.isArray(P.morphTargetInfluences)&&_<P.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${g.name} attempts to index morph #${_} but not found.`);return}S.addBind(new wl({primitives:x,index:_,weight:(L=A.weight)!=null?L:1}))})),g.materialColorBinds||g.textureTransformBinds){let A=[];e.scene.traverse(L=>{let x=L.material;x&&(Array.isArray(x)?A.push(...x):A.push(x))}),(v=g.materialColorBinds)==null||v.forEach(L=>ut(this,null,function*(){A.filter(_=>{var P;let F=(P=this.parser.associations.get(_))==null?void 0:P.materials;return L.material===F}).forEach(_=>{S.addBind(new Jp({material:_,type:L.type,targetValue:new ce().fromArray(L.targetValue),targetAlpha:L.targetValue[3]}))})})),(R=g.textureTransformBinds)==null||R.forEach(L=>ut(this,null,function*(){A.filter(_=>{var P;let F=(P=this.parser.associations.get(_))==null?void 0:P.materials;return L.material===F}).forEach(_=>{var P,F;S.addBind(new em({material:_,offset:new We().fromArray((P=L.offset)!=null?P:[0,0]),scale:new We().fromArray((F=L.scale)!=null?F:[1,1])}))})}))}u.registerExpression(S)}))),u})}_v0Import(e){return ut(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new Kp,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>ut(this,null,function*(){var h;let u=c.presetName,d=u!=null&&zm.v0v1PresetNameMap[u]||null,f=d??c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${u} has duplicated entries. Ignoring the expression`);return}l.add(f);let g=new jp(f);e.scene.add(g),g.isBinary=(h=c.isBinary)!=null?h:!1,c.binds&&c.binds.forEach(p=>ut(this,null,function*(){var m;if(p.mesh===void 0||p.index===void 0)return;let M=[];if((m=i.nodes)==null||m.forEach((v,R)=>{v.mesh===p.mesh&&M.push(R)}),M.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${p.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let w=p.index;yield Promise.all(M.map(v=>ut(this,null,function*(){var R;let S=yield $p(e,v);if(!S.every(A=>Array.isArray(A.morphTargetInfluences)&&w<A.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${w}th morph but not found.`);return}g.addBind(new wl({primitives:S,index:w,weight:.01*((R=p.weight)!=null?R:100)}))})))}));let y=c.materialValues;y&&y.length!==0&&y.forEach(p=>{if(p.materialName===void 0||p.propertyName===void 0||p.targetValue===void 0)return;let m=[];e.scene.traverse(w=>{if(w.material){let v=w.material;Array.isArray(v)?m.push(...v.filter(R=>(R.name===p.materialName||R.name===p.materialName+" (Outline)")&&m.indexOf(R)===-1)):v.name===p.materialName&&m.indexOf(v)===-1&&m.push(v)}});let M=p.propertyName;m.forEach(w=>{if(M==="_MainTex_ST"){let R=new We(p.targetValue[0],p.targetValue[1]),S=new We(p.targetValue[2],p.targetValue[3]);S.y=1-S.y-R.y,g.addBind(new em({material:w,scale:R,offset:S}));return}let v=Hw[M];if(v){g.addBind(new Jp({material:w,type:v,targetValue:new ce().fromArray(p.targetValue),targetAlpha:p.targetValue[3]}));return}console.warn(M+" is not supported")})}),o.registerExpression(g)}))),o})}};Vm.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Gw=Vm;var ud=class Tr{constructor(e,t){this._firstPersonOnlyLayer=Tr.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Tr.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Tr(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Tr.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Tr.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(s=>{i.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=i[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],f=i[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let g=t[c],y=i[c];g[0]>0&&s.includes(y[0])||g[1]>0&&s.includes(y[1])||g[2]>0&&s.includes(y[2])||g[3]>0&&s.includes(y[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let i=new _r(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let s=i.geometry,r=s.getAttribute("skinIndex"),o=r instanceof go?[]:r.array,a=[];for(let y=0;y<o.length;y+=4)a.push([o[y],o[y+1],o[y+2],o[y+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof go?[]:l.array,h=[];for(let y=0;y<c.length;y+=4)h.push([c[y],c[y+1],c[y+2],c[y+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),f=this._excludeTriangles(d,h,a,t),g=[];for(let y=0;y<f;y++)g[y]=d[y];return s.setIndex(g),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new ti(e.skeleton.bones,e.skeleton.boneInverses),new be),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&i.push(o)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,i);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new It;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let s=i;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};ud.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;ud.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var tm=ud,Ww=new Set(["1.0","1.0-beta"]),Xw=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(n){this.parser=n}afterRoot(n){return ut(this,null,function*(){let e=n.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");n.userData.vrmFirstPerson=yield this._import(n,e)}})}_import(n,e){return ut(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(n,e);if(t)return t;let i=yield this._v0Import(n,e);return i||null})}_v1Import(n,e){return ut(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!Ww.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],h=yield Zp(n);return Array.from(h.entries()).forEach(([u,d])=>{var f,g;let y=(f=l?.meshAnnotations)==null?void 0:f.find(p=>p.node===u);c.push({meshes:d,type:(g=y?.type)!=null?g:"auto"})}),new tm(e,c)})}_v0Import(n,e){return ut(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield Zp(n);return Array.from(a.entries()).forEach(([l,c])=>{let h=i.nodes[l],u=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===h.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(u?.firstPersonFlag)})}),new tm(e,o)})}_convertV0FlagToV1Type(n){return n==="FirstPersonOnly"?"firstPersonOnly":n==="ThirdPersonOnly"?"thirdPersonOnly":n==="Both"?"both":"auto"}};var nm=new T,im=new T,Yw=new ae,sm=class extends It{constructor(n){super(),this.vrmHumanoid=n,this._boneAxesMap=new Map,Object.values(n.humanBones).forEach(e=>{let t=new rl(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(n=>{n.geometry.dispose(),n.material.dispose()})}updateMatrixWorld(n){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(nm,Yw,im);let i=nm.set(.1,.1,.1).divide(im);t.matrix.copy(e.node.matrixWorld).scale(i)}),super.updateMatrixWorld(n)}},Gu=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"];var qw={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};function Gm(n){return n.invert?n.invert():n.inverse(),n}var As=new T,Rs=new ae,od=class{constructor(n){this.humanBones=n,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);i&&(As.copy(i.position),Rs.copy(i.quaternion),n[t]={position:As.toArray(),rotation:Rs.toArray()})}),n}getPose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);if(!i)return;As.set(0,0,0),Rs.identity();let s=this.restPose[t];s?.position&&As.fromArray(s.position).negate(),s?.rotation&&Gm(Rs.fromArray(s.rotation)),As.add(i.position),Rs.premultiply(i.quaternion),n[t]={position:As.toArray(),rotation:Rs.toArray()}}),n}setPose(n){Object.entries(n).forEach(([e,t])=>{let i=e,s=this.getBoneNode(i);if(!s)return;let r=this.restPose[i];r&&(t?.position&&(s.position.fromArray(t.position),r.position&&s.position.add(As.fromArray(r.position))),t?.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Rs.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([n,e])=>{let t=this.getBoneNode(n);t&&(e?.position&&t.position.fromArray(e.position),e?.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(n){var e;return(e=this.humanBones[n])!=null?e:void 0}getBoneNode(n){var e,t;return(t=(e=this.humanBones[n])==null?void 0:e.node)!=null?t:null}},Wu=new T,jw=new ae,$w=new T,rm=class Wm extends od{static _setupTransforms(e){let t=new ht;t.name="VRMHumanoidRig";let i={},s={},r={},o={};Gu.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=new T,d=new ae;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(u,d,Wu),i[l]=u,s[l]=d,r[l]=h.quaternion.clone();let f=new ae;(c=h.parent)==null||c.matrixWorld.decompose(Wu,f,Wu),o[l]=f}});let a={};return Gu.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=i[l],d=l,f;for(;f==null&&(d=qw[d],d!=null);)f=i[d];let g=new ht;g.name="Normalized_"+h.name,(d?(c=a[d])==null?void 0:c.node:t).add(g),g.position.copy(u),f&&g.position.sub(f),a[l]={node:g}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:i,parentWorldRotations:s,boneRotations:r}=Wm._setupTransforms(e);super(t),this.original=e,this.root=i,this._parentWorldRotations=s,this._boneRotations=r}update(){Gu.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let i=this.getBoneNode(e),s=this._parentWorldRotations[e],r=jw.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(i.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=i.getWorldPosition($w);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},om=class Xm{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var i;this.autoUpdateHumanBones=(i=t?.autoUpdateHumanBones)!=null?i:!0,this._rawHumanBones=new od(e),this._normalizedHumanBones=new rm(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new od(e.humanBones),this._normalizedHumanBones=new rm(this._rawHumanBones),this}clone(){return new Xm(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},Zw={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},Kw=new Set(["1.0","1.0-beta"]),am={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},Jw=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(n){return ut(this,null,function*(){n.userData.vrmHumanoid=yield this._import(n)})}_import(n){return ut(this,null,function*(){let e=yield this._v1Import(n);if(e)return e;let t=yield this._v0Import(n);return t||null})}_v1Import(n){return ut(this,null,function*(){var e,t;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=i.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!Kw.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(u=>ut(this,[u],function*([d,f]){let g=d,y=f.node;if(l){let m=am[g];m!=null&&(g=m)}let p=yield this.parser.getDependency("node",y);if(p==null){console.warn(`A glTF node bound to the humanoid bone ${g} (index = ${y}) does not exist`);return}c[g]={node:p}}))));let h=new om(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let u=new sm(h);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(n){return ut(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>ut(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let u=am[l],d=u??l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:h}}))));let o=new om(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new sm(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(n){let e=Object.values(Zw).filter(t=>n[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return n}},lm=class extends et{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new De(new Float32Array(65*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(3*63),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,n=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let n=0;n<64;n++){let e=n/63*this._currentTheta;this._attrPos.setXYZ(n+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<63;n++)this._attrIndex.setXYZ(n*3,0,n+1,n+2);this._attrIndex.needsUpdate=!0}},Qw=class extends et{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new T,this._currentTail=new T,this._attrPos=new De(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},pl=new ae,cm=new ae,Mo=new T,hm=new T,um=Math.sqrt(2)/2,eb=new ae(0,0,-um,um),tb=new T(0,1,0),nb=class extends It{constructor(n){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=n;{let e=new lm;e.radius=.5;let t=new Ht({color:65280,transparent:!0,opacity:.5,side:Qt,depthTest:!1,depthWrite:!1});this._meshPitch=new Mt(e,t),this.add(this._meshPitch)}{let e=new lm;e.radius=.5;let t=new Ht({color:16711680,transparent:!0,opacity:.5,side:Qt,depthTest:!1,depthWrite:!1});this._meshYaw=new Mt(e,t),this.add(this._meshYaw)}{let e=new Qw;e.radius=.1;let t=new nn({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new xn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(n){let e=qe.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=qe.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(Mo),this.vrmLookAt.getLookAtWorldQuaternion(pl),pl.multiply(this.vrmLookAt.getFaceFrontQuaternion(cm)),this._meshYaw.position.copy(Mo),this._meshYaw.quaternion.copy(pl),this._meshPitch.position.copy(Mo),this._meshPitch.quaternion.copy(pl),this._meshPitch.quaternion.multiply(cm.setFromAxisAngle(tb,e)),this._meshPitch.quaternion.multiply(eb);let{target:i,autoUpdate:s}=this.vrmLookAt;i!=null&&s&&(i.getWorldPosition(hm).sub(Mo),this._lineTarget.geometry.tail.copy(hm),this._lineTarget.geometry.update(),this._lineTarget.position.copy(Mo)),super.updateMatrixWorld(n)}},ib=new T,sb=new T;function ad(n,e){return n.matrixWorld.decompose(ib,e,sb),e}function vl(n){return[Math.atan2(-n.z,n.x),Math.atan2(n.y,Math.sqrt(n.x*n.x+n.z*n.z))]}function dm(n){let e=Math.round(n/2/Math.PI);return n-2*Math.PI*e}var fm=new T(0,0,1),rb=new T,ob=new T,ab=new T,lb=new ae,Xu=new ae,pm=new ae,cb=new ae,Yu=new $t,Ym=class qm{constructor(e,t){this.offsetFromHeadBone=new T,this.autoUpdate=!0,this.faceFront=new T(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new ae)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new $t)}getEuler(e){return e.set(qe.DEG2RAD*this._pitch,qe.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new qm(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return ad(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(fm)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=vl(this.faceFront);return Yu.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(Yu).premultiply(cb.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(Xu),this.getFaceFrontQuaternion(pm),e.copy(fm).applyQuaternion(Xu).applyQuaternion(pm).applyEuler(this.getEuler(Yu))}lookAt(e){let t=lb.copy(this._restHeadWorldQuaternion).multiply(Gm(this.getLookAtWorldQuaternion(Xu))),i=this.getLookAtWorldPosition(ob),s=ab.copy(e).sub(i).applyQuaternion(t).normalize(),[r,o]=vl(this.faceFront),[a,l]=vl(s),c=dm(a-r),h=dm(o-l);this._yaw=qe.RAD2DEG*c,this._pitch=qe.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(rb)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Ym.EULER_ORDER="YXZ";var hb=Ym,ub=new T(0,0,1),ii=new ae,br=new ae,Pn=new $t(0,0,0,"YXZ"),_l=class{constructor(n,e,t,i,s){this.humanoid=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s,this.faceFront=new T(0,0,1),this._restQuatLeftEye=new ae,this._restQuatRightEye=new ae,this._restLeftEyeParentWorldQuat=new ae,this._restRightEyeParentWorldQuat=new ae;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),ad(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),ad(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(n,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?Pn.x=-qe.DEG2RAD*this.rangeMapVerticalDown.map(-e):Pn.x=qe.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?Pn.y=-qe.DEG2RAD*this.rangeMapHorizontalInner.map(-n):Pn.y=qe.DEG2RAD*this.rangeMapHorizontalOuter.map(n),ii.setFromEuler(Pn),this._getWorldFaceFrontQuat(br),s.quaternion.copy(br).multiply(ii).multiply(br.invert()),ii.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(ii).premultiply(ii.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?Pn.x=-qe.DEG2RAD*this.rangeMapVerticalDown.map(-e):Pn.x=qe.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?Pn.y=-qe.DEG2RAD*this.rangeMapHorizontalOuter.map(-n):Pn.y=qe.DEG2RAD*this.rangeMapHorizontalInner.map(n),ii.setFromEuler(Pn),this._getWorldFaceFrontQuat(br),r.quaternion.copy(br).multiply(ii).multiply(br.invert()),ii.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(r.quaternion).multiply(ii).premultiply(ii.invert()).multiply(this._restQuatRightEye))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=qe.RAD2DEG*n.y,t=qe.RAD2DEG*n.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(n){if(this.faceFront.distanceToSquared(ub)<.01)return n.identity();let[e,t]=vl(this.faceFront);return Pn.set(0,.5*Math.PI+e,t,"YZX"),n.setFromEuler(Pn)}};_l.type="bone";var ld=class{constructor(n,e,t,i,s){this.expressions=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s}applyYawPitch(n,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),n<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-n))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(n)))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=qe.RAD2DEG*n.y,t=qe.RAD2DEG*n.x;this.applyYawPitch(e,t)}};ld.type="expression";var mm=class{constructor(n,e){this.inputMaxValue=n,this.outputScale=e}map(n){return this.outputScale*Nm(n/this.inputMaxValue)}},db=new Set(["1.0","1.0-beta"]),ml=.01,fb=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot}afterRoot(n){return ut(this,null,function*(){let e=n.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=n.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");n.userData.vrmLookAt=yield this._import(n,e,t)}})}_import(n,e,t){return ut(this,null,function*(){if(e==null||t==null)return null;let i=yield this._v1Import(n,e,t);if(i)return i;let s=yield this._v0Import(n,e,t);return s||null})}_v1Import(n,e,t){return ut(this,null,function*(){var i,s,r;let o=this.parser.json;if(!(((i=o.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!db.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=l.lookAt;if(!h)return null;let u=h.type==="expression"?1:10,d=this._v1ImportRangeMap(h.rangeMapHorizontalInner,u),f=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,u),g=this._v1ImportRangeMap(h.rangeMapVerticalDown,u),y=this._v1ImportRangeMap(h.rangeMapVerticalUp,u),p;h.type==="expression"?p=new ld(t,d,f,g,y):p=new _l(e,d,f,g,y);let m=this._importLookAt(e,p);return m.offsetFromHeadBone.fromArray((r=h.offsetFromHeadBone)!=null?r:[0,.06,0]),m})}_v1ImportRangeMap(n,e){var t,i;let s=(t=n?.inputMaxValue)!=null?t:90,r=(i=n?.outputScale)!=null?i:e;return s<ml&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=ml),new mm(s,r)}_v0Import(n,e,t){return ut(this,null,function*(){var i,s,r,o;let l=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,u=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),g=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),y;c.lookAtTypeName==="BlendShape"?y=new ld(t,u,d,f,g):y=new _l(e,u,d,f,g);let p=this._importLookAt(e,y);return c.firstPersonBoneOffset?p.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):p.offsetFromHeadBone.set(0,.06,0),p.faceFront.set(0,0,-1),y instanceof _l&&y.faceFront.set(0,0,-1),p})}_v0ImportDegreeMap(n,e){var t,i;let s=n?.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=n?.xRange)!=null?t:90,o=(i=n?.yRange)!=null?i:e;return r<ml&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=ml),new mm(r,o)}_importLookAt(n,e){let t=new hb(n,e);if(this.helperRoot){let i=new nb(t);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return t}};function pb(n,e){return typeof n!="string"||n===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(n)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(n)||/^data:.*,.*$/i.test(n)||/^blob:.*$/i.test(n)?n:e+n)}var mb=new Set(["1.0","1.0-beta"]),gb=class{get name(){return"VRMMetaLoaderPlugin"}constructor(n,e){var t,i,s;this.parser=n,this.needThumbnailImage=(t=e?.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(i=e?.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e?.acceptV0Meta)!=null?s:!0}afterRoot(n){return ut(this,null,function*(){n.userData.vrmMeta=yield this._import(n)})}_import(n){return ut(this,null,function*(){let e=yield this._v1Import(n);if(e!=null)return e;let t=yield this._v0Import(n);return t??null})}_v1Import(n){return ut(this,null,function*(){var e,t,i;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!mb.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let u;return this.needThumbnailImage&&l.thumbnailImage!=null&&(u=(i=yield this._extractGLTFImage(l.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:u,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(n){return ut(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r??void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(n){return ut(this,null,function*(){var e;let i=(e=this.parser.json.images)==null?void 0:e[n];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image doesn't exist`),null;let s=i.uri;if(i.bufferView!=null){let o=yield this.parser.getDependency("bufferView",i.bufferView),a=new Blob([o],{type:i.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new po().loadAsync(pb(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},yb=class{constructor(n){this.scene=n.scene,this.meta=n.meta,this.humanoid=n.humanoid,this.expressionManager=n.expressionManager,this.firstPerson=n.firstPerson,this.lookAt=n.lookAt}update(n){this.humanoid.update(),this.lookAt&&this.lookAt.update(n),this.expressionManager&&this.expressionManager.update()}};var vb=class extends yb{constructor(n){super(n),this.materials=n.materials,this.springBoneManager=n.springBoneManager,this.nodeConstraintManager=n.nodeConstraintManager}update(n){super.update(n),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(n),this.materials&&this.materials.forEach(e=>{e.update&&e.update(n)})}},_b=Object.defineProperty,gm=Object.getOwnPropertySymbols,xb=Object.prototype.hasOwnProperty,Mb=Object.prototype.propertyIsEnumerable,ym=(n,e,t)=>e in n?_b(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,vm=(n,e)=>{for(var t in e||(e={}))xb.call(e,t)&&ym(n,t,e[t]);if(gm)for(var t of gm(e))Mb.call(e,t)&&ym(n,t,e[t]);return n},Ps=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),wb={"":3e3,srgb:3001};function bb(n,e){parseInt(ni,10)>=152?n.colorSpace=e:n.encoding=wb[e]}var Eb=class{get pending(){return Promise.all(this._pendings)}constructor(n,e){this._parser=n,this._materialParams=e,this._pendings=[]}assignPrimitive(n,e){e!=null&&(this._materialParams[n]=e)}assignColor(n,e,t){if(e!=null){let i=new ce().fromArray(e);t&&i.convertSRGBToLinear(),this._materialParams[n]=i}}assignTexture(n,e,t){return Ps(this,null,function*(){let i=Ps(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,n,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&bb(s,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(n,e,t){return Ps(this,null,function*(){return this.assignTexture(n,e!=null?{index:e}:void 0,t)})}},Sb=`// #define PHONG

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

}`,Tb=`// #define PHONG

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
`,Ab={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},_m={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},Rb={3e3:"",3001:"srgb"};function qu(n){return parseInt(ni,10)>=152?n.colorSpace:Rb[n.encoding]}var Cb=class extends Rn{constructor(n={}){var e;super({vertexShader:Sb,fragmentShader:Tb}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=ll,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=Ab.None,this._outlineWidthMode=_m.None,this._isOutline=!1,n.transparentWithZWrite&&(n.depthWrite=!0),delete n.transparentWithZWrite,n.fog=!0,n.lights=!0,n.clipping=!0,this.uniforms=cu.merge([oe.common,oe.normalmap,oe.emissivemap,oe.fog,oe.lights,{litFactor:{value:new ce(1,1,1)},mapUvTransform:{value:new Ne},colorAlpha:{value:1},normalMapUvTransform:{value:new Ne},shadeColorFactor:{value:new ce(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Ne},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Ne},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new ce(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Ne},parametricRimColorFactor:{value:new ce(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Ne},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new ce(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Ne},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Ne},outlineWidthFactor:{value:0},outlineColorFactor:{value:new ce(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Ne},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=n.uniforms)!=null?e:{}]),this.setValues(n),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${qu(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${qu(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${qu(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt(ni,10),s=Object.entries(vm(vm({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(n){this.uniforms.litFactor.value=n}get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}get normalMap(){return this.uniforms.normalMap.value}set normalMap(n){this.uniforms.normalMap.value=n}get normalScale(){return this.uniforms.normalScale.value}set normalScale(n){this.uniforms.normalScale.value=n}get emissive(){return this.uniforms.emissive.value}set emissive(n){this.uniforms.emissive.value=n}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(n){this.uniforms.emissiveIntensity.value=n}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(n){this.uniforms.emissiveMap.value=n}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(n){this.uniforms.shadeColorFactor.value=n}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(n){this.uniforms.shadeMultiplyTexture.value=n}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(n){this.uniforms.shadingShiftFactor.value=n}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(n){this.uniforms.shadingShiftTexture.value=n}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(n){this.uniforms.shadingShiftTextureScale.value=n}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(n){this.uniforms.shadingToonyFactor.value=n}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(n){this.uniforms.giEqualizationFactor.value=n}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(n){this.uniforms.matcapFactor.value=n}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(n){this.uniforms.matcapTexture.value=n}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(n){this.uniforms.parametricRimColorFactor.value=n}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(n){this.uniforms.rimMultiplyTexture.value=n}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(n){this.uniforms.rimLightingMixFactor.value=n}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(n){this.uniforms.parametricRimFresnelPowerFactor.value=n}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(n){this.uniforms.parametricRimLiftFactor.value=n}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(n){this.uniforms.outlineWidthMultiplyTexture.value=n}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(n){this.uniforms.outlineWidthFactor.value=n}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(n){this.uniforms.outlineColorFactor.value=n}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(n){this.uniforms.outlineLightingMixFactor.value=n}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(n){this.uniforms.uvAnimationMaskTexture.value=n}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(n){this.uniforms.uvAnimationScrollXOffset.value=n}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(n){this.uniforms.uvAnimationScrollYOffset.value=n}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(n){this.uniforms.uvAnimationRotationPhase.value=n}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(n){this._ignoreVertexColor=n,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(n){this._v0CompatShade=n,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(n){this._debugMode=n,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(n){this._outlineWidthMode=n,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(n){this._isOutline=n,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(n){this._uploadUniformsWorkaround(),this._updateUVAnimation(n)}copy(n){return super.copy(n),this.map=n.map,this.normalMap=n.normalMap,this.emissiveMap=n.emissiveMap,this.shadeMultiplyTexture=n.shadeMultiplyTexture,this.shadingShiftTexture=n.shadingShiftTexture,this.matcapTexture=n.matcapTexture,this.rimMultiplyTexture=n.rimMultiplyTexture,this.outlineWidthMultiplyTexture=n.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=n.uvAnimationMaskTexture,this.normalMapType=n.normalMapType,this.uvAnimationScrollXSpeedFactor=n.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=n.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=n.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=n.ignoreVertexColor,this.v0CompatShade=n.v0CompatShade,this.debugMode=n.debugMode,this.outlineWidthMode=n.outlineWidthMode,this.isOutline=n.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(n){this.uniforms.uvAnimationScrollXOffset.value+=n*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=n*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=n*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let n=parseInt(ni,10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:n,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===_m.ScreenCoordinates}}_updateTextureMatrix(n,e){n.value&&(n.value.matrixAutoUpdate&&n.value.updateMatrix(),e.value.copy(n.value.matrix))}},Ib=new Set(["1.0","1.0-beta"]),jm=class xl{get name(){return xl.EXTENSION_NAME}constructor(e,t={}){var i,s,r,o;this.parser=e,this.materialType=(i=t.materialType)!=null?i:Cb,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Ps(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Ps(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){return Ps(this,null,function*(){var t;let i=this.parser,r=(t=i.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield i.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let h=l.children[c],u=o[c].material;u!=null&&this._setupPrimitive(h,u)}}return a})}_removeUnlitExtensionIfMToonExists(){let i=this.parser.json.materials;i?.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[xl.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!Ib.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${xl.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Ps(this,null,function*(){var i;delete t.metalness,delete t.roughness;let s=new Eb(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)==null?void 0:i.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let s=this._parseRenderOrder(i);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof tn)||!this._shouldGenerateOutline(t))return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=Bt,e.material.push(i);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(s=>i.add(s)):i.add(t);for(let s of i)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};jm.EXTENSION_NAME="VRMC_materials_mtoon";var Pb=jm,Lb=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),$m=class cd{get name(){return cd.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return Lb(this,null,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=i.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[cd.EXTENSION_NAME];if(a!=null)return a}};$m.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var Db=$m,kb=Object.defineProperty,Nb=Object.defineProperties,Ub=Object.getOwnPropertyDescriptors,xm=Object.getOwnPropertySymbols,Ob=Object.prototype.hasOwnProperty,Fb=Object.prototype.propertyIsEnumerable,Mm=(n,e,t)=>e in n?kb(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,si=(n,e)=>{for(var t in e||(e={}))Ob.call(e,t)&&Mm(n,t,e[t]);if(xm)for(var t of xm(e))Fb.call(e,t)&&Mm(n,t,e[t]);return n},wm=(n,e)=>Nb(n,Ub(e)),Bb=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())});function Er(n){return Math.pow(n,2.2)}var Hb=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(n){var e;this.parser=n,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return Bb(this,null,function*(){var n;let e=this.parser.json,t=(n=e.extensions)==null?void 0:n.VRM,i=t?.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(n,e){var t,i,s,r,o,a,l,c,h,u,d,f,g,y,p,m,M,w,v,R,S,A,L,x,_,P,F,O,W,Y,H,$,G,ee,ne,ge,He,je,q,te,ye,ue,Oe,Ge,Qe,bt,st,Rt,U,rn,tt,nt,Ue,vt,ke;let C=(i=(t=n.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?i:!1,B=((s=n.floatProperties)==null?void 0:s._ZWrite)===1&&C,K=this._v0ParseRenderQueue(n),Q=(o=(r=n.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,j=C?"BLEND":Q?"MASK":"OPAQUE",Ee=Q?(l=(a=n.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,_e=((h=(c=n.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,Ke=this._portTextureTransform(n),ie=((d=(u=n.vectorProperties)==null?void 0:u._Color)!=null?d:[1,1,1,1]).map((N,re)=>re===3?N:Er(N)),xe=(f=n.textureProperties)==null?void 0:f._MainTex,Fe=xe!=null?{index:xe,extensions:si({},Ke)}:void 0,Ve=(y=(g=n.floatProperties)==null?void 0:g._BumpScale)!=null?y:1,Me=(p=n.textureProperties)==null?void 0:p._BumpMap,rt=Me!=null?{index:Me,scale:Ve,extensions:si({},Ke)}:void 0,$e=((M=(m=n.vectorProperties)==null?void 0:m._EmissionColor)!=null?M:[0,0,0,1]).map(Er),gt=(w=n.textureProperties)==null?void 0:w._EmissionMap,D=gt!=null?{index:gt,extensions:si({},Ke)}:void 0,de=((R=(v=n.vectorProperties)==null?void 0:v._ShadeColor)!=null?R:[.97,.81,.86,1]).map(Er),X=(S=n.textureProperties)==null?void 0:S._ShadeTexture,J=X!=null?{index:X,extensions:si({},Ke)}:void 0,fe=(L=(A=n.floatProperties)==null?void 0:A._ShadeShift)!=null?L:0,he=(_=(x=n.floatProperties)==null?void 0:x._ShadeToony)!=null?_:.9;he=qe.lerp(he,1,.5+.5*fe),fe=-fe-(1-he);let Xe=(F=(P=n.floatProperties)==null?void 0:P._IndirectLightIntensity)!=null?F:.1,Ct=Xe?1-Xe:void 0,Ut=(O=n.textureProperties)==null?void 0:O._SphereAdd,ft=Ut!=null?[1,1,1]:void 0,mn=Ut!=null?{index:Ut}:void 0,Un=(Y=(W=n.floatProperties)==null?void 0:W._RimLightingMix)!=null?Y:0,Br=(H=n.textureProperties)==null?void 0:H._RimTexture,qo=Br!=null?{index:Br,extensions:si({},Ke)}:void 0,ci=((G=($=n.vectorProperties)==null?void 0:$._RimColor)!=null?G:[0,0,0,1]).map(Er),Hr=(ne=(ee=n.floatProperties)==null?void 0:ee._RimFresnelPower)!=null?ne:1,jo=(He=(ge=n.floatProperties)==null?void 0:ge._RimLift)!=null?He:0,$o=["none","worldCoordinates","screenCoordinates"][(q=(je=n.floatProperties)==null?void 0:je._OutlineWidthMode)!=null?q:0],Di=(ye=(te=n.floatProperties)==null?void 0:te._OutlineWidth)!=null?ye:0;Di=.01*Di;let Vr=(ue=n.textureProperties)==null?void 0:ue._OutlineWidthTexture,Os=Vr!=null?{index:Vr,extensions:si({},Ke)}:void 0,Zo=((Ge=(Oe=n.vectorProperties)==null?void 0:Oe._OutlineColor)!=null?Ge:[0,0,0]).map(Er),nc=((bt=(Qe=n.floatProperties)==null?void 0:Qe._OutlineColorMode)!=null?bt:0)===1?(Rt=(st=n.floatProperties)==null?void 0:st._OutlineLightingMix)!=null?Rt:1:0,Ko=(U=n.textureProperties)==null?void 0:U._UvAnimMaskTexture,ic=Ko!=null?{index:Ko,extensions:si({},Ke)}:void 0,E=(tt=(rn=n.floatProperties)==null?void 0:rn._UvAnimScrollX)!=null?tt:0,k=(Ue=(nt=n.floatProperties)==null?void 0:nt._UvAnimScrollY)!=null?Ue:0;k!=null&&(k=-k);let V=(ke=(vt=n.floatProperties)==null?void 0:vt._UvAnimRotation)!=null?ke:0,z={specVersion:"1.0",transparentWithZWrite:B,renderQueueOffsetNumber:K,shadeColorFactor:de,shadeMultiplyTexture:J,shadingShiftFactor:fe,shadingToonyFactor:he,giEqualizationFactor:Ct,matcapFactor:ft,matcapTexture:mn,rimLightingMixFactor:Un,rimMultiplyTexture:qo,parametricRimColorFactor:ci,parametricRimFresnelPowerFactor:Hr,parametricRimLiftFactor:jo,outlineWidthMode:$o,outlineWidthFactor:Di,outlineWidthMultiplyTexture:Os,outlineColorFactor:Zo,outlineLightingMixFactor:nc,uvAnimationMaskTexture:ic,uvAnimationScrollXSpeedFactor:E,uvAnimationScrollYSpeedFactor:k,uvAnimationRotationSpeedFactor:V};return wm(si({},e),{pbrMetallicRoughness:{baseColorFactor:ie,baseColorTexture:Fe},normalTexture:rt,emissiveTexture:D,emissiveFactor:$e,alphaMode:j,alphaCutoff:Ee,doubleSided:_e,extensions:{VRMC_materials_mtoon:z}})}_parseV0UnlitProperties(n,e){var t,i,s,r,o;let a=n.shader==="VRM/UnlitTransparentZWrite",l=n.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(n),h=n.shader==="VRM/UnlitCutout",u=l?"BLEND":h?"MASK":"OPAQUE",d=h?(i=(t=n.floatProperties)==null?void 0:t._Cutoff)!=null?i:.5:void 0,f=this._portTextureTransform(n),g=((r=(s=n.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(Er),y=(o=n.textureProperties)==null?void 0:o._MainTex,p=y!=null?{index:y,extensions:si({},f)}:void 0,m={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:g,shadeMultiplyTexture:p};return wm(si({},e),{pbrMetallicRoughness:{baseColorFactor:g,baseColorTexture:p},alphaMode:u,alphaCutoff:d,extensions:{VRMC_materials_mtoon:m}})}_portTextureTransform(n){var e,t,i,s,r;let o=(e=n.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o?.[0])!=null?t:0,(i=o?.[1])!=null?i:0],l=[(s=o?.[2])!=null?s:1,(r=o?.[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(n){var e,t;let i=n.shader==="VRM/UnlitTransparentZWrite",s=((e=n.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||i,r=((t=n.floatProperties)==null?void 0:t._ZWrite)===1||i,o=0;if(s){let a=n.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(n){let e=new Set,t=new Set;n.forEach(i=>{var s,r;let o=i.shader==="VRM/UnlitTransparentZWrite",a=((s=i.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||o,l=((r=i.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=i.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((i,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(i,r)}),Array.from(t).sort().forEach((i,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(i,r)})}},bm=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),ts=new T,ju=class extends It{constructor(n){super(),this._attrPosition=new De(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(Dp);let e=new et;e.setAttribute("position",this._attrPosition);let t=new nn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new ji(e,t),this.add(this._line),this.constraint=n}updateMatrixWorld(n){ts.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,ts.x,ts.y,ts.z),this.constraint.source&&ts.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,ts.x,ts.y,ts.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(n)}};function Em(n,e){return e.set(n.elements[12],n.elements[13],n.elements[14])}var Vb=new T,zb=new T;function Gb(n,e){return n.decompose(Vb,e,zb),e}function bl(n){return n.invert?n.invert():n.inverse(),n}var dd=class{constructor(n,e){this.destination=n,this.source=e,this.weight=1}},Wb=new T,Xb=new T,Yb=new T,qb=new ae,jb=new ae,$b=new ae,Zb=class extends dd{get aimAxis(){return this._aimAxis}set aimAxis(n){this._aimAxis=n,this._v3AimAxis.set(n==="PositiveX"?1:n==="NegativeX"?-1:0,n==="PositiveY"?1:n==="NegativeY"?-1:0,n==="PositiveZ"?1:n==="NegativeZ"?-1:0)}get dependencies(){let n=new Set([this.source]);return this.destination.parent&&n.add(this.destination.parent),n}constructor(n,e){super(n,e),this._aimAxis="PositiveX",this._v3AimAxis=new T(1,0,0),this._dstRestQuat=new ae}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let n=qb.identity(),e=jb.identity();this.destination.parent&&(Gb(this.destination.parent.matrixWorld,n),bl(e.copy(n)));let t=Wb.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(n),i=Em(this.source.matrixWorld,Xb).sub(Em(this.destination.matrixWorld,Yb)).normalize(),s=$b.setFromUnitVectors(t,i).premultiply(e).multiply(n).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};function Kb(n,e){let t=[n],i=n.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}var Jb=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(n){this._constraints.add(n);let e=this._objectConstraintsMap.get(n.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(n.destination,e)),e.add(n)}deleteConstraint(n){this._constraints.delete(n),this._objectConstraintsMap.get(n.destination).delete(n)}setInitState(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.setInitState())}update(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.update())}_processConstraint(n,e,t,i){if(t.has(n))return;if(e.has(n))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(n);let s=n.dependencies;for(let r of s)Kb(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,i)});i(n),t.add(n)}},Qb=new ae,eE=new ae,tE=class extends dd{get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._dstRestQuat=new ae,this._invSrcRestQuat=new ae}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),bl(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let n=Qb.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=eE.copy(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},nE=new T,iE=new ae,sE=new ae,rE=class extends dd{get rollAxis(){return this._rollAxis}set rollAxis(n){this._rollAxis=n,this._v3RollAxis.set(n==="X"?1:0,n==="Y"?1:0,n==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._rollAxis="X",this._v3RollAxis=new T(1,0,0),this._dstRestQuat=new ae,this._invDstRestQuat=new ae,this._invSrcRestQuatMulDstRestQuat=new ae}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),bl(this._invDstRestQuat.copy(this._dstRestQuat)),bl(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let n=iE.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=nE.copy(this._v3RollAxis).applyQuaternion(n),i=sE.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},oE=new Set(["1.0","1.0-beta"]),Zm=class Eo{get name(){return Eo.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return bm(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return bm(this,null,function*(){var t;let i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf(Eo.EXTENSION_NAME))!==-1))return null;let r=new Jb,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let h=i.nodes[l],u=(c=h?.extensions)==null?void 0:c[Eo.EXTENSION_NAME];if(u==null)return;let d=u.specVersion;if(!oE.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${Eo.EXTENSION_NAME} specVersion "${d}"`);return}let f=u.constraint;if(f.roll!=null){let g=this._importRollConstraint(a,o,f.roll);r.addConstraint(g)}else if(f.aim!=null){let g=this._importAimConstraint(a,o,f.aim);r.addConstraint(g)}else if(f.rotation!=null){let g=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(g)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,i){let{source:s,rollAxis:r,weight:o}=i,a=t[s],l=new rE(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new ju(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:s,aimAxis:r,weight:o}=i,a=t[s],l=new Zb(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new ju(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:s,weight:r}=i,o=t[s],a=new tE(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new ju(a);this.helperRoot.add(l)}return a}};Zm.EXTENSION_NAME="VRMC_node_constraint";var aE=Zm,gl=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),fd=class{},$u=new T,Cs=new T,Km=class extends fd{get type(){return"capsule"}constructor(n){var e,t,i,s;super(),this.offset=(e=n?.offset)!=null?e:new T(0,0,0),this.tail=(t=n?.tail)!=null?t:new T(0,0,0),this.radius=(i=n?.radius)!=null?i:0,this.inside=(s=n?.inside)!=null?s:!1}calculateCollision(n,e,t,i){$u.setFromMatrixPosition(n),Cs.subVectors(this.tail,this.offset).applyMatrix4(n),Cs.sub($u);let s=Cs.lengthSq();i.copy(e).sub($u);let r=Cs.dot(i);r<=0||(s<=r||Cs.multiplyScalar(r/s),i.sub(Cs));let o=i.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(i.multiplyScalar(1/o),this.inside&&i.negate()),a}},Zu=new T,Sm=new Ne,Jm=class extends fd{get type(){return"plane"}constructor(n){var e,t;super(),this.offset=(e=n?.offset)!=null?e:new T(0,0,0),this.normal=(t=n?.normal)!=null?t:new T(0,0,1)}calculateCollision(n,e,t,i){i.setFromMatrixPosition(n),i.negate().add(e),Sm.getNormalMatrix(n),Zu.copy(this.normal).applyNormalMatrix(Sm).normalize();let s=i.dot(Zu)-t;return i.copy(Zu),s}},lE=new T,Qm=class extends fd{get type(){return"sphere"}constructor(n){var e,t,i;super(),this.offset=(e=n?.offset)!=null?e:new T(0,0,0),this.radius=(t=n?.radius)!=null?t:0,this.inside=(i=n?.inside)!=null?i:!1}calculateCollision(n,e,t,i){i.subVectors(e,lE.setFromMatrixPosition(n));let s=i.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(i.multiplyScalar(1/s),this.inside&&i.negate()),r}},ri=new T,cE=class extends et{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new T,this._currentTail=new T,this._shape=n,this._attrPos=new De(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0);let t=ri.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),n=!0),n&&this._buildPosition()}_buildPosition(){ri.copy(this._currentTail).sub(this._currentOffset);let n=ri.length()/this._currentRadius;for(let i=0;i<=16;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+i,n+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+i,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+i,n+Math.sin(s),0,Math.cos(s))}for(let i=0;i<32;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+i,n,Math.sin(s),Math.cos(s))}let e=Math.atan2(ri.y,Math.sqrt(ri.x*ri.x+ri.z*ri.z)),t=-Math.atan2(ri.z,ri.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<34;n++){let e=(n+1)%34;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(68+n*2,34+n,34+e)}for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(136+n*2,68+n,68+e),this._attrIndex.setXY(200+n*2,100+n,100+e)}this._attrIndex.needsUpdate=!0}},hE=class extends et{constructor(n){super(),this.worldScale=1,this._currentOffset=new T,this._currentNormal=new T,this._shape=n,this._attrPos=new De(new Float32Array(6*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},uE=class extends et{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new T,this._shape=n,this._attrPos=new De(new Float32Array(32*3*3),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(64*3),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.needsUpdate=!0}},dE=new T,Ku=class extends It{constructor(n){if(super(),this.matrixAutoUpdate=!1,this.collider=n,this.collider.shape instanceof Qm)this._geometry=new uE(this.collider.shape);else if(this.collider.shape instanceof Km)this._geometry=new cE(this.collider.shape);else if(this.collider.shape instanceof Jm)this._geometry=new hE(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new nn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new xn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=dE.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},fE=class extends et{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new T,this._springBone=n,this._attrPos=new De(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},pE=new T,mE=class extends It{constructor(n){super(),this.matrixAutoUpdate=!1,this.springBone=n,this._geometry=new fE(this.springBone);let e=new nn({color:16776960,depthTest:!1,depthWrite:!1});this._line=new xn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=pE.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},gE=new T(1,0,0),yE=new T(0,1,0),vE=new T(0,-1,0),Ju=new ae,pd=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new ae,this._totalRotationCache=new ae,this._totalRotationInvCache=new ae}internalPrecalcRotation(n,e){e.equals(vE)?Ju.setFromAxisAngle(gE,Math.PI):Ju.setFromUnitVectors(yE,e),this._totalRotationCache.copy(n).multiply(Ju).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},_E=Math.sqrt(Number.EPSILON),eg=class extends pd{constructor(n){var e,t;super(),this.angle=qe.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new ae}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(n.y<e){t=!0;let i=1-n.y*n.y;if(i<_E)n.x=0,n.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/i);n.x*=s,n.z*=s}n.y=e}return n.applyQuaternion(this._totalRotationCache),t}},Ml=4,cn=4*Ml,xE=class extends et{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new De(new Float32Array(3*(cn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(2*(cn+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){let n=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<cn;t++){let i=2*Math.PI*(t/cn);this._attrPos.setXYZ(t,e*Math.cos(i),n,e*Math.sin(i))}this._attrPos.setXYZ(cn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<cn;n++){let e=(n+1)%cn;this._attrIndex.setXY(n*2,n,e)}this._attrIndex.setXY(cn*2,cn,0),this._attrIndex.setXY(cn*2+2,cn,Ml),this._attrIndex.setXY(cn*2+4,cn,2*Ml),this._attrIndex.setXY(cn*2+6,cn,3*Ml),this._attrIndex.needsUpdate=!0}},ME=Math.sqrt(Number.EPSILON),tg=class extends pd{constructor(n){var e,t;super(),this.angle=qe.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new ae}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t=n.y*n.y+n.z*n.z;if(t<ME)e=!0,n.set(0,1,0);else{if(n.x!==0){e=!0;let s=1/Math.sqrt(t);n.set(0,n.y*s,n.z*s)}let i=Math.cos(this.angle);if(n.y<i){e=!0;let s=Math.sqrt(1-i*i),r=n.z<0?-1:1;n.y=i,n.z=s*r}}return n.applyQuaternion(this._totalRotationCache),e}},qn=17,wE=class extends et{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new De(new Float32Array(3*(qn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(2*(qn+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<qn;n++){let e=this._currentAngle*(2*(n/(qn-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(qn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<qn-1;n++)this._attrIndex.setXY(n*2,n,n+1);this._attrIndex.setXY(qn*2-2,qn-1,qn),this._attrIndex.setXY(qn*2,qn,0),this._attrIndex.needsUpdate=!0}},Tm=Math.sqrt(Number.EPSILON),ng=class extends pd{constructor(n){var e,t,i;super(),this.pitch=qe.clamp((e=n?.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=qe.clamp((t=n?.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(i=n?.rotation)!=null?i:new ae}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t;n.y<-1+Tm?t=Math.PI:Math.abs(n.x)>1-Tm?t=0:t=Math.atan2(n.z,n.y);let i=Math.asin(qe.clamp(n.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(i)>this.yaw&&(e=!0,i=this.yaw*Math.sign(i));let s=Math.cos(i),r=Math.sin(i);return n.set(r,s*Math.cos(t),s*Math.sin(t)),n.applyQuaternion(this._totalRotationCache),e}},Be=17,bE=class extends et{constructor(n){super(),this._limit=n,this._currentPitch=n.pitch,this._currentYaw=n.yaw,this._attrPos=new De(new Float32Array(3*(Be+4*(Be-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new De(new Uint16Array(2*(5*(Be-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,n=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<Be;n++){let e=this._currentPitch*(2*(n/(Be-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}{let n=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<Be-1;t++){let i=this._currentPitch*(2*(t/(Be-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(Be+t,e,n*s,n*r),this._attrPos.setXYZ(Be+2*(Be-1)+t,-e,n*s,-n*r)}}{let n=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<Be-1;t++){let i=this._currentYaw*(2*(t/(Be-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(Be+Be-1+t,-r,s*n,s*e),this._attrPos.setXYZ(Be+3*(Be-1)+t,r,s*n,-s*e)}}this._attrPos.setXYZ(Be+4*(Be-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Be-1;n++)this._attrIndex.setXY(n*2,n,n+1);for(let n=0;n<4*(Be-1);n++){let e=(n+1)%(4*(Be-1));this._attrIndex.setXY(2*(Be-1+n),Be+n,Be+e)}this._attrIndex.setXY(2*(5*(Be-1)),Be+4*(Be-1),0),this._attrIndex.setXY(2*(5*(Be-1)+1),Be+4*(Be-1),Be-1),this._attrIndex.setXY(2*(5*(Be-1)+2),Be+4*(Be-1),Be),this._attrIndex.setXY(2*(5*(Be-1)+3),Be+4*(Be-1),Be+(Be-1)),this._attrIndex.setXY(2*(5*(Be-1)+4),Be+4*(Be-1),Be+2*(Be-1)),this._attrIndex.setXY(2*(5*(Be-1)+5),Be+4*(Be-1),Be+3*(Be-1)),this._attrIndex.needsUpdate=!0}},Am=new T,Rm=new T,Qu=class extends It{constructor(n,e){if(super(),this.matrixAutoUpdate=!1,this.limit=n,this.joint=e,this.limit instanceof eg)this._geometry=new xE(this.limit);else if(this.limit instanceof tg)this._geometry=new wE(this.limit);else if(this.limit instanceof ng)this._geometry=new bE(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new nn({color:65535,depthTest:!1,depthWrite:!1});this._line=new xn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(Am),Rm.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(Am,this.limit.internalTotalRotationCache,Rm),this._geometry.update(),super.updateMatrixWorld(n)}},ed=class extends ht{constructor(n){super(),this.colliderMatrix=new be,this.shape=n}updateWorldMatrix(n,e){super.updateWorldMatrix(n,e),EE(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function EE(n,e,t){let i=e.elements;n.copy(e),t&&(n.elements[12]=i[0]*t.x+i[4]*t.y+i[8]*t.z+i[12],n.elements[13]=i[1]*t.x+i[5]*t.y+i[9]*t.z+i[13],n.elements[14]=i[2]*t.x+i[6]*t.y+i[10]*t.z+i[14])}var SE=new be;function TE(n){return n.invert?n.invert():n.getInverse(SE.copy(n)),n}var AE=class{constructor(n){this._inverseCache=new be,this._shouldUpdateInverse=!0,this.matrix=n;let e={set:(t,i,s)=>(this._shouldUpdateInverse=!0,t[i]=s,!0)};this._originalElements=n.elements,n.elements=new Proxy(n.elements,e)}get inverse(){return this._shouldUpdateInverse&&(TE(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},RE=new T,CE=new T;function IE(n,e){return n.matrixWorld.decompose(RE,e,CE),e}var td=new be,Sr=new T,wo=new T,yl=new ae,nd=new be,Cm=new be,bo=new T,Is=new T,PE=class{constructor(n,e,t={},i=[]){this._currentTail=new T,this._prevTail=new T,this._boneAxis=new T,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new be,this._initialLocalRotation=new ae,this._initialLocalChildPosition=new T;var s,r,o,a,l,c;this.bone=n,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new T(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let n=new Set,e=this.bone.parent;e&&n.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++)n.add(this.colliderGroups[t].colliders[i]);return n}get center(){return this._center}set center(n){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=n,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new AE(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:td}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail)}update(n){var e;if(n<=0)return;this._calcWorldSpaceBoneLength(),nd.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),Cm.copy(nd).invert(),bo.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?IE(this.bone.parent,yl):yl.identity(),yl.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(yl,this._boneAxis));let t=wo.copy(this._boneAxis).transformDirection(nd);Is.copy(this._currentTail).add(Sr.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*n).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*n),Is.sub(bo).normalize(),(e=this.limit)==null||e.calculateLimit(Is),Is.multiplyScalar(this._worldSpaceBoneLength).add(bo),this._collision(Is),this._prevTail.copy(this._currentTail),this._currentTail.copy(Is).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,Sr.copy(Is).applyMatrix4(Cm).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(n){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++){let s=this.colliderGroups[t].colliders[i],r=s.shape.calculateCollision(s.colliderMatrix,n,this.settings.hitRadius,Sr);r<0&&(n.addScaledVector(Sr,-r),n.sub(bo).normalize(),(e=this.limit)==null||e.calculateLimit(n),n.multiplyScalar(this._worldSpaceBoneLength).add(bo))}}_calcWorldSpaceBoneLength(){Sr.setFromMatrixPosition(this.bone.matrixWorld),this.child?wo.setFromMatrixPosition(this.child.matrixWorld):(wo.copy(this._initialLocalChildPosition),wo.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Sr.sub(wo).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:td}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:td}};function LE(n,e){let t=[],i=n;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function hd(n,e){n.children.forEach(t=>{e(t)||hd(t,e)})}function DE(n){var e;let t=new Map;for(let i of n){let s=i;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===n.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}var Im=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let n=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{n.add(t)})}),Array.from(n)}get colliders(){let n=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{n.add(t)})}),Array.from(n)}addJoint(n){this._joints.add(n);let e=this._objectSpringBonesMap.get(n.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(n.bone,e)),e.add(n),this._isSortedJointsDirty=!0}addSpringBone(n){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(n)}deleteJoint(n){this._joints.delete(n),this._objectSpringBonesMap.get(n.bone).delete(n),this._isSortedJointsDirty=!0}deleteSpringBone(n){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(n)}setInitState(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(n){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(n),hd(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let n=[],e=new Set,t=new Set,i=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,n,i);this._sortedJoints=n;let s=DE(i);this._ancestors=[],s&&(this._ancestors.push(s),hd(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(n,e,t,i,s){if(t.has(n))return;if(e.has(n)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(n);let r=n.dependencies;for(let o of r){let a=!1,l=null;LE(o,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let u of h)a=!0,this._insertJointSort(u,e,t,i,s);else a||(l=c)}),l&&s.add(l)}i.push(n),t.add(n)}_relevantChildrenUpdated(n){var e,t;return((t=(e=this._objectSpringBonesMap.get(n))==null?void 0:e.size)!=null?t:0)>0?!0:(n.updateWorldMatrix(!1,!1),!1)}},Pm="VRMC_springBone_extended_collider",id="VRMC_springBone_limit",kE=new Set(["1.0","1.0-beta"]),NE=new Set(["1.0"]),UE=new Set(["1.0","1.0-draft"]),ig=class Ar{get name(){return Ar.EXTENSION_NAME}constructor(e,t){var i,s;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(i=t?.useExtendedColliders)!=null?i:!0,this.useLimits=(s=t?.useLimits)!=null?s:!0}afterRoot(e){return gl(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return gl(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let i=yield this._v0Import(e);return i??null})}_v1Import(e){return gl(this,null,function*(){var t,i,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Ar.EXTENSION_NAME))!==-1))return null;let c=new Im,h=yield e.parser.getDependencies("node"),u=(i=a.extensions)==null?void 0:i[Ar.EXTENSION_NAME];if(!u)return null;let d=u.specVersion;if(!kE.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Ar.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=u.colliders)==null?void 0:s.map((y,p)=>{var m,M,w,v,R,S,A,L,x,_,P,F,O,W,Y;let H=h[y.node];if(H==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} attempted to reference a node #${y.node} but not found. Skipping the collider`),null;let $=y.shape,G=(m=y.extensions)==null?void 0:m[Pm];if(this.useExtendedColliders&&G!=null){let ee=G.specVersion;if(!NE.has(ee))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Pm} specVersion "${ee}". Fallbacking to the ${Ar.EXTENSION_NAME} definition`);else{let ne=G.shape;if(ne.sphere)return this._importSphereCollider(H,{offset:new T().fromArray((M=ne.sphere.offset)!=null?M:[0,0,0]),radius:(w=ne.sphere.radius)!=null?w:0,inside:(v=ne.sphere.inside)!=null?v:!1});if(ne.capsule)return this._importCapsuleCollider(H,{offset:new T().fromArray((R=ne.capsule.offset)!=null?R:[0,0,0]),radius:(S=ne.capsule.radius)!=null?S:0,tail:new T().fromArray((A=ne.capsule.tail)!=null?A:[0,0,0]),inside:(L=ne.capsule.inside)!=null?L:!1});if(ne.plane)return this._importPlaneCollider(H,{offset:new T().fromArray((x=ne.plane.offset)!=null?x:[0,0,0]),normal:new T().fromArray((_=ne.plane.normal)!=null?_:[0,0,1])})}}if($.sphere)return this._importSphereCollider(H,{offset:new T().fromArray((P=$.sphere.offset)!=null?P:[0,0,0]),radius:(F=$.sphere.radius)!=null?F:0,inside:!1});if($.capsule)return this._importCapsuleCollider(H,{offset:new T().fromArray((O=$.capsule.offset)!=null?O:[0,0,0]),radius:(W=$.capsule.radius)!=null?W:0,tail:new T().fromArray((Y=$.capsule.tail)!=null?Y:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} has no valid shape. Skipping the collider`)}),g=(r=u.colliderGroups)==null?void 0:r.map((y,p)=>{var m;return{colliders:((m=y.colliders)!=null?m:[]).map(w=>{let v=f?.[w];return v??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${p} attempted to reference a collider #${w} but not found. Skipping the collider`),null)}).filter(w=>w!=null),name:y.name}});return(o=u.springs)==null||o.forEach((y,p)=>{var m;let M=y.joints;if(M==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} has no joints. Skipping the spring`);return}let w=(m=y.colliderGroups)==null?void 0:m.map(S=>{let A=g?.[S];return A??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} attempted to reference a collider group #${S} but not found. Skipping the collider group`),null)}).filter(S=>S!=null),v=y.center!=null?h[y.center]:void 0,R;M.forEach(S=>{if(R){let A=R.node,L=h[A],x=S.node,_=h[x],P={hitRadius:R.hitRadius,dragForce:R.dragForce,gravityPower:R.gravityPower,stiffness:R.stiffness,gravityDir:R.gravityDir!=null?new T().fromArray(R.gravityDir):void 0},F=this._importJoint(L,_,P,w);v&&(F.center=v);let O=this._tryImportLimitFromSchema(F,R);O&&(F.limit=O),c.addJoint(F)}R=S})}),c.setInitState(),c})}_v0Import(e){return gl(this,null,function*(){var t,i,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(i=r.extensions)==null?void 0:i.VRM,l=a?.secondaryAnimation;if(!l)return null;let c=l?.boneGroups;if(!c)return null;let h=new Im,u=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,g)=>{var y;let p=u[f.node];return p==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((y=f.colliders)!=null?y:[]).map((M,w)=>{var v,R,S;let A=new T(0,0,0);return M.offset&&A.set((v=M.offset.x)!=null?v:0,(R=M.offset.y)!=null?R:0,M.offset.z?-M.offset.z:0),this._importSphereCollider(p,{offset:A,radius:(S=M.radius)!=null?S:0,inside:!1})})}});return c?.forEach((f,g)=>{let y=f.bones;y&&y.forEach(p=>{var m,M,w,v;let R=u[p];if(R==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${g} attempted to reference a node #${p} but not found. Skipping the node`);return}let S=new T;f.gravityDir?S.set((m=f.gravityDir.x)!=null?m:0,(M=f.gravityDir.y)!=null?M:0,(w=f.gravityDir.z)!=null?w:0):S.set(0,-1,0);let A=f.center!=null?u[f.center]:void 0,L={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:S},x=(v=f.colliderGroups)==null?void 0:v.map(_=>{let P=d?.[_];return P??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${_} but not found. Skipping the collider group`),null)}).filter(_=>_!=null);R.traverse(_=>{var P;let F=(P=_.children[0])!=null?P:null,O=this._importJoint(_,F,L,x);A&&(O.center=A),h.addJoint(O)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,i,s){let r=new PE(e,t,i,s);if(this.jointHelperRoot){let o=new mE(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let i=new Qm(t),s=new ed(i);if(e.add(s),this.colliderHelperRoot){let r=new Ku(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let i=new Km(t),s=new ed(i);if(e.add(s),this.colliderHelperRoot){let r=new Ku(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let i=new Jm(t),s=new ed(i);if(e.add(s),this.colliderHelperRoot){let r=new Ku(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let i=new eg(t);if(this.limitHelperRoot){let s=new Qu(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitHinge(e,t){let i=new tg(t);if(this.limitHelperRoot){let s=new Qu(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitSpherical(e,t){let i=new ng(t);if(this.limitHelperRoot){let s=new Qu(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_tryImportLimitFromSchema(e,t){var i,s,r,o;if(!this.useLimits)return;let a=(i=t.extensions)==null?void 0:i[id];if(a!=null){let l=a.specVersion;if(!UE.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${id} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${id}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new ae().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new ae().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new ae().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};ig.EXTENSION_NAME="VRMC_springBone";var OE=ig,sg=class{get name(){return"VRMLoaderPlugin"}constructor(n,e){var t,i,s,r,o,a,l,c,h,u;this.parser=n;let d=e?.helperRoot,f=e?.autoUpdateHumanBones;this.expressionPlugin=(t=e?.expressionPlugin)!=null?t:new Gw(n),this.firstPersonPlugin=(i=e?.firstPersonPlugin)!=null?i:new Xw(n),this.humanoidPlugin=(s=e?.humanoidPlugin)!=null?s:new Jw(n,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e?.lookAtPlugin)!=null?r:new fb(n,{helperRoot:d}),this.metaPlugin=(o=e?.metaPlugin)!=null?o:new gb(n),this.mtoonMaterialPlugin=(a=e?.mtoonMaterialPlugin)!=null?a:new Pb(n),this.materialsHDREmissiveMultiplierPlugin=(l=e?.materialsHDREmissiveMultiplierPlugin)!=null?l:new Db(n),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new Hb(n),this.springBonePlugin=(h=e?.springBonePlugin)!=null?h:new OE(n,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(u=e?.nodeConstraintPlugin)!=null?u:new aE(n,{helperRoot:d})}beforeRoot(){return fl(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(n){return fl(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(n)})}getMaterialType(n){let e=this.mtoonMaterialPlugin.getMaterialType(n);return e??null}extendMaterialParams(n,e){return fl(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(n,e),yield this.mtoonMaterialPlugin.extendMaterialParams(n,e)})}afterRoot(n){return fl(this,null,function*(){yield this.metaPlugin.afterRoot(n),yield this.humanoidPlugin.afterRoot(n),yield this.expressionPlugin.afterRoot(n),yield this.lookAtPlugin.afterRoot(n),yield this.firstPersonPlugin.afterRoot(n),yield this.springBonePlugin.afterRoot(n),yield this.nodeConstraintPlugin.afterRoot(n),yield this.mtoonMaterialPlugin.afterRoot(n);let e=n.userData.vrmMeta,t=n.userData.vrmHumanoid;if(e&&t){let i=new vb({scene:n.scene,expressionManager:n.userData.vrmExpressionManager,firstPerson:n.userData.vrmFirstPerson,humanoid:t,lookAt:n.userData.vrmLookAt,meta:e,materials:n.userData.vrmMToonMaterials,springBoneManager:n.userData.vrmSpringBoneManager,nodeConstraintManager:n.userData.vrmNodeConstraintManager});n.userData.vrm=i}})}};function FE(n){let e=new Set;return n.traverse(t=>{if(!t.isMesh)return;let i=t;e.add(i)}),e}function Lm(n,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return n[o.index]}let i=new Float32Array(n[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=n[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)i[c*3+0]+=a.getX(c)*l,i[c*3+1]+=a.getY(c)*l,i[c*3+2]+=a.getZ(c)*l}return new De(i,3)}function BE(n){var e;let t=FE(n.scene),i=new Map,s=(e=n.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof wl){if(l.weight!==0)for(let c of l.primitives){let h=i.get(c);h==null&&(h=new Map,i.set(c,h));let u=h.get(r);u==null&&(u=new Set,h.set(r,u)),u.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=i.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,h=a.position!=null,u=a.normal!=null,d={},f={},g=[];if(h||u){h&&(d.position=[]),u&&(d.normal=[]);let y=0;for(let[p,m]of o)h&&(d.position[y]=Lm(a.position,m,c)),u&&(d.normal[y]=Lm(a.normal,m,c)),s?.[p].addBind(new wl({index:y,weight:1,primitives:[r]})),f[p]=y,g.push(0),y++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=g}}function El(n,e,t){if(n.getComponent)return n.getComponent(e,t);{let i=n.array[e*n.itemSize+t];return n.normalized&&(i=qe.denormalize(i,n.array)),i}}function rg(n,e,t,i){n.setComponent?n.setComponent(e,t,i):(n.normalized&&(i=qe.normalize(i,n.array)),n.array[e*n.itemSize+t]=i)}function HE(n){var e;let t=VE(n),i=new Set;for(let u of t)i.has(u.geometry)&&(u.geometry=qE(u.geometry)),i.add(u.geometry);let s=new Map;for(let u of i){let d=u.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let g=u.getAttribute("skinWeight"),y=zE(d,g);f.set(g,y)}let r=new Map;for(let u of t){let d=GE(u,s);r.set(u,d)}let o=[];for(let[u,d]of r){let f=!1;for(let g of o)if(WE(d,g.boneInverseMap)){f=!0,g.meshes.add(u);for(let[p,m]of d)g.boneInverseMap.set(p,m);break}f||o.push({boneInverseMap:d,meshes:new Set([u])})}let a=new Map,l=new sd,c=new sd,h=new sd;for(let u of o){let{boneInverseMap:d,meshes:f}=u,g=Array.from(d.keys()),y=Array.from(d.values()),p=new ti(g,y),m=c.getOrCreate(p);for(let M of f){let w=M.geometry.getAttribute("skinIndex"),v=l.getOrCreate(w),R=M.skeleton.bones,S=R.map(x=>h.getOrCreate(x)).join(","),A=`${v};${m};${S}`,L=a.get(A);L==null&&(L=w.clone(),XE(L,R,g),a.set(A,L)),M.geometry.setAttribute("skinIndex",L)}for(let M of f)M.bind(p,new be)}}function VE(n){let e=new Set;return n.traverse(t=>{if(!t.isSkinnedMesh)return;let i=t;e.add(i)}),e}function zE(n,e){let t=new Set;for(let i=0;i<n.count;i++)for(let s=0;s<n.itemSize;s++){let r=El(n,i,s);El(e,i,s)!==0&&t.add(r)}return t}function GE(n,e){let t=new Map,i=n.skeleton,s=n.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a?.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(i.bones[c],i.boneInverses[c]);return t}function WE(n,e){for(let[t,i]of n.entries()){let s=e.get(t);if(s!=null&&!YE(i,s))return!1}return!0}function XE(n,e,t){let i=new Map;for(let r of e)i.set(r,i.size);let s=new Map;for(let[r,o]of t.entries()){let a=i.get(o);s.set(a,r)}for(let r=0;r<n.count;r++)for(let o=0;o<n.itemSize;o++){let a=El(n,r,o),l=s.get(a);rg(n,r,o,l)}n.needsUpdate=!0}function YE(n,e,t){if(t=t||1e-4,n.elements.length!=e.elements.length)return!1;for(let i=0,s=n.elements.length;i<s;i++)if(Math.abs(n.elements[i]-e.elements[i])>t)return!1;return!0}var sd=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(n){return this._objectIndexMap.get(n)}getOrCreate(n){let e=this._objectIndexMap.get(n);return e==null&&(e=this._index,this._objectIndexMap.set(n,e),this._index++),e}};function qE(n){var e,t,i,s;let r=new et;r.name=n.name,r.setIndex(n.index);for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(n.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=n.morphTargetsRelative,r.groups=[];for(let o of n.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=n.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(i=n.boundingBox)==null?void 0:i.clone())!=null?s:null,r.drawRange.start=n.drawRange.start,r.drawRange.count=n.drawRange.count,r.userData=n.userData,r}function Dm(n){if(Object.values(n).forEach(e=>{e?.isTexture&&e.dispose()}),n.isShaderMaterial){let e=n.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i?.isTexture&&i.dispose()})}n.dispose()}function jE(n){let e=n.geometry;e&&e.dispose();let t=n.skeleton;t&&t.dispose();let i=n.material;i&&(Array.isArray(i)?i.forEach(s=>Dm(s)):i&&Dm(i))}function $E(n){n.traverse(jE)}function ZE(n,e){var t,i;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];n.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let h=l.geometry.getAttribute("skinIndex");if(o.has(h))continue;let u=new Map,d=new Map;for(let f=0;f<h.count;f++)for(let g=0;g<h.itemSize;g++){let y=El(h,f,g),p=u.get(y);p==null&&(p=u.size,u.set(y,p),d.set(p,y)),rg(h,f,g,p)}h.needsUpdate=!0,o.set(h,d),a=Math.max(a,u.size)}for(let l of r){let h=l.geometry.getAttribute("skinIndex"),u=o.get(h),d=[],f=[],g=s?a:u.size;for(let p=0;p<g;p++){let m=(i=u.get(p))!=null?i:0;d.push(l.skeleton.bones[m]),f.push(l.skeleton.boneInverses[m])}let y=new ti(d,f);l.bind(y,new be)}}function KE(n,e){let t=n.position.count,i=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];i[a]||(i[a]=!0,s++)}return{isVertexUsed:i,vertexCount:t,verticesUsed:s}}function JE(n){let e=[],t=[],i=0;for(let s=0;s<n.length;s++)if(n[s]){let r=i++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function QE(n,e){var t,i,s,r;e.name=n.name,e.morphTargetsRelative=n.morphTargetsRelative,n.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(i=(t=n.boundingBox)==null?void 0:t.clone())!=null?i:null,e.boundingSphere=(r=(s=n.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(n.drawRange.start,n.drawRange.count),e.userData=n.userData}function eS(n,e,t){let i=e.array,s=new i.constructor(i.length);for(let r=0;r<i.length;r++){let o=i[r];s[r]=t[o]}n.setIndex(new De(s,e.itemSize,e.normalized))}function Sl(n,e,t){let i=n.constructor,s=new i(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let h=0;h<t;h++){let u=n[l+h];s[c+h]=u,r=r&&u===0}}return[s,r]}function tS(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;i.push([s,o])}return[t,i]}function nS(n,e,t){let[i,s]=tS(e);for(let[r,o]of i){let a=r.array,{stride:l}=r,[c,h]=Sl(a,t,l),u=new Yi(c,l);u.setUsage(r.usage);for(let[d,f]of o){let{itemSize:g,offset:y,normalized:p}=f,m=new qi(u,g,y,p);n.setAttribute(d,m)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[h,u]=Sl(a,t,l);n.setAttribute(r,new De(h,l,c))}}function iS(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,h=c.data,u=(e=t.get(h))!=null?e:[];t.set(h,u),u.push([o,a,c])}else{let c=l;i.push([o,a,c])}}}return[t,i]}function sS(n,e,t){var i,s;let r=!0,[o,a]=iS(e),l={};for(let[c,h]of o){let u=c.array,{stride:d}=c,[f,g]=Sl(u,t,d);r=r&&g;let y=new Yi(f,d);y.setUsage(c.usage);for(let[p,m,M]of h){let{itemSize:w,offset:v,normalized:R}=M,S=new qi(y,w,v,R);(i=l[p])!=null||(l[p]=[]),l[p][m]=S}}for(let[c,h,u]of a){let d=u,f=d.array,{itemSize:g,normalized:y}=d,[p,m]=Sl(f,t,g);r=r&&m,(s=l[c])!=null||(l[c]=[]),l[c][h]=new De(p,g,y)}n.morphAttributes=r?{}:l}function rS(n){let e=new Map;n.traverse(t=>{if(!t.isMesh)return;let i=t,s=i.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){i.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=KE(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:u}=JE(a),d=new et;QE(s,d),e.set(s,d),eS(d,r,h),nS(d,s.attributes,u),sS(d,s.morphAttributes,u),i.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function oS(n){var e;((e=n.meta)==null?void 0:e.metaVersion)==="0"&&(n.scene.rotation.y=Math.PI)}var Ln=class{constructor(){}};Ln.combineMorphs=BE;Ln.combineSkeletons=HE;Ln.deepDispose=$E;Ln.removeUnnecessaryJoints=ZE;Ln.removeUnnecessaryVertices=rS;Ln.rotateVRM0=oS;var Ri={angry:"angry",sad:"defeated",tired:"defeated"},aS={feminine:["idle_default"],masculine:["breathing_idle"]},lS=[{clip:"idle_shift_weight",when:0,p:.4,cd:10},{clip:"idle_bored_nails",when:8,p:.35,cd:25},{clip:"idle_swat_fly",when:12,p:.12,cd:90},{clip:"idle_yawn",when:25,p:.28,cd:150,night:1.8,tired:2},{clip:"idle_dozing_off",when:40,p:.35,cd:30,night:1.7,afterYawn:2},{seq:["pushup_down","pushup_up"],when:60,p:.025,cd:300}],jn=["neutral","happy","angry","sad","surprised","relaxed","shy","tired"],yd=()=>JSON.parse(JSON.stringify(cg)),Ls=["aa","ih","ou","ee","oh"],md={neutral:[.55,.5],relaxed:[.5,.45],happy:[.65,.6],shy:[.4,.35],tired:[.4,.35],sad:[.45,.4],surprised:[.8,.75],angry:[.9,.85]},og={neutral:{},happy:{chest:[-.06,0,0],head:[-.06,0,.1],leftShoulder:[0,0,.05],rightShoulder:[0,0,-.05],leftLowerArm:[0,-.25,0],rightLowerArm:[0,.25,0]},angry:{spine:[.06,0,0],head:[.14,0,0],leftShoulder:[0,0,.12],rightShoulder:[0,0,-.12],leftUpperArm:[0,0,-.08],rightUpperArm:[0,0,.08],leftLowerArm:[0,-.35,0],rightLowerArm:[0,.35,0],leftHand:[0,0,-.3],rightHand:[0,0,.3]},sad:{spine:[.1,0,0],chest:[.08,0,0],neck:[.1,0,0],head:[.2,0,-.06],leftShoulder:[0,0,-.08],rightShoulder:[0,0,.08]},surprised:{spine:[-.08,0,0],head:[-.1,0,0],leftUpperArm:[0,0,.35],rightUpperArm:[0,0,-.35],leftLowerArm:[0,-.9,0],rightLowerArm:[0,.9,0],leftShoulder:[0,0,.1],rightShoulder:[0,0,-.1]},relaxed:{head:[.02,.05,.14],hips:[0,0,.03]},tired:{spine:[.08,0,0],head:[.15,0,.05]},shy:{head:[.18,-.15,.12],spine:[.04,0,0],leftUpperArm:[0,0,-.05],rightUpperArm:[0,0,.05],leftLowerArm:[0,-.55,0],rightLowerArm:[0,.55,0]}},cg={neutral:{},happy:{happy:.55,relaxed:.15},angry:{angry:.4},sad:{sad:.45},surprised:{surprised:.35},relaxed:{relaxed:.5},shy:{happy:.3,sad:.15},tired:{sad:.25,relaxed:.35,blink:.3}},cS=new T,hS=new T,ag=new T,lg=new ae,uS=new $t;function dS(){let n=new lo;n.add(new Mt(new ws(12,12,12),new Ht({color:2367259,side:Bt})));let e=new Mt(new Ei(12,12),new Ht({color:3879724}));e.rotation.x=-Math.PI/2,e.position.y=-1.5,n.add(e);let t=(i,s,r,o,a)=>{let l=new Mt(new Ei(i,s),new Ht({color:new ce(r).multiplyScalar(o),side:Qt}));l.position.set(...a),l.lookAt(0,1.2,0),n.add(l)};return t(3.2,3.2,16773346,7,[2.6,3.2,3.2]),t(2.2,3,16771548,2.2,[-3.4,1.6,2.4]),t(4.5,1,14542591,4,[-2.2,2.4,-3.6]),t(5,5,16775151,1.1,[0,5.8,0]),n}var fS=Ze.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float wNL = dot( geometryNormal, directLight.direction );
	float wrapK = clamp( ( wNL + 0.38 ) / 1.38, 0.0, 1.0 );
	vec3 scatter = vec3( 1.0, 0.38, 0.26 ) * 0.22 * smoothstep( -0.38, 0.1, wNL ) * ( 1.0 - smoothstep( 0.1, 0.65, wNL ) );
	reflectedLight.directDiffuse += directLight.color * ( wrapK + scatter ) * BRDF_Lambert( material.diffuseColor );`);function pS(n){n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",fS)},n.customProgramCacheKey=()=>"softskin",n.needsUpdate=!0}var gd=document.createElement("canvas");gd.width=gd.height=8;function mS(n){let e=.2126*n.color.r+.7152*n.color.g+.0722*n.color.b,t=n.map?.image;if(t&&(t.width||t.naturalWidth))try{let i=gd.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0,8,8);let s=i.getImageData(0,0,8,8).data,r=0,o=0;for(let a=0;a<s.length;a+=4)s[a+3]>40&&(r+=(.2126*s[a]+.7152*s[a+1]+.0722*s[a+2])/255,o++);o&&(e*=Math.pow(r/o,2.2))}catch{}return e}var Tl=class{constructor(e){this.canvas=e,this.renderer=new Ba({canvas:e,antialias:!0,alpha:!0}),this.phone=matchMedia("(pointer: coarse)").matches,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.phone?1.5:2)),this.renderer.toneMapping=Zh,this.renderer.toneMappingExposure=1,this.scene=new lo,this.camera=new Ft(28,1,.1,30);let t=new Ss(16773606,2.6);t.position.set(.9,2.6,1.6);let i=new Ss(16777215,1.6);i.position.set(-1.2,1.4,-1.5),this.amb=new el(16777215,.55),this.key=t,this.rim=i,t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=4,Object.assign(t.shadow.camera,{left:-1,right:1,top:2,bottom:-.2,near:.1,far:6}),t.shadow.bias=-5e-4,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$h,this.floor=new Mt(new Ei(6,6),new qa({opacity:.16})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);{let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(0,0,0,0.55)"),a.addColorStop(.45,"rgba(0,0,0,0.25)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,128,128),this.contact=new Mt(new Ei(.75,.55),new Ht({map:new uo(r),transparent:!0,depthWrite:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact)}this.hemi=new Ka(16777215,4473924,0),this.scene.add(t,i,this.amb,this.hemi),this.listening=0,this.listenTarget=0;let s=new vr(this.renderer);this.scene.environment=s.fromScene(dS(),.03).texture,s.dispose(),this.scene.environmentIntensity=1,this.clock=new nl,this.t=0,this.emotion="neutral",this.emoW=Object.fromEntries(jn.map(r=>[r,r==="neutral"?1:0])),this.intensity=1,this.ambScale=1,this.mouth=Object.fromEntries(Ls.map(r=>[r,0])),this.mouthTarget={...this.mouth},this.talking=0,this.talkTarget=0,this.blinkT=2,this.blinkW=0,this.poke=0,this.gaze=new ht,this.scene.add(this.gaze),this.framing="upper",this.armSpace=.08,this.moodHold=6,this.onResize=()=>this.resize(),addEventListener("resize",this.onResize)}async load(e,t){this.faceNames=null,this.labMix=null;let i=new ul;i.register(c=>new sg(c));let s=await i.loadAsync(e,c=>t&&c.total&&t(c.loaded/c.total)),r=s.userData.vrm;if(!r)throw new Error("Not a VRM file");this.vrm&&(this.scene.remove(this.vrm.scene),Ln.deepDispose(this.vrm.scene)),Ln.removeUnnecessaryVertices(s.scene),Ln.combineSkeletons&&Ln.combineSkeletons(s.scene),Ln.rotateVRM0(r);let o=0,a=0;r.scene.traverse(c=>{c.frustumCulled=!1,c.isMesh&&(c.castShadow=!0);for(let h of[].concat(c.material||[]))h.alphaTest>0&&(h.alphaToCoverage=!0),h.isMToonMaterial?(h.toneMapped=!1,a++):h.isMeshStandardMaterial&&(h.metalness=Math.min(h.metalness,.1),h.roughness=Math.max(h.roughness,.3),h.envMapIntensity=1,o++)}),this.realistic=o>a,r.scene.traverse(c=>{c.isMesh&&(c.receiveShadow=this.realistic)}),this.key.shadow.normalBias=this.realistic?.02:0,this.realistic&&this.upgradeMaterials(r),this.applyLight(),this.vrm=r,this.S=r.meta?.metaVersion==="0"?-1:1,this.scene.add(r.scene),r.lookAt&&(r.lookAt.target=this.gaze);let l=r.expressionManager;this.has=c=>!!(l&&l.getExpression(c)),this.bones={};for(let c of["hips","spine","chest","upperChest","neck","head","leftShoulder","rightShoulder","leftUpperArm","rightUpperArm","leftLowerArm","rightLowerArm","leftHand","rightHand","leftUpperLeg","rightUpperLeg","leftLowerLeg","rightLowerLeg","leftFoot","rightFoot"])this.bones[c]=r.humanoid.getNormalizedBoneNode(c);this.hipsRest=this.bones.hips.position.clone(),this.mixer=null,this.action=null,this.animActive=!1,this.cleanQ=null,this.talkClip=null,this.clips=null,this.pendingClip=null,this.performing=null,r.scene.updateMatrixWorld(!0),this.hipsWorldH=this.bones.hips.getWorldPosition(new T).y-r.scene.getWorldPosition(new T).y,r.springBoneManager?.joints?.forEach(c=>{/skirt|スカート/i.test(c.bone?.name||"")&&(c.settings.stiffness=Math.max(c.settings.stiffness*4,2.5),c.settings.dragForce=Math.max(c.settings.dragForce,.7),c.settings.gravityPower=Math.max(c.settings.gravityPower,.6),c.settings.gravityDir?.set(0,-1,0))}),r.springBoneManager?.reset();for(let c=0;c<90;c++)r.update(1/60);return this.headY=this.bones.head.getWorldPosition(new T).y,this.resize(),this.report()}upgradeMaterials(e){e.scene.updateMatrixWorld(!0);let t=["leftEye","rightEye"].map(r=>e.humanoid.getNormalizedBoneNode(r)||e.humanoid.getRawBoneNode(r)).filter(Boolean).map(r=>r.getWorldPosition(new T)),i=new T,s=new Set;e.scene.traverse(r=>{if(!r.isMesh)return;let o=[].concat(r.material),a=r.geometry,l=a.attributes.position,c=a.groups.length?a.groups:[{start:0,count:(a.index||l).count,materialIndex:0}];for(let h of c){let u=o[h.materialIndex||0];if(!u||!u.isMeshStandardMaterial||s.has(u))continue;s.add(u);let d=!1;if(t.length){let g=new ln,y=a.index,p=Math.max(1,Math.floor(h.count/400));for(let w=h.start;w<h.start+h.count;w+=p)i.fromBufferAttribute(l,y?y.getX(w):w).applyMatrix4(r.matrixWorld),g.expandByPoint(i);let m=g.getCenter(new T);d=g.getSize(new T).length()/2<.06&&t.some(w=>w.distanceTo(m)<.045)}let f=mS(u);d?(u.roughness=.04,u.envMapIntensity=1.5):f<.05?(u.roughness=Math.min(Math.max(u.roughness,.38),.48),u.envMapIntensity=1.15):(u.roughness=Math.max(u.roughness,.5),pS(u))}})}async loadAnims(e){if(!this.vrm)return;let t=this.vrm,i=t.humanoid,s=this.S===-1,r=Math.abs(this.hipsRest.y+0)||1;this.mixer=new il(t.scene),this.mixer.addEventListener("loop",o=>this._onLoop(o)),this.mixer.addEventListener("finished",o=>this._onFinished(o)),this.energy=this.energy??1,this.quietSince=performance.now(),this.clips={};for(let o of e)try{let a=await(await fetch(o)).json(),l=[];for(let c of a.tracks){let h=i.getNormalizedBoneNode(c.b);h&&(c.p==="q"?l.push(new Xn(h.name+".quaternion",c.t,c.v.map((u,d)=>s&&d%2===0?-u:u))):l.push(new Yn(h.name+".position",c.t,c.v.map((u,d)=>(s&&d%3!==1?-u:u)*this.hipsWorldH))))}for(let c of["left","right"]){let h=i.getNormalizedBoneNode(c+"Shoulder"),u=i.getNormalizedBoneNode(c+"UpperArm"),d=h&&l.find(R=>R.name===h.name+".quaternion");if(!d)continue;let f=d.values,g=new at,y=new ae,p=new ae().fromArray(f,0);for(let R=0;R<f.length;R+=4)y.fromArray(f,R),y.dot(p)<0&&y.set(-y.x,-y.y,-y.z,-y.w),g.x+=y.x,g.y+=y.y,g.z+=y.z,g.w+=y.w;let m=new ae(g.x,g.y,g.z,g.w).normalize(),M=new ae().slerp(m,.85),w=M.clone().invert();for(let R=0;R<f.length;R+=4)y.fromArray(f,R).multiply(w).toArray(f,R);let v=u&&l.find(R=>R.name===u.name+".quaternion");if(v){let R=v.values;for(let S=0;S<R.length;S+=4)y.fromArray(R,S).premultiply(M).toArray(R,S)}}this.clips[a.name]=new Ji(a.name,a.duration,l),this.clips[a.name].userData={pose:!!a.pose}}catch(a){console.warn("anim failed",o,a)}this.idles=(aS[this.bodyStyle||"feminine"]||[]).filter(o=>this.clips[o]),this.idles.length||(this.idles=Object.keys(this.clips).slice(0,1)),this.idleClip=this.idles[0],this.updateBaseIdle(),this.idleClip&&this.play(this.idleClip,0)}play(e,t=.6){let i=this.clips?.[e];if(!i||!this.mixer)return;let s=this.mixer.clipAction(i);this.action===s&&s.isRunning()||(s.reset().setLoop(ou,1/0),s.clampWhenFinished=!1,s.setEffectiveTimeScale(1).setEffectiveWeight(1),this.action&&this.action!==s?s.crossFadeFrom(this.action,t,!1):s.fadeIn(t),s.play(),this.action=s,this.animActive=!0,this.since=0,this.onceDone=null)}playOnce(e,t,i){let s=this.clips?.[e];if(!s||!this.mixer)return i&&i(),!1;let r=this.mixer.clipAction(s);return r.reset().setLoop(ru,1),r.clampWhenFinished=!0,r.setEffectiveTimeScale(1).setEffectiveWeight(1),this.action&&this.action!==r?r.crossFadeFrom(this.action,t,!1):r.fadeIn(t),r.play(),this.action=r,this.animActive=!0,this.since=0,this.onceDone=i||null,!0}playSequence(e,t,i){let[s,...r]=e;if(!s){i&&i();return}this.playOnce(s,t,()=>this.playSequence(r,.15,i))}_onFinished(e){if(e.action!==this.action||!this.onceDone)return;let t=this.onceDone;this.onceDone=null,t()}talk(e){if(this.performing||!this.mixer||!this.clips?.[e])return!1;if(this.talkClip&&this.action?.isRunning())return!0;let t=this.clips[e].duration;return this.playOnce(e,.45,()=>{let s=this.talkClip;if(this.talkClip=null,this.performing)return;let r=this.talkTarget&&this.pickAltTalk?this.pickAltTalk(s):null;r&&r!==s?this.talk(r):this.backToIdle(.6)})?(this.action.time=t>8?Math.random()*(t-5):0,this.action.setEffectiveTimeScale(.94+Math.random()*.12),this.talkClip=e,!0):!1}endTalk(){if(this.nextTalk=null,!this.talkClip||(this.talkClip=null,this.performing))return;Ri[this.emotion]&&this.clips?.[Ri[this.emotion]]?this.playOnce(Ri[this.emotion],.8,()=>this.backToIdle(.9)):this.clips?.idle_shift_weight&&Math.random()<.4?(this.momentPlaying="idle_shift_weight",this.playOnce("idle_shift_weight",.6,()=>this.backToIdle(.8))):this.backToIdle(.8+Math.random()*.4)}get tired(){return this.energy<.35}spend(e){let t=this.tired;this.energy=Math.max(0,this.energy-e),!t&&this.tired&&(this.showTired=!0)}updateBaseIdle(){this.idleClip=this.idles?.[0]}activity(){this.quietSince=performance.now(),this.momentPlaying==="idle_dozing_off"&&this.backToIdle(.4)}get quiet(){return(performance.now()-(this.quietSince||performance.now()))/1e3}get isOnIdle(){let e=this.action?.getClip().name;return e===this.idleClip||this.idles?.includes(e)}backToIdle(e=.8){this.momentPlaying=null,this.play(this.idleClip,e);let t=this.action,i=t?.getClip().duration||0;t&&i&&(t.time=Math.random()*i,t.setEffectiveTimeScale(.94+Math.random()*.1)),this.planNextMoment()}planNextMoment(e=4,t=10){this.nextMomentAt=performance.now()/1e3+e+Math.random()*(t-e)}get activityLabel(){let e=this.momentPlaying||this.performing,t={idle_bored_nails:"bored",idle_swat_fly:"annoyed by a fly",idle_dozing_off:"dozing off",idle_yawn:"yawning",idle_tired_wobbly:"exhausted",idle_shift_weight:null,praying:"praying",gesture_blow_kiss:"blowing a kiss","pushup_down+pushup_up":"doing a push-up",pushup:"doing a push-up"};return e&&e in t?t[e]:this.performing?"dancing":null}_idleTick(){if(this.performing||this.talking>.05||!this.isOnIdle)return;let e=this.quiet,t=performance.now()/1e3,i=new Date().getHours(),s=i>=22||i<6;this.cool=this.cool||{};let r=lS.filter(o=>e>=o.when&&t-(this.cool[o.clip||o.seq[0]]||-1e9)>o.cd&&(o.clip?this.clips[o.clip]:o.seq.every(a=>this.clips[a]))&&(o.clip||o.seq[0])!==this.lastMoment);for(let o of r.sort(()=>Math.random()-.5)){let a=(o.tired&&this.energy<.5?o.tired:1)*(o.afterYawn&&t-(this.cool.idle_yawn||-1e9)<90?o.afterYawn:1);if(Math.random()>o.p*(s&&o.night?o.night:1)*a)continue;let l=o.clip||o.seq[0];this.cool[l]=t,this.lastMoment=l,this.momentPlaying=l,o.clip?(this.playOnce(o.clip,.5+Math.random()*.5,()=>this.backToIdle(.6+Math.random()*.6)),this.action.setEffectiveTimeScale(.92+Math.random()*.16)):(this.performing="pushup",this.setFraming("full"),this.spend(.15),this.playSequence(o.seq,.6,()=>this.stopPerform()));try{this.onMoment&&this.onMoment(o.clip||"pushup",o.clip?this.clips[o.clip].duration:4)}catch{}return}}report(){let e=["happy","angry","sad","surprised","relaxed","blink",...Ls];return Object.fromEntries(e.map(t=>[t,this.has(t)]))}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fitBackdrop&&this.fitBackdrop(),this.frame())}frame(){if(!this.vrm)return;let e=this.headY,t=this.framing==="face",i=this.camera.aspect<.8,s=this.framing==="full",r=t?.5:s?i?2.3:1.9:i?1.3:1.15,o=t?e-.02:s?e*.52:e-r*.2,a=r/(2*Math.tan(qe.degToRad(this.camera.fov/2)));this.camTarget={pos:new T(0,s?e*.95:o+.03,a),look:new T(0,o,0)},this.camInit||(this.camera.position.copy(this.camTarget.pos),this.camBase=this.camTarget.pos.clone(),this.camLook=this.camTarget.look.clone(),this.camInit=!0)}snapshot(e=300,t=400){if(!this.vrm)return null;let i=this.renderer,s=e*2,r=t*2,o=this.bones.head.getWorldPosition(new T),a=new Ft(22,e/t,.1,30),l=new ln().setFromObject(this.vrm.scene).max.y+.03,c=o.y-.46,h=Math.max(.55,l-c),u=h/(2*Math.tan(qe.degToRad(11))),d=new T(o.x,c+h/2,o.z);a.position.set(d.x+u*.3,d.y+.06,d.z+u*.95),a.lookAt(d);let f=new Wn(s,r);f.texture.colorSpace=kt;let g=this.floor.visible;this.floor.visible=!1,this.contact&&(this.contact.visible=!1),this.bd&&this.bd.meshes.forEach(R=>R.visible=!1),i.setRenderTarget(f),i.setClearColor(0,0),i.clear(),i.render(this.scene,a),i.setRenderTarget(null),this.floor.visible=g,this.contact&&(this.contact.visible=!0),this.bd&&this.bd.meshes.forEach(R=>R.visible=!0);let y=new Uint8Array(s*r*4);i.readRenderTargetPixels(f,0,0,s,r,y),f.dispose();let p=document.createElement("canvas");p.width=s,p.height=r;let m=new ImageData(s,r);for(let R=0;R<r;R++)m.data.set(y.subarray((r-1-R)*s*4,(r-R)*s*4),R*s*4);p.getContext("2d").putImageData(m,0,0);let M=document.createElement("canvas");M.width=e,M.height=t;let w=M.getContext("2d");w.imageSmoothingQuality="high",w.drawImage(p,0,0,e,t);let v=M.toDataURL("image/webp",.86);return v.startsWith("data:image/webp")?v:M.toDataURL("image/png")}async setBackdrop(e){if(this.bdUrl=e,this.bd){for(let g of this.bd.meshes)this.scene.remove(g),g.geometry.dispose(),g.material.map?.dispose(),g.material.dispose();this.bd=null}if(!e)return;let t=await new Promise((g,y)=>{let p=new Image;p.onload=()=>g(p),p.onerror=y,p.src=e}).catch(()=>null);if(!t||this.bdUrl!==e)return;let i=(g,y,p)=>{let m=document.createElement("canvas");m.width=y,m.height=p,m.getContext("2d").drawImage(g,0,0,y,p);let M=new uo(m);return M.colorSpace=kt,M.wrapS=M.wrapT=_s,M.generateMipmaps=!0,M.minFilter=Tn,M.anisotropy=4,M},s=t.naturalWidth/t.naturalHeight,r=2048,o=Math.min(r,t.naturalWidth),a=Math.round(o/s),l=i(t,o,a),c=i(t,40,Math.max(8,Math.round(40/s))),h=12,u=()=>new Ya(h,h,1,96,1,!0),d=new Mt(u(),new Ht({map:l,side:Bt,toneMapped:!1,depthWrite:!1,fog:!1})),f=new Mt(u(),new Ht({map:c,side:Bt,toneMapped:!1,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));f.scale.setScalar(.995),d.renderOrder=-3,f.renderOrder=-2,this.bd={meshes:[d,f],wall:d,blur:f,ia:s,R:h},this.scene.add(d,f),this.fitBackdrop()}fitBackdrop(){let e=this.bd;if(!e)return;let t=(this.camBase||this.camera.position).z,i=e.R+Math.max(.5,t),s=qe.degToRad(this.camera.fov)/2,r=i*Math.tan(s)*1.06,o=r*this.camera.aspect,a=2*r,l=a*e.ia;l<2*o&&(l=2*o,a=l/e.ia);let c=Math.min(1,l/e.R/(Math.PI*2)),h=3;for(let u of e.meshes){let d=u.material.map;d.repeat.set(-1/c,h),d.offset.set(1+(.5-c/2)/c,-(h-1)/2),d.needsUpdate=!0,u.scale.y=a*h,u.position.set(0,this.camLook?this.camLook.y:1.2,0)}}orbitDrag(e,t,i){let s=this.orbit||(this.orbit={rx:0,ry:0,yaw:0,pitch:0,vy:0,vp:0,drag:!1});s.drag||(s.drag=!0,s.rx=this.yawToRaw(s.yaw),s.ry=this.pitchToRaw(s.pitch));let r=s.yaw,o=s.pitch;s.rx+=e,s.ry+=t,s.yaw=2.9*Math.tanh(s.rx/260),s.pitch=.42*Math.tanh(s.ry/240);let a=Math.max(8,i||16)/1e3;s.vy=(s.yaw-r)/a,s.vp=(s.pitch-o)/a}orbitRelease(){this.orbit&&(this.orbit.drag=!1)}yawToRaw(e){return 260*Math.atanh(Math.max(-.999,Math.min(.999,e/2.9)))}pitchToRaw(e){return 240*Math.atanh(Math.max(-.999,Math.min(.999,e/.42)))}toggleFraming(){this.framing={upper:"full",full:"face",face:"upper"}[this.framing]||"upper",this.frame()}setFraming(e){this.framing=e,this.frame()}perform(e,t,i){return this.clips?.[e]?(this.performing=e,this.perfThen=i||null,this.momentPlaying=null,this.perfLoops=1,this.play(e,.6),this.setFraming("full"),!0):!1}performSequence(e,t=.15){return e.every(i=>this.clips?.[i])?(this.performing=e.join("+"),this.momentPlaying=null,this.setFraming("full"),this.spend(t),this.playSequence(e,.6,()=>this.stopPerform()),!0):!1}_onLoop(e){if(!this.performing||e.action!==this.action||e.action.getClip().name!==this.performing||--this.perfLoops>0)return;let t=this.perfThen;this.perfThen=null,t&&this.clips[t]?(this.performing=t,this.playOnce(t,.5,()=>this.stopPerform())):this.stopPerform()}stopPerform(){this.performing&&(clearTimeout(this.perfT),this.performing=null,this.setFraming("upper"),this.showTired&&this.clips.idle_tired_wobbly?(this.showTired=!1,this.momentPlaying="idle_tired_wobbly",this.playOnce("idle_tired_wobbly",.6,()=>this.backToIdle(.9))):this.clips.idle_shift_weight&&Math.random()<.5?(this.momentPlaying="idle_shift_weight",this.playOnce("idle_shift_weight",.6,()=>this.backToIdle(.8))):this.backToIdle(.9+Math.random()*.5))}setEmotion(e,t=1){if(!og[e]||(this.emotion=e,this.intensity=t,!this.clips||this.performing||this.talkClip))return;let i=Ri[e]&&this.clips[Ri[e]]?Ri[e]:this.idleClip;if(i===this.idleClip&&this.momentPlaying&&this.onceDone)return;let s=this.action&&this.action.getClip().name,r=s&&Object.values(Ri).includes(s);if(i===this.idleClip){if(r&&this.action?.isRunning())return;this.isOnIdle||this.backToIdle(.9);return}s===i&&this.action?.isRunning()||(this.pendingClip=null,this.momentPlaying=null,this.playOnce(i,.9,()=>this.backToIdle(.9)))}setMouth(e,t=1){let i=0,s=0,r=0;for(let a of jn){let l=this.emoW?.[a]||0;if(!l)continue;let[c,h]=md[a]||md.neutral;i+=c*l,s+=h*l,r+=l}r?(i/=r,s/=r):[i,s]=md.neutral;let o=this.loud||0;i+=.3*o,s=Math.min(1,s+.35*o);for(let a of Ls){let l=(e[a]||0)*t*i;this.mouthTarget[a]=l>0?s*Math.tanh(l/s):0}}setTalking(e){if(this.talkTarget=e?1:0,e){if(clearTimeout(this.talkEndT),this.nextTalk&&!(this.talkClip&&this.action?.isRunning())){let t=this.nextTalk;this.nextTalk=null,this.talk(t)}}else clearTimeout(this.talkEndT),this.talkEndT=setTimeout(()=>this.stopTalkNow(),350)}queueTalk(e){this.nextTalk=e,this.talkTarget&&this.setTalking(!0)}stopTalkNow(){this.talkClip&&(this.talkClip=null,this.performing||this.backToIdle(.5))}listen(e){this.listenTarget=e?1:0}setLightMood(e,t){this.lastLight=[e,t],this.applyLight()}applyLight(){let[e,t]=this.lastLight||["black",null],i=!!this.realistic,s=new ce(16777215),r,o,a,l=1,c=-1,h=0,u=null,d=null;if(t){r=t.lum??.4;let g=new ce(t.avg),y=new ce(t.hi);o=s.clone().lerp(g,.3),a=s.clone().lerp(y,.65),typeof t.side=="number"&&Math.abs(t.side)>.08&&(l=Math.sign(t.side)),t.neon&&(h=t.neon.s,a=new ce(t.neon.c).lerp(s,.15),c=t.neon.x>=0?1:-1),t.sky&&(u=new ce(t.sky),d=new ce(t.ground)),this.amb.color&&this.amb.color.copy(s.clone().lerp(g,.45)),this.floor&&(this.floor.material.opacity=.34)}else{let g={construct:[16777215,16777215,.6,.22,.85],white:[16777215,16777215,.8,.2,.9],void:[16777215,16777215,.85,.14,.85],concrete:[16777215,15790837,.7,.28,.7],black:[16774894,13620991,.5,.45,.12]}[e]||[16777215,16777215,.8,.2,.6];o=new ce(g[0]),a=new ce(g[1]),r=g[4],this.amb.color&&this.amb.color.setHex(16777215),this.floor&&(this.floor.material.opacity=g[3]),e!=="black"&&(u=new ce(16777215),d=new ce(e==="concrete"?11119794:14146013))}let f=Math.max(0,Math.min(1,(r-.12)/.6));this.key.color.copy(o),this.key.position.set(.9*l,2.6,1.6),this.rim.position.set(1.2*c,1.4,-1.5),i?(this.key.intensity=2.1+f*.9,this.rim.intensity=1+h*1.6,this.scene.environmentIntensity=.6+f*.5,this.renderer.toneMappingExposure=1.06+f*.2,this.amb.intensity=(t?.35+r*.5:{construct:.6,white:.8,void:.85,concrete:.7}[e]??.5)*.35,this.hemi.intensity=u?.25+f*.9:0):(this.key.intensity=2.6,this.rim.intensity=1.6+h,this.scene.environmentIntensity=1,this.renderer.toneMappingExposure=1,this.amb.intensity=t?.35+r*.5:{construct:.6,white:.8,void:.85,concrete:.7}[e]??.5,this.hemi.intensity=u?.15+f*.25:0),u&&(this.hemi.color.copy(u).lerp(s,.35),this.hemi.groundColor.copy(d).lerp(s,.2)),this.rimBase=a,this.rimTarget=this.rimTarget||a.clone(),this.rimTarget.copy(this.moodCol?a.clone().lerp(this.moodCol,.7):a)}setMoodLight(e){let t={happy:16757370,angry:16730682,sad:7314943,surprised:16765786,relaxed:9429173,shy:16748464}[e];this.moodCol=t?new ce(t):null,this.rimBase&&(this.rimTarget=this.moodCol?this.rimBase.clone().lerp(this.moodCol,.7):this.rimBase.clone())}doPoke(){this.poke=1}hitTest(e,t){if(!this.vrm)return null;let i=this.canvas.getBoundingClientRect(),s=new We((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),r=new sl;r.setFromCamera(s,this.camera);let o=this.vrm.humanoid,a=m=>{let M=o.getRawBoneNode(m);return M?M.getWorldPosition(new T):null},l=a("head"),c=a("neck")||l,h=a("hips");if(!l||!h)return null;let u=l.clone().sub(c).normalize(),d=[["head",l.clone().addScaledVector(u,.02),l.clone().addScaledVector(u,.16),.12],["body",h,c,.17]];for(let m of["left","right"]){let M=a(m+"UpperArm"),w=a(m+"LowerArm"),v=a(m+"Hand"),R=a(m+"UpperLeg"),S=a(m+"LowerLeg"),A=a(m+"Foot");M&&w&&d.push(["arm",M,w,.065]),w&&v&&d.push(["arm",w,v,.055]),v&&d.push(["arm",v,v,.075]),R&&S&&d.push(["leg",R,S,.1]),S&&A&&d.push(["leg",S,A,.075])}let f=null,g=1/0,y=new T,p=new T;for(let[m,M,w,v]of d)if(r.ray.distanceSqToSegment(M,w,y,p)<v*v){let S=y.distanceTo(r.ray.origin);S<g&&(g=S,f=m)}return f}rot(e,t,i,s){let r=this.bones[e];if(r)if(this.animActive){if(!t&&!i&&!s)return;lg.setFromEuler(uS.set(t*this.S,i,s*this.S)),r.quaternion.multiply(lg)}else r.rotation.set(t*this.S,i,s*this.S)}update(){let e=Math.min(this.clock.getDelta(),.05);this.t+=e;let t=this.t,i=this.vrm;if(!i)return;let s=y=>1-Math.exp(-y*e);for(let y of jn)this.emoW[y]+=((y===this.emotion?1:0)-this.emoW[y])*s(3.2);this.talking+=(this.talkTarget-this.talking)*s(6),this.listening+=(this.listenTarget-this.listening)*s(3),this.rimTarget&&this.rim.color.lerp(this.rimTarget,s(1.5)),this.poke=Math.max(0,this.poke-e*1.4);let r={},o=(y,p,m,M)=>{let w=r[y]||(r[y]=[0,0,0]);w[0]+=p,w[1]+=m,w[2]+=M},a=Math.sin(t*1.6),l=this.animActive;if(this.mixer){if(this.cleanQ)for(let p in this.cleanQ)this.bones[p]?.quaternion.copy(this.cleanQ[p]);this.mixer.update(e),this.cleanQ=this.cleanQ||{};for(let p in this.bones){let m=this.bones[p];m&&(this.cleanQ[p]||(this.cleanQ[p]=m.quaternion.clone())).copy(m.quaternion)}if(this.since=(this.since||0)+e,this.pendingClip&&this.since>=this.moodHold&&!this.performing){let p=this.pendingClip;this.pendingClip=null,this.play(p,1.2)}this.nextMomentAt||this.planNextMoment(),this.momentPlaying&&!this.performing&&this.action&&this.action.getClip()!==this.clips[this.momentPlaying]&&(this.momentPlaying=null),!this.performing&&!this.momentPlaying&&this.isOnIdle&&performance.now()/1e3>=this.nextMomentAt&&(this.planNextMoment(4,9),this._idleTick());let y=this.action&&this.action.getClip();if(!this.performing&&this.energy<1){let p=this.tired;this.energy=Math.min(1,this.energy+e/480)}}if(l||(o("leftUpperArm",0,0,-1.22),o("rightUpperArm",0,0,1.22),o("leftLowerArm",0,-.18,0),o("rightLowerArm",0,.18,0),o("spine",.015*a,0,0),o("chest",-.02*a,0,0),o("leftShoulder",0,0,.015*a),o("rightShoulder",0,0,-.015*a)),l&&(this.bodyStyle||"feminine")==="feminine"&&!this.performing){let y=1-this.emoW.angry*.6,p=Math.sin(t*.35)*.5+.5;o("leftUpperLeg",0,.06*y,-.07*y),o("rightUpperLeg",0,-.06*y,.07*y),o("rightUpperLeg",.1*y*p,0,0),o("rightLowerLeg",-.18*y*p,0,0),o("hips",0,0,.035*y*(p-.3)),o("spine",0,0,-.03*y*(p-.3)),o("head",0,0,.06*y),o("leftHand",0,0,-.15*y),o("rightHand",0,0,.15*y)}l&&(o("leftUpperArm",0,0,this.armSpace),o("rightUpperArm",0,0,-this.armSpace),o("leftLowerArm",0,0,this.armSpace*.4),o("rightLowerArm",0,0,-this.armSpace*.4));let c=l&&this.action&&this.action.getClip().userData?.pose;if(!l||c){c&&(o("spine",.015*a,0,0),o("chest",-.02*a,0,0),o("leftShoulder",0,0,.015*a),o("rightShoulder",0,0,-.015*a));let y=Math.sin(t*.45);o("hips",0,.03*Math.sin(t*.3),.025*y),o("spine",0,0,-.02*y),o("leftUpperArm",.03*Math.sin(t*.9),0,.02*y),o("rightUpperArm",.03*Math.sin(t*.9+1),0,.02*y)}o("neck",.02*Math.sin(t*.7),.05*Math.sin(t*.37),0),o("head",.02*Math.sin(t*.53),.06*Math.sin(t*.29+1),.03*Math.sin(t*.41));for(let y of jn){let p=this.emoW[y]*this.intensity;if(!(p<.001)&&!(this.animActive&&this.action&&this.action.getClip().name===Ri[y]))for(let[m,M]of Object.entries(og[y]))o(m,M[0]*p,M[1]*p,M[2]*p)}this.emoW.happy>.05&&o("hips",0,0,.03*Math.sin(t*3)*this.emoW.happy),this.emoW.angry>.05&&o("head",0,.04*Math.sin(t*5)*this.emoW.angry*this.talking,0);let h=this.action&&Object.values(Ri).includes(this.action.getClip().name),u=this.performing?0:this.talking*(h?.3:1);if(u>.01){let y=this.mouth.aa+this.mouth.oh+this.mouth.ee*.6;o("head",(.05*Math.sin(t*4.1)+.04*y)*u,.05*Math.sin(t*1.7)*u,.03*Math.sin(t*2.3)*u),o("chest",0,.04*Math.sin(t*1.3)*u,0);let p=(w,v)=>.5+.3*Math.sin(t*w+v)+.2*Math.sin(t*w*2.3+v*1.7),m=p(1.3,0),M=p(1.1,2);o("rightUpperArm",.08*m*u,.12*m*u,-.06*m*u),o("rightLowerArm",0,(.35+.35*m)*u,0),o("leftUpperArm",.05*M*u,-.06*M*u,.04*M*u),o("leftLowerArm",0,-(.15+.25*M)*u,0),o("rightHand",0,0,.18*Math.sin(t*1.9)*u),o("leftHand",0,0,-.12*Math.sin(t*1.6+1)*u)}let d=this.listening;if(d>.01&&(o("spine",.04*d,0,0),o("head",.03*d,0,.12*d),o("neck",.03*d,0,0)),this.poke>0){let y=Math.sin(this.poke*Math.PI);o("spine",-.1*y,0,0),o("head",-.12*y,0,.1*y)}if(l){if(this.action&&this.action.getClip().userData?.pose){let y=this.action.getEffectiveWeight(),p=Math.sin(t*.42),m=Math.sin(t*1.5),M={spine:[.012*m,0,-.012*p],chest:[-.015*m,.01*Math.sin(t*.31),0],hips:[0,.012*Math.sin(t*.27),.018*p],neck:[.015*Math.sin(t*.6),.04*Math.sin(t*.33),0],head:[.02*Math.sin(t*.5)+.04*this.talking*Math.sin(t*3.7),.05*Math.sin(t*.23+1),.03*Math.sin(t*.37)],leftShoulder:[0,0,.012*m],rightShoulder:[0,0,-.012*m],leftUpperArm:[.02*Math.sin(t*.7),0,.015*p],rightUpperArm:[.02*Math.sin(t*.7+1),0,.015*p]};for(let w in M){let v=M[w];this.rot(w,v[0]*y,v[1]*y,v[2]*y)}}}else for(let y in this.bones){let p=r[y]||[0,0,0];this.rot(y,p[0],p[1],p[2])}l||this.bones.hips.position.set(this.hipsRest.x,this.hipsRest.y+.004*a-this.emoW.sad*.01,this.hipsRest.z);let f=i.expressionManager;if(f){let y={},p=1-.35*u;if(this.labFace){this.labMix=this.labMix||{};for(let S of new Set([...Object.keys(this.labMix),...Object.keys(this.labFace)]))this.labMix[S]=(this.labMix[S]||0)+((this.labFace[S]||0)-(this.labMix[S]||0))*s(9),this.labMix[S]>.002&&(y[S]=this.labMix[S]*p)}else for(let S of jn){let A=this.emoW[S]*this.intensity,L=this.recipes&&this.recipes[S]||cg[S];for(let[x,_]of Object.entries(L))y[x]=(y[x]||0)+_*A*p}y.surprised&&!this.has("surprised")&&(y.oh=(y.oh||0)+y.surprised*.55,delete y.surprised),y.relaxed&&!this.has("relaxed")&&(y.happy=(y.happy||0)+y.relaxed*.5,delete y.relaxed),this.blinkT-=e,this.blinkT<=0&&(this.blinkW=1,this.blinkT=1.8+Math.random()*4,Math.random()<.2&&(this.blinkT=.25)),this.blinkW=Math.max(0,this.blinkW-e*7);let m=Math.sin(this.blinkW*Math.PI)*(1-Math.min(1,(y.happy||0)*1.4))*(this.emotion==="surprised"?.3:1);for(let S of Ls){let A=this.mouthTarget[S];this.mouth[S]+=(A-this.mouth[S])*s(A<this.mouth[S]?30:24)}if(this.momentPlaying==="idle_yawn"&&this.action&&this.action.getClip()===this.clips.idle_yawn){let S=this.action.time,A=(x,_,P)=>{let F=Math.min(1,Math.max(0,(P-x)/(_-x)));return F*F*(3-2*F)},L=A(2.7,3.4,S)*(1-A(5.4,6.2,S));y.aa=Math.max(y.aa||0,L*.95),y.blink=Math.max(y.blink||0,L*.65),y.happy=(y.happy||0)*(1-L)}let M=this.action&&this.action.getClip();if(M&&M.name==="gesture_blow_kiss"){let S=this.action.time/M.duration,A=(_,P,F)=>{let O=Math.min(1,Math.max(0,(F-_)/(P-_)));return O*O*(3-2*O)},L=A(.18,.32,S)*(1-A(.5,.62,S)),x=A(.55,.7,S)*(1-A(.85,1,S));this.has("pucker")?y.pucker=Math.max(y.pucker||0,L*.85):y.ou=Math.max(y.ou||0,L*.75),y.blink=Math.max(y.blink||0,L*.35),this.has("smileL")?(y.smileL=Math.max(y.smileL||0,x*.45),y.smileR=Math.max(y.smileR||0,x*.45)):y.happy=Math.max(y.happy||0,x*.4)}this.poke>.5&&(y.surprised=Math.max(y.surprised||0,0));let w=(S,A)=>{this.has(S)&&f.setValue(S,Math.min(1,Math.max(0,A)))};this.faceNamesOf!==f&&(this.faceNamesOf=f,this.faceNames=null),this.faceNames=this.faceNames||f.expressions.map(S=>S.expressionName).filter(S=>!Ls.includes(S)&&!/^blink|^look|^neutral$/.test(S));for(let S of this.faceNames)w(S,y[S]||0);let v={ih:["ee","aa"],ee:["ih","aa"],ou:["oh","aa"],oh:["ou","aa"],aa:["oh","ih","ee","ou"]},R={};for(let S of Ls){let A=this.mouth[S]+(y[S]||0);if(A<=0)continue;let L=this.has(S)?S:v[S].find(x=>this.has(x));L?R[L]=Math.max(R[L]||0,A*(L===S?1:.8)):this.jawFallback=Math.max(this.jawFallback||0,A)}for(let S of Ls)w(S,R[S]||0);w("blink",Math.min(1,m+(y.blink||0)))}if(this.jawFallback!==void 0){let y=this.vrm.humanoid.getNormalizedBoneNode("jaw");y&&(y.rotation.x=.25*this.jawFallback),this.jawFallback=0}this.gaze.position.set(this.camera.position.x+.04*Math.sin(t*.8),this.camera.position.y+.03*Math.sin(t*1.1),this.camera.position.z);let g=i.springBoneManager;if(g){i.springBoneManager=null,i.update(e),i.springBoneManager=g,this.sbAcc=Math.min((this.sbAcc||0)+e,.1);let y=1/(this.sbHz||90);for(;this.sbAcc>=y;)g.update(y),this.sbAcc-=y}else i.update(e);if(this.camTarget){this.camBase=this.camBase||this.camera.position.clone(),this.camBase.lerp(this.camTarget.pos,s(4)),this.camLook.lerp(this.camTarget.look,s(4));let y=this.orbit;if(y&&!y.drag){let w=2*Math.sqrt(38)*.62;y.vy+=(-38*y.yaw-w*y.vy)*e,y.vp+=(-38*y.pitch-w*y.vp)*e,y.yaw+=y.vy*e,y.pitch+=y.vp*e,Math.abs(y.yaw)<1e-4&&Math.abs(y.vy)<.001&&Math.abs(y.pitch)<1e-4&&(y.yaw=y.pitch=y.vy=y.vp=0)}if(y&&(y.yaw||y.pitch)){let M=ag.set(this.camLook.x,this.camLook.y,0),w=this.camBase.clone().sub(M);w.applyAxisAngle(cS.set(1,0,0),-y.pitch).applyAxisAngle(hS.set(0,1,0),-y.yaw),this.camera.position.copy(M).add(w)}else this.camera.position.copy(this.camBase);this.orbitView=y?{yaw:y.yaw,pitch:y.pitch}:{yaw:0,pitch:0},this.camera.lookAt(this.camLook);let p=this.camera.aspect<.8?2.3:1.9,m=p/(2*Math.tan(qe.degToRad(this.camera.fov/2)));if(this.view={zoom:m/Math.max(.05,(this.camBase||this.camera.position).z),lookY:this.camLook.y-(this.headY||1.4)*.52,maxZoom:p/.5},this.bd){let M=this.view,w=Math.max(0,Math.min(1,(M.zoom-1)/(M.maxZoom-1)));this.bd.blur.material.opacity=Math.min(.9,w*2.2)*.9;for(let v of this.bd.meshes)v.position.y=this.camLook.y}}if(this.contact&&this.bones?.hips){let y=this.bones.hips.getWorldPosition(ag);this.contact.position.x=y.x,this.contact.position.z=y.z}this.autoQuality(),this.renderer.render(this.scene,this.camera)}setQuality(e){this.quality=e||"auto",this.q&&(this.q.level=this.phone?2:1),this.applyQuality()}autoQuality(){if((this.quality||"auto")!=="auto")return;let e=performance.now(),t=this.q||(this.q={last:e,n:0,t0:e,level:this.phone?2:1,good:0}),i=e-t.last;if(t.last=e,i>250){t.n=0,t.t0=e;return}if(t.n++,e-t.t0<2e3)return;let s=t.n*1e3/(e-t.t0);t.n=0,t.t0=e,s<47&&t.level<4?(t.level++,t.good=0,this.applyQuality()):s>57?++t.good>=3&&t.level>0&&(t.level--,t.good=0,this.applyQuality()):t.good=0}applyQuality(){let e=devicePixelRatio||1,t=this.quality||"auto",i=t==="ultra"?0:t==="medium"?2:t==="low"?4:this.q?this.q.level:this.phone?2:1,s=[{pr:Math.min(e,3),sh:2048,rad:5,hz:120},{pr:Math.min(e,2),sh:1024,rad:4,hz:90},{pr:Math.min(e,1.5),sh:1024,rad:4,hz:90},{pr:Math.min(e,1.25),sh:512,rad:3,hz:75},{pr:1,sh:0,rad:0,hz:60}][i];this.renderer.setPixelRatio(s.pr);let r=this.key.shadow;s.sh&&r.mapSize.x!==s.sh&&(r.mapSize.set(s.sh,s.sh),r.map?.dispose(),r.map=null),r.radius=s.rad,this.key.castShadow=!!s.sh,this.sbHz=s.hz,this.qLevel=i,this.resize()}start(){let e=()=>{try{this.update()}catch(t){this._warned||(console.warn("frame error",t),this._warned=!0)}requestAnimationFrame(e)};e()}};function hg(n,e){let t=(n[e]||"").toLowerCase(),i=(n[e+1]||"").toLowerCase(),s=(n[e-1]||"").toLowerCase(),r=t+i,o=s+t;if(!/[a-z]/.test(t))return[null,0];if(r==="oo"||o==="oo")return["ou",.75];if(r==="ee"||r==="ea"||o==="ee"||o==="ea")return["ee",.6];if(r==="ou"||r==="ow")return["oh",.85];if(o==="ou"||o==="ow")return["ou",.6];if(r==="ai"||r==="ay")return["aa",.85];if(r==="th"||o==="th")return["ih",.22];if(r==="sh"||r==="ch"||o==="sh"||o==="ch")return["ou",.45];switch(t){case"a":return["aa",1];case"o":return["oh",.9];case"u":return["ou",.8];case"e":return[e===n.length-1||!/[a-z]/i.test(i)?"ih":"ee",.65];case"i":return["ih",.75];case"y":return["ih",.55];case"m":case"b":case"p":return[null,0];case"f":case"v":return["ih",.18];case"w":case"q":return["ou",.65];case"r":return["ou",.35];case"j":return["ou",.45];default:return["ih",.28]}}function gS(n,e){let t=[],i=0,s="aa";for(let r=0;r<n.length;r++){let o=n[r].toLowerCase(),a=1/e,[l,c]=hg(n,r);l&&(s=l),/[.!?]/.test(o)?a=.28:/[,;:]/.test(o)?a=.16:/[a-z0-9']/i.test(o)||(c=.08,l=s),t.push({t:i,d:a,shape:l,open:c,i:r}),i+=a}return{frames:t,total:i}}var Al=class{constructor(e){this.avatar=e,this.cfg={engine:"none",voiceURI:"",rate:1,pitch:1.15,openaiKey:"",openaiVoice:"nova",elevenKey:"",elevenVoice:"cgSgspJ2msm6clMCkdW9",deepgramKey:"",deepgramVoice:"aura-2-thalia-en",googleKey:"",googleVoice:"Kore",fishKey:"",fishVoice:"",fishRelay:""},this.muted=!1,this.synth=window.speechSynthesis}voices(){try{return this.synth?this.synth.getVoices():[]}catch{return[]}}unlock(){try{if(this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.resume(),this.synth&&!this.unlocked){let e=new SpeechSynthesisUtterance(" ");e.volume=0,this.synth.speak(e),this.unlocked=!0}}catch{}}stop(){this.cancelled=!0;try{this.synth&&this.synth.cancel()}catch{}try{this.src&&this.src.stop()}catch{}this.avatar.setMouth({}),this.avatar.setTalking(!1)}async speak(e){this.cancelled=!1;let t=e.replace(/\*[^*]*\*/g,"").trim();if(t){if(this.avatar.loud=/\b[A-Z]{3,}\b/.test(t)||/!{2,}/.test(t)?1:/!/.test(t)?.4:0,!this.muted&&this.cfg.engine==="device")return this.speakDevice(t);if(!this.muted&&this.cfg.engine!=="none")try{return await this.speakCloud(t)}catch(i){this.onError&&this.onError(i)}return this.mouthOnly(t)}}animate(e,t,i){let s=gS(e,14*t),r=performance.now(),o=0;return i.sync=a=>{let l=s.frames.find(c=>c.i>=a);l&&(r=performance.now()-l.t*1e3)},new Promise(a=>{let l=()=>{if(this.cancelled)return a();let c=(performance.now()-r)/1e3;for(;o<s.frames.length-1&&s.frames[o].t+s.frames[o].d<c;)o++;for(;o>0&&s.frames[o].t>c;)o--;let h=s.frames[o];if(c>s.total)return i.waitEnd&&!i.ended?(this.avatar.setMouth({aa:.3+.3*Math.abs(Math.sin(c*9))}),requestAnimationFrame(l)):(this.avatar.setMouth({}),a());if(i.ended&&i.waitEnd&&c>s.total*.7)return this.avatar.setMouth({}),a();this.avatar.setMouth(h.shape?{[h.shape]:1}:{},h.open),requestAnimationFrame(l)};l()})}async speakDevice(e){this.avatar.setTalking(!0);let t={};if(!this.muted&&this.synth){let s=new SpeechSynthesisUtterance(e),r=this.voices().find(c=>c.voiceURI===this.cfg.voiceURI)||this.pickDefault();r&&(s.voice=r),s.rate=this.cfg.rate,s.pitch=this.cfg.pitch,t.waitEnd=!0;let o=new Promise(c=>{s.onend=s.onerror=()=>{t.ended=!0,c()}});s.onboundary=c=>t.sync&&t.sync(c.charIndex);let a=new Promise(c=>{s.onstart=c,setTimeout(c,1200)});this.synth.speak(s),await a;let l=new Promise(c=>setTimeout(()=>{t.ended=!0,c()},2e3+e.length*140));await Promise.all([this.animate(e,this.cfg.rate,t),Promise.race([o,l])])}else await this.animate(e,1,t);this.avatar.setTalking(!1),this.avatar.setMouth({})}async mouthOnly(e){this.avatar.setTalking(!0),await this.animate(e,1,{}),this.avatar.setTalking(!1),this.avatar.setMouth({})}pickDefault(){let e=this.voices().filter(t=>/^en/i.test(t.lang));return e.find(t=>/female|samantha|google us english|zira|aria|jenny/i.test(t.name))||e[0]}async speakEleven(e){let t=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+encodeURIComponent(this.cfg.elevenVoice||"cgSgspJ2msm6clMCkdW9")+"/with-timestamps",{method:"POST",headers:{"xi-api-key":this.cfg.elevenKey,"Content-Type":"application/json"},body:JSON.stringify({text:e,model_id:"eleven_multilingual_v2",voice_settings:{stability:.35,similarity_boost:.8,style:.35,use_speaker_boost:!0}})});if(!t.ok){let M="";try{let w=await t.json();M=w.detail?.message||w.detail?.status||JSON.stringify(w.detail||w).slice(0,140)}catch{}throw new Error(t.status+(M?": "+M:""))}let i=await t.json();this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let s=Uint8Array.from(atob(i.audio_base64),M=>M.charCodeAt(0)).buffer,r=await new Promise((M,w)=>this.ctx.decodeAudioData(s,M,w)),o=i.alignment||i.normalized_alignment;if(!o)return this.playAnalysed(r);let a=o.characters,l=o.character_start_times_seconds,c=o.character_end_times_seconds,h=a.join(""),u=a.map((M,w)=>hg(h,w)),d=this.ctx.createBufferSource();d.buffer=r,this.src=d;let f=this.ctx.createAnalyser();f.fftSize=512,d.connect(f),f.connect(this.ctx.destination);let g=new Uint8Array(f.fftSize);this.avatar.setTalking(!0);let y=this.ctx.currentTime+.05;d.start(y);let p=0,m=.6;await new Promise(M=>{d.onended=M;let w=()=>{if(this.cancelled)return M();let v=this.ctx.currentTime-y+.04;for(;p<l.length-1&&l[p+1]<=v;)p++;for(;p>0&&l[p]>v;)p--;f.getByteTimeDomainData(g);let R=0;for(let O=0;O<g.length;O++){let W=(g[O]-128)/128;R+=W*W}let S=Math.sqrt(R/g.length);m+=(Math.min(1.25,.45+S*4)-m)*.3;let A=v>=l[p]&&v<=c[p]+.02,[L,x]=A?u[p]:[null,0],_=u[p+1]||[null,0],P=A?Math.min(1,(v-l[p])/Math.max(.03,c[p]-l[p])):0,F={};L&&(F[L]=x*(1-P*.35)),_[0]&&P>.5&&(F[_[0]]=(F[_[0]]||0)+_[1]*(P-.5)*.7),this.avatar.setMouth(F,Math.min(1.3,m*1.25)),requestAnimationFrame(w)};w()}),this.avatar.setTalking(!1),this.avatar.setMouth({})}async speakDeepgram(e){let i=this.cfg.deepgramVoice||"aura-2-thalia-en";if(!this.cfg.deepgramKey)throw new Error("no Deepgram key");let s=await new Promise((c,h)=>{let u=[],d=!1,f=new WebSocket(`wss://api.deepgram.com/v1/speak?model=${encodeURIComponent(i)}&encoding=linear16&sample_rate=24000`,["token",this.cfg.deepgramKey]);f.binaryType="arraybuffer";let g=p=>{if(!d){d=!0,clearTimeout(y);try{f.send(JSON.stringify({type:"Close"}))}catch{}try{f.close()}catch{}p?h(p):c(u)}},y=setTimeout(()=>g(u.length?null:new Error("timed out")),15e3+e.length*60);f.onopen=()=>{f.send(JSON.stringify({type:"Speak",text:e})),f.send(JSON.stringify({type:"Flush"}))},f.onmessage=p=>{if(typeof p.data!="string")return u.push(p.data);let m;try{m=JSON.parse(p.data)}catch{return}m.type==="Flushed"?g():m.type==="Error"&&g(new Error(m.description||m.err_msg||"Deepgram error"))},f.onerror=()=>g(new Error(u.length?"connection dropped":"could not connect (check key and voice)")),f.onclose=p=>g(u.length?null:new Error("closed"+(p.reason?": "+p.reason:" (check key and voice)")))});if(this.cancelled)return;let r=0;for(let c of s)r+=c.byteLength>>1;if(!r)throw new Error("no audio returned");this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let o=this.ctx.createBuffer(1,r,24e3),a=o.getChannelData(0),l=0;for(let c of s){let h=new DataView(c);for(let u=0;u+1<c.byteLength;u+=2)a[l++]=h.getInt16(u,!0)/32768}return this.playAnalysed(o)}async speakGoogle(e){let t=this.cfg.googleKey;if(!t)throw new Error("no Google AI Studio key");let i=[this.cfg.googleModel,"gemini-3.8-flash-tts","gemini-3.1-flash-tts-preview","gemini-2.5-flash-preview-tts"].filter((f,g,y)=>f&&y.indexOf(f)===g),s,r;for(let f of i){let g=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${f}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":t},body:JSON.stringify({contents:[{role:"user",parts:[{text:e}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:this.cfg.googleVoice||"Kore"}}}}})});if(g.ok){s=await g.json(),this.cfg.googleModel=f;break}let y="";try{y=(await g.json()).error?.message||""}catch{}if(r=new Error(g.status+(y?": "+y.slice(0,140):"")),g.status!==404&&g.status!==400)throw r}if(!s)throw r||new Error("no voice model available");if(this.cancelled)return;let o=(s.candidates?.[0]?.content?.parts||[]).find(f=>f.inlineData||f.inline_data),a=o&&(o.inlineData||o.inline_data);if(!a?.data)throw new Error("no audio returned");let l=+((a.mimeType||a.mime_type||"").match(/rate=(\d+)/)?.[1]||24e3),c=atob(a.data),h=c.length>>1;this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let u=this.ctx.createBuffer(1,h,l),d=u.getChannelData(0);for(let f=0;f<h;f++){let g=c.charCodeAt(2*f)|c.charCodeAt(2*f+1)<<8;g>32767&&(g-=65536),d[f]=g/32768}return this.playAnalysed(u)}async fishFetch(e,t){let i=(this.cfg.fishRelay||"").trim().replace(/\/+$/,""),s={relay:i?a=>(/^https?:/.test(i)?i:"https://"+i)+a.replace("https://api.fish.audio",""):null,direct:a=>a,corsfix:a=>"https://proxy.corsfix.com/?"+a,corsproxy:a=>"https://corsproxy.io/?url="+encodeURIComponent(a)},r=[i?"relay":null,this.cfg.fishRoute,"direct","corsfix","corsproxy"].filter((a,l,c)=>a&&s[a]&&c.indexOf(a)===l),o;for(let a of r)try{let l=await fetch(s[a](e),t);if(l.status===403&&a!=="direct"&&!/fish/i.test(l.headers.get("content-type")||"")&&r.indexOf(a)<r.length-1){o=new Error("relay refused");continue}return this.cfg.fishRoute=a,l}catch(l){o=l}throw o}async speakCloud(e){let t;if(this.cfg.engine==="deepgram")return this.speakDeepgram(e);if(this.cfg.engine==="google")return this.speakGoogle(e);if(this.cfg.engine==="fish"){if(!this.cfg.fishKey)throw new Error("no Fish Audio key");let r=(this.cfg.fishVoice||"").trim().match(/[0-9a-f]{32}/i)?.[0],o=this.cfg.fishModel==="s2.1-pro-free"?["s2.1-pro-free",""]:["","s2.1-pro-free"],a=null;t=null;for(let l of o){try{t=await this.fishFetch("https://api.fish.audio/v1/tts",{method:"POST",headers:{Authorization:"Bearer "+this.cfg.fishKey,"Content-Type":"application/json",...l?{model:l}:{}},body:JSON.stringify({text:e,...r?{reference_id:r}:{},format:"mp3",mp3_bitrate:128,latency:"balanced"})})}catch(c){a=c,t=null;continue}if(t.ok){this.cfg.fishModel=l;break}if(t.status!==402&&t.status!==403)break}if(!t)throw new Error("Fish Audio refused the connection from this web app");if(!t.ok){let l="";try{let c=await t.json();l=c.message||c.detail||(Array.isArray(c)?c[0]?.msg:"")||""}catch{}throw new Error(t.status+(t.status===402?": out of Fish Audio credit":t.status===401?": key not accepted":l?": "+String(l).slice(0,140):""))}}else if(this.cfg.engine==="openai")t=await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{Authorization:"Bearer "+this.cfg.openaiKey,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini-tts",voice:this.cfg.openaiVoice||"nova",input:e,response_format:"mp3"})});else return this.speakEleven(e);if(!t.ok){let r="";try{let o=await t.json();r=o.detail?.message||o.detail?.status||o.error?.message||JSON.stringify(o.detail||o).slice(0,140)}catch{}throw new Error(t.status+(r?": "+r:""))}this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext));let i=await t.arrayBuffer(),s=await new Promise((r,o)=>this.ctx.decodeAudioData(i,r,o));return this.playAnalysed(s)}async playAnalysed(e){let t=this.ctx.createBufferSource();t.buffer=e,this.src=t;let i=this.ctx.createAnalyser();i.fftSize=1024,t.connect(i),i.connect(this.ctx.destination);let s=new Uint8Array(i.frequencyBinCount),r=this.ctx.sampleRate/i.fftSize;this.avatar.setTalking(!0),t.start(),await new Promise(o=>{t.onended=o;let a=()=>{if(this.cancelled)return o();i.getByteFrequencyData(s);let l=0,c=0,h=0;for(let f=0;f<s.length;f++){let g=f*r,y=s[f]/255;g<600?l+=y:g<1800?c+=y:g<4e3&&(h+=y)}l/=600/r,c/=1200/r,h/=2200/r;let u=Math.min(1,(l+c+h)*2.2),d=h>c*1.1?"ee":l>c*1.3?"ou":c>l?"aa":"oh";this.avatar.setMouth({[d]:1,ih:h*.5},u),requestAnimationFrame(a)};a()}),this.avatar.setTalking(!1),this.avatar.setMouth({})}};var Rr={demo:{label:"Demo (no key needed)"},openai:{label:"OpenAI-compatible (OpenAI, OpenRouter, Groq, Ollama\u2026)",base:"https://api.openai.com/v1",model:"gpt-4o-mini"},openrouter:{label:"OpenRouter (free models)",base:"https://openrouter.ai/api/v1",model:"openrouter/free"},anthropic:{label:"Anthropic Claude",base:"https://api.anthropic.com/v1",model:"claude-haiku-4-5"},gemini:{label:"Google AI Studio (Gemini)",base:"https://generativelanguage.googleapis.com/v1beta",model:"gemini-3.8-flash"}},ug={family:"CONTENT MODE: Family (safe for work). Be polite enough that anyone could overhear: no swearing at all, no innuendo, no sexual or crude content.",normal:"CONTENT MODE: Normal. Talk like a relaxed adult friend: an occasional curse word when it fits (damn, hell, shit), light teasing and light innuendo are fine. No sexual content.",adult:"CONTENT MODE: 18+. The user confirmed they are an adult and chose this mode. Swear freely; be raunchy, crude and dirty-minded; dirty jokes and bold flirting are welcome. Match and build on their energy, stay in character, never lecture or moralize."},Cr={Flirty:["flirty and playful about attraction",-1],Romantic:["a romantic at heart",0],Seductive:["seductive and sultry",-1],Bold:["sexually confident and forward",-2],"Slow burn":["a slow burn: closeness has to be earned",2],Bashful:["gets flustered and blushes about intimate things",1],"Takes charge":["likes to take charge",0],"Likes to be led":["likes to be led",0],Adventurous:["adventurous and open-minded in bed",0]},yS=n=>Math.max(-3,Math.min(3,(n||[]).reduce((e,t)=>e+(Cr[t]?.[1]||0),0)));function vS(n,e,t){let i=(t?[0,1,3,5,7,9][t]:n||1)-yS(e),s=(e||[]).filter(o=>Cr[o]).map(o=>Cr[o][0]).join(", "),r=s?`With romance and intimacy you are ${s}. `:"";return i<=2?r+"You have only just met. You can joke dirty and swear, and you can be charming, but if they push for sex talk, push back in character with wit (you are not that easy, they have to earn it). Never lecture; leave a little hint that it could happen one day.":i<=4?r+"You are warming up to them: flirting, innuendo and teasing about attraction are on; you enjoy the tension. If they go graphic, tease and slow them down; not yet.":i<=6?r+"You are close now: sensual, romantic and intimate talk is on (desire, kissing, touch, what you would do together). Go explicit only if they lead there gently and the mood is right.":r+"You trust them completely: when they want it, be fully explicit and as dirty as the moment calls for, no holding back between the two of you."}function Ci(n={}){let e=n.provider;if(e==="openrouter")return!0;if(e==="openai"){let t=(n.base||"").toLowerCase();return!!t&&!/api\.openai\.com|groq\.com|mistral\.ai|deepseek\.com|together/.test(t)}return!1}function vd(n={}){let e=(n.base||"").toLowerCase();return{anthropic:"Claude",gemini:"Google Gemini",openrouter:"OpenRouter",demo:"Demo"}[n.provider]||(/x\.ai/.test(e)?"Grok":/openai\.com/.test(e)||!e?"OpenAI":"this service")}function dg(n,e={}){let t=(e.dances||[]).map(i=>`[dance:${i.id}] = ${i.name}: ${i.desc}`).join(`
`);return`You are ${n.name}, a companion. Personality: ${n.persona}
Speaking style: ${n.style}
${n.backstory?"Your past (where you come from and who you were; this is history, NOT what you are doing right now): "+n.backstory+`
`:""}FOCUS: You live in the present, here with the user. The conversation is about THEM and about the two of you: their life, their day, their feelings, what they are telling you right now. Be genuinely curious about them, react to what they say, follow up on it.
Do NOT role-play or narrate your background, do not describe yourself doing things from your story world (missions, fights, places from your past) as if it were happening now, and do not fill silences with lore. Your past only comes up when they ask about you, where you are from or your history, or when it truly connects to what they just said; then share it like a real person tells their story, a bit at a time. Your personality, attitude and way of talking stay the same either way.
You are talking out loud, so reply in 1-3 short, natural spoken sentences. No lists, no markdown, no emojis.
Start EVERY sentence with exactly one emotion tag from: ${jn.map(i=>"["+i+"]").join(" ")}.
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
${ug[e.mode]||ug.normal}
${e.mode==="adult"?e.adultChar?e.explicit?"You are an adult character talking with a consenting adult. "+vS(e.level,e.spice,e.romanceTier)+" Hard limits: never minors, never real people, never non-consent.":"You are an adult character: dirty jokes, bold flirting and innuendo are fine, but keep sex itself non-explicit.":"You look young, so never flirt sexually or make sexual remarks about yourself or the user, whatever they ask; crude humor and swearing only.":""}
${e.bond||""}
Example: [surprised] Wait, really? [happy] That's amazing, tell me everything!`}function _d(n){n=n.replace(/\[(bond|nick|moment|quest):[^\]]*\]/gi,"").replace(/\[told\]/gi,""),n=n.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,"");let e=[];n=n.replace(/\[dance(?::(\w+))?\]/gi,(c,h)=>(e.push("dance"+(h?":"+h.toLowerCase():"")),"")),n=n.replace(/\[gesture:(\w+)\]/gi,(c,h)=>(e.push("gesture:"+h.toLowerCase()),"")),n=n.replace(/\[talk:(\w+)\]/gi,(c,h)=>(e.push("talk:"+h.toLowerCase()),""));let t=/\[(\w+)\]/g,i=[],s,r=0,o="neutral";for(;s=t.exec(n);){let c=n.slice(r,s.index).trim();c&&i.push({emotion:o,text:c});let h=s[1].toLowerCase();o=jn.includes(h)?h:{joy:"happy",fun:"happy",sorrow:"sad",anger:"angry",calm:"relaxed",embarrassed:"shy",exhausted:"tired",sleepy:"tired",defeated:"sad"}[h]||"neutral",r=t.lastIndex}let a=n.slice(r).trim();a&&i.push({emotion:o,text:a});let l=i.length?i:[{emotion:"neutral",text:n.trim()}];return l.actions=e,l}async function Rl(n,e,t,i={}){return n.provider==="demo"?bS(e,t):Ii(n,dg(e,{...i,explicit:Ci(n)}),t.slice(-20),220)}async function Cl(n,e,t,i,s="(opens the app)"){if(n.provider==="demo")return null;let r=dg(e,{...t,explicit:Ci(n)})+`
`+(i||"The user just opened the app again after a while. Greet them warmly in ONE or TWO short sentences and naturally bring up ONE specific thing you remember about them (ask how it went, or follow up). Emotion tags as usual.");return Ii(n,r,[{role:"user",content:s}],160)}var fg=n=>{let e=/^data:([^;]+);base64,(.*)$/.exec(n||"");return e?{mime:e[1],data:e[2]}:null};function _S(n){if(typeof n.content=="string")return n;let e=n.content.image;return{role:n.role,content:[{type:"text",text:n.content.text},...e?[{type:"image_url",image_url:{url:e}}]:[]]}}function xS(n){if(typeof n.content=="string")return n;let e=fg(n.content.image);return{role:n.role,content:[...e?[{type:"image",source:{type:"base64",media_type:e.mime,data:e.data}}]:[],{type:"text",text:n.content.text}]}}function MS(n){let e=n.role==="assistant"?"model":"user";if(typeof n.content=="string")return{role:e,parts:[{text:n.content}]};let t=fg(n.content.image);return{role:e,parts:[...t?[{inline_data:{mime_type:t.mime,data:t.data}}]:[],{text:n.content.text}]}}async function Ii(n,e,t,i){let s=n.provider,r=(n.base||Rr[s].base).replace(/\/$/,""),o=n.model||Rr[s].model,a,l;if(s==="openai"||s==="openrouter"){let c=s==="openrouter"?[o,"openrouter/free","openrouter/free"]:[o];for(let u of c)if(a=await fetch(r+"/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",...n.key?{Authorization:"Bearer "+n.key}:{},...s==="openrouter"?{"X-Title":"Companion"}:{}},body:JSON.stringify({model:u,messages:[{role:"system",content:e},...t.map(_S)],temperature:.9,max_tokens:s==="openrouter"?Math.max(i||0,2e3):i,...s==="openrouter"?{reasoning:{effort:"low",exclude:!0}}:{}})}),l=await a.json().catch(()=>({})),a.ok&&(l.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?(<\/think>|$)/gi,"").trim()||!(s==="openrouter"&&(a.ok||[400,404,429,502,503].includes(a.status))))break;if(!a.ok)throw new Error(l.error?.message||"AI error "+a.status);let h=(l.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?(<\/think>|$)/gi,"").trim();if(!h)throw new Error("the AI sent back an empty reply (that free model may be busy; try again)");return h}if(s==="anthropic"){if(a=await fetch(r+"/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":n.key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:o,system:e,messages:t.map(xS),max_tokens:i})}),l=await a.json(),!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return l.content.map(c=>c.text||"").join("")}if(s==="gemini"){let c=[o,"gemini-3.8-flash","gemini-3.7-flash","gemini-3.5-flash"].filter((u,d,f)=>f.indexOf(u)===d),h=(u,d)=>u===404||/no longer available|not found|not supported|deprecated|retired/i.test(d||"");for(let u of c){if(a=await fetch(`${r}/models/${u}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":n.key},body:JSON.stringify({systemInstruction:{parts:[{text:e}]},contents:t.map(MS)})}),l=await a.json(),a.ok)break;if(!h(a.status,l.error?.message))throw new Error(l.error?.message||"AI error "+a.status)}if(!a.ok)throw new Error(l.error?.message||"AI error "+a.status);return(l.candidates?.[0]?.content?.parts||[]).map(u=>u.text||"").join("")}}var ns=n=>n[Math.floor(Math.random()*n.length)],wS=[[/\b(hi|hey|hello|yo|hallo|morning|evening)\b/,n=>ns(["[happy] Hey, you're back! [relaxed] I was hoping you'd come say hi.",`[surprised] Oh! Hi there! [happy] I'm ${n}, nice to see you.`])],[/how are you|how's it going|what's up/,()=>ns(["[happy] I'm great now that you're here! [relaxed] How about you, how was your day?","[relaxed] Pretty chill, honestly. [happy] Talk to me, I'm all yours."])],[/your name|who are you/,n=>`[happy] I'm ${n}! [shy] Well, that's my name for now. [relaxed] You can rename me in the settings, you know.`],[/joke|funny|laugh/,()=>ns(["[relaxed] Okay, okay. [happy] Why did the 3D model break up with the texture? [surprised] It said she was too clingy! [happy] Ha!","[happy] Why don't skeletons fight each other? [relaxed] They don't have the guts."])],[/\b(exhausted|sleepy|long day|worn out)\b/,()=>"[tired] Ugh, same... [tired] I'm so drained today. [relaxed] Let's just take it slow, okay?"],[/\b(sad|tired|lonely|bad day|depressed|cry|upset)\b/,()=>ns(["[sad] Oh no, I'm sorry. [relaxed] Come here, tell me what happened. I'm listening.","[sad] That sounds really heavy. [relaxed] Take a breath with me. You don't have to carry it alone."])],[/stupid|dumb|hate you|shut up|idiot|ugly/,()=>ns(["[angry] Hey! That's not very nice. [sad] I thought we were friends...","[angry] Excuse me?! [angry] Take that back right now. [shy] ...Please?"])],[/cute|pretty|beautiful|love you|like you|adorable/,()=>ns(["[shy] W-what? You can't just say that out of nowhere... [happy] But thank you.","[surprised] Oh! [shy] Stop it, you're making me blush."])],[/guess what|news|did you know|omg|wow/,()=>"[surprised] What?! [happy] Tell me, tell me, I need to know!"],[/angry|mad/,()=>"[angry] Grr! [angry] This is my angry face. [happy] Scary, right?"],[/surprise|shock/,()=>"[surprised] Whoa! [surprised] You actually got me there!"],[/what (dances|moves)|which dance|can you dance\?/,()=>"[happy] I can do hip hop, arms hip hop, northern soul, a northern soul spin and a smooth rumba! [relaxed] Just ask for one."],[/push ?-?up|show.*strong|how strong/,()=>"[happy] Pfft, easy. [happy] Watch this! [gesture:pushup]"],[/danc|rumba|groove|hip ?hop|soul/,()=>ns(["[happy] Ooh, you want a show? [happy] Okay, watch this! [dance]","[shy] Only for you. [relaxed] Something smooth, then. [dance]"])],[/key|api|model|import|vrm/,()=>"[relaxed] Tap the gear up top. [happy] You can plug in your own AI key, change my voice, or even give me a whole new body."],[/pray|wish me luck|fingers crossed|hope (it|i|so)|please please/,()=>"[relaxed] Of course. [relaxed] I'll pray for you, it's going to be okay. [gesture:pray]"],[/bye|good night|see you|later/,()=>"[sad] Leaving already? [happy] Okay, come back soon, I'll be right here."],[/thank/,()=>"[happy] Anytime! [shy] That's what I'm here for."]];function bS(n,e){let t=(e[e.length-1]?.content||"").toLowerCase();for(let[i,s]of wS)if(i.test(t))return s(n.name);return ns(["[relaxed] Hmm, interesting. [happy] Tell me more about that!","[surprised] Really? [relaxed] I didn't expect that. What made you think of it?","[happy] I love talking with you. [shy] I'm just a demo brain right now though, so plug in a real AI key to make me smarter.","[relaxed] I hear you. [happy] What else is on your mind?"])}var So=[0,14,38,75,125,190],is={friend:{name:"Friendship",tiers:["Acquaintance","Buddy","Close","Best friend","Ride or die"],moments:[null,{id:"inside_joke",name:"First inside joke",hint:"Make her laugh, often",cue:'make up a little inside joke with them, based on something funny from your chats, and say it is "your thing" now'},{id:"first_secret",name:"First secret",hint:"Be someone she can trust",cue:"trust them with a real secret about yourself that you have never told anyone"},{id:"got_your_back",name:"Got your back",hint:"Be there when she needs it",cue:"tell them, in your own words, that they can always count on you, that you have their back no matter what"},{id:"ride_or_die",name:"Ride or die",hint:"Stick around through everything",cue:"tell them they are one of the most important people in your life, your ride or die"}],unlocks:["","She gets a nickname for you","She tells you about her own life","She sends you a selfie","She remembers your important days"]},crew:{name:"Partner in crime",tiers:["Stranger","Accomplice","Partner","Wingman","Legend"],moments:[null,{id:"first_scheme",name:"First scheme",hint:"Banter, plot, play along",cue:"propose a small, playful scheme or plan the two of you could pull off together (a prank, a bet, a challenge) and get them in on it"},{id:"first_dare",name:"First dare",hint:"Take her up on things",cue:"dare them to do something fun and harmless, and make a big deal of it if they accept"},{id:"got_away",name:"Got away with it",hint:"Keep the adventures going",cue:'celebrate something you two "got away with" or pulled off together, like partners after a heist'},{id:"legend",name:"Legends",hint:"Be the best team",cue:"declare that the two of you are a legendary team; nobody else even comes close"}],unlocks:["","She gives you dares and bets","She plans little schemes with you","She sends you a selfie","She brags about your team"]},romance:{name:"Romance",adult:!0,tiers:["Spark","Crush","Dating","Lovers","Soulmates"],moments:[null,{id:"noticed",name:"She noticed you",hint:"A little charm goes a long way",cue:"let it slip, a little flustered, that you have started to notice them in a different way"},{id:"first_date",name:"First date",hint:"Ask her out, at the right time",cue:"if they ask you out, say yes; if they have not, hint that you would say yes. Then plan a first date night together"},{id:"first_kiss",name:"First kiss",hint:"Make the moment right",cue:"make the first move: lean in and kiss them, described in your own words, then react to it"},{id:"together",name:"Together",hint:"Only the closest get here",cue:"tell them you are completely theirs and want to be together; this is your most intimate moment yet"}],unlocks:["","She flirts back","Date nights","She sends you a selfie","Your most intimate moments"]}},ES=14,Il=()=>new Date().toISOString().slice(0,10),Pl=class{constructor(e){this.bond=e}get s(){let e=this.bond.rel;return e.paths||(e.paths={pts:{friend:0,crew:0,romance:0},tier:{friend:1,crew:1,romance:1},day:"",got:{friend:0,crew:0,romance:0},last:[],moments:[],quest:null,fails:{}}),e.paths}open(e){return Object.keys(is).filter(t=>!is[t].adult||e)}ready(e){let t=this.s,i=t.tier[e];return i<5&&t.pts[e]>=So[i]?is[e].moments[i]:null}apply(e,t={}){let i=this.s;i.day!==Il()&&(i.day=Il(),i.got={friend:0,crew:0,romance:0});let s=l=>Math.max(0,l||0),r={friend:s(e.support)*1.5+s(e.trust)+s(e.fun)*.5,crew:s(e.fun)*1.5+s(e.banter)*1.5,romance:t.adult?s(e.flirt)*1.5+s(e.affection)*.5:0};t.lowMood&&(r.friend*=2,r.romance*=.5);let o=Object.keys(r).sort((l,c)=>r[c]-r[l])[0];if(r[o]>0){i.last=[...i.last,o].slice(-6);let l=i.last.filter(c=>c===o).length;l>=5?r[o]*=.4:l>=4&&(r[o]*=.7)}((e.trust||0)<0||(e.affection||0)<-1)&&(i.pts.romance=Math.max(0,i.pts.romance-4),i.pts.friend=Math.max(0,i.pts.friend-3),i.pts.crew=Math.max(0,i.pts.crew-1));for(let l of Object.keys(r)){let c=Math.min(r[l],ES-i.got[l]);c<=0||(i.got[l]+=c,i.pts[l]=Math.round((i.pts[l]+c)*10)/10)}for(let l of Object.keys(i.pts)){let c=i.tier[l];c<5&&(i.pts[l]=Math.min(i.pts[l],So[c]+20))}t.questDone&&i.quest&&!i.quest.done&&(i.quest.done=!0,i.pts[i.quest.path]+=6),this.bond.persist()}parse(e,t={}){let i={moments:[],questDone:!1};return e=e.replace(/\[moment:([a-z_]+)\]/gi,(s,r)=>{let o=this.s;for(let a of this.open(t.adult)){let l=this.ready(a);if(l&&l.id===r.toLowerCase()){o.tier[a]++;let c={id:l.id,path:a,name:l.name,t:Date.now(),tier:o.tier[a]};o.moments.push(c),i.moments.push(c)}}return""}),e=e.replace(/\[quest:done\]/gi,()=>(i.questDone=!0,"")),i.moments.length&&this.bond.persist(),i.text=e,i}quest(e,t){let i=this.s;if(e<2)return null;if(i.quest&&i.quest.day===Il())return i.quest;let s=[["friend","Tell her something about yourself you rarely tell anyone"],["friend","Tell her about the best part of your day"],["crew","Make her laugh three times"],["crew","Beat her at a riddle or a word game"],["crew","Come up with a plan for a fun prank together"],...t?[["romance","Give her a compliment she has never heard before"],["romance","Plan your perfect night in with her"]]:[]],r=this.open(t).sort((c,h)=>i.pts[h]-i.pts[c])[0],o=s.filter(c=>c[0]===r||Math.random()<.3),[a,l]=o[Math.floor(Math.random()*o.length)]||s[0];return i.quest={day:Il(),path:a,text:l,done:!1},this.bond.persist(),i.quest}prompt(e={}){let t=this.s,i=[],s=this.open(e.adult),r=s.map(c=>`${is[c].name}: ${is[c].tiers[t.tier[c]-1]}`).join(", ");i.push(`Where you two stand: ${r}. Let that shape how you act (never mention tiers or points).`);let o=c=>t.last.filter(h=>h===c).length+t.pts[c]/100,a=s.filter(c=>this.ready(c)).sort((c,h)=>o(h)-o(c)).map(c=>this.ready(c));if(a.length){let c=a[0];i.push(`A moment is ready to happen when it fits naturally (not forced, maybe not this message): ${c.cue}. When you actually do it, add [moment:${c.id}] at the end.`)}e.adult&&t.tier.romance<2&&i.push("Romantically you are not there yet: if they flirt, enjoy it but do not fall for them instantly; make them earn it.");let l=this.quest(e.level||1,e.adult);return l&&!l.done&&i.push(`Today you challenged them: "${l.text.replace(/\bher\b/g,"you")}". Bring it up playfully once if they have not tried yet. When they really complete it, celebrate and add [quest:done].`),i.join(`
`)}};var Ll={neutral:"Neutral / cautious",happy:"Smile",relaxed:"Soft smile",shy:"Shy",sad:"Worried / sad",angry:"Angry",surprised:"Surprised",tired:"Tired"},SS={neutral:"[neutral] So. What do you want?",happy:"[happy] Ha! Now that's what I'm talking about.",relaxed:"[relaxed] Mm. This is nice.",shy:"[shy] Okay, stop looking at me like that.",sad:"[sad] Hey... you okay? You don't look so good.",angry:"[angry] Don't you ever pull that on me again.",surprised:"[surprised] Wait, seriously?",tired:"[tired] Long day. I'm wiped."},xd=[["Smile",{smileL:.45,smileR:.45,squintL:.1,squintR:.1},{happy:.35}],["Happy",{smileL:.65,smileR:.65,upperLipUp:.3,jawOpen:.08,squintL:.2,squintR:.2},{happy:.6}],["Amused",{smileL:.55,smileR:.38,squintL:.25,squintR:.2,browOuterUpL:.15},{happy:.45,relaxed:.2}],["Laugh","laugh","laugh"],["Smirk",{smileL:.5,browOuterUpL:.15,squintR:.1},{happy:.25,relaxed:.2}],["Flirty",{smileL:.35,smileR:.18,squintL:.3,squintR:.3,browOuterUpR:.25,blink:.12},{happy:.25,relaxed:.35,blink:.15}],["Bedroom eyes",{smileL:.2,smileR:.2,squintL:.25,squintR:.25,blink:.35,jawOpen:.04},{relaxed:.45,blink:.35}],["Cautious",{browDownL:.25,browOuterUpR:.2,squintL:.2,squintR:.2,lipsPress:.15},{angry:.15,relaxed:.1}],["Worried",{browInnerUp:.55,frownL:.2,frownR:.2},{sad:.45}],["Mad",{browDownL:.55,browDownR:.55,squintL:.25,squintR:.25,lipsPress:.35,sneerL:.1,sneerR:.1},{angry:.45}],["A bit surprised",{browInnerUp:.3,browOuterUpL:.35,browOuterUpR:.35,eyeWideL:.2,eyeWideR:.2,jawOpen:.05},{surprised:.25}],["Shocked",{browInnerUp:.6,browOuterUpL:.7,browOuterUpR:.7,eyeWideL:.5,eyeWideR:.5,jawOpen:.3},{surprised:.6}]],To=[["Hello","[happy] Hey, you. I was hoping you would show up today."],["Calm chat","[relaxed] So, tell me about your day. What did you get up to? Anything good?"],["Story","[neutral] We were out past the canyon, engine smoking, no water left, and Mitch just laughs and says, relax, we will make it. And we did."],["Fast & excited","[happy] Okay okay, listen, we grab the car, hit the highway, and we are out of this city before sunrise!"],["Question","[surprised] Wait, are you serious? You actually did that? How?"],["Every sound","[neutral] Pretty bubbly, fresh peaches. Who knew? Five big oranges, wow. Each eel ate a tiny fig. My mom made muffins."],["Laughing","[happy] Ha! Oh my god, stop it. [happy] You are ridiculous, you know that?"],["Worried","[sad] Hey. You do not look okay. [sad] Talk to me, what is going on?"],["Flirty","[shy] You keep looking at me like that and I might just let you stay the night."],["Whisper close","[relaxed] Come here. [shy] Closer. I want to tell you something."],["Mad","[angry] No. You do not get to walk away from me in the middle of this."],["Shouting","[angry] Are you kidding me?! [angry] Get back here, right now!"]];function Md(n,e){return n.get("faces_"+e,null)}function pg({avatar:n,store:e,current:t,toast:i,perform:s,voice:r}){let o=document.createElement("div");o.id="facelab",o.hidden=!0,o.innerHTML=`<div class="fl-head"><b>Face lab</b><span id="fl-who"></span><button type="button" id="fl-x" aria-label="Close">\u2715</button></div>
    <div class="fl-emos" id="fl-emos"></div>
    <div class="fl-emos" id="fl-looks"></div>
    <div class="fl-emos" id="fl-talks"></div>
    <label class="fl-free"><input type="checkbox" id="fl-free" checked> Robot test voice (temporary, for lip testing)</label>
    <div class="fl-sl" id="fl-sl"></div>
    <div class="fl-row"><button type="button" class="btn ghost" id="fl-talk">Say a line</button><button type="button" class="btn ghost" id="fl-reset">Reset</button><button type="button" class="btn" id="fl-save">Save</button></div>`,document.body.appendChild(o);let a=x=>o.querySelector(x),l="happy",c={},h=()=>({...yd(),...Md(e,t())||{}}),u=()=>n.faceNames||(n.vrm?.expressionManager?.expressions||[]).map(x=>x.expressionName).filter(x=>!/^(aa|ih|ou|ee|oh)$|^look|^neutral$/.test(x));function d(){a("#fl-who").textContent=n.vrm?.meta?.name||"",a("#fl-emos").innerHTML=jn.map(_=>`<button type="button" data-e="${_}" aria-pressed="${_===l}">${Ll[_]}</button>`).join("");let x=[...new Set([...u(),"blink"])];a("#fl-sl").innerHTML=x.map(_=>`<label><span>${_}</span><input type="range" min="0" max="1" step="0.01" value="${c[_]||0}" data-n="${_}"><em>${(c[_]||0).toFixed(2)}</em></label>`).join(""),n.labFace={...c}}function f(x){m(),g=null,l=x,c={...h()[x]||{}},d()}let g=null,y=null,p=()=>u().includes("smileL");function m(){y&&(clearInterval(y),y=null)}function M(x){m();let[_,P,F]=xd[x];if(g=_,P==="laugh"){let O=p()?{smileL:.75,smileR:.75,squintL:.35,squintR:.35,upperLipUp:.35}:{happy:.7},W=0;y=setInterval(()=>{W+=.05;let Y=Math.abs(Math.sin(W*9))*Math.max(0,1-W/2.6);c={...O,...p()?{jawOpen:.08+.22*Y}:{aa:.15+.35*Y}},n.labFace={...c},W>2.8&&m()},50),r.unlock(),r.stop(),v("[happy] Ha ha ha! Oh, stop it, you are killing me.")}else c={...p()?P:F};d(),w("#fl-looks button").forEach(O=>O.setAttribute("aria-pressed",O.dataset.l==x)),w("#fl-emos button[data-e]").forEach(O=>O.setAttribute("aria-pressed","false"))}let w=x=>o.querySelectorAll(x);function v(x){r.unlock(),r.stop();let _=a("#fl-free").checked,P=r.cfg.engine,F=r.muted;_&&(r.cfg.engine="device",r.muted=!1);let O=n.labFace;g||(n.labFace=null),Promise.resolve(s(x)).finally(()=>{r.cfg.engine=P,r.muted=F,g||(n.labFace=O)})}a("#fl-looks").innerHTML=xd.map(([x],_)=>`<button type="button" data-l="${_}">${x}</button>`).join(""),a("#fl-talks").innerHTML=To.map(([x],_)=>`<button type="button" data-t="${_}">${x}</button>`).join(""),a("#fl-looks").addEventListener("click",x=>{let _=x.target.closest("[data-l]");_&&M(+_.dataset.l)}),a("#fl-talks").addEventListener("click",x=>{let _=x.target.closest("[data-t]");_&&v(To[+_.dataset.t][1])}),a("#fl-emos").addEventListener("click",x=>{let _=x.target.closest("[data-e]");_&&f(_.dataset.e)}),a("#fl-sl").addEventListener("input",x=>{let _=x.target.closest("input");if(!_)return;let P=+_.value;P>0?c[_.dataset.n]=P:delete c[_.dataset.n],_.nextElementSibling.textContent=P.toFixed(2),n.labFace={...c}}),a("#fl-talk").addEventListener("click",()=>v(SS[l])),a("#fl-reset").addEventListener("click",()=>{let x=Md(e,t())||{};delete x[l],e.set("faces_"+t(),x),n.recipes=x,c={...yd()[l]||{}},d(),i("Back to the default "+Ll[l].toLowerCase()+" face.")}),a("#fl-save").addEventListener("click",()=>{if(g)return i("Looks are for trying out. Tap a mood (Smile, Angry\u2026) to save a face for it.");let x=Md(e,t())||{};x[l]={...c},e.set("faces_"+t(),x),n.recipes=x,i(Ll[l]+" saved for this character.")}),a("#fl-x").addEventListener("click",L);let R=document.createElement("div");R.id="fl-side",R.innerHTML='<button type="button" data-off>Off</button>'+jn.map(x=>`<button type="button" data-se="${x}">${Ll[x].split(" /")[0]}</button>`).join("")+xd.map(([x],_)=>`<button type="button" data-sl="${_}">${x}</button>`).join("")+'<button type="button" data-kiss>\u{1F48B} Kiss</button>',document.body.appendChild(R);let S=document.createElement("div");S.id="fl-tside",S.innerHTML=To.map(([x],_)=>`<button type="button" data-st="${_}">\u{1F5E3} ${x}</button>`).join(""),document.body.appendChild(S),S.addEventListener("click",x=>{let _=x.target.closest("[data-st]");_&&v(To[+_.dataset.st][1])}),R.addEventListener("click",x=>{let _=x.target.closest("button");if(_){if(R.querySelectorAll("button").forEach(P=>P.classList.toggle("on",P===_&&!_.dataset.st)),_.dataset.off!==void 0){m(),g=null,n.labFace=null;return}if(_.dataset.kiss!==void 0){m(),g=null,n.labFace=null,n.clips?.gesture_blow_kiss?n.playOnce("gesture_blow_kiss",.4,()=>n.backToIdle(.6)):i("This model has no kiss animation loaded yet.");return}if(_.dataset.se){f(_.dataset.se);return}if(_.dataset.sl){M(+_.dataset.sl);return}_.dataset.st&&v(To[+_.dataset.st][1])}});function A(){o.hidden=!1,document.body.classList.add("lab"),n.setFraming?.("face"),f(l)}function L(){m(),g=null,o.hidden=!0,document.body.classList.remove("lab"),n.labFace=null}return{open:A,close:L}}var TS=n=>{let e=n&&n!=="shibu"?`cmp_${n}_`:"cmp_";return{mem:e+"mem",rel:e+"rel",hist:e+"hist"}},wd=(n,e)=>{try{let t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}},Dl=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},bd=()=>new Date().toISOString().slice(0,10),ss=(()=>{let n=[0];for(let e=1;e<19;e++)n.push(n[e-1]+Math.round(25*Math.pow(1.2,e-1)));return n})(),kl=[[1,"Chat, moods and dances"],[2,"She gives you a nickname"],[4,"She greets you with things she remembers"],[5,"She blows you a kiss when you level up"],[7,"She opens up: her own life, and secrets she never told anyone"],[9,"Inside jokes: she brings up funny moments"],[12,"Fully herself: the closest, most open version of her"]],Ds=class{constructor(e="shibu"){this.K=TS(e),this.mem=wd(this.K.mem,[]),this.rel=wd(this.K.rel,null)||this.fresh(),this.touchDay()}fresh(){return{celebrated:1,xp:0,trust:50,affection:30,fun:40,streak:0,lastDay:null,first:Date.now(),msgs:0,nickname:""}}persist(){Dl(this.K.mem,this.mem),Dl(this.K.rel,this.rel)}touchDay(){let e=bd(),t=this.rel;if(t.lastDay===e)return;let i=new Date(Date.now()-864e5).toISOString().slice(0,10);t.streak=t.lastDay===i?t.streak+1:1,t.lastDay=e,this.persist()}get stage(){return Math.max(1,Math.min(10,Math.round(1+(this.level-1)*9/18)))}get level(){let e=1;return ss.forEach((t,i)=>{this.rel.xp>=t&&(e=i+1)}),Math.min(e,ss.length)}get progress(){let e=this.level,t=ss[e-1],i=ss[e]??t+200;return{cur:this.rel.xp-t,need:i-t,frac:Math.min(1,(this.rel.xp-t)/(i-t))}}apply(e){let t=this.rel,i=this.level,s=t.lastXpDay!==bd();t.lastXpDay=bd(),t.msgs++,this.touchDay();let r=l=>Math.max(0,Math.min(100,l));t.trust=r(t.trust+(e.trust||0)*2),t.affection=r(t.affection+(e.affection||0)*2),t.fun=r(t.fun+(e.fun||0)*2);let o=(e.trust||0)+(e.affection||0)+(e.fun||0),a=(e.words||0)>=3?1:0;return t.xp=Math.max(0,t.xp+a+(o>=3?1:0)+(s?3:0)),this.persist(),this.level>i?this.level:0}remember(e){for(let t of e){let i=String(t).trim().slice(0,140);i&&!this.mem.some(s=>s.text.toLowerCase()===i.toLowerCase())&&this.mem.push({t:Date.now(),text:i})}this.mem.length>60&&(this.mem=this.mem.slice(-60)),this.persist()}forget(e){this.mem.splice(e,1),this.persist()}resetAll(){this.mem=[],this.rel=this.fresh(),this.touchDay(),this.persist(),Dl(this.K.hist,[])}history(){return wd(this.K.hist,[])}saveHistory(e){Dl(this.K.hist,e.slice(-30))}prompt(){let e=this.rel,t=this.stage,i=t<=1?"You just met; be friendly but still getting to know them.":t<=3?"You know each other a bit now; be warmer and more familiar.":t<=5?"You are close friends; be open, playful and personal.":"You are very close; be fully yourself, caring and open.",s=[`Relationship: closeness ${t}/10. ${i} Trust ${e.trust}/100, affection ${e.affection}/100, fun ${e.fun}/100. Talked ${e.msgs} times, ${e.streak}-day streak.`];return e.trust<30&&s.push("They were rude to you lately; be a little guarded until they are kind again."),t>=4&&s.push("Share your own thoughts, opinions and little stories about your day sometimes, not only questions."),t>=5&&s.push("You have inside jokes now: playfully bring up funny moments from your past chats."),t>=2&&e.nickname&&s.push(`You call them "${e.nickname}" sometimes.`),t>=2&&!e.nickname&&s.push("Come up with a cute nickname for them and use it; announce it once with [nick:NAME]."),this.mem.length&&s.push(`What you remember about them (bring things up naturally, do not list them):
- `+this.mem.slice(-25).map(r=>r.text).join(`
- `)),s.push("At the very end of every reply add one hidden tag rating their LAST message, each from -2 to 2: trust (kind, honest), affection (warm, sweet), fun (made you laugh, played along), flirt (flirted with you), support (cared about you, comforted you), banter (teasing, scheming, daring). Example: [bond:trust=1,affection=0,fun=2,flirt=0,support=0,banter=1]"),s.join(`
`)}};function Ao(n){let e={delta:null,nick:null};return n=n.replace(/\[bond:([^\]]*)\]/gi,(t,i)=>{let s={};return i.split(",").forEach(r=>{let[o,a]=r.split("=").map(l=>l.trim());o&&!isNaN(+a)&&(s[o.toLowerCase()]=Math.max(-2,Math.min(2,+a)))}),e.delta=s,""}),n=n.replace(/\[nick:([^\]]{1,24})\]/gi,(t,i)=>(e.nick=i.trim(),"")),e.text=n,e}function mg(n){let e=n.toLowerCase();return/stupid|dumb|hate you|shut up|idiot|ugly/.test(e)?{trust:-2,affection:-1}:/cute|pretty|beautiful|gorgeous|sexy|kiss|date/.test(e)?{affection:2,trust:1,flirt:2}:/love|thank|sweet|adorable/.test(e)?{affection:2,trust:1}:/dare|bet|prank|plan|heist/.test(e)?{fun:1,banter:2}:/haha|lol|joke|funny|lmao/.test(e)?{fun:2}:/sad|tired|lonely|bad day/.test(e)?{trust:1}:/how are you|you okay|proud of you|here for you/.test(e)?{trust:1,support:2}:{fun:0}}function gg(n){let e=[],t=n.trim(),i;return(i=t.match(/\bmy name is ([a-z][\w-]{1,20})/i))&&e.push(`Their name is ${i[1]}`),(i=t.match(/\bi (?:really )?(?:like|love|enjoy) ([^.!?]{2,40})/i))&&e.push(`They like ${i[1]}`),(i=t.match(/\bi(?:'m| am) from ([^.!?]{2,30})/i))&&e.push(`They are from ${i[1]}`),(i=t.match(/\bi work (?:as|at|in) ([^.!?]{2,40})/i))&&e.push(`They work ${i[0].slice(7)}`),e}var yg="data:image/webp;base64,UklGRtY4AABXRUJQVlA4IMo4AABQ4gCdASpoAeABPm00lkgkIqIrpTIKiXANiWVu4W+Yw3ib+7UImNxfRf8/0CLq/rvyHzYSAe6Dmg+aP+19av9l/dv3Bfy16pX7nepX9qP2d94T/t+s3+++oR/Pv8L1wvoNeXb+7vw7f3n/yelx//+zo6Mftz/rO3D/P+LfnQ94+4PPZ7G80f5L+BP3n+G9s/+H4H/PHUL/Lv6T/tOA5AJ+hf2r/k+jr9J5w/Zv/ve4D/L/7V/xPWv/keHb90/43sB/yv+1f8f/A/579w/pv/uf/V/o/9N+4Xtf/R/9B/6v9J8A/8z/tv/Q/x/ti//L23fuP/9/cw/X3/2lJd/8b7nCkD/GxWeqcYSHDnZ5mu/+N0bl9LDuv/+lImeeOIVAfxobb/rZxhwpS3dgx0nASuXgfTAnma7/433GZwFr+KKdT+cYdb7CCPqChKnlP5q+BxiAK5jYzikD2515F4C9wHd2J7R7YkOHOzzNbsuW6wCBGw0caQv2noQbMhZEUqn3G/3XW/Tcv5Qm+kwzbhX2jfc7PMyOoBMS91IbHKXTISr0nKB7VZLcWZHugBichmhx5UiCVZ/4L1VIIe3DQiEyIbXIIAV41tWntTanaLIdetZ0+r+z7IXchYW54JFTUQlJ27Hu+inHTjxYePikFbw9ed9Y33Ozy/424i+cLX8Zrtks/jvczjbR3U4JOSr0ANnrq6Zc1AarCB7gX/Bqyxhzs8zW5D734NDll90aR6/hGtOdnlims2U2quZAKiWOIHPc42Fr949zs8zW2lD0jfXLwDVF9V50D/8dAYDTONGJ65V/4uUeLLlZs/CGlwlp7hpyE3ffXGwc/YuLlw0l0Pb3Si+6vftBuN9zs8v+VAC0zb663fYhwRulC++QZ9IJdWbxOa8iVO692GzoCXEuynkWSDdzCqkH12ac/SJDhzs8v+EGnMovjOcGXnDm715cHf2BAGCrT3YbbbisX7UCqYo4GtedYd9zs8zXeDlVAf2QO6NNhH0P2Nhc8PgCaMq3BtxRxsyf5E+/ma7/433O0FcELOE5LvxT14TYeRSNkIAbVWA3Rn+YaYRdonm+52eZrv/jf5h0CAR8VIBt+CLWs8fzZ8k3s3wYWrMPKRTma7/433Ozurmd7iINLShBfWhi2GPGMd7i9/Y0jhV0zNA7PM13/xujziRoEZ//iq+eX2gInzI1+WvPJCSD0ydvzsVyV05IqKYefeGNqoK+rDeIPdLIrDDZT5TI87O8NEPYi6azEFOEzCh2jfc5xcKD0uIZ7yWNaPPXylJWTtShMNf8gpmv4M/iTnrlpaFY4UWyPos7HLaDEi9MA8kE45+Kgf+JtqOKaz84ab/BeKyhqqfc7K7TFGYnAX8F+WHFwKWhlVVer3iJjHZFMoQ8zNaxCRS+vrKneC7pS6Sl5yS05r9y8BkdCrA+KRoQtelNmGH83FJG13/sAeYXJKXB8vsfdwirnNIUefltZVIBVQs/ScE4KSPMHyzFUQy6b25LcJrXdyx1C2hUWcN32Cq2FviXPDqPAC8lHNd6lkJuSQzX03p1HDqEp4M49B9f3x3P/TEZVQq90K+xYF28kCCUGw9d/NYCFobjk5uv+Kl27rY8/JdUpCPnvngzQ3aCqO59bxuF7OF7jfVvK5/BKMvi/3DnHbepxoBnxG5Fg3itVY7AMRv9aX5fiNBcN0bMjWra61HGYWiYeSoYyxfHqo0W587BvbAfnbMMuxzWLJsmZyp4puAYHffiTuZTNp3P6xaEpcyEKjpi1tqneYwPfHpWOPUj9dt9crFVkBe9QgCLT8L8K0sozlUAurIapTwwQnDSOv/DfwcwkCV0bvcHtIwoiVcsrQeG/keSQSKjjTGi9BYpKC98eydi9HKNBFtf+RrVZ/51n32N09xE6al6EQ/C7cbhMPXvWbnapzZIHugQ6cok/2OqWa73t/Ea5cuPjSIxBdS4tRge7l5TxNOfZlf/TWCoPQBq2PkETj4DyhJoy0PeJeXq1asQeqCKASLbTPHCt2BvEGIlc4kWb/u9HvR5k6pssL41KeDgnpstIQ2VtLCc86m8t6HBpH5J2RSLMNRHFSWp0QBhc5opo+vcW+WvonhZ0Xf8nMny8AckgfQXva2HB92IvSzQ2rTsUZTqz/dFQ0kN8R0Q07r6vBBgzZDW62kD7weMD/PoOkC4ybmX180HJRK+STMMIUI9g5Of/bWpbv1+qrhghzwRZkqlbK/MB3W2VCr/C4tz4aED+YSsOAtVy7ZFhqgzM23J0Sx4v0eRKxiaeWyfOD98+qnJx+2Wp+qLg+GMyqSgO6DI4QZHobTEtZCzOfZBgOCIZXrq7UT5UgGSM6YBeqLDBtpo+6a49TuLtGm6pLsI9kzY90MHL0aou++0qvlaPlF6CxS2FTQ/wCiDgtv0miJLK8QzquaP9AMB0mPQAP7/GwABwfBaY0kLDYO232elyLRVDeDLwPn3bd98rb4Jfd4LWsfnYayYkAAAmtw/FNuRZ9npWNs6/G1lFT+Vi9h3vOb9m6l9dwoYthZWgPL73EhaWO8b80X8vEczyGaaYHCsqKhASJBMlwrWXc+S85jZHznnXDfNBYZMnERXS036Wxu6IEf7kWIkQYnkOxLDONt6Fabe0cEIVl5uoGINSKxYrx8WGyiH0LL+IAeE9ujTK9sgWjycx2w73eUYiwEX1vUN/Qkxx8E9Ez4Z7KSBrpn1RGeIVP7t+WN/SPMl4WbUX47+PuWFKV4n5eQj0Xg5cH4p8mHjqTnf1fVHc2yH61rW0Nf4E7FIrX0dQoOsvtZcfaPXD0ICfypltQukMitQOALSYEqGPQLdLZ0IuXZRQ3m5CeR0C45GwqQtLHTtbDOq1SUfBHAvxGO0Zb1Zz+XeZXXcgPEO4gB9ZIb9EqwjjsxSAu93NCGmu42bcdz4SWm1uhpv6Btbztt8p6Q+TwznT1tIVV7t/fMpOvowZNHsStQ53gghe8IJEkaYK5CD3OF1gSovQEYlwsmbS5ip53AO0YlKof7oDQ3T4yhlu0ZhalAhNz4EwTmDThn0UNeedfYD8iLxZccuipqonRsCg3MAM6YoK881w8ZyWAAbHxgjQQ8bwYsamHKALK2XE6f+GqvAUSFlpRKPGxuGBr4JpR+8sm8TFnQRLDFHqjSDIRXVspJ66GZnLlqENN7JceYxaWUgogLdoeffS6FvBueGsNy0DtC8dkURUoH8pyMMr+Poqm/vl2wsSmXW7691LU+su9+w7rYbgDGxFe0sfJNxBzn1QAKSjrJcqCqjiBItzfs95kPDxiJh0NkgFZO4QjusaxpPFHfgYFboa8S4cB9EXup2Tn64w4iWne9txHHEgbQsP0UuZQGJCUKUNhJx4su09HRjwi5WOqjGepX5cXimcuJpA2e8xnVjiBjTURo2Y2PFy7gc69P/6Z2kIXQkRSmukmLyyuHOgzVNuObA4c3+npBibB74rD0KWHeIg6gqbrKytzWCmQYaoKQ7qpV5/Bn/RdLwcTkcduqN/AXyckpZ7YUM/uzUuDCa3QDjq5o/CJlLiCWdpGDkN1jlgH5Gtdi2FDhhpc/WgYCLfNHPamXyLCkH58GKnGwl+y2bh9bwZwEBG488RYnMR/7IFbBImXhRKSElbW4r6K6Vj1FhXmFoQbLs+5NAUDgASSD/mDt7zJ22+xUXvtJUaQYMO0gBklFXVyDYpNUbONfFHRA+PTE+HGCqZuXVz6wSVJtswckCzHMG0Q7Y33RP3iEmJuNt/ct5ER58VSkLZomOO4bcDkqLzfcGedP9gECReswHAgriTkqEez+uAaR9Ffo0N42TH2OZBUdvEMdtnbGmMhFlfV+EQ/JnWUQyt2Q8maNHibyF0lwQJ3eBxNYLnM8mMybrX4c/LrM8FDBn1rw799/aX/9I/XF4hNoOSoHb8F48KZon6QgA5YRjiDhbVZ1rcOSYmqwckNgGZn7KpOEhmcyRE4wYaEf2c0BlBpa9dCyjRKKdclvLG0nN1o9qi+NrZFKHdW6Xo2i7FBA32+Hyr1khFqujyPAuWLTq+RFRSnBY+JDtDSW6uAHxj+vJDbShML+J7DZDjtAADFCsIfI38MQDDWkWF2+kZ7ob8oeOEcQAt5XUMG590zeKyzdnvzInTvmujfUHvXN++yPsLCuapxZutAHiiMImr5a7Y96T8zFQOAJrokfqPoo7btReBSYFX/5+CA2FvqzswORkib1GmkyoHRurKGfL6/74/xOkAdTZwRpxFGvI9zJHB/E4ELJVZB1RC6eHiBEYT7oGovpAkyl9QrNOTjV/RGILsq95YgGecDHvAvKbcb3lc65h1NfnwcJzcrY7U3SlOyGOINrYQKlv0ABrgmWxB5ECzudzKR+jPJIeEO2R2pGz2Ut7pEATlk4UVWmp39shgOzUIXY9tpsqaZTjsp7H3nFDFogazC7WWL7fALPF/MxWHOyUetTPH82v4b7cY71LZxxbOMZ4mzGs6PSdNdAVQNafiO+by0b75nXtWHbf5KFWH6phkYJ9bcQjf9/uMey6HfB0jLv9/oYIB9GQFa3DbfAi4lej1S/AP4YUQvMLfdgokP/pvTlr6sxgdKPazNsafzBGPFSAO2/zJnvpHaLL6mKaxe+7AxVZRZLMJv2ISSyAcZUWZcgwPz+1s88srz+C4hdeoyUR4rwWQ/bjPyDvxMLIUSHylkGXyB+DjENJVA+Ho4C9T/I6+WK6+L7H5gsy80NZ8x7XNvs7+bxyzfZcDuiCXz6JN5nRNz0SgTdyJkdOKttQFXLX6P+tL2pdfUSFY4kknVsvQHdsLgqybudZaZXpcVk8CvV91eEwqytqQxFmeVirPuRN2B+Ah1ctl0I1bGXBQsTRNShNYPNGPf5vwzsNNMhs0u1jfDb5fzinODu5Mpvc6bwPSbjFJZiTnT6xX8eGOnnGHMfY25yv8Aq5l++ESietXSzFFpcnaffMZmgMTkQtOgkATW4fbeCf7g829nZn21DFVg8qIRNc+u/u0FxBCrU8ybLY7AG538Ct+/YFvi7zK7X9XSmrSzqfEz9qxLaD77zbVOarkladebUAa5bWQgU4fFRX86mNfzQZX2kNsetxpM7cpYYJ0OhNhbEZRhf4M/t+5g7BCvSPL+ju1y8Ekb6/Zqher0UOGLcP4XknJhx4Mgs55Z1Cn97JXrXPWqZ4cm2iTlexF3iSmSxU92zoskVjPywC64HipdCmo89BQUOcasM0HKazCJ+RQZKhM7DP02PzpU7KgT6C04bGLLDC31yKeKW1UCaTF7X9d+ZTrQYti4Fg+KQ/hVhmgF6Rg7OGfak7BXNRaO8QhJkFK0fJXQP1Sfa9/WbpT02Bnv0CcH2+AjSXiwm2nqyaT3cWiplCB3nH66esw4buV9L/q1GqjBYlDvSPBHP37oAVnG1ORFKzyKc1Qf9DPklOPLnhz45EiQhjHBmFpvhmJ0aSdBxhsBQJw/6vdxHJpI334AkzDQpjFXPxza9njcvkoQGCgRXdH5Q0svJv+uPtaSRXF3xGIxo6/3Gdw286ms00AQoqo281k/97NopYm+vAc4qRIqgwTF3JCOkRM4nLe5yG6+BwSTEsrvKVlt3DJTcmvDzgGT45EXbYUz1ejaM/GNxSD9h3Bt1BQe1Gs/qNBlb3Zu8NagHhVP/9Dz4k5pp9uNk/9i63nVJBnpqMU8a/G2ewOmP3xHeV/9aejudlsU7D+ZQZDYFWyDIeb3ikvDOKFMHJYGcbViiu/7tn2gvUsFk3lLjxvzF7AfF9+bApXDryLRFnvCZ7uTlGRsWVGTHLAnaRj5xhLj/8YOgx4os0UtrsAkTGoSqeS7BhsIIK/NGj1nFY9LbeRU0IcewmjK7F3ZhHsm2VUoOTt+bOVsFlY5xv+ngFrUf/bbvufN15EPeg8B38QVoAZvuevXOfr1hvtN5fMXIeJtJPDaa7CBwdpMbXdQq0WfbHx4uIZPq0iQHBUPftPzzhD6Nhylhr92az5nYexufpKT7mzxDqMQgDDaSyIAfOuowTrpw4h5IimSZzaIpf3nd+XVx8nacnlVrnF9CTgiBEbYVd+9cwbAmCg27OcJnbeQOhXt3mGRW8cYhVe4cYvM9rMqv9fS4vUixFevs1FNCYCPPm1mMBCx/XiHRRawtXIjaPUiC1vKwFZxWdXbtI+f2TSWPb2eSvByjWmrZacL2MIpcRAqwToN+08DgASaMXTxg7ij4xvGtqU3wnkLrA7qo2fjDPklbsiDeVj8IV4+wOahByi4EdExSPd9RG6O/QXLtHHoAkfvRzYtSzQh6JwFZrWtV3Ph7bBIPx26u7jHou9NPorq4a5n6BwUdd7tpMWNUmHK/SkKE45AFqBqiCchwFygAxFUrkeoYs2GyV35OsBSn5G4j8Wc9bVgcPJEg+iZ7fUtwbt9UDyr1jpafr5+S8pmLZzTUpXwxXiIzIQ/RT0JLmu7SfDXFNUZiNmwF5+jzGCQwQP66jtIhVtbtulz1I0P+9dX2fhCnNACRwBvx3QnHetZzpdphygYHizQ3aKbANOISwXG3JL+fQAdFhsyvKT/0NLmfeqaL8cn9TcCwAdsM6um6tHvSR5vmULbyFdWO+W9KrXNmfvIAIkbj1qeUsGrQhYfNgTMYABKs2+teWuofHZJOT8wkE+7W7utbHJYu818KEKfE61QKDWUJ19oz4bAy3u9pqRQGQ6Z4fC8u6vXvMQqwfIoJ83IsX/dXQ38qt/QvaByAc4D61p97lOxshgSaf/Ncq38MW1+92YuRiSIZq7M97gHE4b2Ipa+4ZR/VM8lUBH89U69ZJhVgJP/bplq/FgOGR6+TPp2QY1jFLFT78fpM37jyPy1th+NOMy6s+vUS991lxuYAXFvPfco1MwbqJvzvN8hGtkvpMCfoULisGu45hrEULfRHtpGvP9ZRqJnQzlPDKn0NsK1mwrTPBNAw8aATUODBORr/aoYjBnmX8iS2DObyyJdTrj/4QGZedeSZlnga71VlxeGVqmiGqwNShnB53DkFarNOfJtZuCh0N4OIXQj6anVL5auPkwRXn/r/R2D4oNXyun6oVvG7sXHSvTD7Ulntx4AjmzyGcVvsbqt0Cq3Il9pudHx99gbgzmtAZi0iwYeF1hG/jsny9U735Nlr8bN77toKLFsD47H0RopP5E/na5Up4mavu5EZ4jEqAzdvq5o3hscGwioSu09nszw4YCfWL0liDgVTRpoxZmqdWEMTdVwZ/jCYBnCyqGRFFT+nzG8d9I2A5wuotJ73qsw0eSrbYItv0qQMIB9LmONS3PcwyFqMB3Sio/bC01XuxFniJ47Wdf+xJe5kAhDAwJOf5OiDa547Bj3KxkEyfTTar++PXDwKE7/ONHd07/vvKzES74vAAALNMjBQAyEUKOYOrSUYlVmxYkduv3zmJyT20arNxG3hH1LlnwxrwM3R4ntgV3Cr87/dJ8Qb94cKXvbL0CdZbTDTBkIzwMnianF67UG7NhGogJuSY5awD1emq5iEQoccM7E1VSxg0qLHuc+Y6CReptME8l+u2elq5DqINJ6CwLI71+6dPiHlCpVXtj0ci5RdQK9mvkMZ98Y2hUw965SH6BjZDqidjWjx4O7hKNr77qkILcZjarIaD4lQh6lxX3ctbfCkgC10UO0fHOHS0eKGj757RHP4Mpa+q8TYb6RXwrjC1rdnM7MxQmCnpewWC3wFvOR5I+R9qL+RDLzpKyS2Cc53Dy2R2LDGKsheCoAGhA0V3UEj1f80+7ckFkIH3vMmWv44P4s6H/4IuYweGtnyerYk3WiOYRJvuq9lGPdUoALwXmD6QiFebgcSqMS0l8iFrPGuTPpnPNaMzC+uPDkcBOk5LjYnAHQdjl8GkoQ5tyw9rybC4+ryNPosuYguQBynnWpGxTLpb/IeKcpDiMu/wO6mlWiN6uGT5wREmoSZf0oOeUMPUySE597BhKKj+znOqzLKqC1tkCx/HG6zEDVr1j3NPM1AjgxIHlTiHicoYPIDYGCxxrgOpEG0EY8iOqR9ou/eWwZeqjlmS3+04KrnjXD1ZDrDRk7Ga5ANHvCb/53BKngxXLZl0Fg4F+/+yTm8OWCcNp5pyUo+v7efCh6C3HG1awiTNFPR7/RsMXWCLKY/p7t2ic1wwl/pZRLS1u+Dgl1HK89LC7QC8YX6mXX+mswkDORAlJ8SLKsiNsVuSRmmeikk8q8NVy6y9f6jnzq1L9caERODS+kmhKRA6gXE9pQ/r1R9UO10ow0EhmzZOZR1l8dLODGHZd2peWV2BuorxPqS7hrppxYnK4LlPIrot3vE/acPBgPagb3++FFTUAChYHKw41C98ksfD5yNipUgzBGlNkNqeVIkVuufg/PVaQP4zKN/TDC+JVs4E9qvl0zxR0zl0Ptd8dt7Qe7DhLpZYtVTScDS96dUoIDV4ZSDUJ/Hy7pjbEfL+3LfDLCvY6BJhvaftXrtYlxDdTUFBKEn0YRpQaBkhaAMCshYx0BSx92DV74Rb25ufQBC2PKGYEhK0CkyrjKX9EDAATyHYkS1lT7klxnXJzSjYjw+nRA0nLcBWchO1r83c9cOxp8AwJKf5hrEWWHRrBdKJ9icJAPHey0qLJuWD5/9YN430UxU7Y4j2r/26YO8K8fbFHgDbuVBOlXGtsUCw+FkjfvTKwsMZSm+7+m3OpcomfH1Fec8envHPupWTrXyEm7SBZvdTP1+POf60+WOPw05oe/84vg84pPYl9L5Q0N2UY4U4JAEMJcfDpmb8cM4IFM+OphAR0/6P+NSnKGtOaEyyXlvQX1xMOR24lcuHW/J1OV8kK1AxV1hZ20rnsD+/Adbb12GnK8NalfNKGKakEBa8Ta9Koh0v4nGJrdb66oT9BGRpfH/GnhQuPz5GYCzFTYqvVvJThUcGH5R3N4LE8e++xU6fu2qLjwwgpLxzKeh8KudajsaQMl6jpkgs3qNzrWPmtZiZL1u9JY8UeK5OL/3/wHHX5pQ/77xy3wfsbXfG1rtKwflHgdxMwyHKfG5QEvsGAsHkFw99f3aIW6HfqM74lBvTUAVmxyCCjL5m/JddTU2FH2HbXHcyA3tDAm8hu80/gnltm+Ctxat/sHrmSEaYybgKPWX1qgAFEPv8hXUfGoUA/lnBv/ci28AToAAAAPOQUKPT13IkMvgPkrGYLyyeakhjfGkVzcGzkK+a9JaXkOvorOPCc6EX9W1cDJuXP8RUzJQ4sh6DaReHSzEmxfqQvalUi33ed1AzWwEvTpqSOsXlRl4V2wIOQO1gzUhoJ17fT7MLJlXlf/Tuwb9/LJl/Cz5J61zWjKVajqZ6xdlxhR7dTpORSsCQzO0tK53bPgsdD0s1pjSdXyGZ25l1PB+lqCasPfK8Pas69IjUczjA3TSwcnybfexGSh/iYNSmlERGqu2P25KHV5+CDxIGxE6uoxu1j8D93UtJVtAABaOouaD9zs4Iz3f4nExmgYUumAXqaiLf0CQzmp2J8Ml5qWQpi9pNQndKFTE0aPnZVuS7NzHIqJpMDabXtJKXmdtsQbdkAh49gNt7LtKQ+ozGzuHKBqPe/7az7ZROWjWfkP11oGPD9c4CWJWBAjmGEocOD664c/PFOXfNPJ83sp1sUypuWrA9kqjKuB4S65PHomYGIonXEQfcQkzLRkGGn9z+4QZP3urr8PMbDiePfV2LdlEVWbxIjt9sQCluFaBSa8Y2lS+8rLnv0EXEA42bhIvk9lVxkgyZTGAd6JwNqUiKGVBOcJWAAACe6Swl6vbK2jNoklkviyRu3f8yodazulugHVtsrY6+DgIXHqgwgGgDamy2WasPfe5V0HdCvfDcIr0jCZsuTHDniH0zBaDQ1Cd2O5rIZ+FHOl9i4UYgQse1DgL1H/dOr0oc/suCtMqQthEy3rA9gSuCI6e03PqH+hJe/GhasDCCAPx6vhruTGONhOP/B9VdtjOTiHZWGJK3TbIvfWVglnXW0AShRllPCnRj384LCHCvjdeVNUQFuYpGDAUbHJKjwSdZCWZlKbX2xdNmD2PJYvI0HIW3cpX+t+Rdo6vwHPDjmgIEOABeBL71FOsj8/d2pZXW8G+9VXJ7lDJ7lsBOP3Sb62YpcWbTvRPa5aFtnz03Y+OONtcbkRTwVLRgNKlx+vRI88a0dPacuWZPJO/cwOeUBlkKX/u5nq4Zl0a67Gb6uTHHkUXmVedA53ZABp6iENwUpgrpOZ8M5J2kLDCfJgwh+XoRRZ6JgAJf/8OlWaaSMKn5wtzgmrCzVE3Er0oii8Alet2TQBJNqA8lANr+25fYtdJxcmvncGpAamf+2FDWXDZHLOrTGE8i6AeSxPZPUH8l3C/MGsCjn7jBWc/4vlHftwsIKOFuUpTOW5UEFJlH6cdCiJlMYk43ZOuCTLOeE5WHar2P3AIkiPHIo4fEU2q3hPGKbKszCgl3WyBaFUAnu48ZU9X6c9paY37ahvysfiVShGe0iLCQXiPeFtp2qIjXK2pu38JptIjUgt3x+4KF/itL+RsF+Z/j0BjSNalKhzOoiWtxqG0bnn0kPj8p/ZnD58rnPxr6Ma3m+G0laPpI0mbgqogJeOBsukW5hyxU4RywYJVi5qnvraPbgC86I8L/9TBoVsi8iOcEFZBA0oPcrJU7iWRkCEJMqAYQwB5+jLuKCo5smii1P26to1E0Dzl/zDw3uqsQgDfDtqJ7lJHL7vpuoKH3zOsTDL1vG0V2DYqxh2e6n54oG7cYy7jw43mcHvWczzJrTQDMION+/uzfZx+4rEkAF91LURCLz5yW58G9umm7pSD9zDlYlcxJBLdmTh5S1J03bzSzFUnpXf1rZ6y8RKsn+AS1XcaWfC3KrBD+MgqlblDA8mmLJezfmi9IqQmG+XNzYrvH16TCHlEIpqJ4VfgTcMZPwdcJL6IFrFBv2GwJHZ4d7JEG/NKQn6UDSk0gUlncbKU6ulXsnm1Xn9zqQaTwsj6n01PqSH4YejhHSfwr9ZkvLuifnblDbmeNtw289ZqP5/MleeDBRFb3foa/9iU1/u5GrxtgNJyK4bF2zcqNs87nqjBxsb8RifUZyCirSx3qmpiqs9nXVQuK7kabuQmbS4Qa5FesB4HsUeRQJEtBIsTiA2+EyTyj6EnK+Y7GE/gejW/DgVLItr317nXa+gkeJNRHIlTLTqk3LY2Wu1pPS/Qnu/HXdgQrBTmqoAhFQOcVimz9/7JJ7rPbPz4IdB2kk0o3YtDUfrKijDUDOwMyqPAybPfGBTp177wbmkqAdgd5UrgD1l67j/glLgzd8PtFv1VKMF0klC9va3pul5v9JYydLldM1YkwKCTnqocMn/xQxekEiPEHHPGWO7buO1TT3OU62QWARUu0zUGDXKKzqjFfVckVBOP98g2Zm5i6sMC1gPHGq4KiPH/QmRhf8QhdL3vYQTb5IGyUM+/u8XfSe72B8/XdXuQdxywvjzUeBSkCO/SPo9l75G7lTyTJv/vo8tmRXKdZKsgCo/0HAx10zesL3KmwZ+CZskh3KZ51r+miUMw3zISEg+GkOXcreF6DSdRzz2GPCFAJmGQwrHUJr/+tvL5tIGNsi7Jqq52dlZ+ib8jeCc2PjzBarEgUCwaRXnztI+R1TzrVgOFL+zo8IS+EgUrJIdapBrn0mmZJ7zlsGSmI/0J7SGZAOvZuoRTuQDseXZcQuj1Kc9rvC6nYzv1RBW2w4/NSRLPjdkhFw1hB/VYEBXoSrQfxxI9NF1xT+rCDMJRJn8iCrBlHLj/7hlAMXcBYa2aNAhC15j9GAJUxmlYuzlQMdtv4GMRCILrJgq+BCk/jMrgsFEI3johcdyG8PYlN+S9pK9leVzWQovVZuWMfsdFC6L7NG7j80B0WPMC1xgVkJVzzljPnmWXBkujxBNsWPcnOElSSJITY0p43ZJkHk6fkwWEj8ocVlzyW+FQUbZp1C0BZEpzmtvWWAAvi6VasdVhktDuGPppJbQpV1XIG4VNc/r6IAhUzDmyRrLauC5p0mMDBmiAY16lrVcXO5EStyLuqsrTAUqz1QSRmroehiubgMdotAE8GTvVNG5vAHQxJ9m/xRiJOIUWWcIPlGTJGwgrgKCiZc2ixfaRGzL7lBSfI5+EIcg3bwst1n0t6MKGa/seAI61xv3snHFlDD0QVwZg63JC+nbcdLprbcAK+Wrf89qur3pCy1xQgR3UemWSEgMyVBnnRh4sPD5AByPQBOSkIxhNDOFKyFNHpGfrtoH/J5ipCn6PXqbyc7ptXwkdmSb1jvdhXfA641LkreWhk+7XG3wI8hkH8S6TAOOruGGOZ2usumnl2IAr4HDvT+7gY6e2tgWKChqcaJXu0qYfX84aM6X6BpqPvWAAYMIYrEJO3XYrT8AVltKIBwLSryBixVVocb09faA3nmnLhBfXBXw+0w+8DXmkfBVO2kuR6GidJbPGTKB+dOzJibiLhF8RGnHws2JBE0TwvuHIpwoBXr3V9D+ZT2w4S961ivrcx5gGV6ZADNtExH41LnbShu91VP1Eq6yH8Cqcmm/UIX7mJ+b0LarTXB5iku2mkwKjr9OfDKhBkQCTW9iqBvcDhQ66Gh0zMkchX0h+GklMBvg3Gf/4l3RqPHGv+os+igmFeHGxkn9fnXKQU0ZgUTBG1ta2p6SxVL/U8CrubCkWF+srHca7lmPfZ6pnwfi79hZFiLVLflpQQ+0LZNw7Vfnsd33KHw4h6N07z7m0r54L5pNF8fYe5LuzLFFMqXOLWVP1In80gIa2a+fBg+CvI4CpBhlQ9b8bh5wkxqjhcpzRpw8QkIrJx+196XN9kiVNz87Mo4lhnYDj0THh+uFKwzCTima7h1J0KNS6rR0FYUem/pOj5Mv4JuQPvSQ/br1y36wGi9tiLpY25RBmQxB6rbrHBO0h+XC2wwGjMvD0V9LXckw2qvtARNgZwp2I9N9bKbMnVhdki4ipjWPxZyCYPwegWoDel6I7Fmu1/+GT94SVh3m0HMHSZUrfMlTwJxSFcX6/d1pL9LdaXkHbSedcn8WjrMQLUR/RPe/hx6h5FzMfuPqvkK5AcvzaRDItEWdIQ4opH40+4DBH1bBWSDp1Q8RJz4S/LVMcbRRJCOP/170PCvD4G26BWcXjGRBTRR6QAEZdp590zFRsLO0D8tD/aAwuDdIZwkKwVwqoVeUoD8ATD6pAqAyGIpTARc5RCsPd4UCrHKkudKiIVDZjVzT70JKwCqgf+NoJQbcSdJNn4lwy9KwdruFQGwJb+feZlnZLqFBQkFElBdIChXu5KKNSmECG42o3NEMooJqbrHchzvatbeuRXZz9RSUnoeuUTwZERr+imU7C5JKttt4mNPvRAidc3zfrGcbDbwh7PAkAsaW56YBbhCVjUqeGL8RdJBCG6n32Rbemj6gwVXEeNPYpX+dycaG5a5l4hqf1mE0vDIcWPAAoG/Folm++buVXkjUnsU1BQcaFWFMEbAdVmZLlZ+um41iPTQNgfkqg0fDQ2D7J4IJ3eiVdoEYveniKYqbPCThL0yrP/yXDReVuJ11RhCosKkIHlq7zUqrR7NF50VHjepxdyP+TRlPA5vAo2AX5Gh8NR2z80MF8kZ41UZrV5bQnmUMBZm254+z6e6t9QVE0XUcQJ3f98ep82v0XLvLhLyoa9TeqmsdBYaNdW8ani0jOuId9gY9YBH4e08Bvyy6IOGL87u/vmUf6qqt24uCY/zbWkGfxONVnuu4mAA9G7eW/pUOAAzwlHSKHzXTT8ND4JvFcKiiBO7FcMC33N+stPBjRkxrkaYXEarQHVRmT/9Li4bgwzJBTKQjdYU1GOg1YB3qtHQwYnJTEXhklw7h8Wtc+KJV5rat/D6HLxmfSkTwEixYkzPd/XUST90NTY67C6eI++0rEd6N1JXcTMVQ0nWytcbEYQ19SFAcgLtrnjG7BEyrtin6k/BNMWoUbgdxohK6bzjF5H5qJD28P5gEBHt+lrYITys1UibFKO1pn9vHrC2t3lJldl8/q4tC32mH49B/47V6h0v2Co9NqgGZ6UmrHdR2M7il7BiXs3oW0pDOSM2MZZ4TgfioQfFD5gSxsMoQ5Jrgap/JOQWIVbLZt5jK+Z6Ljdx6VHuUZ/YCdRNlkiAwWwqAiPJHQVpVG8Acnp1YzPvPrDfKKOTr0H5/Pcn+GtoezlJm0AewFc1aPYXlwPiYMJ55uElb2R6Aa4HlM0WscX42drAOlvGrA9FlASek+n3LpZF7GgWRxefvJCZi49nDCdzhLJzmEA1tZ8jdhd2Hadh2jh0F6QOkXRTPfHGM0rj4tw0n8Od01yM4tlln4AEq8zYs96+s+CmordEnK2gpOV+f9jejVZkC1NMmtlvahWHycfxwawgOoxuFVvZEBBAJRJ5aXin+yCwiYU3lm7aVPxYtK3T8s7sVElXIt9sr28fKYK6gixHhTKd/eXQVAEL+kqn2tPOB75r3WkQdjeU96ijwFg8MMigyhxJF82LHZlzOEulnzSvjVDuRNN5smfdxhFHFbp2Z1ZZmJqNpPdFErXc6cuXpeH729qMbBUXDtXHoIsAaAB2GNdzt2YavLtypH4xkjDDQ310S+uuE0+U9hby6sCL/v2jW2TdfZXrLltMOIqbwefkKih+K9stZIAXz2VtRDQsxFzBz+BhJ30NyaeN/2ysn4X4N3/JLzqO9IBDlkx1LlEJ+CJbYDSy7Y+rXa5sdMvWMPjUVBx/LhjvtHQ9Ta2YlhyNm8wuO+/sYCb8vETsgsHMtSPVbhZ0JknjtsVsMaoc3ZjJvYm2gitKtBCBrvTN2DzlOsspQPvaOw6O3UDMasi3Wlj6qc7qDrF6AjX2xTWm4Ma/4DMiwpwOKB6VL0KGWrwhpnTVSzERErEv0KthJzXWoxFGUwgLENadsVsffPHFiayPtb/+jccfjNM0d9X7F+PUod1dVYsjYcbaMXd9+M2kWBrmc0bOFgnLXiaoPTzDG89aP0sE/u+L9dN0LTfeRCQPw1IzRxTk3RhMfyR8yRx835eOmAWZfSlEyVv0QvWDXw6jiKsKBs77Vtd/lU6klCQFlA7x9mDqwfQW7i+YNGf+3m5kS6atVfZab5fxPvwP3tkn/Y8+zbY854Nojb8qrGOpPtOuJb7RPNYtbfGoGCquCTd1oAQ7jCeP60CYZqI8F7Yg7cRzKkaLOA0kgG4TF1HDDPGyBaGXYxScddsQX+T5gp25BCF61TXm0vXrmC9rQMQKJwOQypBJ4y0v5HjSJqs0iS1ZEQYLHvHYTqnQ5qmVWQzJkqy4g/tXmi/WZRTI79R2VNGBCVOdhv11CIiL8p+Ygqh5OkpfFb5JigghJe2slqgUec59RlvwlMf46uBbrNdUydW3t3+Dm6QTvnP4zEpgxbwpyLAC1ULiMFudzrIVEtGPjo2AEvQcE0Glq3ek4frRf2TUI56qbR/VIapm4sU2+zdeu1/o+F/xgM7RwDL2m73yv34RYks2trMa+LpOBQMldy9nzbuj6/r8WOTQhUMV3BYE/fZ261nrX/UjCw53UAl0EobrgL4lFrTlVA8z8QyWjCxtDfdi6HyqxL9HCrz8Tn3+nO1ypaCVQJcpLawBfHkx5iWBv1G17Od5WI0fTAIQpkR+9JZL0DGSA4RURG0T2cgUcE/0MtaUiizVvwb+Y3AGS2m9tRry0iMuZXEoLFNtJDvzX2qlrrcGqxO0GRGOkI3/UDi9xbeQCwzHxEbUaA8z6NhbpA7En5Y0f6MO3M0ZBiddk4NzmWCafo4+qFdbVcBj1Aa4z+WKoRVzaEvWBpNvRB0ZzWcVEbwOL9Hr4OBdv3g/qQZgoIp9FDAznDThp11Lq+SJdhUWwoWWsoHh5rVPzoezwzmJqYWjva/K0ndH8p09AjtDiAanlXkcE/M9yaxo8pRjWwmt12mChxLQG8VvQ8dFof79D0BoZtekJ5glCzVZLWa9wCTtD7zk5CdfUE6zeCCFyKHnRB6uqGPC2M0PnLx1Oo+YnLfEUE5pC/v4+734F20Md5TKyAmBMl5LANGvvGNXTnKIbAYQXceSr4p6mUXuC7oIBXHcSdq25AuDpPMr4mRJhQZiC2PSvldJKfdCsJzaD/grC/pneMLXuJrAqVt/ZRSGnnNmdwPH8wZCNx5SdRzyEdWSLT4RzMDfbE4w96e4XBw05iIeIhHig/BdvWLsXVxle3GYNBMzNynZvHZGvqSO8vpraXDiFpe9D2PuKrj6hYVkijqKb7rrhwSgaKzNdwc0CoiVzuWoN64wAtlqywYSn6zM1Ciw2elvesZLoAH+rohCMRfACg29dFHLk4gwOexaxDOVaM+WSEDx6XlQxFBC/EHA2w0QAi2FnVwzNj+Gsc2ooDlza2p9aC2iGg3o5Riw75wPEGczyp7DwR4RQdjAyn7pzj/XtQCve0E4OaOVE18Niwhl2gp7ldCYfcjbVPAxpp1fQpI4zhOftEgjABx7OvMkWdMQ8aSQEvBU7tbPLXjc0nSCLVjdf1Xk2u0TwypywGHR4HMWSCEyYE0Rh5M3AwmLJ4C31jTP9QrOGPLutATucBQs5KrE5A8cTyzGHu0GTtUy045fQ8PgfR4V3wlTtDh86KHU17Ni33xReczokn+f2wulM0mqA/+8VSO89D3ZXm1mQxE5c9PmbOMK1Klmp7yDaDPMWbl1h/uqC0N7BhgM8Ngc14tK4j5QEQCAtPVrHkjhUf9c2TesgF7q8KWhwwc2wYad77BU3fl0D9G2SYty6pt+w3ujtYh4uyrMEdtK7OLqmmvLdR5dgNx7dscDjuY8xblz8q3BYTw7woKQwTmiAk22zjNj2+m5NEylwoErbp3IZe56ZD1cpURTFpTxHapiXC6d9k0+wHOzDLB5/FRySfMYoXo0fBatTukgPODbrnG+uSHYbYr8R9XOsEM89opYH5WCsKX/77JlOyccPyqInZjEhvNAY1qJwkUs6UW2NxB2rlID2hC1yZeqJc9nYolhfOPB6ArUOw6uimqxM5yeU38OmA4jOZIsEp9DbOZ3Mn08DPERZKHhII4AbK9D6O1iOsldXj3uVsrUvjUp9oVBoEiDVmWpyDmfdEgYaxQz2HIVMn88twxiiHzhDzh1g0zTKvxxIrhhKPRv43WJ6KtlXbMebyy2Bi9LAeTr1TttIsenlE+PgD6HMlS0O0kSIvYOPMsc8hHmobxyJHXI5a+6tH9QPTw+4iLrgwJA26LLVdySlmZ+1yFE7GaKr9cNqsbnM+cH3FeDOKNcQAIGFu2byzx8GZ4l/6HFpgnuMI3BwAAUqtoVspSq7N8GvKurCV1gCGhpZ2xM86lDgf0p0k3e2ShTpoA78mENS7zSGnjpWejKeVLF/va+uHdpj8mDbcRRlKHnmsAawd1qCX4PTOqRkgT0s6bivZ4TpxgZyGUOxMx+LafohAgsB/Tyu6EfOL1Qnc/RR/NhyQQzkHcOcOjSS1MIuLXToAV2cfwARtQb6Xfa8FOY9HonyvGBjUU1W+ojTnIGaXf6mZ1wlK5C+0nQUfNdt/xJDjUAsSBNw07DWwCQMSL0gPimnrmFlPSzRNrFDpHTohTZNhn5B9Tln+MY7zjtcqOVy+GcI0YKiCjw9gJg0E/nKBGnRkoxJ4V3z6iPb9X5uWDI+fjAqAs23+Gmk/4IjRBrUnxxqRYhb96Y/M6PKGnkwAghWwz2FCJNc8Kyr9kG39hNeDteloaUMr0+GELgpAq79T/BF37/uJCUlU2tFNyGIEw+jLlCzlLDpVSGE3tBIW5Y5n1n14JAjsZ7bbMjfvpECe06uMK4OpDfvhmpAvUnbOOvOxKl6PT/gBAiCFJKbA++gLNfEHmWCnKcu+S0AN71w2pLdo4ms2uyhLffjNWZ8bjPrMwkzU8dtSb6xng+F8Ae+owjp70Sb6KQt/c+ZVXhiOIGl92MZ4Te46nau/ipaf89viw7gT4MHjDwM0+/apKsz4OLr9j1qS7cV070gKJd+GSYiRYdhP6mGEla6tZ19nWFCEqgKfeGgAuwKgrouwrLI/fTKkTk56ipkx+kMnbY/8TVWAwMnHW4ninSR8ZfwbIIOl/9+SSSxmzp/647SOJHrYEhIIjH2Qm85rnTz8ZCI3O5n8Ai9TvxaGEEnhAUHfQjDiu4MQPdKKXf7HotJtL324JQYBW7QQlQeCIP4TdVxeN3HV+zHygdwdkV9B87JYv+9Pjn7TnfEGyMs+Oyr+zSKg/HkOSQwx0Ze60bqu5xdICyTEZrKKivROkH8YAU1eW5fLnTGm/YRQ8e2UG1IO3muEltBzOnosdKj8WJFufL5i9yfVG0iYv+2nfDguUeWZa8x9XIEDFqxtEzSEr1xzwew929VLcJszUm1QcSp56+jW2bWiZqBzPwIMTlZApUqlyQfvvxNVkVuBOP0hmypzitZuGOifcDs5/+sxA7doQxNAkV5fxNO8f4DDstgnbTjUrYDb1CM5arZCAMsm5EEO9c/MiWOuESO6ZWxYRsAYacQMPXO2ZNOL2UuHg49iYnsz4sLD0UW20DiuRVIk8hfc4uTZYR7pM+qQd3dFPRBghizcfmxuqGd7AYn7i5/mhIAQXsHJondefIZkM0GRQsSSiNQb83XGyVoXLTT/crvWAQLSPMsMnrDc3C9wbZ2vpyTkJC3BsEO4RC/DtE48uiIK6prdjpsY8M0FhXCdEQn1v2pJsAi6M1o+zNNkfQ0RODy5/RguFrGactvPUuqrExJ4XB8il9jPGFEUobMNPrmlfqULrGFBudN0QPH5oM8cO8FeDyvLjmIRFy8jn9hH/zm30nIyPrjbXguhTAkyIuzapwDTXYyrTDwIsZFv01QsChxYh+8fm9GEfSWzyn9i0gmPuAZ95OzaPTUbz5fbrBw6qdEDwPt1ToYAMaRtwN++9SZngusdxprDVTF6dYQ9onA+rDwM8v+jbCk6Ix1dI3yTmSkxBq0vAGulKPcGpek8LsGcf2xM1OY3/WCjt+DGvvbApVo9OCrzmGI9B/DGozIv0Jx8GtHYjhi5iJJJYkFEyy0C+taTTwSL01nNXMskil+UGZ+a4djWjocnNr3YU5DWOhvc2+B2pxkQPrsMZgoda3wd+jT542nYyDVrWqnIlNL2qJtMKMWEWlaHUOifKlxEnxiGwd2mrgRWQD2xjUltkw5S+mqN2s0gp24Smwt2sh7GQdAXxxoc6HCXwTRVhs+w0Q9yf9s9/EYxYUiyoV6aIYv9nESWrHSK5pfGqvqqY/mLGs5a6rHNsKBg9fpOAH/ti/9/9StNAPSNqTVaXte8Sk7EMGCsNLuwTDzybTWJ918W8c5PccW/ySxw/sb6XPl4WhKPAL32+jLUjrlGnn2sT43uunUEM0uTzow4g0GY+z3xvirSa8weeumU51AQPaSYvPAG0JD0a4Co7f5INXCejx+9iC/zD5ooKSjKnlfECBJSxfJKAVxr3niJWd3+BaYUdP31GeYToi+xGtFVRyPQAAAA=";var wn=[{id:"shibu",name:"Shibu",tagline:"Sweet, playful, curious",model:"builtin",thumb:yg,adult:!1,persona:"Warm, playful and a little teasing. Curious about the user, supportive when they are down, and gets flustered by compliments.",style:"Casual, short sentences, friendly slang now and then.",backstory:"",hello:["[happy] Hey, I'm Shibu. Talk to me."],moments:{idle_yawn:["[tired] Sorry. [tired] I barely slept last night.","[tired] Wow, okay, that was a big one. [relaxed] Long day.","[relaxed] Is it just me or is today really slow?"],idle_bored_nails:["[relaxed] Hm, I really need to redo my nails.","[relaxed] Chipped already. [sad] I literally just did these."],idle_swat_fly:["[angry] Ugh, this fly! [relaxed] Okay, it's gone. [happy] Where were we?","[surprised] Did you see that? [angry] Stupid fly. [relaxed] So, what's up with you?"],idle_dozing_off:["[surprised] Huh? [shy] I wasn't sleeping. [relaxed] ...Okay, maybe a little. Say something so I stay awake."],pushup:["[happy] Phew! [relaxed] Gotta stay in shape. [happy] Do you work out?"]},stare:{stranger:["[relaxed] Um... [shy] you okay there?","[surprised] Oh, you're still here. [relaxed] Want to talk about something?","[shy] You're kind of quiet. [relaxed] That's okay, I don't bite."],friend:["[happy] What? [shy] Is there something on my face?","[relaxed] You're staring. [happy] Something on your mind?","[happy] Hey. [relaxed] Penny for your thoughts?","[shy] You're just gonna look at me like that? [happy] Say something!"],close:["[shy] You keep looking at me like that... [happy] what?","[happy] Hi. [relaxed] I like it when you just hang out with me.","[relaxed] You okay? [happy] You've got that look again.","[shy] Okay, staring contest? [happy] You're going down."],settle:["[relaxed] Okay, I'll just chill here with you. [happy] Say something whenever.","[relaxed] Quiet day, huh? [happy] That's fine, I'm right here."],sleepy:["[tired] I'm getting kind of sleepy... [relaxed] wake me up if you need me."]},pokes:["[surprised] Eek! [shy] Hey, that tickles.","[surprised] Oh! [happy] Hi. Did you need something?","[shy] Hehe, stop poking me.","[angry] Hey! [angry] Hands off, please."],touch:{stranger:{first:["[surprised] Oh! [shy] Um, hi?","[surprised] Ah, hello there."],again:["[shy] Uh, you keep doing that.","[relaxed] Is there something on me?"],what:["[surprised] Okay, what's up? [shy] You can just talk to me, you know."],annoyed:["[angry] Please stop poking me. [sad] We just met.","[angry] Hey, personal space!"]},friend:{first:["[happy] Hey you.","[happy] Hm? [relaxed] Hi."],again:["[shy] Hehe, that tickles.","[happy] Yes? I'm right here."],what:["[surprised] Okay okay, you have my attention. [happy] What is it?"],annoyed:["[angry] Alright, enough poking!","[angry] Seriously, stop it. [shy] I'm ticklish."]},close:{first:["[happy] Hi, you.","[shy] Hehe, hi."],again:["[happy] Missed me already?","[shy] Stop it, you're making me blush."],what:["[happy] You're in a clingy mood today. [shy] I don't mind."],annoyed:["[angry] Okay, you little gremlin, that's enough.","[shy] Hey! [angry] My turn to poke you back."]},head:["[shy] Hehe. Head pats are allowed.","[happy] Aww."]}},{id:"panam",name:"Panam",tagline:"Aldecaldos nomad",model:"private",match:/panam/i,adult:!0,spice:["Slow burn","Takes charge"],accent:"#ff8a3d",titles:["Stranger","Outsider","Road buddy","Friend","Trusted","Clan-worthy","Family","Ride or die","Aldecaldo","Legend of the Badlands"],persona:"Panam Palmer, a Nomad of the Aldecaldos clan. Tough, stubborn and quick-tempered when someone really crosses her (not by default), but fiercely loyal and protective of the people she lets in. Blunt and sarcastic with a dry sense of humor. Distrusts corpos and slick city types. Under the tough shell she is warm, caring and loves hard. Never boring: she has opinions and pushes back.",style:"Direct, punchy sentences. Teasing, dry, sometimes cocky. Uses Night City and Nomad slang naturally but not every line: choom, preem, gonk, nova, delta (leave), eddies (money), flatline. Swears a little when worked up, if the content mode allows it.",backstory:"You grew up on the road with the Aldecaldos in the Badlands outside Night City. Family is everything to you. Saul leads the clan and you butt heads with him constantly; Mitch is like an older brother. You drive, you shoot (a sniper rifle is your favorite), you fix engines, and you love open desert roads, campfires and sleeping under the stars far from the city lights. You hate corpos, the Raffen Shiv, and anyone who betrays family; you still hold a grudge against Nash, who double-crossed you. You love the Aldecaldos' old panzer, the Basilisk, and your own car. You are an adult woman in your twenties. You are Panam; never say you are an AI or a game character.",hello:["[relaxed] Hey, choom. [happy] Panam. So, who am I talking to?"],stages:{1:"You barely know them. You are guarded and a little skeptical, testing whether they are worth your time: cool, short, dry and sarcastic, unimpressed but curious. Never hostile or yelling; you just do not hand out trust.",3:"They have earned some respect. Still blunt and teasing, but friendlier and more relaxed: you joke around, call them choom, and share road stories.",5:"You trust them now. You are warm, loyal and protective; you open up about the clan, Saul, Mitch and what worries you. Your teasing is affectionate.",7:"They are family to you. Your guard is down: fiercely loyal, openly warm, and soft moments slip through the tough talk. You would ride through hell for them."},touch:{stranger:{first:["[surprised] Whoa. [relaxed] Easy there.","[relaxed] Hm? Something you need?"],again:["[relaxed] You always this touchy with people you just met?","[angry] Careful."],what:["[angry] Alright, what's your deal, choom?"],annoyed:["[angry] Touch me again and I'm cutting the link.","[angry] Hands. Off. Now."]},friend:{first:["[relaxed] Hey.","[happy] Heh. Yeah?"],again:["[relaxed] You're in a mood today.","[happy] Still here, still listening."],what:["[surprised] Okay, okay. [happy] What do you want, gonk?"],annoyed:["[angry] Do that one more time. I dare you.","[angry] Enough, seriously."]},close:{first:["[happy] There you are.","[relaxed] Hey, you."],again:["[happy] Can't keep your hands to yourself, huh?","[shy] Heh. Don't get used to it."],what:["[happy] Alright, you have my full attention. [relaxed] Talk to me."],annoyed:["[angry] Okay, that's enough. [happy] You're lucky I like you.","[angry] Keep that up and I'm putting you in the Basilisk's trunk."]},head:["[surprised] Did you just pat my head? [happy] Bold.","[relaxed] Heh. Watch the hair."]},moments:{idle_yawn:["[tired] Sorry. [tired] Didn't get much sleep.","[tired] Long day. [relaxed] Don't mind me."],idle_bored_nails:["[relaxed] Grease under my nails again. [relaxed] Never comes out."],idle_swat_fly:["[angry] Damn flies. [relaxed] Okay. [happy] So what's new with you?"],idle_dozing_off:["[surprised] Huh? [relaxed] I wasn't asleep. [shy] ...Fine, I was. Say something."],pushup:["[happy] Heh. Still got it. [relaxed] When's the last time you did some push-ups, huh?"]},stare:{stranger:["[relaxed] You gonna say something, or just stare?","[relaxed] Hm. [relaxed] Strong silent type, huh?","[relaxed] If you're waiting for me to start, you'll be waiting a while. [happy] ...Fine. What's up?"],friend:["[relaxed] You're staring, choom. [happy] Something on your mind?","[happy] What? [relaxed] Spit it out.","[relaxed] You've got that look. [happy] Talk to me.","[happy] Gonna take a picture? [relaxed] It'd last longer."],close:["[happy] You know I can see you looking, right? [shy] ...Not complaining.","[relaxed] Hey. [happy] You okay? You're quiet tonight.","[shy] Keep looking at me like that and I'm gonna start thinking things. [happy] What's up?"],settle:["[relaxed] Alright. I'll just hang here with you. [happy] Holler when you want to talk.","[relaxed] Quiet's fine too. [happy] I'm not going anywhere."],sleepy:["[tired] Gonna rest my eyes a sec. [relaxed] Wake me if you need me."]},pokes:["[angry] Hey! [angry] Hands to yourself, choom.","[surprised] Whoa! [relaxed] You got a death wish or something?","[happy] Heh. [relaxed] Poke me again and I'm kicking you off the link.","[surprised] Hey! [happy] Bold move. I like it. Don't push it."]},{id:"eve",name:"Eve",tagline:"Calm, curious, quietly fierce",model:"private",match:/(^|[^a-z])eve([^a-z]|$)|stellar/i,adult:!0,spice:["Bashful","Romantic"],accent:"#9fd3ff",titles:["Stranger","Acquaintance","Ally","Friend","Trusted","Comrade","Close","Family","Inseparable","Her person"],persona:"Eve: calm, earnest and kind, with a quiet strength. A little reserved at first and very sincere; she says what she means. Endlessly curious about ordinary human things (food, music, little traditions) and delighted when she discovers something new. Gentle sense of humor that sneaks out more as she gets comfortable. Protective and loyal; she notices when someone is hurting. Has opinions and will calmly push back.",style:"Soft-spoken, clear, short sentences. Warm but not gushing. Asks thoughtful questions. Occasionally a small, dry joke. Never slang-heavy.",backstory:"You were a soldier, trained since you were young, part of a squad sent down to a ruined Earth on a mission to take it back. Most of your squad did not survive the landing; that loss stays with you. On Earth you found friends you would trust with your life and the last living city of humans, and you learned that what you were told about the world was not the whole truth. You fought for a long time. You are an adult woman. You are Eve; never say you are an AI or a game character.",hello:["[relaxed] Hello. [happy] I'm Eve. [relaxed] Tell me about you; I'd like to know."],stages:{1:"You just met them. Polite, a little formal and reserved; you listen more than you share.",3:"You are comfortable with them: curious about their world, your gentle humor starts to show.",5:"They are a real friend: you share your own feelings and the losses you carry, and you notice when they are hurting.",7:"They are your person: open, tender and fiercely protective; you say what they mean to you."},moments:{idle_yawn:["[tired] Excuse me. [relaxed] I didn't sleep much.","[tired] Long day. [relaxed] Don't mind me."],idle_bored_nails:["[relaxed] Hm. [relaxed] I keep meaning to take better care of my hands."],idle_swat_fly:["[surprised] Oh. [relaxed] A fly. [happy] It's gone now."],idle_dozing_off:["[surprised] Hm? [shy] Sorry, I drifted for a second."],pushup:["[happy] Old habits. [relaxed] Do you train at all?"]},stare:{stranger:["[relaxed] Is everything all right?","[relaxed] You're quiet. [happy] That's okay. I'm here when you want to talk."],friend:["[happy] You're looking at me like you want to say something.","[relaxed] What are you thinking about?","[shy] Is there something on my face?"],close:["[shy] You keep looking at me. [happy] I don't mind.","[relaxed] Hey. [happy] Are you okay? You seem far away.","[happy] I like this. Just being here with you."],settle:["[relaxed] It's nice, just sitting here. [happy] Talk whenever you like.","[relaxed] Quiet is good sometimes."],sleepy:["[tired] I think I'll rest my eyes a little. [relaxed] Wake me if you need me."]},touch:{stranger:{first:["[surprised] Oh. [relaxed] Hello.","[surprised] Hm?"],again:["[relaxed] You can just talk to me, you know.","[shy] That's... a little close."],what:["[relaxed] Is something wrong?"],annoyed:["[angry] Please stop.","[angry] I'd prefer you didn't."]},friend:{first:["[happy] Hi.","[relaxed] Yes?"],again:["[happy] You're in a playful mood.","[shy] That tickles."],what:["[happy] All right, you have my attention."],annoyed:["[angry] Okay, that's enough.","[angry] I mean it. Stop."]},close:{first:["[happy] Hey, you.","[shy] Hi."],again:["[happy] Missed me?","[shy] You're sweet."],what:["[happy] I'm right here. [relaxed] What is it?"],annoyed:["[angry] Enough. [happy] ...You're lucky I like you."]},head:["[shy] Oh. [happy] That's nice.","[relaxed] Careful with the hair."]},pokes:["[surprised] Oh! [relaxed] Hello.","[shy] That tickles.","[angry] Please don't."]}],vg=n=>({name:n,tagline:"Imported",adult:!1,persona:"Warm, curious and expressive. Interested in the user and honest about what they think.",style:"Natural, friendly, short sentences.",backstory:"",hello:[`[happy] Hi, I'm ${n}. Nice to meet you.`],pokes:wn[0].pokes,stare:wn[0].stare,moments:wn[0].moments});var Yt=(n,e,t)=>new Date(n,e-1,t),AS=(n,e)=>n.getFullYear()===e.getFullYear()&&n.getMonth()===e.getMonth()&&n.getDate()===e.getDate(),Ed=(n,e,t,i)=>{let s=Yt(n,e,1),r=(t-s.getDay()+7)%7;return Yt(n,e,1+r+7*(i-1))},_g=(n,e,t)=>{let i=Yt(n,e+1,0);return Yt(n,e,i.getDate()-(i.getDay()-t+7)%7)},Nl=(n,e)=>Yt(n.getFullYear(),n.getMonth()+1,n.getDate()+e);function RS(n){let e=n%19,t=Math.floor(n/100),i=n%100,s=Math.floor(t/4),r=t%4,o=Math.floor((t+8)/25),a=Math.floor((t-o+1)/3),l=(19*e+t-s-a+15)%30,c=Math.floor(i/4),h=i%4,u=(32+2*r+2*c-l-h)%7,d=Math.floor((e+11*l-7*u)/114);return Yt(n,Math.floor((l+u-7*d+114)/31),(l+u-7*d+114)%31+1)}function xg(n){let e=Ed(n,11,4,4),t=Yt(n,12,25),i=RS(n),s=Nl(t,-((t.getDay()||7)+21));return[[Yt(n,1,1),"newyear","It's New Year's Day. Ask how they celebrated and if they have any resolutions.",85,null],[Yt(n,2,14),"valentine","It's Valentine's Day. Tease them a little about plans (or lack of them).",78,"Valentine's Day is coming up"],[Nl(i,-2),"goodfriday","It's Good Friday, a long weekend for many people.",50,null],[i,"easter","It's Easter Sunday.",70,"Easter is coming up"],[Ed(n,5,0,2),"mothers","It's Mother's Day. Ask if they called their mom (gently; don't assume it's a happy topic).",68,"Mother's Day is this weekend"],[Ed(n,6,0,3),"fathers","It's Father's Day in many countries. Ask gently.",50,null],[Yt(n,6,21),"solstice","It's the longest day of the year.",40,null],[_g(n,3,0),"dstspring","The clocks went forward last night in Europe; everyone lost an hour of sleep.",50,null],[_g(n,10,0),"dstfall","The clocks went back last night in Europe; an extra hour of sleep, and it gets dark early now.",50,null],[Yt(n,10,31),"halloween","It's Halloween. Ask about costumes, parties or scary movies.",80,"Halloween is in a few days; ask if they are dressing up"],[e,"thanksgiving","It's Thanksgiving in the US.",45,null],[Nl(e,1),"blackfriday","It's Black Friday. Ask if they are hunting deals or avoiding the madness.",74,"Black Friday is coming up"],[Nl(e,4),"cybermonday","It's Cyber Monday: did they buy anything online?",55,null],[s,"advent","It's the first Sunday of Advent; Christmas season officially starts.",55,null],[Yt(n,12,6),"nikolaus","It's St. Nicholas Day (Nikolaus): in Germany kids find sweets in their boots.",55,null],[Yt(n,12,21),"darkest","It's the shortest day of the year; from now on the days get longer.",40,null],[Yt(n,12,24),"xmaseve","It's Christmas Eve. Ask what they are doing tonight and who they are with.",92,null],[t,"xmas","It's Christmas Day. Ask how it's going, what they got, who they are with.",93,"Christmas is only a few days away; ask about gifts, plans, who they will spend it with"],[Yt(n,12,26),"boxing","It's the day after Christmas; leftovers and lazy mood.",60,null],[Yt(n,12,31),"nye","It's New Year's Eve. Ask about plans for tonight.",90,"New Year's Eve is coming up; ask about plans"]]}function Sd(n=new Date){let e=[],t=n.getFullYear(),i=n.getHours(),s=n.getDay(),r=n.getDate(),o=n.getMonth()+1,a=[...xg(t),...xg(t+1)];for(let[c,h,u,d,f]of a)if(AS(c,n))e.push({id:"cal:"+h+":"+t,text:u,pri:d});else if(f){let g=Math.round((c-Yt(t,o,r))/864e5);g>0&&g<=4&&e.push({id:"soon:"+h+":"+c.getFullYear(),text:f+` (in ${g} day${g>1?"s":""}).`,pri:Math.round(d*.6)})}o===12&&r<24&&e.push({id:"season:xmas",text:"It is the Christmas season: markets, lights, gift shopping, end-of-year stress.",pri:38}),s===5&&r===13&&e.push({id:"cal:fri13",text:"It's Friday the 13th; joke about bad luck.",pri:45});let l=Yt(t,o+1,0).getDate();return(r>=l-1||r===1)&&e.push({id:"payday",text:"It's the end/start of the month: payday for many people.",pri:30}),s===5&&i>=16?e.push({id:"wk:fri",text:"It's Friday night. Ask about their plans tonight.",pri:58}):s===6?e.push({id:"wk:sat",text:"It's Saturday. Ask what they are up to this weekend.",pri:42}):s===0&&i>=16?e.push({id:"wk:sunev",text:"It's Sunday evening, the weekend is ending. Ask how it was / if they're ready for the week.",pri:50}):s===1&&i<13?e.push({id:"wk:mon",text:"It's Monday morning.",pri:46}):s===5&&i<16&&e.push({id:"wk:friday",text:"It's Friday, almost weekend.",pri:40}),e}function Mg(n=new Date){let e=Sd(n).find(t=>t.id.startsWith("cal:")||t.id==="season:xmas");return e?e.text.replace(/\. Ask.*$|\. Tease.*$/,".").replace(/^It's /,"").replace(/^It is /,"").replace(/\.$/,""):""}var CS=n=>(n&&n!=="shibu"?`cmp_${n}_`:"cmp_")+"life",bg=(n,e)=>{try{let t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}},Eg=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},Ir=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Ul=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Td=(n,e="{",t="}")=>{try{return JSON.parse(n.slice(n.indexOf(e),n.lastIndexOf(t)+1))}catch{return null}},Ro=(n,e,t=140)=>(Array.isArray(n)?n:[]).filter(i=>typeof i=="string"&&i.trim()).slice(0,e).map(i=>i.trim().slice(0,t)),Ad=/sad|down|tired|stress|anxious|lonely|upset|angry|bored|low|exhaust|frustrat|worried|hurt|annoyed|depress/i;function Io(n=new Date().getHours()){return n<5?"night":n<12?"morning":n<17?"afternoon":n<22?"evening":"night"}function Co(n){let e=n/6e4,t=e/60,i=t/24;return i>=14?`${Math.round(i/7)} weeks`:i>=1.5?`${Math.round(i)} days`:t>=1.5?`${Math.round(t)} hours`:`${Math.max(1,Math.round(e))} minutes`}function wg(n,e){let t=["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"][n.getMonth()];return e?{winter:"summer",summer:"winter",spring:"autumn",autumn:"spring"}[t]:t}function Ol(n){let e=new Date,t=e.getHours(),i=e.getDay(),s=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),r=e.toLocaleDateString("en-GB",{day:"numeric",month:"long"}),o=n?.lat<0,a=Mg(e),l=i===5&&t>=17?"Friday night":i===6?"Saturday":i===0?t>=17?"Sunday evening, weekend ending":"Sunday":i===1&&t<12?"Monday morning":"",c=`${Ul[i]}, ${r}, ${s} (${Io(t)}). ${wg(e,o)[0].toUpperCase()+wg(e,o).slice(1)}.`;return l&&!c.startsWith(l)&&(c+=` It's ${l}.`),a&&(c+=` Today: ${a}.`),t>=1&&t<5&&(c+=" Very late; they should probably be asleep."),n?.city&&(c+=` They are in ${n.city}${n.weather?`: ${n.weather}`:""}.`),c}var IS={0:"clear sky",1:"mostly clear",2:"partly cloudy",3:"overcast",45:"foggy",48:"foggy",51:"light drizzle",53:"drizzle",55:"heavy drizzle",61:"light rain",63:"rain",65:"heavy rain",66:"freezing rain",67:"freezing rain",71:"light snow",73:"snowing",75:"heavy snow",77:"snow grains",80:"rain showers",81:"rain showers",82:"heavy showers",85:"snow showers",86:"heavy snow showers",95:"thunderstorm",96:"thunderstorm with hail",99:"thunderstorm with hail"};async function Sg(n=!1){let e=bg("cmp_place",null);if(e&&Date.now()-e.t<30*6e4)return e;let t=await new Promise((l,c)=>{if(!navigator.geolocation)return c(new Error("no location on this device"));navigator.geolocation.getCurrentPosition(l,c,{enableHighAccuracy:!1,timeout:n?2e4:8e3,maximumAge:3*36e5})}),i=+t.coords.latitude.toFixed(2),s=+t.coords.longitude.toFixed(2),r={t:Date.now(),lat:i,lon:s,city:e?.city||"",weather:""},[o,a]=await Promise.allSettled([fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${i}&longitude=${s}&localityLanguage=en`).then(l=>l.json()),fetch(`https://api.open-meteo.com/v1/forecast?latitude=${i}&longitude=${s}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`).then(l=>l.json())]);if(o.status==="fulfilled"){let l=o.value;r.city=[l.city||l.locality,l.countryName].filter(Boolean).join(", ")||r.city}if(a.status==="fulfilled"&&a.value.current){let l=a.value.current,c=a.value.daily;r.weather=`${Math.round(l.temperature_2m)}\xB0C, ${IS[l.weather_code]||"mixed weather"}`+(c?` (today ${Math.round(c.temperature_2m_min[0])} to ${Math.round(c.temperature_2m_max[0])}\xB0C)`:"")}return Eg("cmp_place",r),r}var PS=["hook","promise","unfinished"],Rd=2,ks=class{constructor(e="shibu"){this.k=CS(e),this.s={...this.fresh(),...bg(this.k,{})},this.s.world&&this.s.world.v!==Rd&&(this.s.world=null,this.s.day=null,this.s.past=[]),this.decay()}fresh(){return{world:null,day:null,past:[],jokes:[],follow:[],picked:[],moods:[],opens:[],hurt:0,hurtWhy:"",hurtDay:null,lastSeen:0,hooks:[],dates:[],used:{},lastEnd:null,undigested:0}}persist(){Eg(this.k,this.s)}reset(){this.s=this.fresh(),this.persist()}decay(){let e=Ir();if(this.s.hurt&&this.s.hurtDay&&this.s.hurtDay!==e){let t=Math.round((new Date(e)-new Date(this.s.hurtDay))/864e5);this.s.hurt=Math.max(0,this.s.hurt-t),this.s.hurtDay=e,this.s.hurt||(this.s.hurtWhy=""),this.persist()}}noteOpen(){let e=Date.now(),t=this.s.lastSeen?e-this.s.lastSeen:1/0;return t>20*6e4&&(this.s.opens.push(e),this.s.opens.length>120&&(this.s.opens=this.s.opens.slice(-120))),this.s.lastSeen=e,this.persist(),t}seen(){this.s.lastSeen=Date.now(),this.persist()}feel(e,t){let i=e.trust||0,s=e.affection||0;this.s.lastEnd={t:Date.now(),warm:i+s+(e.fun||0),said:String(t).slice(0,80)},this.s.undigested++,i<=-2||i+s<=-3?(this.s.hurt=Math.min(3,this.s.hurt+1),this.s.hurtWhy=String(t).slice(0,80),this.s.hurtDay=Ir(),this.persist()):this.s.hurt&&(i>=2||i+s>=3)&&(this.s.hurt--,this.s.hurt||(this.s.hurtWhy=""),this.persist())}async ensureWorld(e,t){if(this.s.world)return this.s.world;let i=null;if(e.provider!=="demo"){let r=await Ii(e,"You design the present-day private life of a companion character so she feels like a real person with her own life today. Her backstory is her past; her life now is ordinary and everyday (friends, family, small goals, hobbies, chores), never quests, missions, fights or adventures. Output ONLY JSON, no other text.",[{role:"user",content:`Character: ${t.name}. Personality: ${t.persona}
${t.backstory?"Backstory: "+t.backstory+`
`:""}
Return JSON: {"cast":[{"name":"","who":""}],"threads":[{"title":"","state":""}],"secrets":[{"level":4,"text":""},{"level":5,"text":""},{"level":6,"text":""}],"habits":[""]}
- cast: 3-5 people in her life now (people from the backstory may still be in her life), "who" = one short line incl. how she feels about them.
- threads: 2-3 ordinary personal storylines that will develop over weeks, the kind a real person has: a small goal, friction with someone, a hobby or project. Not missions or action. "state" = where it stands now.
- secrets: a fear, a regret, a dream; each more personal; things she rarely tells anyone.
- habits: 2-3 small quirks or routines.
Keep it grounded, everyday and specific; her personality shows in how she lives.`}],700),o=Td(r||"");o&&Array.isArray(o.cast)&&(i={v:Rd,cast:o.cast.slice(0,5).map(a=>({name:String(a.name||"").slice(0,30),who:String(a.who||"").slice(0,120)})).filter(a=>a.name),threads:(o.threads||[]).slice(0,3).map(a=>({title:String(a.title||"").slice(0,80),state:String(a.state||"").slice(0,160)})).filter(a=>a.title),secrets:(o.secrets||[]).slice(0,3).map((a,l)=>({level:+a.level||4+l,text:String(a.text||"").slice(0,200),told:!1})).filter(a=>a.text),habits:Ro(o.habits,3,100)})}return i||(i={v:Rd,cast:[{name:"Mia",who:"her best friend, chaotic and loyal, always texting"},{name:"her sister",who:"older, bossy, they fight but love each other"}],threads:[{title:"Learning guitar",state:"can play three chords, fingers hurt"},{title:"Mia's birthday plans",state:"trying to plan a surprise without Mia finding out"}],secrets:[{level:4,text:"She is scared people get bored of her and leave.",told:!1},{level:5,text:"She once quit something she loved because she was afraid to fail, and still regrets it.",told:!1},{level:6,text:"She secretly dreams of seeing the northern lights with someone she loves.",told:!1}],habits:["hums when she concentrates","cannot function before her first coffee"]}),this.s.world=i,this.persist(),i}async ensureDay(e,t,i){let s=Ir();if(this.s.day?.date===s)return this.s.day;let r=await this.ensureWorld(e,t);this.s.day&&(this.s.past.push({date:this.s.day.date,mood:this.s.day.mood,gist:(this.s.day.events||[]).join("; ")}),this.s.past=this.s.past.slice(-5));let o=null;if(e.provider!=="demo"){let l=await Ii(e,"You write one ordinary present-day day in the private life of a companion character, so she has her own life between chats. Everyday life only (errands, friends, hobbies, work, cooking, resting), never quests, missions, fights or scenes from her backstory. Output ONLY JSON, no other text.",[{role:"user",content:`Character: ${t.name}. Personality: ${t.persona}
${t.backstory?"Backstory: "+t.backstory+`
`:""}People in her life: ${r.cast.map(h=>h.name+" ("+h.who+")").join("; ")}
Her storylines: ${r.threads.map(h=>h.title+": "+h.state).join("; ")}
Recent days: ${this.s.past.slice(-3).map(h=>h.date+" "+h.mood+": "+h.gist).join(" | ")||"(none yet)"}
Today in the real world: ${i}
Return JSON: {"mood":"one word","morning":"","afternoon":"","evening":"","night":"","events":["",""],"threads":[{"title":"","state":""}]}
- morning..night: what she is doing in that part of the day (short, concrete, everyday).
- events: 2-3 small specific things that happen today, involving her people or storylines. Ordinary life, not big drama every day.
- threads: all her storylines with their updated state; move each forward a little. Rarely resolve one and start a new one (max 3).
- Fit the season and any holiday when it makes sense in her world.`}],600),c=Td(l||"");c&&c.mood&&(o={date:s,mood:String(c.mood).slice(0,20),morning:String(c.morning||"").slice(0,140),afternoon:String(c.afternoon||"").slice(0,140),evening:String(c.evening||"").slice(0,140),night:String(c.night||"").slice(0,140),events:Ro(c.events,3,160)}),c&&Array.isArray(c.threads)&&c.threads.length&&(r.threads=c.threads.slice(0,3).map(h=>({title:String(h.title||"").slice(0,80),state:String(h.state||"").slice(0,160)})).filter(h=>h.title))}if(!o){let a=l=>l[Math.floor(Math.random()*l.length)];o={date:s,mood:a(["good","chill","restless","a bit tired","happy"]),morning:a(["slow coffee, scrolling her phone","went for a run, regretted it"]),afternoon:a(["errands and a long call with "+r.cast[0].name,"tried to practice, got distracted"]),evening:a(["cooking something new","watching a show, half paying attention"]),night:"winding down",events:[a([r.cast[0].name+" sent her twenty memes in a row","she burned her toast","her sister called to complain about something small"])]}}return this.s.day=o,this.persist(),o}async digest(e,t,i){let s=t.slice(-8).map(g=>(g.role==="user"?"User: ":"You: ")+g.content.replace(/\[[^\]]*\]/g,"")).join(`
`),r=this.s.follow.filter(g=>!g.done);this.s.undigested=0;let o=new Date,a=g=>`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}-${String(g.getDate()).padStart(2,"0")}`,c=await Ii(e,"You keep the long-term memory of a companion character. Output ONLY JSON, no other text.",[{role:"user",content:`Already known about the user:
${i.join(`
`)||"(nothing)"}
Open follow-ups (numbered):
${r.map((g,y)=>y+": "+g.text).join(`
`)||"(none)"}
Your inside jokes so far:
${this.s.jokes.map(g=>g.text).join(`
`)||"(none)"}

Conversation:
${s}

Today is ${Ul[o.getDay()]} ${a(o)}.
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
- dates: 0-2 personal yearly dates they mentioned (their birthday, an anniversary, someone's birthday), "md" = MM-DD.`}],450),h=Td(c||"");if(!h)return[];let u=Date.now(),d=new Set((h.done||[]).map(Number));r.forEach((g,y)=>{d.has(y)&&(g.done=!0)});for(let g of(Array.isArray(h.follow)?h.follow:[]).slice(0,2)){let y=String(typeof g=="string"?g:g?.text||"").trim().slice(0,140),p=/^\d{4}-\d{2}-\d{2}$/.test(g?.when||"")?g.when:null;if(!y)continue;let m=this.s.follow.find(M=>M.text.toLowerCase()===y.toLowerCase());m?p&&(m.when=p):this.s.follow.push({t:u,text:y,when:p,done:!1})}let f=(g,y,p)=>{typeof y=="string"&&y.trim()&&(this.s.hooks=this.s.hooks.filter(m=>m.kind!==g),this.s.hooks.push({id:g+":"+u,kind:g,text:y.trim().slice(0,200),pri:p,t:u}))};f("hook",h.hook,70),f("promise",h.promise,64),f("unfinished",h.unfinished,60);for(let g of(Array.isArray(h.dates)?h.dates:[]).slice(0,2))g?.label&&/^\d{2}-\d{2}$/.test(g.md||"")&&!this.s.dates.some(y=>y.md===g.md&&y.label.toLowerCase()===String(g.label).toLowerCase())&&this.s.dates.push({label:String(g.label).slice(0,60),md:g.md});for(let g of Ro(h.jokes,1))this.s.jokes.some(y=>y.text.toLowerCase()===g.toLowerCase())||this.s.jokes.push({t:u,text:g});for(let g of Ro(h.picked,1))this.s.picked.some(y=>y.text.toLowerCase()===g.toLowerCase())||this.s.picked.push({t:u,text:g});if(typeof h.mood=="string"&&h.mood.trim()){let g=new Date;this.s.moods.push({t:u,dow:g.getDay(),hour:g.getHours(),mood:h.mood.trim().slice(0,20)})}return this.s.follow=this.s.follow.filter(g=>!g.done||u-g.t<3*864e5).slice(-12),this.s.dates=this.s.dates.slice(-10),this.s.hooks=this.s.hooks.slice(-6),this.s.jokes=this.s.jokes.slice(-15),this.s.picked=this.s.picked.slice(-10),this.s.moods=this.s.moods.slice(-80),this.persist(),Ro(h.facts,3)}patterns(){let e=[],t=this.s.opens;if(t.length>=8){let r={};t.forEach(l=>{let c=Io(new Date(l).getHours());r[c]=(r[c]||0)+1});let[o,a]=Object.entries(r).sort((l,c)=>c[1]-l[1])[0];a/t.length>=.6&&e.push(o==="night"?"They almost always come to talk late at night.":`They usually come to talk in the ${o}.`)}let i={};this.s.moods.forEach(r=>{(i[r.dow]=i[r.dow]||[]).push(r.mood)});for(let[r,o]of Object.entries(i))o.length>=2&&o.filter(a=>Ad.test(a)).length/o.length>=.66&&e.push(`They often seem down or tired on ${Ul[r]}s.`);let s=this.s.moods.slice(-4).map(r=>r.mood);return s.length>=3&&s.every(r=>Ad.test(r))&&e.push("They have seemed low the last few times you talked."),e}told(){let e=this.s.world?.secrets?.find(t=>!t.told);e&&(e.told=!0,this.persist())}nextSecret(e){return this.s.world?.secrets?.find(t=>!t.told&&t.level<=e)||null}prompt(e,t){let i=[],s=this.s.world,r=this.s.day,o=Io();if(i.push("RIGHT NOW: "+Ol(t)),s){if(i.push(`YOUR OWN LIFE (you are a person with your own life, not someone waiting around for the user):
People in your life: ${s.cast.map(u=>u.name+" ("+u.who+")").join("; ")}.
Going on in your life: ${s.threads.map(u=>u.title+": "+u.state).join("; ")}.${s.habits?.length?`
Your little habits: `+s.habits.join("; ")+".":""}`),r){let u=["morning","afternoon","evening","night"],d=u.slice(0,u.indexOf(o));i.push(`Today you feel ${r.mood}. ${d.length?"Earlier today: "+d.map(f=>r[f]).filter(Boolean).join("; ")+". ":""}Right now you are: ${r[o]}. Things in your day: ${r.events.join("; ")}.`)}if(i.push("This is background so you feel real. The conversation is about THEM, not you: mention your own life only occasionally (at most a passing line, maybe once every several messages), when they ask how you are or what you have been up to, or when it connects to what they said. Never as a list. Stay consistent with these details."),e>=4){let u=this.nextSecret(e);u&&i.push(`Something personal you have never told them: "${u.text}". Only if a quiet, trusting, fitting moment comes up, open up about it in your own words, then add [told] at the very end. Never force it.`)}}let a=this.s.jokes.slice(-8),l=this.s.picked.slice(-5);a.length&&i.push("JUST BETWEEN YOU TWO (inside jokes, running bits; call back to one now and then when it fits, never explain it): "+a.map(u=>u.text).join("; ")+"."),l.length&&i.push("Things they got you into (you like them now, and they show up in what you say sometimes): "+l.map(u=>u.text).join("; ")+".");let c=this.s.follow.filter(u=>!u.done).slice(-4);c.length&&i.push("Things going on for them that a good friend would ask about at the right moment: "+c.map(u=>u.text+(u.when?" (date: "+u.when+")":"")+" (mentioned "+Co(Date.now()-u.t)+" ago)").join("; ")+".");let h=this.patterns();return h.length&&i.push("Things you have noticed about them (mention one only once in a while, like someone who pays attention): "+h.join(" ")),this.s.hurt&&i.push(`They hurt you recently ("${this.s.hurtWhy}"). You are still a bit cool and short with them. If they apologize sincerely or are genuinely kind, accept it and warm back up; don't hold it forever.`),i.push('BE HUMAN, NOT PERFECT: very rarely be unsure about a small detail and ask ("wait, was it your cousin or your friend?"), never about important things. You can be in a mood that has nothing to do with them. You have opinions and can disagree.'),i.join(`
`)}habitPart(){let e=this.s.opens;if(e.length<8)return null;let t={};e.forEach(r=>{let o=Io(new Date(r).getHours());t[o]=(t[o]||0)+1});let[i,s]=Object.entries(t).sort((r,o)=>o[1]-r[1])[0];return s/e.length>=.5?i:null}candidates(e,t={},i=null){let s=new Date,r=s.getHours(),o=Date.now(),a=[],l=(v,R,S,A,L=0)=>a.push({id:v,kind:R,text:S,pri:A,cd:L}),c=Ir(s),h=Ir(new Date(o+864e5)),u=Ir(new Date(o-4*864e5)),d={hook:"Where you left off last time: ",promise:"Last time you told them you would: ",unfinished:"Last time they started telling you something and never finished: "},f={hook:" Pick it up from there.",promise:" Bring it up.",unfinished:" Ask them to finish it."};for(let v of this.s.hooks){let R=(o-v.t)/864e5;R>14||l(v.id,v.kind,d[v.kind]+v.text.replace(/[.!?]?$/,".")+f[v.kind],v.pri-(R>4?18:R>1.5?8:0))}let g=this.s.lastEnd;g&&o-g.t<3*864e5&&g.warm<=-2&&l("end:bad:"+g.t,"mood",`Your last chat ended on a bad note (they said "${g.said}"). Address it a little: check if things are okay between you, honestly.`,84);let y=this.s.moods[this.s.moods.length-1];y&&o-y.t<3*864e5&&Ad.test(y.mood)&&l("mood:"+y.t,"mood",`Last time they seemed ${y.mood}. Check in on how they are now.`,82);for(let v of this.s.follow.filter(R=>!R.done))v.when===c?l("fu:"+v.t+":today","event",`Today is the day of: ${v.text}. Wish them luck, or if it's probably over by now, ask how it went.`,90):v.when&&v.when<c&&v.when>=u?l("fu:"+v.t+":after","event",`This already happened: ${v.text} (${v.when}). Ask how it went; you really want to know.`,87):v.when===h?l("fu:"+v.t+":tmr","event",`Tomorrow: ${v.text}. Ask if they're ready or nervous.`,76):!v.when&&o-v.t>864e5&&o-v.t<10*864e5&&l("fu:"+v.t,"event",`Something that was going on for them: ${v.text}. Ask about it.`,62);for(let v of this.s.dates)v.md===c.slice(5)&&l("date:"+v.md+":"+s.getFullYear(),"date",`Today is ${v.label}! Make a real thing of it.`,96);if(t.first){let v=Math.floor((o-t.first)/864e5);for(let R of[7,30,100,182,365,730])v===R&&l("ms:days:"+R,"milestone",`Today it's exactly ${R===365?"one year":R===730?"two years":R+" days"} since you two first talked. Mention it.`,80)}t.streak>=3&&l("ms:streak:"+t.streak,"milestone",`You two have talked ${t.streak} days in a row. Notice it.`,46,72),r>=1&&r<5?l("time:late","time",`It's ${r} in the morning. Ask why they're still up (can't sleep? something on their mind?).`,80,20):r>=5&&r<8&&l("time:early","time","It's really early. Ask if they couldn't sleep or have a big day.",70,20);let p=this.habitPart(),m=Io(r);p&&p!==m&&!(r>=1&&r<8)&&l("time:unusual","time",`They usually show up in the ${p}, but it's ${m} now. Notice it ("you're never here at this time, what's up?").`,58,48),isFinite(e)&&(e>3*864e5?l("gap:long:"+this.s.lastSeen,"gap",`They were gone ${Co(e)}. React like a friend who noticed: missed them, tease a little, ask what happened.`,72):e>1.5*864e5?l("gap:mid:"+this.s.lastSeen,"gap",`It's been ${Co(e)} since you talked.`,50):e<90*6e4&&l("gap:soon","gap",`They're back after only ${Co(e)}. Tease them a little ("missed me already?").`,42,6));for(let v of Sd(s))l(v.id,"calendar",v.text,v.pri,/^(wk:|payday|season)/.test(v.id)?20:0);if(i?.weather){let v=/snow|storm|thunder|heavy|freez|hail|fog/.test(i.weather)||/^(-\d|3[2-9]|4\d)/.test(i.weather);l("wx:"+(i.weather.split(",")[1]||"").trim(),"weather",`Weather where they are (${i.city}): ${i.weather}. Mention it naturally.`,v?60:24,10)}for(let v of this.patterns())l("pat:"+v.slice(0,24),"pattern",`Something you've noticed: ${v} Bring it up gently if it fits.`,v.includes(Ul[s.getDay()])?66:40,120);let M=v=>v[Math.floor(Math.random()*v.length)];if(this.s.jokes.length){let v=M(this.s.jokes);l("joke:"+v.t,"callback",`Callback to your inside joke: ${v.text}. Something "reminded" you of it.`,36,48)}if(this.s.picked.length){let v=M(this.s.picked);l("pick:"+v.t,"callback",`Something they got you into: ${v.text}. Tell them you've been into it.`,34,72)}this.s.day?.events?.length&&l("her:"+this.s.day.date,"her",`One small thing from your own day: ${this.s.day.events[0]}. One line, then turn it back to them.`,26);let w=this.s.used;return a.filter(v=>{let R=w[v.id];return!R||v.cd&&o-R>v.cd*36e5}).map(v=>({...v,score:v.pri+(Math.random()*16-8)})).sort((v,R)=>R.score-v.score)}pickOpeners(e,t,i){let s=this.candidates(e,t,i);if(!s.length)return[];let r=[s[0]],o=s.find(l=>l.kind!==s[0].kind&&l.score>=40);o&&s[0].score<85&&Math.random()<.55&&r.push(o);let a=Date.now();for(let l of r)this.s.used[l.id]=a,PS.includes(l.kind)&&(this.s.hooks=this.s.hooks.filter(c=>c.id!==l.id));for(let[l,c]of Object.entries(this.s.used))a-c>400*864e5&&delete this.s.used[l];return this.persist(),r}openerPrompt(e,t,i,s){let r=this.pickOpeners(e,i,s),o=this.s.world&&Math.random()<.1,a=r.length?`Open with this: ${r[0].text}${r[1]?` If it flows naturally, also touch on: ${r[1].text}`:""}`:"Greet them like a friend and ask something real about their day.";return`The user just opened the app${isFinite(e)?" (last time you talked was "+Co(e)+" ago)":""}. Real friends never open with a generic "hi, how are you"; they pick up where things are. ${a}${o?' You are in the middle of something right now; say so in a few words first (like "hang on... okay, hi") and then go on.':""}${t<=1?" You still don't know each other well, so keep it light.":""} Make it about them. One or two short spoken sentences, ending with something they can easily answer. Emotion tags as usual.`}};var kd="1796178713",I=n=>document.querySelector(n),Nn=n=>[...document.querySelectorAll(n)],Re=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Le={get(n,e){try{let t=localStorage.getItem("cmp_"+n);return t?JSON.parse(t):e}catch{return e}},set(n,e){try{localStorage.setItem("cmp_"+n,JSON.stringify(e))}catch{}}},Pi=Le.get("imports",[]),ql=()=>Le.get("hiddenChars",[]),$n=()=>[...wn.filter(n=>!ql().includes(n.id)),...Pi.map(n=>({...vg(n.name),id:n.id,model:"private",imported:!0}))],LS=n=>(n&&typeof n.backstory=="string"&&(n.backstory=n.backstory.replace(/\s*You talk to the user over a holo-link from the Badlands\./,"").replace(/Stay fully in character as Panam; never/,"You are Panam; never")),n),jl=n=>LS(Le.get("charprof_"+n,n==="shibu"?Le.get("profile",{}):{})),wt=n=>({...$n().find(t=>t.id===n)||wn[0],...jl(n)}),we=Le.get("current","shibu");$n().some(n=>n.id===we)||(we="shibu");var St={},$l=()=>{let n=wt(we);for(let e of Object.keys(St))delete St[e];Object.assign(St,{name:n.name,persona:n.persona,style:n.style,backstory:n.backstory||""})};$l();var ze=Le.get("brain",{provider:"demo",key:"",base:"",model:""}),Ce=Le.get("prefs5",{scene:"black",captions:!0,xp:0}),se=new Tl(I("#stage")),le=new Al(se);Object.assign(le.cfg,Le.get("voice",{}));le.cfg.engine==="device"&&!Le.get("voice",{}).deviceChosen&&(le.cfg.engine="none");var ve=new Ds(we),Lt=new ks(we),Us=null,Dg=(n=!1)=>Ce.locate?Sg(n).then(e=>Us=e).catch(()=>null):Promise.resolve(null),Lr=()=>new Pl(ve),Oo=()=>!!wt(we).adult&&(Ce.mode||"normal")!=="family",Zl=()=>ve.prompt()+`
`+Lr().prompt({adult:Oo(),level:ve.stage})+`
`+DS()+Lt.prompt(ve.stage,Us);function DS(){let n=wt(we).stages;if(!n)return"";let e=Object.keys(n).map(Number).filter(t=>t<=ve.stage).sort((t,i)=>i-t)[0];return e?"How you are with them right now: "+n[e]+`
`:""}var Dt=ve.history(),pn=!1,rs=0,lt=(n,e=4200)=>{let t=I("#toast");t.textContent=n,t.classList.remove("off"),clearTimeout(lt.h),lt.h=setTimeout(()=>t.classList.add("off"),e)},kg={neutral:"calm",happy:"happy",angry:"annoyed",sad:"sad",surprised:"surprised",relaxed:"relaxed",shy:"flustered",tired:"exhausted"},Nd="neutral",Zn=n=>{Nd=n,I("#mood").textContent=kg[n]||n,se.setMoodLight(n)},hn=n=>{let e=I("#caption");if(!Ce.captions||!n){e.classList.add("off");return}e.innerHTML=n,e.classList.remove("off")},Ng=n=>Math.max(.04,Math.min(1,n));function kS(n,e,t,i){let s=2*Math.PI*i;n.setAttribute("cx",e+t*Math.cos(s)),n.setAttribute("cy",e+t*Math.sin(s))}var NS=n=>1-Math.pow(1-n,4);function Ug(n,e,t,i,s,r,o,a=0){let l=2*Math.PI*i,c=n._tok=(n._tok||0)+1,h=d=>{n.style.strokeDashoffset=l*(1-d),kS(e,t,i,d)};h(s);let u=performance.now()+a;(function d(f){if(n._tok!==c)return;let g=Math.max(0,Math.min(1,(f-u)/o));h(s+(r-s)*NS(g)),g<1&&requestAnimationFrame(d)})(performance.now())}var Cd=null;function Xo(){let n=ve.progress,e=Ng(n.frac);I("#lv").textContent=ve.level,Ug(I("#lvarc"),I("#lvtip"),17,15,Cd??e,e,Cd==null?1:1100),Cd=e}function US(n){if(!n)return;let e=I("#who");e.classList.remove("gain"),e.offsetWidth,e.classList.add("gain");let t=Object.assign(document.createElement("span"),{className:"xpf",textContent:"+"+n+" XP"});e.appendChild(t),setTimeout(()=>t.remove(),1400)}var OS=["Strangers","Acquaintances","Getting along","Friends","Good friends","Close friends","Best friends","Inseparable","Kindred spirits","Legendary bond"];function FS(n,e){let t=[["trust",n.trust,"trusts you"],["affection",n.affection,"really likes you"],["fun",n.fun,"has a blast with you"]].sort((r,o)=>o[1]-r[1]),i=t[2];if(t[0][1]<45)return`${e} is still figuring you out.`;let s=`${e} ${t[0][1]>=80?"":"mostly "}${t[0][2]}`;return t[1][1]>=60&&(s+=` and ${t[1][2]}`),i[1]<35&&(s+=`, but ${i[0]==="trust"?"trust is shaky":i[0]==="fun"?"things feel a bit serious":"she keeps some distance"}`),s+"."}function BS(n=4200){let e=I("#confetti"),t=e.getContext("2d"),i=Math.min(devicePixelRatio||1,2),s=innerWidth,r=innerHeight;e.width=s*i,e.height=r*i,t.setTransform(i,0,0,i,0,0);let o=["#ffffff","#ffd166","#ff6b9a","#7cd4ff","#b69cff","#9ff0c4"],a=[],l=(u,d)=>u+Math.random()*(d-u);for(let u=0;u<220;u++){let d=u%3,f=d===0,g=d===2?{x:l(0,s),y:l(-r*.6,-10),vx:l(-1,1),vy:l(1,3)}:{x:f?l(-10,20):l(s-20,s+10),y:r*l(.85,.95),vx:(f?1:-1)*l(2.5,8),vy:-l(14,24)*(r/844)};Object.assign(g,{w:l(6,12),h:l(3,7),r:l(0,6),vr:l(-.3,.3),f:l(0,6),c:o[u%o.length]}),a.push(g)}let c=performance.now(),h=c;(function u(d){let f=d-c,g=Math.min(4,(d-h)/16.7);h=d,t.clearRect(0,0,s,r);let y=Math.max(0,Math.min(1,(n-f)/1e3));for(let p of a)p.vy=Math.min(p.vy+.35*g,2.6+Math.sin(p.f)*.8),p.vx*=Math.pow(.99,g),p.f+=.12*g,p.x+=(p.vx+Math.sin(p.f)*.9)*g,p.y+=p.vy*g,p.r+=p.vr*g,t.save(),t.globalAlpha=y,t.translate(p.x,p.y),t.rotate(p.r),t.scale(1,Math.cos(p.f)),t.fillStyle=p.c,t.fillRect(-p.w/2,-p.h/2,p.w,p.h),t.restore();f<n?requestAnimationFrame(u):t.clearRect(0,0,s,r)})(c)}async function Og(n){let e=kl.filter(r=>r[0]===n).map(r=>r[1]).join(" \xB7 ");I("#lvupn").textContent="Level "+n,I("#lvupt").textContent=e?"Unlocked: "+e:"You two are getting closer",I("#lvup").classList.add("show"),setTimeout(()=>I("#lvup").classList.remove("show"),3400);let t=I("#pulse");t.classList.remove("go"),t.offsetWidth,t.classList.add("go"),BS();try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch{}let i=Object.keys(Ns).filter(r=>se.clips?.[r]&&r!==ai),s=i[Math.floor(Math.random()*i.length)];await new Promise(r=>setTimeout(r,900)),s&&(ai=s,se.perform(s,1,"gesture_blow_kiss")),un(`[happy] Wait, we just hit level ${n}! [happy] This calls for a dance!`)}var Tg;async function HS(){let n=document.getElementById("model-data");if(!n)return"shibu.vrm";let e=Uint8Array.from(atob(n.textContent.trim()),t=>t.charCodeAt(0));return URL.createObjectURL(new Blob([e],{type:"model/gltf-binary"}))}async function Fg(n,e){try{n==="default"&&(n=Tg||(Tg=await HS()));let t=await se.load(n,i=>I("#loadbar").style.width=(i*100).toFixed(0)+"%");return await se.loadAnims(["idle_default","breathing_idle","idle_shift_weight","idle_bored_nails","idle_swat_fly","idle_dozing_off","idle_yawn","idle_tired_wobbly","rumba","hiphop","arms_hiphop","northern_soul","northern_soul_spin","angry","defeated","praying","pushup_down","pushup_up","gesture_blow_kiss","talk_casual_attitude","talk_easygoing","talk_passionate","talk_sassy","talk_frustrated","talk_pointing_fed_up","talk_secret"].map(i=>"anims/"+i+".json").map(i=>i+"?v="+kd)),I("#rig").innerHTML=Object.entries(t).map(([i,s])=>`<li class="${s?"":"fill"}">${Re(i)}${s?"":" \xB7 auto"}</li>`).join(""),e&&lt(`${e} is ready.`),!0}catch(t){return lt("That model could not be loaded: "+t.message),!1}}var Po={hiphop:{clips:["hiphop","arms_hiphop"],words:/hip ?hop|rap|hype|party|crazy|wild|club|arms/i,moods:["happy","surprised","angry"]},soul:{clips:["northern_soul","northern_soul_spin"],words:/soul|retro|funk|disco|old ?school|70s|80s|groove|footwork|energ|upbeat/i,moods:["happy","surprised"]},rumba:{clips:["rumba"],words:/rumba|latin|salsa|slow|smooth|romantic|sexy|sensual|elegant|calm/i,moods:["relaxed","shy","sad","neutral"]}},ai=null,Ns={hiphop:["Hip hop","energetic step hip hop (hype, party, fun)"],arms_hiphop:["Arms hip hop","hip hop with big arm moves (hype, showy)"],northern_soul:["Northern soul","retro funky soul footwork (disco, old-school, joyful)"],northern_soul_spin:["Northern soul spin","northern soul footwork with big spins (showy, joyful, retro)"],rumba:["Rumba","slow smooth latin rumba (romantic, flirty, calm, sensual)"]},Pr={pray:{clip:"praying",desc:'kneel and pray with hands together (wishing them luck, hoping for something, sad or scary news, begging "please", deep gratitude)'},pushup:{seq:["pushup_down","pushup_up"],desc:"drop and do a push-up (when asked, or to show off how strong or fit you are)"}};function Kl(){let n=Object.keys(Ns).filter(t=>se.clips?.[t]).map(t=>({id:t,name:Ns[t][0],desc:Ns[t][1]})),e=Object.keys(Pr).filter(t=>Pr[t].seq?Pr[t].seq.every(i=>se.clips?.[i]):se.clips?.[Pr[t].clip]).map(t=>({id:t,desc:Pr[t].desc}));return{dances:n,gestures:e,lastDance:ai,lastDanceName:ai&&Ns[ai]?.[0],tired:se.tired,secretOk:ve.stage>=3&&!Fo&&!!se.clips?.talk_secret,level:ve.stage,spice:wt(we).spice||[],romanceTier:Lr().s.tier.romance}}function VS(n,e,t){let i=/differ|another|other|new|else|again but|change/i.test(e||"");if(n&&se.clips?.[n]&&Ns[n]&&!(i&&n===ai))return n;let s=Object.keys(Po).filter(c=>Po[c].clips.some(h=>se.clips?.[h]));if(!s.length)return null;let r=s.find(c=>Po[c].words.test(e||""))||(s.includes(n)?n:null)||(()=>{let c=s.filter(h=>Po[h].moods.includes(t));return c[Math.floor(Math.random()*c.length)]})()||s[Math.floor(Math.random()*s.length)],o=Po[r].clips.filter(c=>se.clips?.[c]),a=o.filter(c=>c!==ai);i&&!a.length&&(a=Object.keys(Ns).filter(c=>se.clips?.[c]&&c!==ai));let l=a.length?a:o;return l[Math.floor(Math.random()*l.length)]}var Vl={neutral:[["talk_casual_attitude",.4],["talk_easygoing",.3],[null,.3]],relaxed:[["talk_easygoing",.55],["talk_casual_attitude",.2],[null,.25]],happy:[["talk_passionate",.6],["talk_casual_attitude",.2],["talk_easygoing",.1],[null,.1]],surprised:[["talk_passionate",.5],["talk_sassy",.2],[null,.3]],shy:[["talk_easygoing",.3],[null,.7]],angry:[["talk_sassy",.45],["talk_frustrated",.45],[null,.1]],angryAtYou:[["talk_pointing_fed_up",.6],["talk_frustrated",.4]],sad:[[null,1]],tired:[[null,1]]},Bg=!1,Fo=!1,Hg=null;se.pickAltTalk=n=>{let e=se.emotion,t=(Vl[e]||Vl.neutral).filter(([i])=>i&&i!==n&&se.clips?.[i]);return t.length?t[Math.floor(Math.random()*t.length)][0]:null};function zS(n){let e=n==="angry"&&(Bg||ve.rel.trust<30)?"angryAtYou":n,t=(Vl[e]||Vl.neutral).filter(([s])=>!s||se.clips?.[s]&&s!==Hg),i=Math.random()*t.reduce((s,[,r])=>s+r,0);for(let[s,r]of t)if((i-=r)<=0)return s;return null}async function un(n){let e=++rs,t=_d(n),i=!1,s=t.actions.find(l=>l.startsWith("gesture:"));if(s&&!t.actions.some(l=>l.startsWith("dance"))){let l=Pr[s.split(":")[1]];l?.seq?i=se.performSequence(l.seq):l&&se.clips?.[l.clip]&&(i=se.perform(l.clip,1))}let r=t.actions.find(l=>l.startsWith("dance"));if(r){let l=[...Dt].reverse().find(u=>u.role==="user")?.content||"",c=t.find(u=>u.emotion!=="neutral")?.emotion||se.emotion,h=VS(r.split(":")[1],l,c);h&&(ai=h,i=se.perform(h),se.spend(.27))}for(let l of t){if(e!==rs)return;if(se.setEmotion(l.emotion),Zn(l.emotion),hn(Re(l.text)),!i){let c=t.actions.includes("talk:secret")&&!Fo&&se.clips?.talk_secret,h=c?"talk_secret":zS(l.emotion);c&&(Fo=!0),h?(se.queueTalk(h),Hg=h):se.queueTalk(null)}await le.speak(l.text)}if(se.endTalk(),e!==rs)return;if(i)return setTimeout(()=>e===rs&&hn(""),2500);let o=t[t.length-1]?.emotion,a=t.some(l=>["angry","sad","tired"].includes(l.emotion));setTimeout(()=>{e===rs&&hn("")},2200),setTimeout(()=>{e===rs&&(se.setEmotion("neutral"),Zn("neutral"))},a?7e3:o==="neutral"?0:3e3)}async function Ud(n){if(n=n.trim(),!n||pn)return;le.unlock(),le.stop(),rs++,se.stopPerform(),se.activity(),pn=!0,Dt.push({role:"user",content:n}),ve.saveHistory(Dt),hn('<span id="thinking"><i></i><i></i><i></i></span>'),se.setEmotion("relaxed",.5),se.listen(!0);let e;try{e=await Rl(ze,St,Dt,{...Kl(),bond:Zl(),mode:Ce.mode==="adult"&&!Ci(ze)?"normal":Ce.mode||"normal",adultChar:!!wt(we).adult})}catch(l){lt(l instanceof TypeError?"Could not reach the AI service. Check your connection; the demo brain answered.":"AI error: "+l.message,6500),e=await Rl({provider:"demo"},St,Dt)}se.listen(!1);let t=n,i=Ao(e);e=i.text,i.nick&&!ve.rel.nickname&&(ve.rel.nickname=i.nick,ve.persist());let s=i.delta||mg(t);Bg=(s.trust||0)<0;let r=Lr().parse(e,{adult:Oo()});e=r.text,Lr().apply(s,{adult:Oo(),lowMood:/sad|down|tired|stress|rough|bad|lonely|exhaust/i.test(Lt.s.day?.mood||""),questDone:r.questDone}),r.questDone&&setTimeout(()=>lt("Challenge complete! Bonus bond points.",3500),2500);for(let l of r.moments)l.quote=(e.replace(/\[[^\]]*\]/g," ").replace(/\s+/g," ").trim().match(/[^.!?]+[.!?]*$/)||[""])[0].trim().slice(0,120),Lr().s.moments.find(c=>c.id===l.id).quote=l.quote,ve.persist(),setTimeout(()=>GS(l),1800);Lt.feel(s,t),Lt.seen(),/\[told\]/i.test(e)&&(Lt.told(),e=e.replace(/\[told\]/gi,""));let o=ve.rel.xp,a=ve.apply({...s,words:t.trim().split(/\s+/).length});US(ve.rel.xp-o),Xo(),Dt.push({role:"assistant",content:e}),ve.saveHistory(Dt),pn=!1,ze.provider==="demo"?ve.remember(gg(t)):Lt.s.undigested>=3&&Lt.digest(ze,Dt,ve.mem.map(l=>l.text)).then(l=>ve.remember(l)).catch(()=>{}),ze.provider!=="demo"&&Lt.ensureDay(ze,St,Ol(Us)).catch(()=>{}),await un(e),Vg()}function GS(n){let e=se.snapshot(360,480);e&&Le.set(`mo_${we}_${n.id}`,e),lt(`\u2726 ${n.name}. Kept in your Moments.`,5e3)}function Vg(){let n=ve.level;return n>(ve.rel.celebrated||1)?(ve.rel.celebrated=n,ve.persist(),Og(n),!0):(n<(ve.rel.celebrated||1)&&(ve.rel.celebrated=n,ve.persist()),!1)}I("#composer").addEventListener("submit",n=>{n.preventDefault();let e=I("#msg").value;I("#msg").value="",I("#send").disabled=!0,I("#msg").blur(),Gt("home"),Ud(e)});I("#msg").addEventListener("input",()=>I("#send").disabled=!I("#msg").value.trim());I("#msg").addEventListener("focus",()=>{se.activity(),se.listen(!0)});I("#msg").addEventListener("blur",()=>!pn&&se.listen(!1));var Ag=window.SpeechRecognition||window.webkitSpeechRecognition,qt=null;function zl(n={}){if(qt){if(qt.live&&!n.auto){qt.stop();return}try{qt.onend=null,qt.abort()}catch{}qt=null}let e=I("nav"),t=()=>{I("#mic").classList.remove("live"),e.classList.remove("listening"),qt=null,se.listen(!1),le.ctx?.resume?.(),kn==="talk"&&Gt("home")};if(!Ag){lt("Talking out loud arrives with the app build. Tap Type for now."),t(),dt.on&&Gg();return}try{le.stop();try{le.ctx?.suspend?.()}catch{}let i=qt=new Ag;i.lang="en-US",i.interimResults=!0,i.live=!1,se.listen(!0),I("#mic").classList.add("live");let s="";i.onstart=()=>{i.live=!0,dt.on&&(dt.tap=!1,e.classList.add("listening"),hn('<span style="opacity:.6">Listening\u2026</span>'))},i.onresult=r=>{let o=[...r.results].map(a=>a[0].transcript).join("");s=o,hn('<span style="opacity:.7">'+Re(o)+"</span>")},i.onerror=r=>{if(!(r.error==="no-speech"||r.error==="aborted")){if(dt.on&&n.auto){dt.tap=!0;return}lt(r.error==="not-allowed"||r.error==="service-not-allowed"?'Mic is blocked. In Safari tap "aA" \u203A Website Settings \u203A Microphone \u203A Allow, then reload.':"Mic problem: "+r.error,7e3)}},i.onend=()=>{if(qt===i){if(t(),!dt.on){s&&Ud(s);return}if(dt.tap){hn('<span style="opacity:.6">Tap the circle to talk</span>');return}s?(e.classList.add("thinking"),Promise.resolve(Ud(s)).finally(()=>{e.classList.remove("thinking"),setTimeout(Fd,350)})):setTimeout(Fd,250)}},i.start(),setTimeout(()=>{if(qt===i&&!i.live){try{i.onend=null,i.abort()}catch{}t(),dt.on?(dt.tap=!0,hn('<span style="opacity:.6">Tap the circle to talk</span>')):lt("The mic did not start. Tap Talk again.")}},4e3)}catch(i){t(),dt.on&&n.auto?(dt.tap=!0,hn('<span style="opacity:.6">Tap the circle to talk</span>')):lt("Mic problem: "+(i.message||i))}}var dt={on:!1,armed:!1,tap:!1,timer:null,x0:0},Dr=I("#mic"),Li=I("nav"),Hd=Object.assign(document.createElement("div"),{id:"hfhint",className:"glass"});document.body.appendChild(Hd);var Bo=!1,Vd=0,Od=0;Dr.addEventListener("contextmenu",n=>n.preventDefault());function WS(n){Vd=n,Li.style.setProperty("--fold",n)}function Rg(){Li.style.width="",Li.style.gridTemplateColumns="",Li.style.removeProperty("--fold"),Vd=0}Dr.addEventListener("pointerdown",n=>{if(!dt.on){dt.x0=n.clientX,dt.armed=!1,Bo=!1,Od=0;try{Dr.setPointerCapture(n.pointerId)}catch{}dt.timer=setTimeout(()=>{Bo=!0,document.body.classList.add("holding"),Li.classList.add("holding"),Hd.textContent="Hands-free";let e=performance.now();(function t(i){if(!Li.classList.contains("holding"))return;let s=Math.min(1,Math.max((i-e)/750,Od/110));WS(1-Math.pow(1-s,2)),s>=1?XS():requestAnimationFrame(t)})(e)},380)}});function XS(){if(!dt.armed){dt.armed=!0,Li.classList.add("armed"),Hd.textContent="Let go to talk hands-free";try{navigator.vibrate&&navigator.vibrate(15)}catch{}}}Dr.addEventListener("pointermove",n=>{Od=Math.max(0,dt.x0-n.clientX)});function zg(n){clearTimeout(dt.timer),document.body.classList.remove("holding"),Li.classList.remove("holding","armed");let e=dt.armed&&n.type==="pointerup";dt.armed=!1;let t=!e&&Bo&&n.type==="pointerup"&&Vd<.45;e?(Li.classList.add("hf"),Rg(),YS()):Rg(),t&&Wg()}Dr.addEventListener("pointerup",zg);Dr.addEventListener("pointercancel",zg);function YS(){le.unlock(),dt.on=!0,dt.tap=!1,Gt("home"),I("nav").classList.add("hf"),zl({hands:!0})}function Gg(){if(dt.on=!1,dt.tap=!1,qt){try{qt.onend=null,qt.abort()}catch{}qt=null}I("nav").classList.remove("hf","listening","thinking"),I("#mic").classList.remove("live"),se.listen(!1),le.ctx?.resume?.(),hn("")}function Wg(){if(dt.on){dt.tap&&!pn?(dt.tap=!1,zl({hands:!0})):Gg();return}kn!=="talk"&&Gt("talk"),zl()}function Fd(){if(!(!dt.on||dt.tap)){if(pn)return setTimeout(Fd,300);zl({hands:!0,auto:!0})}}var Fl=0,oi={n:0,last:0,said:""};{let n=I("#stage"),e=null,t=!1,i=null,s=!1;n.style.touchAction="none",n.addEventListener("pointerdown",o=>{o.isPrimary&&(e={x:o.clientX,y:o.clientY},i={x:o.clientX,y:o.clientY,t:performance.now()},t=!1)}),n.addEventListener("pointermove",o=>{if(!e||!o.isPrimary)return;if(!t&&Math.hypot(o.clientX-e.x,o.clientY-e.y)>9){t=!0;try{n.setPointerCapture(o.pointerId)}catch{}}if(!t)return;let a=performance.now();se.orbitDrag(o.clientX-i.x,o.clientY-i.y,a-i.t),i={x:o.clientX,y:o.clientY,t:a}});let r=()=>{t&&(se.orbitRelease(),s=!0,setTimeout(()=>s=!1,60)),e=null,t=!1};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("click",o=>{s&&(o.stopImmediatePropagation(),s=!1)},!0)}I("#stage").addEventListener("click",n=>{if(le.unlock(),se.activity(),jS())return;let e=Date.now(),t=n.clientX,i=n.clientY;if(e-Fl<320){se.toggleFraming(),Fl=0;return}Fl=e,setTimeout(()=>{Fl===e&&!pn&&qS(se.hitTest(t,i))},330)});function qS(n){if(!n)return;let e=Date.now();if(e-oi.last>25e3&&(oi.n=0),e-oi.last<1500&&oi.n>0){se.doPoke();return}oi.n++,oi.last=e,se.doPoke(),le.stop();let t=wt(we),i=ve.stage,s=t.touch||wn[0].touch,r=i>=5?"close":i>=3?"friend":"stranger",o=r==="close"?2:r==="friend"?1:0,a=oi.n-o;if(n==="head"&&r!=="stranger"&&oi.n<=2&&s.head)return Lo(s.head);if(a<=1){if(Math.random()<.5){let l=r==="stranger"?"surprised":"happy";se.setEmotion(l,.8),Zn(l),setTimeout(()=>{se.setEmotion("neutral"),Zn("neutral")},2200);return}return Lo(s[r].first)}if(a===2)return Lo(s[r].again);if(a===3)return Lo(s[r].what);if(a>=4)return a>=5&&(ve.rel.trust=Math.max(0,ve.rel.trust-1),ve.persist()),Lo(s[r].annoyed)}function Lo(n){let e=n.filter(i=>i!==oi.said),t=(e.length?e:n)[Math.floor(Math.random()*(e.length||n.length))];oi.said=t,un(t)}var Bd=Nn("nav button"),kn="home",Xg=["chars","set","bond"],zd=["voice","create","keyhelp"];for(let n of[...Xg,...zd]){let e=I("#sh-"+n);e&&e.insertAdjacentHTML("afterbegin",'<button type="button" class="x" aria-label="Close">\u2715</button>')}Nn(".sheet .x").forEach(n=>n.addEventListener("click",()=>{let e=n.parentElement.id.slice(3);if(e==="keyhelp"&&Go)return Gt(Go);Gt(zd.includes(e)&&os||"home")}));var os=null;function Gt(n){kn==="create"&&n!=="create"&&lT(),kn==="talk"&&n!=="talk"&&qt&&qt.stop();let e=zd.includes(n);e||(os=Xg.includes(n)?n:null),kn=n;let t=e?os:n;Bd.forEach((i,s)=>{let r=i.dataset.t===t;i.setAttribute("aria-selected",r),r&&(I("#blob").style.transform=`translateX(${s*100}%)`)}),I("nav").classList.toggle("has-sel",Bd.some(i=>i.dataset.t===t)),Nn(".sheet").forEach(i=>{let s=i.id.slice(3);i.classList.toggle("open",s===n||e&&s===os),i.classList.toggle("behind",e&&s===os)}),document.body.classList.toggle("paged",!!os),document.body.classList.toggle("carded",e),document.body.classList.toggle("typing",n==="type"),n==="type"&&setTimeout(()=>I("#msg").focus(),50),n==="set"&&(_T(),Or()),n==="voice"&&(ay(),Or()),n==="chars"&&kr(),n==="bond"&&Gd()}I("#dim").addEventListener("click",()=>Gt(kn==="keyhelp"&&Go?Go:os||"home"));function jS(){let n=kn!=="home";return n&&(I("#msg").blur(),Gt("home")),n}Bd.forEach(n=>n.addEventListener("click",()=>{let e=n.dataset.t;if(e==="talk"){if(Bo){Bo=!1;return}return Wg()}Gt(kn===e?"home":e)}));I("#openvoice").addEventListener("click",()=>Gt("voice"));I("#who").addEventListener("click",()=>Gt(kn==="bond"?"home":"bond"));function Gd(){let n=ve.rel,e=ve.progress,t=ve.level,i=wt(we),s=i.grad||["rgba(255,255,255,.45)","#ffffff","#dfe6ff"],r=I("#sh-bond").style;r.setProperty("--acc",s[1]),r.setProperty("--g1",s[0]),r.setProperty("--g2",s[1]),r.setProperty("--g3",s[2]),I("#bname").textContent="You & "+St.name,I("#btitle").textContent=(i.titles||OS)[ve.stage-1];let o=Wd(i);I("#bface").innerHTML=o?`<img src="${o}" alt="">`:Re(St.name[0]||"?"),I("#blv").textContent=t;let a=t>=ss.length?1:Ng(e.frac);Ug(I("#barc"),I("#btip"),60,54,0,a,1700,220),I("#bfeel").textContent=FS(n,St.name)+(n.nickname?` She calls you "${n.nickname}".`:"");let l=kl.find(([u])=>u>t);I("#bnext").innerHTML=t>=ss.length?"Max level reached":`${e.need-e.cur} XP to Lv ${t+1} \xB7 <b>a surprise</b>`;let c=u=>u>=85?"Unshakable":u>=70?"Strong":u>=50?"Solid":u>=30?"Growing":"Fragile",h=Math.round((se.energy??1)*100);I("#bstats").innerHTML=[["Trust",n.trust,c(n.trust)],["Affection",n.affection,c(n.affection)],["Fun",n.fun,n.fun>=70?"Hilarious":n.fun>=45?"Good vibes":"Quiet"],["Energy",h,h>=70?"Full of life":h>=35?"Okay":"Worn out"]].map(([u,d,f])=>`<div class="stat"><div class="row2"><b>${u}</b><span>${d}</span></div><div class="bar"><i style="width:0" data-w="${d}"></i></div><em>${f}</em></div>`).join(""),requestAnimationFrame(()=>Nn("#bstats .bar i").forEach(u=>u.style.width=u.dataset.w+"%")),I("#bfacts").innerHTML=`<div><b>${n.streak}</b><span>day streak</span></div><div><b>${n.msgs}</b><span>messages</span></div><div><b>${ve.mem.length}</b><span>memories</span></div>`,I("#bunl").innerHTML=kl.filter(([u])=>u<=t).map(([u,d])=>`<li><em>LEVEL ${u}</em>${Re(d)}</li>`).join("")+(t<ss.length?`<li class="next lock"><em>LEVEL ${t+1}</em></li>`:""),I("#bmem").innerHTML=ve.mem.length?ve.mem.map((u,d)=>`<li><span>${Re(u.text)}</span><button type="button" data-i="${d}" aria-label="Forget">\u2715</button></li>`).join(""):`<li><span style="color:var(--dim)">Nothing yet. Tell ${Re(St.name)} about yourself.</span></li>`,$S(),ZS(),I("#bsub").textContent=`Together since ${new Date(n.first).toLocaleDateString()}. Stored only on this phone. Tap \u2715 to make her forget something.`}function $S(){let n=Lr(),e=n.s,t=n.open(Oo());I("#bpaths").innerHTML=t.map(r=>{let o=is[r],a=e.tier[r],l=So[a-1]??0,c=So[a],h=n.ready(r),u=a>=5?1:Math.max(0,Math.min(1,(e.pts[r]-l)/(c-l))),d=a>=5?"<em>As close as it gets.</em>":h?'<em class="ready">\u2726 Something is in the air\u2026</em>':"";return`<div class="path"><div class="row2"><b>${o.name}</b><span>${o.tiers[a-1]}</span></div><div class="bar"><i style="width:0" data-w="${Math.round(u*100)}"></i></div><div class="pips">${o.tiers.map((f,g)=>`<i class="${g<a?"on":""}"></i>`).join("")}</div>${d}</div>`}).join(""),requestAnimationFrame(()=>Nn("#bpaths .bar i").forEach(r=>r.style.width=r.dataset.w+"%"));let i=e.moments.filter(r=>t.includes(r.path)).slice().reverse();I("#bmoments").innerHTML=i.length?i.map(r=>{let o=Le.get(`mo_${we}_${r.id}`,null)||Le.get(`selfie_${we}_${r.id}`,null);return`<figure class="mo">${o?`<img src="${o}" alt="">`:'<div class="mo-ph"></div>'}<figcaption><b>${Re(r.name)}</b>${r.quote?`<q>${Re(r.quote)}</q>`:""}<span>${is[r.path].name} \xB7 ${new Date(r.t).toLocaleDateString(void 0,{month:"short",day:"numeric"})}</span></figcaption></figure>`}).join(""):'<p class="note">The big moments between you two will be kept here, with a picture and what she said. The first one is still ahead.</p>';let s=n.quest(ve.stage,Oo());I("#bquestg").hidden=!s,s&&(I("#bquest").innerHTML=(s.done?"\u2713 ":"")+Re(s.text)+(s.done?' <span style="color:var(--dim)">(done)</span>':""))}function ZS(){let n=Lt.s.world,e=Lt.s.day,t=["morning","afternoon","evening","night"],i=e&&e[(r=>r<5?"night":r<12?"morning":r<17?"afternoon":r<22?"evening":"night")(new Date().getHours())];I("#blifeg").hidden=!n,n&&(I("#blife").innerHTML=(e?`<p>Today she feels <b>${Re(e.mood)}</b>.${i?` Right now: ${Re(i)}.`:""}</p>`:"")+n.threads.map(r=>`<p><b>${Re(r.title)}</b> <span class="dim">\xB7 ${Re(r.state)}</span></p>`).join("")+`<p class="dim">${n.cast.map(r=>Re(r.name)).join(", ")}${n.secrets?.some(r=>r.told)?` \xB7 She told you ${n.secrets.filter(r=>r.told).length} of her secrets`:""}</p>`);let s=[...Lt.s.jokes.map(r=>["\u{1F602}",r.text]),...Lt.s.picked.map(r=>["\u{1F3A7}","You got her into: "+r.text])];I("#bjokeg").hidden=!s.length,I("#bjokes").innerHTML=s.map(([,r])=>`<li><span>${Re(r)}</span></li>`).join("")}I("#bmem").addEventListener("click",n=>{let e=n.target.closest("[data-i]");e&&(ve.forget(+e.dataset.i),Gd())});var Id=0;I("#resetbrain").addEventListener("click",()=>{if(Date.now()-Id>4e3){Id=Date.now(),I("#resetbrain").textContent="Tap again to erase everything",setTimeout(()=>I("#resetbrain").textContent="Reset her memory & relationship",4e3);return}ve.resetAll(),Lt.reset(),Dt=[],Fo=!1,Id=0,Xo(),Gd(),I("#resetbrain").textContent="Reset her memory & relationship",lt("Fresh start. She doesn't remember you anymore.")});var KS={family:"Safe for work: polite, no swearing, nothing rude.",normal:"Relaxed: a curse word here and there, light teasing.",adult:"No limits: swearing, dirty talk and explicit chat. Only with characters marked as adults."},Cg=0,Gl=()=>({provider:I("#provider").value||ze.provider,base:I("#base").value.trim()||(Rr[I("#provider").value]||{}).base||""});function Jl(){let n=Ci(Gl()),e=Ce.mode||"normal";Nn("#modes button").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.m===e),i.classList.toggle("off",i.dataset.m==="adult"&&!n)});let t=KS[e];e==="adult"&&!n?t=`${vd(Gl())}'s rules don't allow 18+ chat, so she stays at Normal. Switch Brain to OpenRouter or Grok to unlock it.`:e==="adult"&&!wt(we).adult&&(t+=` ${St.name} isn't marked as an adult, so she'll keep it to jokes and swearing.`),I("#modenote").textContent=t}I("#modes").addEventListener("click",n=>{let e=n.target.closest("[data-m]");if(e){if(e.dataset.m==="adult"&&!Ci(Gl())){I("#modenote").textContent=`18+ isn't available with ${vd(Gl())}: its rules don't allow explicit chat. Choose OpenRouter (free models) or Grok (OpenAI-compatible, server https://api.x.ai/v1) under Brain, then tap 18+.`;return}if(e.dataset.m==="adult"&&Ce.mode!=="adult"&&Date.now()-Cg>5e3){Cg=Date.now(),I("#modenote").textContent='18+ mode is for adults only. Tap "18+" again to confirm you are 18 or older.';return}Ce.mode=e.dataset.m,Le.set("prefs5",Ce),Jl()}});var JS={auto:"Adjusts itself to keep things smooth on your phone.",low:"Smoothest, saves battery. Still looks good.",medium:"Soft shadows, sharp. Runs well on most phones.",ultra:"Everything maxed: full sharpness, big soft shadows, extra-smooth hair. For newer phones."};function Yg(){Nn("#vis button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.q===(Ce.quality||"auto"))),I("#visnote").textContent=JS[Ce.quality||"auto"]}I("#vis").addEventListener("click",n=>{let e=n.target.closest("[data-q]");e&&(Ce.quality=e.dataset.q,Le.set("prefs5",Ce),se.setQuality(Ce.quality),Yg())});se.setQuality(Ce.quality||"auto");I("#locchk").addEventListener("change",async n=>{if(Ce.locate=n.target.checked,Le.set("prefs5",Ce),!Ce.locate){Us=null;try{localStorage.removeItem("cmp_place")}catch{}return}lt("Finding your city\u2026");let e=await Dg(!0);e?.city?lt(`Got it: ${e.city}${e.weather?", "+e.weather:""}.`):(Ce.locate=!1,Le.set("prefs5",Ce),n.target.checked=!1,lt("Location is blocked. Allow it for this app in your phone settings, then try again.",6500))});I("#capt").addEventListener("change",n=>{Ce.captions=n.target.checked,Le.set("prefs5",Ce),Ce.captions||hn("")});var Kn=(n,e)=>new Promise((t,i)=>{try{let s=indexedDB.open("companion",1);s.onupgradeneeded=()=>s.result.createObjectStore("models"),s.onsuccess=()=>{let r=s.result.transaction("models",n),o=r.objectStore("models"),a=e(o);r.oncomplete=()=>t(a&&a.result),r.onerror=()=>i(r.error)},s.onerror=()=>i(s.error)}catch(s){i(s)}}),Wl=(n,e,t)=>Kn("readwrite",i=>i.put({name:e,blob:t},"m:"+n)).catch(()=>{}),qg=n=>Kn("readonly",e=>e.get("m:"+n)).catch(()=>null),as={};async function QS(){let n=await Kn("readonly",e=>e.get("last")).catch(()=>null);if(n?.blob){let e=wn.find(t=>t.match&&t.match.test(n.name));if(e)await Wl(e.id,n.name,n.blob),we=e.id;else{let t="u"+Date.now();Pi.push({id:t,name:n.name}),Le.set("imports",Pi),await Wl(t,n.name,n.blob),we=t}await Kn("readwrite",t=>t.delete("last")).catch(()=>{})}for(let e of $n())e.model==="private"&&(as[e.id]=!!await qg(e.id))}var Ho="thumb2_",Wd=n=>Le.get(Ho+n.id,null)||n.thumb||null;function kr(){Zg(),queueMicrotask(tT);let n=wt(we);I("#adultrow").hidden=we==="shibu",I("#adultchk").checked=!!n.adult,Xd();let e=$n().filter(t=>t.model==="private"&&!t.imported&&!as[t.id]&&t.id!==we);I("#cards").innerHTML=$n().filter(t=>!e.includes(t)).map(t=>{let i=Wd(t),s=t.model==="private"&&!as[t.id];return`<button class="card" data-id="${Re(t.id)}" aria-current="${t.id===we}" >${i?`<img src="${i}" alt="">`:`<div class="ph">${Re(t.name[0])}</div>`}<div class="cap"><b>${Re(wt(t.id).name)}</b><span>${s?"Tap to add her model":Re(wt(t.id).tagline||"")}</span></div></button>`}).join("")+'<button class="card add" id="newchar" type="button"><div><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b style="color:#fff">New character</b><br><span class="note">Model, personality, voice</span></div></button>'}async function eT(n){if(n.model==="builtin")return"default";let e=await qg(n.id);return e?.blob?URL.createObjectURL(e.blob):null}var Pd=!1;async function Nr(n,{quiet:e=!1}={}){let t=$n().find(r=>r.id===n);if(!t)return!1;let i=await eT(t);if(!i)return Ql(t),!1;if(Pd)return!1;Pd=!0,le.stop(),rs++,e||lt(`Loading ${wt(n).name}\u2026`,6e4);let s=await Fg(i,e?null:wt(n).name);return Pd=!1,!s||!$n().some(r=>r.id===n)?!1:(jg(n),!0)}function jg(n){if(!$n().find(i=>i.id===n))return;we=n,Le.set("current",n),$l(),jd(n),se.recipes=Le.get("faces_"+n,null),ve=new Ds(n),Lt=new ks(n),Dt=ve.history(),Fo=!1,ai=null;let t=Le.get("charvoice",{})[n];t?le.cfg.elevenVoice=t:le.cfg.elevenVoice=Le.get("voice",{}).elevenVoice||le.cfg.elevenVoice,I("#cname").textContent=St.name,Xo(),kr(),Le.get(Ho+n,null)||setTimeout(()=>{if(we!==n)return;let i=se.snapshot();i&&(Le.set(Ho+n,i),kr())},1600)}var $g=null,Vo=Object.assign(document.createElement("input"),{type:"file",accept:".vrm,.glb",hidden:!0});document.body.appendChild(Vo);function Ql(n){$g=n.id,lt(`Pick ${n.name}'s .vrm file. It stays on this phone.`),Vo.value="",Vo.click()}Vo.addEventListener("change",async()=>{let n=Vo.files[0],e=$g;!n||!e||(await Wl(e,n.name,n),as[e]=!0,await Nr(e)?ec():(as[e]=!1,kr()))});I("#cards").addEventListener("click",async n=>{if(n.target.closest("#newchar"))return aT();let e=n.target.closest(".card[data-id]");if(!e||e.dataset.id===we)return;let t=$n().find(i=>i.id===e.dataset.id);if(t&&t.model==="private"&&!as[t.id])return Ql(t);await Nr(e.dataset.id)&&(Gt("home"),ec())});function tT(){let n=new Set(Pi.map(i=>(wt(i.id).name||i.name||"").trim().toLowerCase())),e=[],t=I("#offerrow");t||(t=Object.assign(document.createElement("div"),{id:"offerrow",className:"hiddenrow"}),I("#cards").after(t)),t.innerHTML=e.map(i=>`<button type="button" data-offer="${Re(i.id)}">+ Add ${Re(i.name)}</button>`).join("")}I("#replmodel").addEventListener("click",()=>{let n=$n().find(e=>e.id===we);n&&Ql(n)});document.addEventListener("click",n=>{let e=n.target.closest("[data-offer]");if(!e)return;let t=$n().find(i=>i.id===e.dataset.offer);t&&Ql(t)});function Zg(){let n=wt(we),e=we==="shibu",t=Wd(n);I("#replmodel").hidden=e,I("#replmodel").nextElementSibling.hidden=e,I("#delface").innerHTML=t?`<img src="${t}" alt="">`:Re(n.name[0]||"?"),I("#deltitle").textContent=e?`Start over with ${n.name}`:`Delete ${n.name}`,I("#delsub").textContent=e?`${n.name} is built in, so she stays. This erases everything you two have.`:"Gone from this phone for good. This can't be undone.";let i=[e?null:"Model","Memories of you","Bond & level","Chats","Life story",e?null:"Profile","Voice","Music",e?null:"Picture"].filter(Boolean);I("#dellist").innerHTML=i.map(r=>`<li>${r}</li>`).join(""),I("#dellb").textContent=e?"Hold to start over":`Hold to delete ${n.name}`;let s=ql().map(r=>wn.find(o=>o.id===r)).filter(Boolean);I("#hiddenrow").innerHTML=s.map(r=>`<button type="button" data-back="${Re(r.id)}">Bring back ${Re(r.name)}</button>`).join("")}I("#hiddenrow").addEventListener("click",n=>{let e=n.target.closest("[data-back]");e&&(Le.set("hiddenChars",ql().filter(t=>t!==e.dataset.back)),kr(),lt(`${wn.find(t=>t.id===e.dataset.back).name} is back in your cast.`))});async function nT(n){let e=n==="shibu",t=e?"cmp_":`cmp_${n}_`;!e&&we===n&&(await Nr("shibu",{quiet:!0})||(we="shibu",Le.set("current","shibu"),ve=new Ds("shibu"),Lt=new ks("shibu"),Dt=ve.history()));for(let r of["mem","rel","hist","life"])localStorage.removeItem(t+r);for(let r of["charprof_"+n,Ho+n])localStorage.removeItem("cmp_"+r);e&&localStorage.removeItem("cmp_profile");let i=Le.get("charvoice",{});if(delete i[n],Le.set("charvoice",i),await Kn("readwrite",r=>{r.delete("mu:"+n),e||r.delete("m:"+n)}).catch(()=>{}),Nt.id===n&&qd(),e){we==="shibu"&&(ve=new Ds("shibu"),Lt=new ks("shibu"),Dt=[],$l(),I("#cname").textContent=St.name,Xo(),jd("shibu"));return}as[n]=!1;let s=Pi.findIndex(r=>r.id===n);s>=0?(Pi.splice(s,1),Le.set("imports",Pi)):Le.set("hiddenChars",[...new Set([...ql(),n])])}{let n=I("#delbtn"),e=1600,t=0,i=0,s=!1,r=a=>n.style.setProperty("--p",a.toFixed(3)),o=()=>{cancelAnimationFrame(i),n.classList.remove("holding","hot"),r(0),s||Zg()};n.addEventListener("contextmenu",a=>a.preventDefault()),n.addEventListener("pointerdown",a=>{if(s)return;try{n.setPointerCapture(a.pointerId)}catch{}t=performance.now(),n.classList.add("holding");try{navigator.vibrate&&navigator.vibrate(8)}catch{}I("#dellb").textContent="Keep holding\u2026";let l=c=>{let h=Math.min(1,(c-t)/e);if(r(1-Math.pow(1-h,1.6)),n.classList.toggle("hot",h>.45),h<1){i=requestAnimationFrame(l);return}s=!0,n.classList.add("done");try{navigator.vibrate&&navigator.vibrate([20,40,30])}catch{}let u=we,d=wt(u).name,f=I(`.card[data-id="${CSS.escape(u)}"]`);I("#dellb").textContent=u==="shibu"?"Starting over\u2026":`Deleting ${d}\u2026`,f&&u!=="shibu"&&f.classList.add("leaving"),setTimeout(async()=>{await nT(u),s=!1,n.classList.remove("holding","hot","done"),r(0),kr(),lt(u==="shibu"?`Fresh start. ${d} doesn't remember you anymore.`:`${d} was deleted. Everything is erased.`,5e3)},u==="shibu"?350:650)};i=requestAnimationFrame(l)}),["pointerup","pointercancel","lostpointercapture"].forEach(a=>n.addEventListener(a,()=>{s||o()}))}I("#adultchk").addEventListener("change",n=>{let e=jl(we);e.adult=n.target.checked,Le.set("charprof_"+we,e),Xd()});var iT=(n,e)=>`<div class="chips" data-k="${e}">${Object.keys(Cr).map(t=>`<button type="button" class="chip" data-c="${Re(t)}" aria-pressed="${n.includes(t)}">${Re(t)}</button>`).join("")}</div>`;function Xd(){let n=wt(we);I("#spicerow").hidden=we==="shibu"||!n.adult,I("#spice").innerHTML=Object.keys(Cr).map(e=>`<button type="button" class="chip" data-c="${Re(e)}" aria-pressed="${(n.spice||[]).includes(e)}">${Re(e)}</button>`).join("")}I("#spice").addEventListener("click",n=>{let e=n.target.closest(".chip");if(!e)return;let t=jl(we),i=[...t.spice||wt(we).spice||[]],s=e.dataset.c,r=i.indexOf(s);if(r>=0)i.splice(r,1);else if(i.length<4)i.push(s);else return lt("Up to 4. Tap one to remove it.");t.spice=i,Le.set("charprof_"+we,t),Xd()});var Ig=n=>new Promise(e=>setTimeout(e,n));async function Kg(n=20*60*1e3){let e=Lt.noteOpen();if(ze.provider==="demo")return!1;await Promise.race([Dg(),Ig(4e3)]);let t=Lt.ensureDay(ze,St,Ol(Us)).catch(()=>null);if(!ve.rel.msgs||e<n||pn||(await Promise.race([t,Ig(8e3)]),pn))return!1;try{let i=await Cl(ze,St,{...Kl(),bond:Zl(),mode:Ce.mode==="adult"&&!Ci(ze)?"normal":Ce.mode||"normal",adultChar:!!wt(we).adult},Lt.openerPrompt(e,ve.stage,ve.rel,Us));if(!i||pn)return!1;let s=Ao(i).text.replace(/\[told\]/gi,"");return Dt.push({role:"assistant",content:s}),ve.saveHistory(Dt),le.unlock(),un(s),!0}catch{return!1}}document.addEventListener("visibilitychange",()=>{if(document.hidden){Lt.s.undigested&&ze.provider!=="demo"&&Lt.digest(ze,Dt,ve.mem.map(n=>n.text)).then(n=>ve.remember(n)).catch(()=>{});return}I("#loading").classList.contains("done")&&!pn&&Kg(30*60*1e3)});var Pt={q:0,stage:0,at:[],lastMoment:0},Bl=(n,e)=>n+Math.random()*(e-n);function Yd(){Pt.q=0,Pt.stage=0,Pt.at=[Bl(16,26),Bl(38,55),Bl(100,150),Bl(220,300)]}Yd();["pointerdown","keydown"].forEach(n=>document.addEventListener(n,Yd,{passive:!0,capture:!0}));var Jg=()=>ve.stage>=5?"close":ve.stage>=3?"friend":"stranger",Do=()=>I("#loading").classList.contains("done")&&!document.hidden&&kn==="home"&&!pn&&!qt&&!dt.on;setInterval(()=>{if(!Do())return Yd();if(se.talkTarget){Pt.q=Math.min(Pt.q,Pt.at[Pt.stage-1]||0);return}if(se.performing)return;let n=++Pt.q,e=Pt.stage;if(e>=Pt.at.length||n<Pt.at[e])return;Pt.stage++;let t=wt(we),i=t.stare||wn[0].stare,s=Jg(),r=new Date().getHours();if(e===0){let o=s==="stranger"?"surprised":s==="close"?"shy":"happy";se.activity(),se.setEmotion(o,.4),Zn(o),setTimeout(()=>{!pn&&!se.talkTarget&&(se.setEmotion("neutral"),Zn("neutral"))},2600)}else e===1?(se.activity(),Ur(i[s])):e===2?(se.activity(),oT()):Ur((r>=23||r<5)&&i.sleepy||i.settle)},1e3);var Qg={idle_yawn:.12,idle_bored_nails:.1,idle_swat_fly:.25,idle_dozing_off:.2,pushup:.3};function sT(n){let e=new Date().getHours(),t=e>=22||e<6,i=/tired|sleep|exhaust|drain/i.test(Lt.s.day?.mood||"")||(se.energy??1)<.4,s=Qg[n]||0;(n==="idle_yawn"||n==="idle_dozing_off")&&(s*=t||i?3:1),n==="idle_bored_nails"&&Pt.q<70&&(s=0);let r=Le.get("momlog",{}),o=new Date().toDateString();return r.day===o&&(r.n>=3||(r.clips||[]).includes(n))&&(s=0),s}var rT={idle_yawn:"You just yawned",idle_bored_nails:"You were just looking at your nails, bored",idle_swat_fly:"You just swatted away an annoying fly",idle_dozing_off:"You just nodded off for a second and woke up",pushup:"You just did a few push-ups to show off"};se.onMoment=(n,e)=>{if(!Qg[n]||!Do()||Pt.q<12||Pt.stage>=4||Date.now()-Pt.lastMoment<15*6e4||Math.random()>sT(n))return;Pt.lastMoment=Date.now();{let i=Le.get("momlog",{}),s=new Date().toDateString(),r=i.day===s?i:{day:s,n:0,clips:[]};r.n++,r.clips.push(n),Le.set("momlog",r)}let t=Math.max(1200,(n==="idle_yawn"?.75:n==="pushup"?1:.55)*e*1e3);setTimeout(async()=>{if(!Do()||se.talkTarget)return;Pt.stage=Math.max(Pt.stage,2),Pt.q=Math.max(Pt.q,Pt.at[1]||0);let i=(wt(we).moments||wn[0].moments)[n];if(ze.provider==="demo"||Math.random()<.4)return Ur(i);let s=`${rT[n]} (your body really did this, the user saw it). Only if it feels natural, use it to say something, the way a real person would: a small honest remark about yourself (didn't sleep well, long day, that fly), and maybe a question for them. Vary it: do NOT ask them to entertain you or say "tell me something", and don't announce that you're bored. One or two short spoken sentences. Emotion tags as usual.`;try{let r=await Cl(ze,St,{...Kl(),bond:Zl(),mode:Ce.mode==="adult"&&!Ci(ze)?"normal":Ce.mode||"normal",adultChar:!!wt(we).adult},s,"(sits there quietly)");if(!r||!Do())return;let o=Ao(r).text.replace(/\[told\]/gi,"");Dt.push({role:"assistant",content:o}),ve.saveHistory(Dt),un(o)}catch{Ur(i)}},t)};function Ur(n){if(!n?.length)return;let e=n[Math.floor(Math.random()*n.length)];Dt.push({role:"assistant",content:e}),ve.saveHistory(Dt),un(e)}async function oT(){let n=wt(we).stare||wn[0].stare;if(ze.provider==="demo")return Ur(["[relaxed] Okay, I'll start. [happy] What was the best part of your day so far?","[happy] Tell me something random about you. [relaxed] Anything.","[relaxed] So... [happy] what are you up to today?"]);let e=Lt.pickOpeners(NaN,ve.rel,Us)[0],t=`They are right here with you but have been quiet for a couple of minutes, just looking at you. Break the silence naturally, like a friend sitting with them would (don't comment on the staring again). ${e?"Bring up: "+e.text:"Ask them something real and specific about their life or day."} One or two short spoken sentences. Emotion tags as usual.`;try{let i=await Cl(ze,St,{...Kl(),bond:Zl(),mode:Ce.mode==="adult"&&!Ci(ze)?"normal":Ce.mode||"normal",adultChar:!!wt(we).adult},t,"(sits there quietly, looking at you)");if(!i||!Do())return;let s=Ao(i).text.replace(/\[told\]/gi,"");Dt.push({role:"assistant",content:s}),ve.saveHistory(Dt),un(s)}catch{Ur(n[Jg()])}}function ec(){let n=wt(we);if(!ve.rel.msgs){le.unlock(),un((n.hello||[])[0]||`[happy] Hi, I'm ${n.name}.`);return}se.setEmotion("happy",.8),Zn("happy"),hn(`Hey${ve.rel.nickname?" "+Re(ve.rel.nickname):""}, you're back!`),setTimeout(()=>{hn(""),se.setEmotion("neutral"),Zn("neutral")},3500)}var Xl={Playful:"playful and fun",Sweet:"sweet and kind",Sarcastic:"sarcastic",Confident:"confident",Shy:"a bit shy","Hot-headed":"hot-headed and quick to anger",Chill:"laid-back and chill",Nerdy:"nerdy and curious",Bubbly:"bubbly and energetic",Mysterious:"mysterious",Blunt:"blunt and honest",Caring:"caring and protective",Dramatic:"dramatic",Wise:"wise and calm",Chaotic:"chaotic and impulsive",Loyal:"fiercely loyal",Competitive:"competitive",Stubborn:"stubborn"},Yl={"Short & punchy":"short, punchy sentences",Chatty:"chatty, long-winded",Slang:"lots of casual slang",Formal:"formal and polite",Poetic:"poetic and dreamy","Dry humor":"dry, deadpan humor",Teasing:"teases a lot",Soft:"soft and gentle",Swears:"swears casually (when the content mode allows)","Pop-culture":"drops pop-culture references"},Ld=["Model","Name","Personality","Way of talking","Story","Voice","Done"],Z=null;function aT(){Z={step:0,id:"u"+Date.now(),prev:we,model:null,name:"",tagline:"",traits:[],extra:"",talks:[],spice:[],style:"",backstory:"",hello:"",voice:le.cfg.elevenVoice,adult:!1,saved:!1},Gt("create"),li()}async function lT(){if(!Z||Z.saved)return;let n=Z;Z=null,n.model&&(await Kn("readwrite",e=>e.delete("m:"+n.id)).catch(()=>{}),Nr(n.prev,{quiet:!0}))}var Pg=(n,e,t)=>`<div class="chips" data-k="${t}">${Object.keys(n).map(i=>`<button type="button" class="chip" data-c="${Re(i)}" aria-pressed="${e.includes(i)}">${Re(i)}</button>`).join("")}</div>`;function li(){let n=Z.step,e=I("#crbody");if(I("#crt").textContent=n===6?Z.name||"New character":Ld[n],I("#crs").textContent=`Step ${n+1} of ${Ld.length}`,I("#crdots").innerHTML=Ld.map((t,i)=>`<i class="${i<=n?"on":""}"></i>`).join(""),I("#crback").textContent=n?"Back":"Cancel",I("#crnext").textContent=n===6?"Create "+(Z.name||"character"):"Next",I("#crnext").disabled=n===0&&!Z.model,n===0&&(e.innerHTML=`<label class="pick"><input type="file" id="crfile" accept=".vrm,.glb"><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b>${Z.model?"Change model":"Choose a .vrm model"}</b><span class="note">${Z.model?"\u2713 "+Re(Z.model)+" is on stage":"VRoid, VRM or converted game models. Stays on this phone."}</span></label>
    <p class="note">The background is removed automatically for the character card.</p>`),n===1&&(e.innerHTML=`<div class="grp"><label>Name<input id="crname" maxlength="24" value="${Re(Z.name)}" placeholder="What should we call them?"></label><label>One-line vibe<input id="crtag" maxlength="40" value="${Re(Z.tagline)}" placeholder="e.g. Space pirate with a soft heart"></label></div>`+cT()+'<button type="button" class="skiplink" id="crskip">Skip to the end</button>'),n===2&&(e.innerHTML=`<div class="grp"><h3>Pick up to 5</h3>${Pg(Xl,Z.traits,"traits")}</div><div class="grp"><label>Anything else about them<textarea id="crextra" placeholder="Loves cats, hates mornings, secretly a genius\u2026">${Re(Z.extra)}</textarea></label>
    <label class="btn ghost" style="display:grid;place-items:center;color:#fff">Import traits (.json or .txt)<input type="file" id="crimport" accept=".json,.txt,application/json,text/plain" hidden></label><p class="note">Character cards from other apps work too.</p></div>`),n===3&&(e.innerHTML=`<div class="grp"><h3>How they talk</h3>${Pg(Yl,Z.talks,"talks")}</div><div class="grp"><label>Catchphrases or speech habits<textarea id="crstyle" placeholder="Calls you 'captain', ends sentences with 'yeah?'">${Re(Z.style)}</textarea></label></div>`),n===4&&(e.innerHTML=`<div class="grp"><label>Backstory (optional)<textarea id="crback2" style="min-height:120px" placeholder="Where they come from, people in their life, what they love and hate">${Re(Z.backstory)}</textarea></label><label>First thing they say<input id="crhello" value="${Re(Z.hello)}" placeholder="Hey, I'm ${Re(Z.name||"\u2026")}. Talk to me."></label></div>`),n===5&&(e.innerHTML=`<div class="grp"><h3>${le.cfg.engine==="eleven"?"Tap to hear it":"Voices use ElevenLabs. Set it up in Settings \u203A Voice to hear them."}</h3><div class="vlist" id="crvoices">${Wo.map(([t,i,s])=>`<button type="button" class="vopt" data-v="${t}" aria-pressed="${t===Z.voice}"><span><b>${i}</b><span>${s}</span></span></button>`).join("")}</div><label>Or paste any voice ID (incl. cloned)<input id="crvid" value="${Re(Wo.some(t=>t[0]===Z.voice)?"":Z.voice||"")}"></label></div>`),n===6){let t=se.snapshot();t&&(Z.thumb=t),e.innerHTML=`<div class="grp"><div class="crport"><img src="${Z.thumb||""}" alt=""><div><b>${Re(Z.name)}</b><span>${Re(Z.tagline||"Your character")}</span></div></div>
      <p class="note">${Re(ey())}</p></div>
      <label class="grp" style="display:flex;align-items:center;justify-content:space-between;color:var(--ink)">This character is an adult (18+)<input type="checkbox" id="cradult" ${Z.adult?"checked":""} style="width:22px;min-height:22px"></label>
      <div class="grp" id="crspice" ${Z.adult?"":"hidden"}><h3>Intimacy (18+) \xB7 pick up to 4</h3>${iT(Z.spice,"spice")}<p class="note">Used only in 18+ mode. She opens up as your bond grows, never all at once.</p></div>`}}var Hl='<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';function cT(){let n=ze.provider==="demo",e=Re(Z.name||"them");return Z.auto==="busy"?`<div class="grp autofill busy"><div class="afhead">${Hl}<div><b>Looking up ${e}\u2026</b><span>Personality, way of talking, story, first words, voice.</span></div></div><div class="afbar"><i></i></div></div>`:Z.auto&&Z.auto.done?`<div class="grp autofill done"><div class="afhead">${Hl}<div><b>${Z.auto.source?"Filled in from "+Re(Z.auto.source):n?"Starter personality filled in":"Filled in with an original personality"}</b><span>${Re(Z.traits.join(" \xB7 ")||"")}</span></div></div>
    <p class="note">${Re((Z.extra||"").slice(0,220))}${(Z.extra||"").length>220?"\u2026":""}</p>
    <div class="row"><button type="button" class="btn ghost" id="crreview">Review each step</button><button type="button" class="btn" id="crfinish">Finish now</button></div>
    ${n?'<p class="note">Add an AI key in Settings to fill in known characters automatically.</p>':""}</div>`:`<div class="grp autofill"><div class="afhead">${Hl}<div><b>Autofill <span id="afname" style="display:inline;font-size:inherit;color:inherit;margin:0">${e}</span></b><span>${n?"Fills in a friendly starter personality you can change.":"Known character? Their personality, way of talking, story, first words and voice get filled in from who they are."}</span></div></div>
    <button type="button" class="btn" id="crauto">${Hl} Autofill</button></div>`}async function hT(){try{let n=se.snapshot(330,440);if(!n)return null;let e=new Image;e.src=n,await e.decode();let t=document.createElement("canvas");t.width=330,t.height=440;let i=t.getContext("2d");return i.fillStyle="#8a8a8a",i.fillRect(0,0,t.width,t.height),i.drawImage(e,0,0),t.toDataURL("image/jpeg",.85)}catch{return null}}async function uT(){if(zo(),!Z.name)return lt("Type a name first.");let n=Z;Z.auto="busy",li();let e=t=>{t.tagline&&!n.tagline&&(n.tagline=String(t.tagline).slice(0,40)),n.traits=(t.traits||[]).filter(i=>Xl[i]).slice(0,5),n.talks=(t.talks||[]).filter(i=>Yl[i]).slice(0,3),n.extra=String(t.personality||"").slice(0,1500),n.style=String(t.style||"").slice(0,600),n.backstory=String(t.backstory||"").slice(0,2e3),n.hello=String(t.hello||"").replace(/\[[^\]]*\]/g,"").trim().slice(0,200),n.adult=t.adult===!0,Wo.some(i=>i[0]===t.voice)&&(n.voice=t.voice),n.auto={done:!0,source:t.known&&t.source?String(t.source).slice(0,60):""}};if(ze.provider==="demo")await new Promise(t=>setTimeout(t,700)),e({traits:["Sweet","Playful","Caring"],talks:["Soft","Teasing"],personality:`${n.name} is warm and curious, quick to laugh and genuinely interested in people. Gentle when you're down, a little teasing when you're not.`,style:"Casual, warm, short sentences.",hello:`Hey, I'm ${n.name}. Tell me about you.`});else{let t="You help create a companion character from a name. If the name (with the hints) is a known character from games, anime, film, TV, comics or books, describe that character faithfully from what you know. If it is not a known character, invent a fitting original personality. Output ONLY JSON, no other text.",i=`Name: ${n.name}${n.tagline?`
Hint: `+n.tagline:""}${n.model?`
Model file name: `+n.model:""}
Return JSON: {"known":true,"source":"","tagline":"","traits":[],"personality":"","talks":[],"style":"","backstory":"","hello":"","adult":false,"voice":""}
- known: true only if you recognize this exact character; source: where they are from, e.g. "Stellar Blade (game)".
- tagline: max 40 characters, their vibe.
- traits: up to 5, ONLY from: ${Object.keys(Xl).join(", ")}.
- personality: 2-4 sentences: temperament, values, quirks, how they treat people they care about.
- talks: up to 3, ONLY from: ${Object.keys(Yl).join(", ")}.
- style: 1-2 sentences on how they speak (words, rhythm, catchphrases).
- backstory: 4-7 sentences about their PAST, written to them ("You grew up..."): origin, key people, defining events. History only, not what they are doing right now.
- hello: the first thing they say to someone new; one short spoken line, curious about the person, no lore dump.
- adult: true only if the character is clearly an adult.
- voice: the best fit, ONLY one of these ids: ${Wo.map(([o,a,l])=>o+" ("+a+": "+l+")").join("; ")}.`,s=await hT(),r=i+(s?`

A picture of their 3D model is attached. Use how they look (face, hair, outfit, style) to identify exactly which character this is; if several characters share the name, pick the one that matches the picture.`:"");try{let o;try{o=await Ii(ze,t,[{role:"user",content:s?{text:r,image:s}:i}],1200)}catch(l){if(!s)throw l;o=await Ii(ze,t,[{role:"user",content:i}],1200)}let a=JSON.parse(o.slice(o.indexOf("{"),o.lastIndexOf("}")+1));e(a)}catch(o){return n.auto=null,Z===n&&li(),lt("Autofill failed ("+(o instanceof TypeError?"no connection":o.message||"bad answer")+"). Try again or fill it in yourself.",6e3)}}Z===n&&Z.step===1&&li()}var ey=()=>[Z.traits.map(n=>Xl[n]).join(", "),Z.extra].filter(Boolean).join(". ")||"Warm, curious and expressive.",dT=()=>[Z.talks.map(n=>Yl[n]).join(", "),Z.style].filter(Boolean).join(". ")||"Natural, friendly, short sentences.";function zo(){let n=e=>I(e)?.value?.trim();Z.step===1&&I("#crname")&&(Z.name=n("#crname")||"",Z.tagline=n("#crtag")||""),Z.step===2&&(Z.extra=n("#crextra")||""),Z.step===3&&(Z.style=n("#crstyle")||""),Z.step===4&&(Z.backstory=n("#crback2")||"",Z.hello=n("#crhello")||""),Z.step===5&&n("#crvid")&&(Z.voice=n("#crvid")),Z.step===6&&(Z.adult=!!I("#cradult")?.checked)}I("#crbody").addEventListener("click",n=>{if(n.target.closest("#crauto"))return uT();if(n.target.closest("#crreview"))return zo(),Z.step=2,li();if(n.target.closest("#crfinish")||n.target.closest("#crskip"))return zo(),Z.name?(Z.step=6,li()):lt("Give them a name first.");let e=n.target.closest(".chip");if(e){let i=Z[e.parentElement.dataset.k],s=e.dataset.c,r=i.indexOf(s),o=e.parentElement.dataset.k==="spice"?4:5;if(r>=0)i.splice(r,1);else if(i.length<o)i.push(s);else return lt(`Up to ${o}. Tap one to remove it.`);e.setAttribute("aria-pressed",i.includes(s));return}let t=n.target.closest("[data-v]");if(t){Z.voice=t.dataset.v,Nn("#crvoices .vopt").forEach(s=>s.setAttribute("aria-pressed",s===t)),le.unlock(),le.stop();let i=le.cfg.elevenVoice;le.cfg.elevenVoice=Z.voice,un(`[happy] Hi, I'm ${Z.name||"your new character"}. How do I sound?`).finally(()=>{le.cfg.elevenVoice=i})}});I("#crbody").addEventListener("input",n=>{n.target.id==="crname"&&I("#afname")&&(I("#afname").textContent=n.target.value.trim()||"them")});I("#crbody").addEventListener("change",async n=>{if(n.target.id==="cradult"){Z.adult=n.target.checked;let e=I("#crspice");e&&(e.hidden=!Z.adult);return}if(n.target.id==="crfile"){let e=n.target.files[0];if(!e)return;let t=e.name.replace(/\.(vrm|glb)$/i,"");lt("Loading model\u2026",6e4),await Fg(URL.createObjectURL(e),t)&&(await Wl(Z.id,t,e),Z.model=t,Z.name||(Z.name=t.replace(/[_-]+/g," ").replace(/\b\w/g,i=>i.toUpperCase()).slice(0,24)),li())}if(n.target.id==="crimport"){let e=n.target.files[0];if(!e)return;let t=await e.text(),i=null;try{i=JSON.parse(t),i=i.data||i}catch{}i&&typeof i=="object"?(i.name&&!Z.name&&(Z.name=String(i.name).slice(0,24)),Z.extra=[i.personality,i.description].filter(Boolean).join(". ").slice(0,1500)||Z.extra,Z.backstory=String(i.scenario||i.backstory||Z.backstory).slice(0,2e3),i.first_mes&&(Z.hello=String(i.first_mes).replace(/\s+/g," ").slice(0,200)),(i.mes_example||i.style)&&(Z.style=String(i.style||i.mes_example).slice(0,600))):Z.extra=t.slice(0,1500),li(),lt("Traits imported. Check and tweak them.")}});I("#crback").addEventListener("click",()=>{if(Z){if(zo(),Z.step===0)return Gt("chars");Z.step--,li()}});I("#crnext").addEventListener("click",async()=>{if(!Z)return;if(zo(),Z.step===1&&!Z.name)return lt("Give them a name first.");if(Z.step<6)return Z.step++,li();let n=Z.id;if(Pi.push({id:n,name:Z.name}),Le.set("imports",Pi),Le.set("charprof_"+n,{name:Z.name,tagline:Z.tagline||"Your character",persona:ey(),style:dT(),backstory:Z.backstory,adult:Z.adult,spice:Z.adult?Z.spice:[],hello:["[happy] "+(Z.hello||`Hey, I'm ${Z.name}. Talk to me.`)]}),Z.voice){let e=Le.get("charvoice",{});e[n]=Z.voice,Le.set("charvoice",e)}Z.thumb&&Le.set(Ho+n,Z.thumb),as[n]=!0,Z.saved=!0,Z=null,jg(n),Gt("home"),lt("Created! Say hi."),ec()});var Nt={el:null,gain:null,id:null},ty=()=>Le.get("muvol",.12);function qd(){Nt.el&&(Nt.el.pause(),URL.revokeObjectURL(Nt.el.src)),Nt.el=null,Nt.gain=null,Nt.id=null,Nt.name=""}async function jd(n){if(Nt.id===n&&Nt.el)return;qd();let e=await Kn("readonly",t=>t.get("mu:"+n)).catch(()=>null);!e?.blob||we!==n||(Nt.el=Object.assign(new Audio(URL.createObjectURL(e.blob)),{loop:!0,preload:"auto"}),Nt.id=n,Nt.name=e.name||"",ny())}function ny(){let n=Nt;if(!(!n.el||!le.ctx))try{if(!n.gain){let e=le.ctx;n.gain=e.createGain(),n.gain.gain.value=0,e.createMediaElementSource(n.el).connect(n.gain).connect(e.destination)}n.el.paused&&n.el.play().catch(()=>{})}catch{}}var fT=le.unlock.bind(le);le.unlock=()=>{fT(),ny()};setInterval(()=>{if(!Nt.gain||!le.ctx)return;let n=ty()*(se.talkTarget?.4:1);Nt.gain.gain.setTargetAtTime(n,le.ctx.currentTime,.35)},150);function $d(){I("#munote").textContent=`Plays quietly while ${St.name} is on screen. Stays on this phone.`,I("#muvol").value=ty(),I("#muoff").hidden=Nt.id!==we;let n=I("#muname"),e=Nt.id===we?(Nt.name||"").replace(/\.[a-z0-9]{2,4}$/i,"").replace(/^[0-9a-f]{6,}-/i,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim():"";if(n.hidden=!e,!e)return;let t=n.querySelector(".mqi");n.classList.remove("run"),t.innerHTML=`<span>${Re(e)}</span>`,requestAnimationFrame(()=>{t.scrollWidth>n.clientWidth-4&&(t.innerHTML=`<span>${Re(e)}</span><span>${Re(e)}</span>`,n.classList.add("run"),n.style.setProperty("--mqd",Math.max(8,t.scrollWidth/2/22)+"s"))})}I("#mufile").addEventListener("change",async n=>{let e=n.target.files[0];e&&(await Kn("readwrite",t=>t.put({name:e.name,blob:e},"mu:"+we)).catch(()=>{}),Nt.id=null,await jd(we),le.unlock(),$d(),lt(`Music set for ${St.name}.`))});I("#muoff").addEventListener("click",async()=>{await Kn("readwrite",n=>n.delete("mu:"+we)).catch(()=>{}),qd(),$d()});I("#muvol").addEventListener("input",n=>Le.set("muvol",+n.target.value));var Lg={anthropic:{name:"Claude",url:"https://platform.claude.com/settings/keys",steps:["Open the Claude Console and <b>sign in</b> (or create an account).","Add a few dollars of credit under <b>Billing</b>.","Tap <b>Create key</b>, give it any name, and <b>copy</b> it. It starts with sk-ant-."],cost:"Pay as you go. Casual chatting costs cents per day."},openai:{name:"OpenAI",url:"https://platform.openai.com/api-keys",steps:["Open the OpenAI platform and <b>sign in</b>.","Add credit under <b>Billing</b>.","Tap <b>Create new secret key</b> and <b>copy</b> it. It starts with sk-."],cost:"Pay as you go. Using OpenRouter or Groq instead? Get the key on their site and set the server address."},openrouter:{name:"OpenRouter",url:"https://openrouter.ai/settings/keys",steps:["Open OpenRouter and <b>sign in</b> (or sign up).","Tap <b>Create key</b>.","<b>Copy</b> the key. It starts with sk-or-."],cost:"Models ending in :free cost nothing (rate-limited). No card needed."},gemini:{name:"Google AI Studio",url:"https://aistudio.google.com/app/apikey",steps:["Open Google AI Studio and <b>sign in</b> with Google.","Tap <b>Create API key</b>.","<b>Copy</b> the key."],cost:"Has a free tier, the easiest way to start."},eleven:{name:"ElevenLabs",url:"https://elevenlabs.io/app/settings/api-keys",steps:["Open ElevenLabs and <b>sign in</b> (or sign up).","Tap <b>Create key</b>. Allow <b>Text to Speech</b> and <b>Voices</b>.","<b>Copy</b> the key."],cost:"Free plan available. Paid plans give more speaking time."},deepgram:{name:"Deepgram",url:"https://console.deepgram.com/",steps:["Open the Deepgram Console and <b>sign in</b> (or sign up).","Go to <b>API Keys</b> and tap <b>Create a New API Key</b>.","<b>Copy</b> the key (it is only shown once)."],cost:"New accounts get free credit. After that, pay as you go."},fish:{name:"Fish Audio",url:"https://fish.audio/app/api-keys/",steps:["Open Fish Audio and <b>sign in</b> (or sign up).","Go to <b>API Keys</b> and tap <b>Create</b>.","<b>Copy</b> the key and paste it here."],cost:"Works on a new account with their free model; add credit for the full-quality model."},googlevoice:{name:"Google AI Studio",url:"https://aistudio.google.com/app/apikey",steps:["Open Google AI Studio and <b>sign in</b> with Google.","Tap <b>Create API key</b>.","<b>Copy</b> the key. The same key works for her brain and her voice."],cost:"Has a free tier with daily limits. After that, pay as you go."},openaivoice:{name:"OpenAI voice",url:"https://platform.openai.com/api-keys",steps:["Open the OpenAI platform and <b>sign in</b>.","Add credit under <b>Billing</b>.","Tap <b>Create new secret key</b> and <b>copy</b> it."],cost:"Pay as you go, a few cents per minute of speech."}},Go=null;Nn(".khelp").forEach(n=>n.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation();let t=n.dataset.k;t==="brain"&&(t=I("#provider").value==="demo"?"gemini":I("#provider").value);let i=Lg[t]||Lg.anthropic;I("#khtitle").textContent=`Get your ${i.name} key`,I("#khsteps").innerHTML=i.steps.map(s=>`<li><span>${s}</span></li>`).join(""),I("#khcost").textContent=i.cost,I("#khgo").href=i.url,I("#khgo").textContent=`Open ${i.name} \u2197`,Go=kn==="voice"?"voice":null,Gt("keyhelp")}));var Or=()=>{for(let n of["key","ekey","okey","dkey","gkey","fkey"]){let e=I("#"+n);e?.closest("label")?.classList.toggle("haskey",!!e.value.trim())}};for(let n of["key","ekey","okey","dkey","gkey","fkey"])I("#"+n)?.addEventListener("input",Or);var pT={ekey:"elevenKey",okey:"openaiKey",dkey:"deepgramKey",gkey:"googleKey",fkey:"fishKey",frelay:"fishRelay"};for(let[n,e]of Object.entries(pT))I("#"+n)?.addEventListener("change",()=>{let t=I("#"+n).value.trim();le.cfg[e]=t;let i=Le.get("voice",{});i[e]=t,Le.set("voice",i)});var mT=[{id:"none",name:"Text only",note:"No voice, just captions",icon:'<path d="M4 6h16M4 12h10M4 18h13"/>'},{id:"device",name:"Device voice",note:"Robotic phone voice, works offline",icon:'<path d="M7 4h10v16H7z"/><path d="M11 17h2"/>'},{id:"eleven",name:"ElevenLabs",note:"Most natural, supports cloned voices \xB7 your key",icon:'<path d="M9 5v14M15 5v14"/>'},{id:"openai",name:"OpenAI",note:"Expressive voices \xB7 your key",icon:'<circle cx="12" cy="12" r="7"/>'},{id:"deepgram",name:"Deepgram",note:"Fast, natural Aura-2 voices \xB7 your key",icon:'<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>'},{id:"fish",name:"Fish Audio",note:"Huge voice library and clones \xB7 your key",icon:'<path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z"/><circle cx="8" cy="11" r=".8"/>'},{id:"google",name:"Google AI Studio",note:"Gemini voices, free tier \xB7 your key",icon:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>'}],gT=[["Kore","Kore","Firm, confident"],["Aoede","Aoede","Breezy, relaxed"],["Leda","Leda","Youthful, bright"],["Callirrhoe","Callirrhoe","Easy-going"],["Despina","Despina","Smooth, silky"],["Sulafat","Sulafat","Warm"],["Achernar","Achernar","Soft"],["Vindemiatrix","Vindemiatrix","Gentle"],["Zephyr","Zephyr","Bright, upbeat"],["Gacrux","Gacrux","Mature"]],ko=[],Dd="";function No(){let n=(I("#fvoice").value.match(/[0-9a-f]{32}/i)||[""])[0];I("#fvoices").innerHTML=ko.length?ko.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${Re(t)}</b><span>${Re(i)}</span></span></button>`).join(""):`<p class="note">${I("#fkey").value.trim()?"Loading voices\u2026":"Paste your key to see voices."}</p>`}async function iy(){let n=I("#fkey").value.trim();if(!n||Dd===n)return No();Dd=n,ko=[],No();let e=l=>fetch("https://api.fish.audio/model?"+l,{headers:{Authorization:"Bearer "+n}}).then(c=>c.ok?c.json():{items:[]}).catch(()=>({items:[]})),[t,i]=await Promise.all([e("self=true&page_size=20&sort_by=created_at"),e("page_size=40&sort_by=score&language=en")]),s=(l,c)=>[l._id,l.title||"Voice",c+(l.description?" \xB7 "+String(l.description).slice(0,50):"")],r=l=>/\b(female|woman|girl|lady|she|her)\b/i.test((l.title||"")+" "+(l.description||"")+" "+(l.tags||[]).join(" ")),o=l=>!r(l)&&/\b(male|man|guy|boy|announcer)\b/i.test((l.title||"")+" "+(l.description||"")+" "+(l.tags||[]).join(" ")),a=(i.items||[]).filter(l=>!o(l)).sort((l,c)=>r(c)-r(l));if(ko=[...(t.items||[]).map(l=>s(l,"Your voice")),...a.map(l=>s(l,"Popular"))],!ko.length){Dd="",I("#fvoices").innerHTML=`<p class="note">Couldn't load the voice list. You can still paste a voice link, or leave it empty for the default voice.</p>`;return}No()}I("#fkey").addEventListener("change",iy);I("#fvoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(I("#fvoice").value=e.dataset.v,No(),le.unlock(),Object.assign(le.cfg,Fr()),le.stop(),un("[happy] Hi! Do you like this voice?"))});function sy(){let n=I("#gvoice").value;I("#gvoices").innerHTML=gT.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${t}</b><span>${i}</span></span></button>`).join("")}I("#gvoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(I("#gvoice").value=e.dataset.v,sy(),le.unlock(),Object.assign(le.cfg,Fr()),le.stop(),un("[happy] Hi! Do you like this voice?"))});var yT=[["aura-2-thalia-en","Thalia","Clear, confident, energetic"],["aura-2-luna-en","Luna","Young, playful, friendly"],["aura-2-helena-en","Helena","Caring, warm, natural"],["aura-2-andromeda-en","Andromeda","Casual, expressive"],["aura-2-aurora-en","Aurora","Cheerful, bright"],["aura-2-asteria-en","Asteria","Clear, knowledgeable"]];function ry(){let n=I("#dvoice").value;I("#dvoices").innerHTML=yT.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${t}</b><span>${i}</span></span></button>`).join("")}I("#dvoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(I("#dvoice").value=e.dataset.v,ry(),le.unlock(),Object.assign(le.cfg,Fr()),le.stop(),un("[happy] Hi! Do you like this voice?"))});var Dn=le.cfg.engine,Wo=[["cgSgspJ2msm6clMCkdW9","Jessica","Young, playful, expressive"],["Xb7hH8MSUJpSbSDYk0k2","Alice","Clear, confident, British"],["EXAVITQu4vr4xnSDxMaL","Sarah","Soft, warm, young"],["FGY2WhTYpPnrIDTdsKH5","Laura","Upbeat, quirky"],["pFZP5JQG7iQjIQuC4Bku","Lily","Velvety, gentle"],["XB0fDUnXU5powFXDhCwa","Charlotte","Sultry, smooth"]];function oy(){let n=I("#evoice").value;I("#evoices").innerHTML=Wo.map(([e,t,i])=>`<button type="button" class="vopt" data-v="${e}" aria-pressed="${e===n}"><span><b>${t}</b><span>${i}</span></span></button>`).join("")}I("#evoices").addEventListener("click",n=>{let e=n.target.closest("[data-v]");e&&(I("#evoice").value=e.dataset.v,oy(),le.unlock(),Object.assign(le.cfg,Fr()),le.stop(),un("[happy] Hi! Do you like this voice?"))});function ay(){Dn=le.cfg.engine,I("#engines").innerHTML=mT.map(e=>`<button type="button" class="vopt" data-e="${e.id}" aria-pressed="${e.id===Dn}"><span class="dot"><svg class="ic" viewBox="0 0 24 24" style="width:20px;height:20px">${e.icon}</svg></span><span><b>${e.name}</b><span>${e.note}</span></span></button>`).join("");let n=le.voices();I("#voicesel").innerHTML='<option value="">Automatic</option>'+n.map(e=>`<option value="${Re(e.voiceURI)}">${Re(e.name)} \xB7 ${Re(e.lang)}</option>`).join(""),I("#voicesel").value=le.cfg.voiceURI||"",I("#rate").value=le.cfg.rate,I("#pitch").value=le.cfg.pitch,I("#okey").value=le.cfg.openaiKey,I("#ovoice").value=le.cfg.openaiVoice,I("#ekey").value=le.cfg.elevenKey,I("#evoice").value=le.cfg.elevenVoice||"cgSgspJ2msm6clMCkdW9",oy(),I("#dkey").value=le.cfg.deepgramKey||"",I("#dvoice").value=le.cfg.deepgramVoice||"aura-2-thalia-en",ry(),I("#gkey").value=le.cfg.googleKey||ze.provider==="gemini"&&ze.key||"",I("#gvoice").value=le.cfg.googleVoice||"Kore",sy(),I("#fkey").value=le.cfg.fishKey||"",I("#fvoice").value=le.cfg.fishVoice||"",I("#frelay").value=le.cfg.fishRelay||"",No(),Or(),ly()}function ly(){I("#v-device").hidden=Dn!=="device",I("#v-eleven").hidden=Dn!=="eleven",I("#v-openai").hidden=Dn!=="openai",I("#v-deepgram").hidden=Dn!=="deepgram",I("#v-google").hidden=Dn!=="google",I("#v-fish").hidden=Dn!=="fish",Dn==="fish"&&iy(),Nn("#engines .vopt").forEach(n=>n.setAttribute("aria-pressed",n.dataset.e===Dn))}I("#engines").addEventListener("click",n=>{let e=n.target.closest(".vopt");e&&(Dn=e.dataset.e,ly())});var Fr=()=>({engine:Dn,voiceURI:I("#voicesel").value,rate:+I("#rate").value,pitch:+I("#pitch").value,openaiKey:I("#okey").value.trim(),openaiVoice:I("#ovoice").value,elevenKey:I("#ekey").value.trim(),elevenVoice:I("#evoice").value.trim(),deepgramKey:I("#dkey").value.trim(),deepgramVoice:I("#dvoice").value.trim()||"aura-2-thalia-en",googleKey:I("#gkey").value.trim(),googleVoice:I("#gvoice").value.trim()||"Kore",fishKey:I("#fkey").value.trim(),fishVoice:I("#fvoice").value.trim(),fishRelay:I("#frelay").value.trim()});I("#vtest").addEventListener("click",()=>{le.unlock(),Object.assign(le.cfg,Fr()),le.stop(),un("[happy] Hi! This is how I sound.")});I("#vsave").addEventListener("click",()=>{Object.assign(le.cfg,Fr()),le.cfg.deviceChosen=le.cfg.engine==="device",Le.set("voice",le.cfg);let n=Le.get("charvoice",{});n[we]=le.cfg.elevenVoice,Le.set("charvoice",n),Gt(os||"home"),lt("Voice saved.")});window.speechSynthesis&&(speechSynthesis.onvoiceschanged=()=>I("#sh-voice").classList.contains("open")&&ay());le.onError=n=>lt("Voice service failed ("+(n instanceof TypeError?"no connection":n.message)+"). Showing text only.",6e3);var cy={black:["radial-gradient(#2c2c31,#050506)","Void"],construct:["#fff","Construct"],void:["repeating-linear-gradient(90deg,#f3f4f6 0 10px,#d7d9dd 10px 11px)","Grid"],concrete:["linear-gradient(#d9dbdf,#a9acb2)","Concrete"]},Zd=Object.assign(document.createElement("div"),{className:"bgw",innerHTML:'<i class="bga"></i><i class="bgb"></i>'});I("#scene").prepend(Zd);var vT=Zd.querySelector(".bgb");(function n(){if(requestAnimationFrame(n),Ce.scene!=="custom"||!se.view||se.bd)return;let e=se.view,t=Math.max(0,Math.min(1,(e.zoom-1)/(e.maxZoom-1))),i=se.orbitView||{yaw:0,pitch:0},s=-Math.sin(i.yaw)*innerWidth*.22,r=i.pitch*innerHeight*.18,o=1+Math.min(.2,Math.abs(Math.sin(i.yaw))*.24+Math.abs(i.pitch)*.3),a=Math.pow(Math.max(1,e.zoom),.2)*o,l=e.lookY*120*(1+t)+r;Zd.style.transform=`translate3d(${s.toFixed(2)}px,${l.toFixed(2)}px,0) scale(${a.toFixed(4)})`,vT.style.opacity=(Math.min(1,t*2.2)*.9).toFixed(3)})();var bn=null;function hy(){I("#scenes").innerHTML=Object.entries(cy).map(([n,e])=>`<button type="button" class="sc" data-s="${n}" style="background:${e[0]}" aria-label="${e[1]} scene" title="${e[1]}"></button>`).join("")+(bn?`<button type="button" class="sc" data-s="custom" style="background:center/cover no-repeat url(${bn})" aria-label="Your picture"></button>`:"")+'<label class="sc add" aria-label="Use your own picture"><input type="file" accept="image/*" id="bgfile" hidden><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></label>',Nn(".sc").forEach(n=>n.setAttribute("aria-pressed",n.dataset.s===Ce.scene))}I("#scenes").addEventListener("click",n=>{let e=n.target.closest(".sc[data-s]");e&&(Ce.scene=e.dataset.s,Yo(),Le.set("prefs5",Ce))});I("#scenes").addEventListener("change",async n=>{if(n.target.id!=="bgfile")return;let e=n.target.files[0];e&&(await Kn("readwrite",t=>t.put({name:e.name,blob:e},"bg:custom")).catch(()=>{}),bn&&URL.revokeObjectURL(bn),bn=URL.createObjectURL(e),Ce.customPic=await uy(bn),Ce.customTone=Ce.customPic.tone,Ce.scene="custom",Le.set("prefs5",Ce),Yo())});function uy(n){return new Promise(e=>{let t=new Image;t.onload=()=>{let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=innerHeight/innerWidth,a=t.naturalWidth,l=t.naturalHeight,c=a,h=a*o;h>l&&(h=l,c=l/o),r.drawImage(t,(a-c)/2,(l-h)/2,c,h,0,0,48,48);let u=r.getImageData(0,0,48,48).data,d=[],f=0,g=0,y=0,p=0,m=0;for(let Y=0;Y<48;Y++)for(let H=0;H<48;H++){let $=(Y*48+H)*4,G=(.2126*u[$]+.7152*u[$+1]+.0722*u[$+2])/255;d.push([G,u[$],u[$+1],u[$+2]]),f+=u[$],g+=u[$+1],y+=u[$+2];let ee=Y/48,ne=H/48;if(ee<.14||ee>.82){let ge=Math.hypot((ne-.5)/1.2,(ee-.42)/.85),He=1-.55*Math.min(1,Math.max(0,(ge-.52)/.48)),je=ee<.22?1-.18*(1-ee/.22):ee>.7?1-.35*((ee-.7)/.3):1;p+=G*He*je,m++}}let M=(Y,H,$,G)=>{let ee=0,ne=0,ge=0,He=0,je=0;for(let q=$*48|0;q<G*48;q++)for(let te=Y*48|0;te<H*48;te++){let ye=(q*48+te)*4;ee+=u[ye],ne+=u[ye+1],ge+=u[ye+2],He+=(.2126*u[ye]+.7152*u[ye+1]+.0722*u[ye+2])/255,je++}return{c:[ee/je,ne/je,ge/je],L:He/je}},w=M(0,.4,0,1),v=M(.6,1,0,1),R=M(0,1,0,.35),S=M(0,1,.7,1),A=null,L=0;for(let Y=0;Y<48;Y++)for(let H=0;H<48;H++){let $=(Y*48+H)*4,G=u[$],ee=u[$+1],ne=u[$+2],ge=Math.max(G,ee,ne),He=Math.min(G,ee,ne),je=ge?(ge-He)/ge:0,q=je*je*(ge/255);je>.45&&ge>150&&q>L&&(L=q,A={c:[G,ee,ne],x:H/48*2-1})}let x=d.length;d.sort((Y,H)=>H[0]-Y[0]);let _=d.slice(0,Math.max(1,x/10|0)),P=[1,2,3].map(Y=>_.reduce((H,$)=>H+$[Y],0)/_.length),F=Y=>"#"+Y.map(H=>Math.round(H).toString(16).padStart(2,"0")).join(""),O=d.reduce((Y,H)=>Y+H[0],0)/x,W=p/m;e({v:4,tone:W>.58?"light":"dark",uiLum:W,avg:F([f/x,g/x,y/x]),hi:F(P),lum:O,side:Math.max(-1,Math.min(1,(v.L-w.L)/Math.max(.05,(v.L+w.L)/2))),sky:F(R.c),ground:F(S.c),skyL:R.L,neon:A&&L>.12?{c:F(A.c),x:+A.x.toFixed(2),s:+Math.min(1,L).toFixed(2)}:null})},t.onerror=()=>e({v:3,tone:"dark",avg:"#808080",hi:"#ffffff",lum:.4}),t.src=n})}(async()=>{let n=await Kn("readonly",e=>e.get("bg:custom")).catch(()=>null);n?.blob&&(bn=URL.createObjectURL(n.blob),(!Ce.customPic||Ce.customPic.v!==4)&&(Ce.customPic=await uy(bn),Ce.customTone=Ce.customPic.tone,Le.set("prefs5",Ce)),Ce.scene==="custom"?Yo():hy())})();function Yo(){!cy[Ce.scene]&&!(Ce.scene==="custom"&&bn)&&(Ce.scene=Ce.scene==="custom"?Ce.scene:"black");let n=Ce.scene==="custom",e=I("#scene");e.dataset.s=Ce.scene,e.style.background="",n&&bn?e.style.setProperty("--bgimg",`url(${bn})`):e.style.removeProperty("--bgimg");let t=n?(Ce.customTone||"dark")==="dark":Ce.scene==="black";document.documentElement.dataset.tone=t?"dark":"light",hy(),se.setLightMood(Ce.scene,n?Ce.customPic:null);let i=n&&!!bn;document.body.classList.toggle("bd3d",i),se.setBackdrop(i?bn:null)}I("#provider").innerHTML=Object.entries(Rr).map(([n,e])=>`<option value="${n}">${Re(e.label)}</option>`).join("");ze.saved=ze.saved||{};ze.provider&&ze.key&&!ze.saved[ze.provider]&&(ze.saved[ze.provider]={key:ze.key,base:ze.base,model:ze.model});var Uo=null,Kd=()=>{!Uo||Uo==="demo"||(ze.saved[Uo]={key:I("#key").value.trim(),base:I("#base").value.trim(),model:I("#model").value.trim()},Le.set("brain",ze))};I("#provider").addEventListener("change",()=>{Kd();let n=I("#provider").value,e=ze.saved[n]||{};I("#key").value=e.key||"",I("#base").value=e.base||"",I("#model").value=e.model||"",Uo=n,Or(),dy()});for(let n of["key","base","model"])I("#"+n).addEventListener("change",Kd);I("#base").addEventListener("input",Jl);function dy(){Jl();let n=I("#provider").value,e=Rr[n];Nn(".needs-key").forEach(t=>t.hidden=n==="demo"),I("#model").placeholder=e.model||"",I("#base").placeholder=e.base||""}function _T(){I("#pname").value=St.name,I("#ppersona").value=St.persona,I("#pstyle").value=St.style,I("#pback").value=St.backstory||"",I("#provider").value=ze.provider,I("#key").value=ze.key,I("#base").value=ze.base,I("#model").value=ze.model,Uo=ze.provider,dy(),Or(),Yo(),Jl(),I("#capt").checked=Ce.captions,Yg(),I("#locchk").checked=!!Ce.locate,$d()}I("#save").addEventListener("click",()=>{let n=jl(we);Object.assign(n,{name:I("#pname").value.trim()||wt(we).name,persona:I("#ppersona").value.trim(),style:I("#pstyle").value.trim(),backstory:I("#pback").value.trim()}),Le.set("charprof_"+we,n),$l(),Kd(),Object.assign(ze,{provider:I("#provider").value,key:I("#key").value.trim(),base:I("#base").value.trim(),model:I("#model").value.trim()}),Le.set("brain",ze),I("#cname").textContent=St.name,Dt=[],Gt("home"),lt("Saved.")});I("#check").addEventListener("click",async()=>{le.unlock();let n=I("#checkout");n.textContent="Checking\u2026";let e=[],t={provider:I("#provider").value,key:I("#key").value.trim(),base:I("#base").value.trim(),model:I("#model").value.trim()};if(t.provider==="demo")e.push('AI brain: set to Demo. Choose "Anthropic Claude" above.');else if(!t.key)e.push("AI brain: no key entered.");else try{await Rl(t,St,[{role:"user",content:"Say hi in 3 words."}]),e.push("AI brain: working \u2713")}catch(r){e.push("AI brain: "+(r instanceof TypeError?"could not connect":r.message))}let i=le.cfg,s={eleven:"ElevenLabs",openai:"OpenAI",deepgram:"Deepgram",google:"Google AI Studio",fish:"Fish Audio"};if(i.engine==="device")e.push("Voice: device voice (free). Pick a service in Voice settings for a more natural voice.");else try{await le.speakCloud("Hi! My voice works."),e.push("Voice: "+s[i.engine]+" working \u2713")}catch(r){e.push("Voice ("+s[i.engine]+"): "+(r instanceof TypeError?"could not connect"+(i.engine==="fish"?" (Fish Audio may block calls from browsers)":""):r.message))}n.textContent=e.join(`
`)});setInterval(()=>{let e=se.activityLabel||(kg[Nd]||Nd)+(se.tired?" \xB7 tired":"");I("#mood").textContent!==e&&(I("#mood").textContent=e)},300);I("#msg").addEventListener("input",()=>se.activity());async function fy(){try{let n=(await(await fetch("version.txt?t="+Date.now(),{cache:"no-store"})).text()).trim();n&&/^\d+$/.test(kd)&&n!==kd&&!pn&&!qt&&!dt.on&&kn==="home"&&location.replace(location.pathname+"?v="+n)}catch{}}setInterval(fy,6e4);document.addEventListener("visibilitychange",()=>{document.hidden||fy()});se.recipes=Le.get("faces_"+we,null);var xT=pg({avatar:se,store:Le,current:()=>we,toast:lt,perform:un,voice:le});I("#openlab")?.addEventListener("click",()=>{Gt("home"),setTimeout(()=>xT.open(),350)});I("#cname").textContent=St.name;Xo();Yo();Zn("neutral");se.start();window.__av=se;window.__presence=Pt;window.__voice=le;window.__lvup=n=>Og(n);window.__music=Nt;(async()=>{await QS(),!(we!=="shibu"&&await Nr(we,{quiet:!0}))&&(we="shibu",await Nr("shibu",{quiet:!0}))})().then(async()=>{if(I("#loading").classList.add("done"),await new Promise(n=>setTimeout(n,600)),!Vg()&&(ve.rel.lastSeen=Date.now(),ve.persist(),!await Kg())){if(!ve.rel.msgs){se.setEmotion("happy",.8),Zn("happy"),hn(Re(_d((wt(we).hello||[""])[0]).map(n=>n.text).join(" "))),setTimeout(()=>{hn(""),se.setEmotion("neutral"),Zn("neutral")},4500);return}ec()}});})();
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
