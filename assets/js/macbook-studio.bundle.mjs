/* Hybrid WebGL + CSS3D Tang OS Studio. Three.js 0.186.1, MIT; see /assets/licenses/three.txt. */
var Sp=0,Bu=1,Mp=2;var nr=1,bp=2,Zr=3,fi=0,Cn=1,Hn=2,Ni=0,Jr=1,Ou=2,ku=3,zu=4,aa=5;var Ui=100,xp=101,wp=102,Tp=103,Ap=104,la=200,Kr=201,Ep=202,Rp=203,jr=204,ca=205,Pp=206,Cp=207,Ip=208,Lp=209,Dp=210,Np=211,Up=212,Fp=213,Bp=214,Tl=0,Al=1,El=2,Dr=3,Rl=4,Pl=5,Cl=6,Il=7,oc=0,Op=1,kp=2,Yi=0,Gu=1,Vu=2,Hu=3,ha=4,Wu=5,Xu=6,qu=7;var Yu=300,Ns=301,ir=302,ac=303,lc=304,ua=306,Xi=1e3,ai=1001,Ll=1002,zn=1003,zp=1004;var da=1005;var Sn=1006,cc=1007;var Fi=1008;var pi=1009,$u=1010,Zu=1011,Qr=1012,hc=1013,$i=1014,Bi=1015,Zi=1016,uc=1017,dc=1018,eo=1020,Ju=35902,Ku=35899,ju=1021,Qu=1022,mi=1023,es=1026,Us=1027,fc=1028,pc=1029,Fs=1030,mc=1031;var gc=1033,fa=33776,pa=33777,ma=33778,ga=33779,_c=35840,vc=35841,yc=35842,Sc=35843,Mc=36196,bc=37492,xc=37496,wc=37488,Tc=37489,_a=37490,Ac=37491,Ec=37808,Rc=37809,Pc=37810,Cc=37811,Ic=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Fc=37817,Bc=37818,Oc=37819,kc=37820,zc=37821,Gc=36492,Vc=36494,Hc=36495,Wc=36283,Xc=36284,va=36285,qc=36286;var No=2300,Dl=2301,bl=2302,xu=2303,wu=2400,Tu=2401,Au=2402;var Gp=3200;var ya=0,Vp=1,ys="",Vt="srgb",Uo="srgb-linear",Fo="linear",$t="srgb";var xl=7680;var Hp=519,Wp=512,Xp=513,qp=514,Yc=515,Yp=516,$p=517,$c=518,Zp=519,Jp=35044;var ed="300 es",Wi=2e3,Nr=2001;function Ig(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kp(){let n=Ur("canvas");return n.style.display="block",n}var kf={},Fr=null;function td(...n){let e="THREE."+n.shift();Fr?Fr("log",e,...n):console.log(e,...n)}function jp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function pt(...n){n=jp(n);let e="THREE."+n.shift();if(Fr)Fr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=jp(n);let e="THREE."+n.shift();if(Fr)Fr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $s(...n){let e=n.join(" ");e in kf||(kf[e]=!0,pt(...n))}function Qp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var e0={[Tl]:Al,[El]:Cl,[Rl]:Il,[Dr]:Pl,[Al]:Tl,[Cl]:El,[Il]:Rl,[Pl]:Dr},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Co=Math.PI/180,Zs=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function nd(n,e){return(n%e+e)%e}function Dg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ng(n,e,t){return n!==e?(t-n)/(e-n):0}function Io(n,e,t){return(1-t)*n+t*e}function Ug(n,e,t,i){return Io(n,e,1-Math.exp(-t*i))}function Fg(n,e=1){return e-Math.abs(nd(n,e*2)-e)}function Bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function kg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function zg(n,e){return n+Math.random()*(e-n)}function Gg(n){return n*(.5-Math.random())}function Vg(n){n!==void 0&&(zf=n);let e=zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hg(n){return n*Co}function Wg(n){return n*Zs}function Xg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $g(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ir(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var gi={DEG2RAD:Co,RAD2DEG:Zs,generateUUID:sr,clamp:Et,euclideanModulo:nd,mapLinear:Dg,inverseLerp:Ng,lerp:Io,damp:Ug,pingpong:Fg,smoothstep:Bg,smootherstep:Og,randInt:kg,randFloat:zg,randFloatSpread:Gg,seededRandom:Vg,degToRad:Hg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:qg,floorPowerOfTwo:Yg,setQuaternionFromProperEuler:$g,normalize:oi,denormalize:Ir},ld=class ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var xe=ld,wi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+_*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qh.copy(this).projectOnVector(e),this.sub(Qh)}reflect(e){return this.sub(Qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var C=cd,Qh=new C,Gf=new wi,hd=class hd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],b=s[4],v=s[7],w=s[2],x=s[5],P=s[8];return r[0]=a*_+o*M+c*w,r[3]=a*m+o*b+c*x,r[6]=a*p+o*v+c*P,r[1]=l*_+u*M+d*w,r[4]=l*m+u*b+d*x,r[7]=l*p+u*v+d*P,r[2]=h*_+f*M+g*w,r[5]=h*m+f*b+g*x,r[8]=h*p+f*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eu.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;var wt=hd,eu=new wt,Vf=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let n={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Uo]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var Bt=Zg();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,Nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gr===void 0&&(gr=Ur("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gs(t[i]/255)*255):t[i]=gs(t[i]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tu(s[a].image)):r.push(tu(s[a]))}else r=tu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var Kg=0,nu=new C,ti=class n extends ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ai,s=ai,r=Sn,a=Fi,o=mi,c=pi,l=n.DEFAULT_ANISOTROPY,u=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=sr(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Yu;ti.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,w=(p+1)/2,x=(u+h)/4,P=(d+_)/4,S=(g+m)/4;return b>v&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=x/i,r=P/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=x/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=P/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var dn=ud,Ul=class extends ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new ti(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bo=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rc=class rc{constructor(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-o*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jg,e,Qg)}lookAt(e,t,i){let s=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),bs.crossVectors(i,Si),bs.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),bs.crossVectors(i,Si)),bs.normalize(),ja.crossVectors(Si,bs),s[0]=bs.x,s[4]=ja.x,s[8]=Si.x,s[1]=bs.y,s[5]=ja.y,s[9]=Si.y,s[2]=bs.z,s[6]=ja.z,s[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],b=i[7],v=i[11],w=i[15],x=s[0],P=s[4],S=s[8],E=s[12],U=s[1],F=s[5],H=s[9],Y=s[13],N=s[2],X=s[6],se=s[10],D=s[14],re=s[3],J=s[7],Q=s[11],ie=s[15];return r[0]=a*x+o*U+c*N+l*re,r[4]=a*P+o*F+c*X+l*J,r[8]=a*S+o*H+c*se+l*Q,r[12]=a*E+o*Y+c*D+l*ie,r[1]=u*x+d*U+h*N+f*re,r[5]=u*P+d*F+h*X+f*J,r[9]=u*S+d*H+h*se+f*Q,r[13]=u*E+d*Y+h*D+f*ie,r[2]=g*x+_*U+m*N+p*re,r[6]=g*P+_*F+m*X+p*J,r[10]=g*S+_*H+m*se+p*Q,r[14]=g*E+_*Y+m*D+p*ie,r[3]=M*x+b*U+v*N+w*re,r[7]=M*P+b*F+v*X+w*J,r[11]=M*S+b*H+v*se+w*Q,r[15]=M*E+b*Y+v*D+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=c*f-l*h,b=o*f-l*d,v=o*h-c*d,w=a*f-l*u,x=a*h-c*u,P=a*d-o*u;return t*(_*M-m*b+p*v)-i*(g*M-m*w+p*x)+s*(g*b-_*w+p*P)-r*(g*v-_*x+m*P)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-i*a,b=t*c-s*a,v=t*l-r*a,w=i*c-s*o,x=i*l-r*o,P=s*l-r*c,S=u*_-d*g,E=u*m-h*g,U=u*p-f*g,F=d*m-h*_,H=d*p-f*_,Y=h*p-f*m,N=M*Y-b*H+v*F+w*U-x*E+P*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(o*Y-c*H+l*F)*X,e[1]=(s*H-i*Y-r*F)*X,e[2]=(_*P-m*x+p*w)*X,e[3]=(h*x-d*P-f*w)*X,e[4]=(c*U-a*Y-l*E)*X,e[5]=(t*Y-s*U+r*E)*X,e[6]=(m*v-g*P-p*b)*X,e[7]=(u*P-h*v+f*b)*X,e[8]=(a*H-o*U+l*S)*X,e[9]=(i*U-t*H-r*S)*X,e[10]=(g*x-_*v+p*M)*X,e[11]=(d*v-u*x-f*M)*X,e[12]=(o*E-a*F-c*S)*X,e[13]=(t*F-i*E+s*S)*X,e[14]=(_*b-g*w-m*M)*X,e[15]=(u*w-d*b+h*M)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,M=c*l,b=c*u,v=c*d,w=i.x,x=i.y,P=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(f-v)*x,s[5]=(1-(h+p))*x,s[6]=(m+M)*x,s[7]=0,s[8]=(g+b)*P,s[9]=(m-M)*P,s[10]=(1-(h+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),c=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);let l=1/a,u=1/o,d=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=u,Gi.elements[5]*=u,Gi.elements[6]*=u,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,t.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Wi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Wi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Nr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Wi,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Wi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Nr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};rc.prototype.isMatrix4=!0;var Nt=rc,_r=new C,Gi=new Nt,jg=new C(0,0,0),Qg=new C(1,1,1),bs=new C,ja=new C,Si=new C,Wf=new Nt,Xf=new wi,ns=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e_=0,qf=new C,vr=new wi,us=new Nt,Qa=new C,xo=new C,t_=new C,n_=new wi,Yf=new C(1,0,0),$f=new C(0,1,0),Zf=new C(0,0,1),Jf={type:"added"},i_={type:"removed"},yr={type:"childadded",child:null},iu={type:"childremoved",child:null},gn=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new ns,i=new wi,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new wt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return qf.copy(e).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(xo,Qa,this.up):us.lookAt(Qa,xo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(us),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),yr.child=e,this.dispatchEvent(yr),yr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i_),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,t_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,n_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new C(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},el={h:0,s:0,l:0};function su(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=nd(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=su(a,r,e+1/3),this.g=su(a,r,e),this.b=su(a,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=t0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Bt.workingToColorSpace(ei.copy(this),e),Math.round(Et(ei.r*255,0,255))*65536+Math.round(Et(ei.g*255,0,255))*256+Math.round(Et(ei.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Vt){Bt.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(el);let i=Io(xs.h,el.h,t),s=Io(xs.s,el.s,t),r=Io(xs.l,el.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Ve;Ve.NAMES=t0;var Js=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new C,ds=new C,ru=new C,fs=new C,Sr=new C,Mr=new C,Kf=new C,ou=new C,au=new C,lu=new C,cu=new dn,hu=new dn,uu=new dn,Es=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vi.subVectors(s,t),ds.subVectors(i,t),ru.subVectors(e,t);let a=Vi.dot(Vi),o=Vi.dot(ds),c=Vi.dot(ru),l=ds.dot(ds),u=ds.dot(ru),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(a,fs.y),c.addScaledVector(o,fs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,i),uu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(hu,r.y),a.addScaledVector(uu,r.z),a}static isFrontFacing(e,t,i,s){return Vi.subVectors(i,t),ds.subVectors(e,t),Vi.cross(ds).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Vi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),Mr.subVectors(r,i),ou.subVectors(e,i);let c=Sr.dot(ou),l=Mr.dot(ou);if(c<=0&&l<=0)return t.copy(i);au.subVectors(e,s);let u=Sr.dot(au),d=Mr.dot(au);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Sr,a);lu.subVectors(e,r);let f=Sr.dot(lu),g=Mr.dot(lu);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Mr,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Kf.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Kf,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(Sr,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),nl.subVectors(this.max,wo),br.subVectors(e.a,wo),xr.subVectors(e.b,wo),wr.subVectors(e.c,wo),ws.subVectors(xr,br),Ts.subVectors(wr,xr),Ws.subVectors(br,wr);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-Ws.z,Ws.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,Ws.z,0,-Ws.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-Ws.y,Ws.x,0];return!du(t,br,xr,wr,nl)||(t=[1,0,0,0,1,0,0,0,1],!du(t,br,xr,wr,nl))?!1:(il.crossVectors(ws,Ts),t=[il.x,il.y,il.z],du(t,br,xr,wr,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new C,new C,new C,new C,new C,new C,new C,new C],Hi=new C,tl=new Ii,br=new C,xr=new C,wr=new C,ws=new C,Ts=new C,Ws=new C,wo=new C,nl=new C,il=new C,Xs=new C;function du(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xs.fromArray(n,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),l=t.dot(Xs),u=i.dot(Xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var wn=new C,sl=new xe,r_=0,xi=class extends ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jp,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ir(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=oi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),i=oi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),i=oi(i,this.array),s=oi(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),i=oi(i,this.array),s=oi(s,this.array),r=oi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=class extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ko=class extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}},o_=new Ii,To=new C,fu=new C,_s=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):o_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(fu)),this.expandByPoint(To.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},a_=0,Ci=new Nt,pu=new gn,Tr=new C,Mi=new Ii,Ao=new Ii,On=new C,nn=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ig(e)?ko:Oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new wt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,i){return Ci.makeTranslation(e,t,i),this.applyMatrix4(Ci),this}scale(e,t,i){return Ci.makeScale(e,t,i),this.applyMatrix4(Ci),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ao.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(Mi.min,Ao.min),Mi.expandByPoint(On),On.addVectors(Mi.max,Ao.max),Mi.expandByPoint(On)):(Mi.expandByPoint(Ao.min),Mi.expandByPoint(Ao.max))}Mi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)On.fromBufferAttribute(o,l),c&&(Tr.fromBufferAttribute(e,l),On.add(Tr)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let S=0;S<i.count;S++)o[S]=new C,c[S]=new C;let l=new C,u=new C,d=new C,h=new xe,f=new xe,g=new xe,_=new C,m=new C;function p(S,E,U){l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,U),h.fromBufferAttribute(r,S),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,U),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(F),o[S].add(_),o[E].add(_),o[U].add(_),c[S].add(m),c[E].add(m),c[U].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,E=M.length;S<E;++S){let U=M[S],F=U.start,H=U.count;for(let Y=F,N=F+H;Y<N;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let b=new C,v=new C,w=new C,x=new C;function P(S){w.fromBufferAttribute(s,S),x.copy(w);let E=o[S];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(x,E);let F=v.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,F)}for(let S=0,E=M.length;S<E;++S){let U=M[S],F=U.start,H=U.count;for(let Y=F,N=F+H;Y<N;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new xi(h,u,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mu=new C,l_=new C,c_=new wt,bi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mu.subVectors(i,t).cross(l_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||c_.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h_=0,is=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Jr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=ca,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ms=new C,gu=new C,rl=new C,ol=new C,zr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gu.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=ol.dot(this.direction),c=-ol.dot(rl),l=ol.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gu).addScaledVector(rl,h),f}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let i=ms.dot(this.direction),s=ms.dot(ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,b=i.z-a.z,v=Math.abs(c),w=Math.abs(l),x=Math.abs(u),P,S,E,U,F,H,Y,N,X,se,D,re;if(v>=w&&v>=x?(E=c,H=d,X=g,re=p,c>=0?(P=l,S=u,U=h,F=f,Y=_,N=m,se=M,D=b):(P=u,S=l,U=f,F=h,Y=m,N=_,se=b,D=M)):w>=x?(E=l,H=h,X=_,re=M,l>=0?(P=u,S=c,U=f,F=d,Y=m,N=g,se=b,D=p):(P=c,S=u,U=d,F=f,Y=g,N=m,se=p,D=b)):(E=u,H=f,X=m,re=b,u>=0?(P=c,S=l,U=d,F=h,Y=g,N=_,se=p,D=M):(P=l,S=c,U=h,F=d,Y=_,N=g,se=M,D=p)),E===0)return null;let J=P/E,Q=S/E,ie=1/E,Ne=U-J*H,Fe=F-Q*H,ht=Y-J*X,Ze=N-Q*X,ct=se-J*re,ue=D-Q*re,_e=ct*Ze-ue*ht,Te=Ne*ue-Fe*ct,qe=ht*Fe-Ze*Ne;if(s){if(_e<0||Te<0||qe<0)return null}else if((_e<0||Te<0||qe<0)&&(_e>0||Te>0||qe>0))return null;let ke=_e+Te+qe;if(ke===0)return null;let tt=ie*(_e*H+Te*X+qe*re);return(ke>0?tt<0:tt>0)?null:this.at(tt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jf=new Nt,qs=new zr,al=new _s,Qf=new C,ll=new C,cl=new C,hl=new C,_u=new C,ul=new C,ep=new C,dl=new C,G=class extends gn{constructor(e=new nn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(_u.fromBufferAttribute(d,e),a?ul.addScaledVector(_u,u):ul.addScaledVector(_u.sub(t),u))}t.add(ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(al.containsPoint(qs.origin)===!1&&(qs.intersectSphere(al,Qf)===null||qs.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(jf.copy(r).invert(),qs.copy(e.ray).applyMatrix4(jf),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let x=o.getX(v),P=o.getX(v+1),S=o.getX(v+2);s=fl(this,p,e,i,l,u,d,x,P,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=fl(this,a,e,i,l,u,d,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let x=v,P=v+1,S=v+2;s=fl(this,p,e,i,l,u,d,x,P,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,b=m+1,v=m+2;s=fl(this,a,e,i,l,u,d,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function u_(n,e,t,i,s,r,a,o){let c;if(e.side===Cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===fi,o),c===null)return null;dl.copy(o),dl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(dl);return l<t.near||l>t.far?null:{distance:l,point:dl.clone(),object:n}}function fl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ll),n.getVertexPosition(c,cl),n.getVertexPosition(l,hl);let u=u_(n,e,t,i,ll,cl,hl,ep);if(u){let d=new C;Es.getBarycoord(ep,ll,cl,hl,d),s&&(u.uv=Es.getInterpolatedAttribute(s,o,c,l,d,new xe)),r&&(u.uv1=Es.getInterpolatedAttribute(r,o,c,l,d,new xe)),a&&(u.normal=Es.getInterpolatedAttribute(a,o,c,l,d,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new C,materialIndex:0};Es.getNormal(ll,cl,hl,h.normal),u.face=h,u.barycoord=d}return u}var Ks=class extends ti{constructor(e=null,t=1,i=1,s,r,a,o,c,l=zn,u=zn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zo=class extends xi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new Nt,tp=new Nt,pl=[],np=new Ii,d_=new Nt,Eo=new G,Ro=new _s,Go=class extends G{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,d_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),np.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),Ro.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),tp.multiplyMatrices(i,Ar),Eo.matrixWorld=tp,Eo.raycast(e,pl);for(let a=0,o=pl.length;a<o;a++){let c=pl[a];c.instanceId=r,c.object=this,t.push(c)}pl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,fc,Bi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new _s,f_=new xe(.5,.5),ml=new C,Rs=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,p-g,w-M).normalize(),s[1].setComponents(l+a,f+u,p+g,w+M).normalize(),s[2].setComponents(l+o,f+d,p+_,w+b).normalize(),s[3].setComponents(l-o,f-d,p-_,w-b).normalize(),i)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,f-h,p-m,w-v).normalize();else if(s[4].setComponents(l-c,f-h,p-m,w-v).normalize(),t===Wi)s[5].setComponents(l+c,f+h,p+m,w+v).normalize();else if(t===Nr)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=f_.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ml.x=s.normal.x>0?e.max.x:e.min.x,ml.y=s.normal.y>0?e.max.y:e.min.y,ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bl=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ip=new Nt,Eu=new zr,gl=new _s,_l=new C,Vo=class extends gn{constructor(e=new nn,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;ip.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=l.getX(g);_l.fromBufferAttribute(d,m),sp(_l,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)_l.fromBufferAttribute(d,g),sp(_l,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sp(n,e,t,i,s,r,a){let o=Eu.distanceSqToPoint(n);if(o<t){let c=new C;Eu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ho=class extends ti{constructor(e=[],t=Ns,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tn=class extends ti{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ps=class extends ti{constructor(e,t,i=$i,s,r,a,o=zn,c=zn,l,u=es,d=1){if(u!==es&&u!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ol=class extends Ps{constructor(e,t=$i,i=Ns,s,r,a=zn,o=zn,c,l=es){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wo=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function g(_,m,p,M,b,v,w,x,P,S,E){let U=v/P,F=w/S,H=v/2,Y=w/2,N=x/2,X=P+1,se=S+1,D=0,re=0,J=new C;for(let Q=0;Q<se;Q++){let ie=Q*F-Y;for(let Ne=0;Ne<X;Ne++){let Fe=Ne*U-H;J[_]=Fe*M,J[m]=ie*b,J[p]=N,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=x>0?1:-1,u.push(J.x,J.y,J.z),d.push(Ne/P),d.push(1-Q/S),D+=1}}for(let Q=0;Q<S;Q++)for(let ie=0;ie<P;ie++){let Ne=h+ie+X*Q,Fe=h+ie+X*(Q+1),ht=h+(ie+1)+X*(Q+1),Ze=h+(ie+1)+X*Q;c.push(Ne,Fe,Ze),c.push(Fe,ht,Ze),re+=6}o.addGroup(f,re,E),f+=re,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var js=class n extends nn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dt=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=i/2,p=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function M(){let v=new C,w=new C,x=0,P=(t-e)/i;for(let S=0;S<=r;S++){let E=[],U=S/r,F=U*(t-e)+e;for(let H=0;H<=s;H++){let Y=H/s,N=Y*c+o,X=Math.sin(N),se=Math.cos(N);w.x=F*X,w.y=-U*i+m,w.z=F*se,d.push(w.x,w.y,w.z),v.set(X,P,se).normalize(),h.push(v.x,v.y,v.z),f.push(Y,1-U),E.push(g++)}_.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let U=_[E][S],F=_[E+1][S],H=_[E+1][S+1],Y=_[E][S+1];(e>0||E!==0)&&(u.push(U,F,Y),x+=3),(t>0||E!==r-1)&&(u.push(F,H,Y),x+=3)}l.addGroup(p,x,0),p+=x}function b(v){let w=g,x=new xe,P=new C,S=0,E=v===!0?e:t,U=v===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*U,0),h.push(0,U,0),f.push(.5,.5),g++;let F=g;for(let H=0;H<=s;H++){let N=H/s*c+o,X=Math.cos(N),se=Math.sin(N);P.x=E*se,P.y=m*U,P.z=E*X,d.push(P.x,P.y,P.z),h.push(0,U,0),x.x=X*.5+.5,x.y=se*.5*U+.5,f.push(x.x,x.y),g++}for(let H=0;H<s;H++){let Y=w+H,N=F+H;v===!0?u.push(N,N+1,Y):u.push(N+1,N,Y),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class n extends dt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new xe:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,c=new Nt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends Ti{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kl=class extends Gr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function id(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var rp=new C,op=new C,vu=new id,yu=new id,Su=new id,Gn=class extends Ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(op.subVectors(s[0],s[1]).add(s[0]),l=op);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(rp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),vu.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,_,m),yu.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,_,m),Su.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),yu.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Su.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(vu.calc(c),yu.calc(c),Su.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ap(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function p_(n,e){let t=1-n;return t*t*e}function m_(n,e){return 2*(1-n)*n*e}function g_(n,e){return n*n*e}function Lo(n,e,t,i){return p_(n,e)+m_(n,t)+g_(n,i)}function __(n,e){let t=1-n;return t*t*t*e}function v_(n,e){let t=1-n;return 3*t*t*n*e}function y_(n,e){return 3*(1-n)*n*n*e}function S_(n,e){return n*n*n*e}function Do(n,e,t,i,s){return __(n,e)+v_(n,t)+y_(n,i)+S_(n,s)}var qo=class extends Ti{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends Ti{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y),Do(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends Ti{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends Ti{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Ti{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Lo(e,s.x,r.x,a.x),Lo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Ti{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Lo(e,s.x,r.x,a.x),Lo(e,s.y,r.y,a.y),Lo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ap(o,c.x,l.x,u.x,d.x),ap(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Vl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Gn,CubicBezierCurve:qo,CubicBezierCurve3:zl,EllipseCurve:Gr,LineCurve:Yo,LineCurve3:Gl,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Zo,SplineCurve:Jo}),Hl=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Vl[s.type]().fromJSON(s))}return this}},Qs=class extends Hl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Yo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new $o(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new qo(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Jo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Gr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Qs{constructor(e){super(e),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Qs().fromJSON(s))}return this}};function M_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=n0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=A_(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,d=c;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Ko(r,a,t,o,c,l,0),a}function n0(n,e,t,i,s){let r;if(s===B_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=lp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=lp(a/i|0,n[a],n[a+1],r);return r&&Vr(r,r.next)&&(Qo(r),r=r.next),r}function er(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vr(t,t.next)||mn(t.prev,t,t.next)===0)){if(Qo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ko(n,e,t,i,s,r,a){if(!n)return;!a&&r&&I_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?x_(n,i,s,r):b_(n)){e.push(c.i,n.i,l.i),Qo(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=w_(er(n),e),Ko(n,e,t,i,s,r,2)):a===2&&T_(n,e,t,i,s,r):Ko(er(n),e,t,i,s,r,1);break}}}function b_(n){let e=n.prev,t=n,i=n.next;if(mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Po(s,o,r,c,a,l,g.x,g.y)&&mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function x_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(mn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),_=Math.max(o,c,l),m=Math.max(u,d,h),p=Ru(f,g,e,t,i),M=Ru(_,m,e,t,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Po(o,u,c,d,l,h,b.x,b.y)&&mn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Po(o,u,c,d,l,h,v.x,v.y)&&mn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Po(o,u,c,d,l,h,b.x,b.y)&&mn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Po(o,u,c,d,l,h,v.x,v.y)&&mn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function w_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Vr(i,s)&&s0(i,t,t.next,s)&&jo(i,s)&&jo(s,i)&&(e.push(i.i,t.i,s.i),Qo(t),Qo(t.next),t=n=s),t=t.next}while(t!==n);return er(t)}function T_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N_(a,o)){let c=r0(a,o);a=er(a,a.next),c=er(c,c.next),Ko(a,e,t,i,s,r,0),Ko(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function A_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=n0(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(D_(l))}s.sort(E_);for(let r=0;r<s.length;r++)t=R_(s[r],t);return t}function E_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function R_(n,e){let t=P_(n,e);if(!t)return e;let i=r0(t,n);return er(i,i.next),er(t,t.next)}function P_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Vr(n,t))return t;do{if(Vr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&i0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);jo(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&C_(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function C_(n,e){return mn(n.prev,n,e.prev)<0&&mn(e.next,n,n.next)<0}function I_(n,e,t,i){let s=n;do s.z===0&&(s.z=Ru(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L_(s)}function L_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ru(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function D_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function i0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Po(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&i0(n,e,t,i,s,r,a,o)}function N_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!U_(n,e)&&(jo(n,e)&&jo(e,n)&&F_(n,e)&&(mn(n.prev,n,e.prev)||mn(n,e.prev,e))||Vr(n,e)&&mn(n.prev,n,n.next)>0&&mn(e.prev,e,e.next)>0)}function mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vr(n,e){return n.x===e.x&&n.y===e.y}function s0(n,e,t,i){let s=yl(mn(n,e,t)),r=yl(mn(n,e,i)),a=yl(mn(t,i,n)),o=yl(mn(t,i,e));return!!(s!==r&&a!==o||s===0&&vl(n,t,e)||r===0&&vl(n,i,e)||a===0&&vl(t,n,i)||o===0&&vl(t,e,i))}function vl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yl(n){return n>0?1:n<0?-1:0}function U_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&s0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function jo(n,e){return mn(n.prev,n,n.next)<0?mn(n,e,n.next)>=0&&mn(n,n.prev,e)>=0:mn(n,e,n.prev)<0||mn(n,n.next,e)<0}function F_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function r0(n,e){let t=Pu(n.i,n.x,n.y),i=Pu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function lp(n,e,t,i){let s=Pu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Cu=class{static triangulate(e,t,i=2){return M_(e,t,i)}},Qi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];cp(e),hp(i,e);let a=e.length;t.forEach(cp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,hp(i,t[c]);let o=Cu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function cp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var li=class n extends nn{constructor(e=new Li([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:O_,b,v=!1,w,x,P,S;if(p){b=p.getSpacedPoints(u),v=!0,h=!1;let ve=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,ve),x=new C,P=new C,S=new C}h||(m=0,f=0,g=0,_=0);let E=o.extractPoints(l),U=E.shape,F=E.holes;if(!Qi.isClockWise(U)){U=U.reverse();for(let ve=0,Ee=F.length;ve<Ee;ve++){let $=F[ve];Qi.isClockWise($)&&(F[ve]=$.reverse())}}function Y(ve){let $=10000000000000001e-36,ye=ve[0];for(let Pe=1;Pe<=ve.length;Pe++){let De=Pe%ve.length,Ke=ve[De],Be=Ke.x-ye.x,it=Ke.y-ye.y,B=Be*Be+it*it,He=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(ye.x),Math.abs(ye.y)),et=$*He*He;if(B<=et){ve.splice(De,1),Pe--;continue}ye=Ke}}Y(U),F.forEach(Y);let N=F.length,X=U;for(let ve=0;ve<N;ve++){let Ee=F[ve];U=U.concat(Ee)}function se(ve,Ee,$){return Ee||gt("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(Ee,$)}let D=U.length;function re(ve,Ee,$){let ye,Pe,De,Ke=ve.x-Ee.x,Be=ve.y-Ee.y,it=$.x-ve.x,B=$.y-ve.y,He=Ke*Ke+Be*Be,et=Ke*B-Be*it;if(Math.abs(et)>Number.EPSILON){let R=Math.sqrt(He),y=Math.sqrt(it*it+B*B),Z=Ee.x-Be/R,q=Ee.y+Ke/R,ce=$.x-B/y,Ae=$.y+it/y,Re=((ce-Z)*B-(Ae-q)*it)/(Ke*B-Be*it);ye=Z+Ke*Re-ve.x,Pe=q+Be*Re-ve.y;let j=ye*ye+Pe*Pe;if(j<=2)return new xe(ye,Pe);De=Math.sqrt(j/2)}else{let R=!1;Ke>Number.EPSILON?it>Number.EPSILON&&(R=!0):Ke<-Number.EPSILON?it<-Number.EPSILON&&(R=!0):Math.sign(Be)===Math.sign(B)&&(R=!0),R?(ye=-Be,Pe=Ke,De=Math.sqrt(He)):(ye=Ke,Pe=Be,De=Math.sqrt(He/2))}return new xe(ye/De,Pe/De)}let J=[];for(let ve=0,Ee=X.length,$=Ee-1,ye=ve+1;ve<Ee;ve++,$++,ye++)$===Ee&&($=0),ye===Ee&&(ye=0),J[ve]=re(X[ve],X[$],X[ye]);let Q=[],ie,Ne=J.concat();for(let ve=0,Ee=N;ve<Ee;ve++){let $=F[ve];ie=[];for(let ye=0,Pe=$.length,De=Pe-1,Ke=ye+1;ye<Pe;ye++,De++,Ke++)De===Pe&&(De=0),Ke===Pe&&(Ke=0),ie[ye]=re($[ye],$[De],$[Ke]);Q.push(ie),Ne=Ne.concat(ie)}let Fe;if(m===0)Fe=Qi.triangulateShape(X,F);else{let ve=[],Ee=[];for(let $=0;$<m;$++){let ye=$/m,Pe=f*Math.cos(ye*Math.PI/2),De=g*Math.sin(ye*Math.PI/2)+_;for(let Ke=0,Be=X.length;Ke<Be;Ke++){let it=se(X[Ke],J[Ke],De);Te(it.x,it.y,-Pe),ye===0&&ve.push(it)}for(let Ke=0,Be=N;Ke<Be;Ke++){let it=F[Ke];ie=Q[Ke];let B=[];for(let He=0,et=it.length;He<et;He++){let R=se(it[He],ie[He],De);Te(R.x,R.y,-Pe),ye===0&&B.push(R)}ye===0&&Ee.push(B)}}Fe=Qi.triangulateShape(ve,Ee)}let ht=Fe.length,Ze=g+_;for(let ve=0;ve<D;ve++){let Ee=h?se(U[ve],Ne[ve],Ze):U[ve];v?(P.copy(w.normals[0]).multiplyScalar(Ee.x),x.copy(w.binormals[0]).multiplyScalar(Ee.y),S.copy(b[0]).add(P).add(x),Te(S.x,S.y,S.z)):Te(Ee.x,Ee.y,0)}for(let ve=1;ve<=u;ve++)for(let Ee=0;Ee<D;Ee++){let $=h?se(U[Ee],Ne[Ee],Ze):U[Ee];v?(P.copy(w.normals[ve]).multiplyScalar($.x),x.copy(w.binormals[ve]).multiplyScalar($.y),S.copy(b[ve]).add(P).add(x),Te(S.x,S.y,S.z)):Te($.x,$.y,d/u*ve)}for(let ve=m-1;ve>=0;ve--){let Ee=ve/m,$=f*Math.cos(Ee*Math.PI/2),ye=g*Math.sin(Ee*Math.PI/2)+_;for(let Pe=0,De=X.length;Pe<De;Pe++){let Ke=se(X[Pe],J[Pe],ye);Te(Ke.x,Ke.y,d+$)}for(let Pe=0,De=F.length;Pe<De;Pe++){let Ke=F[Pe];ie=Q[Pe];for(let Be=0,it=Ke.length;Be<it;Be++){let B=se(Ke[Be],ie[Be],ye);v?Te(B.x,B.y+b[u-1].y,b[u-1].x+$):Te(B.x,B.y,d+$)}}}ct(),ue();function ct(){let ve=s.length/3;if(h){let Ee=0,$=D*Ee;for(let ye=0;ye<ht;ye++){let Pe=Fe[ye];qe(Pe[2]+$,Pe[1]+$,Pe[0]+$)}Ee=u+m*2,$=D*Ee;for(let ye=0;ye<ht;ye++){let Pe=Fe[ye];qe(Pe[0]+$,Pe[1]+$,Pe[2]+$)}}else{for(let Ee=0;Ee<ht;Ee++){let $=Fe[Ee];qe($[2],$[1],$[0])}for(let Ee=0;Ee<ht;Ee++){let $=Fe[Ee];qe($[0]+D*u,$[1]+D*u,$[2]+D*u)}}i.addGroup(ve,s.length/3-ve,0)}function ue(){let ve=s.length/3,Ee=0;_e(X,Ee),Ee+=X.length;for(let $=0,ye=F.length;$<ye;$++){let Pe=F[$];_e(Pe,Ee),Ee+=Pe.length}i.addGroup(ve,s.length/3-ve,1)}function _e(ve,Ee){let $=ve.length;for(;--$>=0;){let ye=$,Pe=$-1;Pe<0&&(Pe=ve.length-1);for(let De=0,Ke=u+m*2;De<Ke;De++){let Be=D*De,it=D*(De+1),B=Ee+ye+Be,He=Ee+Pe+Be,et=Ee+Pe+it,R=Ee+ye+it;ke(B,He,et,R)}}}function Te(ve,Ee,$){c.push(ve),c.push(Ee),c.push($)}function qe(ve,Ee,$){tt(ve),tt(Ee),tt($);let ye=s.length/3,Pe=M.generateTopUV(i,s,ye-3,ye-2,ye-1);Je(Pe[0]),Je(Pe[1]),Je(Pe[2])}function ke(ve,Ee,$,ye){tt(ve),tt(Ee),tt(ye),tt(Ee),tt($),tt(ye);let Pe=s.length/3,De=M.generateSideWallUV(i,s,Pe-6,Pe-3,Pe-2,Pe-1);Je(De[0]),Je(De[1]),Je(De[3]),Je(De[1]),Je(De[2]),Je(De[3])}function tt(ve){s.push(c[ve*3+0]),s.push(c[ve*3+1]),s.push(c[ve*3+2])}function Je(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return k_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vl[s.type]().fromJSON(s)),new n(i,e.options)}},O_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,c),new xe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new xe(a,1-c),new xe(l,1-d),new xe(h,1-g),new xe(_,1-p)]:[new xe(o,1-c),new xe(u,1-d),new xe(f,1-g),new xe(m,1-p)]}};function k_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vs=class n extends nn{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,d=new C,h=new xe,f=new C,g=new C,_=new C,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let b=i+M*u*s,v=Math.sin(b),w=Math.cos(b);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*v,d.y=e[x].y,d.z=e[x].x*w,a.push(d.x,d.y,d.z),h.x=M/t,h.y=x/(e.length-1),o.push(h.x,h.y);let P=c[3*x+0]*v,S=c[3*x+1],E=c[3*x+0]*w;l.push(P,S,E)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let v=b+M*e.length,w=v,x=v+e.length,P=v+e.length+1,S=v+1;r.push(w,x,S),r.push(P,S,x)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let b=0;b<l;b++){let v=b*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let b=M+l*p,v=M+l*(p+1),w=M+1+l*(p+1),x=M+1+l*p;f.push(b,v,x),f.push(v,w,x)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ea=class n extends nn{constructor(e=new Li([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function l(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Qi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];Qi.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=Qi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){let M=_[m],b=M[0]+d,v=M[1]+d,w=M[2]+d;i.push(b,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function z_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ai=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new C,h=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],b=p/i,v=a+b*o,w=e*Math.cos(v),x=Math.sqrt(e*e-w*w),P=0;p===0&&a===0?P=.5/t:p===i&&c===Math.PI&&(P=-.5/t);for(let S=0;S<=t;S++){let E=S/t,U=s+E*r;d.x=-x*Math.cos(U),d.y=w,d.z=x*Math.sin(U),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(E+P,1-b),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let b=u[p][M+1],v=u[p][M],w=u[p+1][M],x=u[p+1][M+1];(p!==0||a>0)&&f.push(b,v,x),(p!==i-1||c<Math.PI)&&f.push(v,w,x)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new C,f=new C,g=new C;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,v=(s+1)*_+m;c.push(p,M,v),c.push(M,b,v)}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qi=class n extends nn{constructor(e=new Zo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new xe,u=new C,d=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),p()}function m(b){u=e.getPointAt(b/t,u);let v=a.normals[b],w=a.binormals[b];for(let x=0;x<=s;x++){let P=x/s*Math.PI*2,S=Math.sin(P),E=-Math.cos(P);c.x=E*v.x+S*w.x,c.y=E*v.y+S*w.y,c.z=E*v.z+S*w.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let w=(s+1)*(b-1)+(v-1),x=(s+1)*b+(v-1),P=(s+1)*b+v,S=(s+1)*(b-1)+v;g.push(w,x,S),g.push(x,P,S)}}function M(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)l.x=b/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(up(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(up(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ni(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let s in i)e[s]=i[s]}return e}function up(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function G_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var o0={clone:rr,merge:ni},V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=H_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=G_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wl=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},je=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends je{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ta=class extends is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xl=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,o=2*t-i;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,c=2*i-t;break;case Au:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+M*a[l+w]+b*a[c+w]+v*a[d+w];return r}},$l=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Zl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jl=class extends Cs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*h+g*2,M=d[p],b=d[p+1],v=e*h+g*2,w=u[v],x=u[v+1],P=X_(i,t,M,w,s);r[g]=a0(P,_,b,x,m)}return r}};function a0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function W_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function X_(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=a0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=W_(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Mu(e.settings)&&(i.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case Dl:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return pt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Mu(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){gt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){gt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Lg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){gt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=Dl;var Is=class extends Ei{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=No;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};Kl.prototype.ValueTypeName="color";var jl=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};jl.prototype.ValueTypeName="number";var Ql=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)wi.slerpFlat(r,0,a,l-o,a,l,c);return r}},na=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Ei{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=No;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};ec.prototype.ValueTypeName="vector";var wl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(fp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!fp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function fp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var tc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},l0=new tc,Wr=class{constructor(e){this.manager=e!==void 0?e:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,nc=class extends Wr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Rr.get(a);d===void 0&&(d=[],Rr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ur("img");function c(){u(),t&&t(this);let d=Rr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),wl.remove(`image:${e}`);let h=Rr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wl.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ia=class extends Wr{constructor(e){super(e)}load(e,t,i,s){let r=new ti,a=new nc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},tr=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sa=class extends tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new Nt,pp=new C,mp=new C,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sl=new C,Ml=new wi,ji=new C,ra=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,Ml,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Sl,Ml,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new C,gp=new xe,_p=new xe,kn=class extends ra{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,gp,_p),t.subVectors(_p,gp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Iu=class extends Xr{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ds=class extends tr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lu=class extends Xr{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Di=class extends tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qr=class extends ra{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends Xr{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pr=-90,Cr=1,ic=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Pr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new kn(Pr,Cr,e,t);r.layers=this.layers,this.add(r);let a=new kn(Pr,Cr,e,t);a.layers=this.layers,this.add(a);let o=new kn(Pr,Cr,e,t);o.layers=this.layers,this.add(o);let c=new kn(Pr,Cr,e,t);c.layers=this.layers,this.add(c);let l=new kn(Pr,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sc=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rd="\\[\\]\\.:\\/",q_=new RegExp("["+rd+"]","g"),od="[^"+rd+"]",Y_="[^"+rd.replace("\\.","")+"]",$_=/((?:WC+[\/:])*)/.source.replace("WC",od),Z_=/(WCOD+)?/.source.replace("WCOD",Y_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),j_=new RegExp("^"+$_+Z_+J_+K_+"$"),Q_=["material","materials","bones","map"],Nu=class{constructor(e,t,i){let s=i||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},cn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(e){let t=j_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Nu;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d2=new Float32Array(1);var vp=new Nt,oa=class{constructor(e,t,i=0,s=1/0){this.ray=new zr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(e,t=!0,i=[]){return Uu(e,this,i,t),i.sort(yp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Uu(e[s],this,i,t);return i.sort(yp),i}};function yp(n,e){return n.distance-e.distance}function Uu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Uu(r[a],e,t,!0)}}var $r=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dd=class dd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};dd.prototype.isMatrix2=!0;var Fu=dd;function ad(n,e,t,i){let s=e1(i);switch(t){case ju:return n*e;case fc:return n*e/s.components*s.byteLength;case pc:return n*e/s.components*s.byteLength;case Fs:return n*e*2/s.components*s.byteLength;case mc:return n*e*2/s.components*s.byteLength;case Qu:return n*e*3/s.components*s.byteLength;case mi:return n*e*4/s.components*s.byteLength;case gc:return n*e*4/s.components*s.byteLength;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vc:case Sc:return Math.max(n,16)*Math.max(e,8)/4;case _c:case yc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case bc:case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:case _a:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e1(n){switch(n){case pi:case $u:return{byteLength:1,components:1};case Qr:case Zu:case Zi:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case $i:case hc:case Bi:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function C0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n1(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,h1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,E1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D1="gl_FragColor = linearToOutputTexel( gl_FragColor );",N1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ev=`PhysicalMaterial material;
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
#endif`,tv=`uniform sampler2D dfgLUT;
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Av=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vv=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,dy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,My=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,wy=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,Ry=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Iy=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:i1,alphahash_pars_fragment:s1,alphamap_fragment:r1,alphamap_pars_fragment:o1,alphatest_fragment:a1,alphatest_pars_fragment:l1,aomap_fragment:c1,aomap_pars_fragment:h1,batching_pars_vertex:u1,batching_vertex:d1,begin_vertex:f1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:_1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:M1,color_fragment:b1,color_pars_fragment:x1,color_pars_vertex:w1,color_vertex:T1,common:A1,cube_uv_reflection_fragment:E1,defaultnormal_vertex:R1,displacementmap_pars_vertex:P1,displacementmap_vertex:C1,emissivemap_fragment:I1,emissivemap_pars_fragment:L1,colorspace_fragment:D1,colorspace_pars_fragment:N1,envmap_fragment:U1,envmap_common_pars_fragment:F1,envmap_pars_fragment:B1,envmap_pars_vertex:O1,envmap_physical_pars_fragment:Z1,envmap_vertex:k1,fog_vertex:z1,fog_pars_vertex:G1,fog_fragment:V1,fog_pars_fragment:H1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:X1,lights_lambert_fragment:q1,lights_lambert_pars_fragment:Y1,lights_pars_begin:$1,lights_toon_fragment:J1,lights_toon_pars_fragment:K1,lights_phong_fragment:j1,lights_phong_pars_fragment:Q1,lights_physical_fragment:ev,lights_physical_pars_fragment:tv,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,lightprobes_pars_fragment:rv,logdepthbuf_fragment:ov,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:hv,map_pars_fragment:uv,map_particle_fragment:dv,map_particle_pars_fragment:fv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:_v,morphnormal_vertex:vv,morphtarget_pars_vertex:yv,morphtarget_vertex:Sv,normal_fragment_begin:Mv,normal_fragment_maps:bv,normal_pars_fragment:xv,normal_pars_vertex:wv,normal_vertex:Tv,normalmap_pars_fragment:Av,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Cv,opaque_fragment:Iv,packing:Lv,premultiplied_alpha_fragment:Dv,project_vertex:Nv,dithering_fragment:Uv,dithering_pars_fragment:Fv,roughnessmap_fragment:Bv,roughnessmap_pars_fragment:Ov,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:zv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Vv,skinbase_vertex:Hv,skinning_pars_vertex:Wv,skinning_vertex:Xv,skinnormal_vertex:qv,specularmap_fragment:Yv,specularmap_pars_fragment:$v,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:Kv,transmission_pars_fragment:jv,uv_pars_fragment:Qv,uv_pars_vertex:ey,uv_vertex:ty,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:oy,cube_vert:ay,cube_frag:ly,depth_vert:cy,depth_frag:hy,distance_vert:uy,distance_frag:dy,equirect_vert:fy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:_y,meshbasic_frag:vy,meshlambert_vert:yy,meshlambert_frag:Sy,meshmatcap_vert:My,meshmatcap_frag:by,meshnormal_vert:xy,meshnormal_frag:wy,meshphong_vert:Ty,meshphong_frag:Ay,meshphysical_vert:Ey,meshphysical_frag:Ry,meshtoon_vert:Py,meshtoon_frag:Cy,points_vert:Iy,points_frag:Ly,shadow_vert:Dy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Fy},$e={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},rs={basic:{uniforms:ni([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:ni([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:ni([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:ni([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:ni([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:ni([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:ni([$e.points,$e.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:ni([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:ni([$e.common,$e.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:ni([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:ni([$e.sprite,$e.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:ni([$e.common,$e.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:ni([$e.lights,$e.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};rs.physical={uniforms:ni([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Zc={r:0,b:0,g:0},By=new Nt,I0=new wt;I0.set(-1,0,0,0,1,0,0,0,1);function Oy(n,e,t,i,s,r){let a=new Ve(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=M.backgroundBlurriness>0;b=e.get(b,v)}return b}function g(M){let b=!1,v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,b){let v=f(b);v&&(v.isCubeTexture||v.mapping===ua)?(l===void 0&&(l=new G(new _n(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:rr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,x,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(I0),l.material.toneMapped=Bt.getTransfer(v.colorSpace)!==$t,(u!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new G(new kt(2,2),new Vn({name:"BackgroundMaterial",uniforms:rr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(v.colorSpace)!==$t,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,b){M.getRGB(Zc,sd(n)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function ky(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,H,Y,N,X){let se=!1,D=d(F,N,Y,H);r!==D&&(r=D,l(r.object)),se=f(F,N,Y,X),se&&g(F,N,Y,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,v(F,H,Y,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,H,Y,N){let X=N.wireframe===!0,se=i[H.id];se===void 0&&(se={},i[H.id]=se);let D=F.isInstancedMesh===!0?F.id:0,re=se[D];re===void 0&&(re={},se[D]=re);let J=re[Y.id];J===void 0&&(J={},re[Y.id]=J);let Q=J[X];return Q===void 0&&(Q=h(c()),J[X]=Q),Q}function h(F){let H=[],Y=[],N=[];for(let X=0;X<t;X++)H[X]=0,Y[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:N,object:F,attributes:{},index:null}}function f(F,H,Y,N){let X=r.attributes,se=H.attributes,D=0,re=Y.getAttributes();for(let J in re)if(re[J].location>=0){let ie=X[J],Ne=se[J];if(Ne===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Ne=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Ne=F.instanceColor)),ie===void 0||ie.attribute!==Ne||Ne&&ie.data!==Ne.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(F,H,Y,N){let X={},se=H.attributes,D=0,re=Y.getAttributes();for(let J in re)if(re[J].location>=0){let ie=se[J];ie===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor));let Ne={};Ne.attribute=ie,ie&&ie.data&&(Ne.data=ie.data),X[J]=Ne,D++}r.attributes=X,r.attributesNum=D,r.index=N}function _(){let F=r.newAttributes;for(let H=0,Y=F.length;H<Y;H++)F[H]=0}function m(F){p(F,0)}function p(F,H){let Y=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;Y[F]=1,N[F]===0&&(n.enableVertexAttribArray(F),N[F]=1),X[F]!==H&&(n.vertexAttribDivisor(F,H),X[F]=H)}function M(){let F=r.newAttributes,H=r.enabledAttributes;for(let Y=0,N=H.length;Y<N;Y++)H[Y]!==F[Y]&&(n.disableVertexAttribArray(Y),H[Y]=0)}function b(F,H,Y,N,X,se,D){D===!0?n.vertexAttribIPointer(F,H,Y,X,se):n.vertexAttribPointer(F,H,Y,N,X,se)}function v(F,H,Y,N){_();let X=N.attributes,se=Y.getAttributes(),D=H.defaultAttributeValues;for(let re in se){let J=se[re];if(J.location>=0){let Q=X[re];if(Q===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let ie=Q.normalized,Ne=Q.itemSize,Fe=e.get(Q);if(Fe===void 0)continue;let ht=Fe.buffer,Ze=Fe.type,ct=Fe.bytesPerElement,ue=Ze===n.INT||Ze===n.UNSIGNED_INT||Q.gpuType===hc;if(Q.isInterleavedBufferAttribute){let _e=Q.data,Te=_e.stride,qe=Q.offset;if(_e.isInstancedInterleavedBuffer){for(let ke=0;ke<J.locationSize;ke++)p(J.location+ke,_e.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<J.locationSize;ke++)m(J.location+ke);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let ke=0;ke<J.locationSize;ke++)b(J.location+ke,Ne/J.locationSize,Ze,ie,Te*ct,(qe+Ne/J.locationSize*ke)*ct,ue)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<J.locationSize;_e++)p(J.location+_e,Q.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<J.locationSize;_e++)m(J.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let _e=0;_e<J.locationSize;_e++)b(J.location+_e,Ne/J.locationSize,Ze,ie,Ne*ct,Ne/J.locationSize*_e*ct,ue)}}else if(D!==void 0){let ie=D[re];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(J.location,ie);break;case 3:n.vertexAttrib3fv(J.location,ie);break;case 4:n.vertexAttrib4fv(J.location,ie);break;default:n.vertexAttrib1fv(J.location,ie)}}}}M()}function w(){E();for(let F in i){let H=i[F];for(let Y in H){let N=H[Y];for(let X in N){let se=N[X];for(let D in se)u(se[D].object),delete se[D];delete N[X]}}delete i[F]}}function x(F){if(i[F.id]===void 0)return;let H=i[F.id];for(let Y in H){let N=H[Y];for(let X in N){let se=N[X];for(let D in se)u(se[D].object),delete se[D];delete N[X]}}delete i[F.id]}function P(F){for(let H in i){let Y=i[H];for(let N in Y){let X=Y[N];if(X[F.id]===void 0)continue;let se=X[F.id];for(let D in se)u(se[D].object),delete se[D];delete X[F.id]}}}function S(F){for(let H in i){let Y=i[H],N=F.isInstancedMesh===!0?F.id:0,X=Y[N];if(X!==void 0){for(let se in X){let D=X[se];for(let re in D)u(D[re].object),delete D[re];delete X[se]}delete Y[N],Object.keys(Y).length===0&&delete i[H]}}}function E(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:U,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:S,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function zy(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==mi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let S=P===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==pi&&P!==Bi&&!S&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(pt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:x}}function Vy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bi,o=new wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:i,b=M*4,v=p.clippingState||null;c.value=v,v=u(g,h,b,f);for(let w=0;w!==b;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var no=4,Hy=6,Wy=20,Xy=256,Sa=new qr,c0=new Ve,fd=null,pd=0,md=0,gd=!1,qy=new C,or=new C,so=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=qy}=r;fd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fd,pd,md),this._renderer.xr.enabled=gd,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Zi,format:mi,colorSpace:Uo,depthBuffer:!1},s=h0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Yy(r)),this._blurMaterial=Zy(r,e,t),this._ggxMaterial=$y(r,e,t)}return s}_compileMaterial(e){let t=new G(new nn,e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,i,s,r){let c=new kn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(c0),d.toneMapping=Yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new G(new _n,new Pn({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(c0),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;to(s,v*w,b>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(_,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ns||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;to(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Sa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=l*1.25,f=d*h,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-no?i-g+no:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,to(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Sa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,to(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Sa)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let u=this._sizeLods[s],d=3*u*(s>this._lodMax-no?s-this._lodMax+no:0),h=4*(this._cubeSize-u);to(t,d,h,3*u,2*u),a.setRenderTarget(t),a.render(c,Sa)}};function Yy(n){let e=[],t=[],i=n,s=n-no+1+Hy;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,h=6,f=3,g=new Float32Array(f*h*d),_=new Float32Array(f*h*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,b=p>2?0:-1,v=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];g.set(v,f*h*p);for(let w=0;w<h;w++){let x=u[w*2]*2-1,P=u[w*2+1]*2-1;p===0?or.set(1,P,x):p===1?or.set(-x,1,-P):p===2?or.set(-x,P,1):p===3?or.set(-1,P,-x):p===4?or.set(-x,-1,P):or.set(x,P,-1),or.toArray(_,(p*h+w)*f)}}let m=new nn;m.setAttribute("position",new xi(g,f)),m.setAttribute("outputDirection",new xi(_,f)),t.push(new G(m,null)),i>no&&i--}return{lodMeshes:t,sizeLods:e}}function h0(n,e,t){let i=new di(n,e,t);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $y(n,e,t){return new Vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Zy(n,e,t){return new Vn({name:"SphericalGaussianBlur",defines:{SAMPLES:Wy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function u0(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function d0(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Qc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Kc=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ni});r.uniforms.tEquirect.value=t;let a=new G(s,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Sn),new ic(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Jy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ac||f===lc)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Kc(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===ac||f===lc,_=f===Ns||f===ir;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new so(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new so(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===ac?h.mapping=Ns:f===lc&&(h.mapping=ir),h}function c(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Ky(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&$s("WebGLRenderer: "+i+" extension not supported."),s}}}function jy(n,e,t,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let b=0,v=M.length;b<v;b+=3){let w=M[b+0],x=M[b+1],P=M[b+2];h.push(w,x,x,P,P,w)}}else{let M=g.array;_=g.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let w=b+0,x=b+1,P=b+2;h.push(w,x,x,P,P,w)}}let m=new(g.count>=65535?ko:Oo)(h,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Qy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function eS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tS(n,e,t){let i=new WeakMap,s=new dn;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let E=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let x=new Float32Array(v*w*4*d),P=new Bo(x,v,w,d);P.type=Bi,P.needsUpdate=!0;let S=b*4;for(let U=0;U<d;U++){let F=m[U],H=p[U],Y=M[U],N=v*w*4*U;for(let X=0;X<F.count;X++){let se=X*S;f===!0&&(s.fromBufferAttribute(F,X),x[N+se+0]=s.x,x[N+se+1]=s.y,x[N+se+2]=s.z,x[N+se+3]=0),g===!0&&(s.fromBufferAttribute(H,X),x[N+se+4]=s.x,x[N+se+5]=s.y,x[N+se+6]=s.z,x[N+se+7]=0),_===!0&&(s.fromBufferAttribute(Y,X),x[N+se+8]=s.x,x[N+se+9]=s.y,x[N+se+10]=s.z,x[N+se+11]=Y.itemSize===4?s.w:1)}}h={count:d,texture:P,size:new xe(v,w)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function nS(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var iS={[Gu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function sS(n,e,t,i,s,r){let a=new di(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new nn;l.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ft([0,2,0,0,2,0],2));let u=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(l,u),h=new qr(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,M=[],b=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),c!==null&&c.setSize(v,w);for(let x=0;x<M.length;x++){let P=M[x];P.setSize&&P.setSize(v,w)}},this.setEffects=function(v){M=v,b=M.length>0&&M[0].isRenderPass===!0;let w=a.width,x=a.height;M.length>0&&o===null&&(o=new di(w,x,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),c=new di(w,x,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<M.length;P++){let S=M[P];S.setSize&&S.setSize(w,x)}},this.begin=function(v,w){if(_||v.toneMapping===Yi&&M.length===0)return!1;if(p=w,w!==null){let x=w.width,P=w.height;(a.width!==x||a.height!==P)&&this.setSize(x,P)}return b===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Yi,!0},this.hasRenderPass=function(){return b},this.end=function(v,w){v.toneMapping=m,_=!0;let x=a,P=o;for(let S=0;S<M.length;S++){let E=M[S];E.enabled!==!1&&(E.render(v,P,x,w),E.needsSwap!==!1&&(x=P,P=P===o?c:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,u.defines={},Bt.getTransfer(f)===$t&&(u.defines.SRGB_TRANSFER="");let S=iS[g];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(p),v.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var L0=new ti,yd=new Ps(1,1),D0=new Bo,N0=new Fl,U0=new Ho,f0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),_0=new Float32Array(4);function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=f0[s];if(r===void 0&&(r=new Float32Array(s),f0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eh(n,e){let t=p0[e];t===void 0&&(t=new Int32Array(e),p0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function aS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function lS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function cS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;_0.set(i),n.uniformMatrix2fv(this.addr,!1,_0),Ln(t,i)}}function hS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;g0.set(i),n.uniformMatrix3fv(this.addr,!1,g0),Ln(t,i)}}function uS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;m0.set(i),n.uniformMatrix4fv(this.addr,!1,m0),Ln(t,i)}}function dS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function pS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function mS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function gS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function SS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yd.compareFunction=t.isReversedDepthBuffer()?$c:Yc,r=yd):r=L0,t.setTexture2D(e||r,s)}function MS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||N0,s)}function bS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||U0,s)}function xS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||D0,s)}function wS(n){switch(n){case 5126:return rS;case 35664:return oS;case 35665:return aS;case 35666:return lS;case 35674:return cS;case 35675:return hS;case 35676:return uS;case 5124:case 35670:return dS;case 35667:case 35671:return fS;case 35668:case 35672:return pS;case 35669:case 35673:return mS;case 5125:return gS;case 36294:return _S;case 36295:return vS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return SS;case 35679:case 36299:case 36307:return MS;case 35680:case 36300:case 36308:case 36293:return bS;case 36289:case 36303:case 36311:case 36292:return xS}}function TS(n,e){n.uniform1fv(this.addr,e)}function AS(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function ES(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function RS(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function PS(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function CS(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IS(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function LS(n,e){n.uniform1iv(this.addr,e)}function DS(n,e){n.uniform2iv(this.addr,e)}function NS(n,e){n.uniform3iv(this.addr,e)}function US(n,e){n.uniform4iv(this.addr,e)}function FS(n,e){n.uniform1uiv(this.addr,e)}function BS(n,e){n.uniform2uiv(this.addr,e)}function OS(n,e){n.uniform3uiv(this.addr,e)}function kS(n,e){n.uniform4uiv(this.addr,e)}function zS(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=yd:a=L0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function GS(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||N0,r[a])}function VS(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||U0,r[a])}function HS(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||D0,r[a])}function WS(n){switch(n){case 5126:return TS;case 35664:return AS;case 35665:return ES;case 35666:return RS;case 35674:return PS;case 35675:return CS;case 35676:return IS;case 5124:case 35670:return LS;case 35667:case 35671:return DS;case 35668:case 35672:return NS;case 35669:case 35673:return US;case 5125:return FS;case 36294:return BS;case 36295:return OS;case 36296:return kS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return VS;case 36289:case 36303:case 36311:case 36292:return HS}}var Sd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wS(t.type)}},Md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WS(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_d=/(\w+)(\])?(\[|\.)?/g;function v0(n,e){n.seq.push(e),n.map[e.id]=e}function XS(n,e,t){let i=n.name,s=i.length;for(_d.lastIndex=0;;){let r=_d.exec(i),a=_d.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){v0(t,l===void 0?new Sd(o,n,e):new Md(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new bd(o),v0(t,d)),t=d}}}var io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);XS(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function y0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var qS=37297,YS=0;function $S(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var S0=new wt;function ZS(n){Bt._getMatrix(S0,Bt.workingColorSpace,n);let e=`mat3( ${S0.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function M0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$S(n.getShaderSource(e),o)}else return r}function JS(n,e){let t=ZS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var KS={[Gu]:"Linear",[Vu]:"Reinhard",[Hu]:"Cineon",[ha]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[Wu]:"Custom"};function jS(n,e){let t=KS[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new C;function QS(){Bt.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function tM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ba(n){return n!==""}function b0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function x0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(n){return n.replace(iM,rM)}var sM=new Map;function rM(n,e){let t=Mt[e];if(t===void 0){let i=sM.get(e);if(i!==void 0)t=Mt[i],pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return xd(t)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(n){return n.replace(oM,aM)}function aM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var lM={[nr]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function cM(n){return lM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hM={[Ns]:"ENVMAP_TYPE_CUBE",[ir]:"ENVMAP_TYPE_CUBE",[ua]:"ENVMAP_TYPE_CUBE_UV"};function uM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":hM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var dM={[ir]:"ENVMAP_MODE_REFRACTION"};function fM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[kp]:"ENVMAP_BLENDING_ADD"};function mM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pM[n.combine]||"ENVMAP_BLENDING_NONE"}function gM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _M(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cM(t),l=uM(t),u=fM(t),d=mM(t),h=gM(t),f=eM(t),g=tM(r),_=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(m=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?jS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,JS("linearToOutputTexel",t.outputColorSpace),QS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),a=xd(a),a=b0(a,t),a=x0(a,t),o=xd(o),o=b0(o,t),o=x0(o,t),a=w0(a),o=w0(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,v=M+p+o,w=y0(s,s.VERTEX_SHADER,b),x=y0(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,x),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(F){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(x)||"",X=H.trim(),se=Y.trim(),D=N.trim(),re=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,x);else{let Q=M0(s,w,"vertex"),ie=M0(s,x,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+X+`
`+Q+`
`+ie)}else X!==""?pt("WebGLProgram: Program Info Log:",X):(se===""||D==="")&&(J=!1);J&&(F.diagnostics={runnable:re,programLog:X,vertexShader:{log:se,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(w),s.deleteShader(x),S=new io(s,_),E=nM(s,_)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,qS)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=x,this}var vM=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Td(e),t.set(e,i)),i}},Td=class{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}};function yM(n){return n===Fs||n===_a||n===va}function SM(n,e,t,i,s,r){let a=new Or,o=new wd,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,E,U,F,H,Y){let N=F.fog,X=H.geometry,se=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,D=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,re=e.get(S.envMap||se,D),J=re&&re.mapping===ua?re.image.height:null,Q=f[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&pt("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ne=ie!==void 0?ie.length:0,Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let ht,Ze,ct,ue;if(Q){let we=rs[Q];ht=we.vertexShader,Ze=we.fragmentShader}else{ht=S.vertexShader,Ze=S.fragmentShader;let we=o.getVertexShaderStage(S),Ue=o.getFragmentShaderStage(S);o.update(S,we,Ue),ct=we.id,ue=Ue.id}let _e=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),qe=H.isInstancedMesh===!0,ke=H.isBatchedMesh===!0,tt=!!S.map,Je=!!S.matcap,ve=!!re,Ee=!!S.aoMap,$=!!S.lightMap,ye=!!S.bumpMap&&S.wireframe===!1,Pe=!!S.normalMap,De=!!S.displacementMap,Ke=!!S.emissiveMap,Be=!!S.metalnessMap,it=!!S.roughnessMap,B=S.anisotropy>0,He=S.clearcoat>0,et=S.dispersion>0,R=S.retroreflectivity>0,y=S.iridescence>0,Z=S.sheen>0,q=S.transmission>0,ce=B&&!!S.anisotropyMap,Ae=He&&!!S.clearcoatMap,Re=He&&!!S.clearcoatNormalMap,j=He&&!!S.clearcoatRoughnessMap,pe=y&&!!S.iridescenceMap,k=y&&!!S.iridescenceThicknessMap,he=Z&&!!S.sheenColorMap,fe=Z&&!!S.sheenRoughnessMap,Me=!!S.specularMap,de=!!S.specularColorMap,ge=!!S.specularIntensityMap,Le=q&&!!S.transmissionMap,I=q&&!!S.thicknessMap,Se=!!S.gradientMap,le=!!S.alphaMap,Ce=S.alphaTest>0,Ie=!!S.alphaHash,L=!!S.extensions,ne=Yi;S.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ne=n.toneMapping);let ae={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Ze,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ke,batchingColor:ke&&H._colorsTexture!==null,instancing:qe,instancingColor:qe&&H.instanceColor!==null,instancingMorph:qe&&H.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:Je,envMap:ve,envMapMode:ve&&re.mapping,envMapCubeUVHeight:J,aoMap:Ee,lightMap:$,bumpMap:ye,normalMap:Pe,displacementMap:De,emissiveMap:Ke,normalMapObjectSpace:Pe&&S.normalMapType===Vp,normalMapTangentSpace:Pe&&S.normalMapType===ya,packedNormalMap:Pe&&S.normalMapType===ya&&yM(S.normalMap.format),metalnessMap:Be,roughnessMap:it,anisotropy:B,anisotropyMap:ce,clearcoat:He,clearcoatMap:Ae,clearcoatNormalMap:Re,clearcoatRoughnessMap:j,dispersion:et,retroreflection:R,iridescence:y,iridescenceMap:pe,iridescenceThicknessMap:k,sheen:Z,sheenColorMap:he,sheenRoughnessMap:fe,specularMap:Me,specularColorMap:de,specularIntensityMap:ge,transmission:q,transmissionMap:Le,thicknessMap:I,gradientMap:Se,opaque:S.transparent===!1&&S.blending===Jr&&S.alphaToCoverage===!1,alphaMap:le,alphaTest:Ce,alphaHash:Ie,combine:S.combine,mapUv:tt&&g(S.map.channel),aoMapUv:Ee&&g(S.aoMap.channel),lightMapUv:$&&g(S.lightMap.channel),bumpMapUv:ye&&g(S.bumpMap.channel),normalMapUv:Pe&&g(S.normalMap.channel),displacementMapUv:De&&g(S.displacementMap.channel),emissiveMapUv:Ke&&g(S.emissiveMap.channel),metalnessMapUv:Be&&g(S.metalnessMap.channel),roughnessMapUv:it&&g(S.roughnessMap.channel),anisotropyMapUv:ce&&g(S.anisotropyMap.channel),clearcoatMapUv:Ae&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Re&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:k&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(S.sheenRoughnessMap.channel),specularMapUv:Me&&g(S.specularMap.channel),specularColorMapUv:de&&g(S.specularColorMap.channel),specularIntensityMapUv:ge&&g(S.specularIntensityMap.channel),transmissionMapUv:Le&&g(S.transmissionMap.channel),thicknessMapUv:I&&g(S.thicknessMap.channel),alphaMapUv:le&&g(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Pe||B),vertexNormals:!!X.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(tt||le),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||X.attributes.normal===void 0&&Pe===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Fe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&Bt.getTransfer(S.map.colorSpace)===$t,decodeVideoTextureEmissive:Ke&&S.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(S.emissiveMap.colorSpace)===$t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hn,flipSided:S.side===Cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:L&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&S.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function m(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)E.push(U),E.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(p(E,S),M(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function p(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function M(S,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function b(S){let E=f[S.type],U;if(E){let F=rs[E];U=o0.clone(F.uniforms)}else U=S.uniforms;return U}function v(S,E){let U=u.get(E);return U!==void 0?++U.usedTimes:(U=new _M(n,E,S,s),l.push(U),u.set(E,U)),U}function w(S){if(--S.usedTimes===0){let E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function x(S){o.remove(S)}function P(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:w,releaseShaderCache:x,programs:l,dispose:P}}function MM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function bM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function A0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function E0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function c(h,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let b=o(h,f,g,_,m,p);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(h,f,g,_,m,p){let M=o(h,f,g,_,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||bM),i.length>1&&i.sort(f||A0),s.length>1&&s.sort(f||A0)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function xM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new E0,n.set(i,[a])):s>=r.length?(a=new E0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ve};break;case"SpotLight":t={position:new C,direction:new C,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function TM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var AM=0;function EM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function RM(n){let e=new wM,t=TM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let s=new C,r=new Nt,a=new Nt;function o(l){let u=0,d=0,h=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,b=0,v=0,w=0,x=0,P=0,S=0,E=0,U=0;l.sort(EM);for(let H=0,Y=l.length;H<Y;H++){let N=l[H],X=N.color,se=N.intensity,D=N.distance,re=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fs?re=N.shadow.map.texture:re=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=X.r*se,d+=X.g*se,h+=X.b*se;else if(N.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(N.sh.coefficients[J],se);U++}else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,ie=t.get(N);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=re;let Ne=Q.getViewportCount();for(let Fe=0;Fe<Ne;Fe++)i.sunShadowMatrix[_+Fe]=Q.getMatrix(Fe),i.sunShadowCascade[_+Fe]=Q._cascadeData[Fe];_+=Ne,g++}i.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,ie=t.get(N);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=J,m++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(X).multiplyScalar(se),J.distance=D,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[M]=J;let Q=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,Q.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[M]=Q.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=re,P++}M++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(X).multiplyScalar(se),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=J,b++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let Q=N.shadow,ie=t.get(N);ie.shadowIntensity=Q.intensity,ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,ie.shadowCameraNear=Q.camera.near,ie.shadowCameraFar=Q.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=re,i.pointShadowMatrix[p]=N.shadow.matrix,x++}i.point[p]=J,p++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(se),J.groundColor.copy(N.groundColor).multiplyScalar(se),i.hemi[v]=J,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==M||F.rectAreaLength!==b||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==w||F.numPointShadows!==x||F.numSpotShadows!==P||F.numSpotMaps!==S||F.numLightProbes!==U)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=P,i.spotShadowMap.length=P,i.spotLightMatrix.length=P+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=U,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=M,F.rectAreaLength=b,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=w,F.numPointShadows=x,F.numSpotShadows=P,F.numSpotMaps=S,F.numLightProbes=U,i.version=AM++)}function c(l,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let M=0,b=l.length;M<b;M++){let v=l[M];if(v.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(v.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function R0(n){let e=new RM(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function PM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new R0(n),e.set(s,[o])):r>=a.length?(o=new R0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`,LM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],DM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],P0=new Nt,Ma=new C,vd=new C;function NM(n,e,t){let i=new Rs,s=new xe,r=new xe,a=new dn,o=new Xl,c=new ql,l={},u=t.maxTextureSize,d={[fi]:Cn,[Cn]:fi,[Hn]:Hn},h=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:CM,fragmentShader:IM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let p=this.type;this.render=function(x,P,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===bp&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let E=n.getRenderTarget(),U=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ni),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=p!==this.type;Y&&P.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=x.length;N<X;N++){let se=x[N],D=se.shadow;if(D===void 0){pt("WebGLShadowMap:",se,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let re=D.getFrameExtents();s.multiply(re),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,D.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=J,D.map===null||Y===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Zr){if(se.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new di(s.x,s.y,{format:Fs,type:Zi,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),D.map.texture.name=se.name+".shadowMap",D.map.depthTexture=new Ps(s.x,s.y,Bi),D.map.depthTexture.name=se.name+".shadowMapDepth",D.map.depthTexture.format=es,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=zn,D.map.depthTexture.magFilter=zn}else se.isPointLight?(D.map=new Kc(s.x),D.map.depthTexture=new Ol(s.x,$i)):(D.map=new di(s.x,s.y),D.map.depthTexture=new Ps(s.x,s.y,$i)),D.map.depthTexture.name=se.name+".shadowMap",D.map.depthTexture.format=es,this.type===nr?(D.map.depthTexture.compareFunction=J?$c:Yc,D.map.depthTexture.minFilter=Sn,D.map.depthTexture.magFilter=Sn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=zn,D.map.depthTexture.magFilter=zn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();se.isPointLight!==!0&&D.updateMatrices(se,S);for(let ie=0;ie<Q;ie++){let Ne=D.getCamera(ie);if(se.isPointLight){let Fe=D.camera,ht=D.matrix,Ze=se.distance||Fe.far;Ze!==Fe.far&&(Fe.far=Ze,Fe.updateProjectionMatrix()),Ma.setFromMatrixPosition(se.matrixWorld),Fe.position.copy(Ma),vd.copy(Fe.position),vd.add(LM[ie]),Fe.up.copy(DM[ie]),Fe.lookAt(vd),Fe.updateMatrixWorld(),ht.makeTranslation(-Ma.x,-Ma.y,-Ma.z),P0.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse),D._frustum.setFromProjectionMatrix(P0,Fe.coordinateSystem,Fe.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(D.map),n.clear());let Fe=D.getViewport(ie);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),H.viewport(a)}i=D.getFrustum(ie),v(P,S,Ne,se,this.type)}D.isPointLightShadow!==!0&&this.type===Zr&&M(D,S),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,U,F)};function M(x,P){let S=e.update(_);h.defines.VSM_SAMPLES!==x.blurSamples&&(h.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new di(s.x,s.y,{format:Fs,type:Zi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),h.uniforms.shadow_pass.value=x.map.depthTexture,h.uniforms.resolution.value.set(x.map.width,x.map.height),h.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(P,null,S,h,_,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(P,null,S,f,_,null)}function b(x,P,S,E){let U=null,F=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)U=F;else if(U=S.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let H=U.uuid,Y=P.uuid,N=l[H];N===void 0&&(N={},l[H]=N);let X=N[Y];X===void 0&&(X=U.clone(),N[Y]=X,P.addEventListener("dispose",w)),U=X}if(U.visible=P.visible,U.wireframe=P.wireframe,E===Zr?U.side=P.shadowSide!==null?P.shadowSide:P.side:U.side=P.shadowSide!==null?P.shadowSide:d[P.side],U.alphaMap=P.alphaMap,U.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,U.map=P.map,U.clipShadows=P.clipShadows,U.clippingPlanes=P.clippingPlanes,U.clipIntersection=P.clipIntersection,U.displacementMap=P.displacementMap,U.displacementScale=P.displacementScale,U.displacementBias=P.displacementBias,U.wireframeLinewidth=P.wireframeLinewidth,U.linewidth=P.linewidth,S.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let H=n.properties.get(U);H.light=S}return U}function v(x,P,S,E,U){if(x.visible===!1)return;if(x.layers.test(P.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&U===Zr)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);let Y=e.update(x),N=x.material;if(Array.isArray(N)){let X=Y.groups;for(let se=0,D=X.length;se<D;se++){let re=X[se],J=N[re.materialIndex];if(J&&J.visible){let Q=b(x,J,E,U);x.onBeforeShadow(n,x,P,S,Y,Q,re),n.renderBufferDirect(S,null,Y,Q,x,re),x.onAfterShadow(n,x,P,S,Y,Q,re)}}}else if(N.visible){let X=b(x,N,E,U);x.onBeforeShadow(n,x,P,S,Y,X,null),n.renderBufferDirect(S,null,Y,X,x,null),x.onAfterShadow(n,x,P,S,Y,X,null)}}let H=x.children;for(let Y=0,N=H.length;Y<N;Y++)v(H[Y],P,S,E,U)}function w(x){x.target.removeEventListener("dispose",w);for(let S in l){let E=l[S],U=x.target.uuid;U in E&&(E[U].dispose(),delete E[U])}}}function UM(n,e){function t(){let I=!1,Se=new dn,le=null,Ce=new dn(0,0,0,0);return{setMask:function(Ie){le!==Ie&&!I&&(n.colorMask(Ie,Ie,Ie,Ie),le=Ie)},setLocked:function(Ie){I=Ie},setClear:function(Ie,L,ne,ae,we){we===!0&&(Ie*=ae,L*=ae,ne*=ae),Se.set(Ie,L,ne,ae),Ce.equals(Se)===!1&&(n.clearColor(Ie,L,ne,ae),Ce.copy(Se))},reset:function(){I=!1,le=null,Ce.set(-1,0,0,0)}}}function i(){let I=!1,Se=!1,le=null,Ce=null,Ie=null;return{setReversed:function(L){if(Se!==L){let ne=e.get("EXT_clip_control");L?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Se=L;let ae=Ie;Ie=null,this.setClear(ae)}},getReversed:function(){return Se},setTest:function(L){L?_e(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(L){le!==L&&!I&&(n.depthMask(L),le=L)},setFunc:function(L){if(Se&&(L=e0[L]),Ce!==L){switch(L){case Tl:n.depthFunc(n.NEVER);break;case Al:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=L}},setLocked:function(L){I=L},setClear:function(L){Ie!==L&&(Ie=L,Se&&(L=1-L),n.clearDepth(L))},reset:function(){I=!1,le=null,Ce=null,Ie=null,Se=!1}}}function s(){let I=!1,Se=null,le=null,Ce=null,Ie=null,L=null,ne=null,ae=null,we=null;return{setTest:function(Ue){I||(Ue?_e(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(Ue){Se!==Ue&&!I&&(n.stencilMask(Ue),Se=Ue)},setFunc:function(Ue,rt,Lt){(le!==Ue||Ce!==rt||Ie!==Lt)&&(n.stencilFunc(Ue,rt,Lt),le=Ue,Ce=rt,Ie=Lt)},setOp:function(Ue,rt,Lt){(L!==Ue||ne!==rt||ae!==Lt)&&(n.stencilOp(Ue,rt,Lt),L=Ue,ne=rt,ae=Lt)},setLocked:function(Ue){I=Ue},setClear:function(Ue){we!==Ue&&(n.clearStencil(Ue),we=Ue)},reset:function(){I=!1,Se=null,le=null,Ce=null,Ie=null,L=null,ne=null,ae=null,we=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,b=null,v=null,w=null,x=null,P=null,S=new Ve(0,0,0),E=0,U=!1,F=null,H=null,Y=null,N=null,X=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,re=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),D=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),D=re>=2);let Q=null,ie={},Ne=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),ht=new dn().fromArray(Ne),Ze=new dn().fromArray(Fe);function ct(I,Se,le,Ce){let Ie=new Uint8Array(4),L=n.createTexture();n.bindTexture(I,L),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<le;ne++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(Se+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return L}let ue={};ue[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Dr),ye(!1),Pe(Bu),_e(n.CULL_FACE),Ee(Ni);function _e(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Te(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function qe(I,Se){return h[I]!==Se?(n.bindFramebuffer(I,Se),h[I]=Se,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Se),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function ke(I,Se){let le=g,Ce=!1;if(I){le=f.get(Se),le===void 0&&(le=[],f.set(Se,le));let Ie=I.textures;if(le.length!==Ie.length||le[0]!==n.COLOR_ATTACHMENT0){for(let L=0,ne=Ie.length;L<ne;L++)le[L]=n.COLOR_ATTACHMENT0+L;le.length=Ie.length,Ce=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(le)}function tt(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let Je={[Ui]:n.FUNC_ADD,[xp]:n.FUNC_SUBTRACT,[wp]:n.FUNC_REVERSE_SUBTRACT};Je[Tp]=n.MIN,Je[Ap]=n.MAX;let ve={[la]:n.ZERO,[Kr]:n.ONE,[Ep]:n.SRC_COLOR,[jr]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[ca]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Up]:n.ONE_MINUS_CONSTANT_COLOR,[Fp]:n.CONSTANT_ALPHA,[Bp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,Se,le,Ce,Ie,L,ne,ae,we,Ue){if(I===Ni){m===!0&&(Te(n.BLEND),m=!1);return}if(m===!1&&(_e(n.BLEND),m=!0),I!==aa){if(I!==p||Ue!==U){if((M!==Ui||w!==Ui)&&(n.blendEquation(n.FUNC_ADD),M=Ui,w=Ui),Ue)switch(I){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ou:n.blendFunc(n.ONE,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",I);break}else switch(I){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ou:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ku:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",I);break}b=null,v=null,x=null,P=null,S.set(0,0,0),E=0,p=I,U=Ue}return}Ie=Ie||Se,L=L||le,ne=ne||Ce,(Se!==M||Ie!==w)&&(n.blendEquationSeparate(Je[Se],Je[Ie]),M=Se,w=Ie),(le!==b||Ce!==v||L!==x||ne!==P)&&(n.blendFuncSeparate(ve[le],ve[Ce],ve[L],ve[ne]),b=le,v=Ce,x=L,P=ne),(ae.equals(S)===!1||we!==E)&&(n.blendColor(ae.r,ae.g,ae.b,we),S.copy(ae),E=we),p=I,U=!1}function $(I,Se){I.side===Hn?Te(n.CULL_FACE):_e(n.CULL_FACE);let le=I.side===Cn;Se&&(le=!le),ye(le),I.blending===Jr&&I.transparent===!1?Ee(Ni):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Ce=I.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function Pe(I){I!==Sp?(_e(n.CULL_FACE),I!==H&&(I===Bu?n.cullFace(n.BACK):I===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),H=I}function De(I){I!==Y&&(D&&n.lineWidth(I),Y=I)}function Ke(I,Se,le){I?(_e(n.POLYGON_OFFSET_FILL),(N!==Se||X!==le)&&(N=Se,X=le,a.getReversed()&&(Se=-Se),n.polygonOffset(Se,le))):Te(n.POLYGON_OFFSET_FILL)}function Be(I){I?_e(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function it(I){I===void 0&&(I=n.TEXTURE0+se-1),Q!==I&&(n.activeTexture(I),Q=I)}function B(I,Se,le){le===void 0&&(Q===null?le=n.TEXTURE0+se-1:le=Q);let Ce=ie[le];Ce===void 0&&(Ce={type:void 0,texture:void 0},ie[le]=Ce),(Ce.type!==I||Ce.texture!==Se)&&(Q!==le&&(n.activeTexture(le),Q=le),n.bindTexture(I,Se||ue[I]),Ce.type=I,Ce.texture=Se)}function He(){let I=ie[Q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function y(){try{n.texSubImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function Z(){try{n.texSubImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function Ae(){try{n.texStorage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function Re(){try{n.texStorage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function j(){try{n.texImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function pe(){try{n.texImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function k(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function he(I,Se){d[I]!==Se&&(n.pixelStorei(I,Se),d[I]=Se)}function fe(I){ht.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ht.copy(I))}function Me(I){Ze.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ze.copy(I))}function de(I,Se){let le=l.get(Se);le===void 0&&(le=new WeakMap,l.set(Se,le));let Ce=le.get(I);Ce===void 0&&(Ce=n.getUniformBlockIndex(Se,I.name),le.set(I,Ce))}function ge(I,Se){let Ce=l.get(Se).get(I);c.get(Se)!==Ce&&(n.uniformBlockBinding(Se,Ce,I.__bindingPointIndex),c.set(Se,Ce))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,ie={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,b=null,v=null,w=null,x=null,P=null,S=new Ve(0,0,0),E=0,U=!1,F=null,H=null,Y=null,N=null,X=null,ht.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Te,bindFramebuffer:qe,drawBuffers:ke,useProgram:tt,setBlending:Ee,setMaterial:$,setFlipSided:ye,setCullFace:Pe,setLineWidth:De,setPolygonOffset:Ke,setScissorTest:Be,activeTexture:it,bindTexture:B,unbindTexture:He,compressedTexImage2D:et,compressedTexImage3D:R,texImage2D:j,texImage3D:pe,pixelStorei:he,getParameter:k,updateUBOMapping:de,uniformBlockBinding:ge,texStorage2D:Ae,texStorage3D:Re,texSubImage2D:y,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:ce,scissor:fe,viewport:Me,reset:Le}}function FM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,d=new Set,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,y){return g?new OffscreenCanvas(R,y):Ur("canvas")}function m(R,y,Z){let q=1,ce=et(R);if((ce.width>Z||ce.height>Z)&&(q=Z/Math.max(ce.width,ce.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ae=Math.floor(q*ce.width),Re=Math.floor(q*ce.height);h===void 0&&(h=_(Ae,Re));let j=y?_(Ae,Re):h;return j.width=Ae,j.height=Re,j.getContext("2d").drawImage(R,0,0,Ae,Re),pt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Ae+"x"+Re+")."),j}else return"data"in R&&pt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function p(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,y,Z,q,ce,Ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Re;q&&(Re=e.get("EXT_texture_norm16"),Re||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===n.RED&&(Z===n.FLOAT&&(j=n.R32F),Z===n.HALF_FLOAT&&(j=n.R16F),Z===n.UNSIGNED_BYTE&&(j=n.R8),Z===n.UNSIGNED_SHORT&&Re&&(j=Re.R16_EXT),Z===n.SHORT&&Re&&(j=Re.R16_SNORM_EXT)),y===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.R8UI),Z===n.UNSIGNED_SHORT&&(j=n.R16UI),Z===n.UNSIGNED_INT&&(j=n.R32UI),Z===n.BYTE&&(j=n.R8I),Z===n.SHORT&&(j=n.R16I),Z===n.INT&&(j=n.R32I)),y===n.RG&&(Z===n.FLOAT&&(j=n.RG32F),Z===n.HALF_FLOAT&&(j=n.RG16F),Z===n.UNSIGNED_BYTE&&(j=n.RG8),Z===n.UNSIGNED_SHORT&&Re&&(j=Re.RG16_EXT),Z===n.SHORT&&Re&&(j=Re.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.RG8UI),Z===n.UNSIGNED_SHORT&&(j=n.RG16UI),Z===n.UNSIGNED_INT&&(j=n.RG32UI),Z===n.BYTE&&(j=n.RG8I),Z===n.SHORT&&(j=n.RG16I),Z===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Z===n.UNSIGNED_INT&&(j=n.RGB32UI),Z===n.BYTE&&(j=n.RGB8I),Z===n.SHORT&&(j=n.RGB16I),Z===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Z===n.UNSIGNED_INT&&(j=n.RGBA32UI),Z===n.BYTE&&(j=n.RGBA8I),Z===n.SHORT&&(j=n.RGBA16I),Z===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(Z===n.UNSIGNED_SHORT&&Re&&(j=Re.RGB16_EXT),Z===n.SHORT&&Re&&(j=Re.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){let pe=Ae?Fo:Bt.getTransfer(ce);Z===n.FLOAT&&(j=n.RGBA32F),Z===n.HALF_FLOAT&&(j=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(j=pe===$t?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Re&&(j=Re.RGBA16_EXT),Z===n.SHORT&&Re&&(j=Re.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function w(R,y){let Z;return R?y===null||y===$i||y===eo?Z=n.DEPTH24_STENCIL8:y===Bi?Z=n.DEPTH32F_STENCIL8:y===Qr&&(Z=n.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$i||y===eo?Z=n.DEPTH_COMPONENT24:y===Bi?Z=n.DEPTH_COMPONENT32F:y===Qr&&(Z=n.DEPTH_COMPONENT16),Z}function x(R,y){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==zn&&R.minFilter!==Sn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){let y=R.target;y.removeEventListener("dispose",P),E(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function S(R){let y=R.target;y.removeEventListener("dispose",S),F(y)}function E(R){let y=i.get(R);if(y.__webglInit===void 0)return;let Z=R.source,q=f.get(Z);if(q){let ce=q[y.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(R),Object.keys(q).length===0&&f.delete(Z)}i.remove(R)}function U(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let Z=R.source,q=f.get(Z);delete q[y.__cacheKey],a.memory.textures--}function F(R){let y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let ce=0;ce<y.__webglFramebuffer[q].length;ce++)n.deleteFramebuffer(y.__webglFramebuffer[q][ce]);else n.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)n.deleteFramebuffer(y.__webglFramebuffer[q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=R.textures;for(let q=0,ce=Z.length;q<ce;q++){let Ae=i.get(Z[q]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(Z[q])}i.remove(R)}let H=0;function Y(){H=0}function N(){return H}function X(R){H=R}function se(){let R=H;return R>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function D(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function re(R,y){let Z=i.get(R);if(R.isVideoTexture&&B(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){let q=R.image;if(q===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Z,R,y);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+y)}function J(R,y){let Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Te(Z,R,y);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+y)}function Q(R,y){let Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Te(Z,R,y);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+y)}function ie(R,y){let Z=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&Z.__version!==R.version){qe(Z,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+y)}let Ne={[Xi]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},Fe={[zn]:n.NEAREST,[zp]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[cc]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},ht={[Wp]:n.NEVER,[Zp]:n.ALWAYS,[Xp]:n.LESS,[Yc]:n.LEQUAL,[qp]:n.EQUAL,[$c]:n.GEQUAL,[Yp]:n.GREATER,[$p]:n.NOTEQUAL};function Ze(R,y){if(y.type===Bi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Sn||y.magFilter===cc||y.magFilter===da||y.magFilter===Fi||y.minFilter===Sn||y.minFilter===cc||y.minFilter===da||y.minFilter===Fi)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ne[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ne[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ne[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Fe[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Fe[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ht[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===zn||y.minFilter!==da&&y.minFilter!==Fi||y.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ct(R,y){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",P));let q=y.source,ce=f.get(q);ce===void 0&&(ce={},f.set(q,ce));let Ae=D(y);if(Ae!==R.__cacheKey){ce[Ae]===void 0&&(ce[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ce[Ae].usedTimes++;let Re=ce[R.__cacheKey];Re!==void 0&&(ce[R.__cacheKey].usedTimes--,Re.usedTimes===0&&U(y)),R.__cacheKey=Ae,R.__webglTexture=ce[Ae].texture}return Z}function ue(R,y,Z){return Math.floor(Math.floor(R/Z)/y)}function _e(R,y,Z,q){let Ae=R.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,Z,q,y.data);else{Ae.sort((he,fe)=>he.start-fe.start);let Re=0;for(let he=1;he<Ae.length;he++){let fe=Ae[Re],Me=Ae[he],de=fe.start+fe.count,ge=ue(Me.start,y.width,4),Le=ue(fe.start,y.width,4);Me.start<=de+1&&ge===Le&&ue(Me.start+Me.count-1,y.width,4)===ge?fe.count=Math.max(fe.count,Me.start+Me.count-fe.start):(++Re,Ae[Re]=Me)}Ae.length=Re+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),k=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let he=0,fe=Ae.length;he<fe;he++){let Me=Ae[he],de=Math.floor(Me.start/4),ge=Math.ceil(Me.count/4),Le=de%y.width,I=Math.floor(de/y.width),Se=ge,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,Le,I,Se,le,Z,q,y.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,k)}}function Te(R,y,Z){let q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=n.TEXTURE_3D);let ce=ct(R,y),Ae=y.source;t.bindTexture(q,R.__webglTexture,n.TEXTURE0+Z);let Re=i.get(Ae);if(Ae.version!==Re.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let le=Bt.getPrimaries(Bt.workingColorSpace),Ce=y.colorSpace===ys?null:Bt.getPrimaries(y.colorSpace),Ie=y.colorSpace===ys||le===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let pe=m(y.image,!1,s.maxTextureSize);pe=He(y,pe);let k=r.convert(y.format,y.colorSpace),he=r.convert(y.type),fe=v(y.internalFormat,k,he,y.normalized,y.colorSpace,y.isVideoTexture);Ze(q,y);let Me,de=y.mipmaps,ge=y.isVideoTexture!==!0,Le=Re.__version===void 0||ce===!0,I=Ae.dataReady,Se=x(y,pe);if(y.isDepthTexture)fe=w(y.format===Us,y.type),Le&&(ge?t.texStorage2D(n.TEXTURE_2D,1,fe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,fe,pe.width,pe.height,0,k,he,null));else if(y.isDataTexture)if(de.length>0){ge&&Le&&t.texStorage2D(n.TEXTURE_2D,Se,fe,de[0].width,de[0].height);for(let le=0,Ce=de.length;le<Ce;le++)Me=de[le],ge?I&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,k,he,Me.data):t.texImage2D(n.TEXTURE_2D,le,fe,Me.width,Me.height,0,k,he,Me.data);y.generateMipmaps=!1}else ge?(Le&&t.texStorage2D(n.TEXTURE_2D,Se,fe,pe.width,pe.height),I&&_e(y,pe,k,he)):t.texImage2D(n.TEXTURE_2D,0,fe,pe.width,pe.height,0,k,he,pe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ge&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,fe,de[0].width,de[0].height,pe.depth);for(let le=0,Ce=de.length;le<Ce;le++)if(Me=de[le],y.format!==mi)if(k!==null)if(ge){if(I)if(y.layerUpdates.size>0){let Ie=ad(Me.width,Me.height,y.format,y.type);for(let L of y.layerUpdates){let ne=Me.data.subarray(L*Ie/Me.data.BYTES_PER_ELEMENT,(L+1)*Ie/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,L,Me.width,Me.height,1,k,ne)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,pe.depth,k,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,fe,Me.width,Me.height,pe.depth,0,Me.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,pe.depth,k,he,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,fe,Me.width,Me.height,pe.depth,0,k,he,Me.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ge&&Le&&t.texStorage2D(n.TEXTURE_2D,Se,fe,de[0].width,de[0].height);for(let le=0,Ce=de.length;le<Ce;le++)Me=de[le],y.format!==mi?k!==null?ge?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,k,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,le,fe,Me.width,Me.height,0,Me.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?I&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,k,he,Me.data):t.texImage2D(n.TEXTURE_2D,le,fe,Me.width,Me.height,0,k,he,Me.data)}else if(y.isDataArrayTexture)if(ge){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,fe,pe.width,pe.height,pe.depth),I)if(y.layerUpdates.size>0){let le=ad(pe.width,pe.height,y.format,y.type);for(let Ce of y.layerUpdates){let Ie=pe.data.subarray(Ce*le/pe.data.BYTES_PER_ELEMENT,(Ce+1)*le/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,pe.width,pe.height,1,k,he,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,k,he,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,pe.width,pe.height,pe.depth,0,k,he,pe.data);else if(y.isData3DTexture)ge?(Le&&t.texStorage3D(n.TEXTURE_3D,Se,fe,pe.width,pe.height,pe.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,k,he,pe.data)):t.texImage3D(n.TEXTURE_3D,0,fe,pe.width,pe.height,pe.depth,0,k,he,pe.data);else if(y.isFramebufferTexture){if(Le)if(ge)t.texStorage2D(n.TEXTURE_2D,Se,fe,pe.width,pe.height);else{let le=pe.width,Ce=pe.height;for(let Ie=0;Ie<Se;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,fe,le,Ce,0,k,he,null),le>>=1,Ce>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),pe.parentNode!==le){le.appendChild(pe),d.add(y),le.onpaint=Ce=>{let Ie=Ce.changedElements;for(let L of d)Ie.includes(L.image)&&(L.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{let Ie=n.RGBA,L=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,L,ne,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ge&&Le){let le=et(de[0]);t.texStorage2D(n.TEXTURE_2D,Se,fe,le.width,le.height)}for(let le=0,Ce=de.length;le<Ce;le++)Me=de[le],ge?I&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,k,he,Me):t.texImage2D(n.TEXTURE_2D,le,fe,k,he,Me);y.generateMipmaps=!1}else if(ge){if(Le){let le=et(pe);t.texStorage2D(n.TEXTURE_2D,Se,fe,le.width,le.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,k,he,pe)}else t.texImage2D(n.TEXTURE_2D,0,fe,k,he,pe);p(y)&&M(q),Re.__version=Ae.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function qe(R,y,Z){if(y.image.length!==6)return;let q=ct(R,y),ce=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);let Ae=i.get(ce);if(ce.version!==Ae.__version||q===!0){t.activeTexture(n.TEXTURE0+Z);let Re=Bt.getPrimaries(Bt.workingColorSpace),j=y.colorSpace===ys?null:Bt.getPrimaries(y.colorSpace),pe=y.colorSpace===ys||Re===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let k=y.isCompressedTexture||y.image[0].isCompressedTexture,he=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let L=0;L<6;L++)!k&&!he?fe[L]=m(y.image[L],!0,s.maxCubemapSize):fe[L]=he?y.image[L].image:y.image[L],fe[L]=He(y,fe[L]);let Me=fe[0],de=r.convert(y.format,y.colorSpace),ge=r.convert(y.type),Le=v(y.internalFormat,de,ge,y.normalized,y.colorSpace),I=y.isVideoTexture!==!0,Se=Ae.__version===void 0||q===!0,le=ce.dataReady,Ce=x(y,Me);Ze(n.TEXTURE_CUBE_MAP,y);let Ie;if(k){I&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Le,Me.width,Me.height);for(let L=0;L<6;L++){Ie=fe[L].mipmaps;for(let ne=0;ne<Ie.length;ne++){let ae=Ie[ne];y.format!==mi?de!==null?I?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,0,0,ae.width,ae.height,de,ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,Le,ae.width,ae.height,0,ae.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,0,0,ae.width,ae.height,de,ge,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,Le,ae.width,ae.height,0,de,ge,ae.data)}}}else{if(Ie=y.mipmaps,I&&Se){Ie.length>0&&Ce++;let L=et(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Le,L.width,L.height)}for(let L=0;L<6;L++)if(he){I?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,fe[L].width,fe[L].height,de,ge,fe[L].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Le,fe[L].width,fe[L].height,0,de,ge,fe[L].data);for(let ne=0;ne<Ie.length;ne++){let we=Ie[ne].image[L].image;I?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,0,0,we.width,we.height,de,ge,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,Le,we.width,we.height,0,de,ge,we.data)}}else{I?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,de,ge,fe[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Le,de,ge,fe[L]);for(let ne=0;ne<Ie.length;ne++){let ae=Ie[ne];I?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,0,0,de,ge,ae.image[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,Le,de,ge,ae.image[L])}}}p(y)&&M(n.TEXTURE_CUBE_MAP),Ae.__version=ce.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ke(R,y,Z,q,ce,Ae){let Re=r.convert(Z.format,Z.colorSpace),j=r.convert(Z.type),pe=v(Z.internalFormat,Re,j,Z.normalized,Z.colorSpace),k=i.get(y),he=i.get(Z);if(he.__renderTarget=y,!k.__hasExternalTextures){let fe=Math.max(1,y.width>>Ae),Me=Math.max(1,y.height>>Ae);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Ae,pe,fe,Me,y.depth,0,Re,j,null):t.texImage2D(ce,Ae,pe,fe,Me,0,Re,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ce,he.__webglTexture,0,Be(y)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ce,he.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(R,y,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let q=y.depthTexture,ce=q&&q.isDepthTexture?q.type:null,Ae=w(y.stencilBuffer,ce),Re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(y),Ae,y.width,y.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(y),Ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,R)}else{let q=y.textures;for(let ce=0;ce<q.length;ce++){let Ae=q[ce],Re=r.convert(Ae.format,Ae.colorSpace),j=r.convert(Ae.type),pe=v(Ae.internalFormat,Re,j,Ae.normalized,Ae.colorSpace);it(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(y),pe,y.width,y.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(y),pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,pe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(R,y,Z){let q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(y.depthTexture);if(ce.__renderTarget=y,(!ce.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,y.depthTexture.addEventListener("dispose",P)),ce.__webglTexture===void 0){ce.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,y.depthTexture);let k=r.convert(y.depthTexture.format),he=r.convert(y.depthTexture.type),fe;y.depthTexture.format===es?fe=n.DEPTH_COMPONENT24:y.depthTexture.format===Us&&(fe=n.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,y.width,y.height,0,k,he,null)}}else re(y.depthTexture,0);let Ae=ce.__webglTexture,Re=Be(y),j=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,pe=y.depthTexture.format===Us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===es)it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,Ae,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,Ae,0);else if(y.depthTexture.format===Us)it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,Ae,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(R){let y=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let ce=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",ce)};q.addEventListener("dispose",ce),y.__depthDisposeCallback=ce}y.__boundDepthTexture=q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let q=0;q<6;q++)Je(y.__webglFramebuffer[q],R,q);else{let q=R.texture.mipmaps;q&&q.length>0?Je(y.__webglFramebuffer[0],R,0):Je(y.__webglFramebuffer,R,0)}else if(Z){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=n.createRenderbuffer(),tt(y.__webglDepthbuffer[q],R,!1);else{let ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Ae)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),tt(y.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(R,y,Z){let q=i.get(R);y!==void 0&&ke(q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ve(R)}function $(R){let y=R.texture,Z=i.get(R),q=i.get(y);R.addEventListener("dispose",S);let ce=R.textures,Ae=R.isWebGLCubeRenderTarget===!0,Re=ce.length>1;if(Re||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=y.version,a.memory.textures++),Ae){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let pe=0;pe<y.mipmaps.length;pe++)Z.__webglFramebuffer[j][pe]=n.createFramebuffer()}else Z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)Z.__webglFramebuffer[j]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Re)for(let j=0,pe=ce.length;j<pe;j++){let k=i.get(ce[j]);k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&it(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<ce.length;j++){let pe=ce[j];Z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let k=r.convert(pe.format,pe.colorSpace),he=r.convert(pe.type),fe=v(pe.internalFormat,k,he,pe.normalized,pe.colorSpace,R.isXRRenderTarget===!0),Me=Be(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,fe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(Z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)ke(Z.__webglFramebuffer[j][pe],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe);else ke(Z.__webglFramebuffer[j],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(y)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let j=0,pe=ce.length;j<pe;j++){let k=ce[j],he=i.get(k),fe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,he.__webglTexture),Ze(fe,k),ke(Z.__webglFramebuffer,R,k,n.COLOR_ATTACHMENT0+j,fe,0),p(k)&&M(fe)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,q.__webglTexture),Ze(j,y),y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)ke(Z.__webglFramebuffer[pe],R,y,n.COLOR_ATTACHMENT0,j,pe);else ke(Z.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,j,0);p(y)&&M(j),t.unbindTexture()}R.depthBuffer&&ve(R)}function ye(R){let y=R.textures;for(let Z=0,q=y.length;Z<q;Z++){let ce=y[Z];if(p(ce)){let Ae=b(R),Re=i.get(ce).__webglTexture;t.bindTexture(Ae,Re),M(Ae),t.unbindTexture()}}}let Pe=[],De=[];function Ke(R){if(R.samples>0){if(it(R)===!1){let y=R.textures,Z=R.width,q=R.height,ce=n.COLOR_BUFFER_BIT,Ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(R),j=y.length>1;if(j)for(let k=0;k<y.length;k++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let pe=R.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let k=0;k<y.length;k++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[k]);let he=i.get(y[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,Z,q,0,0,Z,q,ce,n.NEAREST),c===!0&&(Pe.length=0,De.length=0,Pe.push(n.COLOR_ATTACHMENT0+k),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(Pe.push(Ae),De.push(Ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let k=0;k<y.length;k++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,Re.__webglColorRenderbuffer[k]);let he=i.get(y[k]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Be(R){return Math.min(s.maxSamples,R.samples)}function it(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(R){let y=a.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function He(R,y){let Z=R.colorSpace,q=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==Uo&&Z!==ys&&(Bt.getTransfer(Z)===$t?(q!==mi||ce!==pi)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Z)),y}function et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=Y,this.getTextureUnits=N,this.setTextureUnits=X,this.setTexture2D=re,this.setTexture2DArray=J,this.setTexture3D=Q,this.setTextureCube=ie,this.rebindTextures=Ee,this.setupRenderTarget=$,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=it,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function BM(n,e){function t(i,s=ys){let r,a=Bt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$u)return n.BYTE;if(i===Zu)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===hc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Bi)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===Qu)return n.RGB;if(i===mi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(a===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===vc||i===yc||i===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===bc||i===xc||i===wc||i===Tc||i===_a||i===Ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===bc)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wc)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_a)return r.COMPRESSED_RG11_EAC;if(i===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ec||i===Rc||i===Pc||i===Cc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Bc||i===Oc||i===kc||i===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ec)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Xc||i===va||i===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vn({vertexShader:OM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends ts{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ad,p={},M=t.getContextAttributes(),b=null,v=null,w=[],x=[],P=new xe,S=null,E=null,U=new kn;U.viewport=new dn;let F=new kn;F.viewport=new dn;let H=[U,F],Y=new sc,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let _e=w[ue];return _e===void 0&&(_e=new kr,w[ue]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ue){let _e=w[ue];return _e===void 0&&(_e=new kr,w[ue]=_e),_e.getGripSpace()},this.getHand=function(ue){let _e=w[ue];return _e===void 0&&(_e=new kr,w[ue]=_e),_e.getHandSpace()};function se(ue){let _e=x.indexOf(ue.inputSource);if(_e===-1)return;let Te=w[_e];Te!==void 0&&(Te.update(ue.inputSource,ue.frame,l||a),Te.dispatchEvent({type:ue.type,data:ue.inputSource}))}function D(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",re);for(let ue=0;ue<w.length;ue++){let _e=x[ue];_e!==null&&(x[ue]=null,w[ue].disconnect(_e))}N=null,X=null,m.reset();for(let ue in p)delete p[ue];if(e.setRenderTarget(b),f=null,h=null,d=null,s=null,v=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),E!==null){let ue=E.camera;ue.fov=E.fov,ue.zoom=E.zoom,ue.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,i.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){o=ue,i.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",D),s.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,qe=null,ke=null;M.depth&&(ke=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=M.stencil?Us:es,qe=M.stencil?eo:$i);let tt={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(tt),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new di(h.textureWidth,h.textureHeight,{format:mi,type:pi,depthTexture:new Ps(h.textureWidth,h.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new di(f.framebufferWidth,f.framebufferHeight,{format:mi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ue){for(let _e=0;_e<ue.removed.length;_e++){let Te=ue.removed[_e],qe=x.indexOf(Te);qe>=0&&(x[qe]=null,w[qe].disconnect(Te))}for(let _e=0;_e<ue.added.length;_e++){let Te=ue.added[_e],qe=x.indexOf(Te);if(qe===-1){for(let tt=0;tt<w.length;tt++)if(tt>=x.length){x.push(Te),qe=tt;break}else if(x[tt]===null){x[tt]=Te,qe=tt;break}if(qe===-1)break}let ke=w[qe];ke&&ke.connect(Te)}}let J=new C,Q=new C;function ie(ue,_e,Te){J.setFromMatrixPosition(_e.matrixWorld),Q.setFromMatrixPosition(Te.matrixWorld);let qe=J.distanceTo(Q),ke=_e.projectionMatrix.elements,tt=Te.projectionMatrix.elements,Je=ke[14]/(ke[10]-1),ve=ke[14]/(ke[10]+1),Ee=(ke[9]+1)/ke[5],$=(ke[9]-1)/ke[5],ye=(ke[8]-1)/ke[0],Pe=(tt[8]+1)/tt[0],De=Je*ye,Ke=Je*Pe,Be=qe/(-ye+Pe),it=Be*-ye;if(_e.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(it),ue.translateZ(Be),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),ke[10]===-1)ue.projectionMatrix.copy(_e.projectionMatrix),ue.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let B=Je+Be,He=ve+Be,et=De-it,R=Ke+(qe-it),y=Ee*ve/He*B,Z=$*ve/He*B;ue.projectionMatrix.makePerspective(et,R,y,Z,B,He),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function Ne(ue,_e){_e===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(_e.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let _e=ue.near,Te=ue.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),Y.near=F.near=U.near=_e,Y.far=F.far=U.far=Te,(N!==Y.near||X!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,X=Y.far),Y.layers.mask=ue.layers.mask|6,U.layers.mask=Y.layers.mask&-5,F.layers.mask=Y.layers.mask&-3;let qe=ue.parent,ke=Y.cameras;Ne(Y,qe);for(let tt=0;tt<ke.length;tt++)Ne(ke[tt],qe);ke.length===2?ie(Y,U,F):Y.projectionMatrix.copy(U.projectionMatrix),E===null&&ue.isPerspectiveCamera&&(E={camera:ue,fov:ue.fov,zoom:ue.zoom}),Fe(ue,Y,qe)};function Fe(ue,_e,Te){Te===null?ue.matrix.copy(_e.matrixWorld):(ue.matrix.copy(Te.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(_e.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(_e.projectionMatrix),ue.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Zs*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(ue){c=ue,h!==null&&(h.fixedFoveation=ue),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ue)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(ue){return p[ue]};let ht=null;function Ze(ue,_e){if(u=_e.getViewerPose(l||a),g=_e,u!==null){let Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let qe=!1;Te.length!==Y.cameras.length&&(Y.cameras.length=0,qe=!0);for(let ve=0;ve<Te.length;ve++){let Ee=Te[ve],$=null;if(f!==null)$=f.getViewport(Ee);else{let Pe=d.getViewSubImage(h,Ee);$=Pe.viewport,ve===0&&(e.setRenderTargetTextures(v,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(v))}let ye=H[ve];ye===void 0&&(ye=new kn,ye.layers.enable(ve),ye.viewport=new dn,H[ve]=ye),ye.matrix.fromArray(Ee.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ee.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set($.x,$.y,$.width,$.height),ve===0&&(Y.matrix.copy(ye.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),qe===!0&&Y.cameras.push(ye)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ve=d.getDepthInformation(Te[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,s.renderState)}if(ke&&ke.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<Te.length;ve++){let Ee=Te[ve].camera;if(Ee){let $=p[Ee];$||($=new Wo,p[Ee]=$);let ye=d.getCameraImage(Ee);$.sourceTexture=ye}}}}for(let Te=0;Te<w.length;Te++){let qe=x[Te],ke=w[Te];qe!==null&&ke!==void 0&&ke.update(qe,_e,l||a)}ht&&ht(ue,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),g=null}let ct=new C0;ct.setAnimationLoop(Ze),this.setAnimationLoop=function(ue){ht=ue},this.dispose=function(){}}},zM=new Nt,F0=new wt;F0.set(-1,0,0,0,1,0,0,0,1);function GM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,sd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(F0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function VM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let x=w.program;i.uniformBlockBinding(v,x)}function l(v,w){let x=s[v.id];x===void 0&&(m(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",M));let P=w.program;i.updateUBOMapping(v,P);let S=e.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function u(v){let w=d();v.__bindingPointIndex=w;let x=n.createBuffer(),P=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let w=s[v.id],x=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,E=x.length;S<E;S++){let U=x[S];if(Array.isArray(U))for(let F=0,H=U.length;F<H;F++)f(U[F],S,F,P);else f(U,S,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,w,x,P){if(_(v,w,x,P)===!0){let S=v.__offset,E=v.value;if(Array.isArray(E)){let U=0;for(let F=0;F<E.length;F++){let H=E[F],Y=p(H);g(H,v.__data,U),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function g(v,w,x){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,x)}function _(v,w,x,P){let S=v.value,E=w+"_"+x;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:ArrayBuffer.isView(S)?P[E]=S.slice():P[E]=S.clone(),!0;{let U=P[E];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return P[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(U.equals(S)===!1)return U.copy(S),!0}}return!1}function m(v){let w=v.uniforms,x=0,P=16;for(let E=0,U=w.length;E<U;E++){let F=Array.isArray(w[E])?w[E]:[w[E]];for(let H=0,Y=F.length;H<Y;H++){let N=F[H],X=Array.isArray(N.value)?N.value:[N.value];for(let se=0,D=X.length;se<D;se++){let re=X[se],J=p(re),Q=x%P,ie=Q%J.boundary,Ne=Q+ie;x+=ie,Ne!==0&&P-Ne<J.storage&&(x+=P-Ne),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=J.storage}}}let S=x%P;return S>0&&(x+=P-S),v.__size=x,v.__cache={},this}function p(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function b(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:b}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function WM(){return ss===null&&(ss=new Ks(HM,16,16,Fs,Zi),ss.name="DFG_LUT",ss.minFilter=Sn,ss.magFilter=Sn,ss.wrapS=ai,ss.wrapT=ai,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var jc=class{constructor(e={}){let{canvas:t=Kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([gc,mc,pc]),p=new Set([pi,$i,Qr,eo,uc,dc]),M=new Uint32Array(4),b=new Int32Array(4),v=new C,w=null,x=null,P=[],S=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,F=!1,H=null,Y=null,N=null,X=null;this._outputColorSpace=Vt;let se=0,D=0,re=null,J=-1,Q=null,ie=new dn,Ne=new dn,Fe=null,ht=new Ve(0),Ze=0,ct=t.width,ue=t.height,_e=1,Te=null,qe=null,ke=new dn(0,0,ct,ue),tt=new dn(0,0,ct,ue),Je=!1,ve=new Rs,Ee=!1,$=!1,ye=new Nt,Pe=new C,De=new dn,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function it(){return re===null?_e:1}let B=i;function He(T,V){return t.getContext(T,V)}let et,R,y,Z,q,ce,Ae,Re,j,pe,k,he,fe,Me,de,ge,Le,I,Se,le,Ce,Ie,L;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",rt,!1),B===null){let V="webgl2";if(B=He(V,T),B===null)throw He(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(T){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),gt("WebGLRenderer: "+T.message),T}function ne(){et=new Ky(B),et.init(),Ce=new BM(B,et),R=new Gy(B,et,e,Ce),y=new UM(B,et),R.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),Y=B.createFramebuffer(),N=B.createFramebuffer(),X=B.createFramebuffer(),Z=new eS(B),q=new MM,ce=new FM(B,et,y,q,R,Ce,Z),Ae=new Jy(U),Re=new n1(B),Ie=new ky(B,Re),j=new jy(B,Re,Z,Ie),pe=new nS(B,j,Re,Ie,Z),I=new tS(B,R,ce),de=new Vy(q),k=new SM(U,Ae,et,R,Ie,de),he=new GM(U,q),fe=new xM,Me=new PM(et),Le=new Oy(U,Ae,y,pe,g,c),ge=new NM(U,pe,R),L=new VM(B,Z,R,y),Se=new zy(B,et,Z),le=new Qy(B,et,Z),Z.programs=k.programs,U.capabilities=R,U.extensions=et,U.properties=q,U.renderLists=fe,U.shadowMap=ge,U.state=y,U.info=Z}_!==pi&&(E=new sS(_,t.width,t.height,o,s,r));let ae=new Ed(U,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(ct,ue,!1))},this.getSize=function(T){return T.set(ct,ue)},this.setSize=function(T,V,oe=!0){if(ae.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,ue=V,t.width=Math.floor(T*_e),t.height=Math.floor(V*_e),oe===!0&&(t.style.width=T+"px",t.style.height=V+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(ct*_e,ue*_e).floor()},this.setDrawingBufferSize=function(T,V,oe){ct=T,ue=V,_e=oe,t.width=Math.floor(T*oe),t.height=Math.floor(V*oe),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(_===pi){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,V,oe,ee){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,V,oe,ee),y.viewport(ie.copy(ke).multiplyScalar(_e).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,V,oe,ee){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,V,oe,ee),y.scissor(Ne.copy(tt).multiplyScalar(_e).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){y.setScissorTest(Je=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){qe=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,oe=!0){let ee=0;if(T){let K=!1;if(re!==null){let ze=re.texture.format;K=m.has(ze)}if(K){let ze=re.texture.type,Ye=p.has(ze),Xe=Le.getClearColor(),nt=Le.getClearAlpha(),lt=Xe.r,bt=Xe.g,Tt=Xe.b;Ye?(M[0]=lt,M[1]=bt,M[2]=Tt,M[3]=nt,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=lt,b[1]=bt,b[2]=Tt,b[3]=nt,B.clearBufferiv(B.COLOR,0,b))}else ee|=B.COLOR_BUFFER_BIT}V&&(ee|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),Le.dispose(),fe.dispose(),Me.dispose(),q.dispose(),Ae.dispose(),pe.dispose(),Ie.dispose(),L.dispose(),k.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ln),ae.removeEventListener("sessionend",jt),bn.stop()};function we(T){T.preventDefault(),td("WebGLRenderer: Context Lost."),F=!0}function Ue(){td("WebGLRenderer: Context Restored."),F=!1;let T=Z.autoReset,V=ge.enabled,oe=ge.autoUpdate,ee=ge.needsUpdate,K=ge.type;ne(),Z.autoReset=T,ge.enabled=V,ge.autoUpdate=oe,ge.needsUpdate=ee,ge.type=K}function rt(T){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){let V=T.target;V.removeEventListener("dispose",Lt),Ut(V)}function Ut(T){Ft(T),q.remove(T)}function Ft(T){let V=q.get(T).programs;V!==void 0&&(V.forEach(function(oe){k.releaseProgram(oe)}),T.isShaderMaterial&&k.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,oe,ee,K,ze){V===null&&(V=Ke);let Ye=K.isMesh&&K.matrixWorld.determinantAffine()<0,Xe=zi(T,V,oe,ee,K);y.setMaterial(ee,Ye);let nt=oe.index,lt=1;if(ee.wireframe===!0){if(nt=j.getWireframeAttribute(oe),nt===void 0)return;lt=2}let bt=oe.drawRange,Tt=oe.attributes.position,st=bt.start*lt,Ot=(bt.start+bt.count)*lt;ze!==null&&(st=Math.max(st,ze.start*lt),Ot=Math.min(Ot,(ze.start+ze.count)*lt)),nt!==null?(st=Math.max(st,0),Ot=Math.min(Ot,nt.count)):Tt!=null&&(st=Math.max(st,0),Ot=Math.min(Ot,Tt.count));let on=Ot-st;if(on<0||on===1/0)return;Ie.setup(K,ee,Xe,oe,nt);let Yt,O=Se;if(nt!==null&&(Yt=Re.get(nt),O=le,O.setIndex(Yt)),K.isMesh)ee.wireframe===!0?(y.setLineWidth(ee.wireframeLinewidth*it()),O.setMode(B.LINES)):O.setMode(B.TRIANGLES);else if(K.isLine){let me=ee.linewidth;me===void 0&&(me=1),y.setLineWidth(me*it()),K.isLineSegments?O.setMode(B.LINES):K.isLineLoop?O.setMode(B.LINE_LOOP):O.setMode(B.LINE_STRIP)}else K.isPoints?O.setMode(B.POINTS):K.isSprite&&O.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(et.get("WEBGL_multi_draw"))O.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let me=K._multiDrawStarts,te=K._multiDrawCounts,Ge=K._multiDrawCount,We=nt?Re.get(nt).bytesPerElement:1,Ct=q.get(ee).currentProgram.getUniforms();for(let en=0;en<Ge;en++)Ct.setValue(B,"_gl_DrawID",en),O.render(me[en]/We,te[en])}else if(K.isInstancedMesh)O.renderInstances(st,on,K.count);else if(oe.isInstancedBufferGeometry){let me=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,te=Math.min(oe.instanceCount,me);O.renderInstances(st,on,te)}else O.render(st,on)};function Zt(T,V,oe,ee){H!==null&&T.isNodeMaterial&&H.setObject(ee,T),Ee===!0&&de.setState(T,oe,!1),T.transparent===!0&&T.side===Hn&&T.forceSinglePass===!1?(T.side=Cn,T.needsUpdate=!0,ii(T,V,ee),T.side=fi,T.needsUpdate=!0,ii(T,V,ee),T.side=Hn):ii(T,V,ee)}this.compile=function(T,V,oe=null){oe===null&&(oe=T),H!==null&&H.renderStart(T,V,oe),x=Me.get(oe),x.init(V),S.push(x),oe.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),T!==oe&&T.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights(),H!==null&&H.updateLights(x.state.lightsArray),$=this.localClippingEnabled,Ee=de.init(this.clippingPlanes,$),Ee===!0&&de.setGlobalState(this.clippingPlanes,V),H!==null&&ge.render(x.state.shadowsArray,oe,V);let ee=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ze=K.material;if(ze)if(Array.isArray(ze))for(let Ye=0;Ye<ze.length;Ye++){let Xe=ze[Ye];Zt(Xe,oe,V,K),ee.add(Xe)}else Zt(ze,oe,V,K),ee.add(ze)}),x=S.pop(),H!==null&&H.renderEnd(),ee},this.compileAsync=function(T,V,oe=null){let ee=this.compile(T,V,oe);return new Promise(K=>{function ze(){if(ee.forEach(function(Ye){let nt=q.get(Ye).currentProgram;(nt===void 0||nt.isReady())&&ee.delete(Ye)}),ee.size===0){K(T);return}setTimeout(ze,10)}et.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Wt=null;function rn(T){Wt&&Wt(T)}function ln(){bn.stop()}function jt(){bn.start()}let bn=new C0;bn.setAnimationLoop(rn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(T){Wt=T,ae.setAnimationLoop(T),T===null?bn.stop():bn.start()},ae.addEventListener("sessionstart",ln),ae.addEventListener("sessionend",jt),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(T,V);let oe=ae.enabled===!0&&ae.isPresenting===!0,ee=E!==null&&(re===null||oe)&&E.begin(U,re);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(V),V=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,V,re),x=Me.get(T,S.length),x.init(V),x.state.textureUnits=ce.getTextureUnits(),S.push(x),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ve.setFromProjectionMatrix(ye,Wi,V.reversedDepth),$=this.localClippingEnabled,Ee=de.init(this.clippingPlanes,$),w=fe.get(T,P.length),w.init(),P.push(w),ae.enabled===!0&&ae.isPresenting===!0){let Ye=U.xr.getDepthSensingMesh();Ye!==null&&fn(Ye,V,-1/0,U.sortObjects)}fn(T,V,0,U.sortObjects),w.finish(),H!==null&&H.updateLights(x.state.lightsArray),U.sortObjects===!0&&w.sort(Te,qe),Be=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Be&&Le.addToRenderList(w,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&de.beginShadows();let K=x.state.shadowsArray;if(ge.render(K,T,V),Ee===!0&&de.endShadows(),(ee&&E.hasRenderPass())===!1){let Ye=w.opaque,Xe=w.transmissive;if(x.setupLights(),V.isArrayCamera){let nt=V.cameras;if(Xe.length>0)for(let lt=0,bt=nt.length;lt<bt;lt++){let Tt=nt[lt];Zn(Ye,Xe,T,Tt)}Be&&Le.render(T);for(let lt=0,bt=nt.length;lt<bt;lt++){let Tt=nt[lt];$n(w,T,Tt,Tt.viewport)}}else Xe.length>0&&Zn(Ye,Xe,T,V),Be&&Le.render(T),$n(w,T,V)}re!==null&&D===0&&(ce.updateMultisampleRenderTarget(re),ce.updateRenderTargetMipmap(re)),ee&&E.end(U),T.isScene===!0&&T.onAfterRender(U,T,V),Ie.resetDefaultState(),J=-1,Q=null,S.pop(),S.length>0?(x=S[S.length-1],ce.setTextureUnits(x.state.textureUnits),Ee===!0&&de.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?w=P[P.length-1]:w=null,H!==null&&H.renderEnd()};function fn(T,V,oe,ee){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)oe=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)x.pushLightProbeGrid(T);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(ve)){ee&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);let Ye=pe.update(T),Xe=T.material;Xe.visible&&w.push(T,Ye,Xe,oe,De.z,null,V)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(ve))){let Ye=pe.update(T),Xe=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),De.copy(Ye.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Xe)){let nt=Ye.groups;for(let lt=0,bt=nt.length;lt<bt;lt++){let Tt=nt[lt],st=Xe[Tt.materialIndex];st&&st.visible&&w.push(T,Ye,st,oe,De.z,Tt,V)}}else Xe.visible&&w.push(T,Ye,Xe,oe,De.z,null,V)}}let ze=T.children;for(let Ye=0,Xe=ze.length;Ye<Xe;Ye++)fn(ze[Ye],V,oe,ee)}function $n(T,V,oe,ee){let{opaque:K,transmissive:ze,transparent:Ye}=T;x.setupLightsView(oe),Ee===!0&&de.setGlobalState(U.clippingPlanes,oe),ee&&y.viewport(ie.copy(ee)),K.length>0&&Nn(K,V,oe),ze.length>0&&Nn(ze,V,oe),Ye.length>0&&Nn(Ye,V,oe),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Zn(T,V,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ee.id]===void 0){let st=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ee.id]=new di(1,1,{generateMipmaps:!0,type:st?Zi:pi,minFilter:Fi,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let ze=x.state.transmissionRenderTarget[ee.id],Ye=ee.viewport||ie;ze.setSize(Ye.z*U.transmissionResolutionScale,Ye.w*U.transmissionResolutionScale);let Xe=U.getRenderTarget(),nt=U.getActiveCubeFace(),lt=U.getActiveMipmapLevel();U.setRenderTarget(ze),U.getClearColor(ht),Ze=U.getClearAlpha(),Ze<1&&U.setClearColor(16777215,.5),U.clear(),Be&&Le.render(oe);let bt=U.toneMapping;U.toneMapping=Yi;let Tt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),Ee===!0&&de.setGlobalState(U.clippingPlanes,ee),Nn(T,oe,ee),ce.updateMultisampleRenderTarget(ze),ce.updateRenderTargetMipmap(ze),et.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ot=0,on=V.length;Ot<on;Ot++){let Yt=V[Ot],{object:O,geometry:me,material:te,group:Ge}=Yt;if(te.side===Hn&&O.layers.test(ee.layers)){let We=te.side;te.side=Cn,te.needsUpdate=!0,An(O,oe,ee,me,te,Ge),te.side=We,te.needsUpdate=!0,st=!0}}st===!0&&(ce.updateMultisampleRenderTarget(ze),ce.updateRenderTargetMipmap(ze))}U.setRenderTarget(Xe,nt,lt),U.setClearColor(ht,Ze),Tt!==void 0&&(ee.viewport=Tt),U.toneMapping=bt}function Nn(T,V,oe){let ee=V.isScene===!0?V.overrideMaterial:null;for(let K=0,ze=T.length;K<ze;K++){let Ye=T[K],{object:Xe,geometry:nt,group:lt}=Ye,bt=Ye.material;bt.allowOverride===!0&&ee!==null&&(bt=ee),Xe.layers.test(oe.layers)&&An(Xe,V,oe,nt,bt,lt)}}function An(T,V,oe,ee,K,ze){H!==null&&K.isNodeMaterial&&H.setObject(T,K),T.onBeforeRender(U,V,oe,ee,K,ze),T.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(U,V,oe,ee,T,ze),K.transparent===!0&&K.side===Hn&&K.forceSinglePass===!1?(K.side=Cn,K.needsUpdate=!0,U.renderBufferDirect(oe,V,ee,K,T,ze),K.side=fi,K.needsUpdate=!0,U.renderBufferDirect(oe,V,ee,K,T,ze),K.side=Hn):U.renderBufferDirect(oe,V,ee,K,T,ze),T.onAfterRender(U,V,oe,ee,K,ze)}function ii(T,V,oe){V.isScene!==!0&&(V=Ke);let ee=q.get(T),K=x.state.lights,ze=x.state.shadowsArray,Ye=K.state.version,Xe=k.getParameters(T,K.state,ze,V,oe,x.state.lightProbeGridArray),nt=k.getProgramCacheKey(Xe),lt=ee.programs;ee.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,ee.fog=V.fog;let bt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ee.envMap=Ae.get(T.envMap||ee.environment,bt),ee.envMapRotation=ee.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,lt===void 0&&(T.addEventListener("dispose",Lt),lt=new Map,ee.programs=lt);let Tt=lt.get(nt);if(Tt!==void 0){if(ee.currentProgram===Tt&&ee.lightsStateVersion===Ye)return si(T,Xe),Tt}else Xe.uniforms=k.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,oe,Xe),T.onBeforeCompile(Xe,U),Tt=k.acquireProgram(Xe,nt),lt.set(nt,Tt),ee.uniforms=Xe.uniforms;let st=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(st.clippingPlanes=de.uniform),si(T,Xe),ee.needsLights=Un(T),ee.lightsStateVersion=Ye,ee.needsLights&&(st.ambientLightColor.value=K.state.ambient,st.lightProbe.value=K.state.probe,st.sunLights.value=K.state.sun,st.sunLightShadows.value=K.state.sunShadow,st.directionalLights.value=K.state.directional,st.directionalLightShadows.value=K.state.directionalShadow,st.spotLights.value=K.state.spot,st.spotLightShadows.value=K.state.spotShadow,st.rectAreaLights.value=K.state.rectArea,st.ltc_1.value=K.state.rectAreaLTC1,st.ltc_2.value=K.state.rectAreaLTC2,st.pointLights.value=K.state.point,st.pointLightShadows.value=K.state.pointShadow,st.hemisphereLights.value=K.state.hemi,st.sunShadowMatrix.value=K.state.sunShadowMatrix,st.sunShadowCascade.value=K.state.sunShadowCascade,st.directionalShadowMatrix.value=K.state.directionalShadowMatrix,st.spotLightMatrix.value=K.state.spotLightMatrix,st.spotLightMap.value=K.state.spotLightMap,st.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.lightProbeGrid=x.state.lightProbeGridArray.length>0,ee.currentProgram=Tt,ee.uniformsList=null,Tt}function hi(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=io.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function si(T,V){let oe=q.get(T);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function Jn(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;v.setFromMatrixPosition(V.matrixWorld);for(let oe=0,ee=T.length;oe<ee;oe++){let K=T[oe];if(K.texture!==null&&K.boundingBox.containsPoint(v))return K}return null}function zi(T,V,oe,ee,K){V.isScene!==!0&&(V=Ke),ce.resetTextureUnits();let ze=V.fog,Ye=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?V.environment:null,Xe=re===null?U.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Bt.workingColorSpace,nt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,lt=Ae.get(ee.envMap||Ye,nt),bt=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Tt=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),st=!!oe.morphAttributes.position,Ot=!!oe.morphAttributes.normal,on=!!oe.morphAttributes.color,Yt=Yi;ee.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Yt=U.toneMapping);let O=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,me=O!==void 0?O.length:0,te=q.get(ee),Ge=x.state.lights;if(Ee===!0&&($===!0||T!==Q)){let It=T===Q&&ee.id===J;de.setState(ee,T,It)}let We=!1;ee.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Ge.state.version||te.outputColorSpace!==Xe||K.isBatchedMesh&&te.batching===!1||!K.isBatchedMesh&&te.batching===!0||K.isBatchedMesh&&te.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&te.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&te.instancing===!1||!K.isInstancedMesh&&te.instancing===!0||K.isSkinnedMesh&&te.skinning===!1||!K.isSkinnedMesh&&te.skinning===!0||K.isInstancedMesh&&te.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&te.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&te.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&te.instancingMorph===!1&&K.morphTexture!==null||te.envMap!==lt||ee.fog===!0&&te.fog!==ze||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==de.numPlanes||te.numIntersection!==de.numIntersection)||te.vertexAlphas!==bt||te.vertexTangents!==Tt||te.morphTargets!==st||te.morphNormals!==Ot||te.morphColors!==on||te.toneMapping!==Yt||te.morphTargetsCount!==me||!!te.lightProbeGrid!=x.state.lightProbeGridArray.length>0)&&(We=!0):(We=!0,te.__version=ee.version);let Ct=te.currentProgram;We===!0&&(Ct=ii(ee,V,K),H&&ee.isNodeMaterial&&H.onUpdateProgram(ee,Ct,te));let en=!1,jn=!1,Xn=!1,Dt=Ct.getUniforms(),Xt=te.uniforms;if(y.useProgram(Ct.program)&&(en=!0,jn=!0,Xn=!0),ee.id!==J&&(J=ee.id,jn=!0),te.needsLights){let It=Jn(x.state.lightProbeGridArray,K);te.lightProbeGrid!==It&&(te.lightProbeGrid=It,jn=!0)}if(en||Q!==T){y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Dt.setValue(B,"projectionMatrix",T.projectionMatrix),Dt.setValue(B,"viewMatrix",T.matrixWorldInverse);let En=Dt.map.cameraPosition;En!==void 0&&En.setValue(B,Pe.setFromMatrixPosition(T.matrixWorld)),R.logarithmicDepthBuffer&&Dt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Dt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,jn=!0,Xn=!0)}if(te.needsLights&&(Ge.state.sunShadowMap.length>0&&Dt.setValue(B,"sunShadowMap",Ge.state.sunShadowMap,ce),Ge.state.directionalShadowMap.length>0&&Dt.setValue(B,"directionalShadowMap",Ge.state.directionalShadowMap,ce),Ge.state.spotShadowMap.length>0&&Dt.setValue(B,"spotShadowMap",Ge.state.spotShadowMap,ce),Ge.state.pointShadowMap.length>0&&Dt.setValue(B,"pointShadowMap",Ge.state.pointShadowMap,ce)),K.isSkinnedMesh){Dt.setOptional(B,K,"bindMatrix"),Dt.setOptional(B,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),Dt.setValue(B,"boneTexture",It.boneTexture,ce))}K.isBatchedMesh&&(Dt.setOptional(B,K,"batchingTexture"),Dt.setValue(B,"batchingTexture",K._matricesTexture,ce),Dt.setOptional(B,K,"batchingIdTexture"),Dt.setValue(B,"batchingIdTexture",K._indirectTexture,ce),Dt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Dt.setValue(B,"batchingColorTexture",K._colorsTexture,ce));let qn=oe.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&I.update(K,oe,Ct),(jn||te.receiveShadow!==K.receiveShadow)&&(te.receiveShadow=K.receiveShadow,Dt.setValue(B,"receiveShadow",K.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&V.environment!==null&&(Xt.envMapIntensity.value=V.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=WM()),jn){if(Dt.setValue(B,"toneMappingExposure",U.toneMappingExposure),te.needsLights&&At(Xt,Xn),ze&&ee.fog===!0&&he.refreshFogUniforms(Xt,ze),he.refreshMaterialUniforms(Xt,ee,_e,ue,x.state.transmissionRenderTarget[T.id]),te.needsLights&&te.lightProbeGrid){let It=te.lightProbeGrid;Xt.probesSH.value=It.texture,Xt.probesMin.value.copy(It.boundingBox.min),Xt.probesMax.value.copy(It.boundingBox.max),Xt.probesResolution.value.copy(It.resolution)}io.upload(B,hi(te),Xt,ce)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(io.upload(B,hi(te),Xt,ce),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Dt.setValue(B,"center",K.center),Dt.setValue(B,"modelViewMatrix",K.modelViewMatrix),Dt.setValue(B,"normalMatrix",K.normalMatrix),Dt.setValue(B,"modelMatrix",K.matrixWorld),ee.uniformsGroups!==void 0){let It=ee.uniformsGroups;for(let En=0,Rn=It.length;En<Rn;En++){let vi=It[En];L.update(vi,Ct),L.bind(vi,Ct)}}return Ct}function At(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Un(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(T,V,oe){let ee=q.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),q.get(T.texture).__webglTexture=V,q.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let oe=q.get(T);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,oe=0){re=T,se=V,D=oe;let ee=null,K=!1,ze=!1;if(T){let Xe=q.get(T);if(Xe.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(B.FRAMEBUFFER,Xe.__webglFramebuffer),ie.copy(T.viewport),Ne.copy(T.scissor),Fe=T.scissorTest,y.viewport(ie),y.scissor(Ne),y.setScissorTest(Fe),J=-1;return}else if(Xe.__webglFramebuffer===void 0)ce.setupRenderTarget(T);else if(Xe.__hasExternalTextures)ce.rebindTextures(T,q.get(T.texture).__webglTexture,q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let bt=T.depthTexture;if(Xe.__boundDepthTexture!==bt){if(bt!==null&&q.has(bt)&&(T.width!==bt.image.width||T.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(T)}}let nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ze=!0);let lt=q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(lt[V])?ee=lt[V][oe]:ee=lt[V],K=!0):T.samples>0&&ce.useMultisampledRTT(T)===!1?ee=q.get(T).__webglMultisampledFramebuffer:Array.isArray(lt)?ee=lt[oe]:ee=lt,ie.copy(T.viewport),Ne.copy(T.scissor),Fe=T.scissorTest}else ie.copy(ke).multiplyScalar(_e).floor(),Ne.copy(tt).multiplyScalar(_e).floor(),Fe=Je;if(oe!==0&&(ee=Y),y.bindFramebuffer(B.FRAMEBUFFER,ee)&&y.drawBuffers(T,ee),y.viewport(ie),y.scissor(Ne),y.setScissorTest(Fe),K){let Xe=q.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Xe.__webglTexture,oe)}else if(ze){let Xe=V;for(let nt=0;nt<T.textures.length;nt++){let lt=q.get(T.textures[nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+nt,lt.__webglTexture,oe,Xe)}}else if(T!==null&&oe!==0){let Xe=q.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,oe)}J=-1};function Kn(T){let V=q.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=R.textureFormatReadable(T.format),V.__typeReadable=R.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,oe,ee,K,ze,Ye,Xe=0){if(!(T&&T.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ye!==void 0&&(nt=nt[Ye]),nt){y.bindFramebuffer(B.FRAMEBUFFER,nt);try{let lt=T.textures[Xe],bt=lt.format,Tt=lt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe);let st=Kn(lt);if(st.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-ee&&oe>=0&&oe<=T.height-K&&B.readPixels(V,oe,ee,K,Ce.convert(bt),Ce.convert(Tt),ze)}finally{let lt=re!==null?q.get(re).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(T,V,oe,ee,K,ze,Ye,Xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ye!==void 0&&(nt=nt[Ye]),nt)if(V>=0&&V<=T.width-ee&&oe>=0&&oe<=T.height-K){y.bindFramebuffer(B.FRAMEBUFFER,nt);let lt=T.textures[Xe],bt=lt.format,Tt=lt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe);let st=Kn(lt);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.bufferData(B.PIXEL_PACK_BUFFER,ze.byteLength,B.STREAM_READ),B.readPixels(V,oe,ee,K,Ce.convert(bt),Ce.convert(Tt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let on=re!==null?q.get(re).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,on);let Yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qp(B,Yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ze),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ot),B.deleteSync(Yt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,oe=0){let ee=Math.pow(2,-oe),K=Math.floor(T.image.width*ee),ze=Math.floor(T.image.height*ee),Ye=V!==null?V.x:0,Xe=V!==null?V.y:0;ce.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,oe,0,0,Ye,Xe,K,ze),y.unbindTexture()},this.copyTextureToTexture=function(T,V,oe=null,ee=null,K=0,ze=0){let Ye,Xe,nt,lt,bt,Tt,st,Ot,on,Yt=T.isCompressedTexture?T.mipmaps[ze]:T.image;if(oe!==null)Ye=oe.max.x-oe.min.x,Xe=oe.max.y-oe.min.y,nt=oe.isBox3?oe.max.z-oe.min.z:1,lt=oe.min.x,bt=oe.min.y,Tt=oe.isBox3?oe.min.z:0;else{let Xt=Math.pow(2,-K);Ye=Math.floor(Yt.width*Xt),Xe=Math.floor(Yt.height*Xt),T.isDataArrayTexture?nt=Yt.depth:T.isData3DTexture?nt=Math.floor(Yt.depth*Xt):nt=1,lt=0,bt=0,Tt=0}ee!==null?(st=ee.x,Ot=ee.y,on=ee.z):(st=0,Ot=0,on=0);let O=Ce.convert(V.format),me=Ce.convert(V.type),te;V.isData3DTexture?(ce.setTexture3D(V,0),te=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ce.setTexture2DArray(V,0),te=B.TEXTURE_2D_ARRAY):(ce.setTexture2D(V,0),te=B.TEXTURE_2D),y.activeTexture(B.TEXTURE0),y.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),y.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),y.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let Ge=y.getParameter(B.UNPACK_ROW_LENGTH),We=y.getParameter(B.UNPACK_IMAGE_HEIGHT),Ct=y.getParameter(B.UNPACK_SKIP_PIXELS),en=y.getParameter(B.UNPACK_SKIP_ROWS),jn=y.getParameter(B.UNPACK_SKIP_IMAGES);y.pixelStorei(B.UNPACK_ROW_LENGTH,Yt.width),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Yt.height),y.pixelStorei(B.UNPACK_SKIP_PIXELS,lt),y.pixelStorei(B.UNPACK_SKIP_ROWS,bt),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Tt);let Xn=T.isDataArrayTexture||T.isData3DTexture,Dt=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Xt=q.get(T),qn=q.get(V),It=q.get(Xt.__renderTarget),En=q.get(qn.__renderTarget);y.bindFramebuffer(B.READ_FRAMEBUFFER,It.__webglFramebuffer),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let Rn=0;Rn<nt;Rn++)Xn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(T).__webglTexture,K,Tt+Rn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(V).__webglTexture,ze,on+Rn)),B.blitFramebuffer(lt,bt,Ye,Xe,st,Ot,Ye,Xe,B.DEPTH_BUFFER_BIT,B.NEAREST);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||q.has(T)){let Xt=q.get(T),qn=q.get(V);y.bindFramebuffer(B.READ_FRAMEBUFFER,N),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,X);for(let It=0;It<nt;It++)Xn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,K,Tt+It):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,K),Dt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qn.__webglTexture,ze,on+It):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qn.__webglTexture,ze),K!==0?B.blitFramebuffer(lt,bt,Ye,Xe,st,Ot,Ye,Xe,B.COLOR_BUFFER_BIT,B.NEAREST):Dt?B.copyTexSubImage3D(te,ze,st,Ot,on+It,lt,bt,Ye,Xe):B.copyTexSubImage2D(te,ze,st,Ot,lt,bt,Ye,Xe);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Dt?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(te,ze,st,Ot,on,Ye,Xe,nt,O,me,Yt.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(te,ze,st,Ot,on,Ye,Xe,nt,O,Yt.data):B.texSubImage3D(te,ze,st,Ot,on,Ye,Xe,nt,O,me,Yt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ze,st,Ot,Ye,Xe,O,me,Yt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ze,st,Ot,Yt.width,Yt.height,O,Yt.data):B.texSubImage2D(B.TEXTURE_2D,ze,st,Ot,Ye,Xe,O,me,Yt);y.pixelStorei(B.UNPACK_ROW_LENGTH,Ge),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,We),y.pixelStorei(B.UNPACK_SKIP_PIXELS,Ct),y.pixelStorei(B.UNPACK_SKIP_ROWS,en),y.pixelStorei(B.UNPACK_SKIP_IMAGES,jn),ze===0&&V.generateMipmaps&&B.generateMipmap(te),y.unbindTexture()},this.initRenderTarget=function(T){q.get(T).__webglFramebuffer===void 0&&ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ce.setTextureCube(T,0):T.isData3DTexture?ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ce.setTexture2DArray(T,0):ce.setTexture2D(T,0),y.unbindTexture()},this.resetState=function(){se=0,D=0,re=null,y.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var th=class extends Js{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new _n;e.deleteAttribute("uv");let t=new je({side:Cn}),i=new je,s=new Di(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new G(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Go(e,i,6),o=new gn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new G(e,oo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new G(e,oo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new G(e,oo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new G(e,oo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new G(e,oo(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new G(e,oo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function oo(n){return new ta({color:0,emissive:16777215,emissiveIntensity:n})}var xa=new C;function Oi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;xa.copy(e),xa[i]=0,xa.normalize();let l=.5*a/(a+o),u=1-xa.angleTo(n)/c;return Math.sign(xa[t])===1?u*l:o/(a+o)+l+l*(1-u)}var hn=class n extends _n{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,u=new C(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new C,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=Oi(_,l,"z","y",r,i),f[M+1]=1-Oi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Oi(_,l,"z","y",r,i),f[M+1]=1-Oi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Oi(_,l,"x","z",r,e),f[M+1]=Oi(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[M+0]=1-Oi(_,l,"x","z",r,e),f[M+1]=1-Oi(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[M+0]=1-Oi(_,l,"x","y",r,e),f[M+1]=1-Oi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Oi(_,l,"x","y",r,e),f[M+1]=1-Oi(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var vn=(n,e,t)=>Math.min(t,Math.max(e,n));function Ht(n){return Math.abs(n)<1e-10?0:n}function XM(n,e=500){return"matrix3d("+Ht(n[0])+","+Ht(-n[1])+","+Ht(n[2])+","+Ht(n[3])+","+Ht(n[4])+","+Ht(-n[5])+","+Ht(n[6])+","+Ht(n[7])+","+Ht(n[8])+","+Ht(-n[9])+","+Ht(n[10])+","+Ht(n[11])+","+Ht(n[12]*e)+","+Ht(-n[13]*e)+","+Ht(n[14]*e)+","+Ht(n[15])+")"}function B0(n,e,t,i,s=500){let r=t/2,a=i/2,o=n*a;return`perspective(${o}px) translateZ(${o}px)`+XM(e,s)+`translate(${r}px,${a}px)`}function O0(n,e=500){return"translate(-50%,-50%)matrix3d("+Ht(n[0])+","+Ht(n[1])+","+Ht(n[2])+","+Ht(n[3])+","+Ht(-n[4])+","+Ht(-n[5])+","+Ht(-n[6])+","+Ht(-n[7])+","+Ht(n[8])+","+Ht(n[9])+","+Ht(n[10])+","+Ht(n[11])+","+Ht(n[12]*e)+","+Ht(n[13]*e)+","+Ht(n[14]*e)+","+Ht(n[15])+")"}function k0(n,e,t){let i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*e[0]+s*e[1]+r*e[2])/a>.035}function z0({screenCenter:n,screenNormal:e,screenUp:t,width:i,height:s,fovDeg:r=33,lidWidth:a=3.04,lidHeight:o=1.98}){let c=Math.max(.5,(i||1440)/Math.max(1,s||900)),l=Math.tan(r*Math.PI/360),u=c<1.25?.9:.86,d=s<760?.82:.8,h=o*.5/(d*l),f=a*.5/(u*l*c),g=Math.max(h,f),_=-.055,m=[n[0]+t[0]*_,n[1]+t[1]*_,n[2]+t[2]*_];return{position:[m[0]+e[0]*g,m[1]+e[1]*g,m[2]+e[2]*g],target:m,up:[...t],fov:r,distance:g}}function G0({width:n,height:e,pointerX:t=0,pointerY:i=0,fovDeg:s=33,hingeProgress:r=1}){let a=Math.max(.55,(n||1440)/Math.max(1,e||900)),o=a<1.35?(1.35-a)*2.45:0,c=vn(t,-1,1),l=vn(i,-1,1),u=1-vn(r,0,1),d=[-.64+c*.26,2.26+l*.12+o*.24,5.78+o],h=[-.24+c*.26,2.98+l*.12+o*.22,5.56+o*.9],f=[.06,.82,-.2],g=[.06,.16,-.16];return{position:[d[0]+(h[0]-d[0])*u,d[1]+(h[1]-d[1])*u,d[2]+(h[2]-d[2])*u],target:[f[0]+(g[0]-f[0])*u,f[1]+(g[1]-f[1])*u,f[2]+(g[2]-f[2])*u],up:[0,1,0],fov:s}}function wa(n,e){return 1-Math.exp(-Math.max(0,n)*Math.min(.1,Math.max(0,e)))}function un(n,{rimColor:e="#f7e6c4",rimStrength:t=.06,rimPower:i=3.1}={}){if(!n||n.userData?.warmCraftApplied)return n;let s=Math.min(.075,t*.42),r=new Ve(e),a=`warm-craft-${r.getHexString()}-${s.toFixed(3)}-${i.toFixed(2)}`;return n.userData={...n.userData,warmCraftApplied:!0},n.customProgramCacheKey=()=>a,n.onBeforeCompile=o=>{o.uniforms.uCraftRimColor={value:r},o.uniforms.uCraftRimStrength={value:s},o.uniforms.uCraftRimPower={value:i},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uCraftRimColor;
        uniform float uCraftRimStrength;
        uniform float uCraftRimPower;`).replace("#include <dithering_fragment>",`{
          vec3 craftN = normalize(normal);
          vec3 craftV = normalize(vViewPosition);
          float craftRim = pow(1.0 - clamp(dot(craftN, craftV), 0.0, 1.0), uCraftRimPower);
          float skyBias = 0.36 + 0.64 * clamp(craftN.y * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor.rgb += uCraftRimColor * (craftRim * skyBias * uCraftRimStrength);
        }
        #include <dithering_fragment>`)},n}function os(n,e,t=40){let i=e.map(([r,a])=>new xe(r,a)),s=new vs(i,t);return s.computeVertexNormals(),n(s)}var V0=!1;function W0(n=.024){if(V0||!Mt?.dithering_fragment)return!1;V0=!0;let e=Math.max(0,Math.min(.08,n)).toFixed(4);return Mt.dithering_fragment=`${Mt.dithering_fragment}
  {
    vec2 grainPx = floor(gl_FragCoord.xy);
    float grainA = fract(sin(dot(grainPx, vec2(12.9898, 78.233))) * 43758.5453);
    float grainB = fract(sin(dot(floor(grainPx * 0.5) + 17.0, vec2(39.3468, 11.1351))) * 24634.6345);
    float grainN = (grainA * 0.72 + grainB * 0.28) - 0.5;
    float grainLuma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
    float grainMid = 0.42 + 0.58 * (1.0 - abs(grainLuma * 2.0 - 1.0));
    gl_FragColor.rgb += grainN * ${e} * grainMid * gl_FragColor.a;
  }`,!0}function Ki(n,e,t,i,{radius:s=.3,puff:r=.1,bulge:a=.05,sag:o=0,sagCenterX:c=0,waterfall:l=0,wrinkle:u=.014,segs:d=8,seed:h=1}={}){let f=Math.min(s,e*.45,t*.45,i*.45),g=new hn(e,t,i,d,f),_=g.attributes.position,m=Math.max(.01,e/2),p=Math.max(.01,t/2),M=Math.max(.01,i/2);for(let b=0;b<_.count;b++){let v=_.getX(b),w=_.getY(b),x=_.getZ(b),P=Math.min(1,Math.abs(v)/m),S=Math.min(1,Math.abs(w)/p),E=Math.min(1,Math.abs(x)/M),U=Math.cos(P*Math.PI*.5)*Math.cos(E*Math.PI*.5),F=Math.cos(P*Math.PI*.5)*Math.cos(S*Math.PI*.5),H=Math.cos(E*Math.PI*.5)*Math.cos(S*Math.PI*.5),Y=Math.sign(w),N=Y*U*t*r,X=Math.sign(x)*F*i*a,se=Math.sign(v)*H*e*a*.6;if(o>0&&w>0){let ie=(v-c)/(m*.62),Ne=x/(M*.72);N-=o*t*Math.exp(-(ie*ie+Ne*Ne))}if(l>0&&x>M*.45&&w>-p*.2){let ie=(x-M*.45)/(M*.55);N-=ie*ie*l*t}let D=Math.max(P,E),re=gi.smoothstep(D,.58,1),J=Math.sin(v*9.1+x*6.7+h)*Math.sin(x*10.3-v*4.9+h*2.1);N+=Y*J*u*t*re;let Q=Math.sin(w*12+(v+x)*3.1+h)*u*.35;se+=Math.sign(v)*Q*e*.02*(1-E)*gi.smoothstep(P,.8,1),v+=se,w+=N,x+=X,_.setXYZ(b,v,w,x)}return g.computeVertexNormals(),n(g)}function X0(n,e,t,i,{seg:s=30,pinch:r=.08,crease:a=.06,seed:o=0,piping:c=!0}={}){let l=[],u=[],d=[],h=s;function f(m,p,M){let b=m*e/2*(1-r*(1-p*p)),v=p*t/2*(1-r*(1-m*m)),w=Math.pow(Math.max(0,(1-m*m)*(1-p*p)),.42),x=Math.exp(-(1-Math.abs(m)+(1-Math.abs(p)))*2.4),P=Math.atan2(p,m),S=Math.sin(P*16+o*1.7)*x,E=Math.sin(m*7.3+o)*Math.sin(p*6.1-o)*.35,U=M*(i/2)*(w+a*(S+E)*w*(1-w)*4);return[b,v,U]}for(let m of[1,-1]){let p=l.length/3;for(let M=0;M<=h;M++)for(let b=0;b<=h;b++){let v=b/h*2-1,w=M/h*2-1,x=f(v,w,m);l.push(x[0],x[1],x[2]),u.push(b/h,M/h)}for(let M=0;M<h;M++)for(let b=0;b<h;b++){let v=p+M*(h+1)+b,w=v+1,x=v+(h+1),P=x+1;m>0?d.push(v,w,P,v,P,x):d.push(v,P,w,v,x,P)}}let g=new nn;g.setAttribute("position",new ft(l,3)),g.setAttribute("uv",new ft(u,2)),g.setIndex(d),g.computeVertexNormals(),n(g);let _=null;if(c){let m=[],M=[...Array.from({length:16},(b,v)=>[-1+2*v/16,-1]),...Array.from({length:16},(b,v)=>[1,-1+2*v/16]),...Array.from({length:16},(b,v)=>[1-2*v/16,1]),...Array.from({length:16},(b,v)=>[-1,1-2*v/16])];for(let[b,v]of M){let w=f(b,v,1);m.push(new C(w[0],w[1],0))}_=n(new qi(new Gn(m,!0,"centripetal"),128,Math.max(.012,i*.04),6,!0))}return{geometry:g,pipingGeometry:_}}function Ji(n,e,{segments:t=64,radialSegments:i=14,rx:s=.1,ry:r=.06,closed:a=!1,thicknessAxis:o=new C(0,1,0),taper:c=null,profile:l="ellipse",capEnds:u=!0}={}){let d=[],h=[],f=[],g=t+1,_=new C,m=new C,p=new C,M=new C,b=o.clone().normalize();for(let x=0;x<g;x++){let P=a?x%t/t:x/t;e.getPointAt(Math.min(1,P),M),e.getTangentAt(Math.min(1,P),_).normalize(),m.crossVectors(_,b),m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize(),p.crossVectors(m,_).normalize();let S=c?c(P):1,E=Array.isArray(S)?S[0]:S,U=Array.isArray(S)?S[1]:S;for(let F=0;F<=i;F++){let H=F/i*Math.PI*2,Y=Math.cos(H),N=Math.sin(H);l==="ridge"&&(N>0?Y*=1-.58*Math.pow(N,1.25):N*=.55);let X=M.x+m.x*Y*s*E+p.x*N*r*U,se=M.y+m.y*Y*s*E+p.y*N*r*U,D=M.z+m.z*Y*s*E+p.z*N*r*U;d.push(X,se,D),h.push(x/t,F/i)}}let v=i+1;for(let x=0;x<t;x++)for(let P=0;P<i;P++){let S=x*v+P,E=(x+1)*v+P;f.push(S,E,S+1,E,E+1,S+1)}if(!a&&u)for(let[x,P]of[[0,!0],[t,!1]]){let S=d.length/3,E=x/t;e.getPointAt(E,M),d.push(M.x,M.y,M.z),h.push(E,.5);for(let U=0;U<i;U++){let F=x*v+U;P?f.push(S,F+1,F):f.push(S,F,F+1)}}let w=new nn;return w.setAttribute("position",new ft(d,3)),w.setAttribute("uv",new ft(h,2)),w.setIndex(f),w.computeVertexNormals(),n(w)}function H0(n,e,{segU:t=26,segV:i=30,uvScale:s=[30,30],zones:r=8,zoneAxis:a="v"}={}){let o=[],c=[],l=[],u=[],d=new C;for(let f=0;f<=i;f++){let g=f/i;for(let _=0;_<=t;_++){let m=_/t;e(m,g,d),o.push(d.x,d.y,d.z),c.push(m*s[0],g*s[1]);let M=Math.floor((a==="v"?g:m)*r),b=M%2===0?1:.9,v=.9+.1*Math.sin(Math.PI*m);l.push(b*v,b*v,b,M%2===0?.97:.86)}}for(let f=0;f<i;f++)for(let g=0;g<t;g++){let _=f*(t+1)+g,m=_+1,p=_+t+1,M=p+1;u.push(_,m,M,_,M,p)}let h=new nn;return h.setAttribute("position",new ft(o,3)),h.setAttribute("uv",new ft(c,2)),h.setAttribute("color",new ft(l,4)),h.setIndex(u),h.computeVertexNormals(),n(h)}function q0(n,e=!0,t={}){let i=new _t;i.name="studio-chair";let s=n(new Mn({color:"#d7dade",roughness:.17,metalness:.96,clearcoat:.35,clearcoatRoughness:.12})),r=n(new Mn({color:"#2a2b2f",roughness:.42,metalness:.08,clearcoat:.22,clearcoatRoughness:.4})),a=n(new je({color:"#1b1c1f",roughness:.55,metalness:.1})),o=n(new je({color:"#26272a",bumpMap:t.felt||null,bumpScale:.004,roughness:.78,metalness:.02})),c=n(new je({color:"#161719",roughness:.62,metalness:.05})),l=n(new je({color:"#45474c",roughness:.4,metalness:.35})),u=n(new je({color:"#e9ecef",roughness:.08,metalness:1})),d=n(new je({color:"#8d9198",roughness:.3,metalness:.9})),h=n(new je({color:"#3a3b40",map:t.pellicle||t.weave||null,vertexColors:!0,transparent:!0,side:Hn,depthWrite:!1,roughness:.74,metalness:0})),f=(k,he=i,fe=!0)=>(k.castShadow=e&&fe,k.receiveShadow=e,he.add(k),k),g=k=>new Gn(k.map(he=>new C(...he)),!1,"centripetal"),_=new C(0,1,0),m=new C(1,0,0),p=new _t;p.name="studio-chair-base",i.add(p),f(new G(os(n,[[0,.7],[.36,.7],[.46,.82],[.48,1.18],[.4,1.34],[.3,1.4],[0,1.4]],32),s),p);let M=g([[.3,1.1,0],[1.1,1.16,0],[2.2,.94,0],[3.02,.7,0]]),b=Ji(n,M,{segments:40,radialSegments:16,rx:.27,ry:.24,thicknessAxis:_,profile:"ridge",taper:k=>[1-.5*k,1-.42*k]}),v=n(new dt(.13,.15,.3,16)),w=n(new dt(.045,.045,.22,10)),x=n(new dt(.3,.3,.4,22,1,!1,0,Math.PI));x.rotateZ(Math.PI/2);let P=n(new dt(.255,.255,.11,26));P.rotateZ(Math.PI/2);let S=n(new dt(.12,.12,.118,18));S.rotateZ(Math.PI/2);for(let k=0;k<5;k++){let he=k*Math.PI*2/5+Math.PI/10,fe=f(new G(b,s),p);fe.rotation.y=he;let Me=new C(3.02,0,0).applyAxisAngle(_,he);f(new G(v,s),p).position.set(Me.x,.62,Me.z);let ge=new _t;ge.position.set(Me.x,0,Me.z),ge.rotation.y=he+.55+k*.37,p.add(ge),f(new G(w,u),ge).position.set(0,.52,0),f(new G(x,r),ge).position.set(0,.27,-.13);for(let I of[-.115,.115])f(new G(P,c),ge).position.set(I,.255,-.13),f(new G(S,l),ge,!1).position.set(I,.255,-.13)}f(new G(n(new dt(.15,.15,2.5,20)),u)).position.y=2.55,[[.31,.28,1.24,.62],[.28,.255,1.8,.56],[.255,.235,2.32,.5]].forEach(([k,he,fe,Me])=>{f(new G(n(new dt(he,k,Me,24)),a)).position.y=fe});let E=f(new G(Ki(n,1.95,.52,2.35,{radius:.16,puff:.03,bulge:.04,wrinkle:0,segs:4}),r));E.name="studio-chair-mechanism",E.position.set(0,3.98,.15),f(new G(n(new hn(1.55,.18,1.7,3,.06)),a)).position.set(0,3.66,.05);let F=new dt(.33,.3,.3,48,1);{let k=F.attributes.position;for(let he=0;he<k.count;he++){let fe=k.getX(he),Me=k.getZ(he);if(Math.hypot(fe,Me)>.2){let ge=Math.atan2(Me,fe),Le=1+.05*(Math.cos(ge*24)>0?1:-.4);k.setX(he,fe*Le),k.setZ(he,Me*Le)}}F.computeVertexNormals()}let H=f(new G(n(F),o));H.name="studio-chair-tension-knob",H.rotation.x=Math.PI/2+.35,H.position.set(0,3.58,1.18);let Y=f(new G(n(new dt(.2,.2,.02,24)),l),i,!1);Y.rotation.x=Math.PI/2+.35,Y.position.set(0,3.53,1.33);let N=f(new G(Ki(n,.78,.09,.3,{radius:.04,puff:.1,bulge:0,wrinkle:0,segs:3}),r));N.position.set(-1.32,3.96,.85),N.rotation.set(0,.22,-.12);for(let[k,he,fe,Me,de]of[[-1,3.86,-.25,.85,.13],[1,3.88,-.05,.62,.09]]){let ge=f(new G(n(new dt(.045,.05,Me,12)),a));ge.rotation.z=Math.PI/2,ge.position.set(k*(.95+Me/2),he,fe);let Le=f(new G(k<0?n(new dt(de,de,.07,20)):n(new Ai(de,16,12)),o));Le.position.set(k*(.98+Me),he,fe),k<0&&(Le.rotation.z=Math.PI/2)}let X=4.62,se=-1.78,D=2.54,re=k=>1.98+.6*gi.smoothstep(k,0,.7)-.06*Math.pow(k,6),J=(k,he)=>{let fe=(1-he)*.16,Me=.07*k*k,de=he>.82?-Math.pow((he-.82)/.18,2)*.3:0;return X+fe+Me+de},Q=k=>se+(D-se)*k,ie=[],Ne=18;for(let k=0;k<=Ne;k++){let he=.04+k/Ne*.92;ie.push(new C(re(he),J(1,he),Q(he)))}for(let k=1;k<10;k++){let he=1-k/10*2;ie.push(new C(he*(re(1)-.18),J(he,1)-.02,D+.08*(1-he*he)))}for(let k=Ne;k>=0;k--){let he=.04+k/Ne*.92;ie.push(new C(-re(he),J(1,he),Q(he)))}for(let k=1;k<10;k++){let he=-1+k/10*2;ie.push(new C(he*(re(0)-.16),J(he,0)+.02,se-.06*(1-he*he)))}let Fe=new Gn(ie,!0,"centripetal"),ht=f(new G(Ji(n,Fe,{segments:200,radialSegments:14,rx:.17,ry:.13,closed:!0,thicknessAxis:_}),r));ht.name="studio-chair-seat-frame";let Ze=f(new G(Ji(n,Fe,{segments:200,radialSegments:8,rx:.035,ry:.05,closed:!0,thicknessAxis:_}),a),i,!1);Ze.scale.set(.955,1,.96),Ze.position.set(0,.05,.015);let ct=new G(H0(n,(k,he,fe)=>{let Me=k*2-1,de=.03+he*.94,ge=re(de)-.12,Le=.16*(1-Me*Me)*Math.sin(Math.PI*Math.min(1,de*1.15));fe.set(Me*ge,J(Me,de)+.02-Le,Q(de))},{segU:28,segV:30,uvScale:[44,38],zones:8,zoneAxis:"v"}),h);ct.name="studio-chair-seat",ct.renderOrder=2,i.add(ct);for(let k of[-1,1])for(let[he,fe]of[[-.85,.06],[1.15,.9]])f(new G(Ji(n,g([[k*.92,4.12,he],[k*(re(fe)*.6),4.28,(he+Q(fe))/2],[k*(re(fe)-.12),J(1,fe)-.08,Q(fe)+(fe<.5?.12:-.12)]]),{segments:18,radialSegments:10,rx:.11,ry:.075,thicknessAxis:_}),r));let ue=5.32,_e=10.2,Te=k=>1.7+.7*gi.smoothstep(k,.05,.86),qe=.13,ke=.62,tt=.06,Je=.32,ve=k=>{let he=Te(k);if(k>1-qe){let fe=(k-(1-qe))/qe;he-=ke*(1-Math.sqrt(Math.max(0,1-fe*fe)))}else if(k<tt){let fe=(tt-k)/tt;he-=Je*(1-Math.sqrt(Math.max(0,1-fe*fe)))}return he},Ee=.4,$=(k,he,fe=new C)=>{let Me=ue+(_e-ue)*he,de=-2.3-.95*he*he+.24*Math.sin(Math.PI*Math.min(1,he*1.4))*(1-he);return fe.set(k*ve(he),Me,de+Ee*k*k)},ye=new C(0,.22,1).normalize(),Pe=[],De=26;for(let k=0;k<=De;k++)Pe.push($(1,.005+k/De*.99));for(let k=1;k<12;k++){let he=1-k/12*2,fe=$(he,1);fe.y+=.05*(1-he*he),Pe.push(fe)}for(let k=De;k>=0;k--)Pe.push($(-1,.005+k/De*.99));for(let k=1;k<8;k++){let he=-1+k/8*2,fe=$(he,0);fe.y-=.04*(1-he*he),Pe.push(fe)}let Ke=new Gn(Pe,!0,"centripetal"),Be=f(new G(Ji(n,Ke,{segments:240,radialSegments:14,rx:.21,ry:.115,closed:!0,thicknessAxis:ye}),r));Be.name="studio-chair-back-frame";let it=[];for(let k=0;k<=De;k++)it.push($(.93,.03+k/De*.94));for(let k=1;k<12;k++)it.push($(.93-k/12*1.86,.97));for(let k=De;k>=0;k--)it.push($(-.93,.03+k/De*.94));for(let k=1;k<8;k++)it.push($(-.93+k/8*1.86,.03));f(new G(Ji(n,new Gn(it,!0,"centripetal"),{segments:220,radialSegments:8,rx:.035,ry:.06,closed:!0,thicknessAxis:ye}),a),i,!1).position.z=-.04;let B=new G(H0(n,(k,he,fe)=>{let Me=(k*2-1)*.95,de=.02+he*.96;$(Me,de,fe),fe.z-=.08*(1-Me*Me)*Math.sin(Math.PI*de)},{segU:26,segV:34,uvScale:[40,52],zones:8,zoneAxis:"v"}),h);B.name="studio-chair-mesh-back",B.renderOrder=2,i.add(B);let He=new _t;He.name="studio-chair-spine",i.add(He);for(let k of[-1,1]){let he=$(k*.62,0);f(new G(Ji(n,g([[he.x,he.y-.05,he.z-.06],[k*.62,4.62,-2.32],[k*.34,4.12,-2.28],[0,3.98,-2.05]]),{segments:26,radialSegments:12,rx:.2,ry:.13,thicknessAxis:new C(0,.3,1),taper:fe=>[1-.15*fe,1]}),r),He);for(let fe of[.1,-.22]){let Me=f(new G(n(new dt(.05,.05,.05,6)),d),He,!1);Me.rotation.x=Math.PI/2-.2,Me.position.set(he.x*.98,he.y+fe,he.z-.17)}}let et=f(new G(Ji(n,g([[0,3.98,-2.18],[0,3.97,-1.6],[0,3.99,-.95]]),{segments:12,radialSegments:12,rx:.36,ry:.15,thicknessAxis:_}),r),He);et.name="studio-chair-yoke",f(new G(Ki(n,1.25,.34,.62,{radius:.13,puff:.05,bulge:.06,wrinkle:0,segs:4}),r),He).position.set(0,3.99,-2.12);for(let k of[-.36,-.12,.12,.36])f(new G(n(new dt(.045,.045,.04,6)),d),He,!1).position.set(k,4.18,-1.35);let y=new _t;y.name="studio-chair-lumbar",i.add(y);let Z=.14,q=[];for(let k=0;k<=16;k++){let he=-.98+k/16*1.96,fe=$(he,Z);fe.z-=.24,q.push(fe)}f(new G(Ji(n,new Gn(q),{segments:48,radialSegments:10,rx:.16,ry:.06,thicknessAxis:ye}),a),y);let ce=new Li;ce.moveTo(0,-.34),ce.bezierCurveTo(.34,-.4,.58,-.22,.56,.04),ce.bezierCurveTo(.54,.34,.24,.46,0,.38),ce.bezierCurveTo(-.22,.3,-.3,.1,-.26,-.08),ce.bezierCurveTo(-.22,-.26,-.14,-.32,0,-.34);let Ae=n(new li(ce,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.04,bevelSegments:3,curveSegments:18}));Ae.center();let Re=new Nt,j=new C,pe=new C;for(let k of[-1,1]){let he=$(k*.42,Z+.03);j.set(1,0,0),pe.crossVectors(ye,j).normalize(),Re.makeBasis(j,pe,ye);let fe=f(new G(Ae,r),y);fe.quaternion.setFromRotationMatrix(Re),fe.scale.set(k,1,1),fe.position.copy(he).addScaledVector(ye,-.15);let Me=new dt(.17,.17,.12,28),de=f(new G(n(Me),o),y);de.quaternion.setFromRotationMatrix(Re),de.rotateX(Math.PI/2),de.position.copy(he).addScaledVector(ye,-.4);let ge=f(new G(n(new dt(.09,.09,.125,20)),l),y,!1);ge.quaternion.copy(de.quaternion),ge.position.copy(de.position).addScaledVector(ye,-.005)}for(let k of[-1,1]){f(new G(Ji(n,g([[k*.5,3.99,-1.92],[k*1.8,3.94,-1.86],[k*2.74,4.06,-1.62],[k*2.98,4.62,-1.3]]),{segments:30,radialSegments:12,rx:.2,ry:.13,thicknessAxis:_}),r));let he=f(new G(Ji(n,g([[k*2.98,4.56,-1.32],[k*3.04,5.4,-1.02],[k*3.08,6.3,-.62]]),{segments:20,radialSegments:14,rx:.2,ry:.12,thicknessAxis:m}),r));he.name="studio-chair-arm-post";let fe=f(new G(Ki(n,.08,.36,.16,{radius:.035,puff:0,bulge:.2,wrinkle:0,segs:3}),o));fe.position.set(k*3.22,5.86,-.8),fe.rotation.x=.4,f(new G(n(new dt(.22,.24,.12,22)),a)).position.set(k*3.08,6.36,-.56),f(new G(n(new hn(.82,.1,2.45,3,.04)),r)).position.set(k*3.08,6.45,-.18);let ge=f(new G(Ki(n,.92,.24,2.62,{radius:.11,puff:-.04,bulge:.03,wrinkle:0,segs:6}),o));ge.name="studio-chair-arm-pad",ge.position.set(k*3.08,6.6,-.15),ge.rotation.y=k*-.05}return{group:i,seat:ct,backMembrane:B}}function Y0(n,{side:e=1,height:t=16.9,topY:i=6,baseZ:s=1.05,outerX:r=7.75,openInnerX:a=5.95,closedInnerX:o=.04,pleats:c=11,segX:l=72,segY:u=34,material:d,ringMaterial:h,ringCount:f=10,rodY:g=6.15}={}){let _=new _t;_.name=e>0?"studio-curtain-right":"studio-curtain-left";let m=n(new kt(1,1,l,u)),p=m.attributes.position,M=m.attributes.uv,b=new G(m,d);b.name="studio-curtain-panel",b.renderOrder=3,b.frustumCulled=!1,_.add(b);let v=[],w=n(new Hr(.14,.026,8,18));for(let S=0;S<f;S++){let E=new G(w,h);E.rotation.y=Math.PI/2,_.add(E),v.push(E)}let x="";function P(S=0,E=0,U=1){let F=Math.min(1,Math.max(0,S)),H=F*F*(3-2*F),Y=a+(o-a)*H,N=Math.abs(r-Y),X=.1+.34*Math.min(1,Math.max(0,1-N/7.7)),se=.07*U*(1-.55*H);for(let D=0;D<p.count;D++){let re=M.getX(D),J=M.getY(D),Q=e>0?re:1-re,ie=1-J,Ne=Q*c*Math.PI*2,Fe=gi.smoothstep(ie,0,.05),ht=.78+.34*ie,Ze=X*ht*(.5-.5*Math.cos(Ne))*(.55+.45*Fe),ct=Math.sin(E*.85+Q*4.2+e*1.3)*Math.pow(ie,1.7),ue=Math.sin(E*1.9+Q*11+ie*3)*.18*Math.pow(ie,2.2),_e=e*(Y+(r-Y)*Q)+e*se*.35*Math.pow(ie,2)*Math.sin(E*.62+Q*2.4),Te=i-ie*t+.05*Math.sin(Ne)*Math.pow(ie,6),qe=s+Ze+se*(ct+ue);p.setXYZ(D,_e,Te,qe)}p.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox();for(let D=0;D<v.length;D++){let re=v.length===1?.5:D/(v.length-1);v[D].position.set(e*(Y+(r-Y)*re),g,s)}return{innerX:Y,amp:X}}return P(0,0),{group:_,mesh:b,rings:v,rebuild:P,update({closure:S=0,time:E=0,breeze:U=1}={}){let F=`${S.toFixed(4)}:${U>0?E.toFixed(2):"still"}`;F!==x&&(x=F,P(S,E,U))}}}function $0(n){function e(g,_,m,p=!0,M=!0){let b=new Uint8Array(g*_*4);for(let w=0;w<_;w++)for(let x=0;x<g;x++){let P=x/g,S=w/_,E=Math.sin(x*127.1+w*311.7)*43758.5453,U=E-Math.floor(E),F=m(P,S,x,w,U),H=(w*g+x)*4;b[H]=F[0],b[H+1]=F[1],b[H+2]=F[2],b[H+3]=F[3]}let v=n(new Ks(b,g,_,mi));return v.wrapS=v.wrapT=p?Xi:ai,M&&(v.colorSpace=Vt),v.minFilter=p?Fi:Sn,v.magFilter=Sn,v.generateMipmaps=p,v.needsUpdate=!0,v}let t=e(512,128,(g,_,m,p,M)=>{let b=Math.sin(g*5.2+_*2.8)*.026+Math.sin(g*12.4+_*6.5)*.008,v=Math.sin((_+b)*152+Math.sin(g*14+_*10)*1.7),x=234+Math.sin((_+b)*32+Math.sin(g*4.2)*1.15)*5.2+v*2.4+(M-.5)*5.5,P=Math.hypot((g-.68)*3.4,(_-.46)*.92);P<.22&&(x-=(1-P/.22)*(7+3.5*Math.sin(P*88)));let S=Math.max(180,Math.min(255,Math.round(x)));return[S,Math.round(S*.98),Math.round(S*.95),255]}),i=e(256,256,(g,_,m,p,M)=>{let b=Math.sin((m+p)*.95)*6+Math.sin((m-p)*.95)*5,v=(M-.5)*20,w=Math.max(165,Math.min(250,Math.round(218+b+v)));return[w,w,Math.min(255,w+2),255]});i.repeat.set(6,4);let s=e(256,256,(g,_,m,p,M)=>{let b=Math.sin(g*Math.PI*4)*Math.cos(_*Math.PI*4)*4,v=Math.max(210,Math.min(255,Math.round(240+b+(M-.5)*11)));return[v,v,Math.round(v*.99),255]});s.repeat.set(5,4);let r=e(128,128,(g,_,m,p,M)=>{let b=Math.sin(m*Math.PI*.5)*6.5,v=Math.sin(p*Math.PI*.5)*6.5,w=Math.max(195,Math.min(255,Math.round(230+b+v+(M-.5)*8)));return[w,w,Math.round(w*.98),255]});r.repeat.set(8,8);let a=e(128,128,(g,_,m,p,M)=>{let b=Math.sin(_*380)*2.5,v=Math.max(218,Math.min(255,Math.round(244+b+(M-.5)*10)));return[v,v,Math.round(v*.98),255]}),o=e(128,128,(g,_)=>{let m=(g-.5)*2,p=(_-.5)*2,M=Math.min(1,Math.hypot(m,p)),b=Math.pow(1-M*M,2.35);return[18,14,10,Math.round(b*255)]},!1,!1),c=e(128,128,(g,_,m,p,M)=>{let b=0;for(let x=0;x<3;x+=1){let P=Math.sin((x+1)*12.9898+Math.floor(m/9)*78.233)*43758.5453%1,S=m%9/9-Math.abs(P),E=p%9/9-Math.abs(P*7.31%1),U=Math.hypot(S,E);b+=Math.max(0,1-Math.abs(U-.32)*7.5)}let v=Math.sin(m*2.3+Math.sin(p*1.7)*2)*.5+.5,w=Math.max(150,Math.min(255,Math.round(206+b*16+v*9+(M-.5)*26)));return[w,Math.round(w*.985),Math.round(w*.965),255]});c.repeat.set(5,5);let l=e(128,128,(g,_,m,p,M)=>{let b=m%16/16,v=p%12/12,w=Math.abs(b-.5)*2,x=Math.cos((v+w*.5)*Math.PI*2)*.5+.5,P=Math.min(1,Math.abs(b-.5)*2.4),S=Math.max(140,Math.min(255,Math.round(190+x*46-P*P*22+(M-.5)*12)));return[S,S,S,255]});l.repeat.set(6,6);let u=e(64,64,(g,_,m,p)=>{let M=Math.abs(m%8/8-.5)*2,b=Math.abs(p%8/8-.5)*2,v=Math.max(1-M*1.55,1-b*1.55),w=Math.max(0,Math.min(1,v*1.6)),x=Math.round(150+v*90);return[x,x,x,Math.round(70+w*185)]},!0,!1);u.repeat.set(26,30);let d=e(48,48,(g,_,m,p)=>{let M=m%6/6,b=p%4/4,v=Math.max(0,1-Math.abs(M-.5)*3.2),w=Math.max(0,1-Math.abs(b-.5)*4.4),x=Math.max(v,w*.85),P=v>.75?26:0,S=Math.round(118+x*96+P);return[S,S,Math.min(255,S+4),Math.round(40+Math.min(1,x*1.5)*215)]},!0,!1),h=e(128,128,(g,_,m,p,M)=>{let b=Math.sin(m*Math.PI*.5)*.5+.5,v=Math.sin(p*Math.PI*.5)*.5+.5,w=Math.max(0,Math.sin(p*.21+Math.sin(m*.05)*3))*.35,x=Math.min(1,b*.55+v*.55+w),P=Math.round(232+x*20+(M-.5)*6);return[P,P,Math.round(P*.985),Math.round(150+x*105)]},!0,!0);h.repeat.set(14,18);let f=e(128,64,(g,_,m,p,M)=>{let b=g*8%1,v=236,w=226,x=208;b>.12&&b<.22?(v=176,w=92,x=58):b>.3&&b<.33&&(v=52,w=58,x=72);let P=Math.sin(p*Math.PI*.5)*6+(M-.5)*10;return[Math.max(0,Math.min(255,Math.round(v+P))),Math.max(0,Math.min(255,Math.round(w+P))),Math.max(0,Math.min(255,Math.round(x+P))),255]});return{wood:t,felt:i,plaster:s,linen:r,paper:a,contactShadow:o,boucle:c,knit:l,weave:u,pellicle:d,voile:h,stripe:f}}function nh(n,e){let t=e.indexOf(Math.max(...e)),i=n.attributes.position,s=n.attributes.normal,r=n.attributes.uv;if(!i||!s||!r)return n;for(let a=0;a<i.count;a++){let o=[i.getX(a),i.getY(a),i.getZ(a)],c=[Math.abs(s.getX(a)),Math.abs(s.getY(a)),Math.abs(s.getZ(a))],l=c.indexOf(Math.max(...c)),u=[0,1,2].find(d=>d!==t&&d!==l)??(t+1)%3;r.setXY(a,o[t]/Math.max(.05,e[t])+.5,o[u]/Math.max(.05,e[u])+.5)}return r.needsUpdate=!0,n}function Z0(n,e){let t=n(new kt(1,1));return t.rotateX(-Math.PI/2),function(s,r,a,o,c,l,u=.28,d=0){let h=n(new Pn({map:e,transparent:!0,opacity:u,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),f=new G(t,h);return f.name="studio-contact-shadow",f.position.set(r,a+.002,o),f.rotation.y=d,f.scale.set(c,1,l),f.renderOrder=1,s.add(f),f}}function J0(n){let e=new _t;e.name="studio-volumetric-beams";let t={uTime:{value:0},uIntensity:{value:1},uFocusFade:{value:1},uColor:{value:new Ve("#fff0ce")}},i=n(new Vn({uniforms:t,transparent:!0,depthWrite:!1,blending:aa,blendEquation:Ui,blendSrc:jr,blendDst:Kr,blendEquationAlpha:Ui,blendSrcAlpha:la,blendDstAlpha:Kr,side:Hn,vertexShader:`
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
    `})),s=n(new kt(3.8,12.5,1,1)),r=[{pos:[-5.6,3.8,-1.65],rot:[.06,.18,-.68],scale:[1,1,1]},{pos:[-4.8,3.4,.45],rot:[-.08,-.14,-.66],scale:[.85,.96,1]},{pos:[-5.2,4.1,-.65],rot:[.28,.42,-.67],scale:[.92,1.02,1]}];for(let a of r){let o=new G(s,i);o.position.set(...a.pos),o.rotation.set(...a.rot),o.scale.set(...a.scale),o.renderOrder=4,e.add(o)}return{group:e,update({time:a=0,evening:o=!1,lampOn:c=!0,focusMix:l=0,sunlight:u=1}){t.uTime.value=a;let d=.42*(.15+.85*Math.min(1,Math.max(0,u))),h=o?c?.22:.05:d;t.uIntensity.value=h,t.uFocusFade.value=Math.max(0,1-l*1.25),t.uColor.value.set(o?"#ffd394":"#f7e6c4"),e.visible=t.uFocusFade.value>.01}}}function K0(n,e){let t=new _t;t.name="studio-lamp";let i=n(new je({color:"#b6a995",roughness:.34,metalness:.74})),s=n(new je({color:"#7b5c42",roughness:.58,metalness:.05})),r=[new xe(0,0),new xe(.275,0),new xe(.285,.012),new xe(.278,.03),new xe(.165,.036),new xe(.155,.022),new xe(0,.022)],a=new G(n(new vs(r,48)),i);a.castShadow=e,a.receiveShadow=e,t.add(a);let o=[new xe(0,.022),new xe(.158,.022),new xe(.162,.044),new xe(.132,.062),new xe(.042,.072),new xe(.032,.145),new xe(0,.145)],c=new G(n(new vs(o,40)),s);c.castShadow=e,c.receiveShadow=e,t.add(c);let l=new Gn([new C(-.04,.12,-.02),new C(-.07,.86,-.04),new C(-.05,1.54,-.02),new C(.02,1.86,.02)]),u=new G(n(new qi(l,32,.0155,14,!1)),i);u.castShadow=e,t.add(u);let d=new G(n(new dt(.026,.026,.062,20)),i);d.rotation.z=Math.PI/2,d.position.set(.02,1.86,.02),t.add(d);let h=new Gn([new C(-.12,1.89,-.03),new C(.02,1.86,.02),new C(.24,1.81,.11)]),f=new G(n(new qi(h,20,.0115,12,!1)),i);f.castShadow=e,t.add(f);let g=new G(n(new dt(.018,.018,.068,16)),s);g.rotation.z=Math.PI/2-.16,g.position.set(-.14,1.895,-.038),t.add(g);let _=new _t;_.position.set(.25,1.79,.12),_.rotation.z=-.14,_.rotation.x=.1,t.add(_);let m=n(new Mn({color:"#dfd6c7",roughness:.42,metalness:.02,transmission:.2,thickness:.12,clearcoat:.24,clearcoatRoughness:.28,emissive:new Ve("#ebd3ad"),emissiveIntensity:.16,side:Hn})),p=[new xe(.052,.115),new xe(.098,.108),new xe(.168,.032),new xe(.248,-.082),new xe(.308,-.185),new xe(.314,-.196),new xe(.302,-.198),new xe(.24,-.086),new xe(.16,.028),new xe(.09,.102)],M=new G(n(new vs(p,48)),m);M.castShadow=e,M.receiveShadow=e,_.add(M);let b=n(new je({color:"#f5ede0",roughness:.5,emissive:new Ve("#ffd99c"),emissiveIntensity:.42,side:Hn})),v=new G(n(new Xo(.288,.27,40,1,!0)),b);v.position.y=-.052,_.add(v);let w=[new xe(0,.136),new xe(.022,.136),new xe(.02,.118),new xe(.068,.115),new xe(.072,.106),new xe(0,.106)],x=new G(n(new vs(w,32)),i);_.add(x);let P=n(new je({color:"#fff6e4",roughness:.28,emissive:new Ve("#ffcb7d"),emissiveIntensity:.95})),S=new G(n(new Ai(.072,20,16)),P);S.scale.set(1,.88,1),S.position.set(0,-.055,0),_.add(S);let E=new _t;E.position.set(-.08,-.06,.06),_.add(E);let U=new G(n(new dt(.0042,.0042,.3,8)),i);U.position.y=-.15,E.add(U);let F=new G(n(new Ai(.019,14,12)),i);F.scale.set(.82,1.42,.82),F.position.y=-.31,E.add(F);let H=0;return{group:t,hitMeshes:[a,c,u,f,M,x,S,F],pullChain(){H=1},setLit({lampOn:Y=!0,evening:N=!1}){m.emissiveIntensity=Y?N?.46:.16:0,b.emissiveIntensity=Y?N?.95:.42:0,P.emissiveIntensity=Y?N?1.85:.95:0,P.color.set(Y?"#fff6e4":"#c8c4bc")},update({time:Y=0,dt:N=.016}){H=Math.max(0,H-N*2.2);let X=Math.sin(Y*14)*H*.2;E.rotation.z=X,E.position.y=-.06-Math.sin(H*Math.PI)*.048}}}function j0(n,e=!0,t=null){let i=new _t;i.name="studio-rubiks-cube";let s=.186,r=.1802,a=(s*2+r)/2,o=new _t;o.name="studio-rubiks-spinner",i.add(o);let c=new _t;c.position.y=a,o.add(c);let l=72,u=new Float32Array(l*3),d=new Float32Array(l*4),h=["#ffffff","#ffd23a","#e8352c","#ff8a1e","#22a35a","#2f6fe0"].map(L=>new Ve(L)),f=new Float32Array(l*3);for(let L=0;L<l;L++){let ne=L/l*Math.PI*2*3;d[L*4]=ne,d[L*4+1]=.55+L*.618%1*.65,d[L*4+2]=(L*.381+.2)%1*2-1,d[L*4+3]=.6+L*.754%1*.8;let ae=h[L%h.length];f[L*3]=ae.r,f[L*3+1]=ae.g,f[L*3+2]=ae.b}let g=n(new nn);g.setAttribute("position",new ft(u,3)),g.setAttribute("aSeed",new ft(d,4)),g.setAttribute("aColor",new ft(f,3));let _={uProgress:{value:0},uPixelRatio:{value:1}},m=n(new Vn({uniforms:_,transparent:!0,depthWrite:!1,blending:aa,blendEquation:Ui,blendSrc:jr,blendDst:ca,blendEquationAlpha:Ui,blendSrcAlpha:la,blendDstAlpha:Kr,vertexShader:`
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
    `})),p=new Vo(g,m);p.name="studio-rubiks-sparkles",p.frustumCulled=!1,p.visible=!1,p.renderOrder=6,i.add(p);let M=n(new je({color:"#181b22",roughness:.44,metalness:.68})),b=n(new je({color:"#c4a26a",roughness:.3,metalness:.85})),v=new _t;v.name="studio-rubiks-core";let w=new G(n(new Ai(.185,22,18)),M);v.add(w);let x=n(new dt(.022,.022,s*2.02,12)),P=n(new dt(.044,.044,.024,14));for(let L of[[0,0,0],[Math.PI/2,0,0],[0,0,Math.PI/2]]){let ne=new G(x,M);ne.rotation.set(L[0],L[1],L[2]),v.add(ne);for(let ae of[-1,1]){let we=new G(P,b);we.rotation.set(L[0],L[1],L[2]),L[0]!==0?we.position.z=ae*s*.62:L[2]!==0?we.position.x=ae*s*.62:we.position.y=ae*s*.62,v.add(we)}}c.add(v);let S=n(new Mn({color:"#14161b",bumpMap:t||null,bumpScale:t?.0012:0,roughness:.33,metalness:.04,clearcoat:.34,clearcoatRoughness:.26,reflectivity:.55})),E=n(new hn(r,r,r,4,.025)),U={white:"#f2f0e8",yellow:"#ecc014",red:"#bc2020",orange:"#e46012",green:"#14803a",blue:"#164fad"},F={};for(let[L,ne]of Object.entries(U))F[L]=n(new Mn({color:ne,bumpMap:t||null,bumpScale:t?7e-4:0,roughness:.16,metalness:.02,clearcoat:.94,clearcoatRoughness:.08,ior:1.52,reflectivity:.68}));let H=.144,Y=.0062,N=n(new hn(H,H,Y,3,.019)),X=n(new kt(H+.008,H+.008)),se=n(new je({color:"#0b0c10",roughness:.58,metalness:.06})),D=n(new Hr(.026,.0032,8,20)),re=n(new je({color:"#9aa3b2",roughness:.35,metalness:.55})),J=[{n:[0,1,0],color:"white"},{n:[0,-1,0],color:"yellow"},{n:[0,0,1],color:"red"},{n:[0,0,-1],color:"orange"},{n:[-1,0,0],color:"green"},{n:[1,0,0],color:"blue"}],Q=new _t;Q.name="studio-rubiks-cubies";let ie=new _t;ie.name="studio-rubiks-turn-pivot",c.add(Q),c.add(ie);let Ne=[],Fe=[],ht=[];for(let L=-1;L<=1;L++)for(let ne=-1;ne<=1;ne++)for(let ae=-1;ae<=1;ae++){if(L===0&&ne===0&&ae===0)continue;let we=new _t;we.name=`cubie-${L}_${ne}_${ae}`,we.position.set(L*s,ne*s,ae*s);let Ue={grid:[L,ne,ae],home:[L,ne,ae],node:we},rt=new G(E,S);rt.castShadow=e,rt.receiveShadow=e,rt.userData.cubieEntry=Ue,we.add(rt),Fe.push(rt);for(let Lt of J){let[Ut,Ft,Zt]=Lt.n;if(Ut*L+Ft*ne+Zt*ae<=0)continue;let Wt=new _t;Wt.position.set(Ut*(r/2),Ft*(r/2),Zt*(r/2)),Ut===1?Wt.rotation.y=Math.PI/2:Ut===-1?Wt.rotation.y=-Math.PI/2:Ft===1?Wt.rotation.x=-Math.PI/2:Ft===-1?Wt.rotation.x=Math.PI/2:Zt===-1&&(Wt.rotation.y=Math.PI);let rn=new G(X,se);rn.position.z=5e-4,Wt.add(rn);let ln=new G(N,F[Lt.color]);if(ln.position.z=Y*.42,ln.castShadow=e,ln.receiveShadow=e,ln.userData.cubieEntry=Ue,ln.userData.initialNormal=new C(Ut,Ft,Zt),ln.userData.color=Lt.color,Wt.add(ln),Fe.push(ln),ht.push(ln),L===0&&ne===1&&ae===0&&Lt.color==="white"){let jt=new G(D,re);jt.position.z=Y*.95,Wt.add(jt)}we.add(Wt)}Q.add(we),Ne.push(Ue)}let Ze=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],ct=["x","y","z"],ue=new wi,_e=new Nt,Te=new C,qe=new C;function ke([L,ne,ae],we,Ue){return we===0?[L,-Ue*ae,Ue*ne]:we===1?[Ue*ae,ne,-Ue*L]:[-Ue*ne,Ue*L,ae]}function tt(L,ne,ae){ue.setFromAxisAngle(Ze[ne],ae*(Math.PI/2));for(let we of L){we.grid=ke(we.grid,ne,ae),we.node.quaternion.premultiply(ue),_e.makeRotationFromQuaternion(we.node.quaternion);let Ue=_e.elements;for(let rt of[0,1,2,4,5,6,8,9,10])Ue[rt]=Math.round(Ue[rt]);we.node.quaternion.setFromRotationMatrix(_e),we.node.position.set(we.grid[0]*s,we.grid[1]*s,we.grid[2]*s)}}let Je=[];function ve(L,ne,ae){let we=Ne.filter(Ue=>Ue.grid[L]===ne);tt(we,L,ae),Je.push({axis:L,layer:ne,dir:ae})}ve(0,1,-1),ve(1,1,-1),ve(0,1,1),ve(2,1,-1),ve(1,1,1),ve(0,-1,1);let Ee=[{axis:1,layer:1,dir:-1},{axis:0,layer:1,dir:-1},{axis:2,layer:1,dir:-1},{axis:1,layer:1,dir:1},{axis:0,layer:-1,dir:1},{axis:2,layer:-1,dir:1},{axis:1,layer:-1,dir:1},{axis:0,layer:1,dir:1}],$=0,ye=[],Pe=[],De=null,Ke=0,Be={solving:!1,done:0,total:0,celebrate:0},it=0,B=0,He=.3,et=.11,R=32,y=new C,Z=new C,q=new C,ce=new C,Ae=new wi;function Re(){if(De||ye.length===0)return;let L=ye.shift(),ne=Ne.filter(ae=>ae.grid[L.axis]===L.layer);ie.rotation.set(0,0,0);for(let ae of ne)ie.add(ae.node);De={axis:L.axis,layer:L.layer,dir:L.dir,duration:L.duration||He,solve:!!L.solve,subset:ne,elapsed:0}}function j(){if(!De)return;let{subset:L,axis:ne,dir:ae}=De;for(let Ue of L)Q.add(Ue.node);ie.rotation.set(0,0,0),tt(L,ne,ae),c.position.y=a,c.rotation.set(0,0,0);let we=De.solve;De=null,we&&Be.solving&&(Be.done+=1,Be.done>=Be.total&&(Be.solving=!1,Je.length=0,Pe.length=0,it=o.rotation.y,B=Math.ceil(it/(Math.PI*2)+.75)*Math.PI*2,Be.celebrate=1e-6))}function pe(L,ne,ae,{record:we=!0,duration:Ue=He,log:rt=!0}={}){return Be.solving||Be.celebrate>0||ye.length>=R||![0,1,2].includes(L)||![-1,0,1].includes(ne)||ae!==1&&ae!==-1?!1:(ye.push({axis:L,layer:ne,dir:ae,duration:Ue}),rt&&Je.push({axis:L,layer:ne,dir:ae}),we&&(Pe.push({axis:L,layer:ne,dir:ae}),Pe.length>200&&Pe.shift(),Ke+=1),De||Re(),!0)}function k(L){let ne=Math.abs(L.x),ae=Math.abs(L.y),we=Math.abs(L.z);return ne>=ae&&ne>=we?{axis:0,sign:L.x>=0?1:-1,strength:ne}:ae>=ne&&ae>=we?{axis:1,sign:L.y>=0?1:-1,strength:ae}:{axis:2,sign:L.z>=0?1:-1,strength:we}}function he(L,ne){return c.updateWorldMatrix(!0,!1),ne.copy(L),c.worldToLocal(ne)}function fe(L,ne){return c.updateWorldMatrix(!0,!1),c.getWorldQuaternion(Ae),ne.copy(L).applyQuaternion(Ae.invert())}function Me(L,ne){return c.updateWorldMatrix(!0,!1),c.getWorldQuaternion(Ae),ne.copy(L).applyQuaternion(Ae)}function de(L){if(L?.object?.userData?.initialNormal&&L.object.userData.cubieEntry&&!De){qe.copy(L.object.userData.initialNormal).applyQuaternion(L.object.userData.cubieEntry.node.quaternion);let{axis:ae,sign:we}=k(qe),Ue=L.altKey?we:-we;return{axis:ae,layer:we,dir:Ue}}if(L?.point){he(L.point,Te);let{axis:ae,sign:we}=k(Te),Ue=L.altKey?we:-we;return{axis:ae,layer:we,dir:Ue}}let ne=Ee[$%Ee.length];return $+=1,ne}function ge(L,ne,ae=null){he(L,Te);let we=k(Te),Ue=new C;if(Ue.setComponent(we.axis,we.sign),he(ne,Z),q.copy(Z).sub(Te),q.addScaledVector(Ue,-q.dot(Ue)),q.length()<s*.12)return null;let rt=k(q);if(rt.axis===we.axis)return null;let Lt=new C;Lt.setComponent(rt.axis,rt.sign),ce.crossVectors(Ue,Lt);let Ut=k(ce),Ft=ae?.userData?.cubieEntry||null,Zt=Ft?Ft.grid[Ut.axis]:Math.max(-1,Math.min(1,Math.round(Te.getComponent(Ut.axis)/s)));return{axis:Ut.axis,layer:Zt,dir:Ut.sign}}function Le(){let L=new Map;for(let ne of ht){qe.copy(ne.userData.initialNormal).applyQuaternion(ne.userData.cubieEntry.node.quaternion);let{axis:ae,sign:we}=k(qe),Ue=`${ae}:${we}`,rt=L.get(Ue);if(rt&&rt!==ne.userData.color)return!1;L.set(Ue,ne.userData.color)}return L.size===6}function I(){for(;De;)j(),Re();ye.length=0,Pe.length=0,Je.length=0,Ke=0,Be.solving=!1,Be.done=0,Be.total=0,Be.celebrate=0,o.rotation.set(0,0,0),o.position.y=0,p.visible=!1;for(let L of Ne)Q.add(L.node),L.grid=[...L.home],L.node.quaternion.identity(),L.node.position.set(L.grid[0]*s,L.grid[1]*s,L.grid[2]*s);ie.rotation.set(0,0,0),c.position.y=a,c.rotation.set(0,0,0)}function Se(){let L=[];for(let ae=Je.length-1;ae>=0;ae-=1){let we=Je[ae],Ue={axis:we.axis,layer:we.layer,q:-we.dir},rt=L[L.length-1];rt&&rt.axis===Ue.axis&&rt.layer===Ue.layer?(rt.q=((rt.q+Ue.q)%4+4)%4,rt.q===3&&(rt.q=-1),rt.q===0&&L.pop()):L.push(Ue)}let ne=[];for(let ae of L)ae.q===2?ne.push({axis:ae.axis,layer:ae.layer,dir:1},{axis:ae.axis,layer:ae.layer,dir:1}):ne.push({axis:ae.axis,layer:ae.layer,dir:ae.q>0?1:-1});return ne}function le(){if(Be.solving||Be.celebrate>0)return!1;for(;De;)j(),Re();ye.length=0;let L=Se();if(!L.length)return Je.length=0,Pe.length=0,Le()?(it=o.rotation.y,B=Math.ceil(it/(Math.PI*2)+.75)*Math.PI*2,Be.celebrate=1e-6,!0):!1;let ne=Math.max(.085,Math.min(.24,5.2/L.length));for(let ae of L)ye.push({...ae,duration:ne,solve:!0});return Be.solving=!0,Be.done=0,Be.total=L.length,Re(),!0}let Ce=7;function Ie(){return Ce=(Ce*1103515245+12345)%2147483648,Ce/2147483648}return{group:i,assembly:c,turnPivot:ie,hitMeshes:Fe,cubieCount:Ne.length,pitch:s,halfHeight:a,isTwisting:()=>!!(De||ye.length>0||Be.solving||Be.celebrate>0),getSolveProgress:()=>({solving:Be.solving,done:Be.done,total:Be.total,celebrating:Be.celebrate>0}),solve:le,isSolved:Le,getMoveCount:()=>Ke,getCubieGrids:()=>Ne.map(L=>[...L.grid]),getCenterWorld(L=new C){return c.updateWorldMatrix(!0,!1),c.getWorldPosition(L)},faceNormalWorldAt(L,ne=new C){he(L,Te);let{axis:ae,sign:we}=k(Te);return y.set(0,0,0).setComponent(ae,we),Me(y,ne).normalize()},twist(L=null){let ne=de(L);return pe(ne.axis,ne.layer,ne.dir)},twistMove(L,ne,ae){return pe(L,ne,ae)},twistFromDrag(L,ne,ae=null){let we=ge(L,ne,ae);return we?pe(we.axis,we.layer,we.dir):!1},resolveDragMove:ge,twistNotation(L,ne=!1,ae=null){let we=String(L||"").toUpperCase(),Ue={R:new C(1,0,0),L:new C(-1,0,0),U:new C(0,1,0),D:new C(0,-1,0),F:new C(0,0,1),B:new C(0,0,-1)}[we];if(!Ue)return!1;let rt=ae?Ue.clone().applyQuaternion(ae):Ue.clone();fe(rt,y);let{axis:Lt,sign:Ut}=k(y),Ft=(ne?1:-1)*Ut;return pe(Lt,Ut,Ft)},undo(){let L=Pe.pop();if(!L)return!1;if(ye.length>=R)return Pe.push(L),!1;Ke=Math.max(0,Ke-1);let ne=pe(L.axis,L.layer,-L.dir,{record:!1,log:!1});return ne&&Je.pop(),ne},scramble(L=20){if(De||ye.length||Be.solving||Be.celebrate>0)return!1;Pe.length=0,Ke=0;let ne=-1;for(let ae=0;ae<L;ae+=1){let we=Math.floor(Ie()*3);we===ne&&(we=(we+1+Math.floor(Ie()*2))%3),ne=we;let Ue=Ie()<.5?-1:1,rt=Ie()<.5?-1:1;pe(we,Ue,rt,{record:!1,duration:et})}return!0},reset:I,update({dt:L=1/60,instant:ne=!1}={}){if(!De&&ye.length>0&&Re(),Be.solving&&!ne&&(o.rotation.y+=L*.85,o.position.y=Math.min(.06,o.position.y+L*.25)),Be.celebrate>0)if(ne)Be.celebrate=0,o.rotation.y=0,o.position.y=0,p.visible=!1;else{Be.celebrate=Math.min(1,Be.celebrate+L/1.25);let Ut=Be.celebrate;p.visible=Ut<1,_.uProgress.value=Ut;let Ft=1-Math.pow(1-Ut,3);o.rotation.y=it+(B-it)*Ft,o.position.y=.06*(1-Ut)+Math.sin(Ut*Math.PI)*.16,Ut>=1&&(Be.celebrate=0,o.rotation.y=0,o.position.y=0,p.visible=!1)}if(!De)return;if(ne){for(;De;)j(),Re();return}De.elapsed+=Math.max(0,L);let ae=Math.min(1,De.elapsed/De.duration),we=1-Math.pow(1-ae,3),Ue=Math.sin(ae*Math.PI)*Math.sin(ae*Math.PI*2)*.042*(1-ae),rt=De.dir*(Math.PI/2)*(we+Ue);ie.rotation.set(0,0,0),ie.rotation[ct[De.axis]]=rt;let Lt=Math.sin(ae*Math.PI);c.position.y=a+Lt*.008,c.rotation.z=Lt*De.dir*.01,ae>=1&&(j(),Re())}}}var vt=1024,Bs=vt*.5,Rd=207,Pd=213,Cd=222,Id=71;function ao(n){return n<=0?0:n>=255?255:n+.5|0}function Ld(n,e,t){let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}function Q0(n,e,t,i,s,r,a,o,c=48){let l=2/r,u=a*Math.PI/180,d=o*Math.PI/180;n.beginPath();for(let h=0;h<=c;h+=1){let f=u+(d-u)*h/c,g=Math.cos(f),_=Math.sin(f),m=e+Math.sign(g)*Math.pow(Math.abs(g),l)*i,p=t+Math.sign(_)*Math.pow(Math.abs(_),l)*s;h===0?n.moveTo(m,p):n.lineTo(m,p)}}function qM(n,e,t,i,s,r){let a=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+a,t),n.lineTo(e+i-a,t),n.quadraticCurveTo(e+i,t,e+i,t+a),n.lineTo(e+i,t+s-a),n.quadraticCurveTo(e+i,t+s,e+i-a,t+s),n.lineTo(e+a,t+s),n.quadraticCurveTo(e,t+s,e,t+s-a),n.lineTo(e,t+a),n.quadraticCurveTo(e,t,e+a,t),n.closePath()}function YM(n,e,t,i){n.save(),e.save(),n.lineCap="round",n.lineJoin="round",e.lineCap="round",e.lineJoin="round";let s=218,r=208,a=4.2;n.strokeStyle="rgba(255, 255, 255, 0.88)",n.lineWidth=2.9;for(let[c,l]of[[11.5,78.5],[101.5,168.5],[191.5,258.5],[281.5,348.5]])Q0(n,t,i,s,r,a,c,l,52),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.42)",n.lineWidth=1.65;for(let c of[45,135,225,315])Q0(n,t,i,s+11,r+11,a,c-14,c+14,24),n.stroke();let o=174;n.strokeStyle="rgba(255, 255, 255, 0.72)",n.lineWidth=2.1;for(let[c,l]of[[10,40.5],[49.5,80],[100,130.5],[139.5,170],[190,220.5],[229.5,260],[280,310.5],[319.5,350]])n.beginPath(),n.arc(t,i,o,c*Math.PI/180,l*Math.PI/180),n.stroke();n.fillStyle="rgba(255, 255, 255, 0.72)";for(let c of[45,135,225,315]){let l=c*Math.PI/180;n.beginPath(),n.arc(t+Math.cos(l)*o,i+Math.sin(l)*o,2.1,0,Math.PI*2),n.fill()}for(let c of[-90,90])for(let l=-28;l<=28;l+=4){let u=Math.abs(l);if(u<=6)continue;let d=u===12||u===24,h=d?183.5:186,f=d?196:193,g=(c+l)*Math.PI/180;n.strokeStyle=d?"rgba(255, 255, 255, 0.66)":"rgba(255, 255, 255, 0.44)",n.lineWidth=d?1.65:1.25,n.beginPath(),n.moveTo(t+Math.cos(g)*h,i+Math.sin(g)*h),n.lineTo(t+Math.cos(g)*f,i+Math.sin(g)*f),n.stroke()}for(let c of[-1,1]){let l=i+c*r;n.strokeStyle="rgba(255, 255, 255, 0.86)",n.lineWidth=1.95,n.beginPath(),n.moveTo(t,l-10.5),n.lineTo(t+3.9,l),n.lineTo(t,l+10.5),n.lineTo(t-3.9,l),n.closePath(),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.60)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t,i+c*174),n.lineTo(t,i+c*187),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.82)",e.beginPath(),e.arc(t,l,2,0,Math.PI*2),e.fill()}for(let c of[-1,1]){let l=t+c*s;n.strokeStyle="rgba(255, 255, 255, 0.84)",n.lineWidth=1.95,n.beginPath(),n.moveTo(l-10.5,i),n.lineTo(l,i-3.7),n.lineTo(l+10.5,i),n.lineTo(l,i+3.7),n.closePath(),n.stroke(),e.fillStyle="rgba(255, 255, 255, 0.78)",e.beginPath(),e.arc(l,i,1.95,0,Math.PI*2),e.fill(),n.strokeStyle="rgba(255, 255, 255, 0.58)",n.lineWidth=1.5,n.beginPath(),n.moveTo(t+c*174,i),n.lineTo(t+c*187,i),n.stroke();let u=n.createLinearGradient(t+c*236,i,t+c*304,i);u.addColorStop(0,"rgba(255, 255, 255, 0.76)"),u.addColorStop(1,"rgba(255, 255, 255, 0.56)"),n.strokeStyle=u,n.lineWidth=2.15,n.beginPath(),n.moveTo(t+c*236,i),n.lineTo(t+c*304,i),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.46)",n.lineWidth=1.35;for(let M of[262,286])n.beginPath(),n.moveTo(t+c*M,i-4.6),n.lineTo(t+c*M,i+4.6),n.stroke();let d=t+c*316;n.strokeStyle="rgba(255, 255, 255, 0.56)",n.lineWidth=1.5,n.beginPath(),n.arc(d,i,5.8,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.80)",n.beginPath(),n.arc(d,i,2.2,0,Math.PI*2),n.fill();let h=n.createLinearGradient(t+c*328,i,t+c*454,i);h.addColorStop(0,"rgba(255, 255, 255, 0.54)"),h.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),h.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=h,n.lineWidth=1.65,n.beginPath(),n.moveTo(t+c*328,i),n.lineTo(t+c*454,i),n.stroke();let f=t+c*470,g=238,_=c>0?Math.PI:0,m=16*Math.PI/180,p=n.createLinearGradient(t+c*232,i-70,t+c*232,i+70);p.addColorStop(0,"rgba(255, 255, 255, 0)"),p.addColorStop(.28,"rgba(255, 255, 255, 0.44)"),p.addColorStop(.5,"rgba(255, 255, 255, 0.18)"),p.addColorStop(.72,"rgba(255, 255, 255, 0.44)"),p.addColorStop(1,"rgba(255, 255, 255, 0)"),n.strokeStyle=p,n.lineWidth=1.65,n.beginPath(),n.arc(f,i,g,_-m,_+m),n.stroke()}e.restore(),n.restore()}function $M(n,e,t,i,s,r){if(n.save(),e.save(),t.save(),i==="zh"){let a='500 158px "Songti SC", "STSong", "STKaiti", "Noto Serif CJK SC", serif';e.font=a,n.font=a,e.textAlign="center",n.textAlign="center",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let o=e.measureText("\u5510"),c=o.actualBoundingBoxAscent||122,l=o.actualBoundingBoxDescent||26,u=s-5,d=r-2+(c-l)*.5;n.strokeStyle="rgba(255, 255, 255, 0.94)",n.lineJoin="round",n.lineCap="round",n.lineWidth=5.2,n.strokeText("\u5510",u,d),e.fillStyle="#ffffff",e.strokeStyle="#ffffff",e.lineJoin="round",e.lineWidth=.95,e.fillText("\u5510",u,d),e.strokeText("\u5510",u,d),n.strokeStyle="rgba(255, 255, 255, 0.50)",n.lineWidth=1.5;for(let p of[-1,1])n.beginPath(),n.moveTo(s+p*11,r+104),n.lineTo(s+p*44,r+104),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,r+100.8),t.lineTo(s+3.2,r+104),t.lineTo(s,r+107.2),t.lineTo(s-3.2,r+104),t.closePath(),t.fill();let h=30,f=s+82,g=r+46;n.strokeStyle="rgba(255, 255, 255, 0.74)",n.lineWidth=1.75,qM(n,f,g,h,h,5.2),n.stroke();let _=f+h*.5,m=g+h*.5;n.strokeStyle="rgba(255, 255, 255, 0.62)",n.lineWidth=1.4,n.lineCap="square",n.beginPath(),n.moveTo(_,m-8.5),n.lineTo(_,m+8.5),n.moveTo(_-7.5,m-5.2),n.lineTo(_+7.5,m-5.2),n.moveTo(_-6.2,m),n.lineTo(_+6.2,m),n.moveTo(_-5.8,m+4.8),n.lineTo(_+5.8,m+4.8),n.moveTo(_-5.8,m+4.8),n.lineTo(_-5.8,m+8.5),n.moveTo(_+5.8,m+4.8),n.lineTo(_+5.8,m+8.5),n.stroke()}else{let a='500 124px "Sitka Text", "Didot", "Bodoni 72", "Iowan Old Style", "Palatino", Georgia, serif';e.font=a,n.font=a,e.textAlign="left",n.textAlign="left",e.textBaseline="alphabetic",n.textBaseline="alphabetic";let o=["T","a","n","g"],c=[-3.2,4.6,4.2,0],l=o.map(b=>e.measureText(b).width),u=l.reduce((b,v)=>b+v,0)+c.slice(0,3).reduce((b,v)=>b+v,0),d=e.measureText("T"),h=e.measureText("g"),f=d.actualBoundingBoxAscent||86,g=h.actualBoundingBoxDescent||27,_=r+f*.34-g*.08,m=s-u*.5;n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineJoin="round",n.lineCap="round",n.lineWidth=4.4,e.fillStyle="#ffffff";for(let b=0;b<o.length;b+=1)n.strokeText(o[b],m,_),e.fillText(o[b],m,_),m+=l[b]+c[b];let p=Math.max(r+92,_+g+24);n.strokeStyle="rgba(255, 255, 255, 0.52)",n.lineWidth=1.5;for(let b of[-1,1])n.beginPath(),n.moveTo(s+b*10,p),n.lineTo(s+b*46,p),n.stroke();t.fillStyle="rgba(255, 255, 255, 0.82)",t.beginPath(),t.moveTo(s,p-3.2),t.lineTo(s+3.2,p),t.lineTo(s,p+3.2),t.lineTo(s-3.2,p),t.closePath(),t.fill();let M=r-98;n.strokeStyle="rgba(255, 255, 255, 0.44)",n.lineWidth=1.45,n.beginPath(),n.moveTo(s-16,M+3),n.lineTo(s,M-1.8),n.lineTo(s+16,M+3),n.stroke()}t.restore(),e.restore(),n.restore()}function em(n,e,t,i){for(let s=0;s<i;s+=1){let r=s*i;for(let a=0;a<i;a+=1){let o=a>1?a-2:0,c=a>0?a-1:0,l=a<i-1?a+1:i-1,u=a<i-2?a+2:i-1;e[r+a]=(n[r+o]+2*n[r+c]+2*n[r+a]+2*n[r+l]+n[r+u])*.125}}for(let s=0;s<i;s+=1){let r=(s>1?s-2:0)*i,a=(s>0?s-1:0)*i,o=s*i,c=(s<i-1?s+1:i-1)*i,l=(s<i-2?s+2:i-1)*i;for(let u=0;u<i;u+=1)t[o+u]=(e[r+u]+2*e[a+u]+2*e[o+u]+2*e[c+u]+e[l+u])*.125}}function Dd(n,e){return n.wrapS=ai,n.wrapT=ai,n.minFilter=Fi,n.magFilter=Sn,n.anisotropy=8,e&&(n.colorSpace=Vt),n.needsUpdate=!0,n}function ZM(n,e){let t=document.createElement("canvas");t.width=vt,t.height=vt;let i=t.getContext("2d",{willReadFrequently:!0}),s=document.createElement("canvas");s.width=vt,s.height=vt;let r=s.getContext("2d",{willReadFrequently:!0}),a=document.createElement("canvas");a.width=vt,a.height=vt;let o=a.getContext("2d",{willReadFrequently:!0});if(!i||!r||!o)return null;i.clearRect(0,0,vt,vt),r.clearRect(0,0,vt,vt),o.clearRect(0,0,vt,vt),YM(i,o,Bs,Bs),$M(i,r,o,n,Bs,Bs);let c=i.getImageData(0,0,vt,vt).data,l=r.getImageData(0,0,vt,vt).data,u=o.getImageData(0,0,vt,vt).data,d=vt*vt,h=new Float32Array(d),f=new Float32Array(d),g=new Float32Array(d),_=new Float32Array(d),m=new Float32Array(d),p=new Float32Array(d);for(let N=0;N<d;N+=1){let X=N*4,se=Math.min(1,(l[X+3]+u[X+3])/255),D=Math.max(0,c[X+3]/255-se*.9);h[N]=D,f[N]=se}em(h,m,g,vt),em(f,m,_,vt);for(let N=0;N<vt;N+=1){let X=N-Bs,se=N*vt;for(let D=0;D<vt;D+=1){let re=D-Bs,J=se+D,Q=Math.hypot(re,X),ie=(1-Ld(140,232,Q))*3.8,Ne=h[J]*.62+g[J]*.38,Fe=f[J]*.56+_[J]*.44,ht=Math.max(0,_[J]-f[J]*.84)*.65,Ze=128-ie-Math.min(1,Ne+ht)*72+Fe*85;p[J]=Math.max(55,Math.min(215,Ze))}}let M=document.createElement("canvas");M.width=vt,M.height=vt;let b=M.getContext("2d"),v=document.createElement("canvas");v.width=vt,v.height=vt;let w=v.getContext("2d"),x=document.createElement("canvas");x.width=vt,x.height=vt;let P=x.getContext("2d");if(!b||!w||!P)return null;let S=b.createImageData(vt,vt),E=w.createImageData(vt,vt),U=P.createImageData(vt,vt),F=S.data,H=E.data,Y=U.data;for(let N=0;N<vt;N+=1){let X=N-Bs,se=N>0?N-1:0,D=N<vt-1?N+1:vt-1,re=N*vt,J=X/180;for(let Q=0;Q<vt;Q+=1){let ie=Q-Bs,Ne=Q>0?Q-1:0,Fe=Q<vt-1?Q+1:vt-1,ht=re+Q,Ze=ht*4,ct=Math.hypot(ie,X),ue=1-Ld(408,486,ct),_e=p[ht],Te=p[D*vt+Fe]-p[se*vt+Ne],qe=Math.min(1,Math.hypot(p[re+Fe]-p[re+Ne],p[D*vt+Q]-p[se*vt+Q])/36),ke=Math.min(1,h[ht]*.72+g[ht]*.56),tt=f[ht],Je=u[Ze+3]/255,ve=Math.min(1,Math.max(ke*1.12,_[ht]*1.2,tt,qe)),Ee=Math.sin(Q*127.1+N*311.7)*43758.5453,$=(Ee-Math.floor(Ee)-.5)*2.6*Math.max(ke,tt*.5),ye=Rd,Pe=Pd,De=Cd;if(ke>.001&&(ye-=ke*34-$,Pe-=ke*32-$,De-=ke*27-$),tt>.001){let R=Math.sin(J*1.6)*3.8;ye-=tt*(44+R)-Je*26-$,Pe-=tt*(42+R)-Je*25.5-$,De-=tt*(37+R)-Je*23.5-$}if(Te<0){let R=Math.min(.38,-Te/42*.38);ye+=(102-ye)*R,Pe+=(112-Pe)*R,De+=(128-De)*R}else if(Te>0){let R=Math.min(.62,Te/38*.62);ye+=(255-ye)*R,Pe+=(255-Pe)*R,De+=(255-De)*R}F[Ze]=ao(Rd+(ye-Rd)*ue),F[Ze+1]=ao(Pd+(Pe-Pd)*ue),F[Ze+2]=ao(Cd+(De-Cd)*ue);let Ke=(1-Ld(155,245,ct))*.16,Be=Math.min(1,ve*.98+Ke)*ue;F[Ze+3]=ao(Be*255);let it=128+(_e-128)*ue,B=ao(it);H[Ze]=B,H[Ze+1]=B,H[Ze+2]=B,H[Ze+3]=255;let He=Id+ke*86+tt*28-Je*34-qe*42;He=Math.max(38,Math.min(156,He));let et=ao(Id+(He-Id)*ue);Y[Ze]=et,Y[Ze+1]=et,Y[Ze+2]=et,Y[Ze+3]=255}}return b.putImageData(S,0,0),w.putImageData(E,0,0),P.putImageData(U,0,0),{map:Dd(e(new Tn(M)),!0),bumpMap:Dd(e(new Tn(v)),!1),roughnessMap:Dd(e(new Tn(x)),!1)}}function tm({track:n=o=>o,hasBrowserDom:e=typeof document<"u",initialLanguage:t="en",lidCenterY:i=1.02,lidThick:s=.022,lidOuterOffset:r=.0063,onTextureLoad:a=()=>{}}={}){let o=t==="zh"?"zh":"en",c=new _t;c.name="studio-lid-emblem",c.position.set(0,i,-s-r);let l=e?ZM("en",n):null,u=n(new je({color:l?"#ffffff":"#cfd5de",map:l?l.map:null,bumpMap:l?l.bumpMap:null,bumpScale:.0052,roughnessMap:l?l.roughnessMap:null,roughness:l?1:.28,metalness:.8,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),d=new G(n(new kt(1.18,1.18)),u);d.name="studio-lid-crest-face",d.rotation.x=Math.PI,d.position.z=0,d.receiveShadow=!0,c.add(d);function h(g){o=g==="zh"?"zh":"en"}function f(){return o}return{lidEmblemGroup:c,lidCrestFace:d,hitMeshes:[d],setLanguage:h,getLanguage:f}}var Dn='"Songti SC", "STSong", "Noto Serif CJK SC", "STKaiti", serif',im='"STKaiti", "Kaiti SC", "Songti SC", "STSong", "Noto Serif CJK SC", serif',nm='"Baskerville", "Palatino Linotype", "Georgia", '+Dn,sm=[{id:"su-lv-zhi-wang",column:"literature",title:"\u7D20\u5C65\u4E4B\u5F80",subtitle:"\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91",author:"\u6728\u5FC3",publisher:"\u5E7F\u897F\u5E08\u8303\u5927\u5B66\u51FA\u7248\u793E \xB7 \u7406\u60F3\u56FD",year:"2007",pages:205,url:"https://book.douban.com/subject/1949679/",dimensions:{thickness:.28,height:2.18,depth:1.56},binding:{coverColor:"#eae3d2",backColor:"#e5ddca",spineColor:"#e7dfd0",pageTint:"#f7f2e7",headbandColors:["#8c7b65","#f5f0e6"],roughness:.84,metalness:.02,raisedBands:0},palette:{primary:"#eae3d2",secondary:"#fbf8f1",accent:"#8c7b65",ink:"#26231f"}},{id:"qiong-mei-ka-sui-xiang-lu",column:"literature",title:"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",subtitle:"\u6728\u5FC3\u4F5C\u54C1 \xB7 \u6563\u6587\u5C0F\u8BF4\u7CFB\u5217",author:"\u6728\u5FC3",publisher:"\u4E0A\u6D77\u4E09\u8054\u4E66\u5E97 \xB7 \u7406\u60F3\u56FD",year:"2020",pages:160,url:"https://zh.wikipedia.org/wiki/%E7%90%BC%E7%BE%8E%E5%8D%A1%E9%9A%8F%E6%83%B3%E5%BD%95",dimensions:{thickness:.25,height:2.18,depth:1.56},binding:{coverColor:"#2e4337",backColor:"#293c31",spineColor:"#2c4034",pageTint:"#f5efe2",headbandColors:["#d6ccb8","#2e4337"],roughness:.78,metalness:.05,raisedBands:0},palette:{primary:"#2e4337",secondary:"#223329",accent:"#e8e2d4",ink:"#e8e2d4"}},{id:"man-man-zou-xin-shang-a",column:"literature",title:"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",subtitle:"\u6731\u5149\u6F5C\u6563\u6587\u96C6",author:"\u6731\u5149\u6F5C",publisher:"\u4E2D\u56FD\u753B\u62A5\u51FA\u7248\u793E",year:"2015",pages:324,url:"https://zh.wikipedia.org/wiki/%E8%B0%88%E7%BE%8E",dimensions:{thickness:.36,height:2.22,depth:1.6},binding:{coverColor:"#f3efe6",backColor:"#ede8dc",spineColor:"#f1ede3",pageTint:"#f8f4ea",headbandColors:["#5b7065","#f3efe6"],roughness:.82,metalness:.01,raisedBands:0},palette:{primary:"#f3efe6",secondary:"#5b7065",accent:"#b63b2e",ink:"#262927"}},{id:"xiao-wang-zi",column:"literature",title:"\u5C0F\u738B\u5B50",subtitle:"Le Petit Prince \xB7 \u9A6C\u632F\u9A8B\u8BD1",author:"[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC",publisher:"\u4EBA\u6C11\u6587\u5B66\u51FA\u7248\u793E",year:"2003",pages:106,url:"https://book.douban.com/subject/1084336/",dimensions:{thickness:.22,height:2.14,depth:1.54},binding:{coverColor:"#436e99",backColor:"#385f86",spineColor:"#3d668f",pageTint:"#faf6ec",headbandColors:["#f2c94c","#436e99"],roughness:.74,metalness:.03,raisedBands:0},palette:{primary:"#436e99",secondary:"#294a6e",accent:"#f2c94c",ink:"#faf6ec"}},{id:"fa-lv-de-bei-lun",column:"literature",title:"\u6CD5\u5F8B\u7684\u6096\u8BBA",subtitle:"The Paradox of Law",author:"\u7F57\u7FD4",publisher:"\u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E \xB7 \u679C\u9EA6\u6587\u5316",year:"2023",pages:254,url:"https://www.goodreads.com/book/show/203774224",dimensions:{thickness:.32,height:2.38,depth:1.72},binding:{coverColor:"#1b3b42",backColor:"#163137",spineColor:"#19363d",pageTint:"#f4f2eb",headbandColors:["#c8a464","#1b3b42"],roughness:.68,metalness:.08,raisedBands:0},palette:{primary:"#1b3b42",secondary:"#132a30",accent:"#c8a464",ink:"#f0f3f2"}},{id:"huo-zhe",column:"literature",title:"\u6D3B\u7740",subtitle:"\u7CBE\u88C5\u7EAA\u5FF5\u7248",author:"\u4F59\u534E",publisher:"\u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E \xB7 \u65B0\u7ECF\u5178",year:"2017",pages:216,url:"https://book.douban.com/subject/4913064/",dimensions:{thickness:.29,height:2.2,depth:1.56},binding:{coverColor:"#181718",backColor:"#151415",spineColor:"#171617",pageTint:"#f5efe3",headbandColors:["#a82420","#d4af37"],roughness:.76,metalness:.1,raisedBands:0},palette:{primary:"#181718",secondary:"#232021",accent:"#d4af37",ink:"#a82420"}}];function rh(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var an=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`};function lo(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,c]of r)a.addColorStop(o,c);return a}function Os(n,e,t,i,s,r={}){let{step:a=4,alpha:o=.045,light:c="#ffffff",dark:l="#000000",bumpAmp:u=7,slubs:d=36}=r,h=rh(s);n.save();for(let f=0;f<i;f+=a)n.fillStyle=f/a%2===0?c:l,n.globalAlpha=o*(.7+h()*.6),n.fillRect(0,f,t,1.2);for(let f=0;f<t;f+=a)n.fillStyle=f/a%2===0?l:c,n.globalAlpha=o*(.65+h()*.55),n.fillRect(f,0,1.2,i);for(let f=0;f<d;f++){n.fillStyle=h()>.45?c:l,n.globalAlpha=o*1.4;let g=h()>.35;n.fillRect(h()*t,h()*i,g?14+h()*34:1.5,g?1.5:14+h()*34)}if(n.restore(),e){e.save();for(let f=0;f<i;f+=a)e.fillStyle=an(128+(f/a%2===0?1:-1)*u*(.75+h()*.4)),e.fillRect(0,f,t,1.4);for(let f=0;f<t;f+=a)e.fillStyle=an(128+(f/a%2===0?-1:1)*u*.7),e.globalAlpha=.55,e.fillRect(f,0,1.4,i);e.restore()}}function sh(n,e,t,i,s,r="#cbbda4",a=!1){let o=rh(s);n.save();for(let c=0;c<(a?220:160);c++){let l=o()*t,u=o()*i;if(a)n.fillStyle=o()>.5?"#ffffff":"#0b1e33",n.globalAlpha=.022+o()*.025,n.beginPath(),n.arc(l,u,4+o()*14,0,Math.PI*2),n.fill();else{n.strokeStyle=r,n.globalAlpha=.08+o()*.12,n.lineWidth=.7+o()*.9;let d=o()*Math.PI*2,h=8+o()*24;n.beginPath(),n.moveTo(l,u),n.quadraticCurveTo(l+Math.cos(d+.4)*h*.5,u+Math.sin(d+.4)*h*.5,l+Math.cos(d)*h,u+Math.sin(d)*h),n.stroke()}}if(n.restore(),e){e.save();for(let c=0;c<260;c++)e.fillStyle=an(128+(o()-.5)*(a?22:12)),e.globalAlpha=.35,e.beginPath(),e.arc(o()*t,o()*i,a?3+o()*8:1.5+o()*4,0,Math.PI*2),e.fill();e.restore()}}function Nd(n,e,t,i,s,r,a,o=92){n.save(),a&&(n.fillStyle=a,n.fillRect(t,i,s,r)),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=1.6,n.strokeRect(t,i,s,r),n.strokeStyle="rgba(255,255,255,0.24)",n.lineWidth=1.1,n.strokeRect(t+1.5,i+1.5,s-3,r-3),n.restore(),e&&(e.fillStyle=an(o-14),e.fillRect(t-2,i-2,s+4,r+4),e.fillStyle=an(o),e.fillRect(t+1,i+1,s-2,r-2))}function Ss(n,e,t,i,s,r=.24,a=.16,o=84){n.fillStyle=`rgba(0,0,0,${r})`,n.fillRect(t,s,i-t,2.2),n.fillStyle=`rgba(255,255,255,${a})`,n.fillRect(t,s+2.2,i-t,1.4),e&&(e.fillStyle=an(o),e.fillRect(t,s-.5,i-t,3.5))}function Wn(n,e,t,i,s,r,a={}){let{color:o="#222222",fontFamily:c=Dn,weight:l="600",step:u=r*1.14,bumpHeight:d=null}=a,h=s;for(let f of Array.from(t)){let g=f==="\uFF0C"||f==="\u3001"||f==="\u3002",_=f==="["||f==="\uFF3B",m=f==="]"||f==="\uFF3D",p=_||m,M=g?r*.72:p?r*.76:r,b=g?r*.3:0,v=g?-r*.22:0,w=(x,P)=>{x.save(),x.fillStyle=P,x.font=`${l} ${Math.round(M)}px ${c}`,x.textAlign="center",x.textBaseline="middle",p?(x.translate(i,h),x.rotate(Math.PI/2),x.fillText(_?"[":"]",0,0)):x.fillText(f,i+b,h+v),x.restore()};w(n,o),e&&d!==null&&w(e,an(d)),h+=g?u*.52:p?u*.68:u}return h}function co(n,e,t,i,s,r,a="#b63b2e",o="#f6efe4",c=!0){let l=s/2;n.save(),n.fillStyle=c?a:o,n.fillRect(t-l,i-l,s,s),n.strokeStyle=a,n.lineWidth=Math.max(2,s*.07),n.strokeRect(t-l+1.5,i-l+1.5,s-3,s-3),n.fillStyle=c?o:a,n.font=`700 ${Math.round(s*(r.length>2?.34:.42))}px ${Dn}`,n.textAlign="center",n.textBaseline="middle",r.length===2?(n.fillText(r[0],t,i-s*.21),n.fillText(r[1],t,i+s*.23)):r.length===3?(n.fillText(r[0],t,i-s*.27),n.fillText(r[1],t-s*.2,i+s*.18),n.fillText(r[2],t+s*.2,i+s*.18)):n.fillText(r.slice(0,2),t,i),n.restore(),e&&(e.fillStyle=an(158),e.fillRect(t-l,i-l,s,s))}function ih(n,e,t,i,s,r="#f2c94c",a=186){let o=c=>{c.beginPath();for(let l=0;l<8;l++){let u=l*Math.PI/4-Math.PI/2,d=l%2===0?s:s*.26,h=t+Math.cos(u)*d,f=i+Math.sin(u)*d;l===0?c.moveTo(h,f):c.lineTo(h,f)}c.closePath()};n.save(),n.fillStyle=r,o(n),n.fill(),n.restore(),e&&a&&(e.save(),e.fillStyle=an(a),o(e),e.fill(),e.restore())}function rm(n,e,t,i,s,r,a=2.4,o=194){let c=(l,u)=>{l.save(),l.translate(t,i),l.strokeStyle=u,l.lineWidth=a,l.lineJoin="round";for(let d=0;d<3;d++)l.save(),l.rotate(d*Math.PI*2/3),l.beginPath(),l.moveTo(0,-s),l.lineTo(s*.866,s*.5),l.lineTo(s*.52,s*.5),l.lineTo(0,-s*.38),l.lineTo(-s*.26,s*.08),l.lineTo(-s*.44,-s*.22),l.closePath(),l.stroke(),l.restore();l.beginPath(),l.moveTo(0,-s*.28),l.lineTo(0,s*.34),l.moveTo(-s*.34,-s*.06),l.lineTo(s*.34,-s*.06),l.moveTo(-s*.34,-s*.06),l.lineTo(-s*.42,s*.14),l.lineTo(-s*.26,s*.14),l.closePath(),l.moveTo(s*.34,-s*.06),l.lineTo(s*.26,s*.14),l.lineTo(s*.42,s*.14),l.closePath(),l.stroke(),l.restore()};c(n,r),e&&o&&c(e,an(o))}function JM(n,e,t,i){let s=t/384,r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(18/384,"rgba(0,0,0,0.27)"),r.addColorStop(30/384,"rgba(255,255,255,0.04)"),r.addColorStop(.35,"rgba(255,255,255,0.11)"),r.addColorStop(.68,"rgba(0,0,0,0.03)"),r.addColorStop(356/384,"rgba(0,0,0,0.10)"),r.addColorStop(366/384,"rgba(0,0,0,0.28)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.save(),n.fillStyle=r,n.fillRect(0,0,t,i);let a=n.createLinearGradient(0,0,0,22);a.addColorStop(0,"rgba(0,0,0,0.24)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,t,22);let o=n.createLinearGradient(0,i-22,0,i);if(o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,0.26)"),n.fillStyle=o,n.fillRect(0,i-22,t,22),n.restore(),e){e.save(),e.globalAlpha=.72;for(let c of[18*s,t-18*s]){let l=e.createLinearGradient(c-8*s,0,c+8*s,0);l.addColorStop(0,"rgba(128,128,128,0)"),l.addColorStop(.5,an(82)),l.addColorStop(1,"rgba(128,128,128,0)"),e.fillStyle=l,e.fillRect(c-8*s,0,16*s,i)}e.restore()}}function KM(n,e,t,i){let s=t/720,r=34*s,a=43*s;n.save();let o=n.createLinearGradient(0,0,62*s,0);if(o.addColorStop(0,"rgba(0,0,0,0.16)"),o.addColorStop(.32,"rgba(255,255,255,0.05)"),o.addColorStop(34/62,"rgba(0,0,0,0.26)"),o.addColorStop(39/62,"rgba(0,0,0,0.32)"),o.addColorStop(44/62,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,62*s,i),n.strokeStyle="rgba(255,255,255,0.10)",n.lineWidth=2,n.strokeRect(2,2,t-4,i-4),n.strokeStyle="rgba(0,0,0,0.18)",n.strokeRect(t-3,0,3,i),n.restore(),e){e.save();let c=e.createLinearGradient(r-5*s,0,a+6*s,0);c.addColorStop(0,an(128)),c.addColorStop(.45,an(76)),c.addColorStop(.78,an(142)),c.addColorStop(1,an(128)),e.globalAlpha=.85,e.fillStyle=c,e.fillRect(r-5*s,0,a-r+11*s,i),e.restore()}}function om(n,e,t,i=384,s=1024){let r=i,a=s,o=r*.5,c=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.spineColor||"#333333",n.fillRect(0,0,r,a),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,a)),c==="su-lv-zhi-wang")Os(n,e,r,a,"su-spine",{step:4,alpha:.055,light:"#fbf7ed",dark:"#9c8f78",bumpAmp:8,slubs:48}),Ss(n,e,22,r-22,66,.16,.28,86),Ss(n,e,22,r-22,80,.14,.24,88),Ss(n,e,22,r-22,a-82,.16,.28,86),Nd(n,e,o-54,134,108,378,"#fbf8f1",94),n.strokeStyle="rgba(140,123,101,0.45)",n.lineWidth=1.2,n.strokeRect(o-46,142,92,362),Wn(n,e,"\u7D20\u5C65\u4E4B\u5F80",o,198,52,{color:"#24211d",weight:"600",step:74,bumpHeight:112}),Wn(n,e,"\u6728\u5FC3",o,610,38,{color:"#3b352e",weight:"500",step:52,bumpHeight:116}),co(n,e,o,a-138,54,"\u7406\u60F3\u56FD","#8c7b65","#f7f3e9",!1);else if(c==="qiong-mei-ka-sui-xiang-lu"){Os(n,e,r,a,"qiong-spine",{step:4,alpha:.05,light:"#577363",dark:"#15211a",bumpAmp:7,slubs:32}),Ss(n,e,20,r-20,64,.34,.1,82),Ss(n,e,20,r-20,78,.3,.1,84),Ss(n,e,20,r-20,a-78,.34,.1,82);let l=lo(n,o-40,130,o+40,760,[[0,"#f3eee2"],[.45,"#dfd6c3"],[.75,"#f7f3e8"],[1,"#c8beaa"]]);n.strokeStyle=l,n.lineWidth=1.6,n.strokeRect(o-50,128,100,466),e&&(e.strokeStyle=an(188),e.lineWidth=2,e.strokeRect(o-50,128,100,466)),Wn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",o,178,46,{color:l,weight:"600",step:68,bumpHeight:196}),Wn(n,e,"\u6728\u5FC3",o,668,38,{color:l,weight:"500",step:52,bumpHeight:192}),n.strokeStyle=l,n.strokeRect(o-34,a-164,68,56),n.fillStyle=l,n.font=`600 22px ${Dn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u7406\u60F3\u56FD",o,a-136),e&&(e.fillStyle=an(190),e.fillRect(o-34,a-164,68,56))}else if(c==="man-man-zou-xin-shang-a"){sh(n,e,r,a,"man-spine","#cfc3ad",!1);let l=n.createLinearGradient(0,a*.66,0,a);l.addColorStop(0,"rgba(143,163,152,0)"),l.addColorStop(.5,"rgba(143,163,152,0.28)"),l.addColorStop(1,"rgba(91,112,101,0.46)"),n.fillStyle=l,n.beginPath(),n.moveTo(0,a*.74),n.quadraticCurveTo(r*.42,a*.68,r,a*.73),n.lineTo(r,a),n.lineTo(0,a),n.closePath(),n.fill(),n.strokeStyle="#33312e",n.lineWidth=4.2,n.beginPath(),n.moveTo(r*.46,566),n.quadraticCurveTo(r*.76,548,r+4,534),n.stroke(),n.fillStyle="#c9564c",n.beginPath(),n.arc(r*.62,552,6.5,0,Math.PI*2),n.fill(),Wn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",o,146,48,{color:"#242826",weight:"600",step:64,bumpHeight:146}),Wn(n,e,"\u6731\u5149\u6F5C",o,634,34,{color:"#46524c",weight:"500",step:46,bumpHeight:142}),co(n,e,o,804,46,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),n.fillStyle="#4c5852",n.font=`500 21px ${Dn}`,n.textAlign="center",n.fillText("\u4E2D\u56FD\u753B\u62A5",o,a-86)}else if(c==="xiao-wang-zi"){let l=n.createLinearGradient(0,0,0,a);l.addColorStop(0,"#294a6e"),l.addColorStop(.55,"#436e99"),l.addColorStop(1,"#5382ad"),n.fillStyle=l,n.fillRect(0,0,r,a),sh(n,e,r,a,"prince-spine","#ffffff",!0),ih(n,e,o,98,22,"#f2c94c",188),ih(n,e,o-52,412,10,"#fae084",180),ih(n,e,o+48,728,12,"#f2c94c",182),Wn(n,e,"\u5C0F\u738B\u5B50",o,188,58,{color:"#faf6ec",weight:"700",step:80,bumpHeight:176}),Wn(n,e,"[\u6CD5]\u5723\u57C3\u514B\u82CF\u4F69\u91CC",o,462,29,{color:"#e8eef5",weight:"500",step:36,bumpHeight:164}),n.strokeStyle="#6da37a",n.lineWidth=3,n.beginPath(),n.moveTo(o,836),n.quadraticCurveTo(o-5,812,o,792),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(o,788,11,0,Math.PI*2),n.fill(),n.fillStyle="#faf6ec",n.font=`600 24px ${Dn}`,n.textAlign="center",n.fillText("\u4EBA\u6C11\u6587\u5B66",o,a-82)}else if(c==="fa-lv-de-bei-lun"){Os(n,e,r,a,"law-spine",{step:4,alpha:.04,light:"#35646e",dark:"#0b1c20",bumpAmp:6,slubs:24});let l=lo(n,0,60,r,a-60,[[0,"#dec082"],[.4,"#b8914e"],[.7,"#ebd29b"],[1,"#9e7a3c"]]);n.fillStyle=l,n.fillRect(28,62,r-56,3),n.fillRect(28,72,r-56,1.5),n.fillRect(28,a-134,r-56,1.5),n.fillRect(28,a-62,r-56,3),e&&(e.fillStyle=an(194),e.fillRect(28,62,r-56,4),e.fillRect(28,a-62,r-56,4)),rm(n,e,o,146,46,l,2.8,198),Wn(n,e,"\u6CD5\u5F8B\u7684\u6096\u8BBA",o,268,54,{color:"#f0f3f2",weight:"700",step:74,bumpHeight:184}),Wn(n,e,"\u7F57\u7FD4\u8457",o,686,35,{color:l,weight:"600",step:48,bumpHeight:190}),n.strokeStyle=l,n.lineWidth=2,n.strokeRect(o-42,a-114,84,36),n.fillStyle=l,n.font=`700 22px ${Dn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("\u679C\u9EA6",o,a-96)}else if(c==="huo-zhe"){Os(n,e,r,a,"huo-spine",{step:4,alpha:.045,light:"#3a3638",dark:"#070707",bumpAmp:7,slubs:30});let l=rh("huo-flecks-spine");for(let d=0;d<95;d++)n.fillStyle=l()>.35?"rgba(212,175,55,0.28)":"rgba(255,255,255,0.14)",n.fillRect(l()*r,l()*a,1.8,1.8);let u=lo(n,o-50,160,o+50,520,[[0,"#f6df86"],[.35,"#d4af37"],[.68,"#fff0ad"],[1,"#9e7a1c"]]);n.fillStyle=u,n.fillRect(36,74,r-72,2.4),n.fillRect(36,a-142,r-72,2),Wn(n,e,"\u6D3B\u7740",o,238,92,{color:u,fontFamily:im,weight:"700",step:132,bumpHeight:214}),co(n,e,o,536,62,"\u4F59\u534E","#a82420","#f6efe2",!0),n.fillStyle=u,n.font=`600 24px ${Dn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178",o,a-88),e&&(e.fillStyle=an(196),e.fillRect(o-42,a-104,84,28))}JM(n,e,r,a),n.restore()}function am(n,e,t,i=720,s=1024){let r=i,a=s,o=t?.id||"";if(n.save(),n.fillStyle=t?.binding?.coverColor||"#333333",n.fillRect(0,0,r,a),e&&(e.fillStyle="#808080",e.fillRect(0,0,r,a)),o==="su-lv-zhi-wang"){Os(n,e,r,a,"su-cover",{step:4,alpha:.055,light:"#fcf9f0",dark:"#9e9079",bumpAmp:8,slubs:95}),Nd(n,e,468,112,146,408,"#fbf8f1",92),n.strokeStyle="rgba(140,123,101,0.48)",n.lineWidth=1.4,n.strokeRect(479,123,124,386),Wn(n,e,"\u7D20\u5C65\u4E4B\u5F80",554,176,54,{color:"#221f1b",weight:"600",step:74,bumpHeight:112}),Wn(n,e,"\u6728\u5FC3",504,376,30,{color:"#5c5246",weight:"500",step:40,bumpHeight:114}),n.save();for(let c=0;c<11;c++){let l=(c-5)*2.1;n.strokeStyle=c%3===0?"rgba(38,35,31,0.42)":"rgba(38,35,31,0.78)",n.lineWidth=3.2-Math.abs(c-5)*.36,n.lineCap="round",n.beginPath(),n.moveTo(118,792+l*.8),n.bezierCurveTo(188,742+l,286,814+l*1.2,382-c*3,736+l*1.4),n.stroke()}n.restore(),Ss(n,e,96,624,904,.14,.28,88),n.fillStyle="#6f6251",n.font=`500 20px ${Dn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1\u7B2C\u4E00\u8F91 \xB7 \u7406\u60F3\u56FD",98,944)}else if(o==="qiong-mei-ka-sui-xiang-lu"){Os(n,e,r,a,"qiong-cover",{step:4,alpha:.05,light:"#577363",dark:"#142019",bumpAmp:7,slubs:72}),n.save(),n.fillStyle="#23352b",n.beginPath(),n.moveTo(42,792),n.quadraticCurveTo(280,768,r,786),n.lineTo(r,868),n.lineTo(42,868),n.closePath(),n.fill();for(let[l,u,d]of[[156,788,1.05],[238,782,.82],[312,780,.66]]){let h=(f,g,_)=>{f.strokeStyle=g,f.lineWidth=_,f.beginPath(),f.moveTo(l,u),f.lineTo(l,u-68*d),f.moveTo(l,u-38*d),f.lineTo(l-24*d,u-64*d),f.moveTo(l,u-46*d),f.lineTo(l+22*d,u-72*d),f.stroke()};h(n,"#1d2d24",3.2*d),e&&h(e,an(92),3.5*d)}n.restore(),Ss(n,e,82,r-68,790,.34,.08,84),Ss(n,e,82,r-68,868,.34,.08,84),Nd(n,e,452,114,168,434,"#26382e",88);let c=lo(n,452,114,620,548,[[0,"#f4efe3"],[.45,"#ded4bf"],[.75,"#f8f4ea"],[1,"#c5bba5"]]);n.strokeStyle=c,n.lineWidth=1.8,n.strokeRect(464,126,144,410),e&&(e.strokeStyle=an(192),e.lineWidth=2.2,e.strokeRect(464,126,144,410)),Wn(n,e,"\u743C\u7F8E\u5361\u968F\u60F3\u5F55",556,174,48,{color:c,weight:"600",step:62,bumpHeight:198}),Wn(n,e,"\u6728\u5FC3",498,392,32,{color:c,weight:"500",step:44,bumpHeight:192}),n.fillStyle=c,n.font=`500 20px ${Dn}`,n.textAlign="left",n.fillText("\u6728\u5FC3\u4F5C\u54C1 \xB7 \u7406\u60F3\u56FD",92,936)}else if(o==="man-man-zou-xin-shang-a"){sh(n,e,r,a,"man-cover","#cbbda3",!1);let c=[{yBase:660,c0:"rgba(154,173,164,0.34)",c1:"rgba(243,239,230,0)",pts:[[0,686],[180,610],[340,658],[520,586],[720,646]]},{yBase:748,c0:"rgba(112,135,124,0.44)",c1:"rgba(243,239,230,0.04)",pts:[[0,742],[145,692],[310,738],[470,668],[630,718],[720,696]]},{yBase:856,c0:"rgba(79,100,90,0.58)",c1:"rgba(91,112,101,0.16)",pts:[[0,838],[210,774],[410,826],[590,768],[720,812]]}];for(let l of c){let u=n.createLinearGradient(0,l.yBase-90,0,a);u.addColorStop(0,l.c0),u.addColorStop(1,l.c1),n.fillStyle=u,n.beginPath(),n.moveTo(0,a);for(let[d,h]of l.pts)n.lineTo(d,h);n.lineTo(r,a),n.closePath(),n.fill()}n.save(),n.strokeStyle="#2b2927",n.lineCap="round",n.lineWidth=6.5,n.beginPath(),n.moveTo(0,534),n.bezierCurveTo(106,512,204,456,332,392),n.stroke(),n.lineWidth=3.4,n.beginPath(),n.moveTo(148,492),n.quadraticCurveTo(212,526,278,516),n.moveTo(226,446),n.quadraticCurveTo(254,384,306,336),n.stroke();for(let[l,u,d]of[[132,496,9],[208,452,11],[274,516,8],[282,362,10],[334,390,11],[308,334,7.5]]){for(let h=0;h<5;h++){let f=h*Math.PI*2/5-.3;n.fillStyle=h%2===0?"#c95349":"#df7f76",n.beginPath(),n.arc(l+Math.cos(f)*d*.62,u+Math.sin(f)*d*.62,d*.48,0,Math.PI*2),n.fill()}n.fillStyle="#f4e3b2",n.beginPath(),n.arc(l,u,d*.22,0,Math.PI*2),n.fill()}n.restore(),Wn(n,e,"\u6162\u6162\u8D70\uFF0C\u6B23\u8D4F\u554A",572,138,56,{color:"#222624",weight:"600",step:72,bumpHeight:146}),Wn(n,e,"\u6731\u5149\u6F5C\u6563\u6587\u96C6",498,198,28,{color:"#4d5c55",weight:"500",step:40,bumpHeight:140}),Wn(n,e,"\u6731\u5149\u6F5C\u8457",498,476,28,{color:"#39443f",weight:"500",step:38,bumpHeight:140}),co(n,e,572,654,54,"\u8C08\u7F8E","#b63b2e","#f5efe6",!0),co(n,e,498,672,42,"\u5149\u6F5C","#b63b2e","#f5efe6",!1)}else if(o==="xiao-wang-zi"){let c=n.createRadialGradient(r*.54,a*.42,40,r*.52,a*.48,a*.72);c.addColorStop(0,"#6393be"),c.addColorStop(.52,"#436e99"),c.addColorStop(1,"#274669"),n.fillStyle=c,n.fillRect(0,0,r,a),sh(n,e,r,a,"prince-cover","#ffffff",!0);for(let[g,_,m]of[[134,146,16],[242,98,9],[596,132,18],[634,284,11],[148,392,12],[588,526,14],[198,594,9]])ih(n,e,g,_,m,"#f2c94c",186);n.save(),n.fillStyle="#faf6ec",n.font=`700 84px ${Dn}`,n.textAlign="center",n.fillText("\u5C0F\u738B\u5B50",r*.53,224),n.fillStyle="#f5dc84",n.font=`italic 34px ${nm}`,n.fillText("Le Petit Prince",r*.53,282),n.fillStyle="rgba(250,246,236,0.88)",n.font=`500 22px ${Dn}`,n.fillText("[\u6CD5] \u5723\u57C3\u514B\u82CF\u4F69\u91CC \u8457 \xB7 \u9A6C\u632F\u9A8B \u8BD1",r*.53,328),e&&(e.fillStyle=an(178),e.font=`700 84px ${Dn}`,e.textAlign="center",e.fillText("\u5C0F\u738B\u5B50",r*.53,224)),n.restore();let l=n.createRadialGradient(r*.52,1120,120,r*.52,1160,440);l.addColorStop(0,"#e8dec3"),l.addColorStop(.65,"#c2c9b5"),l.addColorStop(1,"#8fa6a8"),n.fillStyle=l,n.beginPath(),n.arc(r*.52,1190,430,Math.PI*1.18,Math.PI*1.82),n.lineTo(r,a),n.lineTo(0,a),n.closePath(),n.fill();let u=342,d=766,h=478,f=782;n.fillStyle="#f2c94c",n.beginPath(),n.moveTo(u+6,d-88),n.bezierCurveTo(u+68,d-112,u+132,d-82,u+178,d-104),n.bezierCurveTo(u+138,d-68,u+76,d-86,u+8,d-74),n.closePath(),n.fill(),n.fillStyle="#4e8073",n.beginPath(),n.moveTo(u-14,d-82),n.lineTo(u+14,d-82),n.lineTo(u+26,d-20),n.lineTo(u-24,d-20),n.closePath(),n.fill(),n.strokeStyle="#273a4d",n.lineWidth=5,n.beginPath(),n.moveTo(u-7,d-20),n.lineTo(u-9,d+4),n.moveTo(u+7,d-20),n.lineTo(u+10,d+4),n.stroke(),n.fillStyle="#f5d9b8",n.beginPath(),n.arc(u,d-100,14,0,Math.PI*2),n.fill(),n.fillStyle="#f2c94c",n.beginPath(),n.arc(u-3,d-105,15,Math.PI*.9,Math.PI*2.15),n.arc(u+10,d-108,7,0,Math.PI*2),n.fill(),n.strokeStyle="#538262",n.lineWidth=3,n.beginPath(),n.moveTo(h,f),n.quadraticCurveTo(h-4,f-26,h+1,f-48),n.stroke(),n.fillStyle="#c84b4b",n.beginPath(),n.arc(h+1,f-52,11,0,Math.PI*2),n.fill(),n.fillStyle="rgba(235,246,255,0.16)",n.strokeStyle="rgba(250,252,255,0.68)",n.lineWidth=2,n.beginPath(),n.moveTo(h-28,f+2),n.lineTo(h-28,f-52),n.arc(h,f-52,28,Math.PI,0),n.lineTo(h+28,f+2),n.fill(),n.stroke(),n.beginPath(),n.arc(h,f-82,4.5,0,Math.PI*2),n.stroke()}else if(o==="fa-lv-de-bei-lun"){Os(n,e,r,a,"law-cover",{step:4,alpha:.042,light:"#356670",dark:"#0b1c20",bumpAmp:6,slubs:56});let c=lo(n,72,68,r-52,a-68,[[0,"#e5c889"],[.35,"#b68e4b"],[.68,"#f0d9a3"],[1,"#9b7638"]]),l=(u,d)=>{u.save(),u.strokeStyle=d,u.lineWidth=2.6,u.strokeRect(82,68,r-134,a-136),u.lineWidth=1.3,u.strokeRect(94,80,r-158,a-160);for(let h=164;h<=212;h+=24)u.beginPath(),u.arc(r*.525,558,h,-.35,Math.PI*.85),u.stroke(),u.beginPath(),u.arc(r*.525,558,h,Math.PI*1.05,Math.PI*1.82),u.stroke();u.restore()};l(n,c),e&&l(e,an(194)),n.save(),n.fillStyle="#f0f3f2",n.font=`700 80px ${Dn}`,n.textAlign="center",n.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214),e&&(e.fillStyle=an(184),e.font=`700 80px ${Dn}`,e.textAlign="center",e.fillText("\u6CD5\u5F8B\u7684\u6096\u8BBA",r*.525,214)),n.fillStyle=c,n.font=`600 23px ${nm}`,n.fillText("T H E   P A R A D O X   O F   L A W",r*.525,266),n.fillRect(r*.525-150,290,300,2),rm(n,e,r*.525,558,134,c,3.6,200),n.fillStyle="#f0f3f2",n.font=`600 34px ${Dn}`,n.fillText("\u7F57\u7FD4  \u8457",r*.525,846),n.fillStyle=c,n.font=`500 20px ${Dn}`,n.fillText("\u679C\u9EA6\u6587\u5316 \xB7 \u4E91\u5357\u4EBA\u6C11\u51FA\u7248\u793E",r*.525,912),n.restore()}else if(o==="huo-zhe"){Os(n,e,r,a,"huo-cover",{step:4,alpha:.048,light:"#3b3739",dark:"#060606",bumpAmp:7,slubs:68});let c=rh("huo-flecks-cover");for(let d=0;d<210;d++){n.fillStyle=c()>.32?"rgba(212,175,55,0.26)":"rgba(245,239,227,0.13)";let h=1.2+c()*1.8;n.fillRect(46+c()*(r-58),c()*a,h,h)}let l=lo(n,210,210,540,560,[[0,"#f8e38e"],[.3,"#d4af37"],[.62,"#fff3b8"],[.85,"#b88f22"],[1,"#e8c55a"]]),u=(d,h)=>{d.save(),d.fillStyle=h,d.font=`700 176px ${im}`,d.textAlign="center",d.textBaseline="middle",d.fillText("\u6D3B",r*.52,292),d.fillText("\u7740",r*.52,482),d.restore()};u(n,l),e&&u(e,an(216)),co(n,e,r*.52+136,548,68,"\u4F59\u534E","#a82420","#f5efe3",!0),n.fillStyle="rgba(212,175,55,0.82)",n.font=`500 22px ${Dn}`,n.textAlign="center",n.fillText("\u4F59\u534E \u8457 \xB7 \u7CBE\u88C5\u7EAA\u5FF5\u7248",r*.52,646),n.save(),n.strokeStyle=l,n.lineWidth=3.2,n.beginPath(),n.moveTo(84,774),n.quadraticCurveTo(r*.52,756,r-54,776),n.stroke();for(let d=1;d<=4;d++)n.globalAlpha=.45-d*.08,n.lineWidth=1.4,n.beginPath(),n.moveTo(104+d*16,776+d*18),n.quadraticCurveTo(r*.52,760+d*20,r-74-d*16,778+d*18),n.stroke();e&&(e.strokeStyle=an(202),e.lineWidth=3.6,e.beginPath(),e.moveTo(84,774),e.quadraticCurveTo(r*.52,756,r-54,776),e.stroke()),n.restore(),n.fillStyle=l,n.font=`600 22px ${Dn}`,n.textAlign="center",n.fillText("\u65B0\u7ECF\u5178 \xB7 \u5317\u4EAC\u5341\u6708\u6587\u827A\u51FA\u7248\u793E",r*.52,926)}KM(n,e,r,a),n.restore()}var lm=[{id:"moonmath-manual",column:"tech",title:"The MoonMath Manual",subtitle:"to zk-SNARKs \xB7 A Pen-and-Paper Introduction",author:"Mirco Richter et al.",publisher:"Least Authority",year:"2022",pages:229,url:"https://github.com/LeastAuthority/moonmath-manual",dimensions:{thickness:.31,height:2.5,depth:1.92},binding:{coverColor:"#111625",backColor:"#0e1320",spineColor:"#111625",pageTint:"#f4f6fa",headbandColors:["#5ec2c6","#111625"],roughness:.64,metalness:.1,raisedBands:0},palette:{primary:"#111625",secondary:"#8a99b8",accent:"#5ec2c6",ink:"#f4f6fa"}},{id:"applied-cryptography",column:"tech",title:"Applied Cryptography",subtitle:"Protocols, Algorithms, and Source Code in C",author:"Bruce Schneier",publisher:"Wiley",year:"1996",pages:784,url:"https://www.schneier.com/books/applied-cryptography/",dimensions:{thickness:.5,height:2.42,depth:1.88},binding:{coverColor:"#9e1b22",backColor:"#8b171d",spineColor:"#981920",pageTint:"#f6f2e8",headbandColors:["#f5c242","#9e1b22"],roughness:.58,metalness:.06,raisedBands:0},palette:{primary:"#9e1b22",secondary:"#1f1416",accent:"#f5c242",ink:"#ffffff"}},{id:"intro-linear-algebra",column:"tech",title:"Introduction to Linear Algebra",subtitle:"Fifth Edition",author:"Gilbert Strang",publisher:"Wellesley-Cambridge Press",year:"2016",pages:584,url:"https://math.mit.edu/linearalgebra/",dimensions:{thickness:.42,height:2.4,depth:1.86},binding:{coverColor:"#1d4e89",backColor:"#184275",spineColor:"#1b4980",pageTint:"#f8f7f2",headbandColors:["#2e9e5b","#ffffff"],roughness:.66,metalness:.04,raisedBands:0},palette:{primary:"#1d4e89",secondary:"#2e9e5b",accent:"#d64045",ink:"#ffffff"}},{id:"graduate-applied-crypto",column:"tech",title:"A Graduate Course in Applied Cryptography",subtitle:"Version 0.6",author:"Dan Boneh & Victor Shoup",publisher:"Stanford & NYU",year:"2023",pages:1116,url:"https://toc.cryptobook.us/",dimensions:{thickness:.56,height:2.52,depth:1.96},binding:{coverColor:"#f4f1ea",backColor:"#eeeae0",spineColor:"#7a1c1c",pageTint:"#f7f4ec",headbandColors:["#7a1c1c","#d4af37"],roughness:.72,metalness:.08,raisedBands:4},palette:{primary:"#f4f1ea",secondary:"#7a1c1c",accent:"#d4af37",ink:"#221b18"}},{id:"security-engineering",column:"tech",title:"Security Engineering",subtitle:"A Guide to Building Dependable Distributed Systems \xB7 3rd Ed.",author:"Ross Anderson",publisher:"Wiley",year:"2020",pages:1232,url:"https://www.cl.cam.ac.uk/archive/rja14/book.html",dimensions:{thickness:.6,height:2.48,depth:1.94},binding:{coverColor:"#1c252c",backColor:"#182026",spineColor:"#1c252c",pageTint:"#f5f4ef",headbandColors:["#1f6e78","#e09f3e"],roughness:.62,metalness:.07,raisedBands:0},palette:{primary:"#1c252c",secondary:"#1f6e78",accent:"#e09f3e",ink:"#f5f7f9"}},{id:"serious-cryptography",column:"tech",title:"Serious Cryptography",subtitle:"A Practical Introduction to Modern Encryption",author:"Jean-Philippe Aumasson",publisher:"No Starch Press",year:"2017",pages:312,url:"https://nostarch.com/seriouscrypto",dimensions:{thickness:.34,height:2.38,depth:1.82},binding:{coverColor:"#1e1f22",backColor:"#1a1b1e",spineColor:"#1e1f22",pageTint:"#f6f4ee",headbandColors:["#f4c430","#d93829"],roughness:.68,metalness:.05,raisedBands:0},palette:{primary:"#1e1f22",secondary:"#f4c430",accent:"#d93829",ink:"#f6f4ee"}}],mt='Georgia, "Times New Roman", serif',Gt='"Helvetica Neue", "Avenir Next", Arial, sans-serif',Ud='"Arial Narrow", "Impact", "Helvetica Neue", sans-serif',zt=n=>{let e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e},${e},${e})`},oh=(n,e)=>{n&&typeof n.setLineDash=="function"&&n.setLineDash(e)};function ki(n,e,t,i,s,r){let a=Math.min(r,i*.5,s*.5);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Fd(n,e,t,i,s,r,a=6,o=.024){for(let c=i;c<i+r;c+=a)n.fillStyle=c/a%2===0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${o})`,n.fillRect(t,c,s,1.5),e&&(e.fillStyle=c/a%2===0?zt(134):zt(122),e.fillRect(t,c,s,1.5));for(let c=t;c<t+s;c+=a)n.fillStyle=c/a%2===0?`rgba(255,255,255,${o*.8})`:`rgba(0,0,0,${o*.8})`,n.fillRect(c,i,1.4,r),e&&(e.fillStyle=c/a%2===0?zt(133):zt(123),e.fillRect(c,i,1.4,r))}function Qe(n,e,t,i,s,r,a,o="center",c=188,l=0){for(let[u,d]of[[n,a],[e,zt(c)]]){if(!u)continue;u.save(),u.font=r,u.textAlign=o,u.textBaseline="middle";let h=l>0&&typeof u.measureText=="function"&&u.measureText(t)?.width||0;u.translate(i,s),h>l&&u.scale(l/h,1),u.fillStyle=d,u.fillText(t,0,0),u.restore()}}function _i(n,e,t,i,s,r,a,o,c,l=194){for(let[u,d]of[[n,o],[e,zt(l)]]){if(!u)continue;u.save(),u.translate(i,s),u.rotate(Math.PI/2),u.font=a,u.textAlign="center",u.textBaseline="middle";let h=c>0&&typeof u.measureText=="function"&&u.measureText(t)?.width||0;u.translate(0,r),h>c&&u.scale(c/h,1),u.fillStyle=d,u.fillText(t,0,0),u.restore()}}function sn(n,e,t,i,s,r,a,o=190){n.fillStyle=a,n.fillRect(t,i,s,r),e&&(e.fillStyle=zt(o),e.fillRect(t,i,s,r))}function cm(n,e,t,i,s,r,a,o){for(let[c,l,u]of[[n,a,o],[e,zt(194),zt(128)]])c&&(c.beginPath(),c.arc(t,i,s,0,Math.PI*2),c.fillStyle=l,c.fill(),r!==0&&(c.beginPath(),c.arc(t+r,i-s*.08,s*.88,0,Math.PI*2),c.fillStyle=u,c.fill()))}function hm(n,e,t,i,s,r,a,o=195){for(let[c,l,u]of[[n,r,a],[e,zt(o),zt(132)]])if(c){c.save(),c.translate(t,i),c.fillStyle=l;for(let d=0;d<10;d++)c.save(),c.rotate(d*Math.PI*2/10),c.fillRect(-s*.14,-s,s*.28,s*.34),c.restore();c.beginPath(),c.arc(0,0,s*.78,0,Math.PI*2),c.fill(),c.beginPath(),c.arc(0,0,s*.42,0,Math.PI*2),c.fillStyle=u,c.fill(),c.fillStyle=l;for(let d=0;d<3;d++)c.save(),c.rotate(d*Math.PI/3),c.fillRect(-s*.06,-s*.32,s*.12,s*.64),c.restore();c.restore()}}function um(n,e,t,i=384,s=1024){let r=i,a=s,o=r*.5;switch(n.fillStyle=t.binding?.spineColor||"#1b2230",n.fillRect(0,0,r,a),e&&(e.fillStyle=zt(128),e.fillRect(0,0,r,a)),Fd(n,e,0,0,r,a,6,.025),t?.id){case"moonmath-manual":{n.strokeStyle="rgba(94,194,198,0.65)",n.lineWidth=2.2,n.beginPath(),n.arc(o,84,34,0,Math.PI*2),n.stroke(),cm(n,e,o,84,22,11,"#5ec2c6","#111625"),sn(n,e,48,142,r-96,2.5,"#5ec2c6",178),_i(n,e,"THE MOONMATH MANUAL",o,505,-24,`700 40px ${Gt}`,"#f4f6fa",640,200),_i(n,e,"zk-SNARKs  \xB7  RICHTER ET AL.",o,505,28,`600 24px ${Gt}`,"#5ec2c6",610,182),sn(n,e,48,882,r-96,2,"rgba(138,153,184,0.6)",168),Qe(n,e,"Least Authority",o,938,`600 26px ${Gt}`,"#f4f6fa","center",188,r-76);break}case"applied-cryptography":{n.fillStyle="#1f1416",n.fillRect(0,0,r,146),n.fillRect(0,872,r,a-872),sn(n,e,0,142,r,5,"#f5c242",202),sn(n,e,0,152,r,2.5,"#f5c242",190),sn(n,e,0,864,r,2.5,"#f5c242",190),sn(n,e,0,872,r,5,"#f5c242",202),Qe(n,e,"2ND ED.",o,82,`700 26px ${mt}`,"#f5c242","center",196),_i(n,e,"APPLIED CRYPTOGRAPHY",o,508,-26,`700 42px ${mt}`,"#ffffff",640,206),_i(n,e,"SCHNEIER",o,508,30,`700 30px ${mt}`,"#f5c242",520,196),Qe(n,e,"W I L E Y",o,946,`700 32px ${mt}`,"#f5c242","center",204,r-70);break}case"intro-linear-algebra":{Qe(n,e,"STRANG",o,78,`700 34px ${mt}`,"#ffffff","center",196,r-70),sn(n,e,36,114,r-72,12,"#2e9e5b",186),sn(n,e,36,132,r-72,4,"#d64045",180),_i(n,e,"Introduction to Linear Algebra",o,512,-20,`700 39px ${mt}`,"#ffffff",650,200),_i(n,e,"5th Ed.",o,512,30,`italic 600 26px ${mt}`,"#9be3b8",300,184),sn(n,e,42,882,r-84,6,"#2e9e5b",182),n.strokeStyle="#ffffff",n.lineWidth=2.5,ki(n,o-64,912,128,56,6),n.stroke(),Qe(n,e,"WCP",o,940,`700 30px ${mt}`,"#ffffff","center",198);break}case"graduate-applied-crypto":{for(let l of[126,608,816,908]){let u=n.createLinearGradient(0,l-13,0,l+13);if(u.addColorStop(0,"rgba(255,235,200,0.22)"),u.addColorStop(.45,"#8e2424"),u.addColorStop(1,"rgba(15,4,4,0.48)"),n.fillStyle=u,n.fillRect(14,l-12,r-28,24),sn(n,e,18,l-15,r-36,3,"#d4af37",208),sn(n,e,18,l+12,r-36,3,"#d4af37",208),e){let d=e.createLinearGradient(0,l-14,0,l+14);d.addColorStop(0,zt(92)),d.addColorStop(.5,zt(224)),d.addColorStop(1,zt(90)),e.fillStyle=d,e.fillRect(14,l-12,r-28,24)}}n.fillStyle="#581216",n.fillRect(42,158,r-84,420),n.strokeStyle="#d4af37",n.lineWidth=3,n.strokeRect(42,158,r-84,420),e&&(e.strokeStyle=zt(202),e.lineWidth=3,e.strokeRect(42,158,r-84,420)),Qe(n,e,"\u2726",o,68,`700 28px ${mt}`,"#d4af37","center",204),_i(n,e,"A Graduate Course in",o,368,-24,`italic 30px ${mt}`,"#f4f1ea",390,198),_i(n,e,"Applied Cryptography",o,368,22,`700 34px ${mt}`,"#f4f1ea",390,206),_i(n,e,"Boneh & Shoup",o,712,0,`700 25px ${mt}`,"#d4af37",172,198),Qe(n,e,"v0.6",o,862,`italic 600 24px ${mt}`,"#f4f1ea","center",190),Qe(n,e,"STANFORD \xB7 NYU",o,962,`700 22px ${mt}`,"#d4af37","center",198,r-64);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,456),sn(n,e,0,452,r,9,"#e09f3e",196),n.fillStyle="#e09f3e",ki(n,o-84,52,168,48,24),n.fill(),e&&(e.fillStyle=zt(194),ki(e,o-84,52,168,48,24),e.fill()),Qe(n,null,"3RD ED.",o,76,`800 24px ${Gt}`,"#1c252c"),_i(n,e,"SECURITY",o,505,-46,`800 46px ${Gt}`,"#f5f7f9",620,206),_i(n,e,"ENGINEERING",o,505,6,`800 46px ${Gt}`,"#f5f7f9",620,206),_i(n,e,"ROSS ANDERSON",o,505,56,`700 25px ${Gt}`,"#e09f3e",560,190),sn(n,e,52,898,r-104,4,"#e09f3e",186),Qe(n,e,"WILEY",o,950,`800 34px ${Gt}`,"#f5f7f9","center",200);break}default:{let l=Math.round(a*.13);n.fillStyle="#f4c430",n.fillRect(0,0,r,l),sn(n,e,0,l,r,6,"#d93829",186),hm(n,e,o,l*.5,36,"#1e1f22","#f4c430",196),_i(n,e,"SERIOUS CRYPTOGRAPHY",o,520,-24,`800 40px ${Ud}`,"#f6f4ee",640,204),sn(n,e,o-4,230,8,580,"#d93829",184),_i(n,e,"AUMASSON",o,520,36,`700 27px ${Gt}`,"#f4c430",500,192),sn(n,e,44,906,r-88,4,"#d93829",184),Qe(n,e,"NO STARCH",o,952,`800 25px ${Gt}`,"#f6f4ee","center",194,r-68);break}}let c=n.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(0,0,0,0.34)"),c.addColorStop(.06,"rgba(0,0,0,0.14)"),c.addColorStop(.36,"rgba(255,255,255,0.09)"),c.addColorStop(.62,"rgba(255,255,255,0.03)"),c.addColorStop(.94,"rgba(0,0,0,0.16)"),c.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=c,n.fillRect(0,0,r,a);for(let l of[18,r-22])n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(l,0,5,a),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(l+5,0,3,a),e&&(e.fillStyle=zt(86),e.fillRect(l,0,5,a),e.fillStyle=zt(142),e.fillRect(l+5,0,3,a));n.fillStyle="rgba(0,0,0,0.24)",n.fillRect(0,0,r,8),n.fillRect(0,a-8,r,8)}function dm(n,e,t,i=720,s=1024){let r=i,a=s,o=382;switch(n.fillStyle=t.binding?.coverColor||"#1b2230",n.fillRect(0,0,r,a),e&&(e.fillStyle=zt(128),e.fillRect(0,0,r,a)),Fd(n,e,0,0,r,a,7,.02),t?.id){case"moonmath-manual":{let l=n.createRadialGradient(o,600,30,o,600,340);l.addColorStop(0,"rgba(94,194,198,0.16)"),l.addColorStop(.55,"rgba(28,42,76,0.22)"),l.addColorStop(1,"rgba(17,22,37,0)"),n.fillStyle=l,n.fillRect(48,0,r-48,a),[14,7,0,-7,-14].forEach((h,f)=>cm(n,e,o+(f-2)*72,96,18,h,f===2?"#f4f6fa":"#5ec2c6","#111625")),Qe(n,e,"THE MOONMATH",o,196,`700 54px ${Gt}`,"#f4f6fa","center",206,560),Qe(n,e,"MANUAL",o,260,`700 54px ${Gt}`,"#f4f6fa","center",206,560),Qe(n,e,"to zk-SNARKs",o,318,`600 30px ${Gt}`,"#5ec2c6","center",190),Qe(n,e,"A Pen-and-Paper Introduction",o,358,`400 22px ${Gt}`,"#8a99b8","center",176);let u=625;[190,142,92].forEach((h,f)=>{for(let[g,_]of[[n,f===1?"#5ec2c6":"rgba(138,153,184,0.48)"],[e,zt(172)]])g&&(g.save(),f===0&&oh(g,[7,7]),g.strokeStyle=_,g.lineWidth=f===1?2.4:1.6,g.beginPath(),g.arc(o,u,h,0,Math.PI*2),g.stroke(),g.restore())});let d=[[o-134,u-48],[o-62,u-118],[o+74,u-108],[o+138,u+26],[o+42,u+128],[o-88,u+96]];n.strokeStyle="rgba(94,194,198,0.55)",n.lineWidth=2,n.beginPath(),d.forEach(([h,f],g)=>{let[_,m]=d[(g+2)%d.length];n.moveTo(h,f),n.lineTo(_,m)}),n.stroke(),n.strokeStyle="#f4f6fa",n.lineWidth=3,n.beginPath(),n.moveTo(o+145,u-125),n.bezierCurveTo(o-165,u-85,o-165,u+85,o+145,u+125),n.stroke(),d.forEach(([h,f],g)=>{n.fillStyle=g%2===0?"#5ec2c6":"#f4f6fa",n.beginPath(),n.arc(h,f,6.5,0,Math.PI*2),n.fill(),e&&(e.fillStyle=zt(206),e.beginPath(),e.arc(h,f,6.5,0,Math.PI*2),e.fill())}),Qe(n,e,"e : G\u2081 \xD7 G\u2082 \u2192 G_T   \xB7   E(\u{1D53D}_p)",o,u,`600 21px ${mt}`,"#5ec2c6","center",192),Qe(n,e,"Mirco Richter et al.",o,898,`500 25px ${Gt}`,"#f4f6fa","center",188),Qe(n,e,"LEAST AUTHORITY",o,948,`700 22px ${Gt}`,"#5ec2c6","center",192);break}case"applied-cryptography":{let l=["4A 9F 0C E2 71 B8 3D 56 A0 19 C4 8E 2B F7 63 D1","F1 28 6E B3 95 04 D7 8C 3A E9 52 1F 7B C0 46 AD","83 D0 5B 17 C9 4E A2 6F 08 75 E3 9A 31 B6 FC 24"];for(let u=0;u<14;u++)Qe(n,e,l[u%3],o,178+u*50,"600 20px monospace","rgba(25,6,8,0.24)","center",108,590);n.fillStyle="#1f1416",n.fillRect(0,0,r,134),n.fillRect(0,896,r,a-896),sn(n,e,0,130,r,5,"#f5c242",206),sn(n,e,0,140,r,2.5,"#f5c242",192),sn(n,e,0,888,r,2.5,"#f5c242",192),sn(n,e,0,896,r,5,"#f5c242",206),Qe(n,e,"S E C O N D   E D I T I O N",o,72,`700 24px ${mt}`,"#f5c242","center",198),Qe(n,e,"APPLIED",o,238,`700 64px ${mt}`,"#ffffff","center",212,590),Qe(n,e,"CRYPTOGRAPHY",o,314,`700 62px ${mt}`,"#ffffff","center",212,590),sn(n,e,o-220,366,440,4,"#f5c242",200),Qe(n,e,"Protocols, Algorithms, and Source Code in C",o,412,`italic 26px ${mt}`,"#fbe6a2","center",190,580),n.fillStyle="rgba(31,20,22,0.82)",ki(n,o-190,468,380,290,10),n.fill(),n.strokeStyle="#f5c242",n.lineWidth=3,n.stroke(),e&&(e.strokeStyle=zt(202),e.lineWidth=3,ki(e,o-190,468,380,290,10),e.stroke()),n.strokeRect(o-140,496,108,42),n.strokeRect(o+32,496,108,42),n.strokeRect(o-46,582,92,44),n.strokeRect(o-140,690,108,42),n.strokeRect(o+32,690,108,42),n.beginPath(),n.moveTo(o+86,538),n.lineTo(o+86,604),n.lineTo(o+46,604),n.moveTo(o-86,538),n.lineTo(o-86,650),n.lineTo(o+86,690),n.moveTo(o+86,604),n.lineTo(o-86,690),n.moveTo(o-46,604),n.lineTo(o-86,604),n.stroke(),Qe(n,e,"L\u1D62\u208B\u2081",o-86,517,`700 20px ${mt}`,"#ffffff","center",192),Qe(n,e,"R\u1D62\u208B\u2081",o+86,517,`700 20px ${mt}`,"#ffffff","center",192),Qe(n,e,"F(K\u1D62)",o,604,`700 20px ${mt}`,"#f5c242","center",196),Qe(n,e,"L\u1D62",o-86,711,`700 20px ${mt}`,"#ffffff","center",192),Qe(n,e,"R\u1D62",o+86,711,`700 20px ${mt}`,"#ffffff","center",192),Qe(n,e,"BRUCE SCHNEIER",o,826,`700 38px ${mt}`,"#ffffff","center",206,560),Qe(n,e,"W I L E Y",o,956,`700 32px ${mt}`,"#f5c242","center",204);break}case"intro-linear-algebra":{Qe(n,e,"GILBERT STRANG",o,82,`600 28px ${mt}`,"#d6e6fa","center",192),sn(n,e,96,110,r-156,6,"#2e9e5b",186),Qe(n,e,"Introduction to",o,168,`400 48px ${mt}`,"#ffffff","center",204),Qe(n,e,"Linear Algebra",o,232,`700 62px ${mt}`,"#ffffff","center",210,580),Qe(n,e,"Fifth Edition",o,284,`italic 600 27px ${mt}`,"#a8ecc4","center",188);let l=94,u=324,d=576,h=536,f=l+150,g=u+288,_=l+d-150,m=u+288;n.fillStyle="#fbfbf8",ki(n,l,u,d,h,8),n.fill(),n.strokeStyle="#2e9e5b",n.lineWidth=4,n.stroke(),e&&(e.fillStyle=zt(150),ki(e,l,u,d,h,8),e.fill());let p=(M,b,v,w,x,P,S,E)=>{n.beginPath(),n.moveTo(M,b),n.lineTo(M+v,b+w),n.lineTo(M+v+x,b+w+P),n.lineTo(M+x,b+P),n.closePath(),n.fillStyle=S,n.fill(),n.strokeStyle=E,n.lineWidth=3,n.stroke()};p(f,g,-92,-66,74,-102,"rgba(46,158,91,0.16)","#2e9e5b"),p(f,g,-74,102,88,64,"rgba(214,64,69,0.15)","#d64045"),p(_,m,-74,-102,92,-66,"rgba(29,78,137,0.16)","#1d4e89"),p(_,m,-88,64,74,102,"rgba(214,64,69,0.15)","#d64045"),n.strokeStyle="#1d4e89",n.lineWidth=3,n.beginPath(),n.moveTo(f+36,g-88),n.quadraticCurveTo(o,g-134,_-36,m-88),n.stroke(),n.strokeStyle="#d64045",oh(n,[6,5]),n.beginPath(),n.moveTo(f+42,g+78),n.lineTo(_-8,m+4),n.stroke(),oh(n,[]),Qe(n,null,"THE FOUR FUNDAMENTAL SUBSPACES",o,u+34,`700 19px ${Gt}`,"#1d4e89"),Qe(n,null,"\u211D\u207F",l+138,u+74,`700 26px ${mt}`,"#1d4e89"),Qe(n,null,"\u211D\u1D50",l+d-138,u+74,`700 26px ${mt}`,"#1d4e89"),Qe(n,null,"Ax = b",o,g-128,`italic 700 22px ${mt}`,"#1d4e89"),Qe(n,null,"Ax = 0",o,g+64,`italic 600 19px ${mt}`,"#d64045"),Qe(n,null,"C(A\u1D40)",f-10,g-90,`700 22px ${mt}`,"#1f7a44"),Qe(n,null,"dim r",f-10,g-62,`600 16px ${Gt}`,"#1f7a44"),Qe(n,null,"N(A)",f+6,g+82,`700 22px ${mt}`,"#b52b30"),Qe(n,null,"dim n\u2212r",f+6,g+108,`600 16px ${Gt}`,"#b52b30"),Qe(n,null,"C(A)",_+10,m-90,`700 22px ${mt}`,"#1d4e89"),Qe(n,null,"dim r",_+10,m-62,`600 16px ${Gt}`,"#1d4e89"),Qe(n,null,"N(A\u1D40)",_-6,m+82,`700 22px ${mt}`,"#b52b30"),Qe(n,null,"dim m\u2212r",_-6,m+108,`600 16px ${Gt}`,"#b52b30"),Qe(n,null,"C(A\u1D40) \u22A5 N(A)     \xB7     C(A) \u22A5 N(A\u1D40)",o,u+h-30,`600 18px ${mt}`,"#1d4e89"),Qe(n,e,"WELLESLEY - CAMBRIDGE PRESS",o,932,`700 24px ${mt}`,"#ffffff","center",194);break}case"graduate-applied-crypto":{n.fillStyle="#7a1c1c",n.fillRect(0,0,158,a),Fd(n,e,0,0,158,a,5,.032),sn(n,e,156,0,7,a,"#d4af37",212),sn(n,e,167,0,2,a,"#b89228",186);let l=440,u=216,d=352,h=448,f=406;n.strokeStyle="rgba(122,28,28,0.38)",n.lineWidth=2,n.strokeRect(194,48,486,a-96),Qe(n,e,"A Graduate Course in",l,146,`400 42px ${mt}`,"#221b18","center",166,450),Qe(n,e,"Applied Cryptography",l,206,`700 46px ${mt}`,"#221b18","center",170,456),sn(n,e,l-160,252,320,3,"#7a1c1c",176),Qe(n,e,"Version 0.6",l,286,`italic 600 24px ${mt}`,"#7a1c1c","center",164),n.fillStyle="#faf8f2",ki(n,u,d,h,f,8),n.fill(),n.strokeStyle="#7a1c1c",n.lineWidth=2.2,n.stroke(),n.fillStyle="#f2ece0",ki(n,u+24,d+56,116,232,8),n.fill(),n.stroke(),ki(n,u+h-140,d+56,116,232,8),n.fill(),n.stroke(),Qe(n,null,"Ch",u+82,d+104,`700 32px ${mt}`,"#7a1c1c"),Qe(n,null,"b \u2190 {0,1}",u+82,d+156,`400 17px ${mt}`,"#221b18"),Qe(n,null,"k \u2190 Gen()",u+82,d+186,`400 17px ${mt}`,"#221b18"),Qe(n,null,"\u{1D49C}",u+h-82,d+108,`italic 700 36px ${mt}`,"#7a1c1c"),Qe(n,null,"PPT",u+h-82,d+162,`600 17px ${Gt}`,"#221b18");for(let[g,_,m]of[[d+92,"pk",!0],[d+146,"m\u2080, m\u2081 \u2208 \u2133",!1],[d+202,"c* \u2190 Enc(k, m_b)",!0],[d+256,"b\u0302 \u2208 {0, 1}",!1]]){let p=u+148,M=u+h-148,b=m?M:p,v=m?-9:9;n.strokeStyle="#221b18",n.lineWidth=2,n.beginPath(),n.moveTo(p,g),n.lineTo(M,g),n.moveTo(b+v,g-5),n.lineTo(b,g),n.lineTo(b+v,g+5),n.stroke(),Qe(n,null,_,l,g-14,`italic 17px ${mt}`,"#221b18")}Qe(n,null,"Adv_CPA[\u{1D49C}, \u03A0] = | Pr[ b\u0302 = b ] \u2212 1/2 | \u2264 negl(\u03BB)",l,d+f-38,`600 18px ${mt}`,"#7a1c1c"),Qe(n,e,"Dan Boneh   &   Victor Shoup",l,846,`700 28px ${mt}`,"#221b18","center",172,440),Qe(n,e,"STANFORD  \xB7  NYU",l,908,`700 20px ${Gt}`,"#7a1c1c","center",168);break}case"security-engineering":{n.fillStyle="#1f6e78",n.fillRect(0,0,r,560),sn(n,e,0,556,r,10,"#e09f3e",202);let l=290,u=[[o,l],[o-165,l-110],[o+165,l-110],[o-205,l+65],[o+205,l+65],[o-82,l-185],[o+82,l-185],[o-96,l+155],[o+96,l+155],[o-72,l-32],[o+72,l-32],[o,l+88]];for(let d of[210,132])n.save(),oh(n,[8,6]),n.strokeStyle="rgba(245,247,249,0.25)",n.lineWidth=2,n.beginPath(),n.arc(o,l,d,0,Math.PI*2),n.stroke(),n.restore();n.strokeStyle="rgba(245,247,249,0.42)",n.lineWidth=2.2,n.beginPath();for(let d=0;d<u.length;d++)for(let h=d+1;h<u.length;h++)Math.hypot(u[d][0]-u[h][0],u[d][1]-u[h][1])<195&&(n.moveTo(u[d][0],u[d][1]),n.lineTo(u[h][0],u[h][1]));n.stroke(),u.forEach(([d,h],f)=>{let g=f===0||f>8;n.fillStyle=g?"#e09f3e":"#f5f7f9",n.beginPath(),n.arc(d,h,g?10:6.5,0,Math.PI*2),n.fill(),n.strokeStyle="#1c252c",n.lineWidth=2.5,n.stroke(),e&&(e.fillStyle=zt(198),e.beginPath(),n.arc(d,h,g?10:6.5,0,Math.PI*2),e.arc(d,h,g?10:6.5,0,Math.PI*2),e.fill())}),n.fillStyle="#e09f3e",ki(n,o-118,594,236,44,22),n.fill(),Qe(n,null,"3RD EDITION",o,616,`800 22px ${Gt}`,"#1c252c"),Qe(n,e,"SECURITY",o,696,`800 64px ${Gt}`,"#f5f7f9","center",210,580),Qe(n,e,"ENGINEERING",o,766,`800 64px ${Gt}`,"#f5f7f9","center",210,580),Qe(n,e,"A Guide to Building Dependable Distributed Systems",o,824,`500 22px ${Gt}`,"#9ec5cb","center",178,580),Qe(n,e,"ROSS ANDERSON",o,886,`700 30px ${Gt}`,"#e09f3e","center",198),Qe(n,e,"WILEY",o,954,`800 28px ${Gt}`,"#f5f7f9","center",198);break}default:{let l=Math.round(a*.13),u=626;n.fillStyle="#f4c430",n.fillRect(0,0,r,l);for(let h=12;h<l-8;h+=8)n.fillStyle="rgba(30,31,34,0.08)",n.fillRect(0,h,r,2);Qe(n,null,"THE FINEST IN GEEK ENTERTAINMENT\u2122",o,l*.52,`800 18px ${Gt}`,"#1e1f22"),sn(n,e,0,l,r,6,"#1e1f22",150),Qe(n,e,"SERIOUS",o,206,`800 72px ${Ud}`,"#f6f4ee","center",210,580),Qe(n,e,"CRYPTOGRAPHY",o,282,`800 70px ${Ud}`,"#f6f4ee","center",210,580);for(let[h,f]of[[n,"#d93829"],[e,zt(178)]])h&&(h.save(),h.translate(o,358),h.rotate(-.022),h.fillStyle=f,ki(h,-284,-26,568,52,4),h.fill(),h===n&&(h.font=`700 20px ${Gt}`,h.fillStyle="#ffffff",h.textAlign="center",h.textBaseline="middle",h.fillText("A PRACTICAL INTRODUCTION TO MODERN ENCRYPTION",0,1)),h.restore());for(let[h,f,g]of[[n,"#f4c430","#1e1f22"],[e,zt(198),zt(128)]])if(h){h.save(),h.strokeStyle=f,h.lineWidth=18,h.beginPath(),h.arc(o,u-118,68,Math.PI,0),h.stroke(),[178,146,108,66].forEach((_,m)=>{h.strokeStyle=m%2===0?f:h===n?"#f6f4ee":zt(192),h.lineWidth=m===0?5:3,h.beginPath(),h.arc(o,u,_,0,Math.PI*2),h.stroke()});for(let _=0;_<52;_++){let m=_*Math.PI*2/52,p=_%2===0?146:162;h.strokeStyle=h===n?"#f6f4ee":zt(188),h.lineWidth=_%2===0?2.2:1.2,h.beginPath(),h.moveTo(o+Math.cos(m)*p,u+Math.sin(m)*p),h.lineTo(o+Math.cos(m)*176,u+Math.sin(m)*176),h.stroke()}h.fillStyle=f,h.beginPath(),h.arc(o,u-10,20,0,Math.PI*2),h.moveTo(o-11,u-2),h.lineTo(o-18,u+34),h.lineTo(o+18,u+34),h.lineTo(o+11,u-2),h.closePath(),h.fill(),h.fillStyle=g,h.beginPath(),h.arc(o,u-10,9,0,Math.PI*2),h.fill(),h.restore()}let d="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let h=0;h<26;h++){let f=h*Math.PI*2/26-Math.PI/2;Qe(n,null,d[h],o+Math.cos(f)*127,u+Math.sin(f)*127,`700 15px ${mt}`,h%2===0?"#f4c430":"#f6f4ee")}Qe(n,e,"JEAN-PHILIPPE AUMASSON",o,876,`700 28px ${Gt}`,"#f4c430","center",196),hm(n,e,o-122,946,20,"#f6f4ee","#1e1f22",194),Qe(n,e,"NO STARCH PRESS",o+18,946,`800 22px ${Gt}`,"#f6f4ee","center",192);break}}let c=n.createLinearGradient(0,0,56,0);if(c.addColorStop(0,"rgba(0,0,0,0.28)"),c.addColorStop(.58,"rgba(0,0,0,0.06)"),c.addColorStop(.66,"rgba(0,0,0,0.34)"),c.addColorStop(.76,"rgba(255,255,255,0.10)"),c.addColorStop(1,"rgba(0,0,0,0.0)"),n.fillStyle=c,n.fillRect(0,0,56,a),n.strokeStyle="rgba(255,255,255,0.07)",n.lineWidth=3,n.strokeRect(2,2,r-4,a-4),e){let l=e.createLinearGradient(30,0,48,0);l.addColorStop(0,zt(132)),l.addColorStop(.45,zt(80)),l.addColorStop(.82,zt(148)),l.addColorStop(1,zt(128)),e.fillStyle=l,e.fillRect(30,0,18,a)}}var Bd=[...sm,...lm],ah=384,lh=1024,ch=720,hh=1024;function uh(n){return!n||typeof n!="string"?null:n.startsWith("book:")?n.slice(5):n}function jM(n,e,t,i=14,s=6){let r=new kt(n,e,i,s),a=r.attributes.position;for(let o=0;o<a.count;o+=1){let l=a.getX(o)/Math.max(1e-4,n)+.5,u=Math.exp(-Math.pow((l-.07)/.045,2))+Math.exp(-Math.pow((l-.93)/.045,2)),d=Math.sin(l*Math.PI)*t-u*(t*.22);a.setZ(o,d)}return r.computeVertexNormals(),r}function QM(n,e){if(!e)return{map:null,bumpMap:null};let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d"),s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");if(i&&r){i.fillStyle="#fbf8f0",i.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let c=0;c<256;c+=2){let l=240+c*17%14;i.fillStyle=`rgb(${l}, ${l-3}, ${l-9})`,i.fillRect(c,0,1,256);let u=c%4===0?148:112;r.fillStyle=`rgb(${u}, ${u}, ${u})`,r.fillRect(c,0,1,256)}i.fillStyle="rgba(155, 138, 112, 0.08)";for(let c=16;c<256;c+=32)i.fillRect(c,0,2,256)}let a=n(new Tn(t));a.colorSpace=Vt,a.wrapS=a.wrapT=Xi,a.repeat.set(3,1);let o=n(new Tn(s));return o.wrapS=o.wrapT=Xi,o.repeat.set(3,1),{map:a,bumpMap:o}}function e2(n,e,t){if(!e)return null;let i=document.createElement("canvas");i.width=128,i.height=32;let s=i.getContext("2d");if(s){let[a,o]=t||["#c8a464","#2b303a"];for(let c=0;c<128;c+=8)s.fillStyle=c/8%2===0?a:o,s.fillRect(c,0,8,32);s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(0,24,128,8)}let r=n(new Tn(i));return r.colorSpace=Vt,r}function t2(n){let e=n?.books;if(!e)return null;if(Array.isArray(e)){let t=new Map;for(let i of e)i&&typeof i.id=="string"&&t.set(i.id,i);return t}return typeof e=="object"?new Map(Object.entries(e)):null}function n2(n){let e=t2(n);if(!e)return Bd;let t=new Map(Bd.map(s=>[s.id,s]));return(Array.isArray(n.books)?Array.from(e.keys(),s=>t.get(s)).filter(Boolean):Bd).map(s=>{let r=e.get(s.id);return r?{...s,title:r.title??s.title,subtitle:r.subtitle??s.subtitle,author:r.author??s.author,publisher:r.publisher??s.publisher,year:r.year??s.year,url:r.url??s.url,badgeEn:r.badge_en??r.badgeEn??s.badgeEn,badgeZh:r.badge_zh??r.badgeZh??s.badgeZh}:s})}function fm(n,e,t){if(!e)return n(new je({color:"#cfa968",roughness:.28,metalness:.85}));let i=document.createElement("canvas");i.width=768,i.height=96;let s=i.getContext("2d");if(s){let a=s.createLinearGradient(0,0,768,96);a.addColorStop(0,"#dfc084"),a.addColorStop(.5,"#c89f58"),a.addColorStop(1,"#e5c88e"),s.fillStyle=a,s.fillRect(0,0,768,96),s.strokeStyle="rgba(52, 36, 14, 0.55)",s.lineWidth=3,s.strokeRect(10,8,748,80),s.fillStyle="#8b6830";for(let o of[34,734])s.beginPath(),s.arc(o,48,6,0,Math.PI*2),s.fill();s.fillStyle="#2a1c0b",s.textAlign="center",s.textBaseline="middle",s.font='600 34px "Baskerville", "Palatino Linotype", Georgia, serif',s.fillText(String(t||""),384,50)}let r=n(new Tn(i));return r.colorSpace=Vt,n(new je({map:r,roughness:.3,metalness:.82}))}function pm({track:n=a=>a,shadow:e=!0,hasBrowserDom:t=typeof document<"u",textures:i=null,bookConfig:s=null,onTextureLoad:r=()=>{}}={}){function a(de,ge,Le,I=.032,Se=3){let le=new hn(de,ge,Le,Se,Math.min(I,de*.45,ge*.45,Le*.45));return n(nh(le,[de,ge,Le]))}let o=un(n(new je({color:"#6e4c32",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.006,roughness:.52,metalness:.06})),{rimColor:"#ffebc8",rimStrength:.14,rimPower:2.9}),c=un(n(new je({color:"#cfa87c",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#fff1d4",rimStrength:.15,rimPower:2.8}),l=un(n(new je({color:"#b89066",map:i?.wood||null,bumpMap:i?.wood||null,bumpScale:.007,roughness:.68,metalness:.03})),{rimColor:"#ffedd0",rimStrength:.1,rimPower:3}),u=n(new je({color:"#cfa968",roughness:.25,metalness:.88})),d=un(n(new je({color:"#e5ddd0",map:i?.linen||null,bumpMap:i?.linen||null,bumpScale:.008,roughness:.9})),{rimColor:"#fff4df",rimStrength:.16,rimPower:2.6}),h=n(new je({color:"#8f4f2d",roughness:.58,metalness:.06})),f=un(n(new Mn({color:"#9db5a5",roughness:.22,metalness:.02,clearcoat:.65,clearcoatRoughness:.16})),{rimColor:"#e8fff2",rimStrength:.18,rimPower:2.5}),g=n(new Pn({color:"#ffe6bd"})),_=QM(n,t),m=new Map,p=new _t;p.name="studio-bookshelf";let M=7.64,b=15.25,v=2.76,w=.26,x=M-w*2,P=new G(a(M-.16,.52,v-.14,.03,2),o);P.position.set(0,.34,0),P.castShadow=e,P.receiveShadow=e,p.add(P);let S=n(new dt(.1,.08,.1,16));for(let[de,ge]of[[-M/2+.38,-v/2+.32],[M/2-.38,-v/2+.32],[-M/2+.38,v/2-.32],[M/2-.38,v/2-.32]]){let Le=new G(S,u);Le.position.set(de,.05,ge),p.add(Le)}let E=a(w,b-.36,v,.04,3);for(let de of[-M/2+w/2,M/2-w/2]){let ge=new G(E,o);ge.position.set(de,(b-.36)/2+.18,0),ge.castShadow=e,ge.receiveShadow=e,p.add(ge)}let U=new G(a(M+.16,.22,v+.14,.03,2),o);U.position.set(0,b-.22,.04),U.castShadow=e,p.add(U);let F=new G(a(M+.32,.2,v+.26,.03,2),o);F.position.set(0,b-.04,.08),F.castShadow=e,p.add(F);let H=new G(n(new _n(M-.24,b-.65,.1)),l);H.position.set(0,b/2+.05,-v/2+.08),H.receiveShadow=e,p.add(H);let Y=n(new _n(.03,b-.72,.02));for(let de=-3;de<=3;de+=.75){let ge=new G(Y,o);ge.position.set(de,b/2+.05,-v/2+.14),p.add(ge)}let N=.22,X=a(x+.04,N,v-.14,.028,3),se=a(x+.04,.25,.09,.02,2),D=[.68,4.04,7.42,10.98,14.18];for(let de of D){let ge=new G(X,c);ge.position.set(0,de,.02),ge.castShadow=e,ge.receiveShadow=e,p.add(ge);let Le=new G(se,o);Le.position.set(0,de-.01,v/2-.03),p.add(Le)}let re=D[2]+N/2,J=D[3]-N/2,Q=J-re,ie=new G(a(.22,Q+.04,v-.2,.028,2),o);ie.position.set(0,re+Q/2,.01),ie.castShadow=e,ie.receiveShadow=e,p.add(ie);let Ne=D[2]-N/2-(D[1]+N/2),Fe=new G(a(.2,Ne+.04,v-.24,.024,2),o);Fe.position.set(0,D[1]+N/2+Ne/2,0),Fe.castShadow=e,p.add(Fe);for(let de of[-1.78,1.78]){let ge=new G(n(new _n(3.05,.032,.07)),g);ge.position.set(de,J-.018,.86),p.add(ge)}let ht=s?.left_plaque??s?.leftPlaque??"Literature",Ze=s?.right_plaque??s?.rightPlaque??"Research",ct=fm(n,t,ht),ue=fm(n,t,Ze),_e=n(new hn(1.72,.21,.028,2,.008)),Te=new G(_e,ct);Te.position.set(-1.78,D[2]-.01,v/2+.022),p.add(Te);let qe=new G(_e,ue);qe.position.set(1.78,D[2]-.01,v/2+.022),p.add(qe);let ke=[P,U,F,H,ie,Fe,Te,qe];function tt(de,ge,Le){let{thickness:I,height:Se,depth:le}=de.dimensions,Ce=de.binding,Ie=.022,L=Math.min(.036,I*.11),ne=null,ae=null,we=null,Ue=null;if(t){let Un=document.createElement("canvas");Un.width=ah,Un.height=lh;let Kn=Un.getContext("2d"),T=document.createElement("canvas");T.width=ah,T.height=lh;let V=T.getContext("2d");V&&(V.fillStyle="#808080",V.fillRect(0,0,ah,lh)),Kn&&ge(Kn,V,de,ah,lh),ne=n(new Tn(Un)),ne.colorSpace=Vt,ne.anisotropy=8,ae=n(new Tn(T));let oe=document.createElement("canvas");oe.width=ch,oe.height=hh;let ee=oe.getContext("2d"),K=document.createElement("canvas");K.width=ch,K.height=hh;let ze=K.getContext("2d");ze&&(ze.fillStyle="#808080",ze.fillRect(0,0,ch,hh)),ee&&Le(ee,ze,de,ch,hh),we=n(new Tn(oe)),we.colorSpace=Vt,we.anisotropy=8,Ue=n(new Tn(K)),m.set(de.id,{image:oe,dataUrl:""})}let rt=new _t;rt.name=`studio-book-${de.id}`;let Lt=n(new je({color:t?"#ffffff":Ce.spineColor,map:ne,bumpMap:ae,bumpScale:.0055,roughness:Ce.roughness,metalness:Ce.metalness})),Ut=n(new je({color:t?"#ffffff":Ce.coverColor,map:we,bumpMap:Ue,bumpScale:.0048,roughness:Ce.roughness,metalness:Ce.metalness,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),Ft=n(new je({color:Ce.coverColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:Ce.roughness,metalness:Ce.metalness})),Zt=n(new je({color:Ce.backColor,bumpMap:i?.linen||null,bumpScale:.003,roughness:Ce.roughness,metalness:Ce.metalness})),Wt=n(new je({color:Ce.pageTint||"#f6f2e8",map:_.map,bumpMap:_.bumpMap,bumpScale:.004,roughness:.88,metalness:0})),rn=e2(n,t,Ce.headbandColors),ln=n(new je({color:t?"#ffffff":Ce.headbandColors?.[0]||"#c8a464",map:rn,roughness:.82})),jt=new _t;jt.position.set(0,Se/2,0),rt.add(jt);let bn=n(jM(I,Se,L)),fn=new G(bn,Lt);if(fn.position.set(0,0,le/2-.004),fn.castShadow=e,fn.receiveShadow=e,jt.add(fn),Ce.raisedBands&&Ce.raisedBands>0){let Un=[];for(let V=0;V<=8;V+=1){let oe=V/8,ee=(oe-.5)*(I*.96),K=Math.sin(oe*Math.PI)*L+.009;Un.push(new C(ee,0,K))}let Kn=n(new qi(new Gn(Un),12,.011,7,!1)),T=[.17,.39,.61,.83].slice(0,Ce.raisedBands);for(let V of T){let oe=new G(Kn,Zt.color?Lt:u);oe.position.set(0,Se*(V-.5),le/2-.004),jt.add(oe)}}let $n=n(new hn(Ie,Se,le,2,.006)),Zn=new G($n,Ft);Zn.position.set(I/2-Ie/2,0,0),Zn.castShadow=e,Zn.receiveShadow=e,jt.add(Zn);let Nn=new G($n,Zt);Nn.position.set(-I/2+Ie/2,0,0),Nn.castShadow=e,Nn.receiveShadow=e,jt.add(Nn);let An=new G(n(new kt(le-.01,Se-.01)),Ut);An.rotation.y=Math.PI/2,An.position.set(I/2+8e-4,0,0),An.castShadow=!1,An.receiveShadow=e,jt.add(An);let ii=Math.max(.05,I-Ie*2-.004),hi=Se-.068,si=le-.058,Jn=new G(n(new _n(ii,hi,si)),Wt);Jn.position.set(0,0,.016),Jn.castShadow=e,Jn.receiveShadow=e,jt.add(Jn);let zi=n(new dt(.016,.016,ii*.94,10));zi.rotateZ(Math.PI/2);for(let Un of[.036,Se-.036]){let Kn=new G(zi,ln);Kn.position.set(0,Un-Se/2,le/2-.014),jt.add(Kn)}return{group:rt,pivot:jt,hitMeshes:[fn,Zn,Nn,An,Jn]}}let Je=[],ve=[];function Ee({books:de,paintSpineFn:ge,paintCoverFn:Le,startX:I,shelfY:Se}){if(de.length===0)return;let le=I,Ce=1.08;de.forEach((we,Ue)=>{let{thickness:rt,depth:Lt}=we.dimensions,Ut=le+rt/2,Ft=Ce-Lt/2,Zt=tt(we,ge,Le),Wt=(Ue%3-1)*.004;Zt.group.position.set(Ut,Se,Ft),Zt.group.rotation.z=Wt,p.add(Zt.group);let rn={...we,index:Je.length,group:Zt.group,pivot:Zt.pivot,hitMeshes:Zt.hitMeshes,restX:Ut,restY:Se,restZ:Ft,restRotZ:Wt,curPull:0,curSelect:0};Je.push(rn),ve.push({id:`book:${we.id}`,targets:Zt.hitMeshes,recursive:!1}),le+=rt+.016});let Ie=new _t;Ie.name="studio-bookend",Ie.position.set(le+.06,Se,.22);let L=new G(n(new hn(.05,1.36,1.18,2,.014)),u);L.position.set(-.03,.68,0),L.castShadow=e,Ie.add(L);let ne=new G(n(new hn(.32,.042,1.18,2,.012)),u);ne.position.set(.11,.021,0),Ie.add(ne);let ae=new G(a(.2,.84,.92,.028,2),o);ae.position.set(.1,.44,0),ae.castShadow=e,Ie.add(ae),p.add(Ie)}let $=n2(s);Ee({books:$.filter(de=>de.column==="literature"),paintSpineFn:om,paintCoverFn:am,startX:-3.4,shelfY:re}),Ee({books:$.filter(de=>de.column==="tech"),paintSpineFn:um,paintCoverFn:dm,startX:.24,shelfY:re}),ve.push({id:"bookcase",targets:ke,recursive:!1});let ye=D[3]+N/2,Pe=os(n,[[0,0],[.34,0],[.38,.05],[.52,.42],[.54,.88],[.44,1.12],[.19,1.24],[.16,1.78],[.24,1.92],[.27,1.96],[.22,1.96],[.13,1.78],[0,1.18]],40),De=new G(Pe,f);De.position.set(2.12,ye,.16),De.castShadow=e,De.receiveShadow=e,p.add(De);let Ke=D[0]+N/2;{let I=new G(n(new hn(2.35,1.48,1.9,3,.05)),d);I.position.set(-1.85,Ke+1.48/2,.08),I.castShadow=e,I.receiveShadow=e,p.add(I);let Se=new G(n(new hn(2.35+.06,.2,1.96,2,.04)),d);Se.position.set(-1.85,Ke+1.48-.08,.08),p.add(Se);let le=new G(n(new hn(.38,.12,.05,2,.02)),h);le.position.set(-1.85,Ke+1.48*.52,1.05),p.add(le)}let Be=new Map(Je.map(de=>[de.id,de])),it=null,B=null,He=0,et=0,R=0,y=0;function Z(de){let ge=uh(de);return ge&&Be.get(ge)||null}function q(de){let ge=uh(de),Le=m.get(ge);if(!Le)return"";if(Le.dataUrl)return Le.dataUrl;try{let I=document.createElement("canvas");I.width=360,I.height=512;let Se=I.getContext("2d");Se&&(Se.drawImage(Le.image,0,0,I.width,I.height),Le.dataUrl=I.toDataURL("image/jpeg",.9))}catch{}return Le.dataUrl}function ce(de){it=uh(de)}function Ae(){He=0,et=0}function Re(de){let ge=uh(de);ge!==B&&Ae(),B=ge}function j(de=0,ge=0){return B?(He=gi.clamp(He+de,-1.45,1.15),et=gi.clamp(et+ge,-.38,.38),!0):!1}function pe(de=1){if(!Je.length)return null;let ge=B?Je.findIndex(Se=>Se.id===B):-1,I=((ge>=0?ge:de>=0?-1:0)+de+Je.length)%Je.length;return Je[I]||null}function k(){p.updateWorldMatrix(!0,!1);let de=new C(0,re+1.14,.35),ge=new C(0,re+1.24,7.85);return{target:de.applyMatrix4(p.matrixWorld).toArray(),position:ge.applyMatrix4(p.matrixWorld).toArray()}}function he(de){let ge=Z(de);if(!ge)return k();p.updateWorldMatrix(!0,!1);let Le=ge.restY+ge.dimensions.height*.5+.08,I=ge.restZ+ge.dimensions.depth+.26,Se=Math.max(4.55,ge.dimensions.height*2.12),le=Math.min(ge.restX+.48,3.32),Ce=Math.min(ge.restX+.68,3.48),Ie=new C(le,Le,I),L=new C(Ce,Le+.12,I+Se);return{target:Ie.applyMatrix4(p.matrixWorld).toArray(),position:L.applyMatrix4(p.matrixWorld).toArray()}}function fe({evening:de=!1}={}){g.color.set(de?"#ffdca3":"#fff0d4")}function Me({dt:de=1/60}={}){let ge=Math.min(1,de*10.5);R+=(He-R)*Math.min(1,de*14),y+=(et-y)*Math.min(1,de*14);let Le=!1;for(let I of Je){let Se=B===I.id,le=Se?1:0,Ce=it===I.id&&le===0?1:0;I.curSelect+=(le-I.curSelect)*ge,I.curPull+=(Ce-I.curPull)*ge,Math.abs(le-I.curSelect)<5e-4&&(I.curSelect=le),Math.abs(Ce-I.curPull)<5e-4&&(I.curPull=Ce);let Ie=gi.smoothstep(I.curSelect,0,.46),L=gi.smoothstep(I.curSelect,.48,1),ne=I.dimensions.depth+.14,ae=I.curPull*(1-Ie)*.22+Ie*ne+L*.14,we=I.curPull*(1-Ie)*.02+L*.11,Ue=L*.06,rt=Se?R*L:0,Lt=Se?y*L:0,Ut=I.curPull*(1-Ie)*.03,Ft=I.restX+Ue,Zt=I.restY+we,Wt=I.restZ+ae,rn=-(le>0?0:Ut)-L*.64+rt,ln=I.restRotZ*(1-Ie),jt=-L*.045+Lt,{position:bn,rotation:fn}=I.group;bn.x===Ft&&bn.y===Zt&&bn.z===Wt&&fn.x===0&&fn.y===rn&&fn.z===ln&&I.pivot.rotation.x===jt||(bn.set(Ft,Zt,Wt),fn.set(0,rn,ln),I.pivot.rotation.x=jt,Le=!0)}return Le}return r(),{bookcaseGroup:p,books:Je,interactiveItems:ve,getBookById:Z,getAdjacentBook:pe,getCoverPreviewDataUrl:q,setHoveredBook:ce,setSelectedBook:Re,rotateSelectedBook:j,resetSelectedBookInspect:Ae,getSelectedBookId:()=>B,getBookcaseFocusPose:k,getBookFocusPose:he,setAtmosphere:fe,update:Me}}function s2(n){if(typeof document<"u"){let e=document.querySelector('link[rel="icon"]')?.getAttribute("href")||"",i=e.indexOf("/assets/images/retro-icon.svg");if(i>=0)return e.slice(0,i)+n}return n}function ar(n,e,t){let i=-n/2,s=-e/2,r=Math.min(t,n/2,e/2),a=new Li;return a.moveTo(i+r,s),a.lineTo(i+n-r,s),a.quadraticCurveTo(i+n,s,i+n,s+r),a.lineTo(i+n,s+e-r),a.quadraticCurveTo(i+n,s+e,i+n-r,s+e),a.lineTo(i+r,s+e),a.quadraticCurveTo(i,s+e,i,s+e-r),a.lineTo(i,s+r),a.quadraticCurveTo(i,s,i+r,s),a}function r2(n,e,t){let i=n/2,s=Math.min(t,i,e),r=new Li;return r.moveTo(-i,e/2),r.lineTo(i,e/2),r.lineTo(i,-e/2+s),r.quadraticCurveTo(i,-e/2,i-s,-e/2),r.lineTo(-i+s,-e/2),r.quadraticCurveTo(-i,-e/2,-i,-e/2+s),r.closePath(),r}function gm({shadow:n=!0,initialLanguage:e="en",initialLidOpen:t=!0,bookConfig:i=null,onTextureLoad:s=()=>{}}={}){W0(.024);let r=new Set,a=!1,o=A=>(A&&typeof A.dispose=="function"&&r.add(A),A),c=new _t;c.name="studio-root";let l=typeof document<"u"&&typeof Image<"u",u=l?new ia:null;function d(A,W="#d8d0c4"){let be=o(new je({color:l?"#ffffff":W,roughness:.58,metalness:.02}));if(u){let Oe=o(u.load(s2(A),z=>{z.colorSpace=Vt,be.needsUpdate=!0,s()}));Oe.colorSpace=Vt,be.map=Oe}return be}let h=$0(o),f=Z0(o,h.contactShadow),g=o(h.wood.clone());g.wrapS=g.wrapT=Xi,g.repeat.set(7,7),g.needsUpdate=!0;function _(A,W,be,Oe=.036,z=3){let ut=new hn(A,W,be,z,Math.min(Oe,A*.45,W*.45,be*.45));return o(nh(ut,[A,W,be]))}let m=o(new je({color:"#e7dfd2",map:h.plaster,bumpMap:h.plaster,bumpScale:.008,roughness:.94,metalness:0,side:fi})),p=o(new je({color:"#ded4c3",map:h.plaster,bumpMap:h.plaster,bumpScale:.008,roughness:.95,metalness:0,side:fi})),M=o(new je({color:"#eeeae0",map:h.plaster,bumpMap:h.plaster,bumpScale:.005,roughness:.96,metalness:0,side:fi})),b=o(new je({color:"#be986e",map:g,bumpMap:g,bumpScale:.006,roughness:.7,metalness:.03,side:fi})),v=o(new je({color:"#9c7852",roughness:.86,metalness:.02})),w=un(o(new je({color:"#c79e72",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.62,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),x=un(o(new je({color:"#8f6845",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.64,metalness:.05})),{rimColor:"#f5e2bc",rimStrength:.12,rimPower:3}),P=un(o(new je({color:"#725035",map:h.wood,bumpMap:h.wood,bumpScale:.005,roughness:.56,metalness:.05})),{rimColor:"#f5e0b8",rimStrength:.12,rimPower:3}),S=un(o(new je({color:"#cda77b",map:h.wood,bumpMap:h.wood,bumpScale:.005,roughness:.58,metalness:.04})),{rimColor:"#f7e8ca",rimStrength:.12,rimPower:3}),E=un(o(new je({color:"#be9568",map:h.wood,bumpMap:h.wood,bumpScale:.006,roughness:.6,metalness:.04})),{rimColor:"#f7e6c4",rimStrength:.12,rimPower:3}),U=un(o(new je({color:"#9c968d",map:h.felt,bumpMap:h.felt,bumpScale:.012,roughness:.95,metalness:.01})),{rimColor:"#f5ead6",rimStrength:.1,rimPower:2.9}),F=un(o(new je({color:"#ddd4c4",map:h.linen,bumpMap:h.linen,bumpScale:.01,roughness:.96,metalness:0})),{rimColor:"#f7ecda",rimStrength:.08,rimPower:3}),H=un(o(new je({color:"#c0af96",map:h.linen,bumpMap:h.linen,bumpScale:.01,roughness:.95,metalness:0})),{rimColor:"#f5e8d2",rimStrength:.08,rimPower:3}),Y=un(o(new je({color:"#dcd3c4",map:h.linen,bumpMap:h.linen,bumpScale:.008,roughness:.93,metalness:0,emissiveMap:h.linen,emissive:"#ffe2b8",emissiveIntensity:0})),{rimColor:"#f7ecd8",rimStrength:.14,rimPower:2.8}),N=un(o(new je({color:"#bf6840",bumpMap:h.plaster,bumpScale:.005,roughness:.78,metalness:.03})),{rimColor:"#f8e0bc",rimStrength:.14,rimPower:2.8}),X=o(new je({color:"#c7a160",roughness:.28,metalness:.84})),se=un(o(new Mn({color:"#e8e1d5",roughness:.3,metalness:.02,clearcoat:.4,clearcoatRoughness:.24})),{rimColor:"#faf1e2",rimStrength:.12,rimPower:2.8}),D=o(new je({color:"#f2efe8",map:h.paper,bumpMap:h.paper,bumpScale:.004,roughness:.88,metalness:0})),re=o(new Mn({color:"#ffffff",roughness:.08,metalness:0,transparent:!0,opacity:.11,clearcoat:1,clearcoatRoughness:.06}));function J(A=!1){if(!l)return null;let W=document.createElement("canvas");W.width=768,W.height=768;let be=W.getContext("2d");if(!be)return null;let Oe=be.createLinearGradient(0,0,0,768);if(A?(Oe.addColorStop(0,"#0e172c"),Oe.addColorStop(.45,"#1d2d4e"),Oe.addColorStop(.74,"#3e4568"),Oe.addColorStop(1,"#7a5952")):(Oe.addColorStop(0,"#c2dcf5"),Oe.addColorStop(.46,"#e2effb"),Oe.addColorStop(.75,"#fbf2df"),Oe.addColorStop(1,"#f7dfba")),be.fillStyle=Oe,be.fillRect(0,0,768,768),A){be.fillStyle="rgba(255, 250, 236, 0.78)";for(let ot=0;ot<48;ot++){let yt=(ot*173+41)%720+24,Rt=(ot*97+19)%360+24,at=ot%3===0?1.8:1.1;be.beginPath(),be.arc(yt,Rt,at,0,Math.PI*2),be.fill()}be.save(),be.fillStyle="#fff3d1",be.beginPath(),be.arc(540,178,30,0,Math.PI*2),be.fill(),be.fillStyle="#162441",be.beginPath(),be.arc(552,170,27,0,Math.PI*2),be.fill(),be.restore()}else{let ot=be.createRadialGradient(512,340,14,512,340,240);ot.addColorStop(0,"rgba(255, 252, 238, 0.96)"),ot.addColorStop(.35,"rgba(255, 236, 194, 0.56)"),ot.addColorStop(1,"rgba(255, 236, 194, 0)"),be.fillStyle=ot,be.fillRect(0,0,768,768),be.fillStyle="rgba(255, 252, 246, 0.55)";for(let[yt,Rt,at,qt]of[[190,210,120,26],[250,204,85,22],[580,168,110,22]])be.beginPath(),be.ellipse(yt,Rt,at,qt,0,0,Math.PI*2),be.fill()}let z=A?[{y:505,amp:46,freq:.007,phase:.4,color:"#27334d"},{y:566,amp:34,freq:.011,phase:1.9,color:"#1d263b"},{y:632,amp:24,freq:.016,phase:3.4,color:"#141a29"}]:[{y:505,amp:46,freq:.007,phase:.4,color:"#b7c8d8"},{y:566,amp:34,freq:.011,phase:1.9,color:"#94abbc"},{y:632,amp:24,freq:.016,phase:3.4,color:"#6f877d"}];for(let ot of z){be.fillStyle=ot.color,be.beginPath(),be.moveTo(0,768);for(let yt=0;yt<=768;yt+=12){let Rt=Math.sin(yt*ot.freq+ot.phase)*ot.amp+Math.cos(yt*ot.freq*2.1-ot.phase)*(ot.amp*.42);be.lineTo(yt,ot.y-Rt)}be.lineTo(768,768),be.closePath(),be.fill()}let ut=o(new Tn(W));return ut.colorSpace=Vt,ut}let Q=J(!1),ie=J(!0),Ne=null,Fe=null,ht=new Ve("#dcebfb"),Ze=new Ve("#16223b"),ct=new Ve("#7087ae"),ue=new Ve("#ffffff"),_e=o(new Pn({color:"#fff5e0",transparent:!0,opacity:.06})),Te=o(new Pn({color:l?"#ffffff":"#dcebfb",map:Q}));function qe(A,W,be){if(!u)return;let Oe=new URL(`../images/studio-photos/${A}`,import.meta.url);o(u.load(Oe.href,z=>{if(a)return;z.colorSpace=Vt,z.anisotropy=4;let ut=z.image.width/z.image.height,ot=Math.min(1,W/ut),yt=Math.min(1,ut/W);z.repeat.set(ot,yt),z.offset.set((1-ot)*.5,(1-yt)*.18),be(z),jh(),s()}))}let ke=o(new Pn({color:"#ffebc4"})),tt=d("/assets/images/photography/dongling-pass.webp","#7b94a8");function Je({width:A,height:W,depth:be=.14,border:Oe=.13,matInset:z=.22,artMaterial:ut}){let ot=new _t;ot.name="studio-photo-frame";let yt=new G(_(A,W,be,Math.min(.034,be*.32),3),x);yt.castShadow=n,yt.receiveShadow=n,ot.add(yt);let Rt=Math.max(.2,A-Oe*2),at=Math.max(.2,W-Oe*2),qt=new G(o(new kt(Rt,at)),D);qt.position.z=be/2+.004,ot.add(qt);let pn=Math.max(.15,Rt-z*2),Jt=Math.max(.15,at-z*2),xt=new G(o(new kt(pn,Jt)),ut);xt.position.z=be/2+.009,ot.add(xt);let Kt=new G(o(new kt(Rt,at)),re);return Kt.position.z=be/2+.013,ot.add(Kt),ot}let ve=o(new je({color:"#cfd5de",roughness:.28,metalness:.8})),Ee=o(new je({color:"#dfe4ec",roughness:.2,metalness:.86})),$=o(new je({color:"#1b1d22",roughness:.72,metalness:.18})),ye=o(new je({color:"#22252b",roughness:.56,metalness:.12})),Pe=o(new Pn({color:"#dcebff",transparent:!0,opacity:.08})),De=o(new je({color:"#202329",roughness:.45,metalness:.45})),Ke=o(new je({color:"#07090d",roughness:.52,metalness:.06,envMapIntensity:.1})),Be=o(new Pn({color:"#06070a"})),it=o(new je({color:"#1b2c48",roughness:.08,metalness:.65})),B=o(new Pn({color:"#28c840"})),He=o(new Pn({color:"#32d74b"})),et=o(new je({color:"#181a1f",roughness:.9,metalness:.05})),R=o(new je({color:"#d8dce2",roughness:.3,metalness:.78})),y=o(new je({color:"#14161b",roughness:.6,metalness:.4})),Z=o(new Vn({blending:Ni,depthTest:!0,depthWrite:!0,transparent:!1,side:fi,vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `})),q=new _t;q.name="studio-room-shell";let ce=32.4,Ae=29.6,Re=26,j=-7.4,pe=j+Re,k=7.6,he=-7.2,fe=22.4,Me=-16.2,de=16.2,ge=3.8,Le=2.6,I=11.4,Se=10.6,le=I-.4,Ce=Se-.4,Ie=-Se/2+.08,L=Se/2-.2,ne=new G(o(new kt(ce,Ae)),b);ne.rotation.x=-Math.PI/2,ne.position.set(0,j,k),ne.receiveShadow=n,q.add(ne);let ae=o(new kt(.045,Ae));ae.rotateX(-Math.PI/2);for(let A=-14.4;A<=14.4;A+=2.4){let W=new G(ae,v);W.position.set(A,j+.004,k),q.add(W)}let we=new G(o(new kt(ce,Ae)),M);we.rotation.x=Math.PI/2,we.position.set(0,pe,k),q.add(we);let Ue=new _t;Ue.name="studio-ceiling-pendant",Ue.position.set(-.4,pe,6.2);let rt=new G(os(o,[[0,0],[.48,0],[.46,-.06],[.36,-.14],[.08,-.18],[0,-.18]],28),X);Ue.add(rt);let Lt=new G(o(new dt(.032,.032,3.1,12)),X);Lt.position.y=-1.62,Ue.add(Lt);let Ut=new G(os(o,[[0,0],[.12,0],[.34,-.14],[.42,-.24],[0,-.24]],28),X);Ut.position.y=-2.72,Ue.add(Ut);let Ft=new G(os(o,[[.38,0],[.95,-.18],[1.68,-.58],[2.08,-1.06],[2.12,-1.24],[2.04,-1.28],[1.96,-1.16],[1.56,-.64],[.36,-.06]],44),Y);Ft.name="studio-ceiling-pendant-shade",Ft.position.y=-2.86,Ft.castShadow=n,Ue.add(Ft);let Zt=o(new je({color:"#f3eee6",roughness:.62,emissive:"#ffe2bd",emissiveIntensity:0})),Wt=new G(o(new Ai(.46,20,16)),Zt);Wt.name="studio-ceiling-pendant-bulb",Wt.scale.set(1.12,.86,1.12),Wt.position.y=-3.72,Ue.add(Wt);let rn=new Ds("#ffe9cb",0,0,Math.PI*.41,1,2);rn.name="studio-ceiling-downlight",rn.position.y=-4.26,rn.target.position.y=-8;let ln=new Di("#ffe0b5",0,0,2);ln.name="studio-ceiling-spill",ln.position.copy(rn.position),Ue.add(rn,rn.target,ln),q.add(Ue);let jt=j+Re/2,bn=new G(o(new kt(ce,Re)),m);bn.position.set(0,jt,he),bn.receiveShadow=n,q.add(bn);let fn=new G(o(new kt(ce,Re)),p);fn.rotation.y=Math.PI,fn.position.set(0,jt,fe),fn.receiveShadow=n,q.add(fn);let $n=new Li;$n.moveTo(-Ae/2,-Re/2),$n.lineTo(Ae/2,-Re/2),$n.lineTo(Ae/2,Re/2),$n.lineTo(-Ae/2,Re/2),$n.closePath();let Zn=k-Le,Nn=ge-jt,An=new Qs;An.moveTo(Zn-le/2,Nn+Ie),An.lineTo(Zn-le/2,Nn+L),An.lineTo(Zn+le/2,Nn+L),An.lineTo(Zn+le/2,Nn+Ie),An.closePath(),$n.holes.push(An);let ii=o(new ea($n)),hi=ii.getAttribute("uv");for(let A=0;A<hi.count;A++)hi.setXY(A,hi.getX(A)/Ae+.5,hi.getY(A)/Re+.5);let si=new G(ii,m);si.name="studio-west-wall",si.rotation.y=Math.PI/2,si.position.set(Me,jt,k),si.receiveShadow=n,q.add(si);let Jn=new G(o(new kt(Ae,Re)),m);Jn.rotation.y=-Math.PI/2,Jn.position.set(de,jt,k),Jn.receiveShadow=n,q.add(Jn);let zi=.72,At=j+zi/2,Un=o(new _n(ce,zi,.12)),Kn=o(new _n(.12,zi,Ae)),T=new G(Un,w);T.position.set(0,At,he+.06),q.add(T);let V=new G(Un,w);V.position.set(0,At,fe-.06),q.add(V);let oe=new G(Kn,w);oe.position.set(Me+.06,At,k),q.add(oe);let ee=new G(Kn,w);ee.position.set(de-.06,At,k),q.add(ee);let K=j+5.2,ze=o(new _n(ce,.14,.09)),Ye=o(new _n(.09,.14,Ae));for(let[A,W]of[[he+.045,K],[fe-.045,K]]){let be=new G(ze,w);be.position.set(0,W,A),q.add(be)}let Xe=new G(Ye,w);Xe.position.set(de-.045,K,k),q.add(Xe);let nt=j+.032,lt=ar(16.6,11.8,.85),bt=o(new li(lt,{depth:.018,bevelEnabled:!1,curveSegments:16}));bt.rotateX(-Math.PI/2);let Tt=new G(bt,H);Tt.position.set(.2,j+.002,2.5),Tt.receiveShadow=n,q.add(Tt);let st=ar(15.6,10.8,.65),Ot=o(new li(st,{depth:.014,bevelEnabled:!1,curveSegments:16}));Ot.rotateX(-Math.PI/2);let on=new G(Ot,F);on.position.set(.2,j+.018,2.5),on.receiveShadow=n,q.add(on);let Yt=j+.032,O=ar(18.4,10.8,.95),me=o(new li(O,{depth:.03,bevelEnabled:!1,curveSegments:16}));me.rotateX(-Math.PI/2);let te=new G(me,F);te.position.set(-1,j+.002,15.8),te.receiveShadow=n,q.add(te);let Ge=new _t;Ge.name="studio-window",Ge.position.set(Me+.08,ge,Le),Ge.rotation.y=Math.PI/2;let We=new C,Ct=new Nt;function en(A){return Ct.copy(Ge.matrixWorld).invert(),We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct)}let jn={value:new C(0,0,16)};Te.side=Cn,Te.customProgramCacheKey=()=>"studio-window-vista-depth",Te.onBeforeCompile=A=>{A.uniforms.studioVistaEye=jn,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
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
            float azimuthSpan = 3.7 * atan(${le.toFixed(2)} * 0.5 / referenceDepth);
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
      `).replace("#include <map_fragment>",Mt.map_fragment.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",`
          vec3 sightline = studioLandscapePos - studioVistaEye;
          vec2 farUv = projectVista(sightline, 62.0);
          float depth = mix(30.0, 62.0, smoothstep(0.08, 0.43, farUv.y));
          vec2 vistaUv = softenVistaEdges(projectVista(sightline, depth));
          vec2 photoUv = (mapTransform * vec3(vistaUv, 1.0)).xy;
          vec4 sampledDiffuseColor = texture2D( map, photoUv );
        `))};let Xn=new G(o(new Ai(52,48,32)),Te);Xn.name="studio-window-vista",Xn.raycast=()=>!1,Xn.onBeforeRender=(A,W,be)=>{jn.value.copy(en(be))},Ge.add(Xn);let Dt=le/Ce;qe("window-vista.webp",Dt,A=>{Ne=A}),qe("window-vista-dusk.webp",Dt,A=>{Fe=A});let Xt=L-Ie,qn=(Ie+L)/2,It=new G(o(new kt(le,Xt)),_e);It.name="studio-window-glass",It.position.set(0,qn,.035),It.onBeforeRender=(A,W,be)=>{let Oe=en(be),ut=1-gi.clamp(Oe.z/Math.max(Oe.length(),1),0,1);_e.opacity=(Hs?.08:.06)+.09*ut*ut},Ge.add(It);let En=.58,Rn=o(new kt(En,Xt)),vi=o(new kt(le,En));for(let A of[-1,1]){let W=new G(Rn,m);W.name="studio-window-jamb-reveal",W.rotation.y=-A*Math.PI/2,W.position.set(A*le/2,qn,-.08-En/2),W.receiveShadow=n,Ge.add(W);let be=new G(vi,m);be.name="studio-window-sill-reveal",be.rotation.x=A*Math.PI/2,be.position.set(0,A>0?L:Ie,-.08-En/2),be.receiveShadow=n,Ge.add(be)}let Yn=new Li,Ta=(I+.44)/2,Gd=(I-.36)/2;Yn.moveTo(-Ta,.88),Yn.lineTo(Ta,.88),Yn.lineTo(Ta,-.62),Yn.lineTo(Gd,-.62),Yn.quadraticCurveTo(0,.44,-Gd,-.62),Yn.lineTo(-Ta,-.62),Yn.closePath();let vm=o(new li(Yn,{depth:.26,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:24})),fh=new G(vm,w);fh.position.set(0,Se/2-.42,.02),fh.castShadow=n,Ge.add(fh);let ph=new G(_(I+.92,.24,.42,.04,3),w);ph.position.set(0,Se/2+.46,.18),ph.castShadow=n,Ge.add(ph);let Aa=new G(_(I+1.16,.32,.88,.05,3),w);Aa.position.set(0,-Se/2-.05,.38),Aa.castShadow=n,Aa.receiveShadow=n,Ge.add(Aa);for(let A of[-I/2,I/2]){let W=new G(_(.36,Se,.28,.03,2),w);W.position.set(A,0,.12),W.castShadow=n,Ge.add(W)}let mh=new G(_(.18,Se-.3,.22,.025,2),w);mh.position.set(0,0,.12),mh.castShadow=n,Ge.add(mh);let gh=new G(_(I-.3,.16,.2,.025,2),w);gh.position.set(0,.85,.12),gh.castShadow=n,Ge.add(gh);let Vd=new G(o(new hn(.08,.34,.04,2,.015)),X);Vd.position.set(0,-.35,.24),Ge.add(Vd);let _h=new G(o(new dt(.018,.014,.24,10)),X);_h.rotation.z=.35,_h.position.set(.05,-.42,.28),Ge.add(_h);let lr=Se/2+.85,ho=1.06,Ea=new G(o(new dt(.075,.075,I+4.6,18)),X);Ea.name="studio-curtain-rod",Ea.rotation.z=Math.PI/2,Ea.position.set(0,lr,ho),Ge.add(Ea);for(let A of[-1,1]){let W=new G(o(new Ai(.17,18,14)),X);W.position.set(A*((I+4.6)/2+.12),lr,ho),Ge.add(W);let be=new G(o(new dt(.045,.045,ho,10)),X);be.rotation.x=Math.PI/2,be.position.set(A*(I/2+1.55),lr,ho/2),Ge.add(be)}let uo=o(new Mn({color:"#f5f0e6",map:h.voile,bumpMap:h.linen,bumpScale:.004,transparent:!0,opacity:.88,side:Hn,depthWrite:!1,roughness:.9,metalness:0,sheen:1,sheenColor:new Ve("#fff6e6"),sheenRoughness:.42,emissive:new Ve("#ffeccb"),emissiveIntensity:.14})),ym=X,Sm=(j-Ge.position.y+.18)*-1+(lr-.16),vh=[-1,1].map(A=>{let W=Y0(o,{side:A,height:Sm,topY:lr-.16,baseZ:ho,outerX:I/2+2.05,openInnerX:I/2+.22,closedInnerX:.05,pleats:11,material:uo,ringMaterial:ym,rodY:lr});return Ge.add(W.group),W}),Hd=vh.map(A=>A.mesh),ui=0,cr=0;q.add(Ge);let ri=pm({track:o,shadow:n,hasBrowserDom:l,textures:h,bookConfig:i,onTextureLoad:s}),yh=ri.bookcaseGroup;yh.position.set(11.45,j,-5.58),yh.rotation.y=0,q.add(yh),f(q,11.45,j+.004,-5.58,8.1,3.2,.42,0);let Sh=Je({width:4.32,height:2.76,artMaterial:tt});Sh.rotation.y=-Math.PI/2,Sh.position.set(de-.08,4.2,8.3),q.add(Sh);let Ri=new _t;Ri.name="studio-east-credenza",Ri.position.set(de-1.55,j,8.3);let Ra=new G(_(2.55,3.45,9.8,.08,3),P);Ra.position.y=2.92,Ra.castShadow=n,Ra.receiveShadow=n,Ri.add(Ra);let Mh=new G(o(new kt(9.2,2.95)),$);Mh.rotation.y=-Math.PI/2,Mh.position.set(-1.28,2.92,0),Ri.add(Mh);let Mm=_(.07,2.88,.16,.02,2);for(let A=-4.45;A<=4.45;A+=.31){let W=new G(Mm,w);W.position.set(-1.29,2.92,A),W.castShadow=n,Ri.add(W)}for(let A of[-.28,.28]){let W=new G(o(new dt(.028,.028,.62,12)),X);W.position.set(-1.35,2.92,A),Ri.add(W)}for(let[A,W]of[[-.95,-4.2],[.95,-4.2],[-.95,4.2],[.95,4.2]]){let be=new G(o(new dt(.13,.08,1.22,14)),x);be.position.set(A,.61,W),be.castShadow=n,Ri.add(be)}let Pa=4.65,as=new _t;as.name="studio-turntable",as.position.set(-.06,Pa,-1.75);let Ca=new G(_(1.78,.24,2.24,.04,3),w);Ca.position.y=.12,Ca.castShadow=n,Ca.receiveShadow=n,as.add(Ca);let Wd=new G(o(new dt(.72,.74,.06,36)),Ee);Wd.position.set(.04,.27,.14),as.add(Wd);let hr=new _t;hr.position.set(.04,.305,.14);let bm=o(new je({color:"#111317",roughness:.22,metalness:.35})),xm=new G(o(new dt(.69,.69,.016,40)),bm);hr.add(xm);let wm=new G(o(new dt(.23,.23,.02,28)),N);hr.add(wm);let Tm=new G(o(new dt(.018,.018,.06,12)),X);hr.add(Tm),as.add(hr);let Xd=new G(o(new dt(.11,.13,.1,18)),X);Xd.position.set(-.56,.29,-.68),as.add(Xd);let Ia=new G(o(new dt(.016,.016,1.05,10)),X);Ia.rotation.x=Math.PI/2,Ia.rotation.z=-.32,Ia.position.set(-.38,.35,-.22),as.add(Ia);let bh=new G(o(new hn(1.74,.34,2.18,2,.03)),re);bh.position.set(.28,.56,0),bh.rotation.z=-.34,as.add(bh),Ri.add(as);let ks=new _t;ks.position.set(-.04,Pa,1.15);let xh=new G(o(new hn(1.42,.32,1.76,3,.04)),$);xh.position.y=.16,xh.castShadow=n,ks.add(xh);let qd=new G(o(new hn(.06,.28,1.68,2,.02)),ve);qd.position.set(-.7,.16,0),ks.add(qd);for(let A of[-.48,-.14,.28]){let W=new G(o(new dt(.07,.07,.08,16)),X);W.rotation.z=Math.PI/2,W.position.set(-.75,.16,A),ks.add(W)}let Am=o(new Pn({color:"#ffad54"}));for(let[A,W]of[[.1,-.42],[.1,-.1],[.1,.22],[.1,.54]]){let be=new G(o(new dt(.065,.065,.26,14)),re);be.position.set(A,.44,W),ks.add(be);let Oe=new G(o(new dt(.024,.024,.15,10)),Am);Oe.position.set(A,.41,W),ks.add(Oe)}Ri.add(ks),["#243447","#c8643b","#dfd5c3","#364d3e"].forEach((A,W)=>{let be=o(new je({color:A,roughness:.72})),Oe=new G(o(new hn(1.48,1.48,.045,2,.01)),be);Oe.position.set(.08,Pa+.73,2.75+W*.09),Oe.rotation.x=-.16,Oe.castShadow=n,Ri.add(Oe)});let wh=new G(os(o,[[0,0],[.36,0],[.54,.34],[.52,.72],[.24,1.02],[.28,1.2],[.23,1.22],[.18,1.02],[0,.24]],36),se);wh.position.set(0,Pa,3.85),wh.castShadow=n,Ri.add(wh),q.add(Ri),f(q,de-1.55,j+.005,8.3,3.2,10.4,.38);let ur=q0(o,n,h).group;ur.position.set(0,nt,6.95),ur.rotation.y=Math.PI,q.add(ur),f(q,ur.position.x,nt+.003,ur.position.z,6.2,6.2,.3);let dr=new _t;dr.name="studio-sofa-lounge";let yi=new _t;yi.name="studio-sofa",yi.position.set(-1,Yt,19.2),yi.rotation.y=Math.PI;let fo=un(o(new Mn({color:"#ddd3c3",map:h.boucle,bumpMap:h.boucle,bumpScale:.022,roughness:.96,metalness:0,sheen:.8,sheenColor:new Ve("#fff3e0"),sheenRoughness:.82})),{rimColor:"#fff4e2",rimStrength:.16,rimPower:2.6}),Em=un(o(new Mn({color:"#cfc3b0",map:h.linen,roughness:.9,sheen:.5,sheenColor:new Ve("#fff0d8")})),{rimColor:"#fff4e2",rimStrength:.12,rimPower:2.8}),La=new G(_(14.2,.52,4.7,.06,2),P);La.position.y=.3,La.castShadow=n,La.receiveShadow=n,yi.add(La);let Da=new G(Ki(o,15.2,1.3,5.4,{radius:.42,puff:.02,bulge:.03,wrinkle:.008,segs:8,seed:11}),fo);Da.position.y=1.2,Da.castShadow=n,Da.receiveShadow=n,yi.add(Da);let Th=new G(Ki(o,12.9,2.9,1.15,{radius:.48,puff:.05,bulge:.06,wrinkle:.01,segs:8,seed:12}),fo);Th.position.set(0,3.15,-2.12),Th.castShadow=n,yi.add(Th);let Rm=Ki(o,1.25,3.05,5.4,{radius:.58,puff:.08,bulge:.05,wrinkle:.012,segs:8,seed:13});for(let A of[-6.98,6.98]){let W=new G(Rm,fo);W.position.set(A,2.38,0),W.castShadow=n,W.receiveShadow=n,yi.add(W)}let Yd=4.16,$d=1.16,Zd=4.25;function Pm(A,W,be,Oe,z,ut=0){let yt=[],Rt=W/2-.02,at=be/2-.02;[[Rt,at],[-Rt,at],[-Rt,-at],[Rt,-at]].forEach(([Jt,xt],Kt)=>{let St=Kt*Math.PI/2;for(let Pt=0;Pt<=4;Pt+=1){let Qt=St+Pt/4*(Math.PI/2);yt.push(new C(Jt-Math.sign(Jt)*.36+Math.cos(Qt)*.36,0,xt-Math.sign(xt)*.36+Math.sin(Qt)*.36))}});let pn=new G(o(new qi(new Gn(yt,!0,"centripetal"),96,.035,6,!0)),Em);return pn.position.set(ut,Oe,z),A.add(pn),pn}[-4.3,0,4.3].forEach((A,W)=>{let be=new G(Ki(o,Yd,$d,Zd,{radius:.34,puff:.1,bulge:.05,sag:.09,sagCenterX:W===1?0:W===0?.3:-.3,waterfall:.16,wrinkle:.016,segs:10,seed:20+W}),fo);be.position.set(A,2.42,.42),be.castShadow=n,be.receiveShadow=n,yi.add(be),Pm(yi,Yd-.06,Zd-.06,2.42+$d/2+.02,.42,A);let Oe=new G(Ki(o,4.12,2.62,1.3,{radius:.42,puff:.12,bulge:.14,wrinkle:.02,segs:10,seed:30+W}),fo);Oe.position.set(A,4.3,-1.3),Oe.rotation.x=-.16,Oe.castShadow=n,yi.add(Oe)});let Cm=un(o(new Mn({color:"#c06c45",map:h.linen,bumpMap:h.linen,bumpScale:.012,roughness:.9,sheen:.4,sheenColor:new Ve("#ffd8be"),sheenRoughness:.7})),{rimColor:"#ffe3c8",rimStrength:.14,rimPower:2.6}),Im=un(o(new Mn({color:"#61756a",roughness:.62,sheen:1,sheenColor:new Ve("#d8eadc"),sheenRoughness:.32})),{rimColor:"#e6f2e8",rimStrength:.18,rimPower:2.2}),Lm=un(o(new Mn({color:"#efe7da",map:h.boucle,bumpMap:h.boucle,bumpScale:.03,roughness:.97,sheen:.7,sheenColor:new Ve("#ffffff"),sheenRoughness:.85})),{rimColor:"#fffaf0",rimStrength:.14,rimPower:2.6}),Dm=un(o(new Mn({color:"#ffffff",map:h.stripe,bumpMap:h.linen,bumpScale:.01,roughness:.88,sheen:.3,sheenColor:new Ve("#fff2e0")})),{rimColor:"#fff2e0",rimStrength:.12,rimPower:2.6}),Nm=[{w:2.25,h:2.25,t:.82,mat:Cm,pos:[-5.12,4.12,.04],rot:[-.3,.3,-.1],seed:1},{w:2.05,h:2.05,t:.78,mat:Im,pos:[-3.55,3.98,.24],rot:[-.34,.08,.14],seed:2},{w:2.15,h:2.15,t:.86,mat:Lm,pos:[5.02,4.1,.04],rot:[-.3,-.3,.09],seed:3},{w:2.9,h:1.4,t:.62,mat:Dm,pos:[3.05,3.8,.42],rot:[-.26,-.1,-.04],seed:4}];for(let A of Nm){let{geometry:W,pipingGeometry:be}=X0(o,A.w,A.h,A.t,{seg:30,pinch:.085,crease:.07,seed:A.seed}),Oe=new _t;Oe.name="studio-throw-pillow";let z=new G(W,A.mat);if(z.castShadow=n,z.receiveShadow=n,Oe.add(z),be){let ut=new G(be,A.mat);Oe.add(ut)}Oe.position.set(...A.pos),Oe.rotation.set(...A.rot),yi.add(Oe)}let Um=un(o(new Mn({color:"#8a9a8e",map:h.knit,bumpMap:h.knit,bumpScale:.035,roughness:.95,side:Hn,sheen:.6,sheenColor:new Ve("#e8f2ea"),sheenRoughness:.8})),{rimColor:"#eef6ee",rimStrength:.16,rimPower:2.4});{let Oe=[],z=[],ut=[],Rt=new Gn([new C(-5.680000000000001,3.2,0),new C(-6.2,3.32,0),new C(-6.48,3.86,0),new C(-6.86,4.225,0),new C(-7.4,4.125,0),new C(-7.7,3.635,0),new C(-7.760000000000001,2.5849999999999995,0),new C(-7.73,1.4349999999999996,0)],!1,"centripetal"),at=new C;for(let Jt=0;Jt<=18;Jt++){let xt=Jt/18,Kt=(xt-.5)*3.6+.25;for(let St=0;St<=40;St++){let Pt=St/40;Rt.getPointAt(Pt,at);let Qt=at.x,hs=at.y,tn=Math.sin(xt*Math.PI*4+Pt*1.5)*.08*Math.min(1,Pt*2.2),Ka=Pt>.5?Math.sin(xt*Math.PI*3)*.12*((Pt-.5)/.5):0;Oe.push(Qt-tn-Ka,hs+Math.abs(tn)*.25,Kt+Math.sin(Pt*9+xt*2)*.03),z.push(Pt*2.2,xt*2.2)}}for(let Jt=0;Jt<18;Jt++)for(let xt=0;xt<40;xt++){let Kt=Jt*41+xt,St=Kt+1,Pt=Kt+40+1,Qt=Pt+1;ut.push(Kt,Qt,St,Kt,Pt,Qt)}let qt=new nn;qt.setAttribute("position",new ft(Oe,3)),qt.setAttribute("uv",new ft(z,2)),qt.setIndex(ut),qt.computeVertexNormals();let pn=new G(o(qt),Um);pn.name="studio-knit-throw",pn.castShadow=n,pn.receiveShadow=n,yi.add(pn)}dr.add(yi),f(dr,-1,Yt+.003,19.2,16,6,.38);let zs=new _t;zs.name="studio-floor-lamp",zs.position.set(8.85,j,18.8);let Fm=new G(os(o,[[0,0],[1.18,0],[1.22,.08],[1.06,.18],[.26,.24],[0,.24]],36),X);zs.add(Fm);let Ah=new G(o(new dt(.085,.11,13.4,16)),X);Ah.position.y=6.85,Ah.castShadow=n,zs.add(Ah);let Jd=new G(os(o,[[1.96,0],[1.76,.95],[1.52,1.95],[1.34,2.72],[1.28,2.72],[1.48,1.9],[1.9,0]],36),ke);Jd.position.y=12.05,zs.add(Jd);let Kd=new G(o(new Ai(.16,16,12)),X);Kd.position.y=14.96,zs.add(Kd),dr.add(zs),f(dr,8.85,j+.005,18.8,2.8,2.8,.36),q.add(dr),c.add(q);let Fn=new _t;Fn.name="studio-desk";let Na=14.2,jd=6.5,fr=.28,Gs=-.24,Eh=4,Qd=.008,Rh=(jd-Qd*(Eh-1))/Eh,Bm=_(Na,fr,Rh,.036,3);for(let A=0;A<Eh;A++){let W=Gs-jd/2+Rh/2+A*(Rh+Qd),be=A%2===0?S:E,Oe=new G(Bm,be);Oe.position.set(0,-fr/2,W),Oe.castShadow=n,Oe.receiveShadow=n,Fn.add(Oe)}let ef=new G(o(new dt(.16,.16,.008,28)),X);ef.position.set(-1.02,.003,-2.88),Fn.add(ef);let tf=new G(o(new dt(.125,.125,.01,24)),$);tf.position.set(-1.02,.004,-2.88),Fn.add(tf);let Ph=Math.abs(j)-fr,Om=o(new dt(.22,.14,Ph,20));for(let A of[Gs-2.55,Gs+2.55]){let W=new G(Om,w);W.position.set(-Na/2+.78,-fr-Ph/2,A),W.castShadow=n,W.receiveShadow=n,Fn.add(W)}let nf=new G(_(.22,.26,5.1,.04,2),w);nf.position.set(-Na/2+.78,j+1.65,Gs),Fn.add(nf);let Ch=3.65,Ih=Ph,Lh=5.7,Dh=Na/2-Ch/2-.48,Ua=new G(_(Ch,Ih,Lh,.05,3),w);Ua.position.set(Dh,-fr-Ih/2,Gs),Ua.castShadow=n,Ua.receiveShadow=n,Fn.add(Ua);let Nh=(Ih-.48)/3,km=_(Ch-.22,Nh-.08,.09,.025,2),sf=o(new dt(.026,.026,.96,14));sf.rotateZ(Math.PI/2);for(let A=0;A<3;A++){let W=-fr-.18-Nh/2-A*(Nh+.08),be=new G(km,S);be.position.set(Dh,W,Gs+Lh/2+.045),Fn.add(be);let Oe=new G(sf,X);Oe.position.set(Dh,W+.12,Gs+Lh/2+.13),Fn.add(Oe)}let rf=3.96,of=2.56,Uh=.0175,zm=ar(rf,of,.15),af=o(new li(zm,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.004,bevelSegments:2,curveSegments:16}));af.rotateX(-Math.PI/2);let Fa=new G(af,U);Fa.name="studio-desk-pad",Fa.position.set(0,.003,.14),Fa.receiveShadow=n,Fn.add(Fa);let Gm=o(new je({color:"#94502e",bumpMap:h.linen,bumpScale:.004,roughness:.6,metalness:.05})),lf=new G(o(new hn(.26,.012,.13,2,.004)),Gm);lf.position.set(rf/2-.28,Uh+.004,.14+of/2-.16),Fn.add(lf),f(Fn,0,Uh+.001,.08,3.22,2.26,.34);let pr=K0(o,n),Ba=pr.group;Ba.position.set(-2.46,0,-.82),Ba.rotation.y=.3,Fn.add(Ba),f(Fn,-2.46,.001,-.82,.78,.78,.34);let yn=j0(o,n,h.plaster),Oa=yn.group;Oa.position.set(2.78,0,-1.52),Oa.rotation.y=-.52,Fn.add(Oa),f(Fn,2.78,.001,-1.52,.72,.72,.36,-.52),c.add(Fn);let cf=J0(o);c.add(cf.group);let xn=new _t;xn.name="studio-laptop",xn.position.set(0,Uh,.08);let po=3.04,Fh=2.12,ka=.054,Vm=.11,Hm=o(new dt(.085,.085,.01,20));for(let[A,W]of[[-1.24,-.82],[1.24,-.82],[-1.24,.82],[1.24,.82]]){let be=new G(Hm,et);be.position.set(A,.005,W),xn.add(be)}let Wm=ar(po,Fh,Vm),hf=o(new li(Wm,{depth:ka-.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:3,curveSegments:16}));hf.rotateX(-Math.PI/2);let mo=new G(hf,ve);mo.position.y=.014,mo.castShadow=n,mo.receiveShadow=n,xn.add(mo);let Xm=o(new _n(.46,.018,.028)),uf=new G(Xm,Ee);uf.position.set(0,ka+.004,Fh/2-.004),xn.add(uf);let df=new G(o(new _n(.012,.016,.11)),y);df.position.set(-po/2-.002,.038,-.68),xn.add(df);let Bh=new G(o(new js(.0045,12)),He);Bh.rotation.y=-Math.PI/2,Bh.position.set(-po/2-.0085,.038,-.68),xn.add(Bh);for(let A of[-.46,-.28]){let W=new G(o(new _n(.012,.013,.072)),y);W.position.set(-po/2-.002,.038,A),xn.add(W)}let Oh=new G(o(new dt(.007,.007,.014,14)),y);Oh.rotation.z=Math.PI/2,Oh.position.set(po/2+.002,.038,-.44),xn.add(Oh);let kh=2.66,ff=1.02,go=ka+.009,pf=-.34,za=new G(o(new kt(kh,ff)),$);za.rotation.x=-Math.PI/2,za.position.set(0,go,pf),za.receiveShadow=n,xn.add(za);let zh=new G(o(new kt(kh-.03,ff-.03)),Pe);zh.rotation.x=-Math.PI/2,zh.position.set(0,go+8e-4,pf),xn.add(zh);let Ga=kh-.08,mf=.022,gf=-.835,qm=.17-gf,Ym=[{z:-.76,h:.115,keys:[{u:1.45,kind:"corner-bl",label:"esc"},{u:1,kind:"fn-media",icon:"sun-dim",sub:"F1"},{u:1,kind:"fn-media",icon:"sun-bright",sub:"F2"},{u:1,kind:"fn-media",icon:"expose",sub:"F3"},{u:1,kind:"fn-media",icon:"search",sub:"F4"},{u:1,kind:"fn-media",icon:"mic",sub:"F5"},{u:1,kind:"fn-media",icon:"moon",sub:"F6"},{u:1,kind:"fn-media",icon:"prev",sub:"F7"},{u:1,kind:"fn-media",icon:"play",sub:"F8"},{u:1,kind:"fn-media",icon:"next",sub:"F9"},{u:1,kind:"fn-media",icon:"vol-mute",sub:"F10"},{u:1,kind:"fn-media",icon:"vol-down",sub:"F11"},{u:1,kind:"fn-media",icon:"vol-up",sub:"F12"},{u:1.05,kind:"power",icon:"power"}]},{z:-.6,h:.145,keys:[{u:1,kind:"dual",top:"~",bottom:"`"},{u:1,kind:"dual",top:"!",bottom:"1"},{u:1,kind:"dual",top:"@",bottom:"2"},{u:1,kind:"dual",top:"#",bottom:"3"},{u:1,kind:"dual",top:"$",bottom:"4"},{u:1,kind:"dual",top:"%",bottom:"5"},{u:1,kind:"dual",top:"^",bottom:"6"},{u:1,kind:"dual",top:"&",bottom:"7"},{u:1,kind:"dual",top:"*",bottom:"8"},{u:1,kind:"dual",top:"(",bottom:"9"},{u:1,kind:"dual",top:")",bottom:"0"},{u:1,kind:"dual",top:"_",bottom:"-"},{u:1,kind:"dual",top:"+",bottom:"="},{u:1.5,kind:"mod-right",icon:"backspace",label:"delete"}]},{z:-.43,h:.145,keys:[{u:1.45,kind:"mod-left",icon:"tab",label:"tab"},{u:1,kind:"alpha",label:"Q"},{u:1,kind:"alpha",label:"W"},{u:1,kind:"alpha",label:"E"},{u:1,kind:"alpha",label:"R"},{u:1,kind:"alpha",label:"T"},{u:1,kind:"alpha",label:"Y"},{u:1,kind:"alpha",label:"U"},{u:1,kind:"alpha",label:"I"},{u:1,kind:"alpha",label:"O"},{u:1,kind:"alpha",label:"P"},{u:1,kind:"dual",top:"{",bottom:"["},{u:1,kind:"dual",top:"}",bottom:"]"},{u:1.05,kind:"dual",top:"|",bottom:"\\"}]},{z:-.26,h:.145,keys:[{u:1.75,kind:"mod-left",icon:"caps",label:"caps"},{u:1,kind:"alpha",label:"A"},{u:1,kind:"alpha",label:"S"},{u:1,kind:"alpha",label:"D"},{u:1,kind:"alpha",label:"F",homing:!0},{u:1,kind:"alpha",label:"G"},{u:1,kind:"alpha",label:"H"},{u:1,kind:"alpha",label:"J",homing:!0},{u:1,kind:"alpha",label:"K"},{u:1,kind:"alpha",label:"L"},{u:1,kind:"dual",top:":",bottom:";"},{u:1,kind:"dual",top:'"',bottom:"'"},{u:1.75,kind:"mod-right",icon:"return",label:"return"}]},{z:-.09,h:.145,keys:[{u:2.25,kind:"mod-left",icon:"shift",label:"shift"},{u:1,kind:"alpha",label:"Z"},{u:1,kind:"alpha",label:"X"},{u:1,kind:"alpha",label:"C"},{u:1,kind:"alpha",label:"V"},{u:1,kind:"alpha",label:"B"},{u:1,kind:"alpha",label:"N"},{u:1,kind:"alpha",label:"M"},{u:1,kind:"dual",top:"<",bottom:","},{u:1,kind:"dual",top:">",bottom:"."},{u:1,kind:"dual",top:"?",bottom:"/"},{u:2.25,kind:"mod-right",icon:"shift",label:"shift"}]},{z:.08,h:.15,keys:[{u:1.1,kind:"fn",icon:"globe",label:"fn"},{u:1.1,kind:"mod-center",icon:"ctrl",label:"control"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:5.2,kind:"space",label:""},{u:1.35,kind:"mod-center",icon:"diamond",label:"super"},{u:1.1,kind:"mod-center",icon:"option",label:"option"},{u:1,kind:"arrow-half",dir:"left"},{u:1,kind:"arrow-split"},{u:1,kind:"arrow-half",dir:"right"}]}],Vs=[];for(let A of Ym){let W=A.keys.reduce((z,ut)=>z+ut.u,0),be=Ga-mf*(A.keys.length-1),Oe=-Ga/2;for(let z of A.keys){let ut=z.u/W*be,ot=Oe+ut/2;if(z.kind==="arrow-split"){let yt=(A.h-.012)*.5;Vs.push({x:ot,z:A.z-(yt+.012)*.5,w:ut,d:yt,kind:"arrow",dir:"up"}),Vs.push({x:ot,z:A.z+(yt+.012)*.5,w:ut,d:yt,kind:"arrow",dir:"down"})}else if(z.kind==="arrow-half"){let yt=(A.h-.012)*.5;Vs.push({x:ot,z:A.z+(yt+.012)*.5,w:ut,d:yt,kind:"arrow",dir:z.dir})}else Vs.push({...z,x:ot,z:A.z,w:ut,d:A.h});Oe+=ut+mf}}let ls=2048,cs=1024,_f=32,vf=28,Va=A=>_f+(A+Ga/2)/Ga*(ls-_f*2),Ha=A=>vf+(A-gf)/qm*(cs-vf*2);function mr(A,W,be,Oe,z){if(A.save(),A.translate(be,Oe),A.lineCap="round",A.lineJoin="round",A.lineWidth=Math.max(1.8,z*.125),W==="sun-dim"||W==="sun-bright"){let ut=W==="sun-bright"?z*.25:z*.19,ot=W==="sun-bright"?z*.36:z*.3,yt=W==="sun-bright"?z*.52:z*.4;A.beginPath(),A.arc(0,0,ut,0,Math.PI*2),A.stroke();for(let Rt=0;Rt<8;Rt+=1){let at=Rt*Math.PI/4;A.beginPath(),A.moveTo(Math.cos(at)*ot,Math.sin(at)*ot),A.lineTo(Math.cos(at)*yt,Math.sin(at)*yt),A.stroke()}}else if(W==="expose")A.strokeRect(-z*.48,-z*.32,z*.46,z*.34),A.strokeRect(z*.06,-z*.38,z*.42,z*.3),A.strokeRect(-z*.18,z*.08,z*.52,z*.3);else if(W==="search")A.beginPath(),A.arc(-z*.08,-z*.08,z*.3,0,Math.PI*2),A.moveTo(z*.14,z*.14),A.lineTo(z*.4,z*.4),A.stroke();else if(W==="mic")A.beginPath(),A.roundRect?.(-z*.16,-z*.42,z*.32,z*.52,z*.15),A.roundRect||A.rect(-z*.16,-z*.42,z*.32,z*.52),A.stroke(),A.beginPath(),A.arc(0,-z*.12,z*.3,0,Math.PI),A.moveTo(0,z*.18),A.lineTo(0,z*.42),A.moveTo(-z*.2,z*.42),A.lineTo(z*.2,z*.42),A.stroke();else if(W==="moon")A.beginPath(),A.arc(z*.05,0,z*.36,.65,Math.PI*2-.65),A.arc(z*.24,-z*.08,z*.28,Math.PI*2-.85,.85,!0),A.closePath(),A.stroke();else if(W==="prev"||W==="next"){let ut=W==="next"?1:-1;for(let ot of[-z*.22*ut,z*.18*ut])A.beginPath(),A.moveTo(ot-ut*z*.16,-z*.26),A.lineTo(ot+ut*z*.18,0),A.lineTo(ot-ut*z*.16,z*.26),A.closePath(),A.fill()}else W==="play"?(A.beginPath(),A.moveTo(-z*.36,-z*.28),A.lineTo(-z*.02,0),A.lineTo(-z*.36,z*.28),A.closePath(),A.fill(),A.fillRect(z*.1,-z*.28,z*.1,z*.56),A.fillRect(z*.28,-z*.28,z*.1,z*.56)):W==="vol-mute"||W==="vol-down"||W==="vol-up"?(A.beginPath(),A.moveTo(-z*.4,-z*.14),A.lineTo(-z*.22,-z*.14),A.lineTo(-z*.02,-z*.32),A.lineTo(-z*.02,z*.32),A.lineTo(-z*.22,z*.14),A.lineTo(-z*.4,z*.14),A.closePath(),A.fill(),(W==="vol-down"||W==="vol-up")&&(A.beginPath(),A.arc(z*.02,0,z*.22,-.75,.75),A.stroke()),W==="vol-up"&&(A.beginPath(),A.arc(z*.02,0,z*.4,-.82,.82),A.stroke())):W==="power"?(A.beginPath(),A.arc(0,z*.04,z*.36,-Math.PI*.28,Math.PI*1.28),A.stroke(),A.beginPath(),A.moveTo(0,-z*.42),A.lineTo(0,z*.02),A.stroke()):W==="globe"?(A.beginPath(),A.arc(0,0,z*.38,0,Math.PI*2),A.moveTo(-z*.38,0),A.lineTo(z*.38,0),A.ellipse(0,0,z*.18,z*.38,0,0,Math.PI*2),A.stroke()):W==="ctrl"?(A.beginPath(),A.moveTo(-z*.34,z*.14),A.lineTo(0,-z*.2),A.lineTo(z*.34,z*.14),A.stroke()):W==="option"?(A.beginPath(),A.moveTo(-z*.4,-z*.2),A.lineTo(-z*.1,-z*.2),A.lineTo(z*.14,z*.22),A.lineTo(z*.42,z*.22),A.moveTo(z*.08,-z*.2),A.lineTo(z*.4,-z*.2),A.stroke()):W==="diamond"?(A.beginPath(),A.moveTo(0,-z*.4),A.lineTo(z*.4,0),A.lineTo(0,z*.4),A.lineTo(-z*.4,0),A.closePath(),A.stroke(),A.beginPath(),A.arc(0,0,z*.11,0,Math.PI*2),A.fill()):W==="backspace"?(A.beginPath(),A.moveTo(-z*.44,0),A.lineTo(-z*.16,-z*.28),A.lineTo(z*.42,-z*.28),A.lineTo(z*.42,z*.28),A.lineTo(-z*.16,z*.28),A.closePath(),A.stroke(),A.beginPath(),A.moveTo(-z*.02,-z*.12),A.lineTo(z*.22,z*.12),A.moveTo(z*.22,-z*.12),A.lineTo(-z*.02,z*.12),A.stroke()):W==="tab"?(A.beginPath(),A.moveTo(-z*.38,0),A.lineTo(z*.28,0),A.moveTo(z*.06,-z*.22),A.lineTo(z*.3,0),A.lineTo(z*.06,z*.22),A.moveTo(z*.38,-z*.26),A.lineTo(z*.38,z*.26),A.stroke()):W==="caps"?(A.beginPath(),A.moveTo(0,-z*.36),A.lineTo(z*.34,0),A.lineTo(z*.14,0),A.lineTo(z*.14,z*.2),A.lineTo(-z*.14,z*.2),A.lineTo(-z*.14,0),A.lineTo(-z*.34,0),A.closePath(),A.stroke(),A.fillRect(-z*.14,z*.28,z*.28,z*.09)):W==="shift"?(A.beginPath(),A.moveTo(0,-z*.36),A.lineTo(z*.36,z*.02),A.lineTo(z*.15,z*.02),A.lineTo(z*.15,z*.32),A.lineTo(-z*.15,z*.32),A.lineTo(-z*.15,z*.02),A.lineTo(-z*.36,z*.02),A.closePath(),A.stroke()):W==="return"&&(A.beginPath(),A.moveTo(z*.36,-z*.28),A.lineTo(z*.36,z*.1),A.lineTo(-z*.32,z*.1),A.moveTo(-z*.1,-z*.12),A.lineTo(-z*.34,z*.1),A.lineTo(-z*.1,z*.32),A.stroke());A.restore()}if(l){let A=document.createElement("canvas");A.width=ls,A.height=cs;let W=A.getContext("2d"),be=document.createElement("canvas");be.width=ls,be.height=cs;let Oe=be.getContext("2d"),z=document.createElement("canvas");z.width=ls,z.height=cs;let ut=z.getContext("2d");if(W&&Oe&&ut){Oe.fillStyle="#20232a",Oe.fillRect(0,0,ls,cs),W.strokeStyle="#edf2fa",W.fillStyle="#edf2fa",W.textBaseline="middle";let ot='"SF Pro Text", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';for(let at of Vs){let qt=Va(at.x-at.w/2),pn=Va(at.x+at.w/2),Jt=Ha(at.z-at.d/2),xt=Ha(at.z+at.d/2),Kt=pn-qt,St=xt-Jt,Pt=(qt+pn)*.5,Qt=(Jt+xt)*.5,hs=Oe.createRadialGradient(Pt,Qt-St*.08,Kt*.06,Pt,Qt,Math.max(Kt,St)*.65);if(hs.addColorStop(0,"#272b33"),hs.addColorStop(1,"#1d2026"),Oe.fillStyle=hs,Oe.fillRect(qt+2,Jt+2,Math.max(1,Kt-4),Math.max(1,St-4)),at.kind==="alpha")W.font=`500 ${Math.round(St*.36)}px ${ot}`,W.textAlign="center",W.fillText(at.label,Pt,Qt-St*.02),at.homing&&W.fillRect(Pt-Kt*.14,xt-St*.16,Kt*.28,2.6);else if(at.kind==="dual")W.textAlign="center",W.font=`500 ${Math.round(St*.25)}px ${ot}`,W.fillText(at.top,Pt,Jt+St*.31),W.font=`500 ${Math.round(St*.28)}px ${ot}`,W.fillText(at.bottom,Pt,Jt+St*.7);else if(at.kind==="corner-bl")W.textAlign="left",W.font=`500 ${Math.round(St*.27)}px ${ot}`,W.fillText(at.label,qt+Kt*.13,xt-St*.28);else if(at.kind==="fn-media")mr(W,at.icon,Pt,Jt+St*.39,St*.4),W.textAlign="center",W.font=`500 ${Math.round(St*.19)}px ${ot}`,W.fillText(at.sub,Pt,xt-St*.19);else if(at.kind==="power")mr(W,"power",Pt,Qt,St*.48);else if(at.kind==="mod-left")mr(W,at.icon,qt+Kt*.22,Jt+St*.3,St*.27),W.textAlign="left",W.font=`500 ${Math.round(St*.2)}px ${ot}`,W.fillText(at.label,qt+Kt*.11,xt-St*.22);else if(at.kind==="mod-right")mr(W,at.icon,pn-Kt*.22,Jt+St*.3,St*.27),W.textAlign="right",W.font=`500 ${Math.round(St*.2)}px ${ot}`,W.fillText(at.label,pn-Kt*.11,xt-St*.22);else if(at.kind==="mod-center")mr(W,at.icon,pn-Kt*.24,Jt+St*.28,St*.25),W.textAlign="center",W.font=`500 ${Math.round(St*.175)}px ${ot}`,W.fillText(at.label,Pt,xt-St*.21);else if(at.kind==="fn")mr(W,"globe",pn-Kt*.25,Jt+St*.28,St*.25),W.textAlign="left",W.font=`500 ${Math.round(St*.19)}px ${ot}`,W.fillText("fn",qt+Kt*.14,xt-St*.21);else if(at.kind==="arrow"){let tn=Math.min(Kt,St)*.22;W.beginPath(),at.dir==="up"?(W.moveTo(Pt,Qt-tn),W.lineTo(Pt+tn*1.15,Qt+tn*.85),W.lineTo(Pt-tn*1.15,Qt+tn*.85)):at.dir==="down"?(W.moveTo(Pt,Qt+tn),W.lineTo(Pt+tn*1.15,Qt-tn*.85),W.lineTo(Pt-tn*1.15,Qt-tn*.85)):at.dir==="left"?(W.moveTo(Pt-tn,Qt),W.lineTo(Pt+tn*.85,Qt-tn*1.1),W.lineTo(Pt+tn*.85,Qt+tn*1.1)):(W.moveTo(Pt+tn,Qt),W.lineTo(Pt-tn*.85,Qt-tn*1.1),W.lineTo(Pt-tn*.85,Qt+tn*1.1)),W.closePath(),W.fill()}}Oe.save(),Oe.globalAlpha=.92,Oe.drawImage(A,0,0),Oe.restore(),ut.fillStyle="#000000",ut.fillRect(0,0,ls,cs),ut.drawImage(A,0,0);let yt=o(new Tn(be));yt.colorSpace=Vt,yt.anisotropy=8;let Rt=o(new Tn(z));Rt.colorSpace=Vt,Rt.anisotropy=8,ye.color.set("#ffffff"),ye.map=yt,ye.emissive.set("#dcebff"),ye.emissiveMap=Rt,ye.emissiveIntensity=.06,ye.needsUpdate=!0}}let Gh=[],yf=[],Sf=[],Mf=[],$m=4/ls,Zm=1-4/cs,Pi=.012,Wa=.004;function _o(A,W,be,Oe,z,ut,ot,yt){let Rt=Gh.length/3,at=W[0]-A[0],qt=W[1]-A[1],pn=W[2]-A[2],Jt=be[0]-A[0],xt=be[1]-A[1],Kt=be[2]-A[2],St=qt*Kt-pn*xt,Pt=pn*Jt-at*Kt,Qt=at*xt-qt*Jt,hs=Math.hypot(St,Pt,Qt)||1;St/=hs,Pt/=hs,Qt/=hs;for(let[tn,Ka]of[[A,z],[W,ut],[be,ot],[Oe,yt]])Gh.push(tn[0],tn[1],tn[2]),yf.push(St,Pt,Qt),Sf.push(Ka[0],Ka[1]);Mf.push(Rt,Rt+1,Rt+2,Rt,Rt+2,Rt+3)}for(let A of Vs){let W=A.x-A.w/2,be=A.x+A.w/2,Oe=A.z-A.d/2,z=A.z+A.d/2,ut=W+Wa,ot=be-Wa,yt=Oe+Wa,Rt=z-Wa,at=Va(ut)/ls,qt=Va(ot)/ls,pn=1-Ha(yt)/cs,Jt=1-Ha(Rt)/cs;_o([ut,Pi,yt],[ut,Pi,Rt],[ot,Pi,Rt],[ot,Pi,yt],[at,pn],[at,Jt],[qt,Jt],[qt,pn]);let xt=[$m,Zm];_o([W,0,z],[be,0,z],[ot,Pi,Rt],[ut,Pi,Rt],xt,xt,xt,xt),_o([be,0,Oe],[W,0,Oe],[ut,Pi,yt],[ot,Pi,yt],xt,xt,xt,xt),_o([W,0,Oe],[W,0,z],[ut,Pi,Rt],[ut,Pi,yt],xt,xt,xt,xt),_o([be,0,z],[be,0,Oe],[ot,Pi,yt],[ot,Pi,Rt],xt,xt,xt,xt)}let vo=o(new nn);vo.setAttribute("position",new ft(Gh,3)),vo.setAttribute("normal",new ft(yf,3)),vo.setAttribute("uv",new ft(Sf,2)),vo.setIndex(Mf);let Xa=new G(vo,ye);Xa.name="studio-keyboard-keys",Xa.position.y=go+5e-4,Xa.receiveShadow=n,xn.add(Xa);let bf=1.1,xf=.68,wf=.59,Jm=o(new Pn({color:"#aeb5bf"})),Vh=new G(o(new kt(bf+.012,xf+.012)),Jm);Vh.rotation.x=-Math.PI/2,Vh.position.set(0,go+5e-4,wf),xn.add(Vh);let qa=new G(o(new kt(bf,xf)),R);qa.rotation.x=-Math.PI/2,qa.position.set(0,go+.001,wf),xn.add(qa);let Tf=-Fh/2+.06,Af=ka+.022,Hh=new G(o(new dt(.03,.03,2.38,20)),De);Hh.rotation.z=Math.PI/2,Hh.position.set(0,Af,Tf),xn.add(Hh);let Bn=new _t;Bn.name="studio-lid",Bn.position.set(0,Af,Tf);let Ya=-.27925268,yo=Math.PI/2;Bn.rotation.x=yo;let Wh=3.04,$a=2.01,Xh=.022,Za=$a/2+.015,Km=ar(Wh,$a,.1),jm=o(new li(Km,{depth:Xh,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16})),So=new G(jm,ve);So.position.set(0,Za,-Xh-.002),So.castShadow=n,So.receiveShadow=n,Bn.add(So);let{lidEmblemGroup:qh,lidCrestFace:u2,hitMeshes:Qm,setLanguage:eg,getLanguage:tg}=tm({track:o,hasBrowserDom:l,initialLanguage:e,lidCenterY:Za,lidThick:Xh,onTextureLoad:s});Bn.add(qh);let ng=ar(Wh-.036,$a-.036,.082),ig=o(new li(ng,{depth:.002,bevelEnabled:!1,curveSegments:14})),Yh=new G(ig,Ke);Yh.position.set(0,Za,.0025),Bn.add(Yh);let $h=Za+.012,Mo=.0062,sg=o(new kt(2.88,1.8)),Ms=new G(sg,Z);Ms.name="studio-screen-cutout",Ms.position.set(0,$h,Mo),Ms.renderOrder=-1,Bn.add(Ms);let bo=new gn;bo.name="studio-css3d-anchor",bo.position.set(0,$h,Mo),bo.scale.set(1,1,1),Bn.add(bo);let rg=.34,Ef=.05,og=r2(rg,Ef,.018),ag=o(new li(og,{depth:.002,bevelEnabled:!1,curveSegments:8})),Rf=new G(ag,Be),Zh=$h+1.8/2-Ef/2+.002;Rf.position.set(0,Zh,Mo+.0022),Bn.add(Rf);let Pf=new G(o(new js(.009,16)),it);Pf.position.set(0,Zh,Mo+.0046),Bn.add(Pf);let Jh=new G(o(new js(.0038,12)),B);Jh.position.set(.042,Zh,Mo+.0046),Bn.add(Jh),xn.add(Bn),c.add(xn);let Cf=new C,If=c.quaternion.clone(),Lf=new C,Df=new C,Kh=new Nt;function Nf(){return Ms.getWorldPosition(Cf),Ms.getWorldQuaternion(If),Kh.makeRotationFromQuaternion(If),Lf.set(0,0,1).applyMatrix4(Kh).normalize(),Df.set(0,1,0).applyMatrix4(Kh).normalize(),{center:Cf.toArray(),normal:Lf.toArray(),up:Df.toArray(),lidWidth:Wh,lidHeight:$a}}function lg(){let A=Bn.rotation.x;Bn.rotation.x=Ya;let W=Nf();return Bn.rotation.x=A,Bn.updateWorldMatrix(!0,!0),W}function Uf(A){let W=Math.min(1,Math.max(0,A));Bn.rotation.x=W>=1?Ya:W<=0?yo:yo+(Ya-yo)*W,qh.rotation.z=W>.55?Math.PI:0}Uf(t?1:0);let cg=new Ve("#e7dfd2"),hg=new Ve("#4d535e"),ug=new Ve("#ded4c3"),dg=new Ve("#494d57"),fg=new Ve("#eeeae0"),pg=new Ve("#444953"),mg=new Ve("#be986e"),gg=new Ve("#3a2f26"),_g=new Ve("#cda77b"),vg=new Ve("#524030"),yg=new Ve("#be9568"),Sg=new Ve("#473729"),Mg=new Ve("#9c968d"),bg=new Ve("#2e323c");function xg({evening:A=!1,lampOn:W=!0,focused:be=!1}={}){let Oe=A?1:0;m.color.copy(cg).lerp(hg,Oe),p.color.copy(ug).lerp(dg,Oe),M.color.copy(fg).lerp(pg,Oe),b.color.copy(mg).lerp(gg,Oe*.72),S.color.copy(_g).lerp(vg,Oe*.72),E.color.copy(yg).lerp(Sg,Oe*.72),U.color.copy(Mg).lerp(bg,Oe),_e.color.set(A?"#283c62":"#f7ead0"),_e.opacity=A?.08:.06,ke.color.set(A?"#ffe0a6":"#f2e6cf"),rn.intensity=A?100:0,ln.intensity=A?24:0,Zt.emissiveIntensity=A?.92:0,Y.emissiveIntensity=A?.16:0,Pe.opacity=A?.52:.04,ye.emissiveMap&&(ye.emissiveIntensity=A?.68:.06),pr.setLit({lampOn:W,evening:A}),ri.setAtmosphere({evening:A}),uo.color.set(A?"#e9e2d6":"#f5f0e6"),uo.emissive.set(A?"#2a3550":"#ffeccb"),Hs=!!A,jh(),Jh.visible=!!be}let Hs=!1;function jh(){let A=ui*ui*(3-2*ui);uo.emissiveIntensity=Hs?.05+.05*A:.12+.16*A,uo.opacity=.84+.1*A;let W=Hs&&Fe||Ne,Oe=W||(Hs?ie:Q);Te.map!==Oe&&(Te.map=Oe,Te.needsUpdate=!0);let z=ue;Oe?W&&Hs&&!Fe&&(z=ct):z=Hs?Ze:ht,Te.color.copy(z).multiplyScalar(1-.42*A)}function Ff(A){return cr=A?1:0,cr}function Bf(){return Ff(cr<.5)}function wg(){return ui}function Of(){return 1-.72*(ui*ui*(3-2*ui))}let Ja=null;function Tg(A=null){Ja=A||null,ri.setHoveredBook(typeof Ja=="string"&&Ja.startsWith("book:")?Ja:null)}function Ag(A,W=0,be=null){return A==="lamp"?(pr.pullChain(),!0):A==="rubiks"?yn.twist(be):A==="curtain"?(Bf(),!0):!1}function Eg(){c.updateMatrixWorld(!0);let A=yn.getCenterWorld(new C),W=A.clone().add(new C(.62,.92,1.38));return{target:A.toArray(),position:W.toArray()}}function Rg({time:A=0,dt:W=1/60,evening:be=!1,lampOn:Oe=!0,focusMix:z=0}={}){let ut=ui;if(W===0)ui=cr;else{let qt=cr-ui;Math.abs(qt)>5e-4?ui+=Math.sign(qt)*Math.min(Math.abs(qt),W*.62):ui=cr}ui!==ut&&jh();let ot=be?1:Of();cf.update({time:A,evening:be,lampOn:Oe,focusMix:z,sunlight:ot}),pr.update({time:A,dt:W});let yt=yn.isTwisting();yn.update({dt:W,instant:W===0});let Rt=ri.update({time:A,dt:W}),at=1-.6*(be?1:0);for(let qt of vh)qt.update({closure:ui,time:A,breeze:at});return hr.rotation.y=A*1.45,Rt||yt||yn.isTwisting()}let Pg=[{id:"lamp",targets:pr.hitMeshes,recursive:!1},{id:"rubiks",targets:yn.hitMeshes,recursive:!1},{id:"curtain",targets:Hd,recursive:!1},...ri.interactiveItems,{id:"laptop",targets:[xn],recursive:!0}];function Cg(){if(!a){a=!0;for(let A of r)A.dispose();r.clear()}}return{root:c,roomGroup:q,deskGroup:Fn,macbookGroup:xn,lidGroup:Bn,lidEmblemGroup:qh,lampGroup:Ba,rubiksCubeGroup:Oa,chairGroup:ur,curtainPanels:vh,keyboardKeyCount:Vs.length,isRubiksTwisting:yn.isTwisting,getRubiksCubieGrids:yn.getCubieGrids,isRubiksSolved:yn.isSolved,getRubiksMoveCount:yn.getMoveCount,getRubiksFocusPose:Eg,getRubiksCenterWorld:A=>yn.getCenterWorld(A),rubiksFaceNormalWorldAt:(A,W)=>yn.faceNormalWorldAt(A,W),rubiksTwistFromDrag:(A,W,be)=>yn.twistFromDrag(A,W,be),rubiksTwistMove:(A,W,be)=>yn.twistMove(A,W,be),rubiksTwistNotation:(A,W,be)=>yn.twistNotation(A,W,be),rubiksUndo:()=>yn.undo(),rubiksScramble:A=>yn.scramble(A),rubiksReset:()=>yn.reset(),rubiksSolve:()=>yn.solve(),getRubiksSolveProgress:()=>yn.getSolveProgress(),toggleCurtains:Bf,setCurtainsClosed:Ff,getCurtainClosure:wg,getSunlightFactor:Of,screenCutout:Ms,screenAnchor:bo,roomBounds:{minX:Me+.85,maxX:de-.65,minY:j+2.2,maxY:pe-1.8,minZ:he+.85,maxZ:fe-1.2},interactiveTargets:{laptop:[xn],macbook:[mo,So,...Qm,Yh,Ms,qa],lamp:pr.hitMeshes,rubiks:yn.hitMeshes,curtain:Hd},interactiveItems:Pg,openReclineRad:Ya,closedAngle:yo,setHingeProgress:Uf,setLanguage:eg,getLanguage:tg,setAtmosphere:xg,setHoveredItem:Tg,books:ri.books,getBookById:ri.getBookById,getAdjacentBook:ri.getAdjacentBook,getCoverPreviewDataUrl:ri.getCoverPreviewDataUrl,setSelectedBook:ri.setSelectedBook,rotateSelectedBook:ri.rotateSelectedBook,resetSelectedBookInspect:ri.resetSelectedBookInspect,getSelectedBookId:ri.getSelectedBookId,getBookcaseFocusPose:ri.getBookcaseFocusPose,getBookFocusPose:ri.getBookFocusPose,interact:Ag,update:Rg,getScreenFrame:Nf,getOpenScreenFrame:lg,dispose:Cg}}var Od=new C(0,.68,.05),dh=new C(.35,.45,1.15),kd=1.18,zd=22,_m=["overview","screen","bookshelf","orbit","rubiks","desktop"],o2=.95,a2=3.4;function ci(n){return n==="orbit"||n==="bookshelf"||n==="rubiks"}function Hw({webglHost:n,cssCameraEl:e,cssScreenEl:t,initialMode:i="overview",initialEvening:s=!1,initialLanguage:r="en",initialLidOpen:a=!0,bookConfig:o=null,onSelectScreen:c=()=>{},onLampToggle:l=()=>{},onHoverItem:u=()=>{},onSelectBook:d=()=>{},onModeSync:h=()=>{},onStateChange:f=()=>{},onRubiksChange:g=()=>{},onFirstFrame:_=()=>{}}={}){if(!n||!e||!t)throw new TypeError("Studio WebGL host and CSS3D camera/screen elements are required.");let m=matchMedia("(prefers-reduced-motion: reduce)"),p=document.createElement("canvas");p.className="macbook-webgl-canvas",p.setAttribute("aria-hidden","true");let M=new jc({canvas:p,alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1});M.outputColorSpace=Vt,M.toneMapping=ha,M.toneMappingExposure=.88,M.shadowMap.enabled=!0,M.shadowMap.type=nr,M.shadowMap.autoUpdate=!1,M.shadowMap.needsUpdate=!0,M.setClearColor("#ddd5c8",1),n.appendChild(p);let b=new Js,v=new so(M),w=new th,x=v.fromScene(w,.04);w.dispose(),v.dispose(),b.environment=x.texture,b.environmentIntensity=.36;let P=new kn(33,16/10,.12,96),S=new sa("#f4eadb","#968470",.5);b.add(S);let E=new Yr("#f6ebdb",1.12);E.position.set(-21.8,10.8,3.5),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),E.shadow.radius=2.2,E.shadow.camera.near=1,E.shadow.camera.far=46,E.shadow.camera.left=-17.5,E.shadow.camera.right=17.5,E.shadow.camera.top=15.5,E.shadow.camera.bottom=-15.5,E.shadow.bias=-35e-5,E.shadow.normalBias=.022,b.add(E);let U=new Yr("#dce7fa",.24);U.position.set(6.8,5.6,-4.5),b.add(U);let F=new Ds("#ffdc9e",1.08,10.5,Math.PI/3,.72,1.28);F.position.set(-2.22,1.7,-.72),F.target.position.set(-.2,0,.08),b.add(F),b.add(F.target);let H=new Di("#ffd38c",.48,5.6,1.6);H.position.set(-2.22,1.56,-.72),b.add(H);let Y=new Ds("#ffce9d",0,15,Math.PI/6.5,1,1.65);Y.position.copy(H.position),Y.target.position.set(-3.65,.95,-7.2),b.add(Y),b.add(Y.target);let N=new Di("#ffe8c2",2.1,15,1.45);N.position.set(11.45,1.95,-2.35),b.add(N);let X=new Di("#ffdfad",1.2,12.5,1.5);X.position.set(13.2,.9,8.3),b.add(X);let se=new Di("#ffdfa8",1,24,1.5);se.position.set(8.85,5.8,18.8),b.add(se);let D=_m.includes(i)?i:"overview",re=!!s,J=D==="screen"||D==="desktop"?!0:!!a,Q=!0,ie=!1,Ne=0,Fe=0,ht=0,Ze=1440,ct=900,ue=0,_e=0,Te=J?1:0,qe=D==="screen"?1:0,ke=null,tt=0,Je=null,ve="overview",Ee="",$=gm({shadow:!0,initialLanguage:r,initialLidOpen:J,bookConfig:o,onTextureLoad:()=>{M.shadowMap.needsUpdate=!0,At()}});b.add($.root);let ye=$.root.getObjectByName("studio-window");ye&&(ye.getWorldPosition(E.position),E.position.y+=4.2,E.position.multiplyScalar(1.35));let Pe=ye?.getObjectByName("studio-window-glass"),De=ye?.getObjectByName("studio-window-vista"),Ke=Pe?new Ii().setFromObject(Pe):null,Be=new Rs,it=new Nt,B=Od.clone(),He=Od.clone(),et=new $r(9.6,1.18,-.36),R=new $r(9.6,1.18,-.36),y=null,Z=!1,q=new C(-.36,2.84,4.86),ce=new C(.06,.16,-.16),Ae=new C(0,1,0),Re=new C,j=new C,pe=new C(0,1,0),k=new oa,he=new xe,fe=new C,Me=new C,de=new C,ge=new C,Le=new C,I=[],Se=(O,me,te,Ge)=>{O.addEventListener(me,te,Ge),I.push(()=>O.removeEventListener(me,te,Ge))},le=new Ve("#f4eadb"),Ce=new Ve("#5e6d86"),Ie=new Ve("#968470"),L=new Ve("#382f2a");function ne(O){let me=$.roomBounds;return me&&(O.x=vn(O.x,me.minX+.25,me.maxX-.25),O.y=vn(O.y,me.minY-.65,me.maxY-.8),O.z=vn(O.z,me.minZ+.25,me.maxZ-.25)),O}function ae(O,me,te,Ge){Le.setFromSpherical(me);let We=Le.length();if(We<1e-5||!te)return Ge.copy(O).add(Le);Le.multiplyScalar(1/We);let Ct=te.minX,en=te.maxX,jn=te.minY-.8,Xn=te.maxY,Dt=te.minZ,Xt=te.maxZ,qn=vn(O.x,Ct+.08,en-.08),It=vn(O.y,jn+.08,Xn-.08),En=vn(O.z,Dt+.08,Xt-.08),Rn=We;if(Math.abs(Le.x)>1e-6){let Yn=((Le.x>0?en:Ct)-qn)/Le.x;Yn>=0&&(Rn=Math.min(Rn,Yn))}if(Math.abs(Le.y)>1e-6){let Yn=((Le.y>0?Xn:jn)-It)/Le.y;Yn>=0&&(Rn=Math.min(Rn,Yn))}if(Math.abs(Le.z)>1e-6){let Yn=((Le.z>0?Xt:Dt)-En)/Le.z;Yn>=0&&(Rn=Math.min(Rn,Yn))}let vi=Math.max(.45,Math.min(We,Rn));return Ge.set(qn,It,En).addScaledVector(Le,vi)}function we(){ke!==null&&(ke=null,$.setHoveredItem?.(null),u(null,0,0,null))}function Ue(){B.copy(ce),ne(B),He.copy(B),fe.copy(q).sub(B),fe.lengthSq()<.25&&fe.set(0,1.5,4.5),et.setFromVector3(fe),et.radius=vn(et.radius,kd,zd),et.phi=vn(et.phi,.22,1.5),R.copy(et)}function rt(O){!O?.position||!O?.target||(He.fromArray(O.target),ne(He),fe.fromArray(O.position).sub(He),fe.lengthSq()<.09&&fe.set(0,.4,2.4),R.setFromVector3(fe),R.radius=vn(R.radius,kd,zd),R.phi=vn(R.phi,.22,1.5))}function Lt(O="orbit"){let me=O==="bookshelf"||O==="rubiks"?O:"orbit";D!==me&&(ci(D)||Ue(),D=me,rn(),h(me),f({mode:D,evening:re,lampOn:Q,lidOpen:J}))}function Ut(O,me="orbit"){!O?.position||!O?.target||(Lt(me),rt(O),At())}function Ft(O=!1,me=!0){if($.getSelectedBookId?.()){if($.setSelectedBook?.(null),O||d(null),me&&D==="bookshelf"){let te=$.getBookcaseFocusPose?.();te&&rt(te)}At()}}function Zt(O){if(!O)return;$.setSelectedBook?.(O.id);let me=$.getBookFocusPose?.(O.id);me&&Ut(me,"bookshelf"),d({...O,index:typeof O.index=="number"?O.index:0,total:$.books.length,coverDataUrl:$.getCoverPreviewDataUrl?.(O.id)||""}),At()}function Wt(O=1){if(D==="desktop"||D==="screen")return null;let me=$.getAdjacentBook?.(O);return me&&Zt(me),me||null}function rn(){M.toneMappingExposure=re?1.02:.88,M.setClearColor(re?"#161922":"#ddd5c8",1),S.color.copy(le).lerp(Ce,re?1:0),S.groundColor.copy(Ie).lerp(L,re?1:0),S.intensity=re?.42:.5,E.intensity=re?.32:1.12,E.color.set(re?"#92b1e3":"#f6ebdb"),U.intensity=re?.48:.24,b.environmentIntensity=re?.3:.36,F.intensity=Q?re?4.2:1.15:0,H.intensity=Q?re?2.4:.52:0,Y.intensity=re&&Q?21:0,N.intensity=re?8.2:2.1,X.intensity=re?6.2:1.2,se.intensity=re?17.5:1,ln=E.intensity,jt=S.intensity,bn=b.environmentIntensity,fn=-1,$.setAtmosphere({evening:re,lampOn:Q,focused:D==="screen"&&J}),$n()}let ln=1.12,jt=.5,bn=.36,fn=-1;function $n(){let O=$.getSunlightFactor?.()??1;if(Math.abs(O-fn)<1e-4)return;fn=O,E.intensity=ln*O;let me=re?1:O;S.intensity=jt*(.62+.38*me),b.environmentIntensity=bn*(.7+.3*me)}function Zn(){if(D==="screen"){let O=$.getOpenScreenFrame(),me=z0({screenCenter:O.center,screenNormal:O.normal,screenUp:O.up,width:Ze,height:ct,fovDeg:33,lidWidth:O.lidWidth,lidHeight:O.lidHeight});Re.fromArray(me.position),j.fromArray(me.target),pe.fromArray(me.up)}else if(ci(D))j.copy(B),ae(B,et,$.roomBounds,Re),pe.set(0,1,0);else{let O=G0({width:Ze,height:ct,pointerX:ue,pointerY:_e,fovDeg:33,hingeProgress:Te});Re.fromArray(O.position),j.fromArray(O.target),pe.fromArray(O.up)}}function Nn(){$.setHingeProgress(Te),B.copy(He),et.copy(R),Zn(),q.copy(Re),ce.copy(j),Ae.copy(pe).normalize()}function An(){if(ie)return;let O=n.getBoundingClientRect();Ze=Math.max(1,Math.round(O.width||window.innerWidth||1440)),ct=Math.max(1,Math.round(O.height||window.innerHeight||900)),M.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),M.setSize(Ze,ct,!1),P.aspect=Ze/ct,P.updateProjectionMatrix(),At()}let ii="",hi="",si="";function Jn(){if(P.position.copy(q),P.up.copy(Ae),P.lookAt(ce),P.updateMatrixWorld(!0),D!=="desktop"){let O=$.getScreenFrame(),me=Te>.08&&k0(O.center,O.normal,q.toArray());t.style.visibility=me?"visible":"hidden";let te=`${Ze}x${ct}`;te!==ii&&(e.style.width=`${Ze}px`,e.style.height=`${ct}px`,ii=te);let Ge=B0(P.projectionMatrix.elements[5],P.matrixWorldInverse.elements,Ze,ct);Ge!==hi&&(e.style.transform=Ge,hi=Ge),$.screenAnchor.updateWorldMatrix(!0,!1);let We=O0($.screenAnchor.matrixWorld.elements);We!==si&&(t.style.transform=We,si=We),Ke&&De&&(it.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Be.setFromProjectionMatrix(it),De.visible=Be.intersectsBox(Ke)),M.render(b,P)}else ii!==""&&(e.style.width="",e.style.height="",ii=""),hi!==""&&(e.style.transform="",hi=""),si!==""&&(t.style.transform="",si=""),t.style.visibility="visible"}function zi(O){if(Ne=0,ie||document.hidden)return;if(D==="desktop"){Jn();return}let me=Fe?Math.min(.05,(O-Fe)/1e3):1/60;Fe=O,ht+=me;let te=J?1:0,Ge=Te,We=D==="screen"?1:0,Ct=!1,en=!1;if(m.matches)Te=te,qe=We,Nn(),en=$.update?.({time:0,dt:0,evening:re,lampOn:Q,focusMix:qe});else{let Xn=te-Te;Math.abs(Xn)>5e-4?(Te+=Xn*wa(5.2,me),Math.abs(te-Te)<=5e-4?Te=te:Ct=!0):Te=te;let Dt=We-qe;if(Math.abs(Dt)>.001?(qe+=Dt*wa(7.5,me),Math.abs(We-qe)<=.001?qe=We:Ct=!0):qe=We,ci(D)){let It=wa(9,me);B.lerp(He,It);let En=R.radius-et.radius,Rn=R.phi-et.phi,vi=(R.theta-et.theta)%(Math.PI*2);vi>Math.PI&&(vi-=Math.PI*2),vi<-Math.PI&&(vi+=Math.PI*2),et.radius+=En*It,et.phi=vn(et.phi+Rn*It,.22,1.5),et.theta+=vi*It,B.distanceToSquared(He)>1e-6||Math.abs(En)>1e-4||Math.abs(Rn)>1e-4||Math.abs(vi)>1e-4?Ct=!0:(B.copy(He),et.copy(R))}$.setHingeProgress(Te),Zn();let Xt=wa(8.4,me);q.lerp(Re,Xt),ce.lerp(j,Xt),Ae.lerp(pe,Xt).normalize(),q.distanceToSquared(Re)>1e-6||ce.distanceToSquared(j)>1e-6||Ae.distanceToSquared(pe)>1e-6?Ct=!0:(q.copy(Re),ce.copy(j),Ae.copy(pe).normalize()),en=$.update?.({time:ht,dt:me,evening:re,lampOn:Q,focusMix:qe}),$.isRubiksTwisting?.()&&(Ct=!0);let qn=$.getCurtainClosure?.()??0;qn!==tt&&(tt=qn,$n(),Ct=!0),Ye()}(en||Te!==Ge)&&(M.shadowMap.needsUpdate=!0),Jn();let jn=!m.matches&&(D==="overview"||ci(D));Ct||jn?Ne=requestAnimationFrame(zi):Fe=0}function At(){ie||document.hidden||Ne||(Ne=requestAnimationFrame(zi))}function Un(O){let me=p.getBoundingClientRect();he.x=(O.clientX-me.left)/Math.max(1,me.width)*2-1,he.y=-((O.clientY-me.top)/Math.max(1,me.height)*2-1)}function Kn(O){Un(O),k.setFromCamera(he,P);let me=k.intersectObjects($.root.children,!0);for(let te of me){let Ge=te.object;if(!Ge||!Ge.visible||te.distance<.22)continue;let We=Ge.name||Ge.parent?.name||"";if(!(We.includes("volumetric")||We.includes("caustic")||We.includes("contact-shadow")))return te.point}return null}function T(O){Un(O),k.setFromCamera(he,P);let me=$.interactiveItems||[],te=null,Ge=null,We=1/0;for(let Ct of me){let en=k.intersectObjects(Ct.targets,Ct.recursive);en.length>0&&en[0].distance<We&&(We=en[0].distance,te=Ct.id,Ge=en[0])}return{id:te,hit:Ge}}function V(O){return T(O).id}function oe(O){return typeof O=="string"&&O.startsWith("book:")&&$.getBookById?.(O)||null}function ee(O,me=null,te=null){if(!O){$.getSelectedBookId?.()&&Ft(!1,!0);return}if(typeof O=="string"&&O.startsWith("book:")){let Ge=$.getBookById?.(O);Ge&&Zt(Ge);return}if(O==="bookcase"){ze();return}if(!(O==="curtain"||O==="rubiks"))if(O==="laptop")Ft(!0,!1),c();else if(O==="lamp")Q=!Q,$.interact?.("lamp",ht),rn(),l(Q),f({mode:D,evening:re,lampOn:Q,lidOpen:J}),At();else{let Ge=me?{point:me.point,object:me.object,face:me.face||null,altKey:!!te?.altKey}:null;$.interact?.(O,ht,Ge)&&At()}}Se(p,"pointerdown",O=>{if(D==="desktop"||D==="screen"||O.button!==0&&O.button!==1&&O.button!==2)return;if(D==="rubiks"&&O.button===0){let Ge=T(O);if(Ge.id==="rubiks"&&Ge.hit){let We=Ge.hit.point.clone(),Ct=$.rubiksFaceNormalWorldAt?.(We,new C)||new C(0,1,0);Je={id:O.pointerId,start:We,plane:new bi().setFromNormalAndCoplanarPoint(Ct,We),object:Ge.hit.object,startX:O.clientX,startY:O.clientY,fired:!1},p.setPointerCapture?.(O.pointerId),p.style.cursor="grabbing";return}}let me=D!=="rubiks"&&(O.button===1||O.button===2||O.shiftKey),te=!!$.getSelectedBookId?.()&&O.button===0&&!me;y={id:O.pointerId,button:O.button,isPan:me,isBookInspect:te,startX:O.clientX,startY:O.clientY,lastX:O.clientX,lastY:O.clientY,moved:!1},(ci(D)||me||te)&&p.setPointerCapture?.(O.pointerId)}),Se(p,"contextmenu",O=>{Z&&(O.preventDefault(),Z=!1)}),Se(window,"pointermove",O=>{if(!(ie||D==="desktop"||D==="screen")){if(Je&&Je.id===O.pointerId){let me=Math.hypot(O.clientX-Je.startX,O.clientY-Je.startY);if(!Je.fired&&me>9){Un(O),k.setFromCamera(he,P);let te=new C;k.ray.intersectPlane(Je.plane,te)&&$.rubiksTwistFromDrag?.(Je.start,te,Je.object)&&(Je.fired=!0,Ye(),At())}return}if(y&&y.id===O.pointerId){let me=O.clientX-y.lastX,te=O.clientY-y.lastY;if(y.lastX=O.clientX,y.lastY=O.clientY,Math.hypot(O.clientX-y.startX,O.clientY-y.startY)>6&&(y.moved=!0,y.button===2&&(Z=!0),D==="overview"&&!y.isBookInspect&&(Lt("orbit"),p.setPointerCapture?.(O.pointerId))),y.moved){if(y.isBookInspect&&!O.shiftKey&&$.getSelectedBookId?.()){$.rotateSelectedBook?.(me*.0085,te*.0062),p.style.cursor="grabbing",we(),At();return}if(ci(D)){if(y.isPan||O.shiftKey){let We=et.radius/Math.max(360,ct)*1.15;Me.setFromMatrixColumn(P.matrixWorld,0),de.setFromMatrixColumn(P.matrixWorld,1),He.addScaledVector(Me,-me*We),He.addScaledVector(de,te*We),ne(He),B.copy(He)}else R.theta-=me*.0062,R.phi=vn(R.phi-te*.0052,.22,1.5),et.theta=R.theta,et.phi=R.phi;p.style.cursor="grabbing",we(),At();return}}}if(D==="overview"){let me=O.clientX/Math.max(1,Ze)*2-1,te=O.clientY/Math.max(1,ct)*2-1;(Math.abs(me-ue)>.003||Math.abs(te-_e)>.003)&&(ue=me,_e=te,m.matches||At())}if(D==="overview"||ci(D)){let me=O.target===p?V(O):null;D==="rubiks"&&me!=="rubiks"&&(me=null),me!==ke&&(ke=me,$.setHoveredItem?.(me)),u(me,O.clientX,O.clientY,oe(me));let te=$.getSelectedBookId?.()||ci(D)?"grab":"default";p.style.cursor=D==="rubiks"?me?"grab":"move":me?"pointer":te}}}),Se(p,"pointerleave",we),Se(window,"pointerup",O=>{if(Je&&Je.id===O.pointerId){Je=null,p.hasPointerCapture?.(O.pointerId)&&p.releasePointerCapture(O.pointerId),p.style.cursor="grab";return}if(!y||y.id!==O.pointerId)return;let me=y.moved,te=y.button;if(y=null,p.hasPointerCapture?.(O.pointerId)&&p.releasePointerCapture(O.pointerId),!(O.target!==p||te!==0)&&!me&&D!=="rubiks"&&(D==="overview"||ci(D))){let Ge=T(O);ee(Ge.id,Ge.hit,O)}}),Se(p,"dblclick",O=>{if(D!=="overview"&&!ci(D)||D==="rubiks")return;let me=V(O);if(me==="rubiks"){Xe();return}if(me==="curtain"){$.toggleCurtains?.(),At();return}if(me==="laptop"||me==="lamp"||me==="bookcase"||me&&me.startsWith("book:"))return;let te=Kn(O);te&&(ci(D)||Lt("orbit"),He.copy(te),ne(He),R.radius=vn(R.radius*.56,2.2,9),At())}),Se(p,"wheel",O=>{if(D!=="overview"&&!ci(D))return;O.preventDefault(),D==="overview"&&Lt("orbit");let me=O.deltaMode===1?O.deltaY*28:O.deltaY,te=vn(me,-150,150),Ge=Math.exp(te*.0021);if(D==="rubiks"){R.radius=vn(R.radius*Ge,o2,a2),At();return}let We=vn(R.radius*Ge,kd,zd);if(te<0){if(!$.getSelectedBookId?.()){let Ct=Kn(O);if(Ct){let en=vn(-te/120*.22,.05,.26);He.lerp(Ct,en),ne(He)}}}else if(We>10.5&&D==="orbit"){let Ct=vn(te/120*.12,.03,.16);He.lerp(dh,Ct)}R.radius=We,At()},{passive:!1}),Se(window,"keydown",O=>{if(ie||O.defaultPrevented||D==="desktop"||D==="screen"||O.metaKey||O.ctrlKey||O.altKey)return;let me=O.target?.tagName||"";if(me==="INPUT"||me==="TEXTAREA"||me==="SELECT"||O.target?.isContentEditable)return;let te=O.key;if(D==="rubiks"){let We=te.length===1?te.toUpperCase():te;te==="Escape"?(O.preventDefault(),nt()):"UDLRFB".includes(We)&&We.length===1?(O.preventDefault(),P.updateMatrixWorld(!0),$.rubiksTwistNotation?.(We,O.shiftKey||te==="'",P.quaternion)&&(Ye(),At())):(te==="Backspace"||We==="Z")&&(O.preventDefault(),$.rubiksUndo?.()&&At());return}if($.getSelectedBookId?.()){if(te==="ArrowLeft"){O.preventDefault(),Wt(-1);return}if(te==="ArrowRight"){O.preventDefault(),Wt(1);return}}if(!ci(D))return;let Ge=vn(R.radius*.11,.35,1.45);Me.setFromMatrixColumn(P.matrixWorld,0),Me.y=0,Me.lengthSq()>1e-5&&Me.normalize(),ge.setFromMatrixColumn(P.matrixWorld,2).negate(),ge.y=0,ge.lengthSq()>1e-5&&ge.normalize(),te==="a"||te==="A"||te==="ArrowLeft"?(O.preventDefault(),He.addScaledVector(Me,-Ge),ne(He),At()):te==="d"||te==="D"||te==="ArrowRight"?(O.preventDefault(),He.addScaledVector(Me,Ge),ne(He),At()):te==="w"||te==="W"||te==="ArrowUp"?(O.preventDefault(),He.addScaledVector(ge,Ge),ne(He),At()):(te==="s"||te==="S"||te==="ArrowDown")&&(O.preventDefault(),He.addScaledVector(ge,-Ge),ne(He),At())}),Se(document,"visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Ne),Ne=0,Fe=0):At()}),Se(m,"change",()=>At());let K=typeof ResizeObserver=="function"?new ResizeObserver(An):null;K?.observe(n);function ze(){if(D==="desktop")return;$.getSelectedBookId?.()&&($.setSelectedBook?.(null),d(null));let O=$.getBookcaseFocusPose?.();O&&Ut(O,"bookshelf")}function Ye(O=!1){let me=$.getRubiksMoveCount?.()??0,te=!!$.isRubiksSolved?.(),Ge=!!$.isRubiksTwisting?.(),We=$.getRubiksSolveProgress?.()||{solving:!1,done:0,total:0,celebrating:!1},Ct=`${me}|${te}|${Ge}|${We.solving}|${We.done}/${We.total}|${We.celebrating}`;!O&&Ct===Ee||(Ee=Ct,g({moves:me,solved:te,twisting:Ge,solving:We.solving,solveDone:We.done,solveTotal:We.total,celebrating:We.celebrating,active:D==="rubiks"}))}function Xe(){if(D==="desktop"||D==="screen")return!1;D!=="rubiks"&&(ve=D==="bookshelf"?"orbit":D),Ft(!1,!1),we();let O=$.getRubiksFocusPose?.();return O?(Ut(O,"rubiks"),Ye(!0),!0):!1}function nt(){if(D!=="rubiks")return!1;Je=null;let O=ve==="orbit"?"orbit":"overview";return Tt(O),h(O),Ye(!0),!0}function lt(O,...me){if(D!=="rubiks")return!1;let te=!1;return O==="scramble"?te=!!$.rubiksScramble?.(me[0]||20):O==="reset"?($.rubiksReset?.(),M.shadowMap.needsUpdate=!0,te=!0):O==="solve"?te=!!$.rubiksSolve?.():O==="undo"?te=!!$.rubiksUndo?.():O==="twist"&&(P.updateMatrixWorld(!0),te=!!$.rubiksTwistNotation?.(me[0],!!me[1],P.quaternion)),Ye(!0),At(),te}function bt(){if(D==="desktop"||D==="screen")return;if(D==="rubiks"){let me=$.getRubiksFocusPose?.();me&&rt(me),At();return}let O=$.getSelectedBookId?.();if(O){$.resetSelectedBookInspect?.();let me=$.getBookFocusPose?.(O);me&&rt(me),At();return}if(D==="bookshelf"){let me=$.getBookcaseFocusPose?.();me&&rt(me)}else D==="orbit"?(He.copy(dh),R.set(12.2,1.12,-.4)):(ue=0,_e=0);At()}function Tt(O){if(!_m.includes(O))return;let me=D;if(me===O){if(O==="bookshelf"&&!$.getSelectedBookId?.()){let te=$.getBookcaseFocusPose?.();te&&rt(te),At()}return}if(!ci(me)&&ci(O)&&Ue(),D=O,D==="screen"||D==="desktop")J=!0,we(),Ft(!0,!1);else if(D==="overview")ue=0,_e=0,He.copy(Od),Ft(!0,!1);else if(D==="bookshelf"){let te=$.getBookcaseFocusPose?.();te&&rt(te)}else if(D==="orbit")Ft(!0,!1),He.copy(dh),R.set(12.2,1.12,-.4);else if(D==="rubiks"){Ft(!0,!1),ve=me==="orbit"||me==="bookshelf"?"orbit":"overview";let te=$.getRubiksFocusPose?.();te&&rt(te)}me==="rubiks"&&D!=="rubiks"&&(Je=null),rn(),f({mode:D,evening:re,lampOn:Q,lidOpen:J}),At()}function st(O){let me=!!O;J!==me&&(J=me,!J&&D==="screen"&&(D="overview"),rn(),f({mode:D,evening:re,lampOn:Q,lidOpen:J}),At())}function Ot(O){$.setLanguage(O),At()}function on(O){re=!!O,rn(),f({mode:D,evening:re,lampOn:Q,lidOpen:J}),At()}function Yt(){if(!ie){ie=!0,cancelAnimationFrame(Ne),K?.disconnect();for(let O of I.splice(0))O();$.dispose(),E.shadow.dispose(),x.dispose(),M.renderLists.dispose(),M.dispose();try{M.forceContextLoss()}catch{}b.clear(),p.remove()}}if(D==="bookshelf"){let O=$.getBookcaseFocusPose?.();O&&rt(O)}else D==="orbit"&&(He.copy(dh),R.set(12.2,1.12,-.4));return rn(),An(),Nn(),M.shadowMap.needsUpdate=!0,Jn(),_(),At(),{setMode:Tt,setLidOpen:st,isLidOpen:()=>J,setLanguage:Ot,setEvening:on,focusBookcase:ze,stepSelectedBook:Wt,resetView:bt,clearSelectedBook:(O=!0)=>Ft(O,!0),enterRubiks:Xe,exitRubiks:nt,rubiksAction:lt,toggleCurtains:()=>{let O=$.toggleCurtains?.();return At(),O},getMode:()=>D,destroy:Yt}}export{Hw as createMacbookStudioRenderer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
