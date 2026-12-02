/* Hybrid WebGL + CSS3D Tang OS Studio. Three.js 0.186.1, MIT; see /assets/licenses/three.txt. */
var Ap=0,Hu=1,Ep=2;var lr=1,Rp=2,to=3,di=0,In=1,Xn=2,Ui=0,no=1,Wu=2,Xu=3,qu=4,fa=5;var Fi=100,Pp=101,Cp=102,Ip=103,Lp=104,pa=200,io=201,Dp=202,Np=203,so=204,ma=205,Up=206,Fp=207,Bp=208,Op=209,kp=210,zp=211,Gp=212,Vp=213,Hp=214,Il=0,Ll=1,Dl=2,kr=3,Nl=4,Ul=5,Fl=6,Bl=7,dc=0,Wp=1,Xp=2,Yi=0,Yu=1,$u=2,Zu=3,ga=4,Ju=5,Ku=6,ju=7;var Qu=300,zs=301,cr=302,fc=303,pc=304,_a=306,Xi=1e3,oi=1001,Ol=1002,Vn=1003,qp=1004;var ya=1005;var Sn=1006,mc=1007;var Bi=1008;var fi=1009,ed=1010,td=1011,ro=1012,gc=1013,$i=1014,Oi=1015,Zi=1016,_c=1017,yc=1018,oo=1020,nd=35902,id=35899,sd=1021,rd=1022,pi=1023,ss=1026,Gs=1027,vc=1028,Sc=1029,Vs=1030,Mc=1031;var bc=1033,va=33776,Sa=33777,Ma=33778,ba=33779,xc=35840,wc=35841,Tc=35842,Ac=35843,Ec=36196,Rc=37492,Pc=37496,Cc=37488,Ic=37489,xa=37490,Lc=37491,Dc=37808,Nc=37809,Uc=37810,Fc=37811,Bc=37812,Oc=37813,kc=37814,zc=37815,Gc=37816,Vc=37817,Hc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,$c=36494,Zc=36495,Jc=36283,Kc=36284,wa=36285,jc=36286;var zo=2300,kl=2301,Rl=2302,Pu=2303,Cu=2400,Iu=2401,Lu=2402;var Yp=3200;var Ta=0,$p=1,xs="",Ht="srgb",Go="srgb-linear",Vo="linear",Zt="srgb";var Pl=7680;var Zp=519,Jp=512,Kp=513,jp=514,Qc=515,Qp=516,e0=517,eh=518,t0=519,n0=35044;var od="300 es",Wi=2e3,zr=2001;function Bg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Og(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function i0(){let n=Gr("canvas");return n.style.display="block",n}var Xf={},Vr=null;function ad(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function s0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function mt(...n){n=s0(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=s0(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in Xf||(Xf[e]=!0,mt(...n))}function r0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var o0={[Il]:Ll,[Dl]:Fl,[Nl]:Bl,[kr]:Ul,[Ll]:Il,[Fl]:Dl,[Bl]:Nl,[Ul]:kr},rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=1234567,Fo=Math.PI/180,tr=180/Math.PI;function hr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function ld(n,e){return(n%e+e)%e}function kg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function zg(n,e,t){return n!==e?(t-n)/(e-n):0}function Bo(n,e,t){return(1-t)*n+t*e}function Gg(n,e,t,i){return Bo(n,e,1-Math.exp(-t*i))}function Vg(n,e=1){return e-Math.abs(ld(n,e*2)-e)}function Hg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Wg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qg(n,e){return n+Math.random()*(e-n)}function Yg(n){return n*(.5-Math.random())}function $g(n){n!==void 0&&(qf=n);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zg(n){return n*Fo}function Jg(n){return n*tr}function Kg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function e_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Br(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var mi={DEG2RAD:Fo,RAD2DEG:tr,generateUUID:hr,clamp:It,euclideanModulo:ld,mapLinear:kg,inverseLerp:zg,lerp:Bo,damp:Gg,pingpong:Vg,smoothstep:Hg,smootherstep:Wg,randInt:Xg,randFloat:qg,randFloatSpread:Yg,seededRandom:$g,degToRad:Zg,radToDeg:Jg,isPowerOfTwo:Kg,ceilPowerOfTwo:jg,floorPowerOfTwo:Qg,setQuaternionFromProperEuler:e_,normalize:ri,denormalize:Br},pd=class pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pd.prototype.isVector2=!0;var Ae=pd,bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*v;m<0&&(u=-u,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);p=Math.sin(p*y)/b,a=Math.sin(a*y)/b,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+v*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},md=class md{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};md.prototype.isVector3=!0;var C=md,ru=new C,Yf=new bi,gd=class gd{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],y=s[1],b=s[4],_=s[7],w=s[2],x=s[5],R=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*m+a*b+l*x,r[6]=o*p+a*_+l*R,r[1]=c*v+h*y+d*w,r[4]=c*m+h*b+d*x,r[7]=c*p+h*_+d*R,r[2]=u*v+f*y+g*w,r[5]=u*m+f*b+g*x,r[8]=u*p+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gd.prototype.isMatrix3=!0;var Rt=gd,ou=new Rt,$f=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t_(){let n={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Go]:{primaries:e,whitePoint:i,transfer:Vo,toXYZ:$f,fromXYZ:Zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:Zt,toXYZ:$f,fromXYZ:Zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var Bt=t_();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Gr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n_=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(au(s[o].image)):r.push(au(s[o]))}else r=au(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function au(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var i_=0,lu=new C,jn=class n extends rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=Sn,o=Bi,a=pi,l=fi,c=n.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=hr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Qu;jn.DEFAULT_ANISOTROPY=1;var _d=class _d{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,w=(p+1)/2,x=(h+u)/4,R=(d+v)/4,S=(g+m)/4;return b>_&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=x/i,r=R/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=x/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=R/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_d.prototype.isVector4=!0;var un=_d,Gl=class extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new un(0,0,e,t),this.scissorTest=!1,this.viewport=new un(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new jn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ho=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uc=class uc{constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,v,m)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s_,e,r_)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Rs.crossVectors(i,yi),Rs.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Rs.crossVectors(i,yi)),Rs.normalize(),sl.crossVectors(yi,Rs),s[0]=Rs.x,s[4]=sl.x,s[8]=yi.x,s[1]=Rs.y,s[5]=sl.y,s[9]=yi.y,s[2]=Rs.z,s[6]=sl.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],b=i[7],_=i[11],w=i[15],x=s[0],R=s[4],S=s[8],E=s[12],I=s[1],U=s[5],H=s[9],X=s[13],N=s[2],Z=s[6],oe=s[10],j=s[14],G=s[3],K=s[7],ie=s[11],J=s[15];return r[0]=o*x+a*I+l*N+c*G,r[4]=o*R+a*U+l*Z+c*K,r[8]=o*S+a*H+l*oe+c*ie,r[12]=o*E+a*X+l*j+c*J,r[1]=h*x+d*I+u*N+f*G,r[5]=h*R+d*U+u*Z+f*K,r[9]=h*S+d*H+u*oe+f*ie,r[13]=h*E+d*X+u*j+f*J,r[2]=g*x+v*I+m*N+p*G,r[6]=g*R+v*U+m*Z+p*K,r[10]=g*S+v*H+m*oe+p*ie,r[14]=g*E+v*X+m*j+p*J,r[3]=y*x+b*I+_*N+w*G,r[7]=y*R+b*U+_*Z+w*K,r[11]=y*S+b*H+_*oe+w*ie,r[15]=y*E+b*X+_*j+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*f-c*u,b=a*f-c*d,_=a*u-l*d,w=o*f-c*h,x=o*u-l*h,R=o*d-a*h;return t*(v*y-m*b+p*_)-i*(g*y-m*w+p*x)+s*(g*b-v*w+p*R)-r*(g*_-v*x+m*R)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*a-i*o,b=t*l-s*o,_=t*c-r*o,w=i*l-s*a,x=i*c-r*a,R=s*c-r*l,S=h*v-d*g,E=h*m-u*g,I=h*p-f*g,U=d*m-u*v,H=d*p-f*v,X=u*p-f*m,N=y*X-b*H+_*U+w*I-x*E+R*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/N;return e[0]=(a*X-l*H+c*U)*Z,e[1]=(s*H-i*X-r*U)*Z,e[2]=(v*R-m*x+p*w)*Z,e[3]=(u*x-d*R-f*w)*Z,e[4]=(l*I-o*X-c*E)*Z,e[5]=(t*X-s*I+r*E)*Z,e[6]=(m*_-g*R-p*b)*Z,e[7]=(h*R-u*_+f*b)*Z,e[8]=(o*H-a*I+c*S)*Z,e[9]=(i*I-t*H-r*S)*Z,e[10]=(g*x-v*_+p*y)*Z,e[11]=(d*_-h*x-f*y)*Z,e[12]=(a*E-o*U-l*S)*Z,e[13]=(t*U-i*E+s*S)*Z,e[14]=(v*b-g*w-m*y)*Z,e[15]=(h*w-d*b+u*y)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,y=l*c,b=l*h,_=l*d,w=i.x,x=i.y,R=i.z;return s[0]=(1-(v+p))*w,s[1]=(f+_)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(f-_)*x,s[5]=(1-(u+p))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(g+b)*R,s[9]=(m-y)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gi.copy(this);let c=1/o,h=1/a,d=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,t.setFromRotationMatrix(Gi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Wi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Wi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===zr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};uc.prototype.isMatrix4=!0;var Nt=uc,xr=new C,Gi=new Nt,s_=new C(0,0,0),r_=new C(1,1,1),Rs=new C,sl=new C,yi=new C,Jf=new Nt,Kf=new bi,os=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o_=0,jf=new C,wr=new bi,ms=new Nt,rl=new C,Po=new C,a_=new C,l_=new bi,Qf=new C(1,0,0),ep=new C(0,1,0),tp=new C(0,0,1),np={type:"added"},c_={type:"removed"},Tr={type:"childadded",child:null},cu={type:"childremoved",child:null},pn=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new os,i=new bi,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Rt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ep,e)}rotateZ(e){return this.rotateOnAxis(tp,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ep,e)}translateZ(e){return this.translateOnAxis(tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rl.copy(e):rl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Po,rl,this.up):ms.lookAt(rl,Po,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(ms),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(np),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c_),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(np),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,a_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,l_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new C(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h_={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},ol={h:0,s:0,l:0};function hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=ld(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=hu(o,r,e+1/3),this.g=hu(o,r,e),this.b=hu(o,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=a0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Bt.workingToColorSpace(Kn.copy(this),e),Math.round(It(Kn.r*255,0,255))*65536+Math.round(It(Kn.g*255,0,255))*256+Math.round(It(Kn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Kn.copy(this),t);let i=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=Ht){Bt.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,s=Kn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(ol);let i=Bo(Ps.h,ol.h,t),s=Bo(Ps.s,ol.s,t),r=Bo(Ps.l,ol.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Ve;Ve.NAMES=a0;var nr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new C,gs=new C,uu=new C,_s=new C,Ar=new C,Er=new C,ip=new C,du=new C,fu=new C,pu=new C,mu=new un,gu=new un,_u=new un,Ds=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vi.subVectors(s,t),gs.subVectors(i,t),uu.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(gs),l=Vi.dot(uu),c=gs.dot(gs),h=gs.dot(uu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return mu.setScalar(0),gu.setScalar(0),_u.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,i),_u.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(_u,r.z),o}static isFrontFacing(e,t,i,s){return Vi.subVectors(i,t),gs.subVectors(e,t),Vi.cross(gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Vi.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Er.subVectors(r,i),du.subVectors(e,i);let l=Ar.dot(du),c=Er.dot(du);if(l<=0&&c<=0)return t.copy(i);fu.subVectors(e,s);let h=Ar.dot(fu),d=Er.dot(fu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ar,o);pu.subVectors(e,r);let f=Ar.dot(pu),g=Er.dot(pu);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Er,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ip.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(ip,a);let p=1/(m+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Ar,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),ll.subVectors(this.max,Co),Rr.subVectors(e.a,Co),Pr.subVectors(e.b,Co),Cr.subVectors(e.c,Co),Cs.subVectors(Pr,Rr),Is.subVectors(Cr,Pr),Js.subVectors(Rr,Cr);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-Js.z,Js.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,Js.z,0,-Js.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-Js.y,Js.x,0];return!yu(t,Rr,Pr,Cr,ll)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,Rr,Pr,Cr,ll))?!1:(cl.crossVectors(Cs,Is),t=[cl.x,cl.y,cl.z],yu(t,Rr,Pr,Cr,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new C,new C,new C,new C,new C,new C,new C,new C],Hi=new C,al=new Li,Rr=new C,Pr=new C,Cr=new C,Cs=new C,Is=new C,Js=new C,Co=new C,ll=new C,cl=new C,Ks=new C;function yu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ks.fromArray(n,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),h=i.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var An=new C,hl=new Ae,u_=0,Mi=class extends rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=n0,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Br(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Br(t,this.array)),t}setX(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Br(t,this.array)),t}setY(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Br(t,this.array)),t}setW(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),s=ri(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),s=ri(s,this.array),r=ri(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=class extends Mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends Mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends Mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},d_=new Li,Io=new C,vu=new C,Ms=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):d_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(vu)),this.expandByPoint(Io.copy(e.center).sub(vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f_=0,Ii=new Nt,Su=new pn,Ir=new C,vi=new Li,Lo=new Li,zn=new C,tn=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(zn.addVectors(vi.min,Lo.min),vi.expandByPoint(zn),zn.addVectors(vi.max,Lo.max),vi.expandByPoint(zn)):(vi.expandByPoint(Lo.min),vi.expandByPoint(Lo.max))}vi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)zn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zn.fromBufferAttribute(a,c),l&&(Ir.fromBufferAttribute(e,c),zn.add(Ir)),s=Math.max(s,i.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new C,l[S]=new C;let c=new C,h=new C,d=new C,u=new Ae,f=new Ae,g=new Ae,v=new C,m=new C;function p(S,E,I){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),u.fromBufferAttribute(r,S),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,I),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(U),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[S].add(v),a[E].add(v),a[I].add(v),l[S].add(m),l[E].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let S=0,E=y.length;S<E;++S){let I=y[S],U=I.start,H=I.count;for(let X=U,N=U+H;X<N;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let b=new C,_=new C,w=new C,x=new C;function R(S){w.fromBufferAttribute(s,S),x.copy(w);let E=a[S];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),_.crossVectors(x,E);let U=_.dot(l[S])<0?-1:1;o.setXYZW(S,b.x,b.y,b.z,U)}for(let S=0,E=y.length;S<E;++S){let I=y[S],U=I.start,H=I.count;for(let X=U,N=U+H;X<N;X+=3)R(e.getX(X+0)),R(e.getX(X+1)),R(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Mi(u,h,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mu=new C,p_=new C,m_=new Rt,Si=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mu.subVectors(i,t).cross(p_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||m_.getNormalMatrix(e),s=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},g_=0,as=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=no,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ma,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vs=new C,bu=new C,ul=new C,dl=new C,qr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bu.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(bu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ul),a=dl.dot(this.direction),l=-dl.dot(ul),c=dl.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bu).addScaledVector(ul,u),f}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let i=vs.dot(this.direction),s=vs.dot(vs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,y=i.y-o.y,b=i.z-o.z,_=Math.abs(l),w=Math.abs(c),x=Math.abs(h),R,S,E,I,U,H,X,N,Z,oe,j,G;if(_>=w&&_>=x?(E=l,H=d,Z=g,G=p,l>=0?(R=c,S=h,I=u,U=f,X=v,N=m,oe=y,j=b):(R=h,S=c,I=f,U=u,X=m,N=v,oe=b,j=y)):w>=x?(E=c,H=u,Z=v,G=y,c>=0?(R=h,S=l,I=f,U=d,X=m,N=g,oe=b,j=p):(R=l,S=h,I=d,U=f,X=g,N=m,oe=p,j=b)):(E=h,H=f,Z=m,G=b,h>=0?(R=l,S=c,I=d,U=u,X=g,N=v,oe=p,j=y):(R=c,S=l,I=u,U=d,X=v,N=g,oe=y,j=p)),E===0)return null;let K=R/E,ie=S/E,J=1/E,Be=I-K*H,Oe=U-ie*H,ct=X-K*Z,Qe=N-ie*Z,at=oe-K*G,ce=j-ie*G,ge=at*Qe-ce*ct,Le=Be*ce-Oe*at,He=ct*Oe-Qe*Be;if(s){if(ge<0||Le<0||He<0)return null}else if((ge<0||Le<0||He<0)&&(ge>0||Le>0||He>0))return null;let ke=ge+Le+He;if(ke===0)return null;let Ze=J*(ge*H+Le*Z+He*G);return(ke>0?Ze<0:Ze>0)?null:this.at(Ze/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sp=new Nt,js=new qr,fl=new Ms,rp=new C,pl=new C,ml=new C,gl=new C,xu=new C,_l=new C,op=new C,yl=new C,z=class extends pn{constructor(e=new tn,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_l.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(xu.fromBufferAttribute(d,e),o?_l.addScaledVector(xu,h):_l.addScaledVector(xu.sub(t),h))}t.add(_l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(fl.containsPoint(js.origin)===!1&&(js.intersectSphere(fl,rp)===null||js.origin.distanceToSquared(rp)>(e.far-e.near)**2))&&(sp.copy(r).invert(),js.copy(e.ray).applyMatrix4(sp),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=b;_<w;_+=3){let x=a.getX(_),R=a.getX(_+1),S=a.getX(_+2);s=vl(this,p,e,i,c,h,d,x,R,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=vl(this,o,e,i,c,h,d,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=b;_<w;_+=3){let x=_,R=_+1,S=_+2;s=vl(this,p,e,i,c,h,d,x,R,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,b=m+1,_=m+2;s=vl(this,o,e,i,c,h,d,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function __(n,e,t,i,s,r,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===di,a),l===null)return null;yl.copy(a),yl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:n}}function vl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,pl),n.getVertexPosition(l,ml),n.getVertexPosition(c,gl);let h=__(n,e,t,i,pl,ml,gl,op);if(h){let d=new C;Ds.getBarycoord(op,pl,ml,gl,d),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,d,new Ae)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,d,new Ae)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};Ds.getNormal(pl,ml,gl,u.normal),h.face=u,h.barycoord=d}return h}var ir=class extends jn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Vn,h=Vn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qo=class extends Mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Nt,ap=new Nt,Sl=[],lp=new Li,y_=new Nt,Do=new z,No=new Ms,Yo=class extends z{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),lp.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),No.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),ap.multiplyMatrices(i,Lr),Do.matrixWorld=ap,Do.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=r,l.object=this,t.push(l)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,vc,Oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qs=new Ms,v_=new Ae(.5,.5),Ml=new C,Ns=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,p-g,w-y).normalize(),s[1].setComponents(c+o,f+h,p+g,w+y).normalize(),s[2].setComponents(c+a,f+d,p+v,w+b).normalize(),s[3].setComponents(c-a,f-d,p-v,w-b).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,w-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,w-_).normalize(),t===Wi)s[5].setComponents(c+l,f+u,p+m,w+_).normalize();else if(t===zr)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=v_.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ml.x=s.normal.x>0?e.max.x:e.min.x,Ml.y=s.normal.y>0?e.max.y:e.min.y,Ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new Nt,Du=new qr,bl=new Ms,xl=new C,$o=class extends pn{constructor(e=new tn,t=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;cp.copy(s).invert(),Du.copy(e.ray).applyMatrix4(cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,v=f;g<v;g++){let m=c.getX(g);xl.fromBufferAttribute(d,m),hp(xl,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)xl.fromBufferAttribute(d,g),hp(xl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hp(n,e,t,i,s,r,o){let a=Du.distanceSqToPoint(n);if(a<t){let l=new C;Du.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends jn{constructor(e=[],t=zs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},En=class extends jn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Us=class extends jn{constructor(e,t,i=$i,s,r,o,a=Vn,l=Vn,c,h=ss,d=1){if(h!==ss&&h!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wl=class extends Us{constructor(e,t=$i,i=zs,s,r,o=Vn,a=Vn,l,c=ss){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class n extends tn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function g(v,m,p,y,b,_,w,x,R,S,E){let I=_/R,U=w/S,H=_/2,X=w/2,N=x/2,Z=R+1,oe=S+1,j=0,G=0,K=new C;for(let ie=0;ie<oe;ie++){let J=ie*U-X;for(let Be=0;Be<Z;Be++){let Oe=Be*I-H;K[v]=Oe*y,K[m]=J*b,K[p]=N,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=x>0?1:-1,h.push(K.x,K.y,K.z),d.push(Be/R),d.push(1-ie/S),j+=1}}for(let ie=0;ie<S;ie++)for(let J=0;J<R;J++){let Be=u+J+Z*ie,Oe=u+J+Z*(ie+1),ct=u+(J+1)+Z*(ie+1),Qe=u+(J+1)+Z*ie;l.push(Be,Oe,Qe),l.push(Oe,ct,Qe),G+=6}a.addGroup(f,G,E),f+=G,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sr=class n extends tn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,h=new Ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ft=class n extends tn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],m=i/2,p=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function y(){let _=new C,w=new C,x=0,R=(t-e)/i;for(let S=0;S<=r;S++){let E=[],I=S/r,U=I*(t-e)+e;for(let H=0;H<=s;H++){let X=H/s,N=X*l+a,Z=Math.sin(N),oe=Math.cos(N);w.x=U*Z,w.y=-I*i+m,w.z=U*oe,d.push(w.x,w.y,w.z),_.set(Z,R,oe).normalize(),u.push(_.x,_.y,_.z),f.push(X,1-I),E.push(g++)}v.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let I=v[E][S],U=v[E+1][S],H=v[E+1][S+1],X=v[E][S+1];(e>0||E!==0)&&(h.push(I,U,X),x+=3),(t>0||E!==r-1)&&(h.push(U,H,X),x+=3)}c.addGroup(p,x,0),p+=x}function b(_){let w=g,x=new Ae,R=new C,S=0,E=_===!0?e:t,I=_===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),g++;let U=g;for(let H=0;H<=s;H++){let N=H/s*l+a,Z=Math.cos(N),oe=Math.sin(N);R.x=E*oe,R.y=m*I,R.z=E*Z,d.push(R.x,R.y,R.z),u.push(0,I,0),x.x=Z*.5+.5,x.y=oe*.5*I+.5,f.push(x.x,x.y),g++}for(let H=0;H<s;H++){let X=w+H,N=U+H;_===!0?h.push(N,N+1,X):h.push(N+1,N,X),S+=3}c.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ko=class n extends ft{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],o=[],a=new C,l=new Nt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(It(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(It(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var up=new C,dp=new C,wu=new cd,Tu=new cd,Au=new cd,Hn=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(dp.subVectors(s[0],s[1]).add(s[0]),c=dp);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(up.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=up),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),wu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Tu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Au.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(wu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Tu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Au.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(wu.calc(l),Tu.calc(l),Au.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function S_(n,e){let t=1-n;return t*t*e}function M_(n,e){return 2*(1-n)*n*e}function b_(n,e){return n*n*e}function Oo(n,e,t,i){return S_(n,e)+M_(n,t)+b_(n,i)}function x_(n,e){let t=1-n;return t*t*t*e}function w_(n,e){let t=1-n;return 3*t*t*n*e}function T_(n,e){return 3*(1-n)*n*n*e}function A_(n,e){return n*n*n*e}function ko(n,e,t,i,s){return x_(n,e)+w_(n,t)+T_(n,i)+A_(n,s)}var jo=class extends xi{constructor(e=new Ae,t=new Ae,i=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ae){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends xi{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y),ko(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends xi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends xi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends xi{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends xi{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y),Oo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(fp(a,l.x,c.x,h.x,d.x),fp(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Hn,CubicBezierCurve:jo,CubicBezierCurve3:ql,EllipseCurve:Yr,LineCurve:Qo,LineCurve3:Yl,QuadraticBezierCurve:ea,QuadraticBezierCurve3:ta,SplineCurve:na}),Zl=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new $l[s.type]().fromJSON(s))}return this}},rr=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qo(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ea(this.currentPoint.clone(),new Ae(e,t),new Ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new jo(this.currentPoint.clone(),new Ae(e,t),new Ae(i,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Yr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Di=class extends rr{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new rr().fromJSON(s))}return this}};function E_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=l0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=L_(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ia(r,o,t,a,l,c,0),o}function l0(n,e,t,i,s){let r;if(s===H_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=pp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=pp(o/i|0,n[o],n[o+1],r);return r&&$r(r,r.next)&&(ra(r),r=r.next),r}function or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($r(t,t.next)||fn(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ia(n,e,t,i,s,r,o){if(!n)return;!o&&r&&B_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?P_(n,i,s,r):R_(n)){e.push(l.i,n.i,c.i),ra(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=C_(or(n),e),ia(n,e,t,i,s,r,2)):o===2&&I_(n,e,t,i,s,r):ia(or(n),e,t,i,s,r,1);break}}}function R_(n){let e=n.prev,t=n,i=n.next;if(fn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Uo(s,a,r,l,o,c,g.x,g.y)&&fn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(fn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),v=Math.max(a,l,c),m=Math.max(h,d,u),p=Nu(f,g,e,t,i),y=Nu(v,m,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Uo(a,h,l,d,c,u,b.x,b.y)&&fn(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Uo(a,h,l,d,c,u,_.x,_.y)&&fn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Uo(a,h,l,d,c,u,b.x,b.y)&&fn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Uo(a,h,l,d,c,u,_.x,_.y)&&fn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function C_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!$r(i,s)&&h0(i,t,t.next,s)&&sa(i,s)&&sa(s,i)&&(e.push(i.i,t.i,s.i),ra(t),ra(t.next),t=n=s),t=t.next}while(t!==n);return or(t)}function I_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z_(o,a)){let l=u0(o,a);o=or(o,o.next),l=or(l,l.next),ia(o,e,t,i,s,r,0),ia(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function L_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=l0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(k_(c))}s.sort(D_);for(let r=0;r<s.length;r++)t=N_(s[r],t);return t}function D_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function N_(n,e){let t=U_(n,e);if(!t)return e;let i=u0(t,n);return or(i,i.next),or(t,t.next)}function U_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if($r(n,t))return t;do{if($r(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&c0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);sa(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&F_(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function F_(n,e){return fn(n.prev,n,e.prev)<0&&fn(e.next,n,n.next)<0}function B_(n,e,t,i){let s=n;do s.z===0&&(s.z=Nu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,O_(s)}function O_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Nu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function k_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function c0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Uo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&c0(n,e,t,i,s,r,o,a)}function z_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!G_(n,e)&&(sa(n,e)&&sa(e,n)&&V_(n,e)&&(fn(n.prev,n,e.prev)||fn(n,e.prev,e))||$r(n,e)&&fn(n.prev,n,n.next)>0&&fn(e.prev,e,e.next)>0)}function fn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $r(n,e){return n.x===e.x&&n.y===e.y}function h0(n,e,t,i){let s=Tl(fn(n,e,t)),r=Tl(fn(n,e,i)),o=Tl(fn(t,i,n)),a=Tl(fn(t,i,e));return!!(s!==r&&o!==a||s===0&&wl(n,t,e)||r===0&&wl(n,i,e)||o===0&&wl(t,n,i)||a===0&&wl(t,e,i))}function wl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Tl(n){return n>0?1:n<0?-1:0}function G_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&h0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function sa(n,e){return fn(n.prev,n,n.next)<0?fn(n,e,n.next)>=0&&fn(n,n.prev,e)>=0:fn(n,e,n.prev)<0||fn(n,n.next,e)<0}function V_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function u0(n,e){let t=Uu(n.i,n.x,n.y),i=Uu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function pp(n,e,t,i){let s=Uu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fu=class{static triangulate(e,t,i=2){return E_(e,t,i)}},is=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];mp(e),gp(i,e);let o=e.length;t.forEach(mp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gp(i,t[l]);let a=Fu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function mp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ai=class n extends tn{constructor(e=new Di([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:W_,b,_=!1,w,x,R,S;if(p){b=p.getSpacedPoints(h),_=!0,u=!1;let de=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,de),x=new C,R=new C,S=new C}u||(m=0,f=0,g=0,v=0);let E=a.extractPoints(c),I=E.shape,U=E.holes;if(!is.isClockWise(I)){I=I.reverse();for(let de=0,Te=U.length;de<Te;de++){let be=U[de];is.isClockWise(be)&&(U[de]=be.reverse())}}function X(de){let be=10000000000000001e-36,Se=de[0];for(let Ce=1;Ce<=de.length;Ce++){let De=Ce%de.length,Xe=de[De],ae=Xe.x-Se.x,Je=Xe.y-Se.y,B=ae*ae+Je*Je,ht=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Se.x),Math.abs(Se.y)),ut=be*ht*ht;if(B<=ut){de.splice(De,1),Ce--;continue}Se=Xe}}X(I),U.forEach(X);let N=U.length,Z=I;for(let de=0;de<N;de++){let Te=U[de];I=I.concat(Te)}function oe(de,Te,be){return Te||_t("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Te,be)}let j=I.length;function G(de,Te,be){let Se,Ce,De,Xe=de.x-Te.x,ae=de.y-Te.y,Je=be.x-de.x,B=be.y-de.y,ht=Xe*Xe+ae*ae,ut=Xe*B-ae*Je;if(Math.abs(ut)>Number.EPSILON){let P=Math.sqrt(ht),M=Math.sqrt(Je*Je+B*B),Y=Te.x-ae/P,q=Te.y+Xe/P,re=be.x-B/M,Me=be.y+Je/M,Re=((re-Y)*B-(Me-q)*Je)/(Xe*B-ae*Je);Se=Y+Xe*Re-de.x,Ce=q+ae*Re-de.y;let fe=Se*Se+Ce*Ce;if(fe<=2)return new Ae(Se,Ce);De=Math.sqrt(fe/2)}else{let P=!1;Xe>Number.EPSILON?Je>Number.EPSILON&&(P=!0):Xe<-Number.EPSILON?Je<-Number.EPSILON&&(P=!0):Math.sign(ae)===Math.sign(B)&&(P=!0),P?(Se=-ae,Ce=Xe,De=Math.sqrt(ht)):(Se=Xe,Ce=ae,De=Math.sqrt(ht/2))}return new Ae(Se/De,Ce/De)}let K=[];for(let de=0,Te=Z.length,be=Te-1,Se=de+1;de<Te;de++,be++,Se++)be===Te&&(be=0),Se===Te&&(Se=0),K[de]=G(Z[de],Z[be],Z[Se]);let ie=[],J,Be=K.concat();for(let de=0,Te=N;de<Te;de++){let be=U[de];J=[];for(let Se=0,Ce=be.length,De=Ce-1,Xe=Se+1;Se<Ce;Se++,De++,Xe++)De===Ce&&(De=0),Xe===Ce&&(Xe=0),J[Se]=G(be[Se],be[De],be[Xe]);ie.push(J),Be=Be.concat(J)}let Oe;if(m===0)Oe=is.triangulateShape(Z,U);else{let de=[],Te=[];for(let be=0;be<m;be++){let Se=be/m,Ce=f*Math.cos(Se*Math.PI/2),De=g*Math.sin(Se*Math.PI/2)+v;for(let Xe=0,ae=Z.length;Xe<ae;Xe++){let Je=oe(Z[Xe],K[Xe],De);Le(Je.x,Je.y,-Ce),Se===0&&de.push(Je)}for(let Xe=0,ae=N;Xe<ae;Xe++){let Je=U[Xe];J=ie[Xe];let B=[];for(let ht=0,ut=Je.length;ht<ut;ht++){let P=oe(Je[ht],J[ht],De);Le(P.x,P.y,-Ce),Se===0&&B.push(P)}Se===0&&Te.push(B)}}Oe=is.triangulateShape(de,Te)}let ct=Oe.length,Qe=g+v;for(let de=0;de<j;de++){let Te=u?oe(I[de],Be[de],Qe):I[de];_?(R.copy(w.normals[0]).multiplyScalar(Te.x),x.copy(w.binormals[0]).multiplyScalar(Te.y),S.copy(b[0]).add(R).add(x),Le(S.x,S.y,S.z)):Le(Te.x,Te.y,0)}for(let de=1;de<=h;de++)for(let Te=0;Te<j;Te++){let be=u?oe(I[Te],Be[Te],Qe):I[Te];_?(R.copy(w.normals[de]).multiplyScalar(be.x),x.copy(w.binormals[de]).multiplyScalar(be.y),S.copy(b[de]).add(R).add(x),Le(S.x,S.y,S.z)):Le(be.x,be.y,d/h*de)}for(let de=m-1;de>=0;de--){let Te=de/m,be=f*Math.cos(Te*Math.PI/2),Se=g*Math.sin(Te*Math.PI/2)+v;for(let Ce=0,De=Z.length;Ce<De;Ce++){let Xe=oe(Z[Ce],K[Ce],Se);Le(Xe.x,Xe.y,d+be)}for(let Ce=0,De=U.length;Ce<De;Ce++){let Xe=U[Ce];J=ie[Ce];for(let ae=0,Je=Xe.length;ae<Je;ae++){let B=oe(Xe[ae],J[ae],Se);_?Le(B.x,B.y+b[h-1].y,b[h-1].x+be):Le(B.x,B.y,d+be)}}}at(),ce();function at(){let de=s.length/3;if(u){let Te=0,be=j*Te;for(let Se=0;Se<ct;Se++){let Ce=Oe[Se];He(Ce[2]+be,Ce[1]+be,Ce[0]+be)}Te=h+m*2,be=j*Te;for(let Se=0;Se<ct;Se++){let Ce=Oe[Se];He(Ce[0]+be,Ce[1]+be,Ce[2]+be)}}else{for(let Te=0;Te<ct;Te++){let be=Oe[Te];He(be[2],be[1],be[0])}for(let Te=0;Te<ct;Te++){let be=Oe[Te];He(be[0]+j*h,be[1]+j*h,be[2]+j*h)}}i.addGroup(de,s.length/3-de,0)}function ce(){let de=s.length/3,Te=0;ge(Z,Te),Te+=Z.length;for(let be=0,Se=U.length;be<Se;be++){let Ce=U[be];ge(Ce,Te),Te+=Ce.length}i.addGroup(de,s.length/3-de,1)}function ge(de,Te){let be=de.length;for(;--be>=0;){let Se=be,Ce=be-1;Ce<0&&(Ce=de.length-1);for(let De=0,Xe=h+m*2;De<Xe;De++){let ae=j*De,Je=j*(De+1),B=Te+Se+ae,ht=Te+Ce+ae,ut=Te+Ce+Je,P=Te+Se+Je;ke(B,ht,ut,P)}}}function Le(de,Te,be){l.push(de),l.push(Te),l.push(be)}function He(de,Te,be){Ze(de),Ze(Te),Ze(be);let Se=s.length/3,Ce=y.generateTopUV(i,s,Se-3,Se-2,Se-1);rt(Ce[0]),rt(Ce[1]),rt(Ce[2])}function ke(de,Te,be,Se){Ze(de),Ze(Te),Ze(Se),Ze(Te),Ze(be),Ze(Se);let Ce=s.length/3,De=y.generateSideWallUV(i,s,Ce-6,Ce-3,Ce-2,Ce-1);rt(De[0]),rt(De[1]),rt(De[3]),rt(De[1]),rt(De[2]),rt(De[3])}function Ze(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function rt(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return X_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $l[s.type]().fromJSON(s)),new n(i,e.options)}},W_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(a,l),new Ae(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ae(o,1-l),new Ae(c,1-d),new Ae(u,1-g),new Ae(v,1-p)]:[new Ae(a,1-l),new Ae(h,1-d),new Ae(f,1-g),new Ae(m,1-p)]}};function X_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class n extends tn{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new C,u=new Ae,f=new C,g=new C,v=new C,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){let b=i+y*h*s,_=Math.sin(b),w=Math.cos(b);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*_,d.y=e[x].y,d.z=e[x].x*w,o.push(d.x,d.y,d.z),u.x=y/t,u.y=x/(e.length-1),a.push(u.x,u.y);let R=l[3*x+0]*_,S=l[3*x+1],E=l[3*x+0]*w;c.push(R,S,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,w=_,x=_+e.length,R=_+e.length+1,S=_+1;r.push(w,x,S),r.push(R,S,x)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class n extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*u-o;for(let b=0;b<c;b++){let _=b*d-r;g.push(_,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let b=y+c*p,_=y+c*(p+1),w=y+1+c*(p+1),x=y+1+c*p;f.push(b,_,x),f.push(_,w,x)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var oa=class n extends tn{constructor(e=new Di([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;is.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];is.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=is.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){let y=v[m],b=y[0]+d,_=y[1]+d,w=y[2]+d;i.push(b,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return q_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function q_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wi=class n extends tn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new C,u=new C,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let y=[],b=p/i,_=o+b*a,w=e*Math.cos(_),x=Math.sqrt(e*e-w*w),R=0;p===0&&o===0?R=.5/t:p===i&&l===Math.PI&&(R=-.5/t);for(let S=0;S<=t;S++){let E=S/t,I=s+E*r;d.x=-x*Math.cos(I),d.y=w,d.z=x*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(E+R,1-b),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let b=h[p][y+1],_=h[p][y],w=h[p+1][y],x=h[p+1][y+1];(p!==0||o>0)&&f.push(b,_,x),(p!==i-1||l<Math.PI)&&f.push(_,w,x)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zr=class n extends tn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new C,f=new C,g=new C;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(p,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qi=class n extends tn{constructor(e=new ta(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new Ae,h=new C,d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),p()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],w=o.binormals[b];for(let x=0;x<=s;x++){let R=x/s*Math.PI*2,S=Math.sin(R),E=-Math.cos(R);l.x=E*_.x+S*w.x,l.y=E*_.y+S*w.y,l.z=E*_.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let w=(s+1)*(b-1)+(_-1),x=(s+1)*b+(_-1),R=(s+1)*b+_,S=(s+1)*(b-1)+_;g.push(w,x,S),g.push(x,R,S)}}function y(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)c.x=b/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(_p(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function _p(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Y_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var d0={clone:ur,merge:Qn},$_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$_,this.fragmentShader=Z_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Y_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new un().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jl=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var aa=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kl=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Eu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Iu:r=e,a=2*t-i;break;case Lu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:o=e,l=2*i-t;break;case Lu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+b*o[l+w]+_*o[d+w];return r}},ec=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},tc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends Fs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=f*u+g*2,y=d[p],b=d[p+1],_=e*u+g*2,w=h[_],x=h[_+1],R=K_(i,t,y,w,s);r[g]=f0(R,v,b,x,m)}return r}};function f0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function J_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function K_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=f0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=J_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Eu(e.settings)&&(i.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case kl:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case Pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Eu(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){_t("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Og(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=kl;var Bs=class extends Ti{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=zo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},la=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Ti{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=zo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="vector";var Cl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(vp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!vp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ac=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p0=new ac,Jr=class{constructor(e){this.manager=e!==void 0?e:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,lc=class extends Jr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Cl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Nr.get(o);d===void 0&&(d=[],Nr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Gr("img");function l(){h(),t&&t(this);let d=Nr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Cl.remove(`image:${e}`);let u=Nr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Cl.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ca=class extends Jr{constructor(e){super(e)}load(e,t,i,s){let r=new jn,o=new lc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ar=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ha=class extends ar{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ru=new Nt,Sp=new C,Mp=new C,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new C,El=new bi,ns=new C,ua=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,El,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Al,El,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new C,bp=new Ae,xp=new Ae,Gn=class extends ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,bp,xp),t.subVectors(xp,bp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bu=class extends Kr{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ks=class extends ar{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ou=class extends Kr{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Ni=class extends ar{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},jr=class extends ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ku=class extends Kr{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ur=-90,Fr=1,cc=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Gn(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Gn(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Gn(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let l=new Gn(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new Gn(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hc=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ud="\\[\\]\\.:\\/",j_=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Q_="[^"+ud.replace("\\.","")+"]",e1=/((?:WC+[\/:])*)/.source.replace("WC",dd),t1=/(WCOD+)?/.source.replace("WCOD",Q_),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),s1=new RegExp("^"+e1+t1+n1+i1+"$"),r1=["material","materials","bones","map"],zu=class{constructor(e,t,i){let s=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(e){let t=s1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=zu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y2=new Float32Array(1);var wp=new Nt,da=class{constructor(e,t,i=0,s=1/0){this.ray=new qr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wp),this}intersectObject(e,t=!0,i=[]){return Gu(e,this,i,t),i.sort(Tp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Gu(e[s],this,i,t);return i.sort(Tp),i}};function Tp(n,e){return n.distance-e.distance}function Gu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Gu(r[o],e,t,!0)}}var eo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=It(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(It(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yd=class yd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};yd.prototype.isMatrix2=!0;var Vu=yd;function fd(n,e,t,i){let s=o1(i);switch(t){case sd:return n*e;case vc:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case Vs:return n*e*2/s.components*s.byteLength;case Mc:return n*e*2/s.components*s.byteLength;case rd:return n*e*3/s.components*s.byteLength;case pi:return n*e*4/s.components*s.byteLength;case bc:return n*e*4/s.components*s.byteLength;case va:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:case Ac:return Math.max(n,16)*Math.max(e,8)/4;case xc:case Tc:return Math.max(n,8)*Math.max(e,8)/2;case Ec:case Rc:case Cc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pc:case xa:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yc:case $c:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wa:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o1(n){switch(n){case fi:case ed:return{byteLength:1,components:1};case ro:case td:case Zi:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case $i:case gc:case Oi:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function F0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function l1(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,D1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,K1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ey=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,ty=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ay=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ly=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vy=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,by=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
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
#endif`,Ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,$y=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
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
}`,gv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_v=`#define DISTANCE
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
}`,yv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,bv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ev=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Cv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iv=`#define PHONG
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
}`,Lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Dv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Uv=`#define TOON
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
}`,Fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Bv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,zv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Gv=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:d1,alphatest_fragment:f1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:_1,batching_vertex:y1,begin_vertex:v1,beginnormal_vertex:S1,bsdfs:M1,iridescence_fragment:b1,bumpmap_pars_fragment:x1,clipping_planes_fragment:w1,clipping_planes_pars_fragment:T1,clipping_planes_pars_vertex:A1,clipping_planes_vertex:E1,color_fragment:R1,color_pars_fragment:P1,color_pars_vertex:C1,color_vertex:I1,common:L1,cube_uv_reflection_fragment:D1,defaultnormal_vertex:N1,displacementmap_pars_vertex:U1,displacementmap_vertex:F1,emissivemap_fragment:B1,emissivemap_pars_fragment:O1,colorspace_fragment:k1,colorspace_pars_fragment:z1,envmap_fragment:G1,envmap_common_pars_fragment:V1,envmap_pars_fragment:H1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:ty,envmap_vertex:X1,fog_vertex:q1,fog_pars_vertex:Y1,fog_fragment:$1,fog_pars_fragment:Z1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:K1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:Q1,lights_pars_begin:ey,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:oy,lights_physical_pars_fragment:ay,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:hy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:_y,map_particle_fragment:yy,map_particle_pars_fragment:vy,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:My,morphinstance_vertex:by,morphcolor_vertex:xy,morphnormal_vertex:wy,morphtarget_pars_vertex:Ty,morphtarget_vertex:Ay,normal_fragment_begin:Ey,normal_fragment_maps:Ry,normal_pars_fragment:Py,normal_pars_vertex:Cy,normal_vertex:Iy,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Fy,opaque_fragment:By,packing:Oy,premultiplied_alpha_fragment:ky,project_vertex:zy,dithering_fragment:Gy,dithering_pars_fragment:Vy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:qy,shadowmap_vertex:Yy,shadowmask_pars_fragment:$y,skinbase_vertex:Zy,skinning_pars_vertex:Jy,skinning_vertex:Ky,skinnormal_vertex:jy,specularmap_fragment:Qy,specularmap_pars_fragment:ev,tonemapping_fragment:tv,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:sv,uv_pars_fragment:rv,uv_pars_vertex:ov,uv_vertex:av,worldpos_vertex:lv,background_vert:cv,background_frag:hv,backgroundCube_vert:uv,backgroundCube_frag:dv,cube_vert:fv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distance_vert:_v,distance_frag:yv,equirect_vert:vv,equirect_frag:Sv,linedashed_vert:Mv,linedashed_frag:bv,meshbasic_vert:xv,meshbasic_frag:wv,meshlambert_vert:Tv,meshlambert_frag:Av,meshmatcap_vert:Ev,meshmatcap_frag:Rv,meshnormal_vert:Pv,meshnormal_frag:Cv,meshphong_vert:Iv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:Nv,meshtoon_vert:Uv,meshtoon_frag:Fv,points_vert:Bv,points_frag:Ov,shadow_vert:kv,shadow_frag:zv,sprite_vert:Gv,sprite_frag:Vv},qe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},cs={basic:{uniforms:Qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Qn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Qn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Qn([qe.points,qe.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Qn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Qn([qe.common,qe.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Qn([qe.sprite,qe.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Qn([qe.common,qe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Qn([qe.lights,qe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};cs.physical={uniforms:Qn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var th={r:0,b:0,g:0},Hv=new Nt,B0=new Rt;B0.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e,t,i,s,r){let o=new Ve(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=e.get(b,_)}return b}function g(y){let b=!1,_=f(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,b){let _=f(b);_&&(_.isCubeTexture||_.mapping===_a)?(c===void 0&&(c=new z(new mn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ur(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,x,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(B0),c.material.toneMapped=Bt.getTransfer(_.colorSpace)!==Zt,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new z(new kt(2,2),new Wn({name:"BackgroundMaterial",uniforms:ur(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(_.colorSpace)!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(th,hd(n)),t.buffers.color.setClear(th.r,th.g,th.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:p}}function Xv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(U,H,X,N,Z){let oe=!1,j=d(U,N,X,H);r!==j&&(r=j,c(r.object)),oe=f(U,N,X,Z),oe&&g(U,N,X,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,_(U,H,X,N),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,H,X,N){let Z=N.wireframe===!0,oe=i[H.id];oe===void 0&&(oe={},i[H.id]=oe);let j=U.isInstancedMesh===!0?U.id:0,G=oe[j];G===void 0&&(G={},oe[j]=G);let K=G[X.id];K===void 0&&(K={},G[X.id]=K);let ie=K[Z];return ie===void 0&&(ie=u(l()),K[Z]=ie),ie}function u(U){let H=[],X=[],N=[];for(let Z=0;Z<t;Z++)H[Z]=0,X[Z]=0,N[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:X,attributeDivisors:N,object:U,attributes:{},index:null}}function f(U,H,X,N){let Z=r.attributes,oe=H.attributes,j=0,G=X.getAttributes();for(let K in G)if(G[K].location>=0){let J=Z[K],Be=oe[K];if(Be===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Be=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Be=U.instanceColor)),J===void 0||J.attribute!==Be||Be&&J.data!==Be.data)return!0;j++}return r.attributesNum!==j||r.index!==N}function g(U,H,X,N){let Z={},oe=H.attributes,j=0,G=X.getAttributes();for(let K in G)if(G[K].location>=0){let J=oe[K];J===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(J=U.instanceColor));let Be={};Be.attribute=J,J&&J.data&&(Be.data=J.data),Z[K]=Be,j++}r.attributes=Z,r.attributesNum=j,r.index=N}function v(){let U=r.newAttributes;for(let H=0,X=U.length;H<X;H++)U[H]=0}function m(U){p(U,0)}function p(U,H){let X=r.newAttributes,N=r.enabledAttributes,Z=r.attributeDivisors;X[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),Z[U]!==H&&(n.vertexAttribDivisor(U,H),Z[U]=H)}function y(){let U=r.newAttributes,H=r.enabledAttributes;for(let X=0,N=H.length;X<N;X++)H[X]!==U[X]&&(n.disableVertexAttribArray(X),H[X]=0)}function b(U,H,X,N,Z,oe,j){j===!0?n.vertexAttribIPointer(U,H,X,Z,oe):n.vertexAttribPointer(U,H,X,N,Z,oe)}function _(U,H,X,N){v();let Z=N.attributes,oe=X.getAttributes(),j=H.defaultAttributeValues;for(let G in oe){let K=oe[G];if(K.location>=0){let ie=Z[G];if(ie===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),ie!==void 0){let J=ie.normalized,Be=ie.itemSize,Oe=e.get(ie);if(Oe===void 0)continue;let ct=Oe.buffer,Qe=Oe.type,at=Oe.bytesPerElement,ce=Qe===n.INT||Qe===n.UNSIGNED_INT||ie.gpuType===gc;if(ie.isInterleavedBufferAttribute){let ge=ie.data,Le=ge.stride,He=ie.offset;if(ge.isInstancedInterleavedBuffer){for(let ke=0;ke<K.locationSize;ke++)p(K.location+ke,ge.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<K.locationSize;ke++)m(K.location+ke);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ke=0;ke<K.locationSize;ke++)b(K.location+ke,Be/K.locationSize,Qe,J,Le*at,(He+Be/K.locationSize*ke)*at,ce)}else{if(ie.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)p(K.location+ge,ie.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ge=0;ge<K.locationSize;ge++)m(K.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ge=0;ge<K.locationSize;ge++)b(K.location+ge,Be/K.locationSize,Qe,J,Be*at,Be/K.locationSize*ge*at,ce)}}else if(j!==void 0){let J=j[G];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(K.location,J);break;case 3:n.vertexAttrib3fv(K.location,J);break;case 4:n.vertexAttrib4fv(K.location,J);break;default:n.vertexAttrib1fv(K.location,J)}}}}y()}function w(){E();for(let U in i){let H=i[U];for(let X in H){let N=H[X];for(let Z in N){let oe=N[Z];for(let j in oe)h(oe[j].object),delete oe[j];delete N[Z]}}delete i[U]}}function x(U){if(i[U.id]===void 0)return;let H=i[U.id];for(let X in H){let N=H[X];for(let Z in N){let oe=N[Z];for(let j in oe)h(oe[j].object),delete oe[j];delete N[Z]}}delete i[U.id]}function R(U){for(let H in i){let X=i[H];for(let N in X){let Z=X[N];if(Z[U.id]===void 0)continue;let oe=Z[U.id];for(let j in oe)h(oe[j].object),delete oe[j];delete Z[U.id]}}}function S(U){for(let H in i){let X=i[H],N=U.isInstancedMesh===!0?U.id:0,Z=X[N];if(Z!==void 0){for(let oe in Z){let j=Z[oe];for(let G in j)h(j[G].object),delete j[G];delete Z[oe]}delete X[N],Object.keys(X).length===0&&delete i[H]}}}function E(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function qv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let S=R===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==fi&&R!==Oi&&!S&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(mt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:x}}function $v(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Si,a=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,_=p.clippingState||null;l.value=_,_=h(g,u,b,f);for(let w=0;w!==b;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var lo=4,Zv=6,Jv=20,Kv=256,Aa=new jr,m0=new Ve,vd=null,Sd=0,Md=0,bd=!1,jv=new C,dr=new C,ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=jv}=r;vd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vd,Sd,Md),this._renderer.xr.enabled=bd,e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Zi,format:pi,colorSpace:Go,depthBuffer:!1},s=g0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Qv(r)),this._blurMaterial=tS(r,e,t),this._ggxMaterial=eS(r,e,t)}return s}_compileMaterial(e){let t=new z(new tn,e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,i,s,r){let l=new Gn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(m0),d.toneMapping=Yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new z(new mn,new Cn({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(m0),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;ao(s,_*w,b>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(v,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===zs||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ao(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Aa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,v=this._sizeLods[i],m=3*v*(i>g-lo?i-g+lo:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ao(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(a,Aa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,ao(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(a,Aa)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-lo?s-this._lodMax+lo:0),u=4*(this._cubeSize-h);ao(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,Aa)}};function Qv(n){let e=[],t=[],i=n,s=n-lo+1+Zv;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),v=new Float32Array(f*u*d);for(let p=0;p<d;p++){let y=p%3*2/3-1,b=p>2?0:-1,_=[y,b,0,y+2/3,b,0,y+2/3,b+1,0,y,b,0,y+2/3,b+1,0,y,b+1,0];g.set(_,f*u*p);for(let w=0;w<u;w++){let x=h[w*2]*2-1,R=h[w*2+1]*2-1;p===0?dr.set(1,R,x):p===1?dr.set(-x,1,-R):p===2?dr.set(-x,R,1):p===3?dr.set(-1,R,-x):p===4?dr.set(-x,-1,R):dr.set(x,R,-1),dr.toArray(v,(p*u+w)*f)}}let m=new tn;m.setAttribute("position",new Mi(g,f)),m.setAttribute("outputDirection",new Mi(v,f)),t.push(new z(m,null)),i>lo&&i--}return{lodMeshes:t,sizeLods:e}}function g0(n,e,t){let i=new ui(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ao(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function eS(n,e,t){return new Wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Kv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function tS(n,e,t){return new Wn({name:"SphericalGaussianBlur",defines:{SAMPLES:Jv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function _0(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function y0(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ih=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Ui});r.uniforms.tEquirect.value=t;let o=new z(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Sn),new cc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function nS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===fc||f===pc)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new ih(g.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===fc||f===pc,v=f===zs||f===cr;if(g||v){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ho(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new ho(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===fc?u.mapping=zs:f===pc&&(u.mapping=cr),u}function l(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function iS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("WebGLRenderer: "+i+" extension not supported."),s}}}function sS(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(f!==null){let y=f.array;v=f.version;for(let b=0,_=y.length;b<_;b+=3){let w=y[b+0],x=y[b+1],R=y[b+2];u.push(w,x,x,R,R,w)}}else{let y=g.array;v=g.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let w=b+0,x=b+1,R=b+2;u.push(w,x,x,R,R,w)}}let m=new(g.count>=65535?Xo:Wo)(u,1);m.version=v;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function rS(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function aS(n,e,t){let i=new WeakMap,s=new un;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let x=new Float32Array(_*w*4*d),R=new Ho(x,_,w,d);R.type=Oi,R.needsUpdate=!0;let S=b*4;for(let I=0;I<d;I++){let U=m[I],H=p[I],X=y[I],N=_*w*4*I;for(let Z=0;Z<U.count;Z++){let oe=Z*S;f===!0&&(s.fromBufferAttribute(U,Z),x[N+oe+0]=s.x,x[N+oe+1]=s.y,x[N+oe+2]=s.z,x[N+oe+3]=0),g===!0&&(s.fromBufferAttribute(H,Z),x[N+oe+4]=s.x,x[N+oe+5]=s.y,x[N+oe+6]=s.z,x[N+oe+7]=0),v===!0&&(s.fromBufferAttribute(X,Z),x[N+oe+8]=s.x,x[N+oe+9]=s.y,x[N+oe+10]=s.z,x[N+oe+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new Ae(_,w)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function lS(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var cS={[Yu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function hS(n,e,t,i,s,r){let o=new ui(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new tn;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));let h=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new z(c,h),u=new jr(-1,1,1,-1,0,1),f=null,g=null,v=!1,m,p=null,y=[],b=!1;this.setSize=function(_,w){o.setSize(_,w),a!==null&&a.setSize(_,w),l!==null&&l.setSize(_,w);for(let x=0;x<y.length;x++){let R=y[x];R.setSize&&R.setSize(_,w)}},this.setEffects=function(_){y=_,b=y.length>0&&y[0].isRenderPass===!0;let w=o.width,x=o.height;y.length>0&&a===null&&(a=new ui(w,x,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(w,x,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<y.length;R++){let S=y[R];S.setSize&&S.setSize(w,x)}},this.begin=function(_,w){if(v||_.toneMapping===Yi&&y.length===0)return!1;if(p=w,w!==null){let x=w.width,R=w.height;(o.width!==x||o.height!==R)&&this.setSize(x,R)}return b===!1&&_.setRenderTarget(o),m=_.toneMapping,_.toneMapping=Yi,!0},this.hasRenderPass=function(){return b},this.end=function(_,w){_.toneMapping=m,v=!0;let x=o,R=a;for(let S=0;S<y.length;S++){let E=y[S];E.enabled!==!1&&(E.render(_,R,x,w),E.needsSwap!==!1&&(x=R,R=R===a?l:a))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,h.defines={},Bt.getTransfer(f)===Zt&&(h.defines.SRGB_TRANSFER="");let S=cS[g];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(p),_.render(d,u),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var O0=new jn,Td=new Us(1,1),k0=new Ho,z0=new Vl,G0=new Zo,v0=[],S0=[],M0=new Float32Array(16),b0=new Float32Array(9),x0=new Float32Array(4);function uo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oh(n,e){let t=S0[e];t===void 0&&(t=new Int32Array(e),S0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function fS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function pS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function mS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;x0.set(i),n.uniformMatrix2fv(this.addr,!1,x0),Dn(t,i)}}function gS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;b0.set(i),n.uniformMatrix3fv(this.addr,!1,b0),Dn(t,i)}}function _S(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;M0.set(i),n.uniformMatrix4fv(this.addr,!1,M0),Dn(t,i)}}function yS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function SS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function MS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function bS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function wS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function TS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function AS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=t.isReversedDepthBuffer()?eh:Qc,r=Td):r=O0,t.setTexture2D(e||r,s)}function ES(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||z0,s)}function RS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||G0,s)}function PS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||k0,s)}function CS(n){switch(n){case 5126:return uS;case 35664:return dS;case 35665:return fS;case 35666:return pS;case 35674:return mS;case 35675:return gS;case 35676:return _S;case 5124:case 35670:return yS;case 35667:case 35671:return vS;case 35668:case 35672:return SS;case 35669:case 35673:return MS;case 5125:return bS;case 36294:return xS;case 36295:return wS;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return ES;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return PS}}function IS(n,e){n.uniform1fv(this.addr,e)}function LS(n,e){let t=uo(e,this.size,2);n.uniform2fv(this.addr,t)}function DS(n,e){let t=uo(e,this.size,3);n.uniform3fv(this.addr,t)}function NS(n,e){let t=uo(e,this.size,4);n.uniform4fv(this.addr,t)}function US(n,e){let t=uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function FS(n,e){let t=uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function BS(n,e){let t=uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function OS(n,e){n.uniform1iv(this.addr,e)}function kS(n,e){n.uniform2iv(this.addr,e)}function zS(n,e){n.uniform3iv(this.addr,e)}function GS(n,e){n.uniform4iv(this.addr,e)}function VS(n,e){n.uniform1uiv(this.addr,e)}function HS(n,e){n.uniform2uiv(this.addr,e)}function WS(n,e){n.uniform3uiv(this.addr,e)}function XS(n,e){n.uniform4uiv(this.addr,e)}function qS(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Td:o=O0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function YS(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||z0,r[o])}function $S(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||G0,r[o])}function ZS(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||k0,r[o])}function JS(n){switch(n){case 5126:return IS;case 35664:return LS;case 35665:return DS;case 35666:return NS;case 35674:return US;case 35675:return FS;case 35676:return BS;case 5124:case 35670:return OS;case 35667:case 35671:return kS;case 35668:case 35672:return zS;case 35669:case 35673:return GS;case 5125:return VS;case 36294:return HS;case 36295:return WS;case 36296:return XS;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return YS;case 35680:case 36300:case 36308:case 36293:return $S;case 36289:case 36303:case 36311:case 36292:return ZS}}var Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=CS(t.type)}},Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JS(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},xd=/(\w+)(\])?(\[|\.)?/g;function w0(n,e){n.seq.push(e),n.map[e.id]=e}function KS(n,e,t){let i=n.name,s=i.length;for(xd.lastIndex=0;;){let r=xd.exec(i),o=xd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){w0(t,c===void 0?new Ad(a,n,e):new Ed(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Rd(a),w0(t,d)),t=d}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);KS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function T0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jS=37297,QS=0;function eM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var A0=new Rt;function tM(n){Bt._getMatrix(A0,Bt.workingColorSpace,n);let e=`mat3( ${A0.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function E0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eM(n.getShaderSource(e),a)}else return r}function nM(n,e){let t=tM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var iM={[Yu]:"Linear",[$u]:"Reinhard",[Zu]:"Cineon",[ga]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[Ju]:"Custom"};function sM(n,e){let t=iM[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nh=new C;function rM(){Bt.getLuminanceCoefficients(nh);let n=nh.x.toFixed(4),e=nh.y.toFixed(4),t=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function aM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function R0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function P0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(n){return n.replace(cM,uM)}var hM=new Map;function uM(n,e){let t=At[e];if(t===void 0){let i=hM.get(e);if(i!==void 0)t=At[i],mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Pd(t)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(n){return n.replace(dM,fM)}function fM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var pM={[lr]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function mM(n){return pM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[zs]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"};function _M(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":gM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var yM={[cr]:"ENVMAP_MODE_REFRACTION"};function vM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SM={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function MM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":SM[n.combine]||"ENVMAP_BLENDING_NONE"}function bM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mM(t),c=_M(t),h=vM(t),d=MM(t),u=bM(t),f=oM(t),g=aM(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(m=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?At.tonemapping_pars_fragment:"",t.toneMapping!==Yi?sM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,nM("linearToOutputTexel",t.outputColorSpace),rM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Pd(o),o=R0(o,t),o=P0(o,t),a=Pd(a),a=R0(a,t),a=P0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+o,_=y+p+a,w=T0(s,s.VERTEX_SHADER,b),x=T0(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,x),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(U){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(v)||"",X=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(x)||"",Z=H.trim(),oe=X.trim(),j=N.trim(),G=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,x);else{let ie=E0(s,w,"vertex"),J=E0(s,x,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+ie+`
`+J)}else Z!==""?mt("WebGLProgram: Program Info Log:",Z):(oe===""||j==="")&&(K=!1);K&&(U.diagnostics={runnable:G,programLog:Z,vertexShader:{log:oe,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(w),s.deleteShader(x),S=new co(s,v),E=lM(s,v)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,jS)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=QS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=x,this}var wM=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Id(e),t.set(e,i)),i}},Id=class{constructor(e){this.id=wM++,this.code=e,this.usedTimes=0}};function TM(n){return n===Vs||n===xa||n===wa}function AM(n,e,t,i,s,r){let o=new Wr,a=new Cd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function v(S,E,I,U,H,X){let N=U.fog,Z=H.geometry,oe=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,j=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,G=e.get(S.envMap||oe,j),K=G&&G.mapping===_a?G.image.height:null,ie=f[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&mt("WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Be=J!==void 0?J.length:0,Oe=0;Z.morphAttributes.position!==void 0&&(Oe=1),Z.morphAttributes.normal!==void 0&&(Oe=2),Z.morphAttributes.color!==void 0&&(Oe=3);let ct,Qe,at,ce;if(ie){let Ee=cs[ie];ct=Ee.vertexShader,Qe=Ee.fragmentShader}else{ct=S.vertexShader,Qe=S.fragmentShader;let Ee=a.getVertexShaderStage(S),ze=a.getFragmentShaderStage(S);a.update(S,Ee,ze),at=Ee.id,ce=ze.id}let ge=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),He=H.isInstancedMesh===!0,ke=H.isBatchedMesh===!0,Ze=!!S.map,rt=!!S.matcap,de=!!G,Te=!!S.aoMap,be=!!S.lightMap,Se=!!S.bumpMap&&S.wireframe===!1,Ce=!!S.normalMap,De=!!S.displacementMap,Xe=!!S.emissiveMap,ae=!!S.metalnessMap,Je=!!S.roughnessMap,B=S.anisotropy>0,ht=S.clearcoat>0,ut=S.dispersion>0,P=S.retroreflectivity>0,M=S.iridescence>0,Y=S.sheen>0,q=S.transmission>0,re=B&&!!S.anisotropyMap,Me=ht&&!!S.clearcoatMap,Re=ht&&!!S.clearcoatNormalMap,fe=ht&&!!S.clearcoatRoughnessMap,me=M&&!!S.iridescenceMap,F=M&&!!S.iridescenceThicknessMap,le=Y&&!!S.sheenColorMap,ue=Y&&!!S.sheenRoughnessMap,_e=!!S.specularMap,ne=!!S.specularColorMap,pe=!!S.specularIntensityMap,Ne=q&&!!S.transmissionMap,D=q&&!!S.thicknessMap,xe=!!S.gradientMap,he=!!S.alphaMap,we=S.alphaTest>0,Pe=!!S.alphaHash,L=!!S.extensions,Q=Yi;S.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Q=n.toneMapping);let se={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:Qe,defines:S.defines,customVertexShaderID:at,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:ke,batchingColor:ke&&H._colorsTexture!==null,instancing:He,instancingColor:He&&H.instanceColor!==null,instancingMorph:He&&H.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ze,matcap:rt,envMap:de,envMapMode:de&&G.mapping,envMapCubeUVHeight:K,aoMap:Te,lightMap:be,bumpMap:Se,normalMap:Ce,displacementMap:De,emissiveMap:Xe,normalMapObjectSpace:Ce&&S.normalMapType===$p,normalMapTangentSpace:Ce&&S.normalMapType===Ta,packedNormalMap:Ce&&S.normalMapType===Ta&&TM(S.normalMap.format),metalnessMap:ae,roughnessMap:Je,anisotropy:B,anisotropyMap:re,clearcoat:ht,clearcoatMap:Me,clearcoatNormalMap:Re,clearcoatRoughnessMap:fe,dispersion:ut,retroreflection:P,iridescence:M,iridescenceMap:me,iridescenceThicknessMap:F,sheen:Y,sheenColorMap:le,sheenRoughnessMap:ue,specularMap:_e,specularColorMap:ne,specularIntensityMap:pe,transmission:q,transmissionMap:Ne,thicknessMap:D,gradientMap:xe,opaque:S.transparent===!1&&S.blending===no&&S.alphaToCoverage===!1,alphaMap:he,alphaTest:we,alphaHash:Pe,combine:S.combine,mapUv:Ze&&g(S.map.channel),aoMapUv:Te&&g(S.aoMap.channel),lightMapUv:be&&g(S.lightMap.channel),bumpMapUv:Se&&g(S.bumpMap.channel),normalMapUv:Ce&&g(S.normalMap.channel),displacementMapUv:De&&g(S.displacementMap.channel),emissiveMapUv:Xe&&g(S.emissiveMap.channel),metalnessMapUv:ae&&g(S.metalnessMap.channel),roughnessMapUv:Je&&g(S.roughnessMap.channel),anisotropyMapUv:re&&g(S.anisotropyMap.channel),clearcoatMapUv:Me&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Re&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:F&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(S.sheenRoughnessMap.channel),specularMapUv:_e&&g(S.specularMap.channel),specularColorMapUv:ne&&g(S.specularColorMap.channel),specularIntensityMapUv:pe&&g(S.specularIntensityMap.channel),transmissionMapUv:Ne&&g(S.transmissionMap.channel),thicknessMapUv:D&&g(S.thicknessMap.channel),alphaMapUv:he&&g(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ce||B),vertexNormals:!!Z.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(Ze||he),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||Z.attributes.normal===void 0&&Ce===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ze&&S.map.isVideoTexture===!0&&Bt.getTransfer(S.map.colorSpace)===Zt,decodeVideoTextureEmissive:Xe&&S.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(S.emissiveMap.colorSpace)===Zt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xn,flipSided:S.side===In,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:L&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&S.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function m(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)E.push(I),E.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(p(E,S),y(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function p(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function y(S,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function b(S){let E=f[S.type],I;if(E){let U=cs[E];I=d0.clone(U.uniforms)}else I=S.uniforms;return I}function _(S,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new xM(n,E,S,s),c.push(I),h.set(E,I)),I}function w(S){if(--S.usedTimes===0){let E=c.indexOf(S);c[E]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function x(S){a.remove(S)}function R(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:_,releaseProgram:w,releaseShaderCache:x,programs:c,dispose:R}}function EM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function RM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function L0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function D0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,v,m,p){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function l(u,f,g,v,m,p,y){y.reversedDepth===!0&&(m=-m);let b=a(u,f,g,v,m,p);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(u,f,g,v,m,p){let y=a(u,f,g,v,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||RM),i.length>1&&i.sort(f||L0),s.length>1&&s.sort(f||L0)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function PM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new D0,n.set(i,[o])):s>=r.length?(o=new D0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function CM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ve};break;case"SpotLight":t={position:new C,direction:new C,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function IM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var LM=0;function DM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function NM(n){let e=new CM,t=IM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new Nt,o=new Nt;function a(c){let h=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,b=0,_=0,w=0,x=0,R=0,S=0,E=0,I=0;c.sort(DM);for(let H=0,X=c.length;H<X;H++){let N=c[H],Z=N.color,oe=N.intensity,j=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Vs?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=Z.r*oe,d+=Z.g*oe,u+=Z.b*oe;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],oe);I++}else if(N.isSunLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ie=N.shadow,J=t.get(N);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=G;let Be=ie.getViewportCount();for(let Oe=0;Oe<Be;Oe++)i.sunShadowMatrix[v+Oe]=ie.getMatrix(Oe),i.sunShadowCascade[v+Oe]=ie._cascadeData[Oe];v+=Be,g++}i.sun[f]=K,f++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ie=N.shadow,J=t.get(N);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize=ie.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=K,m++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(Z).multiplyScalar(oe),K.distance=j,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[y]=K;let ie=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,ie.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[y]=ie.matrix,N.castShadow){let J=t.get(N);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize=ie.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=G,R++}y++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(Z).multiplyScalar(oe),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=K,b++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let ie=N.shadow,J=t.get(N);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize=ie.mapSize,J.shadowCameraNear=ie.camera.near,J.shadowCameraFar=ie.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=N.shadow.matrix,x++}i.point[p]=K,p++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(oe),K.groundColor.copy(N.groundColor).multiplyScalar(oe),i.hemi[_]=K,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==y||U.rectAreaLength!==b||U.hemiLength!==_||U.numSunShadows!==g||U.numDirectionalShadows!==w||U.numPointShadows!==x||U.numSpotShadows!==R||U.numSpotMaps!==S||U.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=y,U.rectAreaLength=b,U.hemiLength=_,U.numSunShadows=g,U.numDirectionalShadows=w,U.numPointShadows=x,U.numSpotShadows=R,U.numSpotMaps=S,U.numLightProbes=I,i.version=LM++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(_.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function N0(n){let e=new NM(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function UM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new N0(n),e.set(s,[a])):r>=o.length?(a=new N0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,OM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],kM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],U0=new Nt,Ea=new C,wd=new C;function zM(n,e,t){let i=new Ns,s=new Ae,r=new Ae,o=new un,a=new Kl,l=new jl,c={},h=t.maxTextureSize,d={[di]:In,[In]:di,[Xn]:Xn},u=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:FM,fragmentShader:BM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new z(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let p=this.type;this.render=function(x,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===Rp&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let E=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ui),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=p!==this.type;X&&R.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Z=>Z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Z=x.length;N<Z;N++){let oe=x[N],j=oe.shadow;if(j===void 0){mt("WebGLShadowMap:",oe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let G=j.getFrameExtents();s.multiply(G),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,j.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||X===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===to){if(oe.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new ui(s.x,s.y,{format:Vs,type:Zi,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),j.map.texture.name=oe.name+".shadowMap",j.map.depthTexture=new Us(s.x,s.y,Oi),j.map.depthTexture.name=oe.name+".shadowMapDepth",j.map.depthTexture.format=ss,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Vn,j.map.depthTexture.magFilter=Vn}else oe.isPointLight?(j.map=new ih(s.x),j.map.depthTexture=new Wl(s.x,$i)):(j.map=new ui(s.x,s.y),j.map.depthTexture=new Us(s.x,s.y,$i)),j.map.depthTexture.name=oe.name+".shadowMap",j.map.depthTexture.format=ss,this.type===lr?(j.map.depthTexture.compareFunction=K?eh:Qc,j.map.depthTexture.minFilter=Sn,j.map.depthTexture.magFilter=Sn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Vn,j.map.depthTexture.magFilter=Vn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ie=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();oe.isPointLight!==!0&&j.updateMatrices(oe,S);for(let J=0;J<ie;J++){let Be=j.getCamera(J);if(oe.isPointLight){let Oe=j.camera,ct=j.matrix,Qe=oe.distance||Oe.far;Qe!==Oe.far&&(Oe.far=Qe,Oe.updateProjectionMatrix()),Ea.setFromMatrixPosition(oe.matrixWorld),Oe.position.copy(Ea),wd.copy(Oe.position),wd.add(OM[J]),Oe.up.copy(kM[J]),Oe.lookAt(wd),Oe.updateMatrixWorld(),ct.makeTranslation(-Ea.x,-Ea.y,-Ea.z),U0.multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse),j._frustum.setFromProjectionMatrix(U0,Oe.coordinateSystem,Oe.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,J),n.clear();else{J===0&&(n.setRenderTarget(j.map),n.clear());let Oe=j.getViewport(J);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),H.viewport(o)}i=j.getFrustum(J),_(R,S,Be,oe,this.type)}j.isPointLightShadow!==!0&&this.type===to&&y(j,S),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,I,U)};function y(x,R){let S=e.update(v);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new ui(s.x,s.y,{format:Vs,type:Zi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(R,null,S,u,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(R,null,S,f,v,null)}function b(x,R,S,E){let I=null,U=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(U!==void 0)I=U;else if(I=S.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let H=I.uuid,X=R.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let Z=N[X];Z===void 0&&(Z=I.clone(),N[X]=Z,R.addEventListener("dispose",w)),I=Z}if(I.visible=R.visible,I.wireframe=R.wireframe,E===to?I.side=R.shadowSide!==null?R.shadowSide:R.side:I.side=R.shadowSide!==null?R.shadowSide:d[R.side],I.alphaMap=R.alphaMap,I.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,I.map=R.map,I.clipShadows=R.clipShadows,I.clippingPlanes=R.clippingPlanes,I.clipIntersection=R.clipIntersection,I.displacementMap=R.displacementMap,I.displacementScale=R.displacementScale,I.displacementBias=R.displacementBias,I.wireframeLinewidth=R.wireframeLinewidth,I.linewidth=R.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=n.properties.get(I);H.light=S}return I}function _(x,R,S,E,I){if(x.visible===!1)return;if(x.layers.test(R.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&I===to)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);let X=e.update(x),N=x.material;if(Array.isArray(N)){let Z=X.groups;for(let oe=0,j=Z.length;oe<j;oe++){let G=Z[oe],K=N[G.materialIndex];if(K&&K.visible){let ie=b(x,K,E,I);x.onBeforeShadow(n,x,R,S,X,ie,G),n.renderBufferDirect(S,null,X,ie,x,G),x.onAfterShadow(n,x,R,S,X,ie,G)}}}else if(N.visible){let Z=b(x,N,E,I);x.onBeforeShadow(n,x,R,S,X,Z,null),n.renderBufferDirect(S,null,X,Z,x,null),x.onAfterShadow(n,x,R,S,X,Z,null)}}let H=x.children;for(let X=0,N=H.length;X<N;X++)_(H[X],R,S,E,I)}function w(x){x.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],I=x.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function GM(n,e){function t(){let D=!1,xe=new un,he=null,we=new un(0,0,0,0);return{setMask:function(Pe){he!==Pe&&!D&&(n.colorMask(Pe,Pe,Pe,Pe),he=Pe)},setLocked:function(Pe){D=Pe},setClear:function(Pe,L,Q,se,Ee){Ee===!0&&(Pe*=se,L*=se,Q*=se),xe.set(Pe,L,Q,se),we.equals(xe)===!1&&(n.clearColor(Pe,L,Q,se),we.copy(xe))},reset:function(){D=!1,he=null,we.set(-1,0,0,0)}}}function i(){let D=!1,xe=!1,he=null,we=null,Pe=null;return{setReversed:function(L){if(xe!==L){let Q=e.get("EXT_clip_control");L?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),xe=L;let se=Pe;Pe=null,this.setClear(se)}},getReversed:function(){return xe},setTest:function(L){L?ge(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(L){he!==L&&!D&&(n.depthMask(L),he=L)},setFunc:function(L){if(xe&&(L=o0[L]),we!==L){switch(L){case Il:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=L}},setLocked:function(L){D=L},setClear:function(L){Pe!==L&&(Pe=L,xe&&(L=1-L),n.clearDepth(L))},reset:function(){D=!1,he=null,we=null,Pe=null,xe=!1}}}function s(){let D=!1,xe=null,he=null,we=null,Pe=null,L=null,Q=null,se=null,Ee=null;return{setTest:function(ze){D||(ze?ge(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(ze){xe!==ze&&!D&&(n.stencilMask(ze),xe=ze)},setFunc:function(ze,ot,xt){(he!==ze||we!==ot||Pe!==xt)&&(n.stencilFunc(ze,ot,xt),he=ze,we=ot,Pe=xt)},setOp:function(ze,ot,xt){(L!==ze||Q!==ot||se!==xt)&&(n.stencilOp(ze,ot,xt),L=ze,Q=ot,se=xt)},setLocked:function(ze){D=ze},setClear:function(ze){Ee!==ze&&(n.clearStencil(ze),Ee=ze)},reset:function(){D=!1,xe=null,he=null,we=null,Pe=null,L=null,Q=null,se=null,Ee=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,m=!1,p=null,y=null,b=null,_=null,w=null,x=null,R=null,S=new Ve(0,0,0),E=0,I=!1,U=null,H=null,X=null,N=null,Z=null,oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,G=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=G>=1):K.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=G>=2);let ie=null,J={},Be=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ct=new un().fromArray(Be),Qe=new un().fromArray(Oe);function at(D,xe,he,we){let Pe=new Uint8Array(4),L=n.createTexture();n.bindTexture(D,L),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<he;Q++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(xe+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return L}let ce={};ce[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(kr),Se(!1),Ce(Hu),ge(n.CULL_FACE),Te(Ui);function ge(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Le(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function He(D,xe){return u[D]!==xe?(n.bindFramebuffer(D,xe),u[D]=xe,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xe),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function ke(D,xe){let he=g,we=!1;if(D){he=f.get(xe),he===void 0&&(he=[],f.set(xe,he));let Pe=D.textures;if(he.length!==Pe.length||he[0]!==n.COLOR_ATTACHMENT0){for(let L=0,Q=Pe.length;L<Q;L++)he[L]=n.COLOR_ATTACHMENT0+L;he.length=Pe.length,we=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,we=!0);we&&n.drawBuffers(he)}function Ze(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let rt={[Fi]:n.FUNC_ADD,[Pp]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};rt[Ip]=n.MIN,rt[Lp]=n.MAX;let de={[pa]:n.ZERO,[io]:n.ONE,[Dp]:n.SRC_COLOR,[so]:n.SRC_ALPHA,[kp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[ma]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Vp]:n.CONSTANT_ALPHA,[Hp]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(D,xe,he,we,Pe,L,Q,se,Ee,ze){if(D===Ui){m===!0&&(Le(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),D!==fa){if(D!==p||ze!==I){if((y!==Fi||w!==Fi)&&(n.blendEquation(n.FUNC_ADD),y=Fi,w=Fi),ze)switch(D){case no:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wu:n.blendFunc(n.ONE,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",D);break}else switch(D){case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xu:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",D);break}b=null,_=null,x=null,R=null,S.set(0,0,0),E=0,p=D,I=ze}return}Pe=Pe||xe,L=L||he,Q=Q||we,(xe!==y||Pe!==w)&&(n.blendEquationSeparate(rt[xe],rt[Pe]),y=xe,w=Pe),(he!==b||we!==_||L!==x||Q!==R)&&(n.blendFuncSeparate(de[he],de[we],de[L],de[Q]),b=he,_=we,x=L,R=Q),(se.equals(S)===!1||Ee!==E)&&(n.blendColor(se.r,se.g,se.b,Ee),S.copy(se),E=Ee),p=D,I=!1}function be(D,xe){D.side===Xn?Le(n.CULL_FACE):ge(n.CULL_FACE);let he=D.side===In;xe&&(he=!he),Se(he),D.blending===no&&D.transparent===!1?Te(Ui):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;a.setTest(we),we&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){U!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),U=D)}function Ce(D){D!==Ap?(ge(n.CULL_FACE),D!==H&&(D===Hu?n.cullFace(n.BACK):D===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),H=D}function De(D){D!==X&&(j&&n.lineWidth(D),X=D)}function Xe(D,xe,he){D?(ge(n.POLYGON_OFFSET_FILL),(N!==xe||Z!==he)&&(N=xe,Z=he,o.getReversed()&&(xe=-xe),n.polygonOffset(xe,he))):Le(n.POLYGON_OFFSET_FILL)}function ae(D){D?ge(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function Je(D){D===void 0&&(D=n.TEXTURE0+oe-1),ie!==D&&(n.activeTexture(D),ie=D)}function B(D,xe,he){he===void 0&&(ie===null?he=n.TEXTURE0+oe-1:he=ie);let we=J[he];we===void 0&&(we={type:void 0,texture:void 0},J[he]=we),(we.type!==D||we.texture!==xe)&&(ie!==he&&(n.activeTexture(he),ie=he),n.bindTexture(D,xe||ce[D]),we.type=D,we.texture=xe)}function ht(){let D=J[ie];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function M(){try{n.texSubImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function Y(){try{n.texSubImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function Me(){try{n.texStorage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function Re(){try{n.texStorage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function fe(){try{n.texImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function me(){try{n.texImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function F(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function le(D,xe){d[D]!==xe&&(n.pixelStorei(D,xe),d[D]=xe)}function ue(D){ct.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function _e(D){Qe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Qe.copy(D))}function ne(D,xe){let he=c.get(xe);he===void 0&&(he=new WeakMap,c.set(xe,he));let we=he.get(D);we===void 0&&(we=n.getUniformBlockIndex(xe,D.name),he.set(D,we))}function pe(D,xe){let we=c.get(xe).get(D);l.get(xe)!==we&&(n.uniformBlockBinding(xe,we,D.__bindingPointIndex),l.set(xe,we))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,J={},u={},f=new WeakMap,g=[],v=null,m=!1,p=null,y=null,b=null,_=null,w=null,x=null,R=null,S=new Ve(0,0,0),E=0,I=!1,U=null,H=null,X=null,N=null,Z=null,ct.set(0,0,n.canvas.width,n.canvas.height),Qe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Le,bindFramebuffer:He,drawBuffers:ke,useProgram:Ze,setBlending:Te,setMaterial:be,setFlipSided:Se,setCullFace:Ce,setLineWidth:De,setPolygonOffset:Xe,setScissorTest:ae,activeTexture:Je,bindTexture:B,unbindTexture:ht,compressedTexImage2D:ut,compressedTexImage3D:P,texImage2D:fe,texImage3D:me,pixelStorei:le,getParameter:F,updateUBOMapping:ne,uniformBlockBinding:pe,texStorage2D:Me,texStorage3D:Re,texSubImage2D:M,texSubImage3D:Y,compressedTexSubImage2D:q,compressedTexSubImage3D:re,scissor:ue,viewport:_e,reset:Ne}}function VM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,M){return g?new OffscreenCanvas(P,M):Gr("canvas")}function m(P,M,Y){let q=1,re=ut(P);if((re.width>Y||re.height>Y)&&(q=Y/Math.max(re.width,re.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(q*re.width),Re=Math.floor(q*re.height);u===void 0&&(u=v(Me,Re));let fe=M?v(Me,Re):u;return fe.width=Me,fe.height=Re,fe.getContext("2d").drawImage(P,0,0,Me,Re),mt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Me+"x"+Re+")."),fe}else return"data"in P&&mt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function p(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,M,Y,q,re,Me=!1){if(P!==null){if(n[P]!==void 0)return n[P];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;q&&(Re=e.get("EXT_texture_norm16"),Re||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=M;if(M===n.RED&&(Y===n.FLOAT&&(fe=n.R32F),Y===n.HALF_FLOAT&&(fe=n.R16F),Y===n.UNSIGNED_BYTE&&(fe=n.R8),Y===n.UNSIGNED_SHORT&&Re&&(fe=Re.R16_EXT),Y===n.SHORT&&Re&&(fe=Re.R16_SNORM_EXT)),M===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.R8UI),Y===n.UNSIGNED_SHORT&&(fe=n.R16UI),Y===n.UNSIGNED_INT&&(fe=n.R32UI),Y===n.BYTE&&(fe=n.R8I),Y===n.SHORT&&(fe=n.R16I),Y===n.INT&&(fe=n.R32I)),M===n.RG&&(Y===n.FLOAT&&(fe=n.RG32F),Y===n.HALF_FLOAT&&(fe=n.RG16F),Y===n.UNSIGNED_BYTE&&(fe=n.RG8),Y===n.UNSIGNED_SHORT&&Re&&(fe=Re.RG16_EXT),Y===n.SHORT&&Re&&(fe=Re.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.RG8UI),Y===n.UNSIGNED_SHORT&&(fe=n.RG16UI),Y===n.UNSIGNED_INT&&(fe=n.RG32UI),Y===n.BYTE&&(fe=n.RG8I),Y===n.SHORT&&(fe=n.RG16I),Y===n.INT&&(fe=n.RG32I)),M===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),Y===n.UNSIGNED_INT&&(fe=n.RGB32UI),Y===n.BYTE&&(fe=n.RGB8I),Y===n.SHORT&&(fe=n.RGB16I),Y===n.INT&&(fe=n.RGB32I)),M===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),Y===n.UNSIGNED_INT&&(fe=n.RGBA32UI),Y===n.BYTE&&(fe=n.RGBA8I),Y===n.SHORT&&(fe=n.RGBA16I),Y===n.INT&&(fe=n.RGBA32I)),M===n.RGB&&(Y===n.UNSIGNED_SHORT&&Re&&(fe=Re.RGB16_EXT),Y===n.SHORT&&Re&&(fe=Re.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),M===n.RGBA){let me=Me?Vo:Bt.getTransfer(re);Y===n.FLOAT&&(fe=n.RGBA32F),Y===n.HALF_FLOAT&&(fe=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(fe=me===Zt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Re&&(fe=Re.RGBA16_EXT),Y===n.SHORT&&Re&&(fe=Re.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function w(P,M){let Y;return P?M===null||M===$i||M===oo?Y=n.DEPTH24_STENCIL8:M===Oi?Y=n.DEPTH32F_STENCIL8:M===ro&&(Y=n.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===oo?Y=n.DEPTH_COMPONENT24:M===Oi?Y=n.DEPTH_COMPONENT32F:M===ro&&(Y=n.DEPTH_COMPONENT16),Y}function x(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Vn&&P.minFilter!==Sn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function R(P){let M=P.target;M.removeEventListener("dispose",R),E(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function S(P){let M=P.target;M.removeEventListener("dispose",S),U(M)}function E(P){let M=i.get(P);if(M.__webglInit===void 0)return;let Y=P.source,q=f.get(Y);if(q){let re=q[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&I(P),Object.keys(q).length===0&&f.delete(Y)}i.remove(P)}function I(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let Y=P.source,q=f.get(Y);delete q[M.__cacheKey],o.memory.textures--}function U(P){let M=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let re=0;re<M.__webglFramebuffer[q].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[q][re]);else n.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)n.deleteFramebuffer(M.__webglFramebuffer[q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=P.textures;for(let q=0,re=Y.length;q<re;q++){let Me=i.get(Y[q]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(Y[q])}i.remove(P)}let H=0;function X(){H=0}function N(){return H}function Z(P){H=P}function oe(){let P=H;return P>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function j(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function G(P,M){let Y=i.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let q=P.image;if(q===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(Y,P,M);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+M)}function K(P,M){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Le(Y,P,M);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+M)}function ie(P,M){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Le(Y,P,M);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+M)}function J(P,M){let Y=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&Y.__version!==P.version){He(Y,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+M)}let Be={[Xi]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},Oe={[Vn]:n.NEAREST,[qp]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},ct={[Jp]:n.NEVER,[t0]:n.ALWAYS,[Kp]:n.LESS,[Qc]:n.LEQUAL,[jp]:n.EQUAL,[eh]:n.GEQUAL,[Qp]:n.GREATER,[e0]:n.NOTEQUAL};function Qe(P,M){if(M.type===Oi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Sn||M.magFilter===mc||M.magFilter===ya||M.magFilter===Bi||M.minFilter===Sn||M.minFilter===mc||M.minFilter===ya||M.minFilter===Bi)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Be[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Be[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Be[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Oe[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Oe[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vn||M.minFilter!==ya&&M.minFilter!==Bi||M.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function at(P,M){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",R));let q=M.source,re=f.get(q);re===void 0&&(re={},f.set(q,re));let Me=j(M);if(Me!==P.__cacheKey){re[Me]===void 0&&(re[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),re[Me].usedTimes++;let Re=re[P.__cacheKey];Re!==void 0&&(re[P.__cacheKey].usedTimes--,Re.usedTimes===0&&I(M)),P.__cacheKey=Me,P.__webglTexture=re[Me].texture}return Y}function ce(P,M,Y){return Math.floor(Math.floor(P/Y)/M)}function ge(P,M,Y,q){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,Y,q,M.data);else{Me.sort((le,ue)=>le.start-ue.start);let Re=0;for(let le=1;le<Me.length;le++){let ue=Me[Re],_e=Me[le],ne=ue.start+ue.count,pe=ce(_e.start,M.width,4),Ne=ce(ue.start,M.width,4);_e.start<=ne+1&&pe===Ne&&ce(_e.start+_e.count-1,M.width,4)===pe?ue.count=Math.max(ue.count,_e.start+_e.count-ue.start):(++Re,Me[Re]=_e)}Me.length=Re+1;let fe=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),F=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let le=0,ue=Me.length;le<ue;le++){let _e=Me[le],ne=Math.floor(_e.start/4),pe=Math.ceil(_e.count/4),Ne=ne%M.width,D=Math.floor(ne/M.width),xe=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ne,D,xe,he,Y,q,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,F)}}function Le(P,M,Y){let q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=n.TEXTURE_3D);let re=at(P,M),Me=M.source;t.bindTexture(q,P.__webglTexture,n.TEXTURE0+Y);let Re=i.get(Me);if(Me.version!==Re.__version||re===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let he=Bt.getPrimaries(Bt.workingColorSpace),we=M.colorSpace===xs?null:Bt.getPrimaries(M.colorSpace),Pe=M.colorSpace===xs||he===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let me=m(M.image,!1,s.maxTextureSize);me=ht(M,me);let F=r.convert(M.format,M.colorSpace),le=r.convert(M.type),ue=_(M.internalFormat,F,le,M.normalized,M.colorSpace,M.isVideoTexture);Qe(q,M);let _e,ne=M.mipmaps,pe=M.isVideoTexture!==!0,Ne=Re.__version===void 0||re===!0,D=Me.dataReady,xe=x(M,me);if(M.isDepthTexture)ue=w(M.format===Gs,M.type),Ne&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ue,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ue,me.width,me.height,0,F,le,null));else if(M.isDataTexture)if(ne.length>0){pe&&Ne&&t.texStorage2D(n.TEXTURE_2D,xe,ue,ne[0].width,ne[0].height);for(let he=0,we=ne.length;he<we;he++)_e=ne[he],pe?D&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,_e.width,_e.height,F,le,_e.data):t.texImage2D(n.TEXTURE_2D,he,ue,_e.width,_e.height,0,F,le,_e.data);M.generateMipmaps=!1}else pe?(Ne&&t.texStorage2D(n.TEXTURE_2D,xe,ue,me.width,me.height),D&&ge(M,me,F,le)):t.texImage2D(n.TEXTURE_2D,0,ue,me.width,me.height,0,F,le,me.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,ue,ne[0].width,ne[0].height,me.depth);for(let he=0,we=ne.length;he<we;he++)if(_e=ne[he],M.format!==pi)if(F!==null)if(pe){if(D)if(M.layerUpdates.size>0){let Pe=fd(_e.width,_e.height,M.format,M.type);for(let L of M.layerUpdates){let Q=_e.data.subarray(L*Pe/_e.data.BYTES_PER_ELEMENT,(L+1)*Pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,L,_e.width,_e.height,1,F,Q)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,_e.width,_e.height,me.depth,F,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,ue,_e.width,_e.height,me.depth,0,_e.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,_e.width,_e.height,me.depth,F,le,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,ue,_e.width,_e.height,me.depth,0,F,le,_e.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&Ne&&t.texStorage2D(n.TEXTURE_2D,xe,ue,ne[0].width,ne[0].height);for(let he=0,we=ne.length;he<we;he++)_e=ne[he],M.format!==pi?F!==null?pe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,_e.width,_e.height,F,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,he,ue,_e.width,_e.height,0,_e.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?D&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,_e.width,_e.height,F,le,_e.data):t.texImage2D(n.TEXTURE_2D,he,ue,_e.width,_e.height,0,F,le,_e.data)}else if(M.isDataArrayTexture)if(pe){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,ue,me.width,me.height,me.depth),D)if(M.layerUpdates.size>0){let he=fd(me.width,me.height,M.format,M.type);for(let we of M.layerUpdates){let Pe=me.data.subarray(we*he/me.data.BYTES_PER_ELEMENT,(we+1)*he/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,me.width,me.height,1,F,le,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,F,le,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,me.width,me.height,me.depth,0,F,le,me.data);else if(M.isData3DTexture)pe?(Ne&&t.texStorage3D(n.TEXTURE_3D,xe,ue,me.width,me.height,me.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,F,le,me.data)):t.texImage3D(n.TEXTURE_3D,0,ue,me.width,me.height,me.depth,0,F,le,me.data);else if(M.isFramebufferTexture){if(Ne)if(pe)t.texStorage2D(n.TEXTURE_2D,xe,ue,me.width,me.height);else{let he=me.width,we=me.height;for(let Pe=0;Pe<xe;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,ue,he,we,0,F,le,null),he>>=1,we>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let he=n.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),me.parentNode!==he){he.appendChild(me),d.add(M),he.onpaint=we=>{let Pe=we.changedElements;for(let L of d)Pe.includes(L.image)&&(L.needsUpdate=!0)},he.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{let Pe=n.RGBA,L=n.RGBA,Q=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Pe,L,Q,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(pe&&Ne){let he=ut(ne[0]);t.texStorage2D(n.TEXTURE_2D,xe,ue,he.width,he.height)}for(let he=0,we=ne.length;he<we;he++)_e=ne[he],pe?D&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,F,le,_e):t.texImage2D(n.TEXTURE_2D,he,ue,F,le,_e);M.generateMipmaps=!1}else if(pe){if(Ne){let he=ut(me);t.texStorage2D(n.TEXTURE_2D,xe,ue,he.width,he.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,F,le,me)}else t.texImage2D(n.TEXTURE_2D,0,ue,F,le,me);p(M)&&y(q),Re.__version=Me.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function He(P,M,Y){if(M.image.length!==6)return;let q=at(P,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let Me=i.get(re);if(re.version!==Me.__version||q===!0){t.activeTexture(n.TEXTURE0+Y);let Re=Bt.getPrimaries(Bt.workingColorSpace),fe=M.colorSpace===xs?null:Bt.getPrimaries(M.colorSpace),me=M.colorSpace===xs||Re===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let F=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let L=0;L<6;L++)!F&&!le?ue[L]=m(M.image[L],!0,s.maxCubemapSize):ue[L]=le?M.image[L].image:M.image[L],ue[L]=ht(M,ue[L]);let _e=ue[0],ne=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),Ne=_(M.internalFormat,ne,pe,M.normalized,M.colorSpace),D=M.isVideoTexture!==!0,xe=Me.__version===void 0||q===!0,he=re.dataReady,we=x(M,_e);Qe(n.TEXTURE_CUBE_MAP,M);let Pe;if(F){D&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ne,_e.width,_e.height);for(let L=0;L<6;L++){Pe=ue[L].mipmaps;for(let Q=0;Q<Pe.length;Q++){let se=Pe[Q];M.format!==pi?ne!==null?D?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q,0,0,se.width,se.height,ne,se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q,Ne,se.width,se.height,0,se.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q,0,0,se.width,se.height,ne,pe,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q,Ne,se.width,se.height,0,ne,pe,se.data)}}}else{if(Pe=M.mipmaps,D&&xe){Pe.length>0&&we++;let L=ut(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ne,L.width,L.height)}for(let L=0;L<6;L++)if(le){D?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,ue[L].width,ue[L].height,ne,pe,ue[L].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ne,ue[L].width,ue[L].height,0,ne,pe,ue[L].data);for(let Q=0;Q<Pe.length;Q++){let Ee=Pe[Q].image[L].image;D?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q+1,0,0,Ee.width,Ee.height,ne,pe,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q+1,Ne,Ee.width,Ee.height,0,ne,pe,Ee.data)}}else{D?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,ne,pe,ue[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ne,ne,pe,ue[L]);for(let Q=0;Q<Pe.length;Q++){let se=Pe[Q];D?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q+1,0,0,ne,pe,se.image[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,Q+1,Ne,ne,pe,se.image[L])}}}p(M)&&y(n.TEXTURE_CUBE_MAP),Me.__version=re.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ke(P,M,Y,q,re,Me){let Re=r.convert(Y.format,Y.colorSpace),fe=r.convert(Y.type),me=_(Y.internalFormat,Re,fe,Y.normalized,Y.colorSpace),F=i.get(M),le=i.get(Y);if(le.__renderTarget=M,!F.__hasExternalTextures){let ue=Math.max(1,M.width>>Me),_e=Math.max(1,M.height>>Me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Me,me,ue,_e,M.depth,0,Re,fe,null):t.texImage2D(re,Me,me,ue,_e,0,Re,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Je(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,re,le.__webglTexture,0,ae(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,re,le.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(P,M,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let q=M.depthTexture,re=q&&q.isDepthTexture?q.type:null,Me=w(M.stencilBuffer,re),Re=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Je(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(M),Me,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(M),Me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{let q=M.textures;for(let re=0;re<q.length;re++){let Me=q[re],Re=r.convert(Me.format,Me.colorSpace),fe=r.convert(Me.type),me=_(Me.internalFormat,Re,fe,Me.normalized,Me.colorSpace);Je(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(M),me,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(M),me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,me,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(P,M,Y){let q=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(M.depthTexture);if(re.__renderTarget=M,(!re.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q){if(re.__webglInit===void 0&&(re.__webglInit=!0,M.depthTexture.addEventListener("dispose",R)),re.__webglTexture===void 0){re.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,M.depthTexture);let F=r.convert(M.depthTexture.format),le=r.convert(M.depthTexture.type),ue;M.depthTexture.format===ss?ue=n.DEPTH_COMPONENT24:M.depthTexture.format===Gs&&(ue=n.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,M.width,M.height,0,F,le,null)}}else G(M.depthTexture,0);let Me=re.__webglTexture,Re=ae(M),fe=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,me=M.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ss)Je(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,Me,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,Me,0);else if(M.depthTexture.format===Gs)Je(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,Me,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(P){let M=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",re)};q.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=q}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let q=0;q<6;q++)rt(M.__webglFramebuffer[q],P,q);else{let q=P.texture.mipmaps;q&&q.length>0?rt(M.__webglFramebuffer[0],P,0):rt(M.__webglFramebuffer,P,0)}else if(Y){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=n.createRenderbuffer(),Ze(M.__webglDepthbuffer[q],P,!1);else{let re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Me)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ze(M.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(P,M,Y){let q=i.get(P);M!==void 0&&ke(q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&de(P)}function be(P){let M=P.texture,Y=i.get(P),q=i.get(M);P.addEventListener("dispose",S);let re=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=M.version,o.memory.textures++),Me){Y.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[fe]=[];for(let me=0;me<M.mipmaps.length;me++)Y.__webglFramebuffer[fe][me]=n.createFramebuffer()}else Y.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)Y.__webglFramebuffer[fe]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Re)for(let fe=0,me=re.length;fe<me;fe++){let F=i.get(re[fe]);F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Je(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){let me=re[fe];Y.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]);let F=r.convert(me.format,me.colorSpace),le=r.convert(me.type),ue=_(me.internalFormat,F,le,me.normalized,me.colorSpace,P.isXRRenderTarget===!0),_e=ae(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ue,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)ke(Y.__webglFramebuffer[fe][me],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else ke(Y.__webglFramebuffer[fe],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(M)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,me=re.length;fe<me;fe++){let F=re[fe],le=i.get(F),ue=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,le.__webglTexture),Qe(ue,F),ke(Y.__webglFramebuffer,P,F,n.COLOR_ATTACHMENT0+fe,ue,0),p(F)&&y(ue)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,q.__webglTexture),Qe(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)ke(Y.__webglFramebuffer[me],P,M,n.COLOR_ATTACHMENT0,fe,me);else ke(Y.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,fe,0);p(M)&&y(fe),t.unbindTexture()}P.depthBuffer&&de(P)}function Se(P){let M=P.textures;for(let Y=0,q=M.length;Y<q;Y++){let re=M[Y];if(p(re)){let Me=b(P),Re=i.get(re).__webglTexture;t.bindTexture(Me,Re),y(Me),t.unbindTexture()}}}let Ce=[],De=[];function Xe(P){if(P.samples>0){if(Je(P)===!1){let M=P.textures,Y=P.width,q=P.height,re=n.COLOR_BUFFER_BIT,Me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),fe=M.length>1;if(fe)for(let F=0;F<M.length;F++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let me=P.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let F=0;F<M.length;F++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[F]);let le=i.get(M[F]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,Y,q,0,0,Y,q,re,n.NEAREST),l===!0&&(Ce.length=0,De.length=0,Ce.push(n.COLOR_ATTACHMENT0+F),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(Ce.push(Me),De.push(Me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let F=0;F<M.length;F++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,Re.__webglColorRenderbuffer[F]);let le=i.get(M[F]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ae(P){return Math.min(s.maxSamples,P.samples)}function Je(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function B(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function ht(P,M){let Y=P.colorSpace,q=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Go&&Y!==xs&&(Bt.getTransfer(Y)===Zt?(q!==pi||re!==fi)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",Y)),M}function ut(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=X,this.getTextureUnits=N,this.setTextureUnits=Z,this.setTexture2D=G,this.setTexture2DArray=K,this.setTexture3D=ie,this.setTextureCube=J,this.rebindTextures=Te,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function HM(n,e){function t(i,s=xs){let r,o=Bt.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ed)return n.BYTE;if(i===td)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===rd)return n.RGB;if(i===pi)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===va||i===Sa||i===Ma||i===ba)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===wc||i===Tc||i===Ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Rc||i===Pc||i===Cc||i===Ic||i===xa||i===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Rc)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cc)return r.COMPRESSED_R11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc||i===Bc||i===Oc||i===kc||i===zc||i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===$c||i===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===Kc||i===wa||i===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var WM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wn({vertexShader:WM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends rs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ld,p={},y=t.getContextAttributes(),b=null,_=null,w=[],x=[],R=new Ae,S=null,E=null,I=new Gn;I.viewport=new un;let U=new Gn;U.viewport=new un;let H=[I,U],X=new hc,N=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ge=w[ce];return ge===void 0&&(ge=new Xr,w[ce]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ce){let ge=w[ce];return ge===void 0&&(ge=new Xr,w[ce]=ge),ge.getGripSpace()},this.getHand=function(ce){let ge=w[ce];return ge===void 0&&(ge=new Xr,w[ce]=ge),ge.getHandSpace()};function oe(ce){let ge=x.indexOf(ce.inputSource);if(ge===-1)return;let Le=w[ge];Le!==void 0&&(Le.update(ce.inputSource,ce.frame,c||o),Le.dispatchEvent({type:ce.type,data:ce.inputSource}))}function j(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",G);for(let ce=0;ce<w.length;ce++){let ge=x[ce];ge!==null&&(x[ce]=null,w[ce].disconnect(ge))}N=null,Z=null,m.reset();for(let ce in p)delete p[ce];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,_=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),E!==null){let ce=E.camera;ce.fov=E.fov,ce.zoom=E.zoom,ce.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,i.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,i.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",j),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,He=null,ke=null;y.depth&&(ke=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?Gs:ss,He=y.stencil?oo:$i);let Ze={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ui(u.textureWidth,u.textureHeight,{format:pi,type:fi,depthTexture:new Us(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ui(f.framebufferWidth,f.framebufferHeight,{format:pi,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(ce){for(let ge=0;ge<ce.removed.length;ge++){let Le=ce.removed[ge],He=x.indexOf(Le);He>=0&&(x[He]=null,w[He].disconnect(Le))}for(let ge=0;ge<ce.added.length;ge++){let Le=ce.added[ge],He=x.indexOf(Le);if(He===-1){for(let Ze=0;Ze<w.length;Ze++)if(Ze>=x.length){x.push(Le),He=Ze;break}else if(x[Ze]===null){x[Ze]=Le,He=Ze;break}if(He===-1)break}let ke=w[He];ke&&ke.connect(Le)}}let K=new C,ie=new C;function J(ce,ge,Le){K.setFromMatrixPosition(ge.matrixWorld),ie.setFromMatrixPosition(Le.matrixWorld);let He=K.distanceTo(ie),ke=ge.projectionMatrix.elements,Ze=Le.projectionMatrix.elements,rt=ke[14]/(ke[10]-1),de=ke[14]/(ke[10]+1),Te=(ke[9]+1)/ke[5],be=(ke[9]-1)/ke[5],Se=(ke[8]-1)/ke[0],Ce=(Ze[8]+1)/Ze[0],De=rt*Se,Xe=rt*Ce,ae=He/(-Se+Ce),Je=ae*-Se;if(ge.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Je),ce.translateZ(ae),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),ke[10]===-1)ce.projectionMatrix.copy(ge.projectionMatrix),ce.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let B=rt+ae,ht=de+ae,ut=De-Je,P=Xe+(He-Je),M=Te*de/ht*B,Y=be*de/ht*B;ce.projectionMatrix.makePerspective(ut,P,M,Y,B,ht),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Be(ce,ge){ge===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ge.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let ge=ce.near,Le=ce.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),X.near=U.near=I.near=ge,X.far=U.far=I.far=Le,(N!==X.near||Z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,Z=X.far),X.layers.mask=ce.layers.mask|6,I.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let He=ce.parent,ke=X.cameras;Be(X,He);for(let Ze=0;Ze<ke.length;Ze++)Be(ke[Ze],He);ke.length===2?J(X,I,U):X.projectionMatrix.copy(I.projectionMatrix),E===null&&ce.isPerspectiveCamera&&(E={camera:ce,fov:ce.fov,zoom:ce.zoom}),Oe(ce,X,He)};function Oe(ce,ge,Le){Le===null?ce.matrix.copy(ge.matrixWorld):(ce.matrix.copy(Le.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ge.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ge.projectionMatrix),ce.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=tr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ce){l=ce,u!==null&&(u.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(ce){return p[ce]};let ct=null;function Qe(ce,ge){if(h=ge.getViewerPose(c||o),g=ge,h!==null){let Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let He=!1;Le.length!==X.cameras.length&&(X.cameras.length=0,He=!0);for(let de=0;de<Le.length;de++){let Te=Le[de],be=null;if(f!==null)be=f.getViewport(Te);else{let Ce=d.getViewSubImage(u,Te);be=Ce.viewport,de===0&&(e.setRenderTargetTextures(_,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(_))}let Se=H[de];Se===void 0&&(Se=new Gn,Se.layers.enable(de),Se.viewport=new un,H[de]=Se),Se.matrix.fromArray(Te.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Te.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(be.x,be.y,be.width,be.height),de===0&&(X.matrix.copy(Se.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),He===!0&&X.cameras.push(Se)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let de=d.getDepthInformation(Le[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let de=0;de<Le.length;de++){let Te=Le[de].camera;if(Te){let be=p[Te];be||(be=new Jo,p[Te]=be);let Se=d.getCameraImage(Te);be.sourceTexture=Se}}}}for(let Le=0;Le<w.length;Le++){let He=x[Le],ke=w[Le];He!==null&&ke!==void 0&&ke.update(He,ge,c||o)}ct&&ct(ce,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}let at=new F0;at.setAnimationLoop(Qe),this.setAnimationLoop=function(ce){ct=ce},this.dispose=function(){}}},qM=new Nt,V0=new Rt;V0.set(-1,0,0,0,1,0,0,0,1);function YM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,hd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===In&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===In&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(qM.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(V0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $M(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let x=w.program;i.uniformBlockBinding(_,x)}function c(_,w){let x=s[_.id];x===void 0&&(m(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",y));let R=w.program;i.updateUBOMapping(_,R);let S=e.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let w=d();_.__bindingPointIndex=w;let x=n.createBuffer(),R=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return _t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let w=s[_.id],x=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,E=x.length;S<E;S++){let I=x[S];if(Array.isArray(I))for(let U=0,H=I.length;U<H;U++)f(I[U],S,U,R);else f(I,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,w,x,R){if(v(_,w,x,R)===!0){let S=_.__offset,E=_.value;if(Array.isArray(E)){let I=0;for(let U=0;U<E.length;U++){let H=E[U],X=p(H);g(H,_.__data,I),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function g(_,w,x){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,x)}function v(_,w,x,R){let S=_.value,E=w+"_"+x;if(R[E]===void 0)return typeof S=="number"||typeof S=="boolean"?R[E]=S:ArrayBuffer.isView(S)?R[E]=S.slice():R[E]=S.clone(),!0;{let I=R[E];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return R[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function m(_){let w=_.uniforms,x=0,R=16;for(let E=0,I=w.length;E<I;E++){let U=Array.isArray(w[E])?w[E]:[w[E]];for(let H=0,X=U.length;H<X;H++){let N=U[H],Z=Array.isArray(N.value)?N.value:[N.value];for(let oe=0,j=Z.length;oe<j;oe++){let G=Z[oe],K=p(G),ie=x%R,J=ie%K.boundary,Be=ie+J;x+=J,Be!==0&&R-Be<K.storage&&(x+=R-Be),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=K.storage}}}let S=x%R;return S>0&&(x+=R-S),_.__size=x,_.__cache={},this}function p(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",_),w}function y(_){let w=_.target;w.removeEventListener("dispose",y);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function b(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:b}}var ZM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function JM(){return ls===null&&(ls=new ir(ZM,16,16,Vs,Zi),ls.name="DFG_LUT",ls.minFilter=Sn,ls.magFilter=Sn,ls.wrapS=oi,ls.wrapT=oi,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var sh=class{constructor(e={}){let{canvas:t=i0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=fi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=f,m=new Set([bc,Mc,Sc]),p=new Set([fi,$i,ro,oo,_c,yc]),y=new Uint32Array(4),b=new Int32Array(4),_=new C,w=null,x=null,R=[],S=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,H=null,X=null,N=null,Z=null;this._outputColorSpace=Ht;let oe=0,j=0,G=null,K=-1,ie=null,J=new un,Be=new un,Oe=null,ct=new Ve(0),Qe=0,at=t.width,ce=t.height,ge=1,Le=null,He=null,ke=new un(0,0,at,ce),Ze=new un(0,0,at,ce),rt=!1,de=new Ns,Te=!1,be=!1,Se=new Nt,Ce=new C,De=new un,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Je(){return G===null?ge:1}let B=i;function ht(T,V){return t.getContext(T,V)}let ut,P,M,Y,q,re,Me,Re,fe,me,F,le,ue,_e,ne,pe,Ne,D,xe,he,we,Pe,L;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ot,!1),B===null){let V="webgl2";if(B=ht(V,T),B===null)throw ht(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Q()}catch(T){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),_t("WebGLRenderer: "+T.message),T}function Q(){ut=new iS(B),ut.init(),we=new HM(B,ut),P=new Yv(B,ut,e,we),M=new GM(B,ut),P.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),X=B.createFramebuffer(),N=B.createFramebuffer(),Z=B.createFramebuffer(),Y=new oS(B),q=new EM,re=new VM(B,ut,M,q,P,we,Y),Me=new nS(I),Re=new l1(B),Pe=new Xv(B,Re),fe=new sS(B,Re,Y,Pe),me=new lS(B,fe,Re,Pe,Y),D=new aS(B,P,re),ne=new $v(q),F=new AM(I,Me,ut,P,Pe,ne),le=new YM(I,q),ue=new PM,_e=new UM(ut),Ne=new Wv(I,Me,M,me,g,l),pe=new zM(I,me,P),L=new $M(B,Y,P,M),xe=new qv(B,ut,Y),he=new rS(B,ut,Y),Y.programs=F.programs,I.capabilities=P,I.extensions=ut,I.properties=q,I.renderLists=ue,I.shadowMap=pe,I.state=M,I.info=Y}v!==fi&&(E=new hS(v,t.width,t.height,a,s,r));let se=new Dd(I,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(at,ce,!1))},this.getSize=function(T){return T.set(at,ce)},this.setSize=function(T,V,$=!0){if(se.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=T,ce=V,t.width=Math.floor(T*ge),t.height=Math.floor(V*ge),$===!0&&(t.style.width=T+"px",t.style.height=V+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(at*ge,ce*ge).floor()},this.setDrawingBufferSize=function(T,V,$){at=T,ce=V,ge=$,t.width=Math.floor(T*$),t.height=Math.floor(V*$),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(v===fi){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,V,$,ee){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,V,$,ee),M.viewport(J.copy(ke).multiplyScalar(ge).round())},this.getScissor=function(T){return T.copy(Ze)},this.setScissor=function(T,V,$,ee){T.isVector4?Ze.set(T.x,T.y,T.z,T.w):Ze.set(T,V,$,ee),M.scissor(Be.copy(Ze).multiplyScalar(ge).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){M.setScissorTest(rt=T)},this.setOpaqueSort=function(T){Le=T},this.setTransparentSort=function(T){He=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,$=!0){let ee=0;if(T){let te=!1;if(G!==null){let Ge=G.texture.format;te=m.has(Ge)}if(te){let Ge=G.texture.type,Ke=p.has(Ge),We=Ne.getClearColor(),et=Ne.getClearAlpha(),nt=We.r,Mt=We.g,wt=We.b;Ke?(y[0]=nt,y[1]=Mt,y[2]=wt,y[3]=et,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=nt,b[1]=Mt,b[2]=wt,b[3]=et,B.clearBufferiv(B.COLOR,0,b))}else ee|=B.COLOR_BUFFER_BIT}V&&(ee|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),Ne.dispose(),ue.dispose(),_e.dispose(),q.dispose(),Me.dispose(),me.dispose(),Pe.dispose(),L.dispose(),F.dispose(),se.dispose(),se.removeEventListener("sessionstart",hn),se.removeEventListener("sessionend",qt),_n.stop()};function Ee(T){T.preventDefault(),ad("WebGLRenderer: Context Lost."),U=!0}function ze(){ad("WebGLRenderer: Context Restored."),U=!1;let T=Y.autoReset,V=pe.enabled,$=pe.autoUpdate,ee=pe.needsUpdate,te=pe.type;Q(),Y.autoReset=T,pe.enabled=V,pe.autoUpdate=$,pe.needsUpdate=ee,pe.type=te}function ot(T){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let V=T.target;V.removeEventListener("dispose",xt),Ut(V)}function Ut(T){Xt(T),q.remove(T)}function Xt(T){let V=q.get(T).programs;V!==void 0&&(V.forEach(function($){F.releaseProgram($)}),T.isShaderMaterial&&F.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,$,ee,te,Ge){V===null&&(V=Xe);let Ke=te.isMesh&&te.matrixWorld.determinantAffine()<0,We=Ei(T,V,$,ee,te);M.setMaterial(ee,Ke);let et=$.index,nt=1;if(ee.wireframe===!0){if(et=fe.getWireframeAttribute($),et===void 0)return;nt=2}let Mt=$.drawRange,wt=$.attributes.position,tt=Mt.start*nt,Ft=(Mt.start+Mt.count)*nt;Ge!==null&&(tt=Math.max(tt,Ge.start*nt),Ft=Math.min(Ft,(Ge.start+Ge.count)*nt)),et!==null?(tt=Math.max(tt,0),Ft=Math.min(Ft,et.count)):wt!=null&&(tt=Math.max(tt,0),Ft=Math.min(Ft,wt.count));let rn=Ft-tt;if(rn<0||rn===1/0)return;Pe.setup(te,ee,We,$,et);let Jt,Gt=xe;if(et!==null&&(Jt=Re.get(et),Gt=he,Gt.setIndex(Jt)),te.isMesh)ee.wireframe===!0?(M.setLineWidth(ee.wireframeLinewidth*Je()),Gt.setMode(B.LINES)):Gt.setMode(B.TRIANGLES);else if(te.isLine){let yn=ee.linewidth;yn===void 0&&(yn=1),M.setLineWidth(yn*Je()),te.isLineSegments?Gt.setMode(B.LINES):te.isLineLoop?Gt.setMode(B.LINE_LOOP):Gt.setMode(B.LINE_STRIP)}else te.isPoints?Gt.setMode(B.POINTS):te.isSprite&&Gt.setMode(B.TRIANGLES);if(te.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Gt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let yn=te._multiDrawStarts,je=te._multiDrawCounts,wn=te._multiDrawCount,Dt=et?Re.get(et).bytesPerElement:1,k=q.get(ee).currentProgram.getUniforms();for(let ye=0;ye<wn;ye++)k.setValue(B,"_gl_DrawID",ye),Gt.render(yn[ye]/Dt,je[ye])}else if(te.isInstancedMesh)Gt.renderInstances(tt,rn,te.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,je=Math.min($.instanceCount,yn);Gt.renderInstances(tt,rn,je)}else Gt.render(tt,rn)};function $t(T,V,$,ee){H!==null&&T.isNodeMaterial&&H.setObject(ee,T),Te===!0&&ne.setState(T,$,!1),T.transparent===!0&&T.side===Xn&&T.forceSinglePass===!1?(T.side=In,T.needsUpdate=!0,ei(T,V,ee),T.side=di,T.needsUpdate=!0,ei(T,V,ee),T.side=Xn):ei(T,V,ee)}this.compile=function(T,V,$=null){$===null&&($=T),H!==null&&H.renderStart(T,V,$),x=_e.get($),x.init(V),S.push(x),$.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(x.pushLight(te),te.castShadow&&x.pushShadow(te))}),T!==$&&T.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(x.pushLight(te),te.castShadow&&x.pushShadow(te))}),x.setupLights(),H!==null&&H.updateLights(x.state.lightsArray),be=this.localClippingEnabled,Te=ne.init(this.clippingPlanes,be),Te===!0&&ne.setGlobalState(this.clippingPlanes,V),H!==null&&pe.render(x.state.shadowsArray,$,V);let ee=new Set;return T.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ge=te.material;if(Ge)if(Array.isArray(Ge))for(let Ke=0;Ke<Ge.length;Ke++){let We=Ge[Ke];$t(We,$,V,te),ee.add(We)}else $t(Ge,$,V,te),ee.add(Ge)}),x=S.pop(),H!==null&&H.renderEnd(),ee},this.compileAsync=function(T,V,$=null){let ee=this.compile(T,V,$);return new Promise(te=>{function Ge(){if(ee.forEach(function(Ke){let et=q.get(Ke).currentProgram;(et===void 0||et.isReady())&&ee.delete(Ke)}),ee.size===0){te(T);return}setTimeout(Ge,10)}ut.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Ct=null;function Un(T){Ct&&Ct(T)}function hn(){_n.stop()}function qt(){_n.start()}let _n=new F0;_n.setAnimationLoop(Un),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(T){Ct=T,se.setAnimationLoop(T),T===null?_n.stop():_n.start()},se.addEventListener("sessionstart",hn),se.addEventListener("sessionend",qt),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(T,V);let $=se.enabled===!0&&se.isPresenting===!0,ee=E!==null&&(G===null||$)&&E.begin(I,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(V),V=se.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,V,G),x=_e.get(T,S.length),x.init(V),x.state.textureUnits=re.getTextureUnits(),S.push(x),Se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),de.setFromProjectionMatrix(Se,Wi,V.reversedDepth),be=this.localClippingEnabled,Te=ne.init(this.clippingPlanes,be),w=ue.get(T,R.length),w.init(),R.push(w),se.enabled===!0&&se.isPresenting===!0){let Ke=I.xr.getDepthSensingMesh();Ke!==null&&bn(Ke,V,-1/0,I.sortObjects)}bn(T,V,0,I.sortObjects),w.finish(),H!==null&&H.updateLights(x.state.lightsArray),I.sortObjects===!0&&w.sort(Le,He),ae=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ae&&Ne.addToRenderList(w,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Te===!0&&ne.beginShadows();let te=x.state.shadowsArray;if(pe.render(te,T,V),Te===!0&&ne.endShadows(),(ee&&E.hasRenderPass())===!1){let Ke=w.opaque,We=w.transmissive;if(x.setupLights(),V.isArrayCamera){let et=V.cameras;if(We.length>0)for(let nt=0,Mt=et.length;nt<Mt;nt++){let wt=et[nt];Rn(Ke,We,T,wt)}ae&&Ne.render(T);for(let nt=0,Mt=et.length;nt<Mt;nt++){let wt=et[nt];Yn(w,T,wt,wt.viewport)}}else We.length>0&&Rn(Ke,We,T,V),ae&&Ne.render(T),Yn(w,T,V)}G!==null&&j===0&&(re.updateMultisampleRenderTarget(G),re.updateRenderTargetMipmap(G)),ee&&E.end(I),T.isScene===!0&&T.onAfterRender(I,T,V),Pe.resetDefaultState(),K=-1,ie=null,S.pop(),S.length>0?(x=S[S.length-1],re.setTextureUnits(x.state.textureUnits),Te===!0&&ne.setGlobalState(I.clippingPlanes,x.state.camera)):x=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,H!==null&&H.renderEnd()};function bn(T,V,$,ee){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)x.pushLightProbeGrid(T);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(de)){ee&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let Ke=me.update(T),We=T.material;We.visible&&w.push(T,Ke,We,$,De.z,null,V)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(de))){let Ke=me.update(T),We=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),De.copy(Ke.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(We)){let et=Ke.groups;for(let nt=0,Mt=et.length;nt<Mt;nt++){let wt=et[nt],tt=We[wt.materialIndex];tt&&tt.visible&&w.push(T,Ke,tt,$,De.z,wt,V)}}else We.visible&&w.push(T,Ke,We,$,De.z,null,V)}}let Ge=T.children;for(let Ke=0,We=Ge.length;Ke<We;Ke++)bn(Ge[Ke],V,$,ee)}function Yn(T,V,$,ee){let{opaque:te,transmissive:Ge,transparent:Ke}=T;x.setupLightsView($),Te===!0&&ne.setGlobalState(I.clippingPlanes,$),ee&&M.viewport(J.copy(ee)),te.length>0&&Fn(te,V,$),Ge.length>0&&Fn(Ge,V,$),Ke.length>0&&Fn(Ke,V,$),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Rn(T,V,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ee.id]===void 0){let tt=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ee.id]=new ui(1,1,{generateMipmaps:!0,type:tt?Zi:fi,minFilter:Bi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let Ge=x.state.transmissionRenderTarget[ee.id],Ke=ee.viewport||J;Ge.setSize(Ke.z*I.transmissionResolutionScale,Ke.w*I.transmissionResolutionScale);let We=I.getRenderTarget(),et=I.getActiveCubeFace(),nt=I.getActiveMipmapLevel();I.setRenderTarget(Ge),I.getClearColor(ct),Qe=I.getClearAlpha(),Qe<1&&I.setClearColor(16777215,.5),I.clear(),ae&&Ne.render($);let Mt=I.toneMapping;I.toneMapping=Yi;let wt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),Te===!0&&ne.setGlobalState(I.clippingPlanes,ee),Fn(T,$,ee),re.updateMultisampleRenderTarget(Ge),re.updateRenderTargetMipmap(Ge),ut.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ft=0,rn=V.length;Ft<rn;Ft++){let Jt=V[Ft],{object:Gt,geometry:yn,material:je,group:wn}=Jt;if(je.side===Xn&&Gt.layers.test(ee.layers)){let Dt=je.side;je.side=In,je.needsUpdate=!0,Bn(Gt,$,ee,yn,je,wn),je.side=Dt,je.needsUpdate=!0,tt=!0}}tt===!0&&(re.updateMultisampleRenderTarget(Ge),re.updateRenderTargetMipmap(Ge))}I.setRenderTarget(We,et,nt),I.setClearColor(ct,Qe),wt!==void 0&&(ee.viewport=wt),I.toneMapping=Mt}function Fn(T,V,$){let ee=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Ge=T.length;te<Ge;te++){let Ke=T[te],{object:We,geometry:et,group:nt}=Ke,Mt=Ke.material;Mt.allowOverride===!0&&ee!==null&&(Mt=ee),We.layers.test($.layers)&&Bn(We,V,$,et,Mt,nt)}}function Bn(T,V,$,ee,te,Ge){H!==null&&te.isNodeMaterial&&H.setObject(T,te),T.onBeforeRender(I,V,$,ee,te,Ge),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),te.onBeforeRender(I,V,$,ee,T,Ge),te.transparent===!0&&te.side===Xn&&te.forceSinglePass===!1?(te.side=In,te.needsUpdate=!0,I.renderBufferDirect($,V,ee,te,T,Ge),te.side=di,te.needsUpdate=!0,I.renderBufferDirect($,V,ee,te,T,Ge),te.side=Xn):I.renderBufferDirect($,V,ee,te,T,Ge),T.onAfterRender(I,V,$,ee,te,Ge)}function ei(T,V,$){V.isScene!==!0&&(V=Xe);let ee=q.get(T),te=x.state.lights,Ge=x.state.shadowsArray,Ke=te.state.version,We=F.getParameters(T,te.state,Ge,V,$,x.state.lightProbeGridArray),et=F.getProgramCacheKey(We),nt=ee.programs;ee.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,ee.fog=V.fog;let Mt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ee.envMap=Me.get(T.envMap||ee.environment,Mt),ee.envMapRotation=ee.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,nt===void 0&&(T.addEventListener("dispose",xt),nt=new Map,ee.programs=nt);let wt=nt.get(et);if(wt!==void 0){if(ee.currentProgram===wt&&ee.lightsStateVersion===Ke)return ti(T,We),wt}else We.uniforms=F.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,$,We),T.onBeforeCompile(We,I),wt=F.acquireProgram(We,et),nt.set(et,wt),ee.uniforms=We.uniforms;let tt=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(tt.clippingPlanes=ne.uniform),ti(T,We),ee.needsLights=Pn(T),ee.lightsStateVersion=Ke,ee.needsLights&&(tt.ambientLightColor.value=te.state.ambient,tt.lightProbe.value=te.state.probe,tt.sunLights.value=te.state.sun,tt.sunLightShadows.value=te.state.sunShadow,tt.directionalLights.value=te.state.directional,tt.directionalLightShadows.value=te.state.directionalShadow,tt.spotLights.value=te.state.spot,tt.spotLightShadows.value=te.state.spotShadow,tt.rectAreaLights.value=te.state.rectArea,tt.ltc_1.value=te.state.rectAreaLTC1,tt.ltc_2.value=te.state.rectAreaLTC2,tt.pointLights.value=te.state.point,tt.pointLightShadows.value=te.state.pointShadow,tt.hemisphereLights.value=te.state.hemi,tt.sunShadowMatrix.value=te.state.sunShadowMatrix,tt.sunShadowCascade.value=te.state.sunShadowCascade,tt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,tt.spotLightMatrix.value=te.state.spotLightMatrix,tt.spotLightMap.value=te.state.spotLightMap,tt.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.lightProbeGrid=x.state.lightProbeGridArray.length>0,ee.currentProgram=wt,ee.uniformsList=null,wt}function Ai(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=co.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function ti(T,V){let $=q.get(T);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ni(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let $=0,ee=T.length;$<ee;$++){let te=T[$];if(te.texture!==null&&te.boundingBox.containsPoint(_))return te}return null}function Ei(T,V,$,ee,te){V.isScene!==!0&&(V=Xe),re.resetTextureUnits();let Ge=V.fog,Ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?V.environment:null,We=G===null?I.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Bt.workingColorSpace,et=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,nt=Me.get(ee.envMap||Ke,et),Mt=ee.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,wt=!!$.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),tt=!!$.morphAttributes.position,Ft=!!$.morphAttributes.normal,rn=!!$.morphAttributes.color,Jt=Yi;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Jt=I.toneMapping);let Gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=Gt!==void 0?Gt.length:0,je=q.get(ee),wn=x.state.lights;if(Te===!0&&(be===!0||T!==ie)){let Ot=T===ie&&ee.id===K;ne.setState(ee,T,Ot)}let Dt=!1;ee.version===je.__version?(je.needsLights&&je.lightsStateVersion!==wn.state.version||je.outputColorSpace!==We||te.isBatchedMesh&&je.batching===!1||!te.isBatchedMesh&&je.batching===!0||te.isBatchedMesh&&je.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&je.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&je.instancing===!1||!te.isInstancedMesh&&je.instancing===!0||te.isSkinnedMesh&&je.skinning===!1||!te.isSkinnedMesh&&je.skinning===!0||te.isInstancedMesh&&je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&je.instancingMorph===!1&&te.morphTexture!==null||je.envMap!==nt||ee.fog===!0&&je.fog!==Ge||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ne.numPlanes||je.numIntersection!==ne.numIntersection)||je.vertexAlphas!==Mt||je.vertexTangents!==wt||je.morphTargets!==tt||je.morphNormals!==Ft||je.morphColors!==rn||je.toneMapping!==Jt||je.morphTargetsCount!==yn||!!je.lightProbeGrid!=x.state.lightProbeGridArray.length>0)&&(Dt=!0):(Dt=!0,je.__version=ee.version);let k=je.currentProgram;Dt===!0&&(k=ei(ee,V,te),H&&ee.isNodeMaterial&&H.onUpdateProgram(ee,k,je));let ye=!1,Ie=!1,dt=!1,Ue=k.getUniforms(),St=je.uniforms;if(M.useProgram(k.program)&&(ye=!0,Ie=!0,dt=!0),ee.id!==K&&(K=ee.id,Ie=!0),je.needsLights){let Ot=ni(x.state.lightProbeGridArray,te);je.lightProbeGrid!==Ot&&(je.lightProbeGrid=Ot,Ie=!0)}if(ye||ie!==T){M.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ue.setValue(B,"projectionMatrix",T.projectionMatrix),Ue.setValue(B,"viewMatrix",T.matrixWorldInverse);let $n=Ue.map.cameraPosition;$n!==void 0&&$n.setValue(B,Ce.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&Ue.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ue.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,Ie=!0,dt=!0)}if(je.needsLights&&(wn.state.sunShadowMap.length>0&&Ue.setValue(B,"sunShadowMap",wn.state.sunShadowMap,re),wn.state.directionalShadowMap.length>0&&Ue.setValue(B,"directionalShadowMap",wn.state.directionalShadowMap,re),wn.state.spotShadowMap.length>0&&Ue.setValue(B,"spotShadowMap",wn.state.spotShadowMap,re),wn.state.pointShadowMap.length>0&&Ue.setValue(B,"pointShadowMap",wn.state.pointShadowMap,re)),te.isSkinnedMesh){Ue.setOptional(B,te,"bindMatrix"),Ue.setOptional(B,te,"bindMatrixInverse");let Ot=te.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ue.setValue(B,"boneTexture",Ot.boneTexture,re))}te.isBatchedMesh&&(Ue.setOptional(B,te,"batchingTexture"),Ue.setValue(B,"batchingTexture",te._matricesTexture,re),Ue.setOptional(B,te,"batchingIdTexture"),Ue.setValue(B,"batchingIdTexture",te._indirectTexture,re),Ue.setOptional(B,te,"batchingColorTexture"),te._colorsTexture!==null&&Ue.setValue(B,"batchingColorTexture",te._colorsTexture,re));let on=$.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&D.update(te,$,k),(Ie||je.receiveShadow!==te.receiveShadow)&&(je.receiveShadow=te.receiveShadow,Ue.setValue(B,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&V.environment!==null&&(St.envMapIntensity.value=V.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=JM()),Ie){if(Ue.setValue(B,"toneMappingExposure",I.toneMappingExposure),je.needsLights&&ci(St,dt),Ge&&ee.fog===!0&&le.refreshFogUniforms(St,Ge),le.refreshMaterialUniforms(St,ee,ge,ce,x.state.transmissionRenderTarget[T.id]),je.needsLights&&je.lightProbeGrid){let Ot=je.lightProbeGrid;St.probesSH.value=Ot.texture,St.probesMin.value.copy(Ot.boundingBox.min),St.probesMax.value.copy(Ot.boundingBox.max),St.probesResolution.value.copy(Ot.resolution)}co.upload(B,Ai(je),St,re)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(co.upload(B,Ai(je),St,re),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ue.setValue(B,"center",te.center),Ue.setValue(B,"modelViewMatrix",te.modelViewMatrix),Ue.setValue(B,"normalMatrix",te.normalMatrix),Ue.setValue(B,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Ot=ee.uniformsGroups;for(let $n=0,Zn=Ot.length;$n<Zn;$n++){let Ri=Ot[$n];L.update(Ri,k),L.bind(Ri,k)}}return k}function ci(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Pn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,V,$){let ee=q.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),q.get(T.texture).__webglTexture=V,q.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:$,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let $=q.get(T);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,$=0){G=T,oe=V,j=$;let ee=null,te=!1,Ge=!1;if(T){let We=q.get(T);if(We.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(B.FRAMEBUFFER,We.__webglFramebuffer),J.copy(T.viewport),Be.copy(T.scissor),Oe=T.scissorTest,M.viewport(J),M.scissor(Be),M.setScissorTest(Oe),K=-1;return}else if(We.__webglFramebuffer===void 0)re.setupRenderTarget(T);else if(We.__hasExternalTextures)re.rebindTextures(T,q.get(T.texture).__webglTexture,q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Mt=T.depthTexture;if(We.__boundDepthTexture!==Mt){if(Mt!==null&&q.has(Mt)&&(T.width!==Mt.image.width||T.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(T)}}let et=T.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ge=!0);let nt=q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(nt[V])?ee=nt[V][$]:ee=nt[V],te=!0):T.samples>0&&re.useMultisampledRTT(T)===!1?ee=q.get(T).__webglMultisampledFramebuffer:Array.isArray(nt)?ee=nt[$]:ee=nt,J.copy(T.viewport),Be.copy(T.scissor),Oe=T.scissorTest}else J.copy(ke).multiplyScalar(ge).floor(),Be.copy(Ze).multiplyScalar(ge).floor(),Oe=rt;if($!==0&&(ee=X),M.bindFramebuffer(B.FRAMEBUFFER,ee)&&M.drawBuffers(T,ee),M.viewport(J),M.scissor(Be),M.setScissorTest(Oe),te){let We=q.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,We.__webglTexture,$)}else if(Ge){let We=V;for(let et=0;et<T.textures.length;et++){let nt=q.get(T.textures[et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+et,nt.__webglTexture,$,We)}}else if(T!==null&&$!==0){let We=q.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,$)}K=-1};function xn(T){let V=q.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=P.textureFormatReadable(T.format),V.__typeReadable=P.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,$,ee,te,Ge,Ke,We=0){if(!(T&&T.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ke!==void 0&&(et=et[Ke]),et){M.bindFramebuffer(B.FRAMEBUFFER,et);try{let nt=T.textures[We],Mt=nt.format,wt=nt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We);let tt=xn(nt);if(tt.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-ee&&$>=0&&$<=T.height-te&&B.readPixels(V,$,ee,te,we.convert(Mt),we.convert(wt),Ge)}finally{let nt=G!==null?q.get(G).__webglFramebuffer:null;M.bindFramebuffer(B.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(T,V,$,ee,te,Ge,Ke,We=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ke!==void 0&&(et=et[Ke]),et)if(V>=0&&V<=T.width-ee&&$>=0&&$<=T.height-te){M.bindFramebuffer(B.FRAMEBUFFER,et);let nt=T.textures[We],Mt=nt.format,wt=nt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We);let tt=xn(nt);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.bufferData(B.PIXEL_PACK_BUFFER,Ge.byteLength,B.STREAM_READ),B.readPixels(V,$,ee,te,we.convert(Mt),we.convert(wt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let rn=G!==null?q.get(G).__webglFramebuffer:null;M.bindFramebuffer(B.FRAMEBUFFER,rn);let Jt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await r0(B,Jt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ft),B.deleteSync(Jt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,$=0){let ee=Math.pow(2,-$),te=Math.floor(T.image.width*ee),Ge=Math.floor(T.image.height*ee),Ke=V!==null?V.x:0,We=V!==null?V.y:0;re.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Ke,We,te,Ge),M.unbindTexture()},this.copyTextureToTexture=function(T,V,$=null,ee=null,te=0,Ge=0){let Ke,We,et,nt,Mt,wt,tt,Ft,rn,Jt=T.isCompressedTexture?T.mipmaps[Ge]:T.image;if($!==null)Ke=$.max.x-$.min.x,We=$.max.y-$.min.y,et=$.isBox3?$.max.z-$.min.z:1,nt=$.min.x,Mt=$.min.y,wt=$.isBox3?$.min.z:0;else{let St=Math.pow(2,-te);Ke=Math.floor(Jt.width*St),We=Math.floor(Jt.height*St),T.isDataArrayTexture?et=Jt.depth:T.isData3DTexture?et=Math.floor(Jt.depth*St):et=1,nt=0,Mt=0,wt=0}ee!==null?(tt=ee.x,Ft=ee.y,rn=ee.z):(tt=0,Ft=0,rn=0);let Gt=we.convert(V.format),yn=we.convert(V.type),je;V.isData3DTexture?(re.setTexture3D(V,0),je=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(re.setTexture2DArray(V,0),je=B.TEXTURE_2D_ARRAY):(re.setTexture2D(V,0),je=B.TEXTURE_2D),M.activeTexture(B.TEXTURE0),M.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),M.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),M.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let wn=M.getParameter(B.UNPACK_ROW_LENGTH),Dt=M.getParameter(B.UNPACK_IMAGE_HEIGHT),k=M.getParameter(B.UNPACK_SKIP_PIXELS),ye=M.getParameter(B.UNPACK_SKIP_ROWS),Ie=M.getParameter(B.UNPACK_SKIP_IMAGES);M.pixelStorei(B.UNPACK_ROW_LENGTH,Jt.width),M.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Jt.height),M.pixelStorei(B.UNPACK_SKIP_PIXELS,nt),M.pixelStorei(B.UNPACK_SKIP_ROWS,Mt),M.pixelStorei(B.UNPACK_SKIP_IMAGES,wt);let dt=T.isDataArrayTexture||T.isData3DTexture,Ue=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let St=q.get(T),on=q.get(V),Ot=q.get(St.__renderTarget),$n=q.get(on.__renderTarget);M.bindFramebuffer(B.READ_FRAMEBUFFER,Ot.__webglFramebuffer),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Zn=0;Zn<et;Zn++)dt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(T).__webglTexture,te,wt+Zn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(V).__webglTexture,Ge,rn+Zn)),B.blitFramebuffer(nt,Mt,Ke,We,tt,Ft,Ke,We,B.DEPTH_BUFFER_BIT,B.NEAREST);M.bindFramebuffer(B.READ_FRAMEBUFFER,null),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(te!==0||T.isRenderTargetTexture||q.has(T)){let St=q.get(T),on=q.get(V);M.bindFramebuffer(B.READ_FRAMEBUFFER,N),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,Z);for(let Ot=0;Ot<et;Ot++)dt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,te,wt+Ot):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,te),Ue?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,Ge,rn+Ot):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,Ge),te!==0?B.blitFramebuffer(nt,Mt,Ke,We,tt,Ft,Ke,We,B.COLOR_BUFFER_BIT,B.NEAREST):Ue?B.copyTexSubImage3D(je,Ge,tt,Ft,rn+Ot,nt,Mt,Ke,We):B.copyTexSubImage2D(je,Ge,tt,Ft,nt,Mt,Ke,We);M.bindFramebuffer(B.READ_FRAMEBUFFER,null),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ue?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(je,Ge,tt,Ft,rn,Ke,We,et,Gt,yn,Jt.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(je,Ge,tt,Ft,rn,Ke,We,et,Gt,Jt.data):B.texSubImage3D(je,Ge,tt,Ft,rn,Ke,We,et,Gt,yn,Jt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ge,tt,Ft,Ke,We,Gt,yn,Jt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ge,tt,Ft,Jt.width,Jt.height,Gt,Jt.data):B.texSubImage2D(B.TEXTURE_2D,Ge,tt,Ft,Ke,We,Gt,yn,Jt);M.pixelStorei(B.UNPACK_ROW_LENGTH,wn),M.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt),M.pixelStorei(B.UNPACK_SKIP_PIXELS,k),M.pixelStorei(B.UNPACK_SKIP_ROWS,ye),M.pixelStorei(B.UNPACK_SKIP_IMAGES,Ie),Ge===0&&V.generateMipmaps&&B.generateMipmap(je),M.unbindTexture()},this.initRenderTarget=function(T){q.get(T).__webglFramebuffer===void 0&&re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?re.setTextureCube(T,0):T.isData3DTexture?re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?re.setTexture2DArray(T,0):re.setTexture2D(T,0),M.unbindTexture()},this.resetState=function(){oe=0,j=0,G=null,M.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var ah=class extends nr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mn;e.deleteAttribute("uv");let t=new Ye({side:In}),i=new Ye,s=new Ni(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new z(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yo(e,i,6),a=new pn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new z(e,fo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new z(e,fo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new z(e,fo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new z(e,fo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new z(e,fo(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new z(e,fo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fo(n){return new aa({color:0,emissive:16777215,emissiveIntensity:n})}var Pa=new C;function ki(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Pa.copy(e),Pa[i]=0,Pa.normalize();let c=.5*o/(o+a),h=1-Pa.angleTo(n)/l;return Math.sign(Pa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ln=class n extends mn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new C,m=.5/o;for(let p=0,y=0;p<d.length;p+=3,y+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[y+0]=ki(v,c,"z","y",r,i),f[y+1]=1-ki(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-ki(v,c,"z","y",r,i),f[y+1]=1-ki(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-ki(v,c,"x","z",r,e),f[y+1]=ki(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),f[y+0]=1-ki(v,c,"x","z",r,e),f[y+1]=1-ki(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),f[y+0]=1-ki(v,c,"x","y",r,e),f[y+1]=1-ki(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=ki(v,c,"x","y",r,e),f[y+1]=1-ki(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var gn=(n,e,t)=>Math.min(t,Math.max(e,n));function Wt(n){return Math.abs(n)<1e-10?0:n}function KM(n,e=500){return"matrix3d("+Wt(n[0])+","+Wt(-n[1])+","+Wt(n[2])+","+Wt(n[3])+","+Wt(n[4])+","+Wt(-n[5])+","+Wt(n[6])+","+Wt(n[7])+","+Wt(n[8])+","+Wt(-n[9])+","+Wt(n[10])+","+Wt(n[11])+","+Wt(n[12]*e)+","+Wt(-n[13]*e)+","+Wt(n[14]*e)+","+Wt(n[15])+")"}function H0(n,e,t,i,s=500){let r=t/2,o=i/2,a=n*o;return`perspective(${a}px) translateZ(${a}px)`+KM(e,s)+`translate(${r}px,${o}px)`}function W0(n,e=500){return"translate(-50%,-50%)matrix3d("+Wt(n[0])+","+Wt(n[1])+","+Wt(n[2])+","+Wt(n[3])+","+Wt(-n[4])+","+Wt(-n[5])+","+Wt(-n[6])+","+Wt(-n[7])+","+Wt(n[8])+","+Wt(n[9])+","+Wt(n[10])+","+Wt(n[11])+","+Wt(n[12]*e)+","+Wt(n[13]*e)+","+Wt(n[14]*e)+","+Wt(n[15])+")"}function X0(n,e,t){let i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],o=Math.hypot(i,s,r)||1;return(i*e[0]+s*e[1]+r*e[2])/o>.035}function q0({screenCenter:n,screenNormal:e,screenUp:t,width:i,height:s,fovDeg:r=33,lidWidth:o=3.04,lidHeight:a=1.98}){let l=Math.max(.5,(i||1440)/Math.max(1,s||900)),c=Math.tan(r*Math.PI/360),h=l<1.25?.9:.86,d=s<760?.82:.8,u=a*.5/(d*c),f=o*.5/(h*c*l),g=Math.max(u,f),v=-.055,m=[n[0]+t[0]*v,n[1]+t[1]*v,n[2]+t[2]*v];return{position:[m[0]+e[0]*g,m[1]+e[1]*g,m[2]+e[2]*g],target:m,up:[...t],fov:r,distance:g}}function Y0({width:n,height:e,pointerX:t=0,pointerY:i=0,fovDeg:s=33,hingeProgress:r=1}){let o=Math.max(.55,(n||1440)/Math.max(1,e||900)),a=o<1.35?(1.35-o)*2.45:0,l=gn(t,-1,1),c=gn(i,-1,1),h=1-gn(r,0,1),d=[-.64+l*.26,2.26+c*.12+a*.24,5.78+a],u=[-.24+l*.26,2.98+c*.12+a*.22,5.56+a*.9],f=[.06,.82,-.2],g=[.06,.16,-.16];return{position:[d[0]+(u[0]-d[0])*h,d[1]+(u[1]-d[1])*h,d[2]+(u[2]-d[2])*h],target:[f[0]+(g[0]-f[0])*h,f[1]+(g[1]-f[1])*h,f[2]+(g[2]-f[2])*h],up:[0,1,0],fov:s}}function Ca(n,e){return 1-Math.exp(-Math.max(0,n)*Math.min(.1,Math.max(0,e)))}function cn(n,{rimColor:e="#f7e6c4",rimStrength:t=.06,rimPower:i=3.1}={}){if(!n||n.userData?.warmCraftApplied)return n;let s=Math.min(.075,t*.42),r=new Ve(e),o=`warm-craft-${r.getHexString()}-${s.toFixed(3)}-${i.toFixed(2)}`;return n.userData={...n.userData,warmCraftApplied:!0},n.customProgramCacheKey=()=>o,n.onBeforeCompile=a=>{a.uniforms.uCraftRimColor={value:r},a.uniforms.uCraftRimStrength={value:s},a.uniforms.uCraftRimPower={value:i},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uCraftRimColor;
        uniform float uCraftRimStrength;
        uniform float uCraftRimPower;`).replace("#include <dithering_fragment>",`{
          vec3 craftN = normalize(normal);
          vec3 craftV = normalize(vViewPosition);
          float craftRim = pow(1.0 - clamp(dot(craftN, craftV), 0.0, 1.0), uCraftRimPower);
          float skyBias = 0.36 + 0.64 * clamp(craftN.y * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor.rgb += uCraftRimColor * (craftRim * skyBias * uCraftRimStrength);
        }
        #include <dithering_fragment>`)},n}function hs(n,e,t=40){let i=e.map(([r,o])=>new Ae(r,o)),s=new bs(i,t);return s.computeVertexNormals(),n(s)}var $0=!1;function J0(n=.024){if($0||!At?.dithering_fragment)return!1;$0=!0;let e=Math.max(0,Math.min(.08,n)).toFixed(4);return At.dithering_fragment=`${At.dithering_fragment}
  {
    vec2 grainPx = floor(gl_FragCoord.xy);
    float grainA = fract(sin(dot(grainPx, vec2(12.9898, 78.233))) * 43758.5453);
    float grainB = fract(sin(dot(floor(grainPx * 0.5) + 17.0, vec2(39.3468, 11.1351))) * 24634.6345);
    float grainN = (grainA * 0.72 + grainB * 0.28) - 0.5;
    float grainLuma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
    float grainMid = 0.42 + 0.58 * (1.0 - abs(grainLuma * 2.0 - 1.0));
    gl_FragColor.rgb += grainN * ${e} * grainMid * gl_FragColor.a;
  }`,!0}function Ki(n,e,t,i,{radius:s=.3,puff:r=.1,bulge:o=.05,sag:a=0,sagCenterX:l=0,waterfall:c=0,wrinkle:h=.014,segs:d=8,seed:u=1}={}){let f=Math.min(s,e*.45,t*.45,i*.45),g=new ln(e,t,i,d,f),v=g.attributes.position,m=Math.max(.01,e/2),p=Math.max(.01,t/2),y=Math.max(.01,i/2);for(let b=0;b<v.count;b++){let _=v.getX(b),w=v.getY(b),x=v.getZ(b),R=Math.min(1,Math.abs(_)/m),S=Math.min(1,Math.abs(w)/p),E=Math.min(1,Math.abs(x)/y),I=Math.cos(R*Math.PI*.5)*Math.cos(E*Math.PI*.5),U=Math.cos(R*Math.PI*.5)*Math.cos(S*Math.PI*.5),H=Math.cos(E*Math.PI*.5)*Math.cos(S*Math.PI*.5),X=Math.sign(w),N=X*I*t*r,Z=Math.sign(x)*U*i*o,oe=Math.sign(_)*H*e*o*.6;if(a>0&&w>0){let J=(_-l)/(m*.62),Be=x/(y*.72);N-=a*t*Math.exp(-(J*J+Be*Be))}if(c>0&&x>y*.45&&w>-p*.2){let J=(x-y*.45)/(y*.55);N-=J*J*c*t}let j=Math.max(R,E),G=mi.smoothstep(j,.58,1),K=Math.sin(_*9.1+x*6.7+u)*Math.sin(x*10.3-_*4.9+u*2.1);N+=X*K*h*t*G;let ie=Math.sin(w*12+(_+x)*3.1+u)*h*.35;oe+=Math.sign(_)*ie*e*.02*(1-E)*mi.smoothstep(R,.8,1),_+=oe,w+=N,x+=Z,v.setXYZ(b,_,w,x)}return g.computeVertexNormals(),n(g)}function K0(n,e,t,i,{seg:s=30,pinch:r=.08,crease:o=.06,seed:a=0,piping:l=!0}={}){let c=[],h=[],d=[],u=s;function f(m,p,y){let b=m*e/2*(1-r*(1-p*p)),_=p*t/2*(1-r*(1-m*m)),w=Math.pow(Math.max(0,(1-m*m)*(1-p*p)),.42),x=Math.exp(-(1-Math.abs(m)+(1-Math.abs(p)))*2.4),R=Math.atan2(p,m),S=Math.sin(R*16+a*1.7)*x,E=Math.sin(m*7.3+a)*Math.sin(p*6.1-a)*.35,I=y*(i/2)*(w+o*(S+E)*w*(1-w)*4);return[b,_,I]}for(let m of[1,-1]){let p=c.length/3;for(let y=0;y<=u;y++)for(let b=0;b<=u;b++){let _=b/u*2-1,w=y/u*2-1,x=f(_,w,m);c.push(x[0],x[1],x[2]),h.push(b/u,y/u)}for(let y=0;y<u;y++)for(let b=0;b<u;b++){let _=p+y*(u+1)+b,w=_+1,x=_+(u+1),R=x+1;m>0?d.push(_,w,R,_,R,x):d.push(_,R,w,_,x,R)}}let g=new tn;g.setAttribute("position",new pt(c,3)),g.setAttribute("uv",new pt(h,2)),g.setIndex(d),g.computeVertexNormals(),n(g);let v=null;if(l){let m=[],y=[...Array.from({length:16},(b,_)=>[-1+2*_/16,-1]),...Array.from({length:16},(b,_)=>[1,-1+2*_/16]),...Array.from({length:16},(b,_)=>[1-2*_/16,1]),...Array.from({length:16},(b,_)=>[-1,1-2*_/16])];for(let[b,_]of y){let w=f(b,_,1);m.push(new C(w[0],w[1],0))}v=n(new qi(new Hn(m,!0,"centripetal"),128,Math.max(.012,i*.04),6,!0))}return{geometry:g,pipingGeometry:v}}function Ji(n,e,{segments:t=64,radialSegments:i=14,rx:s=.1,ry:r=.06,closed:o=!1,thicknessAxis:a=new C(0,1,0),taper:l=null,profile:c="ellipse",capEnds:h=!0}={}){let d=[],u=[],f=[],g=t+1,v=new C,m=new C,p=new C,y=new C,b=a.clone().normalize();for(let x=0;x<g;x++){let R=o?x%t/t:x/t;e.getPointAt(Math.min(1,R),y),e.getTangentAt(Math.min(1,R),v).normalize(),m.crossVectors(v,b),m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize(),p.crossVectors(m,v).normalize();let S=l?l(R):1,E=Array.isArray(S)?S[0]:S,I=Array.isArray(S)?S[1]:S;for(let U=0;U<=i;U++){let H=U/i*Math.PI*2,X=Math.cos(H),N=Math.sin(H);c==="ridge"&&(N>0?X*=1-.58*Math.pow(N,1.25):N*=.55);let Z=y.x+m.x*X*s*E+p.x*N*r*I,oe=y.y+m.y*X*s*E+p.y*N*r*I,j=y.z+m.z*X*s*E+p.z*N*r*I;d.push(Z,oe,j),u.push(x/t,U/i)}}let _=i+1;for(let x=0;x<t;x++)for(let R=0;R<i;R++){let S=x*_+R,E=(x+1)*_+R;f.push(S,E,S+1,E,E+1,S+1)}if(!o&&h)for(let[x,R]of[[0,!0],[t,!1]]){let S=d.length/3,E=x/t;e.getPointAt(E,y),d.push(y.x,y.y,y.z),u.push(E,.5);for(let I=0;I<i;I++){let U=x*_+I;R?f.push(S,U+1,U):f.push(S,U,U+1)}}let w=new tn;return w.setAttribute("position",new pt(d,3)),w.setAttribute("uv",new pt(u,2)),w.setIndex(f),w.computeVertexNormals(),n(w)}function Z0(n,e,{segU:t=26,segV:i=30,uvScale:s=[30,30],zones:r=8,zoneAxis:o="v"}={}){let a=[],l=[],c=[],h=[],d=new C;for(let f=0;f<=i;f++){let g=f/i;for(let v=0;v<=t;v++){let m=v/t;e(m,g,d),a.push(d.x,d.y,d.z),l.push(m*s[0],g*s[1]);let y=Math.floor((o==="v"?g:m)*r),b=y%2===0?1:.9,_=.9+.1*Math.sin(Math.PI*m);c.push(b*_,b*_,b,y%2===0?.97:.86)}}for(let f=0;f<i;f++)for(let g=0;g<t;g++){let v=f*(t+1)+g,m=v+1,p=v+t+1,y=p+1;h.push(v,m,y,v,y,p)}let u=new tn;return u.setAttribute("position",new pt(a,3)),u.setAttribute("uv",new pt(l,2)),u.setAttribute("color",new pt(c,4)),u.setIndex(h),u.computeVertexNormals(),n(u)}function j0(n,e=!0,t={}){let i=new yt;i.name="studio-chair";let s=n(new Mn({color:"#d7dade",roughness:.17,metalness:.96,clearcoat:.35,clearcoatRoughness:.12})),r=n(new Mn({color:"#2a2b2f",roughness:.42,metalness:.08,clearcoat:.22,clearcoatRoughness:.4})),o=n(new Ye({color:"#1b1c1f",roughness:.55,metalness:.1})),a=n(new Ye({color:"#26272a",bumpMap:t.felt||null,bumpScale:.004,roughness:.78,metalness:.02})),l=n(new Ye({color:"#161719",roughness:.62,metalness:.05})),c=n(new Ye({color:"#45474c",roughness:.4,metalness:.35})),h=n(new Ye({color:"#e9ecef",roughness:.08,metalness:1})),d=n(new Ye({color:"#8d9198",roughness:.3,metalness:.9})),u=n(new Ye({color:"#3a3b40",map:t.pellicle||t.weave||null,vertexColors:!0,transparent:!0,side:Xn,depthWrite:!1,roughness:.74,metalness:0})),f=(F,le=i,ue=!0)=>(F.castShadow=e&&ue,F.receiveShadow=e,le.add(F),F),g=F=>new Hn(F.map(le=>new C(...le)),!1,"centripetal"),v=new C(0,1,0),m=new C(1,0,0),p=new yt;p.name="studio-chair-base",i.add(p),f(new z(hs(n,[[0,.7],[.36,.7],[.46,.82],[.48,1.18],[.4,1.34],[.3,1.4],[0,1.4]],32),s),p);let y=g([[.3,1.1,0],[1.1,1.16,0],[2.2,.94,0],[3.02,.7,0]]),b=Ji(n,y,{segments:40,radialSegments:16,rx:.27,ry:.24,thicknessAxis:v,profile:"ridge",taper:F=>[1-.5*F,1-.42*F]}),_=n(new ft(.13,.15,.3,16)),w=n(new ft(.045,.045,.22,10)),x=n(new ft(.3,.3,.4,22,1,!1,0,Math.PI));x.rotateZ(Math.PI/2);let R=n(new ft(.255,.255,.11,26));R.rotateZ(Math.PI/2);let S=n(new ft(.12,.12,.118,18));S.rotateZ(Math.PI/2);for(let F=0;F<5;F++){let le=F*Math.PI*2/5+Math.PI/10,ue=f(new z(b,s),p);ue.rotation.y=le;let _e=new C(3.02,0,0).applyAxisAngle(v,le);f(new z(_,s),p).position.set(_e.x,.62,_e.z);let pe=new yt;pe.position.set(_e.x,0,_e.z),pe.rotation.y=le+.55+F*.37,p.add(pe),f(new z(w,h),pe).position.set(0,.52,0),f(new z(x,r),pe).position.set(0,.27,-.13);for(let D of[-.115,.115])f(new z(R,l),pe).position.set(D,.255,-.13),f(new z(S,c),pe,!1).position.set(D,.255,-.13)}f(new z(n(new ft(.15,.15,2.5,20)),h)).position.y=2.55,[[.31,.28,1.24,.62],[.28,.255,1.8,.56],[.255,.235,2.32,.5]].forEach(([F,le,ue,_e])=>{f(new z(n(new ft(le,F,_e,24)),o)).position.y=ue});let E=f(new z(Ki(n,1.95,.52,2.35,{radius:.16,puff:.03,bulge:.04,wrinkle:0,segs:4}),r));E.name="studio-chair-mechanism",E.position.set(0,3.98,.15),f(new z(n(new ln(1.55,.18,1.7,3,.06)),o)).position.set(0,3.66,.05);let U=new ft(.33,.3,.3,48,1);{let F=U.attributes.position;for(let le=0;le<F.count;le++){let ue=F.getX(le),_e=F.getZ(le);if(Math.hypot(ue,_e)>.2){let pe=Math.atan2(_e,ue),Ne=1+.05*(Math.cos(pe*24)>0?1:-.4);F.setX(le,ue*Ne),F.setZ(le,_e*Ne)}}U.computeVertexNormals()}let H=f(new z(n(U),a));H.name="studio-chair-tension-knob",H.rotation.x=Math.PI/2+.35,H.position.set(0,3.58,1.18);let X=f(new z(n(new ft(.2,.2,.02,24)),c),i,!1);X.rotation.x=Math.PI/2+.35,X.position.set(0,3.53,1.33);let N=f(new z(Ki(n,.78,.09,.3,{radius:.04,puff:.1,bulge:0,wrinkle:0,segs:3}),r));N.position.set(-1.32,3.96,.85),N.rotation.set(0,.22,-.12);for(let[F,le,ue,_e,ne]of[[-1,3.86,-.25,.85,.13],[1,3.88,-.05,.62,.09]]){let pe=f(new z(n(new ft(.045,.05,_e,12)),o));pe.rotation.z=Math.PI/2,pe.position.set(F*(.95+_e/2),le,ue);let Ne=f(new z(F<0?n(new ft(ne,ne,.07,20)):n(new wi(ne,16,12)),a));Ne.position.set(F*(.98+_e),le,ue),F<0&&(Ne.rotation.z=Math.PI/2)}let Z=4.62,oe=-1.78,j=2.54,G=F=>1.98+.6*mi.smoothstep(F,0,.7)-.06*Math.pow(F,6),K=(F,le)=>{let ue=(1-le)*.16,_e=.07*F*F,ne=le>.82?-Math.pow((le-.82)/.18,2)*.3:0;return Z+ue+_e+ne},ie=F=>oe+(j-oe)*F,J=[],Be=18;for(let F=0;F<=Be;F++){let le=.04+F/Be*.92;J.push(new C(G(le),K(1,le),ie(le)))}for(let F=1;F<10;F++){let le=1-F/10*2;J.push(new C(le*(G(1)-.18),K(le,1)-.02,j+.08*(1-le*le)))}for(let F=Be;F>=0;F--){let le=.04+F/Be*.92;J.push(new C(-G(le),K(1,le),ie(le)))}for(let F=1;F<10;F++){let le=-1+F/10*2;J.push(new C(le*(G(0)-.16),K(le,0)+.02,oe-.06*(1-le*le)))}let Oe=new Hn(J,!0,"centripetal"),ct=f(new z(Ji(n,Oe,{segments:200,radialSegments:14,rx:.17,ry:.13,closed:!0,thicknessAxis:v}),r));ct.name="studio-chair-seat-frame";let Qe=f(new z(Ji(n,Oe,{segments:200,radialSegments:8,rx:.035,ry:.05,closed:!0,thicknessAxis:v}),o),i,!1);Qe.scale.set(.955,1,.96),Qe.position.set(0,.05,.015);let at=new z(Z0(n,(F,le,ue)=>{let _e=F*2-1,ne=.03+le*.94,pe=G(ne)-.12,Ne=.16*(1-_e*_e)*Math.sin(Math.PI*Math.min(1,ne*1.15));ue.set(_e*pe,K(_e,ne)+.02-Ne,ie(ne))},{segU:28,segV:30,uvScale:[44,38],zones:8,zoneAxis:"v"}),u);at.name="studio-chair-seat",at.renderOrder=2,i.add(at);for(let F of[-1,1])for(let[le,ue]of[[-.85,.06],[1.15,.9]])f(new z(Ji(n,g([[F*.92,4.12,le],[F*(G(ue)*.6),4.28,(le+ie(ue))/2],[F*(G(ue)-.12),K(1,ue)-.08,ie(ue)+(ue<.5?.12:-.12)]]),{segments:18,radialSegments:10,rx:.11,ry:.075,thicknessAxis:v}),r));let ce=5.32,ge=10.2,Le=F=>1.7+.7*mi.smoothstep(F,.05,.86),He=.13,ke=.62,Ze=.06,rt=.32,de=F=>{let le=Le(F);if(F>1-He){let ue=(F-(1-He))/He;le-=ke*(1-Math.sqrt(Math.max(0,1-ue*ue)))}else if(F<Ze){let ue=(Ze-F)/Ze;le-=rt*(1-Math.sqrt(Math.max(0,1-ue*ue)))}return le},Te=.4,be=(F,le,ue=new C)=>{let _e=ce+(ge-ce)*le,ne=-2.3-.95*le*le+.24*Math.sin(Math.PI*Math.min(1,le*1.4))*(1-le);return ue.set(F*de(le),_e,ne+Te*F*F)},Se=new C(0,.22,1).normalize(),Ce=[],De=26;for(let F=0;F<=De;F++)Ce.push(be(1,.005+F/De*.99));for(let F=1;F<12;F++){let le=1-F/12*2,ue=be(le,1);ue.y+=.05*(1-le*le),Ce.push(ue)}for(let F=De;F>=0;F--)Ce.push(be(-1,.005+F/De*.99));for(let F=1;F<8;F++){let le=-1+F/8*2,ue=be(le,0);ue.y-=.04*(1-le*le),Ce.push(ue)}let Xe=new Hn(Ce,!0,"centripetal"),ae=f(new z(Ji(n,Xe,{segments:240,radialSegments:14,rx:.21,ry:.115,closed:!0,thicknessAxis:Se}),r));ae.name="studio-chair-back-frame";let Je=[];for(let F=0;F<=De;F++)Je.push(be(.93,.03+F/De*.94));for(let F=1;F<12;F++)Je.push(be(.93-F/12*1.86,.97));for(let F=De;F>=0;F--)Je.push(be(-.93,.03+F/De*.94));for(let F=1;F<8;F++)Je.push(be(-.93+F/8*1.86,.03));f(new z(Ji(n,new Hn(Je,!0,"centripetal"),{segments:220,radialSegments:8,rx:.035,ry:.06,closed:!0,thicknessAxis:Se}),o),i,!1).position.z=-.04;let B=new z(Z0(n,(F,le,ue)=>{let _e=(F*2-1)*.95,ne=.02+le*.96;be(_e,ne,ue),ue.z-=.08*(1-_e*_e)*Math.sin(Math.PI*ne)},{segU:26,segV:34,uvScale:[40,52],zones:8,zoneAxis:"v"}),u);B.name="studio-chair-mesh-back",B.renderOrder=2,i.add(B);let ht=new yt;ht.name="studio-chair-spine",i.add(ht);for(let F of[-1,1]){let le=be(F*.62,0);f(new z(Ji(n,g([[le.x,le.y-.05,le.z-.06],[F*.62,4.62,-2.32],[F*.34,4.12,-2.28],[0,3.98,-2.05]]),{segments:26,radialSegments:12,rx:.2,ry:.13,thicknessAxis:new C(0,.3,1),taper:ue=>[1-.15*ue,1]}),r),ht);for(let ue of[.1,-.22]){let _e=f(new z(n(new ft(.05,.05,.05,6)),d),ht,!1);_e.rotation.x=Math.PI/2-.2,_e.position.set(le.x*.98,le.y+ue,le.z-.17)}}let ut=f(new z(Ji(n,g([[0,3.98,-2.18],[0,3.97,-1.6],[0,3.99,-.95]]),{segments:12,radialSegments:12,rx:.36,ry:.15,thicknessAxis:v}),r),ht);ut.name="studio-chair-yoke",f(new z(Ki(n,1.25,.34,.62,{radius:.13,puff:.05,bulge:.06,wrinkle:0,segs:4}),r),ht).position.set(0,3.99,-2.12);for(let F of[-.36,-.12,.12,.36])f(new z(n(new ft(.045,.045,.04,6)),d),ht,!1).position.set(F,4.18,-1.35);let M=new yt;M.name="studio-chair-lumbar",i.add(M);let Y=.14,q=[];for(let F=0;F<=16;F++){let le=-.98+F/16*1.96,ue=be(le,Y);ue.z-=.24,q.push(ue)}f(new z(Ji(n,new Hn(q),{segments:48,radialSegments:10,rx:.16,ry:.06,thicknessAxis:Se}),o),M);let re=new Di;re.moveTo(0,-.34),re.bezierCurveTo(.34,-.4,.58,-.22,.56,.04),re.bezierCurveTo(.54,.34,.24,.46,0,.38),re.bezierCurveTo(-.22,.3,-.3,.1,-.26,-.08),re.bezierCurveTo(-.22,-.26,-.14,-.32,0,-.34);let Me=n(new ai(re,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.04,bevelSegments:3,curveSegments:18}));Me.center();let Re=new Nt,fe=new C,me=new C;for(let F of[-1,1]){let le=be(F*.42,Y+.03);fe.set(1,0,0),me.crossVectors(Se,fe).normalize(),Re.makeBasis(fe,me,Se);let ue=f(new z(Me,r),M);ue.quaternion.setFromRotationMatrix(Re),ue.scale.set(F,1,1),ue.position.copy(le).addScaledVector(Se,-.15);let _e=new ft(.17,.17,.12,28),ne=f(new z(n(_e),a),M);ne.quaternion.setFromRotationMatrix(Re),ne.rotateX(Math.PI/2),ne.position.copy(le).addScaledVector(Se,-.4);let pe=f(new z(n(new ft(.09,.09,.125,20)),c),M,!1);pe.quaternion.copy(ne.quaternion),pe.position.copy(ne.position).addScaledVector(Se,-.005)}for(let F of[-1,1]){f(new z(Ji(n,g([[F*.5,3.99,-1.92],[F*1.8,3.94,-1.86],[F*2.74,4.06,-1.62],[F*2.98,4.62,-1.3]]),{segments:30,radialSegments:12,rx:.2,ry:.13,thicknessAxis:v}),r));let le=f(new z(Ji(n,g([[F*2.98,4.56,-1.32],[F*3.04,5.4,-1.02],[F*3.08,6.3,-.62]]),{segments:20,radialSegments:14,rx:.2,ry:.12,thicknessAxis:m}),r));le.name="studio-chair-arm-post";let ue=f(new z(Ki(n,.08,.36,.16,{radius:.035,puff:0,bulge:.2,wrinkle:0,segs:3}),a));ue.position.set(F*3.22,5.86,-.8),ue.rotation.x=.4,f(new z(n(new ft(.22,.24,.12,22)),o)).position.set(F*3.08,6.36,-.56),f(new z(n(new ln(.82,.1,2.45,3,.04)),r)).position.set(F*3.08,6.45,-.18);let pe=f(new z(Ki(n,.92,.24,2.62,{radius:.11,puff:-.04,bulge:.03,wrinkle:0,segs:6}),a));pe.name="studio-chair-arm-pad",pe.position.set(F*3.08,6.6,-.15),pe.rotation.y=F*-.05}return{group:i,seat:at,backMembrane:B}}function Q0(n,{side:e=1,height:t=16.9,topY:i=6,baseZ:s=1.05,outerX:r=7.75,openInnerX:o=5.95,closedInnerX:a=.04,pleats:l=11,segX:c=72,segY:h=34,material:d,ringMaterial:u,ringCount:f=10,rodY:g=6.15}={}){let v=new yt;v.name=e>0?"studio-curtain-right":"studio-curtain-left";let m=n(new kt(1,1,c,h)),p=m.attributes.position,y=m.attributes.uv,b=new z(m,d);b.name="studio-curtain-panel",b.renderOrder=3,b.frustumCulled=!1,v.add(b);let _=[],w=n(new Zr(.14,.026,8,18));for(let S=0;S<f;S++){let E=new z(w,u);E.rotation.y=Math.PI/2,v.add(E),_.push(E)}let x="";function R(S=0,E=0,I=1){let U=Math.min(1,Math.max(0,S)),H=U*U*(3-2*U),X=o+(a-o)*H,N=Math.abs(r-X),Z=.1+.34*Math.min(1,Math.max(0,1-N/7.7)),oe=.07*I*(1-.55*H);for(let j=0;j<p.count;j++){let G=y.getX(j),K=y.getY(j),ie=e>0?G:1-G,J=1-K,Be=ie*l*Math.PI*2,Oe=mi.smoothstep(J,0,.05),ct=.78+.34*J,Qe=Z*ct*(.5-.5*Math.cos(Be))*(.55+.45*Oe),at=Math.sin(E*.85+ie*4.2+e*1.3)*Math.pow(J,1.7),ce=Math.sin(E*1.9+ie*11+J*3)*.18*Math.pow(J,2.2),ge=e*(X+(r-X)*ie)+e*oe*.35*Math.pow(J,2)*Math.sin(E*.62+ie*2.4),Le=i-J*t+.05*Math.sin(Be)*Math.pow(J,6),He=s+Qe+oe*(at+ce);p.setXYZ(j,ge,Le,He)}p.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox();for(let j=0;j<_.length;j++){let G=_.length===1?.5:j/(_.length-1);_[j].position.set(e*(X+(r-X)*G),g,s)}return{innerX:X,amp:Z}}return R(0,0),{group:v,mesh:b,rings:_,rebuild:R,update({closure:S=0,time:E=0,breeze:I=1}={}){let U=`${S.toFixed(4)}:${I>0?E.toFixed(2):"still"}`;U!==x&&(x=U,R(S,E,I))}}}function em(n){function e(g,v,m,p=!0,y=!0){let b=new Uint8Array(g*v*4);for(let w=0;w<v;w++)for(let x=0;x<g;x++){let R=x/g,S=w/v,E=Math.sin(x*127.1+w*311.7)*43758.5453,I=E-Math.floor(E),U=m(R,S,x,w,I),H=(w*g+x)*4;b[H]=U[0],b[H+1]=U[1],b[H+2]=U[2],b[H+3]=U[3]}let _=n(new ir(b,g,v,pi));return _.wrapS=_.wrapT=p?Xi:oi,y&&(_.colorSpace=Ht),_.minFilter=p?Bi:Sn,_.magFilter=Sn,_.generateMipmaps=p,_.needsUpdate=!0,_}let t=e(512,128,(g,v,m,p,y)=>{let b=Math.sin(g*5.2+v*2.8)*.026+Math.sin(g*12.4+v*6.5)*.008,_=Math.sin((v+b)*152+Math.sin(g*14+v*10)*1.7),x=234+Math.sin((v+b)*32+Math.sin(g*4.2)*1.15)*5.2+_*2.4+(y-.5)*5.5,R=Math.hypot((g-.68)*3.4,(v-.46)*.92);R<.22&&(x-=(1-R/.22)*(7+3.5*Math.sin(R*88)));let S=Math.max(180,Math.min(255,Math.round(x)));return[S,Math.round(S*.98),Math.round(S*.95),255]}),i=e(256,256,(g,v,m,p,y)=>{let b=Math.sin((m+p)*.95)*6+Math.sin((m-p)*.95)*5,_=(y-.5)*20,w=Math.max(165,Math.min(250,Math.round(218+b+_)));return[w,w,Math.min(255,w+2),255]});i.repeat.set(6,4);let s=e(256,256,(g,v,m,p,y)=>{let b=Math.sin(g*Math.PI*4)*Math.cos(v*Math.PI*4)*4,_=Math.max(210,Math.min(255,Math.round(240+b+(y-.5)*11)));return[_,_,Math.round(_*.99),255]});s.repeat.set(5,4);let r=e(128,128,(g,v,m,p,y)=>{let b=Math.sin(m*Math.PI*.5)*6.5,_=Math.sin(p*Math.PI*.5)*6.5,w=Math.max(195,Math.min(255,Math.round(230+b+_+(y-.5)*8)));return[w,w,Math.round(w*.98),255]});r.repeat.set(8,8);let o=e(128,128,(g,v,m,p,y)=>{let b=Math.sin(v*380)*2.5,_=Math.max(218,Math.min(255,Math.round(244+b+(y-.5)*10)));return[_,_,Math.round(_*.98),255]}),a=e(128,128,(g,v)=>{let m=(g-.5)*2,p=(v-.5)*2,y=Math.min(1,Math.hypot(m,p)),b=Math.pow(1-y*y,2.35);return[18,14,10,Math.round(b*255)]},!1,!1),l=e(128,128,(g,v,m,p,y)=>{let b=0;for(let x=0;x<3;x+=1){let R=Math.sin((x+1)*12.9898+Math.floor(m/9)*78.233)*43758.5453%1,S=m%9/9-Math.abs(R),E=p%9/9-Math.abs(R*7.31%1),I=Math.hypot(S,E);b+=Math.max(0,1-Math.abs(I-.32)*7.5)}let _=Math.sin(m*2.3+Math.sin(p*1.7)*2)*.5+.5,w=Math.max(150,Math.min(255,Math.round(206+b*16+_*9+(y-.5)*26)));return[w,Math.round(w*.985),Math.round(w*.965),255]});l.repeat.set(5,5);let c=e(128,128,(g,v,m,p,y)=>{let b=m%16/16,_=p%12/12,w=Math.abs(b-.5)*2,x=Math.cos((_+w*.5)*Math.PI*2)*.5+.5,R=Math.min(1,Math.abs(b-.5)*2.4),S=Math.max(140,Math.min(255,Math.round(190+x*46-R*R*22+(y-.5)*12)));return[S,S,S,255]});c.repeat.set(6,6);let h=e(64,64,(g,v,m,p)=>{let y=Math.abs(m%8/8-.5)*2,b=Math.abs(p%8/8-.5)*2,_=Math.max(1-y*1.55,1-b*1.55),w=Math.max(0,Math.min(1,_*1.6)),x=Math.round(150+_*90);return[x,x,x,Math.round(70+w*185)]},!0,!1);h.repeat.set(26,30);let d=e(48,48,(g,v,m,p)=>{let y=m%6/6,b=p%4/4,_=Math.max(0,1-Math.abs(y-.5)*3.2),w=Math.max(0,1-Math.abs(b-.5)*4.4),x=Math.max(_,w*.85),R=_>.75?26:0,S=Math.round(118+x*96+R);return[S,S,Math.min(255,S+4),Math.round(40+Math.min(1,x*1.5)*215)]},!0,!1),u=e(128,128,(g,v,m,p,y)=>{let b=Math.sin(m*Math.PI*.5)*.5+.5,_=Math.sin(p*Math.PI*.5)*.5+.5,w=Math.max(0,Math.sin(p*.21+Math.sin(m*.05)*3))*.35,x=Math.min(1,b*.55+_*.55+w),R=Math.round(232+x*20+(y-.5)*6);return[R,R,Math.round(R*.985),Math.round(150+x*105)]},!0,!0);u.repeat.set(14,18);let f=e(128,64,(g,v,m,p,y)=>{let b=g*8%1,_=236,w=226,x=208;b>.12&&b<.22?(_=176,w=92,x=58):b>.3&&b<.33&&(_=52,w=58,x=72);let R=Math.sin(p*Math.PI*.5)*6+(y-.5)*10;return[Math.max(0,Math.min(255,Math.round(_+R))),Math.max(0,Math.min(255,Math.round(w+R))),Math.max(0,Math.min(255,Math.round(x+R))),255]});return{wood:t,felt:i,plaster:s,linen:r,paper:o,contactShadow:a,boucle:l,knit:c,weave:h,pellicle:d,voile:u,stripe:f}}function lh(n,e){let t=e.indexOf(Math.max(...e)),i=n.attributes.position,s=n.attributes.normal,r=n.attributes.uv;if(!i||!s||!r)return n;for(let o=0;o<i.count;o++){let a=[i.getX(o),i.getY(o),i.getZ(o)],l=[Math.abs(s.getX(o)),Math.abs(s.getY(o)),Math.abs(s.getZ(o))],c=l.indexOf(Math.max(...l)),h=[0,1,2].find(d=>d!==t&&d!==c)??(t+1)%3;r.setXY(o,a[t]/Math.max(.05,e[t])+.5,a[h]/Math.max(.05,e[h])+.5)}return r.needsUpdate=!0,n}function tm(n,e){let t=n(new kt(1,1));return t.rotateX(-Math.PI/2),function(s,r,o,a,l,c,h=.28,d=0){let u=n(new Cn({map:e,transparent:!0,opacity:h,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),f=new z(t,u);return f.name="studio-contact-shadow",f.position.set(r,o+.002,a),f.rotation.y=d,f.scale.set(l,1,c),f.renderOrder=1,s.add(f),f}}function nm(n){let e=new yt;e.name="studio-volumetric-beams";let t={uTime:{value:0},uIntensity:{value:1},uFocusFade:{value:1},uColor:{value:new Ve("#fff0ce")}},i=n(new Wn({uniforms:t,transparent:!0,depthWrite:!1,blending:fa,blendEquation:Fi,blendSrc:so,blendDst:io,blendEquationAlpha:Fi,blendSrcAlpha:pa,blendDstAlpha:io,side:Xn,vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uFocusFade;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // Longitudinal falloff along the sun shaft + soft lateral edges
        float along = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
        float across = sin(vUv.x * 3.14159265);
        across = pow(max(0.0, across), 1.85);

        // View-angle Fresnel softening so planes never reveal hard edges
        float facing = abs(dot(normalize(vWorldNormal), normalize(vViewDir)));
        float fresnelSoft = smoothstep(0.04, 0.55, facing);

        // Animated window-mullion & foliage light-curtain modulation
        float streak1 = noise(vec2(vUv.x * 7.5 + uTime * 0.045, vUv.y * 2.2 - uTime * 0.06));
        float streak2 = noise(vec2(vUv.x * 15.0 - uTime * 0.03, vUv.y * 3.5 + uTime * 0.04));
        float curtain = 0.58 + 0.42 * (streak1 * 0.65 + streak2 * 0.35);

        float alpha = along * across * fresnelSoft * curtain * 0.082 * uIntensity * uFocusFade;
        gl_FragColor = vec4(uColor, alpha);
      }
    `})),s=n(new kt(3.8,12.5,1,1)),r=[{pos:[-5.6,3.8,-1.65],rot:[.06,.18,-.68],scale:[1,1,1]},{pos:[-4.8,3.4,.45],rot:[-.08,-.14,-.66],scale:[.85,.96,1]},{pos:[-5.2,4.1,-.65],rot:[.28,.42,-.67],scale:[.92,1.02,1]}];for(let o of r){let a=new z(s,i);a.position.set(...o.pos),a.rotation.set(...o.rot),a.scale.set(...o.scale),a.renderOrder=4,e.add(a)}return{group:e,update({time:o=0,evening:a=!1,lampOn:l=!0,focusMix:c=0,sunlight:h=1}){t.uTime.value=o;let d=.42*(.15+.85*Math.min(1,Math.max(0,h))),u=a?l?.22:.05:d;t.uIntensity.value=u,t.uFocusFade.value=Math.max(0,1-c*1.25),t.uColor.value.set(a?"#ffd394":"#f7e6c4"),e.visible=t.uFocusFade.value>.01}}}function im(n,e){let t=new yt;t.name="studio-lamp";let i=n(new Ye({color:"#b6a995",roughness:.34,metalness:.74})),s=n(new Ye({color:"#7b5c42",roughness:.58,metalness:.05})),r=[new Ae(0,0),new Ae(.275,0),new Ae(.285,.012),new Ae(.278,.03),new Ae(.165,.036),new Ae(.155,.022),new Ae(0,.022)],o=new z(n(new bs(r,48)),i);o.castShadow=e,o.receiveShadow=e,t.add(o);let a=[new Ae(0,.022),new Ae(.158,.022),new Ae(.162,.044),new Ae(.132,.062),new Ae(.042,.072),new Ae(.032,.145),new Ae(0,.145)],l=new z(n(new bs(a,40)),s);l.castShadow=e,l.receiveShadow=e,t.add(l);let c=new Hn([new C(-.04,.12,-.02),new C(-.07,.86,-.04),new C(-.05,1.54,-.02),new C(.02,1.86,.02)]),h=new z(n(new qi(c,32,.0155,14,!1)),i);h.castShadow=e,t.add(h);let d=new z(n(new ft(.026,.026,.062,20)),i);d.rotation.z=Math.PI/2,d.position.set(.02,1.86,.02),t.add(d);let u=new Hn([new C(-.12,1.89,-.03),new C(.02,1.86,.02),new C(.24,1.81,.11)]),f=new z(n(new qi(u,20,.0115,12,!1)),i);f.castShadow=e,t.add(f);let g=new z(n(new ft(.018,.018,.068,16)),s);g.rotation.z=Math.PI/2-.16,g.position.set(-.14,1.895,-.038),t.add(g);let v=new yt;v.position.set(.25,1.79,.12),v.rotation.z=-.14,v.rotation.x=.1,t.add(v);let m=n(new Mn({color:"#dfd6c7",roughness:.42,metalness:.02,transmission:.2,thickness:.12,clearcoat:.24,clearcoatRoughness:.28,emissive:new Ve("#ebd3ad"),emissiveIntensity:.16,side:Xn})),p=[new Ae(.052,.115),new Ae(.098,.108),new Ae(.168,.032),new Ae(.248,-.082),new Ae(.308,-.185),new Ae(.314,-.196),new Ae(.302,-.198),new Ae(.24,-.086),new Ae(.16,.028),new Ae(.09,.102)],y=new z(n(new bs(p,48)),m);y.castShadow=e,y.receiveShadow=e,v.add(y);let b=n(new Ye({color:"#f5ede0",roughness:.5,emissive:new Ve("#ffd99c"),emissiveIntensity:.42,side:Xn})),_=new z(n(new Ko(.288,.27,40,1,!0)),b);_.position.y=-.052,v.add(_);let w=[new Ae(0,.136),new Ae(.022,.136),new Ae(.02,.118),new Ae(.068,.115),new Ae(.072,.106),new Ae(0,.106)],x=new z(n(new bs(w,32)),i);v.add(x);let R=n(new Ye({color:"#fff6e4",roughness:.28,emissive:new Ve("#ffcb7d"),emissiveIntensity:.95})),S=new z(n(new wi(.072,20,16)),R);S.scale.set(1,.88,1),S.position.set(0,-.055,0),v.add(S);let E=new yt;E.position.set(-.08,-.06,.06),v.add(E);let I=new z(n(new ft(.0042,.0042,.3,8)),i);I.position.y=-.15,E.add(I);let U=new z(n(new wi(.019,14,12)),i);U.scale.set(.82,1.42,.82),U.position.y=-.31,E.add(U);let H=0;return{group:t,hitMeshes:[o,l,h,f,y,x,S,U],pullChain(){H=1},setLit({lampOn:X=!0,evening:N=!1}){m.emissiveIntensity=X?N?.46:.16:0,b.emissiveIntensity=X?N?.95:.42:0,R.emissiveIntensity=X?N?1.85:.95:0,R.color.set(X?"#fff6e4":"#c8c4bc")},update({time:X=0,dt:N=.016}){H=Math.max(0,H-N*2.2);let Z=Math.sin(X*14)*H*.2;E.rotation.z=Z,E.position.y=-.06-Math.sin(H*Math.PI)*.048}}}function sm(n,e=!0,t=null){let i=new yt;i.name="studio-rubiks-cube";let s=.186,r=.1802,o=(s*2+r)/2,a=new yt;a.name="studio-rubiks-spinner",i.add(a);let l=new yt;l.position.y=o,a.add(l);let c=72,h=new Float32Array(c*3),d=new Float32Array(c*4),u=["#ffffff","#ffd23a","#e8352c","#ff8a1e","#22a35a","#2f6fe0"].map(L=>new Ve(L)),f=new Float32Array(c*3);for(let L=0;L<c;L++){let Q=L/c*Math.PI*2*3;d[L*4]=Q,d[L*4+1]=.55+L*.618%1*.65,d[L*4+2]=(L*.381+.2)%1*2-1,d[L*4+3]=.6+L*.754%1*.8;let se=u[L%u.length];f[L*3]=se.r,f[L*3+1]=se.g,f[L*3+2]=se.b}let g=n(new tn);g.setAttribute("position",new pt(h,3)),g.setAttribute("aSeed",new pt(d,4)),g.setAttribute("aColor",new pt(f,3));let v={uProgress:{value:0},uPixelRatio:{value:1}},m=n(new Wn({uniforms:v,transparent:!0,depthWrite:!1,blending:fa,blendEquation:Fi,blendSrc:so,blendDst:ma,blendEquationAlpha:Fi,blendSrcAlpha:pa,blendDstAlpha:io,vertexShader:`
      attribute vec4 aSeed;
      attribute vec3 aColor;
      uniform float uProgress;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float p = uProgress;
        float burst = 1.0 - pow(1.0 - p, 2.4);
        float ang = aSeed.x + burst * 2.6 * aSeed.w;
        float r = 0.32 + burst * aSeed.y;
        vec3 pos = vec3(cos(ang) * r, ${o.toFixed(4)} + aSeed.z * 0.22 + sin(p * 3.14159) * 0.42 * aSeed.w - p * p * 0.3, sin(ang) * r);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((9.0 * uPixelRatio * aSeed.w) / max(0.4, -mv.z), 1.5, 14.0);
        vColor = aColor;
        vAlpha = smoothstep(0.0, 0.08, p) * (1.0 - smoothstep(0.62, 1.0, p));
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float r = length(d) * 2.0;
        if (r > 1.0) discard;
        float core = smoothstep(1.0, 0.25, r);
        gl_FragColor = vec4(vColor, core * vAlpha);
      }
    `})),p=new $o(g,m);p.name="studio-rubiks-sparkles",p.frustumCulled=!1,p.visible=!1,p.renderOrder=6,i.add(p);let y=n(new Ye({color:"#181b22",roughness:.44,metalness:.68})),b=n(new Ye({color:"#c4a26a",roughness:.3,metalness:.85})),_=new yt;_.name="studio-rubiks-core";let w=new z(n(new wi(.185,22,18)),y);_.add(w);let x=n(new ft(.022,.022,s*2.02,12)),R=n(new ft(.044,.044,.024,14));for(let L of[[0,0,0],[Math.PI/2,0,0],[0,0,Math.PI/2]]){let Q=new z(x,y);Q.rotation.set(L[0],L[1],L[2]),_.add(Q);for(let se of[-1,1]){let Ee=new z(R,b);Ee.rotation.set(L[0],L[1],L[2]),L[0]!==0?Ee.position.z=se*s*.62:L[2]!==0?Ee.position.x=se*s*.62:Ee.position.y=se*s*.62,_.add(Ee)}}l.add(_);let S=n(new Mn({color:"#14161b",bumpMap:t||null,bumpScale:t?.0012:0,roughness:.33,metalness:.04,clearcoat:.34,clearcoatRoughness:.26,reflectivity:.55})),E=n(new ln(r,r,r,4,.025)),I={white:"#f2f0e8",yellow:"#ecc014",red:"#bc2020",orange:"#e46012",green:"#14803a",blue:"#164fad"},U={};for(let[L,Q]of Object.entries(I))U[L]=n(new Mn({color:Q,bumpMap:t||null,bumpScale:t?7e-4:0,roughness:.16,metalness:.02,clearcoat:.94,clearcoatRoughness:.08,ior:1.52,reflectivity:.68}));let H=.144,X=.0062,N=n(new ln(H,H,X,3,.019)),Z=n(new kt(H+.008,H+.008)),oe=n(new Ye({color:"#0b0c10",roughness:.58,metalness:.06})),j=n(new Zr(.026,.0032,8,20)),G=n(new Ye({color:"#9aa3b2",roughness:.35,metalness:.55})),K=[{n:[0,1,0],color:"white"},{n:[0,-1,0],color:"yellow"},{n:[0,0,1],color:"red"},{n:[0,0,-1],color:"orange"},{n:[-1,0,0],color:"green"},{n:[1,0,0],color:"blue"}],ie=new yt;ie.name="studio-rubiks-cubies";let J=new yt;J.name="studio-rubiks-turn-pivot",l.add(ie),l.add(J);let Be=[],Oe=[],ct=[];for(let L=-1;L<=1;L++)for(let Q=-1;Q<=1;Q++)for(let se=-1;se<=1;se++){if(L===0&&Q===0&&se===0)continue;let Ee=new yt;Ee.name=`cubie-${L}_${Q}_${se}`,Ee.position.set(L*s,Q*s,se*s);let ze={grid:[L,Q,se],home:[L,Q,se],node:Ee},ot=new z(E,S);ot.castShadow=e,ot.receiveShadow=e,ot.userData.cubieEntry=ze,Ee.add(ot),Oe.push(ot);for(let xt of K){let[Ut,Xt,$t]=xt.n;if(Ut*L+Xt*Q+$t*se<=0)continue;let Ct=new yt;Ct.position.set(Ut*(r/2),Xt*(r/2),$t*(r/2)),Ut===1?Ct.rotation.y=Math.PI/2:Ut===-1?Ct.rotation.y=-Math.PI/2:Xt===1?Ct.rotation.x=-Math.PI/2:Xt===-1?Ct.rotation.x=Math.PI/2:$t===-1&&(Ct.rotation.y=Math.PI);let Un=new z(Z,oe);Un.position.z=5e-4,Ct.add(Un);let hn=new z(N,U[xt.color]);if(hn.position.z=X*.42,hn.castShadow=e,hn.receiveShadow=e,hn.userData.cubieEntry=ze,hn.userData.initialNormal=new C(Ut,Xt,$t),hn.userData.color=xt.color,Ct.add(hn),Oe.push(hn),ct.push(hn),L===0&&Q===1&&se===0&&xt.color==="white"){let qt=new z(j,G);qt.position.z=X*.95,Ct.add(qt)}Ee.add(Ct)}ie.add(Ee),Be.push(ze)}let Qe=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],at=["x","y","z"],ce=new bi,ge=new Nt,Le=new C,He=new C;function ke([L,Q,se],Ee,ze){return Ee===0?[L,-ze*se,ze*Q]:Ee===1?[ze*se,Q,-ze*L]:[-ze*Q,ze*L,se]}function Ze(L,Q,se){ce.setFromAxisAngle(Qe[Q],se*(Math.PI/2));for(let Ee of L){Ee.grid=ke(Ee.grid,Q,se),Ee.node.quaternion.premultiply(ce),ge.makeRotationFromQuaternion(Ee.node.quaternion);let ze=ge.elements;for(let ot of[0,1,2,4,5,6,8,9,10])ze[ot]=Math.round(ze[ot]);Ee.node.quaternion.setFromRotationMatrix(ge),Ee.node.position.set(Ee.grid[0]*s,Ee.grid[1]*s,Ee.grid[2]*s)}}let rt=[];function de(L,Q,se){let Ee=Be.filter(ze=>ze.grid[L]===Q);Ze(Ee,L,se),rt.push({axis:L,layer:Q,dir:se})}de(0,1,-1),de(1,1,-1),de(0,1,1),de(2,1,-1),de(1,1,1),de(0,-1,1);let Te=[{axis:1,layer:1,dir:-1},{axis:0,layer:1,dir:-1},{axis:2,layer:1,dir:-1},{axis:1,layer:1,dir:1},{axis:0,layer:-1,dir:1},{axis:2,layer:-1,dir:1},{axis:1,layer:-1,dir:1},{axis:0,layer:1,dir:1}],be=0,Se=[],Ce=[],De=null,Xe=0,ae={solving:!1,done:0,total:0,celebrate:0},Je=0,B=0,ht=.3,ut=.11,P=32,M=new C,Y=new C,q=new C,re=new C,Me=new bi;function Re(){if(De||Se.length===0)return;let L=Se.shift(),Q=Be.filter(se=>se.grid[L.axis]===L.layer);J.rotation.set(0,0,0);for(let se of Q)J.add(se.node);De={axis:L.axis,layer:L.layer,dir:L.dir,duration:L.duration||ht,solve:!!L.solve,subset:Q,elapsed:0}}function fe(){if(!De)return;let{subset:L,axis:Q,dir:se}=De;for(let ze of L)ie.add(ze.node);J.rotation.set(0,0,0),Ze(L,Q,se),l.position.y=o,l.rotation.set(0,0,0);let Ee=De.solve;De=null,Ee&&ae.solving&&(ae.done+=1,ae.done>=ae.total&&(ae.solving=!1,rt.length=0,Ce.length=0,Je=a.rotation.y,B=Math.ceil(Je/(Math.PI*2)+.75)*Math.PI*2,ae.celebrate=1e-6))}function me(L,Q,se,{record:Ee=!0,duration:ze=ht,log:ot=!0}={}){return ae.solving||ae.celebrate>0||Se.length>=P||![0,1,2].includes(L)||![-1,0,1].includes(Q)||se!==1&&se!==-1?!1:(Se.push({axis:L,layer:Q,dir:se,duration:ze}),ot&&rt.push({axis:L,layer:Q,dir:se}),Ee&&(Ce.push({axis:L,layer:Q,dir:se}),Ce.length>200&&Ce.shift(),Xe+=1),De||Re(),!0)}function F(L){let Q=Math.abs(L.x),se=Math.abs(L.y),Ee=Math.abs(L.z);return Q>=se&&Q>=Ee?{axis:0,sign:L.x>=0?1:-1,strength:Q}:se>=Q&&se>=Ee?{axis:1,sign:L.y>=0?1:-1,strength:se}:{axis:2,sign:L.z>=0?1:-1,strength:Ee}}function le(L,Q){return l.updateWorldMatrix(!0,!1),Q.copy(L),l.worldToLocal(Q)}function ue(L,Q){return l.updateWorldMatrix(!0,!1),l.getWorldQuaternion(Me),Q.copy(L).applyQuaternion(Me.invert())}function _e(L,Q){return l.updateWorldMatrix(!0,!1),l.getWorldQuaternion(Me),Q.copy(L).applyQuaternion(Me)}function ne(L){if(L?.object?.userData?.initialNormal&&L.object.userData.cubieEntry&&!De){He.copy(L.object.userData.initialNormal).applyQuaternion(L.object.userData.cubieEntry.node.quaternion);let{axis:se,sign:Ee}=F(He),ze=L.altKey?Ee:-Ee;return{axis:se,layer:Ee,dir:ze}}if(L?.point){le(L.point,Le);let{axis:se,sign:Ee}=F(Le),ze=L.altKey?Ee:-Ee;return{axis:se,layer:Ee,dir:ze}}let Q=Te[be%Te.length];return be+=1,Q}function pe(L,Q,se=null){le(L,Le);let Ee=F(Le),ze=new C;if(ze.setComponent(Ee.axis,Ee.sign),le(Q,Y),q.copy(Y).sub(Le),q.addScaledVector(ze,-q.dot(ze)),q.length()<s*.12)return null;let ot=F(q);if(ot.axis===Ee.axis)return null;let xt=new C;xt.setComponent(ot.axis,ot.sign),re.crossVectors(ze,xt);let Ut=F(re),Xt=se?.userData?.cubieEntry||null,$t=Xt?Xt.grid[Ut.axis]:Math.max(-1,Math.min(1,Math.round(Le.getComponent(Ut.axis)/s)));return{axis:Ut.axis,layer:$t,dir:Ut.sign}}function Ne(){let L=new Map;for(let Q of ct){He.copy(Q.userData.initialNormal).applyQuaternion(Q.userData.cubieEntry.node.quaternion);let{axis:se,sign:Ee}=F(He),ze=`${se}:${Ee}`,ot=L.get(ze);if(ot&&ot!==Q.userData.color)return!1;L.set(ze,Q.userData.color)}return L.size===6}function D(){for(;De;)fe(),Re();Se.length=0,Ce.length=0,rt.length=0,Xe=0,ae.solving=!1,ae.done=0,ae.total=0,ae.celebrate=0,a.rotation.set(0,0,0),a.position.y=0,p.visible=!1;for(let L of Be)ie.add(L.node),L.grid=[...L.home],L.node.quaternion.identity(),L.node.position.set(L.grid[0]*s,L.grid[1]*s,L.grid[2]*s);J.rotation.set(0,0,0),l.position.y=o,l.rotation.set(0,0,0)}function xe(){let L=[];for(let se=rt.length-1;se>=0;se-=1){let Ee=rt[se],ze={axis:Ee.axis,layer:Ee.layer,q:-Ee.dir},ot=L[L.length-1];ot&&ot.axis===ze.axis&&ot.layer===ze.layer?(ot.q=((ot.q+ze.q)%4+4)%4,ot.q===3&&(ot.q=-1),ot.q===0&&L.pop()):L.push(ze)}let Q=[];for(let se of L)se.q===2?Q.push({axis:se.axis,layer:se.layer,dir:1},{axis:se.axis,layer:se.layer,dir:1}):Q.push({axis:se.axis,layer:se.layer,dir:se.q>0?1:-1});return Q}function he(){if(ae.solving||ae.celebrate>0)return!1;for(;De;)fe(),Re();Se.length=0;let L=xe();if(!L.length)return rt.length=0,Ce.length=0,Ne()?(Je=a.rotation.y,B=Math.ceil(Je/(Math.PI*2)+.75)*Math.PI*2,ae.celebrate=1e-6,!0):!1;let Q=Math.max(.085,Math.min(.24,5.2/L.length));for(let se of L)Se.push({...se,duration:Q,solve:!0});return ae.solving=!0,ae.done=0,ae.total=L.length,Re(),!0}let we=7;function Pe(){return we=(we*1103515245+12345)%2147483648,we/2147483648}return{group:i,assembly:l,turnPivot:J,hitMeshes:Oe,cubieCount:Be.length,pitch:s,halfHeight:o,isTwisting:()=>!!(De||Se.length>0||ae.solving||ae.celebrate>0),getSolveProgress:()=>({solving:ae.solving,done:ae.done,total:ae.total,celebrating:ae.celebrate>0}),solve:he,isSolved:Ne,getMoveCount:()=>Xe,getCubieGrids:()=>Be.map(L=>[...L.grid]),getCenterWorld(L=new C){return l.updateWorldMatrix(!0,!1),l.getWorldPosition(L)},faceNormalWorldAt(L,Q=new C){le(L,Le);let{axis:se,sign:Ee}=F(Le);return M.set(0,0,0).setComponent(se,Ee),_e(M,Q).normalize()},twist(L=null){let Q=ne(L);return me(Q.axis,Q.layer,Q.dir)},twistMove(L,Q,se){return me(L,Q,se)},twistFromDrag(L,Q,se=null){let Ee=pe(L,Q,se);return Ee?me(Ee.axis,Ee.layer,Ee.dir):!1},resolveDragMove:pe,twistNotation(L,Q=!1,se=null){let Ee=String(L||"").toUpperCase(),ze={R:new C(1,0,0),L:new C(-1,0,0),U:new C(0,1,0),D:new C(0,-1,0),F:new C(0,0,1),B:new C(0,0,-1)}[Ee];if(!ze)return!1;let ot=se?ze.clone().applyQuaternion(se):ze.clone();ue(ot,M);let{axis:xt,sign:Ut}=F(M),Xt=(Q?1:-1)*Ut;return me(xt,Ut,Xt)},undo(){let L=Ce.pop();if(!L)return!1;if(Se.length>=P)return Ce.push(L),!1;Xe=Math.max(0,Xe-1);let Q=me(L.axis,L.layer,-L.dir,{record:!1,log:!1});return Q&&rt.pop(),Q},scramble(L=20){if(De||Se.length||ae.solving||ae.celebrate>0)return!1;Ce.length=0,Xe=0;let Q=-1;for(let se=0;se<L;se+=1){let Ee=Math.floor(Pe()*3);Ee===Q&&(Ee=(Ee+1+Math.floor(Pe()*2))%3),Q=Ee;let ze=Pe()<.5?-1:1,ot=Pe()<.5?-1:1;me(Ee,ze,ot,{record:!1,duration:ut})}return!0},reset:D,update({dt:L=1/60,instant:Q=!1}={}){if(!De&&Se.length>0&&Re(),ae.solving&&!Q&&(a.rotation.y+=L*.85,a.position.y=Math.min(.06,a.position.y+L*.25)),ae.celebrate>0)if(Q)ae.celebrate=0,a.rotation.y=0,a.position.y=0,p.visible=!1;else{ae.celebrate=Math.min(1,ae.celebrate+L/1.25);let Ut=ae.celebrate;p.visible=Ut<1,v.uProgress.value=Ut;let Xt=1-Math.pow(1-Ut,3);a.rotation.y=Je+(B-Je)*Xt,a.position.y=.06*(1-Ut)+Math.sin(Ut*Math.PI)*.16,Ut>=1&&(ae.celebrate=0,a.rotation.y=0,a.position.y=0,p.visible=!1)}if(!De)return;if(Q){for(;De;)fe(),Re();return}De.elapsed+=Math.max(0,L);let se=Math.min(1,De.elapsed/De.duration),Ee=1-Math.pow(1-se,3),ze=Math.sin(se*Math.PI)*Math.sin(se*Math.PI*2)*.042*(1-se),ot=De.dir*(Math.PI/2)*(Ee+ze);J.rotation.set(0,0,0),J.rotation[at[De.axis]]=ot;let xt=Math.sin(se*Math.PI);l.position.y=o+xt*.008,l.rotation.z=xt*De.dir*.01,se>=1&&(fe(),Re())}}}var vt=1024,Hs=vt*.5,Nd=207,Ud=213,Fd=222,Bd=71;function po(n){return n<=0?0:n>=255?255:n+.5|0}function Od(n,e,t){let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}function rm(n,e,t,i,s,r,o,a,l=48){let c=2/r,h=o*Math.PI/180,d=a*Math.PI/180;n.beginPath();for(let u=0;u<=l;u+=1){let f=h+(d-h)*u/l,g=Math.cos(f),v=Math.sin(f),m=e+Math.sign(g)*Math.pow(Math.abs(g),c)*i,p=t+Math.sign(v)*Math.pow(Math.abs(v),c)*s;u===0?n.moveTo(m,p):n.lineTo(m,p)}}function jM(n,e,t,i,s,r){let o=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function QM(n,e,t,i){n.save(),e.save(),n.lineCap="round",n.lineJoin="round",e.lineCap="round",e.lineJoin="round";let s=218,r=208,o=4.2;n.strokeStyle="rgba(255, 255, 255, 0.88)",n.lineWidth=2.9;for(let[l,c]of[[11.5,78.5],[101.5,168.5],[191.5,258.5],[281.5,348.5]])rm(n,t,i,s,r,o,l,c,52),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.42)",n.lineWidth=1.65;for(let l of[45,135,225,315])rm(n,t,i,s+11,r+11,o,l-14,l+14,24),n.stroke();let a=174;n.strokeStyle="rgba(255, 255, 255, 0.72)",n.lineWidth=2.1;for(let[l,c]of[[10,40.5],[49.5,80],[100,130.5],[139.5,170],[190,220.5],[229.5,260],[280,310.5],[319.5,350]])n.beginPath(),n.arc(t,i,a,l*Math.PI/180,c*Math.PI/180),n.stroke();n.fillStyle="rgba(255, 255, 255, 0.72)";for(let l of[45,135,225,315]){let c=l*Math.PI/180;n.beginPath(),n.arc(t+Math.cos(c)*a,i+Math.sin(c)*a,2.1,0,Math.PI*2),n.fill()}for(let l of[-90,90])for(let c=-28;c<=28;c+=4){let h=Math.abs(c);if(h<=6)continue;let d=h===12||h===24,u=d?183.5:186,f=d?196:193,g=(l+c)*Math.PI/180;n.strokeStyle=d?"rgba(255, 255, 255, 0.66)":"rgba(255, 255, 255, 0.44)",n.lineWidth=d?1.65:1.25,n.beginPath(),n.moveTo(t+Math.cos(g)*u,i+Math.sin(g)*u),n.lineTo(t+Math.cos(g)*f,i+Math.sin(g)*f),n.stroke()}for(let l of[-1,1]){let c=i+l*r;n.strokeStyle="rgba(255, 255, 255, 0.86)",n.lineWidth=1.95,n.beginPath(),n.moveTo(t,c-10.5),n.lineTo(t+3.9,c),n.lineTo(t,c+10.5),n.lineTo(t-3.9,c),n.closePath(),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.60)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t,i+l*174),n.lineTo(t,i+l*187),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.82)",e.beginPath(),e.arc(t,c,2,0,Math.PI*2),e.fill()}for(let l of[-1,1]){let c=t+l*s;n.strokeStyle="rgba(255, 255, 255, 0.84)",n.lineWidth=1.95,n.beginPath(),n.moveTo(c-10.5,i),n.lineTo(c,i-3.7),n.lineTo(c+10.5,i),n.lineTo(c,i+3.7),n.closePath(),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.78)",e.beginPath(),e.arc(c,i,1.95,0,Math.PI*2),e.fill(),n.strokeStyle="rgba(255, 255, 255, 0.58)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t+l*174,i),n.lineTo(t+l*187,i),n.stroke();let h=n.createLinearGradient(t+l*236,i,t+l*304,i);h.addColorStop(0,"rgba(255, 255, 255, 0.76)"),h.addColorStop(1,"rgba(255, 255, 255, 0.56)"),n.strokeStyle=h,n.lineWidth=2.15,n.beginPath(),n.moveTo(t+l*236,i),n.lineTo(t+l*304,i),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.46)",n.lineWidth=1.35;for(let y of[262,286])n.beginPath(),n.moveTo(t+l*y,i-4.6),n.lineTo(t+l*y,i+4.6),n.stroke();let d=t+l*316;n.strokeStyle="rgba(255, 255, 255, 0.56)",n.lineWidth=1.5,n.beginPath(),n.arc(d,i,5.8,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.80)",n.beginPath(),n.arc(d,i,2.2,0,Math.PI*2),n.fill();let u=n.createLinearGradient(t+l*328,i,t+l*454,i);u.addColorStop(0,"rgba(255, 255, 255, 0.54)"),u.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=u,n.lineWidth=1.65,n.beginPath(),n.moveTo(t+l*328,i),n.lineTo(t+l*454,i),n.stroke();let f=t+l*470,g=238,v=l>0?Math.PI:0,m=16*Math.PI/180,p=n.createLinearGradient(t+l*232,i-70,t+l*232,i+70);p.addColorStop(0,"rgba(255, 255, 255, 0)"),p.addColorStop(.28,"rgba(255, 255, 255, 0.44)"),p.addColorStop(.5,"rgba(255, 255, 255, 0.18)"),p.addColorStop(.72,"rgba(255, 255, 255, 0.44)"),p.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=p,n.lineWidth=1.65,n.beginPath(),n.arc(f,i,g,v-m,v+m),n.stroke()}e.restore(),n.restore()}function e2(n,e,t,i,s,r){if(n.save(),e.save(),t.save(),i==="zh"){let o='500 158px "Songti SC", "STSong", "STKaiti", "Noto Serif CJK SC", serif';e.font=o,n.font=o,e.textAlign="center",n.textAlign="center",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let a=e.measureText("\u5510"),l=a.actualBoundingBoxAscent||122,c=a.actualBoundingBoxDescent||26,h=s-5,d=r-2+(l-c)*.5;n.strokeStyle="rgba(255, 255, 255, 0.94)",n.lineJoin="round",n.lineCap="round",n.lineWidth=5.2,n.strokeText("\u5510",h,d),e.fillStyle="#ffffff",e.strokeStyle="#ffffff",e.lineJoin="round",e.lineWidth=.95,e.fillText("\u5510",h,d),e.strokeText("\u5510",h,d),n.strokeStyle="rgba(255, 255, 255, 0.50)",n.lineWidth=1.5;for(let p of[-1,1])n.beginPath(),n.moveTo(s+p*11,r+104),n.lineTo(s+p*44,r+104),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,r+100.8),t.lineTo(s+3.2,r+104),t.lineTo(s,r+107.2),t.lineTo(s-3.2,r+104),t.closePath(),t.fill();let u=30,f=s+82,g=r+46;n.strokeStyle="rgba(255, 255, 255, 0.74)",n.lineWidth=1.75,jM(n,f,g,u,u,5.2),n.stroke();let v=f+u*.5,m=g+u*.5;n.strokeStyle="rgba(255, 255, 255, 0.62)",n.lineWidth=1.4,n.lineCap="square",n.beginPath(),n.moveTo(v,m-8.5),n.lineTo(v,m+8.5),n.moveTo(v-7.5,m-5.2),n.lineTo(v+7.5,m-5.2),n.moveTo(v-6.2,m),n.lineTo(v+6.2,m),n.moveTo(v-5.8,m+4.8),n.lineTo(v+5.8,m+4.8),n.moveTo(v-5.8,m+4.8),n.lineTo(v-5.8,m+8.5),n.moveTo(v+5.8,m+4.8),n.lineTo(v+5.8,m+8.5),n.stroke()}else{let o='500 124px "Sitka Text", "Didot", "Bodoni 72", "Iowan Old Style", "Palatino", Georgia, serif';e.font=o,n.font=o,e.textAlign="left",n.textAlign="left",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let a=["T","a","n","g"],l=[-3.2,4.6,4.2,0],c=a.map(b=>e.measureText(b).width),h=c.reduce((b,_)=>b+_,0)+l.slice(0,3).reduce((b,_)=>b+_,0),d=e.measureText("T"),u=e.measureText("g"),f=d.actualBoundingBoxAscent||86,g=u.actualBoundingBoxDescent||27,v=r+f*.34-g*.08,m=s-h*.5;n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineJoin="round",n.lineCap="round",n.lineWidth=4.4,e.fillStyle="#ffffff";for(let b=0;b<a.length;b+=1)n.strokeText(a[b],m,v),e.fillText(a[b],m,v),m+=c[b]+l[b];let p=Math.max(r+92,v+g+24);n.strokeStyle="rgba(255, 255, 255, 0.52)",n.lineWidth=1.5;for(let b of[-1,1])n.beginPath(),n.moveTo(s+b*10,p),n.lineTo(s+b*46,p),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,p-3.2),t.lineTo(s+3.2,p),t.lineTo(s,p+3.2),t.lineTo(s-3.2,p),t.closePath(),t.fill();let y=r-98;n.strokeStyle="rgba(255, 255, 255, 0.44)",n.lineWidth=1.45,n.beginPath(),n.moveTo(s-16,y+3),n.lineTo(s,y-1.8),n.lineTo(s+16,y+3),n.stroke()}t.restore(),e.restore(),n.restore()}function om(n,e,t,i){for(let s=0;s<i;s+=1){let r=s*i;for(let o=0;o<i;o+=1){let a=o>1?o-2:0,l=o>0?o-1:0,c=o<i-1?o+1:i-1,h=o<i-2?o+2:i-1;e[r+o]=(n[r+a]+2*n[r+l]+2*n[r+o]+2*n[r+c]+n[r+h])*.125}}for(let s=0;s<i;s+=1){let r=(s>1?s-2:0)*i,o=(s>0?s-1:0)*i,a=s*i,l=(s<i-1?s+1:i-1)*i,c=(s<i-2?s+2:i-1)*i;for(let h=0;h<i;h+=1)t[a+h]=(e[r+h]+2*e[o+h]+2*e[a+h]+2*e[l+h]+e[c+h])*.125}}function kd(n,e){return n.wrapS=oi,n.wrapT=oi,n.minFilter=Bi,n.magFilter=Sn,n.anisotropy=8,e&&(n.colorSpace=Ht),n.needsUpdate=!0,n}function t2(n,e){let t=document.createElement("canvas");t.width=vt,t.height=vt;let i=t.getContext("2d",{willReadFrequently:!0}),s=document.createElement("canvas");s.width=vt,s.height=vt;let r=s.getContext("2d",{willReadFrequently:!0}),o=document.createElement("canvas");o.width=vt,o.height=vt;let a=o.getContext("2d",{willReadFrequently:!0});if(!i||!r||!a)return null;i.clearRect(0,0,vt,vt),r.clearRect(0,0,vt,vt),a.clearRect(0,0,vt,vt),QM(i,a,Hs,Hs),e2(i,r,a,n,Hs,Hs);let l=i.getImageData(0,0,vt,vt).data,c=r.getImageData(0,0,vt,vt).data,h=a.getImageData(0,0,vt,vt).data,d=vt*vt,u=new Float32Array(d),f=new Float32Array(d),g=new Float32Array(d),v=new Float32Array(d),m=new Float32Array(d),p=new Float32Array(d);for(let N=0;N<d;N+=1){let Z=N*4,oe=Math.min(1,(c[Z+3]+h[Z+3])/255),j=Math.max(0,l[Z+3]/255-oe*.9);u[N]=j,f[N]=oe}om(u,m,g,vt),om(f,m,v,vt);for(let N=0;N<vt;N+=1){let Z=N-Hs,oe=N*vt;for(let j=0;j<vt;j+=1){let G=j-Hs,K=oe+j,ie=Math.hypot(G,Z),J=(1-Od(140,232,ie))*3.8,Be=u[K]*.62+g[K]*.38,Oe=f[K]*.56+v[K]*.44,ct=Math.max(0,v[K]-f[K]*.84)*.65,Qe=128-J-Math.min(1,Be+ct)*72+Oe*85;p[K]=Math.max(55,Math.min(215,Qe))}}let y=document.createElement("canvas");y.width=vt,y.height=vt;let b=y.getContext("2d"),_=document.createElement("canvas");_.width=vt,_.height=vt;let w=_.getContext("2d"),x=document.createElement("canvas");x.width=vt,x.height=vt;let R=x.getContext("2d");if(!b||!w||!R)return null;let S=b.createImageData(vt,vt),E=w.createImageData(vt,vt),I=R.createImageData(vt,vt),U=S.data,H=E.data,X=I.data;for(let N=0;N<vt;N+=1){let Z=N-Hs,oe=N>0?N-1:0,j=N<vt-1?N+1:vt-1,G=N*vt,K=Z/180;for(let ie=0;ie<vt;ie+=1){let J=ie-Hs,Be=ie>0?ie-1:0,Oe=ie<vt-1?ie+1:vt-1,ct=G+ie,Qe=ct*4,at=Math.hypot(J,Z),ce=1-Od(408,486,at),ge=p[ct],Le=p[j*vt+Oe]-p[oe*vt+Be],He=Math.min(1,Math.hypot(p[G+Oe]-p[G+Be],p[j*vt+ie]-p[oe*vt+ie])/36),ke=Math.min(1,u[ct]*.72+g[ct]*.56),Ze=f[ct],rt=h[Qe+3]/255,de=Math.min(1,Math.max(ke*1.12,v[ct]*1.2,Ze,He)),Te=Math.sin(ie*127.1+N*311.7)*43758.5453,be=(Te-Math.floor(Te)-.5)*2.6*Math.max(ke,Ze*.5),Se=Nd,Ce=Ud,De=Fd;if(ke>.001&&(Se-=ke*34-be,Ce-=ke*32-be,De-=ke*27-be),Ze>.001){let P=Math.sin(K*1.6)*3.8;Se-=Ze*(44+P)-rt*26-be,Ce-=Ze*(42+P)-rt*25.5-be,De-=Ze*(37+P)-rt*23.5-be}if(Le<0){let P=Math.min(.38,-Le/42*.38);Se+=(102-Se)*P,Ce+=(112-Ce)*P,De+=(128-De)*P}else if(Le>0){let P=Math.min(.62,Le/38*.62);Se+=(255-Se)*P,Ce+=(255-Ce)*P,De+=(255-De)*P}U[Qe]=po(Nd+(Se-Nd)*ce),U[Qe+1]=po(Ud+(Ce-Ud)*ce),U[Qe+2]=po(Fd+(De-Fd)*ce);let Xe=(1-Od(155,245,at))*.16,ae=Math.min(1,de*.98+Xe)*ce;U[Qe+3]=po(ae*255);let Je=128+(ge-128)*ce,B=po(Je);H[Qe]=B,H[Qe+1]=B,H[Qe+2]=B,H[Qe+3]=255;let ht=Bd+ke*86+Ze*28-rt*34-He*42;ht=Math.max(38,Math.min(156,ht));let ut=po(Bd+(ht-Bd)*ce);X[Qe]=ut,X[Qe+1]=ut,X[Qe+2]=ut,X[Qe+3]=255}}return b.putImageData(S,0,0),w.putImageData(E,0,0),R.putImageData(I,0,0),{map:kd(e(new En(y)),!0),bumpMap:kd(e(new En(_)),!1),roughnessMap:kd(e(new En(x)),!1)}}function am({track:n=a=>a,hasBrowserDom:e=typeof document<"u",initialLanguage:t="en",lidCenterY:i=1.02,lidThick:s=.022,lidOuterOffset:r=.0063,onTextureLoad:o=()=>{}}={}){let a=t==="zh"?"zh":"en",l=new yt;l.name="studio-lid-emblem",l.position.set(0,i,-s-r);let c=e?t2("en",n):null,h=n(new Ye({color:c?"#ffffff":"#cfd5de",map:c?c.map:null,bumpMap:c?c.bumpMap:null,bumpScale:.0052,roughnessMap:c?c.roughnessMap:null,roughness:c?1:.28,metalness:.8,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),d=new z(n(new kt(1.18,1.18)),h);d.name="studio-lid-crest-face",d.rotation.x=Math.PI,d.position.z=0,d.receiveShadow=!0,l.add(d);function u(g){a=g==="zh"?"zh":"en"}function f(){return a}return{lidEmblemGroup:l,lidCrestFace:d,hitMeshes:[d],setLanguage:u,getLanguage:f}}var Nn='"Songti SC", "STSong", "Noto Serif CJK SC", "STKaiti", serif',cm='"STKaiti", "Kaiti SC", "Songti SC", "STSong", "Noto Serif CJK SC", serif',lm='"Baskerville", "Palatino Linotype", "Georgia", '+Nn,hm=[{id:"su-lv-zhi-wang",column:"literature",title:"\u7D20\u5C65\u4E4B\u5F80",subtitle:"\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91",author:"\u6728\u5FC3",publisher:"\u5E7F\u897F\u5E08\u8303\u5927\u5B66\u51FA\u7248\u793E \xB7 \u7406\u60F3\u56FD",year:"2007",pages:205,url:"https://book.douban.com/subject/1949679/",dimensions:{thickness:.28,height:2.18,depth:1.56},binding:{coverColor:"#eae3d2",backColor:"#e5ddca",spineColor:"#e7dfd0",pageTint:"#f7f2e7",headbandColors:["#8c7b65","#f5f0e6"],roughness:.84,metalness:.02,raisedBands:0},palette:{primary:"#eae3d2",secondary:"#fbf8f1",accent:"#8c7b65",ink:"#26231f"}},{id:"qiong-mei-ka-sui-xiang-lu",column:"literature",title:"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",subtitle:"\u6728\u5FC3\u4F5C\u54C1 \xB7 \u6563\u6587\u5C0F\u8BF4\u7CFB\u5217",author:"\u6728\u5FC3",publisher:"\u4E0A\u6D77\u4E09\u8054\u4E66\u5E97 \xB7 \u7406\u60F3\u56FD",year:"2020",pages:160,url:"https://zh.wikipedia.org/wiki/%E7%90%BC%E7%BE%8E%E5%8D%A1%E9%9A%8F%E6%83%B3%E5%BD%95",dimensions:{thickness:.25,height:2.18,depth:1.56},binding:{coverColor:"#2e4337",backColor:"#293c31",spineColor:"#2c4034",pageTint:"#f5efe2",headbandColors:["#d6ccb8","#2e4337"],roughness:.78,metalness:.05,raisedBands:0},palette:{primary:"#2e4337",secondary:"#223329",accent:"#e8e2d4",ink:"#e8e2d4"}},{id:"man-man-zou-xin-shang-a",column:"literature",title:"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",subtitle:"\u6731\u5149\u6F5C\u6563\u6587\u96C6",author:"\u6731\u5149\u6F5C",publisher:"\u4E2D\u56FD\u753B\u62A5\u51FA\u7248\u793E",year:"2015",pages:324,url:"https://zh.wikipedia.org/wiki/%E8%B0%88%E7%BE%8E",dimensions:{thickness:.36,height:2.22,depth:1.6},binding:{coverColor:"#f3efe6",backColor:"#ede8dc",spineColor:"#f1ede3",pageTint:"#f8f4ea",headbandColors:["#5b7065","#f3efe6"],roughness:.82,metalness:.01,raisedBands:0},palette:{primary:"#f3efe6",secondary:"#5b7065",accent:"#b63b2e",ink:"#262927"}},{id:"xiao-wang-zi",column:"literature",title:"\u5C0F\u738B\u5B50",subtitle:"Le Petit Prince \xB7 \u9A6C\u632F\u9A8B\u8BD1",author:"[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC",publisher:"\u4EBA\u6C11\u6587\u5B66\u51FA\u7248\u793E",year:"2003",pages:106,url:"https://book.douban.com/subject/1084336/",dimensions:{thickness:.22,height:2.14,depth:1.54},binding:{coverColor:"#436e99",backColor:"#385f86",spineColor:"#3d668f",pageTint:"#faf6ec",headbandColors:["#f2c94c","#436e99"],roughness:.74,metalness:.03,raisedBands:0},palette:{primary:"#436e99",secondary:"#294a6e",accent:"#f2c94c",ink:"#faf6ec"}},{id:"fa-lv-de-bei-lun",column:"literature",title:"\u6CD5\u5F8B\u7684\u6096\u8BBA",subtitle:"The Paradox of Law",author:"\u7F57\u7FD4",publisher:"\u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E \xB7 \u679C\u9EA6\u6587\u5316",year:"2023",pages:254,url:"https://www.goodreads.com/book/show/203774224",dimensions:{thickness:.32,height:2.38,depth:1.72},binding:{coverColor:"#1b3b42",backColor:"#163137",spineColor:"#19363d",pageTint:"#f4f2eb",headbandColors:["#c8a464","#1b3b42"],roughness:.68,metalness:.08,raisedBands:0},palette:{primary:"#1b3b42",secondary:"#132a30",accent:"#c8a464",ink:"#f0f3f2"}},{id:"huo-zhe",column:"literature",title:"\u6D3B\u7740",subtitle:"\u7CBE\u88C5\u7EAA\u5FF5\u7248",author:"\u4F59\u534E",publisher:"\u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E \xB7 \u65B0\u7ECF\u5178",year:"2017",pages:216,url:"https://book.douban.com/subject/4913064/",dimensions:{thickness:.29,height:2.2,depth:1.56},binding:{coverColor:"#181718",backColor:"#151415",spineColor:"#171617",pageTint:"#f5efe3",headbandColors:["#a82420","#d4af37"],roughness:.76,metalness:.1,raisedBands:0},palette:{primary:"#181718",secondary:"#232021",accent:"#d4af37",ink:"#a82420"}}];function uh(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var sn=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`};function mo(n,e,t,i,s,r){let o=n.createLinearGradient(e,t,i,s);for(let[a,l]of r)o.addColorStop(a,l);return o}function Ws(n,e,t,i,s,r={}){let{step:o=4,alpha:a=.045,light:l="#ffffff",dark:c="#000000",bumpAmp:h=7,slubs:d=36}=r,u=uh(s);n.save();for(let f=0;f<i;f+=o)n.fillStyle=f/o%2===0?l:c,n.globalAlpha=a*(.7+u()*.6),n.fillRect(0,f,t,1.2);for(let f=0;f<t;f+=o)n.fillStyle=f/o%2===0?c:l,n.globalAlpha=a*(.65+u()*.55),n.fillRect(f,0,1.2,i);for(let f=0;f<d;f++){n.fillStyle=u()>.45?l:c,n.globalAlpha=a*1.4;let g=u()>.35;n.fillRect(u()*t,u()*i,g?14+u()*34:1.5,g?1.5:14+u()*34)}if(n.restore(),e){e.save();for(let f=0;f<i;f+=o)e.fillStyle=sn(128+(f/o%2===0?1:-1)*h*(.75+u()*.4)),e.fillRect(0,f,t,1.4);for(let f=0;f<t;f+=o)e.fillStyle=sn(128+(f/o%2===0?-1:1)*h*.7),e.globalAlpha=.55,e.fillRect(f,0,1.4,i);e.restore()}}function hh(n,e,t,i,s,r="#cbbda4",o=!1){let a=uh(s);n.save();for(let l=0;l<(o?220:160);l++){let c=a()*t,h=a()*i;if(o)n.fillStyle=a()>.5?"#ffffff":"#0b1e33",n.globalAlpha=.022+a()*.025,n.beginPath(),n.arc(c,h,4+a()*14,0,Math.PI*2),n.fill();else{n.strokeStyle=r,n.globalAlpha=.08+a()*.12,n.lineWidth=.7+a()*.9;let d=a()*Math.PI*2,u=8+a()*24;n.beginPath(),n.moveTo(c,h),n.quadraticCurveTo(c+Math.cos(d+.4)*u*.5,h+Math.sin(d+.4)*u*.5,c+Math.cos(d)*u,h+Math.sin(d)*u),n.stroke()}}if(n.restore(),e){e.save();for(let l=0;l<260;l++)e.fillStyle=sn(128+(a()-.5)*(o?22:12)),e.globalAlpha=.35,e.beginPath(),e.arc(a()*t,a()*i,o?3+a()*8:1.5+a()*4,0,Math.PI*2),e.fill();e.restore()}}function zd(n,e,t,i,s,r,o,a=92){n.save(),o&&(n.fillStyle=o,n.fillRect(t,i,s,r)),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=1.6,n.strokeRect(t,i,s,r),n.strokeStyle="rgba(255,255,255,0.24)",n.lineWidth=1.1,n.strokeRect(t+1.5,i+1.5,s-3,r-3),n.restore(),e&&(e.fillStyle=sn(a-14),e.fillRect(t-2,i-2,s+4,r+4),e.fillStyle=sn(a),e.fillRect(t+1,i+1,s-2,r-2))}function ws(n,e,t,i,s,r=.24,o=.16,a=84){n.fillStyle=`rgba(0,0,0,${r})`,n.fillRect(t,s,i-t,2.2),n.fillStyle=`rgba(255,255,255,${o})`,n.fillRect(t,s+2.2,i-t,1.4),e&&(e.fillStyle=sn(a),e.fillRect(t,s-.5,i-t,3.5))}function qn(n,e,t,i,s,r,o={}){let{color:a="#222222",fontFamily:l=Nn,weight:c="600",step:h=r*1.14,bumpHeight:d=null}=o,u=s;for(let f of Array.from(t)){let g=f==="\uFF0C"||f==="\u3001"||f==="\u3002",v=f==="["||f==="\uFF3B",m=f==="]"||f==="\uFF3D",p=v||m,y=g?r*.72:p?r*.76:r,b=g?r*.3:0,_=g?-r*.22:0,w=(x,R)=>{x.save(),x.fillStyle=R,x.font=`${c} ${Math.round(y)}px ${l}`,x.textAlign="center",x.textBaseline="middle",p?(x.translate(i,u),x.rotate(Math.PI/2),x.fillText(v?"[":"]",0,0)):x.fillText(f,i+b,u+_),x.restore()};w(n,a),e&&d!==null&&w(e,sn(d)),u+=g?h*.52:p?h*.68:h}return u}function go(n,e,t,i,s,r,o="#b63b2e",a="#f6efe4",l=!0){let c=s/2;n.save(),n.fillStyle=l?o:a,n.fillRect(t-c,i-c,s,s),n.strokeStyle=o,n.lineWidth=Math.max(2,s*.07),n.strokeRect(t-c+1.5,i-c+1.5,s-3,s-3),n.fillStyle=l?a:o,n.font=`700 ${Math.round(s*(r.length>2?.34:.42))}px ${Nn}`,n.textAlign="center",n.textBaseline="middle",r.length===2?(n.fillText(r[0],t,i-s*.21),n.fillText(r[1],t,i+s*.23)):r.length===3?(n.fillText(r[0],t,i-s*.27),n.fillText(r[1],t-s*.2,i+s*.18),n.fillText(r[2],t+s*.2,i+s*.18)):n.fillText(r.slice(0,2),t,i),n.restore(),e&&(e.fillStyle=sn(158),e.fillRect(t-c,i-c,s,s))}function ch(n,e,t,i,s,r="#f2c94c",o=186){let a=l=>{l.beginPath();for(let c=0;c<8;c++){let h=c*Math.PI/4-Math.PI/2,d=c%2===0?s:s*.26,u=t+Math.cos(h)*d,f=i+Math.sin(h)*d;c===0?l.moveTo(u,f):l.lineTo(u,f)}l.closePath()};n.save(),n.fillStyle=r,a(n),n.fill(),n.restore(),e&&o&&(e.save(),e.fillStyle=sn(o),a(e),e.fill(),e.restore())}function um(n,e,t,i,s,r,o=2.4,a=194){let l=(c,h)=>{c.save(),c.translate(t,i),c.strokeStyle=h,c.lineWidth=o,c.lineJoin="round";for(let d=0;d<3;d++)c.save(),c.rotate(d*Math.PI*2/3),c.beginPath(),c.moveTo(0,-s),c.lineTo(s*.866,s*.5),c.lineTo(s*.52,s*.5),c.lineTo(0,-s*.38),c.lineTo(-s*.26,s*.08),c.lineTo(-s*.44,-s*.22),c.closePath(),c.stroke(),c.restore();c.beginPath(),c.moveTo(0,-s*.28),c.lineTo(0,s*.34),c.moveTo(-s*.34,-s*.06),c.lineTo(s*.34,-s*.06),c.moveTo(-s*.34,-s*.06),c.lineTo(-s*.42,s*.14),c.lineTo(-s*.26,s*.14),c.closePath(),c.moveTo(s*.34,-s*.06),c.lineTo(s*.26,s*.14),c.lineTo(s*.42,s*.14),c.closePath(),c.stroke(),c.restore()};l(n,r),e&&a&&l(e,sn(a))}function n2(n,e,t,i){let s=t/384,r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(18/384,"rgba(0,0,0,0.27)"),r.addColorStop(30/384,"rgba(255,255,255,0.04)"),r.addColorStop(.35,"rgba(255,255,255,0.11)"),r.addColorStop(.68,"rgba(0,0,0,0.03)"),r.addColorStop(356/384,"rgba(0,0,0,0.10)"),r.addColorStop(366/384,"rgba(0,0,0,0.28)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.save(),n.fillStyle=r,n.fillRect(0,0,t,i);let o=n.createLinearGradient(0,0,0,22);o.addColorStop(0,"rgba(0,0,0,0.24)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,t,22);let a=n.createLinearGradient(0,i-22,0,i);if(a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.26)"),n.fillStyle=a,n.fillRect(0,i-22,t,22),n.restore(),e){e.save(),e.globalAlpha=.72;for(let l of[18*s,t-18*s]){let c=e.createLinearGradient(l-8*s,0,l+8*s,0);c.addColorStop(0,"rgba(128,128,128,0)"),c.addColorStop(.5,sn(82)),c.addColorStop(1,"rgba(128,128,128,0)"),e.fillStyle=c,e.fillRect(l-8*s,0,16*s,i)}e.restore()}}function i2(n,e,t,i){let s=t/720,r=34*s,o=43*s;n.save();let a=n.createLinearGradient(0,0,62*s,0);if(a.addColorStop(0,"rgba(0,0,0,0.16)"),a.addColorStop(.32,"rgba(255,255,255,0.05)"),a.addColorStop(34/62,"rgba(0,0,0,0.26)"),a.addColorStop(39/62,"rgba(0,0,0,0.32)"),a.addColorStop(44/62,"rgba(255,255,255,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,62*s,i),n.strokeStyle="rgba(255,255,255,0.10)",n.lineWidth=2,n.strokeRect(2,2,t-4,i-4),n.strokeStyle="rgba(0,0,0,0.18)",n.strokeRect(t-3,0,3,i),n.restore(),e){e.save();let l=e.createLinearGradient(r-5*s,0,o+6*s,0);l.addColorStop(0,sn(128)),l.addColorStop(.45,sn(76)),l.addColorStop(.78,sn(142)),l.addColorStop(1,sn(128)),e.globalAlpha=.85,e.fillStyle=l,e.fillRect(r-5*s,0,o-r+11*s,i),e.restore()}}function dm(n,e,t,i=384,s=1024){let r=i,o=s,a=r*.5,l=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.spineColor||"#333333",n.fillRect(0,0,r,o),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,o)),l==="su-lv-zhi-wang")Ws(n,e,r,o,"su-spine",{step:4,alpha:.055,light:"#fbf7ed",dark:"#9c8f78",bumpAmp:8,slubs:48}),ws(n,e,22,r-22,66,.16,.28,86),ws(n,e,22,r-22,80,.14,.24,88),ws(n,e,22,r-22,o-82,.16,.28,86),zd(n,e,a-54,134,108,378,"#fbf8f1",94),n.strokeStyle="rgba(140,123,101,0.45)",n.lineWidth=1.2,n.strokeRect(a-46,142,92,362),qn(n,e,"\u7D20\u5C65\u4E4B\u5F80",a,198,52,{color:"#24211d",weight:"600",step:74,bumpHeight:112}),qn(n,e,"\u6728\u5FC3",a,610,38,{color:"#3b352e",weight:"500",step:52,bumpHeight:116}),go(n,e,a,o-138,54,"\u7406\u60F3\u56FD","#8c7b65","#f7f3e9",!1);else if(l==="qiong-mei-ka-sui-xiang-lu"){Ws(n,e,r,o,"qiong-spine",{step:4,alpha:.05,light:"#577363",dark:"#15211a",bumpAmp:7,slubs:32}),ws(n,e,20,r-20,64,.34,.1,82),ws(n,e,20,r-20,78,.3,.1,84),ws(n,e,20,r-20,o-78,.34,.1,82);let c=mo(n,a-40,130,a+40,760,[[0,"#f3eee2"],[.45,"#dfd6c3"],[.75,"#f7f3e8"],[1,"#c8beaa"]]);n.strokeStyle=c,n.lineWidth=1.6,n.strokeRect(a-50,128,100,466),e&&(e.strokeStyle=sn(188),e.lineWidth=2,e.strokeRect(a-50,128,100,466)),qn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",a,178,46,{color:c,weight:"600",step:68,bumpHeight:196}),qn(n,e,"\u6728\u5FC3",a,668,38,{color:c,weight:"500",step:52,bumpHeight:192}),n.strokeStyle=c,n.strokeRect(a-34,o-164,68,56),n.fillStyle=c,n.font=`600 22px ${Nn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u7406\u60F3\u56FD",a,o-136),e&&(e.fillStyle=sn(190),e.fillRect(a-34,o-164,68,56))}else if(l==="man-man-zou-xin-shang-a"){hh(n,e,r,o,"man-spine","#cfc3ad",!1);let c=n.createLinearGradient(0,o*.66,0,o);c.addColorStop(0,"rgba(143,163,152,0)"),c.addColorStop(.5,"rgba(143,163,152,0.28)"),c.addColorStop(1,"rgba(91,112,101,0.46)"),n.fillStyle=c,n.beginPath(),n.moveTo(0,o*.74),n.quadraticCurveTo(r*.42,o*.68,r,o*.73),n.lineTo(r,o),n.lineTo(0,o),n.closePath(),n.fill(),n.strokeStyle="#33312e",n.lineWidth=4.2,n.beginPath(),n.moveTo(r*.46,566),n.quadraticCurveTo(r*.76,548,r+4,534),n.stroke(),n.fillStyle="#c9564c",n.beginPath(),n.arc(r*.62,552,6.5,0,Math.PI*2),n.fill(),qn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",a,146,48,{color:"#242826",weight:"600",step:64,bumpHeight:146}),qn(n,e,"\u6731\u5149\u6F5C",a,634,34,{color:"#46524c",weight:"500",step:46,bumpHeight:142}),go(n,e,a,804,46,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),n.fillStyle="#4c5852",n.font=`500 21px ${Nn}`,n.textAlign="center",n.fillText("\u4E2D\u56FD\u753B\u62A5",a,o-86)}else if(l==="xiao-wang-zi"){let c=n.createLinearGradient(0,0,0,o);c.addColorStop(0,"#294a6e"),c.addColorStop(.55,"#436e99"),c.addColorStop(1,"#5382ad"),n.fillStyle=c,n.fillRect(0,0,r,o),hh(n,e,r,o,"prince-spine","#ffffff",!0),ch(n,e,a,98,22,"#f2c94c",188),ch(n,e,a-52,412,10,"#fae084",180),ch(n,e,a+48,728,12,"#f2c94c",182),qn(n,e,"\u5C0F\u738B\u5B50",a,188,58,{color:"#faf6ec",weight:"700",step:80,bumpHeight:176}),qn(n,e,"[\u6CD5]\u5723\u57C3\u514B\u82CF\u4F69\u91CC",a,462,29,{color:"#e8eef5",weight:"500",step:36,bumpHeight:164}),n.strokeStyle="#6da37a",n.lineWidth=3,n.beginPath(),n.moveTo(a,836),n.quadraticCurveTo(a-5,812,a,792),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(a,788,11,0,Math.PI*2),n.fill(),n.fillStyle="#faf6ec",n.font=`600 24px ${Nn}`,n.textAlign="center",n.fillText("\u4EBA\u6C11\u6587\u5B66",a,o-82)}else if(l==="fa-lv-de-bei-lun"){Ws(n,e,r,o,"law-spine",{step:4,alpha:.04,light:"#35646e",dark:"#0b1c20",bumpAmp:6,slubs:24});let c=mo(n,0,60,r,o-60,[[0,"#dec082"],[.4,"#b8914e"],[.7,"#ebd29b"],[1,"#9e7a3c"]]);n.fillStyle=c,n.fillRect(28,62,r-56,3),n.fillRect(28,72,r-56,1.5),n.fillRect(28,o-134,r-56,1.5),n.fillRect(28,o-62,r-56,3),e&&(e.fillStyle=sn(194),e.fillRect(28,62,r-56,4),e.fillRect(28,o-62,r-56,4)),um(n,e,a,146,46,c,2.8,198),qn(n,e,"\u6CD5\u5F8B\u7684\u6096\u8BBA",a,268,54,{color:"#f0f3f2",weight:"700",step:74,bumpHeight:184}),qn(n,e,"\u7F57\u7FD4\u8457",a,686,35,{color:c,weight:"600",step:48,bumpHeight:190}),n.strokeStyle=c,n.lineWidth=2,n.strokeRect(a-42,o-114,84,36),n.fillStyle=c,n.font=`700 22px ${Nn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u679C\u9EA6",a,o-96)}else if(l==="huo-zhe"){Ws(n,e,r,o,"huo-spine",{step:4,alpha:.045,light:"#3a3638",dark:"#070707",bumpAmp:7,slubs:30});let c=uh("huo-flecks-spine");for(let d=0;d<95;d++)n.fillStyle=c()>.35?"rgba(212,175,55,0.28)":"rgba(255,255,255,0.14)",n.fillRect(c()*r,c()*o,1.8,1.8);let h=mo(n,a-50,160,a+50,520,[[0,"#f6df86"],[.35,"#d4af37"],[.68,"#fff0ad"],[1,"#9e7a1c"]]);n.fillStyle=h,n.fillRect(36,74,r-72,2.4),n.fillRect(36,o-142,r-72,2),qn(n,e,"\u6D3B\u7740",a,238,92,{color:h,fontFamily:cm,weight:"700",step:132,bumpHeight:214}),go(n,e,a,536,62,"\u4F59\u534E","#a82420","#f6efe2",!0),n.fillStyle=h,n.font=`600 24px ${Nn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178",a,o-88),e&&(e.fillStyle=sn(196),e.fillRect(a-42,o-104,84,28))}n2(n,e,r,o),n.restore()}function fm(n,e,t,i=720,s=1024){let r=i,o=s,a=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.coverColor||"#333333",n.fillRect(0,0,r,o),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,o)),a==="su-lv-zhi-wang"){Ws(n,e,r,o,"su-cover",{step:4,alpha:.055,light:"#fcf9f0",dark:"#9e9079",bumpAmp:8,slubs:95}),zd(n,e,468,112,146,408,"#fbf8f1",92),n.strokeStyle="rgba(140,123,101,0.48)",n.lineWidth=1.4,n.strokeRect(479,123,124,386),qn(n,e,"\u7D20\u5C65\u4E4B\u5F80",554,176,54,{color:"#221f1b",weight:"600",step:74,bumpHeight:112}),qn(n,e,"\u6728\u5FC3",504,376,30,{color:"#5c5246",weight:"500",step:40,bumpHeight:114}),n.save();for(let l=0;l<11;l++){let c=(l-5)*2.1;n.strokeStyle=l%3===0?"rgba(38,35,31,0.42)":"rgba(38,35,31,0.78)",n.lineWidth=3.2-Math.abs(l-5)*.36,n.lineCap="round",n.beginPath(),n.moveTo(118,792+c*.8),n.bezierCurveTo(188,742+c,286,814+c*1.2,382-l*3,736+c*1.4),n.stroke()}n.restore(),ws(n,e,96,624,904,.14,.28,88),n.fillStyle="#6f6251",n.font=`500 20px ${Nn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91 \xB7 \u7406\u60F3\u56FD",98,944)}else if(a==="qiong-mei-ka-sui-xiang-lu"){Ws(n,e,r,o,"qiong-cover",{step:4,alpha:.05,light:"#577363",dark:"#142019",bumpAmp:7,slubs:72}),n.save(),n.fillStyle="#23352b",n.beginPath(),n.moveTo(42,792),n.quadraticCurveTo(280,768,r,786),n.lineTo(r,868),n.lineTo(42,868),n.closePath(),n.fill();for(let[c,h,d]of[[156,788,1.05],[238,782,.82],[312,780,.66]]){let u=(f,g,v)=>{f.strokeStyle=g,f.lineWidth=v,f.beginPath(),f.moveTo(c,h),f.lineTo(c,h-68*d),f.moveTo(c,h-38*d),f.lineTo(c-24*d,h-64*d),f.moveTo(c,h-46*d),f.lineTo(c+22*d,h-72*d),f.stroke()};u(n,"#1d2d24",3.2*d),e&&u(e,sn(92),3.5*d)}n.restore(),ws(n,e,82,r-68,790,.34,.08,84),ws(n,e,82,r-68,868,.34,.08,84),zd(n,e,452,114,168,434,"#26382e",88);let l=mo(n,452,114,620,548,[[0,"#f4efe3"],[.45,"#ded4bf"],[.75,"#f8f4ea"],[1,"#c5bba5"]]);n.strokeStyle=l,n.lineWidth=1.8,n.strokeRect(464,126,144,410),e&&(e.strokeStyle=sn(192),e.lineWidth=2.2,e.strokeRect(464,126,144,410)),qn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",556,174,48,{color:l,weight:"600",step:62,bumpHeight:198}),qn(n,e,"\u6728\u5FC3",498,392,32,{color:l,weight:"500",step:44,bumpHeight:192}),n.fillStyle=l,n.font=`500 20px ${Nn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1 \xB7 \u7406\u60F3\u56FD",92,936)}else if(a==="man-man-zou-xin-shang-a"){hh(n,e,r,o,"man-cover","#cbbda3",!1);let l=[{yBase:660,c0:"rgba(154,173,164,0.34)",c1:"rgba(243,239,230,0)",pts:[[0,686],[180,610],[340,658],[520,586],[720,646]]},{yBase:748,c0:"rgba(112,135,124,0.44)",c1:"rgba(243,239,230,0.04)",pts:[[0,742],[145,692],[310,738],[470,668],[630,718],[720,696]]},{yBase:856,c0:"rgba(79,100,90,0.58)",c1:"rgba(91,112,101,0.16)",pts:[[0,838],[210,774],[410,826],[590,768],[720,812]]}];for(let c of l){let h=n.createLinearGradient(0,c.yBase-90,0,o);h.addColorStop(0,c.c0),h.addColorStop(1,c.c1),n.fillStyle=h,n.beginPath(),n.moveTo(0,o);for(let[d,u]of c.pts)n.lineTo(d,u);n.lineTo(r,o),n.closePath(),n.fill()}n.save(),n.strokeStyle="#2b2927",n.lineCap="round",n.lineWidth=6.5,n.beginPath(),n.moveTo(0,534),n.bezierCurveTo(106,512,204,456,332,392),n.stroke(),n.lineWidth=3.4,n.beginPath(),n.moveTo(148,492),n.quadraticCurveTo(212,526,278,516),n.moveTo(226,446),n.quadraticCurveTo(254,384,306,336),n.stroke();for(let[c,h,d]of[[132,496,9],[208,452,11],[274,516,8],[282,362,10],[334,390,11],[308,334,7.5]]){for(let u=0;u<5;u++){let f=u*Math.PI*2/5-.3;n.fillStyle=u%2===0?"#c95349":"#df7f76",n.beginPath(),n.arc(c+Math.cos(f)*d*.62,h+Math.sin(f)*d*.62,d*.48,0,Math.PI*2),n.fill()}n.fillStyle="#f4e3b2",n.beginPath(),n.arc(c,h,d*.22,0,Math.PI*2),n.fill()}n.restore(),qn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",572,138,56,{color:"#222624",weight:"600",step:72,bumpHeight:146}),qn(n,e,"\u6731\u5149\u6F5C\u6563\u6587\u96C6",498,198,28,{color:"#4d5c55",weight:"500",step:40,bumpHeight:140}),qn(n,e,"\u6731\u5149\u6F5C\u8457",498,476,28,{color:"#39443f",weight:"500",step:38,bumpHeight:140}),go(n,e,572,654,54,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),go(n,e,498,672,42,"\u5149\u6F5C","#b63b2e","#f5efe6",!1)}else if(a==="xiao-wang-zi"){let l=n.createRadialGradient(r*.54,o*.42,40,r*.52,o*.48,o*.72);l.addColorStop(0,"#6393be"),l.addColorStop(.52,"#436e99"),l.addColorStop(1,"#274669"),n.fillStyle=l,n.fillRect(0,0,r,o),hh(n,e,r,o,"prince-cover","#ffffff",!0);for(let[g,v,m]of[[134,146,16],[242,98,9],[596,132,18],[634,284,11],[148,392,12],[588,526,14],[198,594,9]])ch(n,e,g,v,m,"#f2c94c",186);n.save(),n.fillStyle="#faf6ec",n.font=`700 84px ${Nn}`,n.textAlign="center",n.fillText("\u5C0F\u738B\u5B50",r*.53,224),n.fillStyle="#f5dc84",n.font=`italic 34px ${lm}`,n.fillText("Le Petit Prince",r*.53,282),n.fillStyle="rgba(250,246,236,0.88)",n.font=`500 22px ${Nn}`,n.fillText("[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC \u8457 \xB7 \u9A6C\u632F\u9A8B \u8BD1",r*.53,328),e&&(e.fillStyle=sn(178),e.font=`700 84px ${Nn}`,e.textAlign="center",e.fillText("\u5C0F\u738B\u5B50",r*.53,224)),n.restore();let c=n.createRadialGradient(r*.52,1120,120,r*.52,1160,440);c.addColorStop(0,"#e8dec3"),c.addColorStop(.65,"#c2c9b5"),c.addColorStop(1,"#8fa6a8"),n.fillStyle=c,n.beginPath(),n.arc(r*.52,1190,430,Math.PI*1.18,Math.PI*1.82),n.lineTo(r,o),n.lineTo(0,o),n.closePath(),n.fill();let h=342,d=766,u=478,f=782;n.fillStyle="#f2c94c",n.beginPath(),n.moveTo(h+6,d-88),n.bezierCurveTo(h+68,d-112,h+132,d-82,h+178,d-104),n.bezierCurveTo(h+138,d-68,h+76,d-86,h+8,d-74),n.closePath(),n.fill(),n.fillStyle="#4e8073",n.beginPath(),n.moveTo(h-14,d-82),n.lineTo(h+14,d-82),n.lineTo(h+26,d-20),n.lineTo(h-24,d-20),n.closePath(),n.fill(),n.strokeStyle="#273a4d",n.lineWidth=5,n.beginPath(),n.moveTo(h-7,d-20),n.lineTo(h-9,d+4),n.moveTo(h+7,d-20),n.lineTo(h+10,d+4),n.stroke(),n.fillStyle="#f5d9b8",n.beginPath(),n.arc(h,d-100,14,0,Math.PI*2),n.fill(),n.fillStyle="#f2c94c",n.beginPath(),n.arc(h-3,d-105,15,Math.PI*.9,Math.PI*2.15),n.arc(h+10,d-108,7,0,Math.PI*2),n.fill(),n.strokeStyle="#538262",n.lineWidth=3,n.beginPath(),n.moveTo(u,f),n.quadraticCurveTo(u-4,f-26,u+1,f-48),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(u+1,f-52,11,0,Math.PI*2),n.fill(),n.fillStyle="rgba(235,246,255,0.16)",n.strokeStyle="rgba(250,252,255,0.68)",n.lineWidth=2,n.beginPath(),n.moveTo(u-28,f+2),n.lineTo(u-28,f-52),n.arc(u,f-52,28,Math.PI,0),n.lineTo(u+28,f+2),n.fill(),n.stroke(),n.beginPath(),n.arc(u,f-82,4.5,0,Math.PI*2),n.stroke()}else if(a==="fa-lv-de-bei-lun"){Ws(n,e,r,o,"law-cover",{step:4,alpha:.042,light:"#356670",dark:"#0b1c20",bumpAmp:6,slubs:56});let l=mo(n,72,68,r-52,o-68,[[0,"#e5c889"],[.35,"#b68e4b"],[.68,"#f0d9a3"],[1,"#9b7638"]]),c=(h,d)=>{h.save(),h.strokeStyle=d,h.lineWidth=2.6,h.strokeRect(82,68,r-134,o-136),h.lineWidth=1.3,h.strokeRect(94,80,r-158,o-160);for(let u=164;u<=212;u+=24)h.beginPath(),h.arc(r*.525,558,u,-.35,Math.PI*.85),h.stroke(),h.beginPath(),h.arc(r*.525,558,u,Math.PI*1.05,Math.PI*1.82),h.stroke();h.restore()};c(n,l),e&&c(e,sn(194)),n.save(),n.fillStyle="#f0f3f2",n.font=`700 80px ${Nn}`,n.textAlign="center",n.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214),e&&(e.fillStyle=sn(184),e.font=`700 80px ${Nn}`,e.textAlign="center",e.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214)),n.fillStyle=l,n.font=`600 23px ${lm}`,n.fillText("T H E   P A R A D O X   O F   L A W",r*.525,266),n.fillRect(r*.525-150,290,300,2),um(n,e,r*.525,558,134,l,3.6,200),n.fillStyle="#f0f3f2",n.font=`600 34px ${Nn}`,n.fillText("\u7F57\u7FD4  \u8457",r*.525,846),n.fillStyle=l,n.font=`500 20px ${Nn}`,n.fillText("\u679C\u9EA6\u6587\u5316 \xB7 \u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E",r*.525,912),n.restore()}else if(a==="huo-zhe"){Ws(n,e,r,o,"huo-cover",{step:4,alpha:.048,light:"#3b3739",dark:"#060606",bumpAmp:7,slubs:68});let l=uh("huo-flecks-cover");for(let d=0;d<210;d++){n.fillStyle=l()>.32?"rgba(212,175,55,0.26)":"rgba(245,239,227,0.13)";let u=1.2+l()*1.8;n.fillRect(46+l()*(r-58),l()*o,u,u)}let c=mo(n,210,210,540,560,[[0,"#f8e38e"],[.3,"#d4af37"],[.62,"#fff3b8"],[.85,"#b88f22"],[1,"#e8c55a"]]),h=(d,u)=>{d.save(),d.fillStyle=u,d.font=`700 176px ${cm}`,d.textAlign="center",d.textBaseline="middle",d.fillText("\u6D3B",r*.52,292),d.fillText("\u7740",r*.52,482),d.restore()};h(n,c),e&&h(e,sn(216)),go(n,e,r*.52+136,548,68,"\u4F59\u534E","#a82420","#f5efe3",!0),n.fillStyle="rgba(212,175,55,0.82)",n.font=`500 22px ${Nn}`,n.textAlign="center",n.fillText("\u4F59\u534E \u8457 \xB7 \u7CBE\u88C5\u7EAA\u5FF5\u7248",r*.52,646),n.save(),n.strokeStyle=c,n.lineWidth=3.2,n.beginPath(),n.moveTo(84,774),n.quadraticCurveTo(r*.52,756,r-54,776),n.stroke();for(let d=1;d<=4;d++)n.globalAlpha=.45-d*.08,n.lineWidth=1.4,n.beginPath(),n.moveTo(104+d*16,776+d*18),n.quadraticCurveTo(r*.52,760+d*20,r-74-d*16,778+d*18),n.stroke();e&&(e.strokeStyle=sn(202),e.lineWidth=3.6,e.beginPath(),e.moveTo(84,774),e.quadraticCurveTo(r*.52,756,r-54,776),e.stroke()),n.restore(),n.fillStyle=c,n.font=`600 22px ${Nn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178 \xB7 \u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E",r*.52,926)}i2(n,e,r,o),n.restore()}var pm=[{id:"moonmath-manual",column:"tech",title:"The MoonMath Manual",subtitle:"to zk-SNARKs \xB7 A Pen-and-Paper Introduction",author:"Mirco Richter et al.",publisher:"Least Authority",year:"2022",pages:229,url:"https://github.com/LeastAuthority/moonmath-manual",dimensions:{thickness:.31,height:2.5,depth:1.92},binding:{coverColor:"#111625",backColor:"#0e1320",spineColor:"#111625",pageTint:"#f4f6fa",headbandColors:["#5ec2c6","#111625"],roughness:.64,metalness:.1,raisedBands:0},palette:{primary:"#111625",secondary:"#8a99b8",accent:"#5ec2c6",ink:"#f4f6fa"}},{id:"applied-cryptography",column:"tech",title:"Applied Cryptography",subtitle:"Protocols, Algorithms, and Source Code in C",author:"Bruce Schneier",publisher:"Wiley",year:"1996",pages:784,url:"https://www.schneier.com/books/applied-cryptography/",dimensions:{thickness:.5,height:2.42,depth:1.88},binding:{coverColor:"#9e1b22",backColor:"#8b171d",spineColor:"#981920",pageTint:"#f6f2e8",headbandColors:["#f5c242","#9e1b22"],roughness:.58,metalness:.06,raisedBands:0},palette:{primary:"#9e1b22",secondary:"#1f1416",accent:"#f5c242",ink:"#ffffff"}},{id:"intro-linear-algebra",column:"tech",title:"Introduction to Linear Algebra",subtitle:"Fifth Edition",author:"Gilbert Strang",publisher:"Wellesley-Cambridge Press",year:"2016",pages:584,url:"https://math.mit.edu/linearalgebra/",dimensions:{thickness:.42,height:2.4,depth:1.86},binding:{coverColor:"#1d4e89",backColor:"#184275",spineColor:"#1b4980",pageTint:"#f8f7f2",headbandColors:["#2e9e5b","#ffffff"],roughness:.66,metalness:.04,raisedBands:0},palette:{primary:"#1d4e89",secondary:"#2e9e5b",accent:"#d64045",ink:"#ffffff"}},{id:"graduate-applied-crypto",column:"tech",title:"A Graduate Course in Applied Cryptography",subtitle:"Version 0.6",author:"Dan Boneh & Victor Shoup",publisher:"Stanford & NYU",year:"2023",pages:1116,url:"https://toc.cryptobook.us/",dimensions:{thickness:.56,height:2.52,depth:1.96},binding:{coverColor:"#f4f1ea",backColor:"#eeeae0",spineColor:"#7a1c1c",pageTint:"#f7f4ec",headbandColors:["#7a1c1c","#d4af37"],roughness:.72,metalness:.08,raisedBands:4},palette:{primary:"#f4f1ea",secondary:"#7a1c1c",accent:"#d4af37",ink:"#221b18"}},{id:"security-engineering",column:"tech",title:"Security Engineering",subtitle:"A Guide to Building Dependable Distributed Systems \xB7 3rd Ed.",author:"Ross Anderson",publisher:"Wiley",year:"2020",pages:1232,url:"https://www.cl.cam.ac.uk/archive/rja14/book.html",dimensions:{thickness:.6,height:2.48,depth:1.94},binding:{coverColor:"#1c252c",backColor:"#182026",spineColor:"#1c252c",pageTint:"#f5f4ef",headbandColors:["#1f6e78","#e09f3e"],roughness:.62,metalness:.07,raisedBands:0},palette:{primary:"#1c252c",secondary:"#1f6e78",accent:"#e09f3e",ink:"#f5f7f9"}},{id:"serious-cryptography",column:"tech",title:"Serious Cryptography",subtitle:"A Practical Introduction to Modern Encryption",author:"Jean-Philippe Aumasson",publisher:"No Starch Press",year:"2017",pages:312,url:"https://nostarch.com/seriouscrypto",dimensions:{thickness:.34,height:2.38,depth:1.82},binding:{coverColor:"#1e1f22",backColor:"#1a1b1e",spineColor:"#1e1f22",pageTint:"#f6f4ee",headbandColors:["#f4c430","#d93829"],roughness:.68,metalness:.05,raisedBands:0},palette:{primary:"#1e1f22",secondary:"#f4c430",accent:"#d93829",ink:"#f6f4ee"}}],gt='Georgia, "Times New Roman", serif',Vt='"Helvetica Neue", "Avenir Next", Arial, sans-serif',Gd='"Arial Narrow", "Impact", "Helvetica Neue", sans-serif',zt=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`},dh=(n,e)=>{n&&typeof n.setLineDash=="function"&&n.setLineDash(e)};function zi(n,e,t,i,s,r){let o=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+o,t),n.arcTo(e+i,t,e+i,t+s,o),n.arcTo(e+i,t+s,e,t+s,o),n.arcTo(e,t+s,e,t,o),n.arcTo(e,t,e+i,t,o),n.closePath()}function Vd(n,e,t,i,s,r,o=6,a=.024){for(let l=i;l<i+r;l+=o)n.fillStyle=l/o%2===0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`,n.fillRect(t,l,s,1.5),e&&(e.fillStyle=l/o%2===0?zt(134):zt(122),e.fillRect(t,l,s,1.5));for(let l=t;l<t+s;l+=o)n.fillStyle=l/o%2===0?`rgba(255,255,255,${a*.8})`:`rgba(0,0,0,${a*.8})`,n.fillRect(l,i,1.4,r),e&&(e.fillStyle=l/o%2===0?zt(133):zt(123),e.fillRect(l,i,1.4,r))}function $e(n,e,t,i,s,r,o,a="center",l=188,c=0){for(let[h,d]of[[n,o],[e,zt(l)]]){if(!h)continue;h.save(),h.font=r,h.textAlign=a,h.textBaseline="middle";let u=c>0&&typeof h.measureText=="function"&&h.measureText(t)?.width||0;h.translate(i,s),u>c&&h.scale(c/u,1),h.fillStyle=d,h.fillText(t,0,0),h.restore()}}function gi(n,e,t,i,s,r,o,a,l,c=194){for(let[h,d]of[[n,a],[e,zt(c)]]){if(!h)continue;h.save(),h.translate(i,s),h.rotate(Math.PI/2),h.font=o,h.textAlign="center",h.textBaseline="middle";let u=l>0&&typeof h.measureText=="function"&&h.measureText(t)?.width||0;h.translate(0,r),u>l&&h.scale(l/u,1),h.fillStyle=d,h.fillText(t,0,0),h.restore()}}function nn(n,e,t,i,s,r,o,a=190){n.fillStyle=o,n.fillRect(t,i,s,r),e&&(e.fillStyle=zt(a),e.fillRect(t,i,s,r))}function mm(n,e,t,i,s,r,o,a){for(let[l,c,h]of[[n,o,a],[e,zt(194),zt(128)]])l&&(l.beginPath(),l.arc(t,i,s,0,Math.PI*2),l.fillStyle=c,l.fill(),r!==0&&(l.beginPath(),l.arc(t+r,i-s*.08,s*.88,0,Math.PI*2),l.fillStyle=h,l.fill()))}function gm(n,e,t,i,s,r,o,a=195){for(let[l,c,h]of[[n,r,o],[e,zt(a),zt(132)]])if(l){l.save(),l.translate(t,i),l.fillStyle=c;for(let d=0;d<10;d++)l.save(),l.rotate(d*Math.PI*2/10),l.fillRect(-s*.14,-s,s*.28,s*.34),l.restore();l.beginPath(),l.arc(0,0,s*.78,0,Math.PI*2),l.fill(),l.beginPath(),l.arc(0,0,s*.42,0,Math.PI*2),l.fillStyle=h,l.fill(),l.fillStyle=c;for(let d=0;d<3;d++)l.save(),l.rotate(d*Math.PI/3),l.fillRect(-s*.06,-s*.32,s*.12,s*.64),l.restore();l.restore()}}function _m(n,e,t,i=384,s=1024){let r=i,o=s,a=r*.5;switch(n.fillStyle=t.binding?.spineColor||"#1b2230",n.fillRect(0,0,r,o),e&&(e.fillStyle=zt(128),e.fillRect(0,0,r,o)),Vd(n,e,0,0,r,o,6,.025),t?.id){case"moonmath-manual":{n.strokeStyle="rgba(94,194,198,0.65)",n.lineWidth=2.2,n.beginPath(),n.arc(a,84,34,0,Math.PI*2),n.stroke(),mm(n,e,a,84,22,11,"#5ec2c6","#111625"),nn(n,e,48,142,r-96,2.5,"#5ec2c6",178),gi(n,e,"THE MOONMATH MANUAL",a,505,-24,`700 40px ${Vt}`,"#f4f6fa",640,200),gi(n,e,"zk-SNARKs  \xB7  RICHTER ET AL.",a,505,28,`600 24px ${Vt}`,"#5ec2c6",610,182),nn(n,e,48,882,r-96,2,"rgba(138,153,184,0.6)",168),$e(n,e,"Least Authority",a,938,`600 26px ${Vt}`,"#f4f6fa","center",188,r-76);break}case"applied-cryptography":{n.fillStyle="#1f1416",n.fillRect(0,0,r,146),n.fillRect(0,872,r,o-872),nn(n,e,0,142,r,5,"#f5c242",202),nn(n,e,0,152,r,2.5,"#f5c242",190),nn(n,e,0,864,r,2.5,"#f5c242",190),nn(n,e,0,872,r,5,"#f5c242",202),$e(n,e,"2ND ED.",a,82,`700 26px ${gt}`,"#f5c242","center",196),gi(n,e,"APPLIED CRYPTOGRAPHY",a,508,-26,`700 42px ${gt}`,"#ffffff",640,206),gi(n,e,"SCHNEIER",a,508,30,`700 30px ${gt}`,"#f5c242",520,196),$e(n,e,"W I L E Y",a,946,`700 32px ${gt}`,"#f5c242","center",204,r-70);break}case"intro-linear-algebra":{$e(n,e,"STRANG",a,78,`700 34px ${gt}`,"#ffffff","center",196,r-70),nn(n,e,36,114,r-72,12,"#2e9e5b",186),nn(n,e,36,132,r-72,4,"#d64045",180),gi(n,e,"Introduction to Linear Algebra",a,512,-20,`700 39px ${gt}`,"#ffffff",650,200),gi(n,e,"5th Ed.",a,512,30,`italic 600 26px ${gt}`,"#9be3b8",300,184),nn(n,e,42,882,r-84,6,"#2e9e5b",182),n.strokeStyle="#ffffff",n.lineWidth=2.5,zi(n,a-64,912,128,56,6),n.stroke(),$e(n,e,"WCP",a,940,`700 30px ${gt}`,"#ffffff","center",198);break}case"graduate-applied-crypto":{for(let c of[126,608,816,908]){let h=n.createLinearGradient(0,c-13,0,c+13);if(h.addColorStop(0,"rgba(255,235,200,0.22)"),h.addColorStop(.45,"#8e2424"),h.addColorStop(1,"rgba(15,4,4,0.48)"),n.fillStyle=h,n.fillRect(14,c-12,r-28,24),nn(n,e,18,c-15,r-36,3,"#d4af37",208),nn(n,e,18,c+12,r-36,3,"#d4af37",208),e){let d=e.createLinearGradient(0,c-14,0,c+14);d.addColorStop(0,zt(92)),d.addColorStop(.5,zt(224)),d.addColorStop(1,zt(90)),e.fillStyle=d,e.fillRect(14,c-12,r-28,24)}}n.fillStyle="#581216",n.fillRect(42,158,r-84,420),n.strokeStyle="#d4af37",n.lineWidth=3,n.strokeRect(42,158,r-84,420),e&&(e.strokeStyle=zt(202),e.lineWidth=3,e.strokeRect(42,158,r-84,420)),$e(n,e,"\u2726",a,68,`700 28px ${gt}`,"#d4af37","center",204),gi(n,e,"A Graduate Course in",a,368,-24,`italic 30px ${gt}`,"#f4f1ea",390,198),gi(n,e,"Applied Cryptography",a,368,22,`700 34px ${gt}`,"#f4f1ea",390,206),gi(n,e,"Boneh & Shoup",a,712,0,`700 25px ${gt}`,"#d4af37",172,198),$e(n,e,"v0.6",a,862,`italic 600 24px ${gt}`,"#f4f1ea","center",190),$e(n,e,"STANFORD \xB7 NYU",a,962,`700 22px ${gt}`,"#d4af37","center",198,r-64);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,456),nn(n,e,0,452,r,9,"#e09f3e",196),n.fillStyle="#e09f3e",zi(n,a-84,52,168,48,24),n.fill(),e&&(e.fillStyle=zt(194),zi(e,a-84,52,168,48,24),e.fill()),$e(n,null,"3RD ED.",a,76,`800 24px ${Vt}`,"#1c252c"),gi(n,e,"SECURITY",a,505,-46,`800 46px ${Vt}`,"#f5f7f9",620,206),gi(n,e,"ENGINEERING",a,505,6,`800 46px ${Vt}`,"#f5f7f9",620,206),gi(n,e,"ROSS ANDERSON",a,505,56,`700 25px ${Vt}`,"#e09f3e",560,190),nn(n,e,52,898,r-104,4,"#e09f3e",186),$e(n,e,"WILEY",a,950,`800 34px ${Vt}`,"#f5f7f9","center",200);break}default:{let c=Math.round(o*.13);n.fillStyle="#f4c430",n.fillRect(0,0,r,c),nn(n,e,0,c,r,6,"#d93829",186),gm(n,e,a,c*.5,36,"#1e1f22","#f4c430",196),gi(n,e,"SERIOUS CRYPTOGRAPHY",a,520,-24,`800 40px ${Gd}`,"#f6f4ee",640,204),nn(n,e,a-4,230,8,580,"#d93829",184),gi(n,e,"AUMASSON",a,520,36,`700 27px ${Vt}`,"#f4c430",500,192),nn(n,e,44,906,r-88,4,"#d93829",184),$e(n,e,"NO STARCH",a,952,`800 25px ${Vt}`,"#f6f4ee","center",194,r-68);break}}let l=n.createLinearGradient(0,0,r,0);l.addColorStop(0,"rgba(0,0,0,0.34)"),l.addColorStop(.06,"rgba(0,0,0,0.14)"),l.addColorStop(.36,"rgba(255,255,255,0.09)"),l.addColorStop(.62,"rgba(255,255,255,0.03)"),l.addColorStop(.94,"rgba(0,0,0,0.16)"),l.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=l,n.fillRect(0,0,r,o);for(let c of[18,r-22])n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(c,0,5,o),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(c+5,0,3,o),e&&(e.fillStyle=zt(86),e.fillRect(c,0,5,o),e.fillStyle=zt(142),e.fillRect(c+5,0,3,o));n.fillStyle="rgba(0,0,0,0.24)",n.fillRect(0,0,r,8),n.fillRect(0,o-8,r,8)}function ym(n,e,t,i=720,s=1024){let r=i,o=s,a=382;switch(n.fillStyle=t.binding?.coverColor||"#1b2230",n.fillRect(0,0,r,o),e&&(e.fillStyle=zt(128),e.fillRect(0,0,r,o)),Vd(n,e,0,0,r,o,7,.02),t?.id){case"moonmath-manual":{let c=n.createRadialGradient(a,600,30,a,600,340);c.addColorStop(0,"rgba(94,194,198,0.16)"),c.addColorStop(.55,"rgba(28,42,76,0.22)"),c.addColorStop(1,"rgba(17,22,37,0)"),n.fillStyle=c,n.fillRect(48,0,r-48,o),[14,7,0,-7,-14].forEach((u,f)=>mm(n,e,a+(f-2)*72,96,18,u,f===2?"#f4f6fa":"#5ec2c6","#111625")),$e(n,e,"THE MOONMATH",a,196,`700 54px ${Vt}`,"#f4f6fa","center",206,560),$e(n,e,"MANUAL",a,260,`700 54px ${Vt}`,"#f4f6fa","center",206,560),$e(n,e,"to zk-SNARKs",a,318,`600 30px ${Vt}`,"#5ec2c6","center",190),$e(n,e,"A Pen-and-Paper Introduction",a,358,`400 22px ${Vt}`,"#8a99b8","center",176);let h=625;[190,142,92].forEach((u,f)=>{for(let[g,v]of[[n,f===1?"#5ec2c6":"rgba(138,153,184,0.48)"],[e,zt(172)]])g&&(g.save(),f===0&&dh(g,[7,7]),g.strokeStyle=v,g.lineWidth=f===1?2.4:1.6,g.beginPath(),g.arc(a,h,u,0,Math.PI*2),g.stroke(),g.restore())});let d=[[a-134,h-48],[a-62,h-118],[a+74,h-108],[a+138,h+26],[a+42,h+128],[a-88,h+96]];n.strokeStyle="rgba(94,194,198,0.55)",n.lineWidth=2,n.beginPath(),d.forEach(([u,f],g)=>{let[v,m]=d[(g+2)%d.length];n.moveTo(u,f),n.lineTo(v,m)}),n.stroke(),n.strokeStyle="#f4f6fa",n.lineWidth=3,n.beginPath(),n.moveTo(a+145,h-125),n.bezierCurveTo(a-165,h-85,a-165,h+85,a+145,h+125),n.stroke(),d.forEach(([u,f],g)=>{n.fillStyle=g%2===0?"#5ec2c6":"#f4f6fa",n.beginPath(),n.arc(u,f,6.5,0,Math.PI*2),n.fill(),e&&(e.fillStyle=zt(206),e.beginPath(),e.arc(u,f,6.5,0,Math.PI*2),e.fill())}),$e(n,e,"e : G\u2081 \xD7 G\u2082 \u2192 G_T   \xB7   E(\u{1D53D}_p)",a,h,`600 21px ${gt}`,"#5ec2c6","center",192),$e(n,e,"Mirco Richter et al.",a,898,`500 25px ${Vt}`,"#f4f6fa","center",188),$e(n,e,"LEAST AUTHORITY",a,948,`700 22px ${Vt}`,"#5ec2c6","center",192);break}case"applied-cryptography":{let c=["4A 9F 0C E2 71 B8 3D 56 A0 19 C4 8E 2B F7 63 D1","F1 28 6E B3 95 04 D7 8C 3A E9 52 1F 7B C0 46 AD","83 D0 5B 17 C9 4E A2 6F 08 75 E3 9A 31 B6 FC 24"];for(let h=0;h<14;h++)$e(n,e,c[h%3],a,178+h*50,"600 20px monospace","rgba(25,6,8,0.24)","center",108,590);n.fillStyle="#1f1416",n.fillRect(0,0,r,134),n.fillRect(0,896,r,o-896),nn(n,e,0,130,r,5,"#f5c242",206),nn(n,e,0,140,r,2.5,"#f5c242",192),nn(n,e,0,888,r,2.5,"#f5c242",192),nn(n,e,0,896,r,5,"#f5c242",206),$e(n,e,"S E C O N D   E D I T I O N",a,72,`700 24px ${gt}`,"#f5c242","center",198),$e(n,e,"APPLIED",a,238,`700 64px ${gt}`,"#ffffff","center",212,590),$e(n,e,"CRYPTOGRAPHY",a,314,`700 62px ${gt}`,"#ffffff","center",212,590),nn(n,e,a-220,366,440,4,"#f5c242",200),$e(n,e,"Protocols, Algorithms, and Source Code in C",a,412,`italic 26px ${gt}`,"#fbe6a2","center",190,580),n.fillStyle="rgba(31,20,22,0.82)",zi(n,a-190,468,380,290,10),n.fill(),n.strokeStyle="#f5c242",n.lineWidth=3,n.stroke(),e&&(e.strokeStyle=zt(202),e.lineWidth=3,zi(e,a-190,468,380,290,10),e.stroke()),n.strokeRect(a-140,496,108,42),n.strokeRect(a+32,496,108,42),n.strokeRect(a-46,582,92,44),n.strokeRect(a-140,690,108,42),n.strokeRect(a+32,690,108,42),n.beginPath(),n.moveTo(a+86,538),n.lineTo(a+86,604),n.lineTo(a+46,604),n.moveTo(a-86,538),n.lineTo(a-86,650),n.lineTo(a+86,690),n.moveTo(a+86,604),n.lineTo(a-86,690),n.moveTo(a-46,604),n.lineTo(a-86,604),n.stroke(),$e(n,e,"L\u1D62\u208B\u2081",a-86,517,`700 20px ${gt}`,"#ffffff","center",192),$e(n,e,"R\u1D62\u208B\u2081",a+86,517,`700 20px ${gt}`,"#ffffff","center",192),$e(n,e,"F(K\u1D62)",a,604,`700 20px ${gt}`,"#f5c242","center",196),$e(n,e,"L\u1D62",a-86,711,`700 20px ${gt}`,"#ffffff","center",192),$e(n,e,"R\u1D62",a+86,711,`700 20px ${gt}`,"#ffffff","center",192),$e(n,e,"BRUCE SCHNEIER",a,826,`700 38px ${gt}`,"#ffffff","center",206,560),$e(n,e,"W I L E Y",a,956,`700 32px ${gt}`,"#f5c242","center",204);break}case"intro-linear-algebra":{$e(n,e,"GILBERT STRANG",a,82,`600 28px ${gt}`,"#d6e6fa","center",192),nn(n,e,96,110,r-156,6,"#2e9e5b",186),$e(n,e,"Introduction to",a,168,`400 48px ${gt}`,"#ffffff","center",204),$e(n,e,"Linear Algebra",a,232,`700 62px ${gt}`,"#ffffff","center",210,580),$e(n,e,"Fifth Edition",a,284,`italic 600 27px ${gt}`,"#a8ecc4","center",188);let c=94,h=324,d=576,u=536,f=c+150,g=h+288,v=c+d-150,m=h+288;n.fillStyle="#fbfbf8",zi(n,c,h,d,u,8),n.fill(),n.strokeStyle="#2e9e5b",n.lineWidth=4,n.stroke(),e&&(e.fillStyle=zt(150),zi(e,c,h,d,u,8),e.fill());let p=(y,b,_,w,x,R,S,E)=>{n.beginPath(),n.moveTo(y,b),n.lineTo(y+_,b+w),n.lineTo(y+_+x,b+w+R),n.lineTo(y+x,b+R),n.closePath(),n.fillStyle=S,n.fill(),n.strokeStyle=E,n.lineWidth=3,n.stroke()};p(f,g,-92,-66,74,-102,"rgba(46,158,91,0.16)","#2e9e5b"),p(f,g,-74,102,88,64,"rgba(214,64,69,0.15)","#d64045"),p(v,m,-74,-102,92,-66,"rgba(29,78,137,0.16)","#1d4e89"),p(v,m,-88,64,74,102,"rgba(214,64,69,0.15)","#d64045"),n.strokeStyle="#1d4e89",n.lineWidth=3,n.beginPath(),n.moveTo(f+36,g-88),n.quadraticCurveTo(a,g-134,v-36,m-88),n.stroke(),n.strokeStyle="#d64045",dh(n,[6,5]),n.beginPath(),n.moveTo(f+42,g+78),n.lineTo(v-8,m+4),n.stroke(),dh(n,[]),$e(n,null,"THE FOUR FUNDAMENTAL SUBSPACES",a,h+34,`700 19px ${Vt}`,"#1d4e89"),$e(n,null,"\u211D\u207F",c+138,h+74,`700 26px ${gt}`,"#1d4e89"),$e(n,null,"\u211D\u1D50",c+d-138,h+74,`700 26px ${gt}`,"#1d4e89"),$e(n,null,"Ax = b",a,g-128,`italic 700 22px ${gt}`,"#1d4e89"),$e(n,null,"Ax = 0",a,g+64,`italic 600 19px ${gt}`,"#d64045"),$e(n,null,"C(A\u1D40)",f-10,g-90,`700 22px ${gt}`,"#1f7a44"),$e(n,null,"dim r",f-10,g-62,`600 16px ${Vt}`,"#1f7a44"),$e(n,null,"N(A)",f+6,g+82,`700 22px ${gt}`,"#b52b30"),$e(n,null,"dim n\u2212r",f+6,g+108,`600 16px ${Vt}`,"#b52b30"),$e(n,null,"C(A)",v+10,m-90,`700 22px ${gt}`,"#1d4e89"),$e(n,null,"dim r",v+10,m-62,`600 16px ${Vt}`,"#1d4e89"),$e(n,null,"N(A\u1D40)",v-6,m+82,`700 22px ${gt}`,"#b52b30"),$e(n,null,"dim m\u2212r",v-6,m+108,`600 16px ${Vt}`,"#b52b30"),$e(n,null,"C(A\u1D40) \u22A5 N(A)     \xB7     C(A) \u22A5 N(A\u1D40)",a,h+u-30,`600 18px ${gt}`,"#1d4e89"),$e(n,e,"WELLESLEY - CAMBRIDGE PRESS",a,932,`700 24px ${gt}`,"#ffffff","center",194);break}case"graduate-applied-crypto":{n.fillStyle="#7a1c1c",n.fillRect(0,0,158,o),Vd(n,e,0,0,158,o,5,.032),nn(n,e,156,0,7,o,"#d4af37",212),nn(n,e,167,0,2,o,"#b89228",186);let c=440,h=216,d=352,u=448,f=406;n.strokeStyle="rgba(122,28,28,0.38)",n.lineWidth=2,n.strokeRect(194,48,486,o-96),$e(n,e,"A Graduate Course in",c,146,`400 42px ${gt}`,"#221b18","center",166,450),$e(n,e,"Applied Cryptography",c,206,`700 46px ${gt}`,"#221b18","center",170,456),nn(n,e,c-160,252,320,3,"#7a1c1c",176),$e(n,e,"Version 0.6",c,286,`italic 600 24px ${gt}`,"#7a1c1c","center",164),n.fillStyle="#faf8f2",zi(n,h,d,u,f,8),n.fill(),n.strokeStyle="#7a1c1c",n.lineWidth=2.2,n.stroke(),n.fillStyle="#f2ece0",zi(n,h+24,d+56,116,232,8),n.fill(),n.stroke(),zi(n,h+u-140,d+56,116,232,8),n.fill(),n.stroke(),$e(n,null,"Ch",h+82,d+104,`700 32px ${gt}`,"#7a1c1c"),$e(n,null,"b \u2190 {0,1}",h+82,d+156,`400 17px ${gt}`,"#221b18"),$e(n,null,"k \u2190 Gen()",h+82,d+186,`400 17px ${gt}`,"#221b18"),$e(n,null,"\u{1D49C}",h+u-82,d+108,`italic 700 36px ${gt}`,"#7a1c1c"),$e(n,null,"PPT",h+u-82,d+162,`600 17px ${Vt}`,"#221b18");for(let[g,v,m]of[[d+92,"pk",!0],[d+146,"m\u2080, m\u2081 \u2208 \u2133",!1],[d+202,"c* \u2190 Enc(k, m_b)",!0],[d+256,"b\u0302 \u2208 {0, 1}",!1]]){let p=h+148,y=h+u-148,b=m?y:p,_=m?-9:9;n.strokeStyle="#221b18",n.lineWidth=2,n.beginPath(),n.moveTo(p,g),n.lineTo(y,g),n.moveTo(b+_,g-5),n.lineTo(b,g),n.lineTo(b+_,g+5),n.stroke(),$e(n,null,v,c,g-14,`italic 17px ${gt}`,"#221b18")}$e(n,null,"Adv_CPA[\u{1D49C}, \u03A0] = | Pr[ b\u0302 = b ] \u2212 1/2 | \u2264 negl(\u03BB)",c,d+f-38,`600 18px ${gt}`,"#7a1c1c"),$e(n,e,"Dan Boneh   &   Victor Shoup",c,846,`700 28px ${gt}`,"#221b18","center",172,440),$e(n,e,"STANFORD  \xB7  NYU",c,908,`700 20px ${Vt}`,"#7a1c1c","center",168);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,560),nn(n,e,0,556,r,10,"#e09f3e",202);let c=290,h=[[a,c],[a-165,c-110],[a+165,c-110],[a-205,c+65],[a+205,c+65],[a-82,c-185],[a+82,c-185],[a-96,c+155],[a+96,c+155],[a-72,c-32],[a+72,c-32],[a,c+88]];for(let d of[210,132])n.save(),dh(n,[8,6]),n.strokeStyle="rgba(245,247,249,0.25)",n.lineWidth=2,n.beginPath(),n.arc(a,c,d,0,Math.PI*2),n.stroke(),n.restore();n.strokeStyle="rgba(245,247,249,0.42)",n.lineWidth=2.2,n.beginPath();for(let d=0;d<h.length;d++)for(let u=d+1;u<h.length;u++)Math.hypot(h[d][0]-h[u][0],h[d][1]-h[u][1])<195&&(n.moveTo(h[d][0],h[d][1]),n.lineTo(h[u][0],h[u][1]));n.stroke(),h.forEach(([d,u],f)=>{let g=f===0||f>8;n.fillStyle=g?"#e09f3e":"#f5f7f9",n.beginPath(),n.arc(d,u,g?10:6.5,0,Math.PI*2),n.fill(),n.strokeStyle="#1c252c",n.lineWidth=2.5,n.stroke(),e&&(e.fillStyle=zt(198),e.beginPath(),n.arc(d,u,g?10:6.5,0,Math.PI*2),e.arc(d,u,g?10:6.5,0,Math.PI*2),e.fill())}),n.fillStyle="#e09f3e",zi(n,a-118,594,236,44,22),n.fill(),$e(n,null,"3RD EDITION",a,616,`800 22px ${Vt}`,"#1c252c"),$e(n,e,"SECURITY",a,696,`800 64px ${Vt}`,"#f5f7f9","center",210,580),$e(n,e,"ENGINEERING",a,766,`800 64px ${Vt}`,"#f5f7f9","center",210,580),$e(n,e,"A Guide to Building Dependable Distributed Systems",a,824,`500 22px ${Vt}`,"#9ec5cb","center",178,580),$e(n,e,"ROSS ANDERSON",a,886,`700 30px ${Vt}`,"#e09f3e","center",198),$e(n,e,"WILEY",a,954,`800 28px ${Vt}`,"#f5f7f9","center",198);break}default:{let c=Math.round(o*.13),h=626;n.fillStyle="#f4c430",n.fillRect(0,0,r,c);for(let u=12;u<c-8;u+=8)n.fillStyle="rgba(30,31,34,0.08)",n.fillRect(0,u,r,2);$e(n,null,"THE FINEST IN GEEK ENTERTAINMENT\u2122",a,c*.52,`800 18px ${Vt}`,"#1e1f22"),nn(n,e,0,c,r,6,"#1e1f22",150),$e(n,e,"SERIOUS",a,206,`800 72px ${Gd}`,"#f6f4ee","center",210,580),$e(n,e,"CRYPTOGRAPHY",a,282,`800 70px ${Gd}`,"#f6f4ee","center",210,580);for(let[u,f]of[[n,"#d93829"],[e,zt(178)]])u&&(u.save(),u.translate(a,358),u.rotate(-.022),u.fillStyle=f,zi(u,-284,-26,568,52,4),u.fill(),u===n&&(u.font=`700 20px ${Vt}`,u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.fillText("A PRACTICAL INTRODUCTION TO MODERN ENCRYPTION",0,1)),u.restore());for(let[u,f,g]of[[n,"#f4c430","#1e1f22"],[e,zt(198),zt(128)]])if(u){u.save(),u.strokeStyle=f,u.lineWidth=18,u.beginPath(),u.arc(a,h-118,68,Math.PI,0),u.stroke(),[178,146,108,66].forEach((v,m)=>{u.strokeStyle=m%2===0?f:u===n?"#f6f4ee":zt(192),u.lineWidth=m===0?5:3,u.beginPath(),u.arc(a,h,v,0,Math.PI*2),u.stroke()});for(let v=0;v<52;v++){let m=v*Math.PI*2/52,p=v%2===0?146:162;u.strokeStyle=u===n?"#f6f4ee":zt(188),u.lineWidth=v%2===0?2.2:1.2,u.beginPath(),u.moveTo(a+Math.cos(m)*p,h+Math.sin(m)*p),u.lineTo(a+Math.cos(m)*176,h+Math.sin(m)*176),u.stroke()}u.fillStyle=f,u.beginPath(),u.arc(a,h-10,20,0,Math.PI*2),u.moveTo(a-11,h-2),u.lineTo(a-18,h+34),u.lineTo(a+18,h+34),u.lineTo(a+11,h-2),u.closePath(),u.fill(),u.fillStyle=g,u.beginPath(),u.arc(a,h-10,9,0,Math.PI*2),u.fill(),u.restore()}let d="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let u=0;u<26;u++){let f=u*Math.PI*2/26-Math.PI/2;$e(n,null,d[u],a+Math.cos(f)*127,h+Math.sin(f)*127,`700 15px ${gt}`,u%2===0?"#f4c430":"#f6f4ee")}$e(n,e,"JEAN-PHILIPPE AUMASSON",a,876,`700 28px ${Vt}`,"#f4c430","center",196),gm(n,e,a-122,946,20,"#f6f4ee","#1e1f22",194),$e(n,e,"NO STARCH PRESS",a+18,946,`800 22px ${Vt}`,"#f6f4ee","center",192);break}}let l=n.createLinearGradient(0,0,56,0);if(l.addColorStop(0,"rgba(0,0,0,0.28)"),l.addColorStop(.58,"rgba(0,0,0,0.06)"),l.addColorStop(.66,"rgba(0,0,0,0.34)"),l.addColorStop(.76,"rgba(255,255,255,0.10)"),l.addColorStop(1,"rgba(0,0,0,0.0)"),n.fillStyle=l,n.fillRect(0,0,56,o),n.strokeStyle="rgba(255,255,255,0.07)",n.lineWidth=3,n.strokeRect(2,2,r-4,o-4),e){let c=e.createLinearGradient(30,0,48,0);c.addColorStop(0,zt(132)),c.addColorStop(.45,zt(80)),c.addColorStop(.82,zt(148)),c.addColorStop(1,zt(128)),e.fillStyle=c,e.fillRect(30,0,18,o)}}var Hd=[...hm,...pm],fh=384,ph=1024,mh=720,gh=1024;function _h(n){return!n||typeof n!="string"?null:n.startsWith("book:")?n.slice(5):n}function s2(n,e,t,i=14,s=6){let r=new kt(n,e,i,s),o=r.attributes.position;for(let a=0;a<o.count;a+=1){let c=o.getX(a)/Math.max(1e-4,n)+.5,h=Math.exp(-Math.pow((c-.07)/.045,2))+Math.exp(-Math.pow((c-.93)/.045,2)),d=Math.sin(c*Math.PI)*t-h*(t*.22);o.setZ(a,d)}return r.computeVertexNormals(),r}function r2(n,e){if(!e)return{map:null,bumpMap:null};let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d"),s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");if(i&&r){i.fillStyle="#fbf8f0",i.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let l=0;l<256;l+=2){let c=240+l*17%14;i.fillStyle=`rgb(${c}, ${c-3}, ${c-9})`,i.fillRect(l,0,1,256);let h=l%4===0?148:112;r.fillStyle=`rgb(${h}, ${h}, ${h})`,r.fillRect(l,0,1,256)}i.fillStyle="rgba(155, 138, 112, 0.08)";for(let l=16;l<256;l+=32)i.fillRect(l,0,2,256)}let o=n(new En(t));o.colorSpace=Ht,o.wrapS=o.wrapT=Xi,o.repeat.set(3,1);let a=n(new En(s));return a.wrapS=a.wrapT=Xi,a.repeat.set(3,1),{map:o,bumpMap:a}}function o2(n,e,t){if(!e)return null;let i=document.createElement("canvas");i.width=128,i.height=32;let s=i.getContext("2d");if(s){let[o,a]=t||["#c8a464","#2b303a"];for(let l=0;l<128;l+=8)s.fillStyle=l/8%2===0?o:a,s.fillRect(l,0,8,32);s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(0,24,128,8)}let r=n(new En(i));return r.colorSpace=Ht,r}function a2(n){let e=n?.books;if(!e)return null;if(Array.isArray(e)){let t=new Map;for(let i of e)i&&typeof i.id=="string"&&t.set(i.id,i);return t}return typeof e=="object"?new Map(Object.entries(e)):null}function l2(n){let e=a2(n);if(!e)return Hd;let t=new Map(Hd.map(s=>[s.id,s]));return(Array.isArray(n.books)?Array.from(e.keys(),s=>t.get(s)).filter(Boolean):Hd).map(s=>{let r=e.get(s.id);return r?{...s,title:r.title??s.title,subtitle:r.subtitle??s.subtitle,author:r.author??s.author,publisher:r.publisher??s.publisher,year:r.year??s.year,url:r.url??s.url,badgeEn:r.badge_en??r.badgeEn??s.badgeEn,badgeZh:r.badge_zh??r.badgeZh??s.badgeZh}:s})}function vm(n,e,t){if(!e)return n(new Ye({color:"#cfa968",roughness:.28,metalness:.85}));let i=document.createElement("canvas");i.width=768,i.height=96;let s=i.getContext("2d");if(s){let o=s.createLinearGradient(0,0,768,96);o.addColorStop(0,"#dfc084"),o.addColorStop(.5,"#c89f58"),o.addColorStop(1,"#e5c88e"),s.fillStyle=o,s.fillRect(0,0,768,96),s.strokeStyle="rgba(52, 36, 14, 0.55)",s.lineWidth=3,s.strokeRect(10,8,748,80),s.fillStyle="#8b6830";for(let a of[34,734])s.beginPath(),s.arc(a,48,6,0,Math.PI*2),s.fill();s.fillStyle="#2a1c0b",s.textAlign="center",s.textBaseline="middle",s.font='600 34px "Baskerville", "Palatino Linotype", Georgia, serif',s.fillText(String(t||""),384,50)}let r=n(new En(i));return r.colorSpace=Ht,n(new Ye({map:r,roughness:.3,metalness:.82}))}function Sm({track:n=o=>o,shadow:e=!0,hasBrowserDom:t=typeof document<"u",textures:i=null,bookConfig:s=null,onTextureLoad:r=()=>{}}={}){function o(ne,pe,Ne,D=.032,xe=3){let he=new ln(ne,pe,Ne,xe,Math.min(D,ne*.45,pe*.45,Ne*.45));return n(lh(he,[ne,pe,Ne]))}let a=cn(n(new Ye({color:"#6e4c32",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.006,roughness:.52,metalness:.06})),{rimColor:"#ffebc8",rimStrength:.14,rimPower:2.9}),l=cn(n(new Ye({color:"#cfa87c",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#fff1d4",rimStrength:.15,rimPower:2.8}),c=cn(n(new Ye({color:"#b89066",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.007,roughness:.68,metalness:.03})),{rimColor:"#ffedd0",rimStrength:.1,rimPower:3}),h=n(new Ye({color:"#cfa968",roughness:.25,metalness:.88})),d=cn(n(new Ye({color:"#e5ddd0",map:i?.linen||null,bumpMap:i?.linen||null,bumpScale:.008,roughness:.9})),{rimColor:"#fff4df",rimStrength:.16,rimPower:2.6}),u=n(new Ye({color:"#8f4f2d",roughness:.58,metalness:.06})),f=cn(n(new Mn({color:"#9db5a5",roughness:.22,metalness:.02,clearcoat:.65,clearcoatRoughness:.16})),{rimColor:"#e8fff2",rimStrength:.18,rimPower:2.5}),g=n(new Cn({color:"#ffe6bd"})),v=r2(n,t),m=new Map,p=new yt;p.name="studio-bookshelf";let y=7.64,b=15.25,_=2.76,w=.26,x=y-w*2,R=new z(o(y-.16,.52,_-.14,.03,2),a);R.position.set(0,.34,0),R.castShadow=e,R.receiveShadow=e,p.add(R);let S=n(new ft(.1,.08,.1,16));for(let[ne,pe]of[[-y/2+.38,-_/2+.32],[y/2-.38,-_/2+.32],[-y/2+.38,_/2-.32],[y/2-.38,_/2-.32]]){let Ne=new z(S,h);Ne.position.set(ne,.05,pe),p.add(Ne)}let E=o(w,b-.36,_,.04,3);for(let ne of[-y/2+w/2,y/2-w/2]){let pe=new z(E,a);pe.position.set(ne,(b-.36)/2+.18,0),pe.castShadow=e,pe.receiveShadow=e,p.add(pe)}let I=new z(o(y+.16,.22,_+.14,.03,2),a);I.position.set(0,b-.22,.04),I.castShadow=e,p.add(I);let U=new z(o(y+.32,.2,_+.26,.03,2),a);U.position.set(0,b-.04,.08),U.castShadow=e,p.add(U);let H=new z(n(new mn(y-.24,b-.65,.1)),c);H.position.set(0,b/2+.05,-_/2+.08),H.receiveShadow=e,p.add(H);let X=n(new mn(.03,b-.72,.02));for(let ne=-3;ne<=3;ne+=.75){let pe=new z(X,a);pe.position.set(ne,b/2+.05,-_/2+.14),p.add(pe)}let N=.22,Z=o(x+.04,N,_-.14,.028,3),oe=o(x+.04,.25,.09,.02,2),j=[.68,4.04,7.42,10.98,14.18];for(let ne of j){let pe=new z(Z,l);pe.position.set(0,ne,.02),pe.castShadow=e,pe.receiveShadow=e,p.add(pe);let Ne=new z(oe,a);Ne.position.set(0,ne-.01,_/2-.03),p.add(Ne)}let G=j[2]+N/2,K=j[3]-N/2,ie=K-G,J=new z(o(.22,ie+.04,_-.2,.028,2),a);J.position.set(0,G+ie/2,.01),J.castShadow=e,J.receiveShadow=e,p.add(J);let Be=j[2]-N/2-(j[1]+N/2),Oe=new z(o(.2,Be+.04,_-.24,.024,2),a);Oe.position.set(0,j[1]+N/2+Be/2,0),Oe.castShadow=e,p.add(Oe);for(let ne of[-1.78,1.78]){let pe=new z(n(new mn(3.05,.032,.07)),g);pe.position.set(ne,K-.018,.86),p.add(pe)}let ct=s?.left_plaque??s?.leftPlaque??"Literature",Qe=s?.right_plaque??s?.rightPlaque??"Research",at=vm(n,t,ct),ce=vm(n,t,Qe),ge=n(new ln(1.72,.21,.028,2,.008)),Le=new z(ge,at);Le.position.set(-1.78,j[2]-.01,_/2+.022),p.add(Le);let He=new z(ge,ce);He.position.set(1.78,j[2]-.01,_/2+.022),p.add(He);let ke=[R,I,U,H,J,Oe,Le,He];function Ze(ne,pe,Ne){let{thickness:D,height:xe,depth:he}=ne.dimensions,we=ne.binding,Pe=.022,L=Math.min(.036,D*.11),Q=null,se=null,Ee=null,ze=null;if(t){let Pn=document.createElement("canvas");Pn.width=fh,Pn.height=ph;let xn=Pn.getContext("2d"),T=document.createElement("canvas");T.width=fh,T.height=ph;let V=T.getContext("2d");V&&(V.fillStyle="#808080",V.fillRect(0,0,fh,ph)),xn&&pe(xn,V,ne,fh,ph),Q=n(new En(Pn)),Q.colorSpace=Ht,Q.anisotropy=8,se=n(new En(T));let $=document.createElement("canvas");$.width=mh,$.height=gh;let ee=$.getContext("2d"),te=document.createElement("canvas");te.width=mh,te.height=gh;let Ge=te.getContext("2d");Ge&&(Ge.fillStyle="#808080",Ge.fillRect(0,0,mh,gh)),ee&&Ne(ee,Ge,ne,mh,gh),Ee=n(new En($)),Ee.colorSpace=Ht,Ee.anisotropy=8,ze=n(new En(te)),m.set(ne.id,{image:$,dataUrl:""})}let ot=new yt;ot.name=`studio-book-${ne.id}`;let xt=n(new Ye({color:t?"#ffffff":we.spineColor,map:Q,bumpMap:se,bumpScale:.0055,roughness:we.roughness,metalness:we.metalness})),Ut=n(new Ye({color:t?"#ffffff":we.coverColor,map:Ee,bumpMap:ze,bumpScale:.0048,roughness:we.roughness,metalness:we.metalness,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),Xt=n(new Ye({color:we.coverColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:we.roughness,metalness:we.metalness})),$t=n(new Ye({color:we.backColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:we.roughness,metalness:we.metalness})),Ct=n(new Ye({color:we.pageTint||"#f6f2e8",map:v.map,bumpMap:v.bumpMap,bumpScale:.004,roughness:.88,metalness:0})),Un=o2(n,t,we.headbandColors),hn=n(new Ye({color:t?"#ffffff":we.headbandColors?.[0]||"#c8a464",map:Un,roughness:.82})),qt=new yt;qt.position.set(0,xe/2,0),ot.add(qt);let _n=n(s2(D,xe,L)),bn=new z(_n,xt);if(bn.position.set(0,0,he/2-.004),bn.castShadow=e,bn.receiveShadow=e,qt.add(bn),we.raisedBands&&we.raisedBands>0){let Pn=[];for(let V=0;V<=8;V+=1){let $=V/8,ee=($-.5)*(D*.96),te=Math.sin($*Math.PI)*L+.009;Pn.push(new C(ee,0,te))}let xn=n(new qi(new Hn(Pn),12,.011,7,!1)),T=[.17,.39,.61,.83].slice(0,we.raisedBands);for(let V of T){let $=new z(xn,$t.color?xt:h);$.position.set(0,xe*(V-.5),he/2-.004),qt.add($)}}let Yn=n(new ln(Pe,xe,he,2,.006)),Rn=new z(Yn,Xt);Rn.position.set(D/2-Pe/2,0,0),Rn.castShadow=e,Rn.receiveShadow=e,qt.add(Rn);let Fn=new z(Yn,$t);Fn.position.set(-D/2+Pe/2,0,0),Fn.castShadow=e,Fn.receiveShadow=e,qt.add(Fn);let Bn=new z(n(new kt(he-.01,xe-.01)),Ut);Bn.rotation.y=Math.PI/2,Bn.position.set(D/2+8e-4,0,0),Bn.castShadow=!1,Bn.receiveShadow=e,qt.add(Bn);let ei=Math.max(.05,D-Pe*2-.004),Ai=xe-.068,ti=he-.058,ni=new z(n(new mn(ei,Ai,ti)),Ct);ni.position.set(0,0,.016),ni.castShadow=e,ni.receiveShadow=e,qt.add(ni);let Ei=n(new ft(.016,.016,ei*.94,10));Ei.rotateZ(Math.PI/2);for(let Pn of[.036,xe-.036]){let xn=new z(Ei,hn);xn.position.set(0,Pn-xe/2,he/2-.014),qt.add(xn)}return{group:ot,pivot:qt,hitMeshes:[bn,Rn,Fn,Bn,ni]}}let rt=[],de=[];function Te({books:ne,paintSpineFn:pe,paintCoverFn:Ne,startX:D,shelfY:xe}){if(ne.length===0)return;let he=D,we=1.08;ne.forEach((Ee,ze)=>{let{thickness:ot,depth:xt}=Ee.dimensions,Ut=he+ot/2,Xt=we-xt/2,$t=Ze(Ee,pe,Ne),Ct=(ze%3-1)*.004;$t.group.position.set(Ut,xe,Xt),$t.group.rotation.z=Ct,p.add($t.group);let Un={...Ee,index:rt.length,group:$t.group,pivot:$t.pivot,hitMeshes:$t.hitMeshes,restX:Ut,restY:xe,restZ:Xt,restRotZ:Ct,curPull:0,curSelect:0};rt.push(Un),de.push({id:`book:${Ee.id}`,targets:$t.hitMeshes,recursive:!1}),he+=ot+.016});let Pe=new yt;Pe.name="studio-bookend",Pe.position.set(he+.06,xe,.22);let L=new z(n(new ln(.05,1.36,1.18,2,.014)),h);L.position.set(-.03,.68,0),L.castShadow=e,Pe.add(L);let Q=new z(n(new ln(.32,.042,1.18,2,.012)),h);Q.position.set(.11,.021,0),Pe.add(Q);let se=new z(o(.2,.84,.92,.028,2),a);se.position.set(.1,.44,0),se.castShadow=e,Pe.add(se),p.add(Pe)}let be=l2(s);Te({books:be.filter(ne=>ne.column==="literature"),paintSpineFn:dm,paintCoverFn:fm,startX:-3.4,shelfY:G}),Te({books:be.filter(ne=>ne.column==="tech"),paintSpineFn:_m,paintCoverFn:ym,startX:.24,shelfY:G}),de.push({id:"bookcase",targets:ke,recursive:!1});let Se=j[3]+N/2,Ce=hs(n,[[0,0],[.34,0],[.38,.05],[.52,.42],[.54,.88],[.44,1.12],[.19,1.24],[.16,1.78],[.24,1.92],[.27,1.96],[.22,1.96],[.13,1.78],[0,1.18]],40),De=new z(Ce,f);De.position.set(2.12,Se,.16),De.castShadow=e,De.receiveShadow=e,p.add(De);let Xe=j[0]+N/2;{let D=new z(n(new ln(2.35,1.48,1.9,3,.05)),d);D.position.set(-1.85,Xe+1.48/2,.08),D.castShadow=e,D.receiveShadow=e,p.add(D);let xe=new z(n(new ln(2.35+.06,.2,1.96,2,.04)),d);xe.position.set(-1.85,Xe+1.48-.08,.08),p.add(xe);let he=new z(n(new ln(.38,.12,.05,2,.02)),u);he.position.set(-1.85,Xe+1.48*.52,1.05),p.add(he)}let ae=new Map(rt.map(ne=>[ne.id,ne])),Je=null,B=null,ht=0,ut=0,P=0,M=0;function Y(ne){let pe=_h(ne);return pe&&ae.get(pe)||null}function q(ne){let pe=_h(ne),Ne=m.get(pe);if(!Ne)return"";if(Ne.dataUrl)return Ne.dataUrl;try{let D=document.createElement("canvas");D.width=360,D.height=512;let xe=D.getContext("2d");xe&&(xe.drawImage(Ne.image,0,0,D.width,D.height),Ne.dataUrl=D.toDataURL("image/jpeg",.9))}catch{}return Ne.dataUrl}function re(ne){Je=_h(ne)}function Me(){ht=0,ut=0}function Re(ne){let pe=_h(ne);pe!==B&&Me(),B=pe}function fe(ne=0,pe=0){return B?(ht=mi.clamp(ht+ne,-1.45,1.15),ut=mi.clamp(ut+pe,-.38,.38),!0):!1}function me(ne=1){if(!rt.length)return null;let pe=B?rt.findIndex(xe=>xe.id===B):-1,D=((pe>=0?pe:ne>=0?-1:0)+ne+rt.length)%rt.length;return rt[D]||null}function F(){p.updateWorldMatrix(!0,!1);let ne=new C(0,G+1.14,.35),pe=new C(0,G+1.24,7.85);return{target:ne.applyMatrix4(p.matrixWorld).toArray(),position:pe.applyMatrix4(p.matrixWorld).toArray()}}function le(ne){let pe=Y(ne);if(!pe)return F();p.updateWorldMatrix(!0,!1);let Ne=pe.restY+pe.dimensions.height*.5+.08,D=pe.restZ+pe.dimensions.depth+.26,xe=Math.max(4.55,pe.dimensions.height*2.12),he=Math.min(pe.restX+.48,3.32),we=Math.min(pe.restX+.68,3.48),Pe=new C(he,Ne,D),L=new C(we,Ne+.12,D+xe);return{target:Pe.applyMatrix4(p.matrixWorld).toArray(),position:L.applyMatrix4(p.matrixWorld).toArray()}}function ue({evening:ne=!1}={}){g.color.set(ne?"#ffdca3":"#fff0d4")}function _e({dt:ne=1/60}={}){let pe=Math.min(1,ne*10.5);P+=(ht-P)*Math.min(1,ne*14),M+=(ut-M)*Math.min(1,ne*14);let Ne=!1;for(let D of rt){let xe=B===D.id,he=xe?1:0,we=Je===D.id&&he===0?1:0;D.curSelect+=(he-D.curSelect)*pe,D.curPull+=(we-D.curPull)*pe,Math.abs(he-D.curSelect)<5e-4&&(D.curSelect=he),Math.abs(we-D.curPull)<5e-4&&(D.curPull=we);let Pe=mi.smoothstep(D.curSelect,0,.46),L=mi.smoothstep(D.curSelect,.48,1),Q=D.dimensions.depth+.14,se=D.curPull*(1-Pe)*.22+Pe*Q+L*.14,Ee=D.curPull*(1-Pe)*.02+L*.11,ze=L*.06,ot=xe?P*L:0,xt=xe?M*L:0,Ut=D.curPull*(1-Pe)*.03,Xt=D.restX+ze,$t=D.restY+Ee,Ct=D.restZ+se,Un=-(he>0?0:Ut)-L*.64+ot,hn=D.restRotZ*(1-Pe),qt=-L*.045+xt,{position:_n,rotation:bn}=D.group;_n.x===Xt&&_n.y===$t&&_n.z===Ct&&bn.x===0&&bn.y===Un&&bn.z===hn&&D.pivot.rotation.x===qt||(_n.set(Xt,$t,Ct),bn.set(0,Un,hn),D.pivot.rotation.x=qt,Ne=!0)}return Ne}return r(),{bookcaseGroup:p,books:rt,interactiveItems:de,getBookById:Y,getAdjacentBook:me,getCoverPreviewDataUrl:q,setHoveredBook:re,setSelectedBook:Re,rotateSelectedBook:fe,resetSelectedBookInspect:Me,getSelectedBookId:()=>B,getBookcaseFocusPose:F,getBookFocusPose:le,setAtmosphere:ue,update:_e}}function h2(n){if(typeof document<"u"){let e=document.querySelector('link[rel="icon"]')?.getAttribute("href")||"",i=e.indexOf("/assets/images/retro-icon.svg");if(i>=0)return e.slice(0,i)+n}return n}function fr(n,e,t){let i=-n/2,s=-e/2,r=Math.min(t,n/2,e/2),o=new Di;return o.moveTo(i+r,s),o.lineTo(i+n-r,s),o.quadraticCurveTo(i+n,s,i+n,s+r),o.lineTo(i+n,s+e-r),o.quadraticCurveTo(i+n,s+e,i+n-r,s+e),o.lineTo(i+r,s+e),o.quadraticCurveTo(i,s+e,i,s+e-r),o.lineTo(i,s+r),o.quadraticCurveTo(i,s,i+r,s),o}function u2(n,e,t){let i=n/2,s=Math.min(t,i,e),r=new Di;return r.moveTo(-i,e/2),r.lineTo(i,e/2),r.lineTo(i,-e/2+s),r.quadraticCurveTo(i,-e/2,i-s,-e/2),r.lineTo(-i+s,-e/2),r.quadraticCurveTo(-i,-e/2,-i,-e/2+s),r.closePath(),r}function bm({shadow:n=!0,initialLanguage:e="en",initialLidOpen:t=!0,bookConfig:i=null,onTextureLoad:s=()=>{},onTexturesReady:r=()=>{}}={}){J0(.024);let o=new Set,a=!1,l=A=>(A&&typeof A.dispose=="function"&&o.add(A),A),c=new yt;c.name="studio-root";let h=typeof document<"u"&&typeof Image<"u",d=h?new ca:null,u=0,f=!1,g=!1;function v(){!g&&f&&u<=0&&(g=!0,r())}function m(){u+=1;let A=!1;return()=>{A||(A=!0,u=Math.max(0,u-1),v())}}function p(A,W="#d8d0c4"){let ve=l(new Ye({color:h?"#ffffff":W,roughness:.58,metalness:.02}));if(d){let Fe=m(),O=l(d.load(h2(A),lt=>{lt.colorSpace=Ht,ve.needsUpdate=!0,s(),Fe()},void 0,()=>Fe()));O.colorSpace=Ht,ve.map=O}return ve}let y=em(l),b=tm(l,y.contactShadow),_=l(y.wood.clone());_.wrapS=_.wrapT=Xi,_.repeat.set(7,7),_.needsUpdate=!0;function w(A,W,ve,Fe=.036,O=3){let lt=new ln(A,W,ve,O,Math.min(Fe,A*.45,W*.45,ve*.45));return l(lh(lt,[A,W,ve]))}let x=l(new Ye({color:"#e7dfd2",map:y.plaster,bumpMap:y.plaster,bumpScale:.008,roughness:.94,metalness:0,side:di})),R=l(new Ye({color:"#ded4c3",map:y.plaster,bumpMap:y.plaster,bumpScale:.008,roughness:.95,metalness:0,side:di})),S=l(new Ye({color:"#eeeae0",map:y.plaster,bumpMap:y.plaster,bumpScale:.005,roughness:.96,metalness:0,side:di})),E=l(new Ye({color:"#be986e",map:_,bumpMap:_,bumpScale:.006,roughness:.7,metalness:.03,side:di})),I=l(new Ye({color:"#9c7852",roughness:.86,metalness:.02})),U=cn(l(new Ye({color:"#c79e72",map:y.wood,bumpMap:y.wood,bumpScale:.006,roughness:.62,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),H=cn(l(new Ye({color:"#8f6845",map:y.wood,bumpMap:y.wood,bumpScale:.006,roughness:.64,metalness:.05})),{rimColor:"#f5e2bc",rimStrength:.12,rimPower:3}),X=cn(l(new Ye({color:"#725035",map:y.wood,bumpMap:y.wood,bumpScale:.005,roughness:.56,metalness:.05})),{rimColor:"#f5e0b8",rimStrength:.12,rimPower:3}),N=cn(l(new Ye({color:"#cda77b",map:y.wood,bumpMap:y.wood,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#f7e8ca",rimStrength:.12,rimPower:3}),Z=cn(l(new Ye({color:"#be9568",map:y.wood,bumpMap:y.wood,bumpScale:.006,roughness:.6,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),oe=cn(l(new Ye({color:"#9c968d",map:y.felt,bumpMap:y.felt,bumpScale:.012,roughness:.95,metalness:.01})),{rimColor:"#f5ead6",rimStrength:.1,rimPower:2.9}),j=cn(l(new Ye({color:"#ddd4c4",map:y.linen,bumpMap:y.linen,bumpScale:.01,roughness:.96,metalness:0})),{rimColor:"#f7ecda",rimStrength:.08,rimPower:3}),G=cn(l(new Ye({color:"#c0af96",map:y.linen,bumpMap:y.linen,bumpScale:.01,roughness:.95,metalness:0})),{rimColor:"#f5e8d2",rimStrength:.08,rimPower:3}),K=cn(l(new Ye({color:"#dcd3c4",map:y.linen,bumpMap:y.linen,bumpScale:.008,roughness:.93,metalness:0,emissiveMap:y.linen,emissive:"#ffe2b8",emissiveIntensity:0})),{rimColor:"#f7ecd8",rimStrength:.14,rimPower:2.8}),ie=cn(l(new Ye({color:"#bf6840",bumpMap:y.plaster,bumpScale:.005,roughness:.78,metalness:.03})),{rimColor:"#f8e0bc",rimStrength:.14,rimPower:2.8}),J=l(new Ye({color:"#c7a160",roughness:.28,metalness:.84})),Be=cn(l(new Mn({color:"#e8e1d5",roughness:.3,metalness:.02,clearcoat:.4,clearcoatRoughness:.24})),{rimColor:"#faf1e2",rimStrength:.12,rimPower:2.8}),Oe=l(new Ye({color:"#f2efe8",map:y.paper,bumpMap:y.paper,bumpScale:.004,roughness:.88,metalness:0})),ct=l(new Mn({color:"#ffffff",roughness:.08,metalness:0,transparent:!0,opacity:.11,clearcoat:1,clearcoatRoughness:.06}));function Qe(A=!1){if(!h)return null;let W=document.createElement("canvas");W.width=768,W.height=768;let ve=W.getContext("2d");if(!ve)return null;let Fe=ve.createLinearGradient(0,0,0,768);if(A?(Fe.addColorStop(0,"#0e172c"),Fe.addColorStop(.45,"#1d2d4e"),Fe.addColorStop(.74,"#3e4568"),Fe.addColorStop(1,"#7a5952")):(Fe.addColorStop(0,"#c2dcf5"),Fe.addColorStop(.46,"#e2effb"),Fe.addColorStop(.75,"#fbf2df"),Fe.addColorStop(1,"#f7dfba")),ve.fillStyle=Fe,ve.fillRect(0,0,768,768),A){ve.fillStyle="rgba(255, 250, 236, 0.78)";for(let it=0;it<48;it++){let bt=(it*173+41)%720+24,Pt=(it*97+19)%360+24,st=it%3===0?1.8:1.1;ve.beginPath(),ve.arc(bt,Pt,st,0,Math.PI*2),ve.fill()}ve.save(),ve.fillStyle="#fff3d1",ve.beginPath(),ve.arc(540,178,30,0,Math.PI*2),ve.fill(),ve.fillStyle="#162441",ve.beginPath(),ve.arc(552,170,27,0,Math.PI*2),ve.fill(),ve.restore()}else{let it=ve.createRadialGradient(512,340,14,512,340,240);it.addColorStop(0,"rgba(255, 252, 238, 0.96)"),it.addColorStop(.35,"rgba(255, 236, 194, 0.56)"),it.addColorStop(1,"rgba(255, 236, 194, 0)"),ve.fillStyle=it,ve.fillRect(0,0,768,768),ve.fillStyle="rgba(255, 252, 246, 0.55)";for(let[bt,Pt,st,Yt]of[[190,210,120,26],[250,204,85,22],[580,168,110,22]])ve.beginPath(),ve.ellipse(bt,Pt,st,Yt,0,0,Math.PI*2),ve.fill()}let O=A?[{y:505,amp:46,freq:.007,phase:.4,color:"#27334d"},{y:566,amp:34,freq:.011,phase:1.9,color:"#1d263b"},{y:632,amp:24,freq:.016,phase:3.4,color:"#141a29"}]:[{y:505,amp:46,freq:.007,phase:.4,color:"#b7c8d8"},{y:566,amp:34,freq:.011,phase:1.9,color:"#94abbc"},{y:632,amp:24,freq:.016,phase:3.4,color:"#6f877d"}];for(let it of O){ve.fillStyle=it.color,ve.beginPath(),ve.moveTo(0,768);for(let bt=0;bt<=768;bt+=12){let Pt=Math.sin(bt*it.freq+it.phase)*it.amp+Math.cos(bt*it.freq*2.1-it.phase)*(it.amp*.42);ve.lineTo(bt,it.y-Pt)}ve.lineTo(768,768),ve.closePath(),ve.fill()}let lt=l(new En(W));return lt.colorSpace=Ht,lt}let at=Qe(!1),ce=Qe(!0),ge=null,Le=null,He=new Ve("#dcebfb"),ke=new Ve("#16223b"),Ze=new Ve("#7087ae"),rt=new Ve("#ffffff"),de=l(new Cn({color:"#fff5e0",transparent:!0,opacity:.06})),Te=l(new Cn({color:h?"#ffffff":"#dcebfb",map:at}));function be(A,W,ve){if(!d)return;let Fe=m(),O=new URL(`../images/studio-photos/${A}`,import.meta.url);l(d.load(O.href,lt=>{if(a){Fe();return}lt.colorSpace=Ht,lt.anisotropy=4;let it=lt.image.width/lt.image.height,bt=Math.min(1,W/it),Pt=Math.min(1,it/W);lt.repeat.set(bt,Pt),lt.offset.set((1-bt)*.5,(1-Pt)*.18),ve(lt),su(),s(),Fe()},void 0,()=>Fe()))}let Se=l(new Cn({color:"#ffebc4"})),Ce=p("/assets/images/photography/dongling-pass.webp","#7b94a8");function De({width:A,height:W,depth:ve=.14,border:Fe=.13,matInset:O=.22,artMaterial:lt}){let it=new yt;it.name="studio-photo-frame";let bt=new z(w(A,W,ve,Math.min(.034,ve*.32),3),H);bt.castShadow=n,bt.receiveShadow=n,it.add(bt);let Pt=Math.max(.2,A-Fe*2),st=Math.max(.2,W-Fe*2),Yt=new z(l(new kt(Pt,st)),Oe);Yt.position.z=ve/2+.004,it.add(Yt);let dn=Math.max(.15,Pt-O*2),Kt=Math.max(.15,st-O*2),Et=new z(l(new kt(dn,Kt)),lt);Et.position.z=ve/2+.009,it.add(Et);let jt=new z(l(new kt(Pt,st)),ct);return jt.position.z=ve/2+.013,it.add(jt),it}let Xe=l(new Ye({color:"#cfd5de",roughness:.28,metalness:.8})),ae=l(new Ye({color:"#dfe4ec",roughness:.2,metalness:.86})),Je=l(new Ye({color:"#1b1d22",roughness:.72,metalness:.18})),B=l(new Ye({color:"#22252b",roughness:.56,metalness:.12})),ht=l(new Cn({color:"#dcebff",transparent:!0,opacity:.08})),ut=l(new Ye({color:"#202329",roughness:.45,metalness:.45})),P=l(new Ye({color:"#07090d",roughness:.52,metalness:.06,envMapIntensity:.1})),M=l(new Cn({color:"#06070a"})),Y=l(new Ye({color:"#1b2c48",roughness:.08,metalness:.65})),q=l(new Cn({color:"#28c840"})),re=l(new Cn({color:"#32d74b"})),Me=l(new Ye({color:"#181a1f",roughness:.9,metalness:.05})),Re=l(new Ye({color:"#d8dce2",roughness:.3,metalness:.78})),fe=l(new Ye({color:"#14161b",roughness:.6,metalness:.4})),me=l(new Wn({blending:Ui,depthTest:!0,depthWrite:!0,transparent:!1,side:di,vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `})),F=new yt;F.name="studio-room-shell";let le=32.4,ue=29.6,_e=26,ne=-7.4,pe=ne+_e,Ne=7.6,D=-7.2,xe=22.4,he=-16.2,we=16.2,Pe=3.8,L=2.6,Q=11.4,se=10.6,Ee=Q-.4,ze=se-.4,ot=-se/2+.08,xt=se/2-.2,Ut=new z(l(new kt(le,ue)),E);Ut.rotation.x=-Math.PI/2,Ut.position.set(0,ne,Ne),Ut.receiveShadow=n,F.add(Ut);let Xt=l(new kt(.045,ue));Xt.rotateX(-Math.PI/2);for(let A=-14.4;A<=14.4;A+=2.4){let W=new z(Xt,I);W.position.set(A,ne+.004,Ne),F.add(W)}let $t=new z(l(new kt(le,ue)),S);$t.rotation.x=Math.PI/2,$t.position.set(0,pe,Ne),F.add($t);let Ct=new yt;Ct.name="studio-ceiling-pendant",Ct.position.set(-.4,pe,6.2);let Un=new z(hs(l,[[0,0],[.48,0],[.46,-.06],[.36,-.14],[.08,-.18],[0,-.18]],28),J);Ct.add(Un);let hn=new z(l(new ft(.032,.032,3.1,12)),J);hn.position.y=-1.62,Ct.add(hn);let qt=new z(hs(l,[[0,0],[.12,0],[.34,-.14],[.42,-.24],[0,-.24]],28),J);qt.position.y=-2.72,Ct.add(qt);let _n=new z(hs(l,[[.38,0],[.95,-.18],[1.68,-.58],[2.08,-1.06],[2.12,-1.24],[2.04,-1.28],[1.96,-1.16],[1.56,-.64],[.36,-.06]],44),K);_n.name="studio-ceiling-pendant-shade",_n.position.y=-2.86,_n.castShadow=n,Ct.add(_n);let bn=l(new Ye({color:"#f3eee6",roughness:.62,emissive:"#ffe2bd",emissiveIntensity:0})),Yn=new z(l(new wi(.46,20,16)),bn);Yn.name="studio-ceiling-pendant-bulb",Yn.scale.set(1.12,.86,1.12),Yn.position.y=-3.72,Ct.add(Yn);let Rn=new ks("#ffe9cb",0,0,Math.PI*.41,1,2);Rn.name="studio-ceiling-downlight",Rn.position.y=-4.26,Rn.target.position.y=-8;let Fn=new Ni("#ffe0b5",0,0,2);Fn.name="studio-ceiling-spill",Fn.position.copy(Rn.position),Ct.add(Rn,Rn.target,Fn),F.add(Ct);let Bn=ne+_e/2,ei=new z(l(new kt(le,_e)),x);ei.position.set(0,Bn,D),ei.receiveShadow=n,F.add(ei);let Ai=new z(l(new kt(le,_e)),R);Ai.rotation.y=Math.PI,Ai.position.set(0,Bn,xe),Ai.receiveShadow=n,F.add(Ai);let ti=new Di;ti.moveTo(-ue/2,-_e/2),ti.lineTo(ue/2,-_e/2),ti.lineTo(ue/2,_e/2),ti.lineTo(-ue/2,_e/2),ti.closePath();let ni=Ne-L,Ei=Pe-Bn,ci=new rr;ci.moveTo(ni-Ee/2,Ei+ot),ci.lineTo(ni-Ee/2,Ei+xt),ci.lineTo(ni+Ee/2,Ei+xt),ci.lineTo(ni+Ee/2,Ei+ot),ci.closePath(),ti.holes.push(ci);let Pn=l(new oa(ti)),xn=Pn.getAttribute("uv");for(let A=0;A<xn.count;A++)xn.setXY(A,xn.getX(A)/ue+.5,xn.getY(A)/_e+.5);let T=new z(Pn,x);T.name="studio-west-wall",T.rotation.y=Math.PI/2,T.position.set(he,Bn,Ne),T.receiveShadow=n,F.add(T);let V=new z(l(new kt(ue,_e)),x);V.rotation.y=-Math.PI/2,V.position.set(we,Bn,Ne),V.receiveShadow=n,F.add(V);let $=.72,ee=ne+$/2,te=l(new mn(le,$,.12)),Ge=l(new mn(.12,$,ue)),Ke=new z(te,U);Ke.position.set(0,ee,D+.06),F.add(Ke);let We=new z(te,U);We.position.set(0,ee,xe-.06),F.add(We);let et=new z(Ge,U);et.position.set(he+.06,ee,Ne),F.add(et);let nt=new z(Ge,U);nt.position.set(we-.06,ee,Ne),F.add(nt);let Mt=ne+5.2,wt=l(new mn(le,.14,.09)),tt=l(new mn(.09,.14,ue));for(let[A,W]of[[D+.045,Mt],[xe-.045,Mt]]){let ve=new z(wt,U);ve.position.set(0,W,A),F.add(ve)}let Ft=new z(tt,U);Ft.position.set(we-.045,Mt,Ne),F.add(Ft);let rn=ne+.032,Jt=fr(16.6,11.8,.85),Gt=l(new ai(Jt,{depth:.018,bevelEnabled:!1,curveSegments:16}));Gt.rotateX(-Math.PI/2);let yn=new z(Gt,G);yn.position.set(.2,ne+.002,2.5),yn.receiveShadow=n,F.add(yn);let je=fr(15.6,10.8,.65),wn=l(new ai(je,{depth:.014,bevelEnabled:!1,curveSegments:16}));wn.rotateX(-Math.PI/2);let Dt=new z(wn,j);Dt.position.set(.2,ne+.018,2.5),Dt.receiveShadow=n,F.add(Dt);let k=ne+.032,ye=fr(18.4,10.8,.95),Ie=l(new ai(ye,{depth:.03,bevelEnabled:!1,curveSegments:16}));Ie.rotateX(-Math.PI/2);let dt=new z(Ie,j);dt.position.set(-1,ne+.002,15.8),dt.receiveShadow=n,F.add(dt);let Ue=new yt;Ue.name="studio-window",Ue.position.set(he+.08,Pe,L),Ue.rotation.y=Math.PI/2;let St=new C,on=new Nt;function Ot(A){return on.copy(Ue.matrixWorld).invert(),St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(on)}let $n={value:new C(0,0,16)};Te.side=In,Te.customProgramCacheKey=()=>"studio-window-vista-depth",Te.onBeforeCompile=A=>{A.uniforms.studioVistaEye=$n,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 studioLandscapePos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
studioLandscapePos = position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 studioLandscapePos;
        #ifdef USE_MAP
          uniform mat3 mapTransform;
          uniform vec3 studioVistaEye;

          vec2 projectVista(vec3 sightline, float depth) {
            const float referenceDepth = 16.0;
            float travel = (studioVistaEye.z + depth) / max(0.12, -sightline.z);
            vec3 projectionRay = studioVistaEye + sightline * travel - vec3(0.0, 0.0, referenceDepth);
            float azimuth = atan(projectionRay.x, -projectionRay.z);
            float elevation = atan(projectionRay.y, length(projectionRay.xz));
            float azimuthSpan = 3.7 * atan(${Ee.toFixed(2)} * 0.5 / referenceDepth);
            return vec2(
              0.5 + azimuth / azimuthSpan,
              0.35 + elevation / 1.06
            );
          }

          // Compress the sides and corners gradually at oblique angles.
          // Hard clamping would stretch the last row of foliage into a stripe.
          vec2 softenVistaEdges(vec2 uv) {
            vec2 offset = uv - 0.5;
            const vec2 inner = vec2(0.39, 0.35);
            vec2 margin = 0.5 - inner;
            vec2 excess = max(abs(offset) - inner, 0.0);
            return 0.5 + sign(offset) * (min(abs(offset), inner) + margin * excess / (margin + excess));
          }
        #endif
      `).replace("#include <map_fragment>",At.map_fragment.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",`
          vec3 sightline = studioLandscapePos - studioVistaEye;
          vec2 farUv = projectVista(sightline, 62.0);
          float depth = mix(30.0, 62.0, smoothstep(0.08, 0.43, farUv.y));
          vec2 vistaUv = softenVistaEdges(projectVista(sightline, depth));
          vec2 photoUv = (mapTransform * vec3(vistaUv, 1.0)).xy;
          vec4 sampledDiffuseColor = texture2D( map, photoUv );
        `))};let Zn=new z(l(new wi(52,48,32)),Te);Zn.name="studio-window-vista",Zn.raycast=()=>!1,Zn.onBeforeRender=(A,W,ve)=>{$n.value.copy(Ot(ve))},Ue.add(Zn);let Ri=Ee/ze;be("window-vista.webp",Ri,A=>{ge=A}),be("window-vista-dusk.webp",Ri,A=>{Le=A});let Ts=xt-ot,ji=(ot+xt)/2,Qi=new z(l(new kt(Ee,Ts)),de);Qi.name="studio-window-glass",Qi.position.set(0,ji,.035),Qi.onBeforeRender=(A,W,ve)=>{let Fe=Ot(ve),lt=1-mi.clamp(Fe.z/Math.max(Fe.length(),1),0,1);de.opacity=(Zs?.08:.06)+.09*lt*lt},Ue.add(Qi);let ii=.58,es=l(new kt(ii,Ts)),ts=l(new kt(Ee,ii));for(let A of[-1,1]){let W=new z(es,x);W.name="studio-window-jamb-reveal",W.rotation.y=-A*Math.PI/2,W.position.set(A*Ee/2,ji,-.08-ii/2),W.receiveShadow=n,Ue.add(W);let ve=new z(ts,x);ve.name="studio-window-sill-reveal",ve.rotation.x=A*Math.PI/2,ve.position.set(0,A>0?xt:ot,-.08-ii/2),ve.receiveShadow=n,Ue.add(ve)}let As=new Di,Ia=(Q+.44)/2,Yd=(Q-.36)/2;As.moveTo(-Ia,.88),As.lineTo(Ia,.88),As.lineTo(Ia,-.62),As.lineTo(Yd,-.62),As.quadraticCurveTo(0,.44,-Yd,-.62),As.lineTo(-Ia,-.62),As.closePath();let wm=l(new ai(As,{depth:.26,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:24})),vh=new z(wm,U);vh.position.set(0,se/2-.42,.02),vh.castShadow=n,Ue.add(vh);let Sh=new z(w(Q+.92,.24,.42,.04,3),U);Sh.position.set(0,se/2+.46,.18),Sh.castShadow=n,Ue.add(Sh);let La=new z(w(Q+1.16,.32,.88,.05,3),U);La.position.set(0,-se/2-.05,.38),La.castShadow=n,La.receiveShadow=n,Ue.add(La);for(let A of[-Q/2,Q/2]){let W=new z(w(.36,se,.28,.03,2),U);W.position.set(A,0,.12),W.castShadow=n,Ue.add(W)}let Mh=new z(w(.18,se-.3,.22,.025,2),U);Mh.position.set(0,0,.12),Mh.castShadow=n,Ue.add(Mh);let bh=new z(w(Q-.3,.16,.2,.025,2),U);bh.position.set(0,.85,.12),bh.castShadow=n,Ue.add(bh);let $d=new z(l(new ln(.08,.34,.04,2,.015)),J);$d.position.set(0,-.35,.24),Ue.add($d);let xh=new z(l(new ft(.018,.014,.24,10)),J);xh.rotation.z=.35,xh.position.set(.05,-.42,.28),Ue.add(xh);let pr=se/2+.85,_o=1.06,Da=new z(l(new ft(.075,.075,Q+4.6,18)),J);Da.name="studio-curtain-rod",Da.rotation.z=Math.PI/2,Da.position.set(0,pr,_o),Ue.add(Da);for(let A of[-1,1]){let W=new z(l(new wi(.17,18,14)),J);W.position.set(A*((Q+4.6)/2+.12),pr,_o),Ue.add(W);let ve=new z(l(new ft(.045,.045,_o,10)),J);ve.rotation.x=Math.PI/2,ve.position.set(A*(Q/2+1.55),pr,_o/2),Ue.add(ve)}let yo=l(new Mn({color:"#f5f0e6",map:y.voile,bumpMap:y.linen,bumpScale:.004,transparent:!0,opacity:.88,side:Xn,depthWrite:!1,roughness:.9,metalness:0,sheen:1,sheenColor:new Ve("#fff6e6"),sheenRoughness:.42,emissive:new Ve("#ffeccb"),emissiveIntensity:.14})),Tm=J,Am=(ne-Ue.position.y+.18)*-1+(pr-.16),wh=[-1,1].map(A=>{let W=Q0(l,{side:A,height:Am,topY:pr-.16,baseZ:_o,outerX:Q/2+2.05,openInnerX:Q/2+.22,closedInnerX:.05,pleats:11,material:yo,ringMaterial:Tm,rodY:pr});return Ue.add(W.group),W}),Zd=wh.map(A=>A.mesh),hi=0,mr=0;F.add(Ue);let si=Sm({track:l,shadow:n,hasBrowserDom:h,textures:y,bookConfig:i,onTextureLoad:s}),Th=si.bookcaseGroup;Th.position.set(11.45,ne,-5.58),Th.rotation.y=0,F.add(Th),b(F,11.45,ne+.004,-5.58,8.1,3.2,.42,0);let Ah=De({width:4.32,height:2.76,artMaterial:Ce});Ah.rotation.y=-Math.PI/2,Ah.position.set(we-.08,4.2,8.3),F.add(Ah);let Pi=new yt;Pi.name="studio-east-credenza",Pi.position.set(we-1.55,ne,8.3);let Na=new z(w(2.55,3.45,9.8,.08,3),X);Na.position.y=2.92,Na.castShadow=n,Na.receiveShadow=n,Pi.add(Na);let Eh=new z(l(new kt(9.2,2.95)),Je);Eh.rotation.y=-Math.PI/2,Eh.position.set(-1.28,2.92,0),Pi.add(Eh);let Em=w(.07,2.88,.16,.02,2);for(let A=-4.45;A<=4.45;A+=.31){let W=new z(Em,U);W.position.set(-1.29,2.92,A),W.castShadow=n,Pi.add(W)}for(let A of[-.28,.28]){let W=new z(l(new ft(.028,.028,.62,12)),J);W.position.set(-1.35,2.92,A),Pi.add(W)}for(let[A,W]of[[-.95,-4.2],[.95,-4.2],[-.95,4.2],[.95,4.2]]){let ve=new z(l(new ft(.13,.08,1.22,14)),H);ve.position.set(A,.61,W),ve.castShadow=n,Pi.add(ve)}let Ua=4.65,us=new yt;us.name="studio-turntable",us.position.set(-.06,Ua,-1.75);let Fa=new z(w(1.78,.24,2.24,.04,3),U);Fa.position.y=.12,Fa.castShadow=n,Fa.receiveShadow=n,us.add(Fa);let Jd=new z(l(new ft(.72,.74,.06,36)),ae);Jd.position.set(.04,.27,.14),us.add(Jd);let gr=new yt;gr.position.set(.04,.305,.14);let Rm=l(new Ye({color:"#111317",roughness:.22,metalness:.35})),Pm=new z(l(new ft(.69,.69,.016,40)),Rm);gr.add(Pm);let Cm=new z(l(new ft(.23,.23,.02,28)),ie);gr.add(Cm);let Im=new z(l(new ft(.018,.018,.06,12)),J);gr.add(Im),us.add(gr);let Kd=new z(l(new ft(.11,.13,.1,18)),J);Kd.position.set(-.56,.29,-.68),us.add(Kd);let Ba=new z(l(new ft(.016,.016,1.05,10)),J);Ba.rotation.x=Math.PI/2,Ba.rotation.z=-.32,Ba.position.set(-.38,.35,-.22),us.add(Ba);let Rh=new z(l(new ln(1.74,.34,2.18,2,.03)),ct);Rh.position.set(.28,.56,0),Rh.rotation.z=-.34,us.add(Rh),Pi.add(us);let Xs=new yt;Xs.position.set(-.04,Ua,1.15);let Ph=new z(l(new ln(1.42,.32,1.76,3,.04)),Je);Ph.position.y=.16,Ph.castShadow=n,Xs.add(Ph);let jd=new z(l(new ln(.06,.28,1.68,2,.02)),Xe);jd.position.set(-.7,.16,0),Xs.add(jd);for(let A of[-.48,-.14,.28]){let W=new z(l(new ft(.07,.07,.08,16)),J);W.rotation.z=Math.PI/2,W.position.set(-.75,.16,A),Xs.add(W)}let Lm=l(new Cn({color:"#ffad54"}));for(let[A,W]of[[.1,-.42],[.1,-.1],[.1,.22],[.1,.54]]){let ve=new z(l(new ft(.065,.065,.26,14)),ct);ve.position.set(A,.44,W),Xs.add(ve);let Fe=new z(l(new ft(.024,.024,.15,10)),Lm);Fe.position.set(A,.41,W),Xs.add(Fe)}Pi.add(Xs),["#243447","#c8643b","#dfd5c3","#364d3e"].forEach((A,W)=>{let ve=l(new Ye({color:A,roughness:.72})),Fe=new z(l(new ln(1.48,1.48,.045,2,.01)),ve);Fe.position.set(.08,Ua+.73,2.75+W*.09),Fe.rotation.x=-.16,Fe.castShadow=n,Pi.add(Fe)});let Ch=new z(hs(l,[[0,0],[.36,0],[.54,.34],[.52,.72],[.24,1.02],[.28,1.2],[.23,1.22],[.18,1.02],[0,.24]],36),Be);Ch.position.set(0,Ua,3.85),Ch.castShadow=n,Pi.add(Ch),F.add(Pi),b(F,we-1.55,ne+.005,8.3,3.2,10.4,.38);let _r=j0(l,n,y).group;_r.position.set(0,rn,6.95),_r.rotation.y=Math.PI,F.add(_r),b(F,_r.position.x,rn+.003,_r.position.z,6.2,6.2,.3);let yr=new yt;yr.name="studio-sofa-lounge";let _i=new yt;_i.name="studio-sofa",_i.position.set(-1,k,19.2),_i.rotation.y=Math.PI;let vo=cn(l(new Mn({color:"#ddd3c3",map:y.boucle,bumpMap:y.boucle,bumpScale:.022,roughness:.96,metalness:0,sheen:.8,sheenColor:new Ve("#fff3e0"),sheenRoughness:.82})),{rimColor:"#fff4e2",rimStrength:.16,rimPower:2.6}),Dm=cn(l(new Mn({color:"#cfc3b0",map:y.linen,roughness:.9,sheen:.5,sheenColor:new Ve("#fff0d8")})),{rimColor:"#fff4e2",rimStrength:.12,rimPower:2.8}),Oa=new z(w(14.2,.52,4.7,.06,2),X);Oa.position.y=.3,Oa.castShadow=n,Oa.receiveShadow=n,_i.add(Oa);let ka=new z(Ki(l,15.2,1.3,5.4,{radius:.42,puff:.02,bulge:.03,wrinkle:.008,segs:8,seed:11}),vo);ka.position.y=1.2,ka.castShadow=n,ka.receiveShadow=n,_i.add(ka);let Ih=new z(Ki(l,12.9,2.9,1.15,{radius:.48,puff:.05,bulge:.06,wrinkle:.01,segs:8,seed:12}),vo);Ih.position.set(0,3.15,-2.12),Ih.castShadow=n,_i.add(Ih);let Nm=Ki(l,1.25,3.05,5.4,{radius:.58,puff:.08,bulge:.05,wrinkle:.012,segs:8,seed:13});for(let A of[-6.98,6.98]){let W=new z(Nm,vo);W.position.set(A,2.38,0),W.castShadow=n,W.receiveShadow=n,_i.add(W)}let Qd=4.16,ef=1.16,tf=4.25;function Um(A,W,ve,Fe,O,lt=0){let bt=[],Pt=W/2-.02,st=ve/2-.02;[[Pt,st],[-Pt,st],[-Pt,-st],[Pt,-st]].forEach(([Kt,Et],jt)=>{let Tt=jt*Math.PI/2;for(let Lt=0;Lt<=4;Lt+=1){let Qt=Tt+Lt/4*(Math.PI/2);bt.push(new C(Kt-Math.sign(Kt)*.36+Math.cos(Qt)*.36,0,Et-Math.sign(Et)*.36+Math.sin(Qt)*.36))}});let dn=new z(l(new qi(new Hn(bt,!0,"centripetal"),96,.035,6,!0)),Dm);return dn.position.set(lt,Fe,O),A.add(dn),dn}[-4.3,0,4.3].forEach((A,W)=>{let ve=new z(Ki(l,Qd,ef,tf,{radius:.34,puff:.1,bulge:.05,sag:.09,sagCenterX:W===1?0:W===0?.3:-.3,waterfall:.16,wrinkle:.016,segs:10,seed:20+W}),vo);ve.position.set(A,2.42,.42),ve.castShadow=n,ve.receiveShadow=n,_i.add(ve),Um(_i,Qd-.06,tf-.06,2.42+ef/2+.02,.42,A);let Fe=new z(Ki(l,4.12,2.62,1.3,{radius:.42,puff:.12,bulge:.14,wrinkle:.02,segs:10,seed:30+W}),vo);Fe.position.set(A,4.3,-1.3),Fe.rotation.x=-.16,Fe.castShadow=n,_i.add(Fe)});let Fm=cn(l(new Mn({color:"#c06c45",map:y.linen,bumpMap:y.linen,bumpScale:.012,roughness:.9,sheen:.4,sheenColor:new Ve("#ffd8be"),sheenRoughness:.7})),{rimColor:"#ffe3c8",rimStrength:.14,rimPower:2.6}),Bm=cn(l(new Mn({color:"#61756a",roughness:.62,sheen:1,sheenColor:new Ve("#d8eadc"),sheenRoughness:.32})),{rimColor:"#e6f2e8",rimStrength:.18,rimPower:2.2}),Om=cn(l(new Mn({color:"#efe7da",map:y.boucle,bumpMap:y.boucle,bumpScale:.03,roughness:.97,sheen:.7,sheenColor:new Ve("#ffffff"),sheenRoughness:.85})),{rimColor:"#fffaf0",rimStrength:.14,rimPower:2.6}),km=cn(l(new Mn({color:"#ffffff",map:y.stripe,bumpMap:y.linen,bumpScale:.01,roughness:.88,sheen:.3,sheenColor:new Ve("#fff2e0")})),{rimColor:"#fff2e0",rimStrength:.12,rimPower:2.6}),zm=[{w:2.25,h:2.25,t:.82,mat:Fm,pos:[-5.12,4.12,.04],rot:[-.3,.3,-.1],seed:1},{w:2.05,h:2.05,t:.78,mat:Bm,pos:[-3.55,3.98,.24],rot:[-.34,.08,.14],seed:2},{w:2.15,h:2.15,t:.86,mat:Om,pos:[5.02,4.1,.04],rot:[-.3,-.3,.09],seed:3},{w:2.9,h:1.4,t:.62,mat:km,pos:[3.05,3.8,.42],rot:[-.26,-.1,-.04],seed:4}];for(let A of zm){let{geometry:W,pipingGeometry:ve}=K0(l,A.w,A.h,A.t,{seg:30,pinch:.085,crease:.07,seed:A.seed}),Fe=new yt;Fe.name="studio-throw-pillow";let O=new z(W,A.mat);if(O.castShadow=n,O.receiveShadow=n,Fe.add(O),ve){let lt=new z(ve,A.mat);Fe.add(lt)}Fe.position.set(...A.pos),Fe.rotation.set(...A.rot),_i.add(Fe)}let Gm=cn(l(new Mn({color:"#8a9a8e",map:y.knit,bumpMap:y.knit,bumpScale:.035,roughness:.95,side:Xn,sheen:.6,sheenColor:new Ve("#e8f2ea"),sheenRoughness:.8})),{rimColor:"#eef6ee",rimStrength:.16,rimPower:2.4});{let Fe=[],O=[],lt=[],Pt=new Hn([new C(-5.680000000000001,3.2,0),new C(-6.2,3.32,0),new C(-6.48,3.86,0),new C(-6.86,4.225,0),new C(-7.4,4.125,0),new C(-7.7,3.635,0),new C(-7.760000000000001,2.5849999999999995,0),new C(-7.73,1.4349999999999996,0)],!1,"centripetal"),st=new C;for(let Kt=0;Kt<=18;Kt++){let Et=Kt/18,jt=(Et-.5)*3.6+.25;for(let Tt=0;Tt<=40;Tt++){let Lt=Tt/40;Pt.getPointAt(Lt,st);let Qt=st.x,ps=st.y,en=Math.sin(Et*Math.PI*4+Lt*1.5)*.08*Math.min(1,Lt*2.2),il=Lt>.5?Math.sin(Et*Math.PI*3)*.12*((Lt-.5)/.5):0;Fe.push(Qt-en-il,ps+Math.abs(en)*.25,jt+Math.sin(Lt*9+Et*2)*.03),O.push(Lt*2.2,Et*2.2)}}for(let Kt=0;Kt<18;Kt++)for(let Et=0;Et<40;Et++){let jt=Kt*41+Et,Tt=jt+1,Lt=jt+40+1,Qt=Lt+1;lt.push(jt,Qt,Tt,jt,Lt,Qt)}let Yt=new tn;Yt.setAttribute("position",new pt(Fe,3)),Yt.setAttribute("uv",new pt(O,2)),Yt.setIndex(lt),Yt.computeVertexNormals();let dn=new z(l(Yt),Gm);dn.name="studio-knit-throw",dn.castShadow=n,dn.receiveShadow=n,_i.add(dn)}yr.add(_i),b(yr,-1,k+.003,19.2,16,6,.38);let qs=new yt;qs.name="studio-floor-lamp",qs.position.set(8.85,ne,18.8);let Vm=new z(hs(l,[[0,0],[1.18,0],[1.22,.08],[1.06,.18],[.26,.24],[0,.24]],36),J);qs.add(Vm);let Lh=new z(l(new ft(.085,.11,13.4,16)),J);Lh.position.y=6.85,Lh.castShadow=n,qs.add(Lh);let nf=new z(hs(l,[[1.96,0],[1.76,.95],[1.52,1.95],[1.34,2.72],[1.28,2.72],[1.48,1.9],[1.9,0]],36),Se);nf.position.y=12.05,qs.add(nf);let sf=new z(l(new wi(.16,16,12)),J);sf.position.y=14.96,qs.add(sf),yr.add(qs),b(yr,8.85,ne+.005,18.8,2.8,2.8,.36),F.add(yr),c.add(F);let On=new yt;On.name="studio-desk";let za=14.2,rf=6.5,vr=.28,Ys=-.24,Dh=4,of=.008,Nh=(rf-of*(Dh-1))/Dh,Hm=w(za,vr,Nh,.036,3);for(let A=0;A<Dh;A++){let W=Ys-rf/2+Nh/2+A*(Nh+of),ve=A%2===0?N:Z,Fe=new z(Hm,ve);Fe.position.set(0,-vr/2,W),Fe.castShadow=n,Fe.receiveShadow=n,On.add(Fe)}let af=new z(l(new ft(.16,.16,.008,28)),J);af.position.set(-1.02,.003,-2.88),On.add(af);let lf=new z(l(new ft(.125,.125,.01,24)),Je);lf.position.set(-1.02,.004,-2.88),On.add(lf);let Uh=Math.abs(ne)-vr,Wm=l(new ft(.22,.14,Uh,20));for(let A of[Ys-2.55,Ys+2.55]){let W=new z(Wm,U);W.position.set(-za/2+.78,-vr-Uh/2,A),W.castShadow=n,W.receiveShadow=n,On.add(W)}let cf=new z(w(.22,.26,5.1,.04,2),U);cf.position.set(-za/2+.78,ne+1.65,Ys),On.add(cf);let Fh=3.65,Bh=Uh,Oh=5.7,kh=za/2-Fh/2-.48,Ga=new z(w(Fh,Bh,Oh,.05,3),U);Ga.position.set(kh,-vr-Bh/2,Ys),Ga.castShadow=n,Ga.receiveShadow=n,On.add(Ga);let zh=(Bh-.48)/3,Xm=w(Fh-.22,zh-.08,.09,.025,2),hf=l(new ft(.026,.026,.96,14));hf.rotateZ(Math.PI/2);for(let A=0;A<3;A++){let W=-vr-.18-zh/2-A*(zh+.08),ve=new z(Xm,N);ve.position.set(kh,W,Ys+Oh/2+.045),On.add(ve);let Fe=new z(hf,J);Fe.position.set(kh,W+.12,Ys+Oh/2+.13),On.add(Fe)}let uf=3.96,df=2.56,Gh=.0175,qm=fr(uf,df,.15),ff=l(new ai(qm,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.004,bevelSegments:2,curveSegments:16}));ff.rotateX(-Math.PI/2);let Va=new z(ff,oe);Va.name="studio-desk-pad",Va.position.set(0,.003,.14),Va.receiveShadow=n,On.add(Va);let Ym=l(new Ye({color:"#94502e",bumpMap:y.linen,bumpScale:.004,roughness:.6,metalness:.05})),pf=new z(l(new ln(.26,.012,.13,2,.004)),Ym);pf.position.set(uf/2-.28,Gh+.004,.14+df/2-.16),On.add(pf),b(On,0,Gh+.001,.08,3.22,2.26,.34);let Sr=im(l,n),Ha=Sr.group;Ha.position.set(-2.46,0,-.82),Ha.rotation.y=.3,On.add(Ha),b(On,-2.46,.001,-.82,.78,.78,.34);let vn=sm(l,n,y.plaster),Wa=vn.group;Wa.position.set(2.78,0,-1.52),Wa.rotation.y=-.52,On.add(Wa),b(On,2.78,.001,-1.52,.72,.72,.36,-.52),c.add(On);let mf=nm(l);c.add(mf.group);let Tn=new yt;Tn.name="studio-laptop",Tn.position.set(0,Gh,.08);let So=3.04,Vh=2.12,Xa=.054,$m=.11,Zm=l(new ft(.085,.085,.01,20));for(let[A,W]of[[-1.24,-.82],[1.24,-.82],[-1.24,.82],[1.24,.82]]){let ve=new z(Zm,Me);ve.position.set(A,.005,W),Tn.add(ve)}let Jm=fr(So,Vh,$m),gf=l(new ai(Jm,{depth:Xa-.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:3,curveSegments:16}));gf.rotateX(-Math.PI/2);let Mo=new z(gf,Xe);Mo.position.y=.014,Mo.castShadow=n,Mo.receiveShadow=n,Tn.add(Mo);let Km=l(new mn(.46,.018,.028)),_f=new z(Km,ae);_f.position.set(0,Xa+.004,Vh/2-.004),Tn.add(_f);let yf=new z(l(new mn(.012,.016,.11)),fe);yf.position.set(-So/2-.002,.038,-.68),Tn.add(yf);let Hh=new z(l(new sr(.0045,12)),re);Hh.rotation.y=-Math.PI/2,Hh.position.set(-So/2-.0085,.038,-.68),Tn.add(Hh);for(let A of[-.46,-.28]){let W=new z(l(new mn(.012,.013,.072)),fe);W.position.set(-So/2-.002,.038,A),Tn.add(W)}let Wh=new z(l(new ft(.007,.007,.014,14)),fe);Wh.rotation.z=Math.PI/2,Wh.position.set(So/2+.002,.038,-.44),Tn.add(Wh);let Xh=2.66,vf=1.02,bo=Xa+.009,Sf=-.34,qa=new z(l(new kt(Xh,vf)),Je);qa.rotation.x=-Math.PI/2,qa.position.set(0,bo,Sf),qa.receiveShadow=n,Tn.add(qa);let qh=new z(l(new kt(Xh-.03,vf-.03)),ht);qh.rotation.x=-Math.PI/2,qh.position.set(0,bo+8e-4,Sf),Tn.add(qh);let Ya=Xh-.08,Mf=.022,bf=-.835,jm=.17-bf,Qm=[{z:-.76,h:.115,keys:[{u:1.45,kind:"corner-bl",label:"esc"},{u:1,kind:"fn-media",icon:"sun-dim",sub:"F1"},{u:1,kind:"fn-media",icon:"sun-bright",sub:"F2"},{u:1,kind:"fn-media",icon:"expose",sub:"F3"},{u:1,kind:"fn-media",icon:"search",sub:"F4"},{u:1,kind:"fn-media",icon:"mic",sub:"F5"},{u:1,kind:"fn-media",icon:"moon",sub:"F6"},{u:1,kind:"fn-media",icon:"prev",sub:"F7"},{u:1,kind:"fn-media",icon:"play",sub:"F8"},{u:1,kind:"fn-media",icon:"next",sub:"F9"},{u:1,kind:"fn-media",icon:"vol-mute",sub:"F10"},{u:1,kind:"fn-media",icon:"vol-down",sub:"F11"},{u:1,kind:"fn-media",icon:"vol-up",sub:"F12"},{u:1.05,kind:"power",icon:"power"}]},{z:-.6,h:.145,keys:[{u:1,kind:"dual",top:"~",bottom:"`"},{u:1,kind:"dual",top:"!",bottom:"1"},{u:1,kind:"dual",top:"@",bottom:"2"},{u:1,kind:"dual",top:"#",bottom:"3"},{u:1,kind:"dual",top:"$",bottom:"4"},{u:1,kind:"dual",top:"%",bottom:"5"},{u:1,kind:"dual",top:"^",bottom:"6"},{u:1,kind:"dual",top:"&",bottom:"7"},{u:1,kind:"dual",top:"*",bottom:"8"},{u:1,kind:"dual",top:"(",bottom:"9"},{u:1,kind:"dual",top:")",bottom:"0"},{u:1,kind:"dual",top:"_",bottom:"-"},{u:1,kind:"dual",top:"+",bottom:"="},{u:1.5,kind:"mod-right",icon:"backspace",label:"delete"}]},{z:-.43,h:.145,keys:[{u:1.45,kind:"mod-left",icon:"tab",label:"tab"},{u:1,kind:"alpha",label:"Q"},{u:1,kind:"alpha",label:"W"},{u:1,kind:"alpha",label:"E"},{u:1,kind:"alpha",label:"R"},{u:1,kind:"alpha",label:"T"},{u:1,kind:"alpha",label:"Y"},{u:1,kind:"alpha",label:"U"},{u:1,kind:"alpha",label:"I"},{u:1,kind:"alpha",label:"O"},{u:1,kind:"alpha",label:"P"},{u:1,kind:"dual",top:"{",bottom:"["},{u:1,kind:"dual",top:"}",bottom:"]"},{u:1.05,kind:"dual",top:"|",bottom:"\\"}]},{z:-.26,h:.145,keys:[{u:1.75,kind:"mod-left",icon:"caps",label:"caps"},{u:1,kind:"alpha",label:"A"},{u:1,kind:"alpha",label:"S"},{u:1,kind:"alpha",label:"D"},{u:1,kind:"alpha",label:"F",homing:!0},{u:1,kind:"alpha",label:"G"},{u:1,kind:"alpha",label:"H"},{u:1,kind:"alpha",label:"J",homing:!0},{u:1,kind:"alpha",label:"K"},{u:1,kind:"alpha",label:"L"},{u:1,kind:"dual",top:":",bottom:";"},{u:1,kind:"dual",top:'"',bottom:"'"},{u:1.75,kind:"mod-right",icon:"return",label:"return"}]},{z:-.09,h:.145,keys:[{u:2.25,kind:"mod-left",icon:"shift",label:"shift"},{u:1,kind:"alpha",label:"Z"},{u:1,kind:"alpha",label:"X"},{u:1,kind:"alpha",label:"C"},{u:1,kind:"alpha",label:"V"},{u:1,kind:"alpha",label:"B"},{u:1,kind:"alpha",label:"N"},{u:1,kind:"alpha",label:"M"},{u:1,kind:"dual",top:"<",bottom:","},{u:1,kind:"dual",top:">",bottom:"."},{u:1,kind:"dual",top:"?",bottom:"/"},{u:2.25,kind:"mod-right",icon:"shift",label:"shift"}]},{z:.08,h:.15,keys:[{u:1.1,kind:"fn",icon:"globe",label:"fn"},{u:1.1,kind:"mod-center",icon:"ctrl",label:"control"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:5.2,kind:"space",label:""},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1,kind:"arrow-half",dir:"left"},{u:1,kind:"arrow-split"},{u:1,kind:"arrow-half",dir:"right"}]}],$s=[];for(let A of Qm){let W=A.keys.reduce((O,lt)=>O+lt.u,0),ve=Ya-Mf*(A.keys.length-1),Fe=-Ya/2;for(let O of A.keys){let lt=O.u/W*ve,it=Fe+lt/2;if(O.kind==="arrow-split"){let bt=(A.h-.012)*.5;$s.push({x:it,z:A.z-(bt+.012)*.5,w:lt,d:bt,kind:"arrow",dir:"up"}),$s.push({x:it,z:A.z+(bt+.012)*.5,w:lt,d:bt,kind:"arrow",dir:"down"})}else if(O.kind==="arrow-half"){let bt=(A.h-.012)*.5;$s.push({x:it,z:A.z+(bt+.012)*.5,w:lt,d:bt,kind:"arrow",dir:O.dir})}else $s.push({...O,x:it,z:A.z,w:lt,d:A.h});Fe+=lt+Mf}}let ds=2048,fs=1024,xf=32,wf=28,$a=A=>xf+(A+Ya/2)/Ya*(ds-xf*2),Za=A=>wf+(A-bf)/jm*(fs-wf*2);function Mr(A,W,ve,Fe,O){if(A.save(),A.translate(ve,Fe),A.lineCap="round",A.lineJoin="round",A.lineWidth=Math.max(1.8,O*.125),W==="sun-dim"||W==="sun-bright"){let lt=W==="sun-bright"?O*.25:O*.19,it=W==="sun-bright"?O*.36:O*.3,bt=W==="sun-bright"?O*.52:O*.4;A.beginPath(),A.arc(0,0,lt,0,Math.PI*2),A.stroke();for(let Pt=0;Pt<8;Pt+=1){let st=Pt*Math.PI/4;A.beginPath(),A.moveTo(Math.cos(st)*it,Math.sin(st)*it),A.lineTo(Math.cos(st)*bt,Math.sin(st)*bt),A.stroke()}}else if(W==="expose")A.strokeRect(-O*.48,-O*.32,O*.46,O*.34),A.strokeRect(O*.06,-O*.38,O*.42,O*.3),A.strokeRect(-O*.18,O*.08,O*.52,O*.3);else if(W==="search")A.beginPath(),A.arc(-O*.08,-O*.08,O*.3,0,Math.PI*2),A.moveTo(O*.14,O*.14),A.lineTo(O*.4,O*.4),A.stroke();else if(W==="mic")A.beginPath(),A.roundRect?.(-O*.16,-O*.42,O*.32,O*.52,O*.15),A.roundRect||A.rect(-O*.16,-O*.42,O*.32,O*.52),A.stroke(),A.beginPath(),A.arc(0,-O*.12,O*.3,0,Math.PI),A.moveTo(0,O*.18),A.lineTo(0,O*.42),A.moveTo(-O*.2,O*.42),A.lineTo(O*.2,O*.42),A.stroke();else if(W==="moon")A.beginPath(),A.arc(O*.05,0,O*.36,.65,Math.PI*2-.65),A.arc(O*.24,-O*.08,O*.28,Math.PI*2-.85,.85,!0),A.closePath(),A.stroke();else if(W==="prev"||W==="next"){let lt=W==="next"?1:-1;for(let it of[-O*.22*lt,O*.18*lt])A.beginPath(),A.moveTo(it-lt*O*.16,-O*.26),A.lineTo(it+lt*O*.18,0),A.lineTo(it-lt*O*.16,O*.26),A.closePath(),A.fill()}else W==="play"?(A.beginPath(),A.moveTo(-O*.36,-O*.28),A.lineTo(-O*.02,0),A.lineTo(-O*.36,O*.28),A.closePath(),A.fill(),A.fillRect(O*.1,-O*.28,O*.1,O*.56),A.fillRect(O*.28,-O*.28,O*.1,O*.56)):W==="vol-mute"||W==="vol-down"||W==="vol-up"?(A.beginPath(),A.moveTo(-O*.4,-O*.14),A.lineTo(-O*.22,-O*.14),A.lineTo(-O*.02,-O*.32),A.lineTo(-O*.02,O*.32),A.lineTo(-O*.22,O*.14),A.lineTo(-O*.4,O*.14),A.closePath(),A.fill(),(W==="vol-down"||W==="vol-up")&&(A.beginPath(),A.arc(O*.02,0,O*.22,-.75,.75),A.stroke()),W==="vol-up"&&(A.beginPath(),A.arc(O*.02,0,O*.4,-.82,.82),A.stroke())):W==="power"?(A.beginPath(),A.arc(0,O*.04,O*.36,-Math.PI*.28,Math.PI*1.28),A.stroke(),A.beginPath(),A.moveTo(0,-O*.42),A.lineTo(0,O*.02),A.stroke()):W==="globe"?(A.beginPath(),A.arc(0,0,O*.38,0,Math.PI*2),A.moveTo(-O*.38,0),A.lineTo(O*.38,0),A.ellipse(0,0,O*.18,O*.38,0,0,Math.PI*2),A.stroke()):W==="ctrl"?(A.beginPath(),A.moveTo(-O*.34,O*.14),A.lineTo(0,-O*.2),A.lineTo(O*.34,O*.14),A.stroke()):W==="option"?(A.beginPath(),A.moveTo(-O*.4,-O*.2),A.lineTo(-O*.1,-O*.2),A.lineTo(O*.14,O*.22),A.lineTo(O*.42,O*.22),A.moveTo(O*.08,-O*.2),A.lineTo(O*.4,-O*.2),A.stroke()):W==="diamond"?(A.beginPath(),A.moveTo(0,-O*.4),A.lineTo(O*.4,0),A.lineTo(0,O*.4),A.lineTo(-O*.4,0),A.closePath(),A.stroke(),A.beginPath(),A.arc(0,0,O*.11,0,Math.PI*2),A.fill()):W==="backspace"?(A.beginPath(),A.moveTo(-O*.44,0),A.lineTo(-O*.16,-O*.28),A.lineTo(O*.42,-O*.28),A.lineTo(O*.42,O*.28),A.lineTo(-O*.16,O*.28),A.closePath(),A.stroke(),A.beginPath(),A.moveTo(-O*.02,-O*.12),A.lineTo(O*.22,O*.12),A.moveTo(O*.22,-O*.12),A.lineTo(-O*.02,O*.12),A.stroke()):W==="tab"?(A.beginPath(),A.moveTo(-O*.38,0),A.lineTo(O*.28,0),A.moveTo(O*.06,-O*.22),A.lineTo(O*.3,0),A.lineTo(O*.06,O*.22),A.moveTo(O*.38,-O*.26),A.lineTo(O*.38,O*.26),A.stroke()):W==="caps"?(A.beginPath(),A.moveTo(0,-O*.36),A.lineTo(O*.34,0),A.lineTo(O*.14,0),A.lineTo(O*.14,O*.2),A.lineTo(-O*.14,O*.2),A.lineTo(-O*.14,0),A.lineTo(-O*.34,0),A.closePath(),A.stroke(),A.fillRect(-O*.14,O*.28,O*.28,O*.09)):W==="shift"?(A.beginPath(),A.moveTo(0,-O*.36),A.lineTo(O*.36,O*.02),A.lineTo(O*.15,O*.02),A.lineTo(O*.15,O*.32),A.lineTo(-O*.15,O*.32),A.lineTo(-O*.15,O*.02),A.lineTo(-O*.36,O*.02),A.closePath(),A.stroke()):W==="return"&&(A.beginPath(),A.moveTo(O*.36,-O*.28),A.lineTo(O*.36,O*.1),A.lineTo(-O*.32,O*.1),A.moveTo(-O*.1,-O*.12),A.lineTo(-O*.34,O*.1),A.lineTo(-O*.1,O*.32),A.stroke());A.restore()}if(h){let A=document.createElement("canvas");A.width=ds,A.height=fs;let W=A.getContext("2d"),ve=document.createElement("canvas");ve.width=ds,ve.height=fs;let Fe=ve.getContext("2d"),O=document.createElement("canvas");O.width=ds,O.height=fs;let lt=O.getContext("2d");if(W&&Fe&&lt){Fe.fillStyle="#20232a",Fe.fillRect(0,0,ds,fs),W.strokeStyle="#edf2fa",W.fillStyle="#edf2fa",W.textBaseline="middle";let it='"SF Pro Text", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';for(let st of $s){let Yt=$a(st.x-st.w/2),dn=$a(st.x+st.w/2),Kt=Za(st.z-st.d/2),Et=Za(st.z+st.d/2),jt=dn-Yt,Tt=Et-Kt,Lt=(Yt+dn)*.5,Qt=(Kt+Et)*.5,ps=Fe.createRadialGradient(Lt,Qt-Tt*.08,jt*.06,Lt,Qt,Math.max(jt,Tt)*.65);if(ps.addColorStop(0,"#272b33"),ps.addColorStop(1,"#1d2026"),Fe.fillStyle=ps,Fe.fillRect(Yt+2,Kt+2,Math.max(1,jt-4),Math.max(1,Tt-4)),st.kind==="alpha")W.font=`500 ${Math.round(Tt*.36)}px ${it}`,W.textAlign="center",W.fillText(st.label,Lt,Qt-Tt*.02),st.homing&&W.fillRect(Lt-jt*.14,Et-Tt*.16,jt*.28,2.6);else if(st.kind==="dual")W.textAlign="center",W.font=`500 ${Math.round(Tt*.25)}px ${it}`,W.fillText(st.top,Lt,Kt+Tt*.31),W.font=`500 ${Math.round(Tt*.28)}px ${it}`,W.fillText(st.bottom,Lt,Kt+Tt*.7);else if(st.kind==="corner-bl")W.textAlign="left",W.font=`500 ${Math.round(Tt*.27)}px ${it}`,W.fillText(st.label,Yt+jt*.13,Et-Tt*.28);else if(st.kind==="fn-media")Mr(W,st.icon,Lt,Kt+Tt*.39,Tt*.4),W.textAlign="center",W.font=`500 ${Math.round(Tt*.19)}px ${it}`,W.fillText(st.sub,Lt,Et-Tt*.19);else if(st.kind==="power")Mr(W,"power",Lt,Qt,Tt*.48);else if(st.kind==="mod-left")Mr(W,st.icon,Yt+jt*.22,Kt+Tt*.3,Tt*.27),W.textAlign="left",W.font=`500 ${Math.round(Tt*.2)}px ${it}`,W.fillText(st.label,Yt+jt*.11,Et-Tt*.22);else if(st.kind==="mod-right")Mr(W,st.icon,dn-jt*.22,Kt+Tt*.3,Tt*.27),W.textAlign="right",W.font=`500 ${Math.round(Tt*.2)}px ${it}`,W.fillText(st.label,dn-jt*.11,Et-Tt*.22);else if(st.kind==="mod-center")Mr(W,st.icon,dn-jt*.24,Kt+Tt*.28,Tt*.25),W.textAlign="center",W.font=`500 ${Math.round(Tt*.175)}px ${it}`,W.fillText(st.label,Lt,Et-Tt*.21);else if(st.kind==="fn")Mr(W,"globe",dn-jt*.25,Kt+Tt*.28,Tt*.25),W.textAlign="left",W.font=`500 ${Math.round(Tt*.19)}px ${it}`,W.fillText("fn",Yt+jt*.14,Et-Tt*.21);else if(st.kind==="arrow"){let en=Math.min(jt,Tt)*.22;W.beginPath(),st.dir==="up"?(W.moveTo(Lt,Qt-en),W.lineTo(Lt+en*1.15,Qt+en*.85),W.lineTo(Lt-en*1.15,Qt+en*.85)):st.dir==="down"?(W.moveTo(Lt,Qt+en),W.lineTo(Lt+en*1.15,Qt-en*.85),W.lineTo(Lt-en*1.15,Qt-en*.85)):st.dir==="left"?(W.moveTo(Lt-en,Qt),W.lineTo(Lt+en*.85,Qt-en*1.1),W.lineTo(Lt+en*.85,Qt+en*1.1)):(W.moveTo(Lt+en,Qt),W.lineTo(Lt-en*.85,Qt-en*1.1),W.lineTo(Lt-en*.85,Qt+en*1.1)),W.closePath(),W.fill()}}Fe.save(),Fe.globalAlpha=.92,Fe.drawImage(A,0,0),Fe.restore(),lt.fillStyle="#000000",lt.fillRect(0,0,ds,fs),lt.drawImage(A,0,0);let bt=l(new En(ve));bt.colorSpace=Ht,bt.anisotropy=8;let Pt=l(new En(O));Pt.colorSpace=Ht,Pt.anisotropy=8,B.color.set("#ffffff"),B.map=bt,B.emissive.set("#dcebff"),B.emissiveMap=Pt,B.emissiveIntensity=.06,B.needsUpdate=!0}}let Yh=[],Tf=[],Af=[],Ef=[],eg=4/ds,tg=1-4/fs,Ci=.012,Ja=.004;function xo(A,W,ve,Fe,O,lt,it,bt){let Pt=Yh.length/3,st=W[0]-A[0],Yt=W[1]-A[1],dn=W[2]-A[2],Kt=ve[0]-A[0],Et=ve[1]-A[1],jt=ve[2]-A[2],Tt=Yt*jt-dn*Et,Lt=dn*Kt-st*jt,Qt=st*Et-Yt*Kt,ps=Math.hypot(Tt,Lt,Qt)||1;Tt/=ps,Lt/=ps,Qt/=ps;for(let[en,il]of[[A,O],[W,lt],[ve,it],[Fe,bt]])Yh.push(en[0],en[1],en[2]),Tf.push(Tt,Lt,Qt),Af.push(il[0],il[1]);Ef.push(Pt,Pt+1,Pt+2,Pt,Pt+2,Pt+3)}for(let A of $s){let W=A.x-A.w/2,ve=A.x+A.w/2,Fe=A.z-A.d/2,O=A.z+A.d/2,lt=W+Ja,it=ve-Ja,bt=Fe+Ja,Pt=O-Ja,st=$a(lt)/ds,Yt=$a(it)/ds,dn=1-Za(bt)/fs,Kt=1-Za(Pt)/fs;xo([lt,Ci,bt],[lt,Ci,Pt],[it,Ci,Pt],[it,Ci,bt],[st,dn],[st,Kt],[Yt,Kt],[Yt,dn]);let Et=[eg,tg];xo([W,0,O],[ve,0,O],[it,Ci,Pt],[lt,Ci,Pt],Et,Et,Et,Et),xo([ve,0,Fe],[W,0,Fe],[lt,Ci,bt],[it,Ci,bt],Et,Et,Et,Et),xo([W,0,Fe],[W,0,O],[lt,Ci,Pt],[lt,Ci,bt],Et,Et,Et,Et),xo([ve,0,O],[ve,0,Fe],[it,Ci,bt],[it,Ci,Pt],Et,Et,Et,Et)}let wo=l(new tn);wo.setAttribute("position",new pt(Yh,3)),wo.setAttribute("normal",new pt(Tf,3)),wo.setAttribute("uv",new pt(Af,2)),wo.setIndex(Ef);let Ka=new z(wo,B);Ka.name="studio-keyboard-keys",Ka.position.y=bo+5e-4,Ka.receiveShadow=n,Tn.add(Ka);let Rf=1.1,Pf=.68,Cf=.59,ng=l(new Cn({color:"#aeb5bf"})),$h=new z(l(new kt(Rf+.012,Pf+.012)),ng);$h.rotation.x=-Math.PI/2,$h.position.set(0,bo+5e-4,Cf),Tn.add($h);let ja=new z(l(new kt(Rf,Pf)),Re);ja.rotation.x=-Math.PI/2,ja.position.set(0,bo+.001,Cf),Tn.add(ja);let If=-Vh/2+.06,Lf=Xa+.022,Zh=new z(l(new ft(.03,.03,2.38,20)),ut);Zh.rotation.z=Math.PI/2,Zh.position.set(0,Lf,If),Tn.add(Zh);let kn=new yt;kn.name="studio-lid",kn.position.set(0,Lf,If);let Qa=-.27925268,To=Math.PI/2;kn.rotation.x=To;let Jh=3.04,el=2.01,Kh=.022,tl=el/2+.015,ig=fr(Jh,el,.1),sg=l(new ai(ig,{depth:Kh,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16})),Ao=new z(sg,Xe);Ao.position.set(0,tl,-Kh-.002),Ao.castShadow=n,Ao.receiveShadow=n,kn.add(Ao);let{lidEmblemGroup:jh,lidCrestFace:_2,hitMeshes:rg,setLanguage:og,getLanguage:ag}=am({track:l,hasBrowserDom:h,initialLanguage:e,lidCenterY:tl,lidThick:Kh,onTextureLoad:s});kn.add(jh);let lg=fr(Jh-.036,el-.036,.082),cg=l(new ai(lg,{depth:.002,bevelEnabled:!1,curveSegments:14})),Qh=new z(cg,P);Qh.position.set(0,tl,.0025),kn.add(Qh);let eu=tl+.012,Eo=.0062,hg=l(new kt(2.88,1.8)),Es=new z(hg,me);Es.name="studio-screen-cutout",Es.position.set(0,eu,Eo),Es.renderOrder=-1,kn.add(Es);let Ro=new pn;Ro.name="studio-css3d-anchor",Ro.position.set(0,eu,Eo),Ro.scale.set(1,1,1),kn.add(Ro);let ug=.34,Df=.05,dg=u2(ug,Df,.018),fg=l(new ai(dg,{depth:.002,bevelEnabled:!1,curveSegments:8})),Nf=new z(fg,M),tu=eu+1.8/2-Df/2+.002;Nf.position.set(0,tu,Eo+.0022),kn.add(Nf);let Uf=new z(l(new sr(.009,16)),Y);Uf.position.set(0,tu,Eo+.0046),kn.add(Uf);let nu=new z(l(new sr(.0038,12)),q);nu.position.set(.042,tu,Eo+.0046),kn.add(nu),Tn.add(kn),c.add(Tn);let Ff=new C,Bf=c.quaternion.clone(),Of=new C,kf=new C,iu=new Nt;function zf(){return Es.getWorldPosition(Ff),Es.getWorldQuaternion(Bf),iu.makeRotationFromQuaternion(Bf),Of.set(0,0,1).applyMatrix4(iu).normalize(),kf.set(0,1,0).applyMatrix4(iu).normalize(),{center:Ff.toArray(),normal:Of.toArray(),up:kf.toArray(),lidWidth:Jh,lidHeight:el}}function pg(){let A=kn.rotation.x;kn.rotation.x=Qa;let W=zf();return kn.rotation.x=A,kn.updateWorldMatrix(!0,!0),W}function Gf(A){let W=Math.min(1,Math.max(0,A));kn.rotation.x=W>=1?Qa:W<=0?To:To+(Qa-To)*W,jh.rotation.z=W>.55?Math.PI:0}Gf(t?1:0);let mg=new Ve("#e7dfd2"),gg=new Ve("#4d535e"),_g=new Ve("#ded4c3"),yg=new Ve("#494d57"),vg=new Ve("#eeeae0"),Sg=new Ve("#444953"),Mg=new Ve("#be986e"),bg=new Ve("#3a2f26"),xg=new Ve("#cda77b"),wg=new Ve("#524030"),Tg=new Ve("#be9568"),Ag=new Ve("#473729"),Eg=new Ve("#9c968d"),Rg=new Ve("#2e323c");function Pg({evening:A=!1,lampOn:W=!0,focused:ve=!1}={}){let Fe=A?1:0;x.color.copy(mg).lerp(gg,Fe),R.color.copy(_g).lerp(yg,Fe),S.color.copy(vg).lerp(Sg,Fe),E.color.copy(Mg).lerp(bg,Fe*.72),N.color.copy(xg).lerp(wg,Fe*.72),Z.color.copy(Tg).lerp(Ag,Fe*.72),oe.color.copy(Eg).lerp(Rg,Fe),de.color.set(A?"#283c62":"#f7ead0"),de.opacity=A?.08:.06,Se.color.set(A?"#ffe0a6":"#f2e6cf"),Rn.intensity=A?100:0,Fn.intensity=A?24:0,bn.emissiveIntensity=A?.92:0,K.emissiveIntensity=A?.16:0,ht.opacity=A?.52:.04,B.emissiveMap&&(B.emissiveIntensity=A?.68:.06),Sr.setLit({lampOn:W,evening:A}),si.setAtmosphere({evening:A}),yo.color.set(A?"#e9e2d6":"#f5f0e6"),yo.emissive.set(A?"#2a3550":"#ffeccb"),Zs=!!A,su(),nu.visible=!!ve}let Zs=!1;function su(){let A=hi*hi*(3-2*hi);yo.emissiveIntensity=Zs?.05+.05*A:.12+.16*A,yo.opacity=.84+.1*A;let W=Zs&&Le||ge,Fe=W||(Zs?ce:at);Te.map!==Fe&&(Te.map=Fe,Te.needsUpdate=!0);let O=rt;Fe?W&&Zs&&!Le&&(O=Ze):O=Zs?ke:He,Te.color.copy(O).multiplyScalar(1-.42*A)}function Vf(A){return mr=A?1:0,mr}function Hf(){return Vf(mr<.5)}function Cg(){return hi}function Wf(){return 1-.72*(hi*hi*(3-2*hi))}let nl=null;function Ig(A=null){nl=A||null,si.setHoveredBook(typeof nl=="string"&&nl.startsWith("book:")?nl:null)}function Lg(A,W=0,ve=null){return A==="lamp"?(Sr.pullChain(),!0):A==="rubiks"?vn.twist(ve):A==="curtain"?(Hf(),!0):!1}function Dg(){c.updateMatrixWorld(!0);let A=vn.getCenterWorld(new C),W=A.clone().add(new C(.62,.92,1.38));return{target:A.toArray(),position:W.toArray()}}function Ng({time:A=0,dt:W=1/60,evening:ve=!1,lampOn:Fe=!0,focusMix:O=0}={}){let lt=hi;if(W===0)hi=mr;else{let Yt=mr-hi;Math.abs(Yt)>5e-4?hi+=Math.sign(Yt)*Math.min(Math.abs(Yt),W*.62):hi=mr}hi!==lt&&su();let it=ve?1:Wf();mf.update({time:A,evening:ve,lampOn:Fe,focusMix:O,sunlight:it}),Sr.update({time:A,dt:W});let bt=vn.isTwisting();vn.update({dt:W,instant:W===0});let Pt=si.update({time:A,dt:W}),st=1-.6*(ve?1:0);for(let Yt of wh)Yt.update({closure:hi,time:A,breeze:st});return gr.rotation.y=A*1.45,Pt||bt||vn.isTwisting()}let Ug=[{id:"lamp",targets:Sr.hitMeshes,recursive:!1},{id:"rubiks",targets:vn.hitMeshes,recursive:!1},{id:"curtain",targets:Zd,recursive:!1},...si.interactiveItems,{id:"laptop",targets:[Tn],recursive:!0}];function Fg(){if(!a){a=!0;for(let A of o)A.dispose();o.clear()}}return f=!0,v(),{root:c,areTexturesReady:()=>g,roomGroup:F,deskGroup:On,macbookGroup:Tn,lidGroup:kn,lidEmblemGroup:jh,lampGroup:Ha,rubiksCubeGroup:Wa,chairGroup:_r,curtainPanels:wh,keyboardKeyCount:$s.length,isRubiksTwisting:vn.isTwisting,getRubiksCubieGrids:vn.getCubieGrids,isRubiksSolved:vn.isSolved,getRubiksMoveCount:vn.getMoveCount,getRubiksFocusPose:Dg,getRubiksCenterWorld:A=>vn.getCenterWorld(A),rubiksFaceNormalWorldAt:(A,W)=>vn.faceNormalWorldAt(A,W),rubiksTwistFromDrag:(A,W,ve)=>vn.twistFromDrag(A,W,ve),rubiksTwistMove:(A,W,ve)=>vn.twistMove(A,W,ve),rubiksTwistNotation:(A,W,ve)=>vn.twistNotation(A,W,ve),rubiksUndo:()=>vn.undo(),rubiksScramble:A=>vn.scramble(A),rubiksReset:()=>vn.reset(),rubiksSolve:()=>vn.solve(),getRubiksSolveProgress:()=>vn.getSolveProgress(),toggleCurtains:Hf,setCurtainsClosed:Vf,getCurtainClosure:Cg,getSunlightFactor:Wf,screenCutout:Es,screenAnchor:Ro,roomBounds:{minX:he+.85,maxX:we-.65,minY:ne+2.2,maxY:pe-1.8,minZ:D+.85,maxZ:xe-1.2},interactiveTargets:{laptop:[Tn],macbook:[Mo,Ao,...rg,Qh,Es,ja],lamp:Sr.hitMeshes,rubiks:vn.hitMeshes,curtain:Zd},interactiveItems:Ug,openReclineRad:Qa,closedAngle:To,setHingeProgress:Gf,setLanguage:og,getLanguage:ag,setAtmosphere:Pg,setHoveredItem:Ig,books:si.books,getBookById:si.getBookById,getAdjacentBook:si.getAdjacentBook,getCoverPreviewDataUrl:si.getCoverPreviewDataUrl,setSelectedBook:si.setSelectedBook,rotateSelectedBook:si.rotateSelectedBook,resetSelectedBookInspect:si.resetSelectedBookInspect,getSelectedBookId:si.getSelectedBookId,getBookcaseFocusPose:si.getBookcaseFocusPose,getBookFocusPose:si.getBookFocusPose,interact:Lg,update:Ng,getScreenFrame:zf,getOpenScreenFrame:pg,dispose:Fg}}var Wd=new C(0,.68,.05),yh=new C(.35,.45,1.15),Xd=1.18,qd=22,xm=["overview","screen","bookshelf","orbit","rubiks","desktop"],d2=.95,f2=3.4;function li(n){return n==="orbit"||n==="bookshelf"||n==="rubiks"}function Zw({webglHost:n,cssCameraEl:e,cssScreenEl:t,initialMode:i="overview",initialEvening:s=!1,initialLanguage:r="en",initialLidOpen:o=!0,bookConfig:a=null,onSelectScreen:l=()=>{},onLampToggle:c=()=>{},onHoverItem:h=()=>{},onSelectBook:d=()=>{},onModeSync:u=()=>{},onStateChange:f=()=>{},onRubiksChange:g=()=>{},onFirstFrame:v=()=>{},onSceneReady:m=()=>{}}={}){if(!n||!e||!t)throw new TypeError("Studio WebGL host and CSS3D camera/screen elements are required.");let p=matchMedia("(prefers-reduced-motion: reduce)"),y=document.createElement("canvas");y.className="macbook-webgl-canvas",y.setAttribute("aria-hidden","true");let b=new sh({canvas:y,alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1});b.outputColorSpace=Ht,b.toneMapping=ga,b.toneMappingExposure=.88,b.shadowMap.enabled=!0,b.shadowMap.type=lr,b.shadowMap.autoUpdate=!1,b.shadowMap.needsUpdate=!0,b.setClearColor("#ddd5c8",1),n.appendChild(y);let _=new nr,w=new ho(b),x=new ah,R=w.fromScene(x,.04);x.dispose(),w.dispose(),_.environment=R.texture,_.environmentIntensity=.36;let S=new Gn(33,16/10,.12,96),E=new ha("#f4eadb","#968470",.5);_.add(E);let I=new Qr("#f6ebdb",1.12);I.position.set(-21.8,10.8,3.5),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),I.shadow.radius=2.2,I.shadow.camera.near=1,I.shadow.camera.far=46,I.shadow.camera.left=-17.5,I.shadow.camera.right=17.5,I.shadow.camera.top=15.5,I.shadow.camera.bottom=-15.5,I.shadow.bias=-35e-5,I.shadow.normalBias=.022,_.add(I);let U=new Qr("#dce7fa",.24);U.position.set(6.8,5.6,-4.5),_.add(U);let H=new ks("#ffdc9e",1.08,10.5,Math.PI/3,.72,1.28);H.position.set(-2.22,1.7,-.72),H.target.position.set(-.2,0,.08),_.add(H),_.add(H.target);let X=new Ni("#ffd38c",.48,5.6,1.6);X.position.set(-2.22,1.56,-.72),_.add(X);let N=new ks("#ffce9d",0,15,Math.PI/6.5,1,1.65);N.position.copy(X.position),N.target.position.set(-3.65,.95,-7.2),_.add(N),_.add(N.target);let Z=new Ni("#ffe8c2",2.1,15,1.45);Z.position.set(11.45,1.95,-2.35),_.add(Z);let oe=new Ni("#ffdfad",1.2,12.5,1.5);oe.position.set(13.2,.9,8.3),_.add(oe);let j=new Ni("#ffdfa8",1,24,1.5);j.position.set(8.85,5.8,18.8),_.add(j);let G=xm.includes(i)?i:"overview",K=!!s,ie=G==="screen"||G==="desktop"?!0:!!o,J=!0,Be=!1,Oe=0,ct=0,Qe=0,at=1440,ce=900,ge=0,Le=0,He=ie?1:0,ke=G==="screen"?1:0,Ze=null,rt=0,de=null,Te="overview",be="",Se=!1,Ce=!1,De=!1;function Xe(){!De&&Se&&Ce&&(De=!0,m())}let ae=bm({shadow:!0,initialLanguage:r,initialLidOpen:ie,bookConfig:a,onTextureLoad:()=>{b.shadowMap.needsUpdate=!0,$()},onTexturesReady:()=>{Ce=!0,b.shadowMap.needsUpdate=!0,$(),Xe()}});ae.areTexturesReady?.()&&(Ce=!0),_.add(ae.root);let Je=ae.root.getObjectByName("studio-window");Je&&(Je.getWorldPosition(I.position),I.position.y+=4.2,I.position.multiplyScalar(1.35));let B=Je?.getObjectByName("studio-window-glass"),ht=Je?.getObjectByName("studio-window-vista"),ut=B?new Li().setFromObject(B):null,P=new Ns,M=new Nt,Y=Wd.clone(),q=Wd.clone(),re=new eo(9.6,1.18,-.36),Me=new eo(9.6,1.18,-.36),Re=null,fe=!1,me=new C(-.36,2.84,4.86),F=new C(.06,.16,-.16),le=new C(0,1,0),ue=new C,_e=new C,ne=new C(0,1,0),pe=new da,Ne=new Ae,D=new C,xe=new C,he=new C,we=new C,Pe=new C,L=[],Q=(k,ye,Ie,dt)=>{k.addEventListener(ye,Ie,dt),L.push(()=>k.removeEventListener(ye,Ie,dt))},se=new Ve("#f4eadb"),Ee=new Ve("#5e6d86"),ze=new Ve("#968470"),ot=new Ve("#382f2a");function xt(k){let ye=ae.roomBounds;return ye&&(k.x=gn(k.x,ye.minX+.25,ye.maxX-.25),k.y=gn(k.y,ye.minY-.65,ye.maxY-.8),k.z=gn(k.z,ye.minZ+.25,ye.maxZ-.25)),k}function Ut(k,ye,Ie,dt){Pe.setFromSpherical(ye);let Ue=Pe.length();if(Ue<1e-5||!Ie)return dt.copy(k).add(Pe);Pe.multiplyScalar(1/Ue);let St=Ie.minX,on=Ie.maxX,Ot=Ie.minY-.8,$n=Ie.maxY,Zn=Ie.minZ,Ri=Ie.maxZ,Ts=gn(k.x,St+.08,on-.08),ji=gn(k.y,Ot+.08,$n-.08),Qi=gn(k.z,Zn+.08,Ri-.08),ii=Ue;if(Math.abs(Pe.x)>1e-6){let ts=((Pe.x>0?on:St)-Ts)/Pe.x;ts>=0&&(ii=Math.min(ii,ts))}if(Math.abs(Pe.y)>1e-6){let ts=((Pe.y>0?$n:Ot)-ji)/Pe.y;ts>=0&&(ii=Math.min(ii,ts))}if(Math.abs(Pe.z)>1e-6){let ts=((Pe.z>0?Ri:Zn)-Qi)/Pe.z;ts>=0&&(ii=Math.min(ii,ts))}let es=Math.max(.45,Math.min(Ue,ii));return dt.set(Ts,ji,Qi).addScaledVector(Pe,es)}function Xt(){Ze!==null&&(Ze=null,ae.setHoveredItem?.(null),h(null,0,0,null))}function $t(){Y.copy(F),xt(Y),q.copy(Y),D.copy(me).sub(Y),D.lengthSq()<.25&&D.set(0,1.5,4.5),re.setFromVector3(D),re.radius=gn(re.radius,Xd,qd),re.phi=gn(re.phi,.22,1.5),Me.copy(re)}function Ct(k){!k?.position||!k?.target||(q.fromArray(k.target),xt(q),D.fromArray(k.position).sub(q),D.lengthSq()<.09&&D.set(0,.4,2.4),Me.setFromVector3(D),Me.radius=gn(Me.radius,Xd,qd),Me.phi=gn(Me.phi,.22,1.5))}function Un(k="orbit"){let ye=k==="bookshelf"||k==="rubiks"?k:"orbit";G!==ye&&(li(G)||$t(),G=ye,Yn(),u(ye),f({mode:G,evening:K,lampOn:J,lidOpen:ie}))}function hn(k,ye="orbit"){!k?.position||!k?.target||(Un(ye),Ct(k),$())}function qt(k=!1,ye=!0){if(ae.getSelectedBookId?.()){if(ae.setSelectedBook?.(null),k||d(null),ye&&G==="bookshelf"){let Ie=ae.getBookcaseFocusPose?.();Ie&&Ct(Ie)}$()}}function _n(k){if(!k)return;ae.setSelectedBook?.(k.id);let ye=ae.getBookFocusPose?.(k.id);ye&&hn(ye,"bookshelf"),d({...k,index:typeof k.index=="number"?k.index:0,total:ae.books.length,coverDataUrl:ae.getCoverPreviewDataUrl?.(k.id)||""}),$()}function bn(k=1){if(G==="desktop"||G==="screen")return null;let ye=ae.getAdjacentBook?.(k);return ye&&_n(ye),ye||null}function Yn(){b.toneMappingExposure=K?1.02:.88,b.setClearColor(K?"#161922":"#ddd5c8",1),E.color.copy(se).lerp(Ee,K?1:0),E.groundColor.copy(ze).lerp(ot,K?1:0),E.intensity=K?.42:.5,I.intensity=K?.32:1.12,I.color.set(K?"#92b1e3":"#f6ebdb"),U.intensity=K?.48:.24,_.environmentIntensity=K?.3:.36,H.intensity=J?K?4.2:1.15:0,X.intensity=J?K?2.4:.52:0,N.intensity=K&&J?21:0,Z.intensity=K?8.2:2.1,oe.intensity=K?6.2:1.2,j.intensity=K?17.5:1,Rn=I.intensity,Fn=E.intensity,Bn=_.environmentIntensity,ei=-1,ae.setAtmosphere({evening:K,lampOn:J,focused:G==="screen"&&ie}),Ai()}let Rn=1.12,Fn=.5,Bn=.36,ei=-1;function Ai(){let k=ae.getSunlightFactor?.()??1;if(Math.abs(k-ei)<1e-4)return;ei=k,I.intensity=Rn*k;let ye=K?1:k;E.intensity=Fn*(.62+.38*ye),_.environmentIntensity=Bn*(.7+.3*ye)}function ti(){if(G==="screen"){let k=ae.getOpenScreenFrame(),ye=q0({screenCenter:k.center,screenNormal:k.normal,screenUp:k.up,width:at,height:ce,fovDeg:33,lidWidth:k.lidWidth,lidHeight:k.lidHeight});ue.fromArray(ye.position),_e.fromArray(ye.target),ne.fromArray(ye.up)}else if(li(G))_e.copy(Y),Ut(Y,re,ae.roomBounds,ue),ne.set(0,1,0);else{let k=Y0({width:at,height:ce,pointerX:ge,pointerY:Le,fovDeg:33,hingeProgress:He});ue.fromArray(k.position),_e.fromArray(k.target),ne.fromArray(k.up)}}function ni(){ae.setHingeProgress(He),Y.copy(q),re.copy(Me),ti(),me.copy(ue),F.copy(_e),le.copy(ne).normalize()}function Ei(){if(Be)return;let k=n.getBoundingClientRect();at=Math.max(1,Math.round(k.width||window.innerWidth||1440)),ce=Math.max(1,Math.round(k.height||window.innerHeight||900)),b.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),b.setSize(at,ce,!1),S.aspect=at/ce,S.updateProjectionMatrix(),$()}let ci="",Pn="",xn="";function T(){if(S.position.copy(me),S.up.copy(le),S.lookAt(F),S.updateMatrixWorld(!0),G!=="desktop"){let k=ae.getScreenFrame(),ye=He>.08&&X0(k.center,k.normal,me.toArray());t.style.visibility=ye?"visible":"hidden";let Ie=`${at}x${ce}`;Ie!==ci&&(e.style.width=`${at}px`,e.style.height=`${ce}px`,ci=Ie);let dt=H0(S.projectionMatrix.elements[5],S.matrixWorldInverse.elements,at,ce);dt!==Pn&&(e.style.transform=dt,Pn=dt),ae.screenAnchor.updateWorldMatrix(!0,!1);let Ue=W0(ae.screenAnchor.matrixWorld.elements);Ue!==xn&&(t.style.transform=Ue,xn=Ue),ut&&ht&&(M.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),P.setFromProjectionMatrix(M),ht.visible=P.intersectsBox(ut)),b.render(_,S)}else ci!==""&&(e.style.width="",e.style.height="",ci=""),Pn!==""&&(e.style.transform="",Pn=""),xn!==""&&(t.style.transform="",xn=""),t.style.visibility="visible"}function V(k){if(Oe=0,Be||document.hidden)return;if(G==="desktop"){T();return}let ye=ct?Math.min(.05,(k-ct)/1e3):1/60;ct=k,Qe+=ye;let Ie=ie?1:0,dt=He,Ue=G==="screen"?1:0,St=!1,on=!1;if(p.matches)He=Ie,ke=Ue,ni(),on=ae.update?.({time:0,dt:0,evening:K,lampOn:J,focusMix:ke});else{let $n=Ie-He;Math.abs($n)>5e-4?(He+=$n*Ca(5.2,ye),Math.abs(Ie-He)<=5e-4?He=Ie:St=!0):He=Ie;let Zn=Ue-ke;if(Math.abs(Zn)>.001?(ke+=Zn*Ca(7.5,ye),Math.abs(Ue-ke)<=.001?ke=Ue:St=!0):ke=Ue,li(G)){let ji=Ca(9,ye);Y.lerp(q,ji);let Qi=Me.radius-re.radius,ii=Me.phi-re.phi,es=(Me.theta-re.theta)%(Math.PI*2);es>Math.PI&&(es-=Math.PI*2),es<-Math.PI&&(es+=Math.PI*2),re.radius+=Qi*ji,re.phi=gn(re.phi+ii*ji,.22,1.5),re.theta+=es*ji,Y.distanceToSquared(q)>1e-6||Math.abs(Qi)>1e-4||Math.abs(ii)>1e-4||Math.abs(es)>1e-4?St=!0:(Y.copy(q),re.copy(Me))}ae.setHingeProgress(He),ti();let Ri=Ca(8.4,ye);me.lerp(ue,Ri),F.lerp(_e,Ri),le.lerp(ne,Ri).normalize(),me.distanceToSquared(ue)>1e-6||F.distanceToSquared(_e)>1e-6||le.distanceToSquared(ne)>1e-6?St=!0:(me.copy(ue),F.copy(_e),le.copy(ne).normalize()),on=ae.update?.({time:Qe,dt:ye,evening:K,lampOn:J,focusMix:ke}),ae.isRubiksTwisting?.()&&(St=!0);let Ts=ae.getCurtainClosure?.()??0;Ts!==rt&&(rt=Ts,Ai(),St=!0),wt()}(on||He!==dt)&&(b.shadowMap.needsUpdate=!0),T();let Ot=!p.matches&&(G==="overview"||li(G));St||Ot?Oe=requestAnimationFrame(V):ct=0}function $(){Be||document.hidden||Oe||(Oe=requestAnimationFrame(V))}function ee(k){let ye=y.getBoundingClientRect();Ne.x=(k.clientX-ye.left)/Math.max(1,ye.width)*2-1,Ne.y=-((k.clientY-ye.top)/Math.max(1,ye.height)*2-1)}function te(k){ee(k),pe.setFromCamera(Ne,S);let ye=pe.intersectObjects(ae.root.children,!0);for(let Ie of ye){let dt=Ie.object;if(!dt||!dt.visible||Ie.distance<.22)continue;let Ue=dt.name||dt.parent?.name||"";if(!(Ue.includes("volumetric")||Ue.includes("caustic")||Ue.includes("contact-shadow")))return Ie.point}return null}function Ge(k){ee(k),pe.setFromCamera(Ne,S);let ye=ae.interactiveItems||[],Ie=null,dt=null,Ue=1/0;for(let St of ye){let on=pe.intersectObjects(St.targets,St.recursive);on.length>0&&on[0].distance<Ue&&(Ue=on[0].distance,Ie=St.id,dt=on[0])}return{id:Ie,hit:dt}}function Ke(k){return Ge(k).id}function We(k){return typeof k=="string"&&k.startsWith("book:")&&ae.getBookById?.(k)||null}function et(k,ye=null,Ie=null){if(!k){ae.getSelectedBookId?.()&&qt(!1,!0);return}if(typeof k=="string"&&k.startsWith("book:")){let dt=ae.getBookById?.(k);dt&&_n(dt);return}if(k==="bookcase"){Mt();return}if(!(k==="curtain"||k==="rubiks"))if(k==="laptop")qt(!0,!1),l();else if(k==="lamp")J=!J,ae.interact?.("lamp",Qe),Yn(),c(J),f({mode:G,evening:K,lampOn:J,lidOpen:ie}),$();else{let dt=ye?{point:ye.point,object:ye.object,face:ye.face||null,altKey:!!Ie?.altKey}:null;ae.interact?.(k,Qe,dt)&&$()}}Q(y,"pointerdown",k=>{if(G==="desktop"||G==="screen"||k.button!==0&&k.button!==1&&k.button!==2)return;if(G==="rubiks"&&k.button===0){let dt=Ge(k);if(dt.id==="rubiks"&&dt.hit){let Ue=dt.hit.point.clone(),St=ae.rubiksFaceNormalWorldAt?.(Ue,new C)||new C(0,1,0);de={id:k.pointerId,start:Ue,plane:new Si().setFromNormalAndCoplanarPoint(St,Ue),object:dt.hit.object,startX:k.clientX,startY:k.clientY,fired:!1},y.setPointerCapture?.(k.pointerId),y.style.cursor="grabbing";return}}let ye=G!=="rubiks"&&(k.button===1||k.button===2||k.shiftKey),Ie=!!ae.getSelectedBookId?.()&&k.button===0&&!ye;Re={id:k.pointerId,button:k.button,isPan:ye,isBookInspect:Ie,startX:k.clientX,startY:k.clientY,lastX:k.clientX,lastY:k.clientY,moved:!1},(li(G)||ye||Ie)&&y.setPointerCapture?.(k.pointerId)}),Q(y,"contextmenu",k=>{fe&&(k.preventDefault(),fe=!1)}),Q(window,"pointermove",k=>{if(!(Be||G==="desktop"||G==="screen")){if(de&&de.id===k.pointerId){let ye=Math.hypot(k.clientX-de.startX,k.clientY-de.startY);if(!de.fired&&ye>9){ee(k),pe.setFromCamera(Ne,S);let Ie=new C;pe.ray.intersectPlane(de.plane,Ie)&&ae.rubiksTwistFromDrag?.(de.start,Ie,de.object)&&(de.fired=!0,wt(),$())}return}if(Re&&Re.id===k.pointerId){let ye=k.clientX-Re.lastX,Ie=k.clientY-Re.lastY;if(Re.lastX=k.clientX,Re.lastY=k.clientY,Math.hypot(k.clientX-Re.startX,k.clientY-Re.startY)>6&&(Re.moved=!0,Re.button===2&&(fe=!0),G==="overview"&&!Re.isBookInspect&&(Un("orbit"),y.setPointerCapture?.(k.pointerId))),Re.moved){if(Re.isBookInspect&&!k.shiftKey&&ae.getSelectedBookId?.()){ae.rotateSelectedBook?.(ye*.0085,Ie*.0062),y.style.cursor="grabbing",Xt(),$();return}if(li(G)){if(Re.isPan||k.shiftKey){let Ue=re.radius/Math.max(360,ce)*1.15;xe.setFromMatrixColumn(S.matrixWorld,0),he.setFromMatrixColumn(S.matrixWorld,1),q.addScaledVector(xe,-ye*Ue),q.addScaledVector(he,Ie*Ue),xt(q),Y.copy(q)}else Me.theta-=ye*.0062,Me.phi=gn(Me.phi-Ie*.0052,.22,1.5),re.theta=Me.theta,re.phi=Me.phi;y.style.cursor="grabbing",Xt(),$();return}}}if(G==="overview"){let ye=k.clientX/Math.max(1,at)*2-1,Ie=k.clientY/Math.max(1,ce)*2-1;(Math.abs(ye-ge)>.003||Math.abs(Ie-Le)>.003)&&(ge=ye,Le=Ie,p.matches||$())}if(G==="overview"||li(G)){let ye=k.target===y?Ke(k):null;G==="rubiks"&&ye!=="rubiks"&&(ye=null),ye!==Ze&&(Ze=ye,ae.setHoveredItem?.(ye)),h(ye,k.clientX,k.clientY,We(ye));let Ie=ae.getSelectedBookId?.()||li(G)?"grab":"default";y.style.cursor=G==="rubiks"?ye?"grab":"move":ye?"pointer":Ie}}}),Q(y,"pointerleave",Xt),Q(window,"pointerup",k=>{if(de&&de.id===k.pointerId){de=null,y.hasPointerCapture?.(k.pointerId)&&y.releasePointerCapture(k.pointerId),y.style.cursor="grab";return}if(!Re||Re.id!==k.pointerId)return;let ye=Re.moved,Ie=Re.button;if(Re=null,y.hasPointerCapture?.(k.pointerId)&&y.releasePointerCapture(k.pointerId),!(k.target!==y||Ie!==0)&&!ye&&G!=="rubiks"&&(G==="overview"||li(G))){let dt=Ge(k);et(dt.id,dt.hit,k)}}),Q(y,"dblclick",k=>{if(G!=="overview"&&!li(G)||G==="rubiks")return;let ye=Ke(k);if(ye==="rubiks"){tt();return}if(ye==="curtain"){ae.toggleCurtains?.(),$();return}if(ye==="laptop"||ye==="lamp"||ye==="bookcase"||ye&&ye.startsWith("book:"))return;let Ie=te(k);Ie&&(li(G)||Un("orbit"),q.copy(Ie),xt(q),Me.radius=gn(Me.radius*.56,2.2,9),$())}),Q(y,"wheel",k=>{if(G!=="overview"&&!li(G))return;k.preventDefault(),G==="overview"&&Un("orbit");let ye=k.deltaMode===1?k.deltaY*28:k.deltaY,Ie=gn(ye,-150,150),dt=Math.exp(Ie*.0021);if(G==="rubiks"){Me.radius=gn(Me.radius*dt,d2,f2),$();return}let Ue=gn(Me.radius*dt,Xd,qd);if(Ie<0){if(!ae.getSelectedBookId?.()){let St=te(k);if(St){let on=gn(-Ie/120*.22,.05,.26);q.lerp(St,on),xt(q)}}}else if(Ue>10.5&&G==="orbit"){let St=gn(Ie/120*.12,.03,.16);q.lerp(yh,St)}Me.radius=Ue,$()},{passive:!1}),Q(window,"keydown",k=>{if(Be||k.defaultPrevented||G==="desktop"||G==="screen"||k.metaKey||k.ctrlKey||k.altKey)return;let ye=k.target?.tagName||"";if(ye==="INPUT"||ye==="TEXTAREA"||ye==="SELECT"||k.target?.isContentEditable)return;let Ie=k.key;if(G==="rubiks"){let Ue=Ie.length===1?Ie.toUpperCase():Ie;Ie==="Escape"?(k.preventDefault(),Ft()):"UDLRFB".includes(Ue)&&Ue.length===1?(k.preventDefault(),S.updateMatrixWorld(!0),ae.rubiksTwistNotation?.(Ue,k.shiftKey||Ie==="'",S.quaternion)&&(wt(),$())):(Ie==="Backspace"||Ue==="Z")&&(k.preventDefault(),ae.rubiksUndo?.()&&$());return}if(ae.getSelectedBookId?.()){if(Ie==="ArrowLeft"){k.preventDefault(),bn(-1);return}if(Ie==="ArrowRight"){k.preventDefault(),bn(1);return}}if(!li(G))return;let dt=gn(Me.radius*.11,.35,1.45);xe.setFromMatrixColumn(S.matrixWorld,0),xe.y=0,xe.lengthSq()>1e-5&&xe.normalize(),we.setFromMatrixColumn(S.matrixWorld,2).negate(),we.y=0,we.lengthSq()>1e-5&&we.normalize(),Ie==="a"||Ie==="A"||Ie==="ArrowLeft"?(k.preventDefault(),q.addScaledVector(xe,-dt),xt(q),$()):Ie==="d"||Ie==="D"||Ie==="ArrowRight"?(k.preventDefault(),q.addScaledVector(xe,dt),xt(q),$()):Ie==="w"||Ie==="W"||Ie==="ArrowUp"?(k.preventDefault(),q.addScaledVector(we,dt),xt(q),$()):(Ie==="s"||Ie==="S"||Ie==="ArrowDown")&&(k.preventDefault(),q.addScaledVector(we,-dt),xt(q),$())}),Q(document,"visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Oe),Oe=0,ct=0):$()}),Q(p,"change",()=>$());let nt=typeof ResizeObserver=="function"?new ResizeObserver(Ei):null;nt?.observe(n);function Mt(){if(G==="desktop")return;ae.getSelectedBookId?.()&&(ae.setSelectedBook?.(null),d(null));let k=ae.getBookcaseFocusPose?.();k&&hn(k,"bookshelf")}function wt(k=!1){let ye=ae.getRubiksMoveCount?.()??0,Ie=!!ae.isRubiksSolved?.(),dt=!!ae.isRubiksTwisting?.(),Ue=ae.getRubiksSolveProgress?.()||{solving:!1,done:0,total:0,celebrating:!1},St=`${ye}|${Ie}|${dt}|${Ue.solving}|${Ue.done}/${Ue.total}|${Ue.celebrating}`;!k&&St===be||(be=St,g({moves:ye,solved:Ie,twisting:dt,solving:Ue.solving,solveDone:Ue.done,solveTotal:Ue.total,celebrating:Ue.celebrating,active:G==="rubiks"}))}function tt(){if(G==="desktop"||G==="screen")return!1;G!=="rubiks"&&(Te=G==="bookshelf"?"orbit":G),qt(!1,!1),Xt();let k=ae.getRubiksFocusPose?.();return k?(hn(k,"rubiks"),wt(!0),!0):!1}function Ft(){if(G!=="rubiks")return!1;de=null;let k=Te==="orbit"?"orbit":"overview";return Gt(k),u(k),wt(!0),!0}function rn(k,...ye){if(G!=="rubiks")return!1;let Ie=!1;return k==="scramble"?Ie=!!ae.rubiksScramble?.(ye[0]||20):k==="reset"?(ae.rubiksReset?.(),b.shadowMap.needsUpdate=!0,Ie=!0):k==="solve"?Ie=!!ae.rubiksSolve?.():k==="undo"?Ie=!!ae.rubiksUndo?.():k==="twist"&&(S.updateMatrixWorld(!0),Ie=!!ae.rubiksTwistNotation?.(ye[0],!!ye[1],S.quaternion)),wt(!0),$(),Ie}function Jt(){if(G==="desktop"||G==="screen")return;if(G==="rubiks"){let ye=ae.getRubiksFocusPose?.();ye&&Ct(ye),$();return}let k=ae.getSelectedBookId?.();if(k){ae.resetSelectedBookInspect?.();let ye=ae.getBookFocusPose?.(k);ye&&Ct(ye),$();return}if(G==="bookshelf"){let ye=ae.getBookcaseFocusPose?.();ye&&Ct(ye)}else G==="orbit"?(q.copy(yh),Me.set(12.2,1.12,-.4)):(ge=0,Le=0);$()}function Gt(k){if(!xm.includes(k))return;let ye=G;if(ye===k){if(k==="bookshelf"&&!ae.getSelectedBookId?.()){let Ie=ae.getBookcaseFocusPose?.();Ie&&Ct(Ie),$()}return}if(!li(ye)&&li(k)&&$t(),G=k,G==="screen"||G==="desktop")ie=!0,Xt(),qt(!0,!1);else if(G==="overview")ge=0,Le=0,q.copy(Wd),qt(!0,!1);else if(G==="bookshelf"){let Ie=ae.getBookcaseFocusPose?.();Ie&&Ct(Ie)}else if(G==="orbit")qt(!0,!1),q.copy(yh),Me.set(12.2,1.12,-.4);else if(G==="rubiks"){qt(!0,!1),Te=ye==="orbit"||ye==="bookshelf"?"orbit":"overview";let Ie=ae.getRubiksFocusPose?.();Ie&&Ct(Ie)}ye==="rubiks"&&G!=="rubiks"&&(de=null),Yn(),f({mode:G,evening:K,lampOn:J,lidOpen:ie}),$()}function yn(k){let ye=!!k;ie!==ye&&(ie=ye,!ie&&G==="screen"&&(G="overview"),Yn(),f({mode:G,evening:K,lampOn:J,lidOpen:ie}),$())}function je(k){ae.setLanguage(k),$()}function wn(k){K=!!k,Yn(),f({mode:G,evening:K,lampOn:J,lidOpen:ie}),$()}function Dt(){if(!Be){Be=!0,cancelAnimationFrame(Oe),nt?.disconnect();for(let k of L.splice(0))k();ae.dispose(),I.shadow.dispose(),R.dispose(),b.renderLists.dispose(),b.dispose();try{b.forceContextLoss()}catch{}_.clear(),y.remove()}}if(G==="bookshelf"){let k=ae.getBookcaseFocusPose?.();k&&Ct(k)}else G==="orbit"&&(q.copy(yh),Me.set(12.2,1.12,-.4));return Yn(),Ei(),ni(),b.shadowMap.needsUpdate=!0,T(),Se=!0,v(),Xe(),$(),{hasAsyncSceneReady:!De,setMode:Gt,setLidOpen:yn,isLidOpen:()=>ie,setLanguage:je,setEvening:wn,focusBookcase:Mt,stepSelectedBook:bn,resetView:Jt,clearSelectedBook:(k=!0)=>qt(k,!0),enterRubiks:tt,exitRubiks:Ft,rubiksAction:rn,toggleCurtains:()=>{let k=ae.toggleCurtains?.();return $(),k},getMode:()=>G,destroy:Dt}}export{Zw as createMacbookStudioRenderer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
