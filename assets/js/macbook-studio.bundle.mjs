/* Hybrid WebGL + CSS3D Tang OS Studio. Three.js 0.186.1, MIT; see /assets/licenses/three.txt. */
var Lp=0,Hu=1,Dp=2;var er=1,Np=2,$r=3,ui=0,Nn=1,qn=2,Di=0,Zr=1,Wu=2,Xu=3,qu=4,la=5;var Ni=100,Up=101,Fp=102,Bp=103,Op=104,ca=200,Jr=201,kp=202,zp=203,Kr=204,ha=205,Gp=206,Vp=207,Hp=208,Wp=209,Xp=210,qp=211,Yp=212,$p=213,Zp=214,Nl=0,Ul=1,Fl=2,Lr=3,Bl=4,Ol=5,kl=6,zl=7,mc=0,Jp=1,Kp=2,qi=0,Yu=1,$u=2,Zu=3,ua=4,Ju=5,Ku=6,ju=7;var Qu=300,Ls=301,tr=302,gc=303,_c=304,da=306,Wi=1e3,si=1001,Gl=1002,Hn=1003,jp=1004;var fa=1005;var xn=1006,vc=1007;var Ui=1008;var di=1009,ed=1010,td=1011,jr=1012,yc=1013,Yi=1014,Fi=1015,$i=1016,Sc=1017,Mc=1018,Qr=1020,nd=35902,id=35899,sd=1021,rd=1022,fi=1023,Qi=1026,Ds=1027,bc=1028,xc=1029,Ns=1030,wc=1031;var Tc=1033,pa=33776,ma=33777,ga=33778,_a=33779,Ac=35840,Ec=35841,Rc=35842,Pc=35843,Cc=36196,Ic=37492,Lc=37496,Dc=37488,Nc=37489,va=37490,Uc=37491,Fc=37808,Bc=37809,Oc=37810,kc=37811,zc=37812,Gc=37813,Vc=37814,Hc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,$c=37820,Zc=37821,Jc=36492,Kc=36494,jc=36495,Qc=36283,eh=36284,ya=36285,th=36286;var Uo=2300,Vl=2301,Il=2302,Pu=2303,Cu=2400,Iu=2401,Lu=2402;var Qp=3200;var Sa=0,e0=1,gs="",qt="srgb",Fo="srgb-linear",Bo="linear",Kt="srgb";var Ll=7680;var t0=519,n0=512,i0=513,s0=514,nh=515,r0=516,o0=517,ih=518,a0=519,l0=35044;var od="300 es",Hi=2e3,Dr=2001;function qg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c0(){let n=Nr("canvas");return n.style.display="block",n}var Kf={},Ur=null;function ad(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function h0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=h0(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=h0(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qs(...n){let e=n.join(" ");e in Kf||(Kf[e]=!0,_t(...n))}function u0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var d0={[Nl]:Ul,[Fl]:kl,[Bl]:zl,[Lr]:Ol,[Ul]:Nl,[kl]:Fl,[zl]:Bl,[Ol]:Lr},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Io=Math.PI/180,Ys=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function ld(n,e){return(n%e+e)%e}function $g(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zg(n,e,t){return n!==e?(t-n)/(e-n):0}function Lo(n,e,t){return(1-t)*n+t*e}function Jg(n,e,t,i){return Lo(n,e,1-Math.exp(-t*i))}function Kg(n,e=1){return e-Math.abs(ld(n,e*2)-e)}function jg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t_(n,e){return n+Math.random()*(e-n)}function n_(n){return n*(.5-Math.random())}function i_(n){n!==void 0&&(jf=n);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s_(n){return n*Io}function r_(n){return n*Ys}function o_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function a_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function c_(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ii(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var pi={DEG2RAD:Io,RAD2DEG:Ys,generateUUID:nr,clamp:Ct,euclideanModulo:ld,mapLinear:$g,inverseLerp:Zg,lerp:Lo,damp:Jg,pingpong:Kg,smoothstep:jg,smootherstep:Qg,randInt:e_,randFloat:t_,randFloatSpread:n_,seededRandom:i_,degToRad:s_,radToDeg:r_,isPowerOfTwo:o_,ceilPowerOfTwo:a_,floorPowerOfTwo:l_,setQuaternionFromProperEuler:c_,normalize:ii,denormalize:Cr},pd=class pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pd.prototype.isVector2=!0;var Me=pd,xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),x=Math.sin(M);p=Math.sin(p*M)/x,o=Math.sin(o*M)/x,c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+_*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},md=class md{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};md.prototype.isVector3=!0;var I=md,ru=new I,Qf=new xi,gd=class gd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],v=s[7],w=s[2],b=s[5],R=s[8];return r[0]=a*_+o*M+c*w,r[3]=a*m+o*x+c*b,r[6]=a*p+o*v+c*R,r[1]=l*_+u*M+d*w,r[4]=l*m+u*x+d*b,r[7]=l*p+u*v+d*R,r[2]=h*_+f*M+g*w,r[5]=h*m+f*x+g*b,r[8]=h*p+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gd.prototype.isMatrix3=!0;var Rt=gd,ou=new Rt,ep=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h_(){let n={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fo]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var Bt=h_();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Nr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(au(s[a].image)):r.push(au(s[a]))}else r=au(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function au(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}var d_=0,lu=new I,ti=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=xn,a=Ui,o=fi,c=di,l=n.DEFAULT_ANISOTROPY,u=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=nr(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Qu;ti.DEFAULT_ANISOTROPY=1;var _d=class _d{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(f+1)/2,w=(p+1)/2,b=(u+h)/4,R=(d+_)/4,S=(g+m)/4;return x>v&&x>w?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=R/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=R/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_d.prototype.isVector4=!0;var fn=_d,Wl=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new ti(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pc=class pc{constructor(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-o*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f_,e,p_)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ss.crossVectors(i,yi),Ss.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ss.crossVectors(i,yi)),Ss.normalize(),al.crossVectors(yi,Ss),s[0]=Ss.x,s[4]=al.x,s[8]=yi.x,s[1]=Ss.y,s[5]=al.y,s[9]=yi.y,s[2]=Ss.z,s[6]=al.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],x=i[7],v=i[11],w=i[15],b=s[0],R=s[4],S=s[8],A=s[12],D=s[1],U=s[5],W=s[9],$=s[13],N=s[2],H=s[6],se=s[10],L=s[14],ae=s[3],J=s[7],ee=s[11],le=s[15];return r[0]=a*b+o*D+c*N+l*ae,r[4]=a*R+o*U+c*H+l*J,r[8]=a*S+o*W+c*se+l*ee,r[12]=a*A+o*$+c*L+l*le,r[1]=u*b+d*D+h*N+f*ae,r[5]=u*R+d*U+h*H+f*J,r[9]=u*S+d*W+h*se+f*ee,r[13]=u*A+d*$+h*L+f*le,r[2]=g*b+_*D+m*N+p*ae,r[6]=g*R+_*U+m*H+p*J,r[10]=g*S+_*W+m*se+p*ee,r[14]=g*A+_*$+m*L+p*le,r[3]=M*b+x*D+v*N+w*ae,r[7]=M*R+x*U+v*H+w*J,r[11]=M*S+x*W+v*se+w*ee,r[15]=M*A+x*$+v*L+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=c*f-l*h,x=o*f-l*d,v=o*h-c*d,w=a*f-l*u,b=a*h-c*u,R=a*d-o*u;return t*(_*M-m*x+p*v)-i*(g*M-m*w+p*b)+s*(g*x-_*w+p*R)-r*(g*v-_*b+m*R)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-i*a,x=t*c-s*a,v=t*l-r*a,w=i*c-s*o,b=i*l-r*o,R=s*l-r*c,S=u*_-d*g,A=u*m-h*g,D=u*p-f*g,U=d*m-h*_,W=d*p-f*_,$=h*p-f*m,N=M*$-x*W+v*U+w*D-b*A+R*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return e[0]=(o*$-c*W+l*U)*H,e[1]=(s*W-i*$-r*U)*H,e[2]=(_*R-m*b+p*w)*H,e[3]=(h*b-d*R-f*w)*H,e[4]=(c*D-a*$-l*A)*H,e[5]=(t*$-s*D+r*A)*H,e[6]=(m*v-g*R-p*x)*H,e[7]=(u*R-h*v+f*x)*H,e[8]=(a*W-o*D+l*S)*H,e[9]=(i*D-t*W-r*S)*H,e[10]=(g*b-_*v+p*M)*H,e[11]=(d*v-u*b-f*M)*H,e[12]=(o*A-a*U-c*S)*H,e[13]=(t*U-i*A+s*S)*H,e[14]=(_*x-g*w-m*M)*H,e[15]=(u*w-d*x+h*M)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,M=c*l,x=c*u,v=c*d,w=i.x,b=i.y,R=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(h+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+x)*R,s[9]=(m-M)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zi.copy(this);let l=1/a,u=1/o,d=1/c;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,t.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Hi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Hi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Dr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Hi,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Hi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Dr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pc.prototype.isMatrix4=!0;var Nt=pc,gr=new I,zi=new Nt,f_=new I(0,0,0),p_=new I(1,1,1),Ss=new I,al=new I,yi=new I,np=new Nt,ip=new xi,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(np,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m_=0,sp=new I,_r=new xi,ls=new Nt,ll=new I,wo=new I,g_=new I,__=new xi,rp=new I(1,0,0),op=new I(0,1,0),ap=new I(0,0,1),lp={type:"added"},v_={type:"removed"},vr={type:"childadded",child:null},cu={type:"childremoved",child:null},_n=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new ts,i=new xi,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Rt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(rp,e)}rotateY(e){return this.rotateOnAxis(op,e)}rotateZ(e){return this.rotateOnAxis(ap,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rp,e)}translateY(e){return this.translateOnAxis(op,e)}translateZ(e){return this.translateOnAxis(ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ll.copy(e):ll.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(wo,ll,this.up):ls.lookAt(ll,wo,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(ls),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lp),vr.child=e,this.dispatchEvent(vr),vr.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v_),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lp),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,g_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,__,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new I(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},y_={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},cl={h:0,s:0,l:0};function hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=ld(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=hu(a,r,e+1/3),this.g=hu(a,r,e),this.b=hu(a,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=f0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Bt.workingToColorSpace(ei.copy(this),e),Math.round(Ct(ei.r*255,0,255))*65536+Math.round(Ct(ei.g*255,0,255))*256+Math.round(Ct(ei.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=qt){Bt.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(cl);let i=Lo(Ms.h,cl.h,t),s=Lo(Ms.s,cl.s,t),r=Lo(Ms.l,cl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new We;We.NAMES=f0;var $s=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=new I,cs=new I,uu=new I,hs=new I,yr=new I,Sr=new I,cp=new I,du=new I,fu=new I,pu=new I,mu=new fn,gu=new fn,_u=new fn,Ts=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gi.subVectors(e,t),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gi.subVectors(s,t),cs.subVectors(i,t),uu.subVectors(e,t);let a=Gi.dot(Gi),o=Gi.dot(cs),c=Gi.dot(uu),l=cs.dot(cs),u=cs.dot(uu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hs.x),c.addScaledVector(a,hs.y),c.addScaledVector(o,hs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return mu.setScalar(0),gu.setScalar(0),_u.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,i),_u.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mu,r.x),a.addScaledVector(gu,r.y),a.addScaledVector(_u,r.z),a}static isFrontFacing(e,t,i,s){return Gi.subVectors(i,t),cs.subVectors(e,t),Gi.cross(cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Gi.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,i),Sr.subVectors(r,i),du.subVectors(e,i);let c=yr.dot(du),l=Sr.dot(du);if(c<=0&&l<=0)return t.copy(i);fu.subVectors(e,s);let u=yr.dot(fu),d=Sr.dot(fu);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(yr,a);pu.subVectors(e,r);let f=yr.dot(pu),g=Sr.dot(pu);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Sr,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return cp.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(cp,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(yr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),ul.subVectors(this.max,To),Mr.subVectors(e.a,To),br.subVectors(e.b,To),xr.subVectors(e.c,To),bs.subVectors(br,Mr),xs.subVectors(xr,br),Vs.subVectors(Mr,xr);let t=[0,-bs.z,bs.y,0,-xs.z,xs.y,0,-Vs.z,Vs.y,bs.z,0,-bs.x,xs.z,0,-xs.x,Vs.z,0,-Vs.x,-bs.y,bs.x,0,-xs.y,xs.x,0,-Vs.y,Vs.x,0];return!vu(t,Mr,br,xr,ul)||(t=[1,0,0,0,1,0,0,0,1],!vu(t,Mr,br,xr,ul))?!1:(dl.crossVectors(bs,xs),t=[dl.x,dl.y,dl.z],vu(t,Mr,br,xr,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new I,new I,new I,new I,new I,new I,new I,new I],Vi=new I,hl=new Ci,Mr=new I,br=new I,xr=new I,bs=new I,xs=new I,Vs=new I,To=new I,ul=new I,dl=new I,Hs=new I;function vu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hs.fromArray(n,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=e.dot(Hs),l=t.dot(Hs),u=i.dot(Hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Pn=new I,fl=new Me,S_=0,bi=class extends es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=l0,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ii(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),i=ii(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),i=ii(i,this.array),s=ii(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),i=ii(i,this.array),s=ii(s,this.array),r=ii(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=class extends bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zo=class extends bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends bi{constructor(e,t,i){super(new Float32Array(e),t,i)}},M_=new Ci,Ao=new I,yu=new I,ps=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):M_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(yu)),this.expandByPoint(Ao.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b_=0,Pi=new Nt,Su=new _n,wr=new I,Si=new Ci,Eo=new Ci,Gn=new I,nn=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qg(e)?zo:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(Gn.addVectors(Si.min,Eo.min),Si.expandByPoint(Gn),Gn.addVectors(Si.max,Eo.max),Si.expandByPoint(Gn)):(Si.expandByPoint(Eo.min),Si.expandByPoint(Eo.max))}Si.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Gn.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(e,l),Gn.add(wr)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let S=0;S<i.count;S++)o[S]=new I,c[S]=new I;let l=new I,u=new I,d=new I,h=new Me,f=new Me,g=new Me,_=new I,m=new I;function p(S,A,D){l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),h.fromBufferAttribute(r,S),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,D),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(U),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(U),o[S].add(_),o[A].add(_),o[D].add(_),c[S].add(m),c[A].add(m),c[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,A=M.length;S<A;++S){let D=M[S],U=D.start,W=D.count;for(let $=U,N=U+W;$<N;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}let x=new I,v=new I,w=new I,b=new I;function R(S){w.fromBufferAttribute(s,S),b.copy(w);let A=o[S];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),v.crossVectors(b,A);let U=v.dot(c[S])<0?-1:1;a.setXYZW(S,x.x,x.y,x.z,U)}for(let S=0,A=M.length;S<A;++S){let D=M[S],U=D.start,W=D.count;for(let $=U,N=U+W;$<N;$+=3)R(e.getX($+0)),R(e.getX($+1)),R(e.getX($+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new bi(h,u,d)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mu=new I,x_=new I,w_=new Rt,Mi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mu.subVectors(i,t).cross(x_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w_.getNormalMatrix(e),s=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},T_=0,ns=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Zr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=ha,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new I,bu=new I,pl=new I,ml=new I,kr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bu.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(bu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),c=-ml.dot(pl),l=ml.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bu).addScaledVector(pl,h),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,x=i.z-a.z,v=Math.abs(c),w=Math.abs(l),b=Math.abs(u),R,S,A,D,U,W,$,N,H,se,L,ae;if(v>=w&&v>=b?(A=c,W=d,H=g,ae=p,c>=0?(R=l,S=u,D=h,U=f,$=_,N=m,se=M,L=x):(R=u,S=l,D=f,U=h,$=m,N=_,se=x,L=M)):w>=b?(A=l,W=h,H=_,ae=M,l>=0?(R=u,S=c,D=f,U=d,$=m,N=g,se=x,L=p):(R=c,S=u,D=d,U=f,$=g,N=m,se=p,L=x)):(A=u,W=f,H=m,ae=x,u>=0?(R=c,S=l,D=d,U=h,$=g,N=_,se=p,L=M):(R=l,S=c,D=h,U=d,$=_,N=g,se=M,L=p)),A===0)return null;let J=R/A,ee=S/A,le=1/A,Pe=D-J*W,Ne=U-ee*W,ut=$-J*H,Je=N-ee*H,lt=se-J*ae,de=L-ee*ae,ge=lt*Je-de*ut,Te=Pe*de-Ne*lt,Ke=ut*Ne-Je*Pe;if(s){if(ge<0||Te<0||Ke<0)return null}else if((ge<0||Te<0||Ke<0)&&(ge>0||Te>0||Ke>0))return null;let Ve=ge+Te+Ke;if(Ve===0)return null;let rt=le*(ge*W+Te*H+Ke*ae);return(Ve>0?rt<0:rt>0)?null:this.at(rt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hp=new Nt,Ws=new kr,gl=new ps,up=new I,_l=new I,vl=new I,yl=new I,xu=new I,Sl=new I,dp=new I,Ml=new I,G=class extends _n{constructor(e=new nn,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(xu.fromBufferAttribute(d,e),a?Sl.addScaledVector(xu,u):Sl.addScaledVector(xu.sub(t),u))}t.add(Sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(gl.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(gl,up)===null||Ws.origin.distanceToSquared(up)>(e.far-e.near)**2))&&(hp.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(hp),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=x;v<w;v+=3){let b=o.getX(v),R=o.getX(v+1),S=o.getX(v+2);s=bl(this,p,e,i,l,u,d,b,R,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=bl(this,a,e,i,l,u,d,M,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=x;v<w;v+=3){let b=v,R=v+1,S=v+2;s=bl(this,p,e,i,l,u,d,b,R,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,x=m+1,v=m+2;s=bl(this,a,e,i,l,u,d,M,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function A_(n,e,t,i,s,r,a,o){let c;if(e.side===Nn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ui,o),c===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ml);return l<t.near||l>t.far?null:{distance:l,point:Ml.clone(),object:n}}function bl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,_l),n.getVertexPosition(c,vl),n.getVertexPosition(l,yl);let u=A_(n,e,t,i,_l,vl,yl,dp);if(u){let d=new I;Ts.getBarycoord(dp,_l,vl,yl,d),s&&(u.uv=Ts.getInterpolatedAttribute(s,o,c,l,d,new Me)),r&&(u.uv1=Ts.getInterpolatedAttribute(r,o,c,l,d,new Me)),a&&(u.normal=Ts.getInterpolatedAttribute(a,o,c,l,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new I,materialIndex:0};Ts.getNormal(_l,vl,yl,h.normal),u.face=h,u.barycoord=d}return u}var Zs=class extends ti{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Hn,u=Hn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends bi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new Nt,fp=new Nt,xl=[],pp=new Ci,E_=new Nt,Ro=new G,Po=new ps,Vo=class extends G{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),pp.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),Po.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),fp.multiplyMatrices(i,Tr),Ro.matrixWorld=fp,Ro.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let c=xl[a];c.instanceId=r,c.object=this,t.push(c)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,bc,Fi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new ps,R_=new Me(.5,.5),wl=new I,As=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,p-g,w-M).normalize(),s[1].setComponents(l+a,f+u,p+g,w+M).normalize(),s[2].setComponents(l+o,f+d,p+_,w+x).normalize(),s[3].setComponents(l-o,f-d,p-_,w-x).normalize(),i)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,f-h,p-m,w-v).normalize();else if(s[4].setComponents(l-c,f-h,p-m,w-v).normalize(),t===Hi)s[5].setComponents(l+c,f+h,p+m,w+v).normalize();else if(t===Dr)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=R_.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ql=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mp=new Nt,Du=new kr,Tl=new ps,Al=new I,Ho=class extends _n{constructor(e=new nn,t=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;mp.copy(s).invert(),Du.copy(e.ray).applyMatrix4(mp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=l.getX(g);Al.fromBufferAttribute(d,m),gp(Al,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Al.fromBufferAttribute(d,g),gp(Al,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gp(n,e,t,i,s,r,a){let o=Du.distanceSqToPoint(n);if(o<t){let c=new I;Du.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wo=class extends ti{constructor(e=[],t=Ls,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cn=class extends ti{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends ti{constructor(e,t,i=Yi,s,r,a,o=Hn,c=Hn,l,u=Qi,d=1){if(u!==Qi&&u!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yl=class extends Es{constructor(e,t=Yi,i=Ls,s,r,a=Hn,o=Hn,c,l=Qi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xo=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(_,m,p,M,x,v,w,b,R,S,A){let D=v/R,U=w/S,W=v/2,$=w/2,N=b/2,H=R+1,se=S+1,L=0,ae=0,J=new I;for(let ee=0;ee<se;ee++){let le=ee*U-$;for(let Pe=0;Pe<H;Pe++){let Ne=Pe*D-W;J[_]=Ne*M,J[m]=le*x,J[p]=N,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=b>0?1:-1,u.push(J.x,J.y,J.z),d.push(Pe/R),d.push(1-ee/S),L+=1}}for(let ee=0;ee<S;ee++)for(let le=0;le<R;le++){let Pe=h+le+H*ee,Ne=h+le+H*(ee+1),ut=h+(le+1)+H*(ee+1),Je=h+(le+1)+H*ee;c.push(Pe,Ne,Je),c.push(Ne,ut,Je),ae+=6}o.addGroup(f,ae,A),f+=ae,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Js=class n extends nn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=i/2,p=0;M(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function M(){let v=new I,w=new I,b=0,R=(t-e)/i;for(let S=0;S<=r;S++){let A=[],D=S/r,U=D*(t-e)+e;for(let W=0;W<=s;W++){let $=W/s,N=$*c+o,H=Math.sin(N),se=Math.cos(N);w.x=U*H,w.y=-D*i+m,w.z=U*se,d.push(w.x,w.y,w.z),v.set(H,R,se).normalize(),h.push(v.x,v.y,v.z),f.push($,1-D),A.push(g++)}_.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let D=_[A][S],U=_[A+1][S],W=_[A+1][S+1],$=_[A][S+1];(e>0||A!==0)&&(u.push(D,U,$),b+=3),(t>0||A!==r-1)&&(u.push(U,W,$),b+=3)}l.addGroup(p,b,0),p+=b}function x(v){let w=g,b=new Me,R=new I,S=0,A=v===!0?e:t,D=v===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,m*D,0),h.push(0,D,0),f.push(.5,.5),g++;let U=g;for(let W=0;W<=s;W++){let N=W/s*c+o,H=Math.cos(N),se=Math.sin(N);R.x=A*se,R.y=m*D,R.z=A*H,d.push(R.x,R.y,R.z),h.push(0,D,0),b.x=H*.5+.5,b.y=se*.5*D+.5,f.push(b.x,b.y),g++}for(let W=0;W<s;W++){let $=w+W,N=U+W;v===!0?u.push(N,N+1,$):u.push(N+1,N,$),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qo=class n extends pt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,c=new Nt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends wi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$l=class extends zr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var _p=new I,vp=new I,wu=new cd,Tu=new cd,Au=new cd,Wn=class extends wi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(vp.subVectors(s[0],s[1]).add(s[0]),l=vp);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(_p.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_p),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),wu.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,_,m),Tu.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,_,m),Au.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(wu.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Tu.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Au.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(wu.calc(c),Tu.calc(c),Au.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function P_(n,e){let t=1-n;return t*t*e}function C_(n,e){return 2*(1-n)*n*e}function I_(n,e){return n*n*e}function Do(n,e,t,i){return P_(n,e)+C_(n,t)+I_(n,i)}function L_(n,e){let t=1-n;return t*t*t*e}function D_(n,e){let t=1-n;return 3*t*t*n*e}function N_(n,e){return 3*(1-n)*n*n*e}function U_(n,e){return n*n*n*e}function No(n,e,t,i,s){return L_(n,e)+D_(n,t)+N_(n,i)+U_(n,s)}var Yo=class extends wi{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends wi{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y),No(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends wi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends wi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends wi{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends wi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y),Do(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(yp(o,c.x,l.x,u.x,d.x),yp(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Wn,CubicBezierCurve:Yo,CubicBezierCurve3:Zl,EllipseCurve:zr,LineCurve:$o,LineCurve3:Jl,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Jo,SplineCurve:Ko}),jl=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Kl[s.type]().fromJSON(s))}return this}},Ks=class extends jl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $o(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Zo(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Yo(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ko(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new zr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends Ks{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ks().fromJSON(s))}return this}};function F_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=p0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=G_(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,d=c;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return jo(r,a,t,o,c,l,0),a}function p0(n,e,t,i,s){let r;if(s===j_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Sp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Sp(a/i|0,n[a],n[a+1],r);return r&&Gr(r,r.next)&&(ea(r),r=r.next),r}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Gr(t,t.next)||gn(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function jo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&q_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?O_(n,i,s,r):B_(n)){e.push(c.i,n.i,l.i),ea(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=k_(js(n),e),jo(n,e,t,i,s,r,2)):a===2&&z_(n,e,t,i,s,r):jo(js(n),e,t,i,s,r,1);break}}}function B_(n){let e=n.prev,t=n,i=n.next;if(gn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Co(s,o,r,c,a,l,g.x,g.y)&&gn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(gn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),_=Math.max(o,c,l),m=Math.max(u,d,h),p=Nu(f,g,e,t,i),M=Nu(_,m,e,t,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Co(o,u,c,d,l,h,x.x,x.y)&&gn(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Co(o,u,c,d,l,h,v.x,v.y)&&gn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Co(o,u,c,d,l,h,x.x,x.y)&&gn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Co(o,u,c,d,l,h,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function k_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Gr(i,s)&&g0(i,t,t.next,s)&&Qo(i,s)&&Qo(s,i)&&(e.push(i.i,t.i,s.i),ea(t),ea(t.next),t=n=s),t=t.next}while(t!==n);return js(t)}function z_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z_(a,o)){let c=_0(a,o);a=js(a,a.next),c=js(c,c.next),jo(a,e,t,i,s,r,0),jo(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function G_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=p0(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push($_(l))}s.sort(V_);for(let r=0;r<s.length;r++)t=H_(s[r],t);return t}function V_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function H_(n,e){let t=W_(n,e);if(!t)return e;let i=_0(t,n);return js(i,i.next),js(t,t.next)}function W_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Gr(n,t))return t;do{if(Gr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&m0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Qo(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&X_(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function X_(n,e){return gn(n.prev,n,e.prev)<0&&gn(e.next,n,n.next)<0}function q_(n,e,t,i){let s=n;do s.z===0&&(s.z=Nu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y_(s)}function Y_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Nu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function m0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Co(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&m0(n,e,t,i,s,r,a,o)}function Z_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!J_(n,e)&&(Qo(n,e)&&Qo(e,n)&&K_(n,e)&&(gn(n.prev,n,e.prev)||gn(n,e.prev,e))||Gr(n,e)&&gn(n.prev,n,n.next)>0&&gn(e.prev,e,e.next)>0)}function gn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Gr(n,e){return n.x===e.x&&n.y===e.y}function g0(n,e,t,i){let s=Rl(gn(n,e,t)),r=Rl(gn(n,e,i)),a=Rl(gn(t,i,n)),o=Rl(gn(t,i,e));return!!(s!==r&&a!==o||s===0&&El(n,t,e)||r===0&&El(n,i,e)||a===0&&El(t,n,i)||o===0&&El(t,e,i))}function El(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Rl(n){return n>0?1:n<0?-1:0}function J_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&g0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Qo(n,e){return gn(n.prev,n,n.next)<0?gn(n,e,n.next)>=0&&gn(n,n.prev,e)>=0:gn(n,e,n.prev)<0||gn(n,n.next,e)<0}function K_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _0(n,e){let t=Uu(n.i,n.x,n.y),i=Uu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Sp(n,e,t,i){let s=Uu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Fu=class{static triangulate(e,t,i=2){return F_(e,t,i)}},ji=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Mp(e),bp(i,e);let a=e.length;t.forEach(Mp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,bp(i,t[c]);let o=Fu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Mp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function bp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ri=class n extends nn{constructor(e=new Ii([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Q_,x,v=!1,w,b,R,S;if(p){x=p.getSpacedPoints(u),v=!0,h=!1;let pe=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,pe),b=new I,R=new I,S=new I}h||(m=0,f=0,g=0,_=0);let A=o.extractPoints(l),D=A.shape,U=A.holes;if(!ji.isClockWise(D)){D=D.reverse();for(let pe=0,xe=U.length;pe<xe;pe++){let Z=U[pe];ji.isClockWise(Z)&&(U[pe]=Z.reverse())}}function $(pe){let Z=10000000000000001e-36,Se=pe[0];for(let be=1;be<=pe.length;be++){let Ie=be%pe.length,Xe=pe[Ie],Ee=Xe.x-Se.x,ot=Xe.y-Se.y,O=Ee*Ee+ot*ot,Ze=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Se.x),Math.abs(Se.y)),it=Z*Ze*Ze;if(O<=it){pe.splice(Ie,1),be--;continue}Se=Xe}}$(D),U.forEach($);let N=U.length,H=D;for(let pe=0;pe<N;pe++){let xe=U[pe];D=D.concat(xe)}function se(pe,xe,Z){return xe||xt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(xe,Z)}let L=D.length;function ae(pe,xe,Z){let Se,be,Ie,Xe=pe.x-xe.x,Ee=pe.y-xe.y,ot=Z.x-pe.x,O=Z.y-pe.y,Ze=Xe*Xe+Ee*Ee,it=Xe*O-Ee*ot;if(Math.abs(it)>Number.EPSILON){let P=Math.sqrt(Ze),y=Math.sqrt(ot*ot+O*O),Y=xe.x-Ee/P,Q=xe.y+Xe/P,he=Z.x-O/y,Ae=Z.y+ot/y,Re=((he-Y)*O-(Ae-Q)*ot)/(Xe*O-Ee*ot);Se=Y+Xe*Re-pe.x,be=Q+Ee*Re-pe.y;let K=Se*Se+be*be;if(K<=2)return new Me(Se,be);Ie=Math.sqrt(K/2)}else{let P=!1;Xe>Number.EPSILON?ot>Number.EPSILON&&(P=!0):Xe<-Number.EPSILON?ot<-Number.EPSILON&&(P=!0):Math.sign(Ee)===Math.sign(O)&&(P=!0),P?(Se=-Ee,be=Xe,Ie=Math.sqrt(Ze)):(Se=Xe,be=Ee,Ie=Math.sqrt(Ze/2))}return new Me(Se/Ie,be/Ie)}let J=[];for(let pe=0,xe=H.length,Z=xe-1,Se=pe+1;pe<xe;pe++,Z++,Se++)Z===xe&&(Z=0),Se===xe&&(Se=0),J[pe]=ae(H[pe],H[Z],H[Se]);let ee=[],le,Pe=J.concat();for(let pe=0,xe=N;pe<xe;pe++){let Z=U[pe];le=[];for(let Se=0,be=Z.length,Ie=be-1,Xe=Se+1;Se<be;Se++,Ie++,Xe++)Ie===be&&(Ie=0),Xe===be&&(Xe=0),le[Se]=ae(Z[Se],Z[Ie],Z[Xe]);ee.push(le),Pe=Pe.concat(le)}let Ne;if(m===0)Ne=ji.triangulateShape(H,U);else{let pe=[],xe=[];for(let Z=0;Z<m;Z++){let Se=Z/m,be=f*Math.cos(Se*Math.PI/2),Ie=g*Math.sin(Se*Math.PI/2)+_;for(let Xe=0,Ee=H.length;Xe<Ee;Xe++){let ot=se(H[Xe],J[Xe],Ie);Te(ot.x,ot.y,-be),Se===0&&pe.push(ot)}for(let Xe=0,Ee=N;Xe<Ee;Xe++){let ot=U[Xe];le=ee[Xe];let O=[];for(let Ze=0,it=ot.length;Ze<it;Ze++){let P=se(ot[Ze],le[Ze],Ie);Te(P.x,P.y,-be),Se===0&&O.push(P)}Se===0&&xe.push(O)}}Ne=ji.triangulateShape(pe,xe)}let ut=Ne.length,Je=g+_;for(let pe=0;pe<L;pe++){let xe=h?se(D[pe],Pe[pe],Je):D[pe];v?(R.copy(w.normals[0]).multiplyScalar(xe.x),b.copy(w.binormals[0]).multiplyScalar(xe.y),S.copy(x[0]).add(R).add(b),Te(S.x,S.y,S.z)):Te(xe.x,xe.y,0)}for(let pe=1;pe<=u;pe++)for(let xe=0;xe<L;xe++){let Z=h?se(D[xe],Pe[xe],Je):D[xe];v?(R.copy(w.normals[pe]).multiplyScalar(Z.x),b.copy(w.binormals[pe]).multiplyScalar(Z.y),S.copy(x[pe]).add(R).add(b),Te(S.x,S.y,S.z)):Te(Z.x,Z.y,d/u*pe)}for(let pe=m-1;pe>=0;pe--){let xe=pe/m,Z=f*Math.cos(xe*Math.PI/2),Se=g*Math.sin(xe*Math.PI/2)+_;for(let be=0,Ie=H.length;be<Ie;be++){let Xe=se(H[be],J[be],Se);Te(Xe.x,Xe.y,d+Z)}for(let be=0,Ie=U.length;be<Ie;be++){let Xe=U[be];le=ee[be];for(let Ee=0,ot=Xe.length;Ee<ot;Ee++){let O=se(Xe[Ee],le[Ee],Se);v?Te(O.x,O.y+x[u-1].y,x[u-1].x+Z):Te(O.x,O.y,d+Z)}}}lt(),de();function lt(){let pe=s.length/3;if(h){let xe=0,Z=L*xe;for(let Se=0;Se<ut;Se++){let be=Ne[Se];Ke(be[2]+Z,be[1]+Z,be[0]+Z)}xe=u+m*2,Z=L*xe;for(let Se=0;Se<ut;Se++){let be=Ne[Se];Ke(be[0]+Z,be[1]+Z,be[2]+Z)}}else{for(let xe=0;xe<ut;xe++){let Z=Ne[xe];Ke(Z[2],Z[1],Z[0])}for(let xe=0;xe<ut;xe++){let Z=Ne[xe];Ke(Z[0]+L*u,Z[1]+L*u,Z[2]+L*u)}}i.addGroup(pe,s.length/3-pe,0)}function de(){let pe=s.length/3,xe=0;ge(H,xe),xe+=H.length;for(let Z=0,Se=U.length;Z<Se;Z++){let be=U[Z];ge(be,xe),xe+=be.length}i.addGroup(pe,s.length/3-pe,1)}function ge(pe,xe){let Z=pe.length;for(;--Z>=0;){let Se=Z,be=Z-1;be<0&&(be=pe.length-1);for(let Ie=0,Xe=u+m*2;Ie<Xe;Ie++){let Ee=L*Ie,ot=L*(Ie+1),O=xe+Se+Ee,Ze=xe+be+Ee,it=xe+be+ot,P=xe+Se+ot;Ve(O,Ze,it,P)}}}function Te(pe,xe,Z){c.push(pe),c.push(xe),c.push(Z)}function Ke(pe,xe,Z){rt(pe),rt(xe),rt(Z);let Se=s.length/3,be=M.generateTopUV(i,s,Se-3,Se-2,Se-1);je(be[0]),je(be[1]),je(be[2])}function Ve(pe,xe,Z,Se){rt(pe),rt(xe),rt(Se),rt(xe),rt(Z),rt(Se);let be=s.length/3,Ie=M.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);je(Ie[0]),je(Ie[1]),je(Ie[3]),je(Ie[1]),je(Ie[2]),je(Ie[3])}function rt(pe){s.push(c[pe*3+0]),s.push(c[pe*3+1]),s.push(c[pe*3+2])}function je(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return e1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kl[s.type]().fromJSON(s)),new n(i,e.options)}},Q_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,c),new Me(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-d),new Me(h,1-g),new Me(_,1-p)]:[new Me(o,1-c),new Me(u,1-d),new Me(f,1-g),new Me(m,1-p)]}};function e1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ms=class n extends nn{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,d=new I,h=new Me,f=new I,g=new I,_=new I,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let x=i+M*u*s,v=Math.sin(x),w=Math.cos(x);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*v,d.y=e[b].y,d.z=e[b].x*w,a.push(d.x,d.y,d.z),h.x=M/t,h.y=b/(e.length-1),o.push(h.x,h.y);let R=c[3*b+0]*v,S=c[3*b+1],A=c[3*b+0]*w;l.push(R,S,A)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){let v=x+M*e.length,w=v,b=v+e.length,R=v+e.length+1,S=v+1;r.push(w,b,S),r.push(R,S,b)}this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let x=0;x<l;x++){let v=x*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let x=M+l*p,v=M+l*(p+1),w=M+1+l*(p+1),b=M+1+l*p;f.push(x,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ta=class n extends nn{constructor(e=new Ii([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(r,3)),this.setAttribute("uv",new gt(a,2));function l(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;ji.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];ji.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=ji.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){let M=_[m],x=M[0]+d,v=M[1]+d,w=M[2]+d;i.push(x,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return t1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function t1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ti=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new I,h=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],x=p/i,v=a+x*o,w=e*Math.cos(v),b=Math.sqrt(e*e-w*w),R=0;p===0&&a===0?R=.5/t:p===i&&c===Math.PI&&(R=-.5/t);for(let S=0;S<=t;S++){let A=S/t,D=s+A*r;d.x=-b*Math.cos(D),d.y=w,d.z=b*Math.sin(D),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(A+R,1-x),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let x=u[p][M+1],v=u[p][M],w=u[p+1][M],b=u[p+1][M+1];(p!==0||a>0)&&f.push(x,v,b),(p!==i-1||c<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vr=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new I,f=new I,g=new I;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,x=(s+1)*(_-1)+m,v=(s+1)*_+m;c.push(p,M,v),c.push(M,x,v)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Xi=class n extends nn{constructor(e=new Jo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new Me,u=new I,d=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),M(),p()}function m(x){u=e.getPointAt(x/t,u);let v=a.normals[x],w=a.binormals[x];for(let b=0;b<=s;b++){let R=b/s*Math.PI*2,S=Math.sin(R),A=-Math.cos(R);c.x=A*v.x+S*w.x,c.y=A*v.y+S*w.y,c.z=A*v.z+S*w.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){let w=(s+1)*(x-1)+(v-1),b=(s+1)*x+(v-1),R=(s+1)*x+v,S=(s+1)*(x-1)+v;g.push(w,b,S),g.push(b,R,S)}}function M(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)l.x=x/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(xp(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ni(n){let e={};for(let t=0;t<n.length;t++){let i=ir(n[t]);for(let s in i)e[s]=i[s]}return e}function xp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var v0={clone:ir,merge:ni},i1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=n1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ql=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tt=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var na=class extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Eu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=e,o=2*t-i;break;case Lu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Iu:a=e,c=2*i-t;break;case Lu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+M*a[l+w]+x*a[c+w]+v*a[d+w];return r}},ic=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},sc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rc=class extends Rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*h+g*2,M=d[p],x=d[p+1],v=e*h+g*2,w=u[v],b=u[v+1],R=o1(i,t,M,w,s);r[g]=y0(R,_,x,b,m)}return r}};function y0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function r1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function o1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=y0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=r1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Eu(e.settings)&&(i.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case Vl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case Pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _t("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Eu(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){xt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){xt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Yg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){xt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Vl;var Ps=class extends Ai{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Uo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="color";var ac=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}};ac.prototype.ValueTypeName="number";var lc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)xi.slerpFlat(r,0,a,l-o,a,l,c);return r}},ia=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Ai{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Uo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}};cc.prototype.ValueTypeName="vector";var Dl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Tp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Tp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Tp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},S0=new hc,Hr=class{constructor(e){this.manager=e!==void 0?e:S0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,uc=class extends Hr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Er.get(a);d===void 0&&(d=[],Er.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Nr("img");function c(){u(),t&&t(this);let d=Er.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Dl.remove(`image:${e}`);let h=Er.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dl.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var sa=class extends Hr{constructor(e){super(e)}load(e,t,i,s){let r=new ti,a=new uc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Qs=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ra=class extends Qs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ru=new Nt,Ap=new I,Ep=new I,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new I,Cl=new xi,Ki=new I,oa=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Cl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Cl,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Pl,Cl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Cl,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new I,Rp=new Me,Pp=new Me,Vn=class extends oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Rp,Pp),t.subVectors(Pp,Rp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bu=class extends Wr{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Is=class extends Qs{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ou=class extends Wr{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},Li=class extends Qs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xr=class extends oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ku=class extends Wr{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=-90,Pr=1,dc=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Rr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Vn(Rr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Vn(Rr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Vn(Rr,Pr,e,t);o.layers=this.layers,this.add(o);let c=new Vn(Rr,Pr,e,t);c.layers=this.layers,this.add(c);let l=new Vn(Rr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fc=class extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ud="\\[\\]\\.:\\/",a1=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",l1="[^"+ud.replace("\\.","")+"]",c1=/((?:WC+[\/:])*)/.source.replace("WC",dd),h1=/(WCOD+)?/.source.replace("WCOD",l1),u1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),d1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),f1=new RegExp("^"+c1+h1+u1+d1+"$"),p1=["material","materials","bones","map"],zu=class{constructor(e,t,i){let s=i||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},hn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a1,"")}static parseTrackName(e){let t=f1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=zu;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E2=new Float32Array(1);var Cp=new Nt,aa=class{constructor(e,t,i=0,s=1/0){this.ray=new kr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cp),this}intersectObject(e,t=!0,i=[]){return Gu(e,this,i,t),i.sort(Ip),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Gu(e[s],this,i,t);return i.sort(Ip),i}};function Ip(n,e){return n.distance-e.distance}function Gu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Gu(r[a],e,t,!0)}}var Yr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vd=class vd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};vd.prototype.isMatrix2=!0;var Vu=vd;function fd(n,e,t,i){let s=m1(i);switch(t){case sd:return n*e;case bc:return n*e/s.components*s.byteLength;case xc:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case wc:return n*e*2/s.components*s.byteLength;case rd:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case Tc:return n*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Pc:return Math.max(n,16)*Math.max(e,8)/4;case Ac:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Cc:case Ic:case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case va:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jc:case Kc:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qc:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ya:case th:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m1(n){switch(n){case di:case ed:return{byteLength:1,components:1};case jr:case td:case $i:return{byteLength:2,components:1};case Sc:case Mc:return{byteLength:2,components:4};case Yi:case yc:case Fi:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function V0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _1(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var v1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y1=`#ifdef USE_ALPHAHASH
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
#endif`,S1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w1=`#ifdef USE_AOMAP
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
#endif`,T1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A1=`#ifdef USE_BATCHING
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
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I1=`#ifdef USE_IRIDESCENCE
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
#endif`,L1=`#ifdef USE_BUMPMAP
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,V1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H1=`vec3 transformedNormal = objectNormal;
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
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`uniform sampler2D dfgLUT;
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
}`,_v=`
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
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
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:v1,alphahash_pars_fragment:y1,alphamap_fragment:S1,alphamap_pars_fragment:M1,alphatest_fragment:b1,alphatest_pars_fragment:x1,aomap_fragment:w1,aomap_pars_fragment:T1,batching_pars_vertex:A1,batching_vertex:E1,begin_vertex:R1,beginnormal_vertex:P1,bsdfs:C1,iridescence_fragment:I1,bumpmap_pars_fragment:L1,clipping_planes_fragment:D1,clipping_planes_pars_fragment:N1,clipping_planes_pars_vertex:U1,clipping_planes_vertex:F1,color_fragment:B1,color_pars_fragment:O1,color_pars_vertex:k1,color_vertex:z1,common:G1,cube_uv_reflection_fragment:V1,defaultnormal_vertex:H1,displacementmap_pars_vertex:W1,displacementmap_vertex:X1,emissivemap_fragment:q1,emissivemap_pars_fragment:Y1,colorspace_fragment:$1,colorspace_pars_fragment:Z1,envmap_fragment:J1,envmap_common_pars_fragment:K1,envmap_pars_fragment:j1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:hv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:ov,lights_lambert_fragment:av,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:uv,lights_toon_pars_fragment:dv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:_v,lights_fragment_maps:vv,lights_fragment_end:yv,lightprobes_pars_fragment:Sv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:xv,logdepthbuf_vertex:wv,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Ev,map_particle_pars_fragment:Rv,metalnessmap_fragment:Pv,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Iv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Uv,normal_fragment_begin:Fv,normal_fragment_maps:Bv,normal_pars_fragment:Ov,normal_pars_vertex:kv,normal_vertex:zv,normalmap_pars_fragment:Gv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:$v,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Kv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ty,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:_y,background_vert:vy,background_frag:yy,backgroundCube_vert:Sy,backgroundCube_frag:My,cube_vert:by,cube_frag:xy,depth_vert:wy,depth_frag:Ty,distance_vert:Ay,distance_frag:Ey,equirect_vert:Ry,equirect_frag:Py,linedashed_vert:Cy,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Uy,meshmatcap_vert:Fy,meshmatcap_frag:By,meshnormal_vert:Oy,meshnormal_frag:ky,meshphong_vert:zy,meshphong_frag:Gy,meshphysical_vert:Vy,meshphysical_frag:Hy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:$y,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Ky},et={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},ss={basic:{uniforms:ni([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:ni([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:ni([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:ni([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:ni([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new We(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:ni([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:ni([et.points,et.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:ni([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:ni([et.common,et.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:ni([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:ni([et.sprite,et.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:ni([et.common,et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:ni([et.lights,et.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};ss.physical={uniforms:ni([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var sh={r:0,b:0,g:0},jy=new Nt,H0=new Rt;H0.set(-1,0,0,0,1,0,0,0,1);function Qy(n,e,t,i,s,r){let a=new We(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(M){let x=M.isScene===!0?M.background:null;if(x&&x.isTexture){let v=M.backgroundBlurriness>0;x=e.get(x,v)}return x}function g(M){let x=!1,v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,x){let v=f(x);v&&(v.isCubeTexture||v.mapping===da)?(l===void 0&&(l=new G(new vn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ir(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(H0),l.material.toneMapped=Bt.getTransfer(v.colorSpace)!==Kt,(u!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new G(new Gt(2,2),new Xn({name:"BackgroundMaterial",uniforms:ir(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(v.colorSpace)!==Kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,x){M.getRGB(sh,hd(n)),t.buffers.color.setClear(sh.r,sh.g,sh.b,x,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function eS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(U,W,$,N,H){let se=!1,L=d(U,N,$,W);r!==L&&(r=L,l(r.object)),se=f(U,N,$,H),se&&g(U,N,$,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,v(U,W,$,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,W,$,N){let H=N.wireframe===!0,se=i[W.id];se===void 0&&(se={},i[W.id]=se);let L=U.isInstancedMesh===!0?U.id:0,ae=se[L];ae===void 0&&(ae={},se[L]=ae);let J=ae[$.id];J===void 0&&(J={},ae[$.id]=J);let ee=J[H];return ee===void 0&&(ee=h(c()),J[H]=ee),ee}function h(U){let W=[],$=[],N=[];for(let H=0;H<t;H++)W[H]=0,$[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:$,attributeDivisors:N,object:U,attributes:{},index:null}}function f(U,W,$,N){let H=r.attributes,se=W.attributes,L=0,ae=$.getAttributes();for(let J in ae)if(ae[J].location>=0){let le=H[J],Pe=se[J];if(Pe===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),le===void 0||le.attribute!==Pe||Pe&&le.data!==Pe.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function g(U,W,$,N){let H={},se=W.attributes,L=0,ae=$.getAttributes();for(let J in ae)if(ae[J].location>=0){let le=se[J];le===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(le=U.instanceColor));let Pe={};Pe.attribute=le,le&&le.data&&(Pe.data=le.data),H[J]=Pe,L++}r.attributes=H,r.attributesNum=L,r.index=N}function _(){let U=r.newAttributes;for(let W=0,$=U.length;W<$;W++)U[W]=0}function m(U){p(U,0)}function p(U,W){let $=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;$[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),H[U]!==W&&(n.vertexAttribDivisor(U,W),H[U]=W)}function M(){let U=r.newAttributes,W=r.enabledAttributes;for(let $=0,N=W.length;$<N;$++)W[$]!==U[$]&&(n.disableVertexAttribArray($),W[$]=0)}function x(U,W,$,N,H,se,L){L===!0?n.vertexAttribIPointer(U,W,$,H,se):n.vertexAttribPointer(U,W,$,N,H,se)}function v(U,W,$,N){_();let H=N.attributes,se=$.getAttributes(),L=W.defaultAttributeValues;for(let ae in se){let J=se[ae];if(J.location>=0){let ee=H[ae];if(ee===void 0&&(ae==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),ae==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let le=ee.normalized,Pe=ee.itemSize,Ne=e.get(ee);if(Ne===void 0)continue;let ut=Ne.buffer,Je=Ne.type,lt=Ne.bytesPerElement,de=Je===n.INT||Je===n.UNSIGNED_INT||ee.gpuType===yc;if(ee.isInterleavedBufferAttribute){let ge=ee.data,Te=ge.stride,Ke=ee.offset;if(ge.isInstancedInterleavedBuffer){for(let Ve=0;Ve<J.locationSize;Ve++)p(J.location+Ve,ge.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ve=0;Ve<J.locationSize;Ve++)m(J.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Ve=0;Ve<J.locationSize;Ve++)x(J.location+Ve,Pe/J.locationSize,Je,le,Te*lt,(Ke+Pe/J.locationSize*Ve)*lt,de)}else{if(ee.isInstancedBufferAttribute){for(let ge=0;ge<J.locationSize;ge++)p(J.location+ge,ee.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ge=0;ge<J.locationSize;ge++)m(J.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let ge=0;ge<J.locationSize;ge++)x(J.location+ge,Pe/J.locationSize,Je,le,Pe*lt,Pe/J.locationSize*ge*lt,de)}}else if(L!==void 0){let le=L[ae];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(J.location,le);break;case 3:n.vertexAttrib3fv(J.location,le);break;case 4:n.vertexAttrib4fv(J.location,le);break;default:n.vertexAttrib1fv(J.location,le)}}}}M()}function w(){A();for(let U in i){let W=i[U];for(let $ in W){let N=W[$];for(let H in N){let se=N[H];for(let L in se)u(se[L].object),delete se[L];delete N[H]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let W=i[U.id];for(let $ in W){let N=W[$];for(let H in N){let se=N[H];for(let L in se)u(se[L].object),delete se[L];delete N[H]}}delete i[U.id]}function R(U){for(let W in i){let $=i[W];for(let N in $){let H=$[N];if(H[U.id]===void 0)continue;let se=H[U.id];for(let L in se)u(se[L].object),delete se[L];delete H[U.id]}}}function S(U){for(let W in i){let $=i[W],N=U.isInstancedMesh===!0?U.id:0,H=$[N];if(H!==void 0){for(let se in H){let L=H[se];for(let ae in L)u(L[ae].object),delete L[ae];delete H[se]}delete $[N],Object.keys($).length===0&&delete i[W]}}}function A(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function tS(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let S=R===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==di&&R!==Fi&&!S&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(_t("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,maxSamples:w,samples:b}}function iS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Mi,o=new Rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:i,x=M*4,v=p.clippingState||null;c.value=v,v=u(g,h,x,f);for(let w=0;w!==x;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(d[x]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var to=4,sS=6,rS=20,oS=256,Ma=new Xr,M0=new We,yd=null,Sd=0,Md=0,bd=!1,aS=new I,sr=new I,io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=aS}=r;yd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yd,Sd,Md),this._renderer.xr.enabled=bd,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:$i,format:fi,colorSpace:Fo,depthBuffer:!1},s=b0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lS(r)),this._blurMaterial=hS(r,e,t),this._ggxMaterial=cS(r,e,t)}return s}_compileMaterial(e){let t=new G(new nn,e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,i,s,r){let c=new Vn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(M0),d.toneMapping=qi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new G(new vn,new Dn({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(M0),p=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));let w=this._cubeSize;eo(s,v*w,x>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(_,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ls||e.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;eo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ma)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=l*1.25,f=d*h,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-to?i-g+to:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,eo(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Ma),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,eo(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Ma)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let u=this._sizeLods[s],d=3*u*(s>this._lodMax-to?s-this._lodMax+to:0),h=4*(this._cubeSize-u);eo(t,d,h,3*u,2*u),a.setRenderTarget(t),a.render(c,Ma)}};function lS(n){let e=[],t=[],i=n,s=n-to+1+sS;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,h=6,f=3,g=new Float32Array(f*h*d),_=new Float32Array(f*h*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,x=p>2?0:-1,v=[M,x,0,M+2/3,x,0,M+2/3,x+1,0,M,x,0,M+2/3,x+1,0,M,x+1,0];g.set(v,f*h*p);for(let w=0;w<h;w++){let b=u[w*2]*2-1,R=u[w*2+1]*2-1;p===0?sr.set(1,R,b):p===1?sr.set(-b,1,-R):p===2?sr.set(-b,R,1):p===3?sr.set(-1,R,-b):p===4?sr.set(-b,-1,R):sr.set(b,R,-1),sr.toArray(_,(p*h+w)*f)}}let m=new nn;m.setAttribute("position",new bi(g,f)),m.setAttribute("outputDirection",new bi(_,f)),t.push(new G(m,null)),i>to&&i--}return{lodMeshes:t,sizeLods:e}}function b0(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cS(n,e,t){return new Xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:oS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hS(n,e,t){return new Xn({name:"SphericalGaussianBlur",defines:{SAMPLES:rS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function x0(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function w0(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function lh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var oh=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Di});r.uniforms.tEquirect.value=t;let a=new G(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=xn),new dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function uS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===gc||f===_c)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new oh(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===gc||f===_c,_=f===Ls||f===tr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new io(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new io(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===gc?h.mapping=Ls:f===_c&&(h.mapping=tr),h}function c(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function dS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qs("WebGLRenderer: "+i+" extension not supported."),s}}}function fS(n,e,t,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){let w=M[x+0],b=M[x+1],R=M[x+2];h.push(w,b,b,R,R,w)}}else{let M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){let w=x+0,b=x+1,R=x+2;h.push(w,b,b,R,R,w)}}let m=new(g.count>=65535?zo:ko)(h,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function pS(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function mS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gS(n,e,t){let i=new WeakMap,s=new fn;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let A=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*w*4*d),R=new Oo(b,v,w,d);R.type=Fi,R.needsUpdate=!0;let S=x*4;for(let D=0;D<d;D++){let U=m[D],W=p[D],$=M[D],N=v*w*4*D;for(let H=0;H<U.count;H++){let se=H*S;f===!0&&(s.fromBufferAttribute(U,H),b[N+se+0]=s.x,b[N+se+1]=s.y,b[N+se+2]=s.z,b[N+se+3]=0),g===!0&&(s.fromBufferAttribute(W,H),b[N+se+4]=s.x,b[N+se+5]=s.y,b[N+se+6]=s.z,b[N+se+7]=0),_===!0&&(s.fromBufferAttribute($,H),b[N+se+8]=s.x,b[N+se+9]=s.y,b[N+se+10]=s.z,b[N+se+11]=$.itemSize===4?s.w:1)}}h={count:d,texture:R,size:new Me(v,w)},i.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function _S(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var vS={[Yu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function yS(n,e,t,i,s,r){let a=new hi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new nn;l.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(l,u),h=new Xr(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,M=[],x=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),c!==null&&c.setSize(v,w);for(let b=0;b<M.length;b++){let R=M[b];R.setSize&&R.setSize(v,w)}},this.setEffects=function(v){M=v,x=M.length>0&&M[0].isRenderPass===!0;let w=a.width,b=a.height;M.length>0&&o===null&&(o=new hi(w,b,{type:$i,depthBuffer:!1,stencilBuffer:!1}),c=new hi(w,b,{type:$i,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<M.length;R++){let S=M[R];S.setSize&&S.setSize(w,b)}},this.begin=function(v,w){if(_||v.toneMapping===qi&&M.length===0)return!1;if(p=w,w!==null){let b=w.width,R=w.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return x===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=qi,!0},this.hasRenderPass=function(){return x},this.end=function(v,w){v.toneMapping=m,_=!0;let b=a,R=o;for(let S=0;S<M.length;S++){let A=M[S];A.enabled!==!1&&(A.render(v,R,b,w),A.needsSwap!==!1&&(b=R,R=R===o?c:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,u.defines={},Bt.getTransfer(f)===Kt&&(u.defines.SRGB_TRANSFER="");let S=vS[g];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(p),v.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var W0=new ti,Td=new Es(1,1),X0=new Oo,q0=new Xl,Y0=new Wo,T0=[],A0=[],E0=new Float32Array(16),R0=new Float32Array(9),P0=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ch(n,e){let t=A0[e];t===void 0&&(t=new Int32Array(e),A0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function bS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function wS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;P0.set(i),n.uniformMatrix2fv(this.addr,!1,P0),Fn(t,i)}}function TS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;R0.set(i),n.uniformMatrix3fv(this.addr,!1,R0),Fn(t,i)}}function AS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;E0.set(i),n.uniformMatrix4fv(this.addr,!1,E0),Fn(t,i)}}function ES(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function RS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function PS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function CS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function IS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function LS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function DS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function NS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function US(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=t.isReversedDepthBuffer()?ih:nh,r=Td):r=W0,t.setTexture2D(e||r,s)}function FS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||q0,s)}function BS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Y0,s)}function OS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||X0,s)}function kS(n){switch(n){case 5126:return SS;case 35664:return MS;case 35665:return bS;case 35666:return xS;case 35674:return wS;case 35675:return TS;case 35676:return AS;case 5124:case 35670:return ES;case 35667:case 35671:return RS;case 35668:case 35672:return PS;case 35669:case 35673:return CS;case 5125:return IS;case 36294:return LS;case 36295:return DS;case 36296:return NS;case 35678:case 36198:case 36298:case 36306:case 35682:return US;case 35679:case 36299:case 36307:return FS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return OS}}function zS(n,e){n.uniform1fv(this.addr,e)}function GS(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function VS(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function HS(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function WS(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function XS(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qS(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function YS(n,e){n.uniform1iv(this.addr,e)}function $S(n,e){n.uniform2iv(this.addr,e)}function ZS(n,e){n.uniform3iv(this.addr,e)}function JS(n,e){n.uniform4iv(this.addr,e)}function KS(n,e){n.uniform1uiv(this.addr,e)}function jS(n,e){n.uniform2uiv(this.addr,e)}function QS(n,e){n.uniform3uiv(this.addr,e)}function eM(n,e){n.uniform4uiv(this.addr,e)}function tM(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Td:a=W0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function nM(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||q0,r[a])}function iM(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Y0,r[a])}function sM(n,e,t){let i=this.cache,s=e.length,r=ch(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||X0,r[a])}function rM(n){switch(n){case 5126:return zS;case 35664:return GS;case 35665:return VS;case 35666:return HS;case 35674:return WS;case 35675:return XS;case 35676:return qS;case 5124:case 35670:return YS;case 35667:case 35671:return $S;case 35668:case 35672:return ZS;case 35669:case 35673:return JS;case 5125:return KS;case 36294:return jS;case 36295:return QS;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}var Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kS(t.type)}},Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rM(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xd=/(\w+)(\])?(\[|\.)?/g;function C0(n,e){n.seq.push(e),n.map[e.id]=e}function oM(n,e,t){let i=n.name,s=i.length;for(xd.lastIndex=0;;){let r=xd.exec(i),a=xd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){C0(t,l===void 0?new Ad(o,n,e):new Ed(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Rd(o),C0(t,d)),t=d}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);oM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function I0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var aM=37297,lM=0;function cM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var L0=new Rt;function hM(n){Bt._getMatrix(L0,Bt.workingColorSpace,n);let e=`mat3( ${L0.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function D0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cM(n.getShaderSource(e),o)}else return r}function uM(n,e){let t=hM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var dM={[Yu]:"Linear",[$u]:"Reinhard",[Zu]:"Cineon",[ua]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[Ju]:"Custom"};function fM(n,e){let t=dM[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new I;function pM(){Bt.getLuminanceCoefficients(rh);let n=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function gM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _M(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xa(n){return n!==""}function N0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function U0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(n){return n.replace(vM,SM)}var yM=new Map;function SM(n,e){let t=At[e];if(t===void 0){let i=yM.get(e);if(i!==void 0)t=At[i],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Pd(t)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(n){return n.replace(MM,bM)}function bM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function B0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var xM={[er]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function wM(n){return xM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[Ls]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[da]:"ENVMAP_TYPE_CUBE_UV"};function AM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":TM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var EM={[tr]:"ENVMAP_MODE_REFRACTION"};function RM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":EM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PM={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function CM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":PM[n.combine]||"ENVMAP_BLENDING_NONE"}function IM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function LM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wM(t),l=AM(t),u=RM(t),d=CM(t),h=IM(t),f=mM(t),g=gM(r),_=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(m=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?At.tonemapping_pars_fragment:"",t.toneMapping!==qi?fM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,uM("linearToOutputTexel",t.outputColorSpace),pM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=Pd(a),a=N0(a,t),a=U0(a,t),o=Pd(o),o=N0(o,t),o=U0(o,t),a=F0(a),o=F0(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=M+m+a,v=M+p+o,w=I0(s,s.VERTEX_SHADER,x),b=I0(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(U){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(b)||"",H=W.trim(),se=$.trim(),L=N.trim(),ae=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ae=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,b);else{let ee=D0(s,w,"vertex"),le=D0(s,b,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+ee+`
`+le)}else H!==""?_t("WebGLProgram: Program Info Log:",H):(se===""||L==="")&&(J=!1);J&&(U.diagnostics={runnable:ae,programLog:H,vertexShader:{log:se,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(w),s.deleteShader(b),S=new no(s,_),A=_M(s,_)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,aM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}var DM=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Id(e),t.set(e,i)),i}},Id=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function NM(n){return n===Ns||n===va||n===ya}function UM(n,e,t,i,s,r){let a=new Br,o=new Cd,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,A,D,U,W,$){let N=U.fog,H=W.geometry,se=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,L=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,ae=e.get(S.envMap||se,L),J=ae&&ae.mapping===da?ae.image.height:null,ee=f[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&_t("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let le=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Pe=le!==void 0?le.length:0,Ne=0;H.morphAttributes.position!==void 0&&(Ne=1),H.morphAttributes.normal!==void 0&&(Ne=2),H.morphAttributes.color!==void 0&&(Ne=3);let ut,Je,lt,de;if(ee){let ce=ss[ee];ut=ce.vertexShader,Je=ce.fragmentShader}else{ut=S.vertexShader,Je=S.fragmentShader;let ce=o.getVertexShaderStage(S),we=o.getFragmentShaderStage(S);o.update(S,ce,we),lt=ce.id,de=we.id}let ge=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ke=W.isInstancedMesh===!0,Ve=W.isBatchedMesh===!0,rt=!!S.map,je=!!S.matcap,pe=!!ae,xe=!!S.aoMap,Z=!!S.lightMap,Se=!!S.bumpMap&&S.wireframe===!1,be=!!S.normalMap,Ie=!!S.displacementMap,Xe=!!S.emissiveMap,Ee=!!S.metalnessMap,ot=!!S.roughnessMap,O=S.anisotropy>0,Ze=S.clearcoat>0,it=S.dispersion>0,P=S.retroreflectivity>0,y=S.iridescence>0,Y=S.sheen>0,Q=S.transmission>0,he=O&&!!S.anisotropyMap,Ae=Ze&&!!S.clearcoatMap,Re=Ze&&!!S.clearcoatNormalMap,K=Ze&&!!S.clearcoatRoughnessMap,fe=y&&!!S.iridescenceMap,k=y&&!!S.iridescenceThicknessMap,re=Y&&!!S.sheenColorMap,oe=Y&&!!S.sheenRoughnessMap,ye=!!S.specularMap,Le=!!S.specularColorMap,ke=!!S.specularIntensityMap,Qe=Q&&!!S.transmissionMap,X=Q&&!!S.thicknessMap,Ce=!!S.gradientMap,_e=!!S.alphaMap,Ge=S.alphaTest>0,Ue=!!S.alphaHash,C=!!S.extensions,z=qi;S.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(z=n.toneMapping);let j={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:ut,fragmentShader:Je,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ve,batchingColor:Ve&&W._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&W.instanceColor!==null,instancingMorph:Ke&&W.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:je,envMap:pe,envMapMode:pe&&ae.mapping,envMapCubeUVHeight:J,aoMap:xe,lightMap:Z,bumpMap:Se,normalMap:be,displacementMap:Ie,emissiveMap:Xe,normalMapObjectSpace:be&&S.normalMapType===e0,normalMapTangentSpace:be&&S.normalMapType===Sa,packedNormalMap:be&&S.normalMapType===Sa&&NM(S.normalMap.format),metalnessMap:Ee,roughnessMap:ot,anisotropy:O,anisotropyMap:he,clearcoat:Ze,clearcoatMap:Ae,clearcoatNormalMap:Re,clearcoatRoughnessMap:K,dispersion:it,retroreflection:P,iridescence:y,iridescenceMap:fe,iridescenceThicknessMap:k,sheen:Y,sheenColorMap:re,sheenRoughnessMap:oe,specularMap:ye,specularColorMap:Le,specularIntensityMap:ke,transmission:Q,transmissionMap:Qe,thicknessMap:X,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===Zr&&S.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ge,alphaHash:Ue,combine:S.combine,mapUv:rt&&g(S.map.channel),aoMapUv:xe&&g(S.aoMap.channel),lightMapUv:Z&&g(S.lightMap.channel),bumpMapUv:Se&&g(S.bumpMap.channel),normalMapUv:be&&g(S.normalMap.channel),displacementMapUv:Ie&&g(S.displacementMap.channel),emissiveMapUv:Xe&&g(S.emissiveMap.channel),metalnessMapUv:Ee&&g(S.metalnessMap.channel),roughnessMapUv:ot&&g(S.roughnessMap.channel),anisotropyMapUv:he&&g(S.anisotropyMap.channel),clearcoatMapUv:Ae&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Re&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:k&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:re&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:oe&&g(S.sheenRoughnessMap.channel),specularMapUv:ye&&g(S.specularMap.channel),specularColorMapUv:Le&&g(S.specularColorMap.channel),specularIntensityMapUv:ke&&g(S.specularIntensityMap.channel),transmissionMapUv:Qe&&g(S.transmissionMap.channel),thicknessMapUv:X&&g(S.thicknessMap.channel),alphaMapUv:_e&&g(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(be||O),vertexNormals:!!H.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!H.attributes.uv&&(rt||_e),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||H.attributes.normal===void 0&&be===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&Bt.getTransfer(S.map.colorSpace)===Kt,decodeVideoTextureEmissive:Xe&&S.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(S.emissiveMap.colorSpace)===Kt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qn,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:C&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C&&S.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j}function m(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)A.push(D),A.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(p(A,S),M(A,S),A.push(n.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function p(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numSunLights),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numSunLightShadows),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function M(S,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function x(S){let A=f[S.type],D;if(A){let U=ss[A];D=v0.clone(U.uniforms)}else D=S.uniforms;return D}function v(S,A){let D=u.get(A);return D!==void 0?++D.usedTimes:(D=new LM(n,A,S,s),l.push(D),u.set(A,D)),D}function w(S){if(--S.usedTimes===0){let A=l.indexOf(S);l[A]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function b(S){o.remove(S)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:x,acquireProgram:v,releaseProgram:w,releaseShaderCache:b,programs:l,dispose:R}}function FM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function BM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function O0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function k0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function c(h,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let x=o(h,f,g,_,m,p);g.transmission>0?i.push(x):g.transparent===!0?s.push(x):t.push(x)}function l(h,f,g,_,m,p){let M=o(h,f,g,_,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||BM),i.length>1&&i.sort(f||O0),s.length>1&&s.sort(f||O0)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function OM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new k0,n.set(i,[a])):s>=r.length?(a=new k0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new We};break;case"SpotLight":t={position:new I,direction:new I,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function zM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var GM=0;function VM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function HM(n){let e=new kM,t=zM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new Nt,a=new Nt;function o(l){let u=0,d=0,h=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,w=0,b=0,R=0,S=0,A=0,D=0;l.sort(VM);for(let W=0,$=l.length;W<$;W++){let N=l[W],H=N.color,se=N.intensity,L=N.distance,ae=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ns?ae=N.shadow.map.texture:ae=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*se,d+=H.g*se,h+=H.b*se;else if(N.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(N.sh.coefficients[J],se);D++}else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,le=t.get(N);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=le,i.sunShadowMap[g]=ae;let Pe=ee.getViewportCount();for(let Ne=0;Ne<Pe;Ne++)i.sunShadowMatrix[_+Ne]=ee.getMatrix(Ne),i.sunShadowCascade[_+Ne]=ee._cascadeData[Ne];_+=Pe,g++}i.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,le=t.get(N);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=J,m++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(H).multiplyScalar(se),J.distance=L,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[M]=J;let ee=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,ee.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[M]=ee.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.spotShadow[M]=le,i.spotShadowMap[M]=ae,R++}M++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(H).multiplyScalar(se),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=J,x++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let ee=N.shadow,le=t.get(N);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,le.shadowCameraNear=ee.camera.near,le.shadowCameraFar=ee.camera.far,i.pointShadow[p]=le,i.pointShadowMap[p]=ae,i.pointShadowMatrix[p]=N.shadow.matrix,b++}i.point[p]=J,p++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(se),J.groundColor.copy(N.groundColor).multiplyScalar(se),i.hemi[v]=J,v++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==M||U.rectAreaLength!==x||U.hemiLength!==v||U.numSunShadows!==g||U.numDirectionalShadows!==w||U.numPointShadows!==b||U.numSpotShadows!==R||U.numSpotMaps!==S||U.numLightProbes!==D)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=x,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=D,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=M,U.rectAreaLength=x,U.hemiLength=v,U.numSunShadows=g,U.numDirectionalShadows=w,U.numPointShadows=b,U.numSpotShadows=R,U.numSpotMaps=S,U.numLightProbes=D,i.version=GM++)}function c(l,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let M=0,x=l.length;M<x;M++){let v=l[M];if(v.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(v.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function z0(n){let e=new HM(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function WM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new z0(n),e.set(s,[o])):r>=a.length?(o=new z0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`,YM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],$M=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],G0=new Nt,ba=new I,wd=new I;function ZM(n,e,t){let i=new As,s=new Me,r=new Me,a=new fn,o=new ec,c=new tc,l={},u=t.maxTextureSize,d={[ui]:Nn,[Nn]:ui,[qn]:qn},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(b,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Np&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let A=n.getRenderTarget(),D=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Di),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let $=p!==this.type;$&&R.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=b.length;N<H;N++){let se=b[N],L=se.shadow;if(L===void 0){_t("WebGLShadowMap:",se,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let ae=L.getFrameExtents();s.multiply(ae),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,L.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=J,L.map===null||$===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===$r){if(se.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new hi(s.x,s.y,{format:Ns,type:$i,minFilter:xn,magFilter:xn,generateMipmaps:!1}),L.map.texture.name=se.name+".shadowMap",L.map.depthTexture=new Es(s.x,s.y,Fi),L.map.depthTexture.name=se.name+".shadowMapDepth",L.map.depthTexture.format=Qi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Hn,L.map.depthTexture.magFilter=Hn}else se.isPointLight?(L.map=new oh(s.x),L.map.depthTexture=new Yl(s.x,Yi)):(L.map=new hi(s.x,s.y),L.map.depthTexture=new Es(s.x,s.y,Yi)),L.map.depthTexture.name=se.name+".shadowMap",L.map.depthTexture.format=Qi,this.type===er?(L.map.depthTexture.compareFunction=J?ih:nh,L.map.depthTexture.minFilter=xn,L.map.depthTexture.magFilter=xn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Hn,L.map.depthTexture.magFilter=Hn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let ee=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();se.isPointLight!==!0&&L.updateMatrices(se,S);for(let le=0;le<ee;le++){let Pe=L.getCamera(le);if(se.isPointLight){let Ne=L.camera,ut=L.matrix,Je=se.distance||Ne.far;Je!==Ne.far&&(Ne.far=Je,Ne.updateProjectionMatrix()),ba.setFromMatrixPosition(se.matrixWorld),Ne.position.copy(ba),wd.copy(Ne.position),wd.add(YM[le]),Ne.up.copy($M[le]),Ne.lookAt(wd),Ne.updateMatrixWorld(),ut.makeTranslation(-ba.x,-ba.y,-ba.z),G0.multiplyMatrices(Ne.projectionMatrix,Ne.matrixWorldInverse),L._frustum.setFromProjectionMatrix(G0,Ne.coordinateSystem,Ne.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,le),n.clear();else{le===0&&(n.setRenderTarget(L.map),n.clear());let Ne=L.getViewport(le);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),W.viewport(a)}i=L.getFrustum(le),v(R,S,Pe,se,this.type)}L.isPointLightShadow!==!0&&this.type===$r&&M(L,S),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(A,D,U)};function M(b,R){let S=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new hi(s.x,s.y,{format:Ns,type:$i}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,S,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,S,f,_,null)}function x(b,R,S,A){let D=null,U=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)D=U;else if(D=S.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let W=D.uuid,$=R.uuid,N=l[W];N===void 0&&(N={},l[W]=N);let H=N[$];H===void 0&&(H=D.clone(),N[$]=H,R.addEventListener("dispose",w)),D=H}if(D.visible=R.visible,D.wireframe=R.wireframe,A===$r?D.side=R.shadowSide!==null?R.shadowSide:R.side:D.side=R.shadowSide!==null?R.shadowSide:d[R.side],D.alphaMap=R.alphaMap,D.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,D.map=R.map,D.clipShadows=R.clipShadows,D.clippingPlanes=R.clippingPlanes,D.clipIntersection=R.clipIntersection,D.displacementMap=R.displacementMap,D.displacementScale=R.displacementScale,D.displacementBias=R.displacementBias,D.wireframeLinewidth=R.wireframeLinewidth,D.linewidth=R.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let W=n.properties.get(D);W.light=S}return D}function v(b,R,S,A,D){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===$r)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let $=e.update(b),N=b.material;if(Array.isArray(N)){let H=$.groups;for(let se=0,L=H.length;se<L;se++){let ae=H[se],J=N[ae.materialIndex];if(J&&J.visible){let ee=x(b,J,A,D);b.onBeforeShadow(n,b,R,S,$,ee,ae),n.renderBufferDirect(S,null,$,ee,b,ae),b.onAfterShadow(n,b,R,S,$,ee,ae)}}}else if(N.visible){let H=x(b,N,A,D);b.onBeforeShadow(n,b,R,S,$,H,null),n.renderBufferDirect(S,null,$,H,b,null),b.onAfterShadow(n,b,R,S,$,H,null)}}let W=b.children;for(let $=0,N=W.length;$<N;$++)v(W[$],R,S,A,D)}function w(b){b.target.removeEventListener("dispose",w);for(let S in l){let A=l[S],D=b.target.uuid;D in A&&(A[D].dispose(),delete A[D])}}}function JM(n,e){function t(){let X=!1,Ce=new fn,_e=null,Ge=new fn(0,0,0,0);return{setMask:function(Ue){_e!==Ue&&!X&&(n.colorMask(Ue,Ue,Ue,Ue),_e=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,C,z,j,ce){ce===!0&&(Ue*=j,C*=j,z*=j),Ce.set(Ue,C,z,j),Ge.equals(Ce)===!1&&(n.clearColor(Ue,C,z,j),Ge.copy(Ce))},reset:function(){X=!1,_e=null,Ge.set(-1,0,0,0)}}}function i(){let X=!1,Ce=!1,_e=null,Ge=null,Ue=null;return{setReversed:function(C){if(Ce!==C){let z=e.get("EXT_clip_control");C?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),Ce=C;let j=Ue;Ue=null,this.setClear(j)}},getReversed:function(){return Ce},setTest:function(C){C?ge(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(C){_e!==C&&!X&&(n.depthMask(C),_e=C)},setFunc:function(C){if(Ce&&(C=d0[C]),Ge!==C){switch(C){case Nl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case kl:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ge=C}},setLocked:function(C){X=C},setClear:function(C){Ue!==C&&(Ue=C,Ce&&(C=1-C),n.clearDepth(C))},reset:function(){X=!1,_e=null,Ge=null,Ue=null,Ce=!1}}}function s(){let X=!1,Ce=null,_e=null,Ge=null,Ue=null,C=null,z=null,j=null,ce=null;return{setTest:function(we){X||(we?ge(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(we){Ce!==we&&!X&&(n.stencilMask(we),Ce=we)},setFunc:function(we,He,dt){(_e!==we||Ge!==He||Ue!==dt)&&(n.stencilFunc(we,He,dt),_e=we,Ge=He,Ue=dt)},setOp:function(we,He,dt){(C!==we||z!==He||j!==dt)&&(n.stencilOp(we,He,dt),C=we,z=He,j=dt)},setLocked:function(we){X=we},setClear:function(we){ce!==we&&(n.clearStencil(we),ce=we)},reset:function(){X=!1,Ce=null,_e=null,Ge=null,Ue=null,C=null,z=null,j=null,ce=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,x=null,v=null,w=null,b=null,R=null,S=new We(0,0,0),A=0,D=!1,U=null,W=null,$=null,N=null,H=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,ae=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(J)[1]),L=ae>=1):J.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),L=ae>=2);let ee=null,le={},Pe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),ut=new fn().fromArray(Pe),Je=new fn().fromArray(Ne);function lt(X,Ce,_e,Ge){let Ue=new Uint8Array(4),C=n.createTexture();n.bindTexture(X,C),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let z=0;z<_e;z++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Ce,0,n.RGBA,1,1,Ge,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Ce+z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return C}let de={};de[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Lr),Se(!1),be(Hu),ge(n.CULL_FACE),xe(Di);function ge(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function Te(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function Ke(X,Ce){return h[X]!==Ce?(n.bindFramebuffer(X,Ce),h[X]=Ce,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ce),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ve(X,Ce){let _e=g,Ge=!1;if(X){_e=f.get(Ce),_e===void 0&&(_e=[],f.set(Ce,_e));let Ue=X.textures;if(_e.length!==Ue.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let C=0,z=Ue.length;C<z;C++)_e[C]=n.COLOR_ATTACHMENT0+C;_e.length=Ue.length,Ge=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Ge=!0);Ge&&n.drawBuffers(_e)}function rt(X){return _!==X?(n.useProgram(X),_=X,!0):!1}let je={[Ni]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[Fp]:n.FUNC_REVERSE_SUBTRACT};je[Bp]=n.MIN,je[Op]=n.MAX;let pe={[ca]:n.ZERO,[Jr]:n.ONE,[kp]:n.SRC_COLOR,[Kr]:n.SRC_ALPHA,[Xp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[Gp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[ha]:n.ONE_MINUS_SRC_ALPHA,[Wp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[qp]:n.CONSTANT_COLOR,[Yp]:n.ONE_MINUS_CONSTANT_COLOR,[$p]:n.CONSTANT_ALPHA,[Zp]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(X,Ce,_e,Ge,Ue,C,z,j,ce,we){if(X===Di){m===!0&&(Te(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),X!==la){if(X!==p||we!==D){if((M!==Ni||w!==Ni)&&(n.blendEquation(n.FUNC_ADD),M=Ni,w=Ni),we)switch(X){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wu:n.blendFunc(n.ONE,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",X);break}else switch(X){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xu:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",X);break}x=null,v=null,b=null,R=null,S.set(0,0,0),A=0,p=X,D=we}return}Ue=Ue||Ce,C=C||_e,z=z||Ge,(Ce!==M||Ue!==w)&&(n.blendEquationSeparate(je[Ce],je[Ue]),M=Ce,w=Ue),(_e!==x||Ge!==v||C!==b||z!==R)&&(n.blendFuncSeparate(pe[_e],pe[Ge],pe[C],pe[z]),x=_e,v=Ge,b=C,R=z),(j.equals(S)===!1||ce!==A)&&(n.blendColor(j.r,j.g,j.b,ce),S.copy(j),A=ce),p=X,D=!1}function Z(X,Ce){X.side===qn?Te(n.CULL_FACE):ge(n.CULL_FACE);let _e=X.side===Nn;Ce&&(_e=!_e),Se(_e),X.blending===Zr&&X.transparent===!1?xe(Di):xe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ge=X.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Xe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(X){U!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),U=X)}function be(X){X!==Lp?(ge(n.CULL_FACE),X!==W&&(X===Hu?n.cullFace(n.BACK):X===Dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),W=X}function Ie(X){X!==$&&(L&&n.lineWidth(X),$=X)}function Xe(X,Ce,_e){X?(ge(n.POLYGON_OFFSET_FILL),(N!==Ce||H!==_e)&&(N=Ce,H=_e,a.getReversed()&&(Ce=-Ce),n.polygonOffset(Ce,_e))):Te(n.POLYGON_OFFSET_FILL)}function Ee(X){X?ge(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function ot(X){X===void 0&&(X=n.TEXTURE0+se-1),ee!==X&&(n.activeTexture(X),ee=X)}function O(X,Ce,_e){_e===void 0&&(ee===null?_e=n.TEXTURE0+se-1:_e=ee);let Ge=le[_e];Ge===void 0&&(Ge={type:void 0,texture:void 0},le[_e]=Ge),(Ge.type!==X||Ge.texture!==Ce)&&(ee!==_e&&(n.activeTexture(_e),ee=_e),n.bindTexture(X,Ce||de[X]),Ge.type=X,Ge.texture=Ce)}function Ze(){let X=le[ee];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(X){xt("WebGLState:",X)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(X){xt("WebGLState:",X)}}function y(){try{n.texSubImage2D(...arguments)}catch(X){xt("WebGLState:",X)}}function Y(){try{n.texSubImage3D(...arguments)}catch(X){xt("WebGLState:",X)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(X){xt("WebGLState:",X)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(X){xt("WebGLState:",X)}}function Ae(){try{n.texStorage2D(...arguments)}catch(X){xt("WebGLState:",X)}}function Re(){try{n.texStorage3D(...arguments)}catch(X){xt("WebGLState:",X)}}function K(){try{n.texImage2D(...arguments)}catch(X){xt("WebGLState:",X)}}function fe(){try{n.texImage3D(...arguments)}catch(X){xt("WebGLState:",X)}}function k(X){return d[X]!==void 0?d[X]:n.getParameter(X)}function re(X,Ce){d[X]!==Ce&&(n.pixelStorei(X,Ce),d[X]=Ce)}function oe(X){ut.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),ut.copy(X))}function ye(X){Je.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),Je.copy(X))}function Le(X,Ce){let _e=l.get(Ce);_e===void 0&&(_e=new WeakMap,l.set(Ce,_e));let Ge=_e.get(X);Ge===void 0&&(Ge=n.getUniformBlockIndex(Ce,X.name),_e.set(X,Ge))}function ke(X,Ce){let Ge=l.get(Ce).get(X);c.get(Ce)!==Ge&&(n.uniformBlockBinding(Ce,Ge,X.__bindingPointIndex),c.set(Ce,Ge))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,le={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,x=null,v=null,w=null,b=null,R=null,S=new We(0,0,0),A=0,D=!1,U=null,W=null,$=null,N=null,H=null,ut.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Te,bindFramebuffer:Ke,drawBuffers:Ve,useProgram:rt,setBlending:xe,setMaterial:Z,setFlipSided:Se,setCullFace:be,setLineWidth:Ie,setPolygonOffset:Xe,setScissorTest:Ee,activeTexture:ot,bindTexture:O,unbindTexture:Ze,compressedTexImage2D:it,compressedTexImage3D:P,texImage2D:K,texImage3D:fe,pixelStorei:re,getParameter:k,updateUBOMapping:Le,uniformBlockBinding:ke,texStorage2D:Ae,texStorage3D:Re,texSubImage2D:y,texSubImage3D:Y,compressedTexSubImage2D:Q,compressedTexSubImage3D:he,scissor:oe,viewport:ye,reset:Qe}}function KM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,d=new Set,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,y){return g?new OffscreenCanvas(P,y):Nr("canvas")}function m(P,y,Y){let Q=1,he=it(P);if((he.width>Y||he.height>Y)&&(Q=Y/Math.max(he.width,he.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ae=Math.floor(Q*he.width),Re=Math.floor(Q*he.height);h===void 0&&(h=_(Ae,Re));let K=y?_(Ae,Re):h;return K.width=Ae,K.height=Re,K.getContext("2d").drawImage(P,0,0,Ae,Re),_t("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ae+"x"+Re+")."),K}else return"data"in P&&_t("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function p(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,y,Y,Q,he,Ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;Q&&(Re=e.get("EXT_texture_norm16"),Re||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===n.RED&&(Y===n.FLOAT&&(K=n.R32F),Y===n.HALF_FLOAT&&(K=n.R16F),Y===n.UNSIGNED_BYTE&&(K=n.R8),Y===n.UNSIGNED_SHORT&&Re&&(K=Re.R16_EXT),Y===n.SHORT&&Re&&(K=Re.R16_SNORM_EXT)),y===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.R8UI),Y===n.UNSIGNED_SHORT&&(K=n.R16UI),Y===n.UNSIGNED_INT&&(K=n.R32UI),Y===n.BYTE&&(K=n.R8I),Y===n.SHORT&&(K=n.R16I),Y===n.INT&&(K=n.R32I)),y===n.RG&&(Y===n.FLOAT&&(K=n.RG32F),Y===n.HALF_FLOAT&&(K=n.RG16F),Y===n.UNSIGNED_BYTE&&(K=n.RG8),Y===n.UNSIGNED_SHORT&&Re&&(K=Re.RG16_EXT),Y===n.SHORT&&Re&&(K=Re.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RG8UI),Y===n.UNSIGNED_SHORT&&(K=n.RG16UI),Y===n.UNSIGNED_INT&&(K=n.RG32UI),Y===n.BYTE&&(K=n.RG8I),Y===n.SHORT&&(K=n.RG16I),Y===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(K=n.RGB16UI),Y===n.UNSIGNED_INT&&(K=n.RGB32UI),Y===n.BYTE&&(K=n.RGB8I),Y===n.SHORT&&(K=n.RGB16I),Y===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),Y===n.UNSIGNED_INT&&(K=n.RGBA32UI),Y===n.BYTE&&(K=n.RGBA8I),Y===n.SHORT&&(K=n.RGBA16I),Y===n.INT&&(K=n.RGBA32I)),y===n.RGB&&(Y===n.UNSIGNED_SHORT&&Re&&(K=Re.RGB16_EXT),Y===n.SHORT&&Re&&(K=Re.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),y===n.RGBA){let fe=Ae?Bo:Bt.getTransfer(he);Y===n.FLOAT&&(K=n.RGBA32F),Y===n.HALF_FLOAT&&(K=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(K=fe===Kt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Re&&(K=Re.RGBA16_EXT),Y===n.SHORT&&Re&&(K=Re.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function w(P,y){let Y;return P?y===null||y===Yi||y===Qr?Y=n.DEPTH24_STENCIL8:y===Fi?Y=n.DEPTH32F_STENCIL8:y===jr&&(Y=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===Qr?Y=n.DEPTH_COMPONENT24:y===Fi?Y=n.DEPTH_COMPONENT32F:y===jr&&(Y=n.DEPTH_COMPONENT16),Y}function b(P,y){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Hn&&P.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function R(P){let y=P.target;y.removeEventListener("dispose",R),A(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function S(P){let y=P.target;y.removeEventListener("dispose",S),U(y)}function A(P){let y=i.get(P);if(y.__webglInit===void 0)return;let Y=P.source,Q=f.get(Y);if(Q){let he=Q[y.__cacheKey];he.usedTimes--,he.usedTimes===0&&D(P),Object.keys(Q).length===0&&f.delete(Y)}i.remove(P)}function D(P){let y=i.get(P);n.deleteTexture(y.__webglTexture);let Y=P.source,Q=f.get(Y);delete Q[y.__cacheKey],a.memory.textures--}function U(P){let y=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let he=0;he<y.__webglFramebuffer[Q].length;he++)n.deleteFramebuffer(y.__webglFramebuffer[Q][he]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Y=P.textures;for(let Q=0,he=Y.length;Q<he;Q++){let Ae=i.get(Y[Q]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(Y[Q])}i.remove(P)}let W=0;function $(){W=0}function N(){return W}function H(P){W=P}function se(){let P=W;return P>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function L(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function ae(P,y){let Y=i.get(P);if(P.isVideoTexture&&O(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let Q=P.image;if(Q===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Y,P,y);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+y)}function J(P,y){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Te(Y,P,y);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+y)}function ee(P,y){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Te(Y,P,y);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+y)}function le(P,y){let Y=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&Y.__version!==P.version){Ke(Y,P,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+y)}let Pe={[Wi]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},Ne={[Hn]:n.NEAREST,[jp]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[vc]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},ut={[n0]:n.NEVER,[a0]:n.ALWAYS,[i0]:n.LESS,[nh]:n.LEQUAL,[s0]:n.EQUAL,[ih]:n.GEQUAL,[r0]:n.GREATER,[o0]:n.NOTEQUAL};function Je(P,y){if(y.type===Fi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xn||y.magFilter===vc||y.magFilter===fa||y.magFilter===Ui||y.minFilter===xn||y.minFilter===vc||y.minFilter===fa||y.minFilter===Ui)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Pe[y.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Pe[y.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Pe[y.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ne[y.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ne[y.minFilter]),y.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ut[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Hn||y.minFilter!==fa&&y.minFilter!==Ui||y.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function lt(P,y){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",R));let Q=y.source,he=f.get(Q);he===void 0&&(he={},f.set(Q,he));let Ae=L(y);if(Ae!==P.__cacheKey){he[Ae]===void 0&&(he[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),he[Ae].usedTimes++;let Re=he[P.__cacheKey];Re!==void 0&&(he[P.__cacheKey].usedTimes--,Re.usedTimes===0&&D(y)),P.__cacheKey=Ae,P.__webglTexture=he[Ae].texture}return Y}function de(P,y,Y){return Math.floor(Math.floor(P/Y)/y)}function ge(P,y,Y,Q){let Ae=P.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,Y,Q,y.data);else{Ae.sort((re,oe)=>re.start-oe.start);let Re=0;for(let re=1;re<Ae.length;re++){let oe=Ae[Re],ye=Ae[re],Le=oe.start+oe.count,ke=de(ye.start,y.width,4),Qe=de(oe.start,y.width,4);ye.start<=Le+1&&ke===Qe&&de(ye.start+ye.count-1,y.width,4)===ke?oe.count=Math.max(oe.count,ye.start+ye.count-oe.start):(++Re,Ae[Re]=ye)}Ae.length=Re+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),k=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let re=0,oe=Ae.length;re<oe;re++){let ye=Ae[re],Le=Math.floor(ye.start/4),ke=Math.ceil(ye.count/4),Qe=Le%y.width,X=Math.floor(Le/y.width),Ce=ke,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,Qe,X,Ce,_e,Y,Q,y.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,k)}}function Te(P,y,Y){let Q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=n.TEXTURE_3D);let he=lt(P,y),Ae=y.source;t.bindTexture(Q,P.__webglTexture,n.TEXTURE0+Y);let Re=i.get(Ae);if(Ae.version!==Re.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let _e=Bt.getPrimaries(Bt.workingColorSpace),Ge=y.colorSpace===gs?null:Bt.getPrimaries(y.colorSpace),Ue=y.colorSpace===gs||_e===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let fe=m(y.image,!1,s.maxTextureSize);fe=Ze(y,fe);let k=r.convert(y.format,y.colorSpace),re=r.convert(y.type),oe=v(y.internalFormat,k,re,y.normalized,y.colorSpace,y.isVideoTexture);Je(Q,y);let ye,Le=y.mipmaps,ke=y.isVideoTexture!==!0,Qe=Re.__version===void 0||he===!0,X=Ae.dataReady,Ce=b(y,fe);if(y.isDepthTexture)oe=w(y.format===Ds,y.type),Qe&&(ke?t.texStorage2D(n.TEXTURE_2D,1,oe,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,oe,fe.width,fe.height,0,k,re,null));else if(y.isDataTexture)if(Le.length>0){ke&&Qe&&t.texStorage2D(n.TEXTURE_2D,Ce,oe,Le[0].width,Le[0].height);for(let _e=0,Ge=Le.length;_e<Ge;_e++)ye=Le[_e],ke?X&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ye.width,ye.height,k,re,ye.data):t.texImage2D(n.TEXTURE_2D,_e,oe,ye.width,ye.height,0,k,re,ye.data);y.generateMipmaps=!1}else ke?(Qe&&t.texStorage2D(n.TEXTURE_2D,Ce,oe,fe.width,fe.height),X&&ge(y,fe,k,re)):t.texImage2D(n.TEXTURE_2D,0,oe,fe.width,fe.height,0,k,re,fe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,oe,Le[0].width,Le[0].height,fe.depth);for(let _e=0,Ge=Le.length;_e<Ge;_e++)if(ye=Le[_e],y.format!==fi)if(k!==null)if(ke){if(X)if(y.layerUpdates.size>0){let Ue=fd(ye.width,ye.height,y.format,y.type);for(let C of y.layerUpdates){let z=ye.data.subarray(C*Ue/ye.data.BYTES_PER_ELEMENT,(C+1)*Ue/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,C,ye.width,ye.height,1,k,z)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ye.width,ye.height,fe.depth,k,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,oe,ye.width,ye.height,fe.depth,0,ye.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ye.width,ye.height,fe.depth,k,re,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,oe,ye.width,ye.height,fe.depth,0,k,re,ye.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ke&&Qe&&t.texStorage2D(n.TEXTURE_2D,Ce,oe,Le[0].width,Le[0].height);for(let _e=0,Ge=Le.length;_e<Ge;_e++)ye=Le[_e],y.format!==fi?k!==null?ke?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,ye.width,ye.height,k,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,oe,ye.width,ye.height,0,ye.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?X&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ye.width,ye.height,k,re,ye.data):t.texImage2D(n.TEXTURE_2D,_e,oe,ye.width,ye.height,0,k,re,ye.data)}else if(y.isDataArrayTexture)if(ke){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,oe,fe.width,fe.height,fe.depth),X)if(y.layerUpdates.size>0){let _e=fd(fe.width,fe.height,y.format,y.type);for(let Ge of y.layerUpdates){let Ue=fe.data.subarray(Ge*_e/fe.data.BYTES_PER_ELEMENT,(Ge+1)*_e/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,fe.width,fe.height,1,k,re,Ue)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,k,re,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,fe.width,fe.height,fe.depth,0,k,re,fe.data);else if(y.isData3DTexture)ke?(Qe&&t.texStorage3D(n.TEXTURE_3D,Ce,oe,fe.width,fe.height,fe.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,k,re,fe.data)):t.texImage3D(n.TEXTURE_3D,0,oe,fe.width,fe.height,fe.depth,0,k,re,fe.data);else if(y.isFramebufferTexture){if(Qe)if(ke)t.texStorage2D(n.TEXTURE_2D,Ce,oe,fe.width,fe.height);else{let _e=fe.width,Ge=fe.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,oe,_e,Ge,0,k,re,null),_e>>=1,Ge>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let _e=n.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),fe.parentNode!==_e){_e.appendChild(fe),d.add(y),_e.onpaint=Ge=>{let Ue=Ge.changedElements;for(let C of d)Ue.includes(C.image)&&(C.needsUpdate=!0)},_e.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{let Ue=n.RGBA,C=n.RGBA,z=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,C,z,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Le.length>0){if(ke&&Qe){let _e=it(Le[0]);t.texStorage2D(n.TEXTURE_2D,Ce,oe,_e.width,_e.height)}for(let _e=0,Ge=Le.length;_e<Ge;_e++)ye=Le[_e],ke?X&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,k,re,ye):t.texImage2D(n.TEXTURE_2D,_e,oe,k,re,ye);y.generateMipmaps=!1}else if(ke){if(Qe){let _e=it(fe);t.texStorage2D(n.TEXTURE_2D,Ce,oe,_e.width,_e.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,k,re,fe)}else t.texImage2D(n.TEXTURE_2D,0,oe,k,re,fe);p(y)&&M(Q),Re.__version=Ae.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ke(P,y,Y){if(y.image.length!==6)return;let Q=lt(P,y),he=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let Ae=i.get(he);if(he.version!==Ae.__version||Q===!0){t.activeTexture(n.TEXTURE0+Y);let Re=Bt.getPrimaries(Bt.workingColorSpace),K=y.colorSpace===gs?null:Bt.getPrimaries(y.colorSpace),fe=y.colorSpace===gs||Re===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let k=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,oe=[];for(let C=0;C<6;C++)!k&&!re?oe[C]=m(y.image[C],!0,s.maxCubemapSize):oe[C]=re?y.image[C].image:y.image[C],oe[C]=Ze(y,oe[C]);let ye=oe[0],Le=r.convert(y.format,y.colorSpace),ke=r.convert(y.type),Qe=v(y.internalFormat,Le,ke,y.normalized,y.colorSpace),X=y.isVideoTexture!==!0,Ce=Ae.__version===void 0||Q===!0,_e=he.dataReady,Ge=b(y,ye);Je(n.TEXTURE_CUBE_MAP,y);let Ue;if(k){X&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,Qe,ye.width,ye.height);for(let C=0;C<6;C++){Ue=oe[C].mipmaps;for(let z=0;z<Ue.length;z++){let j=Ue[z];y.format!==fi?Le!==null?X?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z,0,0,j.width,j.height,Le,j.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z,Qe,j.width,j.height,0,j.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z,0,0,j.width,j.height,Le,ke,j.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z,Qe,j.width,j.height,0,Le,ke,j.data)}}}else{if(Ue=y.mipmaps,X&&Ce){Ue.length>0&&Ge++;let C=it(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,Qe,C.width,C.height)}for(let C=0;C<6;C++)if(re){X?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,oe[C].width,oe[C].height,Le,ke,oe[C].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,Qe,oe[C].width,oe[C].height,0,Le,ke,oe[C].data);for(let z=0;z<Ue.length;z++){let ce=Ue[z].image[C].image;X?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z+1,0,0,ce.width,ce.height,Le,ke,ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z+1,Qe,ce.width,ce.height,0,Le,ke,ce.data)}}else{X?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,Le,ke,oe[C]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,Qe,Le,ke,oe[C]);for(let z=0;z<Ue.length;z++){let j=Ue[z];X?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z+1,0,0,Le,ke,j.image[C]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+C,z+1,Qe,Le,ke,j.image[C])}}}p(y)&&M(n.TEXTURE_CUBE_MAP),Ae.__version=he.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ve(P,y,Y,Q,he,Ae){let Re=r.convert(Y.format,Y.colorSpace),K=r.convert(Y.type),fe=v(Y.internalFormat,Re,K,Y.normalized,Y.colorSpace),k=i.get(y),re=i.get(Y);if(re.__renderTarget=y,!k.__hasExternalTextures){let oe=Math.max(1,y.width>>Ae),ye=Math.max(1,y.height>>Ae);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Ae,fe,oe,ye,y.depth,0,Re,K,null):t.texImage2D(he,Ae,fe,oe,ye,0,Re,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ot(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,he,re.__webglTexture,0,Ee(y)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,he,re.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,y,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),y.depthBuffer){let Q=y.depthTexture,he=Q&&Q.isDepthTexture?Q.type:null,Ae=w(y.stencilBuffer,he),Re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(y),Ae,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(y),Ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{let Q=y.textures;for(let he=0;he<Q.length;he++){let Ae=Q[he],Re=r.convert(Ae.format,Ae.colorSpace),K=r.convert(Ae.type),fe=v(Ae.internalFormat,Re,K,Ae.normalized,Ae.colorSpace);ot(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(y),fe,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(y),fe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,fe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(P,y,Y){let Q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(y.depthTexture);if(he.__renderTarget=y,(!he.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q){if(he.__webglInit===void 0&&(he.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Je(n.TEXTURE_CUBE_MAP,y.depthTexture);let k=r.convert(y.depthTexture.format),re=r.convert(y.depthTexture.type),oe;y.depthTexture.format===Qi?oe=n.DEPTH_COMPONENT24:y.depthTexture.format===Ds&&(oe=n.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,y.width,y.height,0,k,re,null)}}else ae(y.depthTexture,0);let Ae=he.__webglTexture,Re=Ee(y),K=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,fe=y.depthTexture.format===Ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qi)ot(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,K,Ae,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,fe,K,Ae,0);else if(y.depthTexture.format===Ds)ot(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,K,Ae,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,fe,K,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(P){let y=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let he=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",he)};Q.addEventListener("dispose",he),y.__depthDisposeCallback=he}y.__boundDepthTexture=Q}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let Q=0;Q<6;Q++)je(y.__webglFramebuffer[Q],P,Q);else{let Q=P.texture.mipmaps;Q&&Q.length>0?je(y.__webglFramebuffer[0],P,0):je(y.__webglFramebuffer,P,0)}else if(Y){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=n.createRenderbuffer(),rt(y.__webglDepthbuffer[Q],P,!1);else{let he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}}else{let Q=P.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),rt(y.__webglDepthbuffer,P,!1);else{let he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(P,y,Y){let Q=i.get(P);y!==void 0&&Ve(Q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&pe(P)}function Z(P){let y=P.texture,Y=i.get(P),Q=i.get(y);P.addEventListener("dispose",S);let he=P.textures,Ae=P.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=y.version,a.memory.textures++),Ae){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let fe=0;fe<y.mipmaps.length;fe++)Y.__webglFramebuffer[K][fe]=n.createFramebuffer()}else Y.__webglFramebuffer[K]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)Y.__webglFramebuffer[K]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Re)for(let K=0,fe=he.length;K<fe;K++){let k=i.get(he[K]);k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ot(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let K=0;K<he.length;K++){let fe=he[K];Y.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[K]);let k=r.convert(fe.format,fe.colorSpace),re=r.convert(fe.type),oe=v(fe.internalFormat,k,re,fe.normalized,fe.colorSpace,P.isXRRenderTarget===!0),ye=Ee(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,oe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,Y.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Je(n.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)Ve(Y.__webglFramebuffer[K][fe],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe);else Ve(Y.__webglFramebuffer[K],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(y)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let K=0,fe=he.length;K<fe;K++){let k=he[K],re=i.get(k),oe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,re.__webglTexture),Je(oe,k),Ve(Y.__webglFramebuffer,P,k,n.COLOR_ATTACHMENT0+K,oe,0),p(k)&&M(oe)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,Q.__webglTexture),Je(K,y),y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)Ve(Y.__webglFramebuffer[fe],P,y,n.COLOR_ATTACHMENT0,K,fe);else Ve(Y.__webglFramebuffer,P,y,n.COLOR_ATTACHMENT0,K,0);p(y)&&M(K),t.unbindTexture()}P.depthBuffer&&pe(P)}function Se(P){let y=P.textures;for(let Y=0,Q=y.length;Y<Q;Y++){let he=y[Y];if(p(he)){let Ae=x(P),Re=i.get(he).__webglTexture;t.bindTexture(Ae,Re),M(Ae),t.unbindTexture()}}}let be=[],Ie=[];function Xe(P){if(P.samples>0){if(ot(P)===!1){let y=P.textures,Y=P.width,Q=P.height,he=n.COLOR_BUFFER_BIT,Ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),K=y.length>1;if(K)for(let k=0;k<y.length;k++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let fe=P.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let k=0;k<y.length;k++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[k]);let re=i.get(y[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,Y,Q,0,0,Y,Q,he,n.NEAREST),c===!0&&(be.length=0,Ie.length=0,be.push(n.COLOR_ATTACHMENT0+k),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(be.push(Ae),Ie.push(Ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let k=0;k<y.length;k++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,Re.__webglColorRenderbuffer[k]);let re=i.get(y[k]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ee(P){return Math.min(s.maxSamples,P.samples)}function ot(P){let y=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function O(P){let y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function Ze(P,y){let Y=P.colorSpace,Q=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Fo&&Y!==gs&&(Bt.getTransfer(Y)===Kt?(Q!==fi||he!==di)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Y)),y}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=$,this.getTextureUnits=N,this.setTextureUnits=H,this.setTexture2D=ae,this.setTexture2DArray=J,this.setTexture3D=ee,this.setTextureCube=le,this.rebindTextures=xe,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function jM(n,e){function t(i,s=gs){let r,a=Bt.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===Sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ed)return n.BYTE;if(i===td)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===yc)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===$i)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===rd)return n.RGB;if(i===fi)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===_a)if(a===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Ec||i===Rc||i===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cc||i===Ic||i===Lc||i===Dc||i===Nc||i===va||i===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cc||i===Ic)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===va)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Bc||i===Oc||i===kc||i===zc||i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===Kc||i===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===eh||i===ya||i===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xn({vertexShader:QM,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends es{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ld,p={},M=t.getContextAttributes(),x=null,v=null,w=[],b=[],R=new Me,S=null,A=null,D=new Vn;D.viewport=new fn;let U=new Vn;U.viewport=new fn;let W=[D,U],$=new fc,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let ge=w[de];return ge===void 0&&(ge=new Or,w[de]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(de){let ge=w[de];return ge===void 0&&(ge=new Or,w[de]=ge),ge.getGripSpace()},this.getHand=function(de){let ge=w[de];return ge===void 0&&(ge=new Or,w[de]=ge),ge.getHandSpace()};function se(de){let ge=b.indexOf(de.inputSource);if(ge===-1)return;let Te=w[ge];Te!==void 0&&(Te.update(de.inputSource,de.frame,l||a),Te.dispatchEvent({type:de.type,data:de.inputSource}))}function L(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",ae);for(let de=0;de<w.length;de++){let ge=b[de];ge!==null&&(b[de]=null,w[de].disconnect(ge))}N=null,H=null,m.reset();for(let de in p)delete p[de];if(e.setRenderTarget(x),f=null,h=null,d=null,s=null,v=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),A!==null){let de=A.camera;de.fov=A.fov,de.zoom=A.zoom,de.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(de){l=de},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",L),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ke=null,Ve=null;M.depth&&(Ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=M.stencil?Ds:Qi,Ke=M.stencil?Qr:Yi);let rt={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(rt),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new hi(h.textureWidth,h.textureHeight,{format:fi,type:di,depthTexture:new Es(h.textureWidth,h.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hi(f.framebufferWidth,f.framebufferHeight,{format:fi,type:di,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(de){for(let ge=0;ge<de.removed.length;ge++){let Te=de.removed[ge],Ke=b.indexOf(Te);Ke>=0&&(b[Ke]=null,w[Ke].disconnect(Te))}for(let ge=0;ge<de.added.length;ge++){let Te=de.added[ge],Ke=b.indexOf(Te);if(Ke===-1){for(let rt=0;rt<w.length;rt++)if(rt>=b.length){b.push(Te),Ke=rt;break}else if(b[rt]===null){b[rt]=Te,Ke=rt;break}if(Ke===-1)break}let Ve=w[Ke];Ve&&Ve.connect(Te)}}let J=new I,ee=new I;function le(de,ge,Te){J.setFromMatrixPosition(ge.matrixWorld),ee.setFromMatrixPosition(Te.matrixWorld);let Ke=J.distanceTo(ee),Ve=ge.projectionMatrix.elements,rt=Te.projectionMatrix.elements,je=Ve[14]/(Ve[10]-1),pe=Ve[14]/(Ve[10]+1),xe=(Ve[9]+1)/Ve[5],Z=(Ve[9]-1)/Ve[5],Se=(Ve[8]-1)/Ve[0],be=(rt[8]+1)/rt[0],Ie=je*Se,Xe=je*be,Ee=Ke/(-Se+be),ot=Ee*-Se;if(ge.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(ot),de.translateZ(Ee),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),Ve[10]===-1)de.projectionMatrix.copy(ge.projectionMatrix),de.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let O=je+Ee,Ze=pe+Ee,it=Ie-ot,P=Xe+(Ke-ot),y=xe*pe/Ze*O,Y=Z*pe/Ze*O;de.projectionMatrix.makePerspective(it,P,y,Y,O,Ze),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Pe(de,ge){ge===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(ge.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let ge=de.near,Te=de.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),$.near=U.near=D.near=ge,$.far=U.far=D.far=Te,(N!==$.near||H!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),N=$.near,H=$.far),$.layers.mask=de.layers.mask|6,D.layers.mask=$.layers.mask&-5,U.layers.mask=$.layers.mask&-3;let Ke=de.parent,Ve=$.cameras;Pe($,Ke);for(let rt=0;rt<Ve.length;rt++)Pe(Ve[rt],Ke);Ve.length===2?le($,D,U):$.projectionMatrix.copy(D.projectionMatrix),A===null&&de.isPerspectiveCamera&&(A={camera:de,fov:de.fov,zoom:de.zoom}),Ne(de,$,Ke)};function Ne(de,ge,Te){Te===null?de.matrix.copy(ge.matrixWorld):(de.matrix.copy(Te.matrixWorld),de.matrix.invert(),de.matrix.multiply(ge.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(ge.projectionMatrix),de.projectionMatrixInverse.copy(ge.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Ys*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(de){c=de,h!==null&&(h.fixedFoveation=de),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=de)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(de){return p[de]};let ut=null;function Je(de,ge){if(u=ge.getViewerPose(l||a),g=ge,u!==null){let Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ke=!1;Te.length!==$.cameras.length&&($.cameras.length=0,Ke=!0);for(let pe=0;pe<Te.length;pe++){let xe=Te[pe],Z=null;if(f!==null)Z=f.getViewport(xe);else{let be=d.getViewSubImage(h,xe);Z=be.viewport,pe===0&&(e.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(v))}let Se=W[pe];Se===void 0&&(Se=new Vn,Se.layers.enable(pe),Se.viewport=new fn,W[pe]=Se),Se.matrix.fromArray(xe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(xe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Z.x,Z.y,Z.width,Z.height),pe===0&&($.matrix.copy(Se.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ke===!0&&$.cameras.push(Se)}let Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let pe=d.getDepthInformation(Te[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,s.renderState)}if(Ve&&Ve.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let pe=0;pe<Te.length;pe++){let xe=Te[pe].camera;if(xe){let Z=p[xe];Z||(Z=new Xo,p[xe]=Z);let Se=d.getCameraImage(xe);Z.sourceTexture=Se}}}}for(let Te=0;Te<w.length;Te++){let Ke=b[Te],Ve=w[Te];Ke!==null&&Ve!==void 0&&Ve.update(Ke,ge,l||a)}ut&&ut(de,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}let lt=new V0;lt.setAnimationLoop(Je),this.setAnimationLoop=function(de){ut=de},this.dispose=function(){}}},t2=new Nt,$0=new Rt;$0.set(-1,0,0,0,1,0,0,0,1);function n2(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,hd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(v)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function i2(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let b=w.program;i.uniformBlockBinding(v,b)}function l(v,w){let b=s[v.id];b===void 0&&(m(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",M));let R=w.program;i.updateUBOMapping(v,R);let S=e.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function u(v){let w=d();v.__bindingPointIndex=w;let b=n.createBuffer(),R=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let w=s[v.id],b=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,A=b.length;S<A;S++){let D=b[S];if(Array.isArray(D))for(let U=0,W=D.length;U<W;U++)f(D[U],S,U,R);else f(D,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,w,b,R){if(_(v,w,b,R)===!0){let S=v.__offset,A=v.value;if(Array.isArray(A)){let D=0;for(let U=0;U<A.length;U++){let W=A[U],$=p(W);g(W,v.__data,D),typeof W!="number"&&typeof W!="boolean"&&!W.isMatrix3&&!ArrayBuffer.isView(W)&&(D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function g(v,w,b){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,b)}function _(v,w,b,R){let S=v.value,A=w+"_"+b;if(R[A]===void 0)return typeof S=="number"||typeof S=="boolean"?R[A]=S:ArrayBuffer.isView(S)?R[A]=S.slice():R[A]=S.clone(),!0;{let D=R[A];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return R[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function m(v){let w=v.uniforms,b=0,R=16;for(let A=0,D=w.length;A<D;A++){let U=Array.isArray(w[A])?w[A]:[w[A]];for(let W=0,$=U.length;W<$;W++){let N=U[W],H=Array.isArray(N.value)?N.value:[N.value];for(let se=0,L=H.length;se<L;se++){let ae=H[se],J=p(ae),ee=b%R,le=ee%J.boundary,Pe=ee+le;b+=le,Pe!==0&&R-Pe<J.storage&&(b+=R-Pe),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=J.storage}}}let S=b%R;return S>0&&(b+=R-S),v.__size=b,v.__cache={},this}function p(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:x}}var s2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function r2(){return is===null&&(is=new Zs(s2,16,16,Ns,$i),is.name="DFG_LUT",is.minFilter=xn,is.magFilter=xn,is.wrapS=si,is.wrapT=si,is.generateMipmaps=!1,is.needsUpdate=!0),is}var ah=class{constructor(e={}){let{canvas:t=c0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=di}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Tc,wc,xc]),p=new Set([di,Yi,jr,Qr,Sc,Mc]),M=new Uint32Array(4),x=new Int32Array(4),v=new I,w=null,b=null,R=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,U=!1,W=null,$=null,N=null,H=null;this._outputColorSpace=qt;let se=0,L=0,ae=null,J=-1,ee=null,le=new fn,Pe=new fn,Ne=null,ut=new We(0),Je=0,lt=t.width,de=t.height,ge=1,Te=null,Ke=null,Ve=new fn(0,0,lt,de),rt=new fn(0,0,lt,de),je=!1,pe=new As,xe=!1,Z=!1,Se=new Nt,be=new I,Ie=new fn,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function ot(){return ae===null?ge:1}let O=i;function Ze(T,q){return t.getContext(T,q)}let it,P,y,Y,Q,he,Ae,Re,K,fe,k,re,oe,ye,Le,ke,Qe,X,Ce,_e,Ge,Ue,C;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",He,!1),O===null){let q="webgl2";if(O=Ze(q,T),O===null)throw Ze(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z()}catch(T){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",He,!1),xt("WebGLRenderer: "+T.message),T}function z(){it=new dS(O),it.init(),Ge=new jM(O,it),P=new nS(O,it,e,Ge),y=new JM(O,it),P.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),$=O.createFramebuffer(),N=O.createFramebuffer(),H=O.createFramebuffer(),Y=new mS(O),Q=new FM,he=new KM(O,it,y,Q,P,Ge,Y),Ae=new uS(D),Re=new _1(O),Ue=new eS(O,Re),K=new fS(O,Re,Y,Ue),fe=new _S(O,K,Re,Ue,Y),X=new gS(O,P,he),Le=new iS(Q),k=new UM(D,Ae,it,P,Ue,Le),re=new n2(D,Q),oe=new OM,ye=new WM(it),Qe=new Qy(D,Ae,y,fe,g,c),ke=new ZM(D,fe,P),C=new i2(O,Y,P,y),Ce=new tS(O,it,Y),_e=new pS(O,it,Y),Y.programs=k.programs,D.capabilities=P,D.extensions=it,D.properties=Q,D.renderLists=oe,D.shadowMap=ke,D.state=y,D.info=Y}_!==di&&(A=new yS(_,t.width,t.height,o,s,r));let j=new Dd(D,O);this.xr=j,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(lt,de,!1))},this.getSize=function(T){return T.set(lt,de)},this.setSize=function(T,q,ue=!0){if(j.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,de=q,t.width=Math.floor(T*ge),t.height=Math.floor(q*ge),ue===!0&&(t.style.width=T+"px",t.style.height=q+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(lt*ge,de*ge).floor()},this.setDrawingBufferSize=function(T,q,ue){lt=T,de=q,ge=ue,t.width=Math.floor(T*ue),t.height=Math.floor(q*ue),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(_===di){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(le)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,q,ue,te){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,q,ue,te),y.viewport(le.copy(Ve).multiplyScalar(ge).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,q,ue,te){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,q,ue,te),y.scissor(Pe.copy(rt).multiplyScalar(ge).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(T){y.setScissorTest(je=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,ue=!0){let te=0;if(T){let ie=!1;if(ae!==null){let Oe=ae.texture.format;ie=m.has(Oe)}if(ie){let Oe=ae.texture.type,Fe=p.has(Oe),Be=Qe.getClearColor(),ze=Qe.getClearAlpha(),qe=Be.r,mt=Be.g,bt=Be.b;Fe?(M[0]=qe,M[1]=mt,M[2]=bt,M[3]=ze,O.clearBufferuiv(O.COLOR,0,M)):(x[0]=qe,x[1]=mt,x[2]=bt,x[3]=ze,O.clearBufferiv(O.COLOR,0,x))}else te|=O.COLOR_BUFFER_BIT}q&&(te|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(te|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&O.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),W=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Qe.dispose(),oe.dispose(),ye.dispose(),Q.dispose(),Ae.dispose(),fe.dispose(),Ue.dispose(),C.dispose(),k.dispose(),j.dispose(),j.removeEventListener("sessionstart",rn),j.removeEventListener("sessionend",In),Sn.stop()};function ce(T){T.preventDefault(),ad("WebGLRenderer: Context Lost."),U=!0}function we(){ad("WebGLRenderer: Context Restored."),U=!1;let T=Y.autoReset,q=ke.enabled,ue=ke.autoUpdate,te=ke.needsUpdate,ie=ke.type;z(),Y.autoReset=T,ke.enabled=q,ke.autoUpdate=ue,ke.needsUpdate=te,ke.type=ie}function He(T){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let q=T.target;q.removeEventListener("dispose",dt),St(q)}function St(T){Mt(T),Q.remove(T)}function Mt(T){let q=Q.get(T).programs;q!==void 0&&(q.forEach(function(ue){k.releaseProgram(ue)}),T.isShaderMaterial&&k.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,ue,te,ie,Oe){q===null&&(q=Xe);let Fe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Be=gi(T,q,ue,te,ie);y.setMaterial(te,Fe);let ze=ue.index,qe=1;if(te.wireframe===!0){if(ze=K.getWireframeAttribute(ue),ze===void 0)return;qe=2}let mt=ue.drawRange,bt=ue.attributes.position,at=mt.start*qe,kt=(mt.start+mt.count)*qe;Oe!==null&&(at=Math.max(at,Oe.start*qe),kt=Math.min(kt,(Oe.start+Oe.count)*qe)),ze!==null?(at=Math.max(at,0),kt=Math.min(kt,ze.count)):bt!=null&&(at=Math.max(at,0),kt=Math.min(kt,bt.count));let cn=kt-at;if(cn<0||cn===1/0)return;Ue.setup(ie,te,Be,ue,ze);let Zt,F=Ce;if(ze!==null&&(Zt=Re.get(ze),F=_e,F.setIndex(Zt)),ie.isMesh)te.wireframe===!0?(y.setLineWidth(te.wireframeLinewidth*ot()),F.setMode(O.LINES)):F.setMode(O.TRIANGLES);else if(ie.isLine){let me=te.linewidth;me===void 0&&(me=1),y.setLineWidth(me*ot()),ie.isLineSegments?F.setMode(O.LINES):ie.isLineLoop?F.setMode(O.LINE_LOOP):F.setMode(O.LINE_STRIP)}else ie.isPoints?F.setMode(O.POINTS):ie.isSprite&&F.setMode(O.TRIANGLES);if(ie.isBatchedMesh)if(it.get("WEBGL_multi_draw"))F.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let me=ie._multiDrawStarts,ne=ie._multiDrawCounts,ct=ie._multiDrawCount,Ye=ze?Re.get(ze).bytesPerElement:1,Pt=Q.get(te).currentProgram.getUniforms();for(let Qt=0;Qt<ct;Qt++)Pt.setValue(O,"_gl_DrawID",Qt),F.render(me[Qt]/Ye,ne[Qt])}else if(ie.isInstancedMesh)F.renderInstances(at,cn,ie.count);else if(ue.isInstancedBufferGeometry){let me=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,ne=Math.min(ue.instanceCount,me);F.renderInstances(at,cn,ne)}else F.render(at,cn)};function pn(T,q,ue,te){W!==null&&T.isNodeMaterial&&W.setObject(te,T),xe===!0&&Le.setState(T,ue,!1),T.transparent===!0&&T.side===qn&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,$t(T,q,te),T.side=ui,T.needsUpdate=!0,$t(T,q,te),T.side=qn):$t(T,q,te)}this.compile=function(T,q,ue=null){ue===null&&(ue=T),W!==null&&W.renderStart(T,q,ue),b=ye.get(ue),b.init(q),S.push(b),ue.traverseVisible(function(ie){ie.isLight&&ie.layers.test(q.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),T!==ue&&T.traverseVisible(function(ie){ie.isLight&&ie.layers.test(q.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),b.setupLights(),W!==null&&W.updateLights(b.state.lightsArray),Z=this.localClippingEnabled,xe=Le.init(this.clippingPlanes,Z),xe===!0&&Le.setGlobalState(this.clippingPlanes,q),W!==null&&ke.render(b.state.shadowsArray,ue,q);let te=new Set;return T.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Oe=ie.material;if(Oe)if(Array.isArray(Oe))for(let Fe=0;Fe<Oe.length;Fe++){let Be=Oe[Fe];pn(Be,ue,q,ie),te.add(Be)}else pn(Oe,ue,q,ie),te.add(Oe)}),b=S.pop(),W!==null&&W.renderEnd(),te},this.compileAsync=function(T,q,ue=null){let te=this.compile(T,q,ue);return new Promise(ie=>{function Oe(){if(te.forEach(function(Fe){let ze=Q.get(Fe).currentProgram;(ze===void 0||ze.isReady())&&te.delete(Fe)}),te.size===0){ie(T);return}setTimeout(Oe,10)}it.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Ot=null;function jt(T){Ot&&Ot(T)}function rn(){Sn.stop()}function In(){Sn.start()}let Sn=new V0;Sn.setAnimationLoop(jt),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(T){Ot=T,j.setAnimationLoop(T),T===null?Sn.stop():Sn.start()},j.addEventListener("sessionstart",rn),j.addEventListener("sessionend",In),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;W!==null&&W.renderStart(T,q);let ue=j.enabled===!0&&j.isPresenting===!0,te=A!==null&&(ae===null||ue)&&A.begin(D,ae);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(q),q=j.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,q,ae),b=ye.get(T,S.length),b.init(q),b.state.textureUnits=he.getTextureUnits(),S.push(b),Se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),pe.setFromProjectionMatrix(Se,Hi,q.reversedDepth),Z=this.localClippingEnabled,xe=Le.init(this.clippingPlanes,Z),w=oe.get(T,R.length),w.init(),R.push(w),j.enabled===!0&&j.isPresenting===!0){let Fe=D.xr.getDepthSensingMesh();Fe!==null&&ln(Fe,q,-1/0,D.sortObjects)}ln(T,q,0,D.sortObjects),w.finish(),W!==null&&W.updateLights(b.state.lightsArray),D.sortObjects===!0&&w.sort(Te,Ke),Ee=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ee&&Qe.addToRenderList(w,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),xe===!0&&Le.beginShadows();let ie=b.state.shadowsArray;if(ke.render(ie,T,q),xe===!0&&Le.endShadows(),(te&&A.hasRenderPass())===!1){let Fe=w.opaque,Be=w.transmissive;if(b.setupLights(),q.isArrayCamera){let ze=q.cameras;if(Be.length>0)for(let qe=0,mt=ze.length;qe<mt;qe++){let bt=ze[qe];tn(Fe,Be,T,bt)}Ee&&Qe.render(T);for(let qe=0,mt=ze.length;qe<mt;qe++){let bt=ze[qe];Ln(w,T,bt,bt.viewport)}}else Be.length>0&&tn(Fe,Be,T,q),Ee&&Qe.render(T),Ln(w,T,q)}ae!==null&&L===0&&(he.updateMultisampleRenderTarget(ae),he.updateRenderTargetMipmap(ae)),te&&A.end(D),T.isScene===!0&&T.onAfterRender(D,T,q),Ue.resetDefaultState(),J=-1,ee=null,S.pop(),S.length>0?(b=S[S.length-1],he.setTextureUnits(b.state.textureUnits),xe===!0&&Le.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,W!==null&&W.renderEnd()};function ln(T,q,ue,te){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)ue=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLightProbeGrid)b.pushLightProbeGrid(T);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(pe)){te&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let Fe=fe.update(T),Be=T.material;Be.visible&&w.push(T,Fe,Be,ue,Ie.z,null,q)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(pe))){let Fe=fe.update(T),Be=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ie.copy(Fe.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(Be)){let ze=Fe.groups;for(let qe=0,mt=ze.length;qe<mt;qe++){let bt=ze[qe],at=Be[bt.materialIndex];at&&at.visible&&w.push(T,Fe,at,ue,Ie.z,bt,q)}}else Be.visible&&w.push(T,Fe,Be,ue,Ie.z,null,q)}}let Oe=T.children;for(let Fe=0,Be=Oe.length;Fe<Be;Fe++)ln(Oe[Fe],q,ue,te)}function Ln(T,q,ue,te){let{opaque:ie,transmissive:Oe,transparent:Fe}=T;b.setupLightsView(ue),xe===!0&&Le.setGlobalState(D.clippingPlanes,ue),te&&y.viewport(le.copy(te)),ie.length>0&&Tn(ie,q,ue),Oe.length>0&&Tn(Oe,q,ue),Fe.length>0&&Tn(Fe,q,ue),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function tn(T,q,ue,te){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[te.id]===void 0){let at=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[te.id]=new hi(1,1,{generateMipmaps:!0,type:at?$i:di,minFilter:Ui,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let Oe=b.state.transmissionRenderTarget[te.id],Fe=te.viewport||le;Oe.setSize(Fe.z*D.transmissionResolutionScale,Fe.w*D.transmissionResolutionScale);let Be=D.getRenderTarget(),ze=D.getActiveCubeFace(),qe=D.getActiveMipmapLevel();D.setRenderTarget(Oe),D.getClearColor(ut),Je=D.getClearAlpha(),Je<1&&D.setClearColor(16777215,.5),D.clear(),Ee&&Qe.render(ue);let mt=D.toneMapping;D.toneMapping=qi;let bt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),b.setupLightsView(te),xe===!0&&Le.setGlobalState(D.clippingPlanes,te),Tn(T,ue,te),he.updateMultisampleRenderTarget(Oe),he.updateRenderTargetMipmap(Oe),it.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let kt=0,cn=q.length;kt<cn;kt++){let Zt=q[kt],{object:F,geometry:me,material:ne,group:ct}=Zt;if(ne.side===qn&&F.layers.test(te.layers)){let Ye=ne.side;ne.side=Nn,ne.needsUpdate=!0,$n(F,ue,te,me,ne,ct),ne.side=Ye,ne.needsUpdate=!0,at=!0}}at===!0&&(he.updateMultisampleRenderTarget(Oe),he.updateRenderTargetMipmap(Oe))}D.setRenderTarget(Be,ze,qe),D.setClearColor(ut,Je),bt!==void 0&&(te.viewport=bt),D.toneMapping=mt}function Tn(T,q,ue){let te=q.isScene===!0?q.overrideMaterial:null;for(let ie=0,Oe=T.length;ie<Oe;ie++){let Fe=T[ie],{object:Be,geometry:ze,group:qe}=Fe,mt=Fe.material;mt.allowOverride===!0&&te!==null&&(mt=te),Be.layers.test(ue.layers)&&$n(Be,q,ue,ze,mt,qe)}}function $n(T,q,ue,te,ie,Oe){W!==null&&ie.isNodeMaterial&&W.setObject(T,ie),T.onBeforeRender(D,q,ue,te,ie,Oe),T.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ie.onBeforeRender(D,q,ue,te,T,Oe),ie.transparent===!0&&ie.side===qn&&ie.forceSinglePass===!1?(ie.side=Nn,ie.needsUpdate=!0,D.renderBufferDirect(ue,q,te,ie,T,Oe),ie.side=ui,ie.needsUpdate=!0,D.renderBufferDirect(ue,q,te,ie,T,Oe),ie.side=qn):D.renderBufferDirect(ue,q,te,ie,T,Oe),T.onAfterRender(D,q,ue,te,ie,Oe)}function $t(T,q,ue){q.isScene!==!0&&(q=Xe);let te=Q.get(T),ie=b.state.lights,Oe=b.state.shadowsArray,Fe=ie.state.version,Be=k.getParameters(T,ie.state,Oe,q,ue,b.state.lightProbeGridArray),ze=k.getProgramCacheKey(Be),qe=te.programs;te.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;let mt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;te.envMap=Ae.get(T.envMap||te.environment,mt),te.envMapRotation=te.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",dt),qe=new Map,te.programs=qe);let bt=qe.get(ze);if(bt!==void 0){if(te.currentProgram===bt&&te.lightsStateVersion===Fe)return mn(T,Be),bt}else Be.uniforms=k.getUniforms(T),W!==null&&T.isNodeMaterial&&W.build(T,ue,Be),T.onBeforeCompile(Be,D),bt=k.acquireProgram(Be,ze),qe.set(ze,bt),te.uniforms=Be.uniforms;let at=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(at.clippingPlanes=Le.uniform),mn(T,Be),te.needsLights=On(T),te.lightsStateVersion=Fe,te.needsLights&&(at.ambientLightColor.value=ie.state.ambient,at.lightProbe.value=ie.state.probe,at.sunLights.value=ie.state.sun,at.sunLightShadows.value=ie.state.sunShadow,at.directionalLights.value=ie.state.directional,at.directionalLightShadows.value=ie.state.directionalShadow,at.spotLights.value=ie.state.spot,at.spotLightShadows.value=ie.state.spotShadow,at.rectAreaLights.value=ie.state.rectArea,at.ltc_1.value=ie.state.rectAreaLTC1,at.ltc_2.value=ie.state.rectAreaLTC2,at.pointLights.value=ie.state.point,at.pointLightShadows.value=ie.state.pointShadow,at.hemisphereLights.value=ie.state.hemi,at.sunShadowMatrix.value=ie.state.sunShadowMatrix,at.sunShadowCascade.value=ie.state.sunShadowCascade,at.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,at.spotLightMatrix.value=ie.state.spotLightMatrix,at.spotLightMap.value=ie.state.spotLightMap,at.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.lightProbeGrid=b.state.lightProbeGridArray.length>0,te.currentProgram=bt,te.uniformsList=null,bt}function Zn(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=no.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function mn(T,q){let ue=Q.get(T);ue.outputColorSpace=q.outputColorSpace,ue.batching=q.batching,ue.batchingColor=q.batchingColor,ue.instancing=q.instancing,ue.instancingColor=q.instancingColor,ue.instancingMorph=q.instancingMorph,ue.skinning=q.skinning,ue.morphTargets=q.morphTargets,ue.morphNormals=q.morphNormals,ue.morphColors=q.morphColors,ue.morphTargetsCount=q.morphTargetsCount,ue.numClippingPlanes=q.numClippingPlanes,ue.numIntersection=q.numClipIntersection,ue.vertexAlphas=q.vertexAlphas,ue.vertexTangents=q.vertexTangents,ue.toneMapping=q.toneMapping}function An(T,q){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;v.setFromMatrixPosition(q.matrixWorld);for(let ue=0,te=T.length;ue<te;ue++){let ie=T[ue];if(ie.texture!==null&&ie.boundingBox.containsPoint(v))return ie}return null}function gi(T,q,ue,te,ie){q.isScene!==!0&&(q=Xe),he.resetTextureUnits();let Oe=q.fog,Fe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Be=ae===null?D.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Bt.workingColorSpace,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,qe=Ae.get(te.envMap||Fe,ze),mt=te.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,bt=!!ue.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),at=!!ue.morphAttributes.position,kt=!!ue.morphAttributes.normal,cn=!!ue.morphAttributes.color,Zt=qi;te.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Zt=D.toneMapping);let F=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,me=F!==void 0?F.length:0,ne=Q.get(te),ct=b.state.lights;if(xe===!0&&(Z===!0||T!==ee)){let It=T===ee&&te.id===J;Le.setState(te,T,It)}let Ye=!1;te.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==ct.state.version||ne.outputColorSpace!==Be||ie.isBatchedMesh&&ne.batching===!1||!ie.isBatchedMesh&&ne.batching===!0||ie.isBatchedMesh&&ne.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ne.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ne.instancing===!1||!ie.isInstancedMesh&&ne.instancing===!0||ie.isSkinnedMesh&&ne.skinning===!1||!ie.isSkinnedMesh&&ne.skinning===!0||ie.isInstancedMesh&&ne.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ne.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ne.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ne.instancingMorph===!1&&ie.morphTexture!==null||ne.envMap!==qe||te.fog===!0&&ne.fog!==Oe||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Le.numPlanes||ne.numIntersection!==Le.numIntersection)||ne.vertexAlphas!==mt||ne.vertexTangents!==bt||ne.morphTargets!==at||ne.morphNormals!==kt||ne.morphColors!==cn||ne.toneMapping!==Zt||ne.morphTargetsCount!==me||!!ne.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,ne.__version=te.version);let Pt=ne.currentProgram;Ye===!0&&(Pt=$t(te,q,ie),W&&te.isNodeMaterial&&W.onUpdateProgram(te,Pt,ne));let Qt=!1,Ut=!1,ai=!1,Lt=Pt.getUniforms(),Jt=ne.uniforms;if(y.useProgram(Pt.program)&&(Qt=!0,Ut=!0,ai=!0),te.id!==J&&(J=te.id,Ut=!0),ne.needsLights){let It=An(b.state.lightProbeGridArray,ie);ne.lightProbeGrid!==It&&(ne.lightProbeGrid=It,Ut=!0)}if(Qt||ee!==T){y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",T.projectionMatrix),Lt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Kn=Lt.map.cameraPosition;Kn!==void 0&&Kn.setValue(O,be.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,Ut=!0,ai=!0)}if(ne.needsLights&&(ct.state.sunShadowMap.length>0&&Lt.setValue(O,"sunShadowMap",ct.state.sunShadowMap,he),ct.state.directionalShadowMap.length>0&&Lt.setValue(O,"directionalShadowMap",ct.state.directionalShadowMap,he),ct.state.spotShadowMap.length>0&&Lt.setValue(O,"spotShadowMap",ct.state.spotShadowMap,he),ct.state.pointShadowMap.length>0&&Lt.setValue(O,"pointShadowMap",ct.state.pointShadowMap,he)),ie.isSkinnedMesh){Lt.setOptional(O,ie,"bindMatrix"),Lt.setOptional(O,ie,"bindMatrixInverse");let It=ie.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),Lt.setValue(O,"boneTexture",It.boneTexture,he))}ie.isBatchedMesh&&(Lt.setOptional(O,ie,"batchingTexture"),Lt.setValue(O,"batchingTexture",ie._matricesTexture,he),Lt.setOptional(O,ie,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",ie._indirectTexture,he),Lt.setOptional(O,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",ie._colorsTexture,he));let Jn=ue.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&X.update(ie,ue,Pt),(Ut||ne.receiveShadow!==ie.receiveShadow)&&(ne.receiveShadow=ie.receiveShadow,Lt.setValue(O,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(Jt.envMapIntensity.value=q.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=r2()),Ut){if(Lt.setValue(O,"toneMappingExposure",D.toneMappingExposure),ne.needsLights&&Tt(Jt,ai),Oe&&te.fog===!0&&re.refreshFogUniforms(Jt,Oe),re.refreshMaterialUniforms(Jt,te,ge,de,b.state.transmissionRenderTarget[T.id]),ne.needsLights&&ne.lightProbeGrid){let It=ne.lightProbeGrid;Jt.probesSH.value=It.texture,Jt.probesMin.value.copy(It.boundingBox.min),Jt.probesMax.value.copy(It.boundingBox.max),Jt.probesResolution.value.copy(It.resolution)}no.upload(O,Zn(ne),Jt,he)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(no.upload(O,Zn(ne),Jt,he),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Lt.setValue(O,"center",ie.center),Lt.setValue(O,"modelViewMatrix",ie.modelViewMatrix),Lt.setValue(O,"normalMatrix",ie.normalMatrix),Lt.setValue(O,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let It=te.uniformsGroups;for(let Kn=0,En=It.length;Kn<En;Kn++){let li=It[Kn];C.update(li,Pt),C.bind(li,Pt)}}return Pt}function Tt(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function On(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(T,q,ue){let te=Q.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Q.get(T.texture).__webglTexture=q,Q.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ue,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let ue=Q.get(T);ue.__webglFramebuffer=q,ue.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,ue=0){ae=T,se=q,L=ue;let te=null,ie=!1,Oe=!1;if(T){let Be=Q.get(T);if(Be.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(O.FRAMEBUFFER,Be.__webglFramebuffer),le.copy(T.viewport),Pe.copy(T.scissor),Ne=T.scissorTest,y.viewport(le),y.scissor(Pe),y.setScissorTest(Ne),J=-1;return}else if(Be.__webglFramebuffer===void 0)he.setupRenderTarget(T);else if(Be.__hasExternalTextures)he.rebindTextures(T,Q.get(T.texture).__webglTexture,Q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let mt=T.depthTexture;if(Be.__boundDepthTexture!==mt){if(mt!==null&&Q.has(mt)&&(T.width!==mt.image.width||T.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Oe=!0);let qe=Q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[q])?te=qe[q][ue]:te=qe[q],ie=!0):T.samples>0&&he.useMultisampledRTT(T)===!1?te=Q.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?te=qe[ue]:te=qe,le.copy(T.viewport),Pe.copy(T.scissor),Ne=T.scissorTest}else le.copy(Ve).multiplyScalar(ge).floor(),Pe.copy(rt).multiplyScalar(ge).floor(),Ne=je;if(ue!==0&&(te=$),y.bindFramebuffer(O.FRAMEBUFFER,te)&&y.drawBuffers(T,te),y.viewport(le),y.scissor(Pe),y.setScissorTest(Ne),ie){let Be=Q.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,ue)}else if(Oe){let Be=q;for(let ze=0;ze<T.textures.length;ze++){let qe=Q.get(T.textures[ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ze,qe.__webglTexture,ue,Be)}}else if(T!==null&&ue!==0){let Be=Q.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,ue)}J=-1};function _i(T){let q=Q.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=P.textureFormatReadable(T.format),q.__typeReadable=P.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,ue,te,ie,Oe,Fe,Be=0){if(!(T&&T.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){y.bindFramebuffer(O.FRAMEBUFFER,ze);try{let qe=T.textures[Be],mt=qe.format,bt=qe.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Be);let at=_i(qe);if(at.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-te&&ue>=0&&ue<=T.height-ie&&O.readPixels(q,ue,te,ie,Ge.convert(mt),Ge.convert(bt),Oe)}finally{let qe=ae!==null?Q.get(ae).__webglFramebuffer:null;y.bindFramebuffer(O.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(T,q,ue,te,ie,Oe,Fe,Be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze)if(q>=0&&q<=T.width-te&&ue>=0&&ue<=T.height-ie){y.bindFramebuffer(O.FRAMEBUFFER,ze);let qe=T.textures[Be],mt=qe.format,bt=qe.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Be);let at=_i(qe);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,kt),O.bufferData(O.PIXEL_PACK_BUFFER,Oe.byteLength,O.STREAM_READ),O.readPixels(q,ue,te,ie,Ge.convert(mt),Ge.convert(bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let cn=ae!==null?Q.get(ae).__webglFramebuffer:null;y.bindFramebuffer(O.FRAMEBUFFER,cn);let Zt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await u0(O,Zt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Oe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(kt),O.deleteSync(Zt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,ue=0){let te=Math.pow(2,-ue),ie=Math.floor(T.image.width*te),Oe=Math.floor(T.image.height*te),Fe=q!==null?q.x:0,Be=q!==null?q.y:0;he.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,ue,0,0,Fe,Be,ie,Oe),y.unbindTexture()},this.copyTextureToTexture=function(T,q,ue=null,te=null,ie=0,Oe=0){let Fe,Be,ze,qe,mt,bt,at,kt,cn,Zt=T.isCompressedTexture?T.mipmaps[Oe]:T.image;if(ue!==null)Fe=ue.max.x-ue.min.x,Be=ue.max.y-ue.min.y,ze=ue.isBox3?ue.max.z-ue.min.z:1,qe=ue.min.x,mt=ue.min.y,bt=ue.isBox3?ue.min.z:0;else{let Jt=Math.pow(2,-ie);Fe=Math.floor(Zt.width*Jt),Be=Math.floor(Zt.height*Jt),T.isDataArrayTexture?ze=Zt.depth:T.isData3DTexture?ze=Math.floor(Zt.depth*Jt):ze=1,qe=0,mt=0,bt=0}te!==null?(at=te.x,kt=te.y,cn=te.z):(at=0,kt=0,cn=0);let F=Ge.convert(q.format),me=Ge.convert(q.type),ne;q.isData3DTexture?(he.setTexture3D(q,0),ne=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(he.setTexture2DArray(q,0),ne=O.TEXTURE_2D_ARRAY):(he.setTexture2D(q,0),ne=O.TEXTURE_2D),y.activeTexture(O.TEXTURE0),y.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),y.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),y.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let ct=y.getParameter(O.UNPACK_ROW_LENGTH),Ye=y.getParameter(O.UNPACK_IMAGE_HEIGHT),Pt=y.getParameter(O.UNPACK_SKIP_PIXELS),Qt=y.getParameter(O.UNPACK_SKIP_ROWS),Ut=y.getParameter(O.UNPACK_SKIP_IMAGES);y.pixelStorei(O.UNPACK_ROW_LENGTH,Zt.width),y.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Zt.height),y.pixelStorei(O.UNPACK_SKIP_PIXELS,qe),y.pixelStorei(O.UNPACK_SKIP_ROWS,mt),y.pixelStorei(O.UNPACK_SKIP_IMAGES,bt);let ai=T.isDataArrayTexture||T.isData3DTexture,Lt=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let Jt=Q.get(T),Jn=Q.get(q),It=Q.get(Jt.__renderTarget),Kn=Q.get(Jn.__renderTarget);y.bindFramebuffer(O.READ_FRAMEBUFFER,It.__webglFramebuffer),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let En=0;En<ze;En++)ai&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(T).__webglTexture,ie,bt+En),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(q).__webglTexture,Oe,cn+En)),O.blitFramebuffer(qe,mt,Fe,Be,at,kt,Fe,Be,O.DEPTH_BUFFER_BIT,O.NEAREST);y.bindFramebuffer(O.READ_FRAMEBUFFER,null),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ie!==0||T.isRenderTargetTexture||Q.has(T)){let Jt=Q.get(T),Jn=Q.get(q);y.bindFramebuffer(O.READ_FRAMEBUFFER,N),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let It=0;It<ze;It++)ai?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,ie,bt+It):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,ie),Lt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jn.__webglTexture,Oe,cn+It):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jn.__webglTexture,Oe),ie!==0?O.blitFramebuffer(qe,mt,Fe,Be,at,kt,Fe,Be,O.COLOR_BUFFER_BIT,O.NEAREST):Lt?O.copyTexSubImage3D(ne,Oe,at,kt,cn+It,qe,mt,Fe,Be):O.copyTexSubImage2D(ne,Oe,at,kt,qe,mt,Fe,Be);y.bindFramebuffer(O.READ_FRAMEBUFFER,null),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Lt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(ne,Oe,at,kt,cn,Fe,Be,ze,F,me,Zt.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(ne,Oe,at,kt,cn,Fe,Be,ze,F,Zt.data):O.texSubImage3D(ne,Oe,at,kt,cn,Fe,Be,ze,F,me,Zt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Oe,at,kt,Fe,Be,F,me,Zt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Oe,at,kt,Zt.width,Zt.height,F,Zt.data):O.texSubImage2D(O.TEXTURE_2D,Oe,at,kt,Fe,Be,F,me,Zt);y.pixelStorei(O.UNPACK_ROW_LENGTH,ct),y.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ye),y.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),y.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),y.pixelStorei(O.UNPACK_SKIP_IMAGES,Ut),Oe===0&&q.generateMipmaps&&O.generateMipmap(ne),y.unbindTexture()},this.initRenderTarget=function(T){Q.get(T).__webglFramebuffer===void 0&&he.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?he.setTextureCube(T,0):T.isData3DTexture?he.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?he.setTexture2DArray(T,0):he.setTexture2D(T,0),y.unbindTexture()},this.resetState=function(){se=0,L=0,ae=null,y.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var hh=class extends $s{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new vn;e.deleteAttribute("uv");let t=new tt({side:Nn}),i=new tt,s=new Li(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new G(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vo(e,i,6),o=new _n;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new G(e,ro(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new G(e,ro(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new G(e,ro(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new G(e,ro(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new G(e,ro(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new G(e,ro(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ro(n){return new na({color:0,emissive:16777215,emissiveIntensity:n})}var wa=new I;function Bi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(e),wa[i]=0,wa.normalize();let l=.5*a/(a+o),u=1-wa.angleTo(n)/c;return Math.sign(wa[t])===1?u*l:o/(a+o)+l+l*(1-u)}var un=class n extends vn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,u=new I(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new I,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=Bi(_,l,"z","y",r,i),f[M+1]=1-Bi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Bi(_,l,"z","y",r,i),f[M+1]=1-Bi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Bi(_,l,"x","z",r,e),f[M+1]=Bi(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[M+0]=1-Bi(_,l,"x","z",r,e),f[M+1]=1-Bi(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[M+0]=1-Bi(_,l,"x","y",r,e),f[M+1]=1-Bi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Bi(_,l,"x","y",r,e),f[M+1]=1-Bi(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var yn=(n,e,t)=>Math.min(t,Math.max(e,n));function Yt(n){return Math.abs(n)<1e-10?0:n}function o2(n,e=500){return"matrix3d("+Yt(n[0])+","+Yt(-n[1])+","+Yt(n[2])+","+Yt(n[3])+","+Yt(n[4])+","+Yt(-n[5])+","+Yt(n[6])+","+Yt(n[7])+","+Yt(n[8])+","+Yt(-n[9])+","+Yt(n[10])+","+Yt(n[11])+","+Yt(n[12]*e)+","+Yt(-n[13]*e)+","+Yt(n[14]*e)+","+Yt(n[15])+")"}function Z0(n,e,t,i,s=500){let r=t/2,a=i/2,o=n*a;return`perspective(${o}px) translateZ(${o}px)`+o2(e,s)+`translate(${r}px,${a}px)`}function J0(n,e=500){return"translate(-50%,-50%)matrix3d("+Yt(n[0])+","+Yt(n[1])+","+Yt(n[2])+","+Yt(n[3])+","+Yt(-n[4])+","+Yt(-n[5])+","+Yt(-n[6])+","+Yt(-n[7])+","+Yt(n[8])+","+Yt(n[9])+","+Yt(n[10])+","+Yt(n[11])+","+Yt(n[12]*e)+","+Yt(n[13]*e)+","+Yt(n[14]*e)+","+Yt(n[15])+")"}function K0(n,e,t){let i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*e[0]+s*e[1]+r*e[2])/a>.035}function j0({screenCenter:n,screenNormal:e,screenUp:t,width:i,height:s,fovDeg:r=33,lidWidth:a=3.04,lidHeight:o=1.98}){let c=Math.max(.5,(i||1440)/Math.max(1,s||900)),l=Math.tan(r*Math.PI/360),u=c<1.25?.9:.86,d=s<760?.82:.8,h=o*.5/(d*l),f=a*.5/(u*l*c),g=Math.max(h,f),_=-.055,m=[n[0]+t[0]*_,n[1]+t[1]*_,n[2]+t[2]*_];return{position:[m[0]+e[0]*g,m[1]+e[1]*g,m[2]+e[2]*g],target:m,up:[...t],fov:r,distance:g}}function Q0({width:n,height:e,pointerX:t=0,pointerY:i=0,fovDeg:s=33,hingeProgress:r=1}){let a=Math.max(.55,(n||1440)/Math.max(1,e||900)),o=a<1.35?(1.35-a)*2.45:0,c=yn(t,-1,1),l=yn(i,-1,1),u=1-yn(r,0,1),d=[-.64+c*.26,2.26+l*.12+o*.24,5.78+o],h=[-.24+c*.26,2.98+l*.12+o*.22,5.56+o*.9],f=[.06,.82,-.2],g=[.06,.16,-.16];return{position:[d[0]+(h[0]-d[0])*u,d[1]+(h[1]-d[1])*u,d[2]+(h[2]-d[2])*u],target:[f[0]+(g[0]-f[0])*u,f[1]+(g[1]-f[1])*u,f[2]+(g[2]-f[2])*u],up:[0,1,0],fov:s}}function Ta(n,e){return 1-Math.exp(-Math.max(0,n)*Math.min(.1,Math.max(0,e)))}function dn(n,{rimColor:e="#f7e6c4",rimStrength:t=.06,rimPower:i=3.1}={}){if(!n||n.userData?.warmCraftApplied)return n;let s=Math.min(.075,t*.42),r=new We(e);return n.userData={...n.userData,warmCraftApplied:!0},n.customProgramCacheKey=()=>"warm-craft-v1",n.onBeforeCompile=a=>{a.uniforms.uCraftRimColor={value:r},a.uniforms.uCraftRimStrength={value:s},a.uniforms.uCraftRimPower={value:i},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uCraftRimColor;
        uniform float uCraftRimStrength;
        uniform float uCraftRimPower;`).replace("#include <dithering_fragment>",`{
          vec3 craftN = normalize(normal);
          vec3 craftV = normalize(vViewPosition);
          float craftRim = pow(1.0 - clamp(dot(craftN, craftV), 0.0, 1.0), uCraftRimPower);
          float skyBias = 0.36 + 0.64 * clamp(craftN.y * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor.rgb += uCraftRimColor * (craftRim * skyBias * uCraftRimStrength);
        }
        #include <dithering_fragment>`)},n}function rs(n,e,t=40){let i=e.map(([r,a])=>new Me(r,a)),s=new ms(i,t);return s.computeVertexNormals(),n(s)}var em=!1;function nm(n=.024){if(em||!At?.dithering_fragment)return!1;em=!0;let e=Math.max(0,Math.min(.08,n)).toFixed(4);return At.dithering_fragment=`${At.dithering_fragment}
  {
    vec2 grainPx = floor(gl_FragCoord.xy);
    float grainA = fract(sin(dot(grainPx, vec2(12.9898, 78.233))) * 43758.5453);
    float grainB = fract(sin(dot(floor(grainPx * 0.5) + 17.0, vec2(39.3468, 11.1351))) * 24634.6345);
    float grainN = (grainA * 0.72 + grainB * 0.28) - 0.5;
    float grainLuma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
    float grainMid = 0.42 + 0.58 * (1.0 - abs(grainLuma * 2.0 - 1.0));
    gl_FragColor.rgb += grainN * ${e} * grainMid * gl_FragColor.a;
  }`,!0}function Ji(n,e,t,i,{radius:s=.3,puff:r=.1,bulge:a=.05,sag:o=0,sagCenterX:c=0,waterfall:l=0,wrinkle:u=.014,segs:d=8,seed:h=1}={}){let f=Math.min(s,e*.45,t*.45,i*.45),g=new un(e,t,i,d,f),_=g.attributes.position,m=Math.max(.01,e/2),p=Math.max(.01,t/2),M=Math.max(.01,i/2);for(let x=0;x<_.count;x++){let v=_.getX(x),w=_.getY(x),b=_.getZ(x),R=Math.min(1,Math.abs(v)/m),S=Math.min(1,Math.abs(w)/p),A=Math.min(1,Math.abs(b)/M),D=Math.cos(R*Math.PI*.5)*Math.cos(A*Math.PI*.5),U=Math.cos(R*Math.PI*.5)*Math.cos(S*Math.PI*.5),W=Math.cos(A*Math.PI*.5)*Math.cos(S*Math.PI*.5),$=Math.sign(w),N=$*D*t*r,H=Math.sign(b)*U*i*a,se=Math.sign(v)*W*e*a*.6;if(o>0&&w>0){let le=(v-c)/(m*.62),Pe=b/(M*.72);N-=o*t*Math.exp(-(le*le+Pe*Pe))}if(l>0&&b>M*.45&&w>-p*.2){let le=(b-M*.45)/(M*.55);N-=le*le*l*t}let L=Math.max(R,A),ae=pi.smoothstep(L,.58,1),J=Math.sin(v*9.1+b*6.7+h)*Math.sin(b*10.3-v*4.9+h*2.1);N+=$*J*u*t*ae;let ee=Math.sin(w*12+(v+b)*3.1+h)*u*.35;se+=Math.sign(v)*ee*e*.02*(1-A)*pi.smoothstep(R,.8,1),v+=se,w+=N,b+=H,_.setXYZ(x,v,w,b)}return g.computeVertexNormals(),n(g)}function im(n,e,t,i,{seg:s=30,pinch:r=.08,crease:a=.06,seed:o=0,piping:c=!0}={}){let l=[],u=[],d=[],h=s;function f(m,p,M){let x=m*e/2*(1-r*(1-p*p)),v=p*t/2*(1-r*(1-m*m)),w=Math.pow(Math.max(0,(1-m*m)*(1-p*p)),.42),b=Math.exp(-(1-Math.abs(m)+(1-Math.abs(p)))*2.4),R=Math.atan2(p,m),S=Math.sin(R*16+o*1.7)*b,A=Math.sin(m*7.3+o)*Math.sin(p*6.1-o)*.35,D=M*(i/2)*(w+a*(S+A)*w*(1-w)*4);return[x,v,D]}for(let m of[1,-1]){let p=l.length/3;for(let M=0;M<=h;M++)for(let x=0;x<=h;x++){let v=x/h*2-1,w=M/h*2-1,b=f(v,w,m);l.push(b[0],b[1],b[2]),u.push(x/h,M/h)}for(let M=0;M<h;M++)for(let x=0;x<h;x++){let v=p+M*(h+1)+x,w=v+1,b=v+(h+1),R=b+1;m>0?d.push(v,w,R,v,R,b):d.push(v,R,w,v,b,R)}}let g=new nn;g.setAttribute("position",new gt(l,3)),g.setAttribute("uv",new gt(u,2)),g.setIndex(d),g.computeVertexNormals(),n(g);let _=null;if(c){let m=[],M=[...Array.from({length:16},(x,v)=>[-1+2*v/16,-1]),...Array.from({length:16},(x,v)=>[1,-1+2*v/16]),...Array.from({length:16},(x,v)=>[1-2*v/16,1]),...Array.from({length:16},(x,v)=>[-1,1-2*v/16])];for(let[x,v]of M){let w=f(x,v,1);m.push(new I(w[0],w[1],0))}_=n(new Xi(new Wn(m,!0,"centripetal"),128,Math.max(.012,i*.04),6,!0))}return{geometry:g,pipingGeometry:_}}function Zi(n,e,{segments:t=64,radialSegments:i=14,rx:s=.1,ry:r=.06,closed:a=!1,thicknessAxis:o=new I(0,1,0),taper:c=null,profile:l="ellipse",capEnds:u=!0}={}){let d=[],h=[],f=[],g=t+1,_=new I,m=new I,p=new I,M=new I,x=o.clone().normalize();for(let b=0;b<g;b++){let R=a?b%t/t:b/t;e.getPointAt(Math.min(1,R),M),e.getTangentAt(Math.min(1,R),_).normalize(),m.crossVectors(_,x),m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize(),p.crossVectors(m,_).normalize();let S=c?c(R):1,A=Array.isArray(S)?S[0]:S,D=Array.isArray(S)?S[1]:S;for(let U=0;U<=i;U++){let W=U/i*Math.PI*2,$=Math.cos(W),N=Math.sin(W);l==="ridge"&&(N>0?$*=1-.58*Math.pow(N,1.25):N*=.55);let H=M.x+m.x*$*s*A+p.x*N*r*D,se=M.y+m.y*$*s*A+p.y*N*r*D,L=M.z+m.z*$*s*A+p.z*N*r*D;d.push(H,se,L),h.push(b/t,U/i)}}let v=i+1;for(let b=0;b<t;b++)for(let R=0;R<i;R++){let S=b*v+R,A=(b+1)*v+R;f.push(S,A,S+1,A,A+1,S+1)}if(!a&&u)for(let[b,R]of[[0,!0],[t,!1]]){let S=d.length/3,A=b/t;e.getPointAt(A,M),d.push(M.x,M.y,M.z),h.push(A,.5);for(let D=0;D<i;D++){let U=b*v+D;R?f.push(S,U+1,U):f.push(S,U,U+1)}}let w=new nn;return w.setAttribute("position",new gt(d,3)),w.setAttribute("uv",new gt(h,2)),w.setIndex(f),w.computeVertexNormals(),n(w)}function tm(n,e,{segU:t=26,segV:i=30,uvScale:s=[30,30],zones:r=8,zoneAxis:a="v"}={}){let o=[],c=[],l=[],u=[],d=new I;for(let f=0;f<=i;f++){let g=f/i;for(let _=0;_<=t;_++){let m=_/t;e(m,g,d),o.push(d.x,d.y,d.z),c.push(m*s[0],g*s[1]);let M=Math.floor((a==="v"?g:m)*r),x=M%2===0?1:.9,v=.9+.1*Math.sin(Math.PI*m);l.push(x*v,x*v,x,M%2===0?.97:.86)}}for(let f=0;f<i;f++)for(let g=0;g<t;g++){let _=f*(t+1)+g,m=_+1,p=_+t+1,M=p+1;u.push(_,m,M,_,M,p)}let h=new nn;return h.setAttribute("position",new gt(o,3)),h.setAttribute("uv",new gt(c,2)),h.setAttribute("color",new gt(l,4)),h.setIndex(u),h.computeVertexNormals(),n(h)}function sm(n,e=!0,t={}){let i=new wt;i.name="studio-chair";let s=n(new wn({color:"#d7dade",roughness:.17,metalness:.96,clearcoat:.35,clearcoatRoughness:.12})),r=n(new wn({color:"#2a2b2f",roughness:.42,metalness:.08,clearcoat:.22,clearcoatRoughness:.4})),a=n(new tt({color:"#1b1c1f",roughness:.55,metalness:.1})),o=n(new tt({color:"#26272a",bumpMap:t.felt||null,bumpScale:.004,roughness:.78,metalness:.02})),c=n(new tt({color:"#161719",roughness:.62,metalness:.05})),l=n(new tt({color:"#45474c",roughness:.4,metalness:.35})),u=n(new tt({color:"#e9ecef",roughness:.08,metalness:1})),d=n(new tt({color:"#8d9198",roughness:.3,metalness:.9})),h=n(new tt({color:"#3a3b40",map:t.pellicle||t.weave||null,vertexColors:!0,transparent:!0,side:qn,depthWrite:!1,roughness:.74,metalness:0})),f=(k,re=i,oe=!0)=>(k.castShadow=e&&oe,k.receiveShadow=e,re.add(k),k),g=k=>new Wn(k.map(re=>new I(...re)),!1,"centripetal"),_=new I(0,1,0),m=new I(1,0,0),p=new wt;p.name="studio-chair-base",i.add(p),f(new G(rs(n,[[0,.7],[.36,.7],[.46,.82],[.48,1.18],[.4,1.34],[.3,1.4],[0,1.4]],32),s),p);let M=g([[.3,1.1,0],[1.1,1.16,0],[2.2,.94,0],[3.02,.7,0]]),x=Zi(n,M,{segments:40,radialSegments:16,rx:.27,ry:.24,thicknessAxis:_,profile:"ridge",taper:k=>[1-.5*k,1-.42*k]}),v=n(new pt(.13,.15,.3,16)),w=n(new pt(.045,.045,.22,10)),b=n(new pt(.3,.3,.4,22,1,!1,0,Math.PI));b.rotateZ(Math.PI/2);let R=n(new pt(.255,.255,.11,26));R.rotateZ(Math.PI/2);let S=n(new pt(.12,.12,.118,18));S.rotateZ(Math.PI/2);for(let k=0;k<5;k++){let re=k*Math.PI*2/5+Math.PI/10,oe=f(new G(x,s),p);oe.rotation.y=re;let ye=new I(3.02,0,0).applyAxisAngle(_,re);f(new G(v,s),p).position.set(ye.x,.62,ye.z);let ke=new wt;ke.position.set(ye.x,0,ye.z),ke.rotation.y=re+.55+k*.37,p.add(ke),f(new G(w,u),ke).position.set(0,.52,0),f(new G(b,r),ke).position.set(0,.27,-.13);for(let X of[-.115,.115])f(new G(R,c),ke).position.set(X,.255,-.13),f(new G(S,l),ke,!1).position.set(X,.255,-.13)}f(new G(n(new pt(.15,.15,2.5,20)),u)).position.y=2.55,[[.31,.28,1.24,.62],[.28,.255,1.8,.56],[.255,.235,2.32,.5]].forEach(([k,re,oe,ye])=>{f(new G(n(new pt(re,k,ye,24)),a)).position.y=oe});let A=f(new G(Ji(n,1.95,.52,2.35,{radius:.16,puff:.03,bulge:.04,wrinkle:0,segs:4}),r));A.name="studio-chair-mechanism",A.position.set(0,3.98,.15),f(new G(n(new un(1.55,.18,1.7,3,.06)),a)).position.set(0,3.66,.05);let U=new pt(.33,.3,.3,48,1);{let k=U.attributes.position;for(let re=0;re<k.count;re++){let oe=k.getX(re),ye=k.getZ(re);if(Math.hypot(oe,ye)>.2){let ke=Math.atan2(ye,oe),Qe=1+.05*(Math.cos(ke*24)>0?1:-.4);k.setX(re,oe*Qe),k.setZ(re,ye*Qe)}}U.computeVertexNormals()}let W=f(new G(n(U),o));W.name="studio-chair-tension-knob",W.rotation.x=Math.PI/2+.35,W.position.set(0,3.58,1.18);let $=f(new G(n(new pt(.2,.2,.02,24)),l),i,!1);$.rotation.x=Math.PI/2+.35,$.position.set(0,3.53,1.33);let N=f(new G(Ji(n,.78,.09,.3,{radius:.04,puff:.1,bulge:0,wrinkle:0,segs:3}),r));N.position.set(-1.32,3.96,.85),N.rotation.set(0,.22,-.12);for(let[k,re,oe,ye,Le]of[[-1,3.86,-.25,.85,.13],[1,3.88,-.05,.62,.09]]){let ke=f(new G(n(new pt(.045,.05,ye,12)),a));ke.rotation.z=Math.PI/2,ke.position.set(k*(.95+ye/2),re,oe);let Qe=f(new G(k<0?n(new pt(Le,Le,.07,20)):n(new Ti(Le,16,12)),o));Qe.position.set(k*(.98+ye),re,oe),k<0&&(Qe.rotation.z=Math.PI/2)}let H=4.62,se=-1.78,L=2.54,ae=k=>1.98+.6*pi.smoothstep(k,0,.7)-.06*Math.pow(k,6),J=(k,re)=>{let oe=(1-re)*.16,ye=.07*k*k,Le=re>.82?-Math.pow((re-.82)/.18,2)*.3:0;return H+oe+ye+Le},ee=k=>se+(L-se)*k,le=[],Pe=18;for(let k=0;k<=Pe;k++){let re=.04+k/Pe*.92;le.push(new I(ae(re),J(1,re),ee(re)))}for(let k=1;k<10;k++){let re=1-k/10*2;le.push(new I(re*(ae(1)-.18),J(re,1)-.02,L+.08*(1-re*re)))}for(let k=Pe;k>=0;k--){let re=.04+k/Pe*.92;le.push(new I(-ae(re),J(1,re),ee(re)))}for(let k=1;k<10;k++){let re=-1+k/10*2;le.push(new I(re*(ae(0)-.16),J(re,0)+.02,se-.06*(1-re*re)))}let Ne=new Wn(le,!0,"centripetal"),ut=f(new G(Zi(n,Ne,{segments:200,radialSegments:14,rx:.17,ry:.13,closed:!0,thicknessAxis:_}),r));ut.name="studio-chair-seat-frame";let Je=f(new G(Zi(n,Ne,{segments:200,radialSegments:8,rx:.035,ry:.05,closed:!0,thicknessAxis:_}),a),i,!1);Je.scale.set(.955,1,.96),Je.position.set(0,.05,.015);let lt=new G(tm(n,(k,re,oe)=>{let ye=k*2-1,Le=.03+re*.94,ke=ae(Le)-.12,Qe=.16*(1-ye*ye)*Math.sin(Math.PI*Math.min(1,Le*1.15));oe.set(ye*ke,J(ye,Le)+.02-Qe,ee(Le))},{segU:28,segV:30,uvScale:[44,38],zones:8,zoneAxis:"v"}),h);lt.name="studio-chair-seat",lt.renderOrder=2,i.add(lt);for(let k of[-1,1])for(let[re,oe]of[[-.85,.06],[1.15,.9]])f(new G(Zi(n,g([[k*.92,4.12,re],[k*(ae(oe)*.6),4.28,(re+ee(oe))/2],[k*(ae(oe)-.12),J(1,oe)-.08,ee(oe)+(oe<.5?.12:-.12)]]),{segments:18,radialSegments:10,rx:.11,ry:.075,thicknessAxis:_}),r));let de=5.32,ge=10.2,Te=k=>1.7+.7*pi.smoothstep(k,.05,.86),Ke=.13,Ve=.62,rt=.06,je=.32,pe=k=>{let re=Te(k);if(k>1-Ke){let oe=(k-(1-Ke))/Ke;re-=Ve*(1-Math.sqrt(Math.max(0,1-oe*oe)))}else if(k<rt){let oe=(rt-k)/rt;re-=je*(1-Math.sqrt(Math.max(0,1-oe*oe)))}return re},xe=.4,Z=(k,re,oe=new I)=>{let ye=de+(ge-de)*re,Le=-2.3-.95*re*re+.24*Math.sin(Math.PI*Math.min(1,re*1.4))*(1-re);return oe.set(k*pe(re),ye,Le+xe*k*k)},Se=new I(0,.22,1).normalize(),be=[],Ie=26;for(let k=0;k<=Ie;k++)be.push(Z(1,.005+k/Ie*.99));for(let k=1;k<12;k++){let re=1-k/12*2,oe=Z(re,1);oe.y+=.05*(1-re*re),be.push(oe)}for(let k=Ie;k>=0;k--)be.push(Z(-1,.005+k/Ie*.99));for(let k=1;k<8;k++){let re=-1+k/8*2,oe=Z(re,0);oe.y-=.04*(1-re*re),be.push(oe)}let Xe=new Wn(be,!0,"centripetal"),Ee=f(new G(Zi(n,Xe,{segments:240,radialSegments:14,rx:.21,ry:.115,closed:!0,thicknessAxis:Se}),r));Ee.name="studio-chair-back-frame";let ot=[];for(let k=0;k<=Ie;k++)ot.push(Z(.93,.03+k/Ie*.94));for(let k=1;k<12;k++)ot.push(Z(.93-k/12*1.86,.97));for(let k=Ie;k>=0;k--)ot.push(Z(-.93,.03+k/Ie*.94));for(let k=1;k<8;k++)ot.push(Z(-.93+k/8*1.86,.03));f(new G(Zi(n,new Wn(ot,!0,"centripetal"),{segments:220,radialSegments:8,rx:.035,ry:.06,closed:!0,thicknessAxis:Se}),a),i,!1).position.z=-.04;let O=new G(tm(n,(k,re,oe)=>{let ye=(k*2-1)*.95,Le=.02+re*.96;Z(ye,Le,oe),oe.z-=.08*(1-ye*ye)*Math.sin(Math.PI*Le)},{segU:26,segV:34,uvScale:[40,52],zones:8,zoneAxis:"v"}),h);O.name="studio-chair-mesh-back",O.renderOrder=2,i.add(O);let Ze=new wt;Ze.name="studio-chair-spine",i.add(Ze);for(let k of[-1,1]){let re=Z(k*.62,0);f(new G(Zi(n,g([[re.x,re.y-.05,re.z-.06],[k*.62,4.62,-2.32],[k*.34,4.12,-2.28],[0,3.98,-2.05]]),{segments:26,radialSegments:12,rx:.2,ry:.13,thicknessAxis:new I(0,.3,1),taper:oe=>[1-.15*oe,1]}),r),Ze);for(let oe of[.1,-.22]){let ye=f(new G(n(new pt(.05,.05,.05,6)),d),Ze,!1);ye.rotation.x=Math.PI/2-.2,ye.position.set(re.x*.98,re.y+oe,re.z-.17)}}let it=f(new G(Zi(n,g([[0,3.98,-2.18],[0,3.97,-1.6],[0,3.99,-.95]]),{segments:12,radialSegments:12,rx:.36,ry:.15,thicknessAxis:_}),r),Ze);it.name="studio-chair-yoke",f(new G(Ji(n,1.25,.34,.62,{radius:.13,puff:.05,bulge:.06,wrinkle:0,segs:4}),r),Ze).position.set(0,3.99,-2.12);for(let k of[-.36,-.12,.12,.36])f(new G(n(new pt(.045,.045,.04,6)),d),Ze,!1).position.set(k,4.18,-1.35);let y=new wt;y.name="studio-chair-lumbar",i.add(y);let Y=.14,Q=[];for(let k=0;k<=16;k++){let re=-.98+k/16*1.96,oe=Z(re,Y);oe.z-=.24,Q.push(oe)}f(new G(Zi(n,new Wn(Q),{segments:48,radialSegments:10,rx:.16,ry:.06,thicknessAxis:Se}),a),y);let he=new Ii;he.moveTo(0,-.34),he.bezierCurveTo(.34,-.4,.58,-.22,.56,.04),he.bezierCurveTo(.54,.34,.24,.46,0,.38),he.bezierCurveTo(-.22,.3,-.3,.1,-.26,-.08),he.bezierCurveTo(-.22,-.26,-.14,-.32,0,-.34);let Ae=n(new ri(he,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.04,bevelSegments:3,curveSegments:18}));Ae.center();let Re=new Nt,K=new I,fe=new I;for(let k of[-1,1]){let re=Z(k*.42,Y+.03);K.set(1,0,0),fe.crossVectors(Se,K).normalize(),Re.makeBasis(K,fe,Se);let oe=f(new G(Ae,r),y);oe.quaternion.setFromRotationMatrix(Re),oe.scale.set(k,1,1),oe.position.copy(re).addScaledVector(Se,-.15);let ye=new pt(.17,.17,.12,28),Le=f(new G(n(ye),o),y);Le.quaternion.setFromRotationMatrix(Re),Le.rotateX(Math.PI/2),Le.position.copy(re).addScaledVector(Se,-.4);let ke=f(new G(n(new pt(.09,.09,.125,20)),l),y,!1);ke.quaternion.copy(Le.quaternion),ke.position.copy(Le.position).addScaledVector(Se,-.005)}for(let k of[-1,1]){f(new G(Zi(n,g([[k*.5,3.99,-1.92],[k*1.8,3.94,-1.86],[k*2.74,4.06,-1.62],[k*2.98,4.62,-1.3]]),{segments:30,radialSegments:12,rx:.2,ry:.13,thicknessAxis:_}),r));let re=f(new G(Zi(n,g([[k*2.98,4.56,-1.32],[k*3.04,5.4,-1.02],[k*3.08,6.3,-.62]]),{segments:20,radialSegments:14,rx:.2,ry:.12,thicknessAxis:m}),r));re.name="studio-chair-arm-post";let oe=f(new G(Ji(n,.08,.36,.16,{radius:.035,puff:0,bulge:.2,wrinkle:0,segs:3}),o));oe.position.set(k*3.22,5.86,-.8),oe.rotation.x=.4,f(new G(n(new pt(.22,.24,.12,22)),a)).position.set(k*3.08,6.36,-.56),f(new G(n(new un(.82,.1,2.45,3,.04)),r)).position.set(k*3.08,6.45,-.18);let ke=f(new G(Ji(n,.92,.24,2.62,{radius:.11,puff:-.04,bulge:.03,wrinkle:0,segs:6}),o));ke.name="studio-chair-arm-pad",ke.position.set(k*3.08,6.6,-.15),ke.rotation.y=k*-.05}return{group:i,seat:lt,backMembrane:O}}function rm(n,{side:e=1,height:t=16.9,topY:i=6,baseZ:s=1.05,outerX:r=7.75,openInnerX:a=5.95,closedInnerX:o=.04,pleats:c=11,segX:l=72,segY:u=34,material:d,ringMaterial:h,ringCount:f=10,rodY:g=6.15}={}){let _=new wt;_.name=e>0?"studio-curtain-right":"studio-curtain-left";let m=n(new Gt(1,1,l,u)),p=m.attributes.position,M=m.attributes.uv,x=new G(m,d);x.name="studio-curtain-panel",x.renderOrder=3,x.frustumCulled=!1,_.add(x);let v=[],w=n(new Vr(.14,.026,8,18));for(let S=0;S<f;S++){let A=new G(w,h);A.rotation.y=Math.PI/2,_.add(A),v.push(A)}let b="";function R(S=0,A=0,D=1){let U=Math.min(1,Math.max(0,S)),W=U*U*(3-2*U),$=a+(o-a)*W,N=Math.abs(r-$),H=.1+.34*Math.min(1,Math.max(0,1-N/7.7)),se=.07*D*(1-.55*W);for(let L=0;L<p.count;L++){let ae=M.getX(L),J=M.getY(L),ee=e>0?ae:1-ae,le=1-J,Pe=ee*c*Math.PI*2,Ne=pi.smoothstep(le,0,.05),ut=.78+.34*le,Je=H*ut*(.5-.5*Math.cos(Pe))*(.55+.45*Ne),lt=Math.sin(A*.85+ee*4.2+e*1.3)*Math.pow(le,1.7),de=Math.sin(A*1.9+ee*11+le*3)*.18*Math.pow(le,2.2),ge=e*($+(r-$)*ee)+e*se*.35*Math.pow(le,2)*Math.sin(A*.62+ee*2.4),Te=i-le*t+.05*Math.sin(Pe)*Math.pow(le,6),Ke=s+Je+se*(lt+de);p.setXYZ(L,ge,Te,Ke)}p.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox();for(let L=0;L<v.length;L++){let ae=v.length===1?.5:L/(v.length-1);v[L].position.set(e*($+(r-$)*ae),g,s)}return{innerX:$,amp:H}}return R(0,0),{group:_,mesh:x,rings:v,rebuild:R,update({closure:S=0,time:A=0,breeze:D=1}={}){let U=`${S.toFixed(4)}:${D>0?A.toFixed(2):"still"}`;U!==b&&(b=U,R(S,A,D))}}}function om(n){function e(g,_,m,p=!0,M=!0){let x=new Uint8Array(g*_*4);for(let w=0;w<_;w++)for(let b=0;b<g;b++){let R=b/g,S=w/_,A=Math.sin(b*127.1+w*311.7)*43758.5453,D=A-Math.floor(A),U=m(R,S,b,w,D),W=(w*g+b)*4;x[W]=U[0],x[W+1]=U[1],x[W+2]=U[2],x[W+3]=U[3]}let v=n(new Zs(x,g,_,fi));return v.wrapS=v.wrapT=p?Wi:si,M&&(v.colorSpace=qt),v.minFilter=p?Ui:xn,v.magFilter=xn,v.generateMipmaps=p,v.needsUpdate=!0,v}let t=e(512,128,(g,_,m,p,M)=>{let x=Math.sin(g*5.2+_*2.8)*.026+Math.sin(g*12.4+_*6.5)*.008,v=Math.sin((_+x)*152+Math.sin(g*14+_*10)*1.7),b=234+Math.sin((_+x)*32+Math.sin(g*4.2)*1.15)*5.2+v*2.4+(M-.5)*5.5,R=Math.hypot((g-.68)*3.4,(_-.46)*.92);R<.22&&(b-=(1-R/.22)*(7+3.5*Math.sin(R*88)));let S=Math.max(180,Math.min(255,Math.round(b)));return[S,Math.round(S*.98),Math.round(S*.95),255]}),i=e(256,256,(g,_,m,p,M)=>{let x=Math.sin((m+p)*.95)*6+Math.sin((m-p)*.95)*5,v=(M-.5)*20,w=Math.max(165,Math.min(250,Math.round(218+x+v)));return[w,w,Math.min(255,w+2),255]});i.repeat.set(6,4);let s=e(256,256,(g,_,m,p,M)=>{let x=Math.sin(g*Math.PI*4)*Math.cos(_*Math.PI*4)*4,v=Math.max(210,Math.min(255,Math.round(240+x+(M-.5)*11)));return[v,v,Math.round(v*.99),255]});s.repeat.set(5,4);let r=e(128,128,(g,_,m,p,M)=>{let x=Math.sin(m*Math.PI*.5)*6.5,v=Math.sin(p*Math.PI*.5)*6.5,w=Math.max(195,Math.min(255,Math.round(230+x+v+(M-.5)*8)));return[w,w,Math.round(w*.98),255]});r.repeat.set(8,8);let a=e(128,128,(g,_,m,p,M)=>{let x=Math.sin(_*380)*2.5,v=Math.max(218,Math.min(255,Math.round(244+x+(M-.5)*10)));return[v,v,Math.round(v*.98),255]}),o=e(128,128,(g,_)=>{let m=(g-.5)*2,p=(_-.5)*2,M=Math.min(1,Math.hypot(m,p)),x=Math.pow(1-M*M,2.35);return[18,14,10,Math.round(x*255)]},!1,!1),c=e(128,128,(g,_,m,p,M)=>{let x=0;for(let b=0;b<3;b+=1){let R=Math.sin((b+1)*12.9898+Math.floor(m/9)*78.233)*43758.5453%1,S=m%9/9-Math.abs(R),A=p%9/9-Math.abs(R*7.31%1),D=Math.hypot(S,A);x+=Math.max(0,1-Math.abs(D-.32)*7.5)}let v=Math.sin(m*2.3+Math.sin(p*1.7)*2)*.5+.5,w=Math.max(150,Math.min(255,Math.round(206+x*16+v*9+(M-.5)*26)));return[w,Math.round(w*.985),Math.round(w*.965),255]});c.repeat.set(5,5);let l=e(128,128,(g,_,m,p,M)=>{let x=m%16/16,v=p%12/12,w=Math.abs(x-.5)*2,b=Math.cos((v+w*.5)*Math.PI*2)*.5+.5,R=Math.min(1,Math.abs(x-.5)*2.4),S=Math.max(140,Math.min(255,Math.round(190+b*46-R*R*22+(M-.5)*12)));return[S,S,S,255]});l.repeat.set(6,6);let u=e(64,64,(g,_,m,p)=>{let M=Math.abs(m%8/8-.5)*2,x=Math.abs(p%8/8-.5)*2,v=Math.max(1-M*1.55,1-x*1.55),w=Math.max(0,Math.min(1,v*1.6)),b=Math.round(150+v*90);return[b,b,b,Math.round(70+w*185)]},!0,!1);u.repeat.set(26,30);let d=e(48,48,(g,_,m,p)=>{let M=m%6/6,x=p%4/4,v=Math.max(0,1-Math.abs(M-.5)*3.2),w=Math.max(0,1-Math.abs(x-.5)*4.4),b=Math.max(v,w*.85),R=v>.75?26:0,S=Math.round(118+b*96+R);return[S,S,Math.min(255,S+4),Math.round(40+Math.min(1,b*1.5)*215)]},!0,!1),h=e(128,128,(g,_,m,p,M)=>{let x=Math.sin(m*Math.PI*.5)*.5+.5,v=Math.sin(p*Math.PI*.5)*.5+.5,w=Math.max(0,Math.sin(p*.21+Math.sin(m*.05)*3))*.35,b=Math.min(1,x*.55+v*.55+w),R=Math.round(232+b*20+(M-.5)*6);return[R,R,Math.round(R*.985),Math.round(150+b*105)]},!0,!0);h.repeat.set(14,18);let f=e(128,64,(g,_,m,p,M)=>{let x=g*8%1,v=236,w=226,b=208;x>.12&&x<.22?(v=176,w=92,b=58):x>.3&&x<.33&&(v=52,w=58,b=72);let R=Math.sin(p*Math.PI*.5)*6+(M-.5)*10;return[Math.max(0,Math.min(255,Math.round(v+R))),Math.max(0,Math.min(255,Math.round(w+R))),Math.max(0,Math.min(255,Math.round(b+R))),255]});return{wood:t,felt:i,plaster:s,linen:r,paper:a,contactShadow:o,boucle:c,knit:l,weave:u,pellicle:d,voile:h,stripe:f}}function uh(n,e){let t=e.indexOf(Math.max(...e)),i=n.attributes.position,s=n.attributes.normal,r=n.attributes.uv;if(!i||!s||!r)return n;for(let a=0;a<i.count;a++){let o=[i.getX(a),i.getY(a),i.getZ(a)],c=[Math.abs(s.getX(a)),Math.abs(s.getY(a)),Math.abs(s.getZ(a))],l=c.indexOf(Math.max(...c)),u=[0,1,2].find(d=>d!==t&&d!==l)??(t+1)%3;r.setXY(a,o[t]/Math.max(.05,e[t])+.5,o[u]/Math.max(.05,e[u])+.5)}return r.needsUpdate=!0,n}function am(n,e){let t=n(new Gt(1,1));return t.rotateX(-Math.PI/2),function(s,r,a,o,c,l,u=.28,d=0){let h=n(new Dn({map:e,transparent:!0,opacity:u,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),f=new G(t,h);return f.name="studio-contact-shadow",f.position.set(r,a+.002,o),f.rotation.y=d,f.scale.set(c,1,l),f.renderOrder=1,s.add(f),f}}function lm(n){let e=new wt;e.name="studio-volumetric-beams";let t={uTime:{value:0},uIntensity:{value:1},uFocusFade:{value:1},uColor:{value:new We("#fff0ce")}},i=n(new Xn({uniforms:t,transparent:!0,depthWrite:!1,blending:la,blendEquation:Ni,blendSrc:Kr,blendDst:Jr,blendEquationAlpha:Ni,blendSrcAlpha:ca,blendDstAlpha:Jr,side:qn,vertexShader:`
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
    `})),s=n(new Gt(3.8,12.5,1,1)),r=[{pos:[-5.6,3.8,-1.65],rot:[.06,.18,-.68],scale:[1,1,1]},{pos:[-4.8,3.4,.45],rot:[-.08,-.14,-.66],scale:[.85,.96,1]},{pos:[-5.2,4.1,-.65],rot:[.28,.42,-.67],scale:[.92,1.02,1]}];for(let a of r){let o=new G(s,i);o.position.set(...a.pos),o.rotation.set(...a.rot),o.scale.set(...a.scale),o.renderOrder=4,e.add(o)}return{group:e,update({time:a=0,evening:o=!1,lampOn:c=!0,focusMix:l=0,sunlight:u=1}){t.uTime.value=a;let d=.42*(.15+.85*Math.min(1,Math.max(0,u))),h=o?c?.22:.05:d;t.uIntensity.value=h,t.uFocusFade.value=Math.max(0,1-l*1.25),t.uColor.value.set(o?"#ffd394":"#f7e6c4"),e.visible=t.uFocusFade.value>.01}}}function cm(n,e){let t=new wt;t.name="studio-lamp";let i=n(new tt({color:"#b6a995",roughness:.34,metalness:.74})),s=n(new tt({color:"#7b5c42",roughness:.58,metalness:.05})),r=[new Me(0,0),new Me(.275,0),new Me(.285,.012),new Me(.278,.03),new Me(.165,.036),new Me(.155,.022),new Me(0,.022)],a=new G(n(new ms(r,48)),i);a.castShadow=e,a.receiveShadow=e,t.add(a);let o=[new Me(0,.022),new Me(.158,.022),new Me(.162,.044),new Me(.132,.062),new Me(.042,.072),new Me(.032,.145),new Me(0,.145)],c=new G(n(new ms(o,40)),s);c.castShadow=e,c.receiveShadow=e,t.add(c);let l=new Wn([new I(-.04,.12,-.02),new I(-.07,.86,-.04),new I(-.05,1.54,-.02),new I(.02,1.86,.02)]),u=new G(n(new Xi(l,32,.0155,14,!1)),i);u.castShadow=e,t.add(u);let d=new G(n(new pt(.026,.026,.062,20)),i);d.rotation.z=Math.PI/2,d.position.set(.02,1.86,.02),t.add(d);let h=new Wn([new I(-.12,1.89,-.03),new I(.02,1.86,.02),new I(.24,1.81,.11)]),f=new G(n(new Xi(h,20,.0115,12,!1)),i);f.castShadow=e,t.add(f);let g=new G(n(new pt(.018,.018,.068,16)),s);g.rotation.z=Math.PI/2-.16,g.position.set(-.14,1.895,-.038),t.add(g);let _=new wt;_.position.set(.25,1.79,.12),_.rotation.z=-.14,_.rotation.x=.1,t.add(_);let m=n(new wn({color:"#dfd6c7",roughness:.42,metalness:.02,transmission:.2,thickness:.12,clearcoat:.24,clearcoatRoughness:.28,emissive:new We("#ebd3ad"),emissiveIntensity:.16,side:qn})),p=[new Me(.052,.115),new Me(.098,.108),new Me(.168,.032),new Me(.248,-.082),new Me(.308,-.185),new Me(.314,-.196),new Me(.302,-.198),new Me(.24,-.086),new Me(.16,.028),new Me(.09,.102)],M=new G(n(new ms(p,48)),m);M.castShadow=e,M.receiveShadow=e,_.add(M);let x=n(new tt({color:"#f5ede0",roughness:.5,emissive:new We("#ffd99c"),emissiveIntensity:.42,side:qn})),v=new G(n(new qo(.288,.27,40,1,!0)),x);v.position.y=-.052,_.add(v);let w=[new Me(0,.136),new Me(.022,.136),new Me(.02,.118),new Me(.068,.115),new Me(.072,.106),new Me(0,.106)],b=new G(n(new ms(w,32)),i);_.add(b);let R=n(new tt({color:"#fff6e4",roughness:.28,emissive:new We("#ffcb7d"),emissiveIntensity:.95})),S=new G(n(new Ti(.072,20,16)),R);S.scale.set(1,.88,1),S.position.set(0,-.055,0),_.add(S);let A=new wt;A.position.set(-.08,-.06,.06),_.add(A);let D=new G(n(new pt(.0042,.0042,.3,8)),i);D.position.y=-.15,A.add(D);let U=new G(n(new Ti(.019,14,12)),i);U.scale.set(.82,1.42,.82),U.position.y=-.31,A.add(U);let W=0;return{group:t,hitMeshes:[a,c,u,f,M,b,S,U],pullChain(){W=1},setLit({lampOn:$=!0,evening:N=!1}){m.emissiveIntensity=$?N?.46:.16:0,x.emissiveIntensity=$?N?.95:.42:0,R.emissiveIntensity=$?N?1.85:.95:0,R.color.set($?"#fff6e4":"#c8c4bc")},update({time:$=0,dt:N=.016}){W=Math.max(0,W-N*2.2);let H=Math.sin($*14)*W*.2;A.rotation.z=H,A.position.y=-.06-Math.sin(W*Math.PI)*.048}}}function hm(n,e=!0,t=null){let i=new wt;i.name="studio-rubiks-cube";let s=.186,r=.1802,a=(s*2+r)/2,o=new wt;o.name="studio-rubiks-spinner",i.add(o);let c=new wt;c.position.y=a,o.add(c);let l=72,u=new Float32Array(l*3),d=new Float32Array(l*4),h=["#ffffff","#ffd23a","#e8352c","#ff8a1e","#22a35a","#2f6fe0"].map(C=>new We(C)),f=new Float32Array(l*3);for(let C=0;C<l;C++){let z=C/l*Math.PI*2*3;d[C*4]=z,d[C*4+1]=.55+C*.618%1*.65,d[C*4+2]=(C*.381+.2)%1*2-1,d[C*4+3]=.6+C*.754%1*.8;let j=h[C%h.length];f[C*3]=j.r,f[C*3+1]=j.g,f[C*3+2]=j.b}let g=n(new nn);g.setAttribute("position",new gt(u,3)),g.setAttribute("aSeed",new gt(d,4)),g.setAttribute("aColor",new gt(f,3));let _={uProgress:{value:0},uPixelRatio:{value:1}},m=n(new Xn({uniforms:_,transparent:!0,depthWrite:!1,blending:la,blendEquation:Ni,blendSrc:Kr,blendDst:ha,blendEquationAlpha:Ni,blendSrcAlpha:ca,blendDstAlpha:Jr,vertexShader:`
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
    `})),p=new Ho(g,m);p.name="studio-rubiks-sparkles",p.frustumCulled=!1,p.visible=!1,p.renderOrder=6,i.add(p);let M=n(new tt({color:"#181b22",roughness:.44,metalness:.68})),x=n(new tt({color:"#c4a26a",roughness:.3,metalness:.85})),v=new wt;v.name="studio-rubiks-core";let w=new G(n(new Ti(.185,22,18)),M);v.add(w);let b=n(new pt(.022,.022,s*2.02,12)),R=n(new pt(.044,.044,.024,14));for(let C of[[0,0,0],[Math.PI/2,0,0],[0,0,Math.PI/2]]){let z=new G(b,M);z.rotation.set(C[0],C[1],C[2]),v.add(z);for(let j of[-1,1]){let ce=new G(R,x);ce.rotation.set(C[0],C[1],C[2]),C[0]!==0?ce.position.z=j*s*.62:C[2]!==0?ce.position.x=j*s*.62:ce.position.y=j*s*.62,v.add(ce)}}c.add(v);let S=n(new wn({color:"#14161b",bumpMap:t||null,bumpScale:t?.0012:0,roughness:.33,metalness:.04,clearcoat:.34,clearcoatRoughness:.26,reflectivity:.55})),A=n(new un(r,r,r,4,.025)),D={white:"#f2f0e8",yellow:"#ecc014",red:"#bc2020",orange:"#e46012",green:"#14803a",blue:"#164fad"},U={};for(let[C,z]of Object.entries(D))U[C]=n(new wn({color:z,bumpMap:t||null,bumpScale:t?7e-4:0,roughness:.16,metalness:.02,clearcoat:.94,clearcoatRoughness:.08,ior:1.52,reflectivity:.68}));let W=.144,$=.0062,N=n(new un(W,W,$,3,.019)),H=n(new Gt(W+.008,W+.008)),se=n(new tt({color:"#0b0c10",roughness:.58,metalness:.06})),L=n(new Vr(.026,.0032,8,20)),ae=n(new tt({color:"#9aa3b2",roughness:.35,metalness:.55})),J=[{n:[0,1,0],color:"white"},{n:[0,-1,0],color:"yellow"},{n:[0,0,1],color:"red"},{n:[0,0,-1],color:"orange"},{n:[-1,0,0],color:"green"},{n:[1,0,0],color:"blue"}],ee=new wt;ee.name="studio-rubiks-cubies";let le=new wt;le.name="studio-rubiks-turn-pivot",c.add(ee),c.add(le);let Pe=[],Ne=[],ut=[];for(let C=-1;C<=1;C++)for(let z=-1;z<=1;z++)for(let j=-1;j<=1;j++){if(C===0&&z===0&&j===0)continue;let ce=new wt;ce.name=`cubie-${C}_${z}_${j}`,ce.position.set(C*s,z*s,j*s);let we={grid:[C,z,j],home:[C,z,j],node:ce},He=new G(A,S);He.castShadow=e,He.receiveShadow=e,He.userData.cubieEntry=we,ce.add(He),Ne.push(He);for(let dt of J){let[St,Mt,pn]=dt.n;if(St*C+Mt*z+pn*j<=0)continue;let Ot=new wt;Ot.position.set(St*(r/2),Mt*(r/2),pn*(r/2)),St===1?Ot.rotation.y=Math.PI/2:St===-1?Ot.rotation.y=-Math.PI/2:Mt===1?Ot.rotation.x=-Math.PI/2:Mt===-1?Ot.rotation.x=Math.PI/2:pn===-1&&(Ot.rotation.y=Math.PI);let jt=new G(H,se);jt.position.z=5e-4,Ot.add(jt);let rn=new G(N,U[dt.color]);if(rn.position.z=$*.42,rn.castShadow=e,rn.receiveShadow=e,rn.userData.cubieEntry=we,rn.userData.initialNormal=new I(St,Mt,pn),rn.userData.color=dt.color,Ot.add(rn),Ne.push(rn),ut.push(rn),C===0&&z===1&&j===0&&dt.color==="white"){let In=new G(L,ae);In.position.z=$*.95,Ot.add(In)}ce.add(Ot)}ee.add(ce),Pe.push(we)}let Je=[new I(1,0,0),new I(0,1,0),new I(0,0,1)],lt=["x","y","z"],de=new xi,ge=new Nt,Te=new I,Ke=new I;function Ve([C,z,j],ce,we){return ce===0?[C,-we*j,we*z]:ce===1?[we*j,z,-we*C]:[-we*z,we*C,j]}function rt(C,z,j){de.setFromAxisAngle(Je[z],j*(Math.PI/2));for(let ce of C){ce.grid=Ve(ce.grid,z,j),ce.node.quaternion.premultiply(de),ge.makeRotationFromQuaternion(ce.node.quaternion);let we=ge.elements;for(let He of[0,1,2,4,5,6,8,9,10])we[He]=Math.round(we[He]);ce.node.quaternion.setFromRotationMatrix(ge),ce.node.position.set(ce.grid[0]*s,ce.grid[1]*s,ce.grid[2]*s)}}let je=[];function pe(C,z,j){let ce=Pe.filter(we=>we.grid[C]===z);rt(ce,C,j),je.push({axis:C,layer:z,dir:j})}pe(0,1,-1),pe(1,1,-1),pe(0,1,1),pe(2,1,-1),pe(1,1,1),pe(0,-1,1);let xe=[{axis:1,layer:1,dir:-1},{axis:0,layer:1,dir:-1},{axis:2,layer:1,dir:-1},{axis:1,layer:1,dir:1},{axis:0,layer:-1,dir:1},{axis:2,layer:-1,dir:1},{axis:1,layer:-1,dir:1},{axis:0,layer:1,dir:1}],Z=0,Se=[],be=[],Ie=null,Xe=0,Ee={solving:!1,done:0,total:0,celebrate:0},ot=0,O=0,Ze=.3,it=.11,P=32,y=new I,Y=new I,Q=new I,he=new I,Ae=new xi;function Re(){if(Ie||Se.length===0)return;let C=Se.shift(),z=Pe.filter(j=>j.grid[C.axis]===C.layer);le.rotation.set(0,0,0);for(let j of z)le.add(j.node);Ie={axis:C.axis,layer:C.layer,dir:C.dir,duration:C.duration||Ze,solve:!!C.solve,subset:z,elapsed:0}}function K(){if(!Ie)return;let{subset:C,axis:z,dir:j}=Ie;for(let we of C)ee.add(we.node);le.rotation.set(0,0,0),rt(C,z,j),c.position.y=a,c.rotation.set(0,0,0);let ce=Ie.solve;Ie=null,ce&&Ee.solving&&(Ee.done+=1,Ee.done>=Ee.total&&(Ee.solving=!1,je.length=0,be.length=0,ot=o.rotation.y,O=Math.ceil(ot/(Math.PI*2)+.75)*Math.PI*2,Ee.celebrate=1e-6))}function fe(C,z,j,{record:ce=!0,duration:we=Ze,log:He=!0}={}){return Ee.solving||Ee.celebrate>0||Se.length>=P||![0,1,2].includes(C)||![-1,0,1].includes(z)||j!==1&&j!==-1?!1:(Se.push({axis:C,layer:z,dir:j,duration:we}),He&&je.push({axis:C,layer:z,dir:j}),ce&&(be.push({axis:C,layer:z,dir:j}),be.length>200&&be.shift(),Xe+=1),Ie||Re(),!0)}function k(C){let z=Math.abs(C.x),j=Math.abs(C.y),ce=Math.abs(C.z);return z>=j&&z>=ce?{axis:0,sign:C.x>=0?1:-1,strength:z}:j>=z&&j>=ce?{axis:1,sign:C.y>=0?1:-1,strength:j}:{axis:2,sign:C.z>=0?1:-1,strength:ce}}function re(C,z){return c.updateWorldMatrix(!0,!1),z.copy(C),c.worldToLocal(z)}function oe(C,z){return c.updateWorldMatrix(!0,!1),c.getWorldQuaternion(Ae),z.copy(C).applyQuaternion(Ae.invert())}function ye(C,z){return c.updateWorldMatrix(!0,!1),c.getWorldQuaternion(Ae),z.copy(C).applyQuaternion(Ae)}function Le(C){if(C?.object?.userData?.initialNormal&&C.object.userData.cubieEntry&&!Ie){Ke.copy(C.object.userData.initialNormal).applyQuaternion(C.object.userData.cubieEntry.node.quaternion);let{axis:j,sign:ce}=k(Ke),we=C.altKey?ce:-ce;return{axis:j,layer:ce,dir:we}}if(C?.point){re(C.point,Te);let{axis:j,sign:ce}=k(Te),we=C.altKey?ce:-ce;return{axis:j,layer:ce,dir:we}}let z=xe[Z%xe.length];return Z+=1,z}function ke(C,z,j=null){re(C,Te);let ce=k(Te),we=new I;if(we.setComponent(ce.axis,ce.sign),re(z,Y),Q.copy(Y).sub(Te),Q.addScaledVector(we,-Q.dot(we)),Q.length()<s*.12)return null;let He=k(Q);if(He.axis===ce.axis)return null;let dt=new I;dt.setComponent(He.axis,He.sign),he.crossVectors(we,dt);let St=k(he),Mt=j?.userData?.cubieEntry||null,pn=Mt?Mt.grid[St.axis]:Math.max(-1,Math.min(1,Math.round(Te.getComponent(St.axis)/s)));return{axis:St.axis,layer:pn,dir:St.sign}}function Qe(){let C=new Map;for(let z of ut){Ke.copy(z.userData.initialNormal).applyQuaternion(z.userData.cubieEntry.node.quaternion);let{axis:j,sign:ce}=k(Ke),we=`${j}:${ce}`,He=C.get(we);if(He&&He!==z.userData.color)return!1;C.set(we,z.userData.color)}return C.size===6}function X(){for(;Ie;)K(),Re();Se.length=0,be.length=0,je.length=0,Xe=0,Ee.solving=!1,Ee.done=0,Ee.total=0,Ee.celebrate=0,o.rotation.set(0,0,0),o.position.y=0,p.visible=!1;for(let C of Pe)ee.add(C.node),C.grid=[...C.home],C.node.quaternion.identity(),C.node.position.set(C.grid[0]*s,C.grid[1]*s,C.grid[2]*s);le.rotation.set(0,0,0),c.position.y=a,c.rotation.set(0,0,0)}function Ce(){let C=[];for(let j=je.length-1;j>=0;j-=1){let ce=je[j],we={axis:ce.axis,layer:ce.layer,q:-ce.dir},He=C[C.length-1];He&&He.axis===we.axis&&He.layer===we.layer?(He.q=((He.q+we.q)%4+4)%4,He.q===3&&(He.q=-1),He.q===0&&C.pop()):C.push(we)}let z=[];for(let j of C)j.q===2?z.push({axis:j.axis,layer:j.layer,dir:1},{axis:j.axis,layer:j.layer,dir:1}):z.push({axis:j.axis,layer:j.layer,dir:j.q>0?1:-1});return z}function _e(){if(Ee.solving||Ee.celebrate>0)return!1;for(;Ie;)K(),Re();Se.length=0;let C=Ce();if(!C.length)return je.length=0,be.length=0,Qe()?(ot=o.rotation.y,O=Math.ceil(ot/(Math.PI*2)+.75)*Math.PI*2,Ee.celebrate=1e-6,!0):!1;let z=Math.max(.085,Math.min(.24,5.2/C.length));for(let j of C)Se.push({...j,duration:z,solve:!0});return Ee.solving=!0,Ee.done=0,Ee.total=C.length,Re(),!0}let Ge=7;function Ue(){return Ge=(Ge*1103515245+12345)%2147483648,Ge/2147483648}return{group:i,assembly:c,turnPivot:le,hitMeshes:Ne,cubieCount:Pe.length,pitch:s,halfHeight:a,isTwisting:()=>!!(Ie||Se.length>0||Ee.solving||Ee.celebrate>0),getSolveProgress:()=>({solving:Ee.solving,done:Ee.done,total:Ee.total,celebrating:Ee.celebrate>0}),solve:_e,isSolved:Qe,getMoveCount:()=>Xe,getCubieGrids:()=>Pe.map(C=>[...C.grid]),getCenterWorld(C=new I){return c.updateWorldMatrix(!0,!1),c.getWorldPosition(C)},faceNormalWorldAt(C,z=new I){re(C,Te);let{axis:j,sign:ce}=k(Te);return y.set(0,0,0).setComponent(j,ce),ye(y,z).normalize()},twist(C=null){let z=Le(C);return fe(z.axis,z.layer,z.dir)},twistMove(C,z,j){return fe(C,z,j)},twistFromDrag(C,z,j=null){let ce=ke(C,z,j);return ce?fe(ce.axis,ce.layer,ce.dir):!1},resolveDragMove:ke,twistNotation(C,z=!1,j=null){let ce=String(C||"").toUpperCase(),we={R:new I(1,0,0),L:new I(-1,0,0),U:new I(0,1,0),D:new I(0,-1,0),F:new I(0,0,1),B:new I(0,0,-1)}[ce];if(!we)return!1;let He=j?we.clone().applyQuaternion(j):we.clone();oe(He,y);let{axis:dt,sign:St}=k(y),Mt=(z?1:-1)*St;return fe(dt,St,Mt)},undo(){let C=be.pop();if(!C)return!1;if(Se.length>=P)return be.push(C),!1;Xe=Math.max(0,Xe-1);let z=fe(C.axis,C.layer,-C.dir,{record:!1,log:!1});return z&&je.pop(),z},scramble(C=20){if(Ie||Se.length||Ee.solving||Ee.celebrate>0)return!1;be.length=0,Xe=0;let z=-1;for(let j=0;j<C;j+=1){let ce=Math.floor(Ue()*3);ce===z&&(ce=(ce+1+Math.floor(Ue()*2))%3),z=ce;let we=Ue()<.5?-1:1,He=Ue()<.5?-1:1;fe(ce,we,He,{record:!1,duration:it})}return!0},reset:X,update({dt:C=1/60,instant:z=!1}={}){if(!Ie&&Se.length>0&&Re(),Ee.solving&&!z&&(o.rotation.y+=C*.85,o.position.y=Math.min(.06,o.position.y+C*.25)),Ee.celebrate>0)if(z)Ee.celebrate=0,o.rotation.y=0,o.position.y=0,p.visible=!1;else{Ee.celebrate=Math.min(1,Ee.celebrate+C/1.25);let St=Ee.celebrate;p.visible=St<1,_.uProgress.value=St;let Mt=1-Math.pow(1-St,3);o.rotation.y=ot+(O-ot)*Mt,o.position.y=.06*(1-St)+Math.sin(St*Math.PI)*.16,St>=1&&(Ee.celebrate=0,o.rotation.y=0,o.position.y=0,p.visible=!1)}if(!Ie)return;if(z){for(;Ie;)K(),Re();return}Ie.elapsed+=Math.max(0,C);let j=Math.min(1,Ie.elapsed/Ie.duration),ce=1-Math.pow(1-j,3),we=Math.sin(j*Math.PI)*Math.sin(j*Math.PI*2)*.042*(1-j),He=Ie.dir*(Math.PI/2)*(ce+we);le.rotation.set(0,0,0),le.rotation[lt[Ie.axis]]=He;let dt=Math.sin(j*Math.PI);c.position.y=a+dt*.008,c.rotation.z=dt*Ie.dir*.01,j>=1&&(K(),Re())}}}var zd=1024,dh=zd*.5,vt=512,fh=vt*.5,oo=vt/zd,Aa=zd/vt,Nd=207,Ud=213,Fd=222,Bd=71;function ao(n){return n<=0?0:n>=255?255:n+.5|0}function Od(n,e,t){let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}function um(n,e,t,i,s,r,a,o,c=48){let l=2/r,u=a*Math.PI/180,d=o*Math.PI/180;n.beginPath();for(let h=0;h<=c;h+=1){let f=u+(d-u)*h/c,g=Math.cos(f),_=Math.sin(f),m=e+Math.sign(g)*Math.pow(Math.abs(g),l)*i,p=t+Math.sign(_)*Math.pow(Math.abs(_),l)*s;h===0?n.moveTo(m,p):n.lineTo(m,p)}}function a2(n,e,t,i,s,r){let a=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+a,t),n.lineTo(e+i-a,t),n.quadraticCurveTo(e+i,t,e+i,t+a),n.lineTo(e+i,t+s-a),n.quadraticCurveTo(e+i,t+s,e+i-a,t+s),n.lineTo(e+a,t+s),n.quadraticCurveTo(e,t+s,e,t+s-a),n.lineTo(e,t+a),n.quadraticCurveTo(e,t,e+a,t),n.closePath()}function l2(n,e,t,i){n.save(),e.save(),n.lineCap="round",n.lineJoin="round",e.lineCap="round",e.lineJoin="round";let s=218,r=208,a=4.2;n.strokeStyle="rgba(255, 255, 255, 0.88)",n.lineWidth=2.9;for(let[c,l]of[[11.5,78.5],[101.5,168.5],[191.5,258.5],[281.5,348.5]])um(n,t,i,s,r,a,c,l,52),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.42)",n.lineWidth=1.65;for(let c of[45,135,225,315])um(n,t,i,s+11,r+11,a,c-14,c+14,24),n.stroke();let o=174;n.strokeStyle="rgba(255, 255, 255, 0.72)",n.lineWidth=2.1;for(let[c,l]of[[10,40.5],[49.5,80],[100,130.5],[139.5,170],[190,220.5],[229.5,260],[280,310.5],[319.5,350]])n.beginPath(),n.arc(t,i,o,c*Math.PI/180,l*Math.PI/180),n.stroke();n.fillStyle="rgba(255, 255, 255, 0.72)";for(let c of[45,135,225,315]){let l=c*Math.PI/180;n.beginPath(),n.arc(t+Math.cos(l)*o,i+Math.sin(l)*o,2.1,0,Math.PI*2),n.fill()}for(let c of[-90,90])for(let l=-28;l<=28;l+=4){let u=Math.abs(l);if(u<=6)continue;let d=u===12||u===24,h=d?183.5:186,f=d?196:193,g=(c+l)*Math.PI/180;n.strokeStyle=d?"rgba(255, 255, 255, 0.66)":"rgba(255, 255, 255, 0.44)",n.lineWidth=d?1.65:1.25,n.beginPath(),n.moveTo(t+Math.cos(g)*h,i+Math.sin(g)*h),n.lineTo(t+Math.cos(g)*f,i+Math.sin(g)*f),n.stroke()}for(let c of[-1,1]){let l=i+c*r;n.strokeStyle="rgba(255, 255, 255, 0.86)",n.lineWidth=1.95,n.beginPath(),n.moveTo(t,l-10.5),n.lineTo(t+3.9,l),n.lineTo(t,l+10.5),n.lineTo(t-3.9,l),n.closePath(),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.60)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t,i+c*174),n.lineTo(t,i+c*187),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.82)",e.beginPath(),e.arc(t,l,2,0,Math.PI*2),e.fill()}for(let c of[-1,1]){let l=t+c*s;n.strokeStyle="rgba(255, 255, 255, 0.84)",n.lineWidth=1.95,n.beginPath(),n.moveTo(l-10.5,i),n.lineTo(l,i-3.7),n.lineTo(l+10.5,i),n.lineTo(l,i+3.7),n.closePath(),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.78)",e.beginPath(),e.arc(l,i,1.95,0,Math.PI*2),e.fill(),n.strokeStyle="rgba(255, 255, 255, 0.58)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t+c*174,i),n.lineTo(t+c*187,i),n.stroke();let u=n.createLinearGradient(t+c*236,i,t+c*304,i);u.addColorStop(0,"rgba(255, 255, 255, 0.76)"),u.addColorStop(1,"rgba(255, 255, 255, 0.56)"),n.strokeStyle=u,n.lineWidth=2.15,n.beginPath(),n.moveTo(t+c*236,i),n.lineTo(t+c*304,i),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.46)",n.lineWidth=1.35;for(let M of[262,286])n.beginPath(),n.moveTo(t+c*M,i-4.6),n.lineTo(t+c*M,i+4.6),n.stroke();let d=t+c*316;n.strokeStyle="rgba(255, 255, 255, 0.56)",n.lineWidth=1.5,n.beginPath(),n.arc(d,i,5.8,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.80)",n.beginPath(),n.arc(d,i,2.2,0,Math.PI*2),n.fill();let h=n.createLinearGradient(t+c*328,i,t+c*454,i);h.addColorStop(0,"rgba(255, 255, 255, 0.54)"),h.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),h.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=h,n.lineWidth=1.65,n.beginPath(),n.moveTo(t+c*328,i),n.lineTo(t+c*454,i),n.stroke();let f=t+c*470,g=238,_=c>0?Math.PI:0,m=16*Math.PI/180,p=n.createLinearGradient(t+c*232,i-70,t+c*232,i+70);p.addColorStop(0,"rgba(255, 255, 255, 0)"),p.addColorStop(.28,"rgba(255, 255, 255, 0.44)"),p.addColorStop(.5,"rgba(255, 255, 255, 0.18)"),p.addColorStop(.72,"rgba(255, 255, 255, 0.44)"),p.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=p,n.lineWidth=1.65,n.beginPath(),n.arc(f,i,g,_-m,_+m),n.stroke()}e.restore(),n.restore()}function c2(n,e,t,i,s,r){if(n.save(),e.save(),t.save(),i==="zh"){let a='500 158px "Songti SC", "STSong", "STKaiti", "Noto Serif CJK SC", serif';e.font=a,n.font=a,e.textAlign="center",n.textAlign="center",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let o=e.measureText("\u5510"),c=o.actualBoundingBoxAscent||122,l=o.actualBoundingBoxDescent||26,u=s-5,d=r-2+(c-l)*.5;n.strokeStyle="rgba(255, 255, 255, 0.94)",n.lineJoin="round",n.lineCap="round",n.lineWidth=5.2,n.strokeText("\u5510",u,d),e.fillStyle="#ffffff",e.strokeStyle="#ffffff",e.lineJoin="round",e.lineWidth=.95,e.fillText("\u5510",u,d),e.strokeText("\u5510",u,d),n.strokeStyle="rgba(255, 255, 255, 0.50)",n.lineWidth=1.5;for(let p of[-1,1])n.beginPath(),n.moveTo(s+p*11,r+104),n.lineTo(s+p*44,r+104),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,r+100.8),t.lineTo(s+3.2,r+104),t.lineTo(s,r+107.2),t.lineTo(s-3.2,r+104),t.closePath(),t.fill();let h=30,f=s+82,g=r+46;n.strokeStyle="rgba(255, 255, 255, 0.74)",n.lineWidth=1.75,a2(n,f,g,h,h,5.2),n.stroke();let _=f+h*.5,m=g+h*.5;n.strokeStyle="rgba(255, 255, 255, 0.62)",n.lineWidth=1.4,n.lineCap="square",n.beginPath(),n.moveTo(_,m-8.5),n.lineTo(_,m+8.5),n.moveTo(_-7.5,m-5.2),n.lineTo(_+7.5,m-5.2),n.moveTo(_-6.2,m),n.lineTo(_+6.2,m),n.moveTo(_-5.8,m+4.8),n.lineTo(_+5.8,m+4.8),n.moveTo(_-5.8,m+4.8),n.lineTo(_-5.8,m+8.5),n.moveTo(_+5.8,m+4.8),n.lineTo(_+5.8,m+8.5),n.stroke()}else{let a='500 124px "Sitka Text", "Didot", "Bodoni 72", "Iowan Old Style", "Palatino", Georgia, serif';e.font=a,n.font=a,e.textAlign="left",n.textAlign="left",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let o=["T","a","n","g"],c=[-3.2,4.6,4.2,0],l=o.map(x=>e.measureText(x).width),u=l.reduce((x,v)=>x+v,0)+c.slice(0,3).reduce((x,v)=>x+v,0),d=e.measureText("T"),h=e.measureText("g"),f=d.actualBoundingBoxAscent||86,g=h.actualBoundingBoxDescent||27,_=r+f*.34-g*.08,m=s-u*.5;n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineJoin="round",n.lineCap="round",n.lineWidth=4.4,e.fillStyle="#ffffff";for(let x=0;x<o.length;x+=1)n.strokeText(o[x],m,_),e.fillText(o[x],m,_),m+=l[x]+c[x];let p=Math.max(r+92,_+g+24);n.strokeStyle="rgba(255, 255, 255, 0.52)",n.lineWidth=1.5;for(let x of[-1,1])n.beginPath(),n.moveTo(s+x*10,p),n.lineTo(s+x*46,p),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,p-3.2),t.lineTo(s+3.2,p),t.lineTo(s,p+3.2),t.lineTo(s-3.2,p),t.closePath(),t.fill();let M=r-98;n.strokeStyle="rgba(255, 255, 255, 0.44)",n.lineWidth=1.45,n.beginPath(),n.moveTo(s-16,M+3),n.lineTo(s,M-1.8),n.lineTo(s+16,M+3),n.stroke()}t.restore(),e.restore(),n.restore()}function dm(n,e,t,i){for(let s=0;s<i;s+=1){let r=s*i;for(let a=0;a<i;a+=1){let o=a>1?a-2:0,c=a>0?a-1:0,l=a<i-1?a+1:i-1,u=a<i-2?a+2:i-1;e[r+a]=(n[r+o]+2*n[r+c]+2*n[r+a]+2*n[r+l]+n[r+u])*.125}}for(let s=0;s<i;s+=1){let r=(s>1?s-2:0)*i,a=(s>0?s-1:0)*i,o=s*i,c=(s<i-1?s+1:i-1)*i,l=(s<i-2?s+2:i-1)*i;for(let u=0;u<i;u+=1)t[o+u]=(e[r+u]+2*e[a+u]+2*e[o+u]+2*e[c+u]+e[l+u])*.125}}function kd(n,e){return n.wrapS=si,n.wrapT=si,n.minFilter=Ui,n.magFilter=xn,n.anisotropy=8,e&&(n.colorSpace=qt),n.needsUpdate=!0,n}function h2(n,e){let t=document.createElement("canvas");t.width=vt,t.height=vt;let i=t.getContext("2d",{willReadFrequently:!0}),s=document.createElement("canvas");s.width=vt,s.height=vt;let r=s.getContext("2d",{willReadFrequently:!0}),a=document.createElement("canvas");a.width=vt,a.height=vt;let o=a.getContext("2d",{willReadFrequently:!0});if(!i||!r||!o)return null;i.clearRect(0,0,vt,vt),r.clearRect(0,0,vt,vt),o.clearRect(0,0,vt,vt),i.save(),r.save(),o.save(),i.scale(oo,oo),r.scale(oo,oo),o.scale(oo,oo),l2(i,o,dh,dh),c2(i,r,o,n,dh,dh),o.restore(),r.restore(),i.restore();let c=i.getImageData(0,0,vt,vt).data,l=r.getImageData(0,0,vt,vt).data,u=o.getImageData(0,0,vt,vt).data,d=vt*vt,h=new Float32Array(d),f=new Float32Array(d),g=new Float32Array(d),_=new Float32Array(d),m=new Float32Array(d),p=new Float32Array(d);for(let N=0;N<d;N+=1){let H=N*4,se=Math.min(1,(l[H+3]+u[H+3])/255),L=Math.max(0,c[H+3]/255-se*.9);h[N]=L,f[N]=se}dm(h,m,g,vt),dm(f,m,_,vt);for(let N=0;N<vt;N+=1){let H=(N-fh)*Aa,se=N*vt;for(let L=0;L<vt;L+=1){let ae=(L-fh)*Aa,J=se+L,ee=Math.sqrt(ae*ae+H*H),le=(1-Od(140,232,ee))*3.8,Pe=h[J]*.62+g[J]*.38,Ne=f[J]*.56+_[J]*.44,ut=Math.max(0,_[J]-f[J]*.84)*.65,Je=128-le-Math.min(1,Pe+ut)*72+Ne*85;p[J]=Math.max(55,Math.min(215,Je))}}let M=document.createElement("canvas");M.width=vt,M.height=vt;let x=M.getContext("2d"),v=document.createElement("canvas");v.width=vt,v.height=vt;let w=v.getContext("2d"),b=document.createElement("canvas");b.width=vt,b.height=vt;let R=b.getContext("2d");if(!x||!w||!R)return null;let S=x.createImageData(vt,vt),A=w.createImageData(vt,vt),D=R.createImageData(vt,vt),U=S.data,W=A.data,$=D.data;for(let N=0;N<vt;N+=1){let H=(N-fh)*Aa,se=N>0?N-1:0,L=N<vt-1?N+1:vt-1,ae=N*vt,J=H/180;for(let ee=0;ee<vt;ee+=1){let le=(ee-fh)*Aa,Pe=ee>0?ee-1:0,Ne=ee<vt-1?ee+1:vt-1,ut=ae+ee,Je=ut*4,lt=Math.sqrt(le*le+H*H),de=1-Od(408,486,lt),ge=p[ut],Te=p[L*vt+Ne]-p[se*vt+Pe],Ke=p[ae+Ne]-p[ae+Pe],Ve=p[L*vt+ee]-p[se*vt+ee],rt=Math.min(1,Math.sqrt(Ke*Ke+Ve*Ve)*Aa/36),je=Math.min(1,h[ut]*.72+g[ut]*.56),pe=f[ut],xe=u[Je+3]/255,Z=Math.min(1,Math.max(je*1.12,_[ut]*1.2,pe,rt)),Se=Math.sin(ee*127.1+N*311.7)*43758.5453,be=(Se-Math.floor(Se)-.5)*2.6*Math.max(je,pe*.5),Ie=Nd,Xe=Ud,Ee=Fd;if(je>.001&&(Ie-=je*34-be,Xe-=je*32-be,Ee-=je*27-be),pe>.001){let Y=Math.sin(J*1.6)*3.8;Ie-=pe*(44+Y)-xe*26-be,Xe-=pe*(42+Y)-xe*25.5-be,Ee-=pe*(37+Y)-xe*23.5-be}if(Te<0){let Y=Math.min(.38,-Te/42*.38);Ie+=(102-Ie)*Y,Xe+=(112-Xe)*Y,Ee+=(128-Ee)*Y}else if(Te>0){let Y=Math.min(.62,Te/38*.62);Ie+=(255-Ie)*Y,Xe+=(255-Xe)*Y,Ee+=(255-Ee)*Y}U[Je]=ao(Nd+(Ie-Nd)*de),U[Je+1]=ao(Ud+(Xe-Ud)*de),U[Je+2]=ao(Fd+(Ee-Fd)*de);let ot=(1-Od(155,245,lt))*.16,O=Math.min(1,Z*.98+ot)*de;U[Je+3]=ao(O*255);let Ze=128+(ge-128)*de,it=ao(Ze);W[Je]=it,W[Je+1]=it,W[Je+2]=it,W[Je+3]=255;let P=Bd+je*86+pe*28-xe*34-rt*42;P=Math.max(38,Math.min(156,P));let y=ao(Bd+(P-Bd)*de);$[Je]=y,$[Je+1]=y,$[Je+2]=y,$[Je+3]=255}}return x.putImageData(S,0,0),w.putImageData(A,0,0),R.putImageData(D,0,0),{map:kd(e(new Cn(M)),!0),bumpMap:kd(e(new Cn(v)),!1),roughnessMap:kd(e(new Cn(b)),!1)}}function fm({track:n=c=>c,hasBrowserDom:e=typeof document<"u",initialLanguage:t="en",initialLidOpen:i=!0,lidCenterY:s=1.02,lidThick:r=.022,lidOuterOffset:a=.0063,onTextureLoad:o=()=>{}}={}){let c=t==="zh"?"zh":"en",l=!1,u=!1,d=0,h=!1,f=new wt;f.name="studio-lid-emblem",f.position.set(0,s,-r-a);let g=n(new tt({color:"#cfd5de",roughness:.28,metalness:.8,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),_=new G(n(new Gt(1.18,1.18)),g);_.name="studio-lid-crest-face",_.rotation.x=Math.PI,_.position.z=0,_.receiveShadow=!0,_.visible=!e,f.add(_);function m(){d&&(h&&typeof cancelIdleCallback=="function"?cancelIdleCallback(d):clearTimeout(d),d=0)}function p(v=!0){if(l||u||!e)return;l=!0,m();let w=h2("en",n);w&&(g.color.set("#ffffff"),g.map=w.map,g.bumpMap=w.bumpMap,g.roughnessMap=w.roughnessMap,g.roughness=1,g.needsUpdate=!0,_.visible=!0,v&&o())}e&&(i?typeof requestIdleCallback=="function"?(h=!0,d=requestIdleCallback(()=>p(!0),{timeout:900})):d=setTimeout(()=>p(!0),180):p(!1)),n({dispose(){u=!0,m()}});function M(v){c=v==="zh"?"zh":"en"}function x(){return c}return{lidEmblemGroup:f,lidCrestFace:_,hitMeshes:[_],ensureMaps:p,setLanguage:M,getLanguage:x}}var Bn='"Songti SC", "STSong", "Noto Serif CJK SC", "STKaiti", serif',mm='"STKaiti", "Kaiti SC", "Songti SC", "STSong", "Noto Serif CJK SC", serif',pm='"Baskerville", "Palatino Linotype", "Georgia", '+Bn,gm=[{id:"su-lv-zhi-wang",column:"literature",title:"\u7D20\u5C65\u4E4B\u5F80",subtitle:"\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91",author:"\u6728\u5FC3",publisher:"\u5E7F\u897F\u5E08\u8303\u5927\u5B66\u51FA\u7248\u793E \xB7 \u7406\u60F3\u56FD",year:"2007",pages:205,url:"https://book.douban.com/subject/1949679/",dimensions:{thickness:.28,height:2.18,depth:1.56},binding:{coverColor:"#eae3d2",backColor:"#e5ddca",spineColor:"#e7dfd0",pageTint:"#f7f2e7",headbandColors:["#8c7b65","#f5f0e6"],roughness:.84,metalness:.02,raisedBands:0},palette:{primary:"#eae3d2",secondary:"#fbf8f1",accent:"#8c7b65",ink:"#26231f"}},{id:"qiong-mei-ka-sui-xiang-lu",column:"literature",title:"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",subtitle:"\u6728\u5FC3\u4F5C\u54C1 \xB7 \u6563\u6587\u5C0F\u8BF4\u7CFB\u5217",author:"\u6728\u5FC3",publisher:"\u4E0A\u6D77\u4E09\u8054\u4E66\u5E97 \xB7 \u7406\u60F3\u56FD",year:"2020",pages:160,url:"https://zh.wikipedia.org/wiki/%E7%90%BC%E7%BE%8E%E5%8D%A1%E9%9A%8F%E6%83%B3%E5%BD%95",dimensions:{thickness:.25,height:2.18,depth:1.56},binding:{coverColor:"#2e4337",backColor:"#293c31",spineColor:"#2c4034",pageTint:"#f5efe2",headbandColors:["#d6ccb8","#2e4337"],roughness:.78,metalness:.05,raisedBands:0},palette:{primary:"#2e4337",secondary:"#223329",accent:"#e8e2d4",ink:"#e8e2d4"}},{id:"man-man-zou-xin-shang-a",column:"literature",title:"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",subtitle:"\u6731\u5149\u6F5C\u6563\u6587\u96C6",author:"\u6731\u5149\u6F5C",publisher:"\u4E2D\u56FD\u753B\u62A5\u51FA\u7248\u793E",year:"2015",pages:324,url:"https://zh.wikipedia.org/wiki/%E8%B0%88%E7%BE%8E",dimensions:{thickness:.36,height:2.22,depth:1.6},binding:{coverColor:"#f3efe6",backColor:"#ede8dc",spineColor:"#f1ede3",pageTint:"#f8f4ea",headbandColors:["#5b7065","#f3efe6"],roughness:.82,metalness:.01,raisedBands:0},palette:{primary:"#f3efe6",secondary:"#5b7065",accent:"#b63b2e",ink:"#262927"}},{id:"xiao-wang-zi",column:"literature",title:"\u5C0F\u738B\u5B50",subtitle:"Le Petit Prince \xB7 \u9A6C\u632F\u9A8B\u8BD1",author:"[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC",publisher:"\u4EBA\u6C11\u6587\u5B66\u51FA\u7248\u793E",year:"2003",pages:106,url:"https://book.douban.com/subject/1084336/",dimensions:{thickness:.22,height:2.14,depth:1.54},binding:{coverColor:"#436e99",backColor:"#385f86",spineColor:"#3d668f",pageTint:"#faf6ec",headbandColors:["#f2c94c","#436e99"],roughness:.74,metalness:.03,raisedBands:0},palette:{primary:"#436e99",secondary:"#294a6e",accent:"#f2c94c",ink:"#faf6ec"}},{id:"fa-lv-de-bei-lun",column:"literature",title:"\u6CD5\u5F8B\u7684\u6096\u8BBA",subtitle:"The Paradox of Law",author:"\u7F57\u7FD4",publisher:"\u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E \xB7 \u679C\u9EA6\u6587\u5316",year:"2023",pages:254,url:"https://www.goodreads.com/book/show/203774224",dimensions:{thickness:.32,height:2.38,depth:1.72},binding:{coverColor:"#1b3b42",backColor:"#163137",spineColor:"#19363d",pageTint:"#f4f2eb",headbandColors:["#c8a464","#1b3b42"],roughness:.68,metalness:.08,raisedBands:0},palette:{primary:"#1b3b42",secondary:"#132a30",accent:"#c8a464",ink:"#f0f3f2"}},{id:"huo-zhe",column:"literature",title:"\u6D3B\u7740",subtitle:"\u7CBE\u88C5\u7EAA\u5FF5\u7248",author:"\u4F59\u534E",publisher:"\u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E \xB7 \u65B0\u7ECF\u5178",year:"2017",pages:216,url:"https://book.douban.com/subject/4913064/",dimensions:{thickness:.29,height:2.2,depth:1.56},binding:{coverColor:"#181718",backColor:"#151415",spineColor:"#171617",pageTint:"#f5efe3",headbandColors:["#a82420","#d4af37"],roughness:.76,metalness:.1,raisedBands:0},palette:{primary:"#181718",secondary:"#232021",accent:"#d4af37",ink:"#a82420"}}];function gh(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var an=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`};function lo(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,c]of r)a.addColorStop(o,c);return a}function Us(n,e,t,i,s,r={}){let{step:a=4,alpha:o=.045,light:c="#ffffff",dark:l="#000000",bumpAmp:u=7,slubs:d=36}=r,h=gh(s);n.save();for(let f=0;f<i;f+=a)n.fillStyle=f/a%2===0?c:l,n.globalAlpha=o*(.7+h()*.6),n.fillRect(0,f,t,1.2);for(let f=0;f<t;f+=a)n.fillStyle=f/a%2===0?l:c,n.globalAlpha=o*(.65+h()*.55),n.fillRect(f,0,1.2,i);for(let f=0;f<d;f++){n.fillStyle=h()>.45?c:l,n.globalAlpha=o*1.4;let g=h()>.35;n.fillRect(h()*t,h()*i,g?14+h()*34:1.5,g?1.5:14+h()*34)}if(n.restore(),e){e.save();for(let f=0;f<i;f+=a)e.fillStyle=an(128+(f/a%2===0?1:-1)*u*(.75+h()*.4)),e.fillRect(0,f,t,1.4);for(let f=0;f<t;f+=a)e.fillStyle=an(128+(f/a%2===0?-1:1)*u*.7),e.globalAlpha=.55,e.fillRect(f,0,1.4,i);e.restore()}}function mh(n,e,t,i,s,r="#cbbda4",a=!1){let o=gh(s);n.save();for(let c=0;c<(a?220:160);c++){let l=o()*t,u=o()*i;if(a)n.fillStyle=o()>.5?"#ffffff":"#0b1e33",n.globalAlpha=.022+o()*.025,n.beginPath(),n.arc(l,u,4+o()*14,0,Math.PI*2),n.fill();else{n.strokeStyle=r,n.globalAlpha=.08+o()*.12,n.lineWidth=.7+o()*.9;let d=o()*Math.PI*2,h=8+o()*24;n.beginPath(),n.moveTo(l,u),n.quadraticCurveTo(l+Math.cos(d+.4)*h*.5,u+Math.sin(d+.4)*h*.5,l+Math.cos(d)*h,u+Math.sin(d)*h),n.stroke()}}if(n.restore(),e){e.save();for(let c=0;c<260;c++)e.fillStyle=an(128+(o()-.5)*(a?22:12)),e.globalAlpha=.35,e.beginPath(),e.arc(o()*t,o()*i,a?3+o()*8:1.5+o()*4,0,Math.PI*2),e.fill();e.restore()}}function Gd(n,e,t,i,s,r,a,o=92){n.save(),a&&(n.fillStyle=a,n.fillRect(t,i,s,r)),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=1.6,n.strokeRect(t,i,s,r),n.strokeStyle="rgba(255,255,255,0.24)",n.lineWidth=1.1,n.strokeRect(t+1.5,i+1.5,s-3,r-3),n.restore(),e&&(e.fillStyle=an(o-14),e.fillRect(t-2,i-2,s+4,r+4),e.fillStyle=an(o),e.fillRect(t+1,i+1,s-2,r-2))}function _s(n,e,t,i,s,r=.24,a=.16,o=84){n.fillStyle=`rgba(0,0,0,${r})`,n.fillRect(t,s,i-t,2.2),n.fillStyle=`rgba(255,255,255,${a})`,n.fillRect(t,s+2.2,i-t,1.4),e&&(e.fillStyle=an(o),e.fillRect(t,s-.5,i-t,3.5))}function Yn(n,e,t,i,s,r,a={}){let{color:o="#222222",fontFamily:c=Bn,weight:l="600",step:u=r*1.14,bumpHeight:d=null}=a,h=s;for(let f of Array.from(t)){let g=f==="\uFF0C"||f==="\u3001"||f==="\u3002",_=f==="["||f==="\uFF3B",m=f==="]"||f==="\uFF3D",p=_||m,M=g?r*.72:p?r*.76:r,x=g?r*.3:0,v=g?-r*.22:0,w=(b,R)=>{b.save(),b.fillStyle=R,b.font=`${l} ${Math.round(M)}px ${c}`,b.textAlign="center",b.textBaseline="middle",p?(b.translate(i,h),b.rotate(Math.PI/2),b.fillText(_?"[":"]",0,0)):b.fillText(f,i+x,h+v),b.restore()};w(n,o),e&&d!==null&&w(e,an(d)),h+=g?u*.52:p?u*.68:u}return h}function co(n,e,t,i,s,r,a="#b63b2e",o="#f6efe4",c=!0){let l=s/2;n.save(),n.fillStyle=c?a:o,n.fillRect(t-l,i-l,s,s),n.strokeStyle=a,n.lineWidth=Math.max(2,s*.07),n.strokeRect(t-l+1.5,i-l+1.5,s-3,s-3),n.fillStyle=c?o:a,n.font=`700 ${Math.round(s*(r.length>2?.34:.42))}px ${Bn}`,n.textAlign="center",n.textBaseline="middle",r.length===2?(n.fillText(r[0],t,i-s*.21),n.fillText(r[1],t,i+s*.23)):r.length===3?(n.fillText(r[0],t,i-s*.27),n.fillText(r[1],t-s*.2,i+s*.18),n.fillText(r[2],t+s*.2,i+s*.18)):n.fillText(r.slice(0,2),t,i),n.restore(),e&&(e.fillStyle=an(158),e.fillRect(t-l,i-l,s,s))}function ph(n,e,t,i,s,r="#f2c94c",a=186){let o=c=>{c.beginPath();for(let l=0;l<8;l++){let u=l*Math.PI/4-Math.PI/2,d=l%2===0?s:s*.26,h=t+Math.cos(u)*d,f=i+Math.sin(u)*d;l===0?c.moveTo(h,f):c.lineTo(h,f)}c.closePath()};n.save(),n.fillStyle=r,o(n),n.fill(),n.restore(),e&&a&&(e.save(),e.fillStyle=an(a),o(e),e.fill(),e.restore())}function _m(n,e,t,i,s,r,a=2.4,o=194){let c=(l,u)=>{l.save(),l.translate(t,i),l.strokeStyle=u,l.lineWidth=a,l.lineJoin="round";for(let d=0;d<3;d++)l.save(),l.rotate(d*Math.PI*2/3),l.beginPath(),l.moveTo(0,-s),l.lineTo(s*.866,s*.5),l.lineTo(s*.52,s*.5),l.lineTo(0,-s*.38),l.lineTo(-s*.26,s*.08),l.lineTo(-s*.44,-s*.22),l.closePath(),l.stroke(),l.restore();l.beginPath(),l.moveTo(0,-s*.28),l.lineTo(0,s*.34),l.moveTo(-s*.34,-s*.06),l.lineTo(s*.34,-s*.06),l.moveTo(-s*.34,-s*.06),l.lineTo(-s*.42,s*.14),l.lineTo(-s*.26,s*.14),l.closePath(),l.moveTo(s*.34,-s*.06),l.lineTo(s*.26,s*.14),l.lineTo(s*.42,s*.14),l.closePath(),l.stroke(),l.restore()};c(n,r),e&&o&&c(e,an(o))}function u2(n,e,t,i){let s=t/384,r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(18/384,"rgba(0,0,0,0.27)"),r.addColorStop(30/384,"rgba(255,255,255,0.04)"),r.addColorStop(.35,"rgba(255,255,255,0.11)"),r.addColorStop(.68,"rgba(0,0,0,0.03)"),r.addColorStop(356/384,"rgba(0,0,0,0.10)"),r.addColorStop(366/384,"rgba(0,0,0,0.28)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.save(),n.fillStyle=r,n.fillRect(0,0,t,i);let a=n.createLinearGradient(0,0,0,22);a.addColorStop(0,"rgba(0,0,0,0.24)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,t,22);let o=n.createLinearGradient(0,i-22,0,i);if(o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,0.26)"),n.fillStyle=o,n.fillRect(0,i-22,t,22),n.restore(),e){e.save(),e.globalAlpha=.72;for(let c of[18*s,t-18*s]){let l=e.createLinearGradient(c-8*s,0,c+8*s,0);l.addColorStop(0,"rgba(128,128,128,0)"),l.addColorStop(.5,an(82)),l.addColorStop(1,"rgba(128,128,128,0)"),e.fillStyle=l,e.fillRect(c-8*s,0,16*s,i)}e.restore()}}function d2(n,e,t,i){let s=t/720,r=34*s,a=43*s;n.save();let o=n.createLinearGradient(0,0,62*s,0);if(o.addColorStop(0,"rgba(0,0,0,0.16)"),o.addColorStop(.32,"rgba(255,255,255,0.05)"),o.addColorStop(34/62,"rgba(0,0,0,0.26)"),o.addColorStop(39/62,"rgba(0,0,0,0.32)"),o.addColorStop(44/62,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,62*s,i),n.strokeStyle="rgba(255,255,255,0.10)",n.lineWidth=2,n.strokeRect(2,2,t-4,i-4),n.strokeStyle="rgba(0,0,0,0.18)",n.strokeRect(t-3,0,3,i),n.restore(),e){e.save();let c=e.createLinearGradient(r-5*s,0,a+6*s,0);c.addColorStop(0,an(128)),c.addColorStop(.45,an(76)),c.addColorStop(.78,an(142)),c.addColorStop(1,an(128)),e.globalAlpha=.85,e.fillStyle=c,e.fillRect(r-5*s,0,a-r+11*s,i),e.restore()}}function vm(n,e,t,i=384,s=1024){let r=i,a=s,o=r*.5,c=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.spineColor||"#333333",n.fillRect(0,0,r,a),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,a)),c==="su-lv-zhi-wang")Us(n,e,r,a,"su-spine",{step:4,alpha:.055,light:"#fbf7ed",dark:"#9c8f78",bumpAmp:8,slubs:48}),_s(n,e,22,r-22,66,.16,.28,86),_s(n,e,22,r-22,80,.14,.24,88),_s(n,e,22,r-22,a-82,.16,.28,86),Gd(n,e,o-54,134,108,378,"#fbf8f1",94),n.strokeStyle="rgba(140,123,101,0.45)",n.lineWidth=1.2,n.strokeRect(o-46,142,92,362),Yn(n,e,"\u7D20\u5C65\u4E4B\u5F80",o,198,52,{color:"#24211d",weight:"600",step:74,bumpHeight:112}),Yn(n,e,"\u6728\u5FC3",o,610,38,{color:"#3b352e",weight:"500",step:52,bumpHeight:116}),co(n,e,o,a-138,54,"\u7406\u60F3\u56FD","#8c7b65","#f7f3e9",!1);else if(c==="qiong-mei-ka-sui-xiang-lu"){Us(n,e,r,a,"qiong-spine",{step:4,alpha:.05,light:"#577363",dark:"#15211a",bumpAmp:7,slubs:32}),_s(n,e,20,r-20,64,.34,.1,82),_s(n,e,20,r-20,78,.3,.1,84),_s(n,e,20,r-20,a-78,.34,.1,82);let l=lo(n,o-40,130,o+40,760,[[0,"#f3eee2"],[.45,"#dfd6c3"],[.75,"#f7f3e8"],[1,"#c8beaa"]]);n.strokeStyle=l,n.lineWidth=1.6,n.strokeRect(o-50,128,100,466),e&&(e.strokeStyle=an(188),e.lineWidth=2,e.strokeRect(o-50,128,100,466)),Yn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",o,178,46,{color:l,weight:"600",step:68,bumpHeight:196}),Yn(n,e,"\u6728\u5FC3",o,668,38,{color:l,weight:"500",step:52,bumpHeight:192}),n.strokeStyle=l,n.strokeRect(o-34,a-164,68,56),n.fillStyle=l,n.font=`600 22px ${Bn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u7406\u60F3\u56FD",o,a-136),e&&(e.fillStyle=an(190),e.fillRect(o-34,a-164,68,56))}else if(c==="man-man-zou-xin-shang-a"){mh(n,e,r,a,"man-spine","#cfc3ad",!1);let l=n.createLinearGradient(0,a*.66,0,a);l.addColorStop(0,"rgba(143,163,152,0)"),l.addColorStop(.5,"rgba(143,163,152,0.28)"),l.addColorStop(1,"rgba(91,112,101,0.46)"),n.fillStyle=l,n.beginPath(),n.moveTo(0,a*.74),n.quadraticCurveTo(r*.42,a*.68,r,a*.73),n.lineTo(r,a),n.lineTo(0,a),n.closePath(),n.fill(),n.strokeStyle="#33312e",n.lineWidth=4.2,n.beginPath(),n.moveTo(r*.46,566),n.quadraticCurveTo(r*.76,548,r+4,534),n.stroke(),n.fillStyle="#c9564c",n.beginPath(),n.arc(r*.62,552,6.5,0,Math.PI*2),n.fill(),Yn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",o,146,48,{color:"#242826",weight:"600",step:64,bumpHeight:146}),Yn(n,e,"\u6731\u5149\u6F5C",o,634,34,{color:"#46524c",weight:"500",step:46,bumpHeight:142}),co(n,e,o,804,46,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),n.fillStyle="#4c5852",n.font=`500 21px ${Bn}`,n.textAlign="center",n.fillText("\u4E2D\u56FD\u753B\u62A5",o,a-86)}else if(c==="xiao-wang-zi"){let l=n.createLinearGradient(0,0,0,a);l.addColorStop(0,"#294a6e"),l.addColorStop(.55,"#436e99"),l.addColorStop(1,"#5382ad"),n.fillStyle=l,n.fillRect(0,0,r,a),mh(n,e,r,a,"prince-spine","#ffffff",!0),ph(n,e,o,98,22,"#f2c94c",188),ph(n,e,o-52,412,10,"#fae084",180),ph(n,e,o+48,728,12,"#f2c94c",182),Yn(n,e,"\u5C0F\u738B\u5B50",o,188,58,{color:"#faf6ec",weight:"700",step:80,bumpHeight:176}),Yn(n,e,"[\u6CD5]\u5723\u57C3\u514B\u82CF\u4F69\u91CC",o,462,29,{color:"#e8eef5",weight:"500",step:36,bumpHeight:164}),n.strokeStyle="#6da37a",n.lineWidth=3,n.beginPath(),n.moveTo(o,836),n.quadraticCurveTo(o-5,812,o,792),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(o,788,11,0,Math.PI*2),n.fill(),n.fillStyle="#faf6ec",n.font=`600 24px ${Bn}`,n.textAlign="center",n.fillText("\u4EBA\u6C11\u6587\u5B66",o,a-82)}else if(c==="fa-lv-de-bei-lun"){Us(n,e,r,a,"law-spine",{step:4,alpha:.04,light:"#35646e",dark:"#0b1c20",bumpAmp:6,slubs:24});let l=lo(n,0,60,r,a-60,[[0,"#dec082"],[.4,"#b8914e"],[.7,"#ebd29b"],[1,"#9e7a3c"]]);n.fillStyle=l,n.fillRect(28,62,r-56,3),n.fillRect(28,72,r-56,1.5),n.fillRect(28,a-134,r-56,1.5),n.fillRect(28,a-62,r-56,3),e&&(e.fillStyle=an(194),e.fillRect(28,62,r-56,4),e.fillRect(28,a-62,r-56,4)),_m(n,e,o,146,46,l,2.8,198),Yn(n,e,"\u6CD5\u5F8B\u7684\u6096\u8BBA",o,268,54,{color:"#f0f3f2",weight:"700",step:74,bumpHeight:184}),Yn(n,e,"\u7F57\u7FD4\u8457",o,686,35,{color:l,weight:"600",step:48,bumpHeight:190}),n.strokeStyle=l,n.lineWidth=2,n.strokeRect(o-42,a-114,84,36),n.fillStyle=l,n.font=`700 22px ${Bn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u679C\u9EA6",o,a-96)}else if(c==="huo-zhe"){Us(n,e,r,a,"huo-spine",{step:4,alpha:.045,light:"#3a3638",dark:"#070707",bumpAmp:7,slubs:30});let l=gh("huo-flecks-spine");for(let d=0;d<95;d++)n.fillStyle=l()>.35?"rgba(212,175,55,0.28)":"rgba(255,255,255,0.14)",n.fillRect(l()*r,l()*a,1.8,1.8);let u=lo(n,o-50,160,o+50,520,[[0,"#f6df86"],[.35,"#d4af37"],[.68,"#fff0ad"],[1,"#9e7a1c"]]);n.fillStyle=u,n.fillRect(36,74,r-72,2.4),n.fillRect(36,a-142,r-72,2),Yn(n,e,"\u6D3B\u7740",o,238,92,{color:u,fontFamily:mm,weight:"700",step:132,bumpHeight:214}),co(n,e,o,536,62,"\u4F59\u534E","#a82420","#f6efe2",!0),n.fillStyle=u,n.font=`600 24px ${Bn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178",o,a-88),e&&(e.fillStyle=an(196),e.fillRect(o-42,a-104,84,28))}u2(n,e,r,a),n.restore()}function ym(n,e,t,i=720,s=1024){let r=i,a=s,o=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.coverColor||"#333333",n.fillRect(0,0,r,a),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,a)),o==="su-lv-zhi-wang"){Us(n,e,r,a,"su-cover",{step:4,alpha:.055,light:"#fcf9f0",dark:"#9e9079",bumpAmp:8,slubs:95}),Gd(n,e,468,112,146,408,"#fbf8f1",92),n.strokeStyle="rgba(140,123,101,0.48)",n.lineWidth=1.4,n.strokeRect(479,123,124,386),Yn(n,e,"\u7D20\u5C65\u4E4B\u5F80",554,176,54,{color:"#221f1b",weight:"600",step:74,bumpHeight:112}),Yn(n,e,"\u6728\u5FC3",504,376,30,{color:"#5c5246",weight:"500",step:40,bumpHeight:114}),n.save();for(let c=0;c<11;c++){let l=(c-5)*2.1;n.strokeStyle=c%3===0?"rgba(38,35,31,0.42)":"rgba(38,35,31,0.78)",n.lineWidth=3.2-Math.abs(c-5)*.36,n.lineCap="round",n.beginPath(),n.moveTo(118,792+l*.8),n.bezierCurveTo(188,742+l,286,814+l*1.2,382-c*3,736+l*1.4),n.stroke()}n.restore(),_s(n,e,96,624,904,.14,.28,88),n.fillStyle="#6f6251",n.font=`500 20px ${Bn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91 \xB7 \u7406\u60F3\u56FD",98,944)}else if(o==="qiong-mei-ka-sui-xiang-lu"){Us(n,e,r,a,"qiong-cover",{step:4,alpha:.05,light:"#577363",dark:"#142019",bumpAmp:7,slubs:72}),n.save(),n.fillStyle="#23352b",n.beginPath(),n.moveTo(42,792),n.quadraticCurveTo(280,768,r,786),n.lineTo(r,868),n.lineTo(42,868),n.closePath(),n.fill();for(let[l,u,d]of[[156,788,1.05],[238,782,.82],[312,780,.66]]){let h=(f,g,_)=>{f.strokeStyle=g,f.lineWidth=_,f.beginPath(),f.moveTo(l,u),f.lineTo(l,u-68*d),f.moveTo(l,u-38*d),f.lineTo(l-24*d,u-64*d),f.moveTo(l,u-46*d),f.lineTo(l+22*d,u-72*d),f.stroke()};h(n,"#1d2d24",3.2*d),e&&h(e,an(92),3.5*d)}n.restore(),_s(n,e,82,r-68,790,.34,.08,84),_s(n,e,82,r-68,868,.34,.08,84),Gd(n,e,452,114,168,434,"#26382e",88);let c=lo(n,452,114,620,548,[[0,"#f4efe3"],[.45,"#ded4bf"],[.75,"#f8f4ea"],[1,"#c5bba5"]]);n.strokeStyle=c,n.lineWidth=1.8,n.strokeRect(464,126,144,410),e&&(e.strokeStyle=an(192),e.lineWidth=2.2,e.strokeRect(464,126,144,410)),Yn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",556,174,48,{color:c,weight:"600",step:62,bumpHeight:198}),Yn(n,e,"\u6728\u5FC3",498,392,32,{color:c,weight:"500",step:44,bumpHeight:192}),n.fillStyle=c,n.font=`500 20px ${Bn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1 \xB7 \u7406\u60F3\u56FD",92,936)}else if(o==="man-man-zou-xin-shang-a"){mh(n,e,r,a,"man-cover","#cbbda3",!1);let c=[{yBase:660,c0:"rgba(154,173,164,0.34)",c1:"rgba(243,239,230,0)",pts:[[0,686],[180,610],[340,658],[520,586],[720,646]]},{yBase:748,c0:"rgba(112,135,124,0.44)",c1:"rgba(243,239,230,0.04)",pts:[[0,742],[145,692],[310,738],[470,668],[630,718],[720,696]]},{yBase:856,c0:"rgba(79,100,90,0.58)",c1:"rgba(91,112,101,0.16)",pts:[[0,838],[210,774],[410,826],[590,768],[720,812]]}];for(let l of c){let u=n.createLinearGradient(0,l.yBase-90,0,a);u.addColorStop(0,l.c0),u.addColorStop(1,l.c1),n.fillStyle=u,n.beginPath(),n.moveTo(0,a);for(let[d,h]of l.pts)n.lineTo(d,h);n.lineTo(r,a),n.closePath(),n.fill()}n.save(),n.strokeStyle="#2b2927",n.lineCap="round",n.lineWidth=6.5,n.beginPath(),n.moveTo(0,534),n.bezierCurveTo(106,512,204,456,332,392),n.stroke(),n.lineWidth=3.4,n.beginPath(),n.moveTo(148,492),n.quadraticCurveTo(212,526,278,516),n.moveTo(226,446),n.quadraticCurveTo(254,384,306,336),n.stroke();for(let[l,u,d]of[[132,496,9],[208,452,11],[274,516,8],[282,362,10],[334,390,11],[308,334,7.5]]){for(let h=0;h<5;h++){let f=h*Math.PI*2/5-.3;n.fillStyle=h%2===0?"#c95349":"#df7f76",n.beginPath(),n.arc(l+Math.cos(f)*d*.62,u+Math.sin(f)*d*.62,d*.48,0,Math.PI*2),n.fill()}n.fillStyle="#f4e3b2",n.beginPath(),n.arc(l,u,d*.22,0,Math.PI*2),n.fill()}n.restore(),Yn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",572,138,56,{color:"#222624",weight:"600",step:72,bumpHeight:146}),Yn(n,e,"\u6731\u5149\u6F5C\u6563\u6587\u96C6",498,198,28,{color:"#4d5c55",weight:"500",step:40,bumpHeight:140}),Yn(n,e,"\u6731\u5149\u6F5C\u8457",498,476,28,{color:"#39443f",weight:"500",step:38,bumpHeight:140}),co(n,e,572,654,54,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),co(n,e,498,672,42,"\u5149\u6F5C","#b63b2e","#f5efe6",!1)}else if(o==="xiao-wang-zi"){let c=n.createRadialGradient(r*.54,a*.42,40,r*.52,a*.48,a*.72);c.addColorStop(0,"#6393be"),c.addColorStop(.52,"#436e99"),c.addColorStop(1,"#274669"),n.fillStyle=c,n.fillRect(0,0,r,a),mh(n,e,r,a,"prince-cover","#ffffff",!0);for(let[g,_,m]of[[134,146,16],[242,98,9],[596,132,18],[634,284,11],[148,392,12],[588,526,14],[198,594,9]])ph(n,e,g,_,m,"#f2c94c",186);n.save(),n.fillStyle="#faf6ec",n.font=`700 84px ${Bn}`,n.textAlign="center",n.fillText("\u5C0F\u738B\u5B50",r*.53,224),n.fillStyle="#f5dc84",n.font=`italic 34px ${pm}`,n.fillText("Le Petit Prince",r*.53,282),n.fillStyle="rgba(250,246,236,0.88)",n.font=`500 22px ${Bn}`,n.fillText("[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC \u8457 \xB7 \u9A6C\u632F\u9A8B \u8BD1",r*.53,328),e&&(e.fillStyle=an(178),e.font=`700 84px ${Bn}`,e.textAlign="center",e.fillText("\u5C0F\u738B\u5B50",r*.53,224)),n.restore();let l=n.createRadialGradient(r*.52,1120,120,r*.52,1160,440);l.addColorStop(0,"#e8dec3"),l.addColorStop(.65,"#c2c9b5"),l.addColorStop(1,"#8fa6a8"),n.fillStyle=l,n.beginPath(),n.arc(r*.52,1190,430,Math.PI*1.18,Math.PI*1.82),n.lineTo(r,a),n.lineTo(0,a),n.closePath(),n.fill();let u=342,d=766,h=478,f=782;n.fillStyle="#f2c94c",n.beginPath(),n.moveTo(u+6,d-88),n.bezierCurveTo(u+68,d-112,u+132,d-82,u+178,d-104),n.bezierCurveTo(u+138,d-68,u+76,d-86,u+8,d-74),n.closePath(),n.fill(),n.fillStyle="#4e8073",n.beginPath(),n.moveTo(u-14,d-82),n.lineTo(u+14,d-82),n.lineTo(u+26,d-20),n.lineTo(u-24,d-20),n.closePath(),n.fill(),n.strokeStyle="#273a4d",n.lineWidth=5,n.beginPath(),n.moveTo(u-7,d-20),n.lineTo(u-9,d+4),n.moveTo(u+7,d-20),n.lineTo(u+10,d+4),n.stroke(),n.fillStyle="#f5d9b8",n.beginPath(),n.arc(u,d-100,14,0,Math.PI*2),n.fill(),n.fillStyle="#f2c94c",n.beginPath(),n.arc(u-3,d-105,15,Math.PI*.9,Math.PI*2.15),n.arc(u+10,d-108,7,0,Math.PI*2),n.fill(),n.strokeStyle="#538262",n.lineWidth=3,n.beginPath(),n.moveTo(h,f),n.quadraticCurveTo(h-4,f-26,h+1,f-48),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(h+1,f-52,11,0,Math.PI*2),n.fill(),n.fillStyle="rgba(235,246,255,0.16)",n.strokeStyle="rgba(250,252,255,0.68)",n.lineWidth=2,n.beginPath(),n.moveTo(h-28,f+2),n.lineTo(h-28,f-52),n.arc(h,f-52,28,Math.PI,0),n.lineTo(h+28,f+2),n.fill(),n.stroke(),n.beginPath(),n.arc(h,f-82,4.5,0,Math.PI*2),n.stroke()}else if(o==="fa-lv-de-bei-lun"){Us(n,e,r,a,"law-cover",{step:4,alpha:.042,light:"#356670",dark:"#0b1c20",bumpAmp:6,slubs:56});let c=lo(n,72,68,r-52,a-68,[[0,"#e5c889"],[.35,"#b68e4b"],[.68,"#f0d9a3"],[1,"#9b7638"]]),l=(u,d)=>{u.save(),u.strokeStyle=d,u.lineWidth=2.6,u.strokeRect(82,68,r-134,a-136),u.lineWidth=1.3,u.strokeRect(94,80,r-158,a-160);for(let h=164;h<=212;h+=24)u.beginPath(),u.arc(r*.525,558,h,-.35,Math.PI*.85),u.stroke(),u.beginPath(),u.arc(r*.525,558,h,Math.PI*1.05,Math.PI*1.82),u.stroke();u.restore()};l(n,c),e&&l(e,an(194)),n.save(),n.fillStyle="#f0f3f2",n.font=`700 80px ${Bn}`,n.textAlign="center",n.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214),e&&(e.fillStyle=an(184),e.font=`700 80px ${Bn}`,e.textAlign="center",e.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214)),n.fillStyle=c,n.font=`600 23px ${pm}`,n.fillText("T H E   P A R A D O X   O F   L A W",r*.525,266),n.fillRect(r*.525-150,290,300,2),_m(n,e,r*.525,558,134,c,3.6,200),n.fillStyle="#f0f3f2",n.font=`600 34px ${Bn}`,n.fillText("\u7F57\u7FD4  \u8457",r*.525,846),n.fillStyle=c,n.font=`500 20px ${Bn}`,n.fillText("\u679C\u9EA6\u6587\u5316 \xB7 \u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E",r*.525,912),n.restore()}else if(o==="huo-zhe"){Us(n,e,r,a,"huo-cover",{step:4,alpha:.048,light:"#3b3739",dark:"#060606",bumpAmp:7,slubs:68});let c=gh("huo-flecks-cover");for(let d=0;d<210;d++){n.fillStyle=c()>.32?"rgba(212,175,55,0.26)":"rgba(245,239,227,0.13)";let h=1.2+c()*1.8;n.fillRect(46+c()*(r-58),c()*a,h,h)}let l=lo(n,210,210,540,560,[[0,"#f8e38e"],[.3,"#d4af37"],[.62,"#fff3b8"],[.85,"#b88f22"],[1,"#e8c55a"]]),u=(d,h)=>{d.save(),d.fillStyle=h,d.font=`700 176px ${mm}`,d.textAlign="center",d.textBaseline="middle",d.fillText("\u6D3B",r*.52,292),d.fillText("\u7740",r*.52,482),d.restore()};u(n,l),e&&u(e,an(216)),co(n,e,r*.52+136,548,68,"\u4F59\u534E","#a82420","#f5efe3",!0),n.fillStyle="rgba(212,175,55,0.82)",n.font=`500 22px ${Bn}`,n.textAlign="center",n.fillText("\u4F59\u534E \u8457 \xB7 \u7CBE\u88C5\u7EAA\u5FF5\u7248",r*.52,646),n.save(),n.strokeStyle=l,n.lineWidth=3.2,n.beginPath(),n.moveTo(84,774),n.quadraticCurveTo(r*.52,756,r-54,776),n.stroke();for(let d=1;d<=4;d++)n.globalAlpha=.45-d*.08,n.lineWidth=1.4,n.beginPath(),n.moveTo(104+d*16,776+d*18),n.quadraticCurveTo(r*.52,760+d*20,r-74-d*16,778+d*18),n.stroke();e&&(e.strokeStyle=an(202),e.lineWidth=3.6,e.beginPath(),e.moveTo(84,774),e.quadraticCurveTo(r*.52,756,r-54,776),e.stroke()),n.restore(),n.fillStyle=l,n.font=`600 22px ${Bn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178 \xB7 \u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E",r*.52,926)}d2(n,e,r,a),n.restore()}var Sm=[{id:"moonmath-manual",column:"tech",title:"The MoonMath Manual",subtitle:"to zk-SNARKs \xB7 A Pen-and-Paper Introduction",author:"Mirco Richter et al.",publisher:"Least Authority",year:"2022",pages:229,url:"https://github.com/LeastAuthority/moonmath-manual",dimensions:{thickness:.31,height:2.5,depth:1.92},binding:{coverColor:"#111625",backColor:"#0e1320",spineColor:"#111625",pageTint:"#f4f6fa",headbandColors:["#5ec2c6","#111625"],roughness:.64,metalness:.1,raisedBands:0},palette:{primary:"#111625",secondary:"#8a99b8",accent:"#5ec2c6",ink:"#f4f6fa"}},{id:"applied-cryptography",column:"tech",title:"Applied Cryptography",subtitle:"Protocols, Algorithms, and Source Code in C",author:"Bruce Schneier",publisher:"Wiley",year:"1996",pages:784,url:"https://www.schneier.com/books/applied-cryptography/",dimensions:{thickness:.5,height:2.42,depth:1.88},binding:{coverColor:"#9e1b22",backColor:"#8b171d",spineColor:"#981920",pageTint:"#f6f2e8",headbandColors:["#f5c242","#9e1b22"],roughness:.58,metalness:.06,raisedBands:0},palette:{primary:"#9e1b22",secondary:"#1f1416",accent:"#f5c242",ink:"#ffffff"}},{id:"intro-linear-algebra",column:"tech",title:"Introduction to Linear Algebra",subtitle:"Fifth Edition",author:"Gilbert Strang",publisher:"Wellesley-Cambridge Press",year:"2016",pages:584,url:"https://math.mit.edu/linearalgebra/",dimensions:{thickness:.42,height:2.4,depth:1.86},binding:{coverColor:"#1d4e89",backColor:"#184275",spineColor:"#1b4980",pageTint:"#f8f7f2",headbandColors:["#2e9e5b","#ffffff"],roughness:.66,metalness:.04,raisedBands:0},palette:{primary:"#1d4e89",secondary:"#2e9e5b",accent:"#d64045",ink:"#ffffff"}},{id:"graduate-applied-crypto",column:"tech",title:"A Graduate Course in Applied Cryptography",subtitle:"Version 0.6",author:"Dan Boneh & Victor Shoup",publisher:"Stanford & NYU",year:"2023",pages:1116,url:"https://toc.cryptobook.us/",dimensions:{thickness:.56,height:2.52,depth:1.96},binding:{coverColor:"#f4f1ea",backColor:"#eeeae0",spineColor:"#7a1c1c",pageTint:"#f7f4ec",headbandColors:["#7a1c1c","#d4af37"],roughness:.72,metalness:.08,raisedBands:4},palette:{primary:"#f4f1ea",secondary:"#7a1c1c",accent:"#d4af37",ink:"#221b18"}},{id:"security-engineering",column:"tech",title:"Security Engineering",subtitle:"A Guide to Building Dependable Distributed Systems \xB7 3rd Ed.",author:"Ross Anderson",publisher:"Wiley",year:"2020",pages:1232,url:"https://www.cl.cam.ac.uk/archive/rja14/book.html",dimensions:{thickness:.6,height:2.48,depth:1.94},binding:{coverColor:"#1c252c",backColor:"#182026",spineColor:"#1c252c",pageTint:"#f5f4ef",headbandColors:["#1f6e78","#e09f3e"],roughness:.62,metalness:.07,raisedBands:0},palette:{primary:"#1c252c",secondary:"#1f6e78",accent:"#e09f3e",ink:"#f5f7f9"}},{id:"serious-cryptography",column:"tech",title:"Serious Cryptography",subtitle:"A Practical Introduction to Modern Encryption",author:"Jean-Philippe Aumasson",publisher:"No Starch Press",year:"2017",pages:312,url:"https://nostarch.com/seriouscrypto",dimensions:{thickness:.34,height:2.38,depth:1.82},binding:{coverColor:"#1e1f22",backColor:"#1a1b1e",spineColor:"#1e1f22",pageTint:"#f6f4ee",headbandColors:["#f4c430","#d93829"],roughness:.68,metalness:.05,raisedBands:0},palette:{primary:"#1e1f22",secondary:"#f4c430",accent:"#d93829",ink:"#f6f4ee"}}],yt='Georgia, "Times New Roman", serif',Wt='"Helvetica Neue", "Avenir Next", Arial, sans-serif',Vd='"Arial Narrow", "Impact", "Helvetica Neue", sans-serif',Vt=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`},_h=(n,e)=>{n&&typeof n.setLineDash=="function"&&n.setLineDash(e)};function Oi(n,e,t,i,s,r){let a=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Hd(n,e,t,i,s,r,a=6,o=.024){for(let c=i;c<i+r;c+=a)n.fillStyle=c/a%2===0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${o})`,n.fillRect(t,c,s,1.5),e&&(e.fillStyle=c/a%2===0?Vt(134):Vt(122),e.fillRect(t,c,s,1.5));for(let c=t;c<t+s;c+=a)n.fillStyle=c/a%2===0?`rgba(255,255,255,${o*.8})`:`rgba(0,0,0,${o*.8})`,n.fillRect(c,i,1.4,r),e&&(e.fillStyle=c/a%2===0?Vt(133):Vt(123),e.fillRect(c,i,1.4,r))}function nt(n,e,t,i,s,r,a,o="center",c=188,l=0){for(let[u,d]of[[n,a],[e,Vt(c)]]){if(!u)continue;u.save(),u.font=r,u.textAlign=o,u.textBaseline="middle";let h=l>0&&typeof u.measureText=="function"&&u.measureText(t)?.width||0;u.translate(i,s),h>l&&u.scale(l/h,1),u.fillStyle=d,u.fillText(t,0,0),u.restore()}}function mi(n,e,t,i,s,r,a,o,c,l=194){for(let[u,d]of[[n,o],[e,Vt(l)]]){if(!u)continue;u.save(),u.translate(i,s),u.rotate(Math.PI/2),u.font=a,u.textAlign="center",u.textBaseline="middle";let h=c>0&&typeof u.measureText=="function"&&u.measureText(t)?.width||0;u.translate(0,r),h>c&&u.scale(c/h,1),u.fillStyle=d,u.fillText(t,0,0),u.restore()}}function sn(n,e,t,i,s,r,a,o=190){n.fillStyle=a,n.fillRect(t,i,s,r),e&&(e.fillStyle=Vt(o),e.fillRect(t,i,s,r))}function Mm(n,e,t,i,s,r,a,o){for(let[c,l,u]of[[n,a,o],[e,Vt(194),Vt(128)]])c&&(c.beginPath(),c.arc(t,i,s,0,Math.PI*2),c.fillStyle=l,c.fill(),r!==0&&(c.beginPath(),c.arc(t+r,i-s*.08,s*.88,0,Math.PI*2),c.fillStyle=u,c.fill()))}function bm(n,e,t,i,s,r,a,o=195){for(let[c,l,u]of[[n,r,a],[e,Vt(o),Vt(132)]])if(c){c.save(),c.translate(t,i),c.fillStyle=l;for(let d=0;d<10;d++)c.save(),c.rotate(d*Math.PI*2/10),c.fillRect(-s*.14,-s,s*.28,s*.34),c.restore();c.beginPath(),c.arc(0,0,s*.78,0,Math.PI*2),c.fill(),c.beginPath(),c.arc(0,0,s*.42,0,Math.PI*2),c.fillStyle=u,c.fill(),c.fillStyle=l;for(let d=0;d<3;d++)c.save(),c.rotate(d*Math.PI/3),c.fillRect(-s*.06,-s*.32,s*.12,s*.64),c.restore();c.restore()}}function xm(n,e,t,i=384,s=1024){let r=i,a=s,o=r*.5;switch(n.fillStyle=t.binding?.spineColor||"#1b2230",n.fillRect(0,0,r,a),e&&(e.fillStyle=Vt(128),e.fillRect(0,0,r,a)),Hd(n,e,0,0,r,a,6,.025),t?.id){case"moonmath-manual":{n.strokeStyle="rgba(94,194,198,0.65)",n.lineWidth=2.2,n.beginPath(),n.arc(o,84,34,0,Math.PI*2),n.stroke(),Mm(n,e,o,84,22,11,"#5ec2c6","#111625"),sn(n,e,48,142,r-96,2.5,"#5ec2c6",178),mi(n,e,"THE MOONMATH MANUAL",o,505,-24,`700 40px ${Wt}`,"#f4f6fa",640,200),mi(n,e,"zk-SNARKs  \xB7  RICHTER ET AL.",o,505,28,`600 24px ${Wt}`,"#5ec2c6",610,182),sn(n,e,48,882,r-96,2,"rgba(138,153,184,0.6)",168),nt(n,e,"Least Authority",o,938,`600 26px ${Wt}`,"#f4f6fa","center",188,r-76);break}case"applied-cryptography":{n.fillStyle="#1f1416",n.fillRect(0,0,r,146),n.fillRect(0,872,r,a-872),sn(n,e,0,142,r,5,"#f5c242",202),sn(n,e,0,152,r,2.5,"#f5c242",190),sn(n,e,0,864,r,2.5,"#f5c242",190),sn(n,e,0,872,r,5,"#f5c242",202),nt(n,e,"2ND ED.",o,82,`700 26px ${yt}`,"#f5c242","center",196),mi(n,e,"APPLIED CRYPTOGRAPHY",o,508,-26,`700 42px ${yt}`,"#ffffff",640,206),mi(n,e,"SCHNEIER",o,508,30,`700 30px ${yt}`,"#f5c242",520,196),nt(n,e,"W I L E Y",o,946,`700 32px ${yt}`,"#f5c242","center",204,r-70);break}case"intro-linear-algebra":{nt(n,e,"STRANG",o,78,`700 34px ${yt}`,"#ffffff","center",196,r-70),sn(n,e,36,114,r-72,12,"#2e9e5b",186),sn(n,e,36,132,r-72,4,"#d64045",180),mi(n,e,"Introduction to Linear Algebra",o,512,-20,`700 39px ${yt}`,"#ffffff",650,200),mi(n,e,"5th Ed.",o,512,30,`italic 600 26px ${yt}`,"#9be3b8",300,184),sn(n,e,42,882,r-84,6,"#2e9e5b",182),n.strokeStyle="#ffffff",n.lineWidth=2.5,Oi(n,o-64,912,128,56,6),n.stroke(),nt(n,e,"WCP",o,940,`700 30px ${yt}`,"#ffffff","center",198);break}case"graduate-applied-crypto":{for(let l of[126,608,816,908]){let u=n.createLinearGradient(0,l-13,0,l+13);if(u.addColorStop(0,"rgba(255,235,200,0.22)"),u.addColorStop(.45,"#8e2424"),u.addColorStop(1,"rgba(15,4,4,0.48)"),n.fillStyle=u,n.fillRect(14,l-12,r-28,24),sn(n,e,18,l-15,r-36,3,"#d4af37",208),sn(n,e,18,l+12,r-36,3,"#d4af37",208),e){let d=e.createLinearGradient(0,l-14,0,l+14);d.addColorStop(0,Vt(92)),d.addColorStop(.5,Vt(224)),d.addColorStop(1,Vt(90)),e.fillStyle=d,e.fillRect(14,l-12,r-28,24)}}n.fillStyle="#581216",n.fillRect(42,158,r-84,420),n.strokeStyle="#d4af37",n.lineWidth=3,n.strokeRect(42,158,r-84,420),e&&(e.strokeStyle=Vt(202),e.lineWidth=3,e.strokeRect(42,158,r-84,420)),nt(n,e,"\u2726",o,68,`700 28px ${yt}`,"#d4af37","center",204),mi(n,e,"A Graduate Course in",o,368,-24,`italic 30px ${yt}`,"#f4f1ea",390,198),mi(n,e,"Applied Cryptography",o,368,22,`700 34px ${yt}`,"#f4f1ea",390,206),mi(n,e,"Boneh & Shoup",o,712,0,`700 25px ${yt}`,"#d4af37",172,198),nt(n,e,"v0.6",o,862,`italic 600 24px ${yt}`,"#f4f1ea","center",190),nt(n,e,"STANFORD \xB7 NYU",o,962,`700 22px ${yt}`,"#d4af37","center",198,r-64);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,456),sn(n,e,0,452,r,9,"#e09f3e",196),n.fillStyle="#e09f3e",Oi(n,o-84,52,168,48,24),n.fill(),e&&(e.fillStyle=Vt(194),Oi(e,o-84,52,168,48,24),e.fill()),nt(n,null,"3RD ED.",o,76,`800 24px ${Wt}`,"#1c252c"),mi(n,e,"SECURITY",o,505,-46,`800 46px ${Wt}`,"#f5f7f9",620,206),mi(n,e,"ENGINEERING",o,505,6,`800 46px ${Wt}`,"#f5f7f9",620,206),mi(n,e,"ROSS ANDERSON",o,505,56,`700 25px ${Wt}`,"#e09f3e",560,190),sn(n,e,52,898,r-104,4,"#e09f3e",186),nt(n,e,"WILEY",o,950,`800 34px ${Wt}`,"#f5f7f9","center",200);break}default:{let l=Math.round(a*.13);n.fillStyle="#f4c430",n.fillRect(0,0,r,l),sn(n,e,0,l,r,6,"#d93829",186),bm(n,e,o,l*.5,36,"#1e1f22","#f4c430",196),mi(n,e,"SERIOUS CRYPTOGRAPHY",o,520,-24,`800 40px ${Vd}`,"#f6f4ee",640,204),sn(n,e,o-4,230,8,580,"#d93829",184),mi(n,e,"AUMASSON",o,520,36,`700 27px ${Wt}`,"#f4c430",500,192),sn(n,e,44,906,r-88,4,"#d93829",184),nt(n,e,"NO STARCH",o,952,`800 25px ${Wt}`,"#f6f4ee","center",194,r-68);break}}let c=n.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(0,0,0,0.34)"),c.addColorStop(.06,"rgba(0,0,0,0.14)"),c.addColorStop(.36,"rgba(255,255,255,0.09)"),c.addColorStop(.62,"rgba(255,255,255,0.03)"),c.addColorStop(.94,"rgba(0,0,0,0.16)"),c.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=c,n.fillRect(0,0,r,a);for(let l of[18,r-22])n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(l,0,5,a),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(l+5,0,3,a),e&&(e.fillStyle=Vt(86),e.fillRect(l,0,5,a),e.fillStyle=Vt(142),e.fillRect(l+5,0,3,a));n.fillStyle="rgba(0,0,0,0.24)",n.fillRect(0,0,r,8),n.fillRect(0,a-8,r,8)}function wm(n,e,t,i=720,s=1024){let r=i,a=s,o=382;switch(n.fillStyle=t.binding?.coverColor||"#1b2230",n.fillRect(0,0,r,a),e&&(e.fillStyle=Vt(128),e.fillRect(0,0,r,a)),Hd(n,e,0,0,r,a,7,.02),t?.id){case"moonmath-manual":{let l=n.createRadialGradient(o,600,30,o,600,340);l.addColorStop(0,"rgba(94,194,198,0.16)"),l.addColorStop(.55,"rgba(28,42,76,0.22)"),l.addColorStop(1,"rgba(17,22,37,0)"),n.fillStyle=l,n.fillRect(48,0,r-48,a),[14,7,0,-7,-14].forEach((h,f)=>Mm(n,e,o+(f-2)*72,96,18,h,f===2?"#f4f6fa":"#5ec2c6","#111625")),nt(n,e,"THE MOONMATH",o,196,`700 54px ${Wt}`,"#f4f6fa","center",206,560),nt(n,e,"MANUAL",o,260,`700 54px ${Wt}`,"#f4f6fa","center",206,560),nt(n,e,"to zk-SNARKs",o,318,`600 30px ${Wt}`,"#5ec2c6","center",190),nt(n,e,"A Pen-and-Paper Introduction",o,358,`400 22px ${Wt}`,"#8a99b8","center",176);let u=625;[190,142,92].forEach((h,f)=>{for(let[g,_]of[[n,f===1?"#5ec2c6":"rgba(138,153,184,0.48)"],[e,Vt(172)]])g&&(g.save(),f===0&&_h(g,[7,7]),g.strokeStyle=_,g.lineWidth=f===1?2.4:1.6,g.beginPath(),g.arc(o,u,h,0,Math.PI*2),g.stroke(),g.restore())});let d=[[o-134,u-48],[o-62,u-118],[o+74,u-108],[o+138,u+26],[o+42,u+128],[o-88,u+96]];n.strokeStyle="rgba(94,194,198,0.55)",n.lineWidth=2,n.beginPath(),d.forEach(([h,f],g)=>{let[_,m]=d[(g+2)%d.length];n.moveTo(h,f),n.lineTo(_,m)}),n.stroke(),n.strokeStyle="#f4f6fa",n.lineWidth=3,n.beginPath(),n.moveTo(o+145,u-125),n.bezierCurveTo(o-165,u-85,o-165,u+85,o+145,u+125),n.stroke(),d.forEach(([h,f],g)=>{n.fillStyle=g%2===0?"#5ec2c6":"#f4f6fa",n.beginPath(),n.arc(h,f,6.5,0,Math.PI*2),n.fill(),e&&(e.fillStyle=Vt(206),e.beginPath(),e.arc(h,f,6.5,0,Math.PI*2),e.fill())}),nt(n,e,"e : G\u2081 \xD7 G\u2082 \u2192 G_T   \xB7   E(\u{1D53D}_p)",o,u,`600 21px ${yt}`,"#5ec2c6","center",192),nt(n,e,"Mirco Richter et al.",o,898,`500 25px ${Wt}`,"#f4f6fa","center",188),nt(n,e,"LEAST AUTHORITY",o,948,`700 22px ${Wt}`,"#5ec2c6","center",192);break}case"applied-cryptography":{let l=["4A 9F 0C E2 71 B8 3D 56 A0 19 C4 8E 2B F7 63 D1","F1 28 6E B3 95 04 D7 8C 3A E9 52 1F 7B C0 46 AD","83 D0 5B 17 C9 4E A2 6F 08 75 E3 9A 31 B6 FC 24"];for(let u=0;u<14;u++)nt(n,e,l[u%3],o,178+u*50,"600 20px monospace","rgba(25,6,8,0.24)","center",108,590);n.fillStyle="#1f1416",n.fillRect(0,0,r,134),n.fillRect(0,896,r,a-896),sn(n,e,0,130,r,5,"#f5c242",206),sn(n,e,0,140,r,2.5,"#f5c242",192),sn(n,e,0,888,r,2.5,"#f5c242",192),sn(n,e,0,896,r,5,"#f5c242",206),nt(n,e,"S E C O N D   E D I T I O N",o,72,`700 24px ${yt}`,"#f5c242","center",198),nt(n,e,"APPLIED",o,238,`700 64px ${yt}`,"#ffffff","center",212,590),nt(n,e,"CRYPTOGRAPHY",o,314,`700 62px ${yt}`,"#ffffff","center",212,590),sn(n,e,o-220,366,440,4,"#f5c242",200),nt(n,e,"Protocols, Algorithms, and Source Code in C",o,412,`italic 26px ${yt}`,"#fbe6a2","center",190,580),n.fillStyle="rgba(31,20,22,0.82)",Oi(n,o-190,468,380,290,10),n.fill(),n.strokeStyle="#f5c242",n.lineWidth=3,n.stroke(),e&&(e.strokeStyle=Vt(202),e.lineWidth=3,Oi(e,o-190,468,380,290,10),e.stroke()),n.strokeRect(o-140,496,108,42),n.strokeRect(o+32,496,108,42),n.strokeRect(o-46,582,92,44),n.strokeRect(o-140,690,108,42),n.strokeRect(o+32,690,108,42),n.beginPath(),n.moveTo(o+86,538),n.lineTo(o+86,604),n.lineTo(o+46,604),n.moveTo(o-86,538),n.lineTo(o-86,650),n.lineTo(o+86,690),n.moveTo(o+86,604),n.lineTo(o-86,690),n.moveTo(o-46,604),n.lineTo(o-86,604),n.stroke(),nt(n,e,"L\u1D62\u208B\u2081",o-86,517,`700 20px ${yt}`,"#ffffff","center",192),nt(n,e,"R\u1D62\u208B\u2081",o+86,517,`700 20px ${yt}`,"#ffffff","center",192),nt(n,e,"F(K\u1D62)",o,604,`700 20px ${yt}`,"#f5c242","center",196),nt(n,e,"L\u1D62",o-86,711,`700 20px ${yt}`,"#ffffff","center",192),nt(n,e,"R\u1D62",o+86,711,`700 20px ${yt}`,"#ffffff","center",192),nt(n,e,"BRUCE SCHNEIER",o,826,`700 38px ${yt}`,"#ffffff","center",206,560),nt(n,e,"W I L E Y",o,956,`700 32px ${yt}`,"#f5c242","center",204);break}case"intro-linear-algebra":{nt(n,e,"GILBERT STRANG",o,82,`600 28px ${yt}`,"#d6e6fa","center",192),sn(n,e,96,110,r-156,6,"#2e9e5b",186),nt(n,e,"Introduction to",o,168,`400 48px ${yt}`,"#ffffff","center",204),nt(n,e,"Linear Algebra",o,232,`700 62px ${yt}`,"#ffffff","center",210,580),nt(n,e,"Fifth Edition",o,284,`italic 600 27px ${yt}`,"#a8ecc4","center",188);let l=94,u=324,d=576,h=536,f=l+150,g=u+288,_=l+d-150,m=u+288;n.fillStyle="#fbfbf8",Oi(n,l,u,d,h,8),n.fill(),n.strokeStyle="#2e9e5b",n.lineWidth=4,n.stroke(),e&&(e.fillStyle=Vt(150),Oi(e,l,u,d,h,8),e.fill());let p=(M,x,v,w,b,R,S,A)=>{n.beginPath(),n.moveTo(M,x),n.lineTo(M+v,x+w),n.lineTo(M+v+b,x+w+R),n.lineTo(M+b,x+R),n.closePath(),n.fillStyle=S,n.fill(),n.strokeStyle=A,n.lineWidth=3,n.stroke()};p(f,g,-92,-66,74,-102,"rgba(46,158,91,0.16)","#2e9e5b"),p(f,g,-74,102,88,64,"rgba(214,64,69,0.15)","#d64045"),p(_,m,-74,-102,92,-66,"rgba(29,78,137,0.16)","#1d4e89"),p(_,m,-88,64,74,102,"rgba(214,64,69,0.15)","#d64045"),n.strokeStyle="#1d4e89",n.lineWidth=3,n.beginPath(),n.moveTo(f+36,g-88),n.quadraticCurveTo(o,g-134,_-36,m-88),n.stroke(),n.strokeStyle="#d64045",_h(n,[6,5]),n.beginPath(),n.moveTo(f+42,g+78),n.lineTo(_-8,m+4),n.stroke(),_h(n,[]),nt(n,null,"THE FOUR FUNDAMENTAL SUBSPACES",o,u+34,`700 19px ${Wt}`,"#1d4e89"),nt(n,null,"\u211D\u207F",l+138,u+74,`700 26px ${yt}`,"#1d4e89"),nt(n,null,"\u211D\u1D50",l+d-138,u+74,`700 26px ${yt}`,"#1d4e89"),nt(n,null,"Ax = b",o,g-128,`italic 700 22px ${yt}`,"#1d4e89"),nt(n,null,"Ax = 0",o,g+64,`italic 600 19px ${yt}`,"#d64045"),nt(n,null,"C(A\u1D40)",f-10,g-90,`700 22px ${yt}`,"#1f7a44"),nt(n,null,"dim r",f-10,g-62,`600 16px ${Wt}`,"#1f7a44"),nt(n,null,"N(A)",f+6,g+82,`700 22px ${yt}`,"#b52b30"),nt(n,null,"dim n\u2212r",f+6,g+108,`600 16px ${Wt}`,"#b52b30"),nt(n,null,"C(A)",_+10,m-90,`700 22px ${yt}`,"#1d4e89"),nt(n,null,"dim r",_+10,m-62,`600 16px ${Wt}`,"#1d4e89"),nt(n,null,"N(A\u1D40)",_-6,m+82,`700 22px ${yt}`,"#b52b30"),nt(n,null,"dim m\u2212r",_-6,m+108,`600 16px ${Wt}`,"#b52b30"),nt(n,null,"C(A\u1D40) \u22A5 N(A)     \xB7     C(A) \u22A5 N(A\u1D40)",o,u+h-30,`600 18px ${yt}`,"#1d4e89"),nt(n,e,"WELLESLEY - CAMBRIDGE PRESS",o,932,`700 24px ${yt}`,"#ffffff","center",194);break}case"graduate-applied-crypto":{n.fillStyle="#7a1c1c",n.fillRect(0,0,158,a),Hd(n,e,0,0,158,a,5,.032),sn(n,e,156,0,7,a,"#d4af37",212),sn(n,e,167,0,2,a,"#b89228",186);let l=440,u=216,d=352,h=448,f=406;n.strokeStyle="rgba(122,28,28,0.38)",n.lineWidth=2,n.strokeRect(194,48,486,a-96),nt(n,e,"A Graduate Course in",l,146,`400 42px ${yt}`,"#221b18","center",166,450),nt(n,e,"Applied Cryptography",l,206,`700 46px ${yt}`,"#221b18","center",170,456),sn(n,e,l-160,252,320,3,"#7a1c1c",176),nt(n,e,"Version 0.6",l,286,`italic 600 24px ${yt}`,"#7a1c1c","center",164),n.fillStyle="#faf8f2",Oi(n,u,d,h,f,8),n.fill(),n.strokeStyle="#7a1c1c",n.lineWidth=2.2,n.stroke(),n.fillStyle="#f2ece0",Oi(n,u+24,d+56,116,232,8),n.fill(),n.stroke(),Oi(n,u+h-140,d+56,116,232,8),n.fill(),n.stroke(),nt(n,null,"Ch",u+82,d+104,`700 32px ${yt}`,"#7a1c1c"),nt(n,null,"b \u2190 {0,1}",u+82,d+156,`400 17px ${yt}`,"#221b18"),nt(n,null,"k \u2190 Gen()",u+82,d+186,`400 17px ${yt}`,"#221b18"),nt(n,null,"\u{1D49C}",u+h-82,d+108,`italic 700 36px ${yt}`,"#7a1c1c"),nt(n,null,"PPT",u+h-82,d+162,`600 17px ${Wt}`,"#221b18");for(let[g,_,m]of[[d+92,"pk",!0],[d+146,"m\u2080, m\u2081 \u2208 \u2133",!1],[d+202,"c* \u2190 Enc(k, m_b)",!0],[d+256,"b\u0302 \u2208 {0, 1}",!1]]){let p=u+148,M=u+h-148,x=m?M:p,v=m?-9:9;n.strokeStyle="#221b18",n.lineWidth=2,n.beginPath(),n.moveTo(p,g),n.lineTo(M,g),n.moveTo(x+v,g-5),n.lineTo(x,g),n.lineTo(x+v,g+5),n.stroke(),nt(n,null,_,l,g-14,`italic 17px ${yt}`,"#221b18")}nt(n,null,"Adv_CPA[\u{1D49C}, \u03A0] = | Pr[ b\u0302 = b ] \u2212 1/2 | \u2264 negl(\u03BB)",l,d+f-38,`600 18px ${yt}`,"#7a1c1c"),nt(n,e,"Dan Boneh   &   Victor Shoup",l,846,`700 28px ${yt}`,"#221b18","center",172,440),nt(n,e,"STANFORD  \xB7  NYU",l,908,`700 20px ${Wt}`,"#7a1c1c","center",168);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,560),sn(n,e,0,556,r,10,"#e09f3e",202);let l=290,u=[[o,l],[o-165,l-110],[o+165,l-110],[o-205,l+65],[o+205,l+65],[o-82,l-185],[o+82,l-185],[o-96,l+155],[o+96,l+155],[o-72,l-32],[o+72,l-32],[o,l+88]];for(let d of[210,132])n.save(),_h(n,[8,6]),n.strokeStyle="rgba(245,247,249,0.25)",n.lineWidth=2,n.beginPath(),n.arc(o,l,d,0,Math.PI*2),n.stroke(),n.restore();n.strokeStyle="rgba(245,247,249,0.42)",n.lineWidth=2.2,n.beginPath();for(let d=0;d<u.length;d++)for(let h=d+1;h<u.length;h++)Math.hypot(u[d][0]-u[h][0],u[d][1]-u[h][1])<195&&(n.moveTo(u[d][0],u[d][1]),n.lineTo(u[h][0],u[h][1]));n.stroke(),u.forEach(([d,h],f)=>{let g=f===0||f>8;n.fillStyle=g?"#e09f3e":"#f5f7f9",n.beginPath(),n.arc(d,h,g?10:6.5,0,Math.PI*2),n.fill(),n.strokeStyle="#1c252c",n.lineWidth=2.5,n.stroke(),e&&(e.fillStyle=Vt(198),e.beginPath(),n.arc(d,h,g?10:6.5,0,Math.PI*2),e.arc(d,h,g?10:6.5,0,Math.PI*2),e.fill())}),n.fillStyle="#e09f3e",Oi(n,o-118,594,236,44,22),n.fill(),nt(n,null,"3RD EDITION",o,616,`800 22px ${Wt}`,"#1c252c"),nt(n,e,"SECURITY",o,696,`800 64px ${Wt}`,"#f5f7f9","center",210,580),nt(n,e,"ENGINEERING",o,766,`800 64px ${Wt}`,"#f5f7f9","center",210,580),nt(n,e,"A Guide to Building Dependable Distributed Systems",o,824,`500 22px ${Wt}`,"#9ec5cb","center",178,580),nt(n,e,"ROSS ANDERSON",o,886,`700 30px ${Wt}`,"#e09f3e","center",198),nt(n,e,"WILEY",o,954,`800 28px ${Wt}`,"#f5f7f9","center",198);break}default:{let l=Math.round(a*.13),u=626;n.fillStyle="#f4c430",n.fillRect(0,0,r,l);for(let h=12;h<l-8;h+=8)n.fillStyle="rgba(30,31,34,0.08)",n.fillRect(0,h,r,2);nt(n,null,"THE FINEST IN GEEK ENTERTAINMENT\u2122",o,l*.52,`800 18px ${Wt}`,"#1e1f22"),sn(n,e,0,l,r,6,"#1e1f22",150),nt(n,e,"SERIOUS",o,206,`800 72px ${Vd}`,"#f6f4ee","center",210,580),nt(n,e,"CRYPTOGRAPHY",o,282,`800 70px ${Vd}`,"#f6f4ee","center",210,580);for(let[h,f]of[[n,"#d93829"],[e,Vt(178)]])h&&(h.save(),h.translate(o,358),h.rotate(-.022),h.fillStyle=f,Oi(h,-284,-26,568,52,4),h.fill(),h===n&&(h.font=`700 20px ${Wt}`,h.fillStyle="#ffffff",h.textAlign="center",h.textBaseline="middle",h.fillText("A PRACTICAL INTRODUCTION TO MODERN ENCRYPTION",0,1)),h.restore());for(let[h,f,g]of[[n,"#f4c430","#1e1f22"],[e,Vt(198),Vt(128)]])if(h){h.save(),h.strokeStyle=f,h.lineWidth=18,h.beginPath(),h.arc(o,u-118,68,Math.PI,0),h.stroke(),[178,146,108,66].forEach((_,m)=>{h.strokeStyle=m%2===0?f:h===n?"#f6f4ee":Vt(192),h.lineWidth=m===0?5:3,h.beginPath(),h.arc(o,u,_,0,Math.PI*2),h.stroke()});for(let _=0;_<52;_++){let m=_*Math.PI*2/52,p=_%2===0?146:162;h.strokeStyle=h===n?"#f6f4ee":Vt(188),h.lineWidth=_%2===0?2.2:1.2,h.beginPath(),h.moveTo(o+Math.cos(m)*p,u+Math.sin(m)*p),h.lineTo(o+Math.cos(m)*176,u+Math.sin(m)*176),h.stroke()}h.fillStyle=f,h.beginPath(),h.arc(o,u-10,20,0,Math.PI*2),h.moveTo(o-11,u-2),h.lineTo(o-18,u+34),h.lineTo(o+18,u+34),h.lineTo(o+11,u-2),h.closePath(),h.fill(),h.fillStyle=g,h.beginPath(),h.arc(o,u-10,9,0,Math.PI*2),h.fill(),h.restore()}let d="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let h=0;h<26;h++){let f=h*Math.PI*2/26-Math.PI/2;nt(n,null,d[h],o+Math.cos(f)*127,u+Math.sin(f)*127,`700 15px ${yt}`,h%2===0?"#f4c430":"#f6f4ee")}nt(n,e,"JEAN-PHILIPPE AUMASSON",o,876,`700 28px ${Wt}`,"#f4c430","center",196),bm(n,e,o-122,946,20,"#f6f4ee","#1e1f22",194),nt(n,e,"NO STARCH PRESS",o+18,946,`800 22px ${Wt}`,"#f6f4ee","center",192);break}}let c=n.createLinearGradient(0,0,56,0);if(c.addColorStop(0,"rgba(0,0,0,0.28)"),c.addColorStop(.58,"rgba(0,0,0,0.06)"),c.addColorStop(.66,"rgba(0,0,0,0.34)"),c.addColorStop(.76,"rgba(255,255,255,0.10)"),c.addColorStop(1,"rgba(0,0,0,0.0)"),n.fillStyle=c,n.fillRect(0,0,56,a),n.strokeStyle="rgba(255,255,255,0.07)",n.lineWidth=3,n.strokeRect(2,2,r-4,a-4),e){let l=e.createLinearGradient(30,0,48,0);l.addColorStop(0,Vt(132)),l.addColorStop(.45,Vt(80)),l.addColorStop(.82,Vt(148)),l.addColorStop(1,Vt(128)),e.fillStyle=l,e.fillRect(30,0,18,a)}}var Wd=[...gm,...Sm],Xd=384,qd=1024,Ea=288,Ra=768,Yd=720,$d=1024,Pa=540,Ca=768;function vh(n){return!n||typeof n!="string"?null:n.startsWith("book:")?n.slice(5):n}function f2(n,e,t,i=14,s=6){let r=new Gt(n,e,i,s),a=r.attributes.position;for(let o=0;o<a.count;o+=1){let l=a.getX(o)/Math.max(1e-4,n)+.5,u=Math.exp(-Math.pow((l-.07)/.045,2))+Math.exp(-Math.pow((l-.93)/.045,2)),d=Math.sin(l*Math.PI)*t-u*(t*.22);a.setZ(o,d)}return r.computeVertexNormals(),r}function p2(n,e){if(!e)return{map:null,bumpMap:null};let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d"),s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");if(i&&r){i.fillStyle="#fbf8f0",i.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let c=0;c<256;c+=2){let l=240+c*17%14;i.fillStyle=`rgb(${l}, ${l-3}, ${l-9})`,i.fillRect(c,0,1,256);let u=c%4===0?148:112;r.fillStyle=`rgb(${u}, ${u}, ${u})`,r.fillRect(c,0,1,256)}i.fillStyle="rgba(155, 138, 112, 0.08)";for(let c=16;c<256;c+=32)i.fillRect(c,0,2,256)}let a=n(new Cn(t));a.colorSpace=qt,a.wrapS=a.wrapT=Wi,a.repeat.set(3,1);let o=n(new Cn(s));return o.wrapS=o.wrapT=Wi,o.repeat.set(3,1),{map:a,bumpMap:o}}function m2(n,e,t){if(!e)return null;let i=document.createElement("canvas");i.width=128,i.height=32;let s=i.getContext("2d");if(s){let[a,o]=t||["#c8a464","#2b303a"];for(let c=0;c<128;c+=8)s.fillStyle=c/8%2===0?a:o,s.fillRect(c,0,8,32);s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(0,24,128,8)}let r=n(new Cn(i));return r.colorSpace=qt,r}function g2(n){let e=n?.books;if(!e)return null;if(Array.isArray(e)){let t=new Map;for(let i of e)i&&typeof i.id=="string"&&t.set(i.id,i);return t}return typeof e=="object"?new Map(Object.entries(e)):null}function _2(n){let e=g2(n);if(!e)return Wd;let t=new Map(Wd.map(s=>[s.id,s]));return(Array.isArray(n.books)?Array.from(e.keys(),s=>t.get(s)).filter(Boolean):Wd).map(s=>{let r=e.get(s.id);return r?{...s,title:r.title??s.title,subtitle:r.subtitle??s.subtitle,author:r.author??s.author,publisher:r.publisher??s.publisher,year:r.year??s.year,url:r.url??s.url,badgeEn:r.badge_en??r.badgeEn??s.badgeEn,badgeZh:r.badge_zh??r.badgeZh??s.badgeZh}:s})}function Tm(n,e,t,i){if(!t||!n||n.map)return;let s=document.createElement("canvas");s.width=512,s.height=64;let r=s.getContext("2d");if(r){r.scale(512/768,64/96);let o=r.createLinearGradient(0,0,768,96);o.addColorStop(0,"#dfc084"),o.addColorStop(.5,"#c89f58"),o.addColorStop(1,"#e5c88e"),r.fillStyle=o,r.fillRect(0,0,768,96),r.strokeStyle="rgba(52, 36, 14, 0.55)",r.lineWidth=3,r.strokeRect(10,8,748,80),r.fillStyle="#8b6830";for(let c of[34,734])r.beginPath(),r.arc(c,48,6,0,Math.PI*2),r.fill();r.fillStyle="#2a1c0b",r.textAlign="center",r.textBaseline="middle",r.font='600 34px "Baskerville", "Palatino Linotype", Georgia, serif',r.fillText(String(i||""),384,50)}let a=e(new Cn(s));a.colorSpace=qt,n.color.set("#ffffff"),n.map=a,n.needsUpdate=!0}function Am({track:n=a=>a,shadow:e=!0,hasBrowserDom:t=typeof document<"u",textures:i=null,bookConfig:s=null,onTextureLoad:r=()=>{}}={}){function a(C,z,j,ce=.032,we=3){let He=new un(C,z,j,we,Math.min(ce,C*.45,z*.45,j*.45));return n(uh(He,[C,z,j]))}let o=dn(n(new tt({color:"#6e4c32",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.006,roughness:.52,metalness:.06})),{rimColor:"#ffebc8",rimStrength:.14,rimPower:2.9}),c=dn(n(new tt({color:"#cfa87c",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#fff1d4",rimStrength:.15,rimPower:2.8}),l=dn(n(new tt({color:"#b89066",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.007,roughness:.68,metalness:.03})),{rimColor:"#ffedd0",rimStrength:.1,rimPower:3}),u=n(new tt({color:"#cfa968",roughness:.25,metalness:.88})),d=dn(n(new tt({color:"#e5ddd0",map:i?.linen||null,bumpMap:i?.linen||null,bumpScale:.008,roughness:.9})),{rimColor:"#fff4df",rimStrength:.16,rimPower:2.6}),h=n(new tt({color:"#8f4f2d",roughness:.58,metalness:.06})),f=dn(n(new wn({color:"#9db5a5",roughness:.22,metalness:.02,clearcoat:.65,clearcoatRoughness:.16})),{rimColor:"#e8fff2",rimStrength:.18,rimPower:2.5}),g=n(new Dn({color:"#ffe6bd"})),_=null,m=[],p=new Map,M=[],x=!1,v=0,w=!1,b=new wt;b.name="studio-bookshelf";let R=7.64,S=15.25,A=2.76,D=.26,U=R-D*2,W=new G(a(R-.16,.52,A-.14,.03,2),o);W.position.set(0,.34,0),W.castShadow=e,W.receiveShadow=e,b.add(W);let $=n(new pt(.1,.08,.1,16));for(let[C,z]of[[-R/2+.38,-A/2+.32],[R/2-.38,-A/2+.32],[-R/2+.38,A/2-.32],[R/2-.38,A/2-.32]]){let j=new G($,u);j.position.set(C,.05,z),b.add(j)}let N=a(D,S-.36,A,.04,3);for(let C of[-R/2+D/2,R/2-D/2]){let z=new G(N,o);z.position.set(C,(S-.36)/2+.18,0),z.castShadow=e,z.receiveShadow=e,b.add(z)}let H=new G(a(R+.16,.22,A+.14,.03,2),o);H.position.set(0,S-.22,.04),H.castShadow=e,b.add(H);let se=new G(a(R+.32,.2,A+.26,.03,2),o);se.position.set(0,S-.04,.08),se.castShadow=e,b.add(se);let L=new G(n(new vn(R-.24,S-.65,.1)),l);L.position.set(0,S/2+.05,-A/2+.08),L.receiveShadow=e,b.add(L);let ae=n(new vn(.03,S-.72,.02));for(let C=-3;C<=3;C+=.75){let z=new G(ae,o);z.position.set(C,S/2+.05,-A/2+.14),b.add(z)}let J=.22,ee=a(U+.04,J,A-.14,.028,3),le=a(U+.04,.25,.09,.02,2),Pe=[.68,4.04,7.42,10.98,14.18];for(let C of Pe){let z=new G(ee,c);z.position.set(0,C,.02),z.castShadow=e,z.receiveShadow=e,b.add(z);let j=new G(le,o);j.position.set(0,C-.01,A/2-.03),b.add(j)}let Ne=Pe[2]+J/2,ut=Pe[3]-J/2,Je=ut-Ne,lt=new G(a(.22,Je+.04,A-.2,.028,2),o);lt.position.set(0,Ne+Je/2,.01),lt.castShadow=e,lt.receiveShadow=e,b.add(lt);let de=Pe[2]-J/2-(Pe[1]+J/2),ge=new G(a(.2,de+.04,A-.24,.024,2),o);ge.position.set(0,Pe[1]+J/2+de/2,0),ge.castShadow=e,b.add(ge);for(let C of[-1.78,1.78]){let z=new G(n(new vn(3.05,.032,.07)),g);z.position.set(C,ut-.018,.86),b.add(z)}let Te=s?.left_plaque??s?.leftPlaque??"Literature",Ke=s?.right_plaque??s?.rightPlaque??"Research",Ve=n(new tt({color:"#cfa968",roughness:.3,metalness:.82})),rt=n(new tt({color:"#cfa968",roughness:.3,metalness:.82}));t&&M.push(()=>{Tm(Ve,n,t,Te),Tm(rt,n,t,Ke),_=p2(n,t);for(let C of m)C.map=_.map,C.bumpMap=_.bumpMap,C.needsUpdate=!0});let je=n(new un(1.72,.21,.028,2,.008)),pe=new G(je,Ve);pe.position.set(-1.78,Pe[2]-.01,A/2+.022),b.add(pe);let xe=new G(je,rt);xe.position.set(1.78,Pe[2]-.01,A/2+.022),b.add(xe);let Z=[W,H,se,L,lt,ge,pe,xe];function Se(C,z,j){let{thickness:ce,height:we,depth:He}=C.dimensions,dt=C.binding,St=.022,Mt=Math.min(.036,ce*.11),pn=new wt;pn.name=`studio-book-${C.id}`;let Ot=n(new tt({color:dt.spineColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:dt.roughness,metalness:dt.metalness})),jt=n(new tt({color:dt.coverColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:dt.roughness,metalness:dt.metalness,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),rn=n(new tt({color:dt.coverColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:dt.roughness,metalness:dt.metalness})),In=n(new tt({color:dt.backColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:dt.roughness,metalness:dt.metalness})),Sn=n(new tt({color:dt.pageTint||"#f6f2e8",map:_?_.map:null,bumpMap:_?_.bumpMap:null,bumpScale:.004,roughness:.88,metalness:0}));m.push(Sn);let ln=n(new tt({color:dt.headbandColors?.[0]||"#c8a464",roughness:.82})),Ln=!1,tn=!1;function Tn(){if(Ln||x||!t)return!1;Ln=!0;let Oe=document.createElement("canvas");Oe.width=Ea,Oe.height=Ra;let Fe=Oe.getContext("2d"),Be=document.createElement("canvas");Be.width=Ea,Be.height=Ra;let ze=Be.getContext("2d");ze&&(ze.fillStyle="#808080",ze.fillRect(0,0,Ea,Ra),ze.save(),ze.scale(Ea/Xd,Ra/qd)),Fe&&(Fe.save(),Fe.scale(Ea/Xd,Ra/qd),z(Fe,ze,C,Xd,qd),Fe.restore()),ze&&ze.restore();let qe=n(new Cn(Oe));qe.colorSpace=qt,qe.anisotropy=4;let mt=n(new Cn(Be));Ot.color.set("#ffffff"),Ot.map=qe,Ot.bumpMap=mt,Ot.bumpScale=.0055,Ot.needsUpdate=!0;let bt=m2(n,t,dt.headbandColors);return bt&&(ln.color.set("#ffffff"),ln.map=bt,ln.needsUpdate=!0),!0}function $n(Oe=!0){if(tn||x||!t)return!1;tn=!0,Tn();let Fe=document.createElement("canvas");Fe.width=Pa,Fe.height=Ca;let Be=Fe.getContext("2d"),ze=document.createElement("canvas");ze.width=Pa,ze.height=Ca;let qe=ze.getContext("2d");qe&&(qe.fillStyle="#808080",qe.fillRect(0,0,Pa,Ca),qe.save(),qe.scale(Pa/Yd,Ca/$d)),Be&&(Be.save(),Be.scale(Pa/Yd,Ca/$d),j(Be,qe,C,Yd,$d),Be.restore()),qe&&qe.restore();let mt=n(new Cn(Fe));mt.colorSpace=qt,mt.anisotropy=4;let bt=n(new Cn(ze));return jt.color.set("#ffffff"),jt.map=mt,jt.bumpMap=bt,jt.bumpScale=.0048,jt.needsUpdate=!0,p.set(C.id,{image:Fe,dataUrl:""}),Oe&&r(),!0}t&&M.push(Tn);let $t=new wt;$t.position.set(0,we/2,0),pn.add($t);let Zn=n(f2(ce,we,Mt)),mn=new G(Zn,Ot);if(mn.position.set(0,0,He/2-.004),mn.castShadow=e,mn.receiveShadow=e,$t.add(mn),dt.raisedBands&&dt.raisedBands>0){let Oe=[];for(let ze=0;ze<=8;ze+=1){let qe=ze/8,mt=(qe-.5)*(ce*.96),bt=Math.sin(qe*Math.PI)*Mt+.009;Oe.push(new I(mt,0,bt))}let Fe=n(new Xi(new Wn(Oe),12,.011,7,!1)),Be=[.17,.39,.61,.83].slice(0,dt.raisedBands);for(let ze of Be){let qe=new G(Fe,In.color?Ot:u);qe.position.set(0,we*(ze-.5),He/2-.004),$t.add(qe)}}let An=n(new un(St,we,He,2,.006)),gi=new G(An,rn);gi.position.set(ce/2-St/2,0,0),gi.castShadow=e,gi.receiveShadow=e,$t.add(gi);let Tt=new G(An,In);Tt.position.set(-ce/2+St/2,0,0),Tt.castShadow=e,Tt.receiveShadow=e,$t.add(Tt);let On=new G(n(new Gt(He-.01,we-.01)),jt);On.rotation.y=Math.PI/2,On.position.set(ce/2+8e-4,0,0),On.castShadow=!1,On.receiveShadow=e,$t.add(On);let _i=Math.max(.05,ce-St*2-.004),T=we-.068,q=He-.058,ue=new G(n(new vn(_i,T,q)),Sn);ue.position.set(0,0,.016),ue.castShadow=e,ue.receiveShadow=e,$t.add(ue);let te=n(new pt(.016,.016,_i*.94,10));te.rotateZ(Math.PI/2);for(let Oe of[.036,we-.036]){let Fe=new G(te,ln);Fe.position.set(0,Oe-we/2,He/2-.014),$t.add(Fe)}return{group:pn,pivot:$t,hitMeshes:[mn,gi,Tt,On,ue],ensureSpine:Tn,ensureCover:$n}}let be=[],Ie=[];function Xe({books:C,paintSpineFn:z,paintCoverFn:j,startX:ce,shelfY:we}){if(C.length===0)return;let He=ce,dt=1.08;C.forEach((jt,rn)=>{let{thickness:In,depth:Sn}=jt.dimensions,ln=He+In/2,Ln=dt-Sn/2,tn=Se(jt,z,j),Tn=(rn%3-1)*.004;tn.group.position.set(ln,we,Ln),tn.group.rotation.z=Tn,b.add(tn.group);let $n={...jt,index:be.length,group:tn.group,pivot:tn.pivot,hitMeshes:tn.hitMeshes,ensureSpine:tn.ensureSpine,ensureCover:tn.ensureCover,restX:ln,restY:we,restZ:Ln,restRotZ:Tn,curPull:0,curSelect:0};be.push($n),Ie.push({id:`book:${jt.id}`,targets:tn.hitMeshes,recursive:!1}),He+=In+.016});let St=new wt;St.name="studio-bookend",St.position.set(He+.06,we,.22);let Mt=new G(n(new un(.05,1.36,1.18,2,.014)),u);Mt.position.set(-.03,.68,0),Mt.castShadow=e,St.add(Mt);let pn=new G(n(new un(.32,.042,1.18,2,.012)),u);pn.position.set(.11,.021,0),St.add(pn);let Ot=new G(a(.2,.84,.92,.028,2),o);Ot.position.set(.1,.44,0),Ot.castShadow=e,St.add(Ot),b.add(St)}let Ee=_2(s);Xe({books:Ee.filter(C=>C.column==="literature"),paintSpineFn:vm,paintCoverFn:ym,startX:-3.4,shelfY:Ne}),Xe({books:Ee.filter(C=>C.column==="tech"),paintSpineFn:xm,paintCoverFn:wm,startX:.24,shelfY:Ne}),Ie.push({id:"bookcase",targets:Z,recursive:!1});let ot=Pe[3]+J/2,O=rs(n,[[0,0],[.34,0],[.38,.05],[.52,.42],[.54,.88],[.44,1.12],[.19,1.24],[.16,1.78],[.24,1.92],[.27,1.96],[.22,1.96],[.13,1.78],[0,1.18]],40),Ze=new G(O,f);Ze.position.set(2.12,ot,.16),Ze.castShadow=e,Ze.receiveShadow=e,b.add(Ze);let it=Pe[0]+J/2;{let ce=new G(n(new un(2.35,1.48,1.9,3,.05)),d);ce.position.set(-1.85,it+1.48/2,.08),ce.castShadow=e,ce.receiveShadow=e,b.add(ce);let we=new G(n(new un(2.35+.06,.2,1.96,2,.04)),d);we.position.set(-1.85,it+1.48-.08,.08),b.add(we);let He=new G(n(new un(.38,.12,.05,2,.02)),h);He.position.set(-1.85,it+1.48*.52,1.05),b.add(He)}let P=new Map(be.map(C=>[C.id,C])),y=null,Y=null,Q=0,he=0,Ae=0,Re=0;function K(){v&&(w&&typeof cancelIdleCallback=="function"?cancelIdleCallback(v):clearTimeout(v),v=0)}function fe(C=48){x||!M.length||v||(typeof requestIdleCallback=="function"?(w=!0,v=requestIdleCallback(z=>{if(v=0,x)return;let j=0;for(;M.length&&(j===0||(z.timeRemaining?.()??0)>5)&&j<2;)M.shift()?.(),j+=1;j>0&&r(),M.length&&fe(32)},{timeout:600})):(w=!1,v=setTimeout(()=>{if(v=0,x)return;let z=0;for(;M.length&&z<2;)M.shift()?.(),z+=1;z>0&&r(),M.length&&fe(24)},C)))}function k(){if(!(x||!M.length)){for(K();M.length;)M.shift()?.();r()}}t&&M.length&&fe(60),n({dispose(){x=!0,M.length=0,K()}});function re(C){let z=vh(C);return z&&P.get(z)||null}function oe(C){let z=vh(C);(z?P.get(z):null)?.ensureCover?.(!1);let ce=p.get(z);if(!ce)return"";if(ce.dataUrl)return ce.dataUrl;try{let we=document.createElement("canvas");we.width=360,we.height=512;let He=we.getContext("2d");He&&(He.drawImage(ce.image,0,0,we.width,we.height),ce.dataUrl=we.toDataURL("image/jpeg",.9))}catch{}return ce.dataUrl}function ye(C){let z=vh(C);z&&P.get(z)?.ensureCover?.(!0),y=z}function Le(){Q=0,he=0}function ke(C){let z=vh(C);z&&P.get(z)?.ensureCover?.(!0),z!==Y&&Le(),Y=z}function Qe(C=0,z=0){return Y?(Q=pi.clamp(Q+C,-1.45,1.15),he=pi.clamp(he+z,-.38,.38),!0):!1}function X(C=1){if(!be.length)return null;let z=Y?be.findIndex(we=>we.id===Y):-1,ce=((z>=0?z:C>=0?-1:0)+C+be.length)%be.length;return be[ce]||null}function Ce(){b.updateWorldMatrix(!0,!1);let C=new I(0,Ne+1.14,.35),z=new I(0,Ne+1.24,7.85);return{target:C.applyMatrix4(b.matrixWorld).toArray(),position:z.applyMatrix4(b.matrixWorld).toArray()}}function _e(C){let z=re(C);if(!z)return Ce();b.updateWorldMatrix(!0,!1);let j=z.restY+z.dimensions.height*.5+.08,ce=z.restZ+z.dimensions.depth+.26,we=Math.max(4.55,z.dimensions.height*2.12),He=Math.min(z.restX+.48,3.32),dt=Math.min(z.restX+.68,3.48),St=new I(He,j,ce),Mt=new I(dt,j+.12,ce+we);return{target:St.applyMatrix4(b.matrixWorld).toArray(),position:Mt.applyMatrix4(b.matrixWorld).toArray()}}function Ge({evening:C=!1}={}){g.color.set(C?"#ffdca3":"#fff0d4")}function Ue({dt:C=1/60}={}){let z=Math.min(1,C*10.5);Ae+=(Q-Ae)*Math.min(1,C*14),Re+=(he-Re)*Math.min(1,C*14);let j=!1;for(let ce of be){let we=Y===ce.id,He=we?1:0,dt=y===ce.id&&He===0?1:0;ce.curSelect+=(He-ce.curSelect)*z,ce.curPull+=(dt-ce.curPull)*z,Math.abs(He-ce.curSelect)<5e-4&&(ce.curSelect=He),Math.abs(dt-ce.curPull)<5e-4&&(ce.curPull=dt);let St=pi.smoothstep(ce.curSelect,0,.46),Mt=pi.smoothstep(ce.curSelect,.48,1),pn=ce.dimensions.depth+.14,Ot=ce.curPull*(1-St)*.22+St*pn+Mt*.14,jt=ce.curPull*(1-St)*.02+Mt*.11,rn=Mt*.06,In=we?Ae*Mt:0,Sn=we?Re*Mt:0,ln=ce.curPull*(1-St)*.03,Ln=ce.restX+rn,tn=ce.restY+jt,Tn=ce.restZ+Ot,$n=-(He>0?0:ln)-Mt*.64+In,$t=ce.restRotZ*(1-St),Zn=-Mt*.045+Sn,{position:mn,rotation:An}=ce.group;mn.x===Ln&&mn.y===tn&&mn.z===Tn&&An.x===0&&An.y===$n&&An.z===$t&&ce.pivot.rotation.x===Zn||(mn.set(Ln,tn,Tn),An.set(0,$n,$t),ce.pivot.rotation.x=Zn,j=!0)}return j}return{bookcaseGroup:b,books:be,interactiveItems:Ie,flushShelfTextures:k,getBookById:re,getAdjacentBook:X,getCoverPreviewDataUrl:oe,setHoveredBook:ye,setSelectedBook:ke,rotateSelectedBook:Qe,resetSelectedBookInspect:Le,getSelectedBookId:()=>Y,getBookcaseFocusPose:Ce,getBookFocusPose:_e,setAtmosphere:Ge,update:Ue}}function y2(n){if(typeof document<"u"){let e=document.querySelector('link[rel="icon"]')?.getAttribute("href")||"",i=e.indexOf("/assets/images/retro-icon.svg");if(i>=0)return e.slice(0,i)+n}return n}function rr(n,e,t){let i=-n/2,s=-e/2,r=Math.min(t,n/2,e/2),a=new Ii;return a.moveTo(i+r,s),a.lineTo(i+n-r,s),a.quadraticCurveTo(i+n,s,i+n,s+r),a.lineTo(i+n,s+e-r),a.quadraticCurveTo(i+n,s+e,i+n-r,s+e),a.lineTo(i+r,s+e),a.quadraticCurveTo(i,s+e,i,s+e-r),a.lineTo(i,s+r),a.quadraticCurveTo(i,s,i+r,s),a}function S2(n,e,t){let i=n/2,s=Math.min(t,i,e),r=new Ii;return r.moveTo(-i,e/2),r.lineTo(i,e/2),r.lineTo(i,-e/2+s),r.quadraticCurveTo(i,-e/2,i-s,-e/2),r.lineTo(-i+s,-e/2),r.quadraticCurveTo(-i,-e/2,-i,-e/2+s),r.closePath(),r}function Rm({shadow:n=!0,initialLanguage:e="en",initialLidOpen:t=!0,bookConfig:i=null,onTextureLoad:s=()=>{}}={}){nm(.024);let r=new Set,a=!1,o=E=>(E&&typeof E.dispose=="function"&&r.add(E),E),c=new wt;c.name="studio-root";let l=typeof document<"u"&&typeof Image<"u",u=l?new sa:null;function d(E,V="#d8d0c4",{defer:ve=!1}={}){let De=o(new tt({color:!ve&&l?"#ffffff":V,roughness:.58,metalness:.02})),B=!1;function ft(){if(B||a||!u)return;B=!0;let ht=o(u.load(y2(E),$e=>{a||($e.colorSpace=qt,De.color.set("#ffffff"),De.map=$e,De.needsUpdate=!0,s())}));ht.colorSpace=qt,ve||(De.map=ht)}return ve||ft(),De.userData.loadPhoto=ft,De}let h=om(o),f=am(o,h.contactShadow),g=o(h.wood.clone());g.wrapS=g.wrapT=Wi,g.repeat.set(7,7),g.needsUpdate=!0;function _(E,V,ve,De=.036,B=3){let ft=new un(E,V,ve,B,Math.min(De,E*.45,V*.45,ve*.45));return o(uh(ft,[E,V,ve]))}let m=o(new tt({color:"#e7dfd2",map:h.plaster,bumpMap:h.plaster,bumpScale:.008,roughness:.94,metalness:0,side:ui})),p=o(new tt({color:"#ded4c3",map:h.plaster,bumpMap:h.plaster,bumpScale:.008,roughness:.95,metalness:0,side:ui})),M=o(new tt({color:"#eeeae0",map:h.plaster,bumpMap:h.plaster,bumpScale:.005,roughness:.96,metalness:0,side:ui})),x=o(new tt({color:"#be986e",map:g,bumpMap:g,bumpScale:.006,roughness:.7,metalness:.03,side:ui})),v=o(new tt({color:"#9c7852",roughness:.86,metalness:.02})),w=dn(o(new tt({color:"#c79e72",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.62,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),b=dn(o(new tt({color:"#8f6845",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.64,metalness:.05})),{rimColor:"#f5e2bc",rimStrength:.12,rimPower:3}),R=dn(o(new tt({color:"#725035",map:h.wood,bumpMap:h.wood,bumpScale:.005,roughness:.56,metalness:.05})),{rimColor:"#f5e0b8",rimStrength:.12,rimPower:3}),S=dn(o(new tt({color:"#cda77b",map:h.wood,bumpMap:h.wood,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#f7e8ca",rimStrength:.12,rimPower:3}),A=dn(o(new tt({color:"#be9568",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.6,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),D=dn(o(new tt({color:"#9c968d",map:h.felt,bumpMap:h.felt,bumpScale:.012,roughness:.95,metalness:.01})),{rimColor:"#f5ead6",rimStrength:.1,rimPower:2.9}),U=dn(o(new tt({color:"#ddd4c4",map:h.linen,bumpMap:h.linen,bumpScale:.01,roughness:.96,metalness:0})),{rimColor:"#f7ecda",rimStrength:.08,rimPower:3}),W=dn(o(new tt({color:"#c0af96",map:h.linen,bumpMap:h.linen,bumpScale:.01,roughness:.95,metalness:0})),{rimColor:"#f5e8d2",rimStrength:.08,rimPower:3}),$=dn(o(new tt({color:"#dcd3c4",map:h.linen,bumpMap:h.linen,bumpScale:.008,roughness:.93,metalness:0,emissiveMap:h.linen,emissive:"#ffe2b8",emissiveIntensity:0})),{rimColor:"#f7ecd8",rimStrength:.14,rimPower:2.8}),N=dn(o(new tt({color:"#bf6840",bumpMap:h.plaster,bumpScale:.005,roughness:.78,metalness:.03})),{rimColor:"#f8e0bc",rimStrength:.14,rimPower:2.8}),H=o(new tt({color:"#c7a160",roughness:.28,metalness:.84})),se=dn(o(new wn({color:"#e8e1d5",roughness:.3,metalness:.02,clearcoat:.4,clearcoatRoughness:.24})),{rimColor:"#faf1e2",rimStrength:.12,rimPower:2.8}),L=o(new tt({color:"#f2efe8",map:h.paper,bumpMap:h.paper,bumpScale:.004,roughness:.88,metalness:0})),ae=o(new wn({color:"#ffffff",roughness:.08,metalness:0,transparent:!0,opacity:.11,clearcoat:1,clearcoatRoughness:.06}));function J(E=!1){if(!l)return null;let V=document.createElement("canvas");V.width=512,V.height=512;let ve=V.getContext("2d");if(!ve)return null;ve.scale(512/768,512/768);let De=ve.createLinearGradient(0,0,0,768);if(E?(De.addColorStop(0,"#0e172c"),De.addColorStop(.45,"#1d2d4e"),De.addColorStop(.74,"#3e4568"),De.addColorStop(1,"#7a5952")):(De.addColorStop(0,"#c2dcf5"),De.addColorStop(.46,"#e2effb"),De.addColorStop(.75,"#fbf2df"),De.addColorStop(1,"#f7dfba")),ve.fillStyle=De,ve.fillRect(0,0,768,768),E){ve.fillStyle="rgba(255, 250, 236, 0.78)";for(let ht=0;ht<48;ht++){let $e=(ht*173+41)%720+24,Et=(ht*97+19)%360+24,Ft=ht%3===0?1.8:1.1;ve.beginPath(),ve.arc($e,Et,Ft,0,Math.PI*2),ve.fill()}ve.save(),ve.fillStyle="#fff3d1",ve.beginPath(),ve.arc(540,178,30,0,Math.PI*2),ve.fill(),ve.fillStyle="#162441",ve.beginPath(),ve.arc(552,170,27,0,Math.PI*2),ve.fill(),ve.restore()}else{let ht=ve.createRadialGradient(512,340,14,512,340,240);ht.addColorStop(0,"rgba(255, 252, 238, 0.96)"),ht.addColorStop(.35,"rgba(255, 236, 194, 0.56)"),ht.addColorStop(1,"rgba(255, 236, 194, 0)"),ve.fillStyle=ht,ve.fillRect(0,0,768,768),ve.fillStyle="rgba(255, 252, 246, 0.55)";for(let[$e,Et,Ft,zt]of[[190,210,120,26],[250,204,85,22],[580,168,110,22]])ve.beginPath(),ve.ellipse($e,Et,Ft,zt,0,0,Math.PI*2),ve.fill()}let B=E?[{y:505,amp:46,freq:.007,phase:.4,color:"#27334d"},{y:566,amp:34,freq:.011,phase:1.9,color:"#1d263b"},{y:632,amp:24,freq:.016,phase:3.4,color:"#141a29"}]:[{y:505,amp:46,freq:.007,phase:.4,color:"#b7c8d8"},{y:566,amp:34,freq:.011,phase:1.9,color:"#94abbc"},{y:632,amp:24,freq:.016,phase:3.4,color:"#6f877d"}];for(let ht of B){ve.fillStyle=ht.color,ve.beginPath(),ve.moveTo(0,768);for(let $e=0;$e<=768;$e+=12){let Et=Math.sin($e*ht.freq+ht.phase)*ht.amp+Math.cos($e*ht.freq*2.1-ht.phase)*(ht.amp*.42);ve.lineTo($e,ht.y-Et)}ve.lineTo(768,768),ve.closePath(),ve.fill()}let ft=o(new Cn(V));return ft.colorSpace=qt,ft}let ee=null,le=null,Pe=null,Ne=null,ut=!1,Je=!1,lt=!1,de=new We("#dcebfb"),ge=new We("#16223b"),Te=new We("#7087ae"),Ke=new We("#ffffff");function Ve(E){return l?E?(le||(le=J(!0)),le):(ee||(ee=J(!1)),ee):null}let rt=o(new Dn({color:"#fff5e0",transparent:!0,opacity:.06})),je=o(new Dn({color:"#dcebfb",map:null}));function pe(E,V,ve){if(!u)return;let De=new URL(`../images/studio-photos/${E}`,import.meta.url);o(u.load(De.href,B=>{if(a)return;B.colorSpace=qt,B.anisotropy=4;let ft=B.image.width/B.image.height,ht=Math.min(1,V/ft),$e=Math.min(1,ft/V);B.repeat.set(ht,$e),B.offset.set((1-ht)*.5,(1-$e)*.18),ve(B),sl(),s()}))}let xe=o(new Dn({color:"#ffebc4"})),Z=d("/assets/images/photography/dongling-pass.webp","#7b94a8",{defer:!0});function Se({width:E,height:V,depth:ve=.14,border:De=.13,matInset:B=.22,artMaterial:ft}){let ht=new wt;ht.name="studio-photo-frame";let $e=new G(_(E,V,ve,Math.min(.034,ve*.32),3),b);$e.castShadow=n,$e.receiveShadow=n,ht.add($e);let Et=Math.max(.2,E-De*2),Ft=Math.max(.2,V-De*2),zt=new G(o(new Gt(Et,Ft)),L);zt.position.z=ve/2+.004,ht.add(zt);let on=Math.max(.15,Et-B*2),Ht=Math.max(.15,Ft-B*2),st=new G(o(new Gt(on,Ht)),ft);st.position.z=ve/2+.009,ht.add(st);let Dt=new G(o(new Gt(Et,Ft)),ae);return Dt.position.z=ve/2+.013,ht.add(Dt),ht}let be=o(new tt({color:"#cfd5de",roughness:.28,metalness:.8})),Ie=o(new tt({color:"#dfe4ec",roughness:.2,metalness:.86})),Xe=o(new tt({color:"#1b1d22",roughness:.72,metalness:.18})),Ee=o(new tt({color:"#22252b",roughness:.56,metalness:.12})),ot=o(new Dn({color:"#dcebff",transparent:!0,opacity:.08})),O=o(new tt({color:"#202329",roughness:.45,metalness:.45})),Ze=o(new tt({color:"#07090d",roughness:.52,metalness:.06,envMapIntensity:.1})),it=o(new Dn({color:"#06070a"})),P=o(new tt({color:"#1b2c48",roughness:.08,metalness:.65})),y=o(new Dn({color:"#28c840"})),Y=o(new Dn({color:"#32d74b"})),Q=o(new tt({color:"#181a1f",roughness:.9,metalness:.05})),he=o(new tt({color:"#d8dce2",roughness:.3,metalness:.78})),Ae=o(new tt({color:"#14161b",roughness:.6,metalness:.4})),Re=o(new Xn({blending:Di,depthTest:!0,depthWrite:!0,transparent:!1,side:ui,vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `})),K=new wt;K.name="studio-room-shell";let fe=32.4,k=29.6,re=26,oe=-7.4,ye=oe+re,Le=7.6,ke=-7.2,Qe=22.4,X=-16.2,Ce=16.2,_e=3.8,Ge=2.6,Ue=11.4,C=10.6,z=Ue-.4,j=C-.4,ce=-C/2+.08,we=C/2-.2,He=new G(o(new Gt(fe,k)),x);He.rotation.x=-Math.PI/2,He.position.set(0,oe,Le),He.receiveShadow=n,K.add(He);let dt=o(new Gt(.045,k));dt.rotateX(-Math.PI/2);for(let E=-14.4;E<=14.4;E+=2.4){let V=new G(dt,v);V.position.set(E,oe+.004,Le),K.add(V)}let St=new G(o(new Gt(fe,k)),M);St.rotation.x=Math.PI/2,St.position.set(0,ye,Le),K.add(St);let Mt=new wt;Mt.name="studio-ceiling-pendant",Mt.position.set(-.4,ye,6.2);let pn=new G(rs(o,[[0,0],[.48,0],[.46,-.06],[.36,-.14],[.08,-.18],[0,-.18]],28),H);Mt.add(pn);let Ot=new G(o(new pt(.032,.032,3.1,12)),H);Ot.position.y=-1.62,Mt.add(Ot);let jt=new G(rs(o,[[0,0],[.12,0],[.34,-.14],[.42,-.24],[0,-.24]],28),H);jt.position.y=-2.72,Mt.add(jt);let rn=new G(rs(o,[[.38,0],[.95,-.18],[1.68,-.58],[2.08,-1.06],[2.12,-1.24],[2.04,-1.28],[1.96,-1.16],[1.56,-.64],[.36,-.06]],44),$);rn.name="studio-ceiling-pendant-shade",rn.position.y=-2.86,rn.castShadow=n,Mt.add(rn);let In=o(new tt({color:"#f3eee6",roughness:.62,emissive:"#ffe2bd",emissiveIntensity:0})),Sn=new G(o(new Ti(.46,20,16)),In);Sn.name="studio-ceiling-pendant-bulb",Sn.scale.set(1.12,.86,1.12),Sn.position.y=-3.72,Mt.add(Sn);let ln=new Is("#ffe9cb",0,0,Math.PI*.41,1,2);ln.name="studio-ceiling-downlight",ln.position.y=-4.26,ln.target.position.y=-8;let Ln=new Li("#ffe0b5",0,0,2);Ln.name="studio-ceiling-spill",Ln.position.copy(ln.position),Mt.add(ln,ln.target,Ln),K.add(Mt);let tn=oe+re/2,Tn=new G(o(new Gt(fe,re)),m);Tn.position.set(0,tn,ke),Tn.receiveShadow=n,K.add(Tn);let $n=new G(o(new Gt(fe,re)),p);$n.rotation.y=Math.PI,$n.position.set(0,tn,Qe),$n.receiveShadow=n,K.add($n);let $t=new Ii;$t.moveTo(-k/2,-re/2),$t.lineTo(k/2,-re/2),$t.lineTo(k/2,re/2),$t.lineTo(-k/2,re/2),$t.closePath();let Zn=Le-Ge,mn=_e-tn,An=new Ks;An.moveTo(Zn-z/2,mn+ce),An.lineTo(Zn-z/2,mn+we),An.lineTo(Zn+z/2,mn+we),An.lineTo(Zn+z/2,mn+ce),An.closePath(),$t.holes.push(An);let gi=o(new ta($t)),Tt=gi.getAttribute("uv");for(let E=0;E<Tt.count;E++)Tt.setXY(E,Tt.getX(E)/k+.5,Tt.getY(E)/re+.5);let On=new G(gi,m);On.name="studio-west-wall",On.rotation.y=Math.PI/2,On.position.set(X,tn,Le),On.receiveShadow=n,K.add(On);let _i=new G(o(new Gt(k,re)),m);_i.rotation.y=-Math.PI/2,_i.position.set(Ce,tn,Le),_i.receiveShadow=n,K.add(_i);let T=.72,q=oe+T/2,ue=o(new vn(fe,T,.12)),te=o(new vn(.12,T,k)),ie=new G(ue,w);ie.position.set(0,q,ke+.06),K.add(ie);let Oe=new G(ue,w);Oe.position.set(0,q,Qe-.06),K.add(Oe);let Fe=new G(te,w);Fe.position.set(X+.06,q,Le),K.add(Fe);let Be=new G(te,w);Be.position.set(Ce-.06,q,Le),K.add(Be);let ze=oe+5.2,qe=o(new vn(fe,.14,.09)),mt=o(new vn(.09,.14,k));for(let[E,V]of[[ke+.045,ze],[Qe-.045,ze]]){let ve=new G(qe,w);ve.position.set(0,V,E),K.add(ve)}let bt=new G(mt,w);bt.position.set(Ce-.045,ze,Le),K.add(bt);let at=oe+.032,kt=rr(16.6,11.8,.85),cn=o(new ri(kt,{depth:.018,bevelEnabled:!1,curveSegments:16}));cn.rotateX(-Math.PI/2);let Zt=new G(cn,W);Zt.position.set(.2,oe+.002,2.5),Zt.receiveShadow=n,K.add(Zt);let F=rr(15.6,10.8,.65),me=o(new ri(F,{depth:.014,bevelEnabled:!1,curveSegments:16}));me.rotateX(-Math.PI/2);let ne=new G(me,U);ne.position.set(.2,oe+.018,2.5),ne.receiveShadow=n,K.add(ne);let ct=oe+.032,Ye=rr(18.4,10.8,.95),Pt=o(new ri(Ye,{depth:.03,bevelEnabled:!1,curveSegments:16}));Pt.rotateX(-Math.PI/2);let Qt=new G(Pt,U);Qt.position.set(-1,oe+.002,15.8),Qt.receiveShadow=n,K.add(Qt);let Ut=new wt;Ut.name="studio-window",Ut.position.set(X+.08,_e,Ge),Ut.rotation.y=Math.PI/2;let ai=new I,Lt=new Nt;function Jt(E){return Lt.copy(Ut.matrixWorld).invert(),ai.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt)}let Jn={value:new I(0,0,16)};je.side=Nn,je.customProgramCacheKey=()=>"studio-window-vista-depth",je.onBeforeCompile=E=>{E.uniforms.studioVistaEye=Jn,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 studioLandscapePos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
studioLandscapePos = position;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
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
            float azimuthSpan = 3.7 * atan(${z.toFixed(2)} * 0.5 / referenceDepth);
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
        `))};let It=new G(o(new Ti(52,48,32)),je);It.name="studio-window-vista",It.raycast=()=>!1,It.onBeforeRender=(E,V,ve)=>{Jn.value.copy(Jt(ve))},Ut.add(It);let Kn=z/j;function En(E){a||!l||(E?Je||(Je=!0,Ve(!0),pe("window-vista-dusk.webp",Kn,V=>{Ne=V})):ut||(ut=!0,Ve(!1),pe("window-vista.webp",Kn,V=>{Pe=V})))}let li=we-ce,ki=(ce+we)/2,Ia=new G(o(new Gt(z,li)),rt);Ia.name="studio-window-glass",Ia.position.set(0,ki,.035),Ia.onBeforeRender=(E,V,ve)=>{let De=Jt(ve),ft=1-pi.clamp(De.z/Math.max(De.length(),1),0,1);rt.opacity=(as?.08:.06)+.09*ft*ft},Ut.add(Ia);let La=.58,Cm=o(new Gt(La,li)),Im=o(new Gt(z,La));for(let E of[-1,1]){let V=new G(Cm,m);V.name="studio-window-jamb-reveal",V.rotation.y=-E*Math.PI/2,V.position.set(E*z/2,ki,-.08-La/2),V.receiveShadow=n,Ut.add(V);let ve=new G(Im,m);ve.name="studio-window-sill-reveal",ve.rotation.x=E*Math.PI/2,ve.position.set(0,E>0?we:ce,-.08-La/2),ve.receiveShadow=n,Ut.add(ve)}let vs=new Ii,Da=(Ue+.44)/2,jd=(Ue-.36)/2;vs.moveTo(-Da,.88),vs.lineTo(Da,.88),vs.lineTo(Da,-.62),vs.lineTo(jd,-.62),vs.quadraticCurveTo(0,.44,-jd,-.62),vs.lineTo(-Da,-.62),vs.closePath();let Lm=o(new ri(vs,{depth:.26,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:24})),Sh=new G(Lm,w);Sh.position.set(0,C/2-.42,.02),Sh.castShadow=n,Ut.add(Sh);let Mh=new G(_(Ue+.92,.24,.42,.04,3),w);Mh.position.set(0,C/2+.46,.18),Mh.castShadow=n,Ut.add(Mh);let Na=new G(_(Ue+1.16,.32,.88,.05,3),w);Na.position.set(0,-C/2-.05,.38),Na.castShadow=n,Na.receiveShadow=n,Ut.add(Na);for(let E of[-Ue/2,Ue/2]){let V=new G(_(.36,C,.28,.03,2),w);V.position.set(E,0,.12),V.castShadow=n,Ut.add(V)}let bh=new G(_(.18,C-.3,.22,.025,2),w);bh.position.set(0,0,.12),bh.castShadow=n,Ut.add(bh);let xh=new G(_(Ue-.3,.16,.2,.025,2),w);xh.position.set(0,.85,.12),xh.castShadow=n,Ut.add(xh);let Qd=new G(o(new un(.08,.34,.04,2,.015)),H);Qd.position.set(0,-.35,.24),Ut.add(Qd);let wh=new G(o(new pt(.018,.014,.24,10)),H);wh.rotation.z=.35,wh.position.set(.05,-.42,.28),Ut.add(wh);let or=C/2+.85,ho=1.06,Ua=new G(o(new pt(.075,.075,Ue+4.6,18)),H);Ua.name="studio-curtain-rod",Ua.rotation.z=Math.PI/2,Ua.position.set(0,or,ho),Ut.add(Ua);for(let E of[-1,1]){let V=new G(o(new Ti(.17,18,14)),H);V.position.set(E*((Ue+4.6)/2+.12),or,ho),Ut.add(V);let ve=new G(o(new pt(.045,.045,ho,10)),H);ve.rotation.x=Math.PI/2,ve.position.set(E*(Ue/2+1.55),or,ho/2),Ut.add(ve)}let uo=o(new wn({color:"#f5f0e6",map:h.voile,bumpMap:h.linen,bumpScale:.004,transparent:!0,opacity:.88,side:qn,depthWrite:!1,roughness:.9,metalness:0,sheen:1,sheenColor:new We("#fff6e6"),sheenRoughness:.42,emissive:new We("#ffeccb"),emissiveIntensity:.14})),Dm=H,Nm=(oe-Ut.position.y+.18)*-1+(or-.16),Th=[-1,1].map(E=>{let V=rm(o,{side:E,height:Nm,topY:or-.16,baseZ:ho,outerX:Ue/2+2.05,openInnerX:Ue/2+.22,closedInnerX:.05,pleats:11,material:uo,ringMaterial:Dm,rodY:or});return Ut.add(V.group),V}),ef=Th.map(E=>E.mesh),ci=0,ar=0;K.add(Ut);let jn=Am({track:o,shadow:n,hasBrowserDom:l,textures:h,bookConfig:i,onTextureLoad:s}),Ah=jn.bookcaseGroup;Ah.position.set(11.45,oe,-5.58),Ah.rotation.y=0,K.add(Ah),f(K,11.45,oe+.004,-5.58,8.1,3.2,.42,0);let Eh=Se({width:4.32,height:2.76,artMaterial:Z});Eh.rotation.y=-Math.PI/2,Eh.position.set(Ce-.08,4.2,8.3),K.add(Eh);let Ei=new wt;Ei.name="studio-east-credenza",Ei.position.set(Ce-1.55,oe,8.3);let Fa=new G(_(2.55,3.45,9.8,.08,3),R);Fa.position.y=2.92,Fa.castShadow=n,Fa.receiveShadow=n,Ei.add(Fa);let Rh=new G(o(new Gt(9.2,2.95)),Xe);Rh.rotation.y=-Math.PI/2,Rh.position.set(-1.28,2.92,0),Ei.add(Rh);let Um=_(.07,2.88,.16,.02,2);for(let E=-4.45;E<=4.45;E+=.31){let V=new G(Um,w);V.position.set(-1.29,2.92,E),V.castShadow=n,Ei.add(V)}for(let E of[-.28,.28]){let V=new G(o(new pt(.028,.028,.62,12)),H);V.position.set(-1.35,2.92,E),Ei.add(V)}for(let[E,V]of[[-.95,-4.2],[.95,-4.2],[-.95,4.2],[.95,4.2]]){let ve=new G(o(new pt(.13,.08,1.22,14)),b);ve.position.set(E,.61,V),ve.castShadow=n,Ei.add(ve)}let Ba=4.65,os=new wt;os.name="studio-turntable",os.position.set(-.06,Ba,-1.75);let Oa=new G(_(1.78,.24,2.24,.04,3),w);Oa.position.y=.12,Oa.castShadow=n,Oa.receiveShadow=n,os.add(Oa);let tf=new G(o(new pt(.72,.74,.06,36)),Ie);tf.position.set(.04,.27,.14),os.add(tf);let lr=new wt;lr.position.set(.04,.305,.14);let Fm=o(new tt({color:"#111317",roughness:.22,metalness:.35})),Bm=new G(o(new pt(.69,.69,.016,40)),Fm);lr.add(Bm);let Om=new G(o(new pt(.23,.23,.02,28)),N);lr.add(Om);let km=new G(o(new pt(.018,.018,.06,12)),H);lr.add(km),os.add(lr);let nf=new G(o(new pt(.11,.13,.1,18)),H);nf.position.set(-.56,.29,-.68),os.add(nf);let ka=new G(o(new pt(.016,.016,1.05,10)),H);ka.rotation.x=Math.PI/2,ka.rotation.z=-.32,ka.position.set(-.38,.35,-.22),os.add(ka);let Ph=new G(o(new un(1.74,.34,2.18,2,.03)),ae);Ph.position.set(.28,.56,0),Ph.rotation.z=-.34,os.add(Ph),Ei.add(os);let Fs=new wt;Fs.position.set(-.04,Ba,1.15);let Ch=new G(o(new un(1.42,.32,1.76,3,.04)),Xe);Ch.position.y=.16,Ch.castShadow=n,Fs.add(Ch);let sf=new G(o(new un(.06,.28,1.68,2,.02)),be);sf.position.set(-.7,.16,0),Fs.add(sf);for(let E of[-.48,-.14,.28]){let V=new G(o(new pt(.07,.07,.08,16)),H);V.rotation.z=Math.PI/2,V.position.set(-.75,.16,E),Fs.add(V)}let zm=o(new Dn({color:"#ffad54"}));for(let[E,V]of[[.1,-.42],[.1,-.1],[.1,.22],[.1,.54]]){let ve=new G(o(new pt(.065,.065,.26,14)),ae);ve.position.set(E,.44,V),Fs.add(ve);let De=new G(o(new pt(.024,.024,.15,10)),zm);De.position.set(E,.41,V),Fs.add(De)}Ei.add(Fs),["#243447","#c8643b","#dfd5c3","#364d3e"].forEach((E,V)=>{let ve=o(new tt({color:E,roughness:.72})),De=new G(o(new un(1.48,1.48,.045,2,.01)),ve);De.position.set(.08,Ba+.73,2.75+V*.09),De.rotation.x=-.16,De.castShadow=n,Ei.add(De)});let Ih=new G(rs(o,[[0,0],[.36,0],[.54,.34],[.52,.72],[.24,1.02],[.28,1.2],[.23,1.22],[.18,1.02],[0,.24]],36),se);Ih.position.set(0,Ba,3.85),Ih.castShadow=n,Ei.add(Ih),K.add(Ei),f(K,Ce-1.55,oe+.005,8.3,3.2,10.4,.38);let cr=sm(o,n,h).group;cr.position.set(0,at,6.95),cr.rotation.y=Math.PI,K.add(cr),f(K,cr.position.x,at+.003,cr.position.z,6.2,6.2,.3);let hr=new wt;hr.name="studio-sofa-lounge";let vi=new wt;vi.name="studio-sofa",vi.position.set(-1,ct,19.2),vi.rotation.y=Math.PI;let fo=dn(o(new wn({color:"#ddd3c3",map:h.boucle,bumpMap:h.boucle,bumpScale:.022,roughness:.96,metalness:0,sheen:.8,sheenColor:new We("#fff3e0"),sheenRoughness:.82})),{rimColor:"#fff4e2",rimStrength:.16,rimPower:2.6}),Gm=dn(o(new wn({color:"#cfc3b0",map:h.linen,roughness:.9,sheen:.5,sheenColor:new We("#fff0d8")})),{rimColor:"#fff4e2",rimStrength:.12,rimPower:2.8}),za=new G(_(14.2,.52,4.7,.06,2),R);za.position.y=.3,za.castShadow=n,za.receiveShadow=n,vi.add(za);let Ga=new G(Ji(o,15.2,1.3,5.4,{radius:.42,puff:.02,bulge:.03,wrinkle:.008,segs:8,seed:11}),fo);Ga.position.y=1.2,Ga.castShadow=n,Ga.receiveShadow=n,vi.add(Ga);let Lh=new G(Ji(o,12.9,2.9,1.15,{radius:.48,puff:.05,bulge:.06,wrinkle:.01,segs:8,seed:12}),fo);Lh.position.set(0,3.15,-2.12),Lh.castShadow=n,vi.add(Lh);let Vm=Ji(o,1.25,3.05,5.4,{radius:.58,puff:.08,bulge:.05,wrinkle:.012,segs:8,seed:13});for(let E of[-6.98,6.98]){let V=new G(Vm,fo);V.position.set(E,2.38,0),V.castShadow=n,V.receiveShadow=n,vi.add(V)}let rf=4.16,of=1.16,af=4.25;function Hm(E,V,ve,De,B,ft=0){let $e=[],Et=V/2-.02,Ft=ve/2-.02;[[Et,Ft],[-Et,Ft],[-Et,-Ft],[Et,-Ft]].forEach(([Ht,st],Dt)=>{let en=Dt*Math.PI/2;for(let bn=0;bn<=4;bn+=1){let Xt=en+bn/4*(Math.PI/2);$e.push(new I(Ht-Math.sign(Ht)*.36+Math.cos(Xt)*.36,0,st-Math.sign(st)*.36+Math.sin(Xt)*.36))}});let on=new G(o(new Xi(new Wn($e,!0,"centripetal"),96,.035,6,!0)),Gm);return on.position.set(ft,De,B),E.add(on),on}[-4.3,0,4.3].forEach((E,V)=>{let ve=new G(Ji(o,rf,of,af,{radius:.34,puff:.1,bulge:.05,sag:.09,sagCenterX:V===1?0:V===0?.3:-.3,waterfall:.16,wrinkle:.016,segs:10,seed:20+V}),fo);ve.position.set(E,2.42,.42),ve.castShadow=n,ve.receiveShadow=n,vi.add(ve),Hm(vi,rf-.06,af-.06,2.42+of/2+.02,.42,E);let De=new G(Ji(o,4.12,2.62,1.3,{radius:.42,puff:.12,bulge:.14,wrinkle:.02,segs:10,seed:30+V}),fo);De.position.set(E,4.3,-1.3),De.rotation.x=-.16,De.castShadow=n,vi.add(De)});let Wm=dn(o(new wn({color:"#c06c45",map:h.linen,bumpMap:h.linen,bumpScale:.012,roughness:.9,sheen:.4,sheenColor:new We("#ffd8be"),sheenRoughness:.7})),{rimColor:"#ffe3c8",rimStrength:.14,rimPower:2.6}),Xm=dn(o(new wn({color:"#61756a",roughness:.62,sheen:1,sheenColor:new We("#d8eadc"),sheenRoughness:.32})),{rimColor:"#e6f2e8",rimStrength:.18,rimPower:2.2}),qm=dn(o(new wn({color:"#efe7da",map:h.boucle,bumpMap:h.boucle,bumpScale:.03,roughness:.97,sheen:.7,sheenColor:new We("#ffffff"),sheenRoughness:.85})),{rimColor:"#fffaf0",rimStrength:.14,rimPower:2.6}),Ym=dn(o(new wn({color:"#ffffff",map:h.stripe,bumpMap:h.linen,bumpScale:.01,roughness:.88,sheen:.3,sheenColor:new We("#fff2e0")})),{rimColor:"#fff2e0",rimStrength:.12,rimPower:2.6}),$m=[{w:2.25,h:2.25,t:.82,mat:Wm,pos:[-5.12,4.12,.04],rot:[-.3,.3,-.1],seed:1},{w:2.05,h:2.05,t:.78,mat:Xm,pos:[-3.55,3.98,.24],rot:[-.34,.08,.14],seed:2},{w:2.15,h:2.15,t:.86,mat:qm,pos:[5.02,4.1,.04],rot:[-.3,-.3,.09],seed:3},{w:2.9,h:1.4,t:.62,mat:Ym,pos:[3.05,3.8,.42],rot:[-.26,-.1,-.04],seed:4}];for(let E of $m){let{geometry:V,pipingGeometry:ve}=im(o,E.w,E.h,E.t,{seg:30,pinch:.085,crease:.07,seed:E.seed}),De=new wt;De.name="studio-throw-pillow";let B=new G(V,E.mat);if(B.castShadow=n,B.receiveShadow=n,De.add(B),ve){let ft=new G(ve,E.mat);De.add(ft)}De.position.set(...E.pos),De.rotation.set(...E.rot),vi.add(De)}let Zm=dn(o(new wn({color:"#8a9a8e",map:h.knit,bumpMap:h.knit,bumpScale:.035,roughness:.95,side:qn,sheen:.6,sheenColor:new We("#e8f2ea"),sheenRoughness:.8})),{rimColor:"#eef6ee",rimStrength:.16,rimPower:2.4});{let De=[],B=[],ft=[],Et=new Wn([new I(-5.680000000000001,3.2,0),new I(-6.2,3.32,0),new I(-6.48,3.86,0),new I(-6.86,4.225,0),new I(-7.4,4.125,0),new I(-7.7,3.635,0),new I(-7.760000000000001,2.5849999999999995,0),new I(-7.73,1.4349999999999996,0)],!1,"centripetal"),Ft=new I;for(let Ht=0;Ht<=18;Ht++){let st=Ht/18,Dt=(st-.5)*3.6+.25;for(let en=0;en<=40;en++){let bn=en/40;Et.getPointAt(bn,Ft);let Xt=Ft.x,xo=Ft.y,pr=Math.sin(st*Math.PI*4+bn*1.5)*.08*Math.min(1,bn*2.2),ol=bn>.5?Math.sin(st*Math.PI*3)*.12*((bn-.5)/.5):0;De.push(Xt-pr-ol,xo+Math.abs(pr)*.25,Dt+Math.sin(bn*9+st*2)*.03),B.push(bn*2.2,st*2.2)}}for(let Ht=0;Ht<18;Ht++)for(let st=0;st<40;st++){let Dt=Ht*41+st,en=Dt+1,bn=Dt+40+1,Xt=bn+1;ft.push(Dt,Xt,en,Dt,bn,Xt)}let zt=new nn;zt.setAttribute("position",new gt(De,3)),zt.setAttribute("uv",new gt(B,2)),zt.setIndex(ft),zt.computeVertexNormals();let on=new G(o(zt),Zm);on.name="studio-knit-throw",on.castShadow=n,on.receiveShadow=n,vi.add(on)}hr.add(vi),f(hr,-1,ct+.003,19.2,16,6,.38);let Bs=new wt;Bs.name="studio-floor-lamp",Bs.position.set(8.85,oe,18.8);let Jm=new G(rs(o,[[0,0],[1.18,0],[1.22,.08],[1.06,.18],[.26,.24],[0,.24]],36),H);Bs.add(Jm);let Dh=new G(o(new pt(.085,.11,13.4,16)),H);Dh.position.y=6.85,Dh.castShadow=n,Bs.add(Dh);let lf=new G(rs(o,[[1.96,0],[1.76,.95],[1.52,1.95],[1.34,2.72],[1.28,2.72],[1.48,1.9],[1.9,0]],36),xe);lf.position.y=12.05,Bs.add(lf);let cf=new G(o(new Ti(.16,16,12)),H);cf.position.y=14.96,Bs.add(cf),hr.add(Bs),f(hr,8.85,oe+.005,18.8,2.8,2.8,.36),K.add(hr),c.add(K);let kn=new wt;kn.name="studio-desk";let Va=14.2,hf=6.5,ur=.28,Os=-.24,Nh=4,uf=.008,Uh=(hf-uf*(Nh-1))/Nh,Km=_(Va,ur,Uh,.036,3);for(let E=0;E<Nh;E++){let V=Os-hf/2+Uh/2+E*(Uh+uf),ve=E%2===0?S:A,De=new G(Km,ve);De.position.set(0,-ur/2,V),De.castShadow=n,De.receiveShadow=n,kn.add(De)}let df=new G(o(new pt(.16,.16,.008,28)),H);df.position.set(-1.02,.003,-2.88),kn.add(df);let ff=new G(o(new pt(.125,.125,.01,24)),Xe);ff.position.set(-1.02,.004,-2.88),kn.add(ff);let Fh=Math.abs(oe)-ur,jm=o(new pt(.22,.14,Fh,20));for(let E of[Os-2.55,Os+2.55]){let V=new G(jm,w);V.position.set(-Va/2+.78,-ur-Fh/2,E),V.castShadow=n,V.receiveShadow=n,kn.add(V)}let pf=new G(_(.22,.26,5.1,.04,2),w);pf.position.set(-Va/2+.78,oe+1.65,Os),kn.add(pf);let Bh=3.65,Oh=Fh,kh=5.7,zh=Va/2-Bh/2-.48,Ha=new G(_(Bh,Oh,kh,.05,3),w);Ha.position.set(zh,-ur-Oh/2,Os),Ha.castShadow=n,Ha.receiveShadow=n,kn.add(Ha);let Gh=(Oh-.48)/3,Qm=_(Bh-.22,Gh-.08,.09,.025,2),mf=o(new pt(.026,.026,.96,14));mf.rotateZ(Math.PI/2);for(let E=0;E<3;E++){let V=-ur-.18-Gh/2-E*(Gh+.08),ve=new G(Qm,S);ve.position.set(zh,V,Os+kh/2+.045),kn.add(ve);let De=new G(mf,H);De.position.set(zh,V+.12,Os+kh/2+.13),kn.add(De)}let gf=3.96,_f=2.56,Vh=.0175,eg=rr(gf,_f,.15),vf=o(new ri(eg,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.004,bevelSegments:2,curveSegments:16}));vf.rotateX(-Math.PI/2);let Wa=new G(vf,D);Wa.name="studio-desk-pad",Wa.position.set(0,.003,.14),Wa.receiveShadow=n,kn.add(Wa);let tg=o(new tt({color:"#94502e",bumpMap:h.linen,bumpScale:.004,roughness:.6,metalness:.05})),yf=new G(o(new un(.26,.012,.13,2,.004)),tg);yf.position.set(gf/2-.28,Vh+.004,.14+_f/2-.16),kn.add(yf),f(kn,0,Vh+.001,.08,3.22,2.26,.34);let dr=cm(o,n),Xa=dr.group;Xa.position.set(-2.46,0,-.82),Xa.rotation.y=.3,kn.add(Xa),f(kn,-2.46,.001,-.82,.78,.78,.34);let Mn=hm(o,n,h.plaster),qa=Mn.group;qa.position.set(2.78,0,-1.52),qa.rotation.y=-.52,kn.add(qa),f(kn,2.78,.001,-1.52,.72,.72,.36,-.52),c.add(kn);let Sf=lm(o);c.add(Sf.group);let Rn=new wt;Rn.name="studio-laptop",Rn.position.set(0,Vh,.08);let po=3.04,Hh=2.12,Ya=.054,ng=.11,ig=o(new pt(.085,.085,.01,20));for(let[E,V]of[[-1.24,-.82],[1.24,-.82],[-1.24,.82],[1.24,.82]]){let ve=new G(ig,Q);ve.position.set(E,.005,V),Rn.add(ve)}let sg=rr(po,Hh,ng),Mf=o(new ri(sg,{depth:Ya-.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:3,curveSegments:16}));Mf.rotateX(-Math.PI/2);let mo=new G(Mf,be);mo.position.y=.014,mo.castShadow=n,mo.receiveShadow=n,Rn.add(mo);let rg=o(new vn(.46,.018,.028)),bf=new G(rg,Ie);bf.position.set(0,Ya+.004,Hh/2-.004),Rn.add(bf);let xf=new G(o(new vn(.012,.016,.11)),Ae);xf.position.set(-po/2-.002,.038,-.68),Rn.add(xf);let Wh=new G(o(new Js(.0045,12)),Y);Wh.rotation.y=-Math.PI/2,Wh.position.set(-po/2-.0085,.038,-.68),Rn.add(Wh);for(let E of[-.46,-.28]){let V=new G(o(new vn(.012,.013,.072)),Ae);V.position.set(-po/2-.002,.038,E),Rn.add(V)}let Xh=new G(o(new pt(.007,.007,.014,14)),Ae);Xh.rotation.z=Math.PI/2,Xh.position.set(po/2+.002,.038,-.44),Rn.add(Xh);let qh=2.66,wf=1.02,go=Ya+.009,Tf=-.34,$a=new G(o(new Gt(qh,wf)),Xe);$a.rotation.x=-Math.PI/2,$a.position.set(0,go,Tf),$a.receiveShadow=n,Rn.add($a);let Yh=new G(o(new Gt(qh-.03,wf-.03)),ot);Yh.rotation.x=-Math.PI/2,Yh.position.set(0,go+8e-4,Tf),Rn.add(Yh);let Za=qh-.08,Af=.022,Ef=-.835,og=.17-Ef,ag=[{z:-.76,h:.115,keys:[{u:1.45,kind:"corner-bl",label:"esc"},{u:1,kind:"fn-media",icon:"sun-dim",sub:"F1"},{u:1,kind:"fn-media",icon:"sun-bright",sub:"F2"},{u:1,kind:"fn-media",icon:"expose",sub:"F3"},{u:1,kind:"fn-media",icon:"search",sub:"F4"},{u:1,kind:"fn-media",icon:"mic",sub:"F5"},{u:1,kind:"fn-media",icon:"moon",sub:"F6"},{u:1,kind:"fn-media",icon:"prev",sub:"F7"},{u:1,kind:"fn-media",icon:"play",sub:"F8"},{u:1,kind:"fn-media",icon:"next",sub:"F9"},{u:1,kind:"fn-media",icon:"vol-mute",sub:"F10"},{u:1,kind:"fn-media",icon:"vol-down",sub:"F11"},{u:1,kind:"fn-media",icon:"vol-up",sub:"F12"},{u:1.05,kind:"power",icon:"power"}]},{z:-.6,h:.145,keys:[{u:1,kind:"dual",top:"~",bottom:"`"},{u:1,kind:"dual",top:"!",bottom:"1"},{u:1,kind:"dual",top:"@",bottom:"2"},{u:1,kind:"dual",top:"#",bottom:"3"},{u:1,kind:"dual",top:"$",bottom:"4"},{u:1,kind:"dual",top:"%",bottom:"5"},{u:1,kind:"dual",top:"^",bottom:"6"},{u:1,kind:"dual",top:"&",bottom:"7"},{u:1,kind:"dual",top:"*",bottom:"8"},{u:1,kind:"dual",top:"(",bottom:"9"},{u:1,kind:"dual",top:")",bottom:"0"},{u:1,kind:"dual",top:"_",bottom:"-"},{u:1,kind:"dual",top:"+",bottom:"="},{u:1.5,kind:"mod-right",icon:"backspace",label:"delete"}]},{z:-.43,h:.145,keys:[{u:1.45,kind:"mod-left",icon:"tab",label:"tab"},{u:1,kind:"alpha",label:"Q"},{u:1,kind:"alpha",label:"W"},{u:1,kind:"alpha",label:"E"},{u:1,kind:"alpha",label:"R"},{u:1,kind:"alpha",label:"T"},{u:1,kind:"alpha",label:"Y"},{u:1,kind:"alpha",label:"U"},{u:1,kind:"alpha",label:"I"},{u:1,kind:"alpha",label:"O"},{u:1,kind:"alpha",label:"P"},{u:1,kind:"dual",top:"{",bottom:"["},{u:1,kind:"dual",top:"}",bottom:"]"},{u:1.05,kind:"dual",top:"|",bottom:"\\"}]},{z:-.26,h:.145,keys:[{u:1.75,kind:"mod-left",icon:"caps",label:"caps"},{u:1,kind:"alpha",label:"A"},{u:1,kind:"alpha",label:"S"},{u:1,kind:"alpha",label:"D"},{u:1,kind:"alpha",label:"F",homing:!0},{u:1,kind:"alpha",label:"G"},{u:1,kind:"alpha",label:"H"},{u:1,kind:"alpha",label:"J",homing:!0},{u:1,kind:"alpha",label:"K"},{u:1,kind:"alpha",label:"L"},{u:1,kind:"dual",top:":",bottom:";"},{u:1,kind:"dual",top:'"',bottom:"'"},{u:1.75,kind:"mod-right",icon:"return",label:"return"}]},{z:-.09,h:.145,keys:[{u:2.25,kind:"mod-left",icon:"shift",label:"shift"},{u:1,kind:"alpha",label:"Z"},{u:1,kind:"alpha",label:"X"},{u:1,kind:"alpha",label:"C"},{u:1,kind:"alpha",label:"V"},{u:1,kind:"alpha",label:"B"},{u:1,kind:"alpha",label:"N"},{u:1,kind:"alpha",label:"M"},{u:1,kind:"dual",top:"<",bottom:","},{u:1,kind:"dual",top:">",bottom:"."},{u:1,kind:"dual",top:"?",bottom:"/"},{u:2.25,kind:"mod-right",icon:"shift",label:"shift"}]},{z:.08,h:.15,keys:[{u:1.1,kind:"fn",icon:"globe",label:"fn"},{u:1.1,kind:"mod-center",icon:"ctrl",label:"control"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:5.2,kind:"space",label:""},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1,kind:"arrow-half",dir:"left"},{u:1,kind:"arrow-split"},{u:1,kind:"arrow-half",dir:"right"}]}],ks=[];for(let E of ag){let V=E.keys.reduce((B,ft)=>B+ft.u,0),ve=Za-Af*(E.keys.length-1),De=-Za/2;for(let B of E.keys){let ft=B.u/V*ve,ht=De+ft/2;if(B.kind==="arrow-split"){let $e=(E.h-.012)*.5;ks.push({x:ht,z:E.z-($e+.012)*.5,w:ft,d:$e,kind:"arrow",dir:"up"}),ks.push({x:ht,z:E.z+($e+.012)*.5,w:ft,d:$e,kind:"arrow",dir:"down"})}else if(B.kind==="arrow-half"){let $e=(E.h-.012)*.5;ks.push({x:ht,z:E.z+($e+.012)*.5,w:ft,d:$e,kind:"arrow",dir:B.dir})}else ks.push({...B,x:ht,z:E.z,w:ft,d:E.h});De+=ft+Af}}let zs=1024,Gs=512,Rf=16,Pf=14,Ja=E=>Rf+(E+Za/2)/Za*(zs-Rf*2),Ka=E=>Pf+(E-Ef)/og*(Gs-Pf*2);function fr(E,V,ve,De,B){if(E.save(),E.translate(ve,De),E.lineCap="round",E.lineJoin="round",E.lineWidth=Math.max(1.8,B*.125),V==="sun-dim"||V==="sun-bright"){let ft=V==="sun-bright"?B*.25:B*.19,ht=V==="sun-bright"?B*.36:B*.3,$e=V==="sun-bright"?B*.52:B*.4;E.beginPath(),E.arc(0,0,ft,0,Math.PI*2),E.stroke();for(let Et=0;Et<8;Et+=1){let Ft=Et*Math.PI/4;E.beginPath(),E.moveTo(Math.cos(Ft)*ht,Math.sin(Ft)*ht),E.lineTo(Math.cos(Ft)*$e,Math.sin(Ft)*$e),E.stroke()}}else if(V==="expose")E.strokeRect(-B*.48,-B*.32,B*.46,B*.34),E.strokeRect(B*.06,-B*.38,B*.42,B*.3),E.strokeRect(-B*.18,B*.08,B*.52,B*.3);else if(V==="search")E.beginPath(),E.arc(-B*.08,-B*.08,B*.3,0,Math.PI*2),E.moveTo(B*.14,B*.14),E.lineTo(B*.4,B*.4),E.stroke();else if(V==="mic")E.beginPath(),E.roundRect?.(-B*.16,-B*.42,B*.32,B*.52,B*.15),E.roundRect||E.rect(-B*.16,-B*.42,B*.32,B*.52),E.stroke(),E.beginPath(),E.arc(0,-B*.12,B*.3,0,Math.PI),E.moveTo(0,B*.18),E.lineTo(0,B*.42),E.moveTo(-B*.2,B*.42),E.lineTo(B*.2,B*.42),E.stroke();else if(V==="moon")E.beginPath(),E.arc(B*.05,0,B*.36,.65,Math.PI*2-.65),E.arc(B*.24,-B*.08,B*.28,Math.PI*2-.85,.85,!0),E.closePath(),E.stroke();else if(V==="prev"||V==="next"){let ft=V==="next"?1:-1;for(let ht of[-B*.22*ft,B*.18*ft])E.beginPath(),E.moveTo(ht-ft*B*.16,-B*.26),E.lineTo(ht+ft*B*.18,0),E.lineTo(ht-ft*B*.16,B*.26),E.closePath(),E.fill()}else V==="play"?(E.beginPath(),E.moveTo(-B*.36,-B*.28),E.lineTo(-B*.02,0),E.lineTo(-B*.36,B*.28),E.closePath(),E.fill(),E.fillRect(B*.1,-B*.28,B*.1,B*.56),E.fillRect(B*.28,-B*.28,B*.1,B*.56)):V==="vol-mute"||V==="vol-down"||V==="vol-up"?(E.beginPath(),E.moveTo(-B*.4,-B*.14),E.lineTo(-B*.22,-B*.14),E.lineTo(-B*.02,-B*.32),E.lineTo(-B*.02,B*.32),E.lineTo(-B*.22,B*.14),E.lineTo(-B*.4,B*.14),E.closePath(),E.fill(),(V==="vol-down"||V==="vol-up")&&(E.beginPath(),E.arc(B*.02,0,B*.22,-.75,.75),E.stroke()),V==="vol-up"&&(E.beginPath(),E.arc(B*.02,0,B*.4,-.82,.82),E.stroke())):V==="power"?(E.beginPath(),E.arc(0,B*.04,B*.36,-Math.PI*.28,Math.PI*1.28),E.stroke(),E.beginPath(),E.moveTo(0,-B*.42),E.lineTo(0,B*.02),E.stroke()):V==="globe"?(E.beginPath(),E.arc(0,0,B*.38,0,Math.PI*2),E.moveTo(-B*.38,0),E.lineTo(B*.38,0),E.ellipse(0,0,B*.18,B*.38,0,0,Math.PI*2),E.stroke()):V==="ctrl"?(E.beginPath(),E.moveTo(-B*.34,B*.14),E.lineTo(0,-B*.2),E.lineTo(B*.34,B*.14),E.stroke()):V==="option"?(E.beginPath(),E.moveTo(-B*.4,-B*.2),E.lineTo(-B*.1,-B*.2),E.lineTo(B*.14,B*.22),E.lineTo(B*.42,B*.22),E.moveTo(B*.08,-B*.2),E.lineTo(B*.4,-B*.2),E.stroke()):V==="diamond"?(E.beginPath(),E.moveTo(0,-B*.4),E.lineTo(B*.4,0),E.lineTo(0,B*.4),E.lineTo(-B*.4,0),E.closePath(),E.stroke(),E.beginPath(),E.arc(0,0,B*.11,0,Math.PI*2),E.fill()):V==="backspace"?(E.beginPath(),E.moveTo(-B*.44,0),E.lineTo(-B*.16,-B*.28),E.lineTo(B*.42,-B*.28),E.lineTo(B*.42,B*.28),E.lineTo(-B*.16,B*.28),E.closePath(),E.stroke(),E.beginPath(),E.moveTo(-B*.02,-B*.12),E.lineTo(B*.22,B*.12),E.moveTo(B*.22,-B*.12),E.lineTo(-B*.02,B*.12),E.stroke()):V==="tab"?(E.beginPath(),E.moveTo(-B*.38,0),E.lineTo(B*.28,0),E.moveTo(B*.06,-B*.22),E.lineTo(B*.3,0),E.lineTo(B*.06,B*.22),E.moveTo(B*.38,-B*.26),E.lineTo(B*.38,B*.26),E.stroke()):V==="caps"?(E.beginPath(),E.moveTo(0,-B*.36),E.lineTo(B*.34,0),E.lineTo(B*.14,0),E.lineTo(B*.14,B*.2),E.lineTo(-B*.14,B*.2),E.lineTo(-B*.14,0),E.lineTo(-B*.34,0),E.closePath(),E.stroke(),E.fillRect(-B*.14,B*.28,B*.28,B*.09)):V==="shift"?(E.beginPath(),E.moveTo(0,-B*.36),E.lineTo(B*.36,B*.02),E.lineTo(B*.15,B*.02),E.lineTo(B*.15,B*.32),E.lineTo(-B*.15,B*.32),E.lineTo(-B*.15,B*.02),E.lineTo(-B*.36,B*.02),E.closePath(),E.stroke()):V==="return"&&(E.beginPath(),E.moveTo(B*.36,-B*.28),E.lineTo(B*.36,B*.1),E.lineTo(-B*.32,B*.1),E.moveTo(-B*.1,-B*.12),E.lineTo(-B*.34,B*.1),E.lineTo(-B*.1,B*.32),E.stroke());E.restore()}if(l){let E=document.createElement("canvas");E.width=zs,E.height=Gs;let V=E.getContext("2d"),ve=document.createElement("canvas");ve.width=zs,ve.height=Gs;let De=ve.getContext("2d");if(V&&De){De.fillStyle="#20232a",De.fillRect(0,0,zs,Gs),V.strokeStyle="#edf2fa",V.fillStyle="#edf2fa",V.textBaseline="middle";let B='"SF Pro Text", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';for(let $e of ks){let Et=Ja($e.x-$e.w/2),Ft=Ja($e.x+$e.w/2),zt=Ka($e.z-$e.d/2),on=Ka($e.z+$e.d/2),Ht=Ft-Et,st=on-zt,Dt=(Et+Ft)*.5,en=(zt+on)*.5,bn=De.createRadialGradient(Dt,en-st*.08,Ht*.06,Dt,en,Math.max(Ht,st)*.65);if(bn.addColorStop(0,"#272b33"),bn.addColorStop(1,"#1d2026"),De.fillStyle=bn,De.fillRect(Et+2,zt+2,Math.max(1,Ht-4),Math.max(1,st-4)),$e.kind==="alpha")V.font=`500 ${Math.round(st*.36)}px ${B}`,V.textAlign="center",V.fillText($e.label,Dt,en-st*.02),$e.homing&&V.fillRect(Dt-Ht*.14,on-st*.16,Ht*.28,2.6);else if($e.kind==="dual")V.textAlign="center",V.font=`500 ${Math.round(st*.25)}px ${B}`,V.fillText($e.top,Dt,zt+st*.31),V.font=`500 ${Math.round(st*.28)}px ${B}`,V.fillText($e.bottom,Dt,zt+st*.7);else if($e.kind==="corner-bl")V.textAlign="left",V.font=`500 ${Math.round(st*.27)}px ${B}`,V.fillText($e.label,Et+Ht*.13,on-st*.28);else if($e.kind==="fn-media")fr(V,$e.icon,Dt,zt+st*.39,st*.4),V.textAlign="center",V.font=`500 ${Math.round(st*.19)}px ${B}`,V.fillText($e.sub,Dt,on-st*.19);else if($e.kind==="power")fr(V,"power",Dt,en,st*.48);else if($e.kind==="mod-left")fr(V,$e.icon,Et+Ht*.22,zt+st*.3,st*.27),V.textAlign="left",V.font=`500 ${Math.round(st*.2)}px ${B}`,V.fillText($e.label,Et+Ht*.11,on-st*.22);else if($e.kind==="mod-right")fr(V,$e.icon,Ft-Ht*.22,zt+st*.3,st*.27),V.textAlign="right",V.font=`500 ${Math.round(st*.2)}px ${B}`,V.fillText($e.label,Ft-Ht*.11,on-st*.22);else if($e.kind==="mod-center")fr(V,$e.icon,Ft-Ht*.24,zt+st*.28,st*.25),V.textAlign="center",V.font=`500 ${Math.round(st*.175)}px ${B}`,V.fillText($e.label,Dt,on-st*.21);else if($e.kind==="fn")fr(V,"globe",Ft-Ht*.25,zt+st*.28,st*.25),V.textAlign="left",V.font=`500 ${Math.round(st*.19)}px ${B}`,V.fillText("fn",Et+Ht*.14,on-st*.21);else if($e.kind==="arrow"){let Xt=Math.min(Ht,st)*.22;V.beginPath(),$e.dir==="up"?(V.moveTo(Dt,en-Xt),V.lineTo(Dt+Xt*1.15,en+Xt*.85),V.lineTo(Dt-Xt*1.15,en+Xt*.85)):$e.dir==="down"?(V.moveTo(Dt,en+Xt),V.lineTo(Dt+Xt*1.15,en-Xt*.85),V.lineTo(Dt-Xt*1.15,en-Xt*.85)):$e.dir==="left"?(V.moveTo(Dt-Xt,en),V.lineTo(Dt+Xt*.85,en-Xt*1.1),V.lineTo(Dt+Xt*.85,en+Xt*1.1)):(V.moveTo(Dt+Xt,en),V.lineTo(Dt-Xt*.85,en-Xt*1.1),V.lineTo(Dt-Xt*.85,en+Xt*1.1)),V.closePath(),V.fill()}}De.save(),De.globalAlpha=.92,De.drawImage(E,0,0),De.restore();let ft=o(new Cn(ve));ft.colorSpace=qt,ft.anisotropy=4;let ht=o(new Cn(E));ht.colorSpace=qt,ht.anisotropy=4,Ee.color.set("#ffffff"),Ee.map=ft,Ee.emissive.set("#dcebff"),Ee.emissiveMap=ht,Ee.emissiveIntensity=.06,Ee.needsUpdate=!0}}let $h=[],Cf=[],If=[],Lf=[],lg=2/zs,cg=1-2/Gs,Ri=.012,ja=.004;function _o(E,V,ve,De,B,ft,ht,$e){let Et=$h.length/3,Ft=V[0]-E[0],zt=V[1]-E[1],on=V[2]-E[2],Ht=ve[0]-E[0],st=ve[1]-E[1],Dt=ve[2]-E[2],en=zt*Dt-on*st,bn=on*Ht-Ft*Dt,Xt=Ft*st-zt*Ht,xo=Math.hypot(en,bn,Xt)||1;en/=xo,bn/=xo,Xt/=xo;for(let[pr,ol]of[[E,B],[V,ft],[ve,ht],[De,$e]])$h.push(pr[0],pr[1],pr[2]),Cf.push(en,bn,Xt),If.push(ol[0],ol[1]);Lf.push(Et,Et+1,Et+2,Et,Et+2,Et+3)}for(let E of ks){let V=E.x-E.w/2,ve=E.x+E.w/2,De=E.z-E.d/2,B=E.z+E.d/2,ft=V+ja,ht=ve-ja,$e=De+ja,Et=B-ja,Ft=Ja(ft)/zs,zt=Ja(ht)/zs,on=1-Ka($e)/Gs,Ht=1-Ka(Et)/Gs;_o([ft,Ri,$e],[ft,Ri,Et],[ht,Ri,Et],[ht,Ri,$e],[Ft,on],[Ft,Ht],[zt,Ht],[zt,on]);let st=[lg,cg];_o([V,0,B],[ve,0,B],[ht,Ri,Et],[ft,Ri,Et],st,st,st,st),_o([ve,0,De],[V,0,De],[ft,Ri,$e],[ht,Ri,$e],st,st,st,st),_o([V,0,De],[V,0,B],[ft,Ri,Et],[ft,Ri,$e],st,st,st,st),_o([ve,0,B],[ve,0,De],[ht,Ri,$e],[ht,Ri,Et],st,st,st,st)}let vo=o(new nn);vo.setAttribute("position",new gt($h,3)),vo.setAttribute("normal",new gt(Cf,3)),vo.setAttribute("uv",new gt(If,2)),vo.setIndex(Lf);let Qa=new G(vo,Ee);Qa.name="studio-keyboard-keys",Qa.position.y=go+5e-4,Qa.receiveShadow=n,Rn.add(Qa);let Df=1.1,Nf=.68,Uf=.59,hg=o(new Dn({color:"#aeb5bf"})),Zh=new G(o(new Gt(Df+.012,Nf+.012)),hg);Zh.rotation.x=-Math.PI/2,Zh.position.set(0,go+5e-4,Uf),Rn.add(Zh);let el=new G(o(new Gt(Df,Nf)),he);el.rotation.x=-Math.PI/2,el.position.set(0,go+.001,Uf),Rn.add(el);let Ff=-Hh/2+.06,Bf=Ya+.022,Jh=new G(o(new pt(.03,.03,2.38,20)),O);Jh.rotation.z=Math.PI/2,Jh.position.set(0,Bf,Ff),Rn.add(Jh);let zn=new wt;zn.name="studio-lid",zn.position.set(0,Bf,Ff);let tl=-.27925268,yo=Math.PI/2;zn.rotation.x=yo;let Kh=3.04,nl=2.01,jh=.022,il=nl/2+.015,ug=rr(Kh,nl,.1),dg=o(new ri(ug,{depth:jh,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16})),So=new G(dg,be);So.position.set(0,il,-jh-.002),So.castShadow=n,So.receiveShadow=n,zn.add(So);let{lidEmblemGroup:Qh,lidCrestFace:A2,hitMeshes:fg,ensureMaps:Of,setLanguage:pg,getLanguage:mg}=fm({track:o,hasBrowserDom:l,initialLanguage:e,initialLidOpen:t,lidCenterY:il,lidThick:jh,onTextureLoad:s});zn.add(Qh);let gg=rr(Kh-.036,nl-.036,.082),_g=o(new ri(gg,{depth:.002,bevelEnabled:!1,curveSegments:14})),eu=new G(_g,Ze);eu.position.set(0,il,.0025),zn.add(eu);let tu=il+.012,Mo=.0062,vg=o(new Gt(2.88,1.8)),ys=new G(vg,Re);ys.name="studio-screen-cutout",ys.position.set(0,tu,Mo),ys.renderOrder=-1,zn.add(ys);let bo=new _n;bo.name="studio-css3d-anchor",bo.position.set(0,tu,Mo),bo.scale.set(1,1,1),zn.add(bo);let yg=.34,kf=.05,Sg=S2(yg,kf,.018),Mg=o(new ri(Sg,{depth:.002,bevelEnabled:!1,curveSegments:8})),zf=new G(Mg,it),nu=tu+1.8/2-kf/2+.002;zf.position.set(0,nu,Mo+.0022),zn.add(zf);let Gf=new G(o(new Js(.009,16)),P);Gf.position.set(0,nu,Mo+.0046),zn.add(Gf);let iu=new G(o(new Js(.0038,12)),y);iu.position.set(.042,nu,Mo+.0046),zn.add(iu),Rn.add(zn),c.add(Rn);let Vf=new I,Hf=c.quaternion.clone(),Wf=new I,Xf=new I,su=new Nt;function qf(){return ys.getWorldPosition(Vf),ys.getWorldQuaternion(Hf),su.makeRotationFromQuaternion(Hf),Wf.set(0,0,1).applyMatrix4(su).normalize(),Xf.set(0,1,0).applyMatrix4(su).normalize(),{center:Vf.toArray(),normal:Wf.toArray(),up:Xf.toArray(),lidWidth:Kh,lidHeight:nl}}function bg(){let E=zn.rotation.x;zn.rotation.x=tl;let V=qf();return zn.rotation.x=E,zn.updateWorldMatrix(!0,!0),V}function Yf(E){let V=Math.min(1,Math.max(0,E));V<.99&&Of?.(!0),zn.rotation.x=V>=1?tl:V<=0?yo:yo+(tl-yo)*V,Qh.rotation.z=V>.55?Math.PI:0}Yf(t?1:0);let xg=new We("#e7dfd2"),wg=new We("#4d535e"),Tg=new We("#ded4c3"),Ag=new We("#494d57"),Eg=new We("#eeeae0"),Rg=new We("#444953"),Pg=new We("#be986e"),Cg=new We("#3a2f26"),Ig=new We("#cda77b"),Lg=new We("#524030"),Dg=new We("#be9568"),Ng=new We("#473729"),Ug=new We("#9c968d"),Fg=new We("#2e323c");function Bg({evening:E=!1,lampOn:V=!0,focused:ve=!1}={}){let De=E?1:0;m.color.copy(xg).lerp(wg,De),p.color.copy(Tg).lerp(Ag,De),M.color.copy(Eg).lerp(Rg,De),x.color.copy(Pg).lerp(Cg,De*.72),S.color.copy(Ig).lerp(Lg,De*.72),A.color.copy(Dg).lerp(Ng,De*.72),D.color.copy(Ug).lerp(Fg,De),rt.color.set(E?"#283c62":"#f7ead0"),rt.opacity=E?.08:.06,xe.color.set(E?"#ffe0a6":"#f2e6cf"),ln.intensity=E?100:0,Ln.intensity=E?24:0,In.emissiveIntensity=E?.92:0,$.emissiveIntensity=E?.16:0,ot.opacity=E?.52:.04,Ee.emissiveMap&&(Ee.emissiveIntensity=E?.68:.06),dr.setLit({lampOn:V,evening:E}),jn.setAtmosphere({evening:E}),uo.color.set(E?"#e9e2d6":"#f5f0e6"),uo.emissive.set(E?"#2a3550":"#ffeccb"),as=!!E,lt&&En(as),sl(),iu.visible=!!ve}function Og({evening:E=as}={}){a||!l||(lt=!0,Z.userData?.loadPhoto?.(),En(!!E),Of?.(!1),jn.flushShelfTextures?.(),sl())}let as=!1;function sl(){let E=ci*ci*(3-2*ci);uo.emissiveIntensity=as?.05+.05*E:.12+.16*E,uo.opacity=.84+.1*E;let V=as&&Ne||Pe,ve=lt?Ve(as):null,De=V||ve;je.map!==De&&(je.map=De,je.needsUpdate=!0);let B=Ke;De?V&&as&&!Ne&&(B=Te):B=as?ge:de,je.color.copy(B).multiplyScalar(1-.42*E)}function $f(E){return ar=E?1:0,ar}function Zf(){return $f(ar<.5)}function kg(){return ci}function Jf(){return 1-.72*(ci*ci*(3-2*ci))}let rl=null;function zg(E=null){rl=E||null,jn.setHoveredBook(typeof rl=="string"&&rl.startsWith("book:")?rl:null)}function Gg(E,V=0,ve=null){return E==="lamp"?(dr.pullChain(),!0):E==="rubiks"?Mn.twist(ve):E==="curtain"?(Zf(),!0):!1}function Vg(){c.updateMatrixWorld(!0);let E=Mn.getCenterWorld(new I),V=E.clone().add(new I(.62,.92,1.38));return{target:E.toArray(),position:V.toArray()}}function Hg({time:E=0,dt:V=1/60,evening:ve=!1,lampOn:De=!0,focusMix:B=0}={}){let ft=ci;if(V===0)ci=ar;else{let zt=ar-ci;Math.abs(zt)>5e-4?ci+=Math.sign(zt)*Math.min(Math.abs(zt),V*.62):ci=ar}ci!==ft&&sl();let ht=ve?1:Jf();Sf.update({time:E,evening:ve,lampOn:De,focusMix:B,sunlight:ht}),dr.update({time:E,dt:V});let $e=Mn.isTwisting();Mn.update({dt:V,instant:V===0});let Et=jn.update({time:E,dt:V}),Ft=1-.6*(ve?1:0);for(let zt of Th)zt.update({closure:ci,time:E,breeze:Ft});return lr.rotation.y=E*1.45,Et||$e||Mn.isTwisting()}let Wg=[{id:"lamp",targets:dr.hitMeshes,recursive:!1},{id:"rubiks",targets:Mn.hitMeshes,recursive:!1},{id:"curtain",targets:ef,recursive:!1},...jn.interactiveItems,{id:"laptop",targets:[Rn],recursive:!0}];function Xg(){if(!a){a=!0;for(let E of r)E.dispose();r.clear()}}return{root:c,roomGroup:K,deskGroup:kn,macbookGroup:Rn,lidGroup:zn,lidEmblemGroup:Qh,lampGroup:Xa,rubiksCubeGroup:qa,chairGroup:cr,curtainPanels:Th,keyboardKeyCount:ks.length,isRubiksTwisting:Mn.isTwisting,getRubiksCubieGrids:Mn.getCubieGrids,isRubiksSolved:Mn.isSolved,getRubiksMoveCount:Mn.getMoveCount,getRubiksFocusPose:Vg,getRubiksCenterWorld:E=>Mn.getCenterWorld(E),rubiksFaceNormalWorldAt:(E,V)=>Mn.faceNormalWorldAt(E,V),rubiksTwistFromDrag:(E,V,ve)=>Mn.twistFromDrag(E,V,ve),rubiksTwistMove:(E,V,ve)=>Mn.twistMove(E,V,ve),rubiksTwistNotation:(E,V,ve)=>Mn.twistNotation(E,V,ve),rubiksUndo:()=>Mn.undo(),rubiksScramble:E=>Mn.scramble(E),rubiksReset:()=>Mn.reset(),rubiksSolve:()=>Mn.solve(),getRubiksSolveProgress:()=>Mn.getSolveProgress(),toggleCurtains:Zf,setCurtainsClosed:$f,getCurtainClosure:kg,getSunlightFactor:Jf,screenCutout:ys,screenAnchor:bo,roomBounds:{minX:X+.85,maxX:Ce-.65,minY:oe+2.2,maxY:ye-1.8,minZ:ke+.85,maxZ:Qe-1.2},interactiveTargets:{laptop:[Rn],macbook:[mo,So,...fg,eu,ys,el],lamp:dr.hitMeshes,rubiks:Mn.hitMeshes,curtain:ef},interactiveItems:Wg,openReclineRad:tl,closedAngle:yo,setHingeProgress:Yf,setLanguage:pg,getLanguage:mg,setAtmosphere:Bg,ensurePanoramaAssets:Og,setHoveredItem:zg,books:jn.books,getBookById:jn.getBookById,getAdjacentBook:jn.getAdjacentBook,getCoverPreviewDataUrl:jn.getCoverPreviewDataUrl,setSelectedBook:jn.setSelectedBook,rotateSelectedBook:jn.rotateSelectedBook,resetSelectedBookInspect:jn.resetSelectedBookInspect,getSelectedBookId:jn.getSelectedBookId,getBookcaseFocusPose:jn.getBookcaseFocusPose,getBookFocusPose:jn.getBookFocusPose,interact:Gg,update:Hg,getScreenFrame:qf,getOpenScreenFrame:bg,dispose:Xg}}var Zd=new I(0,.68,.05),yh=new I(.35,.45,1.15),Jd=1.18,Kd=22,Pm=["overview","screen","bookshelf","orbit","rubiks","desktop"],M2=.95,b2=3.4;function oi(n){return n==="orbit"||n==="bookshelf"||n==="rubiks"}function sT({webglHost:n,cssCameraEl:e,cssScreenEl:t,initialMode:i="overview",initialEvening:s=!1,initialLanguage:r="en",initialLidOpen:a=!0,bookConfig:o=null,onSelectScreen:c=()=>{},onLampToggle:l=()=>{},onHoverItem:u=()=>{},onSelectBook:d=()=>{},onModeSync:h=()=>{},onStateChange:f=()=>{},onRubiksChange:g=()=>{},onFirstFrame:_=()=>{}}={}){if(!n||!e||!t)throw new TypeError("Studio WebGL host and CSS3D camera/screen elements are required.");let m=matchMedia("(prefers-reduced-motion: reduce)"),p=document.createElement("canvas");p.className="macbook-webgl-canvas",p.setAttribute("aria-hidden","true");let M=new ah({canvas:p,alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1});M.outputColorSpace=qt,M.toneMapping=ua,M.toneMappingExposure=.88,M.shadowMap.enabled=!0,M.shadowMap.type=er,M.shadowMap.autoUpdate=!1,M.shadowMap.needsUpdate=!0,M.setClearColor("#ddd5c8",1),n.appendChild(p);let x=new $s,v=new io(M),w=new hh,b=v.fromScene(w,.04);w.dispose(),v.dispose(),x.environment=b.texture,x.environmentIntensity=.36;let R=new Vn(33,16/10,.12,96),S=new ra("#f4eadb","#968470",.5);x.add(S);let A=new qr("#f6ebdb",1.12);A.position.set(-21.8,10.8,3.5),A.castShadow=!0,A.shadow.mapSize.set(2048,2048),A.shadow.radius=2.2,A.shadow.camera.near=1,A.shadow.camera.far=46,A.shadow.camera.left=-17.5,A.shadow.camera.right=17.5,A.shadow.camera.top=15.5,A.shadow.camera.bottom=-15.5,A.shadow.bias=-35e-5,A.shadow.normalBias=.022,x.add(A);let D=new qr("#dce7fa",.24);D.position.set(6.8,5.6,-4.5),x.add(D);let U=new Is("#ffdc9e",1.08,10.5,Math.PI/3,.72,1.28);U.position.set(-2.22,1.7,-.72),U.target.position.set(-.2,0,.08),x.add(U),x.add(U.target);let W=new Li("#ffd38c",.48,5.6,1.6);W.position.set(-2.22,1.56,-.72),x.add(W);let $=new Is("#ffce9d",0,15,Math.PI/6.5,1,1.65);$.position.copy(W.position),$.target.position.set(-3.65,.95,-7.2),x.add($),x.add($.target);let N=new Li("#ffe8c2",2.1,15,1.45);N.position.set(11.45,1.95,-2.35),x.add(N);let H=new Li("#ffdfad",1.2,12.5,1.5);H.position.set(13.2,.9,8.3),x.add(H);let se=new Li("#ffdfa8",1,24,1.5);se.position.set(8.85,5.8,18.8),x.add(se);let L=Pm.includes(i)?i:"overview",ae=!!s,J=L==="screen"||L==="desktop"?!0:!!a,ee=!0,le=!1,Pe=0,Ne=0,ut=0,Je=1440,lt=900,de=0,ge=0,Te=J?1:0,Ke=L==="screen"?1:0,Ve=null,rt=0,je=null,pe="overview",xe="",Z=Rm({shadow:!0,initialLanguage:r,initialLidOpen:J,bookConfig:o,onTextureLoad:()=>{Tt()}});x.add(Z.root);let Se=Z.root.getObjectByName("studio-window");Se&&(Se.getWorldPosition(A.position),A.position.y+=4.2,A.position.multiplyScalar(1.35));let be=Se?.getObjectByName("studio-window-glass"),Ie=Se?.getObjectByName("studio-window-vista"),Xe=be?new Ci().setFromObject(be):null,Ee=new As,ot=new Nt,O=Zd.clone(),Ze=Zd.clone(),it=new Yr(9.6,1.18,-.36),P=new Yr(9.6,1.18,-.36),y=null,Y=!1,Q=new I(-.36,2.84,4.86),he=new I(.06,.16,-.16),Ae=new I(0,1,0),Re=new I,K=new I,fe=new I(0,1,0),k=new aa,re=new Me,oe=new I,ye=new I,Le=new I,ke=new I,Qe=new I,X=[],Ce=(F,me,ne,ct)=>{F.addEventListener(me,ne,ct),X.push(()=>F.removeEventListener(me,ne,ct))},_e=new We("#f4eadb"),Ge=new We("#5e6d86"),Ue=new We("#968470"),C=new We("#382f2a");function z(F){let me=Z.roomBounds;return me&&(F.x=yn(F.x,me.minX+.25,me.maxX-.25),F.y=yn(F.y,me.minY-.65,me.maxY-.8),F.z=yn(F.z,me.minZ+.25,me.maxZ-.25)),F}function j(F,me,ne,ct){Qe.setFromSpherical(me);let Ye=Qe.length();if(Ye<1e-5||!ne)return ct.copy(F).add(Qe);Qe.multiplyScalar(1/Ye);let Pt=ne.minX,Qt=ne.maxX,Ut=ne.minY-.8,ai=ne.maxY,Lt=ne.minZ,Jt=ne.maxZ,Jn=yn(F.x,Pt+.08,Qt-.08),It=yn(F.y,Ut+.08,ai-.08),Kn=yn(F.z,Lt+.08,Jt-.08),En=Ye;if(Math.abs(Qe.x)>1e-6){let ki=((Qe.x>0?Qt:Pt)-Jn)/Qe.x;ki>=0&&(En=Math.min(En,ki))}if(Math.abs(Qe.y)>1e-6){let ki=((Qe.y>0?ai:Ut)-It)/Qe.y;ki>=0&&(En=Math.min(En,ki))}if(Math.abs(Qe.z)>1e-6){let ki=((Qe.z>0?Jt:Lt)-Kn)/Qe.z;ki>=0&&(En=Math.min(En,ki))}let li=Math.max(.45,Math.min(Ye,En));return ct.set(Jn,It,Kn).addScaledVector(Qe,li)}function ce(){Ve!==null&&(Ve=null,Z.setHoveredItem?.(null),u(null,0,0,null))}function we(){O.copy(he),z(O),Ze.copy(O),oe.copy(Q).sub(O),oe.lengthSq()<.25&&oe.set(0,1.5,4.5),it.setFromVector3(oe),it.radius=yn(it.radius,Jd,Kd),it.phi=yn(it.phi,.22,1.5),P.copy(it)}function He(F){!F?.position||!F?.target||(Ze.fromArray(F.target),z(Ze),oe.fromArray(F.position).sub(Ze),oe.lengthSq()<.09&&oe.set(0,.4,2.4),P.setFromVector3(oe),P.radius=yn(P.radius,Jd,Kd),P.phi=yn(P.phi,.22,1.5))}function dt(F="orbit"){let me=F==="bookshelf"||F==="rubiks"?F:"orbit";L!==me&&(oi(L)||we(),L=me,(me==="orbit"||me==="bookshelf")&&Z.ensurePanoramaAssets?.({evening:ae}),jt(),h(me),f({mode:L,evening:ae,lampOn:ee,lidOpen:J}))}function St(F,me="orbit"){!F?.position||!F?.target||(dt(me),He(F),Tt())}function Mt(F=!1,me=!0){if(Z.getSelectedBookId?.()){if(Z.setSelectedBook?.(null),F||d(null),me&&L==="bookshelf"){let ne=Z.getBookcaseFocusPose?.();ne&&He(ne)}Tt()}}function pn(F){if(!F)return;Z.setSelectedBook?.(F.id);let me=Z.getBookFocusPose?.(F.id);me&&St(me,"bookshelf"),d({...F,index:typeof F.index=="number"?F.index:0,total:Z.books.length,coverDataUrl:Z.getCoverPreviewDataUrl?.(F.id)||""}),Tt()}function Ot(F=1){if(L==="desktop"||L==="screen")return null;let me=Z.getAdjacentBook?.(F);return me&&pn(me),me||null}function jt(){M.toneMappingExposure=ae?1.02:.88,M.setClearColor(ae?"#161922":"#ddd5c8",1),S.color.copy(_e).lerp(Ge,ae?1:0),S.groundColor.copy(Ue).lerp(C,ae?1:0),S.intensity=ae?.42:.5,A.intensity=ae?.32:1.12,A.color.set(ae?"#92b1e3":"#f6ebdb"),D.intensity=ae?.48:.24,x.environmentIntensity=ae?.3:.36,U.intensity=ee?ae?4.2:1.15:0,W.intensity=ee?ae?2.4:.52:0,$.intensity=ae&&ee?21:0,N.intensity=ae?8.2:2.1,H.intensity=ae?6.2:1.2,se.intensity=ae?17.5:1,rn=A.intensity,In=S.intensity,Sn=x.environmentIntensity,ln=-1,Z.setAtmosphere({evening:ae,lampOn:ee,focused:L==="screen"&&J}),Ln()}let rn=1.12,In=.5,Sn=.36,ln=-1;function Ln(){let F=Z.getSunlightFactor?.()??1;if(Math.abs(F-ln)<1e-4)return;ln=F,A.intensity=rn*F;let me=ae?1:F;S.intensity=In*(.62+.38*me),x.environmentIntensity=Sn*(.7+.3*me)}function tn(){if(L==="screen"){let F=Z.getOpenScreenFrame(),me=j0({screenCenter:F.center,screenNormal:F.normal,screenUp:F.up,width:Je,height:lt,fovDeg:33,lidWidth:F.lidWidth,lidHeight:F.lidHeight});Re.fromArray(me.position),K.fromArray(me.target),fe.fromArray(me.up)}else if(oi(L))K.copy(O),j(O,it,Z.roomBounds,Re),fe.set(0,1,0);else{let F=Q0({width:Je,height:lt,pointerX:de,pointerY:ge,fovDeg:33,hingeProgress:Te});Re.fromArray(F.position),K.fromArray(F.target),fe.fromArray(F.up)}}function Tn(){Z.setHingeProgress(Te),O.copy(Ze),it.copy(P),tn(),Q.copy(Re),he.copy(K),Ae.copy(fe).normalize()}function $n(){if(le)return;let F=n.getBoundingClientRect();Je=Math.max(1,Math.round(F.width||window.innerWidth||1440)),lt=Math.max(1,Math.round(F.height||window.innerHeight||900)),M.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),M.setSize(Je,lt,!1),R.aspect=Je/lt,R.updateProjectionMatrix(),Tt()}let $t="",Zn="",mn="";function An(){if(R.position.copy(Q),R.up.copy(Ae),R.lookAt(he),R.updateMatrixWorld(!0),L!=="desktop"){let F=Z.getScreenFrame(),me=Te>.08&&K0(F.center,F.normal,Q.toArray());t.style.visibility=me?"visible":"hidden";let ne=`${Je}x${lt}`;ne!==$t&&(e.style.width=`${Je}px`,e.style.height=`${lt}px`,$t=ne);let ct=Z0(R.projectionMatrix.elements[5],R.matrixWorldInverse.elements,Je,lt);ct!==Zn&&(e.style.transform=ct,Zn=ct),Z.screenAnchor.updateWorldMatrix(!0,!1);let Ye=J0(Z.screenAnchor.matrixWorld.elements);if(Ye!==mn&&(t.style.transform=Ye,mn=Ye),Xe&&Ie){ot.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),Ee.setFromProjectionMatrix(ot);let Pt=Ee.intersectsBox(Xe);Pt&&!Ie.visible&&Z.ensurePanoramaAssets?.({evening:ae}),Ie.visible=Pt}M.render(x,R)}else $t!==""&&(e.style.width="",e.style.height="",$t=""),Zn!==""&&(e.style.transform="",Zn=""),mn!==""&&(t.style.transform="",mn=""),t.style.visibility="visible"}function gi(F){if(Pe=0,le||document.hidden)return;if(L==="desktop"){An();return}let me=Ne?Math.min(.05,(F-Ne)/1e3):1/60;Ne=F,ut+=me;let ne=J?1:0,ct=Te,Ye=L==="screen"?1:0,Pt=!1,Qt=!1;if(m.matches)Te=ne,Ke=Ye,Tn(),Qt=Z.update?.({time:0,dt:0,evening:ae,lampOn:ee,focusMix:Ke});else{let ai=ne-Te;Math.abs(ai)>5e-4?(Te+=ai*Ta(5.2,me),Math.abs(ne-Te)<=5e-4?Te=ne:Pt=!0):Te=ne;let Lt=Ye-Ke;if(Math.abs(Lt)>.001?(Ke+=Lt*Ta(7.5,me),Math.abs(Ye-Ke)<=.001?Ke=Ye:Pt=!0):Ke=Ye,oi(L)){let It=Ta(9,me);O.lerp(Ze,It);let Kn=P.radius-it.radius,En=P.phi-it.phi,li=(P.theta-it.theta)%(Math.PI*2);li>Math.PI&&(li-=Math.PI*2),li<-Math.PI&&(li+=Math.PI*2),it.radius+=Kn*It,it.phi=yn(it.phi+En*It,.22,1.5),it.theta+=li*It,O.distanceToSquared(Ze)>1e-6||Math.abs(Kn)>1e-4||Math.abs(En)>1e-4||Math.abs(li)>1e-4?Pt=!0:(O.copy(Ze),it.copy(P))}Z.setHingeProgress(Te),tn();let Jt=Ta(8.4,me);Q.lerp(Re,Jt),he.lerp(K,Jt),Ae.lerp(fe,Jt).normalize(),Q.distanceToSquared(Re)>1e-6||he.distanceToSquared(K)>1e-6||Ae.distanceToSquared(fe)>1e-6?Pt=!0:(Q.copy(Re),he.copy(K),Ae.copy(fe).normalize()),Qt=Z.update?.({time:ut,dt:me,evening:ae,lampOn:ee,focusMix:Ke}),Z.isRubiksTwisting?.()&&(Pt=!0);let Jn=Z.getCurtainClosure?.()??0;Jn!==rt&&(rt=Jn,Ln(),Pt=!0),Fe()}(Qt||Te!==ct)&&(M.shadowMap.needsUpdate=!0),An();let Ut=!m.matches&&(L==="overview"||oi(L));Pt||Ut?Pe=requestAnimationFrame(gi):Ne=0}function Tt(){le||document.hidden||Pe||(Pe=requestAnimationFrame(gi))}function On(F){let me=p.getBoundingClientRect();re.x=(F.clientX-me.left)/Math.max(1,me.width)*2-1,re.y=-((F.clientY-me.top)/Math.max(1,me.height)*2-1)}function _i(F){On(F),k.setFromCamera(re,R);let me=k.intersectObjects(Z.root.children,!0);for(let ne of me){let ct=ne.object;if(!ct||!ct.visible||ne.distance<.22)continue;let Ye=ct.name||ct.parent?.name||"";if(!(Ye.includes("volumetric")||Ye.includes("caustic")||Ye.includes("contact-shadow")))return ne.point}return null}function T(F){On(F),k.setFromCamera(re,R);let me=Z.interactiveItems||[],ne=null,ct=null,Ye=1/0;for(let Pt of me){let Qt=k.intersectObjects(Pt.targets,Pt.recursive);Qt.length>0&&Qt[0].distance<Ye&&(Ye=Qt[0].distance,ne=Pt.id,ct=Qt[0])}return{id:ne,hit:ct}}function q(F){return T(F).id}function ue(F){return typeof F=="string"&&F.startsWith("book:")&&Z.getBookById?.(F)||null}function te(F,me=null,ne=null){if(!F){Z.getSelectedBookId?.()&&Mt(!1,!0);return}if(typeof F=="string"&&F.startsWith("book:")){let ct=Z.getBookById?.(F);ct&&pn(ct);return}if(F==="bookcase"){Oe();return}if(!(F==="curtain"||F==="rubiks"))if(F==="laptop")Mt(!0,!1),c();else if(F==="lamp")ee=!ee,Z.interact?.("lamp",ut),jt(),l(ee),f({mode:L,evening:ae,lampOn:ee,lidOpen:J}),Tt();else{let ct=me?{point:me.point,object:me.object,face:me.face||null,altKey:!!ne?.altKey}:null;Z.interact?.(F,ut,ct)&&Tt()}}Ce(p,"pointerdown",F=>{if(L==="desktop"||L==="screen"||F.button!==0&&F.button!==1&&F.button!==2)return;if(L==="rubiks"&&F.button===0){let ct=T(F);if(ct.id==="rubiks"&&ct.hit){let Ye=ct.hit.point.clone(),Pt=Z.rubiksFaceNormalWorldAt?.(Ye,new I)||new I(0,1,0);je={id:F.pointerId,start:Ye,plane:new Mi().setFromNormalAndCoplanarPoint(Pt,Ye),object:ct.hit.object,startX:F.clientX,startY:F.clientY,fired:!1},p.setPointerCapture?.(F.pointerId),p.style.cursor="grabbing";return}}let me=L!=="rubiks"&&(F.button===1||F.button===2||F.shiftKey),ne=!!Z.getSelectedBookId?.()&&F.button===0&&!me;y={id:F.pointerId,button:F.button,isPan:me,isBookInspect:ne,startX:F.clientX,startY:F.clientY,lastX:F.clientX,lastY:F.clientY,moved:!1},(oi(L)||me||ne)&&p.setPointerCapture?.(F.pointerId)}),Ce(p,"contextmenu",F=>{Y&&(F.preventDefault(),Y=!1)}),Ce(window,"pointermove",F=>{if(!(le||L==="desktop"||L==="screen")){if(je&&je.id===F.pointerId){let me=Math.hypot(F.clientX-je.startX,F.clientY-je.startY);if(!je.fired&&me>9){On(F),k.setFromCamera(re,R);let ne=new I;k.ray.intersectPlane(je.plane,ne)&&Z.rubiksTwistFromDrag?.(je.start,ne,je.object)&&(je.fired=!0,Fe(),Tt())}return}if(y&&y.id===F.pointerId){let me=F.clientX-y.lastX,ne=F.clientY-y.lastY;if(y.lastX=F.clientX,y.lastY=F.clientY,Math.hypot(F.clientX-y.startX,F.clientY-y.startY)>6&&(y.moved=!0,y.button===2&&(Y=!0),L==="overview"&&!y.isBookInspect&&(dt("orbit"),p.setPointerCapture?.(F.pointerId))),y.moved){if(y.isBookInspect&&!F.shiftKey&&Z.getSelectedBookId?.()){Z.rotateSelectedBook?.(me*.0085,ne*.0062),p.style.cursor="grabbing",ce(),Tt();return}if(oi(L)){if(y.isPan||F.shiftKey){let Ye=it.radius/Math.max(360,lt)*1.15;ye.setFromMatrixColumn(R.matrixWorld,0),Le.setFromMatrixColumn(R.matrixWorld,1),Ze.addScaledVector(ye,-me*Ye),Ze.addScaledVector(Le,ne*Ye),z(Ze),O.copy(Ze)}else P.theta-=me*.0062,P.phi=yn(P.phi-ne*.0052,.22,1.5),it.theta=P.theta,it.phi=P.phi;p.style.cursor="grabbing",ce(),Tt();return}}}if(L==="overview"){let me=F.clientX/Math.max(1,Je)*2-1,ne=F.clientY/Math.max(1,lt)*2-1;(Math.abs(me-de)>.003||Math.abs(ne-ge)>.003)&&(de=me,ge=ne,m.matches||Tt())}if(L==="overview"||oi(L)){let me=F.target===p?q(F):null;L==="rubiks"&&me!=="rubiks"&&(me=null),me!==Ve&&(Ve=me,Z.setHoveredItem?.(me)),u(me,F.clientX,F.clientY,ue(me));let ne=Z.getSelectedBookId?.()||oi(L)?"grab":"default";p.style.cursor=L==="rubiks"?me?"grab":"move":me?"pointer":ne}}}),Ce(p,"pointerleave",ce),Ce(window,"pointerup",F=>{if(je&&je.id===F.pointerId){je=null,p.hasPointerCapture?.(F.pointerId)&&p.releasePointerCapture(F.pointerId),p.style.cursor="grab";return}if(!y||y.id!==F.pointerId)return;let me=y.moved,ne=y.button;if(y=null,p.hasPointerCapture?.(F.pointerId)&&p.releasePointerCapture(F.pointerId),!(F.target!==p||ne!==0)&&!me&&L!=="rubiks"&&(L==="overview"||oi(L))){let ct=T(F);te(ct.id,ct.hit,F)}}),Ce(p,"dblclick",F=>{if(L!=="overview"&&!oi(L)||L==="rubiks")return;let me=q(F);if(me==="rubiks"){Be();return}if(me==="curtain"){Z.toggleCurtains?.(),Tt();return}if(me==="laptop"||me==="lamp"||me==="bookcase"||me&&me.startsWith("book:"))return;let ne=_i(F);ne&&(oi(L)||dt("orbit"),Ze.copy(ne),z(Ze),P.radius=yn(P.radius*.56,2.2,9),Tt())}),Ce(p,"wheel",F=>{if(L!=="overview"&&!oi(L))return;F.preventDefault(),L==="overview"&&dt("orbit");let me=F.deltaMode===1?F.deltaY*28:F.deltaY,ne=yn(me,-150,150),ct=Math.exp(ne*.0021);if(L==="rubiks"){P.radius=yn(P.radius*ct,M2,b2),Tt();return}let Ye=yn(P.radius*ct,Jd,Kd);if(ne<0){if(!Z.getSelectedBookId?.()){let Pt=_i(F);if(Pt){let Qt=yn(-ne/120*.22,.05,.26);Ze.lerp(Pt,Qt),z(Ze)}}}else if(Ye>10.5&&L==="orbit"){let Pt=yn(ne/120*.12,.03,.16);Ze.lerp(yh,Pt)}P.radius=Ye,Tt()},{passive:!1}),Ce(window,"keydown",F=>{if(le||F.defaultPrevented||L==="desktop"||L==="screen"||F.metaKey||F.ctrlKey||F.altKey)return;let me=F.target?.tagName||"";if(me==="INPUT"||me==="TEXTAREA"||me==="SELECT"||F.target?.isContentEditable)return;let ne=F.key;if(L==="rubiks"){let Ye=ne.length===1?ne.toUpperCase():ne;ne==="Escape"?(F.preventDefault(),ze()):"UDLRFB".includes(Ye)&&Ye.length===1?(F.preventDefault(),R.updateMatrixWorld(!0),Z.rubiksTwistNotation?.(Ye,F.shiftKey||ne==="'",R.quaternion)&&(Fe(),Tt())):(ne==="Backspace"||Ye==="Z")&&(F.preventDefault(),Z.rubiksUndo?.()&&Tt());return}if(Z.getSelectedBookId?.()){if(ne==="ArrowLeft"){F.preventDefault(),Ot(-1);return}if(ne==="ArrowRight"){F.preventDefault(),Ot(1);return}}if(!oi(L))return;let ct=yn(P.radius*.11,.35,1.45);ye.setFromMatrixColumn(R.matrixWorld,0),ye.y=0,ye.lengthSq()>1e-5&&ye.normalize(),ke.setFromMatrixColumn(R.matrixWorld,2).negate(),ke.y=0,ke.lengthSq()>1e-5&&ke.normalize(),ne==="a"||ne==="A"||ne==="ArrowLeft"?(F.preventDefault(),Ze.addScaledVector(ye,-ct),z(Ze),Tt()):ne==="d"||ne==="D"||ne==="ArrowRight"?(F.preventDefault(),Ze.addScaledVector(ye,ct),z(Ze),Tt()):ne==="w"||ne==="W"||ne==="ArrowUp"?(F.preventDefault(),Ze.addScaledVector(ke,ct),z(Ze),Tt()):(ne==="s"||ne==="S"||ne==="ArrowDown")&&(F.preventDefault(),Ze.addScaledVector(ke,-ct),z(Ze),Tt())}),Ce(document,"visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Pe),Pe=0,Ne=0):Tt()}),Ce(m,"change",()=>Tt());let ie=typeof ResizeObserver=="function"?new ResizeObserver($n):null;ie?.observe(n);function Oe(){if(L==="desktop")return;Z.getSelectedBookId?.()&&(Z.setSelectedBook?.(null),d(null));let F=Z.getBookcaseFocusPose?.();F&&St(F,"bookshelf")}function Fe(F=!1){let me=Z.getRubiksMoveCount?.()??0,ne=!!Z.isRubiksSolved?.(),ct=!!Z.isRubiksTwisting?.(),Ye=Z.getRubiksSolveProgress?.()||{solving:!1,done:0,total:0,celebrating:!1},Pt=`${me}|${ne}|${ct}|${Ye.solving}|${Ye.done}/${Ye.total}|${Ye.celebrating}`;!F&&Pt===xe||(xe=Pt,g({moves:me,solved:ne,twisting:ct,solving:Ye.solving,solveDone:Ye.done,solveTotal:Ye.total,celebrating:Ye.celebrating,active:L==="rubiks"}))}function Be(){if(L==="desktop"||L==="screen")return!1;L!=="rubiks"&&(pe=L==="bookshelf"?"orbit":L),Mt(!1,!1),ce();let F=Z.getRubiksFocusPose?.();return F?(St(F,"rubiks"),Fe(!0),!0):!1}function ze(){if(L!=="rubiks")return!1;je=null;let F=pe==="orbit"?"orbit":"overview";return bt(F),h(F),Fe(!0),!0}function qe(F,...me){if(L!=="rubiks")return!1;let ne=!1;return F==="scramble"?ne=!!Z.rubiksScramble?.(me[0]||20):F==="reset"?(Z.rubiksReset?.(),M.shadowMap.needsUpdate=!0,ne=!0):F==="solve"?ne=!!Z.rubiksSolve?.():F==="undo"?ne=!!Z.rubiksUndo?.():F==="twist"&&(R.updateMatrixWorld(!0),ne=!!Z.rubiksTwistNotation?.(me[0],!!me[1],R.quaternion)),Fe(!0),Tt(),ne}function mt(){if(L==="desktop"||L==="screen")return;if(L==="rubiks"){let me=Z.getRubiksFocusPose?.();me&&He(me),Tt();return}let F=Z.getSelectedBookId?.();if(F){Z.resetSelectedBookInspect?.();let me=Z.getBookFocusPose?.(F);me&&He(me),Tt();return}if(L==="bookshelf"){let me=Z.getBookcaseFocusPose?.();me&&He(me)}else L==="orbit"?(Ze.copy(yh),P.set(12.2,1.12,-.4)):(de=0,ge=0);Tt()}function bt(F){if(!Pm.includes(F))return;let me=L;if(me===F){if(F==="bookshelf"&&!Z.getSelectedBookId?.()){let ne=Z.getBookcaseFocusPose?.();ne&&He(ne),Tt()}return}if(!oi(me)&&oi(F)&&we(),L=F,L==="screen"||L==="desktop")J=!0,ce(),Mt(!0,!1);else if(L==="overview")de=0,ge=0,Ze.copy(Zd),Mt(!0,!1);else if(L==="bookshelf"){Z.ensurePanoramaAssets?.({evening:ae});let ne=Z.getBookcaseFocusPose?.();ne&&He(ne)}else if(L==="orbit")Z.ensurePanoramaAssets?.({evening:ae}),Mt(!0,!1),Ze.copy(yh),P.set(12.2,1.12,-.4);else if(L==="rubiks"){Mt(!0,!1),pe=me==="orbit"||me==="bookshelf"?"orbit":"overview";let ne=Z.getRubiksFocusPose?.();ne&&He(ne)}me==="rubiks"&&L!=="rubiks"&&(je=null),jt(),f({mode:L,evening:ae,lampOn:ee,lidOpen:J}),Tt()}function at(F){let me=!!F;J!==me&&(J=me,!J&&L==="screen"&&(L="overview"),jt(),f({mode:L,evening:ae,lampOn:ee,lidOpen:J}),Tt())}function kt(F){Z.setLanguage(F),Tt()}function cn(F){ae=!!F,jt(),f({mode:L,evening:ae,lampOn:ee,lidOpen:J}),Tt()}function Zt(){if(!le){le=!0,cancelAnimationFrame(Pe),ie?.disconnect();for(let F of X.splice(0))F();Z.dispose(),A.shadow.dispose(),b.dispose(),M.renderLists.dispose(),M.dispose();try{M.forceContextLoss()}catch{}x.clear(),p.remove()}}if(L==="bookshelf"){Z.ensurePanoramaAssets?.({evening:ae});let F=Z.getBookcaseFocusPose?.();F&&He(F)}else L==="orbit"&&(Z.ensurePanoramaAssets?.({evening:ae}),Ze.copy(yh),P.set(12.2,1.12,-.4));return jt(),$n(),Tn(),M.shadowMap.needsUpdate=!0,An(),_(),Tt(),{setMode:bt,setLidOpen:at,isLidOpen:()=>J,setLanguage:kt,setEvening:cn,focusBookcase:Oe,stepSelectedBook:Ot,resetView:mt,clearSelectedBook:(F=!0)=>Mt(F,!0),enterRubiks:Be,exitRubiks:ze,rubiksAction:qe,toggleCurtains:()=>{let F=Z.toggleCurtains?.();return Tt(),F},getMode:()=>L,destroy:Zt}}export{sT as createMacbookStudioRenderer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
