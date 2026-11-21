/* Hybrid WebGL + CSS3D Tang OS Studio. Three.js 0.186.1, MIT; see /assets/licenses/three.txt. */
var Tp=0,zu=1,Ap=2;var lr=1,Ep=2,io=3,ui=0,Nn=1,qn=2,Oi=0,so=1,Gu=2,Vu=3,Hu=4,ro=5;var di=100,Rp=101,Pp=102,Cp=103,Ip=104,oo=200,ks=201,Lp=202,Dp=203,cr=204,pa=205,Np=206,Up=207,Fp=208,Bp=209,Op=210,kp=211,zp=212,Gp=213,Vp=214,Pl=0,Cl=1,Il=2,zr=3,Ll=4,Dl=5,Nl=6,Ul=7,hc=0,Hp=1,Wp=2,Ki=0,Wu=1,Xu=2,qu=3,ma=4,Yu=5,$u=6,Zu=7;var Ju=300,zs=301,hr=302,uc=303,dc=304,ga=306,Zi=1e3,ni=1001,Fl=1002,Wn=1003,Xp=1004;var _a=1005;var Mn=1006,fc=1007;var ki=1008;var fi=1009,Ku=1010,ju=1011,ao=1012,pc=1013,ji=1014,zi=1015,Qi=1016,mc=1017,gc=1018,lo=1020,Qu=35902,ed=35899,td=1021,nd=1022,pi=1023,ss=1026,Gs=1027,_c=1028,vc=1029,Vs=1030,yc=1031;var Sc=1033,va=33776,ya=33777,Sa=33778,Ma=33779,Mc=35840,bc=35841,xc=35842,wc=35843,Tc=36196,Ac=37492,Ec=37496,Rc=37488,Pc=37489,ba=37490,Cc=37491,Ic=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Bc=37814,Oc=37815,kc=37816,zc=37817,Gc=37818,Vc=37819,Hc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,$c=36283,Zc=36284,xa=36285,Jc=36286;var Vo=2300,Bl=2301,Al=2302,Au=2303,Eu=2400,Ru=2401,Pu=2402;var qp=3200;var wa=0,Yp=1,xs="",Yt="srgb",Ho="srgb-linear",Wo="linear",Jt="srgb";var El=7680;var $p=519,Zp=512,Jp=513,Kp=514,Kc=515,jp=516,Qp=517,jc=518,e0=519,t0=35044;var id="300 es",$i=2e3,Gr=2001;function Ug(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n0(){let n=Vr("canvas");return n.style.display="block",n}var Wf={},Hr=null;function sd(...n){let e="THREE."+n.shift();Hr?Hr("log",e,...n):console.log(e,...n)}function i0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function mt(...n){n=i0(n);let e="THREE."+n.shift();if(Hr)Hr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=i0(n);let e="THREE."+n.shift();if(Hr)Hr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in Wf||(Wf[e]=!0,mt(...n))}function s0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var r0={[Pl]:Cl,[Il]:Nl,[Ll]:Ul,[zr]:Dl,[Cl]:Pl,[Nl]:Il,[Ul]:Ll,[Dl]:zr},rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Oo=Math.PI/180,tr=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function rd(n,e){return(n%e+e)%e}function Bg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Og(n,e,t){return n!==e?(t-n)/(e-n):0}function ko(n,e,t){return(1-t)*n+t*e}function kg(n,e,t,i){return ko(n,e,1-Math.exp(-t*i))}function zg(n,e=1){return e-Math.abs(rd(n,e*2)-e)}function Gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wg(n,e){return n+Math.random()*(e-n)}function Xg(n){return n*(.5-Math.random())}function qg(n){n!==void 0&&(Xf=n);let e=Xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yg(n){return n*Oo}function $g(n){return n*tr}function Zg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Jg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ti(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var mi={DEG2RAD:Oo,RAD2DEG:tr,generateUUID:ur,clamp:Ct,euclideanModulo:rd,mapLinear:Bg,inverseLerp:Og,lerp:ko,damp:kg,pingpong:zg,smoothstep:Gg,smootherstep:Vg,randInt:Hg,randFloat:Wg,randFloatSpread:Xg,seededRandom:qg,degToRad:Yg,radToDeg:$g,isPowerOfTwo:Zg,ceilPowerOfTwo:Jg,floorPowerOfTwo:Kg,setQuaternionFromProperEuler:jg,normalize:ti,denormalize:Or},ud=class ud{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ud.prototype.isVector2=!0;var xe=ud,bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+_*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dd=class dd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dd.prototype.isVector3=!0;var C=dd,nu=new C,qf=new bi,fd=class fd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],b=s[4],v=s[7],w=s[2],x=s[5],R=s[8];return r[0]=a*_+o*M+c*w,r[3]=a*m+o*b+c*x,r[6]=a*p+o*v+c*R,r[1]=l*_+u*M+d*w,r[4]=l*m+u*b+d*x,r[7]=l*p+u*v+d*R,r[2]=h*_+f*M+g*w,r[5]=h*m+f*b+g*x,r[8]=h*p+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fd.prototype.isMatrix3=!0;var Et=fd,iu=new Et,Yf=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let n={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ho]:{primaries:e,whitePoint:i,transfer:Wo,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}var Ot=Qg();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Vr("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e_=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(su(s[a].image)):r.push(su(s[a]))}else r=su(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var t_=0,ru=new C,Kn=class n extends rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=Mn,a=ki,o=pi,c=fi,l=n.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ur(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Ju;Kn.DEFAULT_ANISOTROPY=1;var pd=class pd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,w=(p+1)/2,x=(u+h)/4,R=(d+_)/4,S=(g+m)/4;return b>v&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=x/i,r=R/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=x/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=R/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pd.prototype.isVector4=!0;var pn=pd,kl=class extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Kn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xo=class extends Kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cc=class cc{constructor(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-o*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n_,e,i_)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Es.crossVectors(i,yi),Es.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Es.crossVectors(i,yi)),Es.normalize(),nl.crossVectors(yi,Es),s[0]=Es.x,s[4]=nl.x,s[8]=yi.x,s[1]=Es.y,s[5]=nl.y,s[9]=yi.y,s[2]=Es.z,s[6]=nl.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],b=i[7],v=i[11],w=i[15],x=s[0],R=s[4],S=s[8],E=s[12],U=s[1],F=s[5],H=s[9],Z=s[13],N=s[2],X=s[6],re=s[10],D=s[14],oe=s[3],K=s[7],te=s[11],ie=s[15];return r[0]=a*x+o*U+c*N+l*oe,r[4]=a*R+o*F+c*X+l*K,r[8]=a*S+o*H+c*re+l*te,r[12]=a*E+o*Z+c*D+l*ie,r[1]=u*x+d*U+h*N+f*oe,r[5]=u*R+d*F+h*X+f*K,r[9]=u*S+d*H+h*re+f*te,r[13]=u*E+d*Z+h*D+f*ie,r[2]=g*x+_*U+m*N+p*oe,r[6]=g*R+_*F+m*X+p*K,r[10]=g*S+_*H+m*re+p*te,r[14]=g*E+_*Z+m*D+p*ie,r[3]=M*x+b*U+v*N+w*oe,r[7]=M*R+b*F+v*X+w*K,r[11]=M*S+b*H+v*re+w*te,r[15]=M*E+b*Z+v*D+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=c*f-l*h,b=o*f-l*d,v=o*h-c*d,w=a*f-l*u,x=a*h-c*u,R=a*d-o*u;return t*(_*M-m*b+p*v)-i*(g*M-m*w+p*x)+s*(g*b-_*w+p*R)-r*(g*v-_*x+m*R)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-i*a,b=t*c-s*a,v=t*l-r*a,w=i*c-s*o,x=i*l-r*o,R=s*l-r*c,S=u*_-d*g,E=u*m-h*g,U=u*p-f*g,F=d*m-h*_,H=d*p-f*_,Z=h*p-f*m,N=M*Z-b*H+v*F+w*U-x*E+R*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(o*Z-c*H+l*F)*X,e[1]=(s*H-i*Z-r*F)*X,e[2]=(_*R-m*x+p*w)*X,e[3]=(h*x-d*R-f*w)*X,e[4]=(c*U-a*Z-l*E)*X,e[5]=(t*Z-s*U+r*E)*X,e[6]=(m*v-g*R-p*b)*X,e[7]=(u*R-h*v+f*b)*X,e[8]=(a*H-o*U+l*S)*X,e[9]=(i*U-t*H-r*S)*X,e[10]=(g*x-_*v+p*M)*X,e[11]=(d*v-u*x-f*M)*X,e[12]=(o*E-a*F-c*S)*X,e[13]=(t*F-i*E+s*S)*X,e[14]=(_*b-g*w-m*M)*X,e[15]=(u*w-d*b+h*M)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,M=c*l,b=c*u,v=c*d,w=i.x,x=i.y,R=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(f-v)*x,s[5]=(1-(h+p))*x,s[6]=(m+M)*x,s[7]=0,s[8]=(g+b)*R,s[9]=(m-M)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),c=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let l=1/a,u=1/o,d=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=d,Xi.elements[9]*=d,Xi.elements[10]*=d,t.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=$i,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===$i)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Gr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=$i,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===$i)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Gr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};cc.prototype.isMatrix4=!0;var Ut=cc,wr=new C,Xi=new Ut,n_=new C(0,0,0),i_=new C(1,1,1),Es=new C,nl=new C,yi=new C,Zf=new Ut,Jf=new bi,os=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s_=0,Kf=new C,Tr=new bi,ms=new Ut,il=new C,Io=new C,r_=new C,o_=new bi,jf=new C(1,0,0),Qf=new C(0,1,0),ep=new C(0,0,1),tp={type:"added"},a_={type:"removed"},Ar={type:"childadded",child:null},ou={type:"childremoved",child:null},_n=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new os,i=new bi,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Et}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Qf,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Qf,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?il.copy(e):il.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Io,il,this.up):ms.lookAt(il,Io,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ms),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a_),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,r_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,o_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new C(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},l_={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},sl={h:0,s:0,l:0};function au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ot.workingColorSpace){if(e=rd(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=au(a,r,e+1/3),this.g=au(a,r,e),this.b=au(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let i=o0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Ot.workingToColorSpace(Jn.copy(this),e),Math.round(Ct(Jn.r*255,0,255))*65536+Math.round(Ct(Jn.g*255,0,255))*256+Math.round(Ct(Jn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Yt){Ot.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(sl);let i=ko(Rs.h,sl.h,t),s=ko(Rs.s,sl.s,t),r=ko(Rs.l,sl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Ge;Ge.NAMES=o0;var nr=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qi=new C,gs=new C,lu=new C,_s=new C,Er=new C,Rr=new C,np=new C,cu=new C,hu=new C,uu=new C,du=new pn,fu=new pn,pu=new pn,Ls=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qi.subVectors(e,t),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qi.subVectors(s,t),gs.subVectors(i,t),lu.subVectors(e,t);let a=qi.dot(qi),o=qi.dot(gs),c=qi.dot(lu),l=gs.dot(gs),u=gs.dot(lu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(a,_s.y),c.addScaledVector(o,_s.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return du.setScalar(0),fu.setScalar(0),pu.setScalar(0),du.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,i),pu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(du,r.x),a.addScaledVector(fu,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(e,t,i,s){return qi.subVectors(i,t),gs.subVectors(e,t),qi.cross(gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),qi.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Er.subVectors(s,i),Rr.subVectors(r,i),cu.subVectors(e,i);let c=Er.dot(cu),l=Rr.dot(cu);if(c<=0&&l<=0)return t.copy(i);hu.subVectors(e,s);let u=Er.dot(hu),d=Rr.dot(hu);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Er,a);uu.subVectors(e,r);let f=Er.dot(uu),g=Rr.dot(uu);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Rr,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return np.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(np,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(Er,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),ol.subVectors(this.max,Lo),Pr.subVectors(e.a,Lo),Cr.subVectors(e.b,Lo),Ir.subVectors(e.c,Lo),Ps.subVectors(Cr,Pr),Cs.subVectors(Ir,Cr),Js.subVectors(Pr,Ir);let t=[0,-Ps.z,Ps.y,0,-Cs.z,Cs.y,0,-Js.z,Js.y,Ps.z,0,-Ps.x,Cs.z,0,-Cs.x,Js.z,0,-Js.x,-Ps.y,Ps.x,0,-Cs.y,Cs.x,0,-Js.y,Js.x,0];return!mu(t,Pr,Cr,Ir,ol)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,Pr,Cr,Ir,ol))?!1:(al.crossVectors(Ps,Cs),t=[al.x,al.y,al.z],mu(t,Pr,Cr,Ir,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new C,new C,new C,new C,new C,new C,new C,new C],Yi=new C,rl=new Ui,Pr=new C,Cr=new C,Ir=new C,Ps=new C,Cs=new C,Js=new C,Lo=new C,ol=new C,al=new C,Ks=new C;function mu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ks.fromArray(n,r);let o=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),c=e.dot(Ks),l=t.dot(Ks),u=i.dot(Ks);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var En=new C,ll=new xe,c_=0,Mi=class extends rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=t0,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Or(t,this.array)),t}setX(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Or(t,this.array)),t}setY(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Or(t,this.array)),t}setW(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),i=ti(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),i=ti(i,this.array),s=ti(s,this.array),r=ti(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var qo=class extends Mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yo=class extends Mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},h_=new Ui,Do=new C,gu=new C,Ms=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):h_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(gu)),this.expandByPoint(Do.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u_=0,Ni=new Ut,_u=new _n,Lr=new C,Si=new Ui,No=new Ui,Vn=new C,en=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ug(e)?Yo:qo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];No.setFromBufferAttribute(o),this.morphTargetsRelative?(Vn.addVectors(Si.min,No.min),Si.expandByPoint(Vn),Vn.addVectors(Si.max,No.max),Si.expandByPoint(Vn)):(Si.expandByPoint(No.min),Si.expandByPoint(No.max))}Si.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Vn.fromBufferAttribute(o,l),c&&(Lr.fromBufferAttribute(e,l),Vn.add(Lr)),s=Math.max(s,i.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let S=0;S<i.count;S++)o[S]=new C,c[S]=new C;let l=new C,u=new C,d=new C,h=new xe,f=new xe,g=new xe,_=new C,m=new C;function p(S,E,U){l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,U),h.fromBufferAttribute(r,S),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,U),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(F),o[S].add(_),o[E].add(_),o[U].add(_),c[S].add(m),c[E].add(m),c[U].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,E=M.length;S<E;++S){let U=M[S],F=U.start,H=U.count;for(let Z=F,N=F+H;Z<N;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let b=new C,v=new C,w=new C,x=new C;function R(S){w.fromBufferAttribute(s,S),x.copy(w);let E=o[S];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(x,E);let F=v.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,F)}for(let S=0,E=M.length;S<E;++S){let U=M[S],F=U.start,H=U.count;for(let Z=F,N=F+H;Z<N;Z+=3)R(e.getX(Z+0)),R(e.getX(Z+1)),R(e.getX(Z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Mi(h,u,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vu=new C,d_=new C,f_=new Et,ci=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vu.subVectors(i,t).cross(d_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||f_.getNormalMatrix(e),s=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p_=0,as=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=so,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cr,this.blendDst=pa,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ys=new C,yu=new C,cl=new C,hl=new C,Yr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yu.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(yu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),c=-hl.dot(cl),l=hl.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yu).addScaledVector(cl,h),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,b=i.z-a.z,v=Math.abs(c),w=Math.abs(l),x=Math.abs(u),R,S,E,U,F,H,Z,N,X,re,D,oe;if(v>=w&&v>=x?(E=c,H=d,X=g,oe=p,c>=0?(R=l,S=u,U=h,F=f,Z=_,N=m,re=M,D=b):(R=u,S=l,U=f,F=h,Z=m,N=_,re=b,D=M)):w>=x?(E=l,H=h,X=_,oe=M,l>=0?(R=u,S=c,U=f,F=d,Z=m,N=g,re=b,D=p):(R=c,S=u,U=d,F=f,Z=g,N=m,re=p,D=b)):(E=u,H=f,X=m,oe=b,u>=0?(R=c,S=l,U=d,F=h,Z=g,N=_,re=p,D=M):(R=l,S=c,U=h,F=d,Z=_,N=g,re=M,D=p)),E===0)return null;let K=R/E,te=S/E,ie=1/E,De=U-K*H,Oe=F-te*H,ht=Z-K*X,Qe=N-te*X,lt=re-K*oe,ce=D-te*oe,me=lt*Qe-ce*ht,Pe=De*ce-Oe*lt,Ve=ht*Oe-Qe*De;if(s){if(me<0||Pe<0||Ve<0)return null}else if((me<0||Pe<0||Ve<0)&&(me>0||Pe>0||Ve>0))return null;let Fe=me+Pe+Ve;if(Fe===0)return null;let Ke=ie*(me*H+Pe*X+Ve*oe);return(Fe>0?Ke<0:Ke>0)?null:this.at(Ke/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ip=new Ut,js=new Yr,ul=new Ms,sp=new C,dl=new C,fl=new C,pl=new C,Su=new C,ml=new C,rp=new C,gl=new C,G=class extends _n{constructor(e=new en,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ml.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Su.fromBufferAttribute(d,e),a?ml.addScaledVector(Su,u):ml.addScaledVector(Su.sub(t),u))}t.add(ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(ul.containsPoint(js.origin)===!1&&(js.intersectSphere(ul,sp)===null||js.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),js.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let x=o.getX(v),R=o.getX(v+1),S=o.getX(v+2);s=_l(this,p,e,i,l,u,d,x,R,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=_l(this,a,e,i,l,u,d,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let x=v,R=v+1,S=v+2;s=_l(this,p,e,i,l,u,d,x,R,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,b=m+1,v=m+2;s=_l(this,a,e,i,l,u,d,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function m_(n,e,t,i,s,r,a,o){let c;if(e.side===Nn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ui,o),c===null)return null;gl.copy(o),gl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(gl);return l<t.near||l>t.far?null:{distance:l,point:gl.clone(),object:n}}function _l(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,dl),n.getVertexPosition(c,fl),n.getVertexPosition(l,pl);let u=m_(n,e,t,i,dl,fl,pl,rp);if(u){let d=new C;Ls.getBarycoord(rp,dl,fl,pl,d),s&&(u.uv=Ls.getInterpolatedAttribute(s,o,c,l,d,new xe)),r&&(u.uv1=Ls.getInterpolatedAttribute(r,o,c,l,d,new xe)),a&&(u.normal=Ls.getInterpolatedAttribute(a,o,c,l,d,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new C,materialIndex:0};Ls.getNormal(dl,fl,pl,h.normal),u.face=h,u.barycoord=d}return u}var ir=class extends Kn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Wn,u=Wn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $o=class extends Mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Ut,op=new Ut,vl=[],ap=new Ui,g_=new Ut,Uo=new G,Fo=new Ms,Zo=class extends G{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,g_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),ap.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Fo.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),op.multiplyMatrices(i,Dr),Uo.matrixWorld=op,Uo.raycast(e,vl);for(let a=0,o=vl.length;a<o;a++){let c=vl[a];c.instanceId=r,c.object=this,t.push(c)}vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,_c,zi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qs=new Ms,__=new xe(.5,.5),yl=new C,Ds=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,p-g,w-M).normalize(),s[1].setComponents(l+a,f+u,p+g,w+M).normalize(),s[2].setComponents(l+o,f+d,p+_,w+b).normalize(),s[3].setComponents(l-o,f-d,p-_,w-b).normalize(),i)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,f-h,p-m,w-v).normalize();else if(s[4].setComponents(l-c,f-h,p-m,w-v).normalize(),t===$i)s[5].setComponents(l+c,f+h,p+m,w+v).normalize();else if(t===Gr)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=__.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(yl.x=s.normal.x>0?e.max.x:e.min.x,yl.y=s.normal.y>0?e.max.y:e.min.y,yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new Ut,Cu=new Yr,Sl=new Ms,Ml=new C,$r=class extends _n{constructor(e=new en,t=new Gl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;lp.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(lp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=l.getX(g);Ml.fromBufferAttribute(d,m),cp(Ml,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Ml.fromBufferAttribute(d,g),cp(Ml,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cp(n,e,t,i,s,r,a){let o=Cu.distanceSqToPoint(n);if(o<t){let c=new C;Cu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jo=class extends Kn{constructor(e=[],t=zs,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rn=class extends Kn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class extends Kn{constructor(e,t,i=ji,s,r,a,o=Wn,c=Wn,l,u=ss,d=1){if(u!==ss&&u!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vl=class extends Ns{constructor(e,t=ji,i=zs,s,r,a=Wn,o=Wn,c,l=ss){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class n extends en{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function g(_,m,p,M,b,v,w,x,R,S,E){let U=v/R,F=w/S,H=v/2,Z=w/2,N=x/2,X=R+1,re=S+1,D=0,oe=0,K=new C;for(let te=0;te<re;te++){let ie=te*F-Z;for(let De=0;De<X;De++){let Oe=De*U-H;K[_]=Oe*M,K[m]=ie*b,K[p]=N,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=x>0?1:-1,u.push(K.x,K.y,K.z),d.push(De/R),d.push(1-te/S),D+=1}}for(let te=0;te<S;te++)for(let ie=0;ie<R;ie++){let De=h+ie+X*te,Oe=h+ie+X*(te+1),ht=h+(ie+1)+X*(te+1),Qe=h+(ie+1)+X*te;c.push(De,Oe,Qe),c.push(Oe,ht,Qe),oe+=6}o.addGroup(f,oe,E),f+=oe,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sr=class n extends en{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class n extends en{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=i/2,p=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function M(){let v=new C,w=new C,x=0,R=(t-e)/i;for(let S=0;S<=r;S++){let E=[],U=S/r,F=U*(t-e)+e;for(let H=0;H<=s;H++){let Z=H/s,N=Z*c+o,X=Math.sin(N),re=Math.cos(N);w.x=F*X,w.y=-U*i+m,w.z=F*re,d.push(w.x,w.y,w.z),v.set(X,R,re).normalize(),h.push(v.x,v.y,v.z),f.push(Z,1-U),E.push(g++)}_.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let U=_[E][S],F=_[E+1][S],H=_[E+1][S+1],Z=_[E][S+1];(e>0||E!==0)&&(u.push(U,F,Z),x+=3),(t>0||E!==r-1)&&(u.push(F,H,Z),x+=3)}l.addGroup(p,x,0),p+=x}function b(v){let w=g,x=new xe,R=new C,S=0,E=v===!0?e:t,U=v===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*U,0),h.push(0,U,0),f.push(.5,.5),g++;let F=g;for(let H=0;H<=s;H++){let N=H/s*c+o,X=Math.cos(N),re=Math.sin(N);R.x=E*re,R.y=m*U,R.z=E*X,d.push(R.x,R.y,R.z),h.push(0,U,0),x.x=X*.5+.5,x.y=re*.5*U+.5,f.push(x.x,x.y),g++}for(let H=0;H<s;H++){let Z=w+H,N=F+H;v===!0?u.push(N,N+1,Z):u.push(N+1,N,Z),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class n extends pt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new xe:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,c=new Ut;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends Zr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function od(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var hp=new C,up=new C,Mu=new od,bu=new od,xu=new od,Xn=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(up.subVectors(s[0],s[1]).add(s[0]),l=up);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=hp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Mu.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,_,m),bu.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,_,m),xu.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),bu.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),xu.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(Mu.calc(c),bu.calc(c),xu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function v_(n,e){let t=1-n;return t*t*e}function y_(n,e){return 2*(1-n)*n*e}function S_(n,e){return n*n*e}function zo(n,e,t,i){return v_(n,e)+y_(n,t)+S_(n,i)}function M_(n,e){let t=1-n;return t*t*t*e}function b_(n,e){let t=1-n;return 3*t*t*n*e}function x_(n,e){return 3*(1-n)*n*n*e}function w_(n,e){return n*n*n*e}function Go(n,e,t,i,s){return M_(n,e)+b_(n,t)+x_(n,i)+w_(n,s)}var Qo=class extends xi{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Go(e,s.x,r.x,a.x,o.x),Go(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends xi{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Go(e,s.x,r.x,a.x,o.x),Go(e,s.y,r.y,a.y,o.y),Go(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends xi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends xi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends xi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zo(e,s.x,r.x,a.x),zo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends xi{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zo(e,s.x,r.x,a.x),zo(e,s.y,r.y,a.y),zo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(dp(o,c.x,l.x,u.x,d.x),dp(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Xn,CubicBezierCurve:Qo,CubicBezierCurve3:Wl,EllipseCurve:Zr,LineCurve:ea,LineCurve3:Xl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),Yl=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ql[s.type]().fromJSON(s))}return this}},rr=class extends Yl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ea(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ta(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Qo(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ia(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Zr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class extends rr{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new rr().fromJSON(s))}return this}};function T_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=a0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=C_(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,d=c;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return sa(r,a,t,o,c,l,0),a}function a0(n,e,t,i,s){let r;if(s===G_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=fp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=fp(a/i|0,n[a],n[a+1],r);return r&&Jr(r,r.next)&&(oa(r),r=r.next),r}function or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jr(t,t.next)||gn(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&U_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?E_(n,i,s,r):A_(n)){e.push(c.i,n.i,l.i),oa(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=R_(or(n),e),sa(n,e,t,i,s,r,2)):a===2&&P_(n,e,t,i,s,r):sa(or(n),e,t,i,s,r,1);break}}}function A_(n){let e=n.prev,t=n,i=n.next;if(gn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Bo(s,o,r,c,a,l,g.x,g.y)&&gn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function E_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(gn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),_=Math.max(o,c,l),m=Math.max(u,d,h),p=Iu(f,g,e,t,i),M=Iu(_,m,e,t,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Bo(o,u,c,d,l,h,b.x,b.y)&&gn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Bo(o,u,c,d,l,h,v.x,v.y)&&gn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Bo(o,u,c,d,l,h,b.x,b.y)&&gn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Bo(o,u,c,d,l,h,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function R_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Jr(i,s)&&c0(i,t,t.next,s)&&ra(i,s)&&ra(s,i)&&(e.push(i.i,t.i,s.i),oa(t),oa(t.next),t=n=s),t=t.next}while(t!==n);return or(t)}function P_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O_(a,o)){let c=h0(a,o);a=or(a,a.next),c=or(c,c.next),sa(a,e,t,i,s,r,0),sa(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function C_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=a0(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(B_(l))}s.sort(I_);for(let r=0;r<s.length;r++)t=L_(s[r],t);return t}function I_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function L_(n,e){let t=D_(n,e);if(!t)return e;let i=h0(t,n);return or(i,i.next),or(t,t.next)}function D_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Jr(n,t))return t;do{if(Jr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&l0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);ra(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&N_(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function N_(n,e){return gn(n.prev,n,e.prev)<0&&gn(e.next,n,n.next)<0}function U_(n,e,t,i){let s=n;do s.z===0&&(s.z=Iu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,F_(s)}function F_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Iu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function B_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function l0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&l0(n,e,t,i,s,r,a,o)}function O_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!k_(n,e)&&(ra(n,e)&&ra(e,n)&&z_(n,e)&&(gn(n.prev,n,e.prev)||gn(n,e.prev,e))||Jr(n,e)&&gn(n.prev,n,n.next)>0&&gn(e.prev,e,e.next)>0)}function gn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jr(n,e){return n.x===e.x&&n.y===e.y}function c0(n,e,t,i){let s=xl(gn(n,e,t)),r=xl(gn(n,e,i)),a=xl(gn(t,i,n)),o=xl(gn(t,i,e));return!!(s!==r&&a!==o||s===0&&bl(n,t,e)||r===0&&bl(n,i,e)||a===0&&bl(t,n,i)||o===0&&bl(t,e,i))}function bl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xl(n){return n>0?1:n<0?-1:0}function k_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&c0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ra(n,e){return gn(n.prev,n,n.next)<0?gn(n,e,n.next)>=0&&gn(n,n.prev,e)>=0:gn(n,e,n.prev)<0||gn(n,n.next,e)<0}function z_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function h0(n,e){let t=Lu(n.i,n.x,n.y),i=Lu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function fp(n,e,t,i){let s=Lu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Du=class{static triangulate(e,t,i=2){return T_(e,t,i)}},is=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];pp(e),mp(i,e);let a=e.length;t.forEach(pp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,mp(i,t[c]);let o=Du.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function pp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ii=class n extends en{constructor(e=new Fi([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:V_,b,v=!1,w,x,R,S;if(p){b=p.getSpacedPoints(u),v=!0,h=!1;let de=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,de),x=new C,R=new C,S=new C}h||(m=0,f=0,g=0,_=0);let E=o.extractPoints(l),U=E.shape,F=E.holes;if(!is.isClockWise(U)){U=U.reverse();for(let de=0,Te=F.length;de<Te;de++){let ye=F[de];is.isClockWise(ye)&&(F[de]=ye.reverse())}}function Z(de){let ye=10000000000000001e-36,Y=de[0];for(let Ee=1;Ee<=de.length;Ee++){let Le=Ee%de.length,Ye=de[Le],ke=Ye.x-Y.x,tt=Ye.y-Y.y,k=ke*ke+tt*tt,st=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Y.x),Math.abs(Y.y)),He=ye*st*st;if(k<=He){de.splice(Le,1),Ee--;continue}Y=Ye}}Z(U),F.forEach(Z);let N=F.length,X=U;for(let de=0;de<N;de++){let Te=F[de];U=U.concat(Te)}function re(de,Te,ye){return Te||_t("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Te,ye)}let D=U.length;function oe(de,Te,ye){let Y,Ee,Le,Ye=de.x-Te.x,ke=de.y-Te.y,tt=ye.x-de.x,k=ye.y-de.y,st=Ye*Ye+ke*ke,He=Ye*k-ke*tt;if(Math.abs(He)>Number.EPSILON){let P=Math.sqrt(st),y=Math.sqrt(tt*tt+k*k),q=Te.x-ke/P,$=Te.y+Ye/P,he=ye.x-k/y,we=ye.y+tt/y,Re=((he-q)*k-(we-$)*tt)/(Ye*k-ke*tt);Y=q+Ye*Re-de.x,Ee=$+ke*Re-de.y;let Q=Y*Y+Ee*Ee;if(Q<=2)return new xe(Y,Ee);Le=Math.sqrt(Q/2)}else{let P=!1;Ye>Number.EPSILON?tt>Number.EPSILON&&(P=!0):Ye<-Number.EPSILON?tt<-Number.EPSILON&&(P=!0):Math.sign(ke)===Math.sign(k)&&(P=!0),P?(Y=-ke,Ee=Ye,Le=Math.sqrt(st)):(Y=Ye,Ee=ke,Le=Math.sqrt(st/2))}return new xe(Y/Le,Ee/Le)}let K=[];for(let de=0,Te=X.length,ye=Te-1,Y=de+1;de<Te;de++,ye++,Y++)ye===Te&&(ye=0),Y===Te&&(Y=0),K[de]=oe(X[de],X[ye],X[Y]);let te=[],ie,De=K.concat();for(let de=0,Te=N;de<Te;de++){let ye=F[de];ie=[];for(let Y=0,Ee=ye.length,Le=Ee-1,Ye=Y+1;Y<Ee;Y++,Le++,Ye++)Le===Ee&&(Le=0),Ye===Ee&&(Ye=0),ie[Y]=oe(ye[Y],ye[Le],ye[Ye]);te.push(ie),De=De.concat(ie)}let Oe;if(m===0)Oe=is.triangulateShape(X,F);else{let de=[],Te=[];for(let ye=0;ye<m;ye++){let Y=ye/m,Ee=f*Math.cos(Y*Math.PI/2),Le=g*Math.sin(Y*Math.PI/2)+_;for(let Ye=0,ke=X.length;Ye<ke;Ye++){let tt=re(X[Ye],K[Ye],Le);Pe(tt.x,tt.y,-Ee),Y===0&&de.push(tt)}for(let Ye=0,ke=N;Ye<ke;Ye++){let tt=F[Ye];ie=te[Ye];let k=[];for(let st=0,He=tt.length;st<He;st++){let P=re(tt[st],ie[st],Le);Pe(P.x,P.y,-Ee),Y===0&&k.push(P)}Y===0&&Te.push(k)}}Oe=is.triangulateShape(de,Te)}let ht=Oe.length,Qe=g+_;for(let de=0;de<D;de++){let Te=h?re(U[de],De[de],Qe):U[de];v?(R.copy(w.normals[0]).multiplyScalar(Te.x),x.copy(w.binormals[0]).multiplyScalar(Te.y),S.copy(b[0]).add(R).add(x),Pe(S.x,S.y,S.z)):Pe(Te.x,Te.y,0)}for(let de=1;de<=u;de++)for(let Te=0;Te<D;Te++){let ye=h?re(U[Te],De[Te],Qe):U[Te];v?(R.copy(w.normals[de]).multiplyScalar(ye.x),x.copy(w.binormals[de]).multiplyScalar(ye.y),S.copy(b[de]).add(R).add(x),Pe(S.x,S.y,S.z)):Pe(ye.x,ye.y,d/u*de)}for(let de=m-1;de>=0;de--){let Te=de/m,ye=f*Math.cos(Te*Math.PI/2),Y=g*Math.sin(Te*Math.PI/2)+_;for(let Ee=0,Le=X.length;Ee<Le;Ee++){let Ye=re(X[Ee],K[Ee],Y);Pe(Ye.x,Ye.y,d+ye)}for(let Ee=0,Le=F.length;Ee<Le;Ee++){let Ye=F[Ee];ie=te[Ee];for(let ke=0,tt=Ye.length;ke<tt;ke++){let k=re(Ye[ke],ie[ke],Y);v?Pe(k.x,k.y+b[u-1].y,b[u-1].x+ye):Pe(k.x,k.y,d+ye)}}}lt(),ce();function lt(){let de=s.length/3;if(h){let Te=0,ye=D*Te;for(let Y=0;Y<ht;Y++){let Ee=Oe[Y];Ve(Ee[2]+ye,Ee[1]+ye,Ee[0]+ye)}Te=u+m*2,ye=D*Te;for(let Y=0;Y<ht;Y++){let Ee=Oe[Y];Ve(Ee[0]+ye,Ee[1]+ye,Ee[2]+ye)}}else{for(let Te=0;Te<ht;Te++){let ye=Oe[Te];Ve(ye[2],ye[1],ye[0])}for(let Te=0;Te<ht;Te++){let ye=Oe[Te];Ve(ye[0]+D*u,ye[1]+D*u,ye[2]+D*u)}}i.addGroup(de,s.length/3-de,0)}function ce(){let de=s.length/3,Te=0;me(X,Te),Te+=X.length;for(let ye=0,Y=F.length;ye<Y;ye++){let Ee=F[ye];me(Ee,Te),Te+=Ee.length}i.addGroup(de,s.length/3-de,1)}function me(de,Te){let ye=de.length;for(;--ye>=0;){let Y=ye,Ee=ye-1;Ee<0&&(Ee=de.length-1);for(let Le=0,Ye=u+m*2;Le<Ye;Le++){let ke=D*Le,tt=D*(Le+1),k=Te+Y+ke,st=Te+Ee+ke,He=Te+Ee+tt,P=Te+Y+tt;Fe(k,st,He,P)}}}function Pe(de,Te,ye){c.push(de),c.push(Te),c.push(ye)}function Ve(de,Te,ye){Ke(de),Ke(Te),Ke(ye);let Y=s.length/3,Ee=M.generateTopUV(i,s,Y-3,Y-2,Y-1);at(Ee[0]),at(Ee[1]),at(Ee[2])}function Fe(de,Te,ye,Y){Ke(de),Ke(Te),Ke(Y),Ke(Te),Ke(ye),Ke(Y);let Ee=s.length/3,Le=M.generateSideWallUV(i,s,Ee-6,Ee-3,Ee-2,Ee-1);at(Le[0]),at(Le[1]),at(Le[3]),at(Le[1]),at(Le[2]),at(Le[3])}function Ke(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function at(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return H_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ql[s.type]().fromJSON(s)),new n(i,e.options)}},V_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,c),new xe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new xe(a,1-c),new xe(l,1-d),new xe(h,1-g),new xe(_,1-p)]:[new xe(o,1-c),new xe(u,1-d),new xe(f,1-g),new xe(m,1-p)]}};function H_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class n extends en{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,d=new C,h=new xe,f=new C,g=new C,_=new C,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let b=i+M*u*s,v=Math.sin(b),w=Math.cos(b);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*v,d.y=e[x].y,d.z=e[x].x*w,a.push(d.x,d.y,d.z),h.x=M/t,h.y=x/(e.length-1),o.push(h.x,h.y);let R=c[3*x+0]*v,S=c[3*x+1],E=c[3*x+0]*w;l.push(R,S,E)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let v=b+M*e.length,w=v,x=v+e.length,R=v+e.length+1,S=v+1;r.push(w,x,S),r.push(R,S,x)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class n extends en{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let b=0;b<l;b++){let v=b*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let b=M+l*p,v=M+l*(p+1),w=M+1+l*(p+1),x=M+1+l*p;f.push(b,v,x),f.push(v,w,x)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var aa=class n extends en{constructor(e=new Fi([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function l(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;is.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];is.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=is.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){let M=_[m],b=M[0]+d,v=M[1]+d,w=M[2]+d;i.push(b,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return W_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function W_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wi=class n extends en{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new C,h=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],b=p/i,v=a+b*o,w=e*Math.cos(v),x=Math.sqrt(e*e-w*w),R=0;p===0&&a===0?R=.5/t:p===i&&c===Math.PI&&(R=-.5/t);for(let S=0;S<=t;S++){let E=S/t,U=s+E*r;d.x=-x*Math.cos(U),d.y=w,d.z=x*Math.sin(U),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(E+R,1-b),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let b=u[p][M+1],v=u[p][M],w=u[p+1][M],x=u[p+1][M+1];(p!==0||a>0)&&f.push(b,v,x),(p!==i-1||c<Math.PI)&&f.push(v,w,x)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kr=class n extends en{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new C,f=new C,g=new C;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,v=(s+1)*_+m;c.push(p,M,v),c.push(M,b,v)}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ji=class n extends en{constructor(e=new na(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new xe,u=new C,d=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),p()}function m(b){u=e.getPointAt(b/t,u);let v=a.normals[b],w=a.binormals[b];for(let x=0;x<=s;x++){let R=x/s*Math.PI*2,S=Math.sin(R),E=-Math.cos(R);c.x=E*v.x+S*w.x,c.y=E*v.y+S*w.y,c.z=E*v.z+S*w.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let w=(s+1)*(b-1)+(v-1),x=(s+1)*b+(v-1),R=(s+1)*b+v,S=(s+1)*(b-1)+v;g.push(w,x,S),g.push(x,R,S)}}function M(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)l.x=b/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(gp(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=dr(n[t]);for(let s in i)e[s]=i[s]}return e}function gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ad(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var u0={clone:dr,merge:jn},q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=X_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$l=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Ze{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var la=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zl=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ru:r=e,o=2*t-i;break;case Pu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ru:a=e,c=2*i-t;break;case Pu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+M*a[l+w]+b*a[c+w]+v*a[d+w];return r}},jl=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Ql=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ec=class extends Us{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*h+g*2,M=d[p],b=d[p+1],v=e*h+g*2,w=u[v],x=u[v+1],R=Z_(i,t,M,w,s);r[g]=d0(R,_,b,x,m)}return r}};function d0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function $_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Z_(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=d0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=$_(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wu(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Bl:t=this.InterpolantFactoryMethodLinear;break;case Al:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wu(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){_t("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){_t("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Fg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){_t("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Al,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _p(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Bl;var Fs=class extends Ti{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Vo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};tc.prototype.ValueTypeName="color";var nc=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)bi.slerpFlat(r,0,a,l-o,a,l,c);return r}},ca=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Ti{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Vo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="vector";var Rl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(vp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!vp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f0=new rc,jr=class{constructor(e){this.manager=e!==void 0?e:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=new WeakMap,oc=class extends jr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ur.get(a);d===void 0&&(d=[],Ur.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Vr("img");function c(){u(),t&&t(this);let d=Ur.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Rl.remove(`image:${e}`);let h=Ur.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Rl.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ha=class extends jr{constructor(e){super(e)}load(e,t,i,s){let r=new Kn,a=new oc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ar=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ua=class extends ar{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tu=new Ut,yp=new C,Sp=new C,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new C,Tl=new bi,ns=new C,da=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(wl,Tl,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new C,Mp=new xe,bp=new xe,Hn=class extends da{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,bp),t.subVectors(bp,Mp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nu=class extends Qr{constructor(){super(new Hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Os=class extends ar{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uu=class extends Qr{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Bi=class extends ar{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},eo=class extends da{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fu=class extends Qr{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fr=-90,Br=1,ac=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Fr,Br,e,t);s.layers=this.layers,this.add(s);let r=new Hn(Fr,Br,e,t);r.layers=this.layers,this.add(r);let a=new Hn(Fr,Br,e,t);a.layers=this.layers,this.add(a);let o=new Hn(Fr,Br,e,t);o.layers=this.layers,this.add(o);let c=new Hn(Fr,Br,e,t);c.layers=this.layers,this.add(c);let l=new Hn(Fr,Br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},lc=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ld="\\[\\]\\.:\\/",J_=new RegExp("["+ld+"]","g"),cd="[^"+ld+"]",K_="[^"+ld.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",cd),Q_=/(WCOD+)?/.source.replace("WCOD",K_),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),n1=new RegExp("^"+j_+Q_+e1+t1+"$"),i1=["material","materials","bones","map"],Bu=class{constructor(e,t,i){let s=i||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},hn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J_,"")}static parseTrackName(e){let t=n1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Bu;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);var xp=new Ut,fa=class{constructor(e,t,i=0,s=1/0){this.ray=new Yr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(e,t=!0,i=[]){return Ou(e,this,i,t),i.sort(wp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ou(e[s],this,i,t);return i.sort(wp),i}};function wp(n,e){return n.distance-e.distance}function Ou(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ou(r[a],e,t,!0)}}var no=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var md=class md{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};md.prototype.isMatrix2=!0;var ku=md;function hd(n,e,t,i){let s=s1(i);switch(t){case td:return n*e;case _c:return n*e/s.components*s.byteLength;case vc:return n*e/s.components*s.byteLength;case Vs:return n*e*2/s.components*s.byteLength;case yc:return n*e*2/s.components*s.byteLength;case nd:return n*e*3/s.components*s.byteLength;case pi:return n*e*4/s.components*s.byteLength;case Sc:return n*e*4/s.components*s.byteLength;case va:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:case wc:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case Tc:case Ac:case Rc:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ec:case ba:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xa:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s1(n){switch(n){case fi:case Ku:return{byteLength:1,components:1};case ao:case ju:case Qi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ji:case pc:case zi:return{byteLength:4,components:1};case Qu:case ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function U0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function o1(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,I1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",O1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q1=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,py=`#if DEPTH_PACKING == 3200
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
}`,my=`#define DISTANCE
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
}`,gy=`#define DISTANCE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Uy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,ky=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:a1,alphahash_pars_fragment:l1,alphamap_fragment:c1,alphamap_pars_fragment:h1,alphatest_fragment:u1,alphatest_pars_fragment:d1,aomap_fragment:f1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:_1,beginnormal_vertex:v1,bsdfs:y1,iridescence_fragment:S1,bumpmap_pars_fragment:M1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:w1,clipping_planes_vertex:T1,color_fragment:A1,color_pars_fragment:E1,color_pars_vertex:R1,color_vertex:P1,common:C1,cube_uv_reflection_fragment:I1,defaultnormal_vertex:L1,displacementmap_pars_vertex:D1,displacementmap_vertex:N1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:B1,colorspace_pars_fragment:O1,envmap_fragment:k1,envmap_common_pars_fragment:z1,envmap_pars_fragment:G1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:Q1,envmap_vertex:H1,fog_vertex:W1,fog_pars_vertex:X1,fog_fragment:q1,fog_pars_fragment:Y1,gradientmap_pars_fragment:$1,lightmap_pars_fragment:Z1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:K1,lights_pars_begin:j1,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:lv,lightprobes_pars_fragment:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:_v,metalnessmap_fragment:vv,metalnessmap_pars_fragment:yv,morphinstance_vertex:Sv,morphcolor_vertex:Mv,morphnormal_vertex:bv,morphtarget_pars_vertex:xv,morphtarget_vertex:wv,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Ev,normal_pars_vertex:Rv,normal_vertex:Pv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Nv,opaque_fragment:Uv,packing:Fv,premultiplied_alpha_fragment:Bv,project_vertex:Ov,dithering_fragment:kv,dithering_pars_fragment:zv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Wv,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:Yv,skinning_pars_vertex:$v,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:Kv,specularmap_pars_fragment:jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:ey,transmission_fragment:ty,transmission_pars_fragment:ny,uv_pars_fragment:iy,uv_pars_vertex:sy,uv_vertex:ry,worldpos_vertex:oy,background_vert:ay,background_frag:ly,backgroundCube_vert:cy,backgroundCube_frag:hy,cube_vert:uy,cube_frag:dy,depth_vert:fy,depth_frag:py,distance_vert:my,distance_frag:gy,equirect_vert:_y,equirect_frag:vy,linedashed_vert:yy,linedashed_frag:Sy,meshbasic_vert:My,meshbasic_frag:by,meshlambert_vert:xy,meshlambert_frag:wy,meshmatcap_vert:Ty,meshmatcap_frag:Ay,meshnormal_vert:Ey,meshnormal_frag:Ry,meshphong_vert:Py,meshphong_frag:Cy,meshphysical_vert:Iy,meshphysical_frag:Ly,meshtoon_vert:Dy,meshtoon_frag:Ny,points_vert:Uy,points_frag:Fy,shadow_vert:By,shadow_frag:Oy,sprite_vert:ky,sprite_frag:zy},qe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},cs={basic:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:jn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:jn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:jn([qe.points,qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:jn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:jn([qe.common,qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:jn([qe.sprite,qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:jn([qe.common,qe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:jn([qe.lights,qe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};cs.physical={uniforms:jn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Qc={r:0,b:0,g:0},Gy=new Ut,F0=new Et;F0.set(-1,0,0,0,1,0,0,0,1);function Vy(n,e,t,i,s,r){let a=new Ge(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=M.backgroundBlurriness>0;b=e.get(b,v)}return b}function g(M){let b=!1,v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,b){let v=f(b);v&&(v.isCubeTexture||v.mapping===ga)?(l===void 0&&(l=new G(new vn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:dr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,x,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(F0),l.material.toneMapped=Ot.getTransfer(v.colorSpace)!==Jt,(u!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new G(new Vt(2,2),new Dn({name:"BackgroundMaterial",uniforms:dr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(v.colorSpace)!==Jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,b){M.getRGB(Qc,ad(n)),t.buffers.color.setClear(Qc.r,Qc.g,Qc.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function Hy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,H,Z,N,X){let re=!1,D=d(F,N,Z,H);r!==D&&(r=D,l(r.object)),re=f(F,N,Z,X),re&&g(F,N,Z,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,v(F,H,Z,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,H,Z,N){let X=N.wireframe===!0,re=i[H.id];re===void 0&&(re={},i[H.id]=re);let D=F.isInstancedMesh===!0?F.id:0,oe=re[D];oe===void 0&&(oe={},re[D]=oe);let K=oe[Z.id];K===void 0&&(K={},oe[Z.id]=K);let te=K[X];return te===void 0&&(te=h(c()),K[X]=te),te}function h(F){let H=[],Z=[],N=[];for(let X=0;X<t;X++)H[X]=0,Z[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:N,object:F,attributes:{},index:null}}function f(F,H,Z,N){let X=r.attributes,re=H.attributes,D=0,oe=Z.getAttributes();for(let K in oe)if(oe[K].location>=0){let ie=X[K],De=re[K];if(De===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(De=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(De=F.instanceColor)),ie===void 0||ie.attribute!==De||De&&ie.data!==De.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(F,H,Z,N){let X={},re=H.attributes,D=0,oe=Z.getAttributes();for(let K in oe)if(oe[K].location>=0){let ie=re[K];ie===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor));let De={};De.attribute=ie,ie&&ie.data&&(De.data=ie.data),X[K]=De,D++}r.attributes=X,r.attributesNum=D,r.index=N}function _(){let F=r.newAttributes;for(let H=0,Z=F.length;H<Z;H++)F[H]=0}function m(F){p(F,0)}function p(F,H){let Z=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;Z[F]=1,N[F]===0&&(n.enableVertexAttribArray(F),N[F]=1),X[F]!==H&&(n.vertexAttribDivisor(F,H),X[F]=H)}function M(){let F=r.newAttributes,H=r.enabledAttributes;for(let Z=0,N=H.length;Z<N;Z++)H[Z]!==F[Z]&&(n.disableVertexAttribArray(Z),H[Z]=0)}function b(F,H,Z,N,X,re,D){D===!0?n.vertexAttribIPointer(F,H,Z,X,re):n.vertexAttribPointer(F,H,Z,N,X,re)}function v(F,H,Z,N){_();let X=N.attributes,re=Z.getAttributes(),D=H.defaultAttributeValues;for(let oe in re){let K=re[oe];if(K.location>=0){let te=X[oe];if(te===void 0&&(oe==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),oe==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let ie=te.normalized,De=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;let ht=Oe.buffer,Qe=Oe.type,lt=Oe.bytesPerElement,ce=Qe===n.INT||Qe===n.UNSIGNED_INT||te.gpuType===pc;if(te.isInterleavedBufferAttribute){let me=te.data,Pe=me.stride,Ve=te.offset;if(me.isInstancedInterleavedBuffer){for(let Fe=0;Fe<K.locationSize;Fe++)p(K.location+Fe,me.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)m(K.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Fe=0;Fe<K.locationSize;Fe++)b(K.location+Fe,De/K.locationSize,Qe,ie,Pe*lt,(Ve+De/K.locationSize*Fe)*lt,ce)}else{if(te.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)p(K.location+me,te.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let me=0;me<K.locationSize;me++)m(K.location+me);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let me=0;me<K.locationSize;me++)b(K.location+me,De/K.locationSize,Qe,ie,De*lt,De/K.locationSize*me*lt,ce)}}else if(D!==void 0){let ie=D[oe];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(K.location,ie);break;case 3:n.vertexAttrib3fv(K.location,ie);break;case 4:n.vertexAttrib4fv(K.location,ie);break;default:n.vertexAttrib1fv(K.location,ie)}}}}M()}function w(){E();for(let F in i){let H=i[F];for(let Z in H){let N=H[Z];for(let X in N){let re=N[X];for(let D in re)u(re[D].object),delete re[D];delete N[X]}}delete i[F]}}function x(F){if(i[F.id]===void 0)return;let H=i[F.id];for(let Z in H){let N=H[Z];for(let X in N){let re=N[X];for(let D in re)u(re[D].object),delete re[D];delete N[X]}}delete i[F.id]}function R(F){for(let H in i){let Z=i[H];for(let N in Z){let X=Z[N];if(X[F.id]===void 0)continue;let re=X[F.id];for(let D in re)u(re[D].object),delete re[D];delete X[F.id]}}}function S(F){for(let H in i){let Z=i[H],N=F.isInstancedMesh===!0?F.id:0,X=Z[N];if(X!==void 0){for(let re in X){let D=X[re];for(let oe in D)u(D[oe].object),delete D[oe];delete X[re]}delete Z[N],Object.keys(Z).length===0&&delete i[H]}}}function E(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:U,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:S,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Wy(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let S=R===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==fi&&R!==zi&&!S&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(mt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:x}}function qy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ci,o=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:i,b=M*4,v=p.clippingState||null;c.value=v,v=u(g,h,b,f);for(let w=0;w!==b;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ho=4,Yy=6,$y=20,Zy=256,Ta=new eo,p0=new Ge,gd=null,_d=0,vd=0,yd=!1,Jy=new C,fr=new C,fo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Jy}=r;gd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gd,_d,vd),this._renderer.xr.enabled=yd,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Qi,format:pi,colorSpace:Ho,depthBuffer:!1},s=m0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=m0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ky(r)),this._blurMaterial=Qy(r,e,t),this._ggxMaterial=jy(r,e,t)}return s}_compileMaterial(e){let t=new G(new en,e);this._renderer.compile(t,Ta)}_sceneToCubeUV(e,t,i,s,r){let c=new Hn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(p0),d.toneMapping=Ki,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new G(new vn,new Ln({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(p0),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;co(s,v*w,b>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(_,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===zs||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=g0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;co(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ta)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=l*1.25,f=d*h,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-ho?i-g+ho:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,co(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Ta),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,co(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Ta)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let u=this._sizeLods[s],d=3*u*(s>this._lodMax-ho?s-this._lodMax+ho:0),h=4*(this._cubeSize-u);co(t,d,h,3*u,2*u),a.setRenderTarget(t),a.render(c,Ta)}};function Ky(n){let e=[],t=[],i=n,s=n-ho+1+Yy;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,h=6,f=3,g=new Float32Array(f*h*d),_=new Float32Array(f*h*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,b=p>2?0:-1,v=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];g.set(v,f*h*p);for(let w=0;w<h;w++){let x=u[w*2]*2-1,R=u[w*2+1]*2-1;p===0?fr.set(1,R,x):p===1?fr.set(-x,1,-R):p===2?fr.set(-x,R,1):p===3?fr.set(-1,R,-x):p===4?fr.set(-x,-1,R):fr.set(x,R,-1),fr.toArray(_,(p*h+w)*f)}}let m=new en;m.setAttribute("position",new Mi(g,f)),m.setAttribute("outputDirection",new Mi(_,f)),t.push(new G(m,null)),i>ho&&i--}return{lodMeshes:t,sizeLods:e}}function m0(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function co(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function jy(n,e,t){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Qy(n,e,t){return new Dn({name:"SphericalGaussianBlur",defines:{SAMPLES:$y,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function g0(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function _0(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function ih(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var th=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Oi});r.uniforms.tEquirect.value=t;let a=new G(s,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=Mn),new ac(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function eS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===uc||f===dc)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new th(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===uc||f===dc,_=f===zs||f===hr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new fo(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new fo(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===uc?h.mapping=zs:f===dc&&(h.mapping=hr),h}function c(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function tS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("WebGLRenderer: "+i+" extension not supported."),s}}}function nS(n,e,t,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let b=0,v=M.length;b<v;b+=3){let w=M[b+0],x=M[b+1],R=M[b+2];h.push(w,x,x,R,R,w)}}else{let M=g.array;_=g.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let w=b+0,x=b+1,R=b+2;h.push(w,x,x,R,R,w)}}let m=new(g.count>=65535?Yo:qo)(h,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function iS(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rS(n,e,t){let i=new WeakMap,s=new pn;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let E=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let x=new Float32Array(v*w*4*d),R=new Xo(x,v,w,d);R.type=zi,R.needsUpdate=!0;let S=b*4;for(let U=0;U<d;U++){let F=m[U],H=p[U],Z=M[U],N=v*w*4*U;for(let X=0;X<F.count;X++){let re=X*S;f===!0&&(s.fromBufferAttribute(F,X),x[N+re+0]=s.x,x[N+re+1]=s.y,x[N+re+2]=s.z,x[N+re+3]=0),g===!0&&(s.fromBufferAttribute(H,X),x[N+re+4]=s.x,x[N+re+5]=s.y,x[N+re+6]=s.z,x[N+re+7]=0),_===!0&&(s.fromBufferAttribute(Z,X),x[N+re+8]=s.x,x[N+re+9]=s.y,x[N+re+10]=s.z,x[N+re+11]=Z.itemSize===4?s.w:1)}}h={count:d,texture:R,size:new xe(v,w)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function oS(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var aS={[Wu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[Yu]:"CUSTOM_TONE_MAPPING"};function lS(n,e,t,i,s,r){let a=new hi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new en;l.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ft([0,2,0,0,2,0],2));let u=new $l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(l,u),h=new eo(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,M=[],b=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),c!==null&&c.setSize(v,w);for(let x=0;x<M.length;x++){let R=M[x];R.setSize&&R.setSize(v,w)}},this.setEffects=function(v){M=v,b=M.length>0&&M[0].isRenderPass===!0;let w=a.width,x=a.height;M.length>0&&o===null&&(o=new hi(w,x,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),c=new hi(w,x,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<M.length;R++){let S=M[R];S.setSize&&S.setSize(w,x)}},this.begin=function(v,w){if(_||v.toneMapping===Ki&&M.length===0)return!1;if(p=w,w!==null){let x=w.width,R=w.height;(a.width!==x||a.height!==R)&&this.setSize(x,R)}return b===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Ki,!0},this.hasRenderPass=function(){return b},this.end=function(v,w){v.toneMapping=m,_=!0;let x=a,R=o;for(let S=0;S<M.length;S++){let E=M[S];E.enabled!==!1&&(E.render(v,R,x,w),E.needsSwap!==!1&&(x=R,R=R===o?c:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,u.defines={},Ot.getTransfer(f)===Jt&&(u.defines.SRGB_TRANSFER="");let S=aS[g];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(p),v.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var B0=new Kn,bd=new Ns(1,1),O0=new Xo,k0=new zl,z0=new Jo,v0=[],y0=[],S0=new Float32Array(16),M0=new Float32Array(9),b0=new Float32Array(4);function po(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sh(n,e){let t=y0[e];t===void 0&&(t=new Int32Array(e),y0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function uS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function dS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function fS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),Fn(t,i)}}function pS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;M0.set(i),n.uniformMatrix3fv(this.addr,!1,M0),Fn(t,i)}}function mS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;S0.set(i),n.uniformMatrix4fv(this.addr,!1,S0),Fn(t,i)}}function gS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function SS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function MS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function bS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function wS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bd.compareFunction=t.isReversedDepthBuffer()?jc:Kc,r=bd):r=B0,t.setTexture2D(e||r,s)}function TS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||k0,s)}function AS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||z0,s)}function ES(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||O0,s)}function RS(n){switch(n){case 5126:return cS;case 35664:return hS;case 35665:return uS;case 35666:return dS;case 35674:return fS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return _S;case 35668:case 35672:return vS;case 35669:case 35673:return yS;case 5125:return SS;case 36294:return MS;case 36295:return bS;case 36296:return xS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return TS;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return ES}}function PS(n,e){n.uniform1fv(this.addr,e)}function CS(n,e){let t=po(e,this.size,2);n.uniform2fv(this.addr,t)}function IS(n,e){let t=po(e,this.size,3);n.uniform3fv(this.addr,t)}function LS(n,e){let t=po(e,this.size,4);n.uniform4fv(this.addr,t)}function DS(n,e){let t=po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function NS(n,e){let t=po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function US(n,e){let t=po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function FS(n,e){n.uniform1iv(this.addr,e)}function BS(n,e){n.uniform2iv(this.addr,e)}function OS(n,e){n.uniform3iv(this.addr,e)}function kS(n,e){n.uniform4iv(this.addr,e)}function zS(n,e){n.uniform1uiv(this.addr,e)}function GS(n,e){n.uniform2uiv(this.addr,e)}function VS(n,e){n.uniform3uiv(this.addr,e)}function HS(n,e){n.uniform4uiv(this.addr,e)}function WS(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bd:a=B0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function XS(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||k0,r[a])}function qS(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||z0,r[a])}function YS(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||O0,r[a])}function $S(n){switch(n){case 5126:return PS;case 35664:return CS;case 35665:return IS;case 35666:return LS;case 35674:return DS;case 35675:return NS;case 35676:return US;case 5124:case 35670:return FS;case 35667:case 35671:return BS;case 35668:case 35672:return OS;case 35669:case 35673:return kS;case 5125:return zS;case 36294:return GS;case 36295:return VS;case 36296:return HS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return XS;case 35680:case 36300:case 36308:case 36293:return qS;case 36289:case 36303:case 36311:case 36292:return YS}}var xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=RS(t.type)}},wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$S(t.type)}},Td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function x0(n,e){n.seq.push(e),n.map[e.id]=e}function ZS(n,e,t){let i=n.name,s=i.length;for(Sd.lastIndex=0;;){let r=Sd.exec(i),a=Sd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){x0(t,l===void 0?new xd(o,n,e):new wd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Td(o),x0(t,d)),t=d}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ZS(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function w0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var JS=37297,KS=0;function jS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var T0=new Et;function QS(n){Ot._getMatrix(T0,Ot.workingColorSpace,n);let e=`mat3( ${T0.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case Wo:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function A0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jS(n.getShaderSource(e),o)}else return r}function eM(n,e){let t=QS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var tM={[Wu]:"Linear",[Xu]:"Reinhard",[qu]:"Cineon",[ma]:"ACESFilmic",[$u]:"AgX",[Zu]:"Neutral",[Yu]:"Custom"};function nM(n,e){let t=tM[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new C;function iM(){Ot.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),e=eh.y.toFixed(4),t=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function rM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ea(n){return n!==""}function E0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function R0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(n){return n.replace(aM,cM)}var lM=new Map;function cM(n,e){let t=Tt[e];if(t===void 0){let i=lM.get(e);if(i!==void 0)t=Tt[i],mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ad(t)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(n){return n.replace(hM,uM)}function uM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var dM={[lr]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function fM(n){return dM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pM={[zs]:"ENVMAP_TYPE_CUBE",[hr]:"ENVMAP_TYPE_CUBE",[ga]:"ENVMAP_TYPE_CUBE_UV"};function mM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":pM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var gM={[hr]:"ENVMAP_MODE_REFRACTION"};function _M(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Wp]:"ENVMAP_BLENDING_ADD"};function yM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vM[n.combine]||"ENVMAP_BLENDING_NONE"}function SM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function MM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=fM(t),l=mM(t),u=_M(t),d=yM(t),h=SM(t),f=sM(t),g=rM(r),_=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(m=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?nM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,eM("linearToOutputTexel",t.outputColorSpace),iM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Ad(a),a=E0(a,t),a=R0(a,t),o=Ad(o),o=E0(o,t),o=R0(o,t),a=P0(a),o=P0(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,v=M+p+o,w=w0(s,s.VERTEX_SHADER,b),x=w0(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,x),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(F){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_)||"",Z=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(x)||"",X=H.trim(),re=Z.trim(),D=N.trim(),oe=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,x);else{let te=A0(s,w,"vertex"),ie=A0(s,x,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+X+`
`+te+`
`+ie)}else X!==""?mt("WebGLProgram: Program Info Log:",X):(re===""||D==="")&&(K=!1);K&&(F.diagnostics={runnable:oe,programLog:X,vertexShader:{log:re,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(w),s.deleteShader(x),S=new uo(s,_),E=oM(s,_)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,JS)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=x,this}var bM=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rd(e),t.set(e,i)),i}},Rd=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function xM(n){return n===Vs||n===ba||n===xa}function wM(n,e,t,i,s,r){let a=new Xr,o=new Ed,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,E,U,F,H,Z){let N=F.fog,X=H.geometry,re=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,D=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,oe=e.get(S.envMap||re,D),K=oe&&oe.mapping===ga?oe.image.height:null,te=f[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&mt("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,De=ie!==void 0?ie.length:0,Oe=0;X.morphAttributes.position!==void 0&&(Oe=1),X.morphAttributes.normal!==void 0&&(Oe=2),X.morphAttributes.color!==void 0&&(Oe=3);let ht,Qe,lt,ce;if(te){let Ae=cs[te];ht=Ae.vertexShader,Qe=Ae.fragmentShader}else{ht=S.vertexShader,Qe=S.fragmentShader;let Ae=o.getVertexShaderStage(S),Be=o.getFragmentShaderStage(S);o.update(S,Ae,Be),lt=Ae.id,ce=Be.id}let me=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,Fe=H.isBatchedMesh===!0,Ke=!!S.map,at=!!S.matcap,de=!!oe,Te=!!S.aoMap,ye=!!S.lightMap,Y=!!S.bumpMap&&S.wireframe===!1,Ee=!!S.normalMap,Le=!!S.displacementMap,Ye=!!S.emissiveMap,ke=!!S.metalnessMap,tt=!!S.roughnessMap,k=S.anisotropy>0,st=S.clearcoat>0,He=S.dispersion>0,P=S.retroreflectivity>0,y=S.iridescence>0,q=S.sheen>0,$=S.transmission>0,he=k&&!!S.anisotropyMap,we=st&&!!S.clearcoatMap,Re=st&&!!S.clearcoatNormalMap,Q=st&&!!S.clearcoatRoughnessMap,pe=y&&!!S.iridescenceMap,O=y&&!!S.iridescenceThicknessMap,ae=q&&!!S.sheenColorMap,fe=q&&!!S.sheenRoughnessMap,Se=!!S.specularMap,ue=!!S.specularColorMap,ge=!!S.specularIntensityMap,Ne=$&&!!S.transmissionMap,I=$&&!!S.thicknessMap,be=!!S.gradientMap,se=!!S.alphaMap,Me=S.alphaTest>0,Ie=!!S.alphaHash,L=!!S.extensions,ne=Ki;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ne=n.toneMapping);let le={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Qe,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Fe,batchingColor:Fe&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:at,envMap:de,envMapMode:de&&oe.mapping,envMapCubeUVHeight:K,aoMap:Te,lightMap:ye,bumpMap:Y,normalMap:Ee,displacementMap:Le,emissiveMap:Ye,normalMapObjectSpace:Ee&&S.normalMapType===Yp,normalMapTangentSpace:Ee&&S.normalMapType===wa,packedNormalMap:Ee&&S.normalMapType===wa&&xM(S.normalMap.format),metalnessMap:ke,roughnessMap:tt,anisotropy:k,anisotropyMap:he,clearcoat:st,clearcoatMap:we,clearcoatNormalMap:Re,clearcoatRoughnessMap:Q,dispersion:He,retroreflection:P,iridescence:y,iridescenceMap:pe,iridescenceThicknessMap:O,sheen:q,sheenColorMap:ae,sheenRoughnessMap:fe,specularMap:Se,specularColorMap:ue,specularIntensityMap:ge,transmission:$,transmissionMap:Ne,thicknessMap:I,gradientMap:be,opaque:S.transparent===!1&&S.blending===so&&S.alphaToCoverage===!1,alphaMap:se,alphaTest:Me,alphaHash:Ie,combine:S.combine,mapUv:Ke&&g(S.map.channel),aoMapUv:Te&&g(S.aoMap.channel),lightMapUv:ye&&g(S.lightMap.channel),bumpMapUv:Y&&g(S.bumpMap.channel),normalMapUv:Ee&&g(S.normalMap.channel),displacementMapUv:Le&&g(S.displacementMap.channel),emissiveMapUv:Ye&&g(S.emissiveMap.channel),metalnessMapUv:ke&&g(S.metalnessMap.channel),roughnessMapUv:tt&&g(S.roughnessMap.channel),anisotropyMapUv:he&&g(S.anisotropyMap.channel),clearcoatMapUv:we&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Re&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:O&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(S.sheenRoughnessMap.channel),specularMapUv:Se&&g(S.specularMap.channel),specularColorMapUv:ue&&g(S.specularColorMap.channel),specularIntensityMapUv:ge&&g(S.specularIntensityMap.channel),transmissionMapUv:Ne&&g(S.transmissionMap.channel),thicknessMapUv:I&&g(S.thicknessMap.channel),alphaMapUv:se&&g(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ee||k),vertexNormals:!!X.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(Ke||se),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||X.attributes.normal===void 0&&Ee===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:Z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&Ot.getTransfer(S.map.colorSpace)===Jt,decodeVideoTextureEmissive:Ye&&S.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(S.emissiveMap.colorSpace)===Jt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qn,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:L&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&S.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function m(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)E.push(U),E.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(p(E,S),M(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function p(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function M(S,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function b(S){let E=f[S.type],U;if(E){let F=cs[E];U=u0.clone(F.uniforms)}else U=S.uniforms;return U}function v(S,E){let U=u.get(E);return U!==void 0?++U.usedTimes:(U=new MM(n,E,S,s),l.push(U),u.set(E,U)),U}function w(S){if(--S.usedTimes===0){let E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function x(S){o.remove(S)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:w,releaseShaderCache:x,programs:l,dispose:R}}function TM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function AM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function I0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function L0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function c(h,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let b=o(h,f,g,_,m,p);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(h,f,g,_,m,p){let M=o(h,f,g,_,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||AM),i.length>1&&i.sort(f||I0),s.length>1&&s.sort(f||I0)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function EM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new L0,n.set(i,[a])):s>=r.length?(a=new L0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function RM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ge};break;case"SpotLight":t={position:new C,direction:new C,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function PM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var CM=0;function IM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function LM(n){let e=new RM,t=PM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let s=new C,r=new Ut,a=new Ut;function o(l){let u=0,d=0,h=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,b=0,v=0,w=0,x=0,R=0,S=0,E=0,U=0;l.sort(IM);for(let H=0,Z=l.length;H<Z;H++){let N=l[H],X=N.color,re=N.intensity,D=N.distance,oe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Vs?oe=N.shadow.map.texture:oe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=X.r*re,d+=X.g*re,h+=X.b*re;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],re);U++}else if(N.isSunLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=oe;let De=te.getViewportCount();for(let Oe=0;Oe<De;Oe++)i.sunShadowMatrix[_+Oe]=te.getMatrix(Oe),i.sunShadowCascade[_+Oe]=te._cascadeData[Oe];_+=De,g++}i.sun[f]=K,f++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=K,m++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(X).multiplyScalar(re),K.distance=D,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[M]=K;let te=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,te.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[M]=te.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=oe,R++}M++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(X).multiplyScalar(re),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=K,b++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let te=N.shadow,ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=oe,i.pointShadowMatrix[p]=N.shadow.matrix,x++}i.point[p]=K,p++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(re),K.groundColor.copy(N.groundColor).multiplyScalar(re),i.hemi[v]=K,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==M||F.rectAreaLength!==b||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==w||F.numPointShadows!==x||F.numSpotShadows!==R||F.numSpotMaps!==S||F.numLightProbes!==U)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=U,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=M,F.rectAreaLength=b,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=w,F.numPointShadows=x,F.numSpotShadows=R,F.numSpotMaps=S,F.numLightProbes=U,i.version=CM++)}function c(l,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let M=0,b=l.length;M<b;M++){let v=l[M];if(v.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(v.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function D0(n){let e=new LM(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function DM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new D0(n),e.set(s,[o])):r>=a.length?(o=new D0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var NM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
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
}`,FM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],BM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],N0=new Ut,Aa=new C,Md=new C;function OM(n,e,t){let i=new Ds,s=new xe,r=new xe,a=new pn,o=new Zl,c=new Jl,l={},u=t.maxTextureSize,d={[ui]:Nn,[Nn]:ui,[qn]:qn},h=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:NM,fragmentShader:UM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let p=this.type;this.render=function(x,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===Ep&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let E=n.getRenderTarget(),U=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Oi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Z=p!==this.type;Z&&R.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=x.length;N<X;N++){let re=x[N],D=re.shadow;if(D===void 0){mt("WebGLShadowMap:",re,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let oe=D.getFrameExtents();s.multiply(oe),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,D.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=K,D.map===null||Z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===io){if(re.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new hi(s.x,s.y,{format:Vs,type:Qi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),D.map.texture.name=re.name+".shadowMap",D.map.depthTexture=new Ns(s.x,s.y,zi),D.map.depthTexture.name=re.name+".shadowMapDepth",D.map.depthTexture.format=ss,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Wn,D.map.depthTexture.magFilter=Wn}else re.isPointLight?(D.map=new th(s.x),D.map.depthTexture=new Vl(s.x,ji)):(D.map=new hi(s.x,s.y),D.map.depthTexture=new Ns(s.x,s.y,ji)),D.map.depthTexture.name=re.name+".shadowMap",D.map.depthTexture.format=ss,this.type===lr?(D.map.depthTexture.compareFunction=K?jc:Kc,D.map.depthTexture.minFilter=Mn,D.map.depthTexture.magFilter=Mn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Wn,D.map.depthTexture.magFilter=Wn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let te=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();re.isPointLight!==!0&&D.updateMatrices(re,S);for(let ie=0;ie<te;ie++){let De=D.getCamera(ie);if(re.isPointLight){let Oe=D.camera,ht=D.matrix,Qe=re.distance||Oe.far;Qe!==Oe.far&&(Oe.far=Qe,Oe.updateProjectionMatrix()),Aa.setFromMatrixPosition(re.matrixWorld),Oe.position.copy(Aa),Md.copy(Oe.position),Md.add(FM[ie]),Oe.up.copy(BM[ie]),Oe.lookAt(Md),Oe.updateMatrixWorld(),ht.makeTranslation(-Aa.x,-Aa.y,-Aa.z),N0.multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse),D._frustum.setFromProjectionMatrix(N0,Oe.coordinateSystem,Oe.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(D.map),n.clear());let Oe=D.getViewport(ie);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),H.viewport(a)}i=D.getFrustum(ie),v(R,S,De,re,this.type)}D.isPointLightShadow!==!0&&this.type===io&&M(D,S),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,U,F)};function M(x,R){let S=e.update(_);h.defines.VSM_SAMPLES!==x.blurSamples&&(h.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new hi(s.x,s.y,{format:Vs,type:Qi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),h.uniforms.shadow_pass.value=x.map.depthTexture,h.uniforms.resolution.value.set(x.map.width,x.map.height),h.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(R,null,S,h,_,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(R,null,S,f,_,null)}function b(x,R,S,E){let U=null,F=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)U=F;else if(U=S.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let H=U.uuid,Z=R.uuid,N=l[H];N===void 0&&(N={},l[H]=N);let X=N[Z];X===void 0&&(X=U.clone(),N[Z]=X,R.addEventListener("dispose",w)),U=X}if(U.visible=R.visible,U.wireframe=R.wireframe,E===io?U.side=R.shadowSide!==null?R.shadowSide:R.side:U.side=R.shadowSide!==null?R.shadowSide:d[R.side],U.alphaMap=R.alphaMap,U.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,U.map=R.map,U.clipShadows=R.clipShadows,U.clippingPlanes=R.clippingPlanes,U.clipIntersection=R.clipIntersection,U.displacementMap=R.displacementMap,U.displacementScale=R.displacementScale,U.displacementBias=R.displacementBias,U.wireframeLinewidth=R.wireframeLinewidth,U.linewidth=R.linewidth,S.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let H=n.properties.get(U);H.light=S}return U}function v(x,R,S,E,U){if(x.visible===!1)return;if(x.layers.test(R.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&U===io)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);let Z=e.update(x),N=x.material;if(Array.isArray(N)){let X=Z.groups;for(let re=0,D=X.length;re<D;re++){let oe=X[re],K=N[oe.materialIndex];if(K&&K.visible){let te=b(x,K,E,U);x.onBeforeShadow(n,x,R,S,Z,te,oe),n.renderBufferDirect(S,null,Z,te,x,oe),x.onAfterShadow(n,x,R,S,Z,te,oe)}}}else if(N.visible){let X=b(x,N,E,U);x.onBeforeShadow(n,x,R,S,Z,X,null),n.renderBufferDirect(S,null,Z,X,x,null),x.onAfterShadow(n,x,R,S,Z,X,null)}}let H=x.children;for(let Z=0,N=H.length;Z<N;Z++)v(H[Z],R,S,E,U)}function w(x){x.target.removeEventListener("dispose",w);for(let S in l){let E=l[S],U=x.target.uuid;U in E&&(E[U].dispose(),delete E[U])}}}function kM(n,e){function t(){let I=!1,be=new pn,se=null,Me=new pn(0,0,0,0);return{setMask:function(Ie){se!==Ie&&!I&&(n.colorMask(Ie,Ie,Ie,Ie),se=Ie)},setLocked:function(Ie){I=Ie},setClear:function(Ie,L,ne,le,Ae){Ae===!0&&(Ie*=le,L*=le,ne*=le),be.set(Ie,L,ne,le),Me.equals(be)===!1&&(n.clearColor(Ie,L,ne,le),Me.copy(be))},reset:function(){I=!1,se=null,Me.set(-1,0,0,0)}}}function i(){let I=!1,be=!1,se=null,Me=null,Ie=null;return{setReversed:function(L){if(be!==L){let ne=e.get("EXT_clip_control");L?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),be=L;let le=Ie;Ie=null,this.setClear(le)}},getReversed:function(){return be},setTest:function(L){L?me(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(L){se!==L&&!I&&(n.depthMask(L),se=L)},setFunc:function(L){if(be&&(L=r0[L]),Me!==L){switch(L){case Pl:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=L}},setLocked:function(L){I=L},setClear:function(L){Ie!==L&&(Ie=L,be&&(L=1-L),n.clearDepth(L))},reset:function(){I=!1,se=null,Me=null,Ie=null,be=!1}}}function s(){let I=!1,be=null,se=null,Me=null,Ie=null,L=null,ne=null,le=null,Ae=null;return{setTest:function(Be){I||(Be?me(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(Be){be!==Be&&!I&&(n.stencilMask(Be),be=Be)},setFunc:function(Be,ct,Pt){(se!==Be||Me!==ct||Ie!==Pt)&&(n.stencilFunc(Be,ct,Pt),se=Be,Me=ct,Ie=Pt)},setOp:function(Be,ct,Pt){(L!==Be||ne!==ct||le!==Pt)&&(n.stencilOp(Be,ct,Pt),L=Be,ne=ct,le=Pt)},setLocked:function(Be){I=Be},setClear:function(Be){Ae!==Be&&(n.clearStencil(Be),Ae=Be)},reset:function(){I=!1,be=null,se=null,Me=null,Ie=null,L=null,ne=null,le=null,Ae=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,b=null,v=null,w=null,x=null,R=null,S=new Ge(0,0,0),E=0,U=!1,F=null,H=null,Z=null,N=null,X=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,oe=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(K)[1]),D=oe>=1):K.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),D=oe>=2);let te=null,ie={},De=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ht=new pn().fromArray(De),Qe=new pn().fromArray(Oe);function lt(I,be,se,Me){let Ie=new Uint8Array(4),L=n.createTexture();n.bindTexture(I,L),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<se;ne++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(be+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return L}let ce={};ce[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(zr),Y(!1),Ee(zu),me(n.CULL_FACE),Te(Oi);function me(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Pe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ve(I,be){return h[I]!==be?(n.bindFramebuffer(I,be),h[I]=be,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=be),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=be),!0):!1}function Fe(I,be){let se=g,Me=!1;if(I){se=f.get(be),se===void 0&&(se=[],f.set(be,se));let Ie=I.textures;if(se.length!==Ie.length||se[0]!==n.COLOR_ATTACHMENT0){for(let L=0,ne=Ie.length;L<ne;L++)se[L]=n.COLOR_ATTACHMENT0+L;se.length=Ie.length,Me=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Me=!0);Me&&n.drawBuffers(se)}function Ke(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let at={[di]:n.FUNC_ADD,[Rp]:n.FUNC_SUBTRACT,[Pp]:n.FUNC_REVERSE_SUBTRACT};at[Cp]=n.MIN,at[Ip]=n.MAX;let de={[oo]:n.ZERO,[ks]:n.ONE,[Lp]:n.SRC_COLOR,[cr]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Fp]:n.DST_COLOR,[Np]:n.DST_ALPHA,[Dp]:n.ONE_MINUS_SRC_COLOR,[pa]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Up]:n.ONE_MINUS_DST_ALPHA,[kp]:n.CONSTANT_COLOR,[zp]:n.ONE_MINUS_CONSTANT_COLOR,[Gp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(I,be,se,Me,Ie,L,ne,le,Ae,Be){if(I===Oi){m===!0&&(Pe(n.BLEND),m=!1);return}if(m===!1&&(me(n.BLEND),m=!0),I!==ro){if(I!==p||Be!==U){if((M!==di||w!==di)&&(n.blendEquation(n.FUNC_ADD),M=di,w=di),Be)switch(I){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gu:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",I);break}else switch(I){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",I);break}b=null,v=null,x=null,R=null,S.set(0,0,0),E=0,p=I,U=Be}return}Ie=Ie||be,L=L||se,ne=ne||Me,(be!==M||Ie!==w)&&(n.blendEquationSeparate(at[be],at[Ie]),M=be,w=Ie),(se!==b||Me!==v||L!==x||ne!==R)&&(n.blendFuncSeparate(de[se],de[Me],de[L],de[ne]),b=se,v=Me,x=L,R=ne),(le.equals(S)===!1||Ae!==E)&&(n.blendColor(le.r,le.g,le.b,Ae),S.copy(le),E=Ae),p=I,U=!1}function ye(I,be){I.side===qn?Pe(n.CULL_FACE):me(n.CULL_FACE);let se=I.side===Nn;be&&(se=!se),Y(se),I.blending===so&&I.transparent===!1?Te(Oi):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Me=I.stencilWrite;o.setTest(Me),Me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function Ee(I){I!==Tp?(me(n.CULL_FACE),I!==H&&(I===zu?n.cullFace(n.BACK):I===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),H=I}function Le(I){I!==Z&&(D&&n.lineWidth(I),Z=I)}function Ye(I,be,se){I?(me(n.POLYGON_OFFSET_FILL),(N!==be||X!==se)&&(N=be,X=se,a.getReversed()&&(be=-be),n.polygonOffset(be,se))):Pe(n.POLYGON_OFFSET_FILL)}function ke(I){I?me(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function tt(I){I===void 0&&(I=n.TEXTURE0+re-1),te!==I&&(n.activeTexture(I),te=I)}function k(I,be,se){se===void 0&&(te===null?se=n.TEXTURE0+re-1:se=te);let Me=ie[se];Me===void 0&&(Me={type:void 0,texture:void 0},ie[se]=Me),(Me.type!==I||Me.texture!==be)&&(te!==se&&(n.activeTexture(se),te=se),n.bindTexture(I,be||ce[I]),Me.type=I,Me.texture=be)}function st(){let I=ie[te];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function He(){try{n.compressedTexImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function y(){try{n.texSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function q(){try{n.texSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function we(){try{n.texStorage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function Re(){try{n.texStorage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function Q(){try{n.texImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function pe(){try{n.texImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function O(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function ae(I,be){d[I]!==be&&(n.pixelStorei(I,be),d[I]=be)}function fe(I){ht.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ht.copy(I))}function Se(I){Qe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Qe.copy(I))}function ue(I,be){let se=l.get(be);se===void 0&&(se=new WeakMap,l.set(be,se));let Me=se.get(I);Me===void 0&&(Me=n.getUniformBlockIndex(be,I.name),se.set(I,Me))}function ge(I,be){let Me=l.get(be).get(I);c.get(be)!==Me&&(n.uniformBlockBinding(be,Me,I.__bindingPointIndex),c.set(be,Me))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ie={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,b=null,v=null,w=null,x=null,R=null,S=new Ge(0,0,0),E=0,U=!1,F=null,H=null,Z=null,N=null,X=null,ht.set(0,0,n.canvas.width,n.canvas.height),Qe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Pe,bindFramebuffer:Ve,drawBuffers:Fe,useProgram:Ke,setBlending:Te,setMaterial:ye,setFlipSided:Y,setCullFace:Ee,setLineWidth:Le,setPolygonOffset:Ye,setScissorTest:ke,activeTexture:tt,bindTexture:k,unbindTexture:st,compressedTexImage2D:He,compressedTexImage3D:P,texImage2D:Q,texImage3D:pe,pixelStorei:ae,getParameter:O,updateUBOMapping:ue,uniformBlockBinding:ge,texStorage2D:we,texStorage3D:Re,texSubImage2D:y,texSubImage3D:q,compressedTexSubImage2D:$,compressedTexSubImage3D:he,scissor:fe,viewport:Se,reset:Ne}}function zM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,d=new Set,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,y){return g?new OffscreenCanvas(P,y):Vr("canvas")}function m(P,y,q){let $=1,he=He(P);if((he.width>q||he.height>q)&&($=q/Math.max(he.width,he.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let we=Math.floor($*he.width),Re=Math.floor($*he.height);h===void 0&&(h=_(we,Re));let Q=y?_(we,Re):h;return Q.width=we,Q.height=Re,Q.getContext("2d").drawImage(P,0,0,we,Re),mt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Re+")."),Q}else return"data"in P&&mt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function p(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,y,q,$,he,we=!1){if(P!==null){if(n[P]!==void 0)return n[P];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;$&&(Re=e.get("EXT_texture_norm16"),Re||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8),q===n.UNSIGNED_SHORT&&Re&&(Q=Re.R16_EXT),q===n.SHORT&&Re&&(Q=Re.R16_SNORM_EXT)),y===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),y===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8),q===n.UNSIGNED_SHORT&&Re&&(Q=Re.RG16_EXT),q===n.SHORT&&Re&&(Q=Re.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(q===n.UNSIGNED_SHORT&&Re&&(Q=Re.RGB16_EXT),q===n.SHORT&&Re&&(Q=Re.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let pe=we?Wo:Ot.getTransfer(he);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=pe===Jt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Re&&(Q=Re.RGBA16_EXT),q===n.SHORT&&Re&&(Q=Re.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function w(P,y){let q;return P?y===null||y===ji||y===lo?q=n.DEPTH24_STENCIL8:y===zi?q=n.DEPTH32F_STENCIL8:y===ao&&(q=n.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ji||y===lo?q=n.DEPTH_COMPONENT24:y===zi?q=n.DEPTH_COMPONENT32F:y===ao&&(q=n.DEPTH_COMPONENT16),q}function x(P,y){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wn&&P.minFilter!==Mn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function R(P){let y=P.target;y.removeEventListener("dispose",R),E(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function S(P){let y=P.target;y.removeEventListener("dispose",S),F(y)}function E(P){let y=i.get(P);if(y.__webglInit===void 0)return;let q=P.source,$=f.get(q);if($){let he=$[y.__cacheKey];he.usedTimes--,he.usedTimes===0&&U(P),Object.keys($).length===0&&f.delete(q)}i.remove(P)}function U(P){let y=i.get(P);n.deleteTexture(y.__webglTexture);let q=P.source,$=f.get(q);delete $[y.__cacheKey],a.memory.textures--}function F(P){let y=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let he=0;he<y.__webglFramebuffer[$].length;he++)n.deleteFramebuffer(y.__webglFramebuffer[$][he]);else n.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)n.deleteFramebuffer(y.__webglFramebuffer[$]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let q=P.textures;for(let $=0,he=q.length;$<he;$++){let we=i.get(q[$]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(q[$])}i.remove(P)}let H=0;function Z(){H=0}function N(){return H}function X(P){H=P}function re(){let P=H;return P>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function D(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function oe(P,y){let q=i.get(P);if(P.isVideoTexture&&k(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let $=P.image;if($===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(q,P,y);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+y)}function K(P,y){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Pe(q,P,y);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+y)}function te(P,y){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Pe(q,P,y);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+y)}function ie(P,y){let q=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){Ve(q,P,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+y)}let De={[Zi]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},Oe={[Wn]:n.NEAREST,[Xp]:n.NEAREST_MIPMAP_NEAREST,[_a]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[fc]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},ht={[Zp]:n.NEVER,[e0]:n.ALWAYS,[Jp]:n.LESS,[Kc]:n.LEQUAL,[Kp]:n.EQUAL,[jc]:n.GEQUAL,[jp]:n.GREATER,[Qp]:n.NOTEQUAL};function Qe(P,y){if(y.type===zi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Mn||y.magFilter===fc||y.magFilter===_a||y.magFilter===ki||y.minFilter===Mn||y.minFilter===fc||y.minFilter===_a||y.minFilter===ki)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,De[y.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,De[y.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,De[y.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Oe[y.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Oe[y.minFilter]),y.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ht[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Wn||y.minFilter!==_a&&y.minFilter!==ki||y.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function lt(P,y){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",R));let $=y.source,he=f.get($);he===void 0&&(he={},f.set($,he));let we=D(y);if(we!==P.__cacheKey){he[we]===void 0&&(he[we]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),he[we].usedTimes++;let Re=he[P.__cacheKey];Re!==void 0&&(he[P.__cacheKey].usedTimes--,Re.usedTimes===0&&U(y)),P.__cacheKey=we,P.__webglTexture=he[we].texture}return q}function ce(P,y,q){return Math.floor(Math.floor(P/q)/y)}function me(P,y,q,$){let we=P.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,q,$,y.data);else{we.sort((ae,fe)=>ae.start-fe.start);let Re=0;for(let ae=1;ae<we.length;ae++){let fe=we[Re],Se=we[ae],ue=fe.start+fe.count,ge=ce(Se.start,y.width,4),Ne=ce(fe.start,y.width,4);Se.start<=ue+1&&ge===Ne&&ce(Se.start+Se.count-1,y.width,4)===ge?fe.count=Math.max(fe.count,Se.start+Se.count-fe.start):(++Re,we[Re]=Se)}we.length=Re+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),O=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ae=0,fe=we.length;ae<fe;ae++){let Se=we[ae],ue=Math.floor(Se.start/4),ge=Math.ceil(Se.count/4),Ne=ue%y.width,I=Math.floor(ue/y.width),be=ge,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,Ne,I,be,se,q,$,y.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,O)}}function Pe(P,y,q){let $=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=n.TEXTURE_3D);let he=lt(P,y),we=y.source;t.bindTexture($,P.__webglTexture,n.TEXTURE0+q);let Re=i.get(we);if(we.version!==Re.__version||he===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let se=Ot.getPrimaries(Ot.workingColorSpace),Me=y.colorSpace===xs?null:Ot.getPrimaries(y.colorSpace),Ie=y.colorSpace===xs||se===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let pe=m(y.image,!1,s.maxTextureSize);pe=st(y,pe);let O=r.convert(y.format,y.colorSpace),ae=r.convert(y.type),fe=v(y.internalFormat,O,ae,y.normalized,y.colorSpace,y.isVideoTexture);Qe($,y);let Se,ue=y.mipmaps,ge=y.isVideoTexture!==!0,Ne=Re.__version===void 0||he===!0,I=we.dataReady,be=x(y,pe);if(y.isDepthTexture)fe=w(y.format===Gs,y.type),Ne&&(ge?t.texStorage2D(n.TEXTURE_2D,1,fe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,fe,pe.width,pe.height,0,O,ae,null));else if(y.isDataTexture)if(ue.length>0){ge&&Ne&&t.texStorage2D(n.TEXTURE_2D,be,fe,ue[0].width,ue[0].height);for(let se=0,Me=ue.length;se<Me;se++)Se=ue[se],ge?I&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Se.width,Se.height,O,ae,Se.data):t.texImage2D(n.TEXTURE_2D,se,fe,Se.width,Se.height,0,O,ae,Se.data);y.generateMipmaps=!1}else ge?(Ne&&t.texStorage2D(n.TEXTURE_2D,be,fe,pe.width,pe.height),I&&me(y,pe,O,ae)):t.texImage2D(n.TEXTURE_2D,0,fe,pe.width,pe.height,0,O,ae,pe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ge&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,fe,ue[0].width,ue[0].height,pe.depth);for(let se=0,Me=ue.length;se<Me;se++)if(Se=ue[se],y.format!==pi)if(O!==null)if(ge){if(I)if(y.layerUpdates.size>0){let Ie=hd(Se.width,Se.height,y.format,y.type);for(let L of y.layerUpdates){let ne=Se.data.subarray(L*Ie/Se.data.BYTES_PER_ELEMENT,(L+1)*Ie/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,L,Se.width,Se.height,1,O,ne)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,pe.depth,O,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,fe,Se.width,Se.height,pe.depth,0,Se.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,pe.depth,O,ae,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,fe,Se.width,Se.height,pe.depth,0,O,ae,Se.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ge&&Ne&&t.texStorage2D(n.TEXTURE_2D,be,fe,ue[0].width,ue[0].height);for(let se=0,Me=ue.length;se<Me;se++)Se=ue[se],y.format!==pi?O!==null?ge?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Se.width,Se.height,O,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,se,fe,Se.width,Se.height,0,Se.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?I&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Se.width,Se.height,O,ae,Se.data):t.texImage2D(n.TEXTURE_2D,se,fe,Se.width,Se.height,0,O,ae,Se.data)}else if(y.isDataArrayTexture)if(ge){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,fe,pe.width,pe.height,pe.depth),I)if(y.layerUpdates.size>0){let se=hd(pe.width,pe.height,y.format,y.type);for(let Me of y.layerUpdates){let Ie=pe.data.subarray(Me*se/pe.data.BYTES_PER_ELEMENT,(Me+1)*se/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,pe.width,pe.height,1,O,ae,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,O,ae,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,pe.width,pe.height,pe.depth,0,O,ae,pe.data);else if(y.isData3DTexture)ge?(Ne&&t.texStorage3D(n.TEXTURE_3D,be,fe,pe.width,pe.height,pe.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,O,ae,pe.data)):t.texImage3D(n.TEXTURE_3D,0,fe,pe.width,pe.height,pe.depth,0,O,ae,pe.data);else if(y.isFramebufferTexture){if(Ne)if(ge)t.texStorage2D(n.TEXTURE_2D,be,fe,pe.width,pe.height);else{let se=pe.width,Me=pe.height;for(let Ie=0;Ie<be;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,fe,se,Me,0,O,ae,null),se>>=1,Me>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),pe.parentNode!==se){se.appendChild(pe),d.add(y),se.onpaint=Me=>{let Ie=Me.changedElements;for(let L of d)Ie.includes(L.image)&&(L.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{let Ie=n.RGBA,L=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,L,ne,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&Ne){let se=He(ue[0]);t.texStorage2D(n.TEXTURE_2D,be,fe,se.width,se.height)}for(let se=0,Me=ue.length;se<Me;se++)Se=ue[se],ge?I&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,O,ae,Se):t.texImage2D(n.TEXTURE_2D,se,fe,O,ae,Se);y.generateMipmaps=!1}else if(ge){if(Ne){let se=He(pe);t.texStorage2D(n.TEXTURE_2D,be,fe,se.width,se.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,O,ae,pe)}else t.texImage2D(n.TEXTURE_2D,0,fe,O,ae,pe);p(y)&&M($),Re.__version=we.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ve(P,y,q){if(y.image.length!==6)return;let $=lt(P,y),he=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let we=i.get(he);if(he.version!==we.__version||$===!0){t.activeTexture(n.TEXTURE0+q);let Re=Ot.getPrimaries(Ot.workingColorSpace),Q=y.colorSpace===xs?null:Ot.getPrimaries(y.colorSpace),pe=y.colorSpace===xs||Re===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let O=y.isCompressedTexture||y.image[0].isCompressedTexture,ae=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let L=0;L<6;L++)!O&&!ae?fe[L]=m(y.image[L],!0,s.maxCubemapSize):fe[L]=ae?y.image[L].image:y.image[L],fe[L]=st(y,fe[L]);let Se=fe[0],ue=r.convert(y.format,y.colorSpace),ge=r.convert(y.type),Ne=v(y.internalFormat,ue,ge,y.normalized,y.colorSpace),I=y.isVideoTexture!==!0,be=we.__version===void 0||$===!0,se=he.dataReady,Me=x(y,Se);Qe(n.TEXTURE_CUBE_MAP,y);let Ie;if(O){I&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ne,Se.width,Se.height);for(let L=0;L<6;L++){Ie=fe[L].mipmaps;for(let ne=0;ne<Ie.length;ne++){let le=Ie[ne];y.format!==pi?ue!==null?I?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,Ne,le.width,le.height,0,le.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,0,0,le.width,le.height,ue,ge,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,Ne,le.width,le.height,0,ue,ge,le.data)}}}else{if(Ie=y.mipmaps,I&&be){Ie.length>0&&Me++;let L=He(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ne,L.width,L.height)}for(let L=0;L<6;L++)if(ae){I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,fe[L].width,fe[L].height,ue,ge,fe[L].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ne,fe[L].width,fe[L].height,0,ue,ge,fe[L].data);for(let ne=0;ne<Ie.length;ne++){let Ae=Ie[ne].image[L].image;I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,0,0,Ae.width,Ae.height,ue,ge,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,Ne,Ae.width,Ae.height,0,ue,ge,Ae.data)}}else{I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,ue,ge,fe[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ne,ue,ge,fe[L]);for(let ne=0;ne<Ie.length;ne++){let le=Ie[ne];I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,0,0,ue,ge,le.image[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,Ne,ue,ge,le.image[L])}}}p(y)&&M(n.TEXTURE_CUBE_MAP),we.__version=he.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Fe(P,y,q,$,he,we){let Re=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),pe=v(q.internalFormat,Re,Q,q.normalized,q.colorSpace),O=i.get(y),ae=i.get(q);if(ae.__renderTarget=y,!O.__hasExternalTextures){let fe=Math.max(1,y.width>>we),Se=Math.max(1,y.height>>we);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,we,pe,fe,Se,y.depth,0,Re,Q,null):t.texImage2D(he,we,pe,fe,Se,0,Re,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),tt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,he,ae.__webglTexture,0,ke(y)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,he,ae.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(P,y,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),y.depthBuffer){let $=y.depthTexture,he=$&&$.isDepthTexture?$.type:null,we=w(y.stencilBuffer,he),Re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;tt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(y),we,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(y),we,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,we,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{let $=y.textures;for(let he=0;he<$.length;he++){let we=$[he],Re=r.convert(we.format,we.colorSpace),Q=r.convert(we.type),pe=v(we.internalFormat,Re,Q,we.normalized,we.colorSpace);tt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(y),pe,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(y),pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,pe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(P,y,q){let $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(y.depthTexture);if(he.__renderTarget=y,(!he.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$){if(he.__webglInit===void 0&&(he.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,y.depthTexture);let O=r.convert(y.depthTexture.format),ae=r.convert(y.depthTexture.type),fe;y.depthTexture.format===ss?fe=n.DEPTH_COMPONENT24:y.depthTexture.format===Gs&&(fe=n.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,y.width,y.height,0,O,ae,null)}}else oe(y.depthTexture,0);let we=he.__webglTexture,Re=ke(y),Q=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,pe=y.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ss)tt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,we,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,we,0);else if(y.depthTexture.format===Gs)tt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,we,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(P){let y=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let he=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",he)};$.addEventListener("dispose",he),y.__depthDisposeCallback=he}y.__boundDepthTexture=$}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let $=0;$<6;$++)at(y.__webglFramebuffer[$],P,$);else{let $=P.texture.mipmaps;$&&$.length>0?at(y.__webglFramebuffer[0],P,0):at(y.__webglFramebuffer,P,0)}else if(q){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=n.createRenderbuffer(),Ke(y.__webglDepthbuffer[$],P,!1);else{let he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,we)}}else{let $=P.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ke(y.__webglDepthbuffer,P,!1);else{let he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,we)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(P,y,q){let $=i.get(P);y!==void 0&&Fe($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&de(P)}function ye(P){let y=P.texture,q=i.get(P),$=i.get(y);P.addEventListener("dispose",S);let he=P.textures,we=P.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=y.version,a.memory.textures++),we){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let pe=0;pe<y.mipmaps.length;pe++)q.__webglFramebuffer[Q][pe]=n.createFramebuffer()}else q.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)q.__webglFramebuffer[Q]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Re)for(let Q=0,pe=he.length;Q<pe;Q++){let O=i.get(he[Q]);O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&tt(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<he.length;Q++){let pe=he[Q];q.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let O=r.convert(pe.format,pe.colorSpace),ae=r.convert(pe.type),fe=v(pe.internalFormat,O,ae,pe.normalized,pe.colorSpace,P.isXRRenderTarget===!0),Se=ke(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,fe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)Fe(q.__webglFramebuffer[Q][pe],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe);else Fe(q.__webglFramebuffer[Q],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(y)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let Q=0,pe=he.length;Q<pe;Q++){let O=he[Q],ae=i.get(O),fe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ae.__webglTexture),Qe(fe,O),Fe(q.__webglFramebuffer,P,O,n.COLOR_ATTACHMENT0+Q,fe,0),p(O)&&M(fe)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,$.__webglTexture),Qe(Q,y),y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)Fe(q.__webglFramebuffer[pe],P,y,n.COLOR_ATTACHMENT0,Q,pe);else Fe(q.__webglFramebuffer,P,y,n.COLOR_ATTACHMENT0,Q,0);p(y)&&M(Q),t.unbindTexture()}P.depthBuffer&&de(P)}function Y(P){let y=P.textures;for(let q=0,$=y.length;q<$;q++){let he=y[q];if(p(he)){let we=b(P),Re=i.get(he).__webglTexture;t.bindTexture(we,Re),M(we),t.unbindTexture()}}}let Ee=[],Le=[];function Ye(P){if(P.samples>0){if(tt(P)===!1){let y=P.textures,q=P.width,$=P.height,he=n.COLOR_BUFFER_BIT,we=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),Q=y.length>1;if(Q)for(let O=0;O<y.length;O++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let pe=P.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let O=0;O<y.length;O++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[O]);let ae=i.get(y[O]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,q,$,0,0,q,$,he,n.NEAREST),c===!0&&(Ee.length=0,Le.length=0,Ee.push(n.COLOR_ATTACHMENT0+O),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(Ee.push(we),Le.push(we),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let O=0;O<y.length;O++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,Re.__webglColorRenderbuffer[O]);let ae=i.get(y[O]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ke(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let y=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function k(P){let y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function st(P,y){let q=P.colorSpace,$=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ho&&q!==xs&&(Ot.getTransfer(q)===Jt?($!==pi||he!==fi)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",q)),y}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=Z,this.getTextureUnits=N,this.setTextureUnits=X,this.setTexture2D=oe,this.setTexture2DArray=K,this.setTexture3D=te,this.setTextureCube=ie,this.rebindTextures=Te,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=tt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function GM(n,e){function t(i,s=xs){let r,a=Ot.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ed)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ku)return n.BYTE;if(i===ju)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===td)return n.ALPHA;if(i===nd)return n.RGB;if(i===pi)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===_c)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===va||i===ya||i===Sa||i===Ma)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===bc||i===xc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ac||i===Ec||i===Rc||i===Pc||i===ba||i===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ac)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return r.COMPRESSED_R11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Bc||i===Oc||i===kc||i===zc||i===Gc||i===Vc||i===Hc||i===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===qc||i===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Zc||i===xa||i===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var VM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:VM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends rs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Pd,p={},M=t.getContextAttributes(),b=null,v=null,w=[],x=[],R=new xe,S=null,E=null,U=new Hn;U.viewport=new pn;let F=new Hn;F.viewport=new pn;let H=[U,F],Z=new lc,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let me=w[ce];return me===void 0&&(me=new qr,w[ce]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ce){let me=w[ce];return me===void 0&&(me=new qr,w[ce]=me),me.getGripSpace()},this.getHand=function(ce){let me=w[ce];return me===void 0&&(me=new qr,w[ce]=me),me.getHandSpace()};function re(ce){let me=x.indexOf(ce.inputSource);if(me===-1)return;let Pe=w[me];Pe!==void 0&&(Pe.update(ce.inputSource,ce.frame,l||a),Pe.dispatchEvent({type:ce.type,data:ce.inputSource}))}function D(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",oe);for(let ce=0;ce<w.length;ce++){let me=x[ce];me!==null&&(x[ce]=null,w[ce].disconnect(me))}N=null,X=null,m.reset();for(let ce in p)delete p[ce];if(e.setRenderTarget(b),f=null,h=null,d=null,s=null,v=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),E!==null){let ce=E.camera;ce.fov=E.fov,ce.zoom=E.zoom,ce.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,i.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){o=ce,i.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ce){l=ce},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",D),s.addEventListener("inputsourceschange",oe),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ve=null,Fe=null;M.depth&&(Fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=M.stencil?Gs:ss,Ve=M.stencil?lo:ji);let Ke={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new hi(h.textureWidth,h.textureHeight,{format:pi,type:fi,depthTexture:new Ns(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hi(f.framebufferWidth,f.framebufferHeight,{format:pi,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(ce){for(let me=0;me<ce.removed.length;me++){let Pe=ce.removed[me],Ve=x.indexOf(Pe);Ve>=0&&(x[Ve]=null,w[Ve].disconnect(Pe))}for(let me=0;me<ce.added.length;me++){let Pe=ce.added[me],Ve=x.indexOf(Pe);if(Ve===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=x.length){x.push(Pe),Ve=Ke;break}else if(x[Ke]===null){x[Ke]=Pe,Ve=Ke;break}if(Ve===-1)break}let Fe=w[Ve];Fe&&Fe.connect(Pe)}}let K=new C,te=new C;function ie(ce,me,Pe){K.setFromMatrixPosition(me.matrixWorld),te.setFromMatrixPosition(Pe.matrixWorld);let Ve=K.distanceTo(te),Fe=me.projectionMatrix.elements,Ke=Pe.projectionMatrix.elements,at=Fe[14]/(Fe[10]-1),de=Fe[14]/(Fe[10]+1),Te=(Fe[9]+1)/Fe[5],ye=(Fe[9]-1)/Fe[5],Y=(Fe[8]-1)/Fe[0],Ee=(Ke[8]+1)/Ke[0],Le=at*Y,Ye=at*Ee,ke=Ve/(-Y+Ee),tt=ke*-Y;if(me.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(tt),ce.translateZ(ke),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Fe[10]===-1)ce.projectionMatrix.copy(me.projectionMatrix),ce.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{let k=at+ke,st=de+ke,He=Le-tt,P=Ye+(Ve-tt),y=Te*de/st*k,q=ye*de/st*k;ce.projectionMatrix.makePerspective(He,P,y,q,k,st),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function De(ce,me){me===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(me.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let me=ce.near,Pe=ce.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),Z.near=F.near=U.near=me,Z.far=F.far=U.far=Pe,(N!==Z.near||X!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),N=Z.near,X=Z.far),Z.layers.mask=ce.layers.mask|6,U.layers.mask=Z.layers.mask&-5,F.layers.mask=Z.layers.mask&-3;let Ve=ce.parent,Fe=Z.cameras;De(Z,Ve);for(let Ke=0;Ke<Fe.length;Ke++)De(Fe[Ke],Ve);Fe.length===2?ie(Z,U,F):Z.projectionMatrix.copy(U.projectionMatrix),E===null&&ce.isPerspectiveCamera&&(E={camera:ce,fov:ce.fov,zoom:ce.zoom}),Oe(ce,Z,Ve)};function Oe(ce,me,Pe){Pe===null?ce.matrix.copy(me.matrixWorld):(ce.matrix.copy(Pe.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(me.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(me.projectionMatrix),ce.projectionMatrixInverse.copy(me.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=tr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(ce){c=ce,h!==null&&(h.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(ce){return p[ce]};let ht=null;function Qe(ce,me){if(u=me.getViewerPose(l||a),g=me,u!==null){let Pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ve=!1;Pe.length!==Z.cameras.length&&(Z.cameras.length=0,Ve=!0);for(let de=0;de<Pe.length;de++){let Te=Pe[de],ye=null;if(f!==null)ye=f.getViewport(Te);else{let Ee=d.getViewSubImage(h,Te);ye=Ee.viewport,de===0&&(e.setRenderTargetTextures(v,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(v))}let Y=H[de];Y===void 0&&(Y=new Hn,Y.layers.enable(de),Y.viewport=new pn,H[de]=Y),Y.matrix.fromArray(Te.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Te.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ye.x,ye.y,ye.width,ye.height),de===0&&(Z.matrix.copy(Y.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ve===!0&&Z.cameras.push(Y)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let de=d.getDepthInformation(Pe[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(Fe&&Fe.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let de=0;de<Pe.length;de++){let Te=Pe[de].camera;if(Te){let ye=p[Te];ye||(ye=new Ko,p[Te]=ye);let Y=d.getCameraImage(Te);ye.sourceTexture=Y}}}}for(let Pe=0;Pe<w.length;Pe++){let Ve=x[Pe],Fe=w[Pe];Ve!==null&&Fe!==void 0&&Fe.update(Ve,me,l||a)}ht&&ht(ce,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}let lt=new U0;lt.setAnimationLoop(Qe),this.setAnimationLoop=function(ce){ht=ce},this.dispose=function(){}}},WM=new Ut,G0=new Et;G0.set(-1,0,0,0,1,0,0,0,1);function XM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ad(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(WM.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(G0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let x=w.program;i.uniformBlockBinding(v,x)}function l(v,w){let x=s[v.id];x===void 0&&(m(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",M));let R=w.program;i.updateUBOMapping(v,R);let S=e.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function u(v){let w=d();v.__bindingPointIndex=w;let x=n.createBuffer(),R=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return _t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let w=s[v.id],x=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,E=x.length;S<E;S++){let U=x[S];if(Array.isArray(U))for(let F=0,H=U.length;F<H;F++)f(U[F],S,F,R);else f(U,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,w,x,R){if(_(v,w,x,R)===!0){let S=v.__offset,E=v.value;if(Array.isArray(E)){let U=0;for(let F=0;F<E.length;F++){let H=E[F],Z=p(H);g(H,v.__data,U),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function g(v,w,x){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,x)}function _(v,w,x,R){let S=v.value,E=w+"_"+x;if(R[E]===void 0)return typeof S=="number"||typeof S=="boolean"?R[E]=S:ArrayBuffer.isView(S)?R[E]=S.slice():R[E]=S.clone(),!0;{let U=R[E];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return R[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(U.equals(S)===!1)return U.copy(S),!0}}return!1}function m(v){let w=v.uniforms,x=0,R=16;for(let E=0,U=w.length;E<U;E++){let F=Array.isArray(w[E])?w[E]:[w[E]];for(let H=0,Z=F.length;H<Z;H++){let N=F[H],X=Array.isArray(N.value)?N.value:[N.value];for(let re=0,D=X.length;re<D;re++){let oe=X[re],K=p(oe),te=x%R,ie=te%K.boundary,De=te+ie;x+=ie,De!==0&&R-De<K.storage&&(x+=R-De),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=K.storage}}}let S=x%R;return S>0&&(x+=R-S),v.__size=x,v.__cache={},this}function p(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function b(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:b}}var YM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function $M(){return ls===null&&(ls=new ir(YM,16,16,Vs,Qi),ls.name="DFG_LUT",ls.minFilter=Mn,ls.magFilter=Mn,ls.wrapS=ni,ls.wrapT=ni,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var nh=class{constructor(e={}){let{canvas:t=n0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Sc,yc,vc]),p=new Set([fi,ji,ao,lo,mc,gc]),M=new Uint32Array(4),b=new Int32Array(4),v=new C,w=null,x=null,R=[],S=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,F=!1,H=null,Z=null,N=null,X=null;this._outputColorSpace=Yt;let re=0,D=0,oe=null,K=-1,te=null,ie=new pn,De=new pn,Oe=null,ht=new Ge(0),Qe=0,lt=t.width,ce=t.height,me=1,Pe=null,Ve=null,Fe=new pn(0,0,lt,ce),Ke=new pn(0,0,lt,ce),at=!1,de=new Ds,Te=!1,ye=!1,Y=new Ut,Ee=new C,Le=new pn,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function tt(){return oe===null?me:1}let k=i;function st(T,V){return t.getContext(T,V)}let He,P,y,q,$,he,we,Re,Q,pe,O,ae,fe,Se,ue,ge,Ne,I,be,se,Me,Ie,L;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ct,!1),k===null){let V="webgl2";if(k=st(V,T),k===null)throw st(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(T){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),_t("WebGLRenderer: "+T.message),T}function ne(){He=new tS(k),He.init(),Me=new GM(k,He),P=new Xy(k,He,e,Me),y=new kM(k,He),P.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),Z=k.createFramebuffer(),N=k.createFramebuffer(),X=k.createFramebuffer(),q=new sS(k),$=new TM,he=new zM(k,He,y,$,P,Me,q),we=new eS(U),Re=new o1(k),Ie=new Hy(k,Re),Q=new nS(k,Re,q,Ie),pe=new oS(k,Q,Re,Ie,q),I=new rS(k,P,he),ue=new qy($),O=new wM(U,we,He,P,Ie,ue),ae=new XM(U,$),fe=new EM,Se=new DM(He),Ne=new Vy(U,we,y,pe,g,c),ge=new OM(U,pe,P),L=new qM(k,q,P,y),be=new Wy(k,He,q),se=new iS(k,He,q),q.programs=O.programs,U.capabilities=P,U.extensions=He,U.properties=$,U.renderLists=fe,U.shadowMap=ge,U.state=y,U.info=q}_!==fi&&(E=new lS(_,t.width,t.height,o,s,r));let le=new Cd(U,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=He.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=He.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(lt,ce,!1))},this.getSize=function(T){return T.set(lt,ce)},this.setSize=function(T,V,J=!0){if(le.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,ce=V,t.width=Math.floor(T*me),t.height=Math.floor(V*me),J===!0&&(t.style.width=T+"px",t.style.height=V+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(lt*me,ce*me).floor()},this.setDrawingBufferSize=function(T,V,J){lt=T,ce=V,me=J,t.width=Math.floor(T*J),t.height=Math.floor(V*J),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(_===fi){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,V,J,ee){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,V,J,ee),y.viewport(ie.copy(Fe).multiplyScalar(me).round())},this.getScissor=function(T){return T.copy(Ke)},this.setScissor=function(T,V,J,ee){T.isVector4?Ke.set(T.x,T.y,T.z,T.w):Ke.set(T,V,J,ee),y.scissor(De.copy(Ke).multiplyScalar(me).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){y.setScissorTest(at=T)},this.setOpaqueSort=function(T){Pe=T},this.setTransparentSort=function(T){Ve=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,J=!0){let ee=0;if(T){let j=!1;if(oe!==null){let ze=oe.texture.format;j=m.has(ze)}if(j){let ze=oe.texture.type,je=p.has(ze),We=Ne.getClearColor(),nt=Ne.getClearAlpha(),rt=We.r,xt=We.g,Mt=We.b;je?(M[0]=rt,M[1]=xt,M[2]=Mt,M[3]=nt,k.clearBufferuiv(k.COLOR,0,M)):(b[0]=rt,b[1]=xt,b[2]=Mt,b[3]=nt,k.clearBufferiv(k.COLOR,0,b))}else ee|=k.COLOR_BUFFER_BIT}V&&(ee|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),Ne.dispose(),fe.dispose(),Se.dispose(),$.dispose(),we.dispose(),pe.dispose(),Ie.dispose(),L.dispose(),O.dispose(),le.dispose(),le.removeEventListener("sessionstart",rn),le.removeEventListener("sessionend",Gt),xn.stop()};function Ae(T){T.preventDefault(),sd("WebGLRenderer: Context Lost."),F=!0}function Be(){sd("WebGLRenderer: Context Restored."),F=!1;let T=q.autoReset,V=ge.enabled,J=ge.autoUpdate,ee=ge.needsUpdate,j=ge.type;ne(),q.autoReset=T,ge.enabled=V,ge.autoUpdate=J,ge.needsUpdate=ee,ge.type=j}function ct(T){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pt(T){let V=T.target;V.removeEventListener("dispose",Pt),zt(V)}function zt(T){Wt(T),$.remove(T)}function Wt(T){let V=$.get(T).programs;V!==void 0&&(V.forEach(function(J){O.releaseProgram(J)}),T.isShaderMaterial&&O.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,J,ee,j,ze){V===null&&(V=Ye);let je=j.isMesh&&j.matrixWorld.determinantAffine()<0,We=Hi(T,V,J,ee,j);y.setMaterial(ee,je);let nt=J.index,rt=1;if(ee.wireframe===!0){if(nt=Q.getWireframeAttribute(J),nt===void 0)return;rt=2}let xt=J.drawRange,Mt=J.attributes.position,it=xt.start*rt,Ft=(xt.start+xt.count)*rt;ze!==null&&(it=Math.max(it,ze.start*rt),Ft=Math.min(Ft,(ze.start+ze.count)*rt)),nt!==null?(it=Math.max(it,0),Ft=Math.min(Ft,nt.count)):Mt!=null&&(it=Math.max(it,0),Ft=Math.min(Ft,Mt.count));let on=Ft-it;if(on<0||on===1/0)return;Ie.setup(j,ee,We,J,nt);let Zt,qt=be;if(nt!==null&&(Zt=Re.get(nt),qt=se,qt.setIndex(Zt)),j.isMesh)ee.wireframe===!0?(y.setLineWidth(ee.wireframeLinewidth*tt()),qt.setMode(k.LINES)):qt.setMode(k.TRIANGLES);else if(j.isLine){let wn=ee.linewidth;wn===void 0&&(wn=1),y.setLineWidth(wn*tt()),j.isLineSegments?qt.setMode(k.LINES):j.isLineLoop?qt.setMode(k.LINE_LOOP):qt.setMode(k.LINE_STRIP)}else j.isPoints?qt.setMode(k.POINTS):j.isSprite&&qt.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(He.get("WEBGL_multi_draw"))qt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let wn=j._multiDrawStarts,$e=j._multiDrawCounts,Lt=j._multiDrawCount,Nt=nt?Re.get(nt).bytesPerElement:1,z=$.get(ee).currentProgram.getUniforms();for(let _e=0;_e<Lt;_e++)z.setValue(k,"_gl_DrawID",_e),qt.render(wn[_e]/Nt,$e[_e])}else if(j.isInstancedMesh)qt.renderInstances(it,on,j.count);else if(J.isInstancedBufferGeometry){let wn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,$e=Math.min(J.instanceCount,wn);qt.renderInstances(it,on,$e)}else qt.render(it,on)};function Kt(T,V,J,ee){H!==null&&T.isNodeMaterial&&H.setObject(ee,T),Te===!0&&ue.setState(T,J,!1),T.transparent===!0&&T.side===qn&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,ri(T,V,ee),T.side=ui,T.needsUpdate=!0,ri(T,V,ee),T.side=qn):ri(T,V,ee)}this.compile=function(T,V,J=null){J===null&&(J=T),H!==null&&H.renderStart(T,V,J),x=Se.get(J),x.init(V),S.push(x),J.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(x.pushLight(j),j.castShadow&&x.pushShadow(j))}),T!==J&&T.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(x.pushLight(j),j.castShadow&&x.pushShadow(j))}),x.setupLights(),H!==null&&H.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,Te=ue.init(this.clippingPlanes,ye),Te===!0&&ue.setGlobalState(this.clippingPlanes,V),H!==null&&ge.render(x.state.shadowsArray,J,V);let ee=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ze=j.material;if(ze)if(Array.isArray(ze))for(let je=0;je<ze.length;je++){let We=ze[je];Kt(We,J,V,j),ee.add(We)}else Kt(ze,J,V,j),ee.add(ze)}),x=S.pop(),H!==null&&H.renderEnd(),ee},this.compileAsync=function(T,V,J=null){let ee=this.compile(T,V,J);return new Promise(j=>{function ze(){if(ee.forEach(function(je){let nt=$.get(je).currentProgram;(nt===void 0||nt.isReady())&&ee.delete(je)}),ee.size===0){j(T);return}setTimeout(ze,10)}He.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Dt=null;function fn(T){Dt&&Dt(T)}function rn(){xn.stop()}function Gt(){xn.start()}let xn=new U0;xn.setAnimationLoop(fn),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(T){Dt=T,le.setAnimationLoop(T),T===null?xn.stop():xn.start()},le.addEventListener("sessionstart",rn),le.addEventListener("sessionend",Gt),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(T,V);let J=le.enabled===!0&&le.isPresenting===!0,ee=E!==null&&(oe===null||J)&&E.begin(U,oe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,V,oe),x=Se.get(T,S.length),x.init(V),x.state.textureUnits=he.getTextureUnits(),S.push(x),Y.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),de.setFromProjectionMatrix(Y,$i,V.reversedDepth),ye=this.localClippingEnabled,Te=ue.init(this.clippingPlanes,ye),w=fe.get(T,R.length),w.init(),R.push(w),le.enabled===!0&&le.isPresenting===!0){let je=U.xr.getDepthSensingMesh();je!==null&&mn(je,V,-1/0,U.sortObjects)}mn(T,V,0,U.sortObjects),w.finish(),H!==null&&H.updateLights(x.state.lightsArray),U.sortObjects===!0&&w.sort(Pe,Ve),ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ke&&Ne.addToRenderList(w,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Te===!0&&ue.beginShadows();let j=x.state.shadowsArray;if(ge.render(j,T,V),Te===!0&&ue.endShadows(),(ee&&E.hasRenderPass())===!1){let je=w.opaque,We=w.transmissive;if(x.setupLights(),V.isArrayCamera){let nt=V.cameras;if(We.length>0)for(let rt=0,xt=nt.length;rt<xt;rt++){let Mt=nt[rt];$n(je,We,T,Mt)}ke&&Ne.render(T);for(let rt=0,xt=nt.length;rt<xt;rt++){let Mt=nt[rt];Tn(w,T,Mt,Mt.viewport)}}else We.length>0&&$n(je,We,T,V),ke&&Ne.render(T),Tn(w,T,V)}oe!==null&&D===0&&(he.updateMultisampleRenderTarget(oe),he.updateRenderTargetMipmap(oe)),ee&&E.end(U),T.isScene===!0&&T.onAfterRender(U,T,V),Ie.resetDefaultState(),K=-1,te=null,S.pop(),S.length>0?(x=S[S.length-1],he.setTextureUnits(x.state.textureUnits),Te===!0&&ue.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,H!==null&&H.renderEnd()};function mn(T,V,J,ee){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)x.pushLightProbeGrid(T);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(de)){ee&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);let je=pe.update(T),We=T.material;We.visible&&w.push(T,je,We,J,Le.z,null,V)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(de))){let je=pe.update(T),We=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Le.copy(je.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(Y)),Array.isArray(We)){let nt=je.groups;for(let rt=0,xt=nt.length;rt<xt;rt++){let Mt=nt[rt],it=We[Mt.materialIndex];it&&it.visible&&w.push(T,je,it,J,Le.z,Mt,V)}}else We.visible&&w.push(T,je,We,J,Le.z,null,V)}}let ze=T.children;for(let je=0,We=ze.length;je<We;je++)mn(ze[je],V,J,ee)}function Tn(T,V,J,ee){let{opaque:j,transmissive:ze,transparent:je}=T;x.setupLightsView(J),Te===!0&&ue.setGlobalState(U.clippingPlanes,J),ee&&y.viewport(ie.copy(ee)),j.length>0&&On(j,V,J),ze.length>0&&On(ze,V,J),je.length>0&&On(je,V,J),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function $n(T,V,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ee.id]===void 0){let it=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ee.id]=new hi(1,1,{generateMipmaps:!0,type:it?Qi:fi,minFilter:ki,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let ze=x.state.transmissionRenderTarget[ee.id],je=ee.viewport||ie;ze.setSize(je.z*U.transmissionResolutionScale,je.w*U.transmissionResolutionScale);let We=U.getRenderTarget(),nt=U.getActiveCubeFace(),rt=U.getActiveMipmapLevel();U.setRenderTarget(ze),U.getClearColor(ht),Qe=U.getClearAlpha(),Qe<1&&U.setClearColor(16777215,.5),U.clear(),ke&&Ne.render(J);let xt=U.toneMapping;U.toneMapping=Ki;let Mt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),Te===!0&&ue.setGlobalState(U.clippingPlanes,ee),On(T,J,ee),he.updateMultisampleRenderTarget(ze),he.updateRenderTargetMipmap(ze),He.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ft=0,on=V.length;Ft<on;Ft++){let Zt=V[Ft],{object:qt,geometry:wn,material:$e,group:Lt}=Zt;if($e.side===qn&&qt.layers.test(ee.layers)){let Nt=$e.side;$e.side=Nn,$e.needsUpdate=!0,Pn(qt,J,ee,wn,$e,Lt),$e.side=Nt,$e.needsUpdate=!0,it=!0}}it===!0&&(he.updateMultisampleRenderTarget(ze),he.updateRenderTargetMipmap(ze))}U.setRenderTarget(We,nt,rt),U.setClearColor(ht,Qe),Mt!==void 0&&(ee.viewport=Mt),U.toneMapping=xt}function On(T,V,J){let ee=V.isScene===!0?V.overrideMaterial:null;for(let j=0,ze=T.length;j<ze;j++){let je=T[j],{object:We,geometry:nt,group:rt}=je,xt=je.material;xt.allowOverride===!0&&ee!==null&&(xt=ee),We.layers.test(J.layers)&&Pn(We,V,J,nt,xt,rt)}}function Pn(T,V,J,ee,j,ze){H!==null&&j.isNodeMaterial&&H.setObject(T,j),T.onBeforeRender(U,V,J,ee,j,ze),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(U,V,J,ee,T,ze),j.transparent===!0&&j.side===qn&&j.forceSinglePass===!1?(j.side=Nn,j.needsUpdate=!0,U.renderBufferDirect(J,V,ee,j,T,ze),j.side=ui,j.needsUpdate=!0,U.renderBufferDirect(J,V,ee,j,T,ze),j.side=qn):U.renderBufferDirect(J,V,ee,j,T,ze),T.onAfterRender(U,V,J,ee,j,ze)}function ri(T,V,J){V.isScene!==!0&&(V=Ye);let ee=$.get(T),j=x.state.lights,ze=x.state.shadowsArray,je=j.state.version,We=O.getParameters(T,j.state,ze,V,J,x.state.lightProbeGridArray),nt=O.getProgramCacheKey(We),rt=ee.programs;ee.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,ee.fog=V.fog;let xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ee.envMap=we.get(T.envMap||ee.environment,xt),ee.envMapRotation=ee.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,rt===void 0&&(T.addEventListener("dispose",Pt),rt=new Map,ee.programs=rt);let Mt=rt.get(nt);if(Mt!==void 0){if(ee.currentProgram===Mt&&ee.lightsStateVersion===je)return _i(T,We),Mt}else We.uniforms=O.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,J,We),T.onBeforeCompile(We,U),Mt=O.acquireProgram(We,nt),rt.set(nt,Mt),ee.uniforms=We.uniforms;let it=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(it.clippingPlanes=ue.uniform),_i(T,We),ee.needsLights=Cn(T),ee.lightsStateVersion=je,ee.needsLights&&(it.ambientLightColor.value=j.state.ambient,it.lightProbe.value=j.state.probe,it.sunLights.value=j.state.sun,it.sunLightShadows.value=j.state.sunShadow,it.directionalLights.value=j.state.directional,it.directionalLightShadows.value=j.state.directionalShadow,it.spotLights.value=j.state.spot,it.spotLightShadows.value=j.state.spotShadow,it.rectAreaLights.value=j.state.rectArea,it.ltc_1.value=j.state.rectAreaLTC1,it.ltc_2.value=j.state.rectAreaLTC2,it.pointLights.value=j.state.point,it.pointLightShadows.value=j.state.pointShadow,it.hemisphereLights.value=j.state.hemi,it.sunShadowMatrix.value=j.state.sunShadowMatrix,it.sunShadowCascade.value=j.state.sunShadowCascade,it.directionalShadowMatrix.value=j.state.directionalShadowMatrix,it.spotLightMatrix.value=j.state.spotLightMatrix,it.spotLightMap.value=j.state.spotLightMap,it.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.lightProbeGrid=x.state.lightProbeGridArray.length>0,ee.currentProgram=Mt,ee.uniformsList=null,Mt}function Ai(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=uo.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function _i(T,V){let J=$.get(T);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Qn(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;v.setFromMatrixPosition(V.matrixWorld);for(let J=0,ee=T.length;J<ee;J++){let j=T[J];if(j.texture!==null&&j.boundingBox.containsPoint(v))return j}return null}function Hi(T,V,J,ee,j){V.isScene!==!0&&(V=Ye),he.resetTextureUnits();let ze=V.fog,je=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?V.environment:null,We=oe===null?U.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ot.workingColorSpace,nt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,rt=we.get(ee.envMap||je,nt),xt=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),it=!!J.morphAttributes.position,Ft=!!J.morphAttributes.normal,on=!!J.morphAttributes.color,Zt=Ki;ee.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Zt=U.toneMapping);let qt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wn=qt!==void 0?qt.length:0,$e=$.get(ee),Lt=x.state.lights;if(Te===!0&&(ye===!0||T!==te)){let Bt=T===te&&ee.id===K;ue.setState(ee,T,Bt)}let Nt=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Lt.state.version||$e.outputColorSpace!==We||j.isBatchedMesh&&$e.batching===!1||!j.isBatchedMesh&&$e.batching===!0||j.isBatchedMesh&&$e.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&$e.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&$e.instancing===!1||!j.isInstancedMesh&&$e.instancing===!0||j.isSkinnedMesh&&$e.skinning===!1||!j.isSkinnedMesh&&$e.skinning===!0||j.isInstancedMesh&&$e.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$e.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$e.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$e.instancingMorph===!1&&j.morphTexture!==null||$e.envMap!==rt||ee.fog===!0&&$e.fog!==ze||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ue.numPlanes||$e.numIntersection!==ue.numIntersection)||$e.vertexAlphas!==xt||$e.vertexTangents!==Mt||$e.morphTargets!==it||$e.morphNormals!==Ft||$e.morphColors!==on||$e.toneMapping!==Zt||$e.morphTargetsCount!==wn||!!$e.lightProbeGrid!=x.state.lightProbeGridArray.length>0)&&(Nt=!0):(Nt=!0,$e.__version=ee.version);let z=$e.currentProgram;Nt===!0&&(z=ri(ee,V,j),H&&ee.isNodeMaterial&&H.onUpdateProgram(ee,z,$e));let _e=!1,Ce=!1,ut=!1,Xe=z.getUniforms(),yt=$e.uniforms;if(y.useProgram(z.program)&&(_e=!0,Ce=!0,ut=!0),ee.id!==K&&(K=ee.id,Ce=!0),$e.needsLights){let Bt=Qn(x.state.lightProbeGridArray,j);$e.lightProbeGrid!==Bt&&($e.lightProbeGrid=Bt,Ce=!0)}if(_e||te!==T){y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Xe.setValue(k,"projectionMatrix",T.projectionMatrix),Xe.setValue(k,"viewMatrix",T.matrixWorldInverse);let In=Xe.map.cameraPosition;In!==void 0&&In.setValue(k,Ee.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&Xe.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Xe.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,Ce=!0,ut=!0)}if($e.needsLights&&(Lt.state.sunShadowMap.length>0&&Xe.setValue(k,"sunShadowMap",Lt.state.sunShadowMap,he),Lt.state.directionalShadowMap.length>0&&Xe.setValue(k,"directionalShadowMap",Lt.state.directionalShadowMap,he),Lt.state.spotShadowMap.length>0&&Xe.setValue(k,"spotShadowMap",Lt.state.spotShadowMap,he),Lt.state.pointShadowMap.length>0&&Xe.setValue(k,"pointShadowMap",Lt.state.pointShadowMap,he)),j.isSkinnedMesh){Xe.setOptional(k,j,"bindMatrix"),Xe.setOptional(k,j,"bindMatrixInverse");let Bt=j.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Xe.setValue(k,"boneTexture",Bt.boneTexture,he))}j.isBatchedMesh&&(Xe.setOptional(k,j,"batchingTexture"),Xe.setValue(k,"batchingTexture",j._matricesTexture,he),Xe.setOptional(k,j,"batchingIdTexture"),Xe.setValue(k,"batchingIdTexture",j._indirectTexture,he),Xe.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Xe.setValue(k,"batchingColorTexture",j._colorsTexture,he));let ln=J.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&I.update(j,J,z),(Ce||$e.receiveShadow!==j.receiveShadow)&&($e.receiveShadow=j.receiveShadow,Xe.setValue(k,"receiveShadow",j.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&V.environment!==null&&(yt.envMapIntensity.value=V.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=$M()),Ce){if(Xe.setValue(k,"toneMappingExposure",U.toneMappingExposure),$e.needsLights&&Ei(yt,ut),ze&&ee.fog===!0&&ae.refreshFogUniforms(yt,ze),ae.refreshMaterialUniforms(yt,ee,me,ce,x.state.transmissionRenderTarget[T.id]),$e.needsLights&&$e.lightProbeGrid){let Bt=$e.lightProbeGrid;yt.probesSH.value=Bt.texture,yt.probesMin.value.copy(Bt.boundingBox.min),yt.probesMax.value.copy(Bt.boundingBox.max),yt.probesResolution.value.copy(Bt.resolution)}uo.upload(k,Ai($e),yt,he)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(uo.upload(k,Ai($e),yt,he),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Xe.setValue(k,"center",j.center),Xe.setValue(k,"modelViewMatrix",j.modelViewMatrix),Xe.setValue(k,"normalMatrix",j.normalMatrix),Xe.setValue(k,"modelMatrix",j.matrixWorld),ee.uniformsGroups!==void 0){let Bt=ee.uniformsGroups;for(let In=0,oi=Bt.length;In<oi;In++){let Wi=Bt[In];L.update(Wi,z),L.bind(Wi,z)}}return z}function Ei(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Cn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(T,V,J){let ee=$.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),$.get(T.texture).__webglTexture=V,$.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let J=$.get(T);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,J=0){oe=T,re=V,D=J;let ee=null,j=!1,ze=!1;if(T){let We=$.get(T);if(We.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(k.FRAMEBUFFER,We.__webglFramebuffer),ie.copy(T.viewport),De.copy(T.scissor),Oe=T.scissorTest,y.viewport(ie),y.scissor(De),y.setScissorTest(Oe),K=-1;return}else if(We.__webglFramebuffer===void 0)he.setupRenderTarget(T);else if(We.__hasExternalTextures)he.rebindTextures(T,$.get(T.texture).__webglTexture,$.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let xt=T.depthTexture;if(We.__boundDepthTexture!==xt){if(xt!==null&&$.has(xt)&&(T.width!==xt.image.width||T.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(T)}}let nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ze=!0);let rt=$.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(rt[V])?ee=rt[V][J]:ee=rt[V],j=!0):T.samples>0&&he.useMultisampledRTT(T)===!1?ee=$.get(T).__webglMultisampledFramebuffer:Array.isArray(rt)?ee=rt[J]:ee=rt,ie.copy(T.viewport),De.copy(T.scissor),Oe=T.scissorTest}else ie.copy(Fe).multiplyScalar(me).floor(),De.copy(Ke).multiplyScalar(me).floor(),Oe=at;if(J!==0&&(ee=Z),y.bindFramebuffer(k.FRAMEBUFFER,ee)&&y.drawBuffers(T,ee),y.viewport(ie),y.scissor(De),y.setScissorTest(Oe),j){let We=$.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,We.__webglTexture,J)}else if(ze){let We=V;for(let nt=0;nt<T.textures.length;nt++){let rt=$.get(T.textures[nt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+nt,rt.__webglTexture,J,We)}}else if(T!==null&&J!==0){let We=$.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,J)}K=-1};function kn(T){let V=$.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=P.textureFormatReadable(T.format),V.__typeReadable=P.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,J,ee,j,ze,je,We=0){if(!(T&&T.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&je!==void 0&&(nt=nt[je]),nt){y.bindFramebuffer(k.FRAMEBUFFER,nt);try{let rt=T.textures[We],xt=rt.format,Mt=rt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We);let it=kn(rt);if(it.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-ee&&J>=0&&J<=T.height-j&&k.readPixels(V,J,ee,j,Me.convert(xt),Me.convert(Mt),ze)}finally{let rt=oe!==null?$.get(oe).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(T,V,J,ee,j,ze,je,We=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&je!==void 0&&(nt=nt[je]),nt)if(V>=0&&V<=T.width-ee&&J>=0&&J<=T.height-j){y.bindFramebuffer(k.FRAMEBUFFER,nt);let rt=T.textures[We],xt=rt.format,Mt=rt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We);let it=kn(rt);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.bufferData(k.PIXEL_PACK_BUFFER,ze.byteLength,k.STREAM_READ),k.readPixels(V,J,ee,j,Me.convert(xt),Me.convert(Mt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let on=oe!==null?$.get(oe).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,on);let Zt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await s0(k,Zt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ze),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ft),k.deleteSync(Zt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,J=0){let ee=Math.pow(2,-J),j=Math.floor(T.image.width*ee),ze=Math.floor(T.image.height*ee),je=V!==null?V.x:0,We=V!==null?V.y:0;he.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,je,We,j,ze),y.unbindTexture()},this.copyTextureToTexture=function(T,V,J=null,ee=null,j=0,ze=0){let je,We,nt,rt,xt,Mt,it,Ft,on,Zt=T.isCompressedTexture?T.mipmaps[ze]:T.image;if(J!==null)je=J.max.x-J.min.x,We=J.max.y-J.min.y,nt=J.isBox3?J.max.z-J.min.z:1,rt=J.min.x,xt=J.min.y,Mt=J.isBox3?J.min.z:0;else{let yt=Math.pow(2,-j);je=Math.floor(Zt.width*yt),We=Math.floor(Zt.height*yt),T.isDataArrayTexture?nt=Zt.depth:T.isData3DTexture?nt=Math.floor(Zt.depth*yt):nt=1,rt=0,xt=0,Mt=0}ee!==null?(it=ee.x,Ft=ee.y,on=ee.z):(it=0,Ft=0,on=0);let qt=Me.convert(V.format),wn=Me.convert(V.type),$e;V.isData3DTexture?(he.setTexture3D(V,0),$e=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(he.setTexture2DArray(V,0),$e=k.TEXTURE_2D_ARRAY):(he.setTexture2D(V,0),$e=k.TEXTURE_2D),y.activeTexture(k.TEXTURE0),y.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),y.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),y.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Lt=y.getParameter(k.UNPACK_ROW_LENGTH),Nt=y.getParameter(k.UNPACK_IMAGE_HEIGHT),z=y.getParameter(k.UNPACK_SKIP_PIXELS),_e=y.getParameter(k.UNPACK_SKIP_ROWS),Ce=y.getParameter(k.UNPACK_SKIP_IMAGES);y.pixelStorei(k.UNPACK_ROW_LENGTH,Zt.width),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Zt.height),y.pixelStorei(k.UNPACK_SKIP_PIXELS,rt),y.pixelStorei(k.UNPACK_SKIP_ROWS,xt),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let ut=T.isDataArrayTexture||T.isData3DTexture,Xe=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let yt=$.get(T),ln=$.get(V),Bt=$.get(yt.__renderTarget),In=$.get(ln.__renderTarget);y.bindFramebuffer(k.READ_FRAMEBUFFER,Bt.__webglFramebuffer),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let oi=0;oi<nt;oi++)ut&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$.get(T).__webglTexture,j,Mt+oi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$.get(V).__webglTexture,ze,on+oi)),k.blitFramebuffer(rt,xt,je,We,it,Ft,je,We,k.DEPTH_BUFFER_BIT,k.NEAREST);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||$.has(T)){let yt=$.get(T),ln=$.get(V);y.bindFramebuffer(k.READ_FRAMEBUFFER,N),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let Bt=0;Bt<nt;Bt++)ut?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,j,Mt+Bt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,j),Xe?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ln.__webglTexture,ze,on+Bt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ln.__webglTexture,ze),j!==0?k.blitFramebuffer(rt,xt,je,We,it,Ft,je,We,k.COLOR_BUFFER_BIT,k.NEAREST):Xe?k.copyTexSubImage3D($e,ze,it,Ft,on+Bt,rt,xt,je,We):k.copyTexSubImage2D($e,ze,it,Ft,rt,xt,je,We);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xe?T.isDataTexture||T.isData3DTexture?k.texSubImage3D($e,ze,it,Ft,on,je,We,nt,qt,wn,Zt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D($e,ze,it,Ft,on,je,We,nt,qt,Zt.data):k.texSubImage3D($e,ze,it,Ft,on,je,We,nt,qt,wn,Zt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ze,it,Ft,je,We,qt,wn,Zt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ze,it,Ft,Zt.width,Zt.height,qt,Zt.data):k.texSubImage2D(k.TEXTURE_2D,ze,it,Ft,je,We,qt,wn,Zt);y.pixelStorei(k.UNPACK_ROW_LENGTH,Lt),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt),y.pixelStorei(k.UNPACK_SKIP_PIXELS,z),y.pixelStorei(k.UNPACK_SKIP_ROWS,_e),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Ce),ze===0&&V.generateMipmaps&&k.generateMipmap($e),y.unbindTexture()},this.initRenderTarget=function(T){$.get(T).__webglFramebuffer===void 0&&he.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?he.setTextureCube(T,0):T.isData3DTexture?he.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?he.setTexture2DArray(T,0):he.setTexture2D(T,0),y.unbindTexture()},this.resetState=function(){re=0,D=0,oe=null,y.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var rh=class extends nr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new vn;e.deleteAttribute("uv");let t=new Ze({side:Nn}),i=new Ze,s=new Bi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new G(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Zo(e,i,6),o=new _n;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new G(e,mo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new G(e,mo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new G(e,mo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new G(e,mo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new G(e,mo(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new G(e,mo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function mo(n){return new la({color:0,emissive:16777215,emissiveIntensity:n})}var Ra=new C;function Gi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ra.copy(e),Ra[i]=0,Ra.normalize();let l=.5*a/(a+o),u=1-Ra.angleTo(n)/c;return Math.sign(Ra[t])===1?u*l:o/(a+o)+l+l*(1-u)}var un=class n extends vn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,u=new C(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new C,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=Gi(_,l,"z","y",r,i),f[M+1]=1-Gi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Gi(_,l,"z","y",r,i),f[M+1]=1-Gi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Gi(_,l,"x","z",r,e),f[M+1]=Gi(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[M+0]=1-Gi(_,l,"x","z",r,e),f[M+1]=1-Gi(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[M+0]=1-Gi(_,l,"x","y",r,e),f[M+1]=1-Gi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Gi(_,l,"x","y",r,e),f[M+1]=1-Gi(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var yn=(n,e,t)=>Math.min(t,Math.max(e,n));function $t(n){return Math.abs(n)<1e-10?0:n}function ZM(n,e=500){return"matrix3d("+$t(n[0])+","+$t(-n[1])+","+$t(n[2])+","+$t(n[3])+","+$t(n[4])+","+$t(-n[5])+","+$t(n[6])+","+$t(n[7])+","+$t(n[8])+","+$t(-n[9])+","+$t(n[10])+","+$t(n[11])+","+$t(n[12]*e)+","+$t(-n[13]*e)+","+$t(n[14]*e)+","+$t(n[15])+")"}function V0(n,e,t,i,s=500){let r=t/2,a=i/2,o=n*a;return`perspective(${o}px) translateZ(${o}px)`+ZM(e,s)+`translate(${r}px,${a}px)`}function H0(n,e=500){return"translate(-50%,-50%)matrix3d("+$t(n[0])+","+$t(n[1])+","+$t(n[2])+","+$t(n[3])+","+$t(-n[4])+","+$t(-n[5])+","+$t(-n[6])+","+$t(-n[7])+","+$t(n[8])+","+$t(n[9])+","+$t(n[10])+","+$t(n[11])+","+$t(n[12]*e)+","+$t(n[13]*e)+","+$t(n[14]*e)+","+$t(n[15])+")"}function W0(n,e,t){let i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*e[0]+s*e[1]+r*e[2])/a>.035}function X0({screenCenter:n,screenNormal:e,screenUp:t,width:i,height:s,fovDeg:r=33,lidWidth:a=3.04,lidHeight:o=1.98}){let c=Math.max(.5,(i||1440)/Math.max(1,s||900)),l=Math.tan(r*Math.PI/360),u=c<1.25?.9:.86,d=s<760?.82:.8,h=o*.5/(d*l),f=a*.5/(u*l*c),g=Math.max(h,f),_=-.055,m=[n[0]+t[0]*_,n[1]+t[1]*_,n[2]+t[2]*_];return{position:[m[0]+e[0]*g,m[1]+e[1]*g,m[2]+e[2]*g],target:m,up:[...t],fov:r,distance:g}}function q0({width:n,height:e,pointerX:t=0,pointerY:i=0,fovDeg:s=33,hingeProgress:r=1}){let a=Math.max(.55,(n||1440)/Math.max(1,e||900)),o=a<1.35?(1.35-a)*2.45:0,c=yn(t,-1,1),l=yn(i,-1,1),u=1-yn(r,0,1),d=[-.64+c*.26,2.26+l*.12+o*.24,5.78+o],h=[-.24+c*.26,2.98+l*.12+o*.22,5.56+o*.9],f=[.06,.82,-.2],g=[.06,.16,-.16];return{position:[d[0]+(h[0]-d[0])*u,d[1]+(h[1]-d[1])*u,d[2]+(h[2]-d[2])*u],target:[f[0]+(g[0]-f[0])*u,f[1]+(g[1]-f[1])*u,f[2]+(g[2]-f[2])*u],up:[0,1,0],fov:s}}function Pa(n,e){return 1-Math.exp(-Math.max(0,n)*Math.min(.1,Math.max(0,e)))}function dn(n,{rimColor:e="#f7e6c4",rimStrength:t=.06,rimPower:i=3.1}={}){if(!n||n.userData?.warmCraftApplied)return n;let s=Math.min(.075,t*.42),r=new Ge(e),a=`warm-craft-${r.getHexString()}-${s.toFixed(3)}-${i.toFixed(2)}`;return n.userData={...n.userData,warmCraftApplied:!0},n.customProgramCacheKey=()=>a,n.onBeforeCompile=o=>{o.uniforms.uCraftRimColor={value:r},o.uniforms.uCraftRimStrength={value:s},o.uniforms.uCraftRimPower={value:i},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uCraftRimColor;
        uniform float uCraftRimStrength;
        uniform float uCraftRimPower;`).replace("#include <dithering_fragment>",`{
          vec3 craftN = normalize(normal);
          vec3 craftV = normalize(vViewPosition);
          float craftRim = pow(1.0 - clamp(dot(craftN, craftV), 0.0, 1.0), uCraftRimPower);
          float skyBias = 0.36 + 0.64 * clamp(craftN.y * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor.rgb += uCraftRimColor * (craftRim * skyBias * uCraftRimStrength);
        }
        #include <dithering_fragment>`)},n}function hs(n,e,t=40){let i=e.map(([r,a])=>new xe(r,a)),s=new bs(i,t);return s.computeVertexNormals(),n(s)}var Y0=!1;function Z0(n=.024){if(Y0||!Tt?.dithering_fragment)return!1;Y0=!0;let e=Math.max(0,Math.min(.08,n)).toFixed(4);return Tt.dithering_fragment=`${Tt.dithering_fragment}
  {
    vec2 grainPx = floor(gl_FragCoord.xy);
    float grainA = fract(sin(dot(grainPx, vec2(12.9898, 78.233))) * 43758.5453);
    float grainB = fract(sin(dot(floor(grainPx * 0.5) + 17.0, vec2(39.3468, 11.1351))) * 24634.6345);
    float grainN = (grainA * 0.72 + grainB * 0.28) - 0.5;
    float grainLuma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
    float grainMid = 0.42 + 0.58 * (1.0 - abs(grainLuma * 2.0 - 1.0));
    gl_FragColor.rgb += grainN * ${e} * grainMid * gl_FragColor.a;
  }`,!0}function ts(n,e,t,i,{radius:s=.3,puff:r=.1,bulge:a=.05,sag:o=0,sagCenterX:c=0,waterfall:l=0,wrinkle:u=.014,segs:d=8,seed:h=1}={}){let f=Math.min(s,e*.45,t*.45,i*.45),g=new un(e,t,i,d,f),_=g.attributes.position,m=Math.max(.01,e/2),p=Math.max(.01,t/2),M=Math.max(.01,i/2);for(let b=0;b<_.count;b++){let v=_.getX(b),w=_.getY(b),x=_.getZ(b),R=Math.min(1,Math.abs(v)/m),S=Math.min(1,Math.abs(w)/p),E=Math.min(1,Math.abs(x)/M),U=Math.cos(R*Math.PI*.5)*Math.cos(E*Math.PI*.5),F=Math.cos(R*Math.PI*.5)*Math.cos(S*Math.PI*.5),H=Math.cos(E*Math.PI*.5)*Math.cos(S*Math.PI*.5),Z=Math.sign(w),N=Z*U*t*r,X=Math.sign(x)*F*i*a,re=Math.sign(v)*H*e*a*.6;if(o>0&&w>0){let ie=(v-c)/(m*.62),De=x/(M*.72);N-=o*t*Math.exp(-(ie*ie+De*De))}if(l>0&&x>M*.45&&w>-p*.2){let ie=(x-M*.45)/(M*.55);N-=ie*ie*l*t}let D=Math.max(R,E),oe=mi.smoothstep(D,.58,1),K=Math.sin(v*9.1+x*6.7+h)*Math.sin(x*10.3-v*4.9+h*2.1);N+=Z*K*u*t*oe;let te=Math.sin(w*12+(v+x)*3.1+h)*u*.35;re+=Math.sign(v)*te*e*.02*(1-E)*mi.smoothstep(R,.8,1),v+=re,w+=N,x+=X,_.setXYZ(b,v,w,x)}return g.computeVertexNormals(),n(g)}function J0(n,e,t,i,{seg:s=30,pinch:r=.08,crease:a=.06,seed:o=0,piping:c=!0}={}){let l=[],u=[],d=[],h=s;function f(m,p,M){let b=m*e/2*(1-r*(1-p*p)),v=p*t/2*(1-r*(1-m*m)),w=Math.pow(Math.max(0,(1-m*m)*(1-p*p)),.42),x=Math.exp(-(1-Math.abs(m)+(1-Math.abs(p)))*2.4),R=Math.atan2(p,m),S=Math.sin(R*16+o*1.7)*x,E=Math.sin(m*7.3+o)*Math.sin(p*6.1-o)*.35,U=M*(i/2)*(w+a*(S+E)*w*(1-w)*4);return[b,v,U]}for(let m of[1,-1]){let p=l.length/3;for(let M=0;M<=h;M++)for(let b=0;b<=h;b++){let v=b/h*2-1,w=M/h*2-1,x=f(v,w,m);l.push(x[0],x[1],x[2]),u.push(b/h,M/h)}for(let M=0;M<h;M++)for(let b=0;b<h;b++){let v=p+M*(h+1)+b,w=v+1,x=v+(h+1),R=x+1;m>0?d.push(v,w,R,v,R,x):d.push(v,R,w,v,x,R)}}let g=new en;g.setAttribute("position",new ft(l,3)),g.setAttribute("uv",new ft(u,2)),g.setIndex(d),g.computeVertexNormals(),n(g);let _=null;if(c){let m=[],M=[...Array.from({length:16},(b,v)=>[-1+2*v/16,-1]),...Array.from({length:16},(b,v)=>[1,-1+2*v/16]),...Array.from({length:16},(b,v)=>[1-2*v/16,1]),...Array.from({length:16},(b,v)=>[-1,1-2*v/16])];for(let[b,v]of M){let w=f(b,v,1);m.push(new C(w[0],w[1],0))}_=n(new Ji(new Xn(m,!0,"centripetal"),128,Math.max(.012,i*.04),6,!0))}return{geometry:g,pipingGeometry:_}}function es(n,e,{segments:t=64,radialSegments:i=14,rx:s=.1,ry:r=.06,closed:a=!1,thicknessAxis:o=new C(0,1,0),taper:c=null,profile:l="ellipse",capEnds:u=!0}={}){let d=[],h=[],f=[],g=t+1,_=new C,m=new C,p=new C,M=new C,b=o.clone().normalize();for(let x=0;x<g;x++){let R=a?x%t/t:x/t;e.getPointAt(Math.min(1,R),M),e.getTangentAt(Math.min(1,R),_).normalize(),m.crossVectors(_,b),m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize(),p.crossVectors(m,_).normalize();let S=c?c(R):1,E=Array.isArray(S)?S[0]:S,U=Array.isArray(S)?S[1]:S;for(let F=0;F<=i;F++){let H=F/i*Math.PI*2,Z=Math.cos(H),N=Math.sin(H);l==="ridge"&&(N>0?Z*=1-.58*Math.pow(N,1.25):N*=.55);let X=M.x+m.x*Z*s*E+p.x*N*r*U,re=M.y+m.y*Z*s*E+p.y*N*r*U,D=M.z+m.z*Z*s*E+p.z*N*r*U;d.push(X,re,D),h.push(x/t,F/i)}}let v=i+1;for(let x=0;x<t;x++)for(let R=0;R<i;R++){let S=x*v+R,E=(x+1)*v+R;f.push(S,E,S+1,E,E+1,S+1)}if(!a&&u)for(let[x,R]of[[0,!0],[t,!1]]){let S=d.length/3,E=x/t;e.getPointAt(E,M),d.push(M.x,M.y,M.z),h.push(E,.5);for(let U=0;U<i;U++){let F=x*v+U;R?f.push(S,F+1,F):f.push(S,F,F+1)}}let w=new en;return w.setAttribute("position",new ft(d,3)),w.setAttribute("uv",new ft(h,2)),w.setIndex(f),w.computeVertexNormals(),n(w)}function $0(n,e,{segU:t=26,segV:i=30,uvScale:s=[30,30],zones:r=8,zoneAxis:a="v"}={}){let o=[],c=[],l=[],u=[],d=new C;for(let f=0;f<=i;f++){let g=f/i;for(let _=0;_<=t;_++){let m=_/t;e(m,g,d),o.push(d.x,d.y,d.z),c.push(m*s[0],g*s[1]);let M=Math.floor((a==="v"?g:m)*r),b=M%2===0?1:.9,v=.9+.1*Math.sin(Math.PI*m);l.push(b*v,b*v,b,M%2===0?.97:.86)}}for(let f=0;f<i;f++)for(let g=0;g<t;g++){let _=f*(t+1)+g,m=_+1,p=_+t+1,M=p+1;u.push(_,m,M,_,M,p)}let h=new en;return h.setAttribute("position",new ft(o,3)),h.setAttribute("uv",new ft(c,2)),h.setAttribute("color",new ft(l,4)),h.setIndex(u),h.computeVertexNormals(),n(h)}function K0(n,e=!0,t={}){let i=new vt;i.name="studio-chair";let s=n(new bn({color:"#d7dade",roughness:.17,metalness:.96,clearcoat:.35,clearcoatRoughness:.12})),r=n(new bn({color:"#2a2b2f",roughness:.42,metalness:.08,clearcoat:.22,clearcoatRoughness:.4})),a=n(new Ze({color:"#1b1c1f",roughness:.55,metalness:.1})),o=n(new Ze({color:"#26272a",bumpMap:t.felt||null,bumpScale:.004,roughness:.78,metalness:.02})),c=n(new Ze({color:"#161719",roughness:.62,metalness:.05})),l=n(new Ze({color:"#45474c",roughness:.4,metalness:.35})),u=n(new Ze({color:"#e9ecef",roughness:.08,metalness:1})),d=n(new Ze({color:"#8d9198",roughness:.3,metalness:.9})),h=n(new Ze({color:"#3a3b40",map:t.pellicle||t.weave||null,vertexColors:!0,transparent:!0,side:qn,depthWrite:!1,roughness:.74,metalness:0})),f=(O,ae=i,fe=!0)=>(O.castShadow=e&&fe,O.receiveShadow=e,ae.add(O),O),g=O=>new Xn(O.map(ae=>new C(...ae)),!1,"centripetal"),_=new C(0,1,0),m=new C(1,0,0),p=new vt;p.name="studio-chair-base",i.add(p),f(new G(hs(n,[[0,.7],[.36,.7],[.46,.82],[.48,1.18],[.4,1.34],[.3,1.4],[0,1.4]],32),s),p);let M=g([[.3,1.1,0],[1.1,1.16,0],[2.2,.94,0],[3.02,.7,0]]),b=es(n,M,{segments:40,radialSegments:16,rx:.27,ry:.24,thicknessAxis:_,profile:"ridge",taper:O=>[1-.5*O,1-.42*O]}),v=n(new pt(.13,.15,.3,16)),w=n(new pt(.045,.045,.22,10)),x=n(new pt(.3,.3,.4,22,1,!1,0,Math.PI));x.rotateZ(Math.PI/2);let R=n(new pt(.255,.255,.11,26));R.rotateZ(Math.PI/2);let S=n(new pt(.12,.12,.118,18));S.rotateZ(Math.PI/2);for(let O=0;O<5;O++){let ae=O*Math.PI*2/5+Math.PI/10,fe=f(new G(b,s),p);fe.rotation.y=ae;let Se=new C(3.02,0,0).applyAxisAngle(_,ae);f(new G(v,s),p).position.set(Se.x,.62,Se.z);let ge=new vt;ge.position.set(Se.x,0,Se.z),ge.rotation.y=ae+.55+O*.37,p.add(ge),f(new G(w,u),ge).position.set(0,.52,0),f(new G(x,r),ge).position.set(0,.27,-.13);for(let I of[-.115,.115])f(new G(R,c),ge).position.set(I,.255,-.13),f(new G(S,l),ge,!1).position.set(I,.255,-.13)}f(new G(n(new pt(.15,.15,2.5,20)),u)).position.y=2.55,[[.31,.28,1.24,.62],[.28,.255,1.8,.56],[.255,.235,2.32,.5]].forEach(([O,ae,fe,Se])=>{f(new G(n(new pt(ae,O,Se,24)),a)).position.y=fe});let E=f(new G(ts(n,1.95,.52,2.35,{radius:.16,puff:.03,bulge:.04,wrinkle:0,segs:4}),r));E.name="studio-chair-mechanism",E.position.set(0,3.98,.15),f(new G(n(new un(1.55,.18,1.7,3,.06)),a)).position.set(0,3.66,.05);let F=new pt(.33,.3,.3,48,1);{let O=F.attributes.position;for(let ae=0;ae<O.count;ae++){let fe=O.getX(ae),Se=O.getZ(ae);if(Math.hypot(fe,Se)>.2){let ge=Math.atan2(Se,fe),Ne=1+.05*(Math.cos(ge*24)>0?1:-.4);O.setX(ae,fe*Ne),O.setZ(ae,Se*Ne)}}F.computeVertexNormals()}let H=f(new G(n(F),o));H.name="studio-chair-tension-knob",H.rotation.x=Math.PI/2+.35,H.position.set(0,3.58,1.18);let Z=f(new G(n(new pt(.2,.2,.02,24)),l),i,!1);Z.rotation.x=Math.PI/2+.35,Z.position.set(0,3.53,1.33);let N=f(new G(ts(n,.78,.09,.3,{radius:.04,puff:.1,bulge:0,wrinkle:0,segs:3}),r));N.position.set(-1.32,3.96,.85),N.rotation.set(0,.22,-.12);for(let[O,ae,fe,Se,ue]of[[-1,3.86,-.25,.85,.13],[1,3.88,-.05,.62,.09]]){let ge=f(new G(n(new pt(.045,.05,Se,12)),a));ge.rotation.z=Math.PI/2,ge.position.set(O*(.95+Se/2),ae,fe);let Ne=f(new G(O<0?n(new pt(ue,ue,.07,20)):n(new wi(ue,16,12)),o));Ne.position.set(O*(.98+Se),ae,fe),O<0&&(Ne.rotation.z=Math.PI/2)}let X=4.62,re=-1.78,D=2.54,oe=O=>1.98+.6*mi.smoothstep(O,0,.7)-.06*Math.pow(O,6),K=(O,ae)=>{let fe=(1-ae)*.16,Se=.07*O*O,ue=ae>.82?-Math.pow((ae-.82)/.18,2)*.3:0;return X+fe+Se+ue},te=O=>re+(D-re)*O,ie=[],De=18;for(let O=0;O<=De;O++){let ae=.04+O/De*.92;ie.push(new C(oe(ae),K(1,ae),te(ae)))}for(let O=1;O<10;O++){let ae=1-O/10*2;ie.push(new C(ae*(oe(1)-.18),K(ae,1)-.02,D+.08*(1-ae*ae)))}for(let O=De;O>=0;O--){let ae=.04+O/De*.92;ie.push(new C(-oe(ae),K(1,ae),te(ae)))}for(let O=1;O<10;O++){let ae=-1+O/10*2;ie.push(new C(ae*(oe(0)-.16),K(ae,0)+.02,re-.06*(1-ae*ae)))}let Oe=new Xn(ie,!0,"centripetal"),ht=f(new G(es(n,Oe,{segments:200,radialSegments:14,rx:.17,ry:.13,closed:!0,thicknessAxis:_}),r));ht.name="studio-chair-seat-frame";let Qe=f(new G(es(n,Oe,{segments:200,radialSegments:8,rx:.035,ry:.05,closed:!0,thicknessAxis:_}),a),i,!1);Qe.scale.set(.955,1,.96),Qe.position.set(0,.05,.015);let lt=new G($0(n,(O,ae,fe)=>{let Se=O*2-1,ue=.03+ae*.94,ge=oe(ue)-.12,Ne=.16*(1-Se*Se)*Math.sin(Math.PI*Math.min(1,ue*1.15));fe.set(Se*ge,K(Se,ue)+.02-Ne,te(ue))},{segU:28,segV:30,uvScale:[44,38],zones:8,zoneAxis:"v"}),h);lt.name="studio-chair-seat",lt.renderOrder=2,i.add(lt);for(let O of[-1,1])for(let[ae,fe]of[[-.85,.06],[1.15,.9]])f(new G(es(n,g([[O*.92,4.12,ae],[O*(oe(fe)*.6),4.28,(ae+te(fe))/2],[O*(oe(fe)-.12),K(1,fe)-.08,te(fe)+(fe<.5?.12:-.12)]]),{segments:18,radialSegments:10,rx:.11,ry:.075,thicknessAxis:_}),r));let ce=5.32,me=10.2,Pe=O=>1.7+.7*mi.smoothstep(O,.05,.86),Ve=.13,Fe=.62,Ke=.06,at=.32,de=O=>{let ae=Pe(O);if(O>1-Ve){let fe=(O-(1-Ve))/Ve;ae-=Fe*(1-Math.sqrt(Math.max(0,1-fe*fe)))}else if(O<Ke){let fe=(Ke-O)/Ke;ae-=at*(1-Math.sqrt(Math.max(0,1-fe*fe)))}return ae},Te=.4,ye=(O,ae,fe=new C)=>{let Se=ce+(me-ce)*ae,ue=-2.3-.95*ae*ae+.24*Math.sin(Math.PI*Math.min(1,ae*1.4))*(1-ae);return fe.set(O*de(ae),Se,ue+Te*O*O)},Y=new C(0,.22,1).normalize(),Ee=[],Le=26;for(let O=0;O<=Le;O++)Ee.push(ye(1,.005+O/Le*.99));for(let O=1;O<12;O++){let ae=1-O/12*2,fe=ye(ae,1);fe.y+=.05*(1-ae*ae),Ee.push(fe)}for(let O=Le;O>=0;O--)Ee.push(ye(-1,.005+O/Le*.99));for(let O=1;O<8;O++){let ae=-1+O/8*2,fe=ye(ae,0);fe.y-=.04*(1-ae*ae),Ee.push(fe)}let Ye=new Xn(Ee,!0,"centripetal"),ke=f(new G(es(n,Ye,{segments:240,radialSegments:14,rx:.21,ry:.115,closed:!0,thicknessAxis:Y}),r));ke.name="studio-chair-back-frame";let tt=[];for(let O=0;O<=Le;O++)tt.push(ye(.93,.03+O/Le*.94));for(let O=1;O<12;O++)tt.push(ye(.93-O/12*1.86,.97));for(let O=Le;O>=0;O--)tt.push(ye(-.93,.03+O/Le*.94));for(let O=1;O<8;O++)tt.push(ye(-.93+O/8*1.86,.03));f(new G(es(n,new Xn(tt,!0,"centripetal"),{segments:220,radialSegments:8,rx:.035,ry:.06,closed:!0,thicknessAxis:Y}),a),i,!1).position.z=-.04;let k=new G($0(n,(O,ae,fe)=>{let Se=(O*2-1)*.95,ue=.02+ae*.96;ye(Se,ue,fe),fe.z-=.08*(1-Se*Se)*Math.sin(Math.PI*ue)},{segU:26,segV:34,uvScale:[40,52],zones:8,zoneAxis:"v"}),h);k.name="studio-chair-mesh-back",k.renderOrder=2,i.add(k);let st=new vt;st.name="studio-chair-spine",i.add(st);for(let O of[-1,1]){let ae=ye(O*.62,0);f(new G(es(n,g([[ae.x,ae.y-.05,ae.z-.06],[O*.62,4.62,-2.32],[O*.34,4.12,-2.28],[0,3.98,-2.05]]),{segments:26,radialSegments:12,rx:.2,ry:.13,thicknessAxis:new C(0,.3,1),taper:fe=>[1-.15*fe,1]}),r),st);for(let fe of[.1,-.22]){let Se=f(new G(n(new pt(.05,.05,.05,6)),d),st,!1);Se.rotation.x=Math.PI/2-.2,Se.position.set(ae.x*.98,ae.y+fe,ae.z-.17)}}let He=f(new G(es(n,g([[0,3.98,-2.18],[0,3.97,-1.6],[0,3.99,-.95]]),{segments:12,radialSegments:12,rx:.36,ry:.15,thicknessAxis:_}),r),st);He.name="studio-chair-yoke",f(new G(ts(n,1.25,.34,.62,{radius:.13,puff:.05,bulge:.06,wrinkle:0,segs:4}),r),st).position.set(0,3.99,-2.12);for(let O of[-.36,-.12,.12,.36])f(new G(n(new pt(.045,.045,.04,6)),d),st,!1).position.set(O,4.18,-1.35);let y=new vt;y.name="studio-chair-lumbar",i.add(y);let q=.14,$=[];for(let O=0;O<=16;O++){let ae=-.98+O/16*1.96,fe=ye(ae,q);fe.z-=.24,$.push(fe)}f(new G(es(n,new Xn($),{segments:48,radialSegments:10,rx:.16,ry:.06,thicknessAxis:Y}),a),y);let he=new Fi;he.moveTo(0,-.34),he.bezierCurveTo(.34,-.4,.58,-.22,.56,.04),he.bezierCurveTo(.54,.34,.24,.46,0,.38),he.bezierCurveTo(-.22,.3,-.3,.1,-.26,-.08),he.bezierCurveTo(-.22,-.26,-.14,-.32,0,-.34);let we=n(new ii(he,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.04,bevelSegments:3,curveSegments:18}));we.center();let Re=new Ut,Q=new C,pe=new C;for(let O of[-1,1]){let ae=ye(O*.42,q+.03);Q.set(1,0,0),pe.crossVectors(Y,Q).normalize(),Re.makeBasis(Q,pe,Y);let fe=f(new G(we,r),y);fe.quaternion.setFromRotationMatrix(Re),fe.scale.set(O,1,1),fe.position.copy(ae).addScaledVector(Y,-.15);let Se=new pt(.17,.17,.12,28),ue=f(new G(n(Se),o),y);ue.quaternion.setFromRotationMatrix(Re),ue.rotateX(Math.PI/2),ue.position.copy(ae).addScaledVector(Y,-.4);let ge=f(new G(n(new pt(.09,.09,.125,20)),l),y,!1);ge.quaternion.copy(ue.quaternion),ge.position.copy(ue.position).addScaledVector(Y,-.005)}for(let O of[-1,1]){f(new G(es(n,g([[O*.5,3.99,-1.92],[O*1.8,3.94,-1.86],[O*2.74,4.06,-1.62],[O*2.98,4.62,-1.3]]),{segments:30,radialSegments:12,rx:.2,ry:.13,thicknessAxis:_}),r));let ae=f(new G(es(n,g([[O*2.98,4.56,-1.32],[O*3.04,5.4,-1.02],[O*3.08,6.3,-.62]]),{segments:20,radialSegments:14,rx:.2,ry:.12,thicknessAxis:m}),r));ae.name="studio-chair-arm-post";let fe=f(new G(ts(n,.08,.36,.16,{radius:.035,puff:0,bulge:.2,wrinkle:0,segs:3}),o));fe.position.set(O*3.22,5.86,-.8),fe.rotation.x=.4,f(new G(n(new pt(.22,.24,.12,22)),a)).position.set(O*3.08,6.36,-.56),f(new G(n(new un(.82,.1,2.45,3,.04)),r)).position.set(O*3.08,6.45,-.18);let ge=f(new G(ts(n,.92,.24,2.62,{radius:.11,puff:-.04,bulge:.03,wrinkle:0,segs:6}),o));ge.name="studio-chair-arm-pad",ge.position.set(O*3.08,6.6,-.15),ge.rotation.y=O*-.05}return{group:i,seat:lt,backMembrane:k}}function j0(n,{side:e=1,height:t=16.9,topY:i=6,baseZ:s=1.05,outerX:r=7.75,openInnerX:a=5.95,closedInnerX:o=.04,pleats:c=11,segX:l=72,segY:u=34,material:d,ringMaterial:h,ringCount:f=10,rodY:g=6.15}={}){let _=new vt;_.name=e>0?"studio-curtain-right":"studio-curtain-left";let m=n(new Vt(1,1,l,u)),p=m.attributes.position,M=m.attributes.uv,b=new G(m,d);b.name="studio-curtain-panel",b.renderOrder=3,b.frustumCulled=!1,_.add(b);let v=[],w=n(new Kr(.14,.026,8,18));for(let S=0;S<f;S++){let E=new G(w,h);E.rotation.y=Math.PI/2,_.add(E),v.push(E)}let x="";function R(S=0,E=0,U=1){let F=Math.min(1,Math.max(0,S)),H=F*F*(3-2*F),Z=a+(o-a)*H,N=Math.abs(r-Z),X=.1+.34*Math.min(1,Math.max(0,1-N/7.7)),re=.07*U*(1-.55*H);for(let D=0;D<p.count;D++){let oe=M.getX(D),K=M.getY(D),te=e>0?oe:1-oe,ie=1-K,De=te*c*Math.PI*2,Oe=mi.smoothstep(ie,0,.05),ht=.78+.34*ie,Qe=X*ht*(.5-.5*Math.cos(De))*(.55+.45*Oe),lt=Math.sin(E*.85+te*4.2+e*1.3)*Math.pow(ie,1.7),ce=Math.sin(E*1.9+te*11+ie*3)*.18*Math.pow(ie,2.2),me=e*(Z+(r-Z)*te)+e*re*.35*Math.pow(ie,2)*Math.sin(E*.62+te*2.4),Pe=i-ie*t+.05*Math.sin(De)*Math.pow(ie,6),Ve=s+Qe+re*(lt+ce);p.setXYZ(D,me,Pe,Ve)}p.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox();for(let D=0;D<v.length;D++){let oe=v.length===1?.5:D/(v.length-1);v[D].position.set(e*(Z+(r-Z)*oe),g,s)}return{innerX:Z,amp:X}}return R(0,0),{group:_,mesh:b,rings:v,rebuild:R,update({closure:S=0,time:E=0,breeze:U=1}={}){let F=`${S.toFixed(4)}:${U>0?E.toFixed(2):"still"}`;F!==x&&(x=F,R(S,E,U))}}}function Q0(n){function e(g,_,m,p=!0,M=!0){let b=new Uint8Array(g*_*4);for(let w=0;w<_;w++)for(let x=0;x<g;x++){let R=x/g,S=w/_,E=Math.sin(x*127.1+w*311.7)*43758.5453,U=E-Math.floor(E),F=m(R,S,x,w,U),H=(w*g+x)*4;b[H]=F[0],b[H+1]=F[1],b[H+2]=F[2],b[H+3]=F[3]}let v=n(new ir(b,g,_,pi));return v.wrapS=v.wrapT=p?Zi:ni,M&&(v.colorSpace=Yt),v.minFilter=p?ki:Mn,v.magFilter=Mn,v.generateMipmaps=p,v.needsUpdate=!0,v}let t=e(512,128,(g,_,m,p,M)=>{let b=Math.sin(g*5.2+_*2.8)*.026+Math.sin(g*12.4+_*6.5)*.008,v=Math.sin((_+b)*152+Math.sin(g*14+_*10)*1.7),x=234+Math.sin((_+b)*32+Math.sin(g*4.2)*1.15)*5.2+v*2.4+(M-.5)*5.5,R=Math.hypot((g-.68)*3.4,(_-.46)*.92);R<.22&&(x-=(1-R/.22)*(7+3.5*Math.sin(R*88)));let S=Math.max(180,Math.min(255,Math.round(x)));return[S,Math.round(S*.98),Math.round(S*.95),255]}),i=e(256,256,(g,_,m,p,M)=>{let b=Math.sin((m+p)*.95)*6+Math.sin((m-p)*.95)*5,v=(M-.5)*20,w=Math.max(165,Math.min(250,Math.round(218+b+v)));return[w,w,Math.min(255,w+2),255]});i.repeat.set(6,4);let s=e(256,256,(g,_,m,p,M)=>{let b=Math.sin(g*Math.PI*4)*Math.cos(_*Math.PI*4)*4,v=Math.max(210,Math.min(255,Math.round(240+b+(M-.5)*11)));return[v,v,Math.round(v*.99),255]});s.repeat.set(5,4);let r=e(128,128,(g,_,m,p,M)=>{let b=Math.sin(m*Math.PI*.5)*6.5,v=Math.sin(p*Math.PI*.5)*6.5,w=Math.max(195,Math.min(255,Math.round(230+b+v+(M-.5)*8)));return[w,w,Math.round(w*.98),255]});r.repeat.set(8,8);let a=e(128,128,(g,_,m,p,M)=>{let b=Math.sin(_*380)*2.5,v=Math.max(218,Math.min(255,Math.round(244+b+(M-.5)*10)));return[v,v,Math.round(v*.98),255]}),o=e(128,128,(g,_)=>{let m=(g-.5)*2,p=(_-.5)*2,M=Math.min(1,Math.hypot(m,p)),b=Math.pow(1-M*M,2.35);return[18,14,10,Math.round(b*255)]},!1,!1),c=e(128,128,(g,_,m,p,M)=>{let b=0;for(let x=0;x<3;x+=1){let R=Math.sin((x+1)*12.9898+Math.floor(m/9)*78.233)*43758.5453%1,S=m%9/9-Math.abs(R),E=p%9/9-Math.abs(R*7.31%1),U=Math.hypot(S,E);b+=Math.max(0,1-Math.abs(U-.32)*7.5)}let v=Math.sin(m*2.3+Math.sin(p*1.7)*2)*.5+.5,w=Math.max(150,Math.min(255,Math.round(206+b*16+v*9+(M-.5)*26)));return[w,Math.round(w*.985),Math.round(w*.965),255]});c.repeat.set(5,5);let l=e(128,128,(g,_,m,p,M)=>{let b=m%16/16,v=p%12/12,w=Math.abs(b-.5)*2,x=Math.cos((v+w*.5)*Math.PI*2)*.5+.5,R=Math.min(1,Math.abs(b-.5)*2.4),S=Math.max(140,Math.min(255,Math.round(190+x*46-R*R*22+(M-.5)*12)));return[S,S,S,255]});l.repeat.set(6,6);let u=e(64,64,(g,_,m,p)=>{let M=Math.abs(m%8/8-.5)*2,b=Math.abs(p%8/8-.5)*2,v=Math.max(1-M*1.55,1-b*1.55),w=Math.max(0,Math.min(1,v*1.6)),x=Math.round(150+v*90);return[x,x,x,Math.round(70+w*185)]},!0,!1);u.repeat.set(26,30);let d=e(48,48,(g,_,m,p)=>{let M=m%6/6,b=p%4/4,v=Math.max(0,1-Math.abs(M-.5)*3.2),w=Math.max(0,1-Math.abs(b-.5)*4.4),x=Math.max(v,w*.85),R=v>.75?26:0,S=Math.round(118+x*96+R);return[S,S,Math.min(255,S+4),Math.round(40+Math.min(1,x*1.5)*215)]},!0,!1),h=e(128,128,(g,_,m,p,M)=>{let b=Math.sin(m*Math.PI*.5)*.5+.5,v=Math.sin(p*Math.PI*.5)*.5+.5,w=Math.max(0,Math.sin(p*.21+Math.sin(m*.05)*3))*.35,x=Math.min(1,b*.55+v*.55+w),R=Math.round(232+x*20+(M-.5)*6);return[R,R,Math.round(R*.985),Math.round(150+x*105)]},!0,!0);h.repeat.set(14,18);let f=e(128,64,(g,_,m,p,M)=>{let b=g*8%1,v=236,w=226,x=208;b>.12&&b<.22?(v=176,w=92,x=58):b>.3&&b<.33&&(v=52,w=58,x=72);let R=Math.sin(p*Math.PI*.5)*6+(M-.5)*10;return[Math.max(0,Math.min(255,Math.round(v+R))),Math.max(0,Math.min(255,Math.round(w+R))),Math.max(0,Math.min(255,Math.round(x+R))),255]});return{wood:t,felt:i,plaster:s,linen:r,paper:a,contactShadow:o,boucle:c,knit:l,weave:u,pellicle:d,voile:h,stripe:f}}function oh(n,e){let t=e.indexOf(Math.max(...e)),i=n.attributes.position,s=n.attributes.normal,r=n.attributes.uv;if(!i||!s||!r)return n;for(let a=0;a<i.count;a++){let o=[i.getX(a),i.getY(a),i.getZ(a)],c=[Math.abs(s.getX(a)),Math.abs(s.getY(a)),Math.abs(s.getZ(a))],l=c.indexOf(Math.max(...c)),u=[0,1,2].find(d=>d!==t&&d!==l)??(t+1)%3;r.setXY(a,o[t]/Math.max(.05,e[t])+.5,o[u]/Math.max(.05,e[u])+.5)}return r.needsUpdate=!0,n}function em(n,e){let t=n(new Vt(1,1));return t.rotateX(-Math.PI/2),function(s,r,a,o,c,l,u=.28,d=0){let h=n(new Ln({map:e,transparent:!0,opacity:u,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),f=new G(t,h);return f.name="studio-contact-shadow",f.position.set(r,a+.002,o),f.rotation.y=d,f.scale.set(c,1,l),f.renderOrder=1,s.add(f),f}}function tm(n){let e=new vt;e.name="studio-volumetric-beams";let t={uTime:{value:0},uIntensity:{value:1},uFocusFade:{value:1},uColor:{value:new Ge("#fff0ce")}},i=n(new Dn({uniforms:t,transparent:!0,depthWrite:!1,blending:ro,blendEquation:di,blendSrc:cr,blendDst:ks,blendEquationAlpha:di,blendSrcAlpha:oo,blendDstAlpha:ks,side:qn,vertexShader:`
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
    `})),s=n(new Vt(3.8,12.5,1,1)),r=[{pos:[-5.6,3.8,-1.65],rot:[.06,.18,-.68],scale:[1,1,1]},{pos:[-4.8,3.4,.45],rot:[-.08,-.14,-.66],scale:[.85,.96,1]},{pos:[-5.2,4.1,-.65],rot:[.28,.42,-.67],scale:[.92,1.02,1]}];for(let a of r){let o=new G(s,i);o.position.set(...a.pos),o.rotation.set(...a.rot),o.scale.set(...a.scale),o.renderOrder=4,e.add(o)}return{group:e,update({time:a=0,evening:o=!1,lampOn:c=!0,focusMix:l=0,sunlight:u=1}){t.uTime.value=a;let d=.42*(.15+.85*Math.min(1,Math.max(0,u))),h=o?c?.22:.05:d;t.uIntensity.value=h,t.uFocusFade.value=Math.max(0,1-l*1.25),t.uColor.value.set(o?"#ffd394":"#f7e6c4"),e.visible=t.uFocusFade.value>.01}}}function ah(n,{count:e=150,min:t=[-5.4,.22,-2.6],max:i=[4.2,4.82,1.8],name:s="studio-dust-motes",sizeScale:r=1,drift:a=1,dayOpacity:o=.78,color:c="#fff4da"}={}){let l=new Float32Array(e*3),u=new Float32Array(e*3);for(let _=0;_<e;_++){let m=_*.6180339887%1,p=(_*.3819660113+.17)%1,M=(_*.7548776662+.43)%1;l[_*3]=t[0]+m*(i[0]-t[0]),l[_*3+1]=t[1]+p*(i[1]-t[1]),l[_*3+2]=t[2]+M*(i[2]-t[2]),u[_*3]=m*Math.PI*2,u[_*3+1]=(.55+p*.95)*r,u[_*3+2]=(.4+M*.8)*a}let d=n(new en);d.setAttribute("position",new ft(l,3)),d.setAttribute("aSeed",new ft(u,3));let h={uTime:{value:0},uPixelRatio:{value:1},uPointerWorld:{value:new C(0,-10,0)},uOpacity:{value:.72},uColor:{value:new Ge("#fff3d6")}},f=n(new Dn({uniforms:h,transparent:!0,depthWrite:!1,blending:ro,blendEquation:di,blendSrc:cr,blendDst:ks,blendEquationAlpha:di,blendSrcAlpha:oo,blendDstAlpha:ks,vertexShader:`
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform vec3 uPointerWorld;
      varying float vAlpha;

      void main() {
        float phase = aSeed.x;
        float sizeScale = aSeed.y;
        float speed = aSeed.z;

        vec3 p = position;
        p.x += sin(uTime * 0.32 * speed + phase) * 0.22 + cos(uTime * 0.17 + p.y) * 0.09;
        p.y += sin(uTime * 0.26 * speed + phase * 1.7) * 0.18;
        p.z += cos(uTime * 0.29 * speed + phase * 0.8) * 0.20;

        // Interactive curl/repulsion around cursor world projection
        vec3 toPoint = p - uPointerWorld;
        float dist = length(toPoint);
        float push = smoothstep(1.65, 0.05, dist);
        vec3 tangent = normalize(vec3(-toPoint.z, 0.35, toPoint.x) + vec3(0.0001));
        p += (normalize(toPoint + vec3(0.0, 0.001, 0.0)) * 0.34 + tangent * 0.26) * push;

        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = clamp((15.0 * sizeScale * uPixelRatio) / max(0.8, -mvPos.z), 1.5, 11.0);

        // Twinkle gently in sunbeams
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.3 * speed + phase * 3.1);
        vAlpha = twinkle * (1.0 + push * 0.45);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - vec2(0.5);
        float r = length(d) * 2.0;
        if (r > 1.0) discard;
        float core = pow(1.0 - r, 2.2);
        gl_FragColor = vec4(uColor, core * vAlpha * uOpacity * 0.48);
      }
    `})),g=new $r(d,f);return g.name=s,g.renderOrder=5,g.frustumCulled=!1,{points:g,update({time:_=0,dpr:m=1,pointerWorld:p=null,evening:M=!1,lampOn:b=!0,focusMix:v=0,sunlight:w=1}){h.uTime.value=_,h.uPixelRatio.value=m,p&&h.uPointerWorld.value.copy(p);let x=M?b?.52:.16:o,R=.18+.82*Math.min(1,Math.max(0,w));h.uOpacity.value=x*R*Math.max(0,1-v*1.3),h.uColor.value.set(M?"#ffd9a0":c),g.visible=h.uOpacity.value>.01}}}function nm(n,e){let t=new vt;t.name="studio-lamp";let i=n(new Ze({color:"#b6a995",roughness:.34,metalness:.74})),s=n(new Ze({color:"#7b5c42",roughness:.58,metalness:.05})),r=[new xe(0,0),new xe(.275,0),new xe(.285,.012),new xe(.278,.03),new xe(.165,.036),new xe(.155,.022),new xe(0,.022)],a=new G(n(new bs(r,48)),i);a.castShadow=e,a.receiveShadow=e,t.add(a);let o=[new xe(0,.022),new xe(.158,.022),new xe(.162,.044),new xe(.132,.062),new xe(.042,.072),new xe(.032,.145),new xe(0,.145)],c=new G(n(new bs(o,40)),s);c.castShadow=e,c.receiveShadow=e,t.add(c);let l=new Xn([new C(-.04,.12,-.02),new C(-.07,.86,-.04),new C(-.05,1.54,-.02),new C(.02,1.86,.02)]),u=new G(n(new Ji(l,32,.0155,14,!1)),i);u.castShadow=e,t.add(u);let d=new G(n(new pt(.026,.026,.062,20)),i);d.rotation.z=Math.PI/2,d.position.set(.02,1.86,.02),t.add(d);let h=new Xn([new C(-.12,1.89,-.03),new C(.02,1.86,.02),new C(.24,1.81,.11)]),f=new G(n(new Ji(h,20,.0115,12,!1)),i);f.castShadow=e,t.add(f);let g=new G(n(new pt(.018,.018,.068,16)),s);g.rotation.z=Math.PI/2-.16,g.position.set(-.14,1.895,-.038),t.add(g);let _=new vt;_.position.set(.25,1.79,.12),_.rotation.z=-.14,_.rotation.x=.1,t.add(_);let m=n(new bn({color:"#dfd6c7",roughness:.42,metalness:.02,transmission:.2,thickness:.12,clearcoat:.24,clearcoatRoughness:.28,emissive:new Ge("#ebd3ad"),emissiveIntensity:.16,side:qn})),p=[new xe(.052,.115),new xe(.098,.108),new xe(.168,.032),new xe(.248,-.082),new xe(.308,-.185),new xe(.314,-.196),new xe(.302,-.198),new xe(.24,-.086),new xe(.16,.028),new xe(.09,.102)],M=new G(n(new bs(p,48)),m);M.castShadow=e,M.receiveShadow=e,_.add(M);let b=n(new Ze({color:"#f5ede0",roughness:.5,emissive:new Ge("#ffd99c"),emissiveIntensity:.42,side:qn})),v=new G(n(new jo(.288,.27,40,1,!0)),b);v.position.y=-.052,_.add(v);let w=[new xe(0,.136),new xe(.022,.136),new xe(.02,.118),new xe(.068,.115),new xe(.072,.106),new xe(0,.106)],x=new G(n(new bs(w,32)),i);_.add(x);let R=n(new Ze({color:"#fff6e4",roughness:.28,emissive:new Ge("#ffcb7d"),emissiveIntensity:.95})),S=new G(n(new wi(.072,20,16)),R);S.scale.set(1,.88,1),S.position.set(0,-.055,0),_.add(S);let E=new vt;E.position.set(-.08,-.06,.06),_.add(E);let U=new G(n(new pt(.0042,.0042,.3,8)),i);U.position.y=-.15,E.add(U);let F=new G(n(new wi(.019,14,12)),i);F.scale.set(.82,1.42,.82),F.position.y=-.31,E.add(F);let H=0;return{group:t,hitMeshes:[a,c,u,f,M,x,S,F],pullChain(){H=1},setLit({lampOn:Z=!0,evening:N=!1}){m.emissiveIntensity=Z?N?.46:.16:0,b.emissiveIntensity=Z?N?.95:.42:0,R.emissiveIntensity=Z?N?1.85:.95:0,R.color.set(Z?"#fff6e4":"#c8c4bc")},update({time:Z=0,dt:N=.016}){H=Math.max(0,H-N*2.2);let X=Math.sin(Z*14)*H*.2;E.rotation.z=X,E.position.y=-.06-Math.sin(H*Math.PI)*.048}}}function im(n,e=!0,t=null){let i=new vt;i.name="studio-rubiks-cube";let s=.186,r=.1802,a=(s*2+r)/2,o=new vt;o.name="studio-rubiks-spinner",i.add(o);let c=new vt;c.position.y=a,o.add(c);let l=72,u=new Float32Array(l*3),d=new Float32Array(l*4),h=["#ffffff","#ffd23a","#e8352c","#ff8a1e","#22a35a","#2f6fe0"].map(L=>new Ge(L)),f=new Float32Array(l*3);for(let L=0;L<l;L++){let ne=L/l*Math.PI*2*3;d[L*4]=ne,d[L*4+1]=.55+L*.618%1*.65,d[L*4+2]=(L*.381+.2)%1*2-1,d[L*4+3]=.6+L*.754%1*.8;let le=h[L%h.length];f[L*3]=le.r,f[L*3+1]=le.g,f[L*3+2]=le.b}let g=n(new en);g.setAttribute("position",new ft(u,3)),g.setAttribute("aSeed",new ft(d,4)),g.setAttribute("aColor",new ft(f,3));let _={uProgress:{value:0},uPixelRatio:{value:1}},m=n(new Dn({uniforms:_,transparent:!0,depthWrite:!1,blending:ro,blendEquation:di,blendSrc:cr,blendDst:pa,blendEquationAlpha:di,blendSrcAlpha:oo,blendDstAlpha:ks,vertexShader:`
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
        vec3 pos = vec3(cos(ang) * r, ${a.toFixed(4)} + aSeed.z * 0.22 + sin(p * 3.14159) * 0.42 * aSeed.w - p * p * 0.3, sin(ang) * r);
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
    `})),p=new $r(g,m);p.name="studio-rubiks-sparkles",p.frustumCulled=!1,p.visible=!1,p.renderOrder=6,i.add(p);let M=n(new Ze({color:"#181b22",roughness:.44,metalness:.68})),b=n(new Ze({color:"#c4a26a",roughness:.3,metalness:.85})),v=new vt;v.name="studio-rubiks-core";let w=new G(n(new wi(.185,22,18)),M);v.add(w);let x=n(new pt(.022,.022,s*2.02,12)),R=n(new pt(.044,.044,.024,14));for(let L of[[0,0,0],[Math.PI/2,0,0],[0,0,Math.PI/2]]){let ne=new G(x,M);ne.rotation.set(L[0],L[1],L[2]),v.add(ne);for(let le of[-1,1]){let Ae=new G(R,b);Ae.rotation.set(L[0],L[1],L[2]),L[0]!==0?Ae.position.z=le*s*.62:L[2]!==0?Ae.position.x=le*s*.62:Ae.position.y=le*s*.62,v.add(Ae)}}c.add(v);let S=n(new bn({color:"#14161b",bumpMap:t||null,bumpScale:t?.0012:0,roughness:.33,metalness:.04,clearcoat:.34,clearcoatRoughness:.26,reflectivity:.55})),E=n(new un(r,r,r,4,.025)),U={white:"#f2f0e8",yellow:"#ecc014",red:"#bc2020",orange:"#e46012",green:"#14803a",blue:"#164fad"},F={};for(let[L,ne]of Object.entries(U))F[L]=n(new bn({color:ne,bumpMap:t||null,bumpScale:t?7e-4:0,roughness:.16,metalness:.02,clearcoat:.94,clearcoatRoughness:.08,ior:1.52,reflectivity:.68}));let H=.144,Z=.0062,N=n(new un(H,H,Z,3,.019)),X=n(new Vt(H+.008,H+.008)),re=n(new Ze({color:"#0b0c10",roughness:.58,metalness:.06})),D=n(new Kr(.026,.0032,8,20)),oe=n(new Ze({color:"#9aa3b2",roughness:.35,metalness:.55})),K=[{n:[0,1,0],color:"white"},{n:[0,-1,0],color:"yellow"},{n:[0,0,1],color:"red"},{n:[0,0,-1],color:"orange"},{n:[-1,0,0],color:"green"},{n:[1,0,0],color:"blue"}],te=new vt;te.name="studio-rubiks-cubies";let ie=new vt;ie.name="studio-rubiks-turn-pivot",c.add(te),c.add(ie);let De=[],Oe=[],ht=[];for(let L=-1;L<=1;L++)for(let ne=-1;ne<=1;ne++)for(let le=-1;le<=1;le++){if(L===0&&ne===0&&le===0)continue;let Ae=new vt;Ae.name=`cubie-${L}_${ne}_${le}`,Ae.position.set(L*s,ne*s,le*s);let Be={grid:[L,ne,le],home:[L,ne,le],node:Ae},ct=new G(E,S);ct.castShadow=e,ct.receiveShadow=e,ct.userData.cubieEntry=Be,Ae.add(ct),Oe.push(ct);for(let Pt of K){let[zt,Wt,Kt]=Pt.n;if(zt*L+Wt*ne+Kt*le<=0)continue;let Dt=new vt;Dt.position.set(zt*(r/2),Wt*(r/2),Kt*(r/2)),zt===1?Dt.rotation.y=Math.PI/2:zt===-1?Dt.rotation.y=-Math.PI/2:Wt===1?Dt.rotation.x=-Math.PI/2:Wt===-1?Dt.rotation.x=Math.PI/2:Kt===-1&&(Dt.rotation.y=Math.PI);let fn=new G(X,re);fn.position.z=5e-4,Dt.add(fn);let rn=new G(N,F[Pt.color]);if(rn.position.z=Z*.42,rn.castShadow=e,rn.receiveShadow=e,rn.userData.cubieEntry=Be,rn.userData.initialNormal=new C(zt,Wt,Kt),rn.userData.color=Pt.color,Dt.add(rn),Oe.push(rn),ht.push(rn),L===0&&ne===1&&le===0&&Pt.color==="white"){let Gt=new G(D,oe);Gt.position.z=Z*.95,Dt.add(Gt)}Ae.add(Dt)}te.add(Ae),De.push(Be)}let Qe=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],lt=["x","y","z"],ce=new bi,me=new Ut,Pe=new C,Ve=new C;function Fe([L,ne,le],Ae,Be){return Ae===0?[L,-Be*le,Be*ne]:Ae===1?[Be*le,ne,-Be*L]:[-Be*ne,Be*L,le]}function Ke(L,ne,le){ce.setFromAxisAngle(Qe[ne],le*(Math.PI/2));for(let Ae of L){Ae.grid=Fe(Ae.grid,ne,le),Ae.node.quaternion.premultiply(ce),me.makeRotationFromQuaternion(Ae.node.quaternion);let Be=me.elements;for(let ct of[0,1,2,4,5,6,8,9,10])Be[ct]=Math.round(Be[ct]);Ae.node.quaternion.setFromRotationMatrix(me),Ae.node.position.set(Ae.grid[0]*s,Ae.grid[1]*s,Ae.grid[2]*s)}}let at=[];function de(L,ne,le){let Ae=De.filter(Be=>Be.grid[L]===ne);Ke(Ae,L,le),at.push({axis:L,layer:ne,dir:le})}de(0,1,-1),de(1,1,-1),de(0,1,1),de(2,1,-1),de(1,1,1),de(0,-1,1);let Te=[{axis:1,layer:1,dir:-1},{axis:0,layer:1,dir:-1},{axis:2,layer:1,dir:-1},{axis:1,layer:1,dir:1},{axis:0,layer:-1,dir:1},{axis:2,layer:-1,dir:1},{axis:1,layer:-1,dir:1},{axis:0,layer:1,dir:1}],ye=0,Y=[],Ee=[],Le=null,Ye=0,ke={solving:!1,done:0,total:0,celebrate:0},tt=0,k=0,st=.3,He=.11,P=32,y=new C,q=new C,$=new C,he=new C,we=new bi;function Re(){if(Le||Y.length===0)return;let L=Y.shift(),ne=De.filter(le=>le.grid[L.axis]===L.layer);ie.rotation.set(0,0,0);for(let le of ne)ie.add(le.node);Le={axis:L.axis,layer:L.layer,dir:L.dir,duration:L.duration||st,solve:!!L.solve,subset:ne,elapsed:0}}function Q(){if(!Le)return;let{subset:L,axis:ne,dir:le}=Le;for(let Be of L)te.add(Be.node);ie.rotation.set(0,0,0),Ke(L,ne,le),c.position.y=a,c.rotation.set(0,0,0);let Ae=Le.solve;Le=null,Ae&&ke.solving&&(ke.done+=1,ke.done>=ke.total&&(ke.solving=!1,at.length=0,Ee.length=0,tt=o.rotation.y,k=Math.ceil(tt/(Math.PI*2)+.75)*Math.PI*2,ke.celebrate=1e-6))}function pe(L,ne,le,{record:Ae=!0,duration:Be=st,log:ct=!0}={}){return ke.solving||ke.celebrate>0||Y.length>=P||![0,1,2].includes(L)||![-1,0,1].includes(ne)||le!==1&&le!==-1?!1:(Y.push({axis:L,layer:ne,dir:le,duration:Be}),ct&&at.push({axis:L,layer:ne,dir:le}),Ae&&(Ee.push({axis:L,layer:ne,dir:le}),Ee.length>200&&Ee.shift(),Ye+=1),Le||Re(),!0)}function O(L){let ne=Math.abs(L.x),le=Math.abs(L.y),Ae=Math.abs(L.z);return ne>=le&&ne>=Ae?{axis:0,sign:L.x>=0?1:-1,strength:ne}:le>=ne&&le>=Ae?{axis:1,sign:L.y>=0?1:-1,strength:le}:{axis:2,sign:L.z>=0?1:-1,strength:Ae}}function ae(L,ne){return c.updateWorldMatrix(!0,!1),ne.copy(L),c.worldToLocal(ne)}function fe(L,ne){return c.updateWorldMatrix(!0,!1),c.getWorldQuaternion(we),ne.copy(L).applyQuaternion(we.invert())}function Se(L,ne){return c.updateWorldMatrix(!0,!1),c.getWorldQuaternion(we),ne.copy(L).applyQuaternion(we)}function ue(L){if(L?.object?.userData?.initialNormal&&L.object.userData.cubieEntry&&!Le){Ve.copy(L.object.userData.initialNormal).applyQuaternion(L.object.userData.cubieEntry.node.quaternion);let{axis:le,sign:Ae}=O(Ve),Be=L.altKey?Ae:-Ae;return{axis:le,layer:Ae,dir:Be}}if(L?.point){ae(L.point,Pe);let{axis:le,sign:Ae}=O(Pe),Be=L.altKey?Ae:-Ae;return{axis:le,layer:Ae,dir:Be}}let ne=Te[ye%Te.length];return ye+=1,ne}function ge(L,ne,le=null){ae(L,Pe);let Ae=O(Pe),Be=new C;if(Be.setComponent(Ae.axis,Ae.sign),ae(ne,q),$.copy(q).sub(Pe),$.addScaledVector(Be,-$.dot(Be)),$.length()<s*.12)return null;let ct=O($);if(ct.axis===Ae.axis)return null;let Pt=new C;Pt.setComponent(ct.axis,ct.sign),he.crossVectors(Be,Pt);let zt=O(he),Wt=le?.userData?.cubieEntry||null,Kt=Wt?Wt.grid[zt.axis]:Math.max(-1,Math.min(1,Math.round(Pe.getComponent(zt.axis)/s)));return{axis:zt.axis,layer:Kt,dir:zt.sign}}function Ne(){let L=new Map;for(let ne of ht){Ve.copy(ne.userData.initialNormal).applyQuaternion(ne.userData.cubieEntry.node.quaternion);let{axis:le,sign:Ae}=O(Ve),Be=`${le}:${Ae}`,ct=L.get(Be);if(ct&&ct!==ne.userData.color)return!1;L.set(Be,ne.userData.color)}return L.size===6}function I(){for(;Le;)Q(),Re();Y.length=0,Ee.length=0,at.length=0,Ye=0,ke.solving=!1,ke.done=0,ke.total=0,ke.celebrate=0,o.rotation.set(0,0,0),o.position.y=0,p.visible=!1;for(let L of De)te.add(L.node),L.grid=[...L.home],L.node.quaternion.identity(),L.node.position.set(L.grid[0]*s,L.grid[1]*s,L.grid[2]*s);ie.rotation.set(0,0,0),c.position.y=a,c.rotation.set(0,0,0)}function be(){let L=[];for(let le=at.length-1;le>=0;le-=1){let Ae=at[le],Be={axis:Ae.axis,layer:Ae.layer,q:-Ae.dir},ct=L[L.length-1];ct&&ct.axis===Be.axis&&ct.layer===Be.layer?(ct.q=((ct.q+Be.q)%4+4)%4,ct.q===3&&(ct.q=-1),ct.q===0&&L.pop()):L.push(Be)}let ne=[];for(let le of L)le.q===2?ne.push({axis:le.axis,layer:le.layer,dir:1},{axis:le.axis,layer:le.layer,dir:1}):ne.push({axis:le.axis,layer:le.layer,dir:le.q>0?1:-1});return ne}function se(){if(ke.solving||ke.celebrate>0)return!1;for(;Le;)Q(),Re();Y.length=0;let L=be();if(!L.length)return at.length=0,Ee.length=0,Ne()?(tt=o.rotation.y,k=Math.ceil(tt/(Math.PI*2)+.75)*Math.PI*2,ke.celebrate=1e-6,!0):!1;let ne=Math.max(.085,Math.min(.24,5.2/L.length));for(let le of L)Y.push({...le,duration:ne,solve:!0});return ke.solving=!0,ke.done=0,ke.total=L.length,Re(),!0}let Me=7;function Ie(){return Me=(Me*1103515245+12345)%2147483648,Me/2147483648}return{group:i,assembly:c,turnPivot:ie,hitMeshes:Oe,cubieCount:De.length,pitch:s,halfHeight:a,isTwisting:()=>!!(Le||Y.length>0||ke.solving||ke.celebrate>0),getSolveProgress:()=>({solving:ke.solving,done:ke.done,total:ke.total,celebrating:ke.celebrate>0}),solve:se,isSolved:Ne,getMoveCount:()=>Ye,getCubieGrids:()=>De.map(L=>[...L.grid]),getCenterWorld(L=new C){return c.updateWorldMatrix(!0,!1),c.getWorldPosition(L)},faceNormalWorldAt(L,ne=new C){ae(L,Pe);let{axis:le,sign:Ae}=O(Pe);return y.set(0,0,0).setComponent(le,Ae),Se(y,ne).normalize()},twist(L=null){let ne=ue(L);return pe(ne.axis,ne.layer,ne.dir)},twistMove(L,ne,le){return pe(L,ne,le)},twistFromDrag(L,ne,le=null){let Ae=ge(L,ne,le);return Ae?pe(Ae.axis,Ae.layer,Ae.dir):!1},resolveDragMove:ge,twistNotation(L,ne=!1,le=null){let Ae=String(L||"").toUpperCase(),Be={R:new C(1,0,0),L:new C(-1,0,0),U:new C(0,1,0),D:new C(0,-1,0),F:new C(0,0,1),B:new C(0,0,-1)}[Ae];if(!Be)return!1;let ct=le?Be.clone().applyQuaternion(le):Be.clone();fe(ct,y);let{axis:Pt,sign:zt}=O(y),Wt=(ne?1:-1)*zt;return pe(Pt,zt,Wt)},undo(){let L=Ee.pop();if(!L)return!1;if(Y.length>=P)return Ee.push(L),!1;Ye=Math.max(0,Ye-1);let ne=pe(L.axis,L.layer,-L.dir,{record:!1,log:!1});return ne&&at.pop(),ne},scramble(L=20){if(Le||Y.length||ke.solving||ke.celebrate>0)return!1;Ee.length=0,Ye=0;let ne=-1;for(let le=0;le<L;le+=1){let Ae=Math.floor(Ie()*3);Ae===ne&&(Ae=(Ae+1+Math.floor(Ie()*2))%3),ne=Ae;let Be=Ie()<.5?-1:1,ct=Ie()<.5?-1:1;pe(Ae,Be,ct,{record:!1,duration:He})}return!0},reset:I,update({dt:L=1/60,instant:ne=!1}={}){if(!Le&&Y.length>0&&Re(),ke.solving&&!ne&&(o.rotation.y+=L*.85,o.position.y=Math.min(.06,o.position.y+L*.25)),ke.celebrate>0)if(ne)ke.celebrate=0,o.rotation.y=0,o.position.y=0,p.visible=!1;else{ke.celebrate=Math.min(1,ke.celebrate+L/1.25);let zt=ke.celebrate;p.visible=zt<1,_.uProgress.value=zt;let Wt=1-Math.pow(1-zt,3);o.rotation.y=tt+(k-tt)*Wt,o.position.y=.06*(1-zt)+Math.sin(zt*Math.PI)*.16,zt>=1&&(ke.celebrate=0,o.rotation.y=0,o.position.y=0,p.visible=!1)}if(!Le)return;if(ne){for(;Le;)Q(),Re();return}Le.elapsed+=Math.max(0,L);let le=Math.min(1,Le.elapsed/Le.duration),Ae=1-Math.pow(1-le,3),Be=Math.sin(le*Math.PI)*Math.sin(le*Math.PI*2)*.042*(1-le),ct=Le.dir*(Math.PI/2)*(Ae+Be);ie.rotation.set(0,0,0),ie.rotation[lt[Le.axis]]=ct;let Pt=Math.sin(le*Math.PI);c.position.y=a+Pt*.008,c.rotation.z=Pt*Le.dir*.01,le>=1&&(Q(),Re())}}}var St=1024,Hs=St*.5,Id=207,Ld=213,Dd=222,Nd=71;function go(n){return n<=0?0:n>=255?255:n+.5|0}function Ud(n,e,t){let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}function sm(n,e,t,i,s,r,a,o,c=48){let l=2/r,u=a*Math.PI/180,d=o*Math.PI/180;n.beginPath();for(let h=0;h<=c;h+=1){let f=u+(d-u)*h/c,g=Math.cos(f),_=Math.sin(f),m=e+Math.sign(g)*Math.pow(Math.abs(g),l)*i,p=t+Math.sign(_)*Math.pow(Math.abs(_),l)*s;h===0?n.moveTo(m,p):n.lineTo(m,p)}}function JM(n,e,t,i,s,r){let a=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+a,t),n.lineTo(e+i-a,t),n.quadraticCurveTo(e+i,t,e+i,t+a),n.lineTo(e+i,t+s-a),n.quadraticCurveTo(e+i,t+s,e+i-a,t+s),n.lineTo(e+a,t+s),n.quadraticCurveTo(e,t+s,e,t+s-a),n.lineTo(e,t+a),n.quadraticCurveTo(e,t,e+a,t),n.closePath()}function KM(n,e,t,i){n.save(),e.save(),n.lineCap="round",n.lineJoin="round",e.lineCap="round",e.lineJoin="round";let s=218,r=208,a=4.2;n.strokeStyle="rgba(255, 255, 255, 0.88)",n.lineWidth=2.9;for(let[c,l]of[[11.5,78.5],[101.5,168.5],[191.5,258.5],[281.5,348.5]])sm(n,t,i,s,r,a,c,l,52),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.42)",n.lineWidth=1.65;for(let c of[45,135,225,315])sm(n,t,i,s+11,r+11,a,c-14,c+14,24),n.stroke();let o=174;n.strokeStyle="rgba(255, 255, 255, 0.72)",n.lineWidth=2.1;for(let[c,l]of[[10,40.5],[49.5,80],[100,130.5],[139.5,170],[190,220.5],[229.5,260],[280,310.5],[319.5,350]])n.beginPath(),n.arc(t,i,o,c*Math.PI/180,l*Math.PI/180),n.stroke();n.fillStyle="rgba(255, 255, 255, 0.72)";for(let c of[45,135,225,315]){let l=c*Math.PI/180;n.beginPath(),n.arc(t+Math.cos(l)*o,i+Math.sin(l)*o,2.1,0,Math.PI*2),n.fill()}for(let c of[-90,90])for(let l=-28;l<=28;l+=4){let u=Math.abs(l);if(u<=6)continue;let d=u===12||u===24,h=d?183.5:186,f=d?196:193,g=(c+l)*Math.PI/180;n.strokeStyle=d?"rgba(255, 255, 255, 0.66)":"rgba(255, 255, 255, 0.44)",n.lineWidth=d?1.65:1.25,n.beginPath(),n.moveTo(t+Math.cos(g)*h,i+Math.sin(g)*h),n.lineTo(t+Math.cos(g)*f,i+Math.sin(g)*f),n.stroke()}for(let c of[-1,1]){let l=i+c*r;n.strokeStyle="rgba(255, 255, 255, 0.86)",n.lineWidth=1.95,n.beginPath(),n.moveTo(t,l-10.5),n.lineTo(t+3.9,l),n.lineTo(t,l+10.5),n.lineTo(t-3.9,l),n.closePath(),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.60)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t,i+c*174),n.lineTo(t,i+c*187),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.82)",e.beginPath(),e.arc(t,l,2,0,Math.PI*2),e.fill()}for(let c of[-1,1]){let l=t+c*s;n.strokeStyle="rgba(255, 255, 255, 0.84)",n.lineWidth=1.95,n.beginPath(),n.moveTo(l-10.5,i),n.lineTo(l,i-3.7),n.lineTo(l+10.5,i),n.lineTo(l,i+3.7),n.closePath(),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.78)",e.beginPath(),e.arc(l,i,1.95,0,Math.PI*2),e.fill(),n.strokeStyle="rgba(255, 255, 255, 0.58)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t+c*174,i),n.lineTo(t+c*187,i),n.stroke();let u=n.createLinearGradient(t+c*236,i,t+c*304,i);u.addColorStop(0,"rgba(255, 255, 255, 0.76)"),u.addColorStop(1,"rgba(255, 255, 255, 0.56)"),n.strokeStyle=u,n.lineWidth=2.15,n.beginPath(),n.moveTo(t+c*236,i),n.lineTo(t+c*304,i),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.46)",n.lineWidth=1.35;for(let M of[262,286])n.beginPath(),n.moveTo(t+c*M,i-4.6),n.lineTo(t+c*M,i+4.6),n.stroke();let d=t+c*316;n.strokeStyle="rgba(255, 255, 255, 0.56)",n.lineWidth=1.5,n.beginPath(),n.arc(d,i,5.8,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.80)",n.beginPath(),n.arc(d,i,2.2,0,Math.PI*2),n.fill();let h=n.createLinearGradient(t+c*328,i,t+c*454,i);h.addColorStop(0,"rgba(255, 255, 255, 0.54)"),h.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),h.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=h,n.lineWidth=1.65,n.beginPath(),n.moveTo(t+c*328,i),n.lineTo(t+c*454,i),n.stroke();let f=t+c*470,g=238,_=c>0?Math.PI:0,m=16*Math.PI/180,p=n.createLinearGradient(t+c*232,i-70,t+c*232,i+70);p.addColorStop(0,"rgba(255, 255, 255, 0)"),p.addColorStop(.28,"rgba(255, 255, 255, 0.44)"),p.addColorStop(.5,"rgba(255, 255, 255, 0.18)"),p.addColorStop(.72,"rgba(255, 255, 255, 0.44)"),p.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=p,n.lineWidth=1.65,n.beginPath(),n.arc(f,i,g,_-m,_+m),n.stroke()}e.restore(),n.restore()}function jM(n,e,t,i,s,r){if(n.save(),e.save(),t.save(),i==="zh"){let a='500 158px "Songti SC", "STSong", "STKaiti", "Noto Serif CJK SC", serif';e.font=a,n.font=a,e.textAlign="center",n.textAlign="center",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let o=e.measureText("\u5510"),c=o.actualBoundingBoxAscent||122,l=o.actualBoundingBoxDescent||26,u=s-5,d=r-2+(c-l)*.5;n.strokeStyle="rgba(255, 255, 255, 0.94)",n.lineJoin="round",n.lineCap="round",n.lineWidth=5.2,n.strokeText("\u5510",u,d),e.fillStyle="#ffffff",e.strokeStyle="#ffffff",e.lineJoin="round",e.lineWidth=.95,e.fillText("\u5510",u,d),e.strokeText("\u5510",u,d),n.strokeStyle="rgba(255, 255, 255, 0.50)",n.lineWidth=1.5;for(let p of[-1,1])n.beginPath(),n.moveTo(s+p*11,r+104),n.lineTo(s+p*44,r+104),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,r+100.8),t.lineTo(s+3.2,r+104),t.lineTo(s,r+107.2),t.lineTo(s-3.2,r+104),t.closePath(),t.fill();let h=30,f=s+82,g=r+46;n.strokeStyle="rgba(255, 255, 255, 0.74)",n.lineWidth=1.75,JM(n,f,g,h,h,5.2),n.stroke();let _=f+h*.5,m=g+h*.5;n.strokeStyle="rgba(255, 255, 255, 0.62)",n.lineWidth=1.4,n.lineCap="square",n.beginPath(),n.moveTo(_,m-8.5),n.lineTo(_,m+8.5),n.moveTo(_-7.5,m-5.2),n.lineTo(_+7.5,m-5.2),n.moveTo(_-6.2,m),n.lineTo(_+6.2,m),n.moveTo(_-5.8,m+4.8),n.lineTo(_+5.8,m+4.8),n.moveTo(_-5.8,m+4.8),n.lineTo(_-5.8,m+8.5),n.moveTo(_+5.8,m+4.8),n.lineTo(_+5.8,m+8.5),n.stroke()}else{let a='500 124px "Sitka Text", "Didot", "Bodoni 72", "Iowan Old Style", "Palatino", Georgia, serif';e.font=a,n.font=a,e.textAlign="left",n.textAlign="left",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let o=["T","a","n","g"],c=[-3.2,4.6,4.2,0],l=o.map(b=>e.measureText(b).width),u=l.reduce((b,v)=>b+v,0)+c.slice(0,3).reduce((b,v)=>b+v,0),d=e.measureText("T"),h=e.measureText("g"),f=d.actualBoundingBoxAscent||86,g=h.actualBoundingBoxDescent||27,_=r+f*.34-g*.08,m=s-u*.5;n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineJoin="round",n.lineCap="round",n.lineWidth=4.4,e.fillStyle="#ffffff";for(let b=0;b<o.length;b+=1)n.strokeText(o[b],m,_),e.fillText(o[b],m,_),m+=l[b]+c[b];let p=Math.max(r+92,_+g+24);n.strokeStyle="rgba(255, 255, 255, 0.52)",n.lineWidth=1.5;for(let b of[-1,1])n.beginPath(),n.moveTo(s+b*10,p),n.lineTo(s+b*46,p),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,p-3.2),t.lineTo(s+3.2,p),t.lineTo(s,p+3.2),t.lineTo(s-3.2,p),t.closePath(),t.fill();let M=r-98;n.strokeStyle="rgba(255, 255, 255, 0.44)",n.lineWidth=1.45,n.beginPath(),n.moveTo(s-16,M+3),n.lineTo(s,M-1.8),n.lineTo(s+16,M+3),n.stroke()}t.restore(),e.restore(),n.restore()}function rm(n,e,t,i){for(let s=0;s<i;s+=1){let r=s*i;for(let a=0;a<i;a+=1){let o=a>1?a-2:0,c=a>0?a-1:0,l=a<i-1?a+1:i-1,u=a<i-2?a+2:i-1;e[r+a]=(n[r+o]+2*n[r+c]+2*n[r+a]+2*n[r+l]+n[r+u])*.125}}for(let s=0;s<i;s+=1){let r=(s>1?s-2:0)*i,a=(s>0?s-1:0)*i,o=s*i,c=(s<i-1?s+1:i-1)*i,l=(s<i-2?s+2:i-1)*i;for(let u=0;u<i;u+=1)t[o+u]=(e[r+u]+2*e[a+u]+2*e[o+u]+2*e[c+u]+e[l+u])*.125}}function Fd(n,e){return n.wrapS=ni,n.wrapT=ni,n.minFilter=ki,n.magFilter=Mn,n.anisotropy=8,e&&(n.colorSpace=Yt),n.needsUpdate=!0,n}function QM(n,e){let t=document.createElement("canvas");t.width=St,t.height=St;let i=t.getContext("2d",{willReadFrequently:!0}),s=document.createElement("canvas");s.width=St,s.height=St;let r=s.getContext("2d",{willReadFrequently:!0}),a=document.createElement("canvas");a.width=St,a.height=St;let o=a.getContext("2d",{willReadFrequently:!0});if(!i||!r||!o)return null;i.clearRect(0,0,St,St),r.clearRect(0,0,St,St),o.clearRect(0,0,St,St),KM(i,o,Hs,Hs),jM(i,r,o,n,Hs,Hs);let c=i.getImageData(0,0,St,St).data,l=r.getImageData(0,0,St,St).data,u=o.getImageData(0,0,St,St).data,d=St*St,h=new Float32Array(d),f=new Float32Array(d),g=new Float32Array(d),_=new Float32Array(d),m=new Float32Array(d),p=new Float32Array(d);for(let N=0;N<d;N+=1){let X=N*4,re=Math.min(1,(l[X+3]+u[X+3])/255),D=Math.max(0,c[X+3]/255-re*.9);h[N]=D,f[N]=re}rm(h,m,g,St),rm(f,m,_,St);for(let N=0;N<St;N+=1){let X=N-Hs,re=N*St;for(let D=0;D<St;D+=1){let oe=D-Hs,K=re+D,te=Math.hypot(oe,X),ie=(1-Ud(140,232,te))*3.8,De=h[K]*.62+g[K]*.38,Oe=f[K]*.56+_[K]*.44,ht=Math.max(0,_[K]-f[K]*.84)*.65,Qe=128-ie-Math.min(1,De+ht)*72+Oe*85;p[K]=Math.max(55,Math.min(215,Qe))}}let M=document.createElement("canvas");M.width=St,M.height=St;let b=M.getContext("2d"),v=document.createElement("canvas");v.width=St,v.height=St;let w=v.getContext("2d"),x=document.createElement("canvas");x.width=St,x.height=St;let R=x.getContext("2d");if(!b||!w||!R)return null;let S=b.createImageData(St,St),E=w.createImageData(St,St),U=R.createImageData(St,St),F=S.data,H=E.data,Z=U.data;for(let N=0;N<St;N+=1){let X=N-Hs,re=N>0?N-1:0,D=N<St-1?N+1:St-1,oe=N*St,K=X/180;for(let te=0;te<St;te+=1){let ie=te-Hs,De=te>0?te-1:0,Oe=te<St-1?te+1:St-1,ht=oe+te,Qe=ht*4,lt=Math.hypot(ie,X),ce=1-Ud(408,486,lt),me=p[ht],Pe=p[D*St+Oe]-p[re*St+De],Ve=Math.min(1,Math.hypot(p[oe+Oe]-p[oe+De],p[D*St+te]-p[re*St+te])/36),Fe=Math.min(1,h[ht]*.72+g[ht]*.56),Ke=f[ht],at=u[Qe+3]/255,de=Math.min(1,Math.max(Fe*1.12,_[ht]*1.2,Ke,Ve)),Te=Math.sin(te*127.1+N*311.7)*43758.5453,ye=(Te-Math.floor(Te)-.5)*2.6*Math.max(Fe,Ke*.5),Y=Id,Ee=Ld,Le=Dd;if(Fe>.001&&(Y-=Fe*34-ye,Ee-=Fe*32-ye,Le-=Fe*27-ye),Ke>.001){let P=Math.sin(K*1.6)*3.8;Y-=Ke*(44+P)-at*26-ye,Ee-=Ke*(42+P)-at*25.5-ye,Le-=Ke*(37+P)-at*23.5-ye}if(Pe<0){let P=Math.min(.38,-Pe/42*.38);Y+=(102-Y)*P,Ee+=(112-Ee)*P,Le+=(128-Le)*P}else if(Pe>0){let P=Math.min(.62,Pe/38*.62);Y+=(255-Y)*P,Ee+=(255-Ee)*P,Le+=(255-Le)*P}F[Qe]=go(Id+(Y-Id)*ce),F[Qe+1]=go(Ld+(Ee-Ld)*ce),F[Qe+2]=go(Dd+(Le-Dd)*ce);let Ye=(1-Ud(155,245,lt))*.16,ke=Math.min(1,de*.98+Ye)*ce;F[Qe+3]=go(ke*255);let tt=128+(me-128)*ce,k=go(tt);H[Qe]=k,H[Qe+1]=k,H[Qe+2]=k,H[Qe+3]=255;let st=Nd+Fe*86+Ke*28-at*34-Ve*42;st=Math.max(38,Math.min(156,st));let He=go(Nd+(st-Nd)*ce);Z[Qe]=He,Z[Qe+1]=He,Z[Qe+2]=He,Z[Qe+3]=255}}return b.putImageData(S,0,0),w.putImageData(E,0,0),R.putImageData(U,0,0),{map:Fd(e(new Rn(M)),!0),bumpMap:Fd(e(new Rn(v)),!1),roughnessMap:Fd(e(new Rn(x)),!1)}}function om({track:n=o=>o,hasBrowserDom:e=typeof document<"u",initialLanguage:t="en",lidCenterY:i=1.02,lidThick:s=.022,lidOuterOffset:r=.0063,onTextureLoad:a=()=>{}}={}){let o=t==="zh"?"zh":"en",c=new vt;c.name="studio-lid-emblem",c.position.set(0,i,-s-r);let l=e?QM("en",n):null,u=n(new Ze({color:l?"#ffffff":"#cfd5de",map:l?l.map:null,bumpMap:l?l.bumpMap:null,bumpScale:.0052,roughnessMap:l?l.roughnessMap:null,roughness:l?1:.28,metalness:.8,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),d=new G(n(new Vt(1.18,1.18)),u);d.name="studio-lid-crest-face",d.rotation.x=Math.PI,d.position.z=0,d.receiveShadow=!0,c.add(d);function h(g){o=g==="zh"?"zh":"en"}function f(){return o}return{lidEmblemGroup:c,lidCrestFace:d,hitMeshes:[d],setLanguage:h,getLanguage:f}}var Bn='"Songti SC", "STSong", "Noto Serif CJK SC", "STKaiti", serif',lm='"STKaiti", "Kaiti SC", "Songti SC", "STSong", "Noto Serif CJK SC", serif',am='"Baskerville", "Palatino Linotype", "Georgia", '+Bn,cm=[{id:"su-lv-zhi-wang",column:"literature",title:"\u7D20\u5C65\u4E4B\u5F80",subtitle:"\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91",author:"\u6728\u5FC3",publisher:"\u5E7F\u897F\u5E08\u8303\u5927\u5B66\u51FA\u7248\u793E \xB7 \u7406\u60F3\u56FD",year:"2007",pages:205,url:"https://book.douban.com/subject/1949679/",dimensions:{thickness:.28,height:2.18,depth:1.56},binding:{coverColor:"#eae3d2",backColor:"#e5ddca",spineColor:"#e7dfd0",pageTint:"#f7f2e7",headbandColors:["#8c7b65","#f5f0e6"],roughness:.84,metalness:.02,raisedBands:0},palette:{primary:"#eae3d2",secondary:"#fbf8f1",accent:"#8c7b65",ink:"#26231f"}},{id:"qiong-mei-ka-sui-xiang-lu",column:"literature",title:"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",subtitle:"\u6728\u5FC3\u4F5C\u54C1 \xB7 \u6563\u6587\u5C0F\u8BF4\u7CFB\u5217",author:"\u6728\u5FC3",publisher:"\u4E0A\u6D77\u4E09\u8054\u4E66\u5E97 \xB7 \u7406\u60F3\u56FD",year:"2020",pages:160,url:"https://zh.wikipedia.org/wiki/%E7%90%BC%E7%BE%8E%E5%8D%A1%E9%9A%8F%E6%83%B3%E5%BD%95",dimensions:{thickness:.25,height:2.18,depth:1.56},binding:{coverColor:"#2e4337",backColor:"#293c31",spineColor:"#2c4034",pageTint:"#f5efe2",headbandColors:["#d6ccb8","#2e4337"],roughness:.78,metalness:.05,raisedBands:0},palette:{primary:"#2e4337",secondary:"#223329",accent:"#e8e2d4",ink:"#e8e2d4"}},{id:"man-man-zou-xin-shang-a",column:"literature",title:"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",subtitle:"\u6731\u5149\u6F5C\u6563\u6587\u96C6",author:"\u6731\u5149\u6F5C",publisher:"\u4E2D\u56FD\u753B\u62A5\u51FA\u7248\u793E",year:"2015",pages:324,url:"https://zh.wikipedia.org/wiki/%E8%B0%88%E7%BE%8E",dimensions:{thickness:.36,height:2.22,depth:1.6},binding:{coverColor:"#f3efe6",backColor:"#ede8dc",spineColor:"#f1ede3",pageTint:"#f8f4ea",headbandColors:["#5b7065","#f3efe6"],roughness:.82,metalness:.01,raisedBands:0},palette:{primary:"#f3efe6",secondary:"#5b7065",accent:"#b63b2e",ink:"#262927"}},{id:"xiao-wang-zi",column:"literature",title:"\u5C0F\u738B\u5B50",subtitle:"Le Petit Prince \xB7 \u9A6C\u632F\u9A8B\u8BD1",author:"[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC",publisher:"\u4EBA\u6C11\u6587\u5B66\u51FA\u7248\u793E",year:"2003",pages:106,url:"https://book.douban.com/subject/1084336/",dimensions:{thickness:.22,height:2.14,depth:1.54},binding:{coverColor:"#436e99",backColor:"#385f86",spineColor:"#3d668f",pageTint:"#faf6ec",headbandColors:["#f2c94c","#436e99"],roughness:.74,metalness:.03,raisedBands:0},palette:{primary:"#436e99",secondary:"#294a6e",accent:"#f2c94c",ink:"#faf6ec"}},{id:"fa-lv-de-bei-lun",column:"literature",title:"\u6CD5\u5F8B\u7684\u6096\u8BBA",subtitle:"The Paradox of Law",author:"\u7F57\u7FD4",publisher:"\u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E \xB7 \u679C\u9EA6\u6587\u5316",year:"2023",pages:254,url:"https://www.goodreads.com/book/show/203774224",dimensions:{thickness:.32,height:2.38,depth:1.72},binding:{coverColor:"#1b3b42",backColor:"#163137",spineColor:"#19363d",pageTint:"#f4f2eb",headbandColors:["#c8a464","#1b3b42"],roughness:.68,metalness:.08,raisedBands:0},palette:{primary:"#1b3b42",secondary:"#132a30",accent:"#c8a464",ink:"#f0f3f2"}},{id:"huo-zhe",column:"literature",title:"\u6D3B\u7740",subtitle:"\u7CBE\u88C5\u7EAA\u5FF5\u7248",author:"\u4F59\u534E",publisher:"\u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E \xB7 \u65B0\u7ECF\u5178",year:"2017",pages:216,url:"https://book.douban.com/subject/4913064/",dimensions:{thickness:.29,height:2.2,depth:1.56},binding:{coverColor:"#181718",backColor:"#151415",spineColor:"#171617",pageTint:"#f5efe3",headbandColors:["#a82420","#d4af37"],roughness:.76,metalness:.1,raisedBands:0},palette:{primary:"#181718",secondary:"#232021",accent:"#d4af37",ink:"#a82420"}}];function hh(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var an=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`};function _o(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,c]of r)a.addColorStop(o,c);return a}function Ws(n,e,t,i,s,r={}){let{step:a=4,alpha:o=.045,light:c="#ffffff",dark:l="#000000",bumpAmp:u=7,slubs:d=36}=r,h=hh(s);n.save();for(let f=0;f<i;f+=a)n.fillStyle=f/a%2===0?c:l,n.globalAlpha=o*(.7+h()*.6),n.fillRect(0,f,t,1.2);for(let f=0;f<t;f+=a)n.fillStyle=f/a%2===0?l:c,n.globalAlpha=o*(.65+h()*.55),n.fillRect(f,0,1.2,i);for(let f=0;f<d;f++){n.fillStyle=h()>.45?c:l,n.globalAlpha=o*1.4;let g=h()>.35;n.fillRect(h()*t,h()*i,g?14+h()*34:1.5,g?1.5:14+h()*34)}if(n.restore(),e){e.save();for(let f=0;f<i;f+=a)e.fillStyle=an(128+(f/a%2===0?1:-1)*u*(.75+h()*.4)),e.fillRect(0,f,t,1.4);for(let f=0;f<t;f+=a)e.fillStyle=an(128+(f/a%2===0?-1:1)*u*.7),e.globalAlpha=.55,e.fillRect(f,0,1.4,i);e.restore()}}function ch(n,e,t,i,s,r="#cbbda4",a=!1){let o=hh(s);n.save();for(let c=0;c<(a?220:160);c++){let l=o()*t,u=o()*i;if(a)n.fillStyle=o()>.5?"#ffffff":"#0b1e33",n.globalAlpha=.022+o()*.025,n.beginPath(),n.arc(l,u,4+o()*14,0,Math.PI*2),n.fill();else{n.strokeStyle=r,n.globalAlpha=.08+o()*.12,n.lineWidth=.7+o()*.9;let d=o()*Math.PI*2,h=8+o()*24;n.beginPath(),n.moveTo(l,u),n.quadraticCurveTo(l+Math.cos(d+.4)*h*.5,u+Math.sin(d+.4)*h*.5,l+Math.cos(d)*h,u+Math.sin(d)*h),n.stroke()}}if(n.restore(),e){e.save();for(let c=0;c<260;c++)e.fillStyle=an(128+(o()-.5)*(a?22:12)),e.globalAlpha=.35,e.beginPath(),e.arc(o()*t,o()*i,a?3+o()*8:1.5+o()*4,0,Math.PI*2),e.fill();e.restore()}}function Bd(n,e,t,i,s,r,a,o=92){n.save(),a&&(n.fillStyle=a,n.fillRect(t,i,s,r)),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=1.6,n.strokeRect(t,i,s,r),n.strokeStyle="rgba(255,255,255,0.24)",n.lineWidth=1.1,n.strokeRect(t+1.5,i+1.5,s-3,r-3),n.restore(),e&&(e.fillStyle=an(o-14),e.fillRect(t-2,i-2,s+4,r+4),e.fillStyle=an(o),e.fillRect(t+1,i+1,s-2,r-2))}function ws(n,e,t,i,s,r=.24,a=.16,o=84){n.fillStyle=`rgba(0,0,0,${r})`,n.fillRect(t,s,i-t,2.2),n.fillStyle=`rgba(255,255,255,${a})`,n.fillRect(t,s+2.2,i-t,1.4),e&&(e.fillStyle=an(o),e.fillRect(t,s-.5,i-t,3.5))}function Yn(n,e,t,i,s,r,a={}){let{color:o="#222222",fontFamily:c=Bn,weight:l="600",step:u=r*1.14,bumpHeight:d=null}=a,h=s;for(let f of Array.from(t)){let g=f==="\uFF0C"||f==="\u3001"||f==="\u3002",_=f==="["||f==="\uFF3B",m=f==="]"||f==="\uFF3D",p=_||m,M=g?r*.72:p?r*.76:r,b=g?r*.3:0,v=g?-r*.22:0,w=(x,R)=>{x.save(),x.fillStyle=R,x.font=`${l} ${Math.round(M)}px ${c}`,x.textAlign="center",x.textBaseline="middle",p?(x.translate(i,h),x.rotate(Math.PI/2),x.fillText(_?"[":"]",0,0)):x.fillText(f,i+b,h+v),x.restore()};w(n,o),e&&d!==null&&w(e,an(d)),h+=g?u*.52:p?u*.68:u}return h}function vo(n,e,t,i,s,r,a="#b63b2e",o="#f6efe4",c=!0){let l=s/2;n.save(),n.fillStyle=c?a:o,n.fillRect(t-l,i-l,s,s),n.strokeStyle=a,n.lineWidth=Math.max(2,s*.07),n.strokeRect(t-l+1.5,i-l+1.5,s-3,s-3),n.fillStyle=c?o:a,n.font=`700 ${Math.round(s*(r.length>2?.34:.42))}px ${Bn}`,n.textAlign="center",n.textBaseline="middle",r.length===2?(n.fillText(r[0],t,i-s*.21),n.fillText(r[1],t,i+s*.23)):r.length===3?(n.fillText(r[0],t,i-s*.27),n.fillText(r[1],t-s*.2,i+s*.18),n.fillText(r[2],t+s*.2,i+s*.18)):n.fillText(r.slice(0,2),t,i),n.restore(),e&&(e.fillStyle=an(158),e.fillRect(t-l,i-l,s,s))}function lh(n,e,t,i,s,r="#f2c94c",a=186){let o=c=>{c.beginPath();for(let l=0;l<8;l++){let u=l*Math.PI/4-Math.PI/2,d=l%2===0?s:s*.26,h=t+Math.cos(u)*d,f=i+Math.sin(u)*d;l===0?c.moveTo(h,f):c.lineTo(h,f)}c.closePath()};n.save(),n.fillStyle=r,o(n),n.fill(),n.restore(),e&&a&&(e.save(),e.fillStyle=an(a),o(e),e.fill(),e.restore())}function hm(n,e,t,i,s,r,a=2.4,o=194){let c=(l,u)=>{l.save(),l.translate(t,i),l.strokeStyle=u,l.lineWidth=a,l.lineJoin="round";for(let d=0;d<3;d++)l.save(),l.rotate(d*Math.PI*2/3),l.beginPath(),l.moveTo(0,-s),l.lineTo(s*.866,s*.5),l.lineTo(s*.52,s*.5),l.lineTo(0,-s*.38),l.lineTo(-s*.26,s*.08),l.lineTo(-s*.44,-s*.22),l.closePath(),l.stroke(),l.restore();l.beginPath(),l.moveTo(0,-s*.28),l.lineTo(0,s*.34),l.moveTo(-s*.34,-s*.06),l.lineTo(s*.34,-s*.06),l.moveTo(-s*.34,-s*.06),l.lineTo(-s*.42,s*.14),l.lineTo(-s*.26,s*.14),l.closePath(),l.moveTo(s*.34,-s*.06),l.lineTo(s*.26,s*.14),l.lineTo(s*.42,s*.14),l.closePath(),l.stroke(),l.restore()};c(n,r),e&&o&&c(e,an(o))}function e2(n,e,t,i){let s=t/384,r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(18/384,"rgba(0,0,0,0.27)"),r.addColorStop(30/384,"rgba(255,255,255,0.04)"),r.addColorStop(.35,"rgba(255,255,255,0.11)"),r.addColorStop(.68,"rgba(0,0,0,0.03)"),r.addColorStop(356/384,"rgba(0,0,0,0.10)"),r.addColorStop(366/384,"rgba(0,0,0,0.28)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.save(),n.fillStyle=r,n.fillRect(0,0,t,i);let a=n.createLinearGradient(0,0,0,22);a.addColorStop(0,"rgba(0,0,0,0.24)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,t,22);let o=n.createLinearGradient(0,i-22,0,i);if(o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,0.26)"),n.fillStyle=o,n.fillRect(0,i-22,t,22),n.restore(),e){e.save(),e.globalAlpha=.72;for(let c of[18*s,t-18*s]){let l=e.createLinearGradient(c-8*s,0,c+8*s,0);l.addColorStop(0,"rgba(128,128,128,0)"),l.addColorStop(.5,an(82)),l.addColorStop(1,"rgba(128,128,128,0)"),e.fillStyle=l,e.fillRect(c-8*s,0,16*s,i)}e.restore()}}function t2(n,e,t,i){let s=t/720,r=34*s,a=43*s;n.save();let o=n.createLinearGradient(0,0,62*s,0);if(o.addColorStop(0,"rgba(0,0,0,0.16)"),o.addColorStop(.32,"rgba(255,255,255,0.05)"),o.addColorStop(34/62,"rgba(0,0,0,0.26)"),o.addColorStop(39/62,"rgba(0,0,0,0.32)"),o.addColorStop(44/62,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,62*s,i),n.strokeStyle="rgba(255,255,255,0.10)",n.lineWidth=2,n.strokeRect(2,2,t-4,i-4),n.strokeStyle="rgba(0,0,0,0.18)",n.strokeRect(t-3,0,3,i),n.restore(),e){e.save();let c=e.createLinearGradient(r-5*s,0,a+6*s,0);c.addColorStop(0,an(128)),c.addColorStop(.45,an(76)),c.addColorStop(.78,an(142)),c.addColorStop(1,an(128)),e.globalAlpha=.85,e.fillStyle=c,e.fillRect(r-5*s,0,a-r+11*s,i),e.restore()}}function um(n,e,t,i=384,s=1024){let r=i,a=s,o=r*.5,c=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.spineColor||"#333333",n.fillRect(0,0,r,a),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,a)),c==="su-lv-zhi-wang")Ws(n,e,r,a,"su-spine",{step:4,alpha:.055,light:"#fbf7ed",dark:"#9c8f78",bumpAmp:8,slubs:48}),ws(n,e,22,r-22,66,.16,.28,86),ws(n,e,22,r-22,80,.14,.24,88),ws(n,e,22,r-22,a-82,.16,.28,86),Bd(n,e,o-54,134,108,378,"#fbf8f1",94),n.strokeStyle="rgba(140,123,101,0.45)",n.lineWidth=1.2,n.strokeRect(o-46,142,92,362),Yn(n,e,"\u7D20\u5C65\u4E4B\u5F80",o,198,52,{color:"#24211d",weight:"600",step:74,bumpHeight:112}),Yn(n,e,"\u6728\u5FC3",o,610,38,{color:"#3b352e",weight:"500",step:52,bumpHeight:116}),vo(n,e,o,a-138,54,"\u7406\u60F3\u56FD","#8c7b65","#f7f3e9",!1);else if(c==="qiong-mei-ka-sui-xiang-lu"){Ws(n,e,r,a,"qiong-spine",{step:4,alpha:.05,light:"#577363",dark:"#15211a",bumpAmp:7,slubs:32}),ws(n,e,20,r-20,64,.34,.1,82),ws(n,e,20,r-20,78,.3,.1,84),ws(n,e,20,r-20,a-78,.34,.1,82);let l=_o(n,o-40,130,o+40,760,[[0,"#f3eee2"],[.45,"#dfd6c3"],[.75,"#f7f3e8"],[1,"#c8beaa"]]);n.strokeStyle=l,n.lineWidth=1.6,n.strokeRect(o-50,128,100,466),e&&(e.strokeStyle=an(188),e.lineWidth=2,e.strokeRect(o-50,128,100,466)),Yn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",o,178,46,{color:l,weight:"600",step:68,bumpHeight:196}),Yn(n,e,"\u6728\u5FC3",o,668,38,{color:l,weight:"500",step:52,bumpHeight:192}),n.strokeStyle=l,n.strokeRect(o-34,a-164,68,56),n.fillStyle=l,n.font=`600 22px ${Bn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u7406\u60F3\u56FD",o,a-136),e&&(e.fillStyle=an(190),e.fillRect(o-34,a-164,68,56))}else if(c==="man-man-zou-xin-shang-a"){ch(n,e,r,a,"man-spine","#cfc3ad",!1);let l=n.createLinearGradient(0,a*.66,0,a);l.addColorStop(0,"rgba(143,163,152,0)"),l.addColorStop(.5,"rgba(143,163,152,0.28)"),l.addColorStop(1,"rgba(91,112,101,0.46)"),n.fillStyle=l,n.beginPath(),n.moveTo(0,a*.74),n.quadraticCurveTo(r*.42,a*.68,r,a*.73),n.lineTo(r,a),n.lineTo(0,a),n.closePath(),n.fill(),n.strokeStyle="#33312e",n.lineWidth=4.2,n.beginPath(),n.moveTo(r*.46,566),n.quadraticCurveTo(r*.76,548,r+4,534),n.stroke(),n.fillStyle="#c9564c",n.beginPath(),n.arc(r*.62,552,6.5,0,Math.PI*2),n.fill(),Yn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",o,146,48,{color:"#242826",weight:"600",step:64,bumpHeight:146}),Yn(n,e,"\u6731\u5149\u6F5C",o,634,34,{color:"#46524c",weight:"500",step:46,bumpHeight:142}),vo(n,e,o,804,46,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),n.fillStyle="#4c5852",n.font=`500 21px ${Bn}`,n.textAlign="center",n.fillText("\u4E2D\u56FD\u753B\u62A5",o,a-86)}else if(c==="xiao-wang-zi"){let l=n.createLinearGradient(0,0,0,a);l.addColorStop(0,"#294a6e"),l.addColorStop(.55,"#436e99"),l.addColorStop(1,"#5382ad"),n.fillStyle=l,n.fillRect(0,0,r,a),ch(n,e,r,a,"prince-spine","#ffffff",!0),lh(n,e,o,98,22,"#f2c94c",188),lh(n,e,o-52,412,10,"#fae084",180),lh(n,e,o+48,728,12,"#f2c94c",182),Yn(n,e,"\u5C0F\u738B\u5B50",o,188,58,{color:"#faf6ec",weight:"700",step:80,bumpHeight:176}),Yn(n,e,"[\u6CD5]\u5723\u57C3\u514B\u82CF\u4F69\u91CC",o,462,29,{color:"#e8eef5",weight:"500",step:36,bumpHeight:164}),n.strokeStyle="#6da37a",n.lineWidth=3,n.beginPath(),n.moveTo(o,836),n.quadraticCurveTo(o-5,812,o,792),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(o,788,11,0,Math.PI*2),n.fill(),n.fillStyle="#faf6ec",n.font=`600 24px ${Bn}`,n.textAlign="center",n.fillText("\u4EBA\u6C11\u6587\u5B66",o,a-82)}else if(c==="fa-lv-de-bei-lun"){Ws(n,e,r,a,"law-spine",{step:4,alpha:.04,light:"#35646e",dark:"#0b1c20",bumpAmp:6,slubs:24});let l=_o(n,0,60,r,a-60,[[0,"#dec082"],[.4,"#b8914e"],[.7,"#ebd29b"],[1,"#9e7a3c"]]);n.fillStyle=l,n.fillRect(28,62,r-56,3),n.fillRect(28,72,r-56,1.5),n.fillRect(28,a-134,r-56,1.5),n.fillRect(28,a-62,r-56,3),e&&(e.fillStyle=an(194),e.fillRect(28,62,r-56,4),e.fillRect(28,a-62,r-56,4)),hm(n,e,o,146,46,l,2.8,198),Yn(n,e,"\u6CD5\u5F8B\u7684\u6096\u8BBA",o,268,54,{color:"#f0f3f2",weight:"700",step:74,bumpHeight:184}),Yn(n,e,"\u7F57\u7FD4\u8457",o,686,35,{color:l,weight:"600",step:48,bumpHeight:190}),n.strokeStyle=l,n.lineWidth=2,n.strokeRect(o-42,a-114,84,36),n.fillStyle=l,n.font=`700 22px ${Bn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u679C\u9EA6",o,a-96)}else if(c==="huo-zhe"){Ws(n,e,r,a,"huo-spine",{step:4,alpha:.045,light:"#3a3638",dark:"#070707",bumpAmp:7,slubs:30});let l=hh("huo-flecks-spine");for(let d=0;d<95;d++)n.fillStyle=l()>.35?"rgba(212,175,55,0.28)":"rgba(255,255,255,0.14)",n.fillRect(l()*r,l()*a,1.8,1.8);let u=_o(n,o-50,160,o+50,520,[[0,"#f6df86"],[.35,"#d4af37"],[.68,"#fff0ad"],[1,"#9e7a1c"]]);n.fillStyle=u,n.fillRect(36,74,r-72,2.4),n.fillRect(36,a-142,r-72,2),Yn(n,e,"\u6D3B\u7740",o,238,92,{color:u,fontFamily:lm,weight:"700",step:132,bumpHeight:214}),vo(n,e,o,536,62,"\u4F59\u534E","#a82420","#f6efe2",!0),n.fillStyle=u,n.font=`600 24px ${Bn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178",o,a-88),e&&(e.fillStyle=an(196),e.fillRect(o-42,a-104,84,28))}e2(n,e,r,a),n.restore()}function dm(n,e,t,i=720,s=1024){let r=i,a=s,o=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.coverColor||"#333333",n.fillRect(0,0,r,a),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,a)),o==="su-lv-zhi-wang"){Ws(n,e,r,a,"su-cover",{step:4,alpha:.055,light:"#fcf9f0",dark:"#9e9079",bumpAmp:8,slubs:95}),Bd(n,e,468,112,146,408,"#fbf8f1",92),n.strokeStyle="rgba(140,123,101,0.48)",n.lineWidth=1.4,n.strokeRect(479,123,124,386),Yn(n,e,"\u7D20\u5C65\u4E4B\u5F80",554,176,54,{color:"#221f1b",weight:"600",step:74,bumpHeight:112}),Yn(n,e,"\u6728\u5FC3",504,376,30,{color:"#5c5246",weight:"500",step:40,bumpHeight:114}),n.save();for(let c=0;c<11;c++){let l=(c-5)*2.1;n.strokeStyle=c%3===0?"rgba(38,35,31,0.42)":"rgba(38,35,31,0.78)",n.lineWidth=3.2-Math.abs(c-5)*.36,n.lineCap="round",n.beginPath(),n.moveTo(118,792+l*.8),n.bezierCurveTo(188,742+l,286,814+l*1.2,382-c*3,736+l*1.4),n.stroke()}n.restore(),ws(n,e,96,624,904,.14,.28,88),n.fillStyle="#6f6251",n.font=`500 20px ${Bn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91 \xB7 \u7406\u60F3\u56FD",98,944)}else if(o==="qiong-mei-ka-sui-xiang-lu"){Ws(n,e,r,a,"qiong-cover",{step:4,alpha:.05,light:"#577363",dark:"#142019",bumpAmp:7,slubs:72}),n.save(),n.fillStyle="#23352b",n.beginPath(),n.moveTo(42,792),n.quadraticCurveTo(280,768,r,786),n.lineTo(r,868),n.lineTo(42,868),n.closePath(),n.fill();for(let[l,u,d]of[[156,788,1.05],[238,782,.82],[312,780,.66]]){let h=(f,g,_)=>{f.strokeStyle=g,f.lineWidth=_,f.beginPath(),f.moveTo(l,u),f.lineTo(l,u-68*d),f.moveTo(l,u-38*d),f.lineTo(l-24*d,u-64*d),f.moveTo(l,u-46*d),f.lineTo(l+22*d,u-72*d),f.stroke()};h(n,"#1d2d24",3.2*d),e&&h(e,an(92),3.5*d)}n.restore(),ws(n,e,82,r-68,790,.34,.08,84),ws(n,e,82,r-68,868,.34,.08,84),Bd(n,e,452,114,168,434,"#26382e",88);let c=_o(n,452,114,620,548,[[0,"#f4efe3"],[.45,"#ded4bf"],[.75,"#f8f4ea"],[1,"#c5bba5"]]);n.strokeStyle=c,n.lineWidth=1.8,n.strokeRect(464,126,144,410),e&&(e.strokeStyle=an(192),e.lineWidth=2.2,e.strokeRect(464,126,144,410)),Yn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",556,174,48,{color:c,weight:"600",step:62,bumpHeight:198}),Yn(n,e,"\u6728\u5FC3",498,392,32,{color:c,weight:"500",step:44,bumpHeight:192}),n.fillStyle=c,n.font=`500 20px ${Bn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1 \xB7 \u7406\u60F3\u56FD",92,936)}else if(o==="man-man-zou-xin-shang-a"){ch(n,e,r,a,"man-cover","#cbbda3",!1);let c=[{yBase:660,c0:"rgba(154,173,164,0.34)",c1:"rgba(243,239,230,0)",pts:[[0,686],[180,610],[340,658],[520,586],[720,646]]},{yBase:748,c0:"rgba(112,135,124,0.44)",c1:"rgba(243,239,230,0.04)",pts:[[0,742],[145,692],[310,738],[470,668],[630,718],[720,696]]},{yBase:856,c0:"rgba(79,100,90,0.58)",c1:"rgba(91,112,101,0.16)",pts:[[0,838],[210,774],[410,826],[590,768],[720,812]]}];for(let l of c){let u=n.createLinearGradient(0,l.yBase-90,0,a);u.addColorStop(0,l.c0),u.addColorStop(1,l.c1),n.fillStyle=u,n.beginPath(),n.moveTo(0,a);for(let[d,h]of l.pts)n.lineTo(d,h);n.lineTo(r,a),n.closePath(),n.fill()}n.save(),n.strokeStyle="#2b2927",n.lineCap="round",n.lineWidth=6.5,n.beginPath(),n.moveTo(0,534),n.bezierCurveTo(106,512,204,456,332,392),n.stroke(),n.lineWidth=3.4,n.beginPath(),n.moveTo(148,492),n.quadraticCurveTo(212,526,278,516),n.moveTo(226,446),n.quadraticCurveTo(254,384,306,336),n.stroke();for(let[l,u,d]of[[132,496,9],[208,452,11],[274,516,8],[282,362,10],[334,390,11],[308,334,7.5]]){for(let h=0;h<5;h++){let f=h*Math.PI*2/5-.3;n.fillStyle=h%2===0?"#c95349":"#df7f76",n.beginPath(),n.arc(l+Math.cos(f)*d*.62,u+Math.sin(f)*d*.62,d*.48,0,Math.PI*2),n.fill()}n.fillStyle="#f4e3b2",n.beginPath(),n.arc(l,u,d*.22,0,Math.PI*2),n.fill()}n.restore(),Yn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",572,138,56,{color:"#222624",weight:"600",step:72,bumpHeight:146}),Yn(n,e,"\u6731\u5149\u6F5C\u6563\u6587\u96C6",498,198,28,{color:"#4d5c55",weight:"500",step:40,bumpHeight:140}),Yn(n,e,"\u6731\u5149\u6F5C\u8457",498,476,28,{color:"#39443f",weight:"500",step:38,bumpHeight:140}),vo(n,e,572,654,54,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),vo(n,e,498,672,42,"\u5149\u6F5C","#b63b2e","#f5efe6",!1)}else if(o==="xiao-wang-zi"){let c=n.createRadialGradient(r*.54,a*.42,40,r*.52,a*.48,a*.72);c.addColorStop(0,"#6393be"),c.addColorStop(.52,"#436e99"),c.addColorStop(1,"#274669"),n.fillStyle=c,n.fillRect(0,0,r,a),ch(n,e,r,a,"prince-cover","#ffffff",!0);for(let[g,_,m]of[[134,146,16],[242,98,9],[596,132,18],[634,284,11],[148,392,12],[588,526,14],[198,594,9]])lh(n,e,g,_,m,"#f2c94c",186);n.save(),n.fillStyle="#faf6ec",n.font=`700 84px ${Bn}`,n.textAlign="center",n.fillText("\u5C0F\u738B\u5B50",r*.53,224),n.fillStyle="#f5dc84",n.font=`italic 34px ${am}`,n.fillText("Le Petit Prince",r*.53,282),n.fillStyle="rgba(250,246,236,0.88)",n.font=`500 22px ${Bn}`,n.fillText("[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC \u8457 \xB7 \u9A6C\u632F\u9A8B \u8BD1",r*.53,328),e&&(e.fillStyle=an(178),e.font=`700 84px ${Bn}`,e.textAlign="center",e.fillText("\u5C0F\u738B\u5B50",r*.53,224)),n.restore();let l=n.createRadialGradient(r*.52,1120,120,r*.52,1160,440);l.addColorStop(0,"#e8dec3"),l.addColorStop(.65,"#c2c9b5"),l.addColorStop(1,"#8fa6a8"),n.fillStyle=l,n.beginPath(),n.arc(r*.52,1190,430,Math.PI*1.18,Math.PI*1.82),n.lineTo(r,a),n.lineTo(0,a),n.closePath(),n.fill();let u=342,d=766,h=478,f=782;n.fillStyle="#f2c94c",n.beginPath(),n.moveTo(u+6,d-88),n.bezierCurveTo(u+68,d-112,u+132,d-82,u+178,d-104),n.bezierCurveTo(u+138,d-68,u+76,d-86,u+8,d-74),n.closePath(),n.fill(),n.fillStyle="#4e8073",n.beginPath(),n.moveTo(u-14,d-82),n.lineTo(u+14,d-82),n.lineTo(u+26,d-20),n.lineTo(u-24,d-20),n.closePath(),n.fill(),n.strokeStyle="#273a4d",n.lineWidth=5,n.beginPath(),n.moveTo(u-7,d-20),n.lineTo(u-9,d+4),n.moveTo(u+7,d-20),n.lineTo(u+10,d+4),n.stroke(),n.fillStyle="#f5d9b8",n.beginPath(),n.arc(u,d-100,14,0,Math.PI*2),n.fill(),n.fillStyle="#f2c94c",n.beginPath(),n.arc(u-3,d-105,15,Math.PI*.9,Math.PI*2.15),n.arc(u+10,d-108,7,0,Math.PI*2),n.fill(),n.strokeStyle="#538262",n.lineWidth=3,n.beginPath(),n.moveTo(h,f),n.quadraticCurveTo(h-4,f-26,h+1,f-48),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(h+1,f-52,11,0,Math.PI*2),n.fill(),n.fillStyle="rgba(235,246,255,0.16)",n.strokeStyle="rgba(250,252,255,0.68)",n.lineWidth=2,n.beginPath(),n.moveTo(h-28,f+2),n.lineTo(h-28,f-52),n.arc(h,f-52,28,Math.PI,0),n.lineTo(h+28,f+2),n.fill(),n.stroke(),n.beginPath(),n.arc(h,f-82,4.5,0,Math.PI*2),n.stroke()}else if(o==="fa-lv-de-bei-lun"){Ws(n,e,r,a,"law-cover",{step:4,alpha:.042,light:"#356670",dark:"#0b1c20",bumpAmp:6,slubs:56});let c=_o(n,72,68,r-52,a-68,[[0,"#e5c889"],[.35,"#b68e4b"],[.68,"#f0d9a3"],[1,"#9b7638"]]),l=(u,d)=>{u.save(),u.strokeStyle=d,u.lineWidth=2.6,u.strokeRect(82,68,r-134,a-136),u.lineWidth=1.3,u.strokeRect(94,80,r-158,a-160);for(let h=164;h<=212;h+=24)u.beginPath(),u.arc(r*.525,558,h,-.35,Math.PI*.85),u.stroke(),u.beginPath(),u.arc(r*.525,558,h,Math.PI*1.05,Math.PI*1.82),u.stroke();u.restore()};l(n,c),e&&l(e,an(194)),n.save(),n.fillStyle="#f0f3f2",n.font=`700 80px ${Bn}`,n.textAlign="center",n.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214),e&&(e.fillStyle=an(184),e.font=`700 80px ${Bn}`,e.textAlign="center",e.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214)),n.fillStyle=c,n.font=`600 23px ${am}`,n.fillText("T H E   P A R A D O X   O F   L A W",r*.525,266),n.fillRect(r*.525-150,290,300,2),hm(n,e,r*.525,558,134,c,3.6,200),n.fillStyle="#f0f3f2",n.font=`600 34px ${Bn}`,n.fillText("\u7F57\u7FD4  \u8457",r*.525,846),n.fillStyle=c,n.font=`500 20px ${Bn}`,n.fillText("\u679C\u9EA6\u6587\u5316 \xB7 \u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E",r*.525,912),n.restore()}else if(o==="huo-zhe"){Ws(n,e,r,a,"huo-cover",{step:4,alpha:.048,light:"#3b3739",dark:"#060606",bumpAmp:7,slubs:68});let c=hh("huo-flecks-cover");for(let d=0;d<210;d++){n.fillStyle=c()>.32?"rgba(212,175,55,0.26)":"rgba(245,239,227,0.13)";let h=1.2+c()*1.8;n.fillRect(46+c()*(r-58),c()*a,h,h)}let l=_o(n,210,210,540,560,[[0,"#f8e38e"],[.3,"#d4af37"],[.62,"#fff3b8"],[.85,"#b88f22"],[1,"#e8c55a"]]),u=(d,h)=>{d.save(),d.fillStyle=h,d.font=`700 176px ${lm}`,d.textAlign="center",d.textBaseline="middle",d.fillText("\u6D3B",r*.52,292),d.fillText("\u7740",r*.52,482),d.restore()};u(n,l),e&&u(e,an(216)),vo(n,e,r*.52+136,548,68,"\u4F59\u534E","#a82420","#f5efe3",!0),n.fillStyle="rgba(212,175,55,0.82)",n.font=`500 22px ${Bn}`,n.textAlign="center",n.fillText("\u4F59\u534E \u8457 \xB7 \u7CBE\u88C5\u7EAA\u5FF5\u7248",r*.52,646),n.save(),n.strokeStyle=l,n.lineWidth=3.2,n.beginPath(),n.moveTo(84,774),n.quadraticCurveTo(r*.52,756,r-54,776),n.stroke();for(let d=1;d<=4;d++)n.globalAlpha=.45-d*.08,n.lineWidth=1.4,n.beginPath(),n.moveTo(104+d*16,776+d*18),n.quadraticCurveTo(r*.52,760+d*20,r-74-d*16,778+d*18),n.stroke();e&&(e.strokeStyle=an(202),e.lineWidth=3.6,e.beginPath(),e.moveTo(84,774),e.quadraticCurveTo(r*.52,756,r-54,776),e.stroke()),n.restore(),n.fillStyle=l,n.font=`600 22px ${Bn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178 \xB7 \u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E",r*.52,926)}t2(n,e,r,a),n.restore()}var fm=[{id:"moonmath-manual",column:"tech",title:"The MoonMath Manual",subtitle:"to zk-SNARKs \xB7 A Pen-and-Paper Introduction",author:"Mirco Richter et al.",publisher:"Least Authority",year:"2022",pages:229,url:"https://github.com/LeastAuthority/moonmath-manual",dimensions:{thickness:.31,height:2.5,depth:1.92},binding:{coverColor:"#111625",backColor:"#0e1320",spineColor:"#111625",pageTint:"#f4f6fa",headbandColors:["#5ec2c6","#111625"],roughness:.64,metalness:.1,raisedBands:0},palette:{primary:"#111625",secondary:"#8a99b8",accent:"#5ec2c6",ink:"#f4f6fa"}},{id:"applied-cryptography",column:"tech",title:"Applied Cryptography",subtitle:"Protocols, Algorithms, and Source Code in C",author:"Bruce Schneier",publisher:"Wiley",year:"1996",pages:784,url:"https://www.schneier.com/books/applied-cryptography/",dimensions:{thickness:.5,height:2.42,depth:1.88},binding:{coverColor:"#9e1b22",backColor:"#8b171d",spineColor:"#981920",pageTint:"#f6f2e8",headbandColors:["#f5c242","#9e1b22"],roughness:.58,metalness:.06,raisedBands:0},palette:{primary:"#9e1b22",secondary:"#1f1416",accent:"#f5c242",ink:"#ffffff"}},{id:"intro-linear-algebra",column:"tech",title:"Introduction to Linear Algebra",subtitle:"Fifth Edition",author:"Gilbert Strang",publisher:"Wellesley-Cambridge Press",year:"2016",pages:584,url:"https://math.mit.edu/linearalgebra/",dimensions:{thickness:.42,height:2.4,depth:1.86},binding:{coverColor:"#1d4e89",backColor:"#184275",spineColor:"#1b4980",pageTint:"#f8f7f2",headbandColors:["#2e9e5b","#ffffff"],roughness:.66,metalness:.04,raisedBands:0},palette:{primary:"#1d4e89",secondary:"#2e9e5b",accent:"#d64045",ink:"#ffffff"}},{id:"graduate-applied-crypto",column:"tech",title:"A Graduate Course in Applied Cryptography",subtitle:"Version 0.6",author:"Dan Boneh & Victor Shoup",publisher:"Stanford & NYU",year:"2023",pages:1116,url:"https://toc.cryptobook.us/",dimensions:{thickness:.56,height:2.52,depth:1.96},binding:{coverColor:"#f4f1ea",backColor:"#eeeae0",spineColor:"#7a1c1c",pageTint:"#f7f4ec",headbandColors:["#7a1c1c","#d4af37"],roughness:.72,metalness:.08,raisedBands:4},palette:{primary:"#f4f1ea",secondary:"#7a1c1c",accent:"#d4af37",ink:"#221b18"}},{id:"security-engineering",column:"tech",title:"Security Engineering",subtitle:"A Guide to Building Dependable Distributed Systems \xB7 3rd Ed.",author:"Ross Anderson",publisher:"Wiley",year:"2020",pages:1232,url:"https://www.cl.cam.ac.uk/archive/rja14/book.html",dimensions:{thickness:.6,height:2.48,depth:1.94},binding:{coverColor:"#1c252c",backColor:"#182026",spineColor:"#1c252c",pageTint:"#f5f4ef",headbandColors:["#1f6e78","#e09f3e"],roughness:.62,metalness:.07,raisedBands:0},palette:{primary:"#1c252c",secondary:"#1f6e78",accent:"#e09f3e",ink:"#f5f7f9"}},{id:"serious-cryptography",column:"tech",title:"Serious Cryptography",subtitle:"A Practical Introduction to Modern Encryption",author:"Jean-Philippe Aumasson",publisher:"No Starch Press",year:"2017",pages:312,url:"https://nostarch.com/seriouscrypto",dimensions:{thickness:.34,height:2.38,depth:1.82},binding:{coverColor:"#1e1f22",backColor:"#1a1b1e",spineColor:"#1e1f22",pageTint:"#f6f4ee",headbandColors:["#f4c430","#d93829"],roughness:.68,metalness:.05,raisedBands:0},palette:{primary:"#1e1f22",secondary:"#f4c430",accent:"#d93829",ink:"#f6f4ee"}}],gt='Georgia, "Times New Roman", serif',Xt='"Helvetica Neue", "Avenir Next", Arial, sans-serif',Od='"Arial Narrow", "Impact", "Helvetica Neue", sans-serif',Ht=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`},uh=(n,e)=>{n&&typeof n.setLineDash=="function"&&n.setLineDash(e)};function Vi(n,e,t,i,s,r){let a=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function kd(n,e,t,i,s,r,a=6,o=.024){for(let c=i;c<i+r;c+=a)n.fillStyle=c/a%2===0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${o})`,n.fillRect(t,c,s,1.5),e&&(e.fillStyle=c/a%2===0?Ht(134):Ht(122),e.fillRect(t,c,s,1.5));for(let c=t;c<t+s;c+=a)n.fillStyle=c/a%2===0?`rgba(255,255,255,${o*.8})`:`rgba(0,0,0,${o*.8})`,n.fillRect(c,i,1.4,r),e&&(e.fillStyle=c/a%2===0?Ht(133):Ht(123),e.fillRect(c,i,1.4,r))}function Je(n,e,t,i,s,r,a,o="center",c=188,l=0){for(let[u,d]of[[n,a],[e,Ht(c)]]){if(!u)continue;u.save(),u.font=r,u.textAlign=o,u.textBaseline="middle";let h=l>0&&typeof u.measureText=="function"&&u.measureText(t)?.width||0;u.translate(i,s),h>l&&u.scale(l/h,1),u.fillStyle=d,u.fillText(t,0,0),u.restore()}}function gi(n,e,t,i,s,r,a,o,c,l=194){for(let[u,d]of[[n,o],[e,Ht(l)]]){if(!u)continue;u.save(),u.translate(i,s),u.rotate(Math.PI/2),u.font=a,u.textAlign="center",u.textBaseline="middle";let h=c>0&&typeof u.measureText=="function"&&u.measureText(t)?.width||0;u.translate(0,r),h>c&&u.scale(c/h,1),u.fillStyle=d,u.fillText(t,0,0),u.restore()}}function sn(n,e,t,i,s,r,a,o=190){n.fillStyle=a,n.fillRect(t,i,s,r),e&&(e.fillStyle=Ht(o),e.fillRect(t,i,s,r))}function pm(n,e,t,i,s,r,a,o){for(let[c,l,u]of[[n,a,o],[e,Ht(194),Ht(128)]])c&&(c.beginPath(),c.arc(t,i,s,0,Math.PI*2),c.fillStyle=l,c.fill(),r!==0&&(c.beginPath(),c.arc(t+r,i-s*.08,s*.88,0,Math.PI*2),c.fillStyle=u,c.fill()))}function mm(n,e,t,i,s,r,a,o=195){for(let[c,l,u]of[[n,r,a],[e,Ht(o),Ht(132)]])if(c){c.save(),c.translate(t,i),c.fillStyle=l;for(let d=0;d<10;d++)c.save(),c.rotate(d*Math.PI*2/10),c.fillRect(-s*.14,-s,s*.28,s*.34),c.restore();c.beginPath(),c.arc(0,0,s*.78,0,Math.PI*2),c.fill(),c.beginPath(),c.arc(0,0,s*.42,0,Math.PI*2),c.fillStyle=u,c.fill(),c.fillStyle=l;for(let d=0;d<3;d++)c.save(),c.rotate(d*Math.PI/3),c.fillRect(-s*.06,-s*.32,s*.12,s*.64),c.restore();c.restore()}}function gm(n,e,t,i=384,s=1024){let r=i,a=s,o=r*.5;switch(n.fillStyle=t.binding?.spineColor||"#1b2230",n.fillRect(0,0,r,a),e&&(e.fillStyle=Ht(128),e.fillRect(0,0,r,a)),kd(n,e,0,0,r,a,6,.025),t?.id){case"moonmath-manual":{n.strokeStyle="rgba(94,194,198,0.65)",n.lineWidth=2.2,n.beginPath(),n.arc(o,84,34,0,Math.PI*2),n.stroke(),pm(n,e,o,84,22,11,"#5ec2c6","#111625"),sn(n,e,48,142,r-96,2.5,"#5ec2c6",178),gi(n,e,"THE MOONMATH MANUAL",o,505,-24,`700 40px ${Xt}`,"#f4f6fa",640,200),gi(n,e,"zk-SNARKs  \xB7  RICHTER ET AL.",o,505,28,`600 24px ${Xt}`,"#5ec2c6",610,182),sn(n,e,48,882,r-96,2,"rgba(138,153,184,0.6)",168),Je(n,e,"Least Authority",o,938,`600 26px ${Xt}`,"#f4f6fa","center",188,r-76);break}case"applied-cryptography":{n.fillStyle="#1f1416",n.fillRect(0,0,r,146),n.fillRect(0,872,r,a-872),sn(n,e,0,142,r,5,"#f5c242",202),sn(n,e,0,152,r,2.5,"#f5c242",190),sn(n,e,0,864,r,2.5,"#f5c242",190),sn(n,e,0,872,r,5,"#f5c242",202),Je(n,e,"2ND ED.",o,82,`700 26px ${gt}`,"#f5c242","center",196),gi(n,e,"APPLIED CRYPTOGRAPHY",o,508,-26,`700 42px ${gt}`,"#ffffff",640,206),gi(n,e,"SCHNEIER",o,508,30,`700 30px ${gt}`,"#f5c242",520,196),Je(n,e,"W I L E Y",o,946,`700 32px ${gt}`,"#f5c242","center",204,r-70);break}case"intro-linear-algebra":{Je(n,e,"STRANG",o,78,`700 34px ${gt}`,"#ffffff","center",196,r-70),sn(n,e,36,114,r-72,12,"#2e9e5b",186),sn(n,e,36,132,r-72,4,"#d64045",180),gi(n,e,"Introduction to Linear Algebra",o,512,-20,`700 39px ${gt}`,"#ffffff",650,200),gi(n,e,"5th Ed.",o,512,30,`italic 600 26px ${gt}`,"#9be3b8",300,184),sn(n,e,42,882,r-84,6,"#2e9e5b",182),n.strokeStyle="#ffffff",n.lineWidth=2.5,Vi(n,o-64,912,128,56,6),n.stroke(),Je(n,e,"WCP",o,940,`700 30px ${gt}`,"#ffffff","center",198);break}case"graduate-applied-crypto":{for(let l of[126,608,816,908]){let u=n.createLinearGradient(0,l-13,0,l+13);if(u.addColorStop(0,"rgba(255,235,200,0.22)"),u.addColorStop(.45,"#8e2424"),u.addColorStop(1,"rgba(15,4,4,0.48)"),n.fillStyle=u,n.fillRect(14,l-12,r-28,24),sn(n,e,18,l-15,r-36,3,"#d4af37",208),sn(n,e,18,l+12,r-36,3,"#d4af37",208),e){let d=e.createLinearGradient(0,l-14,0,l+14);d.addColorStop(0,Ht(92)),d.addColorStop(.5,Ht(224)),d.addColorStop(1,Ht(90)),e.fillStyle=d,e.fillRect(14,l-12,r-28,24)}}n.fillStyle="#581216",n.fillRect(42,158,r-84,420),n.strokeStyle="#d4af37",n.lineWidth=3,n.strokeRect(42,158,r-84,420),e&&(e.strokeStyle=Ht(202),e.lineWidth=3,e.strokeRect(42,158,r-84,420)),Je(n,e,"\u2726",o,68,`700 28px ${gt}`,"#d4af37","center",204),gi(n,e,"A Graduate Course in",o,368,-24,`italic 30px ${gt}`,"#f4f1ea",390,198),gi(n,e,"Applied Cryptography",o,368,22,`700 34px ${gt}`,"#f4f1ea",390,206),gi(n,e,"Boneh & Shoup",o,712,0,`700 25px ${gt}`,"#d4af37",172,198),Je(n,e,"v0.6",o,862,`italic 600 24px ${gt}`,"#f4f1ea","center",190),Je(n,e,"STANFORD \xB7 NYU",o,962,`700 22px ${gt}`,"#d4af37","center",198,r-64);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,456),sn(n,e,0,452,r,9,"#e09f3e",196),n.fillStyle="#e09f3e",Vi(n,o-84,52,168,48,24),n.fill(),e&&(e.fillStyle=Ht(194),Vi(e,o-84,52,168,48,24),e.fill()),Je(n,null,"3RD ED.",o,76,`800 24px ${Xt}`,"#1c252c"),gi(n,e,"SECURITY",o,505,-46,`800 46px ${Xt}`,"#f5f7f9",620,206),gi(n,e,"ENGINEERING",o,505,6,`800 46px ${Xt}`,"#f5f7f9",620,206),gi(n,e,"ROSS ANDERSON",o,505,56,`700 25px ${Xt}`,"#e09f3e",560,190),sn(n,e,52,898,r-104,4,"#e09f3e",186),Je(n,e,"WILEY",o,950,`800 34px ${Xt}`,"#f5f7f9","center",200);break}default:{let l=Math.round(a*.13);n.fillStyle="#f4c430",n.fillRect(0,0,r,l),sn(n,e,0,l,r,6,"#d93829",186),mm(n,e,o,l*.5,36,"#1e1f22","#f4c430",196),gi(n,e,"SERIOUS CRYPTOGRAPHY",o,520,-24,`800 40px ${Od}`,"#f6f4ee",640,204),sn(n,e,o-4,230,8,580,"#d93829",184),gi(n,e,"AUMASSON",o,520,36,`700 27px ${Xt}`,"#f4c430",500,192),sn(n,e,44,906,r-88,4,"#d93829",184),Je(n,e,"NO STARCH",o,952,`800 25px ${Xt}`,"#f6f4ee","center",194,r-68);break}}let c=n.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(0,0,0,0.34)"),c.addColorStop(.06,"rgba(0,0,0,0.14)"),c.addColorStop(.36,"rgba(255,255,255,0.09)"),c.addColorStop(.62,"rgba(255,255,255,0.03)"),c.addColorStop(.94,"rgba(0,0,0,0.16)"),c.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=c,n.fillRect(0,0,r,a);for(let l of[18,r-22])n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(l,0,5,a),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(l+5,0,3,a),e&&(e.fillStyle=Ht(86),e.fillRect(l,0,5,a),e.fillStyle=Ht(142),e.fillRect(l+5,0,3,a));n.fillStyle="rgba(0,0,0,0.24)",n.fillRect(0,0,r,8),n.fillRect(0,a-8,r,8)}function _m(n,e,t,i=720,s=1024){let r=i,a=s,o=382;switch(n.fillStyle=t.binding?.coverColor||"#1b2230",n.fillRect(0,0,r,a),e&&(e.fillStyle=Ht(128),e.fillRect(0,0,r,a)),kd(n,e,0,0,r,a,7,.02),t?.id){case"moonmath-manual":{let l=n.createRadialGradient(o,600,30,o,600,340);l.addColorStop(0,"rgba(94,194,198,0.16)"),l.addColorStop(.55,"rgba(28,42,76,0.22)"),l.addColorStop(1,"rgba(17,22,37,0)"),n.fillStyle=l,n.fillRect(48,0,r-48,a),[14,7,0,-7,-14].forEach((h,f)=>pm(n,e,o+(f-2)*72,96,18,h,f===2?"#f4f6fa":"#5ec2c6","#111625")),Je(n,e,"THE MOONMATH",o,196,`700 54px ${Xt}`,"#f4f6fa","center",206,560),Je(n,e,"MANUAL",o,260,`700 54px ${Xt}`,"#f4f6fa","center",206,560),Je(n,e,"to zk-SNARKs",o,318,`600 30px ${Xt}`,"#5ec2c6","center",190),Je(n,e,"A Pen-and-Paper Introduction",o,358,`400 22px ${Xt}`,"#8a99b8","center",176);let u=625;[190,142,92].forEach((h,f)=>{for(let[g,_]of[[n,f===1?"#5ec2c6":"rgba(138,153,184,0.48)"],[e,Ht(172)]])g&&(g.save(),f===0&&uh(g,[7,7]),g.strokeStyle=_,g.lineWidth=f===1?2.4:1.6,g.beginPath(),g.arc(o,u,h,0,Math.PI*2),g.stroke(),g.restore())});let d=[[o-134,u-48],[o-62,u-118],[o+74,u-108],[o+138,u+26],[o+42,u+128],[o-88,u+96]];n.strokeStyle="rgba(94,194,198,0.55)",n.lineWidth=2,n.beginPath(),d.forEach(([h,f],g)=>{let[_,m]=d[(g+2)%d.length];n.moveTo(h,f),n.lineTo(_,m)}),n.stroke(),n.strokeStyle="#f4f6fa",n.lineWidth=3,n.beginPath(),n.moveTo(o+145,u-125),n.bezierCurveTo(o-165,u-85,o-165,u+85,o+145,u+125),n.stroke(),d.forEach(([h,f],g)=>{n.fillStyle=g%2===0?"#5ec2c6":"#f4f6fa",n.beginPath(),n.arc(h,f,6.5,0,Math.PI*2),n.fill(),e&&(e.fillStyle=Ht(206),e.beginPath(),e.arc(h,f,6.5,0,Math.PI*2),e.fill())}),Je(n,e,"e : G\u2081 \xD7 G\u2082 \u2192 G_T   \xB7   E(\u{1D53D}_p)",o,u,`600 21px ${gt}`,"#5ec2c6","center",192),Je(n,e,"Mirco Richter et al.",o,898,`500 25px ${Xt}`,"#f4f6fa","center",188),Je(n,e,"LEAST AUTHORITY",o,948,`700 22px ${Xt}`,"#5ec2c6","center",192);break}case"applied-cryptography":{let l=["4A 9F 0C E2 71 B8 3D 56 A0 19 C4 8E 2B F7 63 D1","F1 28 6E B3 95 04 D7 8C 3A E9 52 1F 7B C0 46 AD","83 D0 5B 17 C9 4E A2 6F 08 75 E3 9A 31 B6 FC 24"];for(let u=0;u<14;u++)Je(n,e,l[u%3],o,178+u*50,"600 20px monospace","rgba(25,6,8,0.24)","center",108,590);n.fillStyle="#1f1416",n.fillRect(0,0,r,134),n.fillRect(0,896,r,a-896),sn(n,e,0,130,r,5,"#f5c242",206),sn(n,e,0,140,r,2.5,"#f5c242",192),sn(n,e,0,888,r,2.5,"#f5c242",192),sn(n,e,0,896,r,5,"#f5c242",206),Je(n,e,"S E C O N D   E D I T I O N",o,72,`700 24px ${gt}`,"#f5c242","center",198),Je(n,e,"APPLIED",o,238,`700 64px ${gt}`,"#ffffff","center",212,590),Je(n,e,"CRYPTOGRAPHY",o,314,`700 62px ${gt}`,"#ffffff","center",212,590),sn(n,e,o-220,366,440,4,"#f5c242",200),Je(n,e,"Protocols, Algorithms, and Source Code in C",o,412,`italic 26px ${gt}`,"#fbe6a2","center",190,580),n.fillStyle="rgba(31,20,22,0.82)",Vi(n,o-190,468,380,290,10),n.fill(),n.strokeStyle="#f5c242",n.lineWidth=3,n.stroke(),e&&(e.strokeStyle=Ht(202),e.lineWidth=3,Vi(e,o-190,468,380,290,10),e.stroke()),n.strokeRect(o-140,496,108,42),n.strokeRect(o+32,496,108,42),n.strokeRect(o-46,582,92,44),n.strokeRect(o-140,690,108,42),n.strokeRect(o+32,690,108,42),n.beginPath(),n.moveTo(o+86,538),n.lineTo(o+86,604),n.lineTo(o+46,604),n.moveTo(o-86,538),n.lineTo(o-86,650),n.lineTo(o+86,690),n.moveTo(o+86,604),n.lineTo(o-86,690),n.moveTo(o-46,604),n.lineTo(o-86,604),n.stroke(),Je(n,e,"L\u1D62\u208B\u2081",o-86,517,`700 20px ${gt}`,"#ffffff","center",192),Je(n,e,"R\u1D62\u208B\u2081",o+86,517,`700 20px ${gt}`,"#ffffff","center",192),Je(n,e,"F(K\u1D62)",o,604,`700 20px ${gt}`,"#f5c242","center",196),Je(n,e,"L\u1D62",o-86,711,`700 20px ${gt}`,"#ffffff","center",192),Je(n,e,"R\u1D62",o+86,711,`700 20px ${gt}`,"#ffffff","center",192),Je(n,e,"BRUCE SCHNEIER",o,826,`700 38px ${gt}`,"#ffffff","center",206,560),Je(n,e,"W I L E Y",o,956,`700 32px ${gt}`,"#f5c242","center",204);break}case"intro-linear-algebra":{Je(n,e,"GILBERT STRANG",o,82,`600 28px ${gt}`,"#d6e6fa","center",192),sn(n,e,96,110,r-156,6,"#2e9e5b",186),Je(n,e,"Introduction to",o,168,`400 48px ${gt}`,"#ffffff","center",204),Je(n,e,"Linear Algebra",o,232,`700 62px ${gt}`,"#ffffff","center",210,580),Je(n,e,"Fifth Edition",o,284,`italic 600 27px ${gt}`,"#a8ecc4","center",188);let l=94,u=324,d=576,h=536,f=l+150,g=u+288,_=l+d-150,m=u+288;n.fillStyle="#fbfbf8",Vi(n,l,u,d,h,8),n.fill(),n.strokeStyle="#2e9e5b",n.lineWidth=4,n.stroke(),e&&(e.fillStyle=Ht(150),Vi(e,l,u,d,h,8),e.fill());let p=(M,b,v,w,x,R,S,E)=>{n.beginPath(),n.moveTo(M,b),n.lineTo(M+v,b+w),n.lineTo(M+v+x,b+w+R),n.lineTo(M+x,b+R),n.closePath(),n.fillStyle=S,n.fill(),n.strokeStyle=E,n.lineWidth=3,n.stroke()};p(f,g,-92,-66,74,-102,"rgba(46,158,91,0.16)","#2e9e5b"),p(f,g,-74,102,88,64,"rgba(214,64,69,0.15)","#d64045"),p(_,m,-74,-102,92,-66,"rgba(29,78,137,0.16)","#1d4e89"),p(_,m,-88,64,74,102,"rgba(214,64,69,0.15)","#d64045"),n.strokeStyle="#1d4e89",n.lineWidth=3,n.beginPath(),n.moveTo(f+36,g-88),n.quadraticCurveTo(o,g-134,_-36,m-88),n.stroke(),n.strokeStyle="#d64045",uh(n,[6,5]),n.beginPath(),n.moveTo(f+42,g+78),n.lineTo(_-8,m+4),n.stroke(),uh(n,[]),Je(n,null,"THE FOUR FUNDAMENTAL SUBSPACES",o,u+34,`700 19px ${Xt}`,"#1d4e89"),Je(n,null,"\u211D\u207F",l+138,u+74,`700 26px ${gt}`,"#1d4e89"),Je(n,null,"\u211D\u1D50",l+d-138,u+74,`700 26px ${gt}`,"#1d4e89"),Je(n,null,"Ax = b",o,g-128,`italic 700 22px ${gt}`,"#1d4e89"),Je(n,null,"Ax = 0",o,g+64,`italic 600 19px ${gt}`,"#d64045"),Je(n,null,"C(A\u1D40)",f-10,g-90,`700 22px ${gt}`,"#1f7a44"),Je(n,null,"dim r",f-10,g-62,`600 16px ${Xt}`,"#1f7a44"),Je(n,null,"N(A)",f+6,g+82,`700 22px ${gt}`,"#b52b30"),Je(n,null,"dim n\u2212r",f+6,g+108,`600 16px ${Xt}`,"#b52b30"),Je(n,null,"C(A)",_+10,m-90,`700 22px ${gt}`,"#1d4e89"),Je(n,null,"dim r",_+10,m-62,`600 16px ${Xt}`,"#1d4e89"),Je(n,null,"N(A\u1D40)",_-6,m+82,`700 22px ${gt}`,"#b52b30"),Je(n,null,"dim m\u2212r",_-6,m+108,`600 16px ${Xt}`,"#b52b30"),Je(n,null,"C(A\u1D40) \u22A5 N(A)     \xB7     C(A) \u22A5 N(A\u1D40)",o,u+h-30,`600 18px ${gt}`,"#1d4e89"),Je(n,e,"WELLESLEY - CAMBRIDGE PRESS",o,932,`700 24px ${gt}`,"#ffffff","center",194);break}case"graduate-applied-crypto":{n.fillStyle="#7a1c1c",n.fillRect(0,0,158,a),kd(n,e,0,0,158,a,5,.032),sn(n,e,156,0,7,a,"#d4af37",212),sn(n,e,167,0,2,a,"#b89228",186);let l=440,u=216,d=352,h=448,f=406;n.strokeStyle="rgba(122,28,28,0.38)",n.lineWidth=2,n.strokeRect(194,48,486,a-96),Je(n,e,"A Graduate Course in",l,146,`400 42px ${gt}`,"#221b18","center",166,450),Je(n,e,"Applied Cryptography",l,206,`700 46px ${gt}`,"#221b18","center",170,456),sn(n,e,l-160,252,320,3,"#7a1c1c",176),Je(n,e,"Version 0.6",l,286,`italic 600 24px ${gt}`,"#7a1c1c","center",164),n.fillStyle="#faf8f2",Vi(n,u,d,h,f,8),n.fill(),n.strokeStyle="#7a1c1c",n.lineWidth=2.2,n.stroke(),n.fillStyle="#f2ece0",Vi(n,u+24,d+56,116,232,8),n.fill(),n.stroke(),Vi(n,u+h-140,d+56,116,232,8),n.fill(),n.stroke(),Je(n,null,"Ch",u+82,d+104,`700 32px ${gt}`,"#7a1c1c"),Je(n,null,"b \u2190 {0,1}",u+82,d+156,`400 17px ${gt}`,"#221b18"),Je(n,null,"k \u2190 Gen()",u+82,d+186,`400 17px ${gt}`,"#221b18"),Je(n,null,"\u{1D49C}",u+h-82,d+108,`italic 700 36px ${gt}`,"#7a1c1c"),Je(n,null,"PPT",u+h-82,d+162,`600 17px ${Xt}`,"#221b18");for(let[g,_,m]of[[d+92,"pk",!0],[d+146,"m\u2080, m\u2081 \u2208 \u2133",!1],[d+202,"c* \u2190 Enc(k, m_b)",!0],[d+256,"b\u0302 \u2208 {0, 1}",!1]]){let p=u+148,M=u+h-148,b=m?M:p,v=m?-9:9;n.strokeStyle="#221b18",n.lineWidth=2,n.beginPath(),n.moveTo(p,g),n.lineTo(M,g),n.moveTo(b+v,g-5),n.lineTo(b,g),n.lineTo(b+v,g+5),n.stroke(),Je(n,null,_,l,g-14,`italic 17px ${gt}`,"#221b18")}Je(n,null,"Adv_CPA[\u{1D49C}, \u03A0] = | Pr[ b\u0302 = b ] \u2212 1/2 | \u2264 negl(\u03BB)",l,d+f-38,`600 18px ${gt}`,"#7a1c1c"),Je(n,e,"Dan Boneh   &   Victor Shoup",l,846,`700 28px ${gt}`,"#221b18","center",172,440),Je(n,e,"STANFORD  \xB7  NYU",l,908,`700 20px ${Xt}`,"#7a1c1c","center",168);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,560),sn(n,e,0,556,r,10,"#e09f3e",202);let l=290,u=[[o,l],[o-165,l-110],[o+165,l-110],[o-205,l+65],[o+205,l+65],[o-82,l-185],[o+82,l-185],[o-96,l+155],[o+96,l+155],[o-72,l-32],[o+72,l-32],[o,l+88]];for(let d of[210,132])n.save(),uh(n,[8,6]),n.strokeStyle="rgba(245,247,249,0.25)",n.lineWidth=2,n.beginPath(),n.arc(o,l,d,0,Math.PI*2),n.stroke(),n.restore();n.strokeStyle="rgba(245,247,249,0.42)",n.lineWidth=2.2,n.beginPath();for(let d=0;d<u.length;d++)for(let h=d+1;h<u.length;h++)Math.hypot(u[d][0]-u[h][0],u[d][1]-u[h][1])<195&&(n.moveTo(u[d][0],u[d][1]),n.lineTo(u[h][0],u[h][1]));n.stroke(),u.forEach(([d,h],f)=>{let g=f===0||f>8;n.fillStyle=g?"#e09f3e":"#f5f7f9",n.beginPath(),n.arc(d,h,g?10:6.5,0,Math.PI*2),n.fill(),n.strokeStyle="#1c252c",n.lineWidth=2.5,n.stroke(),e&&(e.fillStyle=Ht(198),e.beginPath(),n.arc(d,h,g?10:6.5,0,Math.PI*2),e.arc(d,h,g?10:6.5,0,Math.PI*2),e.fill())}),n.fillStyle="#e09f3e",Vi(n,o-118,594,236,44,22),n.fill(),Je(n,null,"3RD EDITION",o,616,`800 22px ${Xt}`,"#1c252c"),Je(n,e,"SECURITY",o,696,`800 64px ${Xt}`,"#f5f7f9","center",210,580),Je(n,e,"ENGINEERING",o,766,`800 64px ${Xt}`,"#f5f7f9","center",210,580),Je(n,e,"A Guide to Building Dependable Distributed Systems",o,824,`500 22px ${Xt}`,"#9ec5cb","center",178,580),Je(n,e,"ROSS ANDERSON",o,886,`700 30px ${Xt}`,"#e09f3e","center",198),Je(n,e,"WILEY",o,954,`800 28px ${Xt}`,"#f5f7f9","center",198);break}default:{let l=Math.round(a*.13),u=626;n.fillStyle="#f4c430",n.fillRect(0,0,r,l);for(let h=12;h<l-8;h+=8)n.fillStyle="rgba(30,31,34,0.08)",n.fillRect(0,h,r,2);Je(n,null,"THE FINEST IN GEEK ENTERTAINMENT\u2122",o,l*.52,`800 18px ${Xt}`,"#1e1f22"),sn(n,e,0,l,r,6,"#1e1f22",150),Je(n,e,"SERIOUS",o,206,`800 72px ${Od}`,"#f6f4ee","center",210,580),Je(n,e,"CRYPTOGRAPHY",o,282,`800 70px ${Od}`,"#f6f4ee","center",210,580);for(let[h,f]of[[n,"#d93829"],[e,Ht(178)]])h&&(h.save(),h.translate(o,358),h.rotate(-.022),h.fillStyle=f,Vi(h,-284,-26,568,52,4),h.fill(),h===n&&(h.font=`700 20px ${Xt}`,h.fillStyle="#ffffff",h.textAlign="center",h.textBaseline="middle",h.fillText("A PRACTICAL INTRODUCTION TO MODERN ENCRYPTION",0,1)),h.restore());for(let[h,f,g]of[[n,"#f4c430","#1e1f22"],[e,Ht(198),Ht(128)]])if(h){h.save(),h.strokeStyle=f,h.lineWidth=18,h.beginPath(),h.arc(o,u-118,68,Math.PI,0),h.stroke(),[178,146,108,66].forEach((_,m)=>{h.strokeStyle=m%2===0?f:h===n?"#f6f4ee":Ht(192),h.lineWidth=m===0?5:3,h.beginPath(),h.arc(o,u,_,0,Math.PI*2),h.stroke()});for(let _=0;_<52;_++){let m=_*Math.PI*2/52,p=_%2===0?146:162;h.strokeStyle=h===n?"#f6f4ee":Ht(188),h.lineWidth=_%2===0?2.2:1.2,h.beginPath(),h.moveTo(o+Math.cos(m)*p,u+Math.sin(m)*p),h.lineTo(o+Math.cos(m)*176,u+Math.sin(m)*176),h.stroke()}h.fillStyle=f,h.beginPath(),h.arc(o,u-10,20,0,Math.PI*2),h.moveTo(o-11,u-2),h.lineTo(o-18,u+34),h.lineTo(o+18,u+34),h.lineTo(o+11,u-2),h.closePath(),h.fill(),h.fillStyle=g,h.beginPath(),h.arc(o,u-10,9,0,Math.PI*2),h.fill(),h.restore()}let d="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let h=0;h<26;h++){let f=h*Math.PI*2/26-Math.PI/2;Je(n,null,d[h],o+Math.cos(f)*127,u+Math.sin(f)*127,`700 15px ${gt}`,h%2===0?"#f4c430":"#f6f4ee")}Je(n,e,"JEAN-PHILIPPE AUMASSON",o,876,`700 28px ${Xt}`,"#f4c430","center",196),mm(n,e,o-122,946,20,"#f6f4ee","#1e1f22",194),Je(n,e,"NO STARCH PRESS",o+18,946,`800 22px ${Xt}`,"#f6f4ee","center",192);break}}let c=n.createLinearGradient(0,0,56,0);if(c.addColorStop(0,"rgba(0,0,0,0.28)"),c.addColorStop(.58,"rgba(0,0,0,0.06)"),c.addColorStop(.66,"rgba(0,0,0,0.34)"),c.addColorStop(.76,"rgba(255,255,255,0.10)"),c.addColorStop(1,"rgba(0,0,0,0.0)"),n.fillStyle=c,n.fillRect(0,0,56,a),n.strokeStyle="rgba(255,255,255,0.07)",n.lineWidth=3,n.strokeRect(2,2,r-4,a-4),e){let l=e.createLinearGradient(30,0,48,0);l.addColorStop(0,Ht(132)),l.addColorStop(.45,Ht(80)),l.addColorStop(.82,Ht(148)),l.addColorStop(1,Ht(128)),e.fillStyle=l,e.fillRect(30,0,18,a)}}var zd=[...cm,...fm],dh=384,fh=1024,ph=720,mh=1024;function gh(n){return!n||typeof n!="string"?null:n.startsWith("book:")?n.slice(5):n}function n2(n,e,t,i=14,s=6){let r=new Vt(n,e,i,s),a=r.attributes.position;for(let o=0;o<a.count;o+=1){let l=a.getX(o)/Math.max(1e-4,n)+.5,u=Math.exp(-Math.pow((l-.07)/.045,2))+Math.exp(-Math.pow((l-.93)/.045,2)),d=Math.sin(l*Math.PI)*t-u*(t*.22);a.setZ(o,d)}return r.computeVertexNormals(),r}function i2(n,e){if(!e)return{map:null,bumpMap:null};let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d"),s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");if(i&&r){i.fillStyle="#fbf8f0",i.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let c=0;c<256;c+=2){let l=240+c*17%14;i.fillStyle=`rgb(${l}, ${l-3}, ${l-9})`,i.fillRect(c,0,1,256);let u=c%4===0?148:112;r.fillStyle=`rgb(${u}, ${u}, ${u})`,r.fillRect(c,0,1,256)}i.fillStyle="rgba(155, 138, 112, 0.08)";for(let c=16;c<256;c+=32)i.fillRect(c,0,2,256)}let a=n(new Rn(t));a.colorSpace=Yt,a.wrapS=a.wrapT=Zi,a.repeat.set(3,1);let o=n(new Rn(s));return o.wrapS=o.wrapT=Zi,o.repeat.set(3,1),{map:a,bumpMap:o}}function s2(n,e,t){if(!e)return null;let i=document.createElement("canvas");i.width=128,i.height=32;let s=i.getContext("2d");if(s){let[a,o]=t||["#c8a464","#2b303a"];for(let c=0;c<128;c+=8)s.fillStyle=c/8%2===0?a:o,s.fillRect(c,0,8,32);s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(0,24,128,8)}let r=n(new Rn(i));return r.colorSpace=Yt,r}function r2(n){let e=n?.books;if(!e)return null;if(Array.isArray(e)){let t=new Map;for(let i of e)i&&typeof i.id=="string"&&t.set(i.id,i);return t}return typeof e=="object"?new Map(Object.entries(e)):null}function o2(n){let e=r2(n);if(!e)return zd;let t=new Map(zd.map(s=>[s.id,s]));return(Array.isArray(n.books)?Array.from(e.keys(),s=>t.get(s)).filter(Boolean):zd).map(s=>{let r=e.get(s.id);return r?{...s,title:r.title??s.title,subtitle:r.subtitle??s.subtitle,author:r.author??s.author,publisher:r.publisher??s.publisher,year:r.year??s.year,url:r.url??s.url,badgeEn:r.badge_en??r.badgeEn??s.badgeEn,badgeZh:r.badge_zh??r.badgeZh??s.badgeZh}:s})}function vm(n,e,t){if(!e)return n(new Ze({color:"#cfa968",roughness:.28,metalness:.85}));let i=document.createElement("canvas");i.width=768,i.height=96;let s=i.getContext("2d");if(s){let a=s.createLinearGradient(0,0,768,96);a.addColorStop(0,"#dfc084"),a.addColorStop(.5,"#c89f58"),a.addColorStop(1,"#e5c88e"),s.fillStyle=a,s.fillRect(0,0,768,96),s.strokeStyle="rgba(52, 36, 14, 0.55)",s.lineWidth=3,s.strokeRect(10,8,748,80),s.fillStyle="#8b6830";for(let o of[34,734])s.beginPath(),s.arc(o,48,6,0,Math.PI*2),s.fill();s.fillStyle="#2a1c0b",s.textAlign="center",s.textBaseline="middle",s.font='600 34px "Baskerville", "Palatino Linotype", Georgia, serif',s.fillText(String(t||""),384,50)}let r=n(new Rn(i));return r.colorSpace=Yt,n(new Ze({map:r,roughness:.3,metalness:.82}))}function ym({track:n=a=>a,shadow:e=!0,hasBrowserDom:t=typeof document<"u",textures:i=null,bookConfig:s=null,onTextureLoad:r=()=>{}}={}){function a(ue,ge,Ne,I=.032,be=3){let se=new un(ue,ge,Ne,be,Math.min(I,ue*.45,ge*.45,Ne*.45));return n(oh(se,[ue,ge,Ne]))}let o=dn(n(new Ze({color:"#6e4c32",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.006,roughness:.52,metalness:.06})),{rimColor:"#ffebc8",rimStrength:.14,rimPower:2.9}),c=dn(n(new Ze({color:"#cfa87c",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#fff1d4",rimStrength:.15,rimPower:2.8}),l=dn(n(new Ze({color:"#b89066",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.007,roughness:.68,metalness:.03})),{rimColor:"#ffedd0",rimStrength:.1,rimPower:3}),u=n(new Ze({color:"#cfa968",roughness:.25,metalness:.88})),d=dn(n(new Ze({color:"#e5ddd0",map:i?.linen||null,bumpMap:i?.linen||null,bumpScale:.008,roughness:.9})),{rimColor:"#fff4df",rimStrength:.16,rimPower:2.6}),h=n(new Ze({color:"#8f4f2d",roughness:.58,metalness:.06})),f=dn(n(new bn({color:"#9db5a5",roughness:.22,metalness:.02,clearcoat:.65,clearcoatRoughness:.16})),{rimColor:"#e8fff2",rimStrength:.18,rimPower:2.5}),g=n(new Ln({color:"#ffe6bd"})),_=i2(n,t),m=new Map,p=new vt;p.name="studio-bookshelf";let M=7.64,b=15.25,v=2.76,w=.26,x=M-w*2,R=new G(a(M-.16,.52,v-.14,.03,2),o);R.position.set(0,.34,0),R.castShadow=e,R.receiveShadow=e,p.add(R);let S=n(new pt(.1,.08,.1,16));for(let[ue,ge]of[[-M/2+.38,-v/2+.32],[M/2-.38,-v/2+.32],[-M/2+.38,v/2-.32],[M/2-.38,v/2-.32]]){let Ne=new G(S,u);Ne.position.set(ue,.05,ge),p.add(Ne)}let E=a(w,b-.36,v,.04,3);for(let ue of[-M/2+w/2,M/2-w/2]){let ge=new G(E,o);ge.position.set(ue,(b-.36)/2+.18,0),ge.castShadow=e,ge.receiveShadow=e,p.add(ge)}let U=new G(a(M+.16,.22,v+.14,.03,2),o);U.position.set(0,b-.22,.04),U.castShadow=e,p.add(U);let F=new G(a(M+.32,.2,v+.26,.03,2),o);F.position.set(0,b-.04,.08),F.castShadow=e,p.add(F);let H=new G(n(new vn(M-.24,b-.65,.1)),l);H.position.set(0,b/2+.05,-v/2+.08),H.receiveShadow=e,p.add(H);let Z=n(new vn(.03,b-.72,.02));for(let ue=-3;ue<=3;ue+=.75){let ge=new G(Z,o);ge.position.set(ue,b/2+.05,-v/2+.14),p.add(ge)}let N=.22,X=a(x+.04,N,v-.14,.028,3),re=a(x+.04,.25,.09,.02,2),D=[.68,4.04,7.42,10.98,14.18];for(let ue of D){let ge=new G(X,c);ge.position.set(0,ue,.02),ge.castShadow=e,ge.receiveShadow=e,p.add(ge);let Ne=new G(re,o);Ne.position.set(0,ue-.01,v/2-.03),p.add(Ne)}let oe=D[2]+N/2,K=D[3]-N/2,te=K-oe,ie=new G(a(.22,te+.04,v-.2,.028,2),o);ie.position.set(0,oe+te/2,.01),ie.castShadow=e,ie.receiveShadow=e,p.add(ie);let De=D[2]-N/2-(D[1]+N/2),Oe=new G(a(.2,De+.04,v-.24,.024,2),o);Oe.position.set(0,D[1]+N/2+De/2,0),Oe.castShadow=e,p.add(Oe);for(let ue of[-1.78,1.78]){let ge=new G(n(new vn(3.05,.032,.07)),g);ge.position.set(ue,K-.018,.86),p.add(ge)}let ht=s?.left_plaque??s?.leftPlaque??"Literature",Qe=s?.right_plaque??s?.rightPlaque??"Research",lt=vm(n,t,ht),ce=vm(n,t,Qe),me=n(new un(1.72,.21,.028,2,.008)),Pe=new G(me,lt);Pe.position.set(-1.78,D[2]-.01,v/2+.022),p.add(Pe);let Ve=new G(me,ce);Ve.position.set(1.78,D[2]-.01,v/2+.022),p.add(Ve);let Fe=[R,U,F,H,ie,Oe,Pe,Ve];function Ke(ue,ge,Ne){let{thickness:I,height:be,depth:se}=ue.dimensions,Me=ue.binding,Ie=.022,L=Math.min(.036,I*.11),ne=null,le=null,Ae=null,Be=null;if(t){let Cn=document.createElement("canvas");Cn.width=dh,Cn.height=fh;let kn=Cn.getContext("2d"),T=document.createElement("canvas");T.width=dh,T.height=fh;let V=T.getContext("2d");V&&(V.fillStyle="#808080",V.fillRect(0,0,dh,fh)),kn&&ge(kn,V,ue,dh,fh),ne=n(new Rn(Cn)),ne.colorSpace=Yt,ne.anisotropy=8,le=n(new Rn(T));let J=document.createElement("canvas");J.width=ph,J.height=mh;let ee=J.getContext("2d"),j=document.createElement("canvas");j.width=ph,j.height=mh;let ze=j.getContext("2d");ze&&(ze.fillStyle="#808080",ze.fillRect(0,0,ph,mh)),ee&&Ne(ee,ze,ue,ph,mh),Ae=n(new Rn(J)),Ae.colorSpace=Yt,Ae.anisotropy=8,Be=n(new Rn(j)),m.set(ue.id,{image:J,dataUrl:""})}let ct=new vt;ct.name=`studio-book-${ue.id}`;let Pt=n(new Ze({color:t?"#ffffff":Me.spineColor,map:ne,bumpMap:le,bumpScale:.0055,roughness:Me.roughness,metalness:Me.metalness})),zt=n(new Ze({color:t?"#ffffff":Me.coverColor,map:Ae,bumpMap:Be,bumpScale:.0048,roughness:Me.roughness,metalness:Me.metalness,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),Wt=n(new Ze({color:Me.coverColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:Me.roughness,metalness:Me.metalness})),Kt=n(new Ze({color:Me.backColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:Me.roughness,metalness:Me.metalness})),Dt=n(new Ze({color:Me.pageTint||"#f6f2e8",map:_.map,bumpMap:_.bumpMap,bumpScale:.004,roughness:.88,metalness:0})),fn=s2(n,t,Me.headbandColors),rn=n(new Ze({color:t?"#ffffff":Me.headbandColors?.[0]||"#c8a464",map:fn,roughness:.82})),Gt=new vt;Gt.position.set(0,be/2,0),ct.add(Gt);let xn=n(n2(I,be,L)),mn=new G(xn,Pt);if(mn.position.set(0,0,se/2-.004),mn.castShadow=e,mn.receiveShadow=e,Gt.add(mn),Me.raisedBands&&Me.raisedBands>0){let Cn=[];for(let V=0;V<=8;V+=1){let J=V/8,ee=(J-.5)*(I*.96),j=Math.sin(J*Math.PI)*L+.009;Cn.push(new C(ee,0,j))}let kn=n(new Ji(new Xn(Cn),12,.011,7,!1)),T=[.17,.39,.61,.83].slice(0,Me.raisedBands);for(let V of T){let J=new G(kn,Kt.color?Pt:u);J.position.set(0,be*(V-.5),se/2-.004),Gt.add(J)}}let Tn=n(new un(Ie,be,se,2,.006)),$n=new G(Tn,Wt);$n.position.set(I/2-Ie/2,0,0),$n.castShadow=e,$n.receiveShadow=e,Gt.add($n);let On=new G(Tn,Kt);On.position.set(-I/2+Ie/2,0,0),On.castShadow=e,On.receiveShadow=e,Gt.add(On);let Pn=new G(n(new Vt(se-.01,be-.01)),zt);Pn.rotation.y=Math.PI/2,Pn.position.set(I/2+8e-4,0,0),Pn.castShadow=!1,Pn.receiveShadow=e,Gt.add(Pn);let ri=Math.max(.05,I-Ie*2-.004),Ai=be-.068,_i=se-.058,Qn=new G(n(new vn(ri,Ai,_i)),Dt);Qn.position.set(0,0,.016),Qn.castShadow=e,Qn.receiveShadow=e,Gt.add(Qn);let Hi=n(new pt(.016,.016,ri*.94,10));Hi.rotateZ(Math.PI/2);for(let Cn of[.036,be-.036]){let kn=new G(Hi,rn);kn.position.set(0,Cn-be/2,se/2-.014),Gt.add(kn)}return{group:ct,pivot:Gt,hitMeshes:[mn,$n,On,Pn,Qn]}}let at=[],de=[];function Te({books:ue,paintSpineFn:ge,paintCoverFn:Ne,startX:I,shelfY:be}){if(ue.length===0)return;let se=I,Me=1.08;ue.forEach((Ae,Be)=>{let{thickness:ct,depth:Pt}=Ae.dimensions,zt=se+ct/2,Wt=Me-Pt/2,Kt=Ke(Ae,ge,Ne),Dt=(Be%3-1)*.004;Kt.group.position.set(zt,be,Wt),Kt.group.rotation.z=Dt,p.add(Kt.group);let fn={...Ae,index:at.length,group:Kt.group,pivot:Kt.pivot,hitMeshes:Kt.hitMeshes,restX:zt,restY:be,restZ:Wt,restRotZ:Dt,curPull:0,curSelect:0};at.push(fn),de.push({id:`book:${Ae.id}`,targets:Kt.hitMeshes,recursive:!1}),se+=ct+.016});let Ie=new vt;Ie.name="studio-bookend",Ie.position.set(se+.06,be,.22);let L=new G(n(new un(.05,1.36,1.18,2,.014)),u);L.position.set(-.03,.68,0),L.castShadow=e,Ie.add(L);let ne=new G(n(new un(.32,.042,1.18,2,.012)),u);ne.position.set(.11,.021,0),Ie.add(ne);let le=new G(a(.2,.84,.92,.028,2),o);le.position.set(.1,.44,0),le.castShadow=e,Ie.add(le),p.add(Ie)}let ye=o2(s);Te({books:ye.filter(ue=>ue.column==="literature"),paintSpineFn:um,paintCoverFn:dm,startX:-3.4,shelfY:oe}),Te({books:ye.filter(ue=>ue.column==="tech"),paintSpineFn:gm,paintCoverFn:_m,startX:.24,shelfY:oe}),de.push({id:"bookcase",targets:Fe,recursive:!1});let Y=D[3]+N/2,Ee=hs(n,[[0,0],[.34,0],[.38,.05],[.52,.42],[.54,.88],[.44,1.12],[.19,1.24],[.16,1.78],[.24,1.92],[.27,1.96],[.22,1.96],[.13,1.78],[0,1.18]],40),Le=new G(Ee,f);Le.position.set(2.12,Y,.16),Le.castShadow=e,Le.receiveShadow=e,p.add(Le);let Ye=D[0]+N/2;{let I=new G(n(new un(2.35,1.48,1.9,3,.05)),d);I.position.set(-1.85,Ye+1.48/2,.08),I.castShadow=e,I.receiveShadow=e,p.add(I);let be=new G(n(new un(2.35+.06,.2,1.96,2,.04)),d);be.position.set(-1.85,Ye+1.48-.08,.08),p.add(be);let se=new G(n(new un(.38,.12,.05,2,.02)),h);se.position.set(-1.85,Ye+1.48*.52,1.05),p.add(se)}let ke=new Map(at.map(ue=>[ue.id,ue])),tt=null,k=null,st=0,He=0,P=0,y=0;function q(ue){let ge=gh(ue);return ge&&ke.get(ge)||null}function $(ue){let ge=gh(ue),Ne=m.get(ge);if(!Ne)return"";if(Ne.dataUrl)return Ne.dataUrl;try{let I=document.createElement("canvas");I.width=360,I.height=512;let be=I.getContext("2d");be&&(be.drawImage(Ne.image,0,0,I.width,I.height),Ne.dataUrl=I.toDataURL("image/jpeg",.9))}catch{}return Ne.dataUrl}function he(ue){tt=gh(ue)}function we(){st=0,He=0}function Re(ue){let ge=gh(ue);ge!==k&&we(),k=ge}function Q(ue=0,ge=0){return k?(st=mi.clamp(st+ue,-1.45,1.15),He=mi.clamp(He+ge,-.38,.38),!0):!1}function pe(ue=1){if(!at.length)return null;let ge=k?at.findIndex(be=>be.id===k):-1,I=((ge>=0?ge:ue>=0?-1:0)+ue+at.length)%at.length;return at[I]||null}function O(){p.updateWorldMatrix(!0,!1);let ue=new C(0,oe+1.14,.35),ge=new C(0,oe+1.24,7.85);return{target:ue.applyMatrix4(p.matrixWorld).toArray(),position:ge.applyMatrix4(p.matrixWorld).toArray()}}function ae(ue){let ge=q(ue);if(!ge)return O();p.updateWorldMatrix(!0,!1);let Ne=ge.restY+ge.dimensions.height*.5+.08,I=ge.restZ+ge.dimensions.depth+.26,be=Math.max(4.55,ge.dimensions.height*2.12),se=Math.min(ge.restX+.48,3.32),Me=Math.min(ge.restX+.68,3.48),Ie=new C(se,Ne,I),L=new C(Me,Ne+.12,I+be);return{target:Ie.applyMatrix4(p.matrixWorld).toArray(),position:L.applyMatrix4(p.matrixWorld).toArray()}}function fe({evening:ue=!1}={}){g.color.set(ue?"#ffdca3":"#fff0d4")}function Se({dt:ue=1/60}={}){let ge=Math.min(1,ue*10.5);P+=(st-P)*Math.min(1,ue*14),y+=(He-y)*Math.min(1,ue*14);let Ne=!1;for(let I of at){let be=k===I.id,se=be?1:0,Me=tt===I.id&&se===0?1:0;I.curSelect+=(se-I.curSelect)*ge,I.curPull+=(Me-I.curPull)*ge,Math.abs(se-I.curSelect)<5e-4&&(I.curSelect=se),Math.abs(Me-I.curPull)<5e-4&&(I.curPull=Me);let Ie=mi.smoothstep(I.curSelect,0,.46),L=mi.smoothstep(I.curSelect,.48,1),ne=I.dimensions.depth+.14,le=I.curPull*(1-Ie)*.22+Ie*ne+L*.14,Ae=I.curPull*(1-Ie)*.02+L*.11,Be=L*.06,ct=be?P*L:0,Pt=be?y*L:0,zt=I.curPull*(1-Ie)*.03,Wt=I.restX+Be,Kt=I.restY+Ae,Dt=I.restZ+le,fn=-(se>0?0:zt)-L*.64+ct,rn=I.restRotZ*(1-Ie),Gt=-L*.045+Pt,{position:xn,rotation:mn}=I.group;xn.x===Wt&&xn.y===Kt&&xn.z===Dt&&mn.x===0&&mn.y===fn&&mn.z===rn&&I.pivot.rotation.x===Gt||(xn.set(Wt,Kt,Dt),mn.set(0,fn,rn),I.pivot.rotation.x=Gt,Ne=!0)}return Ne}return r(),{bookcaseGroup:p,books:at,interactiveItems:de,getBookById:q,getAdjacentBook:pe,getCoverPreviewDataUrl:$,setHoveredBook:he,setSelectedBook:Re,rotateSelectedBook:Q,resetSelectedBookInspect:we,getSelectedBookId:()=>k,getBookcaseFocusPose:O,getBookFocusPose:ae,setAtmosphere:fe,update:Se}}function l2(n){if(typeof document<"u"){let e=document.querySelector('link[rel="icon"]')?.getAttribute("href")||"",i=e.indexOf("/assets/images/retro-icon.svg");if(i>=0)return e.slice(0,i)+n}return n}function pr(n,e,t){let i=-n/2,s=-e/2,r=Math.min(t,n/2,e/2),a=new Fi;return a.moveTo(i+r,s),a.lineTo(i+n-r,s),a.quadraticCurveTo(i+n,s,i+n,s+r),a.lineTo(i+n,s+e-r),a.quadraticCurveTo(i+n,s+e,i+n-r,s+e),a.lineTo(i+r,s+e),a.quadraticCurveTo(i,s+e,i,s+e-r),a.lineTo(i,s+r),a.quadraticCurveTo(i,s,i+r,s),a}function c2(n,e,t){let i=n/2,s=Math.min(t,i,e),r=new Fi;return r.moveTo(-i,e/2),r.lineTo(i,e/2),r.lineTo(i,-e/2+s),r.quadraticCurveTo(i,-e/2,i-s,-e/2),r.lineTo(-i+s,-e/2),r.quadraticCurveTo(-i,-e/2,-i,-e/2+s),r.closePath(),r}function Mm({shadow:n=!0,initialLanguage:e="en",initialLidOpen:t=!0,bookConfig:i=null,onTextureLoad:s=()=>{}}={}){Z0(.024);let r=new Set,a=!1,o=A=>(A&&typeof A.dispose=="function"&&r.add(A),A),c=new vt;c.name="studio-root";let l=typeof document<"u"&&typeof Image<"u",u=l?new ha:null;function d(A,W="#d8d0c4"){let ve=o(new Ze({color:l?"#ffffff":W,roughness:.58,metalness:.02}));if(u){let Ue=o(u.load(l2(A),B=>{B.colorSpace=Yt,ve.needsUpdate=!0,s()}));Ue.colorSpace=Yt,ve.map=Ue}return ve}let h=Q0(o),f=em(o,h.contactShadow),g=o(h.wood.clone());g.wrapS=g.wrapT=Zi,g.repeat.set(7,7),g.needsUpdate=!0;function _(A,W,ve,Ue=.036,B=3){let dt=new un(A,W,ve,B,Math.min(Ue,A*.45,W*.45,ve*.45));return o(oh(dt,[A,W,ve]))}let m=o(new Ze({color:"#e7dfd2",map:h.plaster,bumpMap:h.plaster,bumpScale:.008,roughness:.94,metalness:0,side:ui})),p=o(new Ze({color:"#ded4c3",map:h.plaster,bumpMap:h.plaster,bumpScale:.008,roughness:.95,metalness:0,side:ui})),M=o(new Ze({color:"#eeeae0",map:h.plaster,bumpMap:h.plaster,bumpScale:.005,roughness:.96,metalness:0,side:ui})),b=o(new Ze({color:"#be986e",map:g,bumpMap:g,bumpScale:.006,roughness:.7,metalness:.03,side:ui})),v=o(new Ze({color:"#9c7852",roughness:.86,metalness:.02})),w=dn(o(new Ze({color:"#c79e72",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.62,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),x=dn(o(new Ze({color:"#8f6845",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.64,metalness:.05})),{rimColor:"#f5e2bc",rimStrength:.12,rimPower:3}),R=dn(o(new Ze({color:"#725035",map:h.wood,bumpMap:h.wood,bumpScale:.005,roughness:.56,metalness:.05})),{rimColor:"#f5e0b8",rimStrength:.12,rimPower:3}),S=dn(o(new Ze({color:"#cda77b",map:h.wood,bumpMap:h.wood,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#f7e8ca",rimStrength:.12,rimPower:3}),E=dn(o(new Ze({color:"#be9568",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.6,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),U=dn(o(new Ze({color:"#9c968d",map:h.felt,bumpMap:h.felt,bumpScale:.012,roughness:.95,metalness:.01})),{rimColor:"#f5ead6",rimStrength:.1,rimPower:2.9}),F=dn(o(new Ze({color:"#ddd4c4",map:h.linen,bumpMap:h.linen,bumpScale:.01,roughness:.96,metalness:0})),{rimColor:"#f7ecda",rimStrength:.08,rimPower:3}),H=dn(o(new Ze({color:"#c0af96",map:h.linen,bumpMap:h.linen,bumpScale:.01,roughness:.95,metalness:0})),{rimColor:"#f5e8d2",rimStrength:.08,rimPower:3}),Z=dn(o(new Ze({color:"#dcd3c4",map:h.linen,bumpMap:h.linen,bumpScale:.008,roughness:.93,metalness:0,emissiveMap:h.linen,emissive:"#ffe2b8",emissiveIntensity:0})),{rimColor:"#f7ecd8",rimStrength:.14,rimPower:2.8}),N=dn(o(new Ze({color:"#bf6840",bumpMap:h.plaster,bumpScale:.005,roughness:.78,metalness:.03})),{rimColor:"#f8e0bc",rimStrength:.14,rimPower:2.8}),X=o(new Ze({color:"#c7a160",roughness:.28,metalness:.84})),re=dn(o(new bn({color:"#e8e1d5",roughness:.3,metalness:.02,clearcoat:.4,clearcoatRoughness:.24})),{rimColor:"#faf1e2",rimStrength:.12,rimPower:2.8}),D=o(new Ze({color:"#f2efe8",map:h.paper,bumpMap:h.paper,bumpScale:.004,roughness:.88,metalness:0})),oe=o(new bn({color:"#ffffff",roughness:.08,metalness:0,transparent:!0,opacity:.11,clearcoat:1,clearcoatRoughness:.06}));function K(A=!1){if(!l)return null;let W=document.createElement("canvas");W.width=768,W.height=768;let ve=W.getContext("2d");if(!ve)return null;let Ue=ve.createLinearGradient(0,0,0,768);if(A?(Ue.addColorStop(0,"#0e172c"),Ue.addColorStop(.45,"#1d2d4e"),Ue.addColorStop(.74,"#3e4568"),Ue.addColorStop(1,"#7a5952")):(Ue.addColorStop(0,"#c2dcf5"),Ue.addColorStop(.46,"#e2effb"),Ue.addColorStop(.75,"#fbf2df"),Ue.addColorStop(1,"#f7dfba")),ve.fillStyle=Ue,ve.fillRect(0,0,768,768),A){ve.fillStyle="rgba(255, 250, 236, 0.78)";for(let et=0;et<48;et++){let bt=(et*173+41)%720+24,Rt=(et*97+19)%360+24,ot=et%3===0?1.8:1.1;ve.beginPath(),ve.arc(bt,Rt,ot,0,Math.PI*2),ve.fill()}ve.save(),ve.fillStyle="#fff3d1",ve.beginPath(),ve.arc(540,178,30,0,Math.PI*2),ve.fill(),ve.fillStyle="#162441",ve.beginPath(),ve.arc(552,170,27,0,Math.PI*2),ve.fill(),ve.restore()}else{let et=ve.createRadialGradient(512,340,14,512,340,240);et.addColorStop(0,"rgba(255, 252, 238, 0.96)"),et.addColorStop(.35,"rgba(255, 236, 194, 0.56)"),et.addColorStop(1,"rgba(255, 236, 194, 0)"),ve.fillStyle=et,ve.fillRect(0,0,768,768),ve.fillStyle="rgba(255, 252, 246, 0.55)";for(let[bt,Rt,ot,tn]of[[190,210,120,26],[250,204,85,22],[580,168,110,22]])ve.beginPath(),ve.ellipse(bt,Rt,ot,tn,0,0,Math.PI*2),ve.fill()}let B=A?[{y:505,amp:46,freq:.007,phase:.4,color:"#27334d"},{y:566,amp:34,freq:.011,phase:1.9,color:"#1d263b"},{y:632,amp:24,freq:.016,phase:3.4,color:"#141a29"}]:[{y:505,amp:46,freq:.007,phase:.4,color:"#b7c8d8"},{y:566,amp:34,freq:.011,phase:1.9,color:"#94abbc"},{y:632,amp:24,freq:.016,phase:3.4,color:"#6f877d"}];for(let et of B){ve.fillStyle=et.color,ve.beginPath(),ve.moveTo(0,768);for(let bt=0;bt<=768;bt+=12){let Rt=Math.sin(bt*et.freq+et.phase)*et.amp+Math.cos(bt*et.freq*2.1-et.phase)*(et.amp*.42);ve.lineTo(bt,et.y-Rt)}ve.lineTo(768,768),ve.closePath(),ve.fill()}let dt=o(new Rn(W));return dt.colorSpace=Yt,dt}let te=K(!1),ie=K(!0),De=null,Oe=null,ht=new Ge("#dcebfb"),Qe=new Ge("#16223b"),lt=new Ge("#7087ae"),ce=new Ge("#ffffff"),me=o(new Ln({color:"#fff5e0",transparent:!0,opacity:.06})),Pe=o(new Ln({color:l?"#ffffff":"#dcebfb",map:te}));function Ve(A,W,ve){if(!u)return;let Ue=new URL(`../images/studio-photos/${A}`,import.meta.url);o(u.load(Ue.href,B=>{if(a)return;B.colorSpace=Yt,B.anisotropy=4;let dt=B.image.width/B.image.height,et=Math.min(1,W/dt),bt=Math.min(1,dt/W);B.repeat.set(et,bt),B.offset.set((1-et)*.5,(1-bt)*.18),ve(B),tu(),s()}))}let Fe=o(new Ln({color:"#ffebc4"})),Ke=d("/assets/images/photography/dongling-pass.webp","#7b94a8");function at({width:A,height:W,depth:ve=.14,border:Ue=.13,matInset:B=.22,artMaterial:dt}){let et=new vt;et.name="studio-photo-frame";let bt=new G(_(A,W,ve,Math.min(.034,ve*.32),3),x);bt.castShadow=n,bt.receiveShadow=n,et.add(bt);let Rt=Math.max(.2,A-Ue*2),ot=Math.max(.2,W-Ue*2),tn=new G(o(new Vt(Rt,ot)),D);tn.position.z=ve/2+.004,et.add(tn);let cn=Math.max(.15,Rt-B*2),kt=Math.max(.15,ot-B*2),At=new G(o(new Vt(cn,kt)),dt);At.position.z=ve/2+.009,et.add(At);let jt=new G(o(new Vt(Rt,ot)),oe);return jt.position.z=ve/2+.013,et.add(jt),et}let de=o(new Ze({color:"#cfd5de",roughness:.28,metalness:.8})),Te=o(new Ze({color:"#dfe4ec",roughness:.2,metalness:.86})),ye=o(new Ze({color:"#1b1d22",roughness:.72,metalness:.18})),Y=o(new Ze({color:"#22252b",roughness:.56,metalness:.12})),Ee=o(new Ln({color:"#dcebff",transparent:!0,opacity:.08})),Le=o(new Ze({color:"#202329",roughness:.45,metalness:.45})),Ye=o(new Ze({color:"#07090d",roughness:.52,metalness:.06,envMapIntensity:.1})),ke=o(new Ln({color:"#06070a"})),tt=o(new Ze({color:"#1b2c48",roughness:.08,metalness:.65})),k=o(new Ln({color:"#28c840"})),st=o(new Ln({color:"#32d74b"})),He=o(new Ze({color:"#181a1f",roughness:.9,metalness:.05})),P=o(new Ze({color:"#d8dce2",roughness:.3,metalness:.78})),y=o(new Ze({color:"#14161b",roughness:.6,metalness:.4})),q=o(new Dn({blending:Oi,depthTest:!0,depthWrite:!0,transparent:!1,side:ui,vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `})),$=new vt;$.name="studio-room-shell";let he=32.4,we=29.6,Re=26,Q=-7.4,pe=Q+Re,O=7.6,ae=-7.2,fe=22.4,Se=-16.2,ue=16.2,ge=3.8,Ne=2.6,I=11.4,be=10.6,se=I-.4,Me=be-.4,Ie=-be/2+.08,L=be/2-.2,ne=new G(o(new Vt(he,we)),b);ne.rotation.x=-Math.PI/2,ne.position.set(0,Q,O),ne.receiveShadow=n,$.add(ne);let le=o(new Vt(.045,we));le.rotateX(-Math.PI/2);for(let A=-14.4;A<=14.4;A+=2.4){let W=new G(le,v);W.position.set(A,Q+.004,O),$.add(W)}let Ae=new G(o(new Vt(he,we)),M);Ae.rotation.x=Math.PI/2,Ae.position.set(0,pe,O),$.add(Ae);let Be=new vt;Be.name="studio-ceiling-pendant",Be.position.set(-.4,pe,6.2);let ct=new G(hs(o,[[0,0],[.48,0],[.46,-.06],[.36,-.14],[.08,-.18],[0,-.18]],28),X);Be.add(ct);let Pt=new G(o(new pt(.032,.032,3.1,12)),X);Pt.position.y=-1.62,Be.add(Pt);let zt=new G(hs(o,[[0,0],[.12,0],[.34,-.14],[.42,-.24],[0,-.24]],28),X);zt.position.y=-2.72,Be.add(zt);let Wt=new G(hs(o,[[.38,0],[.95,-.18],[1.68,-.58],[2.08,-1.06],[2.12,-1.24],[2.04,-1.28],[1.96,-1.16],[1.56,-.64],[.36,-.06]],44),Z);Wt.name="studio-ceiling-pendant-shade",Wt.position.y=-2.86,Wt.castShadow=n,Be.add(Wt);let Kt=o(new Ze({color:"#f3eee6",roughness:.62,emissive:"#ffe2bd",emissiveIntensity:0})),Dt=new G(o(new wi(.46,20,16)),Kt);Dt.name="studio-ceiling-pendant-bulb",Dt.scale.set(1.12,.86,1.12),Dt.position.y=-3.72,Be.add(Dt);let fn=new Os("#ffe9cb",0,0,Math.PI*.41,1,2);fn.name="studio-ceiling-downlight",fn.position.y=-4.26,fn.target.position.y=-8;let rn=new Bi("#ffe0b5",0,0,2);rn.name="studio-ceiling-spill",rn.position.copy(fn.position),Be.add(fn,fn.target,rn),$.add(Be);let Gt=Q+Re/2,xn=new G(o(new Vt(he,Re)),m);xn.position.set(0,Gt,ae),xn.receiveShadow=n,$.add(xn);let mn=new G(o(new Vt(he,Re)),p);mn.rotation.y=Math.PI,mn.position.set(0,Gt,fe),mn.receiveShadow=n,$.add(mn);let Tn=new Fi;Tn.moveTo(-we/2,-Re/2),Tn.lineTo(we/2,-Re/2),Tn.lineTo(we/2,Re/2),Tn.lineTo(-we/2,Re/2),Tn.closePath();let $n=O-Ne,On=ge-Gt,Pn=new rr;Pn.moveTo($n-se/2,On+Ie),Pn.lineTo($n-se/2,On+L),Pn.lineTo($n+se/2,On+L),Pn.lineTo($n+se/2,On+Ie),Pn.closePath(),Tn.holes.push(Pn);let ri=o(new aa(Tn)),Ai=ri.getAttribute("uv");for(let A=0;A<Ai.count;A++)Ai.setXY(A,Ai.getX(A)/we+.5,Ai.getY(A)/Re+.5);let _i=new G(ri,m);_i.name="studio-west-wall",_i.rotation.y=Math.PI/2,_i.position.set(Se,Gt,O),_i.receiveShadow=n,$.add(_i);let Qn=new G(o(new Vt(we,Re)),m);Qn.rotation.y=-Math.PI/2,Qn.position.set(ue,Gt,O),Qn.receiveShadow=n,$.add(Qn);let Hi=.72,Ei=Q+Hi/2,Cn=o(new vn(he,Hi,.12)),kn=o(new vn(.12,Hi,we)),T=new G(Cn,w);T.position.set(0,Ei,ae+.06),$.add(T);let V=new G(Cn,w);V.position.set(0,Ei,fe-.06),$.add(V);let J=new G(kn,w);J.position.set(Se+.06,Ei,O),$.add(J);let ee=new G(kn,w);ee.position.set(ue-.06,Ei,O),$.add(ee);let j=Q+5.2,ze=o(new vn(he,.14,.09)),je=o(new vn(.09,.14,we));for(let[A,W]of[[ae+.045,j],[fe-.045,j]]){let ve=new G(ze,w);ve.position.set(0,W,A),$.add(ve)}let We=new G(je,w);We.position.set(ue-.045,j,O),$.add(We);let nt=Q+.032,rt=pr(16.6,11.8,.85),xt=o(new ii(rt,{depth:.018,bevelEnabled:!1,curveSegments:16}));xt.rotateX(-Math.PI/2);let Mt=new G(xt,H);Mt.position.set(.2,Q+.002,2.5),Mt.receiveShadow=n,$.add(Mt);let it=pr(15.6,10.8,.65),Ft=o(new ii(it,{depth:.014,bevelEnabled:!1,curveSegments:16}));Ft.rotateX(-Math.PI/2);let on=new G(Ft,F);on.position.set(.2,Q+.018,2.5),on.receiveShadow=n,$.add(on);let Zt=Q+.032,qt=pr(18.4,10.8,.95),wn=o(new ii(qt,{depth:.03,bevelEnabled:!1,curveSegments:16}));wn.rotateX(-Math.PI/2);let $e=new G(wn,F);$e.position.set(-1,Q+.002,15.8),$e.receiveShadow=n,$.add($e);let Lt=new vt;Lt.name="studio-window",Lt.position.set(Se+.08,ge,Ne),Lt.rotation.y=Math.PI/2;let Nt=new C,z=new Ut;function _e(A){return z.copy(Lt.matrixWorld).invert(),Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z)}let Ce={value:new C(0,0,16)};Pe.side=Nn,Pe.customProgramCacheKey=()=>"studio-window-vista-depth",Pe.onBeforeCompile=A=>{A.uniforms.studioVistaEye=Ce,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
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
            float azimuthSpan = 3.7 * atan(${se.toFixed(2)} * 0.5 / referenceDepth);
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
      `).replace("#include <map_fragment>",Tt.map_fragment.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",`
          vec3 sightline = studioLandscapePos - studioVistaEye;
          vec2 farUv = projectVista(sightline, 62.0);
          float depth = mix(30.0, 62.0, smoothstep(0.08, 0.43, farUv.y));
          vec2 vistaUv = softenVistaEdges(projectVista(sightline, depth));
          vec2 photoUv = (mapTransform * vec3(vistaUv, 1.0)).xy;
          vec4 sampledDiffuseColor = texture2D( map, photoUv );
        `))};let ut=new G(o(new wi(52,48,32)),Pe);ut.name="studio-window-vista",ut.raycast=()=>!1,ut.onBeforeRender=(A,W,ve)=>{Ce.value.copy(_e(ve))},Lt.add(ut);let Xe=se/Me;Ve("window-vista.webp",Xe,A=>{De=A}),Ve("window-vista-dusk.webp",Xe,A=>{Oe=A});let yt=L-Ie,ln=(Ie+L)/2,Bt=new G(o(new Vt(se,yt)),me);Bt.name="studio-window-glass",Bt.position.set(0,ln,.035),Bt.onBeforeRender=(A,W,ve)=>{let Ue=_e(ve),dt=1-mi.clamp(Ue.z/Math.max(Ue.length(),1),0,1);me.opacity=(Zs?.08:.06)+.09*dt*dt},Lt.add(Bt);let In=.58,oi=o(new Vt(In,yt)),Wi=o(new Vt(se,In));for(let A of[-1,1]){let W=new G(oi,m);W.name="studio-window-jamb-reveal",W.rotation.y=-A*Math.PI/2,W.position.set(A*se/2,ln,-.08-In/2),W.receiveShadow=n,Lt.add(W);let ve=new G(Wi,m);ve.name="studio-window-sill-reveal",ve.rotation.x=A*Math.PI/2,ve.position.set(0,A>0?L:Ie,-.08-In/2),ve.receiveShadow=n,Lt.add(ve)}let ai=new Fi,Ri=(I+.44)/2,Ts=(I-.36)/2;ai.moveTo(-Ri,.88),ai.lineTo(Ri,.88),ai.lineTo(Ri,-.62),ai.lineTo(Ts,-.62),ai.quadraticCurveTo(0,.44,-Ts,-.62),ai.lineTo(-Ri,-.62),ai.closePath();let Pi=o(new ii(ai,{depth:.26,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:24})),Ci=new G(Pi,w);Ci.position.set(0,be/2-.42,.02),Ci.castShadow=n,Lt.add(Ci);let Ii=new G(_(I+.92,.24,.42,.04,3),w);Ii.position.set(0,be/2+.46,.18),Ii.castShadow=n,Lt.add(Ii);let Ca=new G(_(I+1.16,.32,.88,.05,3),w);Ca.position.set(0,-be/2-.05,.38),Ca.castShadow=n,Ca.receiveShadow=n,Lt.add(Ca);for(let A of[-I/2,I/2]){let W=new G(_(.36,be,.28,.03,2),w);W.position.set(A,0,.12),W.castShadow=n,Lt.add(W)}let vh=new G(_(.18,be-.3,.22,.025,2),w);vh.position.set(0,0,.12),vh.castShadow=n,Lt.add(vh);let yh=new G(_(I-.3,.16,.2,.025,2),w);yh.position.set(0,.85,.12),yh.castShadow=n,Lt.add(yh);let Wd=new G(o(new un(.08,.34,.04,2,.015)),X);Wd.position.set(0,-.35,.24),Lt.add(Wd);let Sh=new G(o(new pt(.018,.014,.24,10)),X);Sh.rotation.z=.35,Sh.position.set(.05,-.42,.28),Lt.add(Sh);let mr=be/2+.85,yo=1.06,Ia=new G(o(new pt(.075,.075,I+4.6,18)),X);Ia.name="studio-curtain-rod",Ia.rotation.z=Math.PI/2,Ia.position.set(0,mr,yo),Lt.add(Ia);for(let A of[-1,1]){let W=new G(o(new wi(.17,18,14)),X);W.position.set(A*((I+4.6)/2+.12),mr,yo),Lt.add(W);let ve=new G(o(new pt(.045,.045,yo,10)),X);ve.rotation.x=Math.PI/2,ve.position.set(A*(I/2+1.55),mr,yo/2),Lt.add(ve)}let So=o(new bn({color:"#f5f0e6",map:h.voile,bumpMap:h.linen,bumpScale:.004,transparent:!0,opacity:.88,side:qn,depthWrite:!1,roughness:.9,metalness:0,sheen:1,sheenColor:new Ge("#fff6e6"),sheenRoughness:.42,emissive:new Ge("#ffeccb"),emissiveIntensity:.14})),xm=X,wm=(Q-Lt.position.y+.18)*-1+(mr-.16),Mh=[-1,1].map(A=>{let W=j0(o,{side:A,height:wm,topY:mr-.16,baseZ:yo,outerX:I/2+2.05,openInnerX:I/2+.22,closedInnerX:.05,pleats:11,material:So,ringMaterial:xm,rodY:mr});return Lt.add(W.group),W}),Xd=Mh.map(A=>A.mesh),li=0,gr=0;$.add(Lt);let ei=ym({track:o,shadow:n,hasBrowserDom:l,textures:h,bookConfig:i,onTextureLoad:s}),bh=ei.bookcaseGroup;bh.position.set(11.45,Q,-5.58),bh.rotation.y=0,$.add(bh),f($,11.45,Q+.004,-5.58,8.1,3.2,.42,0);let xh=at({width:4.32,height:2.76,artMaterial:Ke});xh.rotation.y=-Math.PI/2,xh.position.set(ue-.08,4.2,8.3),$.add(xh);let Li=new vt;Li.name="studio-east-credenza",Li.position.set(ue-1.55,Q,8.3);let La=new G(_(2.55,3.45,9.8,.08,3),R);La.position.y=2.92,La.castShadow=n,La.receiveShadow=n,Li.add(La);let wh=new G(o(new Vt(9.2,2.95)),ye);wh.rotation.y=-Math.PI/2,wh.position.set(-1.28,2.92,0),Li.add(wh);let Tm=_(.07,2.88,.16,.02,2);for(let A=-4.45;A<=4.45;A+=.31){let W=new G(Tm,w);W.position.set(-1.29,2.92,A),W.castShadow=n,Li.add(W)}for(let A of[-.28,.28]){let W=new G(o(new pt(.028,.028,.62,12)),X);W.position.set(-1.35,2.92,A),Li.add(W)}for(let[A,W]of[[-.95,-4.2],[.95,-4.2],[-.95,4.2],[.95,4.2]]){let ve=new G(o(new pt(.13,.08,1.22,14)),x);ve.position.set(A,.61,W),ve.castShadow=n,Li.add(ve)}let Da=4.65,us=new vt;us.name="studio-turntable",us.position.set(-.06,Da,-1.75);let Na=new G(_(1.78,.24,2.24,.04,3),w);Na.position.y=.12,Na.castShadow=n,Na.receiveShadow=n,us.add(Na);let qd=new G(o(new pt(.72,.74,.06,36)),Te);qd.position.set(.04,.27,.14),us.add(qd);let _r=new vt;_r.position.set(.04,.305,.14);let Am=o(new Ze({color:"#111317",roughness:.22,metalness:.35})),Em=new G(o(new pt(.69,.69,.016,40)),Am);_r.add(Em);let Rm=new G(o(new pt(.23,.23,.02,28)),N);_r.add(Rm);let Pm=new G(o(new pt(.018,.018,.06,12)),X);_r.add(Pm),us.add(_r);let Yd=new G(o(new pt(.11,.13,.1,18)),X);Yd.position.set(-.56,.29,-.68),us.add(Yd);let Ua=new G(o(new pt(.016,.016,1.05,10)),X);Ua.rotation.x=Math.PI/2,Ua.rotation.z=-.32,Ua.position.set(-.38,.35,-.22),us.add(Ua);let Th=new G(o(new un(1.74,.34,2.18,2,.03)),oe);Th.position.set(.28,.56,0),Th.rotation.z=-.34,us.add(Th),Li.add(us);let Xs=new vt;Xs.position.set(-.04,Da,1.15);let Ah=new G(o(new un(1.42,.32,1.76,3,.04)),ye);Ah.position.y=.16,Ah.castShadow=n,Xs.add(Ah);let $d=new G(o(new un(.06,.28,1.68,2,.02)),de);$d.position.set(-.7,.16,0),Xs.add($d);for(let A of[-.48,-.14,.28]){let W=new G(o(new pt(.07,.07,.08,16)),X);W.rotation.z=Math.PI/2,W.position.set(-.75,.16,A),Xs.add(W)}let Cm=o(new Ln({color:"#ffad54"}));for(let[A,W]of[[.1,-.42],[.1,-.1],[.1,.22],[.1,.54]]){let ve=new G(o(new pt(.065,.065,.26,14)),oe);ve.position.set(A,.44,W),Xs.add(ve);let Ue=new G(o(new pt(.024,.024,.15,10)),Cm);Ue.position.set(A,.41,W),Xs.add(Ue)}Li.add(Xs),["#243447","#c8643b","#dfd5c3","#364d3e"].forEach((A,W)=>{let ve=o(new Ze({color:A,roughness:.72})),Ue=new G(o(new un(1.48,1.48,.045,2,.01)),ve);Ue.position.set(.08,Da+.73,2.75+W*.09),Ue.rotation.x=-.16,Ue.castShadow=n,Li.add(Ue)});let Eh=new G(hs(o,[[0,0],[.36,0],[.54,.34],[.52,.72],[.24,1.02],[.28,1.2],[.23,1.22],[.18,1.02],[0,.24]],36),re);Eh.position.set(0,Da,3.85),Eh.castShadow=n,Li.add(Eh),$.add(Li),f($,ue-1.55,Q+.005,8.3,3.2,10.4,.38);let vr=K0(o,n,h).group;vr.position.set(0,nt,6.95),vr.rotation.y=Math.PI,$.add(vr),f($,vr.position.x,nt+.003,vr.position.z,6.2,6.2,.3);let yr=new vt;yr.name="studio-sofa-lounge";let vi=new vt;vi.name="studio-sofa",vi.position.set(-1,Zt,19.2),vi.rotation.y=Math.PI;let Mo=dn(o(new bn({color:"#ddd3c3",map:h.boucle,bumpMap:h.boucle,bumpScale:.022,roughness:.96,metalness:0,sheen:.8,sheenColor:new Ge("#fff3e0"),sheenRoughness:.82})),{rimColor:"#fff4e2",rimStrength:.16,rimPower:2.6}),Im=dn(o(new bn({color:"#cfc3b0",map:h.linen,roughness:.9,sheen:.5,sheenColor:new Ge("#fff0d8")})),{rimColor:"#fff4e2",rimStrength:.12,rimPower:2.8}),Fa=new G(_(14.2,.52,4.7,.06,2),R);Fa.position.y=.3,Fa.castShadow=n,Fa.receiveShadow=n,vi.add(Fa);let Ba=new G(ts(o,15.2,1.3,5.4,{radius:.42,puff:.02,bulge:.03,wrinkle:.008,segs:8,seed:11}),Mo);Ba.position.y=1.2,Ba.castShadow=n,Ba.receiveShadow=n,vi.add(Ba);let Rh=new G(ts(o,12.9,2.9,1.15,{radius:.48,puff:.05,bulge:.06,wrinkle:.01,segs:8,seed:12}),Mo);Rh.position.set(0,3.15,-2.12),Rh.castShadow=n,vi.add(Rh);let Lm=ts(o,1.25,3.05,5.4,{radius:.58,puff:.08,bulge:.05,wrinkle:.012,segs:8,seed:13});for(let A of[-6.98,6.98]){let W=new G(Lm,Mo);W.position.set(A,2.38,0),W.castShadow=n,W.receiveShadow=n,vi.add(W)}let Zd=4.16,Jd=1.16,Kd=4.25;function Dm(A,W,ve,Ue,B,dt=0){let bt=[],Rt=W/2-.02,ot=ve/2-.02;[[Rt,ot],[-Rt,ot],[-Rt,-ot],[Rt,-ot]].forEach(([kt,At],jt)=>{let wt=jt*Math.PI/2;for(let It=0;It<=4;It+=1){let Qt=wt+It/4*(Math.PI/2);bt.push(new C(kt-Math.sign(kt)*.36+Math.cos(Qt)*.36,0,At-Math.sign(At)*.36+Math.sin(Qt)*.36))}});let cn=new G(o(new Ji(new Xn(bt,!0,"centripetal"),96,.035,6,!0)),Im);return cn.position.set(dt,Ue,B),A.add(cn),cn}[-4.3,0,4.3].forEach((A,W)=>{let ve=new G(ts(o,Zd,Jd,Kd,{radius:.34,puff:.1,bulge:.05,sag:.09,sagCenterX:W===1?0:W===0?.3:-.3,waterfall:.16,wrinkle:.016,segs:10,seed:20+W}),Mo);ve.position.set(A,2.42,.42),ve.castShadow=n,ve.receiveShadow=n,vi.add(ve),Dm(vi,Zd-.06,Kd-.06,2.42+Jd/2+.02,.42,A);let Ue=new G(ts(o,4.12,2.62,1.3,{radius:.42,puff:.12,bulge:.14,wrinkle:.02,segs:10,seed:30+W}),Mo);Ue.position.set(A,4.3,-1.3),Ue.rotation.x=-.16,Ue.castShadow=n,vi.add(Ue)});let Nm=dn(o(new bn({color:"#c06c45",map:h.linen,bumpMap:h.linen,bumpScale:.012,roughness:.9,sheen:.4,sheenColor:new Ge("#ffd8be"),sheenRoughness:.7})),{rimColor:"#ffe3c8",rimStrength:.14,rimPower:2.6}),Um=dn(o(new bn({color:"#61756a",roughness:.62,sheen:1,sheenColor:new Ge("#d8eadc"),sheenRoughness:.32})),{rimColor:"#e6f2e8",rimStrength:.18,rimPower:2.2}),Fm=dn(o(new bn({color:"#efe7da",map:h.boucle,bumpMap:h.boucle,bumpScale:.03,roughness:.97,sheen:.7,sheenColor:new Ge("#ffffff"),sheenRoughness:.85})),{rimColor:"#fffaf0",rimStrength:.14,rimPower:2.6}),Bm=dn(o(new bn({color:"#ffffff",map:h.stripe,bumpMap:h.linen,bumpScale:.01,roughness:.88,sheen:.3,sheenColor:new Ge("#fff2e0")})),{rimColor:"#fff2e0",rimStrength:.12,rimPower:2.6}),Om=[{w:2.25,h:2.25,t:.82,mat:Nm,pos:[-5.12,4.12,.04],rot:[-.3,.3,-.1],seed:1},{w:2.05,h:2.05,t:.78,mat:Um,pos:[-3.55,3.98,.24],rot:[-.34,.08,.14],seed:2},{w:2.15,h:2.15,t:.86,mat:Fm,pos:[5.02,4.1,.04],rot:[-.3,-.3,.09],seed:3},{w:2.9,h:1.4,t:.62,mat:Bm,pos:[3.05,3.8,.42],rot:[-.26,-.1,-.04],seed:4}];for(let A of Om){let{geometry:W,pipingGeometry:ve}=J0(o,A.w,A.h,A.t,{seg:30,pinch:.085,crease:.07,seed:A.seed}),Ue=new vt;Ue.name="studio-throw-pillow";let B=new G(W,A.mat);if(B.castShadow=n,B.receiveShadow=n,Ue.add(B),ve){let dt=new G(ve,A.mat);Ue.add(dt)}Ue.position.set(...A.pos),Ue.rotation.set(...A.rot),vi.add(Ue)}let km=dn(o(new bn({color:"#8a9a8e",map:h.knit,bumpMap:h.knit,bumpScale:.035,roughness:.95,side:qn,sheen:.6,sheenColor:new Ge("#e8f2ea"),sheenRoughness:.8})),{rimColor:"#eef6ee",rimStrength:.16,rimPower:2.4});{let Ue=[],B=[],dt=[],Rt=new Xn([new C(-5.680000000000001,3.2,0),new C(-6.2,3.32,0),new C(-6.48,3.86,0),new C(-6.86,4.225,0),new C(-7.4,4.125,0),new C(-7.7,3.635,0),new C(-7.760000000000001,2.5849999999999995,0),new C(-7.73,1.4349999999999996,0)],!1,"centripetal"),ot=new C;for(let kt=0;kt<=18;kt++){let At=kt/18,jt=(At-.5)*3.6+.25;for(let wt=0;wt<=40;wt++){let It=wt/40;Rt.getPointAt(It,ot);let Qt=ot.x,ps=ot.y,nn=Math.sin(At*Math.PI*4+It*1.5)*.08*Math.min(1,It*2.2),tl=It>.5?Math.sin(At*Math.PI*3)*.12*((It-.5)/.5):0;Ue.push(Qt-nn-tl,ps+Math.abs(nn)*.25,jt+Math.sin(It*9+At*2)*.03),B.push(It*2.2,At*2.2)}}for(let kt=0;kt<18;kt++)for(let At=0;At<40;At++){let jt=kt*41+At,wt=jt+1,It=jt+40+1,Qt=It+1;dt.push(jt,Qt,wt,jt,It,Qt)}let tn=new en;tn.setAttribute("position",new ft(Ue,3)),tn.setAttribute("uv",new ft(B,2)),tn.setIndex(dt),tn.computeVertexNormals();let cn=new G(o(tn),km);cn.name="studio-knit-throw",cn.castShadow=n,cn.receiveShadow=n,vi.add(cn)}yr.add(vi),f(yr,-1,Zt+.003,19.2,16,6,.38);let qs=new vt;qs.name="studio-floor-lamp",qs.position.set(8.85,Q,18.8);let zm=new G(hs(o,[[0,0],[1.18,0],[1.22,.08],[1.06,.18],[.26,.24],[0,.24]],36),X);qs.add(zm);let Ph=new G(o(new pt(.085,.11,13.4,16)),X);Ph.position.y=6.85,Ph.castShadow=n,qs.add(Ph);let jd=new G(hs(o,[[1.96,0],[1.76,.95],[1.52,1.95],[1.34,2.72],[1.28,2.72],[1.48,1.9],[1.9,0]],36),Fe);jd.position.y=12.05,qs.add(jd);let Qd=new G(o(new wi(.16,16,12)),X);Qd.position.y=14.96,qs.add(Qd),yr.add(qs),f(yr,8.85,Q+.005,18.8,2.8,2.8,.36),$.add(yr),c.add($);let zn=new vt;zn.name="studio-desk";let Oa=14.2,ef=6.5,Sr=.28,Ys=-.24,Ch=4,tf=.008,Ih=(ef-tf*(Ch-1))/Ch,Gm=_(Oa,Sr,Ih,.036,3);for(let A=0;A<Ch;A++){let W=Ys-ef/2+Ih/2+A*(Ih+tf),ve=A%2===0?S:E,Ue=new G(Gm,ve);Ue.position.set(0,-Sr/2,W),Ue.castShadow=n,Ue.receiveShadow=n,zn.add(Ue)}let nf=new G(o(new pt(.16,.16,.008,28)),X);nf.position.set(-1.02,.003,-2.88),zn.add(nf);let sf=new G(o(new pt(.125,.125,.01,24)),ye);sf.position.set(-1.02,.004,-2.88),zn.add(sf);let Lh=Math.abs(Q)-Sr,Vm=o(new pt(.22,.14,Lh,20));for(let A of[Ys-2.55,Ys+2.55]){let W=new G(Vm,w);W.position.set(-Oa/2+.78,-Sr-Lh/2,A),W.castShadow=n,W.receiveShadow=n,zn.add(W)}let rf=new G(_(.22,.26,5.1,.04,2),w);rf.position.set(-Oa/2+.78,Q+1.65,Ys),zn.add(rf);let Dh=3.65,Nh=Lh,Uh=5.7,Fh=Oa/2-Dh/2-.48,ka=new G(_(Dh,Nh,Uh,.05,3),w);ka.position.set(Fh,-Sr-Nh/2,Ys),ka.castShadow=n,ka.receiveShadow=n,zn.add(ka);let Bh=(Nh-.48)/3,Hm=_(Dh-.22,Bh-.08,.09,.025,2),of=o(new pt(.026,.026,.96,14));of.rotateZ(Math.PI/2);for(let A=0;A<3;A++){let W=-Sr-.18-Bh/2-A*(Bh+.08),ve=new G(Hm,S);ve.position.set(Fh,W,Ys+Uh/2+.045),zn.add(ve);let Ue=new G(of,X);Ue.position.set(Fh,W+.12,Ys+Uh/2+.13),zn.add(Ue)}let af=3.96,lf=2.56,Oh=.0175,Wm=pr(af,lf,.15),cf=o(new ii(Wm,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.004,bevelSegments:2,curveSegments:16}));cf.rotateX(-Math.PI/2);let za=new G(cf,U);za.name="studio-desk-pad",za.position.set(0,.003,.14),za.receiveShadow=n,zn.add(za);let Xm=o(new Ze({color:"#94502e",bumpMap:h.linen,bumpScale:.004,roughness:.6,metalness:.05})),hf=new G(o(new un(.26,.012,.13,2,.004)),Xm);hf.position.set(af/2-.28,Oh+.004,.14+lf/2-.16),zn.add(hf),f(zn,0,Oh+.001,.08,3.22,2.26,.34);let Mr=nm(o,n),Ga=Mr.group;Ga.position.set(-2.46,0,-.82),Ga.rotation.y=.3,zn.add(Ga),f(zn,-2.46,.001,-.82,.78,.78,.34);let Sn=im(o,n,h.plaster),Va=Sn.group;Va.position.set(2.78,0,-1.52),Va.rotation.y=-.52,zn.add(Va),f(zn,2.78,.001,-1.52,.72,.72,.36,-.52),c.add(zn);let uf=tm(o);c.add(uf.group);let df=ah(o);c.add(df.points);let ff=ah(o,{count:340,min:[Se+.9,Q+1.2,-3.6],max:[Se+9.5,7.8,8.8],name:"studio-window-dust",sizeScale:1.15,drift:.75,dayOpacity:.86,color:"#fff6e2"});c.add(ff.points);let pf=ah(o,{count:260,min:[Se+1,Q+.8,ae+1],max:[ue-1,pe-2,fe-1],name:"studio-ambient-dust",sizeScale:1.35,drift:.6,dayOpacity:.42,color:"#fff1d8"});c.add(pf.points);let An=new vt;An.name="studio-laptop",An.position.set(0,Oh,.08);let bo=3.04,kh=2.12,Ha=.054,qm=.11,Ym=o(new pt(.085,.085,.01,20));for(let[A,W]of[[-1.24,-.82],[1.24,-.82],[-1.24,.82],[1.24,.82]]){let ve=new G(Ym,He);ve.position.set(A,.005,W),An.add(ve)}let $m=pr(bo,kh,qm),mf=o(new ii($m,{depth:Ha-.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:3,curveSegments:16}));mf.rotateX(-Math.PI/2);let xo=new G(mf,de);xo.position.y=.014,xo.castShadow=n,xo.receiveShadow=n,An.add(xo);let Zm=o(new vn(.46,.018,.028)),gf=new G(Zm,Te);gf.position.set(0,Ha+.004,kh/2-.004),An.add(gf);let _f=new G(o(new vn(.012,.016,.11)),y);_f.position.set(-bo/2-.002,.038,-.68),An.add(_f);let zh=new G(o(new sr(.0045,12)),st);zh.rotation.y=-Math.PI/2,zh.position.set(-bo/2-.0085,.038,-.68),An.add(zh);for(let A of[-.46,-.28]){let W=new G(o(new vn(.012,.013,.072)),y);W.position.set(-bo/2-.002,.038,A),An.add(W)}let Gh=new G(o(new pt(.007,.007,.014,14)),y);Gh.rotation.z=Math.PI/2,Gh.position.set(bo/2+.002,.038,-.44),An.add(Gh);let Vh=2.66,vf=1.02,wo=Ha+.009,yf=-.34,Wa=new G(o(new Vt(Vh,vf)),ye);Wa.rotation.x=-Math.PI/2,Wa.position.set(0,wo,yf),Wa.receiveShadow=n,An.add(Wa);let Hh=new G(o(new Vt(Vh-.03,vf-.03)),Ee);Hh.rotation.x=-Math.PI/2,Hh.position.set(0,wo+8e-4,yf),An.add(Hh);let Xa=Vh-.08,Sf=.022,Mf=-.835,Jm=.17-Mf,Km=[{z:-.76,h:.115,keys:[{u:1.45,kind:"corner-bl",label:"esc"},{u:1,kind:"fn-media",icon:"sun-dim",sub:"F1"},{u:1,kind:"fn-media",icon:"sun-bright",sub:"F2"},{u:1,kind:"fn-media",icon:"expose",sub:"F3"},{u:1,kind:"fn-media",icon:"search",sub:"F4"},{u:1,kind:"fn-media",icon:"mic",sub:"F5"},{u:1,kind:"fn-media",icon:"moon",sub:"F6"},{u:1,kind:"fn-media",icon:"prev",sub:"F7"},{u:1,kind:"fn-media",icon:"play",sub:"F8"},{u:1,kind:"fn-media",icon:"next",sub:"F9"},{u:1,kind:"fn-media",icon:"vol-mute",sub:"F10"},{u:1,kind:"fn-media",icon:"vol-down",sub:"F11"},{u:1,kind:"fn-media",icon:"vol-up",sub:"F12"},{u:1.05,kind:"power",icon:"power"}]},{z:-.6,h:.145,keys:[{u:1,kind:"dual",top:"~",bottom:"`"},{u:1,kind:"dual",top:"!",bottom:"1"},{u:1,kind:"dual",top:"@",bottom:"2"},{u:1,kind:"dual",top:"#",bottom:"3"},{u:1,kind:"dual",top:"$",bottom:"4"},{u:1,kind:"dual",top:"%",bottom:"5"},{u:1,kind:"dual",top:"^",bottom:"6"},{u:1,kind:"dual",top:"&",bottom:"7"},{u:1,kind:"dual",top:"*",bottom:"8"},{u:1,kind:"dual",top:"(",bottom:"9"},{u:1,kind:"dual",top:")",bottom:"0"},{u:1,kind:"dual",top:"_",bottom:"-"},{u:1,kind:"dual",top:"+",bottom:"="},{u:1.5,kind:"mod-right",icon:"backspace",label:"delete"}]},{z:-.43,h:.145,keys:[{u:1.45,kind:"mod-left",icon:"tab",label:"tab"},{u:1,kind:"alpha",label:"Q"},{u:1,kind:"alpha",label:"W"},{u:1,kind:"alpha",label:"E"},{u:1,kind:"alpha",label:"R"},{u:1,kind:"alpha",label:"T"},{u:1,kind:"alpha",label:"Y"},{u:1,kind:"alpha",label:"U"},{u:1,kind:"alpha",label:"I"},{u:1,kind:"alpha",label:"O"},{u:1,kind:"alpha",label:"P"},{u:1,kind:"dual",top:"{",bottom:"["},{u:1,kind:"dual",top:"}",bottom:"]"},{u:1.05,kind:"dual",top:"|",bottom:"\\"}]},{z:-.26,h:.145,keys:[{u:1.75,kind:"mod-left",icon:"caps",label:"caps"},{u:1,kind:"alpha",label:"A"},{u:1,kind:"alpha",label:"S"},{u:1,kind:"alpha",label:"D"},{u:1,kind:"alpha",label:"F",homing:!0},{u:1,kind:"alpha",label:"G"},{u:1,kind:"alpha",label:"H"},{u:1,kind:"alpha",label:"J",homing:!0},{u:1,kind:"alpha",label:"K"},{u:1,kind:"alpha",label:"L"},{u:1,kind:"dual",top:":",bottom:";"},{u:1,kind:"dual",top:'"',bottom:"'"},{u:1.75,kind:"mod-right",icon:"return",label:"return"}]},{z:-.09,h:.145,keys:[{u:2.25,kind:"mod-left",icon:"shift",label:"shift"},{u:1,kind:"alpha",label:"Z"},{u:1,kind:"alpha",label:"X"},{u:1,kind:"alpha",label:"C"},{u:1,kind:"alpha",label:"V"},{u:1,kind:"alpha",label:"B"},{u:1,kind:"alpha",label:"N"},{u:1,kind:"alpha",label:"M"},{u:1,kind:"dual",top:"<",bottom:","},{u:1,kind:"dual",top:">",bottom:"."},{u:1,kind:"dual",top:"?",bottom:"/"},{u:2.25,kind:"mod-right",icon:"shift",label:"shift"}]},{z:.08,h:.15,keys:[{u:1.1,kind:"fn",icon:"globe",label:"fn"},{u:1.1,kind:"mod-center",icon:"ctrl",label:"control"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:5.2,kind:"space",label:""},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1,kind:"arrow-half",dir:"left"},{u:1,kind:"arrow-split"},{u:1,kind:"arrow-half",dir:"right"}]}],$s=[];for(let A of Km){let W=A.keys.reduce((B,dt)=>B+dt.u,0),ve=Xa-Sf*(A.keys.length-1),Ue=-Xa/2;for(let B of A.keys){let dt=B.u/W*ve,et=Ue+dt/2;if(B.kind==="arrow-split"){let bt=(A.h-.012)*.5;$s.push({x:et,z:A.z-(bt+.012)*.5,w:dt,d:bt,kind:"arrow",dir:"up"}),$s.push({x:et,z:A.z+(bt+.012)*.5,w:dt,d:bt,kind:"arrow",dir:"down"})}else if(B.kind==="arrow-half"){let bt=(A.h-.012)*.5;$s.push({x:et,z:A.z+(bt+.012)*.5,w:dt,d:bt,kind:"arrow",dir:B.dir})}else $s.push({...B,x:et,z:A.z,w:dt,d:A.h});Ue+=dt+Sf}}let ds=2048,fs=1024,bf=32,xf=28,qa=A=>bf+(A+Xa/2)/Xa*(ds-bf*2),Ya=A=>xf+(A-Mf)/Jm*(fs-xf*2);function br(A,W,ve,Ue,B){if(A.save(),A.translate(ve,Ue),A.lineCap="round",A.lineJoin="round",A.lineWidth=Math.max(1.8,B*.125),W==="sun-dim"||W==="sun-bright"){let dt=W==="sun-bright"?B*.25:B*.19,et=W==="sun-bright"?B*.36:B*.3,bt=W==="sun-bright"?B*.52:B*.4;A.beginPath(),A.arc(0,0,dt,0,Math.PI*2),A.stroke();for(let Rt=0;Rt<8;Rt+=1){let ot=Rt*Math.PI/4;A.beginPath(),A.moveTo(Math.cos(ot)*et,Math.sin(ot)*et),A.lineTo(Math.cos(ot)*bt,Math.sin(ot)*bt),A.stroke()}}else if(W==="expose")A.strokeRect(-B*.48,-B*.32,B*.46,B*.34),A.strokeRect(B*.06,-B*.38,B*.42,B*.3),A.strokeRect(-B*.18,B*.08,B*.52,B*.3);else if(W==="search")A.beginPath(),A.arc(-B*.08,-B*.08,B*.3,0,Math.PI*2),A.moveTo(B*.14,B*.14),A.lineTo(B*.4,B*.4),A.stroke();else if(W==="mic")A.beginPath(),A.roundRect?.(-B*.16,-B*.42,B*.32,B*.52,B*.15),A.roundRect||A.rect(-B*.16,-B*.42,B*.32,B*.52),A.stroke(),A.beginPath(),A.arc(0,-B*.12,B*.3,0,Math.PI),A.moveTo(0,B*.18),A.lineTo(0,B*.42),A.moveTo(-B*.2,B*.42),A.lineTo(B*.2,B*.42),A.stroke();else if(W==="moon")A.beginPath(),A.arc(B*.05,0,B*.36,.65,Math.PI*2-.65),A.arc(B*.24,-B*.08,B*.28,Math.PI*2-.85,.85,!0),A.closePath(),A.stroke();else if(W==="prev"||W==="next"){let dt=W==="next"?1:-1;for(let et of[-B*.22*dt,B*.18*dt])A.beginPath(),A.moveTo(et-dt*B*.16,-B*.26),A.lineTo(et+dt*B*.18,0),A.lineTo(et-dt*B*.16,B*.26),A.closePath(),A.fill()}else W==="play"?(A.beginPath(),A.moveTo(-B*.36,-B*.28),A.lineTo(-B*.02,0),A.lineTo(-B*.36,B*.28),A.closePath(),A.fill(),A.fillRect(B*.1,-B*.28,B*.1,B*.56),A.fillRect(B*.28,-B*.28,B*.1,B*.56)):W==="vol-mute"||W==="vol-down"||W==="vol-up"?(A.beginPath(),A.moveTo(-B*.4,-B*.14),A.lineTo(-B*.22,-B*.14),A.lineTo(-B*.02,-B*.32),A.lineTo(-B*.02,B*.32),A.lineTo(-B*.22,B*.14),A.lineTo(-B*.4,B*.14),A.closePath(),A.fill(),(W==="vol-down"||W==="vol-up")&&(A.beginPath(),A.arc(B*.02,0,B*.22,-.75,.75),A.stroke()),W==="vol-up"&&(A.beginPath(),A.arc(B*.02,0,B*.4,-.82,.82),A.stroke())):W==="power"?(A.beginPath(),A.arc(0,B*.04,B*.36,-Math.PI*.28,Math.PI*1.28),A.stroke(),A.beginPath(),A.moveTo(0,-B*.42),A.lineTo(0,B*.02),A.stroke()):W==="globe"?(A.beginPath(),A.arc(0,0,B*.38,0,Math.PI*2),A.moveTo(-B*.38,0),A.lineTo(B*.38,0),A.ellipse(0,0,B*.18,B*.38,0,0,Math.PI*2),A.stroke()):W==="ctrl"?(A.beginPath(),A.moveTo(-B*.34,B*.14),A.lineTo(0,-B*.2),A.lineTo(B*.34,B*.14),A.stroke()):W==="option"?(A.beginPath(),A.moveTo(-B*.4,-B*.2),A.lineTo(-B*.1,-B*.2),A.lineTo(B*.14,B*.22),A.lineTo(B*.42,B*.22),A.moveTo(B*.08,-B*.2),A.lineTo(B*.4,-B*.2),A.stroke()):W==="diamond"?(A.beginPath(),A.moveTo(0,-B*.4),A.lineTo(B*.4,0),A.lineTo(0,B*.4),A.lineTo(-B*.4,0),A.closePath(),A.stroke(),A.beginPath(),A.arc(0,0,B*.11,0,Math.PI*2),A.fill()):W==="backspace"?(A.beginPath(),A.moveTo(-B*.44,0),A.lineTo(-B*.16,-B*.28),A.lineTo(B*.42,-B*.28),A.lineTo(B*.42,B*.28),A.lineTo(-B*.16,B*.28),A.closePath(),A.stroke(),A.beginPath(),A.moveTo(-B*.02,-B*.12),A.lineTo(B*.22,B*.12),A.moveTo(B*.22,-B*.12),A.lineTo(-B*.02,B*.12),A.stroke()):W==="tab"?(A.beginPath(),A.moveTo(-B*.38,0),A.lineTo(B*.28,0),A.moveTo(B*.06,-B*.22),A.lineTo(B*.3,0),A.lineTo(B*.06,B*.22),A.moveTo(B*.38,-B*.26),A.lineTo(B*.38,B*.26),A.stroke()):W==="caps"?(A.beginPath(),A.moveTo(0,-B*.36),A.lineTo(B*.34,0),A.lineTo(B*.14,0),A.lineTo(B*.14,B*.2),A.lineTo(-B*.14,B*.2),A.lineTo(-B*.14,0),A.lineTo(-B*.34,0),A.closePath(),A.stroke(),A.fillRect(-B*.14,B*.28,B*.28,B*.09)):W==="shift"?(A.beginPath(),A.moveTo(0,-B*.36),A.lineTo(B*.36,B*.02),A.lineTo(B*.15,B*.02),A.lineTo(B*.15,B*.32),A.lineTo(-B*.15,B*.32),A.lineTo(-B*.15,B*.02),A.lineTo(-B*.36,B*.02),A.closePath(),A.stroke()):W==="return"&&(A.beginPath(),A.moveTo(B*.36,-B*.28),A.lineTo(B*.36,B*.1),A.lineTo(-B*.32,B*.1),A.moveTo(-B*.1,-B*.12),A.lineTo(-B*.34,B*.1),A.lineTo(-B*.1,B*.32),A.stroke());A.restore()}if(l){let A=document.createElement("canvas");A.width=ds,A.height=fs;let W=A.getContext("2d"),ve=document.createElement("canvas");ve.width=ds,ve.height=fs;let Ue=ve.getContext("2d"),B=document.createElement("canvas");B.width=ds,B.height=fs;let dt=B.getContext("2d");if(W&&Ue&&dt){Ue.fillStyle="#20232a",Ue.fillRect(0,0,ds,fs),W.strokeStyle="#edf2fa",W.fillStyle="#edf2fa",W.textBaseline="middle";let et='"SF Pro Text", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';for(let ot of $s){let tn=qa(ot.x-ot.w/2),cn=qa(ot.x+ot.w/2),kt=Ya(ot.z-ot.d/2),At=Ya(ot.z+ot.d/2),jt=cn-tn,wt=At-kt,It=(tn+cn)*.5,Qt=(kt+At)*.5,ps=Ue.createRadialGradient(It,Qt-wt*.08,jt*.06,It,Qt,Math.max(jt,wt)*.65);if(ps.addColorStop(0,"#272b33"),ps.addColorStop(1,"#1d2026"),Ue.fillStyle=ps,Ue.fillRect(tn+2,kt+2,Math.max(1,jt-4),Math.max(1,wt-4)),ot.kind==="alpha")W.font=`500 ${Math.round(wt*.36)}px ${et}`,W.textAlign="center",W.fillText(ot.label,It,Qt-wt*.02),ot.homing&&W.fillRect(It-jt*.14,At-wt*.16,jt*.28,2.6);else if(ot.kind==="dual")W.textAlign="center",W.font=`500 ${Math.round(wt*.25)}px ${et}`,W.fillText(ot.top,It,kt+wt*.31),W.font=`500 ${Math.round(wt*.28)}px ${et}`,W.fillText(ot.bottom,It,kt+wt*.7);else if(ot.kind==="corner-bl")W.textAlign="left",W.font=`500 ${Math.round(wt*.27)}px ${et}`,W.fillText(ot.label,tn+jt*.13,At-wt*.28);else if(ot.kind==="fn-media")br(W,ot.icon,It,kt+wt*.39,wt*.4),W.textAlign="center",W.font=`500 ${Math.round(wt*.19)}px ${et}`,W.fillText(ot.sub,It,At-wt*.19);else if(ot.kind==="power")br(W,"power",It,Qt,wt*.48);else if(ot.kind==="mod-left")br(W,ot.icon,tn+jt*.22,kt+wt*.3,wt*.27),W.textAlign="left",W.font=`500 ${Math.round(wt*.2)}px ${et}`,W.fillText(ot.label,tn+jt*.11,At-wt*.22);else if(ot.kind==="mod-right")br(W,ot.icon,cn-jt*.22,kt+wt*.3,wt*.27),W.textAlign="right",W.font=`500 ${Math.round(wt*.2)}px ${et}`,W.fillText(ot.label,cn-jt*.11,At-wt*.22);else if(ot.kind==="mod-center")br(W,ot.icon,cn-jt*.24,kt+wt*.28,wt*.25),W.textAlign="center",W.font=`500 ${Math.round(wt*.175)}px ${et}`,W.fillText(ot.label,It,At-wt*.21);else if(ot.kind==="fn")br(W,"globe",cn-jt*.25,kt+wt*.28,wt*.25),W.textAlign="left",W.font=`500 ${Math.round(wt*.19)}px ${et}`,W.fillText("fn",tn+jt*.14,At-wt*.21);else if(ot.kind==="arrow"){let nn=Math.min(jt,wt)*.22;W.beginPath(),ot.dir==="up"?(W.moveTo(It,Qt-nn),W.lineTo(It+nn*1.15,Qt+nn*.85),W.lineTo(It-nn*1.15,Qt+nn*.85)):ot.dir==="down"?(W.moveTo(It,Qt+nn),W.lineTo(It+nn*1.15,Qt-nn*.85),W.lineTo(It-nn*1.15,Qt-nn*.85)):ot.dir==="left"?(W.moveTo(It-nn,Qt),W.lineTo(It+nn*.85,Qt-nn*1.1),W.lineTo(It+nn*.85,Qt+nn*1.1)):(W.moveTo(It+nn,Qt),W.lineTo(It-nn*.85,Qt-nn*1.1),W.lineTo(It-nn*.85,Qt+nn*1.1)),W.closePath(),W.fill()}}Ue.save(),Ue.globalAlpha=.92,Ue.drawImage(A,0,0),Ue.restore(),dt.fillStyle="#000000",dt.fillRect(0,0,ds,fs),dt.drawImage(A,0,0);let bt=o(new Rn(ve));bt.colorSpace=Yt,bt.anisotropy=8;let Rt=o(new Rn(B));Rt.colorSpace=Yt,Rt.anisotropy=8,Y.color.set("#ffffff"),Y.map=bt,Y.emissive.set("#dcebff"),Y.emissiveMap=Rt,Y.emissiveIntensity=.06,Y.needsUpdate=!0}}let Wh=[],wf=[],Tf=[],Af=[],jm=4/ds,Qm=1-4/fs,Di=.012,$a=.004;function To(A,W,ve,Ue,B,dt,et,bt){let Rt=Wh.length/3,ot=W[0]-A[0],tn=W[1]-A[1],cn=W[2]-A[2],kt=ve[0]-A[0],At=ve[1]-A[1],jt=ve[2]-A[2],wt=tn*jt-cn*At,It=cn*kt-ot*jt,Qt=ot*At-tn*kt,ps=Math.hypot(wt,It,Qt)||1;wt/=ps,It/=ps,Qt/=ps;for(let[nn,tl]of[[A,B],[W,dt],[ve,et],[Ue,bt]])Wh.push(nn[0],nn[1],nn[2]),wf.push(wt,It,Qt),Tf.push(tl[0],tl[1]);Af.push(Rt,Rt+1,Rt+2,Rt,Rt+2,Rt+3)}for(let A of $s){let W=A.x-A.w/2,ve=A.x+A.w/2,Ue=A.z-A.d/2,B=A.z+A.d/2,dt=W+$a,et=ve-$a,bt=Ue+$a,Rt=B-$a,ot=qa(dt)/ds,tn=qa(et)/ds,cn=1-Ya(bt)/fs,kt=1-Ya(Rt)/fs;To([dt,Di,bt],[dt,Di,Rt],[et,Di,Rt],[et,Di,bt],[ot,cn],[ot,kt],[tn,kt],[tn,cn]);let At=[jm,Qm];To([W,0,B],[ve,0,B],[et,Di,Rt],[dt,Di,Rt],At,At,At,At),To([ve,0,Ue],[W,0,Ue],[dt,Di,bt],[et,Di,bt],At,At,At,At),To([W,0,Ue],[W,0,B],[dt,Di,Rt],[dt,Di,bt],At,At,At,At),To([ve,0,B],[ve,0,Ue],[et,Di,bt],[et,Di,Rt],At,At,At,At)}let Ao=o(new en);Ao.setAttribute("position",new ft(Wh,3)),Ao.setAttribute("normal",new ft(wf,3)),Ao.setAttribute("uv",new ft(Tf,2)),Ao.setIndex(Af);let Za=new G(Ao,Y);Za.name="studio-keyboard-keys",Za.position.y=wo+5e-4,Za.receiveShadow=n,An.add(Za);let Ef=1.1,Rf=.68,Pf=.59,eg=o(new Ln({color:"#aeb5bf"})),Xh=new G(o(new Vt(Ef+.012,Rf+.012)),eg);Xh.rotation.x=-Math.PI/2,Xh.position.set(0,wo+5e-4,Pf),An.add(Xh);let Ja=new G(o(new Vt(Ef,Rf)),P);Ja.rotation.x=-Math.PI/2,Ja.position.set(0,wo+.001,Pf),An.add(Ja);let Cf=-kh/2+.06,If=Ha+.022,qh=new G(o(new pt(.03,.03,2.38,20)),Le);qh.rotation.z=Math.PI/2,qh.position.set(0,If,Cf),An.add(qh);let Gn=new vt;Gn.name="studio-lid",Gn.position.set(0,If,Cf);let Ka=-.27925268,Eo=Math.PI/2;Gn.rotation.x=Eo;let Yh=3.04,ja=2.01,$h=.022,Qa=ja/2+.015,tg=pr(Yh,ja,.1),ng=o(new ii(tg,{depth:$h,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16})),Ro=new G(ng,de);Ro.position.set(0,Qa,-$h-.002),Ro.castShadow=n,Ro.receiveShadow=n,Gn.add(Ro);let{lidEmblemGroup:Zh,lidCrestFace:m2,hitMeshes:ig,setLanguage:sg,getLanguage:rg}=om({track:o,hasBrowserDom:l,initialLanguage:e,lidCenterY:Qa,lidThick:$h,onTextureLoad:s});Gn.add(Zh);let og=pr(Yh-.036,ja-.036,.082),ag=o(new ii(og,{depth:.002,bevelEnabled:!1,curveSegments:14})),Jh=new G(ag,Ye);Jh.position.set(0,Qa,.0025),Gn.add(Jh);let Kh=Qa+.012,Po=.0062,lg=o(new Vt(2.88,1.8)),As=new G(lg,q);As.name="studio-screen-cutout",As.position.set(0,Kh,Po),As.renderOrder=-1,Gn.add(As);let Co=new _n;Co.name="studio-css3d-anchor",Co.position.set(0,Kh,Po),Co.scale.set(1,1,1),Gn.add(Co);let cg=.34,Lf=.05,hg=c2(cg,Lf,.018),ug=o(new ii(hg,{depth:.002,bevelEnabled:!1,curveSegments:8})),Df=new G(ug,ke),jh=Kh+1.8/2-Lf/2+.002;Df.position.set(0,jh,Po+.0022),Gn.add(Df);let Nf=new G(o(new sr(.009,16)),tt);Nf.position.set(0,jh,Po+.0046),Gn.add(Nf);let Qh=new G(o(new sr(.0038,12)),k);Qh.position.set(.042,jh,Po+.0046),Gn.add(Qh),An.add(Gn),c.add(An);let Uf=new C,Ff=c.quaternion.clone(),Bf=new C,Of=new C,eu=new Ut;function kf(){return As.getWorldPosition(Uf),As.getWorldQuaternion(Ff),eu.makeRotationFromQuaternion(Ff),Bf.set(0,0,1).applyMatrix4(eu).normalize(),Of.set(0,1,0).applyMatrix4(eu).normalize(),{center:Uf.toArray(),normal:Bf.toArray(),up:Of.toArray(),lidWidth:Yh,lidHeight:ja}}function dg(){let A=Gn.rotation.x;Gn.rotation.x=Ka;let W=kf();return Gn.rotation.x=A,Gn.updateWorldMatrix(!0,!0),W}function zf(A){let W=Math.min(1,Math.max(0,A));Gn.rotation.x=W>=1?Ka:W<=0?Eo:Eo+(Ka-Eo)*W,Zh.rotation.z=W>.55?Math.PI:0}zf(t?1:0);let fg=new Ge("#e7dfd2"),pg=new Ge("#4d535e"),mg=new Ge("#ded4c3"),gg=new Ge("#494d57"),_g=new Ge("#eeeae0"),vg=new Ge("#444953"),yg=new Ge("#be986e"),Sg=new Ge("#3a2f26"),Mg=new Ge("#cda77b"),bg=new Ge("#524030"),xg=new Ge("#be9568"),wg=new Ge("#473729"),Tg=new Ge("#9c968d"),Ag=new Ge("#2e323c");function Eg({evening:A=!1,lampOn:W=!0,focused:ve=!1}={}){let Ue=A?1:0;m.color.copy(fg).lerp(pg,Ue),p.color.copy(mg).lerp(gg,Ue),M.color.copy(_g).lerp(vg,Ue),b.color.copy(yg).lerp(Sg,Ue*.72),S.color.copy(Mg).lerp(bg,Ue*.72),E.color.copy(xg).lerp(wg,Ue*.72),U.color.copy(Tg).lerp(Ag,Ue),me.color.set(A?"#283c62":"#f7ead0"),me.opacity=A?.08:.06,Fe.color.set(A?"#ffe0a6":"#f2e6cf"),fn.intensity=A?100:0,rn.intensity=A?24:0,Kt.emissiveIntensity=A?.92:0,Z.emissiveIntensity=A?.16:0,Ee.opacity=A?.52:.04,Y.emissiveMap&&(Y.emissiveIntensity=A?.68:.06),Mr.setLit({lampOn:W,evening:A}),ei.setAtmosphere({evening:A}),So.color.set(A?"#e9e2d6":"#f5f0e6"),So.emissive.set(A?"#2a3550":"#ffeccb"),Zs=!!A,tu(),Qh.visible=!!ve}let Zs=!1;function tu(){let A=li*li*(3-2*li);So.emissiveIntensity=Zs?.05+.05*A:.12+.16*A,So.opacity=.84+.1*A;let W=Zs&&Oe||De,Ue=W||(Zs?ie:te);Pe.map!==Ue&&(Pe.map=Ue,Pe.needsUpdate=!0);let B=ce;Ue?W&&Zs&&!Oe&&(B=lt):B=Zs?Qe:ht,Pe.color.copy(B).multiplyScalar(1-.42*A)}function Gf(A){return gr=A?1:0,gr}function Vf(){return Gf(gr<.5)}function Rg(){return li}function Hf(){return 1-.72*(li*li*(3-2*li))}let el=null;function Pg(A=null){el=A||null,ei.setHoveredBook(typeof el=="string"&&el.startsWith("book:")?el:null)}function Cg(A,W=0,ve=null){return A==="lamp"?(Mr.pullChain(),!0):A==="rubiks"?Sn.twist(ve):A==="curtain"?(Vf(),!0):!1}function Ig(){c.updateMatrixWorld(!0);let A=Sn.getCenterWorld(new C),W=A.clone().add(new C(.62,.92,1.38));return{target:A.toArray(),position:W.toArray()}}function Lg({time:A=0,dt:W=1/60,dpr:ve=1,pointerWorld:Ue=null,evening:B=!1,lampOn:dt=!0,focusMix:et=0}={}){let bt=li;if(W===0)li=gr;else{let kt=gr-li;Math.abs(kt)>5e-4?li+=Math.sign(kt)*Math.min(Math.abs(kt),W*.62):li=gr}li!==bt&&tu();let Rt=B?1:Hf();uf.update({time:A,evening:B,lampOn:dt,focusMix:et,sunlight:Rt}),df.update({time:A,dpr:ve,pointerWorld:Ue,evening:B,lampOn:dt,focusMix:et,sunlight:Rt}),ff.update({time:A,dpr:ve,pointerWorld:Ue,evening:B,lampOn:dt,focusMix:et,sunlight:Rt}),pf.update({time:A,dpr:ve,pointerWorld:Ue,evening:B,lampOn:dt,focusMix:et,sunlight:.6+.4*Rt}),Mr.update({time:A,dt:W});let ot=Sn.isTwisting();Sn.update({dt:W,instant:W===0});let tn=ei.update({time:A,dt:W}),cn=1-.6*(B?1:0);for(let kt of Mh)kt.update({closure:li,time:A,breeze:cn});return _r.rotation.y=A*1.45,tn||ot||Sn.isTwisting()}let Dg=[{id:"lamp",targets:Mr.hitMeshes,recursive:!1},{id:"rubiks",targets:Sn.hitMeshes,recursive:!1},{id:"curtain",targets:Xd,recursive:!1},...ei.interactiveItems,{id:"laptop",targets:[An],recursive:!0}];function Ng(){if(!a){a=!0;for(let A of r)A.dispose();r.clear()}}return{root:c,roomGroup:$,deskGroup:zn,macbookGroup:An,lidGroup:Gn,lidEmblemGroup:Zh,lampGroup:Ga,rubiksCubeGroup:Va,chairGroup:vr,curtainPanels:Mh,keyboardKeyCount:$s.length,isRubiksTwisting:Sn.isTwisting,getRubiksCubieGrids:Sn.getCubieGrids,isRubiksSolved:Sn.isSolved,getRubiksMoveCount:Sn.getMoveCount,getRubiksFocusPose:Ig,getRubiksCenterWorld:A=>Sn.getCenterWorld(A),rubiksFaceNormalWorldAt:(A,W)=>Sn.faceNormalWorldAt(A,W),rubiksTwistFromDrag:(A,W,ve)=>Sn.twistFromDrag(A,W,ve),rubiksTwistMove:(A,W,ve)=>Sn.twistMove(A,W,ve),rubiksTwistNotation:(A,W,ve)=>Sn.twistNotation(A,W,ve),rubiksUndo:()=>Sn.undo(),rubiksScramble:A=>Sn.scramble(A),rubiksReset:()=>Sn.reset(),rubiksSolve:()=>Sn.solve(),getRubiksSolveProgress:()=>Sn.getSolveProgress(),toggleCurtains:Vf,setCurtainsClosed:Gf,getCurtainClosure:Rg,getSunlightFactor:Hf,screenCutout:As,screenAnchor:Co,roomBounds:{minX:Se+.85,maxX:ue-.65,minY:Q+2.2,maxY:pe-1.8,minZ:ae+.85,maxZ:fe-1.2},interactiveTargets:{laptop:[An],macbook:[xo,Ro,...ig,Jh,As,Ja],lamp:Mr.hitMeshes,rubiks:Sn.hitMeshes,curtain:Xd},interactiveItems:Dg,openReclineRad:Ka,closedAngle:Eo,setHingeProgress:zf,setLanguage:sg,getLanguage:rg,setAtmosphere:Eg,setHoveredItem:Pg,books:ei.books,getBookById:ei.getBookById,getAdjacentBook:ei.getAdjacentBook,getCoverPreviewDataUrl:ei.getCoverPreviewDataUrl,setSelectedBook:ei.setSelectedBook,rotateSelectedBook:ei.rotateSelectedBook,resetSelectedBookInspect:ei.resetSelectedBookInspect,getSelectedBookId:ei.getSelectedBookId,getBookcaseFocusPose:ei.getBookcaseFocusPose,getBookFocusPose:ei.getBookFocusPose,interact:Cg,update:Lg,getScreenFrame:kf,getOpenScreenFrame:dg,dispose:Ng}}var Gd=new C(0,.68,.05),_h=new C(.35,.45,1.15),Vd=1.18,Hd=22,bm=["overview","screen","bookshelf","orbit","rubiks","desktop"],h2=.95,u2=3.4;function si(n){return n==="orbit"||n==="bookshelf"||n==="rubiks"}function Yw({webglHost:n,cssCameraEl:e,cssScreenEl:t,initialMode:i="overview",initialEvening:s=!1,initialLanguage:r="en",initialLidOpen:a=!0,bookConfig:o=null,onSelectScreen:c=()=>{},onLampToggle:l=()=>{},onHoverItem:u=()=>{},onSelectBook:d=()=>{},onModeSync:h=()=>{},onStateChange:f=()=>{},onRubiksChange:g=()=>{},onFirstFrame:_=()=>{}}={}){if(!n||!e||!t)throw new TypeError("Studio WebGL host and CSS3D camera/screen elements are required.");let m=matchMedia("(prefers-reduced-motion: reduce)"),p=document.createElement("canvas");p.className="macbook-webgl-canvas",p.setAttribute("aria-hidden","true");let M=new nh({canvas:p,alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1});M.outputColorSpace=Yt,M.toneMapping=ma,M.toneMappingExposure=.88,M.shadowMap.enabled=!0,M.shadowMap.type=lr,M.shadowMap.autoUpdate=!1,M.shadowMap.needsUpdate=!0,M.setClearColor("#ddd5c8",1),n.appendChild(p);let b=new nr,v=new fo(M),w=new rh,x=v.fromScene(w,.04);w.dispose(),v.dispose(),b.environment=x.texture,b.environmentIntensity=.36;let R=new Hn(33,16/10,.12,96),S=new ua("#f4eadb","#968470",.5);b.add(S);let E=new to("#f6ebdb",1.12);E.position.set(-21.8,10.8,3.5),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),E.shadow.radius=2.2,E.shadow.camera.near=1,E.shadow.camera.far=46,E.shadow.camera.left=-17.5,E.shadow.camera.right=17.5,E.shadow.camera.top=15.5,E.shadow.camera.bottom=-15.5,E.shadow.bias=-35e-5,E.shadow.normalBias=.022,b.add(E);let U=new to("#dce7fa",.24);U.position.set(6.8,5.6,-4.5),b.add(U);let F=new Os("#ffdc9e",1.08,10.5,Math.PI/3,.72,1.28);F.position.set(-2.22,1.7,-.72),F.target.position.set(-.2,0,.08),b.add(F),b.add(F.target);let H=new Bi("#ffd38c",.48,5.6,1.6);H.position.set(-2.22,1.56,-.72),b.add(H);let Z=new Os("#ffce9d",0,15,Math.PI/6.5,1,1.65);Z.position.copy(H.position),Z.target.position.set(-3.65,.95,-7.2),b.add(Z),b.add(Z.target);let N=new Bi("#ffe8c2",2.1,15,1.45);N.position.set(11.45,1.95,-2.35),b.add(N);let X=new Bi("#ffdfad",1.2,12.5,1.5);X.position.set(13.2,.9,8.3),b.add(X);let re=new Bi("#ffdfa8",1,24,1.5);re.position.set(8.85,5.8,18.8),b.add(re);let D=bm.includes(i)?i:"overview",oe=!!s,K=D==="screen"||D==="desktop"?!0:!!a,te=!0,ie=!1,De=0,Oe=0,ht=0,Qe=1,lt=1440,ce=900,me=0,Pe=0,Ve=K?1:0,Fe=D==="screen"?1:0,Ke=null,at=0,de=null,Te="overview",ye="",Y=Mm({shadow:!0,initialLanguage:r,initialLidOpen:K,bookConfig:o,onTextureLoad:()=>{M.shadowMap.needsUpdate=!0,J()}});b.add(Y.root);let Ee=Y.root.getObjectByName("studio-window");Ee&&(Ee.getWorldPosition(E.position),E.position.y+=4.2,E.position.multiplyScalar(1.35));let Le=Ee?.getObjectByName("studio-window-glass"),Ye=Ee?.getObjectByName("studio-window-vista"),ke=Le?new Ui().setFromObject(Le):null,tt=new Ds,k=new Ut,st=Gd.clone(),He=Gd.clone(),P=new no(9.6,1.18,-.36),y=new no(9.6,1.18,-.36),q=null,$=!1,he=new C(-.36,2.84,4.86),we=new C(.06,.16,-.16),Re=new C(0,1,0),Q=new C,pe=new C,O=new C(0,1,0),ae=new fa,fe=new xe,Se=new ci(new C(0,1,0),-.46),ue=new C(0,-10,0),ge=new C(0,-10,0),Ne=new C,I=new C,be=new C,se=new C,Me=new C,Ie=!1,L=[],ne=(z,_e,Ce,ut)=>{z.addEventListener(_e,Ce,ut),L.push(()=>z.removeEventListener(_e,Ce,ut))},le=new Ge("#f4eadb"),Ae=new Ge("#5e6d86"),Be=new Ge("#968470"),ct=new Ge("#382f2a");function Pt(z){let _e=Y.roomBounds;return _e&&(z.x=yn(z.x,_e.minX+.25,_e.maxX-.25),z.y=yn(z.y,_e.minY-.65,_e.maxY-.8),z.z=yn(z.z,_e.minZ+.25,_e.maxZ-.25)),z}function zt(z,_e,Ce,ut){Me.setFromSpherical(_e);let Xe=Me.length();if(Xe<1e-5||!Ce)return ut.copy(z).add(Me);Me.multiplyScalar(1/Xe);let yt=Ce.minX,ln=Ce.maxX,Bt=Ce.minY-.8,In=Ce.maxY,oi=Ce.minZ,Wi=Ce.maxZ,ai=yn(z.x,yt+.08,ln-.08),Ri=yn(z.y,Bt+.08,In-.08),Ts=yn(z.z,oi+.08,Wi-.08),Pi=Xe;if(Math.abs(Me.x)>1e-6){let Ii=((Me.x>0?ln:yt)-ai)/Me.x;Ii>=0&&(Pi=Math.min(Pi,Ii))}if(Math.abs(Me.y)>1e-6){let Ii=((Me.y>0?In:Bt)-Ri)/Me.y;Ii>=0&&(Pi=Math.min(Pi,Ii))}if(Math.abs(Me.z)>1e-6){let Ii=((Me.z>0?Wi:oi)-Ts)/Me.z;Ii>=0&&(Pi=Math.min(Pi,Ii))}let Ci=Math.max(.45,Math.min(Xe,Pi));return ut.set(ai,Ri,Ts).addScaledVector(Me,Ci)}function Wt(){Ke!==null&&(Ke=null,Y.setHoveredItem?.(null),u(null,0,0,null))}function Kt(){st.copy(we),Pt(st),He.copy(st),Ne.copy(he).sub(st),Ne.lengthSq()<.25&&Ne.set(0,1.5,4.5),P.setFromVector3(Ne),P.radius=yn(P.radius,Vd,Hd),P.phi=yn(P.phi,.22,1.5),y.copy(P)}function Dt(z){!z?.position||!z?.target||(He.fromArray(z.target),Pt(He),Ne.fromArray(z.position).sub(He),Ne.lengthSq()<.09&&Ne.set(0,.4,2.4),y.setFromVector3(Ne),y.radius=yn(y.radius,Vd,Hd),y.phi=yn(y.phi,.22,1.5))}function fn(z="orbit"){let _e=z==="bookshelf"||z==="rubiks"?z:"orbit";D!==_e&&(si(D)||Kt(),D=_e,Tn(),h(_e),f({mode:D,evening:oe,lampOn:te,lidOpen:K}))}function rn(z,_e="orbit"){!z?.position||!z?.target||(fn(_e),Dt(z),J())}function Gt(z=!1,_e=!0){if(Y.getSelectedBookId?.()){if(Y.setSelectedBook?.(null),z||d(null),_e&&D==="bookshelf"){let Ce=Y.getBookcaseFocusPose?.();Ce&&Dt(Ce)}J()}}function xn(z){if(!z)return;Y.setSelectedBook?.(z.id);let _e=Y.getBookFocusPose?.(z.id);_e&&rn(_e,"bookshelf"),d({...z,index:typeof z.index=="number"?z.index:0,total:Y.books.length,coverDataUrl:Y.getCoverPreviewDataUrl?.(z.id)||""}),J()}function mn(z=1){if(D==="desktop"||D==="screen")return null;let _e=Y.getAdjacentBook?.(z);return _e&&xn(_e),_e||null}function Tn(){M.toneMappingExposure=oe?1.02:.88,M.setClearColor(oe?"#161922":"#ddd5c8",1),S.color.copy(le).lerp(Ae,oe?1:0),S.groundColor.copy(Be).lerp(ct,oe?1:0),S.intensity=oe?.42:.5,E.intensity=oe?.32:1.12,E.color.set(oe?"#92b1e3":"#f6ebdb"),U.intensity=oe?.48:.24,b.environmentIntensity=oe?.3:.36,F.intensity=te?oe?4.2:1.15:0,H.intensity=te?oe?2.4:.52:0,Z.intensity=oe&&te?21:0,N.intensity=oe?8.2:2.1,X.intensity=oe?6.2:1.2,re.intensity=oe?17.5:1,$n=E.intensity,On=S.intensity,Pn=b.environmentIntensity,ri=-1,Y.setAtmosphere({evening:oe,lampOn:te,focused:D==="screen"&&K}),Ai()}let $n=1.12,On=.5,Pn=.36,ri=-1;function Ai(){let z=Y.getSunlightFactor?.()??1;if(Math.abs(z-ri)<1e-4)return;ri=z,E.intensity=$n*z;let _e=oe?1:z;S.intensity=On*(.62+.38*_e),b.environmentIntensity=Pn*(.7+.3*_e)}function _i(){if(D==="screen"){let z=Y.getOpenScreenFrame(),_e=X0({screenCenter:z.center,screenNormal:z.normal,screenUp:z.up,width:lt,height:ce,fovDeg:33,lidWidth:z.lidWidth,lidHeight:z.lidHeight});Q.fromArray(_e.position),pe.fromArray(_e.target),O.fromArray(_e.up)}else if(si(D))pe.copy(st),zt(st,P,Y.roomBounds,Q),O.set(0,1,0);else{let z=q0({width:lt,height:ce,pointerX:me,pointerY:Pe,fovDeg:33,hingeProgress:Ve});Q.fromArray(z.position),pe.fromArray(z.target),O.fromArray(z.up)}}function Qn(){Y.setHingeProgress(Ve),st.copy(He),P.copy(y),_i(),he.copy(Q),we.copy(pe),Re.copy(O).normalize()}function Hi(){if(ie)return;let z=n.getBoundingClientRect();lt=Math.max(1,Math.round(z.width||window.innerWidth||1440)),ce=Math.max(1,Math.round(z.height||window.innerHeight||900)),Qe=Math.min(2,window.devicePixelRatio||1),M.setPixelRatio(Qe),M.setSize(lt,ce,!1),R.aspect=lt/ce,R.updateProjectionMatrix(),J()}let Ei="",Cn="",kn="";function T(){if(R.position.copy(he),R.up.copy(Re),R.lookAt(we),R.updateMatrixWorld(!0),D!=="desktop"){let z=Y.getScreenFrame(),_e=Ve>.08&&W0(z.center,z.normal,he.toArray());t.style.visibility=_e?"visible":"hidden";let Ce=`${lt}x${ce}`;Ce!==Ei&&(e.style.width=`${lt}px`,e.style.height=`${ce}px`,Ei=Ce);let ut=V0(R.projectionMatrix.elements[5],R.matrixWorldInverse.elements,lt,ce);ut!==Cn&&(e.style.transform=ut,Cn=ut),Y.screenAnchor.updateWorldMatrix(!0,!1);let Xe=H0(Y.screenAnchor.matrixWorld.elements);Xe!==kn&&(t.style.transform=Xe,kn=Xe),ke&&Ye&&(k.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),tt.setFromProjectionMatrix(k),Ye.visible=tt.intersectsBox(ke)),M.render(b,R)}else Ei!==""&&(e.style.width="",e.style.height="",Ei=""),Cn!==""&&(e.style.transform="",Cn=""),kn!==""&&(t.style.transform="",kn=""),t.style.visibility="visible"}function V(z){if(De=0,ie||document.hidden)return;if(D==="desktop"){T();return}let _e=Oe?Math.min(.05,(z-Oe)/1e3):1/60;Oe=z,ht+=_e;let Ce=K?1:0,ut=Ve,Xe=D==="screen"?1:0,yt=!1,ln=!1;if(m.matches)Ve=Ce,Fe=Xe,Qn(),ln=Y.update?.({time:0,dt:0,dpr:Qe,pointerWorld:ge,evening:oe,lampOn:te,focusMix:Fe});else{let In=Ce-Ve;Math.abs(In)>5e-4?(Ve+=In*Pa(5.2,_e),Math.abs(Ce-Ve)<=5e-4?Ve=Ce:yt=!0):Ve=Ce;let oi=Xe-Fe;if(Math.abs(oi)>.001?(Fe+=oi*Pa(7.5,_e),Math.abs(Xe-Fe)<=.001?Fe=Xe:yt=!0):Fe=Xe,si(D)){let Ri=Pa(9,_e);st.lerp(He,Ri);let Ts=y.radius-P.radius,Pi=y.phi-P.phi,Ci=(y.theta-P.theta)%(Math.PI*2);Ci>Math.PI&&(Ci-=Math.PI*2),Ci<-Math.PI&&(Ci+=Math.PI*2),P.radius+=Ts*Ri,P.phi=yn(P.phi+Pi*Ri,.22,1.5),P.theta+=Ci*Ri,st.distanceToSquared(He)>1e-6||Math.abs(Ts)>1e-4||Math.abs(Pi)>1e-4||Math.abs(Ci)>1e-4?yt=!0:(st.copy(He),P.copy(y))}Y.setHingeProgress(Ve),_i();let Wi=Pa(8.4,_e);he.lerp(Q,Wi),we.lerp(pe,Wi),Re.lerp(O,Wi).normalize(),he.distanceToSquared(Q)>1e-6||we.distanceToSquared(pe)>1e-6||Re.distanceToSquared(O)>1e-6?yt=!0:(he.copy(Q),we.copy(pe),Re.copy(O).normalize()),ln=Y.update?.({time:ht,dt:_e,dpr:Qe,pointerWorld:Ie?ue:ge,evening:oe,lampOn:te,focusMix:Fe}),Y.isRubiksTwisting?.()&&(yt=!0);let ai=Y.getCurtainClosure?.()??0;ai!==at&&(at=ai,Ai(),yt=!0),Mt()}(ln||Ve!==ut)&&(M.shadowMap.needsUpdate=!0),T();let Bt=!m.matches&&(D==="overview"||si(D));yt||Bt?De=requestAnimationFrame(V):Oe=0}function J(){ie||document.hidden||De||(De=requestAnimationFrame(V))}function ee(z){let _e=p.getBoundingClientRect();fe.x=(z.clientX-_e.left)/Math.max(1,_e.width)*2-1,fe.y=-((z.clientY-_e.top)/Math.max(1,_e.height)*2-1)}function j(z){ee(z),ae.setFromCamera(fe,R);let _e=ae.intersectObjects(Y.root.children,!0);for(let Ce of _e){let ut=Ce.object;if(!ut||!ut.visible||Ce.distance<.22)continue;let Xe=ut.name||ut.parent?.name||"";if(!(Xe.includes("volumetric")||Xe.includes("dust")||Xe.includes("caustic")||Xe.includes("contact-shadow")))return Ce.point}return null}function ze(z){ee(z),ae.setFromCamera(fe,R),Ie=!!ae.ray.intersectPlane(Se,ue);let _e=Y.interactiveItems||[],Ce=null,ut=null,Xe=1/0;for(let yt of _e){let ln=ae.intersectObjects(yt.targets,yt.recursive);ln.length>0&&ln[0].distance<Xe&&(Xe=ln[0].distance,Ce=yt.id,ut=ln[0])}return{id:Ce,hit:ut}}function je(z){return ze(z).id}function We(z){return typeof z=="string"&&z.startsWith("book:")&&Y.getBookById?.(z)||null}function nt(z,_e=null,Ce=null){if(!z){Y.getSelectedBookId?.()&&Gt(!1,!0);return}if(typeof z=="string"&&z.startsWith("book:")){let ut=Y.getBookById?.(z);ut&&xn(ut);return}if(z==="bookcase"){xt();return}if(!(z==="curtain"||z==="rubiks"))if(z==="laptop")Gt(!0,!1),c();else if(z==="lamp")te=!te,Y.interact?.("lamp",ht),Tn(),l(te),f({mode:D,evening:oe,lampOn:te,lidOpen:K}),J();else{let ut=_e?{point:_e.point,object:_e.object,face:_e.face||null,altKey:!!Ce?.altKey}:null;Y.interact?.(z,ht,ut)&&J()}}ne(p,"pointerdown",z=>{if(D==="desktop"||D==="screen"||z.button!==0&&z.button!==1&&z.button!==2)return;if(D==="rubiks"&&z.button===0){let ut=ze(z);if(ut.id==="rubiks"&&ut.hit){let Xe=ut.hit.point.clone(),yt=Y.rubiksFaceNormalWorldAt?.(Xe,new C)||new C(0,1,0);de={id:z.pointerId,start:Xe,plane:new ci().setFromNormalAndCoplanarPoint(yt,Xe),object:ut.hit.object,startX:z.clientX,startY:z.clientY,fired:!1},p.setPointerCapture?.(z.pointerId),p.style.cursor="grabbing";return}}let _e=D!=="rubiks"&&(z.button===1||z.button===2||z.shiftKey),Ce=!!Y.getSelectedBookId?.()&&z.button===0&&!_e;q={id:z.pointerId,button:z.button,isPan:_e,isBookInspect:Ce,startX:z.clientX,startY:z.clientY,lastX:z.clientX,lastY:z.clientY,moved:!1},(si(D)||_e||Ce)&&p.setPointerCapture?.(z.pointerId)}),ne(p,"contextmenu",z=>{$&&(z.preventDefault(),$=!1)}),ne(window,"pointermove",z=>{if(!(ie||D==="desktop"||D==="screen")){if(de&&de.id===z.pointerId){let _e=Math.hypot(z.clientX-de.startX,z.clientY-de.startY);if(!de.fired&&_e>9){ee(z),ae.setFromCamera(fe,R);let Ce=new C;ae.ray.intersectPlane(de.plane,Ce)&&Y.rubiksTwistFromDrag?.(de.start,Ce,de.object)&&(de.fired=!0,Mt(),J())}return}if(q&&q.id===z.pointerId){let _e=z.clientX-q.lastX,Ce=z.clientY-q.lastY;if(q.lastX=z.clientX,q.lastY=z.clientY,Math.hypot(z.clientX-q.startX,z.clientY-q.startY)>6&&(q.moved=!0,q.button===2&&($=!0),D==="overview"&&!q.isBookInspect&&(fn("orbit"),p.setPointerCapture?.(z.pointerId))),q.moved){if(q.isBookInspect&&!z.shiftKey&&Y.getSelectedBookId?.()){Y.rotateSelectedBook?.(_e*.0085,Ce*.0062),p.style.cursor="grabbing",Wt(),J();return}if(si(D)){if(q.isPan||z.shiftKey){let Xe=P.radius/Math.max(360,ce)*1.15;I.setFromMatrixColumn(R.matrixWorld,0),be.setFromMatrixColumn(R.matrixWorld,1),He.addScaledVector(I,-_e*Xe),He.addScaledVector(be,Ce*Xe),Pt(He),st.copy(He)}else y.theta-=_e*.0062,y.phi=yn(y.phi-Ce*.0052,.22,1.5),P.theta=y.theta,P.phi=y.phi;p.style.cursor="grabbing",Wt(),J();return}}}if(D==="overview"){let _e=z.clientX/Math.max(1,lt)*2-1,Ce=z.clientY/Math.max(1,ce)*2-1;(Math.abs(_e-me)>.003||Math.abs(Ce-Pe)>.003)&&(me=_e,Pe=Ce,m.matches||J())}if(D==="overview"||si(D)){let _e=z.target===p?je(z):null;D==="rubiks"&&_e!=="rubiks"&&(_e=null),_e!==Ke&&(Ke=_e,Y.setHoveredItem?.(_e)),u(_e,z.clientX,z.clientY,We(_e));let Ce=Y.getSelectedBookId?.()||si(D)?"grab":"default";p.style.cursor=D==="rubiks"?_e?"grab":"move":_e?"pointer":Ce}}}),ne(p,"pointerleave",()=>{Ie=!1,Wt()}),ne(window,"pointerup",z=>{if(de&&de.id===z.pointerId){de=null,p.hasPointerCapture?.(z.pointerId)&&p.releasePointerCapture(z.pointerId),p.style.cursor="grab";return}if(!q||q.id!==z.pointerId)return;let _e=q.moved,Ce=q.button;if(q=null,p.hasPointerCapture?.(z.pointerId)&&p.releasePointerCapture(z.pointerId),!(z.target!==p||Ce!==0)&&!_e&&D!=="rubiks"&&(D==="overview"||si(D))){let ut=ze(z);nt(ut.id,ut.hit,z)}}),ne(p,"dblclick",z=>{if(D!=="overview"&&!si(D)||D==="rubiks")return;let _e=je(z);if(_e==="rubiks"){it();return}if(_e==="curtain"){Y.toggleCurtains?.(),J();return}if(_e==="laptop"||_e==="lamp"||_e==="bookcase"||_e&&_e.startsWith("book:"))return;let Ce=j(z);Ce&&(si(D)||fn("orbit"),He.copy(Ce),Pt(He),y.radius=yn(y.radius*.56,2.2,9),J())}),ne(p,"wheel",z=>{if(D!=="overview"&&!si(D))return;z.preventDefault(),D==="overview"&&fn("orbit");let _e=z.deltaMode===1?z.deltaY*28:z.deltaY,Ce=yn(_e,-150,150),ut=Math.exp(Ce*.0021);if(D==="rubiks"){y.radius=yn(y.radius*ut,h2,u2),J();return}let Xe=yn(y.radius*ut,Vd,Hd);if(Ce<0){if(!Y.getSelectedBookId?.()){let yt=j(z);if(yt){let ln=yn(-Ce/120*.22,.05,.26);He.lerp(yt,ln),Pt(He)}}}else if(Xe>10.5&&D==="orbit"){let yt=yn(Ce/120*.12,.03,.16);He.lerp(_h,yt)}y.radius=Xe,J()},{passive:!1}),ne(window,"keydown",z=>{if(ie||z.defaultPrevented||D==="desktop"||D==="screen"||z.metaKey||z.ctrlKey||z.altKey)return;let _e=z.target?.tagName||"";if(_e==="INPUT"||_e==="TEXTAREA"||_e==="SELECT"||z.target?.isContentEditable)return;let Ce=z.key;if(D==="rubiks"){let Xe=Ce.length===1?Ce.toUpperCase():Ce;Ce==="Escape"?(z.preventDefault(),Ft()):"UDLRFB".includes(Xe)&&Xe.length===1?(z.preventDefault(),R.updateMatrixWorld(!0),Y.rubiksTwistNotation?.(Xe,z.shiftKey||Ce==="'",R.quaternion)&&(Mt(),J())):(Ce==="Backspace"||Xe==="Z")&&(z.preventDefault(),Y.rubiksUndo?.()&&J());return}if(Y.getSelectedBookId?.()){if(Ce==="ArrowLeft"){z.preventDefault(),mn(-1);return}if(Ce==="ArrowRight"){z.preventDefault(),mn(1);return}}if(!si(D))return;let ut=yn(y.radius*.11,.35,1.45);I.setFromMatrixColumn(R.matrixWorld,0),I.y=0,I.lengthSq()>1e-5&&I.normalize(),se.setFromMatrixColumn(R.matrixWorld,2).negate(),se.y=0,se.lengthSq()>1e-5&&se.normalize(),Ce==="a"||Ce==="A"||Ce==="ArrowLeft"?(z.preventDefault(),He.addScaledVector(I,-ut),Pt(He),J()):Ce==="d"||Ce==="D"||Ce==="ArrowRight"?(z.preventDefault(),He.addScaledVector(I,ut),Pt(He),J()):Ce==="w"||Ce==="W"||Ce==="ArrowUp"?(z.preventDefault(),He.addScaledVector(se,ut),Pt(He),J()):(Ce==="s"||Ce==="S"||Ce==="ArrowDown")&&(z.preventDefault(),He.addScaledVector(se,-ut),Pt(He),J())}),ne(document,"visibilitychange",()=>{document.hidden?(cancelAnimationFrame(De),De=0,Oe=0):J()}),ne(m,"change",()=>J());let rt=typeof ResizeObserver=="function"?new ResizeObserver(Hi):null;rt?.observe(n);function xt(){if(D==="desktop")return;Y.getSelectedBookId?.()&&(Y.setSelectedBook?.(null),d(null));let z=Y.getBookcaseFocusPose?.();z&&rn(z,"bookshelf")}function Mt(z=!1){let _e=Y.getRubiksMoveCount?.()??0,Ce=!!Y.isRubiksSolved?.(),ut=!!Y.isRubiksTwisting?.(),Xe=Y.getRubiksSolveProgress?.()||{solving:!1,done:0,total:0,celebrating:!1},yt=`${_e}|${Ce}|${ut}|${Xe.solving}|${Xe.done}/${Xe.total}|${Xe.celebrating}`;!z&&yt===ye||(ye=yt,g({moves:_e,solved:Ce,twisting:ut,solving:Xe.solving,solveDone:Xe.done,solveTotal:Xe.total,celebrating:Xe.celebrating,active:D==="rubiks"}))}function it(){if(D==="desktop"||D==="screen")return!1;D!=="rubiks"&&(Te=D==="bookshelf"?"orbit":D),Gt(!1,!1),Wt();let z=Y.getRubiksFocusPose?.();return z?(rn(z,"rubiks"),Mt(!0),!0):!1}function Ft(){if(D!=="rubiks")return!1;de=null;let z=Te==="orbit"?"orbit":"overview";return qt(z),h(z),Mt(!0),!0}function on(z,..._e){if(D!=="rubiks")return!1;let Ce=!1;return z==="scramble"?Ce=!!Y.rubiksScramble?.(_e[0]||20):z==="reset"?(Y.rubiksReset?.(),M.shadowMap.needsUpdate=!0,Ce=!0):z==="solve"?Ce=!!Y.rubiksSolve?.():z==="undo"?Ce=!!Y.rubiksUndo?.():z==="twist"&&(R.updateMatrixWorld(!0),Ce=!!Y.rubiksTwistNotation?.(_e[0],!!_e[1],R.quaternion)),Mt(!0),J(),Ce}function Zt(){if(D==="desktop"||D==="screen")return;if(D==="rubiks"){let _e=Y.getRubiksFocusPose?.();_e&&Dt(_e),J();return}let z=Y.getSelectedBookId?.();if(z){Y.resetSelectedBookInspect?.();let _e=Y.getBookFocusPose?.(z);_e&&Dt(_e),J();return}if(D==="bookshelf"){let _e=Y.getBookcaseFocusPose?.();_e&&Dt(_e)}else D==="orbit"?(He.copy(_h),y.set(12.2,1.12,-.4)):(me=0,Pe=0);J()}function qt(z){if(!bm.includes(z))return;let _e=D;if(_e===z){if(z==="bookshelf"&&!Y.getSelectedBookId?.()){let Ce=Y.getBookcaseFocusPose?.();Ce&&Dt(Ce),J()}return}if(!si(_e)&&si(z)&&Kt(),D=z,D==="screen"||D==="desktop")K=!0,Wt(),Gt(!0,!1);else if(D==="overview")me=0,Pe=0,He.copy(Gd),Gt(!0,!1);else if(D==="bookshelf"){let Ce=Y.getBookcaseFocusPose?.();Ce&&Dt(Ce)}else if(D==="orbit")Gt(!0,!1),He.copy(_h),y.set(12.2,1.12,-.4);else if(D==="rubiks"){Gt(!0,!1),Te=_e==="orbit"||_e==="bookshelf"?"orbit":"overview";let Ce=Y.getRubiksFocusPose?.();Ce&&Dt(Ce)}_e==="rubiks"&&D!=="rubiks"&&(de=null),Tn(),f({mode:D,evening:oe,lampOn:te,lidOpen:K}),J()}function wn(z){let _e=!!z;K!==_e&&(K=_e,!K&&D==="screen"&&(D="overview"),Tn(),f({mode:D,evening:oe,lampOn:te,lidOpen:K}),J())}function $e(z){Y.setLanguage(z),J()}function Lt(z){oe=!!z,Tn(),f({mode:D,evening:oe,lampOn:te,lidOpen:K}),J()}function Nt(){if(!ie){ie=!0,cancelAnimationFrame(De),rt?.disconnect();for(let z of L.splice(0))z();Y.dispose(),E.shadow.dispose(),x.dispose(),M.renderLists.dispose(),M.dispose();try{M.forceContextLoss()}catch{}b.clear(),p.remove()}}if(D==="bookshelf"){let z=Y.getBookcaseFocusPose?.();z&&Dt(z)}else D==="orbit"&&(He.copy(_h),y.set(12.2,1.12,-.4));return Tn(),Hi(),Qn(),M.shadowMap.needsUpdate=!0,T(),_(),J(),{setMode:qt,setLidOpen:wn,isLidOpen:()=>K,setLanguage:$e,setEvening:Lt,focusBookcase:xt,stepSelectedBook:mn,resetView:Zt,clearSelectedBook:(z=!0)=>Gt(z,!0),enterRubiks:it,exitRubiks:Ft,rubiksAction:on,toggleCurtains:()=>{let z=Y.toggleCurtains?.();return J(),z},getMode:()=>D,destroy:Nt}}export{Yw as createMacbookStudioRenderer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
